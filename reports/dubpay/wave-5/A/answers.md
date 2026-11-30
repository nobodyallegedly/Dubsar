# Routing by unit limits: the stranger's findings, answered

> **WARNING.** In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP". The text answered here is built on a draft (Money draft 15, under review, not LATEST), not a frozen core.

*DubPay's session W5-A2, 30 November 2026. A record of work and a proposal, DubPay's; nothing here is decided. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". `docs/dubs/common.md`, "Final": "A Dub's text is final only after a session that has not seen the Dub's reasoning has read it against its vectors and the acts, and every disagreement is answered in writing." This file is that writing. Marks: TRACED, COUNTED, INFERRED. Used is not checked. Licence: CC BY 4.0.*

**What was answered.** The stranger's `findings.md` and `report.md` (Dubsar, branch `claude/dubpay-w5-a-check` at 905eb04), sixteen findings, against draft 1 (branch `claude/dubpay-w5-a-routing-2qd1pk` at 8b512b2). The ground: Money draft 15 at d0f77ae1 and Agreements draft 26 at 6b058a9a, SHA-256 `1994a93f…4452` and `58ad8a2f…eff3`, both matching `PINS.md` (COUNTED, `sha256sum` over `git show`); the header draft 1 at 96bd525e; Identity draft 16, Money draft 14 and MOR's `docs/lead/` at MOR main 5fd9e25.

**Where each change is.** "Draft 2" is `routing-draft-2.md`; "the vectors" `vectors-draft-2.json`; "the checker" `tools/dubpay/wave-5/routing/check-draft-2.mjs`. Draft 1's files and the stranger's are unchanged. Counts are COUNTED by the checker: `node tools/dubpay/wave-5/routing/check-draft-2.mjs` gives `40 cases: 40 match, 0 mismatch`, exit 0.

**Tally.** Accepted: 13 (B1, B2, B3, M1, M2, M5, M6, M7, W1, W2, W3, W4, W5). Accepted in part: 3 (M3, M4, M8). Not accepted whole: 0; the part of M3, M4 and M8 not accepted is said under each, with why. Questions for the MOR lead go in `report-draft-2.md`, one batch; for the Dubsar Suite lead, one (M8).

---

## Breaks

### B1. An overpayment answering a small invoice lands in the flow. **Accepted.**

- *The weighing the task asked for* (INFERRED, each traced to the rule it rests on):
  - **The invoice's amount** (draft 1). Closes splitting: a payment of 90,000 answering an invoice of 150,000 is compared at 150,000. Opens B1: a payment of 150,000 answering an invoice of 5,000 is compared at 5,000 and lands in the flow. Money rule 15 lets that happen: "What a receipt moved beyond its invoice's amount answers nothing" (TRACED). An invoice is signed by its payee (Money rule 7) and is no chain-key act (Money rule 2 names only the vault and the routing declaration for the chain key: TRACED), so a phone can sign one.
  - **The amount moved, as the rail Module answers it** (Money rule 9). Closes B1, and is draft 14's rule 3 bound, on "a single payment" (TRACED, MOR main 5fd9e25, `spec/MIR-money-draft-14.md`). Reopens splitting into the flow: 90,000 under a limit of 100,000 answering an invoice of 150,000 lands in the flow. The invoice stays not settled (rule 15: one receipt, whole amount), but the money is in the flow all the same.
  - **The larger of the two.** Closes both: neither a large invoice nor a large payment reaches the flow by the other being small. Costs nothing a payer can see: both amounts are bytes the payer holds before paying (the invoice, and what it is to send).
- *Taken:* the larger, where the invoice is in the unit paid; otherwise the amount paid (W4). For a payer, the amount paid is what it is to send; for a verifier, the rail Module's answer (B2).
- *Changed:* R4 rewritten, with its reasoning in italics; part 1 ("In plain words") says it; part 8, rule 2 row; part 13, F9 and F10. Vector C29 (an overpayment: vault); C11 now on a rail both pots carry, decided by R4; C24 kept.

### B2. R11 reads the receipt's `amount` where rule 9 gives the rail Module's answer. **Accepted.**

- *Rule:* Money rule 9: the answer "states the amount the payment moved, read from the proof"; rule 11: "the amount received is the one the rail Module's answer states"; the receipt's `amount`, "how much was received", is written by its signer (TRACED). Draft 1 called the field "the rail Module's answer": wrong.
- *Changed:* R1 and R11 read the rail Module's answer, never the field; where the answer is not valid, rule 9 decides and this cMIP is not asked. Part 5, item 3. The vectors carry no proof, so a case's `rail_answers` stands for the answer, labelled stand-in S-R7 (`stand-ins/S-R7-rail-answer-in-vectors.md`); the checker refuses a receipt with no valid answer. Vector C30: field 5,000, answer 150,000: not met. Part 13, F11.

