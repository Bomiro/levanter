# REVIEW-NOTES-v2.md — what v2 is, and what it is not

**Status: review only. Do NOT run this bot from v2 yet, and do NOT make
the repo public yet.** This file is the honest state of the v2 tree
(`levanter-clean-v2/`, phase-2 cleaning). v1 (`levanter-clean/`, already
pushed to the private repo) has its own `REVIEW-NOTES.md`.

## What v2 is

A copy of v1 (phase-1 clean: telemetry removed, dev backdoors removed,
remote session download removed, `AUTO_UPDATE=false`, `PUBLIC` mode,
anti-debug headers stripped) **plus** the phase-2 work below. The
original deobfuscated copy (`levanter-deob/`) was never modified.

## Fixed in v2 (verified in this tree)

### Phase 1 (carried over from v1)
- Telemetry (`/analytics`, `/xerror`, `/botter`) removed.
- Remote session download from `api.levanter.site` removed; local
  pairing only.
- Dev number `918136962641`, blocked groups, dev immunity, RQTMI group,
  default forward JID removed (grep: 0 hits).
- Brainshop default key + session-guard token env-only.
- `AUTO_UPDATE` defaults to `false`.
- `iChecker` gate removed; anti-debug preambles stripped from 78 files.
- `node --check`: 179/179 JS files pass.

### Phase 2, slice A — secrets, web panel, onrender proxies
- OMDb / OpenWeatherMap / Imgur / Truecaller keys, APKMirror Basic
  credential, Snapsave cookie jar → env-only, loud failure when unset.
  Grep for the removed literals: 0 hits.
- Web panel: no default password (panel will not start without
  `PASSWORD`), `timingSafeEqual` compares, `/ss` redacts secrets,
  `/update` + `/new` no longer echo config, gist dashboard fetch removed,
  binds `127.0.0.1` by default, CORS `*` removed.
- `levanter.onrender.com`: 0 live calls (only comments / disabled
  messages). Lydia onrender chatbot disabled; Brainshop now `https`.
- TLS: `rejectUnauthorized: false` gone; `NODE_TLS_REJECT_UNAUTHORIZED=0`
  gone; Postgres SSL verifies by default; `DATABASE_URL` no longer logged.
- `.gitignore` expanded (sidecars, session/auth, `eplugins/`, `d.js`/`d.css`).

### Phase 2, slice B — plugins
- `.plugin` disabled by default (`ALLOW_PLUGIN_INSTALL` +
  `PLUGIN_GIST_ALLOWLIST` required, 200 KB cap, logging, no stack leak).
- `update` / `restart` / `shutdown` / `reboot` require `confirm`.
- 37 invoker-admin checks in 20 plugin files; `kick all` requires
  `confirm`; `mute` capped at 1440 min.
- `gfilter` / `pfilter` owner/SUDO-only; `setcmd` dangerous-word block;
  `bass` / `treble` numeric-only; `news` / `qr` backends removed.
- `node --check`: 87/87 plugin files pass.
- Owner decisions honoured: `auto_vv` kept as-is (intentional
  evidence-keeping feature, identical to v1); `setvar` kept owner-only
  (only `allvar` masks secrets).

### Phase 2, slice C — Dockerfile, Baileys, LICENSE (this slice)
- Dockerfile rewritten: public `node:20-bookworm-slim`, `COPY . .` this
  repo, `.dockerignore` added. No `git clone` of upstream, no
  `quay.io/lyfe00011/md:beta`.
- Baileys: `package.json` uses published
  `"@whiskeysockets/baileys": "7.0.0-rc14"`; `lib/baileys.js` imports
  `@whiskeysockets/baileys`. All 24 used wrapper symbols exist in
  7.0.0-rc14 (verified symbol-by-symbol in the audit notes).
- `lib/legacy_client.js` deleted (verified orphaned, required dead
  `@adiwajshing/baileys`).
- `LICENSE` (MIT, lyfe00011) + `NOTICE.md` added — read `NOTICE.md`
  before calling this fork MIT-licensed: upstream ships no LICENSE file.
