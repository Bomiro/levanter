# Levanter (clean fork)

A multi-session WhatsApp bot built on Baileys, with a plugin system, group
moderation, media tools, and an optional API for sending and receiving
messages via webhooks.

> **Fork notice:** this is a cleaned fork of upstream
> [`lyfe00011/levanter`](https://github.com/lyfe00011/levanter) (v6.2.5,
> master @ `7a790a4a`). The upstream code was obfuscated and shipped with
> developer telemetry, hardcoded developer numbers/groups, a remote
> session-download mechanism, and shared API keys. This fork removes those
> (see [`CHANGES-FROM-UPSTREAM.md`](CHANGES-FROM-UPSTREAM.md) and
> [`SECURITY.md`](SECURITY.md)). The original work remains copyright of
> lyfe00011 — see [`NOTICE.md`](NOTICE.md) for the licence situation:
> upstream ships **no LICENSE file**, and the MIT file here is applied by
> this fork following the `package.json` declaration.
>
> **What is verified vs. intended:** every claim in this README about the
> fork was checked against the v2 tree (greps + `node --check`) during the
> phase-2 cleaning. Items that are still TODO are labelled TODO — they are
> not claims.

> **⚠️ Unofficial automation — ban risk.** This bot uses Baileys, an
> unofficial WhatsApp Web client library. It is **not** the WhatsApp
> Business API and is **not** endorsed by WhatsApp/Meta. Running it can get
> the connected WhatsApp number **banned**. Use a spare number, never your
> main account, and accept that risk before you run it.

## Requirements

