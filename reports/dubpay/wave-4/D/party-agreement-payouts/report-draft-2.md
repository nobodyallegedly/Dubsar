# DubPay, W6-C: payouts to a party that is an agreement, draft 2: report

*DubPay's session W6-C, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. For DubPay and the Dubsar Suite lead. A proposal. Marks: TRACED, COUNTED, INFERRED. Used is not checked.*

**The wish** (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

> His words: "This version of agreements is not to be used bare. Big warning needs to be placed on it." and "If agreements it’s always a cMIP".

## The ground, checked

Each SHA-256 by `sha256sum` over `git show`, matching `PINS.md` at Dubsar main `cad1756`: draft 26 at MOR `bbcdb0a0` (`8f542923…`); Money draft 15 at `31cdcbf0` (`36779977…`); the header at `833b5755` (`7514417a…`); v38 at `c894ab4c` (`18d5f16b…`); the lead's files at MOR main `7ae27b9c`. The spec at `b7e9fd9`; the split at `630632d`; DubLaw's BV at `3f7d82c`, its answers at `a2b0bbb`.

## What changed, and why

Draft 2 executes the spec's items. **1.** The Money act is a receipt answering an invoice serving V's Terms, settled whole or not (rule 15); the netted fee has no rule in draft 15 (F1). **2.** PA-R2 replaced: the payee is **B itself**, by an invoice `for` B counting in B's name as the split's S12 reads it, at B's pointer (S3). **3.** PA-R15 to PA-R18, new: each due fallen due is met (B's invoice settled, or B's release toward the payer) or not met, with its ground; a payment into the hold meets nothing; nothing lapses. PA-R5, PA-R8, PA-R10, PA-R11 and the two end parameters are gone (5.5.3); PA-R20 keeps what is left of PA-R10. **4.** PA-R19, the breaking point: B dissolved while owed leaves the due unmeetable and V undissolvable. **5.** `for` alone. **6.** The release kind's `content` closed (PA-R7). **7.** Overtaken by the pin: the header at `833b5755` has A2 on `for` alone (F8). Six stand-ins; draft 1 untouched.

## The vectors and the checker (COUNTED)

`node tools/dubpay/wave-4/party-agreement-payouts/check-draft-2.mjs`, from the repository root:

| Cases | Match | Words | Rules named | Mutants | Told apart |
|---|---|---|---|---|---|
| 85 | 85 | valid 13, not valid 25, not shown 6, unchecked 13, fork 1, met 9, not met 18 | 16 of 16 | 51 | 51 of 51 |

A case matches only where its answer is expected and its named rule's mutants change it. Stand-ins read: `dissolved-answer-for-k1` 49, `release-kind` 27, `power-for-money-acts-draft-2` 25. **The flip**, on a copy: PA-52's answer and PA-50's named rule flipped: 83 of 85, both fail, exit 1.

**Draft 1's 44** are kept, their acts rewritten to draft 15's statements; **23 changed**, each marked `changed` with its reason: to B's root (PA-01, 04, 05, 12, 14, 18); the rule renumbered (PA-15, 25, 27, 34, 44); valid turned not valid by item 4 (PA-26, 42) or by rule 15 (PA-38); the obligation asked instead of `goes` (PA-28, 31, 32, 33); the reason, qualifier, rule or acts (PA-03, 21, 30, 35, 43).

## DubLaw's W-01 to W-05, from Money's side

On DubLaw's acts (PA-W01 to PA-W05). **W-01, W-02, W-03 and W-05 agree**: the fee in the hold is one obligation not met, V not dissolved whatever its condition answers; B, held open by NE-3, can still be paid; acts shown before B's dissolution keep the fee met. **W-04 agrees with one condition Money adds**: "released (met)" holds where the holder's payout is settled by B's own end (PA-56) or B released toward the payer (PA-57); a release toward the payee alone is not met (PA-55). PA-W06 adds B's where (5.8.2).

## Suite steps naming a payment to an agreement

3.9al: **pass in part** (the old band paid as itself while held open, PA-72). 3.9am: **pass in part** (draft 1's break gone). 3.7g, 3.7r, 3.9v, 7.7d, 7.8, 7.8a: **does not fit** this socket: the split's. None fails.

## Friction (part 13 of the text; INFERRED, each with a lean)

Pin over spec: **F8** the header's A2; **F10** no power is unchecked at the pin (the lead's answer, not yet pinned: not valid); PA-21's qualifier. The spec's list: **F1** the rail fee; **F2** a due B can never be paid (DubLaw's question 1 cited); **F3** the order of a release and its receipt; **F4** a holder who is no party; **F5** the engagement is no obligation. Spec silent, stopped: **F6** which due an invoice pays; **F7** "named by a valid release" is unreadable from a receipt; **F11** a receipt alone never settles; **F15** the word for a due not yet due; **F16** B alone releases toward the payer; **F17** no lapse. Header: **H1** M1 writes `neither` of a party agreement payee; **H2** A6 against the price; **H3** no line for the hold or met or not met.

## Questions for the MOR lead (one batch, through the Dubsar Suite lead)

Each passed the gate (`docs/lead/principles.md`); DubLaw's K4 question is cited, not asked again.

1. **Which due an invoice pays** (F6): a due is no act. By amount alone, or by a knot (Envelopes' `refs`, as the split's F4 reads it)? *Lean*: by amount, one due per amount under one Terms.
2. **A valid receipt with no invoice end** (F11): rule 15 makes B's end the only road to settled, so a payer who paid still owes until B closes. Intended cost? *Lean*: yes; "Whatever the verifier can do alone is always best" favours a signed act.
3. **A holder among V's parties** (F4): does the lead's answer 2 on the refund (a holder's money is an open obligation under the Terms) cover it? *Lean*: yes.

**For Nobody, allegedly: nothing**; "obligations are either met or not met" and "use the core differently then" answer the rest.

## Where it is

Branch `claude/dubpay-w6-c-payouts-draft-2-ll9wdj`, from Dubsar main `cad1756`, a draft pull request into main, not merged by this session. Under `reports/dubpay/wave-4/D/party-agreement-payouts/`: the draft, `vectors-draft-2.json`, this report, six stand-ins; under `tools/dubpay/wave-4/party-agreement-payouts/`: `check-draft-2.mjs`. The diff was read for a key, signing words, an address, a port and a personal name: none.
