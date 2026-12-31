# Conversion by stated rate, draft 3

Built on the MIR's rewrite as pinned at MOR main dcde58a7, docs/mir/next/MIR.md, sha256 f2360d96…, and the payment cMIP's draft 1 (main dafd075): a draft on a draft, not a frozen core.

> **WARNING.** In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".
>
> This cMIP's rate statement and its orders are Terms: every act it reads or makes there counts in an agreement. It is built on a draft, not a frozen core: the MIR's rewrite, pinned and still under his read, and a payment cMIP that is itself a first draft. The core's own line stands beside his: "Agreements is not to be used bare." (Agreements, its first line). Every stand-in it rests on is in `stand-ins-draft-3/`, labelled with what it waits for. It is a proposal, DubPay's, not a decision.

*DubPay, wave 1 I, 31 December 2026. Draft 3 of `conversion-cmip.md`: draft 2's rules (30 November; drafts 1 and 2 stay beside it, unchanged) placed on two new texts, rule by rule and field by field. The form is `docs/dubs/cmip-form.md`. "Agreements, 5.x.y", "Money, rule N", "Development, rule N" and "the frame, §N" are the MIR's at `dcde58a7`; "the payment cMIP, rule N" is its draft 1's (`reports/dubpay/wave-1/payment/payment-cmip-draft-1.md`); "the anchoring cMIP, rule N" is its draft 1's (`reports/dubpay/wave-1/anchoring/anchoring-cmip-draft-1.md`); "routing's draft 3, R N" is `reports/dubpay/wave-5/A/routing-draft-3.md`, a sibling and not a ground; C1 to C13 are this text's rules, and a case of the vectors is always called a case. Where this text and the MIR differ, the MIR wins. Labels: TRACED, where the MIR or the payment cMIP gives it, quoted or named; "DubPay's ground, to check", where it is draft 2's and DubPay's re-reads of 29 and 30 December say it stands, or is those re-reads' own (`reports/dubpay/mir-next-read-2026-12-29.md`, `reports/dubpay/money-pin-read-2026-12-30.md`, `reports/dubpay/money-encoding-read-2026-12-29.md`); INFERRED, where it is this session's, the other reading in part 13; COUNTED, by code that can be rerun. The stint's wish that draft 2 opened under (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His words this wave opens under, 29 December 2026: "Dubsar now has center stage, MOR codemeister has a little session, but it won’t change the text." and "Last round of building was instrumental in finding gaps and issues in the core. This will be more of that, all while getting ready for release." Licence: CC BY 4.0 (`LICENSE-DOCS`).*

## In plain words

*Parts 1 and 2 of the form are the title and the warning, above; parts 3 to 13 follow.*

Ana wants to pay Ben. Ana holds test sats on Lightning; Ben asks for test cents on another rail. A conversion service, svc, takes Ana's sats and sees that Ben's invoice is paid in cents. This cMIP says how that is written so that Ana can check, from the signed acts alone, as much as they can show.

1. **svc states its rate** once, signed: which unit and rail it takes, which it pays in, how many of one for the other, its fee, and the smallest and largest it will pay on.
2. **Ana shows svc Ben's invoice.** svc works out the price with whole numbers only, rounded the way this text says, and signs an **order**: "for this price, I pay this invoice of Ben's, at this rate." Then it signs its own **invoice** to Ana for that price.
3. **Ana pays svc's invoice, and Ben's invoice is then paid.** Each payment is brought into MOR as a **receipt**, and a short signed **Statement** within the order names it: Ana's Statement names the receipt of her payment, svc's the receipt of the payment to Ben.

The order holds two obligations and no third: Ana's, to pay svc's invoice, and svc's, to pay Ben's. Of each, this cMIP says met or not met, and on what: which Statement, which receipt, which rail's word. A receipt nobody named within the order is not counted there; it may be true, and the answer points to it, but it is not yet the order's.

**What the acts do not show is who paid Ben's invoice.** A receipt shows that Ben's place was paid, for Ben's invoice; it does not show whose money it was. So "met" says that Ben's invoice was paid, never that svc paid it; and where two orders claim one and the same payment, this cMIP says so and counts it for neither. If Ben's invoice was not paid, the answer names the hop, the service and the order where it stopped. Whether svc then owes Ana her money back is not this cMIP's to say.

svc holds Ana's money only as anyone paid holds what they are paid. This cMIP holds nothing and moves nothing.

## 3. The task it plugs into

- **Task 18, Body**, Agreements' (the frame, §6, the one numbering; Agreements, §5). Its specification act declares `[18]` in field 2 and no other task (Development, rule 8). TRACED.
- **Its one question, quoted:** "What do these words say?" (Agreements, §5). TRACED.
- **Its socket: the `body` of the service's own Terms**, "the Text act that carries the words, and the socket of the cMIP that reads them (task 18)" (Agreements, §3): `body = [ words, [ cmip, params ] ]`. Two kinds of Terms carry it: the **rate statement**, and each **order**. Both are signed by the service, or made for it where the service is an agreement. TRACED for the socket; the two uses DubPay's ground, to check.
- **There is no task 7.** "The numbers 7, 8, 9, 10 and 12 to 15 are not given" (the frame, §6), and Money hands three tasks, 6, 16 and 17 (Money, §5). Draft 2 plugged into Money's task 7, "How is a conversion priced and evidenced?", had no socket for it, and sat in the body socket as a stand-in. That stand-in is now the text's own answer (`S-C2-socket.md`, fallen). TRACED.
- **What it says of the words, kept from draft 2: the words are for people; the parameters are the part for machines.** It reads the parameters (C2), the Terms' own fields and the acts they name, and never the words; a client shows the words beside them. Where the words say something the parameters do not, this cMIP answers on the parameters alone and the words stand beside, for the person to read: "whether the words and the fields say the same thing is for tools built above this part" (Agreements, 5.1.5). DubPay's ground, to check.
- **The numbers, written once, here.** Agreements' types: Terms 0, Statement 1; a Statement's kinds: assent 0, contest 2, resolve 3, any other a cMIP's (task 23). Of the Terms' fields this cMIP reads: `body` 4, `relies_on` 5, `anchoring` 9, `amount` 22; of a Statement's: `terms` 1, `settlement` 9. Money's types: payee pointer 0, receipt 2, invoice 6, invoice end 7. Everywhere below, the names.
- **The way out.** This cMIP is about agreements: a service's rate statement and its orders. A service stops offering a rate by signing no order under it; an order once signed is left as its agreement says (`docs/dubs/common.md`, "The way out"): where its Terms write no ending condition, by the signature of every known party, here the service alone, and only where no obligation under it is "not met or disputed" (Agreements, 5.4.2 and 5.4.3). To move an agreement to another body's cMIP is to make a new agreement (Development, rule 12).

One cMIP, one task, one socket.

## 4. Parameters

The body socket's second item, in this cMIP's own form, as deterministic CBOR (the frame, §3, Encoding). One numbering, two forms, told apart by their keys:

```cddl
params = rate-statement / order

rate-statement = {
  0 => [ unit: hash, module: hash ],   ; from: what the service takes, a unit and a rail Module
  1 => [ unit: hash, module: hash ],   ; to: what it pays on in, a unit and a rail Module
  2 => [ num: uint, den: uint ],       ; rate: num of `to`'s smallest part for every den of `from`'s; both above 0
  3 => [ fixed: uint, ppm: uint ],     ; fee: fixed, in `from`'s smallest part; and millionths of the base, at most 1,000,000
  4 => [ min: uint, max: uint ],       ; range: the onward amounts it prices, in `to`'s smallest part; min no more than max
}

order = {
  5 => hash,     ; rate: the act id of the rate statement it applies
  6 => hash,     ; onward: the act id of the invoice it pays on
  ? 7 => uint,   ; within: how many points of the record, from the order's own anchoring, the service gives itself
}
```

| parameter | type | meaning |
| --- | --- | --- |
| `from`, `to`: keys 0, 1 | a unit and a rail Module | a unit, "named by the act id of its specification, the act of Development that publishes it" (Money, §2), and a rail Module by its act id; the two sides differ in unit, in rail Module, or in both |
| `rate`: key 2 | two whole numbers | the rate, as a fraction, never a decimal |
| `fee`: key 3 | two whole numbers | what the service keeps, stated before anyone pays; the millionths are of the base, never of the price |
| `range`: key 4 | two whole numbers | the onward amounts, in `to`'s unit, it will pay on |
| `rate`, of an order: key 5 | act id | which rate statement the order applies |
| `onward`: key 6 | act id | the invoice the service pays on: the final payee's, or the next service's hop invoice |
| `within`: key 7, optional | whole number | the deadline for paying on, a span in points of the record the order's Terms name in `anchoring` (C8) |

