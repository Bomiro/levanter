const { bot, setVar, parsedJid, isGroup, lang } = require('../lib')
// CLEAN (Phase 2, Slice B — audit F-15): anti-delete enforcement config
// requires the invoker to be a group admin — of the current group, or
// of the target group when a JID is given from a DM.
const { denyIfNotAdmin, denyIfNotAdminIn } = require('./_guards')

bot(
  {
    pattern: 'delete ?(.*)',
    desc: lang.plugins.delete.desc,
    type: 'whatsapp',
  },
  async (message, match) => {
    if (await denyIfNotAdmin(message)) return
    const parts = match.trim().split(/\s+/)
    const dest = parts[0] || ''
    const scope = parts[1]?.toLowerCase() || ''
    const jid = parsedJid(dest)[0]
    const isDisable = dest === 'off' || dest === 'false'
    const validScopes = ['pm', 'gm', 'no-pm', 'no-gm']

    if (!dest || (!['p', 'g', 'off', 'false'].includes(dest) && !jid)) {
      return message.send(lang.plugins.delete.example)
    }

    if (scope && !validScopes.includes(scope)) {
      return message.send(lang.plugins.delete.example)
    }

    if (jid) {
      if (isGroup(jid)) {
        try {
          await message.groupMetadata(jid)
        } catch (error) {
          return message.send(lang.plugins.delete.invalid_jid)
        }
        if (await denyIfNotAdminIn(message, jid)) return
      } else {
        const exist = await message.onWhatsapp(jid)
        if (!exist) return message.send(lang.plugins.delete.invalid_jid)
      }
    }

    await setVar({ ANTI_DELETE: match.trim() }, message.id)

    let responseMessage
    if (isDisable) {
      responseMessage = lang.plugins.delete.dlt_msg_disable
    } else {
      const destText = jid
        ? lang.plugins.delete.dlt_dest_jid.replace('{0}', jid)
        : dest === 'p'
        ? lang.plugins.delete.dlt_dest_sudo
        : lang.plugins.delete.dlt_dest_chat

      const scopeText = scope
        ? '\n' + (lang.plugins.delete[`dlt_scope_${scope.replace('-', '_')}`] || '')
        : ''

      responseMessage = destText + scopeText
    }

    await message.send(responseMessage)
  }
)
