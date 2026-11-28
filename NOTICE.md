# NOTICE — read before treating this fork as "MIT licensed"

This repository is a **clean fork of upstream `lyfe00011/levanter`**,
branch `master` at commit `7a790a4a` (2026-11-28), version 6.2.5.
The changes this fork makes are listed in `CHANGES-FROM-UPSTREAM.md`.

## The licence situation, stated plainly

- **The original upstream repository carries NO LICENSE file.**
  GitHub reports its licence as `null` for `lyfe00011/levanter`.
  Upstream never granted a licence in the repository itself.
- **The MIT `LICENSE` file in this repo is applied by this fork, not by
  upstream.** It follows the `"license": "MIT"` declaration that upstream
  put in `package.json` (with an empty `author` field), and it names
  `lyfe00011` as the copyright holder. No copyright year is stated,
  because upstream published no licence text from which a year could be
  taken.
- **This is not a claim that upstream granted MIT terms.** Strictly, code
  shipped without a licence is all-rights-reserved by default. Applying
  MIT here is the fork's choice, made so the cleaned code can be shared
  and reviewed — it is not upstream's grant, and it does not settle the
  legal question.
- **The owner may replace this licence.** The safest resolutions are:
  (1) ask upstream (lyfe00011) to add a LICENSE file to
  `lyfe00011/levanter`; (2) keep this fork private (review-only), where
  the licence question blocks nothing; (3) accept the residual risk of
  publishing a derivative of unlicensed code with this notice attached.
  Until one of these is settled, do not present this fork as cleanly
  MIT-licensed without this notice.

## What the fork changed

See `CHANGES-FROM-UPSTREAM.md` (telemetry removed, developer backdoors
removed, secrets moved to environment variables, web panel hardened,
dangerous plugins gated, Dockerfile rewritten, Baileys dependency
swapped to the published package) and `REVIEW-NOTES-v2.md` (what is
fixed vs. what is still open).
