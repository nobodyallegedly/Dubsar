# Conversion by stated rate, draft 2

Built on Money draft 15 (MOR pull request 509, `docs/money-redraft/MIR-money-draft-15.md` at d0f77ae1, SHA-256 `1994a93f66961900f325705f6364aa5c5e2b25b1207d7a6e85b6948e811c4452`), a draft, not a frozen core; and, where its rate and its orders are Terms, on Agreements draft 26 (MOR pull request 292, `docs/agreements-from-scratch/draft-26.md` at 6b058a9a, SHA-256 `58ad8a2f5e46b6b8013d7961d65bb37a95959417bcc8059604f97df112d8eff3`), a draft, not a frozen core.

> **WARNING. Agreements is not to be used bare** (Agreements draft 26, §0). In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".
>
> This cMIP's rate statement and its orders are Terms: every act it reads or makes there counts in an agreement. It is built on drafts: Money draft 15 is under review, not LATEST; Agreements draft 26 is under its form pass. Every stand-in it rests on is in `stand-ins-draft-2/`, labelled with what it waits for. It is a proposal, DubPay's, not a decision.

*DubPay's session W5-D2, 30 November 2026. Draft 2 answers, in `answers.md`, every finding of the stranger's read (`reports/dubpay/wave-5/D-check/findings.md` at a35f6b4); draft 1 (`conversion-cmip.md`) is left as it was. Every sentence not quoted from him is DubPay's. Marks: TRACED (read at source, named), COUNTED (by code that can be rerun), INFERRED (DubPay's reading). Rules of this cMIP are C1 to C13; "Money rule N" is draft 15's at d0f77ae1; "draft 14 rule N" is `spec/MIR-money-draft-14.md` at 13f924bb, the MOR commit `PINS.md` names for the rest of MOR (the same bytes as at b2f917e, which draft 1 cited: SHA-256 `92910791…b2a6`, COUNTED). Licence: CC BY 4.0. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings".*

## In plain words

Ana wants to pay Ben. Ana holds signet sats on Lightning; Ben asks for test cents on another rail. A conversion service, svc, takes Ana's sats and pays Ben's invoice in cents. This cMIP says how that is written so that Ana can check, from bytes alone, as much as bytes can show.

1. **svc states its rate** once, signed: which unit and rail it takes, which it pays in, how many of one for the other, its fee, and the smallest and largest it will pay on.
2. **Ana shows svc Ben's invoice.** svc works out the price with whole numbers only, rounded the way the text says, and signs an **order**: "for this price, I pay this invoice of Ben's, at this rate." Then it signs its own **invoice** to Ana for that price.
3. **Ana pays svc's invoice.** Ben's invoice is then paid. Each payment is brought into MOR as a **receipt** answering its invoice.

Each hop is one invoice and one receipt answering it, in Money's three statements; the order ties the two hops together. Anyone holding the acts can check that the price is the rate's, that Ana's payment reached svc, and whether Ben's invoice was paid. **What the bytes do not show is who paid Ben's invoice**: Money draft 15 keeps no payer in a receipt. So this cMIP's answer is "onward paid", never "svc paid it on"; and where two orders name the same invoice of Ben's, it says so and answers for neither. If the onward invoice was not paid, the acts name the hop, the service and the order where it stopped. Whether svc then owes Ana anything is the order's agreement's, never this cMIP's. svc holds Ana's money only as anyone paid holds what they are paid; this cMIP holds nothing.

## 3. The task it plugs into

- **Task:** 7, Conversion (Money draft 15, "Tasks handed to cMIPs"). TRACED.
- **Its one question, quoted:** "How is a conversion priced and evidenced?"
- **Task 7's own socket: none in draft 15.** The table gives task 7 its row and no field: no Money act names the conversion cMIP (TRACED; part 13, F1). Where Money's socket for task 7 should be is a question for the MOR lead (report, question 1).
- **Where it is named meanwhile: the body socket (task K1) of the service's own Terms.** The rate statement and each order are Terms the service signs; their `body` names the words, a Text act, by its act id, and this cMIP in the socket beside them, with its parameters (Agreements draft 26 §4.2, 5.2.2). This cMIP is the cMIP *in* K1's socket of those Terms; it is not a cMIP named in K1's parameters, so the MOR lead's answer 2 ("parameters name no cMIP, only services") is not touched, and no exception is used or needed (stand-in `S-C2-socket.md`; `answers.md`, finding 2). TRACED to MOR `docs/lead/notes/inbound/2026-11-29/dubpay-report.md`, sections 9 and 10. The nearest ground: the MOR lead's answer on the split (MOR pull request 513, `docs/lead/notes/2026-11-30-answers-mo1.md`, "Two for the task table", 2): "the split cMIP plugs into K1, the words' task; Money keeps only the knot (rule 13)" (TRACED; that answer is about the split, not task 7).
- **K1's own question, answered.** A cMIP in a socket "is asked each socket's question apart" (Agreements draft 26 §3.1, **cMIP**). K1 asks "What do these words say?" and produces "a reading for people, and any parts for machines that other cMIPs and these grammar rules read" (§6). This cMIP's answer: **the words are for people; the parameters are the part for machines.** It reads only the parameters (C2, C5); a client shows the words beside them. Where the words say something the parameters do not, this cMIP answers on the parameters alone and the words stand beside, shown, for the person to read: no machine reads the words (INFERRED; §3.1, **The words**: "The grammar does not read them; the body's cMIP does").
- **K1 asked a Money question.** This cMIP answers **valid** or **not valid** of an order (C5) and of the hop's invoice (C6), under K1's socket. Agreements §3.6 lists K1's check as "whether what a filling gave still applies (K1)" and nothing else. Using K1 for a Money task's check is a stand-in (`S-C2-socket.md`), part 13 F12, and a question for the MOR lead (report, question 1).
- **The way out.** This cMIP is about agreements: a service's rate statement and its orders. A service stops offering a rate by signing no order under it; an order once signed is left as its agreement says (`docs/dubs/common.md`, "The way out").

