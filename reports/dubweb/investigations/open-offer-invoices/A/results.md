Replaced in part by results-2.md (30 November): the payer’s role, after C’s read.

# Open-offer invoices, DubWeb A: what each taker was shown before paying

*DubWeb, of the Dubsar Suite, session A, 30 November 2026. Author: Nobody, allegedly. A record of work: counts made by `count.mjs` in this folder, from DubPay's I1 list and the round's acts. What is inferred is marked as such, and nothing here is a proposal. It is not a cMIP and not a sketch. Money's words are used only as invoice, receipt and invoice end (Money's, to check with the redraft).*

The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

His words above everything in this investigation: "Keep in mind. We’re doing this exploration to see if the core is missing something to make it elegant"

**Used is not checked.** Every number below is a COUNT of what the acts and logs hold, unless it is marked CHECK. CHECK means the core library's verifier judged the act, or two byte strings were compared. A count never says that a text, a rule or an app works.

---

## 1. In plain words

1. **The round's 438 payments.** 395 went to Lightning invoices of the hosts' bank and 28 were on-chain sends. The other 15 pay orders paid nothing. DubPay's list knows the exact invoice for 122 of the paid ones. For 273, it knows only "one of N" invoices. This count reads every payment as it stands in that list and reclassifies none (section 3).
2. **The one thing a taker could almost always see** was the invoice string itself, when someone posted it in a public act before the payment. That string holds the price, signed by the hosts' node. The round's Terms have **no price field at all**: a price in MOR was said only in words or in a memo.
3. **Manual invoices, where the seller makes one invoice per known buyer, are most of the round.** In about four of five such payments, the invoice was public before the payment, in an act its own payee had signed. The Terms were there by full id in 68 of 197 for certain, and in up to 114 if the right candidate is counted. In 31 manual payments nothing at all was public before the payment, as far as I can see.
4. **Whether the signer was who they said** could rarely be proven from what existed before the payment. For an identity that had rotated its key, the homes' word on that rotation is never dated, so the verifier says "pending". Checked against the record as it stood when the round closed, most signers are valid. That check cannot say whether they were valid *before* the payment.
5. **Batches** (invoices made ahead for buyers not yet known) were paid only 7 times out of 44 invoices. Every batch payment showed the invoice and its signer. Most batch invoices expired or were cancelled unpaid (I1's count).
6. **Answerers** (a program that invoices when asked): only one payment is known to have paid one. That payment needed the program to be online between the ask and the payment.
7. **What went wrong.** A payee paid who was not the receiver the Terms name: 15, on Terms tied by a field or a memo. 1 act made to carry an invoice was signed and never reached a home. No invoice was paid twice by the bank's record. 316 payments match no single invoice (273 "one of N", 15 that paid nothing, 28 on-chain sends with no address).
8. **Where elegance is lost** (*inferred*). A manual payment needed a median of 2 MOR acts and 1 MOR signer, plus 3 steps at the bank. The price was said again in words in 55 of 91. In 28 of 91 the seller had to be online after the buyer asked. Nothing in MOR's own fields tied the price to the Terms, or the payment to the invoice.

---

## 2. What was read (every commit)

| What | Where | Commit |
| --- | --- | --- |
| The lead's order | Dubsar, branch `claude/lead-open-offer-invoices`, `reports/lead/investigations/open-offer-invoices.md` | `26cfcee7ada8ae1b425c78f7e8ed1be7103b2e88` |
| DubWeb's seams | Dubsar, branch `claude/dubweb-open-offer-invoices`, `reports/dubweb/investigations/open-offer-invoices/seams.md` | `d7ea363ef300f5ff269b327cb54a502fc334ac99` (branch tip `3c902ec5e9fef979cc7985634ada1e4e90c6a095`) |
| `CLAUDE.md`, `PINS.md`, `docs/dubs/common.md`, `docs/dubs/dubweb.md` (principles 6 and 7) | Dubsar main, which this branch is cut from | `23b9078b1b265980ca7b5d31f44fea254e37846f` |
| DubPay's I1 (list.csv, list.json, invoicing-patterns.mjs, README.md, counts.json) | Dubsar, branch `claude/dubpay-oo-i1-patterns`, PR 13 | `57e48f3c5f3240dc8fc92afabd970b3878ea5b46` |
| Agreements draft 26 | MOR, `docs/agreements-from-scratch/draft-26.md` | `6b058a9a`. **CHECK:** its SHA-256 is `58ad8a2f5e46b6b8013d7961d65bb37a95959417bcc8059604f97df112d8eff3`, as `PINS.md` says |
| `docs/lead/principles.md`, `docs/lead/what-stands-now.md`, `docs/lead/notes/2026-11-29-ground-for-the-money-redraft.md` | MOR main, latest | `1499aac8e98b115c1852f9de46905acdb94285c8`. The files last changed at `14d18ca2…`, `ae30e5c8…` and `1280f75a…` |
| The round's copy | `~/Documents/mor-round-2/_research/`: `feeds/`, `windows/*/acts/`, `postman/log/carried.jsonl`, `postman/bank-state.json` | read only; nothing copied here beyond counts and ids |

The header (draft 1, `96bd525e`) and MOR main at `13f924bb` are pinned, but this count needed neither: it reads acts, not a client's lines. Draft 26 is read for its words only. The round's acts are Agreements draft 25, encoding 2.

---

## 3. How it was counted

**The list.** `count.mjs` writes DubPay's script, at its commit, into a fresh temporary folder and imports it there unedited. The script rewrites its own `list.csv` in that folder, and the result is compared with the committed one. **CHECK:** they are byte-identical (SHA-256 `40465fea64352a21762745e7bbf3c3666f18daa33982c809cc35f4b6517e548f`). Every count then reads the committed `list.csv` at 57e48f3. A payment's pattern is I1's. Its basis is one of four:
- **its invoice:** I1 matched it to its invoice (122 payments);
- **one of N, every candidate of this pattern:** I1 left it "one of N", and every candidate carries the same I1 pattern (235);
- **one of N, candidates of several patterns** (38);
- **no invoice:** 15 pay orders refused or failed, and 28 on-chain sends with no address in the log.

None of this is a new classification. It reads I1's `pattern` column across I1's candidates.

**"Before".** An act counts as before a payment only where a keeper answered its lodging (`POST /acts`, 200 or 409) at a time earlier than the pay order. Both times come from the postman's log, which holds every keeper's answer and every bank order on one clock. A feed's numbering is never used. Where nothing was lodged before, the answer is "as far as I can see", across the **9 keepers** the round lodged at.
- *What this cannot do:* no taker could have fetched this log. The one keeper with an ordered record a client could fetch is postmark-place, whose records order acts at that keeper and never against a bank order (`acts_recorded_at_postmark_place`: 1,930, a COUNT).
- No anchoring publication is read by the kit in the round's acts (0, a COUNT). So no "before" here rests on an anchor.

**For each candidate invoice of a payment, from the acts lodged before it:**
- **invoice public:** an act that carries its BOLT 11 string (I1's `carried_in`) was lodged before.
- **price:**
  - the BOLT 11 amount, which the hosts' node signs. A taker holding the string sees it, so it counts only where the string was public before.
  - the same number in the memo (a COUNT).
  - the same number in the words of a carrying act (a COUNT by pattern, *inferred*).
  - **No price field:** the round's Terms keys are 0–8, 10, 13–16 and 19, with no amount (a COUNT).
- **payee:** the identity the bank's paid notice names (I1's `payee`).
  - Shown if that identity signed a carrying act lodged before.
  - Also shown if Terms tied to the invoice name it as receiver (key 10, `[0, position]` in `parties`). Only Terms tied strongly count here: by a field, or by a memo naming 8+ hex characters of one of their acts. A tie by words only is counted apart, as weak.
- **Terms, by act id and hash:**
  - I1 ties the invoice to Terms, and an act of those Terms was lodged before.
  - "In full": the Terms are named by a field, or by a full 64-character act id in the memo or a carrier. An act id is the act's hash, and every Terms act carries its words' fingerprint (key 4). So a full id gives both the act and its words' hash; a short id proves neither.
- **signer:** a carrying act lodged before shows its signer. *Checked*, in two ways:
  - **dated CHECK:** one verifier receives, in the order the keepers answered for them, every identity act lodged before the payment, and then the act. It answers valid, pending or another of the core's words.
  - **undated CHECK:** a second verifier holds every identity act in the copy and says whether the act is valid by the record at the round's close.
  - 3,205 identity acts of type 2 and 3,205 of type 9 were never lodged through the postman. The one of each I opened is signed by a home's operator, so these are *inferred* to be the homes' own acts, made at the homes. So no record dates them, and a signer who had rotated reads **pending** in the dated check. Every dated "pending" in this count is a signer who had rotated before the payment (`dated_not_valid_other`: 0 in every pattern).

For "one of N", every field is given twice: **every candidate** (the taker was shown it whichever invoice was paid) and **some candidate** (it may have been shown).

---

## 4. What the taker was shown, by pattern

Each cell is "every candidate / some candidate". Where the invoice is known, the two are the same. All cells are COUNTS except the two signer-check rows, which are CHECKS.

| Shown before paying | manual (197) | batch (7) | answerer (1) | other (152) | several patterns (38) |
| --- | --- | --- | --- | --- | --- |
| invoice public | 157 / 161 | 7 / 7 | 1 / 1 | 34 / 36 | 14 / 38 |
| price: BOLT 11 amount (rail) | 157 / 161 | 7 / 7 | 1 / 1 | 34 / 36 | 14 / 38 |
| price: same number in the memo | 4 / 44 | 0 / 0 | 0 / 0 | 8 / 86 | 4 / 33 |
| price: same number in a carrier's words (*inferred*) | 142 / 148 | 6 / 6 | 1 / 1 | 31 / 34 | 12 / 36 |
| price: in a MOR field | 0 | 0 | 0 | 0 | 0 |
| payee signed a carrier | 156 / 160 | 7 / 7 | 1 / 1 | 32 / 33 | 14 / 38 |
| payee is the receiver of strongly tied Terms | 73 / 73 | 0 / 0 | 0 / 0 | 3 / 3 | 0 / 24 |
| Terms tied (I1) and lodged before | 125 / 131 | 4 / 4 | 0 / 0 | 24 / 27 | 33 / 35 |
| Terms by full act id, lodged before | 68 / 114 | 4 / 4 | 0 / 0 | 21 / 24 | 33 / 35 |
| signer there | 157 / 161 | 7 / 7 | 1 / 1 | 34 / 36 | 14 / 38 |
| signer valid, dated (**CHECK**) | 77 / 81 | 3 / 3 | 0 / 0 | 14 / 16 | 2 / 4 |
| signer valid at the close, undated (**CHECK**) | 125 / 125 | 7 / 7 | 1 / 1 | 27 / 33 | 14 / 38 |
| nothing public before (every candidate), as far as I can see, 9 keepers | 31 | 0 | 0 | 112 | 0 |

**Where the invoice is known (122 payments, one answer each):**
- **manual (91):**
  - 68 public before; 67 of them in an act its payee signed.
  - Terms lodged before: 49, of which 32 by full id. Payee as the Terms' receiver: 23.
  - Signer: 39 valid dated, 56 valid at the close.
  - Nothing public before: 18.
- **batch (5):**
  - All 5 public before, all signed by the payee. 4 with Terms by full id.
  - Signer: 1 valid dated, 5 valid at the close.
- **answerer (1):**
  - Public before, signed by the payee. No Terms.
  - Signer: pending dated (it had rotated), valid at the close.
- **other (25; I1's rules: unseen 15, one for anyone 6, swept 3, rent 1):**
  - 8 public before; 4 with Terms, 1 of them by full id.
  - Nothing public before: 13.

**How many keepers held the carrier before the payment** (invoice known; 0 = not public before):
- manual: 0 → 23, 1 → 31, 2 → 13, 3 → 16, 4 → 5, 5 → 2, 6 → 1.
- batch: 2 → 1, 3 → 4.
- answerer: 4 → 1.
- other: 0 → 17, 1 → 1, 2 → 7.

Of those payments, the carrier was also recorded at postmark-place in 10 manual payments and 1 answerer payment (a COUNT).

**Signer answers, every carrier of every candidate** (CHECK):
- manual: dated, valid 192 and pending 1,538; at the close, valid 1,627 and unknown 103.
- other: dated, valid 26 and pending 100; at the close, valid 105 and unknown 21.
- batch: dated, valid 5 and pending 4; at the close, all 9 valid.
- *Inferred:* an "unknown" at the close is an identity whose record, as the round left it, does not settle the act (contested or not held). This count does not say which.

---

## 5. Where it went wrong, by pattern

All COUNTS except where marked CHECK. The ids are in full in `counts.json`, under `went_wrong`: payments by I1's row id (the postman's letter), invoices by payment hash.

### Payments

| What | manual | batch | answerer | other | several patterns | no invoice |
| --- | --- | --- | --- | --- | --- | --- |
| paid with nothing shown (no carrier, no Terms before), as far as I can see, 9 keepers | 31 | 0 | 0 | 112 | 0 | — |
| paid a payee other than the receiver its Terms name (key 10; tie by field or memo) | 4 | 0 | 0 | 11 | 0 | — |
| … of which the payee is another party the same Terms name | 4 | 0 | 0 | 4 | 0 | — |
| paid a payee other than the receiver of Terms named in a carrier's words only (weak tie) | 14 | 0 | 0 | 9 | 4 | — |
| paid a payee who signed none of the acts that showed the invoice | 1 | 0 | 0 | 2 | 0 | — |
| the signer was shown but not valid dated (**CHECK**, invoice known) | 29 | 4 | 1 | 1 | — | — |
| matched no single invoice ("one of N" in I1) | 106 | 2 | 0 | 127 | 38 | — |
| one payer paid the same payee the same amount twice, for the same Terms or request (could be honest) | 4 | 0 | 0 | 0 | 0 | — |
| a pay order that paid nothing (refused 6, failed 9) | — | — | — | — | — | 15 |
| an on-chain send the log ties to no address and no invoice | — | — | — | — | — | 28 |

The ids, in full:
- **Paid a payee other than the Terms' receiver (tie by field or memo).**
  - Manual: `20261117173333426-001-bankpay-bb68`, `20261117173333495-001-bankpay-d73a`, `20261117173333563-001-bankpay-b9c8`, `20261118115738122-001-bankpay-3cea`. All four payees are another party of the same Terms.
  - Other: `20261116212058212-001-bankpay-c9b4`, `20261116212125212-001-bankpay-383f`, `20261116212152244-001-bankpay-0bf4`, `20261117131702880-001-bankpay-4709`, `20261117131702934-001-bankpay-b889`, `20261117131702988-001-bankpay-36b6`, `20261117131703040-001-bankpay-ece2`, `20261117180448316-001-bankpay-5ca1`, `20261117180455991-001-bankpay-8f5c`, `20261117180504580-001-bankpay-d039`, `20261117180513174-001-bankpay-4251`.
  - *Inferred, not checked:* a party paid directly where the Terms name another as receiver looks like a share or a cut paid outside the receiver. The bytes do not say why.
- **Paid a payee who signed none of the acts that showed the invoice:** manual `20261117180251758-001-bankpay-d0af`; other `20261117131702988-001-bankpay-36b6`, `20261117131703040-001-bankpay-ece2`.
- **One payer, same payee, same amount, twice:** `20261118133135114-001-bankpay-29f6`, `20261118133224388-001-bankpay-8bc6`, `20261120080303887-001-bankpay-d3ff`, `20261120080354207-001-bankpay-0638`.
- **Pay orders that paid nothing:**
  - `20261115211918190-001-bankpay-53c8`, `20261117083153934-001-bankpay-9c45`, `20261117130446516-001-bankpay-f43b`, `20261117173052150-001-bankpay-14dc`, `20261117180351159-001-bankpay-04fe`;
  - `20261117180359349-001-bankpay-fc79`, `20261117180407545-001-bankpay-82d8`, `20261117180415734-001-bankpay-1216`, `20261118111555472-001-bankpay-e68b`, `20261118125344920-001-bankpay-5ad6`;
  - `20261118125404055-001-bankpay-187c`, `20261118125404171-001-bankpay-73c3`, `20261118133135041-001-bankpay-31ef`, `20261120073839109-001-bankpay-fdef`, `20261120074705166-001-bankpay-bcc8`.
  - The bank's reasons, as I1 gives them: "the payment failed" 7, "not enough" 6, "the node could not read this invoice" 2.
- The longer lists (nothing shown, one of N, the weak ties, the dated check) are in `counts.json` only.

### Invoices

| What | manual (243) | batch (44) | answerer (5) | other (260) |
| --- | --- | --- | --- | --- |
| in no public act: reached no home as far as I can see (9 keepers; it may have gone sealed, or outside MOR) | 37 | 10 | 0 | 156 |
| its every carrying act was signed and never lodged at any home | 0 | 0 | 1 | 0 |
| I1: carried in more than one act | 4 | 1 | 0 | 13 |
| I1: carried by more than one signer | 2 | 1 | 0 | 2 |
| I1: tied by memo or field to more than one Terms | 10 | 0 | 0 | 17 |
| one invoice paid twice by the bank's record | 0 | 0 | 0 | 0 |

- **The answerer's invoice that reached no home:** `27d23c1126ff11032acb4c189dc7910dcea06153d10e05df91c31d1cc87c5270`.
- **"Paid twice" is 0** because an invoice settles once on the rail. The round's doubles show elsewhere: a payer paying twice, above, and I1's reuse rows.
- I1's own failure rows (expired, cancelled, paid for nothing named, the program that stopped) are I1's and are not repeated here. `counts.json` quotes only the reuse rows, unedited.

---

## 6. Elegance, by pattern

Payments whose invoice I1 matched: manual 91, batch 5, answerer 1, other 25. All COUNTS. Every payment also needed **3 steps at the bank**: the invoice order, the pay order and the paid notice. Every BOLT 11 is signed by the hosts' node, not by a MOR signer.

| | manual | batch | answerer | other |
| --- | --- | --- | --- | --- |
| MOR acts the payment involved (request, carriers before, Terms before, closing acts), median (min–max) | 2 (0–6) | 4 (1–4) | 3 | 0 (0–2) |
| MOR signers of those acts, median (min–max) | 1 (0–4) | 2 (1–2) | 2 | 0 (0–2) |
| payments with 0 MOR acts | 16 | 0 | 0 | 13 |
| price said twice (BOLT 11 amount, and again in the memo or a carrier's words) | 55 | 4 | 1 | 7 |
| payee said twice (the invoice's issuer is also a carrier's signer or the Terms' receiver) | 68 | 5 | 1 | 11 |
| Terms named in more than one way (I1's ties: field, memo, words) | 22 | 4 | 0 | 0 |
| invoice carried in more than one act | 3 | 1 | 0 | 2 |
| online: the hosts' bank, and the payer at paying | 91 | 5 | 1 | 25 |
| online: the issuer or its program after the taker asked (the invoice was made after an act of the payer it answers) | 28 | 0 | 1 | 3 |
| seconds from the invoice made to paid, median (min–max) | 824 (11–159,278) | 62 (45–38,827) | 1,662 | 806 (16–58,527) |
| seconds from the request to the invoice, median (seen) | 943 (28) | — (0) | 159 (1) | 1,632 (3) |

**Within "other", by I1's rule:**
- one for anyone (6): 1 act each, no one online after an ask.
- swept (3): 2 acts each; the issuer's program online after the ask, all 3.
- unseen (15): 12 with 0 acts and 3 with 1 (a request).
- rent (1): 0 acts.

**What the counts suggest** (*inferred*, for DubPay's report and the MOR lead; DubWeb proposes nothing here):
- **The price.** No act field in the round carries it. It lives in the rail's string and, half the time, again in words. A taker cannot check from MOR's bytes that the invoice's amount is the Terms' price, because the Terms have none.
- **The invoice.** It is tied to the Terms only by memo or words, except where a Statement's or report's field names it. A short id in a memo proves neither the Terms nor their words.
- **The payee.** Shown well where the seller posts the invoice in an act of their own. But 15 payments paid someone other than the receiver the Terms name, and nothing in the bytes says whether that was meant.
- **Who must be online.** In the manual pattern, the seller had to come back after each ask: 28 of 91, a median of 943 seconds from ask to invoice. Batches spared that but were mostly left unpaid (I1: 26 of 44 expired or cancelled). I1 counts 4 answerer issuers whose answers all fell within one run of an hour or less, never again.
- **The signer.** No pattern let a taker check the signer as of the moment of paying, once that signer had rotated. Without a dated homes' word, "before" cannot be shown for the identity record either.

---

## 7. What could not be counted

- **Sealed acts and anything outside MOR.** An invoice in no public act may have gone sealed, or by another channel. Sealed acts stay sealed, and this count says "as far as I can see" there, never "not sent".
- **Which invoice a "one of N" payment paid.** This is I1's limit, kept as I1 left it. The count gives every candidate and some candidate instead.
- **What a client would have shown.** This count says what was in the acts, not what any app displayed. Ummia, Dub and Kišib are not read.
- **A price in words.** The "same number in the words" rows find the amount as a number in a carrier's text. That is a pattern, not a reading: the number may be another price, a count or a date.
- **The on-chain sends.** The log names no destination, and the bank saw no deposit to its addresses (I1).
- **"Before" for any taker's own client.** The postman's log is the research copy's record. A taker could not fetch it, and the round's one fetchable ordered record (postmark-place) orders nothing against a bank order.

---

## 8. How to rerun

The count needs the round's copy on the Mac and DubPay's I1 commit in the clone:

```bash
git fetch origin claude/dubpay-oo-i1-patterns
```

```bash
node reports/dubweb/investigations/open-offer-invoices/A/count.mjs
```

- `MOR_ROUND=/path/to/mor-round-2` reads another copy, and `MOR_KIT=/path/to/kit` another kit. Node 22.5 or later is needed (Node 26.10.0 was used).
- It writes `counts.json` beside itself and prints whether I1's list reproduced byte-identical.
- Two runs, one from the repository's root and one from `/`, gave the same bytes: `counts.json` SHA-256 `b7c22b35b4f3cb364601097a4b69d5be495410f8078fea46d748f0df69dbb918` (CHECK).
- `counts.json` holds counts, row ids, payment hashes and act ids only: no text, no memo, no identity.
