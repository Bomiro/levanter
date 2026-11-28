# Levanter — clean v1 — REVIEW ONLY (private repo)

Source: lyfe00011/levanter v6.2.5, deobfuscated copy, cleaned per audit 01 only.
Full audit reports: ~/workspace/levanter/audit/ (01-06).

## Fixed in this version
- Telemetry removed (levanter-plugin.levanter.site /analytics, /xerror, /botter)
- Dev number 918136962641 + 3 blocked groups + kill-switch removed (env DEV_NUMBER, empty by default)
- Remote session download from api.levanter.site removed; local session only
- Brainshop default key + x-session-guard token removed (env-only)
- AUTO_UPDATE default false
- PUBLIC mode added (config PUBLIC=false default; setvar/setsudo/zushi stay owner-only)
- iChecker gate removed; anti-debug preambles stripped from 78 lib files (fixes ReDoS hang at require())
- RQTMI group, dev Telegram/WhatsApp links removed
- node --check: 179/179 pass

## NOT yet fixed — Phase 2 (in progress, see levanter-clean-v2)
- Hardcoded keys: OMDB, OpenWeatherMap, Imgur Client-ID, Truecaller, APKMirror password
- Web panel default password "levanter" (lib/bing.js) — must require env PASSWORD
- levanter.onrender.com proxies (fetch fallback, ss/* scrapers, Lydia, dall3, editors, url upload)
- .plugin installs arbitrary gist code; auto_vv forwards view-once publicly; setvar/allvar
- Dockerfile clones upstream (would overwrite this fork); Baileys is a private Bitbucket fork (yarn install cannot fetch it)
- Credentials stored plaintext in database.db; no LICENSE file upstream (package.json claims MIT, GitHub license: null)
- Media files (media/*.mp4, media/black.jpg) NOT included in this push (snapshot push is text-only)

## Do NOT run / do NOT make public yet
