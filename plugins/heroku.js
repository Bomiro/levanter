// CLEAN (Phase 2, Slice B — audit F-05/F-06): `restart`, `shutdown`
// and `update now` are one-message kill switches / remote-code pulls in
// upstream. They now require an explicit `confirm` argument
// (`.restart confirm`, `.shutdown confirm`, `.update now confirm`).
// RESIDUAL (lib-side): `updateNow` (lib/index.js) still pulls upstream
// code, and the Heroku git remote embeds HEROKU_API_KEY in the URL
// (lib/index.js:3579) — that must be fixed in lib/ (slice A), not here.
const Heroku = require('heroku-client')
const { secondsToHms, isUpdate, updateNow, bot, lang } = require('../lib/')
const Config = require('../config')
const { default: axios } = require('axios')
const heroku = new Heroku({ token: Config.HEROKU_API_KEY })
const baseURI = '/apps/' + Config.HEROKU_APP_NAME

if (Config.HEROKU_API_KEY && Config.HEROKU_APP_NAME) {
  bot(
    {
      pattern: 'restart ?(.*)',
      fromMe: true,
      desc: lang.plugins.heroku.restart_desc,
      type: 'heroku',
    },
    async (message, match) => {
      if (match.trim() !== 'confirm') {
        return await message.send(
          'This restarts the whole app (all dynos deleted). Run `.restart confirm` to proceed.'
        )
      }
      await message.send(lang.plugins.heroku.restart_msg)
      await heroku.delete(baseURI + '/dynos').catch(async (error) => {
        await message.send(lang.plugins.heroku.error_prefix.format(error.body.message))
      })
    }
  )

  bot(
    {
      pattern: 'shutdown ?(.*)',
      fromMe: true,
      desc: lang.plugins.heroku.shutdown_desc,
      type: 'heroku',
    },
    async (message, match) => {
      if (match.trim() !== 'confirm') {
        return await message.send(
          'This stops the app (formation scaled to 0). Run `.shutdown confirm` to proceed.'
        )
      }
      await heroku
        .get(baseURI + '/formation')
        .then(async (formation) => {
          await message.send(lang.plugins.heroku.shutdown_msg)
          await heroku.patch(baseURI + '/formation/' + formation[0].id, {
            body: {
              quantity: 0,
            },
          })
        })
        .catch(async (error) => {
          await message.send(lang.plugins.heroku.error_prefix.format(error.body.message))
        })
    }
  )

  bot(
    {
      pattern: 'dyno',
      fromMe: true,
      desc: lang.plugins.heroku.quota_desc,
      type: 'heroku',
    },
    async (message, match) => {
      try {
        heroku
          .get('/account')
          .then(async (account) => {
            const url = `https://api.heroku.com/accounts/${account.id}/actions/get-quota`
            // CLEAN (F-06): `headers` was an implicit global; declare it.
            const headers = {
              'User-Agent': 'Chrome/80.0.3987.149 Mobile Safari/537.36',
              Authorization: 'Bearer ' + Config.HEROKU_API_KEY,
              Accept: 'application/vnd.heroku+json; version=3.account-quotas',
            }
            const res = await axios.get(url, { headers })
            const resp = res.data
            const total_quota = Math.floor(resp.account_quota)
            const quota_used = Math.floor(resp.quota_used)
            const remaining = total_quota - quota_used
            const quota = `${lang.plugins.heroku.quota_total} ${secondsToHms(total_quota)}
${lang.plugins.heroku.quota_used}  ${secondsToHms(quota_used)}
${lang.plugins.heroku.remaining}    ${secondsToHms(remaining)}`
            await message.send('```' + quota + '```')
          })
          .catch(async (error) => {
            return await message.send(lang.plugins.heroku.error_prefix.format(error.body.message))
          })
      } catch (error) {
        await message.send(lang.plugins.heroku.error_prefix.format(error.message || error))
      }
    }
  )
}

bot(
  {
    pattern: 'update$',
    desc: lang.plugins.update.desc,
    type: 'bot',
  },
  async (message) => {
    const update = await isUpdate()
    if (!update.length) return await message.send(lang.plugins.update.up_to_date)
    await message.send(lang.plugins.update.available.format(update.length, update.join('\n')))
  }
)

bot(
  {
    pattern: 'update now ?(.*)',
    desc: lang.plugins.update_now.desc,
    type: 'bot',
  },
  async (message, match) => {
    if (match.trim() !== 'confirm') {
      return await message.send(
        'This pulls code from upstream (github.com/lyfe00011/levanter) and redeploys it. ' +
          'Only proceed after reviewing the upstream diff. Run `.update now confirm` to proceed.'
      )
    }
    const isupdate = await isUpdate()
    if (!isupdate.length) return await message.send(lang.plugins.update_now.up_to_date)
    await message.send(lang.plugins.update_now.updating)
    const e = await updateNow()
    if (e) return await message.send(e)
    return await message.send(lang.plugins.update_now.updated)
  }
)
