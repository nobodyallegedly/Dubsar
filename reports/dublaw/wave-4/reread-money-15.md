# DubLaw: E, H and I reread against Money draft 15, and the vow marketplace planned

*DubLaw, 30 November 2026, in its window, no session. Author: Nobody, allegedly. A record of work and a proposal, DubLaw's; it decides nothing. Read: Money draft 15, MOR pull request 509, `docs/money-redraft/` at d0f77ae1 (SHA-256 of `MIR-money-draft-15.md`: 1994a93f…4452, checked), a draft under review, not LATEST; its report's "For the Dubsar Suite" (item 2: "DubLaw's E (MOR #457), H (#477) and I (#478): the same reread"; item 3: the vow marketplace) and "For Agreements". DubLaw's E, H and I at their branches in MOR. TRACED: to a rule; INFERRED: DubLaw's.*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

Built on Agreements draft 26 and Money draft 15, drafts, not a frozen core. "This version of agreements is not to be used bare. Big warning needs to be placed on it." Nothing here rewrites a cMIP: each change below is for E's, H's and I's next drafts, when the hold on what rests on endings and Money is lifted.

## What draft 15 settles for DubLaw's texts

Three rules carry the weight:
- **Rule 13**: "the receipt names the invoice, the invoice names the Terms or assent". A payment names what it answers only through an invoice's `serves`. TRACED.
- **Rule 12**: a receipt carries "nothing more of the payer"; a link to the payer's identity is the payer's own act. TRACED.
- **Rule 15**: an invoice is settled only where an invoice end names a valid receipt that answers it, for at least its amount; "A receipt never settles an invoice by itself"; "Money does no sums". TRACED.

And for Agreements (its report, "For Agreements", 1 and 3): draft 26's 5.9.2 "the payment matches the Terms" points at a Money rule that cannot exist, and the match is Agreements' to state; the Statement field `settlement` (5.9.1) names a receipt. TRACED.

## E: the buyer's spot and the open-obligation part (MOR #457)

