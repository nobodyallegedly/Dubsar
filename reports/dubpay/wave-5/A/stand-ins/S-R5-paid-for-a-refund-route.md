# S-R5. stand-in: a receipt's `paid` for a payment to a refund route, waits for Money

*Stand-in of "Routing by unit limits, draft 1" (`../routing-cmip.md`), DubPay W5-A, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: `paid` naming a refund route, waits for Money's next draft.

**What it stands for:** a receipt's `paid` is "the pointer entry paid: the payee pointer act and the rail in it, or the vault declaration and the entry in it" (draft 15, Receipt). A payment to a refund route (rule 16) lands in neither. So a receipt of a refund paid to a refund route has nothing to name in `paid`, and R11 cannot rerun rule 5's third condition for it.

**How it is run here:** the vectors ask no verifier's question of a refund receipt; R10's answer for a refund route is written `{pot: "refund route", receipt: <the receipt naming it>}`. DubPay's lean: `paid` may name the receipt whose refund route was paid.

**On the swap:** R11 compares that answer with `paid` as it compares the others.
