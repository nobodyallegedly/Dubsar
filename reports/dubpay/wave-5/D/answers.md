# Conversion by stated rate: DubPay's answers to the stranger's read

*DubPay session W5-D2, 30 November 2026. A record of work and DubPay's proposal; nothing here is decided. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP". `docs/dubs/common.md`, "Final": "A Dub's text is final only after a session that has not seen the Dub's reasoning has read it against its vectors and the acts, and every disagreement is answered in writing." Licence: CC BY 4.0.*

*Answering: `reports/dubpay/wave-5/D-check/findings.md` and `report.md` at Dubsar a35f6b4 (branch `claude/dubpay-w5-d-check`, unchanged here). Draft 1: `conversion-cmip.md`, `vectors.json`, `stand-ins/`, `tools/dubpay/wave-5/conversion/check.mjs` at 4dc6f97, unchanged. Draft 2: `conversion-draft-2.md`, `vectors-draft-2.json`, `stand-ins-draft-2/`, `tools/dubpay/wave-5/conversion/check-draft-2.mjs`. Ground read for this answer: MOR at the commits `PINS.md` names (Money draft 15 at d0f77ae1 and Agreements draft 26 at 6b058a9a, SHA-256 both equal to `PINS.md`, COUNTED by `sha256sum`; the header draft 1 at 96bd525e; draft 14 at 13f924bb, SHA-256 `92910791…b2a6`, the same bytes on MOR main at 9ceb53b3, COUNTED); MOR main at 9ceb53b3 for `docs/lead/principles.md`, `docs/lead/what-stands-now.md`, `docs/lead/notes/inbound/2026-11-29/dubpay-report.md` (sections 9 and 10) and the MOR lead's answers of MOR pull request 513 (`docs/lead/notes/2026-11-30-answers-mo1.md`, merged at 7eb7bfa5); Dubsar main for `docs/dubs/common.md`, `cmip-form.md`, `dubpay.md`; DubPay's plan, Dubsar PR 18 at 89da87a. Marks: TRACED, COUNTED, INFERRED. Used is not checked.*

## In short

All fifteen findings are accepted: thirteen whole, two in part (3 and 8). None is refused. One finding (6) and parts of two others (1, 3) need the MOR lead; draft 2 says what it does meanwhile. The four places where the stranger differs from draft 1's report: draft 2 takes the stranger's reading in each.

| # | Severity (the stranger's) | Answer | Where in draft 2 |
| --- | --- | --- | --- |
| 1 | breaks | accepted | C8, C13, part 7 tables, F11; C41, C42 |
| 2 | misleads | accepted | part 3; S-C2 |
| 3 | misleads | accepted in part | part 3, C2; S-C2; F12 |
| 4 | misleads | accepted | C1; C44 to C47 |
| 5 | misleads | accepted | C9; C48 |
| 6 | misleads | accepted; the core part to the MOR lead | C11; C49; F13 |
| 7 | misleads | accepted | C11; every failing case |
| 8 | misleads | accepted in part | part 11; the checker; C39, C50 to C53 |
| 9 | misleads | accepted | C12 |
| 10 | wording | accepted | C4; C40 |
| 11 | wording | accepted | part 9 |
| 12 | wording | accepted | header note; part 12 |
| 13 | wording | accepted | F9; S-C3 |
| 14 | misleads | accepted | F11, F12, F13 |
| 15 | wording | accepted | part 3 |

## The findings, one by one

### 1. One onward invoice "forwarded" for several orders, and by anyone (breaks): accepted

The stranger is right on both halves, and it is a break. Draft 1's C8 answered "forwarded" on any receipt answering the onward invoice, while its part 7 table said it carried draft 14 rule 24. Rule 24 says "each hop is paid by the previous hop's payee to the forward's next payee" (TRACED, `spec/MIR-money-draft-14.md` at 13f924bb). Draft 15 cannot carry it: its receipt keeps no payer (draft 15 rule 12; companion 2.3, "Receipt 2, payer | deleted (rule 12)", TRACED), and its "one payment, one count" (rule 11) reads within one invoice. The MOR lead's answer 4 in MOR PR 513 ("one receipt answers one invoice") does not reach two orders either (TRACED).

**What changed.** Draft 2 takes both of the stranger's options (a) and (b):

