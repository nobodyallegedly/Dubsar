# stand-in: Money's acts in draft 15's fields, waits for the MOR lead to take draft 15 in

*DubLaw, wave 4, session V, 30 November 2026. Author: Nobody, allegedly. A stand-in, kept apart. Built on Agreements draft 26 (tagged hash c60cc43f…), a draft, not a frozen core, and on Money draft 15, a draft under review, not LATEST. "Agreements is not to be used bare." (draft 26, §0)*

**The rules it waits for.** Money draft 15 (MOR PR 509, `d0f77ae1`; SHA-256 of `MIR-money-draft-15.md` `1994a93f66961900f325705f6364aa5c5e2b25b1207d7a6e85b6948e811c4452`, checked), its tables "Invoice", "Receipt", "Invoice end" and its rules 4 (for an agreement), 5 (the payee accepts its rails), 7 (who signs an invoice), 9 (checked by the rail Module's rule), 11 (who brings a receipt in), 13 (a payment names what it answers), 14 (who closes an invoice), 15 (settled or not settled). Draft 14 stays LATEST until he and the MOR lead take draft 15 in (its own heading). TRACED.

**What stands in.**
- Every Money act in this text and its vectors is written in draft 15's field names: invoice `payee`, `amount`, `to`, `serves`, `for`, `under`; receipt `rail`, `proof`, `amount`, `paid`, `answers`; invoice end `closes`, `settled by`. No keys: draft 15's are the encoding's (its open parameters).
- A rail Module's answer on a receipt (rule 9), and rule 5's three conditions, are **given** in each vector (`given.rail`), never computed: the payment cMIP and its rail Modules are DubPay's.
- Rule 14's "the invoice's signer" is read as the signer of the invoice's bytes (Money's to decide; DubLaw's session B, "Not decided").
- Rule 7's "invalid" is read for an invoice with no `for` and `under` whose signer is not its `payee`; an invoice with `for` and `under` is shown by Money, its counting Agreements' (rule 4; DubPay's reading 3).

**To swap.** When draft 15, or a later draft, is taken in: reread every field name and the four readings above, rerun both checkers, and delete this file.