The rate, the fee, the range and the order's two act ids are draft 2's: DubPay's ground, to check. The keys, and `within`, are INFERRED (part 13, F25 and F6).

**What an order also carries, in Agreements' own fields.** `amount`: the price (C3), in Money's `amount` form (Agreements, 5.10.2). `relies_on`: the rate statement and the onward invoice, each by its act id (C2). `parties`: the service, a signer, and the payer's role, whose spot is another cMIP's (task 22; `S-C3-payer-spot.md`). `anchoring`: the record, where the order states a deadline.

## 5. Accepts and produces

**Accepts**, in the row's words: "the Text act `body` names (rule 5.1.2); for its parts about fillings, task 22's answers; it may ask, from the acts held, whether another agreement's ending condition is met, or whether it is dissolved (rule 5.4.3); Money's answers on the receipts Statements name in `settlement`, and on the invoices those receipts answer and the invoice ends that close them, read through the receipt (rule 5.10.1)" (Agreements, §5). TRACED. This cMIP accepts all of it ("A cMIP that fills a task MUST accept everything the task requires and produce only what it allows", Development, rule 7), and rests nothing on another agreement's dissolution (C10) or on an invoice end (C7).

**Produces**, in the row's words: "a reading for people, and the parts for machines that other cMIPs and these rules read: in every case the part about obligations, which a body's cMIP MUST give, "none" being an answer, and, for each obligation, met or not met, with its ground, as anchored where the Terms name a record, or not shown where the Terms are unanchored (rule 5.9.5)" (Agreements, §5). TRACED. Here:

- *of a rate statement:* the price of any onward amount (C3, C4), and "none" for obligations: a rate stated owes nobody anything;
- *of an order:* two obligations, the payer's (C7) and the service's (C8);
- *for people:* the reading of a route, hop by hop, and where it stopped (C10, C11).

The same row, on MOR's main, reads "the payer is the identity, or the agreement by its root, that the invoice names in `payer`"; the pin still has "the payer is the identity the invoice names in `to`", a slip the MOR lead has mended since (part 13, at its end). Money's §2 and rule 12 say the same in the pin, and this text reads the payer there.

**What more it needs, named:**

1. *The rate statement and the onward invoice* an order names. Both stand in its `relies_on`, so they are part of its Terms (Agreements, 5.1.3), and "What a cMIP itself reads among the acts held, other agreements' Terms among them, is its own" (Agreements, 5.12.1).
2. *Every other order held that names the same onward invoice*, and the Statements made within it (C13): the same line.
3. *The point at which the order and each Statement are anchored, and how far the record has been read* (C8): task 11's answers, through the anchoring cMIP. The row of task 18 does not name them, though that of task 21 does (part 13, F29).
4. *Whether an act made for an agreement counts in its name*, where the service or the payer is one: Agreements' answer (5.12.2; task 20), and, for Terms, the answer of their `completion` (5.12.1; task 19). This cMIP names it and waits on it.

## 6. What it declares it needs

**Field 14 is absent.** It holds "the fields that an act naming this cMIP in a socket must carry for it, in every case" (Development, §3); of the fields Agreements does not already require, a rate statement needs none, so there is none in every case. TRACED to the field's words; that the list is empty, INFERRED.

**What an order needs depends on its parameters,** and "A need that depends on the socket's parameters is not in field 14; whether the act supplies it is read where the socket is" (Development, §3). So it is said here and read in C2:

- an order needs `amount`, the price, and `relies_on`, holding both acts its parameters name;
- an order with `within` needs `anchoring`, the record its points are counted on.

It needs no keeper and no clock of its own. Nothing is held.