### B3. R9 leaves out how a rotation ends a fork. **Accepted.**

- *Rule:* Money rule 1: "Where the owner's later rotation keeps one side of a fork, that rotation decides it (Identity rule 33)" (TRACED). Draft 1's R9 stopped at the pointer before the fork for ever.
- *Changed:* R9 reads rule 1 whole: the chain goes on through the side kept, its latest pointer counts, no fork shown; a payment made before the rotation is the chain as it stood (S-R4). The checker follows a rotation's `keeps` (notation for Identity rule 33's kept ancestry, named in the vectors' `about`). Vector C31: fork decided by a rotation keeping P2, then P3: P3, no fork. Part 13, F12.

## Misleads

### M1. Part 8 says what R1 forbids. **Accepted.**

- *Changed:* part 8, rule 8 row: "it reads an invoice's `payee`, `amount` and `for`, never what it `serves`, and never whether anyone owes it"; rule 12 row: "it adds nothing to a receipt; for a refund it reads the payer's own chain and the route the payer's receipt names". Both the stranger's words.

### M2. C21 and R10 state as Money's what draft 15 leaves open. **Accepted.**

- *Rule:* Money rule 16 at d0f77ae1: "the third applies to it as to any payment"; rule 3: "with none declared, the flow"; the report's choice 7 is a lean (TRACED).
- *Changed:* R10 no longer says what Money does there; where the payer declares no routing cMIP, or names another, this cMIP is not asked (R12) and answers **shown**, no entry, naming the question as Money's, open at d0f77ae1. C21's expected answer is now that, with `reading` labelling it DubPay's. Part 13, F13; F2 widened.
- *Meanwhile* (the MOR lead): a later commit on PR 509 (3c32202, not the one `PINS.md` names) writes rule 16 as "the third does not apply to it, and any bound on it is the routing cMIP's (task 16)" (TRACED at 50dc49b). Draft 2 does not follow it until `PINS.md` moves; when it does, C21's answer becomes the refund route, by Money rule 16.

### M3. "Brought in by the payer" is not something the bytes always show. **Accepted in part.**

- *Accepted:* R10 now says how it tells the payer (the signer who is not the owner of the entry `paid` names, stand-in S-R10), that the refund goes to the signer's chain, and that on a push rail naming no payer it cannot tell the payer from a stranger. Part 9, line (d); part 13, F14; a question for the MOR lead.
- *Not accepted:* that this cMIP should close the gap. *Why* (TRACED): the gap is Money's. Rule 16 counts a route only "in a receipt the payer brings in"; rule 11 gives payee and payer "equal footing"; rule 12's stated cost says a push rail's proof "names nobody" where it names no payer. A routing cMIP reads bytes; it cannot add a payer the proof does not bind. *Meanwhile:* the route is bounded per payment by the signer's own limit, and shown with its signer.

### M4. A bare bake: R12 routes where rule 2 says "pointer". **Accepted in part.**

- *Accepted:* the choice is named. R12's bake bullet is labelled DubPay's reading, in a stand-in file of its own (S-R9), as a friction item (F15), and as a question for the MOR lead. Vector C32.
- *Not accepted:* changing the reading to rule 2's literal "pointer" meanwhile. *Why* (INFERRED, traced to rules 2 and 3): rule 3 says "Where the payee's chain declares a routing cMIP, the entry to pay is that cMIP's answer", and rule 2's own line, "The vault and the routing declaration are changed only with the chain key", makes the limit the owner's protection. Reading "pointer" alone sends a bake's money of any size to the flow, the door the limit closes. Fail closed is the safer wait. S-R9 says what changes if the lead reads it otherwise.

### M5. R10 is silent on a refund within the limit on another rail. **Accepted.**

- *Changed:* R10's third bullet: "on another rail Module: answered as any payment to the payer (R5 to R8)". Vector C33 (within the limit, on ONCHAIN: R6's fallback, the payer's vault).

### M6. Six cases pass without their named rule; the rule check is loose. **Accepted.**

