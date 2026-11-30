# DubPay: plan for the four cMIPs Money draft 15 hands to Dubsar

*DubPay's plan, 30 November 2026, under the Dubsar Suite lead's note of 13:45. A proposal and a record of work, DubPay's; nothing here is decided. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."*

*Ground: Money draft 15, MOR PR 509, `docs/money-redraft/` at d0f77ae1 (SHA-256 of the MIR 1994a93f…4452), a draft under review, not LATEST; its report, "For the Dubsar Suite", items 5 to 8; its companion's map of where each rule of draft 14 went. No prompt is written until draft 15 is in `PINS.md` (branch `claude/lead-pins-money-15`). Endings stay held.*

## The four, as draft 15 hands them over

| cMIP | Task (draft 15) | What it inherits (companion's map) | Ground in DubPay's own work |
|---|---|---|---|
| **Routing** | 16: "Which entry does this payment land in?" | Rule 3's vault limits per unit and fail closed (draft 14), `limit` leaving the vault entry; the refund rail's limit (draft 14 rule 17); reads only bytes the payer sees | A's S10 (flow or vault); catalogue v2's "where it lands" |
| **Split** | none in draft 15's table | Draft 14's payouts net of fees (rule 21), batches and shares of one payment (rule 12, receipt 8), "listed"; each payout an invoice of its own for the agreement, with the knot to what came in | W4-B (waterfall and play-count splits), W4-D (payouts to an agreement), W4-E (the referrer's cut); A's S12, S15 |
| **Custody** | none in draft 15's table; "named in the chain key's slot" | Draft 14's good faith (rule 29) and the clock declaration; the walk to which pointer a debt is paid (rule 17); the owner informed when no clock (rule 6) | catalogue v2's held-money and "no clock" problems |
| **Conversion** | 7: "How is a conversion priced and evidenced?" | Draft 14's routes (rules 24 to 28): hop, route, conversion service, first payer; receipt and claim fields for the previous hop and the forward; each hop an invoice and a receipt answering it | catalogue v2's conversion problems |

## The order DubPay proposes

1. **Routing and split first, side by side.** Routing is small and blocks every payer's client (rule 3's client conformance). Split carries the most of the wave's work (B, D, E) and is the payout half of every agreement that pays several.
2. **Custody and conversion second.** Custody waits on the answer to where it is named (below). Conversion is the least used in the round.
3. Each in the wave's form (`common.md`, Seams), with a small checker of its own cases; its stand-ins in files of their own; each read by a session that has not seen its reasoning before DubPay calls it done.

## Seams

- **DubLaw:** the split's payouts are invoices made for an agreement (rule 4); whether they count in its name is Agreements' (§5.6, K3), so the split cMIP cites DubLaw's K3 cMIP and never answers it. Custody's good faith touches the obligation, which is the agreement's.
- **DubWeb:** routing decides what a payer's client works out before paying, and its fail-closed message (rule 17's "nowhere to pay"); DubWeb shows it. Custody's walk touches what an owner is told.

## What DubPay asks the leads first (one batch, each with DubPay's lean)

1. **Custody's task.** Draft 15's table has tasks 6, 7 and 16; custody is "named in the chain key's slot" with no task number. Which task does it plug into? *Lean:* a task of its own in Development's table, next free number, as routing got 16.
2. **Split's task.** Also none in the table. *Lean:* the split is a K-task of Agreements (it divides what an agreement received), not Money's; Money keeps only the knot (rule 13).
3. **The payment cMIP (task 6) itself.** Draft 15 names it through the rail Module's field 5 (rule 6), and the rail Modules come to Dubsar after the move. Is the payment cMIP DubPay's too? *Lean:* yes, with the rail Modules.

## What this changes in work already done

K1's stand-in exception (b) ends: in A to F's next pass, the payment-side cMIPs leave K1's parameters, and the payment cMIP is named by the rail Module (rule 6). The reread of A's stand-ins is in DubPay's wave-four report, section 12 (Dubsar PR 1).
