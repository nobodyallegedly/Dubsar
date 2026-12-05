# His question, across the cases: "Have the sub act socket only on the agreement layer?"

*DubLaw, session S, 1 December 2026. Author: Nobody, allegedly. A reading across the case files, never a choice made for him. TRACED, INFERRED.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on drafts, not a frozen core.

**In plain words.** The question splits in three: which act holds the recipe, which act sets it off, and which layer the result lands on. Keeping the recipe in agreements is safe and costs little. Letting payments set it off is what makes "nobody else online" true. Landing the result in agreements is the risky part.

## Three roles, not one

The cases show that "where the socket sits" is three questions (INFERRED):

| Role | What it is | Cases |
|---|---|---|
| **Carrier** | the act whose bytes hold the recipe (`sub_acts`) | always T, an Agreements act, in this sketch |
| **Opener** | the signed act that sets it off (`opens`) | an assent (1, 2, 8, 9); Ana's cancel Statement (6, way 3); Ben's receipt, a Money act (1's closing; second hop, attempt 4) |
| **Target** | the layer of the computed act | Money in every case that works; Agreements only in the second-hop attempts |

## If only Agreements acts may carry it

**Safer** (TRACED to the rules named):
- One hop is guarded twice: by the rule (notation §6, a), and by closed maps, since no Money act has the field and a computed one carrying it "is not a Money act" (Money draft 15). Second hop, attempt 1.
- The recipe is always in Terms, where every assent agrees to it (5.13.2): the taker has signed every recipe that touches him.
- One place for the header's new block and line (notation §4).

**Lost:**
- A Money act as carrier: DubPay's case 4 written with the socket on the receipt. Not lost if a Money act may still be an **opener** of a recipe carried by Terms (case 1, its closing; attempt 4). DubPay's to test.
- Text and Envelopes as carriers: little lost; "a secret cannot be computed from public bytes" (the lead's note), and words cannot be computed.

## If the opener must also be an Agreements act

Lost: the invoice end computed from Ben's receipt. Then Ana signs every invoice end (Money rule 14), and case 1's "nobody else online" holds only until payment (case 1, "What breaks", 1). This is the costliest limit (INFERRED).

## If the target may be Agreements

Not safer: attempt 2 shows a computed assent counts in nobody's name under 5.6.1, and once a clause lets it count, it can meet sockets in other Terms that expect signed assents. Agreements → Money needs no change to 5.6.1; Agreements → Agreements does (INFERRED).

## DubLaw's reading (INFERRED, a proposal, not a choice)

Carrier: Agreements only, in Terms. Opener: any signed act the Terms name in `opens`, a Money receipt among them. Target: another layer than the carrier's, so far Money. It answers his "only on the agreement layer" with yes, for the recipe, and adds that what sets it off need not be.
