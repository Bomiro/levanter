# data/ — vendored data files (CLEAN-P2-VENDOR)

These files were previously fetched at runtime from the original developer's
public gists. They are now bundled in the repo so the bot never contacts the
developer's gist URLs at runtime. No code is vendored here — data only.

- `blocked-numbers.json` — list of phone numbers excluded from "established user"
  checks (`lib/client.js`, `botState.bbb`). Verbatim copy of the dev's gist
  `9d16ac79009176d1eaf4fac7a09222dc` (2026-11-28). The numbers were already
  public in that gist; prune the list if you do not want it.
- `external-plugins.json` — external-plugin list (`lib/client.js`
  `loadExternalPlugins`). Ships EMPTY on purpose: this fork never
  auto-downloads plugin code from remote URLs on first connect. The upstream
  list named 18 plugins; their code was NOT vendored (see
  `audit/16-residuals.md` for the names). Add entries deliberately, or use
  the gated `.plugin` command instead.
- `welcome-message.txt` — message sent to the bot owner on first connect
  (`lib/client.js`, `isNew`). NOT a verbatim copy: the dev's gist
  (`c6c1ce9450214f122f0815a72b985dd5`) advertised the dev's Telegram
  group/channel and levanter.site, so it was replaced with this neutral text.
- `word.txt` — word list for the `.wcg` word-chain game (`lib/wcg.js`).
  Verbatim copy of the dev's gist `dc86b4db7c6eafe5a57c3390adb26dfb`
  (2026-11-28, 1,316,811 bytes). If this file is missing the game reports
  "word list unavailable" instead of downloading anything.
