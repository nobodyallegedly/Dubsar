# A stranger's read of "Routing by unit limits, draft 1": findings

*DubPay session W5-A-check, 30 November 2026. A session that had not seen the reasoning behind the text. Everything here is this session's reading, not a decision. Licence: CC BY 4.0.*

> **WARNING.** In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP". The text read here is built on a draft (Money draft 15, under review, not LATEST), not a frozen core.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

**Marks.** TRACED: read at source, named. COUNTED: by code that can be rerun (the cMIP's own checker, on a copy). INFERRED: this session's reading. Used is not checked: the checker agreeing with the vectors shows the text and the code say the same, not that the routing is right.

**What was read.** Dubsar, branch `claude/dubpay-w5-a-routing-2qd1pk` at `8b512b2`: `reports/dubpay/wave-5/A/routing-cmip.md`, `vectors.json`, `stand-ins/` (six files), `tools/dubpay/wave-5/routing/check.mjs`. MOR: Money draft 15 at `d0f77ae1` (`docs/money-redraft/`: the MIR, its companion, its report); Agreements draft 26 at `6b058a9a`; the header, draft 1, at `96bd525e`; Money draft 14 (`spec/MIR-money-draft-14.md`), Identity draft 16 and Development draft 12 at MOR main `36fb8c6`; `docs/lead/principles.md` and `docs/lead/what-stands-now.md` at MOR main `36fb8c6`. Dubsar main `82d2a9c`: `docs/dubs/common.md`, `docs/dubs/dubpay.md`, `PINS.md`. The SHA-256 of Money draft 15's MIR (`1994a93f…`) and of Agreements draft 26 (`58ad8a2f…`) match `PINS.md`: COUNTED.

"Money rule N" is draft 15's unless marked draft 14. "R N" is the cMIP's.

---

## 1. The checker, rerun and flipped (COUNTED)

On a fresh worktree of `8b512b2`, Node 22: `node tools/dubpay/wave-5/routing/check.mjs` gives **28 cases: 28 match, 0 mismatch**, exit 0. The vectors file and checker were not changed (SHA-256 of `vectors.json` `d338563f…`, of `check.mjs` `42cf3a83…`, before and after).

Flips, each on a copy of `vectors.json` in the scratchpad, passed to the checker as its argument:

| # | What was changed | Checker | What it shows |
| --- | --- | --- | --- |
| 1 | C28's expected `lands` set to the vault (V1, entry 0) | 27 match, 1 mismatch, **exit 1** | an expected answer changed makes the checker fail |
| 2 | C11's expected `rule` changed from R4 to R7 | 28 match, exit 0 | the `rule` field is checked only as "somewhere in the trace": a wrong rule passes (finding M6) |
| 3 | C11: the invoice's amount set equal to the amount paid (90,000), so R4 has nothing to decide | 28 match, exit 0 | C11's answer does not rest on R4 (M6) |
| 4 | C14: SIGNET-SAT given a limit of 100,000 | mismatch only on the trace (R3 absent); `lands` unchanged | C14's answer does not rest on R3 (M6) |
| 5 | C03: the limit raised to 1,000,000, so the payment is within it | 28 match, exit 0 | C03's answer does not rest on R5's "above the limit" (M6) |
| 6 | C05: TEST-ECU given a limit of 1,000 | mismatch only on the trace; `lands` unchanged | C05's answer does not rest on R3 (M6) |
| 7 | C18: ben's limit raised to 1,000,000 | 28 match, exit 0 | C18's answer does not rest on R10's limit (M6) |
| 8 | C25: `for` and `under` removed from the invoice | mismatch only on `answered_by`; `lands` unchanged | R12's agreement branch never changes the entry (M6) |

## 2. Cases worked by hand (INFERRED, each against the rules it names)

- **C02** (R5). Limit 100,000 (R3); 5,000 is above 0 and no larger: flow (R5); the first rail of P1 on LN, which carries SIGNET-SAT (S-R3): P1 rail 0 (R6). Matches.
- **C04** (R8). 150,000 above the limit: vault (R5); V1 has no entry on LN (R7): no entry, never the flow (R8). On ONCHAIN it would land in V1: `elsewhere` ONCHAIN, "on this rail". Matches.
- **C08** (R3). Two pairs, 10,000 and 100,000: the smaller (R3); 50,000 above it: the vault entry of SIGNET-SAT on LN, entry 0 (R7). A wrong "largest limit" rule would give the flow: this case decides R3. Matches.
- **C17** (R10). R1 is signed by ben, its `paid` is ana's pointer: brought in by the payer; paid on LN, the refund route's rail Module; ben's limit 10,000, 3,000 within it: the refund route. Matches.
- **C19** (R10). R1 is signed by ana, the owner of P1: brought in by the payee, its refund route counts for nothing (Money rule 16); answered as a payment to ben: 3,000 within 10,000, LN, ben's flow PB1 rail 0. Matches.
- **C23** (R11). Rerun with the receipt's rail LN and amount 150,000: above the limit, no vault entry on LN: no entry; `paid` names the flow: not met. Matches, but only because the receipt's `amount` field is read (B2).
- **C24** (R4, R11). The receipt answers I1 (150,000): compared at 150,000 (R4): no entry on LN; `paid` names the flow: not met. Matches; it is the one case that decides R4.
- **C21** (R12). Follows from the cMIP's own last paragraph of R10, not from draft 15 (M2).

Every expected answer of the 28 follows from the rules the cMIP states (COUNTED by the checker, read for these eight). Six follow without the rule they name (M6).

---

## 3. Findings

Sixteen: **3 breaks, 8 misleads, 5 wording**. Each says what, where, which rule of which text, how bad, and what would fix it. All INFERRED as readings; every quotation TRACED.

### Breaks

**B1. An overpayment answering a small invoice lands in the flow, whatever its size.**
- *Where:* R4; part 1 ("anything larger goes to the safe pot"); F9's lean.
- *Rules:* R4 compares "that invoice's `amount` … otherwise the amount paid". Money draft 15 rule 15: "What a receipt moved beyond its invoice's amount answers nothing", so an overpayment is allowed and stays money received. Money draft 14 rule 3, which the companion's table says moved to this cMIP: "a single payment in a unit counts as paid to the flow only if … the payment is no larger than that unit's limit". TRACED.
- *Why it breaks:* a payment of 150,000 answering an invoice of 5,000, under a limit of 100,000, is compared at 5,000 and lands in the flow. A payee's own small invoice (Money rule 7) is then a door past its own limit: whoever holds the phone can sign one (INFERRED: an invoice is not a chain-key act) and have a large sum paid to the flow, which is what the limit exists to stop (part 8's rule 2 row). No vector has an overpayment.
- *Fix:* compare the larger of the invoice's amount and the amount paid (for a verifier, the amount the rail Module's answer states, B2); keep the splitting argument; add a vector.

