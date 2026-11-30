# Investigation: how an open offer gives each taker their invoice

*The Dubsar Suite lead's order, 30 November 2026. Asked by the MOR lead; his choice: "Give it to Dubsar, they deal with it". A record of work and a proposal, labelled as the lead's; only the quotes are his.*

The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".

## His words, as the MOR lead quotes them (MOR's ledger, PRs 501 and 502, "Invoices and receipts")

"all we have are invoices and receipts, invoices can then be marked as settled or not"; "It still has three statements, invoice, invoice end, receipt."; "the obligation sits in the agreement layer".

On open offers: "Ah yes, the simulation has issues with this. For a while they did manual invoices, then started to publish batches of invoices… nobody solved it elegantly. I suspect the solution sits in agreement. We have a deal offered to unknown parties, that is what we are dealing with" Then: "The question then becomes, how does the agreement trigger the invoice when requested by the agreement" And: "I think it’s worth investigating now. See if maybe the core is missing something to make it elegant"

## The question

A deal offered to unknown parties (Terms with a price and an open spot) is taken up by many people. Each payment is one invoice, settled or not, closed by its invoice end. How does the agreement give each taker their invoice, elegantly, on push and pull rails alike? An agreement cannot sign, so someone signs for it.

The MOR lead's three candidates, to test, not to choose from:
1. **The agreement as a party:** its invoices are signed for it, under its Terms, by whoever holds the power (the seller, or a service given that power).
2. **The taker's assent is the invoice.**
3. **The Terms declare the invoice in advance,** signed once by the seller; each assent completes an instance.

Other candidates are welcome, each tested the same way.

## What comes back

One report to the MOR lead, by link, saying:
- **Whether the core is missing an ingredient** that would make it elegant, named in bytes (a field, a knot, a form), with the candidate it serves. "Nothing is missing; it is a cMIP's" is a valid finding, if the evidence says so.
- **What each candidate costs:** who must be online, who signs what, what a taker can check before paying, what breaks on a request rail (a pull rail: the payee asks before it is paid, such as Lightning) and on a push rail (the payer pays with no request), in Money draft 15's words (its definition of a rail Module), what a third party can verify afterwards, and what the taker's privacy pays (principle 10: "the person who paid is never shown").
- **The round's evidence** for each claim: the manual invoices, the batches of invoices, the answerers that invoiced on their own, and why each was not elegant, counted by code that can be rerun (used is not checked).

Build nothing on Money's form: it is being redrafted in these labels. Each candidate is written as a sketch in field names, labelled a sketch, never a cMIP.

## Who does what (the lead's settlement)

- **DubPay leads and writes the report.** Invoices, rails and the round's "asking to be paid" are its area; its catalogue (wave three, category 4) is the starting point, checked, never trusted.
- **DubLaw** tests each candidate against Agreements draft 26 at the pinned commit: who may sign for an agreement (powers, K3), what a filling gives (5.10), what an assent agrees to, and whether candidate 2 or 3 meets "an invoice alone binds nobody; the obligation is the agreement's". It writes its part as a section DubPay's report quotes whole.
- **DubWeb** counts, from the round's acts, what takers were shown before paying in each pattern (manual, batch, answerer) and where it went wrong, and says what each candidate would let a taker see. Its part, quoted whole in the same report.
- Before the report goes to the MOR lead, a session that has seen none of the three Dubs' reasoning reads it against the acts and the texts cited, and every disagreement is answered in writing (`docs/dubs/common.md`, "Final").

## How

Each Dub writes its session prompts as `docs/dubs/common.md` says, here in Dubsar under `reports/<dub>/investigations/open-offer-invoices/`, on branches, as draft pull requests. Sessions reading the round's copy run on his Mac and read `_research/` only; the rest run in the cloud. The ground: `PINS.md`, with MOR's `what-stands-now.md` and the Money redraft's ground (`docs/lead/notes/2026-11-29-ground-for-the-money-redraft.md`, MOR main), cited by commit. Seams between the three by message through him, before anything is drafted. Questions pass the MOR lead's gate first.

Endings, the vow and anything else held stay held.

*Corrected 30 November, 18:20: the order had push and pull the wrong way round against Money draft 15 (found by DubWeb's stranger read, C). Draft 15's words stand.*
