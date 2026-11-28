const { bot, lang, setGroupMention } = require('../lib/')
// CLEAN (Phase 2, Slice B — audit F-15): anti-group-mention config
// requires the invoker to be a group admin too (in a group; in a DM the
// command stays owner-only via the fromMe default).
const { denyIfNotAdmin } = require('./_guards')

bot(
  {
    pattern: 'antigm ?(.*)',
    desc: lang.plugins.antigm.desc,
    type: 'group',
  },
  async (message, match) => {
    if (await denyIfNotAdmin(message)) return
    if (!match) {
      return await message.send(lang.plugins.antigm.usage)
    }

    const cmd = match.split(' ')[0].toLowerCase()
    const args = match.slice(cmd.length).trim()

    if (['delete', 'warn', 'kick'].includes(cmd)) {
      await setGroupMention({ action: cmd }, message.id)
      return await message.send(lang.plugins.antigm.action.format(cmd))
    }

    if (cmd === 'on' || cmd === 'off') {
      const enabled = cmd === 'on'
      await setGroupMention({ enabled }, message.id)
      return await message.send(enabled ? lang.plugins.antigm.enabled : lang.plugins.antigm.disabled)
    }

    if (cmd === 'ignore') {
      if (!args) return await message.send(lang.plugins.antigm.ignore_prompt)
      await setGroupMention({ filter: args }, message.id)
      return await message.send(lang.plugins.antigm.filter)
    }

    return await message.send(lang.plugins.antigm.usage)
  }
)
