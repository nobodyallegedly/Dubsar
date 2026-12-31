# Conversion by stated rate, draft 3: the session's report

*DubPay, wave 1 I, 31 December 2026, for DubPay's reread and the lead's. Nothing here is decided. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Marks: TRACED, the words of the pin or of the payment cMIP's draft 1 give it; COUNTED, by a script that can be rerun; INFERRED, this session's. Chapter and rule numbers are the pin's; C1 to C13, F and part numbers are draft 3's; a case is always called a case. Texts CC BY 4.0; the two checkers MIT or Apache 2.0.*

**In short.** Draft 2's conversion stands on the new core. Of its 53 cases, 40 give the same answer, 9 the same in another word, 3 differ only in what is shown beside, and 1 changed: case C11, a receipt that states another amount than its payment moved, which the core now throws out (COUNTED). The place draft 2 had to borrow is now its own: it is the cMIP that reads the service's own Terms, and it answers what that place asks, which obligations an order holds and whether each is met. Two things follow from the place, and they matter most. A payment counts under an order only once a signed Statement within the order names its receipt, and no kind of Statement exists yet by which the service can do that. And since the core lets no agreement end while an obligation is not met, an order that failed, was refunded, or was never taken up stays open for ever, unless DubLaw reads its obligations otherwise.

## 1. Read these first: rules the new place changed

The prompt's items 2 to 4 ask for the place, its needs and the two obligations. The placing also changed what follows. Each is written at its least and marked in the text, its other reading in part 13.

| Rule | Draft 2 | Draft 3 | Why the place asks it |
| --- | --- | --- | --- |
| C11, a refund | nothing said of an order paid back | the refund meets neither obligation: the order stays not met, the refund shown beside (case C71; F22) | met or not met must be said of each obligation, and an agreement with one not met cannot end (Agreements, 5.4.3) |
| C7 and C8, when an obligation opens | not asked | the payer's stands from the order's signing, the service's opens once the payer's is met (cases C83, C107; F20) | the same: an order nobody takes up cannot end |
| C13, one payment, two orders | any other order held that named the same invoice kept the payment from counting | only one within which a Statement names the same payment does (cases C41, C77, C98; F23) | receipts are now read through Statements; and by draft 2's rule a stranger could spoil anyone's order with one signed act |
| C5, an order that breaks its own rate | not valid | not valid, and its obligations are "none" (cases C25 to C28, C105; F14) | the row asks for the obligations in every case; so a service is held to nothing by an order it priced wrong |
| C2, what an order lacks | not asked; a rate outside the form was shown | invalid, both (cases C03 to C05, C69, C80, C81; F15) | Agreements, 5.9.4; for `amount` and `relies_on`, INFERRED |
| C6, an invoice that is not the order's | not valid under this cMIP | not the order's: it stays Money's invoice, and its payment meets nothing here (cases C29, C30; F27) | an invoice names no cMIP in a socket, so none of this one's rules makes it not valid |
| C1, the wrong kind of act; another cMIP's Terms | shown | not valid; unchecked (cases C31, C32, C103; F28) | for the second, Agreements, 5.1.2; the first INFERRED |
| C10, a Statement within each hop | one receipt read by both hops | the receipt between two hops is named twice, once within each order (cases C34, C79; F24) | this task is given the receipts Statements name, and the row does not say within which Terms |

## 2. The ground, checked (COUNTED)

- **The pin.** MOR main `dcde58a7`, `docs/mir/next/MIR.md`, sha256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, 1,946 lines. A draft, not a frozen core.
- **After the pin.** MOR main at `51cb6b58` differs from it in two lines and no more, both the MOR lead's, both of 30 December: Agreements, task 18's row (`21b5e29a`, 15:07), read as main has it, since it is this cMIP's own row and Money, §2 and rule 12, already say the same in the pin; and Money, §3, the `rail` line (`f5858da0`, 15:14), on which nothing here turns. Both are quoted at the end of part 13.
- **The payment cMIP's draft 1**, Dubsar main `dafd075`: its files are the same at this branch's base, `02559be`.
- **Beside them, not grounds:** routing's draft 3, merged since on Dubsar's main (`c810900`, pull request 119), and the anchoring cMIP's draft 1.
- **The freeze suite v38**, MOR `c894ab4c`, sha256 `18d5f16bb4e44bbcf82f0219a41f86afbf0a6703dcd37539cccd11e99123517d`, 541 lines.

