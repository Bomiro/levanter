// CLEAN (Phase 2, Slice B) — shared safety guards for plugins.
//
// This file registers NO command; it only exports helpers. It is loaded
// like any other file in plugins/ but calls bot() never.
//
// 1. isInvokerAdmin(message): true when the invoker may moderate the
//    current group. Owner (fromMe) and SUDO are owner-equivalent and pass.
//    In a DM there is no group to moderate, so it passes (those commands
//    are owner-only via the fromMe default anyway). Otherwise the invoker
//    must be a group admin — this is what stops a zushi-allowlisted
//    non-admin from wielding group-moderation commands.
//    Fail-closed: if group metadata cannot be fetched, or message.sudo
//    is missing/undefined, the invoker is treated as NOT an admin.
// 2. maskSecret(key, value) / isSecretKey(key): never print a secret
//    config value into chat (used by vars.js).
// 3. isSafeRestartCmd(cmd): allowlist for RESTART_CMD (used by pm2.js).
const { isAdmin } = require('../lib/')

const DENY_NOT_ADMIN = 'Only a group admin can use this command.'

const isInvokerAdmin = async (message, participantsArg) => {
  if (!message.isGroup) return true
  if (message.fromMe || message.sudo) return true
  // Callers that already fetched the group's participants (e.g. the
  // `common … kickall` loop, which checks several groups) pass them in.
  let participants = participantsArg
  if (!participants) {
    try {
      participants = await message.groupMetadata(message.jid)
    } catch (e) {
      return false
    }
  }
  if (!participants) return false
  return isAdmin(participants, message.participant)
}

// Runs the check and, when it fails, sends the denial and returns true
// (i.e. "handled, stop here"). Handlers use:
//   if (await denyIfNotAdmin(message)) return
const denyIfNotAdmin = async (message) => {
  if (await isInvokerAdmin(message)) return false
  await message.send(DENY_NOT_ADMIN)
  return true
}

// Same check, but against a TARGET group JID (for commands like
// `antiedit`/`delete` that can be run from a DM and point at another
// group). Owner and SUDO pass; anyone else must be an admin of that
// target group.
const denyIfNotAdminIn = async (message, jid) => {
  if (message.fromMe || message.sudo) return false
  let participants
  try {
    participants = await message.groupMetadata(jid)
  } catch (e) {
    return true
  }
  if (!participants) return true
  if (await isAdmin(participants, message.participant)) return false
  await message.send(DENY_NOT_ADMIN)
  return true
}

const SECRET_KEY_RE = /SECRET|TOKEN|PASSWORD|PASSWD|COOKIE|API_KEY|APIKEY|SESSION_ID/i
const isSecretKey = (key) => SECRET_KEY_RE.test(String(key || ''))

const maskSecret = (key, value) => {
  if (!isSecretKey(key)) return String(value ?? '')
  const len = String(value ?? '').length
  return `****hidden (${len} chars)****`
}

// RESTART_CMD is executed by a shell (lib/pm2.js). Only allow commands
// the operator explicitly typed that match a known-safe shape; anything
// else must be fixed in the environment, never executed from chat.
const SAFE_RESTART_CMD_RE =
  /^(pm2\s+(restart|reload)\s+[\w.@/-]+|systemctl\s+restart\s+[\w.@-]+|service\s+[\w-]+(\s+restart)?)$/
const isSafeRestartCmd = (cmd) => {
  if (!cmd) return true // unset: lib falls back to the PM2 restart path
  return SAFE_RESTART_CMD_RE.test(String(cmd).trim())
}

module.exports = {
  DENY_NOT_ADMIN,
  isInvokerAdmin,
  denyIfNotAdmin,
  denyIfNotAdminIn,
  isSecretKey,
  maskSecret,
  isSafeRestartCmd,
}