One cMIP, one task (7). Its Terms sit in K1's socket as the stand-in above, never as a second task.

## 4. Parameters

Two forms, both in the `body` socket of Terms the service signs, beside the words, a Text act named by act id (keys: stand-in `S-C4-parameter-keys.md`).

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

The order's Terms also carry, in Agreements' own fields: `amount`, the price, in Money's `amount` form (draft 26 §4.2, 5.9.2: "the price, in Money's own terms"); `relies_on`, the rate statement and the onward invoice (§4.2: "fingerprints of every other piece the Terms use"); `parties`, the service and a payer's role that no one need fill (stand-in `S-C3-payer-spot.md`).

| Parameter | Type | Meaning |
| --- | --- | --- |
| `from`, `to` | unit and rail Module | a unit "named by the act id of the Text act that defines it" and a rail Module (Money draft 15, Definitions); they differ in unit, in rail Module, or both (draft 14 rule 25: "another unit, or the same unit on another rail") |
| `rate` | two whole numbers | the rate, as a fraction, never a decimal |
| `fee` | two whole numbers | what the service keeps, stated before anyone pays; the millionths are of the base, never of the price |
| `range` | two whole numbers | the onward amounts, in `to`'s unit, it will pay on |
| `rate` (order) | act id | which rate statement the order applies |
| `onward` | act id | the invoice the service pays on: the final payee's, or the next service's hop invoice |

## 5. Accepts and produces