- **Node.js >= 20** (`engines` in `package.json`)
- **ffmpeg** (media conversion, stickers, audio)
- **yarn** 1.22.x (the repo pins `yarn@1.22.22`; `yarn.lock` is committed)
- A VPS/PC you control. Do not run this on a shared host you do not trust:
  the bot stores your live WhatsApp credentials on disk (see
  [Security](#security)).

## Install

```sh
git clone https://github.com/Bomiro/levanter levanter
cd levanter
cp config.env.example config.env   # then edit it — see below
```

> **⚠️ `yarn install` does NOT work yet (TODO).** `package.json` now uses
> the published `@whiskeysockets/baileys@7.0.0-rc14`, but the committed
> `yarn.lock` still pins the old private Bitbucket fork. Until the lockfile
> is regenerated (`yarn install` in a scratch copy, review the diff, commit
> the new lockfile), install fails. Do not expect a green install from
> this checkout today — see
> [`REVIEW-NOTES-v2.md`](REVIEW-NOTES-v2.md).

Run it (after dependencies install):

```sh
# foreground (for first pairing / debugging)
yarn start

# or with PM2 (the repo's start script uses PM2)
pm2 start . --attach --name levanter
pm2 stop levanter
```

Docker: `docker build -t levanter .` builds **this repo** (no upstream
clone at build time). The image runs the repo's `docker` script
(`pm2-runtime`). Same lockfile caveat as above: the build fails until
`yarn.lock` is regenerated. Provide `config.env` at runtime (mounted file
or environment variables) — never bake a session or secrets into the image.

## Pairing — local only

- **Never fetch a session from `levanter.site` or any other third-party
  session service.** Upstream downloaded `{creds, keys}` from
  `https://api.levanter.site/json/<SESSION_ID>/...`; that code is removed.
  Pairing is local only (QR code printed in the terminal on first run).
- A `SESSION_ID` is a bearer credential for a live WhatsApp account:
  whoever holds it can take over the account. Keep it in `config.env`
  only (never in git, chat, or a URL), and never share it.
- Pair on the machine that will run the bot, over a connection you trust.
  After pairing, the credentials live in the local database
  (`database.db`, tables `wacred`/`wakey`) — see [Security](#security).

## Configuration (`config.env`)

Copy `config.env.example` to `config.env` and edit the values. **Never
commit `config.env`** — it is gitignored. Every secret comes from the
environment; there are no working default API keys in this fork.

| Variable | Default | Description |
|---|---|---|
| `SESSION_ID` | — (empty) | Session credential. Local pairing is the intended path; see above. Treat as a password. Multiple sessions: separate ids with `;_;`. |
| `PREFIX` | `^[.,!]` | Command prefix regex (default: `.` `,` `!`). |
| `SUDO` | — (empty) | Comma-separated phone numbers (no `+`, e.g. `2126XXXXXXXX`) that act as bot owners. Anyone who can edit this file becomes sudo — guard it. |
| `PUBLIC` | `false` | When `true`, pattern commands run for anyone (except the owner-only commands below). When `false` (default), only the owner/sudo and per-chat whitelisted users can run commands. |
| `AUTO_UPDATE` | `false` | **Changed from upstream (`true`).** When `false`, the bot never pulls upstream code or runs `yarn install` on its own. Update only by hand, after reviewing the diff. |
| `API_MODE` | `false` | `false` = bot only; `true` = bot + API; `only` = API only (no bot commands). |
| `API_KEY` | — (empty) | **Required if `API_MODE` is not `false`.** Secret for the `x-api-key` header on every API request. If unset, the API is locked. Use a long random value. |
| `API_PUBLIC_URL` | auto | Public base URL used in media links. |
| `API_WEBHOOK_URL` | — | Optional URL the bot POSTs incoming messages to. Must be `https` and operator-controlled. |
| `PORT` | `3000` | Port for API mode. Bind it to localhost and put a reverse proxy with auth in front if you expose it. |
| `PASSWORD` | — (required) | **Web-panel password. No default.** The panel does not start at all unless this is set. |
| `PANEL_HOST` | `127.0.0.1` | Bind address of the web panel (localhost by default). |
| `BOT_LANG` / `LANGUAG` | `en` | Bot language (12 languages: `en es fr hi bn id ur tr ru ar ml zh`). |
| `WARN_LIMIT` | `3` | Warnings before a kick in group moderation. |
| `STICKER_PACKNAME` | `❤️,LyFE` | Sticker pack name. |
| `RMBG_KEY` | — | remove.bg API key (optional, for background removal). No default is shipped. |
| `GEMINI_API_KEY` / `GROQ_API_KEY` / `OPENROUTER_API_KEY` | — | AI keys (optional). No defaults are shipped. |
| `OMDB_API_KEY` / `OPENWEATHER_API_KEY` / `IMGUR_CLIENT_ID` / `TRUECALLER_CLIENT_SECRET` / `APKMIRROR_BASIC_AUTH` | — | Keys for the movie, weather, image-upload, Truecaller and APKMirror features (optional, env-only). The commands refuse with a clear message when the key is unset. |
| `BING_COOKIE` | — | Bing cookie for the Bing plugin (optional). |
| `YT_COOKIE` | — | YouTube cookie for age-restricted videos (optional). |
| `DATABASE_URL` | `./database.db` | SQLite file by default; set to a Postgres URL to use Postgres. |
| `ALLOW_PLUGIN_INSTALL` / `PLUGIN_GIST_ALLOWLIST` | `false` / — | `.plugin` installs are refused unless both are set (allowlist = comma-separated GitHub usernames). |
| `NEWS_API_URL` / `QR_API_URL` / `SCREENSHOT_API_URL` | — | Optional self-hosted backends for news, QR generation and screenshots. Empty = feature disabled (the upstream third-party backends were removed). |
| `WHITE_LIST` | — | Numbers allowed extra access. |
| `MAX_UPLOAD` | `230` | Max upload size (MB). |
| `TIMEZONE` | — | e.g. `Africa/Casablanca`. |

> **Removed defaults:** upstream shipped a shared Brainshop key as the
> default `BRAINSHOP` value, shared OMDb / OpenWeatherMap / Imgur /
> Truecaller keys, a shared APKMirror credential and a Snapsave cookie jar
> in the code. This fork ships **no** defaults for any of them — set your
> own keys or leave the features off.

A minimal `config.env`:

```env
SESSION_ID=
PREFIX=.
SUDO=2126XXXXXXXX
PUBLIC=false
AUTO_UPDATE=false
PASSWORD=change-me-to-a-strong-password
BOT_LANG=en
```

## How PUBLIC mode works

Upstream behaviour (verified in the deobfuscated code):

- A pattern command only runs if its `fromMe` flag is true (the default).
  Setting `fromMe: false` on a command does **not** open it to everyone —
  it disables it entirely.
- The normal way to let non-owners run a command is per-chat whitelisting
  with `.zushi <command>` (owner only), or group-admin lists (`.amenu`).

This fork adds a `PUBLIC` switch (`lib/handle.js`, verified in v1 and v2):

- `PUBLIC=false` (default): upstream behaviour. Only owner, sudo,
  per-chat whitelisted commands (`.zushi`), and group-admin-listed commands
  run.
- `PUBLIC=true`: pattern commands run for anyone, **except** the
  owner-only commands, which stay owner-only no matter what:
  `setvar`, `setsudo`, `zushi`.

**These three never become public:** `setvar` (writes any config value,
including `SUDO` and `SESSION_ID`), `setsudo`, and `zushi` itself.
Any `PUBLIC` implementation that does not exclude them is a bug — report
it (see `SECURITY.md`).

Event handlers (`on: 'text'`, no pattern) are a separate path: they **can**
run in DMs from non-owners. Treat event-handler plugins as public-by-design
and review them before enabling them.

Two features are **intentional by the owner's decision** (2026-11-28), not
oversights — do not "fix" them without his word:

- `auto_vv`: keeps view-once media the owner receives, as evidence.
  Owner-controlled only (enabled via `.antivv`).
- `setvar`: the owner needs it and it stays owner-only. `allvar` masks
  secret values in chat; `getvar` still prints the single value asked for.

## Features

- **Multi-session** — several WhatsApp accounts from one instance.
- **Plugin system** — built-in plugins plus external (`eplugins`) plugins.
  192 commands verified in v1 (186 pattern commands + 6 `on:'text'`
  handlers, across 86 plugin files).
- **Group moderation** — anti-link, anti-spam, anti-word, warnings,
  welcome/goodbye, anti-delete. Moderation commands additionally require
  the invoker to be a group admin (owner/SUDO pass automatically).
- **Media tools** — stickers, conversions, downloads.
- **API mode** — `POST /api/send`, `GET /api/sessions`,
  `GET /api/media/:session/:id`, webhooks (auth is `x-api-key`).
- **Localized** — 12 languages.

## Security

Read [`SECURITY.md`](SECURITY.md) before running this bot. The short
version:

- **Credentials are stored in plaintext** in `database.db`
  (tables `wacred`/`wakey`). Anyone who gets that file owns the WhatsApp
  account. Never commit, back it up to a shared place, or share `*.db`.
  Encryption at rest is **not** implemented — it is a planned improvement.
- **No telemetry / phone-home in this fork:** upstream posted phone
  numbers, JIDs, command names, and full message objects on errors to
  `levanter-plugin.levanter.site` and `levanter.site`. Those endpoints are
  removed (verified by grep: only explanatory comments mention them).
- **No hardcoded developer backdoors:** upstream hardcoded a developer
  phone number, three blocked groups, a dev-immunity rule, and a
  paid-signals group. Removed (verified by grep).
- **Auto-update is OFF by default.** Upstream defaulted to `true` and ran
  `yarn install` after a `git fetch/checkout` as the bot user.
- **Message retention:** the anti-delete feature keeps copies of messages
  (including ones users deleted) in `msgstore.db` on your disk. That is a
  privacy decision — see `SECURITY.md`.
- **API mode:** one `API_KEY` unlocks all sessions. Bind to localhost,
  never expose `/api/media` publicly, use `https` webhooks only.
- **Web panel:** no default password (the panel refuses to start without
  `PASSWORD`), binds localhost by default, secrets are redacted from
  `/ss`. The panel is still plain HTTP with no session token — see
  `SECURITY.md`.

## Baileys dependency

`package.json` uses the **published** package:

```json
"@whiskeysockets/baileys": "7.0.0-rc14"
```

Upstream depended on a private Bitbucket fork
(`git+https://lyfe00011-admin@bitbucket.org/lyfe00011/baileys.git`,
version 7.1.0 @ commit `9ef6bfea`), which a clean checkout cannot install.
The fork's dependency set is a byte-for-byte match with published
`@whiskeysockets/baileys@7.0.0-rc14`, and all 24 wrapper symbols Levanter
uses exist in 7.0.0-rc14 (verified symbol-by-symbol in
`../audit/10-baileys.md` — the audit folder is not part of the repo).
Caveats, stated honestly:

- 7.0.0-rc14 is a **release candidate** (no 7.x stable exists yet); it is
  pinned exactly, no caret. Move to 7.0.0 stable when it lands.
- The fork's own patches are unknowable (Bitbucket is private). A live
  smoke test (QR pairing, send/receive, media download) is still TODO.
- `yarn.lock` has **not** been regenerated for this swap yet — see the
  install warning above.

## Deployment

- **VPS/PC:** see Install above; run under an unprivileged user, with PM2.
- **Docker:** the `Dockerfile` builds this repo (public
  `node:20-bookworm-slim`, `COPY . .`, `.dockerignore` excludes `*.db`,
  `config.env`, session files, `node_modules`). Blocked until the lockfile
  is regenerated (see above).
- **Koyeb / Render / Heroku one-click deploy:** this fork ships **no**
  one-click deploy links — deploy by cloning this repo yourself.

## Credits

- **[Yusuf Usta](https://github.com/Quiec)** — creator of
  [WhatsAsena](https://github.com/yusufusta/WhatsAsena).
- **[@adiwajshing](https://github.com/adiwajshing)** — developer of
  [Baileys](https://github.com/adiwajshing/Baileys).
- **[WhiskeySockets](https://github.com/WhiskeySockets/Baileys)** —
  maintainers of the published Baileys package this fork now uses.
- **lyfe00011** — author of the upstream Levanter bot this fork is based
  on.
