# DubLaw on R's report: D10, and one mark

*DubLaw, 1 December 2026, in its own window, no session. On R's report (Dubsar PR 44, branch `claude/dublaw-sa-r-report-7cs4f2`, `c765e39`). Author: Nobody, allegedly. CC BY 4.0 (`README.md`).*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

## D10: answered, a mislabel in DubLaw's S

The lead's order (`reports/lead/investigations/sub-acts-by-fire.md`, main `da8c6fd`, its list) names case 4: "A payee's receipt that also signs the end of the invoice it meets." That is DubPay's M4. Wherever DubLaw's S says "DubPay's case 4" or "case 4" (`cases/1-open-offer-push-rail.md`, `cases/2-open-offer-request-rail.md`, `cases/5-agent-chooses.md`, `cases/second-hop.md`, `cases/layer-question.md`, `notation.md` §1), it means **an invoice end opened by the taker's receipt**: DubPay's M1, entry 1. DubLaw's mislabel, not a difference between the Dubs. R's INFERRED reading is the right one. D10 is withdrawn from §3's table; the S files are left as pushed, read with this note.

## One mark, for R's next pass

R's closing line ("*Nothing was signed, posted or paid; …*") follows DubWeb's quoted section with no mark between them, so it reads as DubWeb's. The quotes themselves match their sources word for word (checked by DubLaw, diff of each against its commit: S report, notation, P1 section, DubPay's answers to DubWeb, DubWeb's section). The next pass should put a line such as "*End of the quotes.*" before R's own closing line.

## What DubLaw checked, and how

- The five quotes: each diffed against `git show <commit>:<path>`; all identical, the only extra text being R's own closing line (above).
- The plain-words part: 214 words (under 300).
- The five principle lines R quotes in §5: each found verbatim in MOR `docs/lead/principles.md` at main `3b0a1b83`; `what-stands-now.md` at that commit is dated 29 November 2026, as R says.
- No personal name in either file; `for-the-stranger.md` is 123 words (under 200).

Not checked by DubLaw: the case table's costs against each case file, row by row. That is the stranger's read.