## 3. What was placed, by item of the prompt

| Item | What changed in the words | What did not | Label |
| --- | --- | --- | --- |
| 1. Title, ground, warning | the ground line; the core's own line on Agreements stands beside his two | his words, exact, with the wish draft 2 opened under | TRACED |
| 2. The task | task 18, `[18]` in field 2 and no other; its question and what it produces quoted whole (parts 3 and 5). F1 and F12 fall with S-C2 | the words are for people, the parameters for machines | TRACED; the two uses DubPay's ground, to check |
| 3. Needs | field 14 is absent, since no field is needed in every case. An order needs `amount`, both acts its parameters name in `relies_on`, and `anchoring` where it states a deadline: said in part 6, read in C2. A rate statement needs nothing | | TRACED to field 14's words; the list INFERRED |
| 4. The obligations | the payer's and the service's, met or not met, only through a Statement's `settlement`; as shown, or as anchored; unchecked, disputed and not shown as the core gives them (C7, C8, C9) | one receipt, no sum; the conditions a receipt meets | TRACED; one word out of several INFERRED (F19) |
| 5. Names, numbers | `payer`, `for`, the payer's receipt; tasks 11, 18, 22 and 23; every rule re-found by its words, and what has no counterpart named in part 13, "What left"; types, kinds and fields written once, in part 3 | the parameter names | TRACED |
| 6. The price | the order's `amount` is the price. This cMIP does not wait for the invoice end, and states what that costs (C7; case C63) | the rounding, the fee and the range (C3, C4) | DubPay's ground, to check |
| 7. The unit | units compared as act ids; a vault entry of another unit, not valid (cases C40, C61, C62) | nothing converted but by the service, at its rate | TRACED |
| 8. The payer | read from the hop invoice's `payer`, an identity or an agreement (C6, C11; cases C16, C95, C96); the payer's place in an order is a role with a spot | | TRACED |
| 9. The hop's invoice | its `payee` is the order's maker, the agreement where the service is one (cases C72, C74); its route to a text is the order it serves | the service's own, for exactly the price | TRACED for the amount |
| 10. The deadline | `within`, a count of points of the record from the order's own anchoring; met in time or late, not met with the deadline passed or not (C8; cases C65 to C70, C89) | an order without one has none, the cost stated | DubPay's ground, to check; what stands beside, INFERRED |
| 11. The refund | in the shape of Money, rule 16, shown beside; its bound is the payer's routing cMIP's, named (C11) | no refund is promised | TRACED; that it meets nothing, INFERRED |
| 12. Several hops | each hop its own Terms, its own obligations, its own Statements (C10); one payment, one order (C13). That this task may ask of another agreement's ending is quoted, and not used | the first hop that fails is named | DubPay's ground, to check |
| 13. `paid` | its three cases, positions from 0; the Module's answer in the payment cMIP's shape; Money's rule 5(a) read by the checker, (b) and (c) by hand | | TRACED |
| 14. Form and keys | one map, keys 0 to 4 and 5 to 7 (part 4) | what each parameter means | the encoding TRACED, the keys INFERRED |
| 15. The forward | the order's `relies_on` names the invoice paid on, and the parameters say which it is | no field of the core carries it: a finding (§7, 3) | INFERRED |
| 16. The rest | the Statements join what is disclosed (C12); M1 to M4, D3 and D5 as pinned, no line added (part 9); the frame's §6 list, item by item (part 8); fourteen suite rows (part 12): six pass, two pass in half, two fail as written, four do not fit | who is shown what | TRACED; the suite INFERRED, by reading |