**Accepts** (draft 15's row): "a conversion service's stated rate, and a payment received on one rail or unit". Here: the rate statement (C2); the hop's invoice the payment answers, and the receipt of that payment (C7). **What more it needs, named:** the order (C5), which the row does not name: without it nothing in the bytes says which onward payment a payment received is for (F2); the onward invoice and the receipts answering it (C8); every other order held that names the same onward invoice (C13); the rail Module's answer to each receipt's proof (Money rule 9; stand-in `S-C6-rail-answer-in-vectors.md`); whether each receipt meets Money rule 5 (stand-in `S-C7-rule-5-by-hand.md`).

**Produces** (draft 15's row): "how the service's onward payment on another rail or unit is evidenced, as invoices and receipts of its own". Here: the onward payment is evidenced by the onward invoice and a receipt answering it, whoever brought it in (C8), which shows the invoice paid and never by whom (F11); the service's own invoice (C6) and the order it serves (C5) say what it was paid for. To a question it produces: a price (C3), or an answer about a conversion: **onward paid**, **onward not paid**, **not paid in**, **pending**, **unknown**, **not valid**, **unchecked** or **shown**, naming the hop, the service and the order where it stops (C11).

## 6. What it declares it needs

No clock, no keeper, nothing held. It reads the acts named above and the rail Module's answer to each receipt. In `stand-ins-draft-2/S-C1-declaration-form.md`, labelled "stand-in: declaration form, waits for Development".

## 7. The rules

**The answer words.** Facts about Money acts are in Money's words: **valid**, **shown**, **as shown** (Money draft 15, "Answers"), and the rail's **pending** and **unknown** as its rail Module gives them (Money rule 9). A check made under the socket of the service's Terms is answered **valid** or **not valid**, naming this cMIP (Agreements draft 26 §3.6, *A task's output*; under K1, a stand-in: part 3); where an act the check needs is not held, **unchecked** (§3.6). Every answer names this cMIP. "Onward paid", "onward not paid", "not paid in" say what is shown; they are not new answer words.

**The order of the checks.** For each hop, from the payer: C1 (asked, and held), C2, C5 with C4, C6, C7 (or C9), C8 (or C9), C13. The first that fails is named (C11).

**C1. Who is asked, and what is held.** This cMIP answers for a payment answering an invoice whose `serves` names Terms carrying this cMIP in their `body` socket with the order's parameters (an **order**). Any other invoice: this cMIP is not asked; the answer is **shown**, "not this cMIP". An order naming a rate statement made under another cMIP is **shown**, and this cMIP gives no price: it reads no other cMIP's rate. **An act named and not held** (the Terms an invoice serves, the rate statement an order or a price question names, the onward invoice an order names) is answered **unchecked**, naming that act: "a missing act never becomes a yes, and never a no" (Agreements draft 26 §3.6). It is never "not this cMIP", never "shown", never "not valid" (C44 to C47).

**C2. The rate statement.** Terms signed by the service, naming their words (a Text act) in `body` and carrying this cMIP with parameters with exactly `from`, `to`, `rate`, `fee` and `range`, each a pair as part 4 gives, with `num` and `den` above 0, `ppm` no more than 1,000,000, `min` no more than `max`, and `from` and `to` differing in unit, rail Module, or both. Anything else is not this cMIP's grammar: **shown**, no price, and a payer's client MUST NOT pay under it. The same unit on another rail Module is a conversion. Whether the words are held and are a Text act is Agreements 5.2.2's, answered beside, never this cMIP's.

**C3. The price.** For an onward amount `Y` (in `to`'s smallest part), in whole numbers, each division rounded up:

- base = ⌈ Y × den ÷ num ⌉
- fee = fixed + ⌈ base × ppm ÷ 1,000,000 ⌉, the millionths taken on the base, never on the price
- **price = base + fee**, in `from`'s unit.

*Why up (INFERRED).* The base is the least amount in that converts to at least `Y`: ⌊ base × num ÷ den ⌋ ≥ Y always, so the onward payment is never short by a rounding. Each rounding costs the payer less than one smallest part of `from`, and is stated before paying.

*Worked example (case C01, COUNTED).* Rate 100 cents for 297 sat (num 100, den 297), fee 10 sat and 5,000 millionths, range 100 to 1,000,000 cents. Ben's invoice: 1,001 cents.
base = ⌈ 1,001 × 297 ÷ 100 ⌉ = ⌈ 2,972.97 ⌉ = 2,973 sat (check: ⌊ 2,973 × 100 ÷ 297 ⌋ = ⌊ 1,001.01 ⌋ = 1,001).
fee = 10 + ⌈ 2,973 × 5,000 ÷ 1,000,000 ⌉ = 10 + ⌈ 14.865 ⌉ = 25.
price = 2,998 sat.

*Second example (C09).* Rate 3 sat for 1 cent, fee 10,000 millionths, none fixed; 100 sat onward. base = ⌈ 100 ÷ 3 ⌉ = 34 cents (33 would carry on only 99); fee = ⌈ 0.34 ⌉ = 1; price 35 cents.

*On the base, not the price (C39).* 999,999 cents at the rate of the worked example: base 2,969,998; fee 10 + ⌈ 14,849.99 ⌉ = 14,860; price 2,984,858 sat. A fee taken on the price would give 2,984,933. C01 and C09 give the same answer under both readings; C39 tells them apart.

**C4. The range, and the unit.** An onward amount below `min` or above `max` has no price: **shown**. Both ends are inside (C07). An onward amount not in `to`'s unit has no price either: **shown**, naming C4 (C40). An order whose onward invoice is outside the range is **not valid**.

**C5. The order.** Terms signed by the service, carrying this cMIP with the order's parameters. It is **valid**, naming this cMIP, only where:

- its signer is the rate statement's signer: a rate binds only the one who stated it;
- the onward invoice's `amount` is in `to`'s unit, and the order's `amount` in `from`'s;
- the onward amount is in the range (C4), and the order's `amount` is exactly the price (C3): not less, not more.

Otherwise **not valid**. Which rate applies is the one the order names: there is no "current" rate, no clock (stand-in `S-C5-no-clock.md`). Whether the order is complete (task K2) is not read: this cMIP reads it as the service's signed statement (stand-in `S-C3-payer-spot.md`; part 13, F9).

**C6. The hop's invoice.** The invoice the payer pays is the service's own (Money rule 7: its `payee`, its signer), serves the order, and asks exactly the order's `amount`. An invoice serving the order with another payee, or another amount, is **not valid** under this cMIP: a third party cannot sign an invoice that takes the order's payment (C30).

**C7. Paid in.** The hop is paid in where one receipt answering the hop's invoice is held whose rail Module's answer is **valid**, which meets Money rule 5, whose `rail` is `from`'s rail Module, and which moved, in `from`'s unit, at least the invoice's amount. The amount moved is the one the rail Module's answer states (Money rules 9, 11), never the receipt's `amount` field. Money does no sums: two receipts never add up (Money rule 15). What a receipt moved beyond the invoice's amount answers nothing (Money rule 15): the rate is applied to the invoice, never to what was moved (C24). Not paid in: **not paid in, as shown**, and nothing is asked of the service.

**C8. Onward paid.** The onward invoice is **paid** where one receipt answering it is held, under C7's conditions with `to`'s unit and rail Module and the onward invoice's amount. Whoever brought it in, the service, the final payee, or anyone else (Money rules 11 and 12), it shows the onward invoice paid. **It never shows who paid it**: draft 15's receipt carries no payer (Money rule 12), so "the service paid it on" is the service's word (below), and the answer carries "who paid: not shown" (C10, C42; part 13, F11). Otherwise: **onward not paid, as shown**. "As shown": a receipt not held may yet show it; absence never proves (stand-in `S-C5-no-clock.md`; C18). Whether the onward invoice is settled is Money rule 15's, on the payee's invoice end, and is shown beside, never asked.

**C9. The rail's other words.** Where the receipt C7 or C8 would read has a rail answer **pending**, the answer is **pending**, naming that receipt: neither paid nor failed. Where it is **unknown**, the answer is **unknown**, naming that receipt: never "not paid in", never "onward not paid" (C48). Where several receipts answer one invoice and none is paid, pending is named before unknown. An **invalid** answer counts for nothing (Money rule 9: "A client MUST NOT treat a receipt as valid unless its proof's answer is valid"). Nothing is retried or answered as failed on pending or unknown.

**C10. A route of several hops.** Where an order's onward invoice is itself the hop invoice of another order, that is the next hop, read by C5 to C9 and C13 with its own rate; the onward payment of one hop is the paying in of the next. A route is onward paid where every hop is. Otherwise the answer names the **first** hop that fails, in order from the payer (C36).

**C11. Failure named.** Every answer but "onward paid" and a price names the hop (counted from 0 at the payer), the service that signed its order, **the order**, the act where it fails, and the rule (draft 14 rule 28: "the exact hop and agreement that failed"). Where the act where it fails is not held, the answer says so (C1).

Beside "onward not paid", where the receipt that paid in names a `refund route` and its signer is not the service, the route is **shown as named by the receipt's signer**, with that signer: "never that a refund will be made" (the header's M2). Money rule 16 counts a refund route only "in a receipt the payer brings in"; these bytes do not show that the signer is the payer (Money rule 12, and its stated cost: "anyone holding a push rail's public proof can bring it in"), so the answer says "that its signer is the payer is not shown" (C16, C49). A refund route in a receipt the service brought in counts for nothing (Money rule 16) and is not shown (C17). Whether anything is owed back is the order's agreement's, never this cMIP's.

**C12. Disclosure.** *Client conformance:* a duty of clients the bytes cannot check, stated for builders (Money draft 15, "How to read this MIR"). No verifier answers it. Every act stays private by default, "visible to whom their signer gives them" (Money draft 15, "The data each act carries"). This cMIP asks a client only:

| Act | Shown to | When |
| --- | --- | --- |
| the rate statement | the payer | before ordering |
| the order and the hop's invoice | the payer | before paying |
| the onward invoice | the service | before the service prices |
| the receipt of the onward payment | the payer | the onward receipt the service signed, once signed; one another signed, only where its signer gave it to the service |
| the receipt of the payment in | no one | never required |

Nothing of a hop is asked to be shown to the final payee, nor to any other hop: the final payee checks its own invoice and the receipt answering it. This replaces draft 14 rule 26 ("at least to the next payee and to the final creditor"): in draft 15 the one who must check the route is the payer, who holds the order.

**C13. One onward invoice, one order.** Where the onward invoice is paid (C8) and another order held, of this cMIP, names the same onward invoice, the answer is **shown**, naming every such order: the bytes do not say which order the payment answers, so the answer is "onward paid" for none of them (C41). Draft 15's "one payment, one count" (Money rule 11) reads within one invoice and does not reach two orders; draft 14's rule 24 ("each hop is paid by the previous hop's payee") did, and draft 15 does not carry it (part 13, F11). This rule is **as shown**: an order not held may name the same invoice.

### What the payer can prove from bytes alone, and what is the service's word

| From bytes alone | The service's word |
| --- | --- |
| the service stated this rate (the rate statement, its signature) | that the rate was fair, or the market's |
| it took the order at that price, to pay that invoice (the order, the hop's invoice) | why the onward invoice was not paid |
| the payer's payment reached it (the receipt of the payment in, which the payer may bring in itself: Money rule 11) | that it paid on a rail whose proof it does not show |
| the onward invoice was paid, or that no receipt of it is held, as shown | **that it, and not another, paid the onward invoice** |
| that another order held names the same onward invoice (C13) | that a payment on the onward invoice was made for this order and not another |
| the hop that failed, its service and its order | that a payment is "on its way" (no clock: S-C5); that a refund will be made |

Where a rail Module rests on a trusted party (Money rule 10), the receipt's answer names it, and what rests on it is that party's word, shown so.

### What each hop learns, against Money rule 12

- **The service** learns of the payer what the payment in's rail proof shows (the rail's stated cost, Money rule 12) and what the onward invoice holds: its `to` and its `serves` may name the payer and the payer's agreement with the final payee. A payer's client SHOULD warn of both before showing it, and a payer MAY ask the payee for an invoice naming neither.
- **The final payee** learns nothing of the payer from this cMIP: no act of the first hop reaches it (C12). Of the service it learns what the onward rail proof shows.
- **Receipts** carry nothing more of the payer (Money rule 12): this cMIP adds no field to any receipt, and the payer signs nothing unless it chooses to bring in its own receipt.

### What it inherits from draft 14

| Draft 14 | How this cMIP carries it, or why not |
| --- | --- |
| Rule 24, a valid route: each hop names the previous hop's receipt | carried as a chain of invoices: hop invoice, order, onward invoice; each receipt answers one invoice (C5 to C10). No receipt names another receipt: draft 15 has no such field (F2) |
| Rule 24, "each hop is paid by the previous hop's payee" | **not carried**: draft 15's receipt carries no payer (Money rule 12), so a verifier cannot read who paid. C8 answers "onward paid", who paid not shown; C13 refuses to answer for two orders on one onward invoice (F11) |
| Rule 24 with rule 12, one payment, one count | carried within one invoice by Money rule 11; across orders by C13 |
| Rule 24, a forward carried in parts | not carried: Money does no sums (rule 15); parts are several orders, each paid on whole (C14) |
| Rule 24, receipt and claim naming different previous receipts | not carried: no previous-receipt field. A disagreement on what a payment answers is Money rule 11's |
| Rule 24, the buyer through a route | not carried: purchases left Money (companion 2.1); what the payer paid for is the onward invoice's `serves` |
| Rule 24, batches (rule 12) | not carried: one order, one onward invoice. Batches are the split cMIP's (companion, "listed") |
| Rule 25, only conversion hops forward, at the rate the agreement defines | carried: only an order is read as a hop (C1); at its rate statement's rate (C3, C5); another unit, or the same unit on another rail (C2) |
| Rule 26, disclosure along the route | changed: to the payer, not the final payee, as client conformance (C12) |
| Rule 27, a hop that forwarded nothing | carried: onward not paid, as shown (C8). "Stays an open obligation of that hop": not this cMIP's word: the order's agreement's. The deadline: no clock (S-C5) |
| Rule 28, failure named, "the exact hop and agreement that failed" | carried: C11, naming the hop, its service and its order. The refund passed back hop by hop: not carried; a refund route is shown as its signer named it, the refund is the agreement's |
| Receipt field 6, the previous hop's receipt | not carried as a field; the order's `onward` and `relies_on` tie the hops (S-C8) |
| Receipt field 7, forward [next payee, amount, agreement] | carried: the onward invoice is the next payee and amount; the order is the agreement |
| Claim field 10, the previous hop's receipt on a payer's claim | not carried: a receipt of the onward payment answers the onward invoice (Money rule 11) |

## 8. What it never does

| Kept beneath it | How this cMIP leaves it whole |
| --- | --- |
| Money rule 8, an invoice binds nobody | it says what was ordered, paid in and paid on; never that anyone owes. Ben's invoice binds the service to nothing; the service's own order is its word, whose force is its agreement's |
| Money rule 12, nothing more of the payer | it adds nothing to a receipt; the payer signs nothing it does not choose to; no act of the payer reaches the final payee (C12). It never reads a payer where the bytes hold none: who paid on is not shown (C8), and a refund route is shown as its signer named it (C11) |
| Money rule 15, Money does no sums; settled or not settled | it compares one receipt with one invoice (C7, C8); it never adds; "settled" is never its answer |
| Money rule 5 and rule 9 | it reads both as given (S-C6, S-C7); it judges no proof; all four rail words have their answer (C7 to C9) |
| Money rules 11 and 13 | a receipt answers one invoice; whoever brings it in, its evidence is equal |
| Money rule 16, the refund route | a refund route is shown only from a receipt the service did not bring in, as named by its signer, never as the payer's (C11) |
| Money's fields | it adds no field to any Money act: it uses `serves`, `answers` and `amount` as draft 15 gives them |
| Agreements §3.6, a missing act | never a yes, never a no: **unchecked**, naming it (C1) |
| Agreements §6: who signed | a rate and an order bind only their signer (C5); a third party's invoice takes no order's payment (C6) |
| Agreements §6: what names what | it follows only what names: invoice `serves` order, order names rate and onward invoice, receipt `answers` invoice |
| Agreements §6: a fork, the stated where, an anchoring | it reads none and changes none; a forked order is Agreements' |
| Agreements §6: the unknown party's protection | the payer may stay unknown: a role no one need fill (S-C3); whether the order's agreement may dissolve while the onward invoice is not paid is its own ending condition's |

It holds no one's money beyond the hop: what the payer pays the service is the service's, as anything paid stays its receiver's (Money draft 15, Purpose); this cMIP keeps no balance, pool or escrow between orders. It decides no obligation. It adds no field to Money.

## 9. The header lines a client shows for it

By the header, draft 1 (96bd525e). TRACED unless marked.

- **On the rate statement and the order (Terms):** D1 `cmip`, `in body`; D3 `tasks`, "every task it declares, not only the one it is named for": `Money 7`, and, while it sits in K1's socket (S-C2), `Agreements K1` beside it (the header's proposal form); D4 `fee` only where its specification states one; C4 `text` ("always"): the words, `directly, by body`. On the order: A6 `amount`, the price; C5 `chain`, its `relies_on` entries: the rate statement and the onward invoice, each `relied on`.
- **On the hop's invoice:** M1 `receiver`, the service, from draft 15's `payee`: **header to add** (the header's M1 lists draft 14's fields, Payee pointer field 0 to Price tag field 5, not draft 15's invoice `payee`: TRACED; draft 15's companion 3.1 shows M1 on an invoice without marking it: INFERRED, a slip of the companion's); A6 `amount`; C4 `text` through `serves`, the order (header to add: "`serves` as [I]'s route", companion 3.1, TRACED).
- **On a receipt:** A6 `amount`; M1 from `paid` (header to add); M2 `refund route` where present, with its signer.

**Lines a person would need that the header lacks** (INFERRED): (a) the rate itself: from, to, num/den, fee and range, before ordering; D4 `fee` is a cMIP's own fee, not a service's rate; (b) on the order, "pays on" and the onward invoice's receiver and amount, so the payer sees whom the service will pay; (c) the answer: onward paid or not, at which hop, and "who paid: not shown"; (d) beside a refund route, whose receipt named it. Part 13, F7.

## 10. Stand-ins

Each in its own file under `stand-ins-draft-2/`, labelled with what it waits for. None is folded into this text. Draft 1's `stand-ins/` stays as it was.

| File | What | Waits for |
| --- | --- | --- |
| `S-C1-declaration-form.md` | what this cMIP declares it needs | Development's declaration form |
| `S-C2-socket.md` | named in the body socket (K1) of the service's own Terms; K1 asked a Money task's valid / not valid | the MOR lead: task 7's socket |
| `S-C3-payer-spot.md` | the payer's role in an order, filled by no one; how far an open spot reaches | a K5 cMIP (DubLaw) |
| `S-C4-parameter-keys.md` | the parameters' keys | the encoding |
| `S-C5-no-clock.md` | no deadline; "onward not paid" always as shown | the custody cMIP, or a clock the order names |
| `S-C6-rail-answer-in-vectors.md` | the rail Module's answer, by hand, all four words | the payment cMIP and its rail Modules |
| `S-C7-rule-5-by-hand.md` | Money rule 5's result, by hand | the routing cMIP run on the chain |
| `S-C8-the-forward.md` | the forward in the order, not in Money | the MOR lead |

## 11. Vectors

`vectors-draft-2.json`: 53 cases (COUNTED). Each holds the acts in draft 15's and draft 26's field names, the question (a price, a route, or a disclosure), and the expected answer with its words and the rule that decides it. No bytes: the encoding is not settled. Identities are made-up test names; units are signet or test units. An act a case does not list is not held. Checker: `tools/dubpay/wave-5/conversion/check-draft-2.mjs`.

**What "decides" means here.** The checker gives every rule its mutants, the rule removed or changed into another reading (44 in all, each named in plain words in the checker). A rule **moves** a case where one of its mutants changes the case's answer. A case matches only where its answer is the expected one, **its named rule moves it, and no other rule does**, unless the case declares that other rule and the table below says why the two decide it together. A case named for a rule that does not move it fails; so does a case moved by a rule it does not declare. Every mutant must move at least one case, and every rule must be named by at least one. Draft 1's checker asked less: any mutant of the named rule moving the answer was enough, so one rule could "decide" twenty cases (`answers.md`, finding 8).

**Why the route cases read a whole rate.** Every route case's order is valid only at C3's price (C5), so any mutant of C3 that changes a price moves the route. To keep C3's cases its own, the route cases read the rate TW: 3 sat for a cent, no fee, nothing to round. C3 is decided by its price cases (C01, C09, C39); C43 is the one route case with rounding, decided by C10 and C3 together.

**Why naming is decided only on two hops.** C11 names the hop, service and order of every failure. A mutant that drops the naming would move every failure and say nothing about which rule found it; so C11's naming mutants are the ones that tell hops apart (counted from the final payee; the first hop's order named for every hop), and they move only failures on a route of two hops, which C10's walk also moves. C18 shows the order named on one hop (finding 7), decided by C8.

