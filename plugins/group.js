const {
  isAdmin,
  sleep,
  bot,
  addSpace,
  jidToNum,
  formatTime,
  parsedJid,
  getCommon,
  lang,
} = require('../lib/')
// CLEAN (Phase 2, Slice B — audit F-07/F-15): group-moderation commands
// used to check only that the BOT is admin. A zushi-allowlisted
// non-admin could then moderate the group. Every destructive handler
// below now also requires the INVOKER to be a group admin (owner and
// SUDO pass automatically); see plugins/_guards.js.
const { denyIfNotAdmin, isInvokerAdmin } = require('./_guards')

bot(
  {
    pattern: 'kick ?(.*)',
    desc: lang.plugins.kick.desc,
    type: 'group',
    onlyGroup: true,
  },
  async (message, match) => {
    const participants = await message.groupMetadata(message.jid)
    const isImAdmin = await isAdmin(participants, message.client.user.jid)
    if (!isImAdmin) return await message.send(lang.plugins.kick.not_admin)
    if (await denyIfNotAdmin(message)) return

    let user = []
    // CLEAN (F-07): `kick all` mass-kicks every non-admin; require an
    // explicit confirm argument instead of acting on one word.
    if (match === 'all') {
      return await message.send(
        'This kicks EVERY non-admin in this group. Run `.kick all confirm` to proceed.'
      )
    }
    if (match === 'all confirm') {
      user = participants.filter((m) => !m.admin).map((m) => m.id)
    } else if (message.mention.length) {
      user = message.mention
    } else if (message.reply_message) {
      user = [message.reply_message.jid]
    }

    if (match !== 'all confirm') {
      const isAdminUser = await Promise.all(user.map((u) => isAdmin(participants, u)))
      user = user.filter((_, i) => !isAdminUser[i])
    }

    if (user.length === 0) return await message.send(lang.plugins.kick.mention_user)

    if (match === 'all confirm') {
      await message.send(lang.plugins.kick.kicking_all.format(user.length))
      await sleep(10 * 1000)
    }

    await message.Kick(user)

    if (message.reply_message) {
      await sleep(3 * 1000)
      await message.send(message.reply_message.key, {}, 'delete')
    }
  }
)

bot(
  {
    pattern: 'add ?(.*)',
    desc: lang.plugins.add.desc,
    type: 'group',
    onlyGroup: true,
  },
  async (message, match) => {
    await message.send(lang.plugins.add.warning)
    const participants = await message.groupMetadata(message.jid)
    const isImAdmin = await isAdmin(participants, message.client.user.jid)
    if (!isImAdmin) return await message.send(lang.plugins.add.not_admin)
    if (await denyIfNotAdmin(message)) return
    match = match || message.reply_message.jid
    if (!match) return await message.send(lang.plugins.add.invalid_number)
    await sleep(3000)
    match = jidToNum(match)
    const res = await message.Add(match)
    if (res == '403') return await message.send(lang.plugins.add.failed)
    else if (res && res != '200') return await message.send(res, { quoted: message.data })
  }
)

bot(
  {
    pattern: 'promote ?(.*)',
    desc: lang.plugins.promote.desc,
    type: 'group',
    onlyGroup: true,
  },
  async (message) => {
    const participants = await message.groupMetadata(message.jid)
    const isImAdmin = await isAdmin(participants, message.client.user.jid)
    if (!isImAdmin) return await message.send(lang.plugins.promote.not_admin)
    if (await denyIfNotAdmin(message)) return

    let user = []
    if (message.mention.length) {
      user = message.mention
    } else if (message.reply_message) {
      user = [message.reply_message.jid]
    }

    const isAdminUser = await Promise.all(user.map((u) => isAdmin(participants, u)))
    user = user.filter((_, i) => !isAdminUser[i])
    if (user.length === 0) return await message.send(lang.plugins.promote.already_admin)

    return await message.Promote(user)
  }
)

bot(
  {
    pattern: 'demote ?(.*)',
    desc: lang.plugins.demote.desc,
    type: 'group',
    onlyGroup: true,
  },
  async (message) => {
    const participants = await message.groupMetadata(message.jid)
    const isImAdmin = await isAdmin(participants, message.client.user.jid)
    if (!isImAdmin) return await message.send(lang.plugins.demote.not_admin)
    if (await denyIfNotAdmin(message)) return

    let user = []
    if (message.mention.length) {
      user = message.mention.slice()
    } else if (message.reply_message) {
      user = [message.reply_message.jid]
    }

    const isAdminUser = await Promise.all(user.map((u) => isAdmin(participants, u)))
    user = user.filter((_, i) => isAdminUser[i])
    if (user.length === 0) return await message.send(lang.plugins.demote.not_admin_user)

    return await message.Demote(user)
  }
)

bot(
  {
    pattern: 'invite ?(.*)',
    desc: lang.plugins.invite.desc,
    type: 'group',
    onlyGroup: true,
  },
  async (message) => {
    const participants = await message.groupMetadata(message.jid)
    const isImAdmin = await isAdmin(participants, message.client.user.jid)
    if (!isImAdmin) return await message.send(lang.plugins.invite.not_admin)
    return await message.send(
      lang.plugins.invite.success.format(await message.inviteCode(message.jid))
    )
  }
)

