# Case 9: the taker's own fork (found; fails safe, if one line is added)

*DubLaw, session S, 1 December 2026. Author: Nobody, allegedly. A case DubLaw found. A sketch in the notation (`../notation.md`, commit d613f31), never a rule. TRACED, INFERRED.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on drafts, not a frozen core. Test identities only.

**In plain words.** Ben's app, by mistake or on purpose, sends two different agreements to Ana's offer, both claiming to be his first. Two invoices appear. The rules freeze both agreements until Ben sorts it out; they must freeze both invoices too, and today's wording does not say so.

## The acts

Case 1's X and T. Ben signs A and A′, both `terms` T, `kind` assent, `role` 1, `previous` [] (A′ differs, say, in `relies_on`). Two sub-acts: S = `tagged_hash("MOR/sub-act", [id(A), 0])`, S′ = `tagged_hash("MOR/sub-act", [id(A′), 0])`.

## What a verifier answers

- A and A′: **fork**, for Ben (5.7.2, TRACED): "Two acts by one signer within one agreement that name the same `previous` (or that both name none) are a fork".
- "Neither tip counts, and nothing built on either tip counts" (5.12.3, TRACED). "Built on a tip" reads namings "in `terms`, `under` or `relies_on`, or was made within or under Terms of that branch" (§3.3, TRACED). S names A in no field; it is computed from it. **As written, S is not "built on" A.**
- The notation answers S **not shown** where its opener does not count (§5); draft 26 needs the same in its own words: NEW, "an act computed from a tip is built on it".

## Where it bites

Ben pays S before the fork is seen. Ben resolves his line (5.12.4), continuing A′. S's opener is set aside: S never counted, but R answers S. Money's: R stands as a receipt answering an invoice that never counted, "shown, answering nothing" in effect (rule 13 reads a receipt "that answers no invoice"), DubPay's.

## One signature, both acts? One hop?

Honest: the fork is Ben's own doing (5.7.2). One hop holds: both sub-acts are one hop from signed acts.

## The cost, by his measure

Nothing per taker in the plain case. In the fork: Ben's resolve, one act; a payment that answers a sub-act set aside, to be made right outside it.
