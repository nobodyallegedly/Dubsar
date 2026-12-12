# I1: the round's invoicing, by pattern

*DubPay's session I1, 30 November 2026, for the open-offer investigation (the Dubsar Suite lead's order). DubPay's wording; only quotes are his. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."*

Marks: COUNTED (by the script, rerunnable), TRACED (to rows or ids), INFERRED. Used is not checked: every count counts uses, never that a rule, text or app works. Money's side is named only as invoice, receipt and invoice end, each "Money's, to check with the redraft". Nothing is built on Money's form.

## What was read, at which commits

- **Dubsar:** main `23b9078` (`common.md`, `dubpay.md`, `PINS.md`); the lead's order `26cfcee`; DubWeb's seams, PR 8 at `f2a92c8`; DubPay's prompts, PR 10 at `621d4ae`.
- **MOR:** draft 26 at `6b058a9a`, SHA-256 `58ad8a2f…` as pinned; nothing of its text was needed. At main `94dd2f2d`: `what-stands-now.md`, `principles.md`, and the Money redraft ground note. DubPay's header study (PR 465, `dc69ed9a`) and catalogue v2 (`e5a019b8`).
- **The round's copy, read only:** `_research/feeds/`, `_research/windows/*/acts/`, `_research/postman/log/carried.jsonl`, `_research/postman/bank-state.json`, and the kit. `_research/ACCESS-hosts-only.md` was never opened.

**Reused, after a check:** the header study's reading of acts, carriages, invoices, memos and ties to Terms, copied into the script. Rerun in a clean copy, it gave identical counts: 17,168 acts, 395 invoices paid, 2,111,824 sats. COUNTED. One fix: its memo reader read six invoices' signatures as memos; none held an id, so its ties stand. TRACED. New here: the postman's invoice and pay orders, the match of payments to invoices, the carrying acts, and each invoice's description hash.

## The rules (section 6 of the script; the first that applies wins)

1. **rent → other.** The hosts' tray and a memo opening "rent".
2. **answerer.** Made by a program, on its own when the request came.
   - "By a program": an `INVOICE` line naming its `ASK`, a description hash equal to the asking act's id, or a `CLAIM` line.
   - "On its own": within 600 s of the request's first carriage. That bound is DubPay's.
3. **swept → other.** Made by a program, but later. Rules 2 and 3 win over manual: the binding is evidence of a program, and a person's answer leaves none.
4. **manual.** A taker is known (by description hash, memo or first carrier), and this is that taker's only invoice in its postman pass. A taker is keyed by identity or name plus Terms. Manual wins over batch, because batch's mark is takers not yet known.
5. **ahead for one known taker → other.** Several invoices made at once for one known taker.
6. **batch.** No known taker; published or numbered; made with others in one pass.
7. **one for anyone → other.** No taker; made alone; published.
8. **unseen → other.** In no public act, and naming no taker.
9. **unplaced → other.** COUNTED: 0.

Memos and carriers are read by pattern; the list keeps only classes.

## The counts (COUNTED)

Rerun:

```bash
node reports/dubpay/investigations/open-offer-invoices/I1/invoicing-patterns.mjs
```

The output is the same on every run.

- **Invoices:** 552, by 84 issuers. 395 settled, 107 open, 50 canceled. All on Lightning (regtest), through the hosts' bank.
- **On chain:** 31 addresses and 28 sends. The bank saw no deposit, and the log names no send's destination.
- **Pay orders:** 410, by 104 payers. 395 done, 15 failed or refused.

| Rule | Invoices | Paid | Open | Canceled | Tied to Terms | By a field | Issuers | Payer known | Request → invoice, median |
|---|---|---|---|---|---|---|---|---|---|
| manual | 243 | 200 | 41 | 2 | 166 | 39 | 65 | 91 | 1,074 s (63 seen) |
| batch | 44 | 7 | 11 | 26 | 30 | 4 | 4 | 5 | none seen |
| answerer | 5 | 4 | 1 | 0 | 0 | 0 | 5 | 1 | 283 s (4 seen) |
| other: rent | 84 | 84 | 0 | 0 | 0 | 0 | 1 | 1 | none seen |
| other: ahead for one known taker | 94 | 45 | 27 | 22 | 71 | 26 | 10 | 0 | 788 s (66 seen) |
| other: swept | 47 | 27 | 20 | 0 | 43 | 43 | 10 | 3 | 2,380 s (47 seen) |
| other: one for anyone | 8 | 6 | 2 | 0 | 2 | 0 | 7 | 6 | none seen |
| other: unseen | 27 | 22 | 5 | 0 | 3 | 0 | 17 | 15 | none seen |