bot(
  {
    pattern: 'mute ?(.*)',
    desc: lang.plugins.mute.desc,
    type: 'group',
    onlyGroup: true,
  },
  async (message, match) => {
    const participants = await message.groupMetadata(message.jid)
    const isImAdmin = await isAdmin(participants, message.client.user.jid)
    if (!isImAdmin) return await message.send(lang.plugins.mute.not_admin)
    if (await denyIfNotAdmin(message)) return
    if (!match || isNaN(match)) return await message.GroupSettingsChange(message.jid, true)
    // CLEAN (F-07): `mute 999999` muted for ~2 years; cap at 24 hours.
    const muteMinutes = Math.min(Number(match), 1440)
    await message.GroupSettingsChange(message.jid, true)
    await message.send(lang.plugins.mute.mute.format(muteMinutes))
    await sleep(1000 * 60 * muteMinutes)
    return await message.GroupSettingsChange(message.jid, false)
  }
)

bot(
  {
    pattern: 'unmute ?(.*)',
    desc: lang.plugins.unmute.desc,
    type: 'group',
    onlyGroup: true,
  },
  async (message) => {
    const participants = await message.groupMetadata(message.jid)
    const isImAdmin = await isAdmin(participants, message.client.user.jid)
    if (!isImAdmin) return await message.send(lang.plugins.unmute.not_admin)
    if (await denyIfNotAdmin(message)) return
    return await message.GroupSettingsChange(message.jid, false)
  }
)

bot(
  {
    pattern: 'join ?(.*)',
    type: 'group',
    desc: lang.plugins.join.desc,
  },
  async (message, match) => {
    match = match || message.reply_message.text
    if (!match) return await message.send(lang.plugins.join.invalid_link)
    const wa = /chat.whatsapp.com\/([0-9A-Za-z]{20,24})/
    const [_, code] = match.match(wa) || []
    if (!code) return await message.send(lang.plugins.join.invalid_link)
    const res = await message.infoInvite(code)
    if (res.size > 1024) return await message.send(lang.plugins.join.group_full)
    const join = await message.acceptInvite(code)
    if (!join) return await message.send(lang.plugins.join.request_sent)
    return await message.send(lang.plugins.join.success)
  }
)

bot(
  {
    pattern: 'revoke',
    onlyGroup: true,
    type: 'group',
    desc: lang.plugins.revoke.desc,
  },
  async (message, match) => {
    const participants = await message.groupMetadata(message.jid)
    const im = await isAdmin(participants, message.client.user.jid)
    if (!im) return await message.send(lang.plugins.revoke.not_admin)
    if (await denyIfNotAdmin(message)) return
    await message.revokeInvite(message.jid)
  }
)

bot(
  {
    pattern: 'ginfo ?(.*)',
    type: 'group',
    desc: lang.plugins.group_info.desc,
  },
  async (message, match) => {
    match = match || message.reply_message.text
    if (!match) return await message.send(lang.plugins.group_info.ginfo_usage)
    const linkRegex = /chat.whatsapp.com\/([0-9A-Za-z]{20,24})/i
    const [_, code] = match.match(linkRegex) || []
    if (!code) return await message.send(lang.plugins.group_info.invalid_link)
    const res = await message.infoInvite(code)
    const caption = lang.plugins.group_info.details.format(
      res.subject,
      res.id,
      jidToNum(res.creator),
      res.size,
      res.creation,
      res.desc
    )
    if (res.url) return await message.sendFromUrl(res.url, { caption })
    return await message.send(caption)
  }
)

bot(
  {
    pattern: 'common ?(.*)',
    onlyGroup: true,
    type: 'group',
    desc: lang.plugins.common_members.desc,
  },
  async (message, match) => {
    const example = lang.plugins.common_members.common_usage
    const kick = match.includes('kick')
    const kickFromAll = match.includes('kickall')
    const isAny = match.includes('any')
    const jids = parsedJid(match)
    const toSkip = parsedJid(match.split('skip')[1] || '')
    const anySkip = match.includes('skip') && !toSkip.length
    if (!match || (jids.length == 1 && jids.includes(message.jid)))
      return await message.send(example)
    // CLEAN (F-07): mass-kick branches require the invoker to be an admin
    // of the current group; the kickall loop below additionally requires
    // invoker-admin in EACH target group.
    if ((kick || kickFromAll) && (await denyIfNotAdmin(message))) return
    if (!jids.includes(message.jid) && jids.length < 2) jids.push(message.jid)
    const metadata = {}
    for (const jid of jids) {
      metadata[jid] = (await message.groupMetadata(jid))
        .filter((user) => !user.admin)
        .map(({ id }) => id)
    }
    if (Object.keys(metadata).length < 2) return await message.send(example)
    const common = getCommon(Object.values(metadata), isAny)
    if (!common.length) return await message.send(lang.plugins.common_members.found)
    if (kickFromAll) {
      let gids = jids
      if (!anySkip) gids = jids.filter((id) => !toSkip.includes(id))
      const skip = {}
      for (const jid of gids) {
        const participants = await message.groupMetadata(jid)
        const kick = participants.map(({ id }) => id).filter((id) => common.includes(id))
        const im = await isAdmin(participants, message.client.user.jid)
        // CLEAN (F-07): only kick in groups where the INVOKER is admin.
        if (im && !(await isInvokerAdmin(message, participants))) continue
        if (im) {
          if (anySkip) {
            for (const id of kick) {
              if (skip[id]) await message.Kick(id, jid)
              skip[id] = id
            }
          } else await message.Kick(kick, jid)
        }
      }
      return
    }
    if (kick) {
      const participants = await message.groupMetadata(message.jid)
      const im = await isAdmin(participants, message.client.user.jid)
      if (!im) return await message.send(lang.plugins.kick.not_admin)
      return await message.Kick(common)
    }
    let msg = ''
    common.forEach((e, i) => (msg += `${i + 1}${addSpace(i + 1, common.length)} @${jidToNum(e)}\n`))
    await message.send(msg.trim(), { contextInfo: { mentionedJid: common } })
  }
)
