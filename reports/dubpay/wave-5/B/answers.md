# Split: the stranger's findings on draft 2, answered

> **WARNING.** Agreements draft 26, §0: "Agreements is not to be used bare." In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP". The text answered here is built on drafts (Agreements draft 26, Money draft 15), not a frozen core.

*DubPay's session W5-B3, 30 November 2026. A record of work and a proposal, DubPay's; nothing here is decided. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". `docs/dubs/common.md`, "Final": "A Dub's text is final only after a session that has not seen the Dub's reasoning has read it against its vectors and the acts, and every disagreement is answered in writing." This file is that writing. Marks: TRACED, COUNTED, INFERRED. Used is not checked. Licence: CC BY 4.0.*

**What was answered.** The stranger's `findings.md` and `report.md` (Dubsar, branch `claude/dubpay-w5-b-check` at e9cecce): four breaks, nine misleads, eleven wording, and the remarks of its §4 to §6 and its report's "Where I differ", against draft 2 (branch `claude/dubpay-w5-b-split-cwpkk4` at a49bdc9). The ground: Agreements draft 26 at 6b058a9a and Money draft 15 at d0f77ae1, SHA-256 `58ad8a2f…eff3` and `1994a93f…4452`, both matching `PINS.md` (COUNTED, `sha256sum` over `git show`); the header draft 1 at 96bd525e; MOR PR 513's answers, `docs/lead/principles.md` and `docs/lead/what-stands-now.md` at MOR main 7a5edf99.

**Where each change is.** "Draft 3" is `split-draft-3.md`; "the vectors" `vectors-draft-3.json`; "the checker" `tools/dubpay/wave-5/split/check-draft-3.mjs`. Drafts 1 and 2, their vectors and checkers, the stand-in files they carry, and the stranger's files are unchanged. Counts are COUNTED by `node tools/dubpay/wave-5/split/check-draft-3.mjs`: **105 cases, 105 match, 86 mutants each told apart, no crash, exit 0.**

**Tally** (24 findings). Accepted: 21 (B1 to B3; M1, M3 to M9; W1 to W8, W10, W11). Accepted in part: 3 (B4, M2, W9). Not accepted whole: 0. Questions for the MOR lead: in `report-draft-3.md`, one batch.

---

## Breaks

### B1. A payee's extra invoice turns a paid line into "owed whole". **Accepted.**

