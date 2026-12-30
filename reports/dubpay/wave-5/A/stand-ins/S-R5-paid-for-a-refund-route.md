# S-R5. FALLEN on the pin: Money, rule 16, and §3 (`paid`, its third case). (stand-in: `paid` naming a refund route)

*Kept for the record: draft 3 rests on it no more. DubPay, wave 1 H, 30 December 2026, for draft 3 of this cMIP (`../routing-draft-3.md`). Built on the MIR's rewrite as pinned at MOR main dcde58a7 (docs/mir/next/MIR.md) and the payment cMIP's draft 1 (main dafd075): a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**What fell it.** `paid` has a third case, `[ 2, receipt ]`, "for a payment to a refund route, the receipt refunded (rule 16)" (Money, §3): what this file leaned to. And the condition it could not rerun is no longer asked: "conditions (a) and (b) are met by the route, and (c) does not apply, the routing answer of rule 3 not bounding it" (Money, rule 16; the payment cMIP, rule 15).

**In draft 3:** R10 is the one line that says so, and the refund's own routing is gone (part 13, F19, gives the other reading). Case C52 is a refund receipt; C17 to C21 and C36 are kept by id and expect "not asked".

## For the record: the file as drafts 1 and 2 had it

**S-R5. stand-in: a receipt's `paid` for a payment to a refund route, waits for Money**

*Stand-in of "Routing by unit limits, draft 1" (`../routing-cmip.md`), DubPay W5-A, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: `paid` naming a refund route, waits for Money's next draft.

**What it stands for:** a receipt's `paid` is "the pointer entry paid: the payee pointer act and the rail in it, or the vault declaration and the entry in it" (draft 15, Receipt). A payment to a refund route (rule 16) lands in neither. So a receipt of a refund paid to a refund route has nothing to name in `paid`, and R11 cannot rerun rule 5's third condition for it.

**How it is run here:** the vectors ask no verifier's question of a refund receipt; R10's answer for a refund route is written `{pot: "refund route", receipt: <the receipt naming it>}`. DubPay's lean: `paid` may name the receipt whose refund route was paid.

**On the swap:** R11 compares that answer with `paid` as it compares the others.