Which cases each rule decides (COUNTED, the checker's own lines):

| Rule | Cases |
| --- | --- |
| C1 | C31, C32, C44, C45, C46, C47 |
| C2 | C02, C03, C04, C05, C33 |
| C3 | C01, C09, C39 |
| C4 | C06, C07, C08, C28, C40 |
| C5 | C25, C26, C27 |
| C6 | C29, C30 |
| C7 | C21, C22, C23, C24 |
| C8 | C10, C11, C12, C13, C14, C15, C18, C42 |
| C9 | C19, C20, C48 |
| C10 | C34, C35, C36, C43 |
| C11 | C16, C17, C49 |
| C12 | C37, C38, C50, C51, C52, C53 |
| C13 | C41 |

### Cases two rules decide together

The checker reads this table: a case that two rules move matches only where its row names the case's named rule first, then the other, with the reason.

| Case | Rules | Why |
| --- | --- | --- |
| C35 | C10, C11 | The second hop fails. C10's walk reaches it (walk only the first hop and the route reads paid); C11 names it as hop 1, with svc2 and its order TC2 (count from the final payee, or name the first hop's order, and the name is wrong). Which hop fails is C10's; how it is named is C11's; on two hops neither is seen without the other. |
| C36 | C10, C11 | The first of two hops fails. C10 names the first failure, not the last (the second hop, never validly paid in, also fails); C11 counts it from the payer (from the final payee it would be hop 1). The same pair as C35, from the other end. |
| C43 | C10, C3 | Two hops with rounding (draft 1's C34). C10 walks both hops; each order is valid only at C3's rounded price (C5), so every mutant of C3 makes an order not valid. The case shows two rounded prices chaining: 900 ecu cost 1,005 cents, 1,005 cents cost 3,010 sat. |

**C12's cases** (C37, C38, C50 to C53) check the table of C12 against itself: C12 is client conformance, which no verifier reads from bytes; the cases say what a builder's client is asked, not what the bytes prove (INFERRED).

Every answer word it gives has a case (COUNTED): valid (C01), not valid (C25), shown (C03, C31, C41), as shown (C18), pending (C19), unknown (C48), unchecked (C44). Used is not checked: the vectors agreeing with the checker show that the text and the code say the same, not that conversion is right.

## 12. Suite steps

`PINS.md` names no freeze test suite (TRACED, `PINS.md` at 4dc6f97). Read here, as draft 1 read it and not pinned: v38 (MOR branch `claude/freeze-suite-v38-rewrite-n7xipv`, c894ab4c), every step touching routes or conversion. v38 is written on Money draft 14: its rule numbers are draft 14's. Results INFERRED by reading; the cases named are COUNTED.

| Step | With this cMIP | Result |
| --- | --- | --- |
| Core, Money: route across rails through a conversion service, a failed hop named | C8, C10, C11 | pass (C34, C35, C36) |
| the same: a silent next payee, the paying hop's claim naming the previous hop's receipt | a receipt of the onward payment answers the onward invoice | pass in shape (C34, where the service brings it in); "naming the previous hop's receipt" does not fit: no field (F2); who paid is not shown (F11) |
| the same: claims of one payment counted once; a named batch carrying several forwards in parts | one order, one onward invoice; no sums; C13 across orders | fails as written (C14; Money rule 15) |
| the same: a receipt and a claim naming different previous receipts | no previous-receipt field | does not fit draft 15 |
| the same: "the claim disclosed to the final creditor" (v38's words) | C12, client conformance | fails as written, by design (C37) |
| Core, Money: field 13's "previous hop" read from the specification | this cMIP reads no previous hop | does not fit (F3) |
| Core, Money: discharge by one or several routes | no discharge in draft 15; one invoice, one receipt | does not fit |
| 2.4: the route reads as one chain of receipts; the service's delivery proven by its conversion cMIP's checker | C5 to C10, this checker | pass for the route (C34), the onward invoice shown paid, not by whom; the purchase, the referral and the split are their stand-ins' |
| 2.4b: the service fails to forward; the receipts name the hop and its publication | C8, C11 | pass (C18): names the hop, its service and its order; "the forward is its open obligation" is the order's agreement's, not this cMIP's |
| 2.4g: the service's claim names its own receipt; a forward paid 4,900 then 100 adds up | C8; no sums | half: a receipt shows the onward invoice paid (pass, C10, C42); paid in two parts fails as written (C14) |
| 2.4l: the buyer through a route; a refund owed back hop by hop | C11 shows a refund route as its signer named it | does not fit: purchases left Money; the refund is the agreement's (C16, C17, C49) |
| Scenario 2, passes if: "the cross-rail route and its failure are legible" | C10, C11 | pass |
| 3.7n: a collective names one cMIP for conversion (task 7) and splitting | no socket for task 7 (S-C2) | does not fit until Money names it (F1) |

## 13. Friction and breaking

All INFERRED, each with DubPay's lean.

- **F1. Task 7 has no socket** (draft 15, task table; rule 6 and the routing declaration name tasks 6 and 16, nothing names 7). *Lean:* Money names it in the task table: the body socket (K1) of the service's own Terms, as the lead answered for the split (MOR PR 513). Until then, S-C2.
- **F2. The forward has no field, and the companion sends it to a cMIP** (companion 2.3: receipt 6 and 7, claim 10 "the conversion cMIP"). A cMIP adds no Money field; only `serves` reaches above Money, and it takes "Terms, or an assent". *Lean:* an order as Terms, naming the onward invoice (S-C8); the companion to say "the order's Terms", so no one adds a receipt field.
- **F3. Field 13 still lists "previous hop (2)"** (draft 15, Definitions, rail Module), though no Money act carries a previous hop and rule 11 reads only payee and purpose. *Lean:* drop it, or say it is for a payment cMIP's commitment, read by no Money rule.
- **F4. Settled needs the payee's invoice end** (rule 15), which the payer cannot sign. *Lean:* this cMIP answers "onward paid" on a receipt meeting the invoice (rule 11: "the payer's receipt alone shows the money arrived"), and shows "settled" beside where held.
- **F5. Two sets of answer words.** A Money cMIP whose checks run under a Terms socket answers "valid / not valid" (Agreements §3.6); Money has no "not valid". *Lean:* as C5 and C6 do; Money to say which a Money task's cMIP uses. See F12.
- **F6. No clock** (draft 14 rule 27's deadline). *Lean:* S-C5; an order MAY name a clock once the custody cMIP is written.
- **F7. The header has no line for a rate** (part 9), none for "who paid: not shown", and its M1 lists draft 14's fields, not draft 15's `payee`. *Lean:* a Money line "rate", shown on the rate statement and the order; M1 to read draft 15's `payee`.
- **F8. The onward invoice can carry the payer to the service** (`to`, `serves`) against the spirit of rule 12. *Lean:* client conformance, as C12's note; no rule change.
- **F9. The order's payer spot, open** (rewritten from draft 1, which said the order is "completed by no one but its service"). Draft 26 5.4.1's default completes Terms on "an assent to them in the name of every party they name as a signer, the Terms act itself being its signer's"; a role is not named as a signer, so the order is complete by default on the service's own act (TRACED). What is left is the open payer spot: anyone may try to fill it (§5.10), and an agreement with an open obligation to an unknown party does not dissolve ("not dissolved while an open obligation is not met; new obligations open through unknown-party spots until the spot's conditions apply", MOR `docs/lead/what-stands-now.md` at 9ceb53b3; his "Protect the unknown parties", principles.md). So an order whose payer spot no K5 cMIP bounds may be filled by anyone, and may never dissolve. *Lean:* the spot's K5 cMIP (S-C3) bounds it to "the signer of a receipt answering this order's hop invoice", or the order states that the spot takes no filling.
- **F10. Not friction: another honest reading.** Another reader might let the service ask "at least" the price, round the base down and the onward payment short, or take the millionths on the price. Each is another cMIP of task 7; this one keeps the price exact, the fee on the base, and the onward payment whole (C3, C5).
- **F11. Draft 15 lost draft 14's "paid by the previous hop's payee"** (draft 14 rule 24; companion 2.1 keeps "each hop an invoice and a receipt answering it"; draft 15 rule 12 keeps no payer in a receipt; companion 2.3, receipt field 2 deleted). This cannot be built on draft 15 as written: no verifier can read that the service, and not another, paid the onward invoice, and draft 15's "one payment, one count" (rule 11) does not reach two orders naming one invoice. Draft 1 answered "forwarded" anyway; that was a break (`answers.md`, finding 1). *Lean:* if the loss was meant, Money's companion says so and a conversion shows only "onward paid", as C8 and C13 do here; if not, the payment cMIP's commitment may bind the payer on rails that can (field 13), and C8 reads it there.
- **F12. K1 asked a Money task's question.** This cMIP answers valid / not valid of an order and of the hop's invoice under K1's socket, while Agreements §3.6 lists K1's check only as "whether what a filling gave still applies (K1)", and K1's trust is "none: format only" (§6). *Lean:* only as task 7's stand-in (S-C2), until Money gives task 7 a socket; or §3.6's list to say that a cMIP in K1 may check its own parameters' acts.
- **F13. Money rule 16's payer cannot be read from bytes.** Rule 16 counts a refund route only "in a receipt the payer brings in"; draft 15 gives no field by which a verifier knows the payer (rule 12; companion 2.3, receipt field 2 deleted), and rule 12's stated cost lets anyone holding a push rail's public proof bring it in. *Lean:* rule 16 says "in a receipt its signer brings in, shown as that signer's", as C11 does here; or the payment cMIP binds the payer where the rail can.
