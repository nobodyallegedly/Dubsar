# Where DubWeb uses `under`

*DubWeb, 1 December 2026, for its next report, as the Dubsar Suite lead asked (10:01). His words (MOR's ledger, PR 536, "Only agreements are acted for; one field, `for`"): "I’d make it agreement only, with the under still needed?" and "That’s the old grant. Can’t that simply be cooked via agrément cMIP?" Read: `under` is gone from the next drafts; `for` names an agreement only; a mandate is an agreement of its own. Nothing rewritten now: these are records, read as written on their day. Found by `git grep` for the field, then read by eye.*

| Where | Line | Use | Reads, from the next drafts |
|---|---|---|---|
| `reports/dubweb/investigations/open-offer-invoices/section.md` (PR 8, `bf49bd0`) | 86 | a Money act carrying `for` and `under`, shown as made for the agreement | `for` alone, naming the agreement |
| same | 155 | the "creates" rows signed by a service, a node or the taker: `for` T's root, `under` T | `for` T's root; the signer's standing is an agreement of its own (a mandate), acting for T |
| same | 268 | an invoice tied to several Terms: "seen: `under`, or `serves` one assent" | `for`, or `serves` |
| `reports/dubweb/investigations/sub-acts/section.md` (PR 37, `28d1a23`) | 216 | the split's service acting "for T, under T" (DubPay's M3) | "for T"; the service's power to act is a mandate, an agreement of its own |
| `docs/dubs/dubweb.md`, `reports/dubweb/money-15/` | none | | |

**The header lines.** DubWeb proposed no header line reading `under`. Where its screens show "made for this agreement", the line reads `for` alone. Under the new rule, a client showing an act made by an agent shows the mandate it acts under as an agreement in its own right: its Terms, its signers, and the three words for whether the agent's act counts under its cMIP.
