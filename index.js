// --- .env loader (server-side file variables, NO new dependencies) ----------
// Reads `.env` in the app root if it exists (KEY=VALUE lines; blanks and
// `#` comments ignored; surrounding quotes trimmed) and sets process.env[key]
// ONLY for keys not already set — panel Environment always wins.
// This is how server-side secrets (e.g. PASSWORD) are provided without the
// AlwaysData panel and WITHOUT committing them: .env is gitignored (*.env).
// NOTE: NODE_OPTIONS cannot come from here — Node reads it before user code
// runs, and v8.setFlagsFromString does nothing on Node 24 (Jax, 2026-12-02).
// NODE_OPTIONS=--max-old-space-size=80 MUST stay in the panel Environment.
try {
  const fs = require('fs')
  const path = require('path')
  const envPath = path.join(__dirname, '.env')
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('#')) continue
      const eq = trimmed.indexOf('=')
      if (eq < 1) continue
      const key = trimmed.slice(0, eq).trim()
      let value = trimmed.slice(eq + 1).trim()
      if (value.length >= 2 && ((value[0] === '"' && value[value.length - 1] === '"') || (value[0] === "'" && value[value.length - 1] === "'"))) {
        value = value.slice(1, -1)
      }
      if (key && !(key in process.env)) process.env[key] = value
    }
  }
} catch (error) {
  // .env is optional — never fail boot because of it (no logger yet: this
  // runs before the requires below).
  console.error('[dotenv] failed to load .env:', error && error.message)
}

// Levanter — SINGLE entry point (Jax, 2026-12-02).
// `node index.js` starts EVERYTHING in ONE process: the HTTP site (QR/status page)
// FIRST, then the WhatsApp bot. Supervised ONLY by the AlwaysData Site (platform):
// the platform restarts this process whenever it exits non-zero. No PM2, no watchdog,
// no agent restarts. This file must never require ./lib/pm2.
//
// HEAP CAP — READ THIS BEFORE CHANGING ANYTHING HERE:
//   v8.setFlagsFromString('--max-old-space-size=80') does NOT work on Node 24.22.3.
//   Probed on the server 2026-12-02 (node -e, before requires, after a require,
//   and with a 200 MB allocation test):
//     setFlagsFromString  -> heap_size_limit stayed 4288 MB; 200 MB allocated, no OOM.
//     NODE_OPTIONS="--max-old-space-size=80" -> heap_size_limit 272 MB (V8 floors it).
//   So the cap comes from the ENVIRONMENT, not from this file:
//     REQUIRED AlwaysData Site Environment variable:
//       NODE_OPTIONS=--max-old-space-size=80
//   checkHeapCap() below logs a loud warning at boot if the cap is not in effect,
//   so a missing panel field shows up in the logs instead of failing silently.
//   Do NOT reintroduce PM2 node_args: proven never to reach node (commit 13e190d).
//
// EXIT-CODE CONTRACT (what the platform is assumed to do with each exit):
//   exit(1) = crash / restart me. Used for: DB failure, restart requests,
//             the .restart command, uncaught exceptions, shutdown errors.
//   exit(0) = intentional stop, do NOT restart. Used for: SIGINT/SIGTERM from the
//             platform, the .stop command, clean graceful shutdown.
//             OPEN QUESTION (see APPLY.md #1): verify AlwaysData really treats
//             exit 0 as "stay stopped". If the Site restarts on exit 0 too, then
//             .stop will NOT stop the bot and stopInstance needs rework.
//   lib/client.js and lib/index.js still import stopInstance/restartInstance
//   internally for the .restart / .stop commands. With no pm_id and no
//   RESTART_CMD/STOP_CMD env, lib/pm2.js just waits ~3 s then process.exit():
//   restart -> exit(1) (platform restarts: correct), stop -> exit(0)
//   (platform leaves it stopped: correct IF exit 0 means "don't restart").
//   Those exits bypass graceful shutdown (no bot.close()/DATABASE.close()) —
//   pre-existing behaviour, unchanged by this file. Do NOT set RESTART_CMD or
//   STOP_CMD in the Site Environment.
//
// ZOMBIE RISK (pre-existing, deliberately unchanged): if bot.connect() throws,
// the error is logged and the process STAYS UP with the site showing "offline"
// (getOnline reads botState.connected). The platform sees a live process and
// will NOT restart it. The existing start flow is kept unchanged per brief;
// if Leo wants, a future change can exit(1) on connect failure.
//
// BOOT ORDER: site first (QR/status page is up while the bot connects), then bot.
// If Kai's site module is missing or fails, the bot still starts (WhatsApp is
// primary); the failure is logged loudly. EADDRINUSE from the site is fatal
// (exit 1) — a port clash means a stale listener owns PORT and the platform
// should retry, not run a bot with no status page.

const v8 = require('v8')
const { Client, logger } = require('./lib/client')
const { DATABASE, VERSION } = require('./config')

