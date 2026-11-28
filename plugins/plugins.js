// CLEAN (Phase 2, Slice B — audit F-01): `.plugin` installs and
// require()s arbitrary code from a GitHub Gist IN-PROCESS with full bot
// privileges. It is DISABLED BY DEFAULT. To enable it the operator must
// explicitly set BOTH env vars:
//   ALLOW_PLUGIN_INSTALL=true
//   PLUGIN_GIST_ALLOWLIST=<comma-separated GitHub usernames, e.g. myname>
// Only gists owned by an allowlisted user are accepted, downloads are
// capped at 200 KB, and every install attempt is logged server-side.
// Even then: installing a gist still runs its author's code with full
// privileges — only install gists you wrote yourself.
// CLEAN-P2-PIN: installed plugins are PINNED by sha256 (see the install
// flow below). On every reconnect, lib/client.js loads the LOCAL file only
// if its hash still matches the pin — the live gist is never re-downloaded,
// so an installed plugin cannot silently change on the next restart.
// A plugin whose file changed (or whose pin is missing) is refused.
// Installing a gist still runs its author's code with full privileges —
// only install gists you wrote yourself.
const axios = require('axios')
const crypto = require('crypto')
const fs = require('fs-extra')
const path = require('path')
const {
  bot,
  parseGistUrls,
  getPlugin,
  setPlugin,
  pluginsList,
  delPlugin,
  removePlugin,
  installPlugin,
  lang,
} = require('../lib/')

const MAX_PLUGIN_BYTES = 200 * 1024

const pluginInstallEnabled = () =>
  process.env.ALLOW_PLUGIN_INSTALL === 'true' &&
  String(process.env.PLUGIN_GIST_ALLOWLIST || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean).length > 0

const gistOwner = (url) => {
  const m = String(url).match(/gist\.(?:githubusercontent|github)\.com\/([^/]+)\//i)
  return m ? m[1].toLowerCase() : ''
}

// CLEAN-P2-PIN: delete the sha256 pin file next to a removed plugin so a
// stale pin can never be reused by a later file of the same name.
const removePluginPin = (name, id) => {
  try {
    fs.unlinkSync(path.join(__dirname, '../eplugins/', `${id}${name}.js.sha256`))
  } catch (e) {}
}

const installDisabledMsg =
  'Plugin install is disabled in this build: installing a gist runs arbitrary code with full bot privileges.\n' +
  'To enable it, set ALLOW_PLUGIN_INSTALL=true AND PLUGIN_GIST_ALLOWLIST=<your GitHub username(s)> in the environment, then restart the bot.\n' +
  'Only install gists you wrote yourself.'

bot(
  {
    pattern: 'plugin ?(.*)',
    desc: lang.plugins.plugin.desc,
    type: 'plugin',
  },
  async (message, match) => {
    match = match || message.reply_message.text
    if (!match) return await message.send(lang.plugins.plugin.usage)
    if (match == 'list') {
      const plugins = await getPlugin(message.id)
      if (!plugins) return await message.send(lang.plugins.plugin.not_installed)
      let msg = ''
      plugins.map(({ name, url }) => {
        msg += `${name} : ${url}\n`
      })
      return await message.send('```' + msg + '```')
    }
    const isValidUrl = parseGistUrls(match)
    if (!isValidUrl || isValidUrl.length < 1) {
      const { url } = await getPlugin(message.id, match)
      if (url) return await message.send(url, { quoted: message.data })
    }
    if (!isValidUrl) return await message.send(lang.plugins.plugin.invalid)
    // CLEAN (F-01): install gate — disabled unless the operator opted in
    // with an explicit gist-owner allowlist. Read-only subcommands above
    // (list / lookup) are unaffected.
    if (!pluginInstallEnabled()) return await message.send(installDisabledMsg)
    const allowedOwners = String(process.env.PLUGIN_GIST_ALLOWLIST || '')
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
    let msg = ''

    for (const url of isValidUrl) {
      const owner = gistOwner(url)
      if (!allowedOwners.includes(owner)) {
        console.log(`[plugin] INSTALL REFUSED owner=${owner} url=${url}`)
        await message.send(
          `Refused: gist owner "${owner}" is not in PLUGIN_GIST_ALLOWLIST.`
        )
        continue
      }
      console.log(`[plugin] INSTALL ATTEMPT owner=${owner} url=${url}`)
      try {
        const res = await axios.get(url, { maxContentLength: MAX_PLUGIN_BYTES })
        if (res.status === 200) {
          if (String(res.data).length > MAX_PLUGIN_BYTES) {
            await message.send('Refused: plugin is larger than 200 KB.')
            continue
          }
          const matchResult = /pattern: ["'](.*)["'],/g.exec(res.data)
          if (!matchResult || !matchResult[1]) {
            await message.send(lang.plugins.plugin.invalid)
            continue
          }
          const plugin_name = matchResult[1].split(' ')[0].replace(/[^a-zA-Z0-9]/g, '')
          const epluginDir = path.join(__dirname, '../eplugins/')
          fs.ensureDirSync(epluginDir)
          const pluginPath = path.join(epluginDir, `${message.id}${plugin_name}.js`)
          fs.writeFileSync(pluginPath, res.data)
          // CLEAN-P2-PIN: pin the installed code by sha256, next to the file.
          // lib/client.js verifies this pin on every reconnect before loading.
          const pluginHash = crypto.createHash('sha256').update(res.data).digest('hex')
          fs.writeFileSync(pluginPath + '.sha256', pluginHash)

          try {
            installPlugin(pluginPath, message.id)
          } catch (e) {
            // CLEAN (F-34): never send a stack trace into chat.
            console.error(`[plugin] INSTALL FAILED url=${url}`, e)
            await message.send('Plugin install failed. See the server log.', {
              quoted: message.quoted,
            })
            fs.unlinkSync(pluginPath)
            try { fs.unlinkSync(pluginPath + '.sha256') } catch (e2) {}
            continue
          }

          await setPlugin(plugin_name, url, message.id)
          console.log(`[plugin] INSTALLED name=${plugin_name} owner=${owner} url=${url}`)
          msg += `${pluginsList(res.data).join(',')}\n`
        }
      } catch (error) {
        console.error(`[plugin] INSTALL ERROR url=${url}`, error.message)
        await message.send(`${error.message}\n${url}`)
      }
    }

    await message.send(lang.plugins.plugin.installed.format(msg.trim()))
  }
)

bot(
  {
    pattern: 'remove ?(.*)',
    desc: lang.plugins.remove.desc,
    type: 'plugin',
  },
  async (message, match) => {
    if (!match) return await message.send(lang.plugins.remove.usage)
    if (match == 'all') {
      // CLEAN (Phase 2): `remove all` wipes every external plugin with no
      // confirmation in upstream; require an explicit confirm argument.
      return await message.send(
        'This deletes ALL installed plugins. Run `.remove all confirm` to proceed.'
      )
    }
    if (match == 'all confirm') {
      const plugins = await getPlugin(message.id)
      for (const plugin of plugins) {
        try {
          await delPlugin(plugin.name, message.id)
          removePlugin(plugin.name, message.id)
          removePluginPin(plugin.name, message.id)
        } catch (error) { }
      }
    } else {
      const isDeleted = await delPlugin(match, message.id)
      if (!isDeleted) return await message.send(lang.plugins.remove.not_found.format(match))
      removePlugin(match, message.id)
      removePluginPin(match, message.id)
    }
    return await message.send(lang.plugins.remove.removed)
  }
)
