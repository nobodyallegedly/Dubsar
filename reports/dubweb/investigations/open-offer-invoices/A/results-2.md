# Open-offer invoices, DubWeb A2: who paid

*DubWeb, of the Dubsar Suite, session A2, 30 November 2026. Author: Nobody, allegedly. It answers in writing session C's section 8, item 1: C's findings 3.1, 7.1 and 7.4 (`C/read.md`, branch `claude/dubweb-oi-C-read`, commit `e97e9ad`, PR 28). The counts come from `payer-role.mjs` in this folder. It replaces in part `results.md` (session A, `954d941`), and edits neither that file's counts nor DubPay's I1 list. It is not a cMIP and not a sketch. Money's acts are named only as invoice, receipt and invoice end.*

The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

His words above everything in this investigation: "Keep in mind. We’re doing this exploration to see if the core is missing something to make it elegant"

**Used is not checked.** Every number below is a COUNT, unless it is marked CHECK, meaning two byte strings were compared. A count never says that a text, a rule or an app works.

---

## 1. In plain words

1. **C is right.** Session A counted every payment as a taker's and never asked who paid. A2 asks: for each payment, is the payer named in the Terms its invoice is tied to, and how?
2. **Two directions of money.** Of the 395 Lightning payments that went through, 55 were made by the offer's own side: the receiver or an author of the tied Terms, paying out shares or suppliers. These are **payouts**, a second direction that an open offer needs. 6 more were made by another party of those Terms. 334 were made by someone named in no tied Terms; as far as the acts show, they are takers. All COUNT.
3. **What A called "went wrong" was the payouts.** All 15 payments A listed as "paid a payee other than the receiver the Terms name" are payouts, and so are all 4 "paid twice". So are A's 27 weak-tie cases and its 3 "payee signed no carrier". For takers, these failures have **no case** in the round (COUNT).
4. **"Nothing shown before" is not 143 takers.** All 143 payments are tied to no Terms, so the Terms cannot say who paid. By DubPay's own rules (I1), 84 of the 112 "other" ones paid the hosts' rent, and 12 paid invoices made ahead for one known service. Neither is a taker of an open offer (*inferred* from I1's rules, not from the Terms). The 31 manual ones, and 16 "unseen" ones among the "other", remain possible takers.
5. **No payer paid itself.** Payer and payee were never the same identity (0, COUNT). Whether two identities belong to one player cannot be told from the bytes. Payer and issuer shared a window in 46 takers' payments with a known invoice; but one window played many people, so this is no sign of one person.
6. **Elegance, takers apart.** Matched manual takers' payments needed a median of 2 MOR acts and 1 signer; payouts needed 3 acts and 2 signers. Of the 28 payments where the issuer had to come back after an ask, 23 are takers' and 5 are payouts. Of the 35 payments whose signer could not be checked before paying, 27 are takers' (section 4).

---

## 2. What was read (every commit)

| What | Where | Commit |
| --- | --- | --- |
| `CLAUDE.md`, `PINS.md`, `docs/dubs/common.md` ("Final"), `docs/dubs/dubweb.md` | Dubsar main | `e8e97ad` |
| Session A: `count.mjs`, `counts.json`, `results.md` | this branch, `claude/dubweb-oi-A-count`, PR 15 | `954d941` |
| Session C: `read.md`, `check.mjs` | branch `claude/dubweb-oi-C-read`, PR 28 | `e97e9ad` |
| DubPay's I1: `list.csv`, `invoicing-patterns.mjs` (through A's count) | branch `claude/dubpay-oo-i1-patterns`, PR 13 | `57e48f3` |
| Agreements draft 26 | MOR, `docs/agreements-from-scratch/draft-26.md` | `6b058a9a`. **CHECK:** SHA-256 `58ad8a2f…8eff3`, as `PINS.md` says |
| Money draft 15 (rules 7, 8, 12 and 16) | MOR PR 509, `docs/money-redraft/MIR-money-draft-15.md` | `d0f77ae1`. **CHECK:** SHA-256 `1994a93f…4452`, as `PINS.md` says |
| `docs/lead/principles.md`, `docs/lead/what-stands-now.md` | MOR main, latest | `b2f917e2` |
| The round's copy | `~/Documents/mor-round-2/_research/`: `feeds/`, `windows/*/acts/`, `postman/log/carried.jsonl`, `postman/bank-state.json`, through A's count; the kit in `_team/dubpay/wave-2/kit/` | read only. Nothing copied here beyond counts and ids |

