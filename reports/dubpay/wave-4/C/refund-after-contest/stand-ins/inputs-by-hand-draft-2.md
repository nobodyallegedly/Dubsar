# Stand-in: the declaration form, and the inputs the vectors give by hand, draft 2

*DubPay, wave 6, session B, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A stand-in, not part of the cMIP's text (`../refund-after-contest-draft-2.md`); swapped when what it waits for is written. Built on Agreements draft 26 (MOR `bbcdb0a0`) and Money draft 15, third pass (MOR `31cdcbf0`), drafts, not a frozen core. It replaces, for draft 2, draft 1's `declaration-form.md` and `contest-answer.md`, which stay unchanged beside it for draft 1. One file beyond the prompt's hand-back list, added because `docs/dubs/cmip-form.md` (parts 6 and 10) asks that every stand-in be in a file of its own (the text's F10).*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly)

## 1. Stand-in: declaration form, waits for Development

**Label:** stand-in: declaration form, waits for Development (draft 26, §7, third line, "How a cMIP declares what it needs"; 5.8.6; §6's opening). TRACED. Each need stated in plain words, and nothing more.

**Refund after a contest, draft 2** (main task K7; second socket K3; a K1 part):
- **A clock**: where the power's parameters set `decide_by` or `release_by`, and where the body's part reads a window (BC-9, `contest_window`); Terms that set one and state no clock: **invalid** (5.8.6). Not needed otherwise.
- **No keeper.**
- **Beyond §6's K7 and K3 rows**: the inputs of section 2 below, each another cMIP's or another layer's answer. Draft 1's three questions for Development stand (a need conditional on parameters; a need for another cMIP's or layer's answer; one cMIP in two sockets, and now a part of a third, declaring once or once each).

## 2. Stand-in: the inputs, given by hand in the vectors

**Label:** stand-in: answers of other cMIPs and layers, written by hand in each case's `env` (`../vectors-draft-2.json`, `env_defaults` and each case's `env`), and read by the checker as given; waits for each to be run on the acts. The same device as DubPay's `reports/dubpay/wave-5/D/stand-ins-draft-2/S-C6-rail-answer-in-vectors.md` and draft 1's `env.decision`. None is computed by the checker; none is a verdict of the core.

| `env` field | Stands for | Values | Waits for |
|---|---|---|---|
| `cmip_held` | whether the verifier holds this cMIP (§3.6) | true, false | nothing: a verifier's own state |
| `judge_held` | whether the verifier holds DubLaw's judge cMIP (J-0 to J-11) | true, false | nothing |
| `judge[D]` | the judge's K3 answer for decision D: in its turn, by the judge whose turn it is, one per matter (J-3, J-5, J-7) | `valid`, `not valid`, `unchecked` | DubLaw's judge run on the acts; its next draft, for a decision after a waiver (F5) |
| `contest[C].counts` | DubLaw's kind on standing (BC-2; KC-2, KC-5; 5.14.1, K5's answer behind it) | `shown`, `not shown`, `unchecked` | DubLaw's kinds run on the acts; a claimants' spot cMIP (DubLaw's `stand-ins/claimant-spot.md`) |
| `contest[C].valid` | DubLaw's kind on the contest's form and matter (BC-1, BC-3, BC-4, BC-5; KC-1, KC-3) | `valid`, `not valid`, `not shown` (BC-4), `unchecked` (an act named not held) | the same |
| `rail[R].answer` | the rail Module's answer on receipt R's proof (Money rule 9) | `valid`, `invalid`, `pending`, `unknown` | the payment cMIP (task 6) and rail Modules whose rule runs on a test proof |
| `rail[R].amount` | the amount the payment moved, as that answer states it (rule 9; rule 11: never the receipt's `amount` field) | Money's amount form | the same |
| `rail[R].entry` | the entry the payment reached, as that answer will state it: **coming** (the MOR lead, DubPay's plan, "Money draft 15, third pass, pinned"); not in rule 9 at `31cdcbf0`. Absent: not stated, and R2 or R3 answers **unchecked** (F2) | a test name: `pointer:<identity>/rail-N`, `vault:<identity>/<module>`, `route:<address>` | Money's next pass (rule 9); for a payment to a refund route, what `paid` names (the routing cMIP's S-R5) |
| `routing[R]` | the routing cMIP's R10 answer where a payment to a refund route landed in the payer's vault entry (above the payer's limit on that rail) | `the payer's vault entry, R10`, or absent | the routing cMIP run on the payer's chain (`reports/dubpay/wave-5/A/routing-draft-2.md`) |
| `baker[C]` | Envelopes' answer on the holder of the baker's rights at the act the contest relies on (draft 1's `baker-holder.md`) | `holder`, `not holder`, `unchecked` | Envelopes |
| `clock_latest` | the clock's latest point the verifier holds, against which `decide_by` and `release_by` are read, per clock (draft 1's `clock-and-anchoring.md`) | a plain number on `clock:test-1` | draft 26 §7's first two lines |
| `anchor[act]` | an act's anchoring to the Terms' clock, for BC-9's window (5.8.5); an act absent is not anchored | a plain number | the same; DubLaw's contests' draft 2 for the assent's anchoring (F4) |
| `ending_met` | K4's answer: acts enough to meet the ending condition are held (5.5.2) | true, false | a K4 cMIP run on the acts |
| `after_ending` | the releases shown after those acts, the order 5.6.4 reads from knots or anchorings (5.13.3), given by hand | a list of act ids | the knots or anchorings in the acts |

**What the checker still computes itself**, as shortcuts labelled in its head: Money rule 15 (settled or not: an invoice end by the invoice's signer naming a receipt that answers it, valid, moving at least its amount), rule 16's "brought in by the payer" (the receipt's signer is not the one the entry paid belongs to, the routing cMIP's S-R10), 5.7.1, 5.7.2, 5.2.1, 5.8.6, and 5.5.3's "dissolved only where K4 answers valid and the obligation part answers met or none". Each is a reading of a pinned rule as code, not the core's verifier.

**On the swap**: each `env` field goes as its cMIP or layer can be run on the case's acts; the checker then reads the answer from that run, never from `env`.
