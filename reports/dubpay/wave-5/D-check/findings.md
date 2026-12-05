# A stranger's read of "Conversion by stated rate, draft 1": findings

*DubPay session W5-D-check, 30 November 2026. A record of work and a proposal, this session's; nothing here is decided. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Licence: CC BY 4.0.*

*Written before reading the session's `report.md`. Marks: TRACED (read at source, named), COUNTED (by a command that can be rerun, named in `report.md`), INFERRED (this session's reading). Used is not checked. Severity: **breaks** (the text gives a wrong answer, or one its sources forbid), **misleads** (a reader would build or believe the wrong thing), **wording**. The text, its vectors and its checker are not changed here; DubPay answers in writing.*

*Read: the text at Dubsar 4dc6f97 (`reports/dubpay/wave-5/D/`, `tools/dubpay/wave-5/conversion/check.mjs`); MOR Money draft 15 and companion at d0f77ae1 (SHA-256 of the MIR checked against `PINS.md`: equal), Agreements draft 26 at 6b058a9a (SHA-256 checked: equal), the header draft 1 at 96bd525e, Money draft 14 (`spec/MIR-money-draft-14.md`, the same bytes at b2f917e, 13f924bb and 16e8a6b), MOR `docs/lead/principles.md` and `docs/lead/what-stands-now.md` at 16e8a6b; Dubsar main at b9a7f6f (`docs/dubs/common.md`, `cmip-form.md`, `dubpay.md`); DubPay's plan (Dubsar PR 18, 89da87a); MOR `docs/lead/notes/inbound/2026-11-29/dubpay-report.md` at 16e8a6b, sections 9 and 10, for the MOR lead's answer 2 and the exception (b).*

## What holds (so the findings below are read in proportion)

- **The arithmetic.** Worked by hand, both roundings, all agreeing with the text and the vectors (TRACED to C3, INFERRED by hand):
  - C01: base ⌈1,001 × 297 ÷ 100⌉ = ⌈2,972.97⌉ = 2,973; fee 10 + ⌈2,973 × 5,000 ÷ 1,000,000⌉ = 10 + ⌈14.865⌉ = 25; price 2,998 sat.
  - C34, two hops: svc2 (rate 9/10, fee 5 fixed, 0 ppm): base ⌈900 × 10 ÷ 9⌉ = 1,000, price 1,005 cents; svc (rate 100/297, fee 10 and 5,000): base ⌈1,005 × 297 ÷ 100⌉ = ⌈2,984.85⌉ = 2,985, fee 10 + ⌈14.925⌉ = 25, price 3,010 sat.
  - C09: rate 3/1, ppm 10,000: base ⌈100 ÷ 3⌉ = 34, fee ⌈0.34⌉ = 1, price 35 cents. C02: rate 1/1, ppm 2,000: 250,001 + ⌈500.002⌉ = 250,502. C07: 2,970,000 + 14,850 + 10 = 2,984,860. C25: 3,000 ≠ 2,998, not valid (C5). C28: 50 < 100, not valid (C4).
  - The claim under C3 holds: with base = ⌈Y·den/num⌉, base·num/den ≥ Y, so ⌊base·num/den⌋ ≥ Y as Y is whole; and base − 1 falls short, so base is the least.