**B2. R11 reads the receipt's `amount` field as if it were the rail Module's answer.**
- *Where:* R11 ("the receipt's `amount`, which is the rail Module's answer: Money rules 9, 11"); `check.mjs` reads `receipt.amount`.
- *Rules:* Money draft 15, Receipt: `amount` is "how much was received", written by the receipt's signer. Rule 9: the rail Module's answer "states the amount the payment moved, read from the proof". Rule 11: "the amount received is the one the rail Module's answer states". The field and the answer are two things; draft 15 never says they are equal. TRACED.
- *Why it breaks:* a receipt that moved 150,000 to the flow, above the limit, but writes 5,000 in `amount`, meets rule 5's third condition under R11 as written, and so counts.
- *Fix:* R11 takes the amount the rail Module's answer states (rule 9), never the field; say that the vectors stand the field in for the answer, as a stand-in, since they carry no proof.

**B3. R9 leaves out how a fork ends.**
- *Where:* R9; `pointerOf` in the checker; C15.
- *Rules:* Money draft 15 rule 1: "Where the owner's later rotation keeps one side of a fork, that rotation decides it (Identity rule 33)." Rule 5's second condition: the pointer "counts by rules 1 and 2". TRACED.
- *Why it breaks:* after a rotation keeps one side, R9 still sends payments to the pointer before the fork, marked fork; those receipts then fail rule 5's second condition and count for nothing.
- *Fix:* R9 reads rule 1 whole: where a rotation has kept one side, that side counts and no fork is shown. A vector for it.

### Misleads

**M1. Part 8 says what R1 forbids, and more than it does.**
- *Where:* part 8, rule 8 row: "it reads an invoice and what it `serves` only to give an entry"; rule 12 row: "it reads no payer".
- *Rules:* R1 and part 5: "never `serves`". R10 reads the payer's chain (pointer, vault, routing declaration) and tells the payer by the receipt's signer. Money draft 15 rule 12 concerns what a receipt carries of the payer. TRACED.
- *Fix:* rule 8 row: "it reads an invoice's `payee`, `amount` and `for`, never what it `serves`, and never whether anyone owes it". Rule 12 row: "it adds nothing to a receipt; for a refund it reads the payer's own chain and the route the payer's receipt names".

