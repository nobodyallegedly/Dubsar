# DubPay W6-A: the split cMIP, draft 4: report

*DubPay's session W6-A, 2 December 2026. A proposal, DubPay's; nothing here is decided. CC BY 4.0. The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Marks: TRACED, COUNTED, INFERRED. Used is not checked.*

## The ground, checked

Every hash matched `PINS.md` at Dubsar main 3a924d7 (COUNTED): draft 26 at MOR bbcdb0a0 (8f542923…); Money draft 15, third pass, at 31cdcbf0 (36779977…); the header draft 2 at 54e5566a; the suite v38 at c894ab4c. MOR's lead texts at a6ef4e61; the spec at d8d9a97; DubLaw's seams at 0b5089f.

## What changed, and why

`split-draft-4.md` is draft 3 word for word but for the changes its top table lists, rule by rule:

- **S18 gone; O1 to O6 in its place** (the spec, 1), on 5.5.3 as pinned: each line of a valid split and each undivided receipt is **met**, **not met** or **unchecked**, with its ground. A line is met by payment (O2) or its holder's signed release (O4), never by silence.
- **O5, lapse, is out.** It cannot be made exact: a payment and a lapse point cannot be ordered, since a receipt names no clock (F21), so a lapsed line could be paid twice; a many-holder `lapse_to` needs a second division; "anchoring plus a span" presumes an additive clock. The worked case is F25; a stated lapse is read as if it were not (c114).
- **After a dissolution** (the spec, 2): one sentence, first in S19: nothing shown after the acts at which the dissolution stands is read; a receipt arriving then goes by the payer's refund route (rule 16).
- **`under` gone; `for` alone** (the spec, 3), in every rule and act; the checker fails the run where one carries `under`.
- **F3 answered by P18:** S3 and S12 read K3 under a power whose sort names Money's payee pointer or invoice; what is not written is one stand-in, `power-for-money-acts.md`. S12 gains 5.6.4 and 5.8.2.
- **Part 3 says this text is one part of a K1 body** (DubLaw's seams E and G); which parts a body carries: `body-parts.md`.
- **Quotations brought to the pins** where P18 changed the words; the header read at draft 2.

**Where the pinned text won over the spec:** the spec's O6 names F3 as open; P18 answered it, so O6 reads "whose Terms, power or K3 cMIP the verifier lacks". O1(b) is kept as written, though it leaves a gap under `play_count` (F28).

## The checker

```
node tools/dubpay/wave-5/split/check-draft-4.mjs
```

**135 cases, 135 match; 43 must fail; 110 mutants over 25 rules, each told apart; no crash; 13 of 13 answer words; no act carries `under`.** Exit 0. COUNTED.

**What changed in the cases.** Draft 3's 105 keep their answers except the three that named S18: c24 (a split after the dissolution: **not shown**, S19), c69 (the label's invoice after the label's dissolution: **not valid**, S12, 5.6.4), c70 (its line: **not shown**, owed 400). Seventy-two now list `power-for-money-acts.md` for `k3-on-money-acts.md`, answers unchanged: c01 to c09, c16, c18, c19, c25 to c28, c31, c32, c35 to c38, c41, c43, c45, c48 to c78, c80, c81, c85, c87 to c92, c97 to c103. Thirty added, c106 to c135: one per rule O1 to O4 and O6; met by payment and by release; a release by the wrong signer, of the wrong kind, naming no split, by a payee agreement under its power; an undivided receipt; an unchecked line; a split, receipt, payout and release after a dissolution; S12's five under P18; S3 with no pointer power; a stated lapse. Suite step 7.7d moves from open to pass in part (**pass 11, pass in part 20, does not fit 4, open 5**).

**Flips** (scratch copies), COUNTED:

| Flip | Result |
|---|---|
| c109's expected ground set to R-ben1 (the first part's) | `MISMATCH c109`, 134 match, exit 1 |
| c117's named rule O4 set to O2 | `MISMATCH c117 … DID NOT decide it`, exit 1 |
| c24 back to draft 3's "unchecked, S18" | `MISMATCH c24`, exit 1 |

## Friction, new (part 13)

F23, two word pairs for K1's check (met or not met; valid or not valid). F24, no power of the sort: 5.1.2's fallback is listed, not written. F25, lapse out. F26, a payee agreement dissolved while owed can never be paid or release, so the receiving agreement never dissolves (c69, c70). F27, the header still shows `under`. F28, undivided receipts under `play_count`. Answered: F1, F2, F3, F12, F18, F22.

## Questions for the MOR lead (one batch)

DubPay's lean after each.

1. **F23:** does the verifier say **valid** of K1's obligations part, or **met** or **not met**? *Both: the part says met or not met; valid is the verifier's word for the check.*
2. **F24:** is 5.1.2's fallback written for another layer's act, or do Terms give the power? *Give the power.*
3. **F26:** may an agreement dissolve while a line is owed to it, and how is a line to a dissolved agreement ever met? *Session C; meanwhile its own ending condition.*
4. **F25, with F21:** how is a receipt anchored to an agreement's clock? *Through what names it.*
5. **F16:** are a split's match and what a filling has checks under K1's socket? *Yes.*
6. **F28:** is an undivided receipt an obligation in either division? *Yes.*
7. Carried from draft 3: F4, F6, F11, F13 to F15, F17, F19 to F21.

**For Nobody, allegedly: none.** His lines answer each: "In agreements, everything is a cMIP. Never to be used bare"; "obligations are either met or not met, if openobligations are not met, agreement cannot be disolved." (MOR `docs/lead/principles.md`, a6ef4e61).

## Before calling it final

One stranger's read, fresh, of `split-draft-4.md` against `vectors-draft-4.json` and O1 to O6 against 5.5.3 word for word (`docs/dubs/common.md`, "Final").