// Mutable holder for the live bot. The site's getOnline() reads this, so the
// status page reflects the real connection state (botState.connected is set
// true on connection.open, lib/client.js:3463, and false on close, :3650).
const botRef = { current: null }
const startedAt = new Date()
let shuttingDown = false

// --- heap-cap guard (check only — the cap itself lives in NODE_OPTIONS) ------
function checkHeapCap() {
  const limitMB = Math.round(v8.getHeapStatistics().heap_size_limit / 1048576)
  logger.info(`heap_size_limit=${limitMB} MB (NODE_OPTIONS=${process.env.NODE_OPTIONS || '(unset)'})`)
  if (limitMB > 512) {
    logger.error({
      msg: 'HEAP CAP NOT IN EFFECT — set NODE_OPTIONS=--max-old-space-size=80 in the AlwaysData Site Environment (v8.setFlagsFromString does not work on Node 24)',
      heap_size_limit_MB: limitMB,
    })
  }
  return limitMB
}

// --- site (Kai's module: ./site exports .start({ getOnline, getStartedAt, requestRestart })) ---
async function startSite() {
  let site
  try {
    site = require('./site')
  } catch (error) {
    logger.error({ msg: 'Site module not available — bot starting WITHOUT status/QR page (Kai site.js rewrite pending?)', error: error.message })
    return null
  }
  if (!site || typeof site.start !== 'function') {
    logger.error({ msg: 'Site module has no .start() export — bot starting WITHOUT status/QR page (old site.js self-starts on require; apply together with Kai site.js, never alone)' })
    return null
  }
  try {
    const maybePromise = site.start({
      getOnline: () => !!(botRef.current && botRef.current.botState && botRef.current.botState.connected),
      getStartedAt: () => startedAt,
      // Graceful restart: close bot + DB, then exit(1) so the platform restarts us.
      requestRestart: () => { void shutdown(botRef.current, 1) },
    })
    if (maybePromise && typeof maybePromise.then === 'function') await maybePromise
    logger.info('site started (status/QR page up before bot connect)')
    return site
  } catch (error) {
    if (error && error.code === 'EADDRINUSE') {
      logger.error({ msg: 'Site port already in use (EADDRINUSE) — exiting 1 so the platform retries', error: error.message })
      process.exit(1)
    }
    logger.error({ msg: 'Site failed to start — bot starting WITHOUT status/QR page', error: error.message })
    return null
  }
}

// --- bot (existing start flow, unchanged except the DB-failure exit code) ---
const start = async () => {
  logger.info(`levanter ${VERSION}`)

  try {
    await DATABASE.authenticate({ retry: { max: 3 } })
  } catch (error) {
    logger.error({
      msg: 'Database connection failed',
      error: error.message,
      url: process.env.DATABASE_URL,
    })
    // CHANGED vs old index.js: old code called stopInstance() here, which under
    // no-PM2 exits 0 — the platform would treat a transient DB failure as an
    // intentional stop and never retry. Exit 1 = crash, platform restarts us.
    process.exit(1)
  }

  const bot = new Client()
  botRef.current = bot

  try {
    await bot.connect()
  } catch (error) {
    // Pre-existing behaviour, kept: logged, NOT fatal (see ZOMBIE RISK above).
    logger.error({ msg: 'Bot client failed to start', error: error.message })
  }

  return bot
}

// code 0 = intentional stop (signal / clean shutdown), 1 = restart me / error.
const shutdown = async (bot, code = 0) => {
  if (shuttingDown) return
  shuttingDown = true
  const exitCode = code === 1 ? 1 : 0
  // If bot.close() hangs, the platform would never restart us — force the exit.
  const forceTimer = setTimeout(() => {
    logger.error({ msg: 'Shutdown timed out after 15s — forcing exit', exitCode })
    process.exit(exitCode)
  }, 15000)
  try {
    if (bot) await bot.close()
    await DATABASE.close()
    clearTimeout(forceTimer)
    process.exit(exitCode)
  } catch (error) {
    logger.error({ msg: 'Error during shutdown', error: error.message })
    clearTimeout(forceTimer)
    process.exit(1)
  }
}

const init = async () => {
  checkHeapCap()

  // Handlers registered BEFORE anything starts, so a signal during DB auth
  // or site start still shuts down cleanly instead of dying mid-connect.
  process.on('SIGINT', () => shutdown(botRef.current, 0))
  process.on('SIGTERM', () => shutdown(botRef.current, 0))

  await startSite()
  const bot = await start()
  if (!bot) {
    logger.error({ msg: 'Bot start returned nothing — exiting 1 so the platform retries' })
    process.exit(1)
  }
}

// Main-module guard (old index.js had none — it booted on require AND on run).
if (require.main === module) {
  init()
}

module.exports = { start, shutdown, init, botRef, checkHeapCap }