**M2. C21 and R10's last paragraph state as Money's what draft 15 leaves open.**
- *Where:* R10, "Where the payer declares no routing cMIP … the refund route counts by Money rule 16"; C21, `answered_by` "Money rule 16".
- *Rules:* Money draft 15 rule 16: for a payment to a refund route, "the third applies to it as to any payment". Rule 3: "with none declared, the flow". Read together, a refund route paid to a payer with no routing cMIP is not the entry rule 3 gives. Draft 15's report, "What needs a choice" 7, leans the other way ("the third condition does not apply to it") but is a lean, not text. TRACED.
- *Fix:* label the paragraph and C21 as DubPay's reading pending the MOR lead's answer to choice 7; widen F2 to this case (it names only the case with a routing cMIP).

**M3. "Brought in by the payer" is not something the bytes always show.**
- *Where:* R10, first and third bullets; the checker's test (the signer is not the owner of `paid`), which the text does not state.
- *Rules:* Money draft 15 rule 11: a receipt is signed by the payee or the payer, "on equal footing". Rule 12, stated cost: "anyone holding a push rail's public proof can bring it in as a receipt; where it names no payer, it names nobody". Rule 16 counts a refund route only "in a receipt the payer brings in". TRACED.
- *Why it misleads:* on a push rail a stranger holding the public proof signs a receipt naming their own refund route; by the checker's test it is "brought in by the payer". This is a gap in Money rule 16 more than in the cMIP; R10 inherits it silently.
- *Fix:* R10 says how it tells the payer (and that on push rails it cannot); a friction item; the question to the MOR lead below.

**M4. A bare bake: R12 routes where rule 2 says "pointer".**
- *Where:* R12, last sentence.
- *Rules:* Money draft 15 rule 2: "money sent to a bare bake goes to its uploader's pointer (Envelopes rule 23)". Rule 3 would give the uploader's routing. R12 picks rule 3 and so may send it to the uploader's vault. TRACED.
- *Fix:* name the choice as a friction item and a question; no vector covers a bake.

**M5. R10 is silent on a refund within the limit on a rail that is not the refund route's.**
- *Where:* R10's first two bullets cover "on the refund route's rail Module … within the limit" and "above the limit"; the checker answers the third case as an ordinary payment to the payer (R5 to R8).
- *Rules:* R10 itself; Money draft 15 rule 16. TRACED.
- *Fix:* a bullet: "within the limit on another rail Module: as any payment to the payer (R5 to R8)", and a vector.

