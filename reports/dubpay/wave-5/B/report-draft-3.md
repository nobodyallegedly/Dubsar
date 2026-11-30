# DubPay W5-B3: the split cMIP, draft 3: report

*DubPay's session W5-B3, 30 November 2026. A record of work and a proposal, DubPay's; nothing here is decided. CC BY 4.0. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Marks: TRACED, COUNTED, INFERRED. Used is not checked.*

## What changed, and why

`answers.md` answers every finding: 21 accepted, 3 in part.

- **B1:** payout parts are read in order (the payee's line, `prev`); the part that takes them over the due is refused alone. c37 is now settled.
- **B2:** lines of zero are not stated, in text and checker; stating one is not valid.
- **B3:** S20 reads no ending (5.10.6): the text gives way to the core. Money after an ending stays held (S18).
- **B4:** §3.2 says this cMIP does not answer "What do these words say?"; new S21 gives the plan for people, labelled as the parameters.
- **M3:** no defaults; seven new stand-in files, listed per case. **70 of 105 cases rest on K3 for a Money act (F3); 72 on some stand-in** (COUNTED).
- **M6:** of two splits of one payment, the later is refused.
- **M1, M2:** 19 cases added.

## The checker

```
node tools/dubpay/wave-5/split/check-draft-3.mjs
```

**105 cases, 105 match; 37 must fail; 86 mutants over 21 rules, each told apart by a case; no crash; 11 of 11 answer words; 40 suite steps unchanged.** Exit 0. COUNTED.

A mutant is a rule removed or read another honest way, draft 2's readings among them. A case matches only where its answer is expected, a mutant of its named rule changes it, and its stand-in list is exact. c91 and c92 decide the largest remainder. A match says text and vectors agree, never that the cMIP works.

**Flips** (scratch copies, `node tools/dubpay/wave-5/split/check-draft-3.mjs <copy>`), COUNTED:

| Flip | Result |
|---|---|
| c91's lines set to the stake's order | `MISMATCH c91`, 104 match, exit 1 |
| c91's named rule S8 set to S7 | `MISMATCH c91 … DID NOT decide it`, exit 1 |
| c37 back to draft 2's "not shown, owed 340" | `MISMATCH c37`, exit 1 |

By hand, agreeing with the checker: c91, R 3, parts 4:3:3: 1.2, 0.9, 0.9, the two units to the 0.9s: 1, 1, 1. c89, R 6: distributor 0, not stated; owners 3.6, 2.4: 4, 2.

## Not accepted, and why

- **B4, in part:** S21 is not called a reading of the words: the grammar does not read them (5.2.2), and the plan is the socket's parameters (§4). Question 2.
- **M2, in part:** a waterfall split cannot name two receipts: `settlement` holds one fingerprint (§4.3).
- **W9, in part:** the carried stand-ins naming draft 1 are drafts 1 and 2's, unchanged; new draft-3 files carry the label and the declaration.

## Questions for the MOR lead (one batch)

Draft 2's seven and the stranger's six, merged (B3 not asked: 5.10.6 settles it); DubPay's lean after each.

1. **F3** (draft 2's 1, stranger's 1): how does a Money act made for an agreement count in its name, when K3 takes only a Statement? *Lean:* a power sort for other layers' acts.
2. **F19, F13** (draft 2's 2, stranger's 2): may a K1 cMIP read its parameters only, and name others in them? *Yes.*
3. **F14, F15** (draft 2's 3, 4): may K1 accept other answers, as K2 may, and trust as K3 does? *Yes.*
4. **F16** (draft 2's 5): is a split's match a check under K1, valid or not valid? *Yes.*
5. **F17** (draft 2's 6): should a line show a K1 cMIP's parameters? *Yes.*
6. **F4** (draft 2's 7, stranger's 4): are Envelopes' `refs` and `prev` fields of a Money act? *Every act's.*
7. **F21** (stranger's 5): how is a Money act anchored to an agreement's clock? *Through what names it.*
8. **F20** (stranger's 6): whose question is which filling a sale belongs to? *A knot from the buyer's assent.*
9. **F6** (new): may a payee-side `to` name a listener, given rule 12's "a payee adds none"? *No.*
10. **F11** (new): may a cMIP answer fork for two unordered parts that cannot both stand? *Yes.*
11. **F22** (new): may a declaration turn on the parameters? *Yes.*

**For Nobody, allegedly: none.** His lines answer each: "In agreements, everything is a cMIP. Never to be used bare"; "It”s often my reply “use the core differently then." (MOR `docs/lead/principles.md`, main 7a5edf99).

## Before calling it final

A session that has not seen this reasoning reads `split-draft-3.md` against `vectors-draft-3.json`, the acts and `answers.md` (`docs/dubs/common.md`, "Final").