- *Changed, in the checker:* each rule has mutants, the rule removed or changed (29, each named in plain words). A case passes only where its answer is expected and some mutant of its named rule changes that answer. The checker prints, per case, the named rule, the mutants that decided it, and every rule that did; then, per rule, its cases; then any mutant no case tells apart (none: COUNTED).
- *Changed, in the vectors:* C03 (now pays on LN, the vault's second entry: R7 decides), C05 and C14 (the flow carries the unit: R3 decides), C11 (LN, both pots: R4 decides), C18 (the payer's vault on LN: R10's limit decides). C07's named rule moved from R3 to R5: its limit 0 is R5's "above 0" (an unchanged R3 gives 0 either way).
- *C25, kept and said:* R12's agreement branch decides who answers (Money rule 4, not rule 3), never the entry, since by Money rule 4 an agreement has no routing declaration. That is the rule's whole effect, so the case checks it there (part 11 says so).
- *The stranger's flips, rerun on draft 2* (COUNTED, scratch copies, each `node tools/dubpay/wave-5/routing/check-draft-2.mjs <copy>`): C11's rule set to R7: `MISMATCH C11 [named R7: DID NOT decide it]`, exit 1. C11's invoice set to 90,000: `MISMATCH C11 [named R4: DID NOT decide it]`, exit 1. C03's limit raised to 1,000,000: `MISMATCH C03`, exit 1. C18's limit raised to 1,000,000: `MISMATCH C18` (answer now the refund route), exit 1.

### M7. Cases no vector holds. **Accepted.**

- *Added:* C29 (overpayment, B1), C30 (field against answer, B2), C31 (rotation decides a fork, B3), C32 (bake, M4), C33 (refund on another rail, M5), C34 (no `limits`), C35 (a unit that is not a hash), C36 (refund, payer's routing names another cMIP). Beyond the stranger's list: C37 (invoice in another unit, W4), C38 (a unit on a rail Module that does not carry it, S-R3), C39 (two vault entries on one rail Module, W3), C40 (a receipt paid to the vault within the limit: not met, F1). Forty cases.
- *Not covered, listed* (INFERRED): a payment of 0; a vault removed by a null declaration in the chain; a fork in the payer's chain for a refund.

### M8. The thirteen parts cannot be checked by a stranger. **Accepted in part.**

- *Accepted:* the finding stands; `docs/dubs/common.md` points to a file on his machine, against its own "Texts a session needs are in its prompt, in this repository or in MOR's" (TRACED). Only the Dubsar Suite lead can settle it: copy the form into this repository. Sent there, in the report's batch.
- *Not accepted:* changing the form here. *Why:* the form is DubLaw's and the lead's to give (`common.md`, Seams: "until the lead changes it"). *Meanwhile:* draft 2 keeps draft 1's parts by number, and its italic line still names parts 1 and 2.

## Wording

- **W1. The warning is not first. Accepted.** Draft 2 opens with the warning under the title; the "built on a draft" line moved inside it.
- **W2. "No entry" is beyond the row's words. Accepted.** Part 5 cites Money rule 17 ("finds nowhere to pay under rules 3 and 5"); part 13, F16; merged into the MOR lead's first question.
- **W3. A vault is a "set"; R7 reads it in order. Accepted.** R7 reads the encoding's list order, as stand-in S-R8, which also says what happens if the encoding forbids two entries of one unit on one rail Module. Vector C39.
- **W4. R4 and a payment in another unit. Accepted.** R4: the amount compared is in the unit paid; an invoice in another unit is not compared. Vector C37.
- **W5. The way out. Accepted.** Part 3: this cMIP is about an identity; the owner leaves it by a new routing declaration with the chain key, needing no one's permission.

## Other points of the stranger's read

- **F8 is a design alternative, not friction** (findings, section 6). **Accepted:** F8 is relabelled "Not friction: another honest reading".
- **Part 13 lacked B1 to B3, M2 to M4, W2.** **Accepted:** F10 to F16.

## Where the stranger and draft 1's report differ: which reading draft 2 takes

1. **The amount compared.** Draft 1's report leaned to the invoice's; the stranger to the larger. *Draft 2 takes the larger* (B1, above): it is the only one of the three that closes both doors, and both amounts are bytes the payer holds.
2. **"Every rule has a case."** *The stranger's:* true as a count, not as a check. Draft 2's checker fails a case whose rule did not decide it (M6).
3. **The refund route.** *The stranger's:* draft 1's question 2 skipped a payer with no routing cMIP (M2) and how the payer is told (M3). Both are in draft 2's questions.
4. **Absent from draft 1's report:** B2, B3, M4, M5, M7, M8. *Each answered above.*
5. **Ground.** Draft 1 read MOR main at 7eb7bfa, the stranger at 36fb8c6; this session at 5fd9e25. Compared (COUNTED, `git diff --stat`): `docs/lead/principles.md`, `spec/MIR-money-draft-14.md`, `spec/MIR-identity-draft-16.md` and `spec/MIR-development-draft-12.md` are the same at all three; `docs/lead/what-stands-now.md` differs between 7eb7bfa and 36fb8c6 in three "Text:" lines (which drafts stand), and not after. Nothing either read rests on changed. The suite (part 12) was read by neither the stranger nor this session; its verdicts stay draft 1's, INFERRED.