**M6. Six cases pass without the rule they name; the rule check is loose.**
- *Where:* `vectors.json`, C03 (R5's above-the-limit), C05 and C14 (R3's unnamed unit), C11 (R4), C18 (R10's limit), C25 (R12's agreement branch); `check.mjs`, `got.trace.includes(c.expected.rule)`.
- *Shown:* flips 2 to 8 above, COUNTED. In each of these cases the payment is on a rail only the vault carries, so R6's fallback gives the vault whatever the limit; C25's agreement has no routing declaration, so Money rule 3 gives the same entry. Each rule is still decided by some case (R5 by C04 and C08, R3 by C06 and C07, R4 by C24, R10's limit by C20), except R12's agreement branch, which by Money rule 4 never changes the entry.
- *Fix:* move these six onto rails both pots carry (LN), so the named rule decides the answer; have the checker require the expected rule to be the one that decided, not any rule on the path; part 11 to say which cases decide which rule.

**M7. Part 11's "every rule has a case" hides cases no vector holds.**
- *Where:* part 11.
- *Missing:* a fork a rotation has decided (B3); an overpayment (B1); a receipt whose field and proof amounts differ (B2, as a stand-in); a bake (M4); a refund within the limit on another rail (M5); parameters with no `limits`, and a unit that is not a hash (R2); a refund where the payer's routing names another cMIP (R12).
- *Fix:* add them, or list them as not covered.

**M8. The thirteen parts cannot be checked by a stranger.**
- *Where:* `docs/dubs/common.md`, Seams: the form is "the thirteen parts DubLaw proposed in wave four (`_team/dublaw/wave-4/prompts.md`…)", a file on his machine, in neither repository.
- *Rule:* `docs/dubs/common.md`, Every session prompt: "Texts a session needs are in its prompt, in this repository or in MOR's; never only in the project." TRACED.
- *What could be checked:* parts 1 (title) and 2 (warning) are named in the italic line under "In plain words"; parts 3 to 13 are numbered headings, all present (INFERRED, by reading). Whether their names are DubLaw's could not be checked.
- *Fix:* for the Dubsar Suite lead: copy the form into this repository.

### Wording

**W1. The warning is not first.** The "Built on Money draft 15 … drafts, not a frozen core" line stands between the title and the warning. *Fix:* the warning straight under the title.

**W2. "No entry" is beyond the row's words.** Task 16's row produces "one entry of the payee's pointer or vault"; R8 and part 5 produce "no entry". Money draft 15 rule 17 ("finds nowhere to pay under rules 3 and 5") supports it. TRACED. *Fix:* cite rule 17 in part 5; ask the MOR lead whether the row should say "or none".

**W3. A vault is a "set", R7 reads it "in its order".** Money draft 15, Definitions: "An identity's declared set of receiving entries". The table's "one or more entries" gives no order either. TRACED. *Fix:* R7 says the order is the encoding's list order (stand-in S-R2), or that two entries of one unit on one rail Module are a fault.

**W4. R4 and a payment in another unit.** Where the invoice's unit and the paid unit differ (a conversion, Money task 7), R4 does not say which unit's limit applies. *Fix:* one sentence: the paid unit's limit, or the cMIP is not asked.

**W5. The way out.** `docs/dubs/common.md`, Rules every Dub keeps: "A Dub's text says which of the two it is about." The text does not say it. TRACED (no "way out" in it). *Fix:* one line: the owner leaves this cMIP by a new routing declaration, with the chain key (Money rule 2), needing no one's permission.

---

## 4. Rule by rule against Money draft 15 (summary)

| Rule | Says beyond draft 15? | Leaves out what draft 15 requires? |
| --- | --- | --- |
| R1 | no | no (part 8 contradicts it: M1) |
| R2 | no (rule 3's client conformance) | no |
| R3 | no (the cMIP's own grammar) | no |
| R4 | the amount compared (F9); opens B1 | draft 14 rule 3's "single payment" bound (B1) |
| R5 to R7 | R7's order (W3) | no |
| R8 | "no entry" (W2, supported by rule 17) | no |
| R9 | no | rule 1's rotation (B3) |
| R10 | the refund route as an answer (F2); the no-routing case (M2) | how the payer is told (M3); a third case (M5) |
| R11 | treats the receipt's field as the rail's answer (B2) | rule 9's amount moved (B2) |
| R12 | the bake routed by rule 3, not rule 2 (M4) | no |

Rule 16's other demands (whether anything is owed back is never Money's; a payee's refund route counts for nothing) are kept: part 8's last paragraph, R10's third bullet. Rule 17's message is kept as a SHOULD, no Money act (R8). Rule 5's three conditions: R11 reruns only the third, rightly. TRACED.

## 5. The form (task 4)

- Thirteen parts: present by number (M8 for what could not be checked). The warning: present, second line, not first (W1). The task: stated, part 3 (task 16, its row quoted, one socket).
- Part 8 names rule 8 ("an invoice binds nobody"), rule 15 ("Money does no sums") and rule 12 ("nothing more of the payer"), with rules 1, 2, 5 and 9: present. Two rows say more than the rules allow (M1).
- Stand-ins: six files, S-R1 to S-R6, each its own file, each with its label, the warning and "built on a draft"; part 10 lists all six; none folded into the text (the parameters' CDDL names S-R2, R1 names S-R3, the vectors' `carries` names S-R3). TRACED. The K1 exception label (`docs/dubs/dubpay.md`, 3) does not apply: this cMIP sits in Money's routing socket, not K1's parameters (INFERRED).
- The checker says first that it checks the text against the vectors and is no verifier of the core; dependency-free; MIT OR Apache-2.0 (`docs/dubs/dubpay.md`, 7). TRACED.

## 6. The friction, part 13 (task 5)

- **Real:** F1 (rule 5 says "the entry"), F2 (the row's "one entry of the payee's pointer or vault"; report choice 7), F3 (draft 14 rule 17's "over every payment to it" against rule 15's "Money does no sums"), F4 (a `rail` is `[module, address]`, no unit, while rule 17 says "carries"), F5 (rule 5's "as the chain stood", no clock in draft 15), F6 (the header, draft 1: "A vault's limits take no line in this draft"), F7 (rule 2's "one pot, the flow" read alone), F9 (the row names both amounts). All TRACED to the texts they cite. F8 is a design alternative, not friction with a rule; honest to keep, but it is not of the same kind.
- **Missing:** B1 (F9's lean opens the overpayment door), B2 (the receipt's field against rule 9's answer), B3 (rule 1's rotation), M2 (the refund route with no routing declared), M3 ("brought in by the payer" on push rails), M4 (a bake: rule 2's "pointer" against rule 3), W2 (the row's "one entry" against rule 17's "nowhere to pay").

## 7. Not read

The freeze test suite v38 (part 12) was not read: its rows are the session's INFERRED and stay so. Agreements draft 26 was read only where the cMIP cites it (its `for` and `under`, by way of Money rule 4).
