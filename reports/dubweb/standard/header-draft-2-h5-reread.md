# The header, draft 2 after its third pass (H5): DubWeb's reread

*DubWeb, 2 December 2026, as the Dubsar Suite lead asked (16:20). Read: MOR PR 433, `docs/header/header-section-draft-2.md` at `833b5755`, SHA-256 `7514417a…`, matching `PINS.md` (Dubsar main `cad1756`), by its differences from `54e5566a`, each read in place; its companion was not read. Against DubWeb's first reread (`header-draft-2-reread.md`, eight findings) and the shared standard (`layers-and-items.md`, draft 3, on main). DubWeb's reading; nothing here is a question for him.*

## In plain words

The pass took six of DubWeb's eight findings as leaned, and went further on one. The two left are notes that asked for no change. Reading it against the standard turns up one thing the standard must add, and two small points for the header's next pass.

## The eight findings, as the pass left them

| # | Finding | Now |
|---|---|---|
| 1 | a short or converted receipt read "not matching" | **taken:** "On a receipt the line is shown, not compared: a receipt states what came, and whether it settles its invoice is Money's answer" |
| 2 | M3's "you agreed to this" | **taken, and the reverse case with it:** four values, `serves an act you signed`, `serves Terms you assented to`, `serves an act made for` an agreement, `serves nothing you signed`; "never that the reader agreed to the invoice" |
| 3 | M1's comparison stopped short of an assent | **taken:** "or an assent, read through to the Terms its `terms` names"; its first value now reads `a signer the Terms name` |
| 4 | C4 had no value where there is no route | **taken:** "`none`, where the act's type has no route today" |
| 5 | `under` the field, "under" the word | **taken as to the field:** A2 is on `for` alone, "no second fingerprint". The word stays for cMIPs (C3, A1, A3, A7), which is what the finding leaned to |
| 6 | A2 showed a claim with nothing to weigh | **taken, differently:** beside A2, "two answers, each marked as its layer's, never one": Money's "shown, naming the agreement" and Agreements' valid or not valid |
| 7 | acts of Identity carry no lines | unchanged, as expected: a note for Identity's writing |
| 8 | the layer is not always in C3 | **taken:** "Which layer an act is of … a tool reads from the act's inside, field 0, `spec` … for every act, those of Identity and Text among them" |

## What it asks of the standard

1. **Two answers on one row.** The standard's list row carries one word and one answer (§4.2), and §7 takes the word "from the verifier's answer alone". An act made for an agreement now has two answers, "each marked as its layer's, never one". *Amendment, made in the standard with this reread:* such a row shows both answers, each under its layer's name; its word is the lesser of the two words (refused before unchecked before checked), so that Money's "shown" never covers an Agreements answer still lacking.
2. **Before paying, "dissolved".** "Beside an invoice whose `serves` reaches Terms, it shows whether that agreement is dissolved or not dissolved, as the verifier's … what a payer sees of a dissolved offer, before paying". Added to DubWeb's list of what a payer's app shows before paying (`reports/dubweb/money-15/before-paying.md`, on its branch), as item 6.
3. **The words the standard's build prints for M1 and M3** are this pass's (`a signer the Terms name`; the four M3 values), not the earlier ones. The standard quotes neither, so nothing changes in it; the build reads the header at the pin.

## Two small points for the header's next pass

1. **"Shown, not compared" has two meanings now.** A line with no block to compare with, and a line the header rules never to compare (a receipt's A6, M3, M1's comparison, A2). On screen the first is something lacking and the second is not. The standard's §7 gives both `[unchecked]` with the reason, which is true and a little loud for a receipt's amount. *Lean:* the header names the second kind apart ("shown: not a line to compare"), so a client can show it without a status.
2. **M3's third value shows an agreement the reader may not know.** `serves an act made for` an agreement tells the reader whose name the act claims, not whether it counts; the A2 answers sit on the served act, not on the invoice. *Lean:* a client shows that act's two answers beside M3; no new line.
