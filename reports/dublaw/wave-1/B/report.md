# DubLaw, wave 1, B: the three endings by signatures on the rewrite (draft 2): report

*29 December 2026. Author: Nobody, allegedly. For DubLaw, then the Dubsar Suite lead. The wish (10 December 2026, 16:59, MOR's ledger): "We’re working towards a final draft." Marks: TRACED (to a rule, a line, a step or an act), COUNTED (by the checker, rerunnable), INFERRED (the session's). A count is not a check: "applied" is said of a count, never "works".*

> **"Agreements is not to be used bare."** (the rewrite, Agreements, its opening line). His words (MOR's ledger, `docs/decisions.md` at `d804da78`, lines 566 and 573): **"This version of agreements is not to be used bare. Big warning needs to be placed on it."** and **"If agreements it’s always a cMIP"**. Everything here is a proposal on a draft, not a frozen core.

**His words this session works under** (quoted exactly, as the session prompt relays them): 29 December, 17:18: "The current text is at docs/mir/next/MIR.md on the MOR repo. You and the dubs should give it a read in relation to your roadmap"; 17:25: "Dubsar now has center stage, MOR codemeister has a little session, but it won’t change the text."; 17:28: "Last round of building was instrumental in finding gaps and issues in the core. This will be more of that, all while getting ready for release." On the counter signature (28 December; the ledger, line 348): "Drop it. Signing a contract cannot be back tracked only the contract clauses can free the signer from any pending obligations". 29 November (the ledger, line 723): "It’s B. Everybody agreed to the condition so it’s fine"; (line 727): "Whatever the unknown party spot sets up as conditions are accepted when signing for it".

## 1. Ground checked (TRACED)

| What | Where | Commit | Check |
|---|---|---|---|
| The MIR's rewrite | MOR, `docs/mir/next/MIR.md` | MOR main `1fd7fd55` (`1fd7fd553f7f3bb871198b2939cef819e3ef0d82`) | `git show 1fd7fd55:docs/mir/next/MIR.md \| sha256sum` gives `1e88782223d10abd959672de3a66c630c82c47b8a02e897257577105aaa6f2dd`, the hash `PINS.md` lists; the same bytes at MOR main `d804da78`. Not pinned: every text names the commit and the hash under its title |
| MOR's `docs/lead/principles.md`, `docs/lead/what-stands-now.md`, `docs/lead/removed-from-the-core.md`, `docs/decisions.md`, and the MOR lead's note `docs/lead/notes/2026-12-29-dubsar-reads-of-the-rewrite.md` | MOR | main `d804da78` | read whole; cited by commit and line |
| Dubsar: `docs/dubs/common.md`, `docs/dubs/cmip-form.md`, `PINS.md`, `docs/plan.md`, `docs/decisions.md`, `CLAUDE.md`, `README.md`; DubLaw's read `reports/dublaw/mir-next-read-2026-12-29.md` (§2.1, §3.1 lines 56 and 57, §5 F2 at line 117); the lead's read `reports/lead/notes/2026-12-29-mir-next-read.md` (§3, line 39) | Dubsar | main `7178501` | read whole; this branch starts from it |
| Draft 1: the three texts, the vectors (24, 37, 22 cases), the stand-ins, the report, the checkers under `tools/dublaw/launch-set/` | Dubsar, `reports/dublaw/wave-4/B/` | main `7178501` | read whole; untouched |

Nothing in MOR's repository was changed. The branch is `claude/dublaw-w1-b-endings`, from Dubsar main `7178501`, as the session prompt names it.

## 2. The checkers, before and after (COUNTED)

**Before any change**, draft 1's three checkers as they stand on main, run from the repository root (`node tools/dublaw/launch-set/<text>/check.mjs`), each exit 0:

| Draft 1 | Cases | Match | Words given |
|---|---|---|---|
| `ending-every-known-party` | 24 (each also run with the socket emptied) | 24 of 24 | valid 10, not shown 9, unchecked 3, fork 1, not valid 1 |
| `ending-k-of-n-named` | 37 | 37 of 37 | valid 15, not shown 11, unchecked 5, not valid 4, fork 2 |
| `ending-majority-known-parties` | 22 | 22 of 22 | valid 9, not shown 7, unchecked 3, not valid 2, fork 1 |

**After**, draft 2's three checkers (`node tools/dublaw/wave-1/endings/<text>/check.mjs`), each exit 0; the whole output is in §10:

| Draft 2 | Cases | Passed | Answer words given, per attempt or Terms |
|---|---|---|---|
| `the-default-ending-condition-read` | 32 | 32 of 32 | valid 20, not shown 12, unchecked 2 (the default never gives not valid; the one not valid of draft 1 was EK-13's parameters case, now a boundary answered by k of n) |
| `ending-k-of-n-named` | 43 | 43 of 43 | valid 26, not valid 12, unchecked 4, the Terms invalid 2 (KN-30, KN-31), not shown 1 (KN-07, the default's) |
| `ending-majority-known-parties` | 30 | 30 of 30 | valid 18, not valid 12, unchecked 2, the Terms invalid 1 (MJ-15) |

105 cases, 105 passed. Every rule of each text is applied in at least one case (the "rules applied" line of each output). Two expectations flipped by hand in a copy of the k-of-n vectors (KN-02's word; KN-22's ordering) were each caught, exit 1. Expectations are hand-written from the texts; the checker applies the texts as code. No bytes; test identities only.

## 3. What I wrote, file by file

Under `reports/dublaw/wave-1/B/`:

- `the-default-ending-condition-read.md`: draft 2 of `ending-every-known-party`, no longer a cMIP: the reading of 5.4.2(e), its body the case-by-case table (32 cases), resting on `stand-ins/default-wording-F2.md`.
- `ending-k-of-n-named-draft-2.md` and `ending-majority-known-parties-draft-2.md`: cMIPs for task 21 in the form's thirteen parts (title and warning, then §1 to §11), each with the warning box, "built on a draft", the task quoted from task 21's row, its specification act's fields, the rules (the grammar's beneath first, marked; then its own), what it never does (the frame's §6 list, quoted), header lines, stand-ins, vectors, suite steps, friction.
- `stand-ins/`: `default-wording-F2.md` (new), `kinds.md` (new), `spec-hash.md` and `test-identities.md` (relabelled). Wave four's `declaration-form.md` has no successor: what a cMIP needs is field 14 of its specification act (Development, §3), and each cMIP text writes its fields.
- `vectors/`: one JSON per text, 32, 43 and 30 cases.
- this report.

Under `tools/dublaw/wave-1/endings/`: `_shared/endings-by-signatures.mjs` and one `check.mjs` per text. Plain Node, no dependency; run from the repository root; exit 0 only where every case passes; the first lines say it checks that text and vectors agree, is not a verifier of the core, reads no bytes and takes every other socket's answer as given. Licence MIT or Apache 2.0, at the reader's choice (`README.md`, Licences); the texts and vectors CC BY 4.0; each file says so. Author: Nobody, allegedly, everywhere.

Nothing else was touched: not `reports/dublaw/wave-4/B/`, not `reports/dublaw/stand-ins.md`, not the form, not `PINS.md`, nothing under `docs/`.

## 4. What changed from draft 1, text by text, rule by rule

### 4.1 `ending-every-known-party` → `the-default-ending-condition-read`

- **The cMIP goes.** The default is the core's declared option (the frame, §6; task 21: "Empty: the default, every known party (rule 5.4.2(e))"); a cMIP that counted every known party would be `ending-k-of-n-named` with `k = n`, and it answers not valid where the default answers not shown. INFERRED (the session's); DubLaw's read left the cMIP "kept … only if the lead wants one": question 2 below.
- **Rules.** EK-R1, R2 → the rule's own words (5.3.2, 5.4.2(e)). EK-R3 (parameters out of form) and EK-R11's "where the verifier lacks this cMIP" go: the default has no socket and is never lacking (EK-13 and EK-14 kept as boundaries). EK-R4, R5, R6, R8, R12 → the grammar's, beneath (§3 of the text). EK-R7 → "valid, by default". EK-R9 → "not shown, by default", never not valid. EK-R10 ("never not valid on the acts") → the rule's own words, the stated cost named. EK-R11 → unchecked, the frame's.
- **Struck**: EK-15 (a counter signature after the completion: valid) and EK-16 (one unordered against it: not shown); EK-R6(d) "an assent cancelled by a counter signature"; the "counter_signature" kind in the vectors and the checker. The counter signature left the core: his word of 28 December; 5.3.2 "An assent is never taken back by its signer"; kind 1 "not written, and never reused".
- **Re-expressed**: EK-13 (parameters given to a cMIP taking none → the socket names k of n: not the default's); EK-14 (the verifier lacks the cMIP → a cMIP named and not held: unchecked, 5.4.2(g)); EK-17, EK-23 (the agent → a mandate, an agreement as a party: `for` names an agreement and never a signer).
- **Added**: EK-25 (a known party gone for good: not shown, by default, never not valid: the stated cost), EK-26 (one signing whose payloads differ at field 3), EK-27 (a party agreement by a power of the kind's sort), EK-28 (a record named: one attempt anchored, one not; the unanchored left out under 5.4.2(a)), EK-29 (two anchored, ordered by the record), EK-30 (two keepers, an act at one: not valid at the keepers; the answer rests on two), EK-31 (a keeper unreachable: unchecked; rests on one), EK-32 (a resolve of a forked line, 5.7.4), EK-33 (a known party fills the new Terms' spot: "never a filling"), EK-34 (Terms not yet anchored, 5.9.5).
- **Draft 1's §10 table** (its answers against the default) is the text's body now, re-expressed as the default's answers alone, with the verifier's ordering beside.

### 4.2 `ending-k-of-n-named`, draft 2

- **KN-R1, KN-R2**: unchanged (renumbered citations: §3.2 → 5.3.2).
- **KN-R3**: changed. Parameters out of form → the Terms invalid, naming the need and the cMIP (5.9.4), the verifier's answer at the socket; the declaration not held → unchecked. Draft 1: not valid for every ending. INFERRED (§11, F2 of the text; question 1 below).
- **KN-R4** (which acts), **KN-R5** (in whose name), **KN-R6** (never counted), **KN-R8** (two endings), **KN-R12** (no ending reaches a filling): **moved beneath**, each marked with the rule it went to (5.4.2(a) and 5.4.4; 5.5.1, 5.12.2 and 5.5.3; 5.4.2(a), 5.9.2, 5.6.2, 5.7.3 and 5.11.4; 5.4.5, 5.7.2 and 5.8.3; 5.11.4 and 5.4.3). Within KN-R6, **(d) struck (the counter signature; his word of 28 December)**: "an assent cancelled by a counter signature (5.4.5)" and "a pointer whose completion is in a fork with a counter signature".
- **KN-R7**: changed. "and no other ending competes with it" struck: competition is the verifier's (5.4.5). "as shown (naming the keepers it rests on)" moves to the verifier's answers beside (5.9.3); the cMIP's valid carries as anchored where the Terms name a record, else no qualifier (INFERRED; F11; question 3).
- **KN-R9**: changed from "Not shown" to "Not valid" (5.4.2(c): "a verifier MUST answer not valid, with the cMIP's ground, and MUST name the condition's cMIP; the agreement is not dissolved, as shown"). The cMIP never answers not shown.
- **KN-R10**: changed from a separate word to the ground of KN-R9 where the pointer's own Terms rule it out.
- **KN-R11**: unchanged in substance; "a kind's cMIP, task 23" and the rest renamed; shared word for word with MJ-R11.
- **Struck vectors**: KN-19 (a counter signature cancels an assent: not shown), KN-20 (one unordered against the completion: the completion a fork, the pointer not counted), KN-21 (one after the completion: valid). **Re-expressed**: KN-08, KN-09 (a mandate); KN-30, KN-31 (the Terms invalid); KN-22, KN-23, KN-24, KN-33 (each attempt alone, the ordering beneath); every "not shown" of an unmet attempt → not valid. **Added**: KN-38 (a named party gone; two of three suffice: the cost avoided), KN-39 (fewer than k left: not valid for good), KN-40, KN-41 (a record), KN-42 (two keepers), KN-43 (the declaration not held), KN-44 (one signing whose payloads differ at field 12, `role`), KN-45 (a resolve), KN-46 (a power of the kind's sort).
- **Said once**: the stated cost under the default is what this cMIP exists to avoid, and what it cannot avoid (fewer than k left).

### 4.3 `ending-majority-known-parties`, draft 2

- **MJ-R1, MJ-R2**: unchanged, but MJ-R2's "answered under MJ-R8" of two majorities → the verifier's (R8, beneath); a tie is not valid (MJ-R9), not not shown.
- **MJ-R3**: changed as KN-R3 (the Terms invalid; INFERRED; question 1).
- **MJ-R4, R5, R6, R8, R12**: moved beneath, the same words as KN's; **MJ-R6(d) struck (the counter signature; his word of 28 December)**: "an assent a counter signature cancels (5.4.5), and a pointer whose completion is in a fork with a counter signature".
- **MJ-R7**: "with no rival" struck; as KN-R7.
- **MJ-R9**: "Not shown" → "Not valid" (5.4.2(c)); MJ-R10 folded into its ground; MJ-R11 shared.
- **Struck vector**: MJ-17 (a counter signature unordered against the completion). **Re-expressed**: MJ-18, MJ-19 (a mandate); MJ-15 (the Terms invalid); MJ-10, MJ-11 (each alone, the ordering beneath); MJ-02 and every unmet attempt → not valid. **Added**: MJ-23 to MJ-31 (the cost avoided; fewer than a majority left; a record, twice; two keepers; one signing whose payloads differ; a power of the kind's sort; a resolve; a filling of the new Terms' spot).
- **Said once**: the stated cost and what it cannot avoid (fewer than a majority left; `n` from the bytes never shrinks).

### 4.4 The shared rules, word for word

COUNTED: the block "Beneath: the grammar's" (R4, R5, R6, R8, R12) and R11 are the same words in both cMIP texts, the prefix `KN-`/`MJ-` apart (1185 words):

```
awk '/^### Beneath: the grammar/{f=1} /^### This cMIP.s own rules/{f=0} f' reports/dublaw/wave-1/B/ending-k-of-n-named-draft-2.md | sed 's/KN-/X-/g' > /tmp/a
awk '/^### Beneath: the grammar/{f=1} /^### This cMIP.s own rules/{f=0} f' reports/dublaw/wave-1/B/ending-majority-known-parties-draft-2.md | sed 's/MJ-/X-/g' > /tmp/b
diff /tmp/a /tmp/b && echo identical
```

prints `identical`; the same for the R11 lines.

## 5. The checker: what changed from the wave-four checker

Built from `tools/dublaw/launch-set/_shared/endings-by-signatures.mjs`. Changed:

- It answers of **one attempt put to it**, valid or not valid (or the default's valid / not shown, by default), and computes the **ordering of attempts apart**, as "beneath" (5.4.5: by the record where the Terms name one, else by knots; fork, 5.7.2; unchecked, 5.8.3), labelled the grammar's; wave four's "valid, naming A; B closes nothing" and its "fork" were the cMIP's answers.
- The **counter signature is gone**: no kind `counter_signature`, no cancellation, no completion fork from it. **`under` is gone**: `for` alone, naming an agreement; the agent is a mandate.
- The cMIP modes never answer **not shown**; an unmet attempt is **not valid** with `short` (how many more) and `rule_ground` where the pointer's Terms rule it out. The default mode answers **not shown, by default** with `lacking`.
- **Parameters out of form** → the Terms **invalid** (5.9.4), or unchecked where the declaration is not held; wave four answered not valid for every ending.
- The **left-out set** (5.4.2(a)) is computed and compared: at the keepers per act (5.9.2, 5.9.3: at every keeper, not shown, not valid, unchecked; unreachable keepers), anchored per act (5.9.5: a point of the record, not anchored, unchecked; Terms not yet anchored), forked lines (5.6.2) with a **resolve** (5.7.4) and the fork after the ending (5.7.3).
- **One signing** by the same bytes at fields 1, 2, 3, 9, 10, 11 and 12 and the same `for` (5.12.2); wave four grouped on terms, kind, content, for, under and settlement.
- A **dissolved party agreement** with the acts made for it before and after its dissolution (5.5.3); a **pointer put only once complete** (5.4.4, `not_put`); **how many keepers** an answer rests on (5.9.3) and **fillings not reached** (5.11.4) compared.
- `run()` prints `passed N, failed M, total T`, the answer words and the rules applied, and exits 0 only where every case passes; every rule tag of a case must be in the trace. The vectors' path moved to `reports/dublaw/wave-1/B/vectors/`; a path may be given as the first argument.

## 6. INFERRED choices, the session's

1. The default read keeps no cMIP (§4.1).
2. Parameters out of form make the Terms invalid under 5.9.4 (KN-R3, MJ-R3), not every attempt not valid.
3. The cMIP's valid and not valid carry as anchored where the Terms name a record, and no qualifier else; the verifier's "not dissolved, as shown", with how many keepers (5.9.3), stands beside (F11).
4. A pointer attempt's acts count for the old agreement's condition once anchored to the **old** agreement's record (5.4.5), whatever the new Terms name (F9; EK-28, EK-29, KN-40, KN-41, MJ-25, MJ-26).
5. The count of keepers an answer about a pointer rests on is the **old** agreement's keepers reached, the pointer's keepers named beside (F10; KN-01: one, KN-04: none).
6. A known party named as a signer who also fills a spot stays a known party, counted once (5.3.2 read as draft 1 read §3.2; MJ-08).
7. The Statement kinds that would dissolve are labelled stand-in kinds (`stand-ins/kinds.md`), their task 23 answer given, never computed.
8. D5's translation for k of n is given in words by the cMIP (Development, §6 gives no form).
9. The vectors carry `given.gone`, a fact outside the acts that no verifier sees, so that the stated cost can be read (EK-25, KN-38, KN-39, MJ-23, MJ-24); it changes no answer.
10. Where the Terms name a record and an attempt's acts are not anchored, the attempt is still listed with its acts left out, answered not shown (the default) or not valid (a cMIP) on nothing counted (EK-28, KN-40, MJ-25); another builder could list no attempt.

## 7. F2, and what rests on it

`stand-ins/default-wording-F2.md` holds 5.4.2(e)'s words against 5.4.4 and 5.5.1(c), the final draft's wording, DubLaw's lean (its read, §5, F2, line 117) and the MOR lead's proposed wording (MOR `docs/lead/notes/2026-12-29-dubsar-reads-of-the-rewrite.md` at `d804da78`, L1, lines 45 to 51; "his word" pending). The session reads the default as the MOR lead's wording reads it. COUNTED, the cases that rest on it, tagged `F2` by the checker: EK-01, EK-02, EK-03, EK-09, EK-10, EK-17, EK-21, EK-22, EK-28, EK-29, and KN-07. The two cMIPs do not rest on it: what counts in whose name on a pointer is 5.5.1(c)'s, which names the pointer's assents in words. The default read says at its top that it rests on the stand-in and that the MOR lead's answer may change it.

## 8. Where I disagree with DubLaw's reading, with the rule quoted

1. **"No change of substance"** (DubLaw's read, §3.1, lines 56 and 57, of k of n and the majority). I disagree: the word of an unmet attempt changes. 5.4.2(c): "Not valid: the acts given do not meet the condition; a verifier MUST answer not valid, with the cMIP's ground, and MUST name the condition's cMIP; the agreement is not dissolved, as shown." Task 21 produces "valid or not valid". Draft 1's KN-R9 and MJ-R9 answered **not shown** "and MUST NOT answer not valid: the missing act may exist"; that reasoning is now 5.4.2(e)'s, of the default alone ("where one is lacking, the condition is not shown met, never not valid"). So eleven KN cases and seven MJ cases change their word. The strike of the counter-signature clause and the renumbering, DubLaw's two items, stand.
2. **"kept as the explicit cMIP only if the lead wants one"** (line 56). I lean no, and give the reason in the text's §1: a cMIP for task 21 produces valid or not valid, so it could not give the default's "not shown"; the twin would be `ending-k-of-n-named` with `k = n`, which is another rule.
3. **The session prompt's reading** of the rewrite (DubLaw's, relayed): I checked each line against the text and agree with every one, with one nuance: "every answer … as shown naming keepers, or as anchored": the frame gives as shown to "every answer of absence", and the cMIP's valid and not valid are no absence; I write them with as anchored or no qualifier, the verifier's absence answers beside carrying as shown and the keepers' count (F11; question 3).

## 9. Findings for the MOR lead, through the Dubsar Suite lead (the letter, not the design)

- **F9. 5.4.5 and 5.9.5, a pointer attempt under Terms that name a record.** "an act that would dissolve the agreement counts only once anchored to it": the new Terms may name another record, or none; 5.4.4 says "wherever the new Terms are kept" of keepers and nothing of records. Lean: anchored to the old agreement's record; another record, per anchoring.
- **F10. 5.9.3 against 5.4.4, how many keepers an answer about a pointer rests on.** The pointer is read at its own keepers; "Every answer under Terms that name keepers names how many keepers it rests on, and which." Lean: the old agreement's keepers reached, the pointer's named beside.
- **F12. 5.4.2(c) says "the agreement is not dissolved, as shown" and nothing of as anchored**, while 5.4.3 gives every answer of absence under it "as shown … or as anchored where the Terms name a record (rule 5.9.5)" and the frame says "Where an answer rests on the anchoring the Terms name, as anchored takes the place of as shown". The session reads (c) with 5.4.3 (KN-40, MJ-25: not dissolved, as anchored). One word for the letter.
- **F13. 5.3.2, a party named as a signer who also fills a spot.** "an assent that fills a spot makes its signer no known party, whatever the words say" against "an identity that signed as a party is a known party, bound as the known parties are, whatever the words call it": read together, a signer named in `parties` who also fills a spot is a known party in one place and a filling's holder in the other, counted once as known (MJ-08). The letter could say so.
- **F14. 5.12.2, one signing, and field 12.** One signing asks the same bytes at field 12, `role`; where one of an agreement's signers assents to the new Terms filling a spot of them, and another does not, the agreement is not shown to have signed (KN-44), and the one that filled is no signer of the pointer anyway (5.4.4). Expected, the session thinks; said here so that a reader of 5.12.2 is not surprised.
- Nothing in the rewrite was found that does not hold or cannot be checked by these texts beyond F2 (§7), already the MOR lead's. No question for him: his lines of 28 and 29 November and 28 December answer what these texts need; everything here is the letter's, for the MOR lead's gate (MOR's `docs/lead/principles.md`).

## 10. Questions for DubLaw, each with the session's lean

1. **Parameters out of form: the Terms invalid under 5.9.4** (KN-R3, MJ-R3), or draft 1's not valid for every attempt? *Lean*: invalid; 5.9.6 does the same for a record the Terms do not name "where the bytes show it, in the cMIP's declaration or the socket's parameters".
2. **Keep an explicit every-known-party cMIP beside the default's reading?** *Lean*: no (§8, item 2).
3. **The qualifier of a cMIP's valid and not valid**: as anchored or none, the verifier's "not dissolved, as shown" with the keepers' count beside (as written), or as shown on the cMIP's answer too? *Lean*: as written; the frame reserves as shown for absence.
4. **`given.gone` in the vectors**, a fact outside the acts: keep it, labelled, so the stated cost reads? *Lean*: keep.
5. **F2**: rest the default read on the stand-in until the MOR lead's word, as done? *Lean*: yes; the alternative (the strict letter) would leave the default unmet by every pointer and is not what (a) and 5.4.4 intend.
6. **The form**: the two cMIP texts write "what it declares it needs" as the specification act's fields (0, 2, 3, 4, 9, 14) and the parameter-dependent needs beside; should `docs/dubs/cmip-form.md`'s part 6 say so for every cMIP on the rewrite? *Lean*: yes, in the form's next pass; the form was not edited here.

## 11. Commands to rerun, with the output pasted (COUNTED)

From the repository root:

```
node tools/dublaw/wave-1/endings/the-default-ending-condition-read/check.mjs
```

```
the-default-ending-condition-read: 32 cases from /home/user/Dubsar/reports/dublaw/wave-1/B/vectors/the-default-ending-condition-read.json
A count is not a check: "applied" is said of a count, never "works". Not a verifier of the core.
match    EK-01: T2: valid, by default; beneath: one attempt T2 (5.4.5)
match    EK-02: T2: not shown, by default, as shown; beneath: none met (5.4.5)
match    EK-03: T2: not shown, by default, as shown; beneath: none met (5.4.5)
match    EK-04: statements: valid, by default; beneath: one attempt statements (5.4.5)
match    EK-05: statements: valid, by default; beneath: one attempt statements (5.4.5)
match    EK-06: statements: valid, by default; beneath: one attempt statements (5.4.5)
match    EK-07: statements: not shown, by default, as shown; beneath: none met (5.4.5)
match    EK-08: T2: not shown, by default, as shown; beneath: none met (5.4.5)
match    EK-09: T2: valid, by default; beneath: one attempt T2 (5.4.5)
match    EK-10: T2: valid, by default; T3: valid, by default; beneath: fork T2/T3 (5.7.2)
match    EK-11: statements: not shown, by default, as shown; beneath: none met (5.4.5); left out: e-ben
match    EK-12: statements: not shown, by default, as shown; beneath: none met (5.4.5); left out: e-ben
match    EK-13: T2: valid; beneath: one attempt T2 (5.4.5)
match    EK-14: (no attempt); beneath: unchecked (5.4.2(g))
match    EK-17: T2: valid, by default; beneath: one attempt T2 (5.4.5)
match    EK-18: statements: unchecked; beneath: unchecked (5.4.5)
match    EK-19: statements: valid, by default; beneath: one attempt statements (5.4.5)
match    EK-20: statements: valid, by default; beneath: one attempt statements (5.4.5)
match    EK-21: T2: valid, by default; T3: valid, by default; beneath: unchecked (5.8.3)
match    EK-22: T2: valid, by default; T3: valid, by default; beneath: by knots T2 (5.4.5)
match    EK-23: statements: not shown, by default, as shown; beneath: none met (5.4.5)
match    EK-24: (no attempt); beneath: none met (5.4.5); not put: T2
match    EK-25: statements: not shown, by default, as shown; beneath: none met (5.4.5)
match    EK-26: statements: not shown, by default, as shown; beneath: none met (5.4.5)
match    EK-27: statements: valid, by default; beneath: one attempt statements (5.4.5)
match    EK-28: T2: valid, by default, as anchored; T3: not shown, by default, as anchored; beneath: one attempt T2 (5.4.5); left out: T3, a-ana-T3
match    EK-29: T2: valid, by default, as anchored; T3: valid, by default, as anchored; beneath: by the record T2 (5.4.5)
match    EK-30: statements: not shown, by default, as shown; beneath: none met (5.4.5); left out: e-ben
match    EK-31: statements: unchecked; beneath: unchecked (5.4.5)
match    EK-32: statements: valid, by default; beneath: one attempt statements (5.4.5)
match    EK-33: T2: not shown, by default, as shown; beneath: none met (5.4.5)
match    EK-34: (no attempt); beneath: not yet anchored (5.9.5)

passed 32, failed 0, total 32.
answer words given (per attempt or Terms): not shown 12, unchecked 2, valid 20
rules applied (cases): 5.11.4 1, 5.12.2 8, 5.4.2(a) 30, 5.4.2(e) 29, 5.4.2(g) 1, 5.4.4 2, 5.4.5 6, 5.5.1 29, 5.5.3 1, 5.6.2 2, 5.7.2 1, 5.7.3 1, 5.7.4 1, 5.8.3 1, 5.9.2 2, 5.9.5 2, F2 10, KN-R2 1, KN-R7 1, the frame, §5 2
```

```
node tools/dublaw/wave-1/endings/ending-k-of-n-named/check.mjs
```

```
ending-k-of-n-named: 43 cases from /home/user/Dubsar/reports/dublaw/wave-1/B/vectors/ending-k-of-n-named.json
A count is not a check: "applied" is said of a count, never "works". Not a verifier of the core.
match    KN-01: T2: valid; beneath: one attempt T2 (5.4.5)
match    KN-02: T3: not valid; beneath: none met (5.4.5)
match    KN-03: (no attempt); beneath: none met (5.4.5); not put: T3
match    KN-04: T2: valid; beneath: one attempt T2 (5.4.5)
match    KN-05: (no attempt); beneath: none met (5.4.5)
match    KN-06: T2: valid; beneath: one attempt T2 (5.4.5)
match    KN-07: T2: not shown, by default, as shown; beneath: none met (5.4.5)
match    KN-08: T2: valid; beneath: one attempt T2 (5.4.5)
match    KN-09: statements: not valid; beneath: none met (5.4.5)
match    KN-10: statements: valid; beneath: one attempt statements (5.4.5)
match    KN-11: (no attempt); beneath: none met (5.4.5)
match    KN-12: statements: unchecked; beneath: unchecked (5.4.5)
match    KN-13: statements: not valid; beneath: none met (5.4.5)
match    KN-14: statements: not valid; beneath: none met (5.4.5)
match    KN-15: statements: not valid; beneath: none met (5.4.5); left out: e-cy
match    KN-16: statements: unchecked; beneath: unchecked (5.4.5)
match    KN-17: statements: not valid; beneath: none met (5.4.5); left out: e-ben
match    KN-18: statements: valid; beneath: one attempt statements (5.4.5)
match    KN-22: T2: valid; T3: valid; beneath: fork T2/T3 (5.7.2)
match    KN-23: T2: valid; T3: valid; beneath: by knots T2 (5.4.5)
match    KN-24: T2: valid; T3: valid; beneath: unchecked (5.8.3)
match    KN-25: T2: valid; beneath: one attempt T2 (5.4.5)
match    KN-26: T2: not valid; beneath: none met (5.4.5)
match    KN-27: T2: valid; beneath: one attempt T2 (5.4.5)
match    KN-28: T2: unchecked; beneath: unchecked (5.4.5)
match    KN-29: T2: valid; beneath: one attempt T2 (5.4.5)
match    KN-30: Terms: invalid (5.9.4)
match    KN-31: Terms: invalid (5.9.4)
match    KN-32: (no attempt); beneath: unchecked (5.4.2(g))
match    KN-33: T2: valid; T3: valid; beneath: fork T2/T3 (5.7.2)
match    KN-34: T2: not valid; beneath: none met (5.4.5)
match    KN-35: statements: valid; beneath: one attempt statements (5.4.5)
match    KN-36: T2: valid; beneath: one attempt T2 (5.4.5)
match    KN-37: T2: valid; beneath: one attempt T2 (5.4.5)
match    KN-38: statements: valid; beneath: one attempt statements (5.4.5)
match    KN-39: statements: not valid; beneath: none met (5.4.5)
match    KN-40: T2: valid, as anchored; T3: not valid; beneath: one attempt T2 (5.4.5); left out: T3, a-ben-T3
match    KN-41: T2: valid, as anchored; T3: valid, as anchored; beneath: by the record T2 (5.4.5)
match    KN-42: statements: not valid; beneath: none met (5.4.5); left out: e-cy
match    KN-43: Terms: unchecked (5.9.4)
match    KN-44: T2: not valid; beneath: none met (5.4.5)
match    KN-45: statements: valid; beneath: one attempt statements (5.4.5)
match    KN-46: statements: valid; beneath: one attempt statements (5.4.5)

passed 43, failed 0, total 43.
answer words given (per attempt or Terms): invalid 2, not shown 1, not valid 12, unchecked 4, valid 26
rules applied (cases): 5.11.4 2, 5.12.2 8, 5.4.2(a) 39, 5.4.2(e) 1, 5.4.2(g) 1, 5.4.4 3, 5.4.5 8, 5.5.1 36, 5.6.2 2, 5.7.2 2, 5.7.3 1, 5.7.4 1, 5.8.3 1, 5.9.2 2, 5.9.5 1, F2 1, KN-R1 1, KN-R10 2, KN-R11 3, KN-R2 38, KN-R3 3, KN-R7 21, KN-R9 12
```

```
node tools/dublaw/wave-1/endings/ending-majority-known-parties/check.mjs
```

```
ending-majority-known-parties: 30 cases from /home/user/Dubsar/reports/dublaw/wave-1/B/vectors/ending-majority-known-parties.json
A count is not a check: "applied" is said of a count, never "works". Not a verifier of the core.
match    MJ-01: T2: valid; beneath: one attempt T2 (5.4.5)
match    MJ-02: T2: not valid; beneath: none met (5.4.5)
match    MJ-03: T2: valid; beneath: one attempt T2 (5.4.5)
match    MJ-04: T2: not valid; beneath: none met (5.4.5)
match    MJ-05: statements: valid; beneath: one attempt statements (5.4.5)
match    MJ-06: statements: not valid; beneath: none met (5.4.5)
match    MJ-07: statements: not valid; beneath: none met (5.4.5)
match    MJ-08: statements: valid; beneath: one attempt statements (5.4.5)
match    MJ-09: T2: valid; beneath: one attempt T2 (5.4.5)
match    MJ-10: T2: valid; T3: valid; beneath: fork T2/T3 (5.7.2)
match    MJ-11: T2: valid; T3: valid; beneath: by knots T2 (5.4.5)
match    MJ-12: statements: not valid; beneath: none met (5.4.5); left out: e-ben
match    MJ-13: statements: not valid; beneath: none met (5.4.5); left out: e-cy
match    MJ-14: statements: unchecked; beneath: unchecked (5.4.5)
match    MJ-15: Terms: invalid (5.9.4)
match    MJ-16: (no attempt); beneath: unchecked (5.4.2(g))
match    MJ-18: T2: valid; beneath: one attempt T2 (5.4.5)
match    MJ-19: statements: unchecked; beneath: unchecked (5.4.5)
match    MJ-20: statements: not valid; beneath: none met (5.4.5)
match    MJ-21: statements: valid; beneath: one attempt statements (5.4.5)
match    MJ-22: statements: valid; beneath: one attempt statements (5.4.5)
match    MJ-23: statements: valid; beneath: one attempt statements (5.4.5)
match    MJ-24: statements: not valid; beneath: none met (5.4.5)
match    MJ-25: T2: valid, as anchored; T3: not valid; beneath: one attempt T2 (5.4.5); left out: T3, a-ben-T3
match    MJ-26: T2: valid, as anchored; T3: valid, as anchored; beneath: by the record T2 (5.4.5)
match    MJ-27: statements: not valid; beneath: none met (5.4.5); left out: e-cy
match    MJ-28: statements: not valid; beneath: none met (5.4.5)
match    MJ-29: statements: valid; beneath: one attempt statements (5.4.5)
match    MJ-30: statements: valid; beneath: one attempt statements (5.4.5)
match    MJ-31: T2: not valid; beneath: none met (5.4.5)

passed 30, failed 0, total 30.
answer words given (per attempt or Terms): invalid 1, not valid 12, unchecked 2, valid 18
rules applied (cases): 5.11.4 2, 5.12.2 5, 5.4.2(a) 28, 5.4.2(g) 1, 5.4.4 1, 5.4.5 5, 5.5.1 28, 5.6.2 2, 5.7.2 1, 5.7.3 1, 5.7.4 1, 5.9.2 2, 5.9.5 1, MJ-R10 2, MJ-R11 2, MJ-R2 28, MJ-R3 1, MJ-R7 15, MJ-R9 12
```

Each exits 0. "match" is said of a case; "applied" of a count; nothing here says "works".

## 12. Stand-ins used

Each in its own file under `stand-ins/`, labelled; none folded into a text; none rests on Money.

- `default-wording-F2.md`: **stand-in: the default's wording against the way out, waits for the MOR lead's answer and his word** (5.4.2(e), 5.4.4, 5.5.1(c)). The default read rests on it.
- `spec-hash.md`: **stand-in: a cMIP's name, waits for the one re-signing** (Development, rules 1 and 21; Agreements, 5.1.1 and §6). Working names everywhere.
- `test-identities.md`: **stand-in: identities as test names, waits for vectors with bytes** (Agreements, §3; 5.9.1).
- `kinds.md`: **stand-in: the Statement kinds the vectors name, waits for a kind's cMIP (task 23)**: what such a cMIP must declare.

## 13. What this session did not do

It changed nothing in MOR's repository; it did not touch `reports/dublaw/wave-4/B/`, `reports/dublaw/stand-ins.md`, `docs/dubs/cmip-form.md`, `PINS.md` or anything under `docs/`; it wrote no bytes and no vectors with bytes; it wrote no kind's cMIP; it did not re-read the freeze test suite beyond draft 1's step references at `c894ab4c`; it merged nothing. Before the push the whole diff was read for private keys, signing words, key files, real money, onion addresses, server addresses, ports, anything from the hosts' folders or the research copy, and the author's personal name: none appears; the author is "Nobody, allegedly". The branch is a draft pull request for DubLaw to read first (every checker rerun, every file opened, the diff and the texts read against the rewrite), then the lead.

*Licence: CC BY 4.0 (`LICENSE-DOCS`). Author: Nobody, allegedly.*

---

## DubLaw's check, 29 December 2026, 19:10

*DubLaw's, in its window; the session's report above is its record and is not edited.*

- **Rerun** from a fresh checkout of the branch at `c17ea7c`: the three checkers, 32, 43 and 30 of 105, each exit 0; wave four's three on main, 24, 37 and 22, each exit 0. The two planted flips were not rerun (the session's). Every file opened; the diff read (15 files, 12,396 lines); no key, address, port or personal name in it.
- **The texts read against the rewrite**: the rules quoted are the rewrite's; the moved-beneath blocks are identical in the two cMIPs (`diff`, rerun: `identical`); the line numbers the texts cite hold at `f9875d9f` too (the ten lines edited that evening were edited in place; 1,902 lines before and after).
- **F2 struck.** His word of 29 December, 17:57, settled 5.4.2(e) as the texts read it (MOR's `decided-edits.md`, the L1 entry). DubLaw struck the stand-in: the new wording is quoted in the default read's §2; the ten cases once marked F2, and KN-07, are TRACED; the `F2` tag is gone from the vectors and from the checker (one line, commented); the checkers rerun after the strike: 32, 43, 30, each exit 0. The section "F2" of `stand-ins.md` keeps the record.
- **One stand-ins file.** The session ran on the first form of its prompt (a `stand-ins/` folder, four files). On the lead's condition of 17:48, DubLaw folded the three remaining files into `stand-ins.md`, one labelled section each (the spec hash, the test identities, the dissolving kinds), the texts repointed to the sections; nothing of their content changed but the pointers between them.
- **The session's questions, DubLaw's answers** (§10): 1, invalid under 5.9.4, as written (the lean holds: 5.9.6 says it of the parameters' bytes). 2, no explicit every-known-party cMIP (the session's reason is right: it could not answer in the default's word). 3, as written: the cMIP's valid and not valid with as anchored or none, the verifier's absence beside with the keepers' count. 4, keep `given.gone`, labelled. 5, settled by his word. 6, yes, in the form's next pass with the lead, at the pin.
- **For the MOR lead, through the Dubsar Suite lead** (§9): F9 and F10 go as readings to confirm, not as findings: 5.4.5's "anchored to it" is the old Terms' record, and 5.4.4's "wherever the new Terms are kept" is said of keepers only, so the letter gives the asymmetry the session read; F12 (5.4.2(c)'s "as shown" with no "as anchored") goes as a one-word wording note; F13 (5.3.2, a signer-party who also fills a spot) as a wording note; F14 is not a finding. The suite note on 3.9am (§9 of the default read) goes to the MOR lead for the suite's rewrite.
- **Not final.** No stranger's read yet; the lead reads first.

