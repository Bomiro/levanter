// CLEAN (Phase 2, Slice B — audit F-08): `reboot` reaches shell
// execution via lib/pm2.js (RESTART_CMD). It now requires an explicit
// `confirm` argument, and refuses to run when RESTART_CMD is set to
// anything outside a small safe shape (see _guards.js). When RESTART_CMD
// is unset, lib falls back to the PM2 restart path.
const { bot, lang, sleep } = require('../lib/')
const { restartInstance } = require('../lib/pm2')
const { isSafeRestartCmd } = require('./_guards')
bot(
  {
    pattern: 'reboot ?(.*)',
    desc: lang.plugins.reboot.desc,
    type: 'misc',
  },
  async (message, match) => {
    if (match.trim() !== 'confirm') {
      return await message.send(
        'This restarts the bot process. Run `.reboot confirm` to proceed.'
      )
    }
    if (!isSafeRestartCmd(process.env.RESTART_CMD)) {
      return await message.send(
        'Refused: RESTART_CMD is set to an unrecognised command. Fix it in the environment first.'
      )
    }
    await message.send(lang.plugins.reboot.starting)
    await sleep(3000)
    restartInstance()
  }
)
