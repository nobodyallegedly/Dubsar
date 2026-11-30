# DubPay W5-C2: the custody cMIP, draft 2: report

*DubPay's session W5-C2, 30 November 2026. The stint's wish, his words (26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." The session's words unless quoted. Marks: TRACED, COUNTED, INFERRED. Used is not checked. Licence: CC BY 4.0.*

## What changed, and why

`custody-draft-2.md` answers the stranger's twenty-one findings, one by one in `answers.md`: 19 accepted, 2 in part, none refused (COUNTED). Draft 1's files are unchanged.

- **Routing (B1).** Replacing the routing declaration is a lock change only where the new one, run on the bytes the payer saw, gives another entry (draft 14 rule 29: "no longer follows"). New stand-in S-C8.
- **Fork message (B2).** The payer pays the entry rule 3 gives, never the vault where rule 3 does not give it.
- **Acknowledgement (B3).** Draft 14's "whatever acknowledgement keeps it visible as disputed (Identity rule 34)" carried into the definitions, C3, C5, C7 (a), C13.
- **Good faith (M1).** Said plainly: this cMIP narrows the core's sentence; after an anchored lock change, a payer with no anchor and no receipt of the owner's bears the loss.
- **Also:** each lock change on its own clock (M3); "earlier" is ancestry (M4); "cannot tell" gives no yes (M6); draft 14's stated costs back (M2).
- **Part 13** adds F13 to F20.

## The checker (COUNTED)

`node tools/dubpay/wave-5/custody/check-draft-2.mjs`: **52 cases, 52 match, 0 mismatch; 47 mutants over 13 rules, none left that no case tells apart; every rule decides a case under its own name; exit 0.** The run fails if a case's named rule did not decide it, or a mutant changes nothing. The stranger's probes P1 to P4 are K39 to K42. Draft 1's checker still gives 38 of 38.

**Flips**, on copies in the scratchpad, each run as `node tools/dubpay/wave-5/custody/check-draft-2.mjs <copy>`:

- K44's `stood`, true to false: `MISMATCH K44`, 51 match, 1 mismatch, exit 1.
- K40's rule, C5 to C9: `MISMATCH K40 [named C9: DID NOT decide it]`, 51 match, 1 mismatch, exit 1.

## Not accepted, and why

- **M7, in part.** C11 no longer claims rule 5's second condition, but keeps reading Identity's "counts only while its signer's chain keeps it valid" by C5 to C10: without a clock, nothing else says whether a refund came before the payer's rotation (TRACED).
- **M11, in part.** Part 12 says it reads v38 off-pin; naming a suite in `PINS.md` is the Dubsar Suite lead's.

## Questions for the MOR lead (one batch, the session's and the stranger's merged)

1. **Custody's row and field** (F1; draft 1's 1). A custody declaration in the chain key's slot, and task 17's row? *Lean:* as S-C3.
2. **"Showed at payment"** (M1; draft 1's 2, the stranger's 1). May a custody cMIP read it as "shown by the owner's receipt or an anchor no later than the point"? *Lean:* yes, said plainly in rule 5 and here.
3. **Where no custody answers** (M9, M10, F16 to F18; draft 1's 2, the stranger's 4). None named, or parameters outside the grammar: what is "as the chain stood", who warns the owner, who answers for an agreement's pointer? *Lean:* every lock change not anchored; rule 17 warns; the agreement's power cMIP (K3).
4. **Rule 34's rescue for money** (B3; the stranger's 2). Does the next pass keep draft 14's clause? *Lean:* yes, in the core.
5. **The refund route** (M7; the stranger's 3). With rule 16 deeming rule 5's first two conditions met, is custody asked? *Lean:* only on when the route's receipt stopped counting.
6. **Suite step 1.5c** (F6; draft 1's 4). *Lean:* "void after the rotation, holding no pointer, acknowledged or not".

Dropped: draft 1's MUST-or-SHOULD (rule 11 leaves it to the cMIP) and the number (the lead gives 17).

**For the Dubsar Suite lead:** `PINS.md` names no suite version (M11).

**For Nobody, allegedly: none.** MOR's `docs/lead/principles.md` (main 9ceb53b3): question 2 by "Agreed. Whatever the verifier can do alone is always best." (an anchor is what a verifier checks alone); if the lead finds it pulls against "Protect the unknown parties.", it reaches him naming that line. Questions 3 to 6 by "Are you creating rules for exceptions that are covered by logic?"; question 1 by "simple rulebook becomes complicated if cMIP ends up in it. it's all so simple... ingrdients for cMIPs that is it".

## Checks before the push

Diff read for a key, signing words, a key file, an address or port, real money and his personal name: none. Only new files; nothing of draft 1, the stranger's or the core changed.
