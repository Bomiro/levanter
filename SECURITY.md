# Security policy

## What was removed / fixed in this fork

Every row below was verified in the v2 tree (grep + `node --check`) during
the phase-1 and phase-2 cleaning. Line numbers are v2 unless stated.

| # | Issue (upstream) | Status in this fork |
|---|---|---|
| 1 | Telemetry: every successful pattern command posted the sender JID, command name and group flag to `levanter-plugin.levanter.site/analytics`; handler errors posted the full message object + stack to `/xerror`; first-connect posted the bot phone number + platform to `levanter.site/botter` (`lib/handle.js:426-445`, `lib/client.js`) | **Removed.** Grep for `levanter.site` / `levanter-plugin` in `*.js` returns only explanatory `CLEAN` comments. |
| 2 | Session download: `SESSION_ID` was sent in a URL path to `api.levanter.site/json/<SESSION_ID>/qwertyuiopop` and the returned `{creds, keys}` were stored (`lib/client.js`, `lib/auth.js`) | **Removed.** Local pairing only. |
| 3 | Hardcoded developer phone `918136962641`, three hardcoded blocked groups, dev immunity from group-remove/block (`lib/handle.js`, `lib/class/Message.js`) | **Removed.** Grep returns nothing. `DEV_NUMBER` is env-only, empty by default. |
| 4 | Hardcoded RQTMI Crypto Futures group `120363400231018732@g.us` (paid-signals cron) and default cross-message forward destination `120363306546348640@g.us` | **Removed.** Grep returns nothing. |
| 5 | Shared Brainshop key shipped as the default `BRAINSHOP` value (`config.js:77`) and a shared `x-session-guard` token (`lib/fetch.js:220`) | **Defaults removed.** Both env-only; the bot fails loudly if unset. |
| 6 | Hardcoded OMDb / OpenWeatherMap / Imgur / Truecaller keys, APKMirror Basic credential, Snapsave cookie jar, dead 64-char string | **Removed (phase 2, slice A).** All env-only (`OMDB_API_KEY`, `OPENWEATHER_API_KEY`, `IMGUR_CLIENT_ID`, `TRUECALLER_CLIENT_SECRET`, `APKMIRROR_BASIC_AUTH`); commands refuse with a clear message when the key is unset. Grep for the removed literals returns nothing. |
| 7 | `AUTO_UPDATE` defaulted to `'true'`; updates ran `git fetch/checkout` then `yarn install` as the bot user | **Default changed to `false`.** The bot never pulls code on its own. (The `.update now confirm` command still pulls upstream on explicit owner command — see "Risks that remain".) |
| 8 | Vacuous integrity gate `iChecker()` in `lib/test/test.js`; the dispatcher only exported its handler because of that check | **Removed.** Handler exported unconditionally. |
| 9 | Anti-debug preambles in 78 `lib/` files (obfuscator self-defending headers with a `(((.+)+)+)+$` regex — a ReDoS hang at `require()` time) | **Stripped.** `node --check` passes on all 179 JS files. |
| 10 | Web panel: default password `levanter`, `GET /ss` dumped all of `config.json` (secrets included), `POST /update` + `/new` echoed config/session back, dashboard JS/CSS fetched from the developer's gists on every start, bound all interfaces, CORS `*`, plain `!==` password compare | **Hardened (phase 2, slice A).** No default password — the panel does not start unless `PASSWORD` is set; `timingSafeEqual` compares; `/ss` redacts every secret-looking value; `/update` + `/new` no longer echo config; gist fetch removed (`bo()` is a no-op); binds `127.0.0.1` by default (`PANEL_HOST` to opt out); CORS `*` removed. |
| 11 | `levanter.onrender.com` dependencies: silent proxy retry for failed downloads (leaking URLs incl. private CDN links), GPT/Lydia/Dall-E backends (message text + JIDs + full Bing cookie sent to the developer's server), media uploads, screenshot/quote/news/QR backends | **Removed (phase 2, slice A/B).** Grep returns only explanatory comments and user-facing "disabled" messages. Lydia's onrender chatbot returns `undefined` (disabled); Brainshop is now `https` with an env-only key. Features with no replacement (Dall-E, Telegram stickers, photo editor, quote) throw a clear "disabled" error. |
| 12 | TLS weakening: `rejectUnauthorized: false` on fetch agents, `NODE_TLS_REJECT_UNAUTHORIZED=0` set permanently after a TLS error, Postgres `ssl: { rejectUnauthorized: false }`, `DATABASE_URL` logged with credentials | **Fixed (phase 2, slice A).** `rejectUnauthorized: true` everywhere (Postgres verifies by default; opt out with `DATABASE_SSL_REJECT_UNAUTHORIZED=false` only for self-signed DB certs). DB-failure logs no longer include the URL. |
| 13 | `.plugin` installed arbitrary code from any GitHub Gist and `require()`d it immediately, re-downloaded unpinned on every restart | **Gated (phase 2, slice B).** Disabled by default; install requires `ALLOW_PLUGIN_INSTALL=true` **and** a non-empty `PLUGIN_GIST_ALLOWLIST` (GitHub usernames); 200 KB cap; attempts logged; stack traces no longer sent to chat; `.remove all` requires `confirm`. |
| 14 | `update` / `restart` / `shutdown` / `reboot` ran with no confirmation | **Gated (phase 2, slice B).** All four require an explicit `confirm` argument. `reboot` refuses `RESTART_CMD` values outside a small allowlist. |
| 15 | Group-moderation commands could be run by any `.zushi`-allowlisted user, even a non-admin, in any group | **Fixed (phase 2, slice B).** 37 call sites in 20 plugin files now require the invoker to be a group admin of the affected group (owner/SUDO pass automatically). `kick all` requires `confirm`; `mute` is capped at 1440 minutes. |
| 16 | `gfilter` / `pfilter` planted bot-wide auto-reply text for strangers | **Owner/SUDO-only now (phase 2, slice B).** Never delegable via `zushi`. |
| 17 | `setcmd` could bind a sticker to a dangerous command (`plugin`, `setvar`, `update`, …) | **Blocked (phase 2, slice B).** Dangerous first words are refused. |
| 18 | `bass` / `treble` passed raw user text into ffmpeg | **Fixed (phase 2, slice B).** Only a finite number 0–30 is accepted, otherwise the default 10. |
| 19 | Baileys dependency was a private Bitbucket fork, unpinned, uninstallable from a clean checkout | **Swapped (phase 2, slice C).** `package.json` now uses published `@whiskeysockets/baileys@7.0.0-rc14` (exact pin). Caveats: lockfile not yet regenerated, no live smoke test yet — see `REVIEW-NOTES-v2.md`. |
| 20 | `Dockerfile` cloned upstream at build time from a dev-controlled base image (`quay.io/lyfe00011/md:beta`) | **Rewritten (phase 2, slice C).** Public `node:20-bookworm-slim`, `COPY . .` this repo, `.dockerignore` excludes secrets/session/db. Build blocked until the lockfile is regenerated (see above). |
| 21 | `lib/legacy_client.js` required the abandoned `@adiwajshing/baileys` (not a dependency) | **Deleted (phase 2, slice C).** Verified orphaned: no file, loader table, or dynamic require in the tree referenced it. |

## Risks that remain — read before running

### 1. Plaintext credentials (HIGH)
WhatsApp credentials and keys are stored **in plaintext** in the database
(`database.db`, tables `wacred`/`wakey`; default SQLite, or Postgres if
`DATABASE_URL` is set). **Anyone who gets `database.db` owns the WhatsApp
account.** Mitigations in this fork: `*.db` and `config.env` are
gitignored, and the README tells you never to back them up to a shared
place. **Encryption at rest is NOT implemented** — it is a planned
improvement. Practical steps: run the bot as an unprivileged user,
`chmod 700` the working directory, keep the host patched, and never copy
`database.db` anywhere.

### 2. Unofficial client — account ban risk (HIGH)
Baileys is an unofficial WhatsApp Web client. WhatsApp may ban the
connected number at any time, with no appeal path through this project.
Use a spare number, never your main account.

### 3. Baileys swap is not live-tested (HIGH)
The published `@whiskeysockets/baileys@7.0.0-rc14` matches the fork's
dependency set and export surface (verified symbol-by-symbol), but the
fork's own patches are unknowable (Bitbucket is private) and **no install
or runtime test has been done**: `yarn.lock` is stale, and no QR pairing
/ send / receive / media-download smoke test has run. Do not treat the
swap as proven until that test passes on a spare number.

### 4. Web panel is plain HTTP and `/login` issues no session token
The panel no longer has a default password and binds localhost by default,
but it is still plain HTTP with no TLS and no token-based session. If you
expose it, put a reverse proxy with TLS + auth in front. `.replit` still
maps port 3000 → 80; remove that mapping if you deploy on Replit.

### 5. Gist data fetches remain (MEDIUM)
`lib/client.js` fetches JSON lists from `gist.githubusercontent.com/lyfe00011/…`
and `lib/wcg.js` downloads `word.txt` from a lyfe00011 gist at runtime.
These are data, not executable code, but they are still runtime
dependencies on the developer's gists. Removing them would break features
(status-view lists, WCG word game); vendor or replace them before
treating the fork as fully independent.

### 6. Upstream-code update path (MEDIUM)
`.update now confirm` still pulls upstream code (`updateNow`,
`lib/index.js`) and the Heroku git remote embeds `HEROKU_API_KEY` in the
URL. The command is owner-only and now requires `confirm`, and
`AUTO_UPDATE` defaults to `false`, but the lib implementation itself was
not rewritten. Review the diff before ever running it.

### 7. Reconnect re-download of installed plugins (MEDIUM)
`lib/client.js` re-downloads every stored external-plugin gist URL on
every reconnect, unpinned. The `.plugin` install gate (item 13) stops
*new* installs; plugins installed before the gate stay re-downloaded.
Audit what is installed (`plugin list`) and remove anything untrusted.

### 8. Hardcoded Groq key + `.crop` shell injection — fix in progress
An independent re-scan of v1 found a base64-obfuscated hardcoded Groq API
key (`lib/index.js`) and a shell-injection flaw in the `.crop` command
(`plugins/media.js` → `lib/fFmpeg.js`). Both are being fixed in v2 by a
separate workstream at the time of writing; they are **not** verified
fixed in this slice. Check `REVIEW-NOTES-v2.md` for the current status
before running.

### 9. Other known gaps
- Truecaller OTP flows have no local loud-failure guard when the secret
  is unset (the lookup flow does throw loudly; the OTP flows fail at
  Truecaller's API).
- `lib/index.js` still contains a `genNum` magic string and
  `lib/fFmpeg.js` a sticker pack-ID hash (audit 03) — not in any cleaning
  slice's scope.
- Auto-reply handlers (`filterOrLydia` / `gfilter` / `pfilter` / `vote`)
  still fire for strangers; only their *configuration* is gated.
  Turning the auto-replies off entirely is a product decision for the
  owner.
- `tog` can disable any command bot-wide and is delegable via the
  allowlist — do not delegate it via `zushi`.
- `backup.js` (`gupload del/dl`), `gauth`/`ytlogin` (OAuth codes in chat),
  `ss`/`upload`/`apk` (arbitrary-URL fetch), `media.js` temp-dir sharing:
  flagged in the plugins audit, owner-only by default, no fix applied —
  they need lib-level verification or an owner decision first.

## How to report a vulnerability

Do not open a public issue with exploit details. Contact the fork owner
privately with: the affected file + line, steps to reproduce, and the
impact you can demonstrate. Do not test against anyone else's running bot
or WhatsApp account — only against your own spare number.