- **(b) The answer says what the bytes show.** "Forwarded" is now **onward paid**, and every such answer carries "who paid: not shown" (C8). The service's-word table gains the row "that it, and not another, paid the onward invoice". The plain words say it first. Draft 14 rule 24's "paid by the previous hop's payee" has its own row in the inherited table: **not carried**, and why.
- **(a) A new rule, C13: one onward invoice, one order.** Where the onward invoice is paid and another order held names it too, the answer is **shown**, naming every such order, and "onward paid" for none. It is "as shown": an order not held may name it too. Draft 2 does not try to say which order came first: nothing in the bytes orders two orders, and there is no clock (S-C5).
- **Vectors:** C41 (two orders of svc, for Ana and for Carl, name Ben's one invoice: shown, naming both); C42 (Ana paid Ben's invoice herself and svc paid nothing: "onward paid", who paid not shown). C10 (the final payee brought the receipt in) stays, with the new answer.
- **Option (c)** (read the payer where the onward rail binds it) is not taken: draft 15 gives no field a verifier could read it from. It is the lean of F11, for the MOR lead.
- **Part 13:** F11, "Draft 15 lost draft 14's 'paid by the previous hop's payee'", the stranger's wording. Question 2 for the MOR lead.

### 2. The socket's label names an exception this cMIP does not use (misleads): accepted

TRACED to MOR's `dubpay-report.md`, section 10: exception (b) is "Payment cMIPs stay in K1's parameters … limited to payment-side cMIPs in K1's parameters". This cMIP is not in K1's parameters: it is the cMIP in K1's socket of the service's own Terms. Answer 2 ("parameters name no cMIP, only services", section 9) is not touched. The stranger is also right that DubPay's plan (Dubsar PR 18, `reports/dubpay/plans/money-15-cmips.md`, line 35 at 89da87a) says "K1's stand-in exception (b) ends", with no restriction to "the payment-side cMIPs that Money names", as draft 1's S-C2 put it (TRACED). And on rule 6: it ends the naming of the payment cMIP (task 6) in "the Terms an invoice serves" and says nothing of task 7 (TRACED, draft 15 rule 6).

**What changed.** Part 3 now says: this cMIP is the cMIP in the body socket (K1) of the service's own Terms; answer 2 is not touched; no exception is used or needed. "Under the payment-side exception" is gone from the text and from the new S-C2 (`stand-ins-draft-2/S-C2-socket.md`), which says what the exception is and why it does not reach this cMIP. Task 7's own socket is question 1 for the MOR lead. The nearest ground is named, labelled as about the split, not task 7: the MOR lead's answer in PR 513, "the split cMIP plugs into K1, the words' task".

### 3. K1's own question unanswered, and K1 asked a Money question (misleads): accepted in part

**Accepted:** K1's question was not answered. Draft 2's part 3 answers it, in K1's own terms: K1 produces "a reading for people, and any parts for machines that other cMIPs and these grammar rules read" (Agreements draft 26 §6, TRACED). This cMIP's answer: the words are for people; the parameters are the part for machines; it reads only the parameters, and a client shows the words beside them. Where the words say what the parameters do not, the answer rests on the parameters and the words stand beside, for the person. C2 now requires the Terms to name their words, a Text act, in `body` (§5.2.2), and leaves whether that act is held and is a Text act to §5.2.2, answered beside. The vectors already carried `words`; now the text says so.

**Accepted:** that valid / not valid of an order under K1 is a Money check that §3.6 does not list for K1 ("whether what a filling gave still applies (K1)", TRACED). It is now named as a stand-in (S-C2), as friction F12, and as part of question 1 for the MOR lead.

**Not accepted, in part, and why:** the stranger's sample answer, "where they differ, the parameters decide and the words are shown beside", is taken, but not as a rule the checker decides. No machine reads the words (§3.1, **The words**: "The grammar does not read them; the body's cMIP does"; this cMIP reads only the parameters), so no vector can hold a difference between them. Draft 2 says so and gives no case for it, rather than a case no mutant can move (INFERRED). Nor does draft 2 drop valid / not valid of an order: without it, an order asking more than its rate (C25) would read as "onward paid". It stays, labelled, until the MOR lead answers.

### 4. An act not held becomes a "no", or "not this cMIP" (misleads): accepted

TRACED to Agreements §3.6: "A missing act never becomes a yes, and never a no"; **unchecked** where the verifier lacks "an act named in a field that it does not hold". Draft 1's checker answered the three cases as the stranger says (TRACED to `check.mjs` at 4dc6f97).

