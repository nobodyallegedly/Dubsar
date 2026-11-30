# Conversion by stated rate, draft 1

Built on Money draft 15 (MOR pull request 509, `docs/money-redraft/MIR-money-draft-15.md` at d0f77ae1, SHA-256 `1994a93f66961900f325705f6364aa5c5e2b25b1207d7a6e85b6948e811c4452`), a draft, not a frozen core; and, where its rate and its orders are Terms, on Agreements draft 26 (MOR pull request 292, `docs/agreements-from-scratch/draft-26.md` at 6b058a9a, SHA-256 `58ad8a2f5e46b6b8013d7961d65bb37a95959417bcc8059604f97df112d8eff3`), a draft, not a frozen core.

> **WARNING. Agreements is not to be used bare** (Agreements draft 26, §0). In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".
>
> This cMIP's rate statement and its orders are Terms: every act it reads or makes there counts in an agreement. It is built on drafts: Money draft 15 is under review, not LATEST; Agreements draft 26 is under its form pass. Every stand-in it rests on is in `stand-ins/`, labelled with what it waits for. It is a proposal, DubPay's, not a decision.

*DubPay's session W5-D, 30 November 2026. Every sentence not quoted from him is DubPay's. Marks: TRACED (read at source, named), COUNTED (by code that can be rerun), INFERRED (DubPay's reading). Rules of this cMIP are C1 to C12; "Money rule N" is draft 15's at d0f77ae1; "draft 14 rule N" is `spec/MIR-money-draft-14.md` on MOR main at b2f917e. Licence: CC BY 4.0. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings".*

## In plain words

Ana wants to pay Ben. Ana holds signet sats on Lightning; Ben asks for test cents on another rail. A conversion service, svc, takes Ana's sats and pays Ben's invoice in cents. This cMIP says how that is written so that Ana can prove it from bytes alone.

1. **svc states its rate** once, signed: which unit and rail it takes, which it pays in, how many of one for the other, its fee, and the smallest and largest it will pay on.
2. **Ana shows svc Ben's invoice.** svc works out the price with whole numbers only, rounded the way the text says, and signs an **order**: "for this price, I pay this invoice of Ben's, at this rate." Then it signs its own **invoice** to Ana for that price.
3. **Ana pays svc's invoice.** svc pays Ben's invoice. Each payment is brought into MOR as a **receipt** answering its invoice.

Each hop is one invoice and one receipt answering it, in Money's three statements; the order ties the two hops together. Anyone holding the acts can check that the price is the rate's, that Ana paid it, and whether Ben's invoice was paid. If it was not, the acts name the hop and the service that stopped. Whether svc then owes Ana anything is the order's agreement's, never this cMIP's. svc holds Ana's money only from her payment to its own onward payment, as anyone paid holds what they are paid; this cMIP holds nothing.

## 3. The task it plugs into

- **Task:** 7, Conversion (Money draft 15, "Tasks handed to cMIPs"). TRACED.
- **Its one question, quoted:** "How is a conversion priced and evidenced?"
- **Socket:** none in draft 15. The table gives task 7 its row and no field: no Money act names the conversion cMIP (TRACED; part 13, F1). Until Money names one, this cMIP is named in the `body` socket of the service's Terms (Agreements, task K1), with its parameters: **an exception to the MOR lead's answer 2, payment-side only, until Money's socket is written** (stand-in S-C2). The companion supports Terms: draft 14's routes went to "an agreement a conversion service offers, under the conversion cMIP (task 7, kept)" (TRACED, companion 2.1).
- **The way out.** This cMIP is about agreements: a service's rate statement and its orders. A service stops offering a rate by signing no order under it; an order once signed is left as its agreement says (`docs/dubs/common.md`, "The way out").

One cMIP, one task. Its Terms sit in an Agreements socket only as the stand-in above, never as a second task.

## 4. Parameters

Two forms, both in the `body` socket of Terms the service signs (keys: stand-in S-C4).

**The rate statement:**

```cddl
rate-statement = {
  from:  [ unit: hash, module: hash ],   ; what the service takes: a unit and a rail Module
  to:    [ unit: hash, module: hash ],   ; what it pays on in: a unit and a rail Module
  rate:  [ num: uint, den: uint ],       ; num/den of `to`'s smallest part for each smallest part of `from`; both above 0
  fee:   [ fixed: uint, ppm: uint ],     ; a fixed fee, in `from`'s smallest part; and millionths of the base, ppm no more than 1,000,000
  range: [ min: uint, max: uint ],       ; the onward amounts, in `to`'s smallest part, it prices; min no more than max
}
```

**The order:**

```cddl
order = {
  rate:   hash,   ; the act id of the rate statement it applies
  onward: hash,   ; the act id of the invoice it pays on
}
```

The order's Terms also carry, in Agreements' own fields: `amount`, the price, in Money's `amount` form (draft 26 §4.2, 5.9.2: "the price, in Money's own terms"); `relies_on`, the rate statement and the onward invoice (§4.2: "fingerprints of every other piece the Terms use"); `parties`, the service and a payer's role that no one need fill (stand-in S-C3).

| Parameter | Type | Meaning |
| --- | --- | --- |
| `from`, `to` | unit and rail Module | a unit "named by the act id of the Text act that defines it" and a rail Module (Money draft 15, Definitions); they differ in unit, in rail Module, or both (draft 14 rule 25: "another unit, or the same unit on another rail") |
| `rate` | two whole numbers | the rate, as a fraction, never a decimal |
| `fee` | two whole numbers | what the service keeps, stated before anyone pays |
| `range` | two whole numbers | the onward amounts it will pay on |
| `rate` (order) | act id | which rate statement the order applies |
| `onward` | act id | the invoice the service pays on: the final payee's, or the next service's hop invoice |

## 5. Accepts and produces

**Accepts** (draft 15's row): "a conversion service's stated rate, and a payment received on one rail or unit". Here: the rate statement (C2); the hop's invoice the payment answers, and the receipt of that payment (C7). **What more it needs, named:** the order (C5), which the row does not name: without it nothing in the bytes says which onward payment a payment received is for (F2); the onward invoice and the receipts answering it (C8); the rail Module's answer to each receipt's proof (Money rule 9; stand-in S-C6); whether each receipt meets Money rule 5 (stand-in S-C7).

**Produces** (draft 15's row): "how the service's onward payment on another rail or unit is evidenced, as invoices and receipts of its own". Here: the onward payment is evidenced by the onward invoice and a receipt answering it, the service's or the payee's (C8); the service's own invoice (C6) and the order it serves (C5) say what it was paid for. To a question it produces: a price (C3), or an answer about a conversion: **forwarded**, **not forwarded**, **not paid in**, **pending**, **not valid** or **shown**, naming the hop that fails (C11).

## 6. What it declares it needs

No clock, no keeper, nothing held. It reads the acts named above and the rail Module's answer to each receipt. In `stand-ins/S-C1-declaration-form.md`, labelled "stand-in: declaration form, waits for Development".

## 7. The rules

**The answer words.** Facts about Money acts are in Money's words: **valid**, **shown**, **as shown** (Money draft 15, "Answers"), and the rail's **pending** as its rail Module gives it (Money rule 9). A check made under the socket of the service's Terms is answered **valid** or **not valid**, naming this cMIP (Agreements draft 26 §3.6, *A task's output*). Every answer names this cMIP. "Forwarded", "not forwarded", "not paid in" say what is shown; they are not new answer words.

**C1. Who is asked.** This cMIP answers for a payment answering an invoice whose `serves` names Terms carrying this cMIP in their `body` socket with the order's parameters (an **order**). Any other invoice: this cMIP is not asked; the answer is **shown**, "not this cMIP". An order naming a rate statement made under another cMIP is **shown**, and this cMIP gives no price: it reads no other cMIP's rate.

**C2. The rate statement.** Terms signed by the service, carrying this cMIP and parameters with exactly `from`, `to`, `rate`, `fee` and `range`, each a pair as part 4 gives, with `num` and `den` above 0, `ppm` no more than 1,000,000, `min` no more than `max`, and `from` and `to` differing in unit, rail Module, or both. Anything else is not this cMIP's grammar: **shown**, no price, and a payer's client MUST NOT pay under it. The same unit on another rail Module is a conversion.

**C3. The price.** For an onward amount `Y` (in `to`'s smallest part), in whole numbers, each division rounded up:

- base = ⌈ Y × den ÷ num ⌉
- fee = fixed + ⌈ base × ppm ÷ 1,000,000 ⌉
- **price = base + fee**, in `from`'s unit.

*Why up (INFERRED).* The base is the least amount in that converts to at least `Y`: ⌊ base × num ÷ den ⌋ ≥ Y always, so the onward payment is never short by a rounding. Each rounding costs the payer less than one smallest part of `from`, and is stated before paying.

*Worked example (case C01, COUNTED).* Rate 100 cents for 297 sat (num 100, den 297), fee 10 sat and 5,000 millionths, range 100 to 1,000,000 cents. Ben's invoice: 1,001 cents.
base = ⌈ 1,001 × 297 ÷ 100 ⌉ = ⌈ 2,972.97 ⌉ = 2,973 sat (check: ⌊ 2,973 × 100 ÷ 297 ⌋ = ⌊ 1,001.01 ⌋ = 1,001).
fee = 10 + ⌈ 2,973 × 5,000 ÷ 1,000,000 ⌉ = 10 + ⌈ 14.865 ⌉ = 25.
price = 2,998 sat.

*Second example (C09).* Rate 3 sat for 1 cent, fee 10,000 millionths, none fixed; 100 sat onward. base = ⌈ 100 ÷ 3 ⌉ = 34 cents (33 would carry on only 99); fee = ⌈ 0.34 ⌉ = 1; price 35 cents.

**C4. The range.** An onward amount below `min` or above `max` has no price: **shown**. Both ends are inside (C07: 1,000,000 cents, price 2,984,860 sat). An order whose onward invoice is outside the range is **not valid**.

**C5. The order.** Terms signed by the service, carrying this cMIP with the order's parameters. It is **valid**, naming this cMIP, only where:

- its signer is the rate statement's signer: a rate binds only the one who stated it;
- the onward invoice's `amount` is in `to`'s unit, and the order's `amount` in `from`'s;
- the onward amount is in the range (C4), and the order's `amount` is exactly the price (C3): not less, not more.

Otherwise **not valid**. Which rate applies is the one the order names: there is no "current" rate, no clock (stand-in S-C5). Whether the order is complete (task K2) is not read: this cMIP reads it as the service's signed statement (stand-in S-C3).

**C6. The hop's invoice.** The invoice the payer pays is the service's own (Money rule 7: its `payee`, its signer), serves the order, and asks exactly the order's `amount`. An invoice serving the order with another payee, or another amount, is **not valid** under this cMIP: a third party cannot sign an invoice that takes the order's payment (C30).

**C7. Paid in.** The hop is paid in where one receipt answering the hop's invoice is held whose rail Module's answer is valid, which meets Money rule 5, whose `rail` is `from`'s rail Module, and which moved, in `from`'s unit, at least the invoice's amount. The amount moved is the one the rail Module's answer states (Money rules 9, 11), never the receipt's `amount` field. Money does no sums: two receipts never add up (Money rule 15). What a receipt moved beyond the invoice's amount answers nothing (Money rule 15): the rate is applied to the invoice, never to what was moved (C24). Not paid in: **not paid in, as shown**, and nothing is asked of the service.

**C8. Forwarded.** The hop is forwarded where one receipt answering the onward invoice is held, under C7's conditions with `to`'s unit and rail Module and the onward invoice's amount. Whoever brought it in, the service as payer or the payee (Money rule 11), it shows the forward; who paid is not the question (C10). Otherwise: **not forwarded, as shown**. "As shown": a receipt not held may yet show it; absence never proves (stand-in S-C5). Whether the onward invoice is settled is Money rule 15's, on the payee's invoice end, and is shown beside, never asked.

**C9. Pending.** Where the receipt C7 or C8 would read has a rail answer **pending**, the answer is **pending**, naming that receipt: neither paid nor failed. Nothing is retried or answered as failed on it.

**C10. A route of several hops.** Where an order's onward invoice is itself the hop invoice of another order, that is the next hop, read by C5 to C9 with its own rate; the forward of one hop is the paying in of the next. A route is forwarded where every hop is. Otherwise the answer names the **first** hop that fails, in order from the payer (C36).

**C11. Failure named.** Every answer but "forwarded" names the hop (counted from 0 at the payer), the service that signed its order, the act where it fails, and the rule. The checks run in this order, and the first that fails is named: C1, C2, C5 with C4, C6, C7 (or C9), C8 (or C9). Beside "not forwarded", where the receipt that paid in was brought in by the one who paid (its signer is not the service) and names a `refund route`, the route is **shown**: "never that a refund will be made" (the header's M2). A refund route in a receipt the service brought in counts for nothing (Money rule 16) and is not shown. Whether anything is owed back is the order's agreement's, never this cMIP's.

**C12. Disclosure.** Every act stays private by default (Money draft 15, "The data each act carries"). This cMIP requires only:

| Act | MUST be shown to | When |
| --- | --- | --- |
| the rate statement | the payer | before ordering |
| the order and the hop's invoice | the payer | before paying |
| the onward invoice | the service | before it prices |
| the receipt of the onward payment | the payer | once held by the service |
| the receipt of the payment in | no one | |

Nothing of a hop is required to be shown to the final payee, nor to any other hop: the final payee checks its own invoice and the receipt answering it. This replaces draft 14 rule 26 ("at least to the next payee and to the final creditor"): in draft 15 the one who must check the route is the payer, who holds the order.

### What the payer can prove from bytes alone, and what is the service's word

| From bytes alone | The service's word |
| --- | --- |
| the service stated this rate (the rate statement, its signature) | that the rate was fair, or the market's |
| it took the order at that price, to pay that invoice (the order, the hop's invoice) | why it did not forward |
| the payer paid it (the receipt of the payment in, which the payer may bring in itself: Money rule 11) | that it paid on a rail whose proof it does not show |
| the onward invoice was paid, or that no receipt of it is held, as shown | that a forward is "on its way" (no clock: S-C5) |
| the hop that failed, and its service | that a refund will be made |

Where a rail Module rests on a trusted party (Money rule 10), the receipt's answer names it, and what rests on it is that party's word, shown so.

### What each hop learns, against Money rule 12

- **The service** learns of the payer what the payment in's rail proof shows (the rail's stated cost, Money rule 12) and what the onward invoice holds: its `to` and its `serves` may name the payer and the payer's agreement with the final payee. A payer's client SHOULD warn of both before showing it, and a payer MAY ask the payee for an invoice naming neither.
- **The final payee** learns nothing of the payer from this cMIP: no act of the first hop reaches it (C12). Of the service it learns what the onward rail proof shows.
- **Receipts** carry nothing more of the payer (Money rule 12): this cMIP adds no field to any receipt, and the payer signs nothing unless it chooses to bring in its own receipt.

### What it inherits from draft 14

| Draft 14 | How this cMIP carries it, or why not |
| --- | --- |
| Rule 24, a valid route: each hop names the previous hop's receipt | carried as a chain of invoices: hop invoice, order, onward invoice; each receipt answers one invoice (C5 to C10). No receipt names another receipt: draft 15 has no such field (F2) |
| Rule 24, a forward carried in parts | not carried: Money does no sums (rule 15); parts are several orders, each forwarded whole (C14) |
| Rule 24, receipt and claim naming different previous receipts | not carried: no previous-receipt field. A disagreement on what a payment answers is Money rule 11's |
| Rule 24, the buyer through a route | not carried: purchases left Money (companion 2.1, rule 18); what the payer paid for is the onward invoice's `serves` |
| Rule 24, batches (rule 12) | not carried: one order, one onward invoice. Batches are the split cMIP's (companion, "listed") |
| Rule 25, only conversion hops forward, at the rate the agreement defines | carried: only an order forwards (C1); at its rate statement's rate (C3, C5); another unit, or the same unit on another rail (C2) |
| Rule 26, disclosure along the route | changed: to the payer, not the final payee (C12) |
| Rule 27, a hop that forwarded nothing | carried: not forwarded, as shown (C8). "Stays an open obligation of that hop": not this cMIP's word: the order's agreement's. The deadline: no clock (S-C5) |
| Rule 28, failure named | carried: C11. The refund passed back hop by hop: not carried; a refund route is shown, the refund is the agreement's |
| Receipt field 6, the previous hop's receipt | not carried as a field; the order's `onward` and `relies_on` tie the hops (S-C8) |
| Receipt field 7, forward [next payee, amount, agreement] | carried: the onward invoice is the next payee and amount; the order is the agreement |
| Claim field 10, the previous hop's receipt on a payer's claim | not carried: the service's own receipt of its onward payment answers the onward invoice (Money rule 11) |

## 8. What it never does

| Kept beneath it | How this cMIP leaves it whole |
| --- | --- |
| Money rule 8, an invoice binds nobody | it says what was ordered, paid and forwarded; never that anyone owes. Ben's invoice binds the service to nothing; the service's own order is its word, whose force is its agreement's |
| Money rule 12, nothing more of the payer | it adds nothing to a receipt; the payer signs nothing it does not choose to; no act of the payer reaches the final payee (C12) |
| Money rule 15, Money does no sums; settled or not settled | it compares one receipt with one invoice (C7, C8); it never adds; "settled" is never its answer |
| Money rule 5 and rule 9 | it reads both as given (S-C6, S-C7); it judges no proof |
| Money rules 11 and 13 | a receipt answers one invoice; whoever brings it in, its evidence is equal |
| Money rule 16, the refund route | shown only from a receipt the payer brought in (C11) |
| Money's fields | it adds no field to any Money act: it uses `serves`, `answers` and `amount` as draft 15 gives them |
| Agreements §6: who signed | a rate and an order bind only their signer (C5); a third party's invoice takes no order's payment (C6) |
| Agreements §6: what names what | it follows only what names: invoice `serves` order, order names rate and onward invoice, receipt `answers` invoice |
| Agreements §6: a fork, the stated where, an anchoring | it reads none and changes none; a forked order is Agreements' |
| Agreements §6: the unknown party's protection | the payer may stay unknown: a role no one need fill (S-C3); whether the order's agreement may dissolve while a forward is not made is its own ending condition's |

It holds no one's money beyond the hop: what the payer pays the service is the service's, as anything paid stays its receiver's (Money draft 15, Purpose), until the service pays on; this cMIP keeps no balance, pool or escrow between orders. It decides no obligation. It adds no field to Money.

## 9. The header lines a client shows for it

By the header, draft 1 (96bd525e). TRACED unless marked.

- **On the rate statement and the order (Terms):** D1 `cmip`, `in body`; D3 `tasks` `Money 7` (the header's proposal form); D4 `fee` only where its specification states one. On the order: A6 `amount`, the price; C5 `chain`, its `relies_on` entries: the rate statement and the onward invoice.
- **On the hop's invoice:** M1 `receiver`, the service; A6 `amount`; C5 through `serves`, the order ("header to add", draft 15's companion 3.1).
- **On a receipt:** A6 `amount`; M1 from `paid` (header to add); M2 `refund route` where present.

**Lines a person would need that the header lacks** (INFERRED): (a) the rate itself: from, to, num/den, fee and range, before ordering; D4 `fee` is a cMIP's own fee, not a service's rate; (b) on the order, "pays on" and the onward invoice's receiver and amount, so the payer sees whom the service will pay; (c) the answer: forwarded, or not, at which hop. Part 13, F7.

## 10. Stand-ins

Each in its own file under `stand-ins/`, labelled with what it waits for. None is folded into this text.

| File | What | Waits for |
| --- | --- | --- |
| `S-C1-declaration-form.md` | what this cMIP declares it needs | Development's declaration form |
| `S-C2-socket.md` | named in the body socket of the service's Terms | Money: task 7's socket |
| `S-C3-payer-spot.md` | the payer's role in an order, filled by no one | a K5 cMIP (DubLaw) |
| `S-C4-parameter-keys.md` | the parameters' keys | the encoding |
| `S-C5-no-clock.md` | no deadline; "not forwarded" always as shown | the custody cMIP, or a clock the order names |
| `S-C6-rail-answer-in-vectors.md` | the rail Module's answer, by hand | the payment cMIP and its rail Modules |
| `S-C7-rule-5-by-hand.md` | Money rule 5's result, by hand | the routing cMIP run on the chain |
| `S-C8-the-forward.md` | the forward in the order, not in Money | the MOR lead |

## 11. Vectors

`vectors.json`: 38 cases (COUNTED). Each holds the acts in draft 15's and draft 26's field names, the question (a price, a route, or a disclosure), and the expected answer with its words and the rule that decides it. No bytes: the encoding is not settled. Identities are made-up test names; units are signet or test units. Checker: `tools/dubpay/wave-5/conversion/check.mjs`.

**Each case decides its rule.** The checker gives every rule its mutants, the rule removed or changed into another reading (35 in all, each named in plain words). A case matches only where its answer is expected and a mutant of its named rule changes it; every mutant changes at least one case (COUNTED). Which cases each rule decides (COUNTED):

| Rule | Cases |
| --- | --- |
| C1 | C31, C32 |
| C2 | C02, C03, C04, C05, C33 |
| C3 | C01, C09 |
| C4 | C06, C07, C08, C28 |
| C5 | C25, C26, C27 |
| C6 | C29, C30 |
| C7 | C21, C22, C23, C24 |
| C8 | C10, C11, C12, C13, C14, C15 |
| C9 | C19, C20 |
| C10 | C34, C35, C36 |
| C11 | C16, C17, C18 |
| C12 | C37, C38 |

Every answer word it gives has a case: valid (C01), not valid (C25), shown (C03, C31), as shown (C18), pending (C19). Used is not checked: the vectors agreeing with the checker show that the text and the code say the same, not that conversion is right.

## 12. Suite steps

The freeze test suite v38 (MOR branch `claude/freeze-suite-v38-rewrite-n7xipv`, c894ab4c), every step touching routes or conversion. v38 is written on Money draft 14: its rule numbers are draft 14's. Results INFERRED by reading; the cases named are COUNTED.

| Step | With this cMIP | Result |
| --- | --- | --- |
| Core, Money: route across rails through a conversion service, a failed hop named | C8, C10, C11 | pass (C34, C35, C36) |
| the same: a silent next payee, the paying hop's claim naming the previous hop's receipt | the service's own receipt of the onward payment answers the onward invoice | pass in shape (C34, where the service brings it in); "naming the previous hop's receipt" does not fit: no field (F2) |
| the same: claims of one payment counted once; a named batch carrying several forwards in parts | one order, one onward invoice; no sums | fails as written (C14; Money rule 15) |
| the same: a receipt and a claim naming different previous receipts | no previous-receipt field | does not fit draft 15 |
| the same: "the claim disclosed to the final creditor" (v38's words) | C12 | fails as written, by design (C37) |
| Core, Money: field 13's "previous hop" read from the specification | this cMIP reads no previous hop | does not fit (F3) |
| Core, Money: discharge by one or several routes | no discharge in draft 15; one invoice, one receipt | does not fit |
| 2.4: the route reads as one chain of receipts; the service's delivery proven by its conversion cMIP's checker | C5 to C10, this checker | pass for the route (C34); the purchase, the referral and the split are their stand-ins' |
| 2.4b: the service fails to forward; the receipts name the hop and its publication | C8, C11 | pass (C18): names the hop, service and order; "the forward is its open obligation" is the order's agreement's, not this cMIP's |
| 2.4g: the service's claim names its own receipt; a forward paid 4,900 then 100 adds up | C8; no sums | half: the service's receipt shows the forward (pass); paid in two parts fails as written (C14) |
| 2.4l: the buyer through a route; a refund owed back hop by hop | C11 shows a refund route | does not fit: purchases left Money; the refund is the agreement's (C16, C17) |
| Scenario 2, passes if: "the cross-rail route and its failure are legible" | C10, C11 | pass |
| 3.7n: a collective names one cMIP for conversion (task 7) and splitting | no socket for task 7 (S-C2) | does not fit until Money names it (F1) |

## 13. Friction and breaking

All INFERRED, each with DubPay's lean.

- **F1. Task 7 has no socket** (draft 15, task table; rule 6 and the routing declaration name tasks 6 and 16, nothing names 7). *Lean:* Money names it: a field of the service's invoice, or of a declaration in the service's slot. Until then, S-C2.
- **F2. The forward has no field, and the companion sends it to a cMIP** (companion 2.3: receipt 6 and 7, claim 10 "the conversion cMIP"). A cMIP adds no Money field; only `serves` reaches above Money, and it takes "Terms, or an assent". *Lean:* an order as Terms, naming the onward invoice (S-C8); the companion to say "the order's Terms", so no one adds a receipt field.
- **F3. Field 13 still lists "previous hop (2)"** (draft 15, Definitions, rail Module), though no Money act carries a previous hop and rule 11 reads only payee and purpose. *Lean:* drop it, or say it is for a payment cMIP's commitment, read by no Money rule.
- **F4. Settled needs the payee's invoice end** (rule 15), which the payer cannot sign. *Lean:* this cMIP answers "forwarded" on a receipt meeting the invoice (rule 11: "the payer's receipt alone shows the money arrived"), and shows "settled" beside where held.
- **F5. Two sets of answer words.** A Money cMIP whose checks run under a Terms socket answers "valid / not valid" (Agreements §3.6); Money has no "not valid". *Lean:* as C5 and C6 do; Money to say which a Money task's cMIP uses.
- **F6. No clock** (draft 14 rule 27's deadline). *Lean:* S-C5; an order MAY name a clock once the custody cMIP is written.
- **F7. The header has no line for a rate** (part 9). *Lean:* a Money line "rate", shown on the rate statement and the order.
- **F8. The onward invoice can carry the payer to the service** (`to`, `serves`) against the spirit of rule 12. *Lean:* client conformance, as C12's note; no rule change.
- **F9. An order completed by no one but its service** (draft 26 §5.4, K2). Another honest reader would ask the payer's assent before an order counts. *Lean:* the service's signature alone binds the service (who signed); the payer stays unknown unless it chooses (S-C3).
- **F10. Not friction: another honest reading.** Another reader might let the service ask "at least" the price, or round the base down and the forward short. Both are other cMIPs of task 7; this one keeps the price exact and the forward whole (C3, C5).
