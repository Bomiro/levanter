const { Sequelize } = require('sequelize')
const { existsSync } = require('fs')
const path = require('path')
const configPath = path.join(__dirname, './config.env')
const databasePath = path.join(__dirname, './database.db')
if (existsSync(configPath)) require('dotenv').config({ path: configPath })
const toBool = (x) => x == 'true'
const DATABASE_URL =
  process.env.DATABASE_URL === undefined ? databasePath : process.env.DATABASE_URL
const normalizeMode = (raw) => {
  const m = String(raw || 'false')
    .trim()
    .toLowerCase()
  if (m === 'true' || m === 'both') return 'both'
  if (m === 'only' || m === 'api') return 'api'
  return 'bot'
}
const MODE = normalizeMode(process.env.API_MODE)
module.exports = {
  VERSION: require('./package.json').version,
  SESSION_ID: (process.env.SESSION_ID || '').trim(),
  DATABASE:
    DATABASE_URL === databasePath
      ? new Sequelize({
        dialect: 'sqlite',
        storage: DATABASE_URL,
        logging: false,
        retry: {
          max: 10,
        },
        pool: {
          max: 5,
          min: 0,
          acquire: 30000,
          idle: 10000,
        },
        dialectOptions: {
          busyTimeout: 10000,
        },
        hooks: {
          afterConnect: (conn) => {
            conn.run('PRAGMA synchronous = NORMAL;')
            conn.run('PRAGMA busy_timeout = 10000;')
          },
        },
      })
      : new Sequelize(DATABASE_URL, {
        dialect: 'postgres',
        protocol: 'postgres',
        dialectOptions: {
          // CLEAN-P2: verify the Postgres TLS certificate by default (was rejectUnauthorized: false).
          // If your DB uses a self-signed cert, set DATABASE_SSL_REJECT_UNAUTHORIZED=false to opt out.
          ssl: { require: true, rejectUnauthorized: process.env.DATABASE_SSL_REJECT_UNAUTHORIZED !== 'false' },
          keepAlive: true,
        },
        logging: false,
        retry: { max: 10 },
        pool: {
          max: 5,
          min: 0,
          acquire: 30000,
          idle: 10000,
          evict: 10000,
        },
      }),
  PREFIX: (process.env.PREFIX || '^[.,!]').trim(),
  SUDO: process.env.SUDO || '',
  HEROKU_APP_NAME: process.env.HEROKU_APP_NAME,
  HEROKU_API_KEY: process.env.HEROKU_API_KEY,
  BRANCH: 'master',
  STICKER_PACKNAME: process.env.STICKER_PACKNAME || '❤️,LyFE',
  ALWAYS_ONLINE: process.env.ALWAYS_ONLINE,
  LOG_MSG: process.env.LOG_MSG || 'false',
  RMBG_KEY: process.env.RMBG_KEY || 'null',
  BAILEYS_LOG_LVL: process.env.BAILEYS_LOG_LVL || 'silent',
  LANG: (process.env.LANGUAG || 'en').toLowerCase(),
  WARN_LIMIT: process.env.WARN_LIMIT || 3,
  FORCE_LOGOUT: process.env.FORCE_LOGOUT || 'false',
  BRAINSHOP: process.env.BRAINSHOP || '', // CLEAN (F09): shared default Brainshop key removed; env-only.
  DISABLE_BOT: process.env.DISABLE_BOT || 'null',
  ANTILINK_MSG: process.env.ANTILINK_MSG || '_Antilink Detected &mention kicked_',
  ANTISPAM_MSG: process.env.ANTISPAM_MSG || '_Antispam Detected &mention kicked_',
  ANTIWORDS_MSG: process.env.ANTIWORDS_MSG || '_AntiWord Detected &mention kicked_',
  ANTIWORDS: process.env.ANTIWORDS || 'word',
  MENTION: process.env.MENTION || '',
  MAX_UPLOAD: process.env.MAX_UPLOAD || 230,
  REJECT_CALL: process.env.REJECT_CALL,
  VPS: toBool(process.env.VPS),
  AUTO_STATUS_VIEW: (process.env.AUTO_STATUS_VIEW || 'false').trim(),
  SEND_READ: process.env.SEND_READ,
  KOYEB: toBool(process.env.KOYEB),
  KOYEB_NAME: (process.env.KOYEB_NAME || '').trim(),
  KOYEB_API: (process.env.KOYEB_API || '').trim(),
  AJOIN: process.env.AJOIN || 'false',
  GPT: (process.env.GPT || 'free').trim(),
  MODEL: (process.env.MODEL || 'gpt-3.5-turbo').trim(),
  APPROVE: (process.env.APPROVE || '').trim(),
  ANTI_DELETE: (process.env.ANTI_DELETE || 'null').trim(),
  PERSONAL_MESSAGE: (process.env.PERSONAL_MESSAGE || 'null').trim(),
  DISABLE_START_MESSAGE: process.env.DISABLE_START_MESSAGE || 'false',
  ANTI_BOT: (process.env.ANTI_BOT || 'off').trim(),
  ANTI_BOT_MESSAGE: process.env.ANTI_BOT_MESSAGE || '&mention removed',
  WARN_MESSAGE:
    process.env.WARN_MESSAGE ||
    '⚠️WARNING⚠️\n*User :* &mention\n*Warn :* &warn\n*Remaining :* &remaining',
  WARN_RESET_MESSAGE:
    process.env.WARN_RESET_MESSAGE || `WARN RESET\nUser : &mention\nRemaining : &remaining`,
  WARN_KICK_MESSAGE: process.env.WARN_KICK_MESSAGE || '&mention kicked',
  TRUECALLER: process.env.TRUECALLER,
  TRUECALLER_CLIENT_SECRET: process.env.TRUECALLER_CLIENT_SECRET || '', // CLEAN-P2: Truecaller client secret — env-only, no default.
  OMDB_API_KEY: process.env.OMDB_API_KEY || '', // CLEAN-P2: OMDb key — env-only, no default.
  OPENWEATHER_API_KEY: process.env.OPENWEATHER_API_KEY || '', // CLEAN-P2: OpenWeatherMap key — env-only, no default.
  IMGUR_CLIENT_ID: process.env.IMGUR_CLIENT_ID || '', // CLEAN-P2: Imgur Client-ID — env-only, no default.
  APKMIRROR_BASIC_AUTH: process.env.APKMIRROR_BASIC_AUTH || '', // CLEAN-P2: base64 "user:pass" for APKMirror — env-only, no default.
  PANEL_HOST: process.env.PANEL_HOST || '127.0.0.1', // CLEAN-P2: web panel binds localhost by default.
  NEWS_API_URL: process.env.NEWS_API_URL || '', // CLEAN-P2: your own news backend base URL (optional; matches Slice B plugin).
  QR_API_URL: process.env.QR_API_URL || '', // CLEAN-P2: your own QR-image backend base URL (optional; matches Slice B plugin).
  SCREENSHOT_API_URL: process.env.SCREENSHOT_API_URL || '', // CLEAN-P2: your own screenshot backend base URL (optional).
  DELETE_TYPE: (process.env.DELETE_TYPE || '').trim(),
  LIST_TYPE: (process.env.LIST_TYPE || 'text').trim(),
  BING_COOKIE: (process.env.BING_COOKIE || '').trim(),
  GEMINI_API_KEY: (process.env.GEMINI_API_KEY || '').trim(),
  GEMINI_MODEL: (process.env.GEMINI_MODEL || 'gemini-3.6-flash').trim(),
  GROUP_ADMINS: process.env.GROUP_ADMINS || '',
  RENDER_NAME: (process.env.RENDER_NAME || '').trim(),
  RENDER_API_KEY: (process.env.RENDER_API_KEY || '').trim(),
  TIMEZONE: process.env.TIMEZONE,
  CMD_REACTION: process.env.CMD_REACTION || 'true',
  AUTO_UPDATE: process.env.AUTO_UPDATE || 'false', // CLEAN (F07): auto-update OFF by default.
  PUBLIC: (process.env.PUBLIC || 'false').trim(), // CLEAN (F05): public mode — when 'true', any user may run pattern commands except setvar/setsudo/zushi.
  WHITE_LIST: process.env.WHITE_LIST || '',
  BOT_LANG: process.env.BOT_LANG || 'en',
  YT_COOKIE: process.env.YT_COOKIE,
  GROQ_MODEL: (process.env.GROQ_MODEL || 'openai/gpt-oss-120b').trim(),
  GROQ_API_KEY: (process.env.GROQ_API_KEY || '').trim(),
  OPENROUTER_API_KEY: (process.env.OPENROUTER_API_KEY || '').trim(),
  OPENROUTER_MODEL: (process.env.OPENROUTER_MODEL || 'openai/gpt-oss-20b:free').trim(),
  MODE,
  API_ENABLED: MODE !== 'bot',
  BOT_ENABLED: MODE !== 'api',
  API_KEY: (process.env.API_KEY || '').trim(),
  API_WEBHOOK_URL: (process.env.API_WEBHOOK_URL || '').trim(),
  API_PUBLIC_URL: (process.env.API_PUBLIC_URL || '').trim(),
}
