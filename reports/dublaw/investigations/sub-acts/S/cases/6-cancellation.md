# Case 6: a cancellation, an invoice end with no receipt (should fail)

*DubLaw, session S, 1 December 2026. Author: Nobody, allegedly. A sketch in the notation (`../notation.md`, commit d613f31), never a cMIP, never a rule. Endings stay held: nothing here says when an agreement may be ended. TRACED, INFERRED.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on drafts, not a frozen core. Test identities only.

**In plain words.** An invoice can be closed without anyone paying: a cancellation. Nothing signed before says *that* it is closed, or *when*. So no recipe can compute it from earlier signatures. It needs someone to sign at the moment of choosing.

## The acts

Case 1's X, T, A and S (S, the invoice, computed, `payee` Ana). Then the wish: an invoice end E, `closes` S, `settled by` absent: "a close without a transaction" (Money draft 15, "Invoice end", TRACED). Money: "Whether its signer may close the invoice without a transaction is the agreement's condition, read above Money; Money checks only who signed" (rule 14, TRACED).

## Three ways to make E a sub-act, and where each breaks

1. **Opened by T or by A, at once.** E would exist the moment S does: an invoice born closed. The recipe has no input that says "not paid, and now closed"; the only moment it can compute is the opener's. Breaks: **nothing in the opener fixes that E happens** (INFERRED).
2. **Opened by time** (unpaid by a date: an expiry). The notation's `opens` names a signed act; a time is not one. An anchoring places an act in time (5.8.5, TRACED) and signs nothing that could open E. Breaks **by the bytes**: no opener (notation §6, a). An expiry belongs where draft 26 puts time, an ending condition per clock (5.5.2, 5.8.5), held.
3. **Opened by Ana's own signed act**, a Statement of a K7 kind "cancel this purchase", made within T, naming A. This is allowed by the bytes once `opens` takes such a Statement (NEW value). But the choice is then **in the opener**, signed by its own signature at the moment Ana chooses: the line "A choice … still needs its own signature" (the ledger, Arrived at, the lead's, to check) is met, not broken. The sub-act only saves Ana a second, Money-side act: sign one Statement, get the invoice end. It works, and it is no cancellation by recipe.

**The exact point** (INFERRED): a choice breaks "also sign this" because the choice, its moment and its target exist only after every earlier signature. A cancellation by recipe would need the recipe to decide; a recipe cannot decide, it computes. Where the choice is signed in the opener (way 3), the sub-act carries only its consequence, and that is fine.

## The sub-act's name and header line (way 3)

E = `tagged_hash("MOR/sub-act", [id(C), k])`, C the cancel Statement, k its entry in T's `sub_acts`. The header of X holds a block for E: `kind: Money, Invoice end`; `chain: closes act 2` (S's block); `signer: none: carried by` C, `to come`; `opened by: act 1, entry k, a cancel by party 1`. Ben was shown, before signing A, that Ana may cancel by such an act: that is what makes way 3 honest for Ben.

## What a verifier answers

Way 1: E shown with S: an invoice closed, not settled, at birth (rule 15) — a recipe of no use, and a trap if the header hides it. Way 2: no sub-act, no opener. Way 3: E **shown** under the cMIP, carried by C's signer; whether C may cancel is the agreement's condition (rule 14), **unchecked** without its cMIP.

## One signature, both acts?

Way 3: yes, Ana's on C covers C and E. Ways 1 and 2: there is no honest signature to carry it.

## One hop, by the bytes alone?

Yes: E is Money's, with no socket (closed maps). C is signed: E is one hop from C. That E names S, itself a sub-act of A, is a naming, not a hop (`second-hop.md`, attempt 4).

## What breaks

1. **Rule 14 and a carried signer.** E must be signed by "the invoice's signer"; S has none of its own (case 1). Way 3 holds only if the carried signer of S (Ana, by T) is the one whose act C opens E. NEW, Money's: a carried signer for rule 14 (DubPay's).
2. **Who may cancel, toward Ben.** Ben, as an unknown party, is reached by nothing that follows his filling (5.10.6, TRACED); a cancel recipe in T's bytes is something Ben agreed to before (5.13.2), not something that follows. Whether a cancel after a receipt is allowed is the condition's and Money's, held.

## The cost, by his measure

| | Way 3 | Today (Money draft 15) |
|---|---|---|
| Acts, Ana | C (Agreements) | E (Money), signed |
| Computed | E | none |
| Said twice | nothing | nothing |
| Online | Ana, when she cancels | Ana, when she cancels |

The saving is one act's signature and a layer crossed; the choice still costs Ana's presence.