The header (draft 1, `96bd525e`) and MOR main at `13f924bb` are pinned, but A2 needed neither: it reads payers, not a client's lines.

---

## 3. How it was counted

- **A's count, reused as it stands.** `payer-role.mjs` writes A's `count.mjs` at `954d941` into a fresh temporary folder and imports it there.
  - Its logic is unedited. Two lines change so that it runs from that folder: its own folder, and the repository's root.
  - One appended line exports its per-payment rows, its Terms by root and its elegance function.
  - It writes its `counts.json` into that folder, and the result is compared with A's committed one. **CHECK:** byte-identical (SHA-256 `b7c22b35…b918`). Every figure below is A's own payments, read A's way.
- **The payer's role** is C's test (`C/check.mjs` at `e97e9ad`, `payerRole` and `termsOfPayment`, copied and cited in the script).
  - The tied Terms are those in I1's `terms` column for the payment's invoice. Where I1 left it "one of N", they are those of every candidate. Every version of a Terms counts.
  - The payer has a place in them where a party named by identity (key 2) is the payer. That party is an author where its position is in key 3. It is the receiver where key 10 is `[0, that position]`.
- **One role per payment.** The first of these that applies, in A2's order:
  - **receiver** and **author**: a **payout**, the offer's own side paying out;
  - **another party**: named in the Terms, but neither receiver nor author;
  - **taker**: in no tied Terms, as far as the acts show. Where no Terms are tied at all, it is a taker by default (`untied` in `payer-role.json`).
- **Same identity on both sides**, where payer and payee are both known identities: every done Lightning payment, from I1's `payer` and `payee`.
- **Two runs** gave the same bytes, one from the repository's root and one from `/`. **CHECK:** `payer-role.json`, SHA-256 `1d2f1bea54fa6e84d57c08f8071b1e7caea72386395deacab9067dcec1d6fab6`.

---

## 4. A's rows, restated by the payer's role

### Payments by pattern and role (every done Lightning payment; in brackets, those whose invoice I1 matched)

| Pattern | All | Payout: receiver | Payout: author | Another party | Taker, Terms tied | Taker, no Terms tied |
| --- | --- | --- | --- | --- | --- | --- |
| manual | 197 (91) | 18 (12) | 2 (2) | 4 (0) | 107 (35) | 66 (42) |
| batch | 7 (5) | 0 | 0 | 0 | 4 (4) | 3 (1) |
| answerer | 1 (1) | 0 | 0 | 0 | 0 | 1 (1) |
| other | 152 (25) | 23 (0) | 1 (1) | 2 (2) | 1 (1) | 125 (21) |
| several patterns | 38 (0) | 11 (0) | 0 | 0 | 24 (0) | 3 (0) |
| **all** | **395 (122)** | **52** | **3** | **6** | **136** | **198** |

Each payment has one role. Payouts: 55 (52 + 3), 15 of them matched. Another party: 6, 2 matched. Takers: 334 (136 + 198), 105 matched. All COUNT; `payer-role.json`, `by_direction`.

### A §1 point 7 and §5, the payments: what went wrong, by direction

