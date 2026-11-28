# Changes from upstream (`lyfe00011/levanter` v6.2.5)

Deliberate divergences of this fork from upstream, master @ `7a790a4a`.
Items are **verified in the v2 tree** unless marked TODO / in progress.
Line numbers are v2 unless stated.

## Removed — telemetry / phone-home

- **`/analytics` telemetry removed.** Upstream posted `{jid, command,
  isGroup}` to `https://levanter-plugin.levanter.site/analytics` after
  every successful pattern command (`lib/handle.js:426-445`). Verified:
  grep for `levanter-plugin` returns only explanatory comments.
- **`/xerror` error reporting removed.** Upstream posted the error stack
  plus the full message object (sender JID, chat, text, quoted content)
  to `…/xerror` on handler errors. Verified removed.
- **`/botter` first-connect report removed.** Upstream posted the bot's
  phone number and platform to `levanter.site/botter` on connect.
  Verified removed.
- No telemetry is added back. If telemetry is ever wanted, it must be
  opt-in, documented, and never carry message content or phone numbers.

## Removed — remote session download

- **Session no longer downloaded from `api.levanter.site`.** Upstream
  fetched `{creds, keys}` from
  `https://api.levanter.site/json/<SESSION_ID>/qwertyuiopop`
  (`lib/client.js:2882`, `lib/auth.js:255-287`). Pairing is local only
  in this fork (QR code in the terminal).

## Removed — hardcoded developer identity & groups

- Developer phone `918136962641`, the three hardcoded blocked groups,
  and the developer-immunity rules in `lib/class/Message.js`
  (`lib/handle.js:354,358,2952`). Verified removed by grep.
- RQTMI Crypto Futures paid-signals group
  (`120363400231018732@g.us`) and its expiry-removal cron, and the
  default cross-message forward destination
  (`120363306546348640@g.us`, `XMESSAGE_TOJID`) (`lib/client.js:1995,
  2002`). Verified removed by grep.
- Hardcoded Telegram invite / WhatsApp channel links in the start
  message (`lib/client.js:368,538`) removed.
- Unused second hardcoded number `491744813608` (`lib/handle.js:355`)
  removed.

## Removed — shared secrets & fragile gates

- Shared Brainshop default key (`159501,6pq8dPiYt7PdqHz3`) removed from
  `config.js`; no default API key is shipped.
- Shared `x-session-guard` token (`lv_9f3c…`, `lib/fetch.js:220`)
  env-only (`SESSION_GUARD_TOKEN`).
- Hardcoded OMDb / OpenWeatherMap / Imgur / Truecaller keys, APKMirror
  Basic credential, Snapsave cookie jar — all env-only now (phase 2,
  slice A); commands refuse with a clear message when the key is unset.
- `iChecker()` vacuous integrity gate (`lib/test/test.js`) and the
  dispatcher export gate that depended on it (`lib/handle.js:700-709,
  1334`) removed; the handler is exported unconditionally.
- Anti-debug preambles (`Function` constructor /
  `"{}.constructor(\"return this\")()"`) stripped from 78 `lib/` files;
  `node --check` passes on all 179 JS files.

## Changed — safer defaults

- **`AUTO_UPDATE` default `true` → `false`** (`config.js`, and
  `config.env.example`). The bot never pulls upstream code or runs `yarn
  install` on its own.
- **`PUBLIC` mode added** (`lib/handle.js`): a `PUBLIC` environment
  switch; when `true`, pattern commands run for anyone **except**
  `setvar`, `setsudo`, `zushi`, which stay owner-only. `PUBLIC=false`
  (default) keeps upstream behaviour (owner/sudo, `.zushi` per-chat
  whitelist, group-admin lists). Verified in v1 and v2.
- **Correction to the earlier DEOB-README:** its decode of
  `lib/handle.js:2947` was wrong — the helper `CGznk` is `!=`, not
  `===` (verified at `lib/handle.js:1768`). DMs from non-owners iterate
  the full command map, not only `+`-prefixed commands, so the proposed
  "always use `cammands`" change (Change 2 in DEOB-README) is
  unnecessary and was **not** applied. Only the `PUBLIC` branch on `g2`
  (Change 1) was applied.

## Changed — web panel (phase 2, slice A)

- Default password `levanter` removed — the panel does not start unless
  `PASSWORD` is set.
- Password compare is now `timingSafeEqual` (`bp`, `bs`).
- `/ss` redacts every secret-looking config value (`[redacted]`).
- `/update` and `/new` no longer echo the posted config/session back.
- Dashboard JS/CSS are no longer fetched from the developer's gists on
  start (`bo()` is a no-op; the operator drops their own `d.js`/`d.css`
  into `TEMP_DIR`).
- Panel binds `127.0.0.1` by default (`PANEL_HOST` to opt out); CORS `*`
  removed.
- Still plain HTTP with no session token — see `SECURITY.md`.

## Changed — third-party backends removed (phase 2, slices A+B)

- `levanter.onrender.com` is gone from all live code paths: silent proxy
  retry in `lib/fetch.js`, GPT/Lydia/Dall-E backends, media upload,
  screenshot, quote, news, QR, Twitter/Reddit/MediaFire fallbacks.
  Remaining mentions are explanatory comments and user-facing "disabled"
  messages only.
- Lydia's onrender chatbot disabled; Brainshop is now `https` with an
  env-only key.
- TLS fixed: `rejectUnauthorized: false` removed from fetch agents and
  Postgres SSL (verify by default); `DATABASE_URL` no longer logged.

