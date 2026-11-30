# I1: the list's columns

*DubPay, 30 November 2026. The list DubWeb's A counts from (seams, point 1), made by `invoicing-patterns.mjs` in this folder. Rerun:*

```bash
node reports/dubpay/investigations/open-offer-invoices/I1/invoicing-patterns.mjs
```

It reads the round's copy on the Mac (`_research/feeds/`, `_research/windows/*/acts/`, `_research/postman/log/carried.jsonl`, `_research/postman/bank-state.json`) and the kit (`_team/dubpay/wave-2/kit/`), never `_research/ACCESS-hosts-only.md`. It writes `list.json` (the rows, with the same columns as the CSV), `list.csv` and `counts.json`. Two runs give the same bytes. The list holds ids, times, amounts, patterns and ties, never an act's or a memo's text.

Used is not checked: a row says an invoice was made or a payment was made. It never says that a rule, a text or an app works.

The columns stay as they are. A new column goes at the end, and an old one is never renamed. Cells holding several ids separate them with `;` in the CSV and use arrays in the JSON.

## One row is one of four things (`row_kind`)

- `invoice`: one of the bank's 552 invoices. `row` is its payment hash.
- `on-chain address`: one of the bank's 31 addresses. `row` is the postman's letter id for the order.
- `payment` on Lightning: one pay order in the postman's log (410). `row` is its letter id.
- `payment` on chain: one send order (28). `row` is its letter id.

## Columns

| Column | What it holds |
|---|---|
| `row` | The row's id in full: a payment hash, or a postman letter id. |
| `row_kind` | `invoice`, `on-chain address` or `payment`. |
| `pattern` | `manual`, `batch`, `answerer` or `other`. On a payment row it is the pattern of the invoice it paid, where that invoice is known. |
| `rule` | Which rule placed the row: `manual`, `batch`, `answerer`, `rent`, `swept`, `ahead for one known taker`, `one for anyone`, `unseen, several`, `unseen`, `unplaced` or `on-chain address`. DubWeb counts by this column. |
| `other_kind` | For `other`, the kind in words. |
| `rail` | Lightning (regtest) or on-chain (regtest), both through the hosts' bank. |
| `issuer`, `issuer_window` | Who made the invoice (the bank's payee identity) and the tray it came from. |
| `payer`, `payer_window` | On a payment, who ordered it. On an invoice, the payer where the payment is known. |
| `payee` | On a payment, the identity the bank's paid notice names. |
| `made`, `made_from` | When, and from which record: the bank's `made` time, or the postman's log for orders. Never a feed's numbering. |
| `order_letter`, `order_pass` | The postman's letter for the invoice or address order, and the pass that carried it. |
| `made_with_in_pass` | How many invoices the same issuer made in that pass. |
| `amount_sats`, `expires` | The amount, and the expiry (the invoice's timestamp plus its tag x; 3,600 seconds where x is absent). |
| `memo` | What the memo names, as classes only: `terms`, `identity`, `issuer`, `act of another`, `act of the issuer`, `a taker by name`, `a number in a series`, `unresolved id`, `no memo`. |
| `taker_known_by` | How a taker is known, if at all: the description hash, the memo, or the first act that carried the invoice. Otherwise `none`. |
| `takers_named` | The identities that memo, description hash or carrier names as takers. |
| `by_program` | What shows a program made it: an INVOICE line naming its ASK, a description hash that is the asking act's id, or a CLAIM line. Empty otherwise. |
| `description_hash_names` | The act id the invoice's description hash equals, if any. |
| `request_acts` | The acts it answers: from the description hash, from the memo, or from the word "answering" in its carrier. |
| `request_to_invoice_s` | Seconds from the request's first carriage (postman's log) to the invoice's `made`, where both are seen. |
| `carried_in`, `first_carried` | The public acts that hold its BOLT 11 string, and when the first of them was carried. |
| `named_in` | Public acts that name its payment hash without carrying it, such as reports, Statements and claims. |
| `terms`, `tie_how` | The Terms or agreement roots it is tied to, and how. A tie is made by an act's field (a Statement's key 9 `settlement`, a report line's `by`, or the asking Statement's key 0 or 1), by a memo, or by words only (the carrier's text). If there is no tie, `none`. |
| `state`, `paid_sats` | The bank's state (`settled`, `open`, `canceled`) and the amount paid. On a payment row, `paid_sats` is the invoice's amount, or the amount every candidate shares. |
| `paid_by`, `paid_by_how` | The payment row or rows that paid it, and how the match was made. |
| `outcome`, `reason` | On a payment: `done`, `refused` or `failed`, and the bank's reason with its numbers replaced by `n`. |
| `notice_letter` | The bank's paid notice paired with the payment. |
| `invoice`, `invoice_how`, `invoice_candidates` | On a payment, the invoice it paid, how that was found, and the candidates where it could not be found. |
| `closed` | What closed it on the rail: `the bank: settled`, `the bank: canceled`, or `nothing (open)`. |
| `closed_in_mor`, `closing_acts` | Whether a report or a Statement names it, and which acts. No Money act exists in the round, so nothing else closes an invoice there. |

## How a payment is matched to an invoice

The bank's invoice has no payer and no time of payment. A done pay order names the payer. The paid notice in the same pass, taken in time order, names the payee. The paid invoice is one of the payee's settled invoices made before the payment.

A match is assigned in three cases:
- only one candidate is left;
- exactly one candidate names or answers the payer;
- exactly one candidate is not named for another taker.

These steps are repeated until nothing changes. Otherwise the row says "one of N", and lists the candidates.

## The patterns' rules

The rules are in section 6 of the script, written there in full. `report.md` gives them in short.