- Docs rewritten to the true v2 state: `README.md`, `SECURITY.md`,
  `CHANGES-FROM-UPSTREAM.md` (this file's companion).

### Phase 2, residuals — gist vendoring, gitignore, panel token
- Gist data fetches vendored into `data/` (see `data/README.md`): blocked-numbers
  list (`data/blocked-numbers.json`, verbatim), external-plugin list
  (`data/external-plugins.json`, ships EMPTY — no remote auto-install of plugin
  code on first connect), welcome message (`data/welcome-message.txt`, neutral
  replacement — the dev's gist advertised the dev's Telegram group/channel +
  levanter.site and was NOT vendored verbatim), word list (`data/word.txt`,
  verbatim, 1,316,811 bytes; the WCG dictionary class loads it and answers
  correctly). `lib/client.js` (4 sites) and `lib/wcg.js` read the local files;
  the gist base URL is gone. If `data/word.txt` is missing the game reports
  "word list unavailable" instead of downloading anything.
- `.gitignore` gaps closed: `*.key`, `*.pem` added (`*.session`, `creds.json`
  were already there); the old `word.txt` ignore entry removed so the vendored
  `data/word.txt` is tracked.
- Web panel: `/login` now issues a random per-boot session token
  (`crypto.randomBytes(32)`); the panel auth accepts the token (preferred) or
  the password (back-compat with existing clients). The token is never logged
  and dies on restart. Panel is still plain HTTP on localhost only.
- `node --check`: 179/179 JS files pass. Grep for live `gist.githubusercontent`,
  `levanter.onrender.com`, `levanter.site`, `api.levanter.site`: 0 live hits
  (only CLEAN comments / disabled-feature messages). Known hardcoded key
  fragments (OMDB/OpenWeather/Imgur/Truecaller): 0 hits. Groq fallback key:
  already removed by the parallel workstream (see item 3 below).
- Owner decisions honoured: `plugins/antivv.js` is byte-identical to v1
  (`auto_vv` kept as-is, intentional evidence-keeping); `setvar` is still
  owner-only (`lib/handle.js:420` `dh = ["setvar", "setsudo", "zushi"]`,
  `plugins/vars.js` relies on the `fromMe` default).

## Still open in v2 — do not mistake these for fixes

1. **`yarn install` does NOT work yet.** `yarn.lock` still pins the old
   private Bitbucket Baileys fork (commit `9ef6bfea`). Until it is
   regenerated for `@whiskeysockets/baileys@7.0.0-rc14`, no install and
   no Docker build can succeed. Regenerate in a scratch copy, review the
   diff, then commit.
2. **No live smoke test.** The Baileys swap, the plugin gates, and the
   panel hardening were verified by reading code only. The bot was never
   run from v2 and no dependencies were installed. Required before any
   real use: scratch install → `node --check` → QR-pair a **spare**
   number → send/receive text → media download → one group admin action
   → `.plugin <gist>` (expect refusal) → `.allvar` (expect masked
   secrets).
3. **Groq hardcoded key + `.crop` shell injection — FIXED (verified in this
   tree).** The parallel workstream removed the base64-obfuscated Groq key
   (`lib/index.js`, `CLEAN-P2-GROQ` markers; Groq is env-only with a loud
   error when unset) and fixed `.crop` (strict integer validation in
   `plugins/media.js`, no shell string in `lib/fFmpeg.js` `cropVideo`,
   `CLEAN-P2-CROP` markers). No `|| fw` fallback remains. Still no live smoke
   test (see item 2).
4. **Plaintext credentials.** `database.db` (`wacred`/`wakey`) stores live
   WhatsApp creds in plaintext. Encryption at rest is not implemented.
5. **Web panel is plain HTTP; `/login` now issues a per-boot token, but the
   password is still accepted as a bearer token too** (back-compat with
   existing clients). Hardened but not production-safe to expose.
   Reverse-proxy with TLS + auth if ever exposed. `.replit` still maps
   port 3000 → 80.
6. **Gist data fetches vendored** (`data/`, see above). One remote fetch
   remains by design: the update check reads upstream `package.json` from
   `raw.githubusercontent.com` (`lib/client.js:4576`); `AUTO_UPDATE`
   defaults to `false`, so it only runs when the owner triggers an update.
7. **Update path.** `.update now confirm` still pulls upstream code;
   Heroku git remote embeds `HEROKU_API_KEY` in the URL
   (`lib/index.js:3579`). Owner-only + `confirm`-gated, implementation
   unchanged.
8. **Reconnect re-download of installed gists.** `.plugin` gate stops new
   installs; previously installed plugins are re-downloaded unpinned on
   every reconnect.
9. **LICENSE is the fork's choice, not upstream's grant.** Upstream has
   no LICENSE file. See `NOTICE.md`. Ask upstream to add one, or keep
   the fork private.
10. **Other gaps:** Truecaller OTP flows have no local guard when the
    secret is unset; `genNum` magic string and sticker pack-ID hash
    untouched; auto-reply handlers still fire for strangers (only their
    configuration is gated); `tog` must never be delegated via `zushi`;
    `backup.js` / `gauth` / `ytlogin` / `ss` / `upload` / `apk` /
    `media.js` temp-dir sharing need lib-level verification or an owner
    decision.

## How to verify the claims above yourself

```sh
# no telemetry / dev backdoors / onrender live calls
grep -rn "levanter.site\|levanter-plugin" --include="*.js" lib plugins | grep -v CLEAN
grep -rn "918136962641\|120363400231018732\|120363306546348640" --include="*.js" lib plugins
grep -rn "levanter.onrender.com" --include="*.js" lib plugins | grep -v CLEAN-P2 | grep -v "disabled in this build" | grep -v "^.*://" | head
# syntax
find . -name "*.js" -not -path "./.yarn/*" -exec node --check {} \;
# Baileys swap
grep -n "baileys" package.json
grep -rn "bitbucket" package.json Dockerfile   # must return nothing
grep -n "git clone" Dockerfile                 # must return nothing
```