## Changed — plugins (phase 2, slice B)

- **`.plugin` gated:** disabled by default; install requires
  `ALLOW_PLUGIN_INSTALL=true` **and** a non-empty
  `PLUGIN_GIST_ALLOWLIST`; 200 KB cap; attempts logged; stack traces no
  longer sent to chat; `.remove all` requires `confirm`.
- **`update` / `restart` / `shutdown` / `reboot`** require an explicit
  `confirm` argument; `reboot` refuses `RESTART_CMD` outside an allowlist.
- **Invoker-admin checks:** 37 call sites in 20 plugin files — group
  moderation now also requires the invoker to be a group admin
  (owner/SUDO pass automatically). `kick all` requires `confirm`; `mute`
  capped at 1440 minutes.
- **`gfilter` / `pfilter`:** owner/SUDO-only, never delegable via `zushi`.
- **`setcmd`:** refuses to bind a sticker to a dangerous command.
- **`bass` / `treble`:** only a finite number 0–30 reaches ffmpeg.
- **`news` / `qr`:** third-party backends removed; disabled unless the
  operator sets `NEWS_API_URL` / `QR_API_URL` to their own backend.
- **Owner decisions (2026-11-28, override the audit):** `auto_vv` is
  KEPT as-is — an intentional evidence-keeping feature (view-once media
  kept as evidence), not a finding. `setvar` is KEPT owner-only with no
  new restrictions; only `allvar` masks secret values in chat.
- All 192 commands keep their names/patterns; no plugin was deleted.
  New shared helper: `plugins/_guards.js`.

## Changed — build / deployment (phase 2, slice C)

- **Dockerfile rewritten:** no longer clones `lyfe00011/levanter` at
  build time and no longer uses the dev-controlled base image
  `quay.io/lyfe00011/md:beta`. It now uses public
  `node:20-bookworm-slim`, installs ffmpeg + build tools, and `COPY . .`
  the fork itself. Added `.dockerignore` (excludes `*.db`, `config.env`,
  session files, `node_modules`). Build still blocked until the Baileys
  lockfile is regenerated (below).
- **Baileys swapped:** `package.json` now uses published
  `"@whiskeysockets/baileys": "7.0.0-rc14"` (exact pin) and
  `lib/baileys.js` imports `@whiskeysockets/baileys`. The private fork
  was version 7.1.0 @ commit `9ef6bfea`; its dependency set is a
  byte-for-byte match with 7.0.0-rc14 and all 24 wrapper symbols Levanter
  uses exist in 7.0.0-rc14 (verified symbol-by-symbol — see the audit
  notes). `yarn.lock` regeneration and a live smoke test are still TODO.
- **`lib/legacy_client.js` deleted:** it required the abandoned
  `@adiwajshing/baileys` (not a dependency) and nothing in the tree
  referenced it.
- **`heroku.yml` / `app.json` / `.replit` / `replit.nix`:** no
  upstream-clone behaviour found; `heroku.yml` only references the (now
  fixed) Dockerfile. `.replit` still maps port 3000 → 80, publicly
  exposing the web panel — remove that mapping if you deploy on Replit.

## Changed — docs & repo hygiene

- New `README.md` (this fork): local pairing, full env-var table,
  `PUBLIC` mode, security notes, Baileys status.
- New `SECURITY.md`: what was removed, what risks remain, how to report.
- New `LICENSE`: MIT, preserving lyfe00011 attribution — see `NOTICE.md`
  for the honest licence situation (upstream ships no LICENSE file).
- New `NOTICE.md`: plain statement of the fork's licence position.
- New `REVIEW-NOTES-v2.md`: fixed vs. still-open, with verification.
- Expanded `.gitignore`: `*.db`, SQLite sidecars (`*.db-journal/-wal/-shm`),
  `config.env`, `credentials.json`, `token.json`, session/auth files
  (`auth_info/`, `session/`, `*.session`, `creds.json`, `.ytlogin`, …),
  `eplugins/`, `d.js`/`d.css`.
- `config.env.example`: `AUTO_UPDATE` is `false`; no shared keys; new
  phase-2 variables documented with placeholders only.
- Deployment links to `levanter.site` (Koyeb/Render one-click deploy)
  removed; no one-click deploy is shipped.

## NOT changed (known gaps — do not mistake these for fixes)

- **Credentials are still stored in plaintext** in the database
  (`wacred`/`wakey`). Encryption at rest is planned, not implemented.
- **Groq hardcoded key + `.crop` shell injection:** found by an
  independent re-scan of v1; fix in progress in v2 by a separate
  workstream at the time of writing — **not** verified fixed here.
- **Gist data fetches remain:** `lib/client.js` fetches JSON lists and
  `lib/wcg.js` downloads `word.txt` from lyfe00011 gists at runtime.
- **Heroku API key in URL** (`lib/index.js:3579`) and `updateNow`
  pulling upstream code: the plugin trigger is gated (`confirm`), the
  lib implementation is unchanged.
- **Reconnect re-download of installed gists** (`lib/client.js`): the
  `.plugin` gate stops new installs; previously installed plugins are
  still re-downloaded unpinned on every reconnect.
- **Postgres `ssl`**: fixed to verify by default (slice A) — no longer
  in this list.
- **`STICKER_PACKNAME` default still `❤️,LyFE`; `package.json` name
  still `levanter`; `author` still empty.**
- **Plugins (86 files) are audited** (192 commands inventoried and
  verified in v1), but runtime behaviour of the new gates was never
  executed — a live smoke test on a spare number is still needed.