- **Against draft 15**, C7 and C8 read the amount from the rail Module's answer (rule 9, rule 11's last bullet), never add (rule 15), let excess answer nothing (rule 15), read rule 5 as given (S-C7), and add no field to any Money act. Rule 8, rule 12 and rule 15 are each named in part 8. TRACED.
- **The form.** Title, "Built on" line with both SHA-256s, the warning boxed first with draft 26 §0's line and both of his lines, task 7 and its one question quoted, parts 3 to 13 present; eight stand-ins, each in its own file, each labelled with what it waits for. TRACED.
- **Part 13, F1 to F8 and F10** are real, each found at the place named (task table; companion 2.3; draft 15's rail Module definition still lists "previous hop (2)"; rule 14 has the invoice end signed by the invoice's signer; draft 26 §3.6; draft 14 rule 27; header D4 is a cMIP's own fee; `to` and `serves`). TRACED. F9: see finding 13.

## Findings

### 1. One onward invoice can be "forwarded" for several orders, and by anyone — breaks

- **What.** Nothing stops two orders, of one service or two, naming the same onward invoice. One receipt answering that invoice then answers "forwarded" for both: the service is paid twice and pays once, and both payers' checks say forwarded. The same holds where the onward invoice was paid by someone else entirely (the final payee's own debtor, or the payer directly): C8 counts "whoever brought it in … who paid is not the question" (C10's case), so the order reads forwarded though the service passed nothing on.
- **Where.** C5 (no rule that an onward invoice serves one order), C8, C10; "In plain words" ("svc holds Ana's money only from her payment to its own onward payment"); part 8's last paragraph; the "From bytes alone" table ("the onward invoice was paid" is honest; the answer word "forwarded" says more).
- **Which rule.** Draft 14 rule 24: "each hop is paid by the previous hop's payee", and rule 12's "one payment, one count", which this cMIP says it carries (part 7, inherited table: "Rule 24, a valid route: carried"). Draft 15 rule 11, "One payment, one count", reads within one invoice and does not reach two orders. Draft 15 keeps no payer in a receipt (rule 12; companion 2.3, receipt 2 deleted), so "paid by the service" cannot be read from bytes. TRACED to both; the consequence INFERRED. No vector holds two orders naming one onward invoice (COUNTED: every route case has one order per onward invoice).
- **Fix.** Choose and state one: (a) C5: where two orders held name the same onward invoice, the later-shown one, or both where nothing orders them, is answered **shown**, naming both, never forwarded; (b) rename the answer to what the bytes show ("onward invoice paid, as shown") and add a row to the "service's word" table: "that it, and not another, paid the onward invoice"; (c) where the onward rail binds the payer, read it. Add vectors: two orders, one onward invoice; an onward invoice paid by the final payee's own debtor. Name it in part 13 as friction: draft 15 lost draft 14's "paid by the previous hop's payee".

### 2. The socket's label names an exception this cMIP does not use — misleads

- **What.** Part 3 and S-C2 place this cMIP "in the `body` socket of the service's Terms (Agreements, task K1)" and label it "an exception to the MOR lead's answer 2, payment-side only, until Money's socket is written". Answer 2 was "parameters name no cMIP, only services"; the exception (b) lets payment-side cMIPs be named *inside K1's parameters* (MOR, `docs/lead/notes/inbound/2026-11-29/dubpay-report.md`, sections 9 and 10; Dubsar `docs/dubs/dubpay.md`, section 3). This cMIP is not in K1's parameters: it *is* the cMIP in K1's socket. So answer 2 is not touched and the label is wrong.
- **And the exception is over.** DubPay's own plan (Dubsar PR 18, `reports/dubpay/plans/money-15-cmips.md`): "K1's stand-in exception (b) ends: in A to F's next pass, the payment-side cMIPs leave K1's parameters, and the payment cMIP is named by the rail Module (rule 6)." S-C2 cites the plan as saying the exception ends "for the payment-side cMIPs that Money names"; the plan does not say that.
- **Rule 6.** Draft 15 rule 6 ends the naming of *the payment cMIP* (task 6) in "the Terms an invoice serves". It says nothing of task 7. So rule 6 neither forbids nor allows this placement; it is not what ends or keeps the label. TRACED.
- **Fix.** Drop the label from part 3 and S-C2. Say plainly: this cMIP is named in K1's socket of the service's own Terms, answering task 7's question there, which no exception covers; that is finding 3, and part 13's F1.

### 3. K1's own question is left unanswered, and K1 is asked a Money question — misleads

- **What.** A cMIP in a socket "is asked each socket's question apart" (Agreements draft 26 §3.1, **cMIP**). K1's question is "What do these words say?", and it accepts "the Text act `body` names" (§6). The text never says what it reads from the words, what it answers where the words and the parameters differ, or that the rate statement and the order must name a Text act in `body` (§5.2.2; the vectors carry `"words"`, the text does not). Its **valid / not valid** of an order (C5) and of an invoice (C6) is a new kind of K1 check: §3.6 lists K1's check only as "whether what a filling gave still applies (K1)".
- **Which rule.** Agreements draft 26 §3.1, §3.6 (*A task's output*), §5.2.2, §6 (K1, trust "none: format only"); `docs/dubs/cmip-form.md` part 3: "Where no task fits, say so plainly: that is a finding, not something to work around." TRACED.
- **Fix.** Part 3: state K1's answer (for instance, "the words are for people; the parameters are what machines read; where they differ, the parameters decide and the words are shown beside"); require `body` to name a Text act; name in part 13 that K1 is used for a Money task's question, for the MOR lead.

### 4. An act not held becomes a "no", or "not this cMIP" — misleads

- **What.** The text gives no answer for an act named and not held: the Terms an invoice serves, the rate statement an order names, the onward invoice. The checker answers each: an unheld order, "shown, not this cMIP" (C1); an unheld rate, "shown" naming C1, whose text is "a rate statement made under another cMIP"; an unheld onward invoice, **not valid** naming C5.
- **Which rule.** Agreements draft 26 §3.6: "A missing act never becomes a yes, and never a no"; **unchecked** where the verifier lacks "an act named in a field that it does not hold". Money draft 15's **as shown**. TRACED. Read in the checker's `orderOf`, `hop` and price branch (TRACED to the code at 4dc6f97); no vector holds an unheld act (COUNTED by reading the 38 cases' acts against their questions: none lacks the act named).
- **Fix.** Add to C11: an act named and not held is answered **unchecked** (under the Terms socket) or **as shown**, naming the act; add one vector for each.

### 5. The rail's "unknown" and "invalid" are not named — misleads

- **What.** C7 to C9 name **valid** and **pending**. Money rule 9 gives four words. The text does not say what **unknown** or **invalid** gives; the checker reads both as "no payment", so an unknown answer becomes "not paid in, as shown" or "not forwarded, as shown". No vector has **unknown** (COUNTED: of the 53 rail answers in the vectors, 50 valid, 2 pending, 1 invalid, 0 unknown).
- **Which rule.** Money draft 15 rule 9; Agreements draft 26 §3.6 (**unchecked**). TRACED.
- **Fix.** C9: an **unknown** answer is given as **unknown**, naming the receipt, never as not paid; an **invalid** proof counts for nothing (rule 9's last sentence). One vector for unknown.

### 6. "Not the service" is read as "the payer" for the refund route — misleads

- **What.** C11 shows a refund route "where the receipt that paid in was brought in by the one who paid (its signer is not the service)". Money rule 16 counts a refund route only "in a receipt the payer brings in". Not the service is not the payer: rule 12's stated cost lets "anyone holding a push rail's public proof" bring it in, and the companion (1, "A refund route is the payer's") says on Lightning the proof's holder "could be anyone". A stranger's receipt, naming the stranger's rail, would be shown as the refund route. C16 cannot tell the two readings apart: its R1 is signed by `ana`, and no case has a third signer (TRACED to the vectors).
- **Core.** Draft 15 gives no field by which a verifier knows who paid (rule 12; receipt 2 deleted, companion 2.3), so rule 16's "the payer brings in" may not be readable from bytes at all. A question for the MOR lead (report).
- **Fix.** C11: "shown as named by the receipt's signer; Money rule 16 counts it only where that signer is the payer, which these bytes do not show". A vector with a third party's receipt.

### 7. Failures do not name the order; part 12 says they do — misleads

- **What.** C11 names "the hop …, the service that signed its order, the act where it fails, and the rule"; the order itself is not named unless it is the act that fails. Part 12, step 2.4b: "pass (C18): names the hop, service and order". C18's expected answer names `hop`, `service`, `act: IB`, `rule`: no order (TRACED to vectors.json).
- **Which rule.** Draft 14 rule 28: "the receipts and claims name the exact hop and agreement that failed", which part 7's inherited table says is "carried: C11". TRACED.
- **Fix.** C11: every failure names the order too; or part 12 says "names the hop and service, not the order".

### 8. "Each case decides its rule" is weaker than part 11 says — misleads

- **What.** The checker accepts a case where *any* mutant of its named rule moves the answer. Some mutants move almost every route case: C11 "decides" 22 cases and C3 24 (COUNTED, the checker's own "all rules that decided it" lines). Renaming C25's rule to C11 and C10's to C3 still gives 38 match, exit 0 (COUNTED, the third flip in `report.md`).
- **A case that passes with a wrong rule.** C01 and C09, named C3, both pass under a reading no mutant holds: the millionths fee taken on the *price* (fee grossed up) rather than the base. By hand: C01, p = 2,973 + 10 + ⌈0.005p⌉ gives 2,998; C09, p = 34 + ⌈0.01p⌉ gives 35: the same answers. Only C02 (named C2; gross-up gives 250,503) and C07 (named C4; 2,984,935) tell them apart. INFERRED by hand.
- **And C37, C38.** The checker's C12 is a lookup table that reads no act; four of the table's six rows (rate statement, order, hop's invoice, onward invoice) have no case (TRACED to vectors and code).
- **Fix.** Part 11 to say what "decides" means (a mutant of that rule moves it, not that only that rule does); add a C3 mutant "fee on the price" and a C3 case it moves; cases for C12's other rows.

### 9. C12 is a client duty, not a verifier's rule — misleads

- **What.** C12 says what "MUST be shown". No verifier can check it from bytes, and its answer ("must show to") is in neither source's words. Draft 15 marks such duties *Client conformance*. "The receipt of the onward payment | the payer | once held by the service": where the final payee brought it in, its visibility is "to whom their signer gives them" (draft 15, "The data each act carries"; Envelopes rules 9 and 11), so the service may hold no copy it can give.
- **Which rule.** `cmip-form.md` part 7 ("The rules a verifier applies"); Money draft 15, "How to read this MIR" (*Client conformance*). TRACED.
- **Fix.** Mark C12 *Client conformance*; say the service shows the onward receipt it signed, or the payee's where given.

### 10. A price asked in another unit: the code decides what the text does not — wording

- **What.** A price question whose onward amount is not in `to`'s unit gets "no price" naming C4 in the checker; C4's text speaks only of `min` and `max`; C3 assumes `Y` in `to`'s unit. No vector asks it (TRACED to code and vectors).
- **Fix.** One sentence in C4, and a case.

### 11. Part 9: the header lines — wording

- **What.** D3 `tasks` shows "every task it declares, not only the one it is named for" (header draft 1, D3): named in K1's socket, it shows "Agreements K1" beside "Money 7". M1 on the hop's invoice reads draft 15's `payee`, which the header draft 1 does not yet name (its M1 lists draft 14's fields): "header to add", as the companion 3.1 marks it, is missing. C4 `text` ("always") is not listed for the Terms. TRACED.
- **Fix.** Add the three.

### 12. Pins: the suite and draft 14 — wording

- **What.** `cmip-form.md` part 12 reads the suite "at the version `PINS.md` names"; `PINS.md` names none, and the text uses v38 on a MOR branch without saying so. Draft 14 is cited at b2f917e; `PINS.md` names 13f924bb for the rest of MOR. The file is the same bytes at both (COUNTED: SHA-256 9291079…b2a6 at b2f917e, 13f924bb and 16e8a6b), so nothing changes but the citation.
- **Fix.** Say `PINS.md` names no suite; cite draft 14 at 13f924bb.

### 13. F9 overstates the friction; the open spot is the real one — wording

- **What.** F9 says an order is "completed by no one but its service". Draft 26 5.4.1's default completes Terms on an assent from "every party they name as a signer", the Terms act being its signer's; a role is not named as a signer. The order is complete by default on the service's own act (TRACED). What is left is the open payer spot: anyone may try to fill it (§5.10), and an agreement with an open obligation to an unknown party does not dissolve (what stands now, "Dissolved or not dissolved", MOR 16e8a6b). INFERRED.
- **Fix.** Rewrite F9 on 5.4.1; name the open spot's reach under S-C3.

### 14. Part 13 misses three frictions — misleads

Findings 1 (draft 15 dropped "paid by the previous hop's payee"), 3 (K1 asked a Money task's question) and 6 (rule 16's payer unreadable from bytes) are each a place where the cMIP "cannot be built on its source as written" (`cmip-form.md` part 13). None is in part 13. Fix: add them, each with a lean, INFERRED.

### 15. Part 3 restates a stand-in's content — wording

Part 3 carries S-C2's whole label in bold in the text. It is named, not silently folded, but the label belongs in the file, cited by name (`common.md`, "Built on a draft"). Fix: cite S-C2 by name only.

## Count

15 findings: **1 breaks**, **9 misleads** (2, 3, 4, 5, 6, 7, 8, 9, 14), **5 wording** (10, 11, 12, 13, 15). COUNTED by this list; a count, not a check of the text.
