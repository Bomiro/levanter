// scripts/patch-baileys-msgid.js
// Postinstall patch: make the bot's outgoing message IDs look like a
// normal phone user's IDs instead of Baileys' "3EB0..." format.
// Baileys generateMessageIDV2 returns '3EB0' + 18 hex chars (22 chars),
// which other bots detect as a bot/web sender. A 32-char hex ID is
// detected as an Android phone ID, so the bot's messages are treated
// like a normal user's. Idempotent: safe to run on every install.
const fs = require('fs')
const path = require('path')

const target = path.join(__dirname, '..', 'node_modules', 'baileys', 'lib', 'Utils', 'generics.js')
const oldReturn = "return '3EB0' + hash.toString('hex').toUpperCase().substring(0, 18);"
const newReturn = "return randomBytes(16).toString('hex').toUpperCase(); // patched: phone-like message ID"
const marker = '// patched: phone-like message ID'

try {
  if (!fs.existsSync(target)) {
    console.log('[patch-baileys-msgid] baileys not installed yet, skipping')
    process.exit(0)
  }
  const src = fs.readFileSync(target, 'utf8')
  if (src.includes(marker)) {
    console.log('[patch-baileys-msgid] already patched, skipping')
    process.exit(0)
  }
  if (!src.includes(oldReturn)) {
    console.log('[patch-baileys-msgid] WARNING: generateMessageIDV2 return line not found, skipping (baileys version changed?)')
    process.exit(0)
  }
  fs.writeFileSync(target, src.replace(oldReturn, newReturn))
  console.log('[patch-baileys-msgid] patched generateMessageIDV2 to phone-like IDs')
} catch (e) {
  console.log('[patch-baileys-msgid] WARNING: ' + (e && e.message))
  process.exit(0)
}
