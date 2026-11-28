const { getFilter, bot, setFilter, deleteFilter, lang, escapeRegExp } = require('../lib')
// CLEAN (Phase 2, Slice B — audit F-04): global/personal filters make
// the bot auto-send planted text to strangers in EVERY group / DM.
// Creating or deleting them is owner/SUDO-only — never delegable via
// the zushi allowlist — and, when run inside a group, the invoker must
// also be a group admin. The auto-reply handlers below are unchanged.
const { denyIfNotAdmin } = require('./_guards')

// Owner/SUDO only. message.fromMe = the owner themself; message.sudo =
// owner-equivalent (SUDO env). Anything else (incl. zushi-allowlisted
// users) is refused before any filter is touched.
const denyIfNotOwner = async (message) => {
  if (message.fromMe || message.sudo) return false
  await message.send('Only the owner can manage global/personal filters.')
  return true
}

bot(
  {
    pattern: 'gstop ?(.*)',
    desc: lang.plugins.gstop.desc,
    type: 'autoReply',
  },
  async (message, match) => {
    if (await denyIfNotOwner(message)) return
    if (await denyIfNotAdmin(message)) return
    if (!match) return await message.send(lang.plugins.gstop.example)
    const isDel = await deleteFilter('gfilter', match, message.id)
    if (!isDel) return await message.send(lang.plugins.gstop.not_found.format(match))
    return await message.send(lang.plugins.gstop.delete.format(match))
  }
)

bot(
  {
    pattern: 'pstop ?(.*)',
    desc: lang.plugins.pstop.desc,
    type: 'autoReply',
  },
  async (message, match) => {
    if (await denyIfNotOwner(message)) return
    if (!match) return await message.send(lang.plugins.pstop.example)
    const isDel = await deleteFilter('pfilter', match, message.id)
    if (!isDel) return await message.send(lang.plugins.pstop.not_found.format(match))
    return await message.send(lang.plugins.pstop.delete.format(match))
  }
)

bot(
  {
    pattern: 'gfilter ?(.*)',
    desc: lang.plugins.gfilter.desc,
    type: 'autoReply',
  },
  async (message, match) => {
    if (await denyIfNotOwner(message)) return
    if (await denyIfNotAdmin(message)) return
    if (!match) return await message.send(lang.plugins.gfilter.example)

    if (match === 'list' && !message.reply_message) {
      const filters = await getFilter('gfilter', message.id)
      if (!filters.length) return await message.send(lang.plugins.gfilter.example)

      let msg = '> *Group Filters:* \n'
      filters.forEach(({ pattern }) => {
        msg += `- ${pattern}\n`
      })
      return await message.send(msg.trim())
    }

    if (!message.reply_message || !message.reply_message.txt) {
      return await message.send(lang.plugins.common.reply_to_message)
    }

    await setFilter('gfilter', match, message.reply_message.text, true, message.id)
    await message.send(lang.plugins.gfilter.add.format(match))
  }
)

bot(
  {
    pattern: 'pfilter ?(.*)',
    desc: lang.plugins.pfilter.desc,
    type: 'autoReply',
  },
  async (message, match) => {
    if (await denyIfNotOwner(message)) return
    if (!match) return await message.send(lang.plugins.pfilter.example)

    if (match === 'list' && !message.reply_message) {
      const filters = await getFilter('pfilter', message.id)
      if (!filters.length) return await message.send(lang.plugins.pfilter.example)
      let msg = '> *Personal Filters:* \n'
      filters.forEach(({ pattern }) => {
        msg += `- ${pattern}\n`
      })
      return await message.send(msg.trim())
    }
    if (!message.reply_message || !message.reply_message.txt) {
      return await message.send(lang.plugins.common.reply_to_message)
    }
    await setFilter('pfilter', match, message.reply_message.text, true, message.id)
    await message.send(lang.plugins.pfilter.add.format(match))
  }
)

bot(
  {
    on: 'text',
    fromMe: false,
    type: 'gfilter',
    onlyGroup: true,
  },
  async (message) => {
    const filters = await getFilter('gfilter', message.id)
    for (const { pattern, text } of filters) {
      const escapedPattern = escapeRegExp(pattern)
      const regexPattern = new RegExp(`(?:^|\\W)${escapedPattern}(?:$|\\W)`, 'i')
      if (regexPattern.test(message.text)) {
        return await message.send(text, {
          quoted: message.data,
        })
      }
    }
  }
)

bot(
  {
    on: 'text',
    fromMe: false,
    type: 'pfilter',
  },
  async (message) => {
    if (message.isGroup) return
    const filters = await getFilter('pfilter', message.id)
    for (const { pattern, text } of filters) {
      const escapedPattern = escapeRegExp(pattern)
      const regexPattern = new RegExp(`(?:^|\\W)${escapedPattern}(?:$|\\W)`, 'i')
      if (regexPattern.test(message.text)) {
        return await message.send(text, {
          quoted: message.data,
        })
      }
    }
  }
)
