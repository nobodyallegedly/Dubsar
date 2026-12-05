# DubPay I2b: points to and creates, by the elegance measure

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) And: "If agreements it’s always a cMIP". Built on Agreements draft 26, a draft, not a frozen core. Every shape here is **a sketch, never a cMIP**. Nothing is built on Money's form, which is being redrafted.

*DubPay, session I2b, 30 November 2026. Author: Nobody, allegedly. A proposal, DubPay's; it decides nothing. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". Above it all, his words (via the lead, 07:01): "Keep in mind. We’re doing this exploration to see if the core is missing something to make it elegant"*

His answer (via the lead, 07:00), whole: "From a money layer point of view, no it is not the invoice. It is a condition that points to or creates one I believe"

Marks: TRACED, COUNTED, INFERRED.

## In plain words

An offer to strangers can point to one bill everybody pays, or make a bill per buyer. Pointing is fewer steps, but one bill paid by many cannot be "paid" or "not paid" per buyer without bending Money's rules, and the seller must close each buyer's part by hand. A bill per buyer keeps Money's rules as he gave them. It needs one thing the core lacks: a way for the offer to let someone (the buyer, or the seller's payment machine, as the rail needs) sign a Money bill in the offer's name.

## What was read, at which commits

- **Dubsar**, main `23b9078`: `PINS.md`, `docs/decisions.md`, `docs/dubs/common.md`, `docs/dubs/dubpay.md`. The lead's order, `26cfcee`. DubPay's I2, `bce92cb` (`candidates.md`, `costs.md`, `new-fields.md`, `report.md`), its rail findings and sources reused. DubPay's I1, `57e48f3` (`report.md`, `counts.json`); counts cited, not recounted. DubLaw's A, `8f9deca` (`section.md`, `sketches.md`), its fields unchanged; DubLaw's note after his answer, `dba48ad`.
- **MOR**: draft 26 at `6b058a9a`, SHA-256 `58ad8a2f…8eff3`, matching `PINS.md` (rerun: `git show 6b058a9a:docs/agreements-from-scratch/draft-26.md | sha256sum`). At main `1499aac8`: `docs/lead/principles.md`, `docs/lead/what-stands-now.md`, `docs/lead/notes/2026-11-29-ground-for-the-money-redraft.md` (rewritten 07:09 in his labels), the ledger's "Invoices and receipts", and the admission test in `spec/02-MOR-MICS-v37.md`.

## The sort under his answer (`shapes.md`, §2)

- **Set aside:** I2's 3a and its lean (A) as worded ("the open invoice is the Terms' price as Money sees it"); DubLaw's answer "the Terms are the invoice"; I2's 1a and A's candidate 1 as a Statement carrying the invoice; candidate 2 in the taker's own name (the taker is not "the one asking to be paid", the ground note's reading). TRACED.
- **Points to:** I2's 3b (one standing invoice, T naming it); I2's instance (A or B) as its per-taker closing; I2's candidate 5, the rail deriving each taker's destination, **not yet tested by DubLaw or DubWeb**. TRACED; the placing INFERRED.
- **Creates:** I2's 1b and A's candidate 1 as a Money act, way (i); DubLaw's fourth, way (i); candidate 2 for the agreement, way (ii); the round's batches, made ahead; BOLT 12, way (iii), which creates on the rail and points to in MOR. TRACED; INFERRED where marked.

One finding shapes the rest: **a standing invoice cannot name the Terms that point to it** (it is made first; draft 26 5.13.4). So only its seller can end it, and DubLaw's ingredient a cannot apply to it. INFERRED from the rules cited.

## The measure's headline (`measure.md`, 16 rows, counted in the sketch, not in any act)

- **Points to** costs 3 acts per taker's payment (P2-A), nothing said twice, but the seller is online after every payment to end it, and push and pull rails differ. Without I2's instance it breaks at the second taker (P1) or never settles (P3, against his "we need the Ended act to close the invoice"). INFERRED.
- **Creates** costs 4 acts. Signed by the seller, the seller is online before every payment (the round's manual invoices waited a median of 1,074 s: I1, COUNTED there; used, not checked). Signed by the taker under a power of T (C-ii), on a pull rail one signer and nobody else is online. With one T whose power accepts the taker or the node (C-(i+ii)), the acts and the Terms are the same on both rails. INFERRED.

## The finding on the ingredient (`ingredients.md`)

**DubLaw's power sort, K, makes it most elegant**: a power's sort in §4.2 `powers` may name an act type of another layer (by its specification's Text act id and type), K3 accepting "an act of that type", 5.1.2 and 5.6.1(b) reading so. **Core** by the admission test: in whose name an act counts is "a guarantee no module may be able to break". With it, Money's three statements stay as he gave them, one invoice per taker, settled or not, ended whole. Rows C-ii and C-(i+ii) show it. The price said twice is handled by **a′, copy and check** in the power's K3 cMIP (a cMIP's, no core change), not by DubLaw's ingredient a, which would make Money read above itself (the ground note's line). I2's instance (I-A, I-B) is a rule for an exception creates covers by logic. Each claim TRACED in `ingredients.md`; the lean INFERRED.

## What I2 had that his answer sets aside

I2's lean (A), the offer as the bill, signed once, its price the open invoice as Money sees it; its 3a; its finding "on Agreements' side, nothing is missing for 3, 4 and 5". Its rail readings, cost tables and new fields stand; its instance (A) survives only as a way to close a standing invoice per taker.

## New in this session, for DubPay to send through Nobody, allegedly, to DubLaw and DubWeb before they test it

1. **C-(i+ii):** one T whose power's cMIP accepts the taker or the payee's node.
2. **a′:** copy and check, the price on the invoice checked equal to T's by the power's cMIP.
3. **K-line:** whether an act of another layer made for an agreement sits in its signer's line (5.7.1).

## Questions for the MOR lead (one batch)

1. **K-line.** Is a Money act made for an agreement under its Terms "within" it, in its signer's line (5.7.1)? If so, a service's parallel invoices fork. The gate answers it ("Whatever the verifier can do alone is always best": knots order it without a line). DubPay's lean: in no line.
2. **The redraft's invoice.** Will it carry `for`, `under` and the act it serves, as the ground note plans, so that K has an act to authorise? The gate answers it ("ingrdients for cMIPs that is it"). Lean: yes.
3. **Who ends a taker's invoice.** May the taker, under a power of T, end the invoice whose receipt's proof its Module answers valid? The gate answers it ("Whatever the verifier can do alone is always best"). Lean: yes.
4. **"Points to".** Read as an invoice paid once (a known party's bill the Terms name), not one many pay? The gate answers it ("Are you creating rules for exceptions that are covered by logic?"). Lean: yes.

**For Nobody, allegedly: none.** Each is answered by a line of `docs/lead/principles.md`.