## 4. The checkers (COUNTED)

From a fresh copy of the branch's files:

```
node tools/dubpay/wave-5/conversion/check-draft-3.mjs
109 cases, 109 match
88 mutants over 13 rules

node tools/dubpay/wave-5/conversion/check-citations.mjs <the MIR at the pin>
300 distinct citations, 300 found
```

The first exits 1 under each of the 88 mutants run alone. It checks that the text and its vectors agree, and is no verifier of the core. The second checks that what is cited exists, not what is said of it; it also holds the vectors' names and numbers against the pin's own tables and encoding (49 of 49). With `--quotes` it looks up every quotation of three words or more; the few it does not find are this text's own words, or stand in MOR's notes, and were read by eye.

**The vectors.** Draft 2's 53 cases kept by id, none fallen; 56 new. The 87 receipts of draft 2 state `paid` by its first case, and new cases use the other two; the 40 invoices that named Ana in `to` name her in `payer`; every invoice and pointer reaches a text. Every rule has a case, and every case names a rule. Ten cases turn on a stand-in and nineteen on a reading no text gives, and each says so; every case with an order also takes the payer's spot and the service's kind of Statement as given (S-C3, S-C9).

## 5. Stand-ins

- **Fallen (5):** S-C1, S-C2, S-C4, S-C6, S-C8. Each says in its first line what answered it. S-C4 falls rather than narrows: its keys are this cMIP's own form.
- **Narrowed (3):** **S-C3**, to the spot's cMIP; **S-C5**, to the anchoring cMIP's answers, by hand, and where a deadline may start; **S-C7**, to Money's rule 5(b) and (c), by hand, the third as routing's draft 3, R11, answers it.
- **Standing (1), new:** **S-C9**, the kind of the Statement by which the service names a receipt.

## 6. Findings for the payment cMIP's draft 2

1. **A receipt signed by neither side is this service's everyday receipt** (the payment cMIP, rule 14, near its end). Ben's invoice names Ana or no one, so the conversion service, which pays it, is a third party every time. Rule 14 says of such a receipt that it shows the money arrived and decides nothing of the purpose. That is enough here where the rail's proof binds the purpose (case C63), and not where it does not (case C88). *Lean:* keep the rule, and add that what such a receipt counts for under an agreement is its body's cMIP's answer. INFERRED.
2. **A payee's receipt alone, on a rail that binds no purpose** (the payment cMIP, rule 13, its last sentence). "Where only one receipt is held, it stands alone" is backed there by Money's line on the payer's receipt. Of a payment answering an invoice addressed to no one on such a rail, Money, rule 11, states as its cost that it shows that money arrived and not what it was for. Case C76 follows Money: not shown. *Lean:* rule 13 says that one receipt stands alone for the money, and for the purpose only where the proof binds it or the invoice names a payer. TRACED to Money.
3. **The order of a payment against a later pointer** (the payment cMIP, rule 4(j)). Routing's report found that a Module's answer has no place for it; the same holds here (case C87), with the same lean.

## 7. Findings for the MOR lead

All INFERRED, the words quoted TRACED. "The list" is `docs/lead/notes/2026-12-31-money-second-coffee.md` at MOR main; a finding that joins an item of it says only what the item does not.