- *Rule:* Money rule 8, "An invoice alone binds nobody, addressed or not"; rule 15, each invoice "settled or not settled whole", "An invoice paid in parts is several invoices"; what stands now, "Parts of a debt are several debts"; his "Nothing is ever updated, it’s new acts" (TRACED). Draft 2's S13 let a later unpaid invoice strike settled ones, against the claim of its own §8.1.
- *Changed:* S13 reads parts **in order**, in the payee's own line by Envelopes' `prev`, read as knots (draft 26, 5.13.1, 5.13.3). A part is not valid where it and the parts shown before it exceed the due: it alone. Where two parts have no order shown (a fork of the payee's line) and cannot both stand, each is a **fork**, never chosen between (draft 26, §3.3 "or any other such pair", 5.12.1), as the stranger proposed. The `prev` field on a Money act joins `refs` in a stand-in (`stand-ins/envelopes-fields-on-money-acts.md`; M8). §8.1, rule 8's row, now says a later invoice changes nothing settled; F11 names the fork a cMIP answers.
- *Vectors:* c37 now **settled** (was "not shown, owed 340"); c36 asks the third part, I-ben3, alone not valid; c28 asks a first part, valid; c102 the fork. The fixture gives Ben's acts their `prev`. The mutant `S13:parts-unordered` is draft 2's reading; c37 tells it apart (COUNTED). Putting draft 2's answer back in c37 fails the run (COUNTED, report).

### B2. The checker demands the lines of zero that S5 says are not stated. **Accepted.**

- *Rule:* the text's own S5, against its checker (TRACED).
- *Changed:* the checker drops computed lines of zero in both divisions; a split that states one is **not valid**, naming S5 (the text now says so). Vectors: c88 (the stranger's probe, trio R 2: m1 1, m2 1, no m3), c89 (a `top` line of zero, film R 6), c90 (a line of zero stated). The mutant `S5:zero-stated` is draft 2's checker; c88 and c89 tell it apart.

### B3. S20 reads the ending condition to answer about a filling. **Accepted.**

- *Rule:* draft 26, 5.10.6: "A verifier MUST NOT read any ending, or any ending condition's answer, as reaching an unknown party's filling"; K4's row: "It is never asked about a filling (5.10.6)"; 5.4.3, 5.10.6: what the filling's Terms give counts "whether or not the agreement has since ended" (TRACED).
- *Changed:* the text gives way to the core. S20 reads no ending, ever: the plan states no end for a role line, so what the filling gave applies, **valid**, *as shown*, ended or not, whatever K4 answers or fails to answer. K4 leaves S20 and §5's Accepts. S18 now says it is about acts of money, never about a filling. What stays held with endings is said in §3.1 and F18: money made after an ending (S18), and whether a plan may state an end for a role line at all. Nothing about a filling after an ending is answered by reading K4. Of the stranger's two fixes, the first: the second (unchecked always) is the mutant `S20:held-always`, which c82 tells apart.
- *Vectors:* c83 (K4 says ended) and c86 (K4 unchecked) now **valid**, S20; the given `ended` stays in those two cases only, so that the mutant `S20:reads-k4` (draft 2's S20) is told apart.

### B4. The cMIP in K1's socket does not answer K1's question. **Accepted in part.**

- *Accepted:* it is said plainly. Draft 3 §3.2: "K1's question, 'What do these words say?': not answered … it fills K1's socket without answering K1's question in full." New friction F19, quoting K1's row and §3.1's "the body's cMIP does (task K1)". New rule S21: the reading for people is the plan, each parameter in plain words, labelled "the plan, as the parameters of the cMIP in K1's socket state it; not a reading of the words" (c105; the mutant `S21:read-as-words` is told apart, so the label is checked). The warning box says it.
- *Not accepted:* calling S21 a reading of the words, or having this cMIP read the Text act. *Why* (TRACED): draft 26 5.2.2, "These grammar rules … do not read the words"; §4, a socket's parameters are "which only that cMIP reads", and the plan is there; a cMIP that read prose to find a plan would make the words and the parameters two sources of one plan (F17). Only the MOR lead can say whether a K1 cMIP may read its parameters only: asked (report, question 2). *Meanwhile:* the text fills the socket, answers K1's parts for machines, gives the plan for people, and says what it does not answer.

## Misleads

### M1. No case decides the largest remainder. **Accepted.**

- *Changed:* c91 (trio R 3: 1.2, 0.9, 0.9: the units to m2 and m3, not m1, first in the stake: 1, 1, 1; the stake's order would give 2, 1, 0) for S8; c92 (stream: 10 in, plays 3, 1, 1: the units to b and c, not a: 5, 2, 2; `creators`' order would give 6, 2, 1) for S9(d). The mutants `S8:order-not-remainder` and `S9:order-not-remainder` are the stranger's change; each is told apart only by these (COUNTED). §11 now counts decisions, not tags.

### M2. Other named branches no case decides. **Accepted in part.**

- *Accepted, a case each* (COUNTED, each told apart by its mutant): S3 invalid on its rail (c93), failing rule 5 (c94), counting for nothing under rule 11 (c95), naming no receipt (c96), K3 on the pointer not valid (c97) and not held (c98), R from the rail answer not the field (c99); S8 no stake (c100); S14 coming short (c101); S16 a fee borne above its line (c103, W5). c13 and c33 are now decided by mutants that change the answer (`S3:missing-is-no`, `S12:no-refs-ok`), not by a crash: a crash under a mutant now fails the run. c31's reason and c56's are compared (`S13:no-line-unread`, `S14:hold-unread`). S17: c48, c49 and c40 are decided by S17's own mutants (`tx-one-payment`, `batch-share`, `receipts-add`); c50 is moved to S15, which it decides (`reads-payer`).
- *Not accepted:* a waterfall split naming two receipts. *Why* (TRACED): draft 26 §4.3, `settlement` holds the "fingerprint of a settlement", one, where `resolves` holds "fingerprints"; two cannot be written. c96 covers what can: a `settlement` naming no receipt.

### M3. Most answers rest on an answer F3 says the core cannot give, and on defaults. **Accepted.**

- *Changed:* no defaults. The checker reads an absent K3, K5 or clock answer as not held: **unchecked**, never a yes (draft 26 §3.6). Every given resting on a stand-in is written `{ answer, "stand-in": file }`; each case lists in `stand-in` every stand-in file its run reads, and the checker fails a case whose list differs. New file `stand-ins/k3-on-money-acts.md` ("stand-in: K3 on Money acts, waits for F3"). S3 and S12 say what a verifier answers meanwhile (unchecked). §3.2 says plainly what this cMIP answers under K1 and what rests on F3. K4 leaves the givens S20 reads (B3).
- *Count:* **70 of 105 cases** rest on K3 for a Money act; 72 of 105 on some stand-in (COUNTED; by file in draft 3 §10). c98 shows the answer with K3 not given: unchecked.

### M4. User-centric's listener is a link the payee side adds. **Accepted.**

- *Changed:* §8.1 no longer claims rule 12 whole for user-centric, and quotes "a payee adds none". F6 names the two readings. S9(e)'s reading is a stand-in (`stand-ins/listener.md`), read by c73 and c74 (COUNTED). A question for the MOR lead.

### M5. S7 asks K5 a question K5 does not answer. **Accepted.**

- *Changed:* F20 quotes K5's row; S7 says which filling a sale belongs to is no part of K5's question; it is a stand-in (`stand-ins/sale-to-filling.md`, with DubPay's lean), read by 34 cases. K5's answers are now given explicitly, the Terms its proof names included; not given, unchecked. A question for the MOR lead.

### M6. A later split un-grounds an earlier, paid one. **Accepted.**

- *Changed:* S4: the split shown after the other in the service's line (`previous`, 5.13.3) is not valid; the earlier stands. c19 asks the later split (not valid); c87 the earlier (valid). The mutant `S4:both-struck` is draft 2's reading.

### M7. A receipt carries no clock. **Accepted.**

- *Changed:* F21; S9(a) names the anchoring as a stand-in (`stand-ins/receipt-anchoring.md`), read by 11 cases, and says what a verifier answers without it. A question for the MOR lead.

### M8. `refs` on a Money invoice. **Accepted.**

- *Changed:* F4 quotes Money's "not a Money act" sentence and adds `prev` (B1 rests on it). `stand-ins/envelopes-fields-on-money-acts.md`, read by 30 cases. A question for the MOR lead.

### M9. A declaration that depends on the parameters. **Accepted.**

- *Changed:* `stand-ins/declaration-form-draft-3.md` names it as part of the gap; F22.

## Wording

- **W1. Accepted** in draft 3's checker, whose run line names itself. Draft 2's checker is not changed (a rule of this session: drafts 1 and 2 unchanged).
- **W2. Accepted.** S11: S19 and S18 are asked first and stop the answer without a not valid.
- **W3. Accepted.** S1 says what is answered where `body` names another cMIP: this one is not asked; unchecked, naming S19. c21's `what` no longer says "the split socket".
- **W4. Accepted.** §4: `hold_below` only gives S14's reason; its payee may invoice at once (S13).
- **W5. Accepted.** S16 states "at most the line's own amount"; c103.
- **W6. Accepted.** §8.2's knots name `paid`, and `previous` and `prev`.
- **W7. Accepted.** §3.1 quotes §3.6 on to "but what a closing pointer says of the agreement it names".
- **W8. Accepted.** F5 cites rule 15's "What a receipt moved beyond its invoice's amount answers nothing", read with S3.
- **W9. Accepted in part.** `cmip-split-d3` is given in a new `stand-ins/encoding-keys-draft-3.md`; the declaration in a new `stand-ins/declaration-form-draft-3.md`. *Not accepted:* editing the five files that name "Split, draft 1". *Why:* they are drafts 1 and 2's, which stay as they are; draft 3 §10 says what holds of them for draft 3.
- **W10. Accepted.** §6 points to the stand-in; it does not restate it.
- **W11. Accepted.** S19 names "not yet anchored" (5.4.1, 5.8.5); c104. The Terms' anchoring is now a given (`anchored`); not given, unchecked.

## The stranger's other remarks

- **§4, 5.1.2's route.** Accepted: F3 says it was weighed and does not reach Money acts, and gives its weight (70 of 105).
- **§5, the thirteen parts.** The two failing claims of §8.1 (B1, M4) are fixed; the checker's defaults now have their file (M3). The warning box gains draft 26 §0's own line, which `docs/dubs/cmip-form.md` part 2 asks for and draft 2 lacked.
- **§6 and "Where I differ".** F3, F4, F6, F13, F17 and F18 are sharpened as asked; B3, B4, M5, M7, M8 and M9 are now in §13 (F18 to F22). Flips now touch draft 1's material too: c91's lines and named rule, and c37's draft 2 answer (report). B1, B2 and M1, carried from draft 1, are fixed.