**What changed.** C1, "Who is asked, and what is held": an act named and not held (the Terms an invoice serves, the rate an order or a price question names, the onward invoice) is answered **unchecked**, naming that act; never "not this cMIP", "shown" or "not valid". Four vectors, one per place: C44 (price, rate not held), C45 (the Terms an invoice serves), C46 (the onward invoice), C47 (the rate an order names). The checker's C1 mutant "missing-is-no" is draft 1's reading, and moves all four (COUNTED).

### 5. The rail's "unknown" and "invalid" not named (misleads): accepted

TRACED to Money rule 9: four words. Draft 1's checker read unknown as no payment (TRACED); the stranger's count, 0 unknown among the rail answers, holds for draft 1.

**What changed.** C9, now "The rail's other words": **unknown** is answered **unknown**, naming the receipt, never "not paid in" or "onward not paid"; **invalid** counts for nothing, with rule 9's own sentence quoted; where several receipts answer one invoice and none is paid, pending is named before unknown (DubPay's choice, INFERRED). Vector C48 (the onward receipt's answer is unknown). Mutant "unknown-as-none" is draft 1's reading. S-C6 now names the cases of all four words.

### 6. "Not the service" read as "the payer" for the refund route (misleads): accepted; the core part goes to the MOR lead

TRACED: Money rule 16 counts a refund route "in a receipt the payer brings in"; rule 12's stated cost: "anyone holding a push rail's public proof can bring it in as a receipt"; draft 15 has no payer field. Draft 1's C11 showed a route from any receipt whose signer was not the service, as if that signer were the payer.

**What changed.** C11: the refund route is shown "as named by the receipt's signer", with that signer, and "that its signer is the payer is not shown (Money rule 16)". A route in a receipt the service brought in still counts for nothing (C17). Vector C49: eve, a third party, brings in the payment in's proof with her own route; it is shown as eve's naming, never as the payer's. Mutant "route-is-payers" is draft 1's reading and moves C16 and C49 (COUNTED).

**For the MOR lead:** whether rule 16's "the payer" can be read from bytes at all is the core's, not this cMIP's: F13, question 3. Meanwhile, draft 2 shows what the bytes show and no more.

### 7. Failures do not name the order (misleads): accepted

TRACED: draft 14 rule 28, "the receipts and claims name the exact hop and agreement that failed"; draft 1's C18 named no order.

**What changed.** C11: every failure names the hop, the service, **the order**, the act and the rule; every failing case's expected answer now carries `order` (C18: TC). Part 12, step 2.4b, now matches what C18 shows. How strictly the naming is decided is part 11's: see finding 8.

### 8. "Each case decides its rule" weaker than part 11 says (misleads): accepted in part

**Accepted:** the stranger's count and third flip hold for draft 1 (C11 moved 22 cases, C3 24; renaming C25 to C11 and C10 to C3 passed). The fee-on-price reading is real: C01 and C09 give the same answer under it, which the checker confirms (COUNTED: in draft 2's run, C01's moving mutants are floor-base, floor-fee, no-fixed and fee-on-onward, not fee-on-price).

**What changed.**

- **A strict checker** (`check-draft-2.mjs`): a case matches only where its named rule moves it **and no other rule does**, unless the case declares the other rule and the text's table "Cases two rules decide together" (part 11) has a row for it, naming the named rule first, with the reason. The checker reads that table from the text. A mutant that moves no case, or a rule no case is named for, fails the run.
- **Mutants made local**, so that "decides" means something: C11's naming mutant that dropped every name (it moved every failure) is replaced by two that tell hops apart; the route cases read a whole rate with no fee, so C3 does not move them; the onward receipts on two-hop routes are the service's own, so C8's "signer-service" does not move them. Each change is said in part 11. Three cases are decided by two rules together, each with its reason: C35, C36 (C10 and C11), C43 (C10 and C3).
- **C3 gains "fee-on-price"** and a case it moves, C39 (999,999 cents: 2,984,858 sat on the base, 2,984,933 on the price, COUNTED).
- **C12's other rows** get cases: C50 to C53.
- The stranger's third flip now fails (COUNTED, report).

**Not accepted, in part, and why:** the stranger's fix asks part 11 to say "a mutant of that rule moves it, not that only that rule does". Draft 2 goes the other way, as the session's task asks: only that rule does, or the text says why two do. And C12's cases still check a table against itself; draft 2 says so plainly (part 11) rather than drop them, since `cmip-form.md` part 11 asks "at least one case for every rule".

### 9. C12 is a client duty, not a verifier's rule (misleads): accepted

TRACED: Money draft 15, "How to read this MIR": "*Client conformance* marks a duty of clients the bytes cannot check". Invoices and receipts are "visible to whom their signer gives them".

**What changed.** C12 is marked *Client conformance*; "MUST be shown" is now "shown to", in a table a client follows. The onward receipt's row reads "the onward receipt the service signed, once signed; one another signed, only where its signer gave it to the service". The disclosure answers carry `conformance: client`.

### 10. A price asked in another unit (wording): accepted

**What changed.** C4 is now "The range, and the unit": an onward amount not in `to`'s unit has no price, **shown**, naming C4. Vector C40; mutant "unit-unchecked".

### 11. Part 9, the header lines (wording): accepted

TRACED to the header draft 1: D3 shows "every task it declares, not only the one it is named for"; M1's sources are draft 14's fields; C4 `text` is "always". **What changed.** Part 9: D3 shows `Money 7` and, while in K1's socket, `Agreements K1`; M1 on the hop's invoice from draft 15's `payee` is "header to add"; C4 `text` on the Terms. One correction to the finding: draft 15's companion 3.1 marks "header to add" for `serves` as an invoice's route and for M1 from `paid`, but shows M1 on an invoice without marking it (TRACED, companion 3.1); draft 2 says so, and reads the C4 line on the hop's invoice as the companion gives it.

### 12. Pins: the suite and draft 14 (wording): accepted

COUNTED: draft 14's SHA-256 is the same at 13f924bb and on MOR main. **What changed.** Draft 2 cites draft 14 at 13f924bb, naming the equal SHA-256. Part 12 says `PINS.md` names no suite, and that v38 is read as draft 1 read it, not pinned.

### 13. F9 overstates the friction (wording): accepted

TRACED to draft 26 5.4.1: the default completes Terms on "an assent to them in the name of every party they name as a signer, the Terms act itself being its signer's"; a role is not named as a signer. **What changed.** F9 is rewritten: the order is complete by default on the service's own act; the friction is the open payer spot, which anyone may try to fill (§5.10), and whose open obligation keeps the agreement from dissolving (what stands now, "Dissolved or not dissolved", MOR 9ceb53b3). S-C3 says how far the spot reaches, with a lean for its K5 cMIP.

### 14. Part 13 misses three frictions (misleads): accepted

**What changed.** F11 (draft 15 lost "paid by the previous hop's payee"), F12 (K1 asked a Money task's question), F13 (rule 16's payer unreadable from bytes), each with a lean, INFERRED.

### 15. Part 3 restates a stand-in's content (wording): accepted

**What changed.** Part 3 names `S-C2-socket.md` and says what the placement is in one sentence; the label lives in the stand-in's file.

## Where the stranger and draft 1's report differ

| The stranger's report, "Where I differ" | Draft 2 takes | Why |
| --- | --- | --- |
| 1. The socket: "under the payment-side exception" is wrong | the stranger's | Exception (b) is for cMIPs in K1's parameters; this one is K1's socket's own (finding 2, TRACED) |
| 2. "Forwarded, whoever brought it in": a break, not a choice | the stranger's | Draft 1's text said it carried draft 14 rule 24, whose "paid by the previous hop's payee" draft 15 cannot read; a choice that contradicts what the text says it carries is a break (finding 1) |
| 3. The named-rule flip: a rename to another deciding rule passes | the stranger's | Counted on draft 1; draft 2's strict checker fails it (finding 8; report) |
| 4. Suite step 2.4b: C18 names no order | the stranger's | TRACED to draft 1's vectors; C11 and C18 now name it (finding 7) |

## The stranger's questions

- **To the MOR lead, 1 (rule 16's payer)**, **2 ("paid by the previous hop's payee")** and **3 (K1 asked a Money question)**: carried into draft 2's report, merged with draft 1's where they overlap (report, "Questions for the MOR lead").
- **To the Dubsar Suite lead** ("DubPay's plan says exception (b) has ended; S-C2 still cites it. Which stands?"): draft 2 no longer rests on the exception at all, so for this cMIP the question falls away. Whether the plan's line stands for A to F is theirs; it is named in the report as a note, not a question.