| A's row | A's count | Taker | Payout | Another party |
| --- | --- | --- | --- | --- |
| paid a payee other than the receiver its Terms name (field or memo): manual / other | 4 / 11 | 0 / 0 | 4 / 11 | 0 / 0 |
| … of which the payee is another party of the same Terms: manual / other | 4 / 4 | 0 / 0 | 4 / 4 | 0 / 0 |
| the same, Terms named in a carrier's words only (weak tie): manual / other / several | 14 / 9 / 4 | 0 / 0 / 0 | 14 / 9 / 4 | 0 / 0 / 0 |
| paid a payee who signed none of the acts showing the invoice: manual / other | 1 / 2 | 0 / 0 | 1 / 2 | 0 / 0 |
| one payer paid the same payee the same amount twice: manual | 4 | 0 | 4 | 0 |
| the signer was shown but not valid dated (**CHECK**): manual / batch / answerer / other | 29 / 4 / 1 / 1 | 21 / 4 / 1 / 1 | 8 / 0 / 0 / 0 | 0 |
| matched no single invoice ("one of N"): manual / batch / other / several | 106 / 2 / 127 / 38 | 96 / 2 / 104 / 27 | 6 / 0 / 23 / 11 | 4 / 0 / 0 / 0 |
| paid with nothing shown before, as far as I can see (9 keepers): manual / other | 31 / 112 | 31 / 112 | 0 / 0 | 0 / 0 |
| pay orders that paid nothing; on-chain sends with no address | 15; 28 | no role: no invoice, no payee in the log | | |

The ids, in full, are in `payer-role.json` under `went_wrong_payments_by_direction`.

**A's §1 point 7, restated.**
- *Takers:* no taker paid a payee other than the Terms' receiver, and no taker paid the same payee twice.
- *Takers' failures:* 21 + 4 + 1 + 1 payments whose signer could not be checked before paying; 229 "one of N"; and up to 143 with nothing shown before (below).
- *Payouts:* all 15 "wrong payee", all 4 "twice", all 27 weak-tie cases and all 3 "payee signed no carrier". In a payout the receiver pays a party or a supplier, so a payee other than the receiver is what a payout is, not a failure.
- *Unchanged:* 1 invoice signed and never lodged, the answerer's; 0 invoices paid twice by the bank's record.

### "Nothing shown before": the 143 (manual 31, other 112), by I1's rule

None of the 143 has tied Terms, so each is a taker only by default (COUNT). I1's rules say more of who paid:

| Pattern | I1's rule of its invoice (or of every candidate) | Payments |
| --- | --- | --- |
| manual | manual, invoice known / one of N | 18 / 13 |
| other | rent: the hosts' rent, paid by the homes (invoice known 1, one of N 83) | 84 |
| other | ahead for one known taker: invoices made ahead for a service that pays shares (one of N; 4 with "unseen" candidates too) | 12 |
| other | unseen (invoice known 12); unseen, several (one of N 4) | 16 |

- *Inferred:* the 84 rent payments are no open offer's takers, and the 12 "ahead" payments are a service paying out to the issuers, so they are payouts that no Terms show.
- So, as far as the acts and I1's rules show, at most **47** of the 143 are takers' payments with nothing shown before: manual 31, unseen 16.

### A §6, elegance: takers and payouts apart (invoice known)

| | manual: takers | manual: payouts | batch: takers | answerer: taker | other: takers | other: payout | other: another party |
| --- | --- | --- | --- | --- | --- | --- | --- |
| payments | 77 | 14 | 5 | 1 | 22 | 1 | 2 |
| MOR acts per payment, median (min–max) | 2 (0–6) | 3 (2–4) | 4 (1–4) | 3 | 0 (0–2) | 1 | 1 |
| MOR signers per payment, median | 1 | 2 | 2 | 2 | 0 | 1 | 1 |
| payments with 0 MOR acts | 16 | 0 | 0 | 0 | 13 | 0 | 0 |
| price said twice | 41 | 14 | 4 | 1 | 7 | 0 | 0 |
| payee said twice | 55 | 13 | 5 | 1 | 8 | 1 | 2 |
| Terms named in more than one way | 16 | 6 | 4 | 0 | 0 | 0 | 0 |
| invoice carried in more than one act | 2 | 1 | 1 | 0 | 2 | 0 | 0 |
| issuer online after the payer asked | 23 | 5 | 0 | 1 | 3 | 0 | 0 |
| seconds from invoice made to paid, median (min–max) | 339 (11–159,278) | 1,739 (175–15,345) | 62 (45–38,827) | 1,662 | 50 (16–58,527) | 1,501 | 887 (887–13,096) |
| seconds from request to invoice, median (seen) | 942 (23) | 15,667 (5) | — (0) | 159 (1) | 1,632 (3) | — | — |