1. **May a body's cMIP read a receipt that no Statement names?** (Agreements, 5.8.2, 5.10.1 and task 18's row; Money, rule 13.) In plain words: Ana has paid the service's invoice and holds the proof. Is that enough, or must she also sign that this payment is for this order? The row gives this task Money's answers "on the receipts Statements name in `settlement`". Yet 5.8.2 ends: "A payment is tied to an agreement by knots alone: the receipt names the invoice in `answers`, the invoice names the act of this part in `serves`, and that act names its Terms", which needs no Statement. For the onward payment there is no other way, since Ben's invoice does not serve the order. Taken: it must be named (C7; cases C57, C58). *Lean:* the row stands, one way for both obligations, and 5.8.2 gains a clause: so tied, a payment counts toward an obligation once a Statement names its receipt. F17.
2. **A receipt signed by neither side** (Money, rule 11; joins item B6). B6 leans to say that such a receipt "counts toward nothing". That would take from a conversion service the one receipt it can always make, whenever Ben brings in none. *Lean:* the sentence stops at what it settles and what route it carries; what it counts for under an agreement is Agreements', as item R2 says of a payee's receipt. F26.
3. **The forward has no field** (Money, §2; joins item C9). No field says that a payment was made onward for another. It can be built without one: the order names the invoice it pays on, and a Statement names the receipt. Money, §2, still names "the previous hop" among what a rail's proof may bind, and no rule reads it. *Lean:* no new field; the mend that item gives; and a clause in 5.8.2, that a payment made onward is tied by the Statement that names it. F2, F3.
4. **What task 18's row does not give it** (Agreements, §5). It asks for met or not met "as anchored where the Terms name a record", and hands this task nothing of the record, where task 21's row names "the record the Terms name, through task 11". A deadline also needs how far the record was read, which no row gives (the anchoring cMIP, part 13, asks the same). *Lean:* the same words in task 18's row, the reach with them. F29.
5. **Whose Statements** (the same row). Of a payment between two hops, one order's payment on is the next one's payment in. The words "the receipts Statements name" do not say within which Terms. Taken: each order reads its own (C10; case C79). *Lean:* the row adds: made within these Terms. F24.
6. **What a body's cMIP may say of the act that names it** (the frame, §5; Development, rule 7). The frame counts "the rules of the cMIP each of its sockets names" among the checks of valid. The row asks this task for no such answer, and "a cMIP's answer to a question the core did not put is no answer of the core". Taken: an order that breaks its own rate is not valid, and holds no obligation (C5). *Lean:* the frame's line decides, and the row says so in one clause. F14.
7. **`authors`, where an agreement makes the Terms** (Agreements, §3, 5.2.1 and 5.12.1). The field is required, and may name only parties named as signers; under `for` the author is the agreement. An agreement's order whose one other party is a role has then nobody to put there. Taken: its delegate, named as a signer party (cases C72 to C74, C86). *Lean:* the field is left out where the Terms carry `for`. F30.
8. **M1's third phrase** (Money, §8). An agreement's own invoice for its own order reads `neither`, though nothing is wrong: its order names it only in `for`. *Lean:* a fourth phrase, for the agreement the Terms are made for. F31.
9. **Two live cases for the list.** For B1: a service that pays an entry of its own and names Ben's invoice as answered; nothing in the pin refuses that receipt, and C7 does (case C101). For B8: a pending payment whose receipt also names a position its list does not have; what fails for certain decides (C9; case C109).

## 8. Findings for DubLaw

DubPay reads Agreements here and does not write it. What needs your eye first is §1, above all its first two rows. Then:

1. **How a failed order ends** (C11; F22). By Agreements, 5.4.3, an order the service never paid on stays open for ever, and so does one it refunded whole. That guards Ana against a service that walks away, and leaves every honest refund open. The other reading: the service's obligation is to pay on, or to pay back whole. *Lean:* the other, written as a term the order states, in a next draft, once you have read it.
2. **When an obligation opens, and to whom it is owed** (C7, C8; F20). The other reading is Agreements, 5.11.5's: the payer's opens when somebody fills the role, and an order nobody takes up holds none and can end. Nor is it said to whom the service owes where Ana paid and filled nothing: an obligation is owed "to a party or to a filling" (Agreements, §2). *Lean:* the other, once the spot's cMIP exists.
3. **The Statement that names a receipt** (C7; F16; S-C9). The payer has its assent. The service "signs no second assent" (Agreements, 5.2.1), and no kind exists for what it must say. Your leg report is the nearest. *Lean:* one small kind that says nothing but its `settlement`, open to anyone, the final payee among them (case C106).
4. **The payer's spot** (F9; S-C3): one filling, by the assent that names the receipt of the payment in, and then no more. Your buyer's spot, written on Agreements draft 26, is nearly it.
5. **The form of the two Terms** (parts 4 to 6). A rate statement: one party, the service, and no obligation. An order: the service and a role; `amount`, `relies_on`; no ending condition written. By default, then, "every known party" is the service alone (Agreements, 5.4.2), which ends the order by itself once nothing is unmet. Is that what an order should say?
6. **What rests on met** (C8; F11). Met says that Ben's invoice was paid, never that the service paid it. Once both obligations are met, Ana's tie to the order is at an end, and her standing to contest with it (Agreements, 5.11.5). The cost is stated in C8; whether it is one to bear is yours to say.
7. **Where a deadline starts** (F21). Your lean on the anchoring cMIP, a span from an act the parameters name, would let the service's time run from the payment in, and not from the order. *Lean:* taken here once it is taken there.
8. **An agreement as the service** (C6). Its Terms need a completion cMIP: where that socket is empty "nothing answers, and the Terms are not shown as that agreement's" (Agreements, 5.12.1). The vectors write a made-up one.
9. **One body socket, one cMIP.** An order that also splits cannot name this cMIP and the split's for the same words (part 12, line 323; `reports/dublaw/stand-ins.md`).

## 9. Questions for the Dubsar Suite lead

1. **Who reads first.** *Lean:* DubLaw reads §1 and §8 before DubPay rereads the rest, since §1's first two rows decide how every order ends.
2. **The word for what a cMIP works out:** shown here, of a price; valid in draft 2 (F5). Routing's report asked the same. *Lean:* one habit for the four finals: valid of an act or a proof, shown of what is worked out from them.
3. **Whether the deadline belongs here** or to the order's words (F21). *Lean:* here: said in words alone, no verifier can say that it passed.
4. **The suite's version** (S-A3). v38 is read as draft 2 read it, on Money's draft 14. *Lean:* one version, pinned, for the four finals.

None of these is for Nobody, allegedly.

## 10. What the split's draft 5 and custody's rewrite can take

- **The split**, a body's cMIP too: part 3 and part 5's reading of the row; part 6, for needs that depend on the parameters; C7, a receipt read only through a Statement; C9's table and its one word out of several; C13, one payment told by the rail Module's word and not by the receipt; S-C9, which it will want as well.
- **Custody:** `rule_5_by_hand`, with the three words of (b); disputed, both acts named (case C75); payments to a vault (cases C61, C62).
- **Both:** the vectors' Terms and Statements in the pinned fields; `check-citations.mjs`, which now also reads the anchoring cMIP and routing, tells cases from rules, and holds Agreements' fields by the numbers of its encoding, where its tables give only names.

## 11. Where the prompt, or draft 2, and the files differ

The files were followed each time.

1. The prompt counts 95 `to` that become `payer`. 40 are invoices'; the other 55 are the rate statement's own parameter `to`, which stays (COUNTED).
2. It names routing's draft 3 on its branch. It is on Dubsar's main since, and was read there.
3. It says that where the Terms name no record, no deadline is read. So it is for an order that states none; one that states a deadline and names no record is invalid (Agreements, 5.9.4 and 5.9.6; C2; case C69).
4. "In blocks" stands in no draft of the conversion: it is the word of DubPay's read of 29 December. Draft 2 had no deadline.
5. The words it gives to Agreements, 5.4.3, "it may ask, from the acts held, whether another agreement's ending condition is met", stand in task 18's row.

## 12. Limits

- **Used is not checked.** That the text, its vectors and its checker agree shows that they say the same thing: one session wrote all three.
- No case runs a Module, a signature, a chain, a record or a byte. What the rail Modules, the anchoring cMIP, Money's rule 5(b) and (c) and Agreements answer is written by hand, and that an assent fills the payer's role is taken as given in every case.
- The suite's verdicts are one session's reading, not a run.
- The text is long: 13 rules and 31 items of friction. If DubPay wants it shorter, the answered items of part 13 can go first.
