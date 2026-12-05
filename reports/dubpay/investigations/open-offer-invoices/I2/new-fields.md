# Every NEW field, once

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on Agreements draft 26, a draft, not a frozen core. These are names used in sketches (`candidates.md`), **never a cMIP, never a field of any core text**. Money's form is being redrafted: none of these is a proposal for its bytes; each says only what a sketch needed to say.

*DubPay, session I2, 30 November 2026. Author: Nobody, allegedly. A proposal, DubPay's.*

A field is NEW when it is in neither draft 26's §4 (Agreements' side) nor the ground note's labels (Money's side: invoice, receipt, invoice end, "Money's, to check with the redraft"). Where a NEW field reuses a draft 26 name on a Money act, the name is draft 26's and its place is NEW.

| # | Field | On which act | Candidates | What it holds | Why it was needed |
|---|---|---|---|---|---|
| 1 | `invoice` | receipt (M), invoice end (M) | all | the fingerprint of the act whose "pay this" it answers or closes: an invoice (M) in 1 and 2; the taker's assent in 3-i, 4 and 5 | The ground note gives the relation ("matching an invoice or not"; the invoice end "pointing at the receipt that settled it") but no field; without it neither act is a knot to what it answers (5.13.1). |
| 2 | `receipt` | invoice end (M) | all | the fingerprint of the receipt that settled the invoice; absent for an end without a transaction | The ground note's "pointing at the receipt that settled it", as a field. |
| 3 | `proof` | receipt (M) | all | what proves the money arrived, as the rail Module's specification defines it (a preimage, a transaction id, a payer proof, tokens) | The ground note's reading of what a receipt carries; the field is NEW. |
| 4 | `module` | receipt (M) | all | the rail Module, by fingerprint, whose rule checks `proof` | So a verifier knows which rule to apply; the ground note's answer 3 puts the Module on the payee's pointer, which a receipt by the payer may not name. |
| 5 | `amount` | invoice (M) | 1, 2, 3b | the amount to pay | A Money invoice must say how much; in 1 and 2 it repeats T's `amount`, against 5.9.2 ("It is held once"); in 3b it replaces it. Draft 26's name, on a Money act. |
| 6 | `payee` | invoice (M) | 1, 2, 3b | the payee's standing pointer, by fingerprint | Where to pay, when the invoice (M) and not T says it; in 3a, 4 and 5 T names the pointer in `relies_on`, and no NEW field is needed. |
| 7 | `terms` | invoice (M) | 2 | the fingerprint of the Terms the invoice is made under | His words: an invoice "can track what I agreed to and what I did not agree to" (ledger, "Invoices and receipts"). In 1 the invoice is a Statement (1a) whose `terms` is draft 26's, or carries `under` (1b). Draft 26's name, on a Money act. |
| 8 | `for`, `under` | invoice (M) | 1b | the agreement's root, and its Terms | The ground note's answer 6: the MICS's common fields, planned, not yet written; DubLaw finds they need a power sort for another layer's act (Dubsar PR 11). Draft 26's names, on a Money act. |
| 9 | `rail_request` | invoice (M) | 1 | the rail's own request (a BOLT 11 invoice), by fingerprint or inline | On a push rail, the MOR invoice and the rail's request are two things the payer must see tied. In 4 the same thing sits in a K7 Statement's `content`, draft 26's, and needs no NEW field. |
| 10 | `instance` | receipt (M), invoice end (M) | 3-ii | the fingerprint of the taker's assent, beside `invoice` naming T or the open invoice (M) | The second shape of the ingredient (`report.md`): an open "pay this" has one instance per taker, and Money's acts must say which. DubPay's lean is shape 3-i, which needs no such field. |
| 11 | `derive` | the rail Module's parameters, named in T's `relies_on` | 5 | the rule that gives an instance's destination from the payee's standing key and the assent's act id | Candidate 5's derivation. A Module's parameter, never the core's. |

Eleven entries, ten field names (`for` and `under` share a row). Rerun: `grep -c '^| [0-9]' reports/dubpay/investigations/open-offer-invoices/I2/new-fields.md` gives 11. COUNTED: a count of rows in this file, not a check of any field (used is not checked).

**Fields that are not NEW, used in the sketches:** Terms: `parties`, `authors`, `body`, `relies_on`, `amount`, `powers`, `condition`, `clock`, `keeper`, `previous`; Statement: `terms`, `kind`, `content`, `for`, `under`, `previous`, `relies_on`, `settlement` (draft 26 §4.2, §4.3).
