# S-R5. narrowed: what bounding a refund means, and whether the payer's vault stands in above the limit, waits for the MOR lead (Money, rule 16)

*Stand-in of "Routing by unit limits", re-read for draft 3 (`../routing-draft-3.md`, R10 and R11), DubPay, wave 1 H, 30 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** narrowed. It was the want of anything a receipt's `paid` could name for a refund. That is given.

**What the pin gives (TRACED):** `paid` has a third case, `[ 2, receipt ]`, "for a payment to a refund route, the receipt refunded" (Money, §3), and Money's rule 16 says how it is read: "A payment to a refund route is read by rule 5 as if the payer had named the route as its own entry, the payer standing, for the refund, as payee of the refund: conditions (a) and (b) are met by the route, and (c) does not apply, the routing answer of rule 3 not bounding it; whether anything bounds it is the payer's routing cMIP's (task 16)."

**What is left open, two things and no more:**

1. *What bounding a refund means*, for a receipt that names the route above the payer's limit: that the receipt is not valid, or only that the payer's client says so.
2. *Whether the payer's vault stands in* for a refund above the limit, as it does for any payment to the payer.

**How it is run here (DubPay's lean, to check; its place in a receipt INFERRED):** the payer stands as payee of the refund. Within the payer's limit for the refund's unit, the route (C17, C41). Above it, the first entry of the payer's vault of that unit on the route's rail Module (C18, C75), and none where the vault has none (C20) or where the payer is an agreement, which has no vault (C81). A receipt to the route above the limit is not valid (C43, which carries `reading`). Where another routing cMIP is the payer's, it is the one to ask (C83).

**What does not rest on it:** a payer who declares no routing, whose refund nothing bounds (C21), and a refund paid into the payer's vault, read as any payment to the payer (C42): both are Money's as pinned.

**The other readings:** a refund is never bounded, and the route alone answers, whatever the amount; or the limit binds what the payer's client accepts and never a receipt.

**On the swap:** under the first, the limit goes out of R10 and R11: who the payer is and which route counts stay as they are, C18, C20, C75 and C81 give the route, C43 becomes valid, and another cMIP the payer names is still that one's to answer (C36, C83). Under the second, C43 becomes valid and nothing else moves. A finding for the MOR lead (`../report-draft-3.md`).

## Kept for the record: this file as draft 2 had it

*Unchanged but for its heading's level. The drafts and the rule numbers it names are those of its day (Money draft 15, Development draft 12), not the pin's.*

### S-R5. stand-in: a receipt's `paid` for a payment to a refund route, waits for Money

*Stand-in of "Routing by unit limits, draft 1" (`../routing-cmip.md`), DubPay W5-A, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: `paid` naming a refund route, waits for Money's next draft.

**What it stands for:** a receipt's `paid` is "the pointer entry paid: the payee pointer act and the rail in it, or the vault declaration and the entry in it" (draft 15, Receipt). A payment to a refund route (rule 16) lands in neither. So a receipt of a refund paid to a refund route has nothing to name in `paid`, and R11 cannot rerun rule 5's third condition for it.

**How it is run here:** the vectors ask no verifier's question of a refund receipt; R10's answer for a refund route is written `{pot: "refund route", receipt: <the receipt naming it>}`. DubPay's lean: `paid` may name the receipt whose refund route was paid.

**On the swap:** R11 compares that answer with `paid` as it compares the others.
