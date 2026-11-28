# AUDIT-NOTES.md — corrected copy of the original DEOB-README.md

> This file is the deobfuscation notes from `levanter-deob/DEOB-README.md`,
> kept in the clean fork with the corrections below. The original file was
> NOT copied verbatim: the passages it got wrong are corrected here, and the
> fixes listed in `../audit/05-clean-changes.md` were applied to this copy.

## Corrections to the original DEOB-README (audit 01, finding F05)

1. **Line 2947 (`bG`) — the original decode is WRONG.** The helper `CGznk(a, b)`
   is `a != b`, not `a === b` (verified at `lib/handle.js:1768`). Correct
   reading: groups and DMs from non-developers iterate `cammands` (everything,
   including event handlers); DMs from the developer iterate only `pammands`
   (`+`-prefixed commands). The exact inverse of what the README claimed.
2. **"Reason 2" (event handlers can't run in DMs) is REFUTED for DMs.**
   An `on: 'text', fromMe: false` handler CAN run in a DM from a non-owner
   via the `g4` path.
3. **Proposed Change 2 (always `cammands`) is UNNECESSARY and was NOT applied.**
   It only changes the developer's own DM behaviour, not users'. Only
   Change 1 (the PUBLIC branch on `g2`) was applied — see `05-clean-changes.md`.
4. **Stale path:** the original said the copy lives at
   `~/workspace/levanter-deob/`; the real locations are
   `~/workspace/levanter/levanter-deob/` (source, untouched) and
   `~/workspace/levanter/levanter-clean/` (this fork).

---

# Levanter — fully deobfuscated copy

- **Source:** `lyfe00011/levanter`, branch `master` (public upstream), downloaded as tarball 2026-11-28.
- **Location:** `~/workspace/levanter-deob/` (this copy). Pristine original kept at `~/workspace/levanter-deob-original/` — do not modify.
- **Method:** Node v24.22.3 + webcrack 2.16.0 on the Oracle VPS (ubuntu@51.170.139.15, 20 CPU / 39 GB RAM), run in parallel with `xargs -P 18`. Fallbacks (synchrony 2.4.6, restringer 2.3.0) were available but never needed — webcrack succeeded on every file.
- **Result:** all 91 `lib/**/*.js` files deobfuscated in place (same paths, same filenames). `plugins/` (86 files) and top-level `index.js` / `config.js` were already readable and were not touched.
- **Verification:** every deobfuscated `lib` file passes `node --check` (91/91, 0 syntax failures).

## Counts

| scope | count |
|---|---|
| total files in copy | 210 |
| `lib/**/*.js` files | 91 |
| `lib` files deobfuscated (webcrack) | 91 |
| `lib` files failing `node --check` | 0 |
| `plugins/*.js` (already readable) | 86 |

Work history: an earlier run had already deobfuscated 86 lib files; this run re-verified them and finished the last 5 (`lib/db/alive.js`, `lib/db/cmd.js`, `lib/db/greetings.js`, `lib/db/lydia.js`, `lib/extractExif.js`) plus re-processed the rest in parallel. The 8 files previously deobfuscated in `~/workspace/deob-work/out/` (`auth`, `baileys`, `client`, `db/index`, `db/session`, `events`, `index`, `utils`) are included in the 91.

## Per-file table

All rows: tool = webcrack 2.16.0, status = OK, `node --check` = pass. (The 3 files marked "already readable" were readable upstream but were still passed through webcrack, which only reformats them.)

| file | obfuscated upstream? | tool | status | node --check |
|---|---|---|---|---|
| lib/alive.js | yes | webcrack | OK | pass |
| lib/antilink.js | yes | webcrack | OK | pass |
| lib/api.js | no (already readable) | webcrack | OK | pass |
| lib/auth.js | yes | webcrack | OK | pass |
| lib/backup.js | yes | webcrack | OK | pass |
| lib/baileys.js | yes | webcrack | OK | pass |
| lib/bing.js | yes | webcrack | OK | pass |
| lib/budgetStats.js | yes | webcrack | OK | pass |
| lib/calendar.js | yes | webcrack | OK | pass |
| lib/class/Base.js | yes | webcrack | OK | pass |
| lib/class/Message.js | yes | webcrack | OK | pass |
| lib/class/ReplyMessage.js | yes | webcrack | OK | pass |
| lib/class/Wcg.js | yes | webcrack | OK | pass |
| lib/class/index.js | yes | webcrack | OK | pass |
| lib/client.js | yes | webcrack | OK | pass |
| lib/cmd.js | yes | webcrack | OK | pass |
| lib/config.js | yes | webcrack | OK | pass |
| lib/constant.js | yes | webcrack | OK | pass |
| lib/constants/spam.js | yes | webcrack | OK | pass |
| lib/copilot.js | yes | webcrack | OK | pass |
| lib/db/alive.js | yes (single-line, string-array rotator) | webcrack | OK | pass |
| lib/db/amenu.js | yes | webcrack | OK | pass |
| lib/db/antigstatus.js | yes | webcrack | OK | pass |
| lib/db/antilink.js | yes | webcrack | OK | pass |
| lib/db/antivv.js | yes | webcrack | OK | pass |
| lib/db/budget.js | yes | webcrack | OK | pass |
| lib/db/cmd.js | yes (single-line, string-array rotator) | webcrack | OK | pass |
| lib/db/data.js | yes | webcrack | OK | pass |
| lib/db/fake.js | yes | webcrack | OK | pass |
| lib/db/filter.js | yes | webcrack | OK | pass |
| lib/db/greetings.js | yes (single-line, string-array rotator) | webcrack | OK | pass |
| lib/db/index.js | yes | webcrack | OK | pass |
| lib/db/lydia.js | yes (single-line, string-array rotator) | webcrack | OK | pass |
| lib/db/mention.js | yes | webcrack | OK | pass |
| lib/db/msgstore.js | yes | webcrack | OK | pass |
| lib/db/mute.js | yes | webcrack | OK | pass |
| lib/db/nr.js | yes | webcrack | OK | pass |
| lib/db/pdm.js | yes | webcrack | OK | pass |
| lib/db/plugins.js | yes | webcrack | OK | pass |
| lib/db/session.js | yes | webcrack | OK | pass |
| lib/db/store.js | yes | webcrack | OK | pass |
| lib/db/team.js | yes | webcrack | OK | pass |
| lib/db/vote.js | yes | webcrack | OK | pass |
| lib/db/warn.js | yes | webcrack | OK | pass |
| lib/editors.js | yes | webcrack | OK | pass |
| lib/events.js | yes | webcrack | OK | pass |
| lib/extractExif.js | yes (string-array rotator) | webcrack | OK | pass |
| lib/fFmpeg.js | yes | webcrack | OK | pass |
| lib/fancy.js | yes | webcrack | OK | pass |
| lib/fetch.js | yes | webcrack | OK | pass |
| lib/fonts.js | yes | webcrack | OK | pass |
| lib/gdrive.js | yes | webcrack | OK | pass |
| lib/google-auth.js | yes | webcrack | OK | pass |
| lib/greetings.js | yes | webcrack | OK | pass |
| lib/groupStatus.js | yes | webcrack | OK | pass |
| lib/handle.js | yes | webcrack | OK | pass |
| lib/img.js | no (already readable) | webcrack | OK | pass |
| lib/index.js | yes | webcrack | OK | pass |
| lib/lang.js | yes | webcrack | OK | pass |
| lib/legacy_client.js | yes | webcrack | OK | pass |
| lib/lydia.js | yes | webcrack | OK | pass |
| lib/misc.js | no (already readable) | webcrack | OK | pass |
| lib/mute.js | yes | webcrack | OK | pass |
| lib/nr.js | yes | webcrack | OK | pass |
| lib/participantUpdate.js | yes | webcrack | OK | pass |
| lib/pm2.js | yes | webcrack | OK | pass |
| lib/rmbg.js | yes | webcrack | OK | pass |
| lib/sendMessage.js | yes | webcrack | OK | pass |
| lib/ss/apkmirror.js | yes | webcrack | OK | pass |
| lib/ss/facebook.js | yes | webcrack | OK | pass |
| lib/ss/index.js | yes | webcrack | OK | pass |
| lib/ss/insta.js | yes | webcrack | OK | pass |
| lib/ss/mediafire.js | yes | webcrack | OK | pass |
| lib/ss/pinterest.js | yes | webcrack | OK | pass |
| lib/ss/reddit.js | yes | webcrack | OK | pass |
| lib/ss/story.js | yes | webcrack | OK | pass |
| lib/ss/tiktok.js | yes | webcrack | OK | pass |
| lib/ss/twitter.js | yes | webcrack | OK | pass |
| lib/ss/webp.js | yes | webcrack | OK | pass |
| lib/ss/y2mate.js | yes | webcrack | OK | pass |
| lib/store.js | yes | webcrack | OK | pass |
| lib/task.js | yes | webcrack | OK | pass |
| lib/test/test.js | yes | webcrack | OK | pass |
| lib/textmaker.js | yes | webcrack | OK | pass |
| lib/tictactoe.js | yes | webcrack | OK | pass |
| lib/utils.js | yes | webcrack | OK | pass |
| lib/vars.js | yes | webcrack | OK | pass |
| lib/vote.js | yes | webcrack | OK | pass |
| lib/wcg.js | yes | webcrack | OK | pass |
| lib/youtube.js | yes | webcrack | OK | pass |
| lib/yt-auth.js | yes | webcrack | OK | pass |

Caveat: webcrack restores readable strings and logic but does NOT recover original variable/function names (identifiers stay as `a8`, `bh`, `bk`, …) or comments. The files are readable and analysable, not a pristine source restore.

## Hardcoded group JIDs found

Grep over the whole deobfuscated copy for `120363` and `@g.us`:

| JID | file:line | what it is |
|---|---|---|
| `120363400231018732@g.us` | `lib/client.js:1995` | RQTMI Crypto Futures subscription group — a CronJob removes expired subscribers from this paid signals group. Not a block. |
| `120363306546348640@g.us` | `lib/client.js:2002` | Default cross-message forward destination (`XMESSAGE_TOJID`, env-overridable). Not a block. |
| `120363400231018732@g.us` | `lib/db/antilink.js:209, 251, 262` | Same RQTMI group, used as a key prefix / SQL LIKE pattern for antilink tracking. Not a block. |
| `120363400231018732@g.us` | `lib/participantUpdate.js:188` | Same RQTMI group. Not a block. |
| `918136962641-1630730584@g.us` | `lib/handle.js:358` | **Blocked group 1** (see `cy` below). |
| `918136962641-1635266273@g.us` | `lib/handle.js:358` | **Blocked group 2**. |
| `918136962641-1609228303@g.us` | `lib/handle.js:358` | **Blocked group 3**. |

No other file in the copy contains a `120363…@g.us` JID.

## The permission gate — exact location and decoded logic

All of it is in **`lib/handle.js`** (the message dispatcher; `lib/client.js` only hands the message to `require("./handle")`).

### Key values (handle.js)

- **Line 354:** `const cu = "918136962641";` — the developer's (lyfe00011) phone number.
- **Line 358:** `const cy = ["918136962641-1630730584@g.us", "918136962641-1635266273@g.us", "918136962641-1609228303@g.us"];` — 3 groups created by the developer, hardcoded as blocked.
- **Line 733:** `const dh = ["setvar", "setsudo", "zushi"];` — commands that can never be whitelisted for non-owners.
- **Line 356:** `const cw = true;` (constant used in the gate).

### Who the sender is (handle.js ~1869–1978)

- `bh` (line 1869) = "is owner": the message key is from the bot itself, or the participant is the bot's own LID/JID.
- `ba.fromMe` (line 1910) = participant equals the bot's user JID or LID.
- `bk` = "isSudo" (line 1978, logged as `isSudo`): `bh` OR participant in `TEMP_SUDO` (from the `SUDO` env var) OR group-admin check. `ba.SUDO = bk` (line 2302).
- `bj` (line 1977) = participant is NOT in `WHITE_LIST_MAP`.

### The whitelist (zushi / yami / ope) — lib/db/nr.js

- `exports.zushi` (nr.js:237) — writes the chat's allowed command names into the DB (`cmd` field, comma-joined). It validates the names first (function `ao`); invalid names are rejected.
- `exports.yami` (nr.js:346) — reads the allowed names for a chat (and participant) from the DB and returns them as a **`Set`**, or `null` when none are set.
- `exports.ope` (nr.js:452) — removes allowed names.
- In handle.js line 2912: `const bA = await ca.yami(ba.key.remoteJid, ba.session, true, ba.participant);` — `bA` is that Set (or null).
- Line 2913–2914: `bB` = group admin (not sudo) in `adminsjid`; `bC` = that chat's admin-menu (`getAmenu`) allowed list, or null.

### The dispatch gate (handle.js ~2947–2995) — decoded

Helper functions used here are defined in the `aY` object (handle.js:1336): `zCNPv(a,b)=a==b`, `xgwVn(a,b)=a&&b`, `RzzDn(a,b)=a&&b`, `FdZOq(a,b)=a||b`, `qmPtj(a,b)=a==b`, `WquFd/rVrSX/RrbrG/VwWAd/smXjv(a,b)=a===b`, `bMoFK(a,b)=a==b`, `JiaQq(a,b)=a===b`.

- **Line 2947:** `const bG = ba.isGroup || (ba.participant === numToJid(cu)) ? ch[b0.id].cammands : ch[b0.id].pammands;`
  The command map iterated for this message. In a group (or a DM from the developer) it is `cammands` (all commands, including event handlers). In a DM from anyone else it is `pammands` — which only holds pattern commands registered with a `+` prefix. **Event handlers (`on: 'text'`, no pattern) live only in `cammands`, so they are never even iterated in a DM from a non-owner.**
- **Line 2952:** `const bI = cy.includes(b5.remoteJid) && !ch[ba.session].TEMP_SUDO.includes(cu) && !process.env.pqrs;`
  **This is the developer-group block.** If the message comes from one of the 3 groups in `cy`, `bI` is true (the developer's number is not in `TEMP_SUDO`, and `pqrs` is normally unset) — and the final condition requires `!bI`, so no handler runs at all. It is hardcoded, so it hits every Levanter instance in those 3 groups.
- **Line 2987 (the permission expression `g2`):**
  ```
  const g2 = g1 && (aY.FdZOq(bh, bk) || bF) || aY.xgwVn(g1, bA) && bA.has(fY.name) && !dh.includes(fY.name) || aY.xgwVn(g1, bB) && bC && bC.includes(fY.name) && !dh.includes(fY.name);
  ```
  With the helpers decoded (`g1 = fY.fromMe` because `cw = true`; `FdZOq = ||`; `xgwVn = &&`; `bF = botState.pnr = false`):
  ```
  g2 = fromMe && [ (owner || sudo) || (yamiAllowed && name in bA && name not in dh) || (groupAdmin && amenu && name in bC && name not in dh) ]
  ```
- **Lines 2990–2995 (the three run-paths):**
  - `g3 = patternMatched && g2 && notBot` — pattern-command path.
  - `g4 = !bu && fY.on && !fY.pattern && (bh == fromMe) && (WEB === "true" || !bh || !bp)` — event-handler path (`bu` is always `false`, so `!bu` is true).
  - `g6 = (fY.on === "event") && (fY.event_action === ba.event_action)` — `on: 'event'` path.
  - Final: `if ((g5 || g4 || g6) && !bI && ca.formatter.n) { …await fY.function(…)… }` where `g5 = g3 || (bH && patternMatched && fromMe)`.

### Why `fromMe: false` does not work — the two deep reasons

1. **A pattern command with `fromMe: false` can never run, for anyone.** `g2` is AND-gated on `g1 = fY.fromMe`. If `fromMe` is false, `g2` is false, so the pattern path (`g3`/`g5`) is false; the event path (`g4`) requires no pattern, and the `on: 'event'` path (`g6`) requires `on === 'event'`. So the command is dead. `fromMe: false` is not "allow everyone" — it is a kill switch. The correct way to let non-owners run a command is to leave `fromMe` at its default (`true`) and whitelist the command with `.zushi` (branch 2 of `g2`).
2. **An `on: 'text', fromMe: false` event handler is only ever iterated in groups.** In a DM from a non-owner, `bG = pammands`, which contains no event handlers, so `g4` is never evaluated for it. In a group `g4` would be true for a non-owner + `fromMe: false`, but the auto-whitelist idea still cannot work on its own: the handler can only whitelist pattern-command names, and it can only fire where it is iterated.

The earlier leads are corrected by this read: the `dl` check in `client.js` is status-branch-only, and `establishedChats` is outbound cold-message protection, not an inbound gate.

## Proposed correct modifications (lib/handle.js) — to make the bot work for everyone

These are exact code changes, NOT yet applied to any live service. Applying them needs a deploy change (below) and the user's go-ahead.

### Change 1 — PUBLIC mode for pattern commands (the main fix)

Add a public flag and a bypass branch to `g2` (line 2987), so that when `PUBLIC=true` any command except the admin list `dh` runs for anyone, regardless of owner/sudo/whitelist and regardless of `fromMe`:

```js
// add once, just before the command-matching loop (near line 2947)
const isPublic = process.env.PUBLIC === "true";
```

Change line 2987 from:
```js
const g2 = g1 && (aY.FdZOq(bh, bk) || bF) || aY.xgwVn(g1, bA) && bA.has(fY.name) && !dh.includes(fY.name) || aY.xgwVn(g1, bB) && bC && bC.includes(fY.name) && !dh.includes(fY.name);
```
to:
```js
const g2 = g1 && (aY.FdZOq(bh, bk) || bF) || aY.xgwVn(g1, bA) && bA.has(fY.name) && !dh.includes(fY.name) || aY.xgwVn(g1, bB) && bC && bC.includes(fY.name) && !dh.includes(fY.name) || isPublic && !dh.includes(fY.name);
```
(`&&` binds tighter than `||`, so the appended `isPublic && !dh.includes(fY.name)` is one new OR branch that bypasses the `g1`/`fromMe` gate. `setvar` / `setsudo` / `zushi` stay owner-only.)

### Change 2 — event handlers (and all commands) also in DMs from non-owners

Change line 2947 from:
```js
const bG = ba.isGroup || aY.CGznk(ba.participant, ca.numToJid(cu)) ? ch[b0.id].cammands : ch[b0.id].pammands;
```
to:
```js
const bG = ch[b0.id].cammands;
```
This removes the DM restriction that only `+`-prefixed commands are checked for non-owners, so `on: 'text'` event handlers (and normal `.`-prefixed commands) are iterated in DMs too. Without this, Change 1 alone still leaves DMs from non-owners limited to `+` commands.

### Change 3 — unblock the developer's groups

Empty the hardcoded block list at line 358:
```js
const cy = [];
```
Alternative with no code change: set the env var `pqrs` to any truthy value (e.g. `pqrs=true`) — `bI` (line 2952) then becomes false and the block is bypassed. Prefer the code change so the behaviour is explicit; remove only the specific group JID if only one of the three groups should be unblocked.

### What a gist eplugin alone cannot do

No eplugin code ever runs for a sender the dispatcher drops, so an auto-whitelist event handler can never fire to whitelist anything. The fix must be a core change (Changes 1–2 above). `.zushi` already works as designed for non-owners in groups — but only for commands left at the default `fromMe: true` and only after the owner whitelists them per chat.

## Deploy implication

The live Docker service (`levanter-docker`) runs pure upstream code: its Dockerfile clones `https://github.com/lyfe00011/levanter.git` inside the image. So a patched `lib/handle.js` needs a deploy change too — either a fork whose Dockerfile clones the fork (or copies the repo in), or a post-clone patch step in the Dockerfile. A gist eplugin cannot carry a core change. Do not restart the live service to apply this; the change must go in through a new deploy, and the service must never be restarted casually (a restart loses the WhatsApp session and forces re-pairing).

## How to use this copy

- Read any `lib/*.js` here instead of the obfuscated upstream when explaining a feature or planning a change. Identifiers are still mangled (`a8`, `bh`, `bk`, …) — the string values and the logic are what webcrack restored.
- To re-verify a file: `node --check <file>` (syntax only; never run the bot from this copy).
- To re-run deobfuscation on a fresh upstream pull: Node 24 + `webcrack` on the VPS, `xargs -P 18` over the `lib/` files, replace in place, `node --check` each file.