**Its specification act** carries `kind` 0, a cMIP; field 2, `[18]`; and field 9, the Text act of this text. That act does not exist yet, and neither do the Modules' and the units' (the payment cMIP's stand-ins S-P2 and S-P3): the vectors write test names.

## 7. The rules

**The answers.** Each names this cMIP and is in the words of the frame (§5) and of Agreements:

- *of a price:* **shown**, the price, or that there is none and why. Draft 2 said valid; valid is said of an act, and a price is worked out from one (the same choice as routing's draft 3; part 13, F5);
- *of a rate statement or an order, as an act:* **valid** or **not valid**, since "the rules of the cMIP each of its sockets names" are among what valid asks (the frame, §5); and **invalid** where its own bytes fail this cMIP's form or needs (Agreements, 5.9.4);
- *of each obligation:* **met** or **not met**, with its ground; **disputed**, where Agreements says so (5.7.7); **not shown** or **unchecked**, naming what is lacking. Where there is none: "none".

Met and not met are given **as shown**, or **as anchored** where the order's Terms name a record. Met is as shown too, because it rests on two answers of absence: that no later pointer replaced the one paid (Money, rule 5), and that no other order held claims the payment (C13). TRACED for not met, INFERRED for met (part 13, F18).

*The order of the checks.* For each order: whether this cMIP is asked (C1); the order's own bytes (C2), which need no other act; the acts it names (C1, C2); whether it keeps its rate (C5, with C4 and C3); then the payer's obligation (C7) and the service's (C8), each through C6 and C9, and C13. The first that fails is named (C11).

### What is asked, and what the Terms must hold

**C1. Who is asked, and what is held.** This cMIP answers for Terms whose `body` socket names it, and for no others. A payment's question reaches it through the invoice: the invoice names the order in `serves`, and the order's `body` names this cMIP. An invoice that serves nothing asks it nothing. An invoice that serves Terms under another body's cMIP asks that cMIP, and "one that does not implement the body's cMIP answers unchecked for every obligation" (Agreements, 5.1.2; case C31). TRACED.

*An act named and not held* is **unchecked**, naming it, and so is every answer that rests on it: the Terms an invoice serves, the rate statement, the onward invoice. "Where an entry names an act the verifier does not hold, every answer that rests on that act is unchecked, and the Terms are not thereby not valid" (Agreements, 5.1.3). It is never a yes and never a no (cases C44 to C47). TRACED.

*An order that names the wrong kind of act* is **not valid**: a `rate` that is held and is no rate statement of this cMIP, or an `onward` that is held and is no invoice (cases C32, C103). This cMIP reads no other cMIP's rate. INFERRED, as the core answers of its own fields: "A receipt whose `answers` names a held act that is no invoice is not valid" (Money, rule 13).

**C2. The two forms, and what the Terms must supply.** The parameters are a rate statement's, keys 0 to 4, all five and no other; or an order's, keys 5 and 6, with 7 or without it, and no other; each as part 4 gives it: `num` and `den` above 0, `ppm` at most 1,000,000, `min` no more than `max`, and `from` and `to` differing in unit, in rail Module, or in both. The same unit on another rail Module is a conversion (case C02). Anything else is outside them, and "Terms whose socket carries parameters the cMIP named does not take are invalid" (Agreements, 5.9.4): no price, no order, no obligation (cases C03 to C05, C104). A key this cMIP does not know is not passed over, since what it was meant to say cannot be guessed. TRACED for the word; draft 2 said shown.

An order MUST also supply what part 6 names: `amount`; both acts its parameters name, in `relies_on`, since "Anything referred to in another way, in the words or in a socket's parameters, is not part of those Terms" (Agreements, 5.1.3); and `anchoring`, where it carries `within`. One that lacks any of them is **invalid**, "naming the need and the cMIP" (Agreements, 5.9.4; cases C69, C80, C81). TRACED for `anchoring`; for the other two, INFERRED (part 13, F15).

An order at an invalid rate statement has no price, and is **not valid** (case C33). A payer's client MUST NOT pay under a rate statement or an order that is invalid or not valid.

### The price

**C3. The price.** For an onward amount `Y`, in `to`'s smallest part, in whole numbers, each division rounded up:

- base = ⌈ Y × den ÷ num ⌉
- fee = fixed + ⌈ base × ppm ÷ 1,000,000 ⌉, the millionths taken on the base, never on the price
- **price = base + fee**, in `from`'s unit.

DubPay's ground, to check; it is draft 2's, unchanged. *Why up (INFERRED).* The base is the least amount in that converts to at least `Y`: ⌊ base × num ÷ den ⌋ ≥ Y always, so the onward payment is never short by a rounding. Each rounding costs the payer less than one smallest part of `from`, and is stated before paying.

*Worked example (case C01, COUNTED).* Rate 100 cents for 297 sat (num 100, den 297), fee 10 sat and 5,000 millionths, range 100 to 1,000,000 cents. Ben's invoice: 1,001 cents.
base = ⌈ 1,001 × 297 ÷ 100 ⌉ = ⌈ 2,972.97 ⌉ = 2,973 sat (check: ⌊ 2,973 × 100 ÷ 297 ⌋ = ⌊ 1,001.01 ⌋ = 1,001).
fee = 10 + ⌈ 2,973 × 5,000 ÷ 1,000,000 ⌉ = 10 + ⌈ 14.865 ⌉ = 25.
price = 2,998 sat.

*Second example (case C09).* Rate 3 sat for 1 cent, fee 10,000 millionths, none fixed; 100 sat onward. base = ⌈ 100 ÷ 3 ⌉ = 34 cents (33 would carry on only 99); fee = ⌈ 0.34 ⌉ = 1; price 35 cents.

*On the base, not the price (case C39).* 999,999 cents at the rate of the worked example: base 2,969,998; fee 10 + ⌈ 14,849.99 ⌉ = 14,860; price 2,984,858 sat. A fee taken on the price would give 2,984,933. Cases C01 and C09 give the same answer under both readings; case C39 tells them apart.

**C4. The range, and the unit.** An onward amount below `min` or above `max` has no price: **shown**, that there is none. Both ends are inside (case C07). An onward amount in another unit than `to`'s has no price either (case C40): "Two amounts are in one unit only where they name the same act id" (Money, §2), and "An amount in one unit meets no amount in another" (Money, rule 15). Nothing is converted here but by the service, at the rate it stated, in whole numbers. An order whose onward invoice is outside the range is **not valid** (case C28). DubPay's ground, to check; the two lines of Money TRACED.

### The order, and the invoice the payer pays

**C5. The order keeps its rate.** An order is **valid**, naming this cMIP, only where:

- its maker is the rate statement's maker: the same signer, where neither carries `for`; the same agreement, where both carry `for` and name one root, whichever delegate signed (case C86). A rate binds only the one who stated it;
- the onward invoice's `amount` is in `to`'s unit, and the order's `amount` in `from`'s;
- the onward amount is in the range (C4), and the order's `amount` is exactly the price (C3): not less, not more.

Otherwise it is **not valid**, naming what it breaks, and the part about its obligations is "none" (cases C25 to C28, C105). The checks are draft 2's: DubPay's ground, to check. The word is TRACED to the frame, §5; that "none" follows is INFERRED (part 13, F14).

The order's `amount` is the core's price, "one per Terms; it is held once, in the Terms, and a verifier compares it with nothing" (Agreements, 5.10.2). The comparison here is this cMIP's own, of the order with its own rate. Which rate applies is the one the order names: there is no "current" rate. Whether the order is complete is Agreements' answer (5.3.1), by default on the service's own signature, the payer's role being no signer (`S-C3-payer-spot.md`).

**C6. The hop's invoice.** The invoice the payer is to pay is the service's own: its `payee` is the order's maker (and so its signer, Money, rule 7, or the agreement it is made for, Money, rule 4); its `serves` names the order; and its `amount` is the order's `amount`, in value and in unit. An invoice serving Terms "counts in the agreement's name only where the cMIP that act is checked under answers it equal; an invoice asks what it asks" (Agreements, 5.10.2). So an invoice with another payee, or another amount, stays Money's invoice and is not this order's: the answer names it, and a receipt answering it meets nothing here (cases C29, C30). TRACED for the amount; for the payee, DubPay's ground, to check.

Where the service is an agreement, its invoice is made for it, as its rate, its order, its pointer and its receipts are, and whether each counts in its name is Agreements' answer (5.12.1, 5.12.2; Money, rule 4), named and waited on (case C72). An invoice that does not count in its name is not the order's (case C74). Where several invoices fit the order, each is the hop's invoice, and the payment of any one meets the payer's obligation (case C94). TRACED for the agreement; INFERRED for the several.

*Why.* `serves` is the invoice's signer's to write, and anyone can sign an invoice that says it serves an order. This rule is why that takes no one's payment. A payer's client MUST NOT pay, for the order, an invoice that fails it.

The service SHOULD name the payer in the invoice's `payer`, an identity or an agreement by its root. Without it the payment "has no payer in MOR" (Money, rule 12), no refund route counts (C11; case C96), and on a rail whose proof binds no purpose what was paid for is not shown (C9). INFERRED.

### The two obligations

**C7. The payer's obligation: to pay the hop's invoice.** It is **met** where a Statement made within the order names in `settlement` one receipt that:

- is valid under Money and the payment cMIP: its proof holds by the rail Module's word, its `amount` is the one the Module states, "in value or in unit", and its entry is the one the Module states as paid (Money, rules 5, 9 and 11; the payment cMIP, rules 9 to 13);
- names the hop's invoice (C6) in `answers` (Money, rule 13);
- was paid to an entry of that invoice's payee: `paid` names that payee's own pointer or vault, so that a service that pays itself has not paid Ben (case C101; INFERRED; it joins item B1 of the MOR lead's list);
- is on `from`'s rail Module and in `from`'s unit, and moved at least the invoice's amount.

*Through the Statement, and in no other way.* Of the receipt a Statement names, "whether what it paid meets an obligation is the body's cMIP's (task 18), from Money's answers" (Agreements, 5.10.1); and what this task is given is Money's answers "on the receipts Statements name in `settlement`" (Agreements, §5). So a receipt that is held and that no Statement within the order names counts for nothing here, and the answer names it beside, so that whoever reads sees what is lacking (cases C57, C58). TRACED; whether the core means it so is asked in part 13, F17. The payer's own way is its assent to the order: one signed act that takes the payer's role, agrees to the words and names the receipt. Whether a Statement counts there at all is Agreements' answer (5.5.1); this cMIP does not ask who made it, or of what kind: the tie is a knot, and the receipt proves what it proves whoever named it (case C106; INFERRED; part 13, F16; `S-C9-the-statement-that-names-a-receipt.md`).

*One receipt, no sum.* "This part adds nothing up" (Money, rule 15), and neither does this cMIP: two receipts that together reach the amount do not meet it (case C23). And "what a receipt moved beyond the invoice's amount answers nothing" (Money, rule 15): the rate is applied to the invoice, never to what was moved (case C24). Nor does one payment meet two obligations: "one payment for several invoices is a cMIP's, within task 18" (Money, rule 13), and this cMIP reads none so; a payment meets here only the obligation to pay the one invoice its receipt answers (case C108; INFERRED; part 13, F10).

*No invoice end is waited for.* A body's cMIP "MAY answer met from a valid receipt that meets the amount, with no invoice end, and states that cost where it waits for the invoice end" (Agreements, 5.10.2). This one does not wait. *Stated cost, of not waiting:* met may stand beside Money's "not settled": the money is shown to have arrived, and the one paid has not signed that the invoice is closed (case C63). Settled or not settled is shown beside, as Money's, and moves no answer here (case C64). INFERRED, as draft 2's lean was.

**Not met**, as shown, names the hop's invoice. "As shown": a Statement or a receipt not held may yet show it.

**C8. The service's obligation: to pay the onward invoice.** It opens when the payer's is met; before that it is not listed, and "not yet owed" stands beside the order (case C83). It is **met** where a Statement made within the order names in `settlement` one receipt under C7's four conditions, with the onward invoice in the hop invoice's place, `to`'s rail Module and `to`'s unit, and the onward invoice's amount; one receipt, no sum, no invoice end. Where the service paid on before it was paid, it is met all the same (case C107). While the payer's is unchecked, disputed or not shown, and this one is not met, this one takes the payer's word (case C93), since "An answer that depends on an unchecked answer is unchecked" (the frame, §5), and whether it is owed rests on the payer's. INFERRED (part 13, F20); the conditions, DubPay's ground, to check.

*In the second unit.* A receipt's amount is the Module's or the receipt is not valid (Money, rule 9; the payment cMIP, rule 11), and "where `paid` names a vault entry, the receipt's unit is the entry's" (Money, rule 5(a)). So a receipt for the onward payment that names a vault entry of another unit is not valid and meets nothing (case C61); one that names an entry of its own unit counts (case C62). TRACED.

*That the service paid is not shown.* "A verifier MUST read the payer of a payment from the `payer` of the invoice its receipt answers" (Money, rule 12). Ben's invoice names Ana there, or no one: it was written before the service came in. So Money never reads the service as the payer, the service's own receipt is neither side's (the payment cMIP, rule 14), and met says that the onward invoice was paid, with "that the service paid: not shown" beside it (cases C10, C42). Ben MAY name the service in his invoice's `payer`, at Ana's asking; Money then reads the service as the payer, and the answer says so (case C85). *Stated cost:* once both obligations are met, the payer's filling has nothing left to claim under the order, its standing to contest among what ends (Agreements, 5.11.5), though the acts never showed that the service paid. DubPay's ground, to check; the cost INFERRED; part 13, F11 and F26.

*The deadline.* Where the order carries `within`, the deadline is a point of the record its Terms name: the order's own point plus `within`, counted as the anchoring cMIP counts a span (its rules 14 and 15). A payment stands at the point of the Statement that names its receipt (Agreements, 5.10.1; the anchoring cMIP, rule 9). The deadline changes no word of the obligation; it says beside it:

- *met, in time*, where the Statement's point is not after the deadline's (case C65); *met, late*, where it is (case C66);
- *not met, the deadline passed*, where the record has been read beyond the deadline's point (case C67); *not met, the deadline not passed*, where it has not, since a payment at that very point would be in time (case C89). The reach is named, and it "never says that nothing came after" (the anchoring cMIP, rule 15);
- *whether it passed, not shown*, naming the clock Module, where that Module gives no reach (case C68).

An order without `within` states no deadline, and none is read. *Stated cost:* nothing then says when not met has turned into a failure, and that a payment is on its way is the service's word (cases C18, C70). DubPay's ground, to check, for the count of points; what stands beside, INFERRED (part 13, F21).

**C9. What stands between a receipt and an answer.** The core's answers and the Module's word come first, and this cMIP takes them as they are:

| What a verifier finds of a Statement, or of the receipt it names | What the obligation is | Ground |
| --- | --- | --- |
| the rail Module answers **pending** or **unknown** | **unchecked**, the Module's word named; never not met | Money, rule 9 |
| the rail Module answers **invalid**, or the receipt fails a rule of Money or of the payment cMIP | the receipt counts for nothing | Money, rules 5 and 9; the payment cMIP, rules 9 to 11 |
| the receipt, the act its `paid` names, the invoice it answers, the rail Module's specification, or the Terms of an agreement the answer rests on is **not held** | **unchecked**, naming it | Agreements, 5.10.1 and 5.12.2; Money, rules 5, 6 and 13 |
| the purpose is **not shown**: a rail whose proof binds none, and no receipt that decides it | **not shown** | "where Money answers the purpose not shown, met is not shown from that receipt" (Agreements, §5) |
| the payment has **no order shown** against a later pointer of the one paid | **not shown**, that order named | Money, rule 5 |
| the pointer paid was left out or **disowned** by its owner's rotation | **disputed**, "neither met nor not met", naming both | Agreements, 5.7.7 |
| the order's Terms name a record and are **not anchored** to it | every obligation **not shown**, as anchored, "not yet anchored" | Agreements, 5.9.5 |
| the Terms are anchored and the **Statement is not** | the Statement is left out, and named; the obligation is read without it | Agreements, 5.9.5 |
| `settlement` names a held act that is **no receipt** | the Statement is not valid, and counts for nothing | Agreements, 5.10.1 |

TRACED, but for the Statement left out and named, INFERRED from "MUST count an act under them only once that act is anchored to it" (Agreements, 5.9.5). A receipt that fails one of these, or one of C7's conditions, for certain counts for nothing, whatever else of it is not known (case C109). A Statement that names a receipt not held leaves unchecked every obligation of its order not otherwise met, since which invoice it answers is not known (case C60); one whose receipt answers an invoice not held leaves the payer's so, since that may be another of the service's for this order (case C100). INFERRED. Nothing is retried, and nothing is answered as failed, on pending, on unknown or on an act not held. Where the Terms name keepers and no record, which Statements count is Agreements' answer (5.9.2, 5.9.3), and this cMIP reads those.

*One word for each obligation.* Where several Statements bear on it and give different words, the first of these stands, and the others are named beside: met; unchecked; disputed; not shown; not met. One sound receipt is enough (case C92), and a plain no is said only where nothing is in doubt (case C91). INFERRED (part 13, F19).

*On whose word.* An answer names the receipt and its rail Module, and, where that Module rests on a trusted party, that party (Money, rule 10; case C97): what rests on it is that party's word, shown so. TRACED.

### A route, and what failed

**C10. A route of several hops.** Where an order's onward invoice is itself the hop's invoice of another order, that order is the next hop: its own Terms, its own rate, its own two obligations, its own Statements. The onward payment of one hop is the payment in of the next: one receipt, named by a Statement within each (case C34). A Statement is read within the order its `terms` names, and in no other (case C79). Where the onward invoice serves Terms the verifier does not hold, whether another hop follows is unchecked, naming them (case C102). A verifier asks each order apart, and joins no point of one order's record to another's (Agreements, 5.9.5). For people, in order from the payer: every obligation of every hop met, or the **first** that is not, named (cases C35, C36). DubPay's ground, to check; that each hop needs its own Statement, INFERRED (part 13, F24).

The row lets this task "ask, from the acts held, whether another agreement's ending condition is met, or whether it is dissolved" (Agreements, §5). This cMIP does not ask it: what a hop needs to know of another is whether its obligations are met, which it reads itself.

**C11. Failure named, and the refund.** Every answer but a price and met names the hop (counted from 0 at the payer, displayed from 1), the service that made its order, **the order**, the act where it stops, and the rule, this cMIP's or the core's (cases C18, C35, C36). Where that act is not held, the answer says so (C1). DubPay's ground, to check.

*The refund route.* Beside a service's obligation that is not met, the refund route in the receipt that met the payer's is shown, and whether it counts: "only in the payer's receipt: one in any other receipt is shown and counts for nothing" (Money, rule 16). Whose receipt it is is read from the hop invoice's `payer` and the receipt's signer, or its `for` (Money, rule 11; the payment cMIP, rule 14). So the payer's own counts (case C16), an agreement's own too (case C95); one the service brought in, or anyone else, does not (cases C17, C49), and none does where the invoice names no payer (case C96). It is never said that a refund will be made. TRACED.

*The refund itself* is a payment to that route. Its receipt names the receipt refunded in `paid`, `[ 2, receipt ]`, its payee is the payer of the receipt refunded, and it "MAY answer an invoice whose `serves` names the act of Agreements that makes the refund due" (Money, rule 16; the payment cMIP, rule 15). Whether the payer's own limits bound it is the payer's routing cMIP's to say (Money, rule 16; routing's draft 3, R10): named, not decided here. TRACED.

*Nothing here makes a refund due.* The order holds two obligations and no third, so an order whose service failed and paid the payer back stays not met: the refund is shown beside, and meets neither (case C71). Whether money is owed back is the order's words' to say, and no parameter of this cMIP's holds it. INFERRED (part 13, F22).

### Between people

**C12. Disclosure.** *Client conformance:* a duty of clients the bytes cannot check, stated for builders. No verifier answers it. "The payee pointer is a public act; the other three are private by default" (Money, §3), and a Terms act or a Statement "is public or private as its signer chooses" (Agreements, §3). This cMIP asks a client only:

| Act | Shown to | When |
| --- | --- | --- |
| the rate statement | the payer | before ordering |
| the order and the hop's invoice | the payer | before paying |
| the onward invoice | the service | before the service prices |
| the onward receipt, and the Statement that names it | the payer | a receipt the service signed, once signed; one another signed, only where its signer gave it to the service; the service's Statement, once signed |
| the receipt of the payment in, and the payer's Statement | no one | never required; the payer that wants the service held to its obligation gives them to it |

Nothing of a hop is asked to be shown to the final payee, nor to any other hop: the final payee checks its own invoice and the receipt answering it. The one who must check the route is the payer, who holds the order (cases C37, C38, C50 to C53; for the Statements, C84 and C90). DubPay's ground, to check; the Statements, INFERRED.

### One payment, one order

**C13. One payment, one order.** One payment meets the service's obligation in one order at most. Where Statements within two orders, both valid (C5), name, for the same onward invoice, receipts of the same payment, it meets it in neither: **not shown** for each, naming both orders and both Statements (case C41). Which receipts are of one payment is the rail Module's word (Money, rule 11; the payment cMIP, rule 12), so two receipts of one payment, one in each order, are the same thing (case C78). Where one order's Statement alone names the payment, it counts there, and every other valid order held that names the same onward invoice is named beside (case C77). An order that is not valid claims nothing (case C98). As shown: an order or a Statement not held may claim it too.

*Why.* The service that took two payers' money for one invoice of Ben's, and paid it once, would otherwise have kept its word twice. "One payment, one count" (Money, rule 11) is said of receipts, and does not reach two orders. INFERRED; draft 2 answered so wherever two orders named one invoice, whoever's Statement named the payment (part 13, F23).

### What the payer can prove from the acts alone, and what is the service's word

| From the acts alone | The service's word |
| --- | --- |
| the service stated this rate (the rate statement, its signature) | that the rate was fair, or the market's |
| it took the order at that price, to pay that invoice (the order, the hop's invoice) | why the onward invoice was not paid |
| the payer's payment reached it (the receipt of the payment in, which the payer may bring in itself: Money, rule 11) | that it paid on a rail whose proof it does not show |
| the onward invoice was paid, or that no Statement of the order names a payment of it, as shown | **that it, and not another, paid the onward invoice** |
| that another order held claims the same payment, or names the same onward invoice (C13) | that a payment of the onward invoice was made for this order and not another |
| by when it said it would pay on, and whether that point has passed, where the order carries `within` and the record is read that far | that a payment is "on its way", where it carries none; that a refund will be made |
| the hop that failed, its service and its order | |

### What each hop learns

- **The service** learns of the payer what the payment in's rail proof shows, which is the rail's stated cost (Money, rule 12), and what the onward invoice holds: its `payer` and its `serves` may name the payer and the payer's agreement with the final payee. A payer's client SHOULD warn of both before showing it, and a payer MAY ask the payee for an invoice naming neither.
- **The final payee** learns nothing of the payer from this cMIP: no act of the first hop reaches it (C12). Of the service it learns what the onward rail's proof shows.
- **Receipts** carry "the proof and nothing more of the payer" (Money, rule 12): this cMIP adds no field to any receipt. The payer signs one act it need not sign otherwise, its Statement within the order, and only if it wants its payment counted there; nothing asks that it be shown to anyone but the service.

## 8. What it never does

"What no cMIP may break" (the frame, §6), each item, then the guarantees of Agreements and of Money it stands on. TRACED for what is kept; how this cMIP leaves it whole is DubPay's ground, to check, where draft 2 had it, and INFERRED where the item is new.

| The core keeps | How this cMIP leaves it whole |
| --- | --- |
| the shape of an act and the act id | it defines no act and adds no field to any: a rate statement and an order are Terms, its parameters sit in their body socket |
| one signer and its signature | a rate and an order bind only their maker (C5); an invoice someone else signs takes no order's payment (C6) |
| held, or not held | an act not held gives unchecked, naming it: never a yes, never a no (C1, C9) |
| the reading of knots and of a fork | it follows only what names: the invoice's `serves`, the order's `relies_on`, a Statement's `terms` and `settlement`, a receipt's `answers` and `paid`. It orders nothing itself and reads no fork: both are Agreements' |
| the closed list of answers and their grounds | the words of part 7, each with its ground; the Module's four words stay the ground and never the answer (C9). "Late", "not yet owed" and "that the service paid: not shown" stand beside an answer and are none |
| a cMIP counts only for the tasks it declares | task 18, and no other |
| a record of status or of money counts only with something the one it benefits could not have produced alone | a Statement alone meets nothing, whoever signs it: met rests on a receipt whose proof holds by the rail Module's word (C7, C8) |
| a protection over a party changes only with that party's signature | a rate stated later reaches no order made before it (C5); what the payer's filling has, no act here changes (Agreements, 5.11.4) |
| no cMIP answers over a dispute without naming it | a payment to a pointer its owner disowned is disputed, both named (C9); one payment claimed in two orders is counted in neither, both named (C13) |
| the direction between the layers | it reads Money's answers; Money rests on none of its own |
| Agreements, 5.1.2: the words are read through this socket and in no other way | it gives the part about obligations in every case, "none" being an answer, and says what it reads and what it does not (part 3) |
| Agreements, 5.4.3: no dissolving with an obligation not met | it says met or not met and never dissolved |
| Agreements, 5.9.5: what is not anchored does not count, where a record is named | C8, C9 |
| Agreements, 5.10.2: one price, held once | the order's `amount` is the price; it is compared with the order's own rate and written nowhere else (C5) |
| Money, rule 8: an invoice binds nobody | it says what an order holds, never that an invoice is owed: Ben's invoice binds the service to nothing; the service's own order is its word |
| Money, rule 12: nothing more of the payer | it adds nothing to a receipt; it reads the payer from the invoice alone; that the service paid is not shown, unless the onward invoice names it as payer (C8) |
| Money, rule 15: no sums; settled or not settled | it compares one receipt with one invoice (C7, C8) and never adds; "settled" is never its answer |
| Money, rules 5 and 9: the entry, and the rail Module's word | taken as given: it judges no proof and no entry (C9) |
| Money, rules 11 and 13: who brings a receipt in, and what it answers | whoever brings it in, its evidence is the proof's; a receipt answers the one invoice it names |
| Money, rule 16: the refund route | a route counts only in the payer's receipt, and never says that a refund will be made (C11) |

It holds no one's money beyond the hop: what the payer pays the service is the service's, as anything paid is its receiver's; this cMIP keeps no balance, pool or escrow between orders.

## 9. The header lines, and what a client shows

**The lines, none added.** TRACED (the frame, Appendix B; Agreements, §8; Money, §8; Development, §8).

- **On the rate statement and the order.** `kind`: `Agreements, Terms`. `text`: `directly, by` `body`. `chain`, on the order: `relies_on` and its two acts, the rate statement and the onward invoice. A1: the service, `signer`; the payer's role, `spot under` its cMIP. A2, `for`, where the service is an agreement. A3, `ending`. A4, `anchoring`: the record, or `none`. A6, `amount`, on the order: the price. A7, `keepers`. D1, `cmip`: this cMIP's `mspec`, `in` `body`. D3, `tasks`: `Agreements, Body`.
- **D5, `parameters`,** carries what draft 2 found lacking: "`as` the cMIP's `mspec` `reads them:`, then the translation of those bytes that the cMIP's own specification gives" (Development, §8). This text gives it. Of a rate statement: `takes` the unit `on` the rail Module; `pays on in` the unit `on` the rail Module; `num for den`; `fee`, the fixed part and the millionths; `from min to max`. Of an order: `at the rate of` the rate statement's `mact`; `pays on` the onward invoice's `mact`; and, where it is there, `within` the number `points of the record, from its own anchoring`. The forms are INFERRED: the core gives none for a translation (Development, §6).
- **On the payer's Statement.** `kind`: `Agreements, Statement, assent`; A8, `role`: the payer's, `party 2`, counted from 1; `chain`: `terms` and `settlement`. On the service's, the kind's cMIP and its name in `assent`'s place, the same `chain`, and no A8.
- **On the hop's invoice.** M1, `receiver`: the service, then `; a signer the Terms name`, by which a person sees that the one to be paid is the one who signed the order. Where the service is an agreement the line reads `neither` (part 13, F31). M3, `your signature`: `serves nothing you signed`, to a payer who has signed nothing yet, and `serves Terms you assented to` once it has. M4, `amount`. `chain`: `serves`, the order.
- **On a receipt.** M1: the payee, `, through` the pointer or the chain act `paid` names, `rail` or `entry` and its position counted from 1; on a refund's, the payer of the receipt refunded, `, through` that receipt. M2, `refund route`, where there is one. M4. `chain`: `answers`.

**What stands beside the header, marked as the verifier's, and never in it** (the frame, Appendix B; A3 of Agreements names "met or not met of each obligation" among them): the price of a rate for a given amount; whether an order is valid; each obligation's word, its ground and what stands beside it, "that the service paid: not shown" among them; whether a refund route counts.

**What a client shows a person** (INFERRED, client conformance), in plain words:

1. *Before ordering:* the rate, and what it makes of this very invoice of Ben's: "what the rule computes on a concrete example" (Development, rule 13). And what showing the service that invoice tells it: the payer's name, and the agreement it serves, where they stand there.
2. *Before paying:* that the order is valid and pays on the invoice the payer showed; to whom, and how much; that the invoice to pay is the service's own and asks the order's price; by when the service says it pays on, or that it does not say; any other order held that names the same invoice; and that nothing here promises the money back. Where the order is not valid or invalid, or something is not held, that the client will not pay, and why.
3. *After paying:* of each hop, met or not met, on whose word (the rail Module, and its trusted party where it has one), and that nothing shows whose money paid Ben; where a route stopped, the service and the order.
4. *Where a receipt is held and no Statement names it:* that the payment is not yet named within the order, and by whom it can be: the payer, by its assent.

## 10. Stand-ins

Each in its own file under `stand-ins-draft-3/`, its first line saying whether it has fallen, narrowed or stands, and on what. None is folded into this text. Drafts 1's and 2's folders stay as they were.

| File | State | On what |
| --- | --- | --- |
| `S-C1-declaration-form.md` | fallen | Development, §3: field 2 gives the task, field 14 the needs that hold in every case; what depends on the parameters is said in part 6 |
| `S-C2-socket.md` | fallen | Agreements, §3 and §5: task 18's socket is the Terms' `body`, and its row asks a body's cMIP for the obligations |
| `S-C3-payer-spot.md` | narrowed | Agreements, 5.11.1 to 5.11.5; left: the spot's cMIP (task 22), who fills the payer's role and when it takes no more |
| `S-C4-parameter-keys.md` | fallen | the frame, §3, gives the encoding; the keys are this cMIP's own, fixed in part 4 |
| `S-C5-no-clock.md` | narrowed | Agreements, 5.9.5, and the anchoring cMIP, rules 9, 14 and 15; left: that cMIP's answers, by hand in the vectors, and where a deadline may start |
| `S-C6-rail-answer-in-vectors.md` | fallen | the payment cMIP, rules 4(j) and 9 to 11, gives the answer's shape |
| `S-C7-rule-5-by-hand.md` | narrowed | Money, rule 5(a), is read by the checker; left: (b) and (c), by hand, as routing's draft 3, R11, answers them |
| `S-C8-the-forward.md` | fallen | Agreements, §3 and 5.1.3: the order's `relies_on` names the onward invoice, its parameters say that it is the one paid on; that no field of the core carries a forward stays a finding (part 13, F2) |
| `S-C9-the-statement-that-names-a-receipt.md` | standing, new | the kind (task 23) of the service's Statement that names a receipt: no cMIP gives one yet |

Named and not written again: the payment cMIP's S-P2 (the units' act ids) and S-P3 (the Modules' act ids, and the pattern for this cMIP's own), in `reports/dubpay/wave-1/payment/stand-ins/`; the anchoring cMIP's S-A1 (the record's identifier) and S-A3 (the suite's version), in `reports/dubpay/wave-1/anchoring/stand-ins/`.

## 11. Vectors

`vectors-draft-3.json`, 109 cases: draft 2's 53, every one kept by its id, and 56 new ones. The checker is `tools/dubpay/wave-5/conversion/check-draft-3.mjs`, plain Node, no dependency. The expected answers were written by hand, none by the checker. The acts are the pin's, by the encoding's numbers, one act to a line; `numbers` and `field_names` in the file give the names. All names are made-up test names; the networks are signet and test rails; no amount is money.

**Most cases are one story,** changed in one place: Ana pays svc 3,003 test sats on Lightning, and svc pays Ben 1,001 test cents, at 3 sats a cent and no fee. Two Statements within the order name the two receipts: Ana's assent, and a Statement of svc's. The cases of a price stand alone, and those of two hops add a second service, svc2, and a second order.

### Each case decides its rule

A case names one rule, and that rule must decide it. The checker changes each rule into another reading a builder could take, one at a time: 88 such readings, its *mutants*, over the 13 rules, each in plain words in the checker's `MUTANTS`. A case passes only where its answer is the expected one, its own rule's mutants move it, and no other rule's do, unless the case and the table below say so. A mutant that moves nothing fails the run, and so does a rule with no case.

Two mutants are wide by their nature, and are held only to moving a case of their own rule: *met waits for the invoice end* moves every case in which something is met, and *nothing counts for the service before the payer's obligation is met* moves every case in which svc paid on and Ana's side is not met.

| Rule | Cases |
| --- | --- |
| C1, who is asked, and what is held | C31, C32, C44 to C47, C103 |
| C2, the forms and the needs | C02 to C05, C33, C69, C80, C81, C104 |
| C3, the price | C01, C09, C39 |
| C4, the range and the unit | C06 to C08, C28, C40 |
| C5, the order keeps its rate | C25 to C27, C86, C105 |
| C6, the hop's invoice | C29, C30, C72, C74, C94 |
| C7, the payer's obligation | C21 to C24, C57, C63, C64 |
| C8, the service's obligation | C10 to C15, C18, C42, C58, C61, C62, C65 to C68, C70, C83, C85, C89, C93, C101, C106 to C108 |
| C9, between a receipt and an answer | C19, C20, C48, C54 to C56, C59, C60, C73, C75, C76, C82, C87, C88, C91, C92, C97, C99, C100, C109 |
| C10, a route of several hops | C34 to C36, C43, C79, C102 |
| C11, failure named, and the refund | C16, C17, C49, C71, C95, C96 |
| C12, disclosure | C37, C38, C50 to C53, C84, C90 |
| C13, one payment, one order | C41, C77, C78, C98 |

(In this table, as in the vectors, a C with two or three figures in the second column is a case.)

### Cases two rules decide together

| Case | Rules | Why both |
| --- | --- | --- |
| case C35 | C10, C11 | that the second hop is read at all is C10's; that its hop, service and order are the ones named is C11's |
| case C36 | C10, C11 | that the first hop to fail is named, of two, is C10's; that hops are counted from the payer is C11's |
| case C43 | C10, C3 | that both hops are read is C10's; both orders ask a price that only C3's rounding gives |
| case C70 | C8, C9 | that no deadline is read where none is stated is C8's; that the answer is given as anchored, the order naming a record all the same, is C9's |
| case C86 | C5, C6 | that the order and its rate have one maker, whichever delegate signed, is C5's; that the invoice's payee is that maker and not the signer is C6's |
| case C93 | C8, C9 | that a pending payment in is unchecked and not a no is C9's; that the service's obligation takes that word is C8's |

### Every word, with a case

| Answer | Said of | Case |
| --- | --- | --- |
| shown, with a price; shown, that there is none | a price | C01; C06 |
| valid; not valid; invalid | an order | C63; C25; C69 |
| invalid | a rate statement | C04 |
| met, as shown; met, as anchored | an obligation | C63; C54 |
| not met, as shown; not met, as anchored | an obligation | C18; C67 |
| disputed | an obligation | C75 |
| not shown | an obligation: not yet anchored; what was paid for; the order against a later pointer; one payment, two orders | C55; C76; C87; C41 |
| unchecked | an obligation: the Module's word; an act not held | C19, C48; C60 |
| unchecked | an order, and all it holds | C47, C73 |
| "none" | the obligations of an order that is not valid | C25 |

### Against draft 2

COUNTED by the checker from `since_draft_2`, which was written by hand. Draft 2's words are read here as the pin's: *paid in* and *onward paid* are the two obligations met; *not paid in* and *onward not paid*, not met; *pending* and *unknown*, unchecked with the Module's word. Read so, of the 53:

- **40 are the same**: 22 in the same words too (prices, orders that break their rate, acts not held, disclosures), and 18 in the pin's words for them.
- **9 changed in the word**, to the same effect: C03 to C05, a rate statement outside the form, invalid and no longer shown; C33 and C32, the order at such a rate or at another cMIP's, not valid and no longer shown; C31, another cMIP's Terms, unchecked and no longer "not this cMIP"; C29 and C30, the invoice, not the order's and no longer not valid; C41, one payment in two orders, not shown and no longer shown.
- **3 changed in what stands beside**, the refund route: C16's now counts, C49's now counts for nothing, and C17's is now shown, counting for nothing. All three because the hop's invoice may now name the payer.
- **1 changed**: C11. A receipt whose own amount is not the one its rail Module states was read by the Module's word; it is now not valid, and the onward payment it shows meets nothing (Money, rule 9). It is the core that moved, and not this cMIP.

None fell. Two were rewritten so that they still test what they tested: in C13 and C22 the receipt's own amount is now the Module's, so that the shortfall alone decides. In C12 and C21 the payee's pointer gained the rail the payment came on, so that the rate alone is broken and not Money's rule 5.

COUNTED of the acts of these 53, as DubPay's read of the pin asked, no act of draft 2's lost and none added but Statements: 87 receipts, each `paid` now the first of its three cases (the other two are in new cases); 86 invoices, of which the 40 that named Ana in `to` now name her in `payer`, and carry a `text`, serving nothing, while the other 46 reach their text through the order they serve; 89 pointers, each now with a `text`; 100 Terms, 55 of them rate statements whose own parameter is called `to`, which stays, being this cMIP's word and no field of Money's; and 90 Statements, new.

### What the count does not say

**Used is not checked.** That 109 cases match says that this text, its vectors and its checker agree with each other. It checks no signature, no proof and no byte, and it is not a second reader: one session wrote all three. What the anchoring cMIP, Money's rule 5(b) and (c), and Agreements answer of an act made for an agreement is given by hand in each case that needs it, and the spot's answer, that Ana's assent fills the payer's role, is taken as given in all of them (part 10).

## 12. Suite steps

`PINS.md` names no freeze test suite. Read here, as draft 2 read it and not pinned: v38 (MOR branch `claude/freeze-suite-v38-rewrite-n7xipv`, c894ab4c; the anchoring cMIP's stand-in S-A3), every step touching routes or conversion. v38 is written on Money's draft 14: its rule numbers and its "claim" are that draft's. Results INFERRED, by reading; the cases named are COUNTED.

| Line of v38 | What it asks | Result |
| --- | --- | --- |
| 107 | a route across rails through a conversion service, a failed hop named | pass (C10, C11; cases C34, C35, C36) |
| 107 | a silent next payee, the paying hop's claim naming the previous hop's receipt | pass in shape: the service's Statement names the receipt of the onward payment (C8; cases C10, C42); "the previous hop's receipt" does not fit, there being no such field (part 13, F3) |
| 107 | claims of one payment counted once | pass: one payment, one order (C13; cases C41, C78) |
| 107 | a named batch carrying several forwards, a forward in parts | fails as written: one order, one onward invoice, one receipt, no sum (case C14) |
| 107 | a receipt and a claim naming different previous receipts | does not fit: no such field |
| 107 | the claim disclosed to the final creditor | fails as written, by design: disclosed to the payer (C12; case C37) |
| 106 | field 13's "previous hop", read from the rail Module's specification | does not fit: this cMIP reads none (part 13, F3) |
| 110 | a debt discharged by one or several routes | does not fit: no discharge in Money; one invoice, one receipt |
| 279 (2.4) | the route reads as one chain of receipts, the service's delivery proven by its conversion cMIP | pass for the route (case C34): the onward invoice shown paid, not by whom; the purchase, the referral and the split are other cMIPs' |
| 280 (2.4b) | the service fails to forward; the receipts name the hop; the forward is its open obligation | pass, whole now: the service's obligation, not met, at that hop and order (C8, C11; case C18), with a deadline where the order states one (cases C65 to C68, C89) |
| 285 (2.4g) | the service's claim names its own receipt; one payment shared; a forward paid 4,900 then 100 adds up | half: its own receipt, and one payment, one order, pass (cases C10, C41, C42); two parts fail as written (case C14) |
| 290 (2.4l) | the buyer through a route; a refund owed back hop by hop | half: each hop's refund has its shape and its route (C11; cases C16, C71); the purchase, and that a refund is owed, are other cMIPs' |
| 298 | scenario 2 passes if the cross-rail route and its failure are legible | pass (C10, C11) |
| 323 (3.7n) | a collective names one cMIP for conversion and splitting | does not fit: tasks 7 and 8 are not given, and one body socket names one cMIP |

## 13. Friction and breaking

All INFERRED but the quotations. F1 to F13 are draft 2's, each kept, narrowed or answered with the pin's words; F14 to F31 are this draft's, each a choice with its other reading, or a place where the core's text pulls two ways.

- **F1. Task 7 has no socket. Answered:** there is no task 7. "The numbers 7, 8, 9, 10 and 12 to 15 are not given" (the frame, §6), and the service's own Terms name this cMIP in their body socket, task 18's (Agreements, §3 and §5).
- **F2. The forward has no field. Narrowed.** Still no field of Money or of Agreements says "this is the payment made onward". What the pin gives is enough to build on: the order's `relies_on` names the onward invoice, and the parameters say which of the acts it names is the one paid on (C2; `S-C8-the-forward.md`). *Lean:* no new field; the core to say, where it says that a payment is tied by knots (Agreements, 5.8.2), that a payment made onward is tied by the Statement that names it. A finding for the MOR lead.
- **F3. Field 13 and "the previous hop". Kept.** Money's §2 still names it among what a rail Module may say its proof binds, and no rule reads it. It joins item C9 of the MOR lead's list. No answer here moves with it.
- **F4. Settled needs the payee's invoice end. Answered:** this task "MAY answer met from a valid receipt that meets the amount, with no invoice end" (Agreements, 5.10.2), and C7 does.
- **F5. Two sets of answer words. Answered:** one closed list for every layer (the frame, §5), and met or not met for what this task produces. Left: the word for a price, shown here and valid in draft 2. The other reading: valid, as the ending condition's row has it, "valid or not valid, with its ground" (Agreements, task 21). Routing's draft 3 met the same choice (its F18). A question for the Dubsar Suite lead: one habit for the four finals.
- **F6. No clock. Answered in part:** the order MAY carry `within`, a count of points of the record its Terms name (C8; `S-C5-no-clock.md`). Left: F21.
- **F7. No header line for a rate. Answered in part:** D5 carries it, and what an order pays on (part 9). That the service paid is not shown is an answer, and stands beside the header. Left: F31.
- **F8. The onward invoice can carry the payer to the service. Kept,** in its `payer` and its `serves`, against the spirit of Money's rule 12. *Lean:* the client warns (part 7, "What each hop learns"); no rule changes.
- **F9. The order's payer spot. Kept, narrowed.** A role "MUST name its spot socket" and is filled only as that cMIP says (Agreements, 5.11.1, 5.11.2), so an open role no longer means that anyone may fill it by right. What stays is what draft 2 feared: an order can end only when no obligation under it is not met (Agreements, 5.4.3), and "A spot opens new obligations with each filling it takes, until the spot's cMIP answers that it takes no more" (Agreements, 5.11.5); his "Protect the unknown parties", `docs/lead/principles.md`. *Lean:* the spot's cMIP takes one filling, by the assent that names the receipt of the payment in (`S-C3-payer-spot.md`). DubLaw's to write.
- **F10. Not friction: another honest reading. Kept.** Another reader might let the service ask "at least" the price, round the base down and the onward payment short, take the millionths on the price, or, as Money's rule 13 leaves it to this task, let one payment of the service's answer several invoices at once. Each is another cMIP of task 18; this one keeps the price exact, the fee on the base, the onward payment whole, and one payment to one invoice (C3, C5, C7).
- **F11. No verifier can read who paid the onward invoice. Kept, and now said by the core:** the payer is read from the invoice's `payer` "and from nothing in the receipt or the proof" (Money, rule 12). Ben's invoice was written before the service came in, so it names Ana or no one. C8 answers that the invoice was paid and never that the service paid it, unless Ben's invoice names the service; C13 keeps one payment from serving two orders.
- **F12. The body's socket asked a Money question. Answered:** it is asked its own, which obligations the Terms hold and whether each is met (Agreements, 5.1.2). Whether an order keeps its rate is the check of its own socket's cMIP (F14).
- **F13. The payer cannot be read, so whose refund route counts is not known. Answered:** by the hop invoice's `payer` and the receipt's signer or `for` (Money, rules 11, 12 and 16; C11).
- **F14. What follows when an order breaks its rate** (C5). Taken: not valid, since the frame counts "the rules of the cMIP each of its sockets names" among the checks of valid (the frame, §5), and so no obligation. Two other readings. One: a body's cMIP says nothing of the act, only of obligations, since "a cMIP's answer to a question the core did not put is no answer of the core" (Development, rule 7); "none" then stands alone, to the same effect. The other: the obligations stand as the order wrote them, so that a service cannot free itself by its own mistake in the price. *Lean:* as taken, the payer's client refusing such an order before it pays. DubLaw to read first, and a finding for the MOR lead.
- **F15. What an order needs** (C2). Taken: an order that lacks `amount`, or whose `relies_on` lacks an act its parameters name, is invalid, as one is that lacks its record. The core's examples of a need are "a keeper, a record, a part of the words" (Agreements, 5.9.4). The other reading: nothing is invalid; the act named in the parameters alone "is not part of those Terms" (Agreements, 5.1.3), and the order has no price. Either way nothing is owed under it.
- **F16. Whose Statement, and of what kind** (C7). Taken: any Statement made within the order, whoever signs it (case C106). The other reading: the payer's for the payer's obligation, the service's for its own. It would add nothing, the proof being the rail's, and would shut out the final payee, who holds the best proof and is no party to the order. What is lacking is a kind: the service "signs no second assent" (Agreements, 5.2.1), and a contest or a resolve is no place for a receipt, so its Statement needs a kind some cMIP defines (task 23; `S-C9-the-statement-that-names-a-receipt.md`). For DubLaw.
- **F17. A receipt that no Statement names** (C7). Taken: it counts for nothing here, by the row and by 5.10.1. Yet Agreements' 5.8.2 ends "A payment is tied to an agreement by knots alone: the receipt names the invoice in `answers`, the invoice names the act of this part in `serves`, and that act names its Terms", which needs no Statement; and Money's rule 13 says the tie "is two knots and no cMIP's answer". Read so, the payer's receipt alone would meet the payer's obligation. The onward receipt could not be read so: Ben's invoice does not serve the order. *Lean:* the row stands, one way for both obligations, and 5.8.2 gains a clause. A finding for the MOR lead.
- **F18. Met, as shown** (part 7). Taken: met carries the qualifier, since a later pointer, a rotation or another order's Statement not held may change it. The other reading: met is given plain, the row naming only "as anchored" for its ground.
- **F19. One word out of several** (part 7). Taken: met, unchecked, disputed, not shown, not met, in that order. The other reading: every Statement's word is given, and the reader is left to choose; the rules that rest on this answer (Agreements, 5.4.3) take one word.
- **F20. When an obligation opens, and to whom it is owed** (C7, C8). Taken: the payer's stands from the order's signing, and the service's opens once the payer's is met. So an order nobody pays holds an obligation not met, and cannot end (Agreements, 5.4.3). The other reading: the payer's opens with its filling, "A spot opens new obligations with each filling it takes" (Agreements, 5.11.5), and an order nobody takes up holds none. Nor does the core say to whom the service owes where the payer paid and filled no spot. For DubLaw.
- **F21. The deadline** (C8). Taken: counted from the order's own anchoring, as the anchoring cMIP counts (its rule 15); a late payment is met, and late beside it. The other readings: counted from the Statement that names the payment in, which is fairer to a service paid late, and which DubLaw's lean would allow, a span starting at an act the reading cMIP's parameters name (`reports/dublaw/wave-1/anchoring-draft-1-read-2026-12-30.md`, §2); or a late payment does not meet, which leaves the invoice paid and the order never able to end. Whether `within` belongs here at all, or to the words, is a question for the Dubsar Suite lead.
- **F22. A refund meets neither obligation** (C11). Taken: an order whose service failed and paid back stays not met, and cannot end. The other reading: the service's obligation is to pay on or to pay back whole, and a refund's receipt for the price, named by a Statement, meets it. That is a new term of the order, and DubLaw's to read first.
- **F23. When two orders clash** (C13). Taken: where Statements within both name one payment. Draft 2 answered so wherever another order held named the same invoice. But anyone can sign Terms that name Ben's invoice, so that rule let a stranger spoil every order's answer with one act. As taken, a stranger can still raise the doubt, with a rate and an order of its own, if it holds the receipt: stated cost. A third reading takes that away: only orders of one service clash, since it is the service that would keep its word twice; two services that both claim one payment would then each be met, and only "that the service paid: not shown" would warn.
- **F24. A Statement within each hop** (C10). Taken: an order reads its own Statements alone, so a receipt between two hops is named twice, once within each. The other reading: one Statement brings its receipt before every agreement it bears on; the row says "the receipts Statements name" and not within which Terms. A finding for the MOR lead.
- **F25. The parameters' form** (part 4). Taken: one map, eight keys, an order naming its two acts by act id. The other readings: a position in `relies_on` in place of an act id, shorter, though a set is sorted by its bytes and a client writes it last; or two cMIPs, one for each form.
- **F26. The service's own receipt** (C8). Its payment's receipt is signed by neither side of Ben's invoice. The MOR lead's list leans to say that such a receipt "counts toward nothing" (its item B6): that would take from a conversion service the one receipt it can always make, whenever Ben brings none. *Lean:* the sentence stops at what it settles and what route it carries; what it counts for under an agreement is Agreements', as the list's item R2 says of a payee's receipt. A finding for the MOR lead.
- **F27. An invoice that is not the order's** (C6). Taken: it does not count, and is named; this cMIP gives no word of the invoice itself, which names no cMIP. Draft 2 said not valid of it. Where several invoices fit, each is the hop's (case C94); the other reading asks each apart, and leaves an order paid once with an invoice not paid.
- **F28. An order that names the wrong kind of act** (C1). Taken: not valid. Draft 2 said shown, "not this cMIP"; but the order is this cMIP's, whatever it names.
- **F29. Points, and how far the record is read** (C8). Task 21's row names "the record the Terms name, through task 11" among what it accepts; task 18's row does not, though a body's cMIP is asked for answers "as anchored". *Lean:* the same words in task 18's row. A finding for the MOR lead.
- **F30. `authors` where the service is an agreement.** The field is required and may name only parties named as signers; under `for` the author is the agreement (Agreements, 5.2.1, 5.12.1). Taken: the delegate, a signer party, is named there. *Lean:* the field absent where the Terms carry `for`. A finding for the MOR lead.
- **F31. M1's comparison, for an agreement as service.** Money's §8 gives three phrases: a signer the Terms name, the agreement's own pointer, or `neither`. An agreement's order is made for it, and names it only in `for`, so its own invoice reads `neither`, which warns a payer of nothing wrong. *Lean:* a fourth phrase, for the agreement the Terms are made for. A finding for the MOR lead.

**What left since draft 2**, by name, one line each:

- *task 7*, and its question: the pin gives no such number; this cMIP is a body's, task 18 (part 3);
- *K1's stand-in*, with K5 and K7 as names: tasks 18, 22 and 23;
- *"in blocks"*, of a deadline: DubPay's re-read's word, never draft 2's, which had no deadline: now a count of points of the record the Terms name (C8);
- *the claim*, Money's old word, in the table of what draft 14 left and in the suite's rows: the payer's receipt;
- *"paid in" and "onward paid"*, as answers, with *"onward not paid"*, *"not paid in"*, *"pending"* and *"unknown"*: the two obligations, met or not met, and unchecked with the Module's word;
- *"valid, as shown"* of a price and of a route: shown, and met;
- *an invoice "not valid under this cMIP"*: not the order's (C6);
- *a refund route "as named by its signer"*: the payer's or not, by the invoice (C11);
- *the table of what it inherits from Money's draft 14*: the pin is the ground, and no rule of that draft stands under a sentence here;
- *D4, the fee line, and the lines marked "header to add"*: M1, M3, D3 and D5 as pinned (part 9);
- *the old numbers*: every rule of Money's drafts 14 and 15 and every section of Agreements' draft 26. None is cited here.

**Two lines moved on MOR's main after the pin**, both by the MOR lead, both mechanical: Agreements, task 18's row, whose pin reads "the payer is the identity the invoice names in `to`" and main "the payer is the identity, or the agreement by its root, that the invoice names in `payer`" (21b5e29a), followed here since this is that task's cMIP; and Money, §3, the `rail` line, whose pin reads "A list of `rails`, or of a vault's entries, with an entry twice is outside the format: not a Money act." and main "A list of `rails` with an entry twice is outside the format: not a Money act; of a vault's entries, Outside a declaration's form, above." (f5858da0). Nothing here turns on the second.