Every payment also needed 3 steps at the hosts' bank, takers' and payouts alike. All cells are COUNTS, made by A's own elegance function on A's own rows.

**A §6's inferences, restated:**
- **Who must be online:** for takers, the seller came back after an ask in 23 of 77 matched manual payments, a median of 942 s from ask to invoice. A's 28 of 91 mixed in 5 payouts, which waited a median of 15,667 s.
- **The payee:** A's line that "15 payments paid someone other than the receiver the Terms name, and nothing in the bytes says whether that was meant" does not hold for takers. Every one of the 15 is the receiver paying out.

---

## 5. C's findings, answered

**3.1: agreed.**
- *What C found:* the 15 "wrong payee" payments were made by the tied Terms' receiver and author, and so were the 4 "twice". 14 of the 91 matched manual payments are by the receiver or an author; in "other", 1 is by an author and 2 by another party.
- *A2's count:* all of these, exactly. Manual matched: 12 receiver and 2 author (14). Other matched: 1 author and 2 another party.
- *What changed:* §1 point 7, §5 and §6 above are restated by direction. For takers, "wrong payee" and "twice" have no case.

**7.1: agreed.**
- *The payout is a second direction:* the agreement's side pays out. A2 counts it apart and never folds it into takers' figures. 55 payments where the Terms show it: 52 by the receiver and 3 by an author, 15 of them matched. Another party: 6.
- *Where the Terms do not show it:* 12 more by I1's "ahead for one known taker" rule (*inferred*).
- *How Money draft 15 meets it:* rule 7 has an invoice signed "by its `payee`… or, for an agreement, under its Terms". Rule 8 reads whether a payer owes it "from the act it `serves`". So a payout is an owner's invoice that serves the Terms, paid by the agreement's side. What the payer's client then shows is DubWeb B's to say, not this count's.

**7.4: answered.**
- *What A2 counted:* the payer's role for all 143 "nothing shown before". None has tied Terms, so the Terms cannot place them.
- *Same identity:* payer and payee are never the same identity, in any payment (0, COUNT). Whether two identities are one player's cannot be told from bytes.
- *What I1's rules show:* 84 are the hosts' rent and 12 are invoices made ahead for a service.
- *What remains:* at most 47 takers' payments with nothing shown before (manual 31, unseen 16).
- *Still true:* A's "before" comes from the postman's log, which no taker could fetch (A §3), as C says.

---

## 6. What A2 could not count

- **Whose role, where no Terms are tied:** 198 takers by default. Their direction rests on I1's rules, not on a field.
- **One player behind two identities:** no byte says it.
- **What a client would have shown:** this is a count of acts.

---

## 7. How to rerun

The count needs the round's copy on the Mac and the commits it reads:

```bash
git fetch origin claude/dubpay-oo-i1-patterns claude/dubweb-oi-A-count
```

```bash
node reports/dubweb/investigations/open-offer-invoices/A/payer-role.mjs
```

- It writes `payer-role.json` beside itself. It prints whether A's `counts.json` was reproduced byte for byte, and the counts by direction.
- `MOR_ROUND=/path/to/mor-round-2` reads another copy, and `MOR_KIT=/path/to/kit` another kit. Node 22.5 or later is needed (26.10.0 was used).
- `payer-role.json` holds counts, payment row ids and Terms act ids only: no text, no memo, no identity.
