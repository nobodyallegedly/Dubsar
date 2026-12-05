# Case 8: an assent past the spot's close (found; works, with a cost)

*DubLaw, session S, 1 December 2026. Author: Nobody, allegedly. A case DubLaw found. A sketch in the notation (`../notation.md`, commit d613f31), never a rule. TRACED, INFERRED.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on drafts, not a frozen core. Test identities only.

**In plain words.** Ana sells 100 places. The 101st person agrees anyway. The bytes open an invoice for that person too, because the bytes cannot count places; only the spot's cMIP can. Ben 101 could pay for nothing.

## The acts

Case 1's X and T, T's role with a spot cMIP whose parameters say "100 fillings". A1 … A101, assents by 101 takers, each `role` 1. S1 … S101, computed.

## Where it bites

- `opens` reads an assent's bytes (`role` 1, notation §2), not the spot's answer. Whether an assent fills is K5's: "Whether a spot still takes new identities is its cMIP's" (5.10.2, TRACED).
- Which hundred come first is ordered only by knots or a clock (5.13.3, 5.8.5, TRACED); with neither, K5 cannot say which assent is the 101st, and two readers may differ (DubLaw's first reaction, `open-offer-invoices/sub-acts.md`, point 1).
- So S101 is computed, and named, whatever K5 answers.

## Two ways to write it

1. **`opens` on the filling, not the assent** (K5 valid). Then the opener is a K5 answer, which reads "the acts held" (§6): two holders could compute two sets of invoices. That breaks the notation's guard (c), same inputs for anyone. Refused (INFERRED).
2. **`opens` on the assent; the invoice tells the truth about it.** S101 exists; the cMIP gives the invoice regardless; what fills is K5's. The cost falls on the taker's client: before Ben 101 signs, it asks K5 (as shown) whether the spot still takes identities, and says so. Ana's side: a receipt for S101 is a payment for no filling; what is owed back is the refund route's (Money rule 16, DubPay's) or the words'.

DubLaw's lean (INFERRED): way 2, with a clock or a closing date in the spot's parameters where the count matters (then the order is per clock).

## The sub-act's name, header line, verifier

S101 = `tagged_hash("MOR/sub-act", [id(A101), 0])`. Block 2 as case 1. A verifier answers S101 **shown**; the filling, K5's, **not valid** or **not shown** (as shown), with its reason.

## One signature, both acts? One hop?

Both as case 1: honest, and one hop. The fault is not the signature's: the recipe said "each assent", and Ben 101's assent is one.

## The cost, by his measure

As case 1, plus: the taker's client must ask K5 before signing; a payment for no filling, made right outside the sub-act.