- **Which invoice each payment paid:**
  - 80 payments have only one candidate left;
  - 42 more have only one candidate that names or answers the payer;
  - 273 remain "one of N";
  - the amount is still known for 220 of the 395.
- **What closed them:** the bank closed 445 invoices (settled or canceled). In MOR, a report or a Statement names 71 of them. No act is an invoice end (Money's, to check with the redraft): the round has no Money acts.

## Failures (COUNTED; all ids in `counts.json`)

- **Manual:** 0 paid twice; 0 paid by someone other than its named taker, where the payer is known; 2 expired (9f4a5647…, 483a9adb…); 2 carried by two signers (b5eb3750…, a712e5b1…); 10 tied to more than one Terms; 30 paid for nothing any act or memo names.
- **Batch:** 26 of 44 expired; 2 paid with no taker that can be told, even from the log (a7fd89c7…, d7a419db…); 1 posted again by a second signer (fcb5de65…). A wrong taker cannot be counted: no batch invoice names a taker.
- **Answerer:** the only `INVOICE` answering an `ASK` is Hop's self-test (27d23c11…), never carried and unpaid. The other four answer HELD lines within 159–283 s; their issuers answered once, never again.
- **Swept:** 23 Statements under the agreements the programs answered got no invoice (22 under Hop's). That they were requests is INFERRED.
- **Ahead for one known taker:** 22 expired; 17 tied to more than one Terms.
- **Payments that matched no invoice:** 15 pay orders: 6 refused for lack of funds, 7 failed, 2 unreadable invoices.

## Why each was not elegant

- **Manual:**
  - *Who had to be online:* the seller, for every taker. The median wait was 18 minutes and the longest 42 hours. TRACED: `request_to_invoice_s`.
  - *What the taker could not check:* that the invoice was the seller's, since the hosts' bank made every invoice (TRACED: `rail`). Mostly, not that it answers these Terms either: only 39 of 166 ties are a field. TRACED: `tie_how`.
  - *What a third party cannot tell afterwards:* who paid. 109 of the 200 paid have no single payer, even with the log. TRACED: `paid_by_how`.
- **Batch:**
  - *Who had to be online:* nobody. But 26 of 44 expired, and DubPay's own Edubba batches sold 4 of 30. TRACED.
  - *What the taker could not check:* the tie to Terms, which is words only for 26 of 30. TRACED.
  - *What a third party cannot tell afterwards:* whose purchase it was. No batch invoice names a taker, and anyone holding the string can pay. TRACED: `takers_named`.
- **Answerer:**
  - *What it did:* no sale was answered this way. TRACED.
  - *Who had to be online:* the window running the program. Hop's binding is on 51 invoices by 12 issuers, and 47 of them came in sweeps, a median of 40 minutes after the request. TRACED: `by_program`, `made`.
  - So the program ran when its window did, and requests waited. INFERRED; the 23 Statements left over are TRACED.
- **Ahead for one known taker:** these are the split's own batches.
  - *What a third party cannot tell afterwards:* who paid. No payer is known for any of the 45 paid. TRACED.
  - *What it cost:* 22 expired. TRACED.

## What the catalogue had wrong or missed (recounted)

- **M11, the request form:** 15 acts in 5 windows name it, as the catalogue says; but 8 signers, not 9. 0 invoices answer it. COUNTED.
- **M11, Hop's answerer:** the catalogue says 1 use, none by others. In fact 8 acts by 4 signers name it, and its binding is on 51 invoices. COUNTED. "Ampersand ran it" does not hold: Hop (a48e4b24…) signed the `ASK` and `INVOICE`. TRACED.
- **Category 4 is missing three things:** batches (44, plus 94 made ahead), sweeps, and the description-hash tie. TRACED to the headings M10–M14.
- **M2 and M14:** not recounted; the list has no referral rule.

## Questions for the MOR lead (one batch)

1. Do the 94 invoices made ahead for one known taker count as "batches of invoices"? DubPay's lean: keep them apart; DubWeb can merge them by `rule`.
2. May the investigation see the bank's payment hash per pay order, if the hosts kept one (asked through the Dubsar Suite lead; the hosts' folders stay closed)? Without it, 273 payments stay "one of N".
3. Does 600 s fit "on its own when a request came"? It decides 4 of the 5 answerers.
4. Should the redraft's invoice (Money's, to check with the redraft) name its asking act, as the description hash did? A finding for I2, not a proposal.

None for Nobody, allegedly: none of these is his to settle under `docs/lead/principles.md`.