**`stand-in: payment proof`** (rule BS-3). Swapped to draft 15:
- The proof that taker X paid is a **receipt** that `answers` an **invoice** whose `serves` names **X's own assent** (or whose `to` is X), and an **invoice end** that names that receipt in `settled by` (rules 13, 15). The stand-in's test fields `terms_read`, `payer` and `money_answer` go: `terms_read` is reached through `serves`; `money_answer` is rule 15's settled or not settled.
- The stand-in's three questions are answered. 1, the payer: a receipt names none (rule 12); only an invoice serving X's assent ties a payment to X. So an invoice that serves the Terms, paid by many, cannot tell one taker's filling from another's: one receipt could back any filling (INFERRED, from rules 12 and 13). 2, the amount: Money checks the receipt against the invoice (rule 15), never the invoice against the Terms; the match of the invoice's amount to the Terms' `amount` is Agreements' to state (the report's "For Agreements", 1): a K5 or K3 cMIP's check, as DubPay I2b's a′ has it. 3, the direction: Money names Agreements (`serves`), not the reverse; whether the assent's `settlement` field is still needed is the form pass's (INFERRED: the knot runs the other way).
- **Elegance, read here**: "settled" needs an invoice end, signed by the invoice's signer or under the Terms (rule 14). A buyer's filling that waits for "settled" waits for whoever may close the invoice to come online after payment, unless a power under the Terms lets someone else close it (DubPay I2b's question 3, "Who ends a taker's invoice"). INFERRED.

**`stand-in: owed back`** (rule OO-6). Draft 15 gives the route, not what is owed: "Whether anything is owed back is never Money's" (rule 16); the payer's own receipt MAY name a `refund route`, and a payment there counts as to a rail of the payer's naming. So "owed back" is the Terms' words (the K1 part), and "repaid" is a valid receipt paid to the refund route the buyer's receipt names, answering an invoice the buyer signs as payee (rule 7) or one made for the agreement (rule 4). INFERRED; the words of sale remain DubPay's.

**`stand-in: delivery`** and the clock: untouched by draft 15.

## H: legs, sequences, reports (MOR #477)

**`stand-in: the leg report's money lines`** waits for "Money's Control socket (K6)". Draft 15 has no Control socket and no K6: Money "passes nothing to anyone new: what is paid to someone stays theirs, and anything that moves, moves through agreements" (Purpose); payouts are each an invoice of its own for the agreement (its report, "For the Dubsar Suite", 7: the split cMIP, DubPay's). TRACED. So:
- The stand-in now waits for **DubPay's split cMIP**, not a Control socket.
- The leg report's lines can be read, not reported: **received**, the valid receipts made for the agreement (rule 4) or answering its invoices; **passed on**, its payout invoices, settled; **owed**, those not settled; **kept** and **own part**, the Terms' words. A leg report whose money lines are Money acts made for the agreement is checkable by anyone (rule 9), where H's leg report could only answer "unchecked" on amounts (LR-7). INFERRED, a proposal for H's next draft: the leg report becomes a reading of acts, with the doer's report only for what no act shows.
- LR-F2 (a report after the ending) stays held with endings.

## I: the filling's term, the power to assent, the judge (MOR #478)

- **`filling-term`, parameter `from`** ("`assent`" or "`settlement`", rule FT-3): "the settlement" becomes the receipt that settles the taker's invoice; its anchoring is the receipt's, or the invoice end's. Which of the two is "the anchoring of the purchase" is the cMIP's parameter, now with three readings instead of two (the assent, the receipt, the invoice end; I's F5 named three readers already). INFERRED.
- **The judge** reads no Money act; a decision that awards money owed back is read by the open-obligation part (E's), as above. No change.
- **The power to assent**: no Money act; no change.

## The investigation (the lead, 13:45)

Draft 15's rule 4 makes "creates" possible (an invoice, a receipt, an invoice end, or a payee pointer made for an agreement, carrying `for` and `under`), and leaves whether it counts in the agreement's name to Agreements (§5.6, K3): that is DubLaw's ingredient K, the power sort for another layer's act. Read with rules 12, 13 and 15, it also bears on the fifth candidate (the request derived from the assent): with no invoice before payment, the receipt "answers nothing" (rule 13) and no invoice is settled (rule 15), so the fifth needs an invoice serving the assent after all, made by someone; on a rail the payee cannot attend, that someone is the taker under a power of the Terms, which is K again. DubLaw's I2-recheck reading of the fifth ("nothing new on the Agreements side") is set aside under draft 15, a proposal; session B, which reads draft 26 and the ground note but not draft 15, is read with this note beside it. INFERRED.

## The vow marketplace, unheld: the plan

Draft 15 has no vow: a vow is a cMIP (his words: "If agreements it's always a cMIP"). Read against draft 15, the marketplace is three things:
1. **The agency agreement** between the vow's maker and the marketplace (DubLaw's): who may sell, which Terms the buyer's purchase falls under (the maker's, so the agency agreement's ending never reaches a buyer, 5.10.6), what the marketplace may say of the vow, how it ends (held with endings: its K4 is named by reference to B's launch-set cMIPs, not written anew).
2. **The buyer's purchase**: an invoice made for the maker's agreement, serving the buyer's assent, signed under its Terms by the marketplace as power holder (rule 4; K3): DubLaw's ingredient K. Or, without K, an invoice signed by the maker as payee, the marketplace only showing it (rule 7).
3. **The money between them** (the marketplace's fee, the maker's payout): payouts each an invoice for the agreement (the split cMIP, DubPay's).

**The seam with DubPay, to settle through him first:** the "words of sale" stand-in of the suite becomes, in draft 15, what a receipt answering an invoice serving an assent proves. DubLaw proposes that DubPay's words of sale is reread against draft 15 before DubLaw drafts, and that the three points DubLaw asked of it (29 November: a sale by an agent; whose price; a payment when the agent had no right to sell) are answered there in draft 15's labels.

**The session**, written only when the seam is settled and kept in this repository until it can run: one cloud session, V, writing the agency agreement's cMIPs (K2 or K3 for who may sell, K5 for the buyer, the marketplace's K7 statements), in the wave's thirteen-part form, its Money side as invoices, receipts and invoice ends with draft 15's rules cited, the power sort K as a stand-in labelled "waits for Agreements' form pass" (MOR's), and its ending condition held.
