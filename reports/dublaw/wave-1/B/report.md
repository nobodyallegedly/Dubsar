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

---

## The answers pass, 30 December 2026

*A session's, for DubLaw: its answers to the stranger's read (`answers-to-the-read.md`) placed in the three texts, their vectors and their checkers. The session's report and DubLaw's check above are the record and are not edited. Marks: TRACED, COUNTED, INFERRED, as the texts use them. Author: Nobody, allegedly.*

**In plain words.** The fourteen items the answers give to this pass are placed, with the two sentences a signer could misread. The three checkers pass, 108 cases of 108. No rule is added: MJ-R3 has a new ground, and R4, R6 and R9 of both cMIPs each gain the sentence or clause the answers ask for. In three cases a second pointer that never reached the record is now "not put"; before, it was given an answer. The checker no longer assumes that new Terms are complete, and a case now fails if the checker applied a rule its tags do not name. One thing found on the way needs DubLaw's eye first (question 1, below): the checker counts forks that the core says are none.

### The ground

- The core: `docs/mir/next/MIR.md` at MOR main `f9875d9f`, SHA-256 `b863dcd44e0caad240139f3459d5739c9e9fd5dcc69c0e406f1e174a38371a82`, computed by the session and equal to the one the texts name. A draft, not pinned.
- The branch at `fa425a1`. The read (`claude/dublaw-w1-b-read`, `ec57505`) read whole, then the answers.

### The counts, before and after (COUNTED)

| Text | Before (`fa425a1`) | After | Words before | Words after |
|---|---|---|---|---|
| the default | 32 of 32, exit 0 | 33 of 33, exit 0 | not shown 12, unchecked 2, valid 20 | not shown 13, unchecked 2, valid 20 |
| k of n | 43 of 43, exit 0 | 44 of 44, exit 0 | invalid 2, not shown 1, not valid 12, unchecked 4, valid 26 | invalid 2, not shown 1, not valid 13, unchecked 4, valid 26 |
| the majority | 30 of 30, exit 0 | 31 of 31, exit 0 | invalid 1, not valid 12, unchecked 2, valid 18 | invalid 1, not valid 13, unchecked 2, valid 18 |

In each file the same two steps move the words: one attempt goes from answered to not put, and the new case adds two.

The rules applied, by number of cases. Before, only what the old checker recorded; after, the whole path:

```
before
the default   5.11.4 1, 5.12.2 8, 5.4.2(a) 30, 5.4.2(e) 29, 5.4.2(g) 1, 5.4.4 2, 5.4.5 6, 5.5.1 29, 5.5.3 1, 5.6.2 2, 5.7.2 1, 5.7.3 1, 5.7.4 1, 5.8.3 1, 5.9.2 2, 5.9.5 2, KN-R2 1, KN-R7 1, the frame, §5 2
k of n        5.11.4 2, 5.12.2 8, 5.4.2(a) 39, 5.4.2(e) 1, 5.4.2(g) 1, 5.4.4 3, 5.4.5 8, 5.5.1 36, 5.6.2 2, 5.7.2 2, 5.7.3 1, 5.7.4 1, 5.8.3 1, 5.9.2 2, 5.9.5 1, KN-R1 1, KN-R10 2, KN-R11 3, KN-R2 38, KN-R3 3, KN-R7 21, KN-R9 12
the majority  5.11.4 2, 5.12.2 5, 5.4.2(a) 28, 5.4.2(g) 1, 5.4.4 1, 5.4.5 5, 5.5.1 28, 5.6.2 2, 5.7.2 1, 5.7.3 1, 5.7.4 1, 5.9.2 2, 5.9.5 1, MJ-R10 2, MJ-R11 2, MJ-R2 28, MJ-R3 1, MJ-R7 15, MJ-R9 12
after
the default   5.11.4 1, 5.12.2 8, 5.3.1 13, 5.3.2 1, 5.4.2(a) 31, 5.4.2(e) 31, 5.4.2(g) 1, 5.4.4 15, 5.4.5 31, 5.5.1 30, 5.5.3 1, 5.6.2 2, 5.7.2 1, 5.7.3 1, 5.7.4 1, 5.8.3 4, 5.9.2 3, 5.9.3 3, 5.9.5 4, KN-R2 1, KN-R7 1, the frame, §5 2
k of n        5.11.4 2, 5.12.2 8, 5.3.1 21, 5.4.2(a) 40, 5.4.2(e) 1, 5.4.2(g) 1, 5.4.4 23, 5.4.5 40, 5.5.1 37, 5.6.2 2, 5.7.2 2, 5.7.3 1, 5.7.4 1, 5.8.3 5, 5.9.2 3, 5.9.3 5, 5.9.4 3, 5.9.5 3, KN-R1 2, KN-R10 3, KN-R11 3, KN-R2 36, KN-R3 3, KN-R7 21, KN-R9 12
the majority  5.11.4 2, 5.12.2 5, 5.3.1 11, 5.3.2 2, 5.4.2(a) 29, 5.4.2(g) 1, 5.4.4 12, 5.4.5 29, 5.5.1 29, 5.6.2 2, 5.7.2 1, 5.7.3 1, 5.7.4 1, 5.8.3 3, 5.9.2 2, 5.9.3 2, 5.9.5 3, MJ-R1 3, MJ-R10 3, MJ-R11 2, MJ-R2 29, MJ-R3 1, MJ-R7 15, MJ-R9 12, the frame, §6 1
```

The tags in the vectors go from 191 to 665. Under the new checker the vectors as they stood at `fa425a1` pass in 3 cases of 105: every one of the other 102 has a rule applied that no tag named. A count says applied, never works.

### Each item, and where

Lines are the files' own after this pass. "Checker" is `tools/dublaw/wave-1/endings/_shared/endings-by-signatures.mjs`; "vectors" is the text's file under `vectors/`.

| Item | What was done | Where |
|---|---|---|
| 1 | MJ-02 is given the completion `{T2: "valid"}`, with EK-02's note. Where a case gives none, the checker applies 5.3.1's default from the assents held and its path says 5.3.1; where the socket names a cMIP, it answers unchecked and does not put the attempt. One sentence in each text | majority's vectors l.152, 213-214; `model.given`, l.44 of each file; checker l.25-30, 218-244, 376-384; default l.130; k of n l.131; majority l.124 |
| 2 | T3 of EK-28, KN-40 and MJ-25 is "not put (5.4.2(a), 5.9.5)", with its why. The checker treats "not anchored" as it treats "not at the keepers". One sentence in R6 of each cMIP, word for word the same, and one in the default read's §3 | default's vectors l.2789; k of n's l.3958, 4073; majority's l.2371, 2479; `model.expect`, l.46 of each; checker l.156-170, 369-375, 387-392; default l.52, 102; k of n l.70, 171; majority l.63, 151 |
| 3 | Not valid carries "as anchored" where the Terms name a record, nothing where they do not. In F11 the misquotation of the form is struck and the frame's §5 quoted | checker l.414; k of n l.80, 210; majority l.73 |
| 4 | MJ-R3 rests on the frame's §6, INFERRED; the question for the MOR lead is noted in §11, F3. KN-R3 keeps 5.9.4 | majority l.30, 51, 71, 79, 142, 162, 174; its vectors l.8, 44, 46, 1495, 1557-1561; checker l.51-54, 61, 63 |
| 6 | The quotation that was not the rewrite's is gone; the frame's §6 is quoted | k of n l.52; majority l.45; `stand-ins.md` l.42 |
| 8 | His three lines of 29 December cited to Dubsar's `docs/decisions.md`, by the entry's heading | default l.19; k of n l.17; majority l.17 |
| 9 | Sixteen ledger line numbers replaced by the entry's heading and date: five in each text, one more in the majority's F1 | default l.7, 19; k of n l.7, 17; majority l.7, 17, 172 |
| 10 | The suite's commit stands four times in the three texts, each `c894ab4c`, as `PINS.md` l.31 has it. No mismatch; `c894ac4c` in none | default l.136; k of n l.26, 186; majority l.166 |
| 11 | The box first, the built-on line under it | l.3-11 of each text |
| 12 | KN-04 named as friction, with DubLaw's lean, INFERRED. Nothing sent | k of n l.192; its vectors l.350 |
| 13 | EK-35, KN-47, MJ-32: one signature on each of two pointers, met only by adding them. R4 cites 5.4.2(a)'s "one attempt, read alone" | default's vectors l.3417-3525; k of n's l.4815-4937; majority's l.3196-3311; default l.51, 109, 111; k of n l.68, 178, 182; majority l.61, 158, 162 |
| 14 | KN-44's note without the drafting residue | k of n's vectors l.4456 |
| 15 | The checker records the path and compares it with the tags both ways; `why`, `lacking` and `left_out` compared where given; the first lines of each checker say what is and is not compared; the sentence on the checker in each text | checker l.5-23, 104-106, 475-501, 503-531; l.2-9 of each `check.mjs`; `rules` of every case, and `model.rules`, l.47 of each vectors file; default l.73, 77-109, 132; k of n l.131, 135-178, 180; majority l.124, 128-158, 160 |
| 16 | Unchecked is the verifier's in all three, naming the default or the cMIP | default l.63, 67, 69, 92, 105; k of n l.86; majority l.79; checker l.403 |
| 3.12 | "take more than half"; "a person is never shown the bytes' positions" | majority l.109; k of n l.37 |

The blocks "Beneath" of the two cMIPs, and their R11, are still word for word the same, prefix apart (§4.4's commands, rerun). Each table row's answer, order and rules were compared by script with the checker's output: 108 of 108 agree.

### Choices, where an answer left one

1. **The head's order.** The line "Answers … placed" stands directly under the title, as the task says; then the box; then the built-on line.
2. **Item 1's sentence in the default read** is in its §8: its vectors section is §8, not §9.
3. **A completion given as "unchecked"** is treated as item 1 treats one whose cMIP gives no answer: not put, the question unchecked.
4. **"None of whose acts remain"** (item 2) is applied to the Statements too: if every one is left out, the attempt is not put.
5. **The three new cases name a record.** With T3 of KN-40 and MJ-25 no longer put, no other case would hold item 3's "as anchored" on not valid. KN-47 and MJ-32 do.
6. **R9 of both cMIPs** gains the clause on the qualifier that R7 already had, so that item 3 stands in the rule and not in F11 alone.
7. **The majority where the declaration is not held** is unchecked on the frame's §5, since item 4 keeps 5.9.4 for k of n.
8. **What "fired" means** (item 15). A rule is recorded where its own condition holds and something of the answer comes from it; a check that passes and changes nothing is not. The checker's first lines say so. The tags were written by hand on that criterion before the new checker first ran, and all matched. One session wrote both: that shows they agree, not that the criterion is right.
9. **Unchecked under the default** reads "unchecked, by default" in the table and in the checker's output (EK-18, EK-31).
10. **The two COUNTED lines** (k of n l.180, majority l.160) are rewritten from the run. Before, k of n's claimed 5.5.3 and the majority's MJ-R1, which no case of theirs had applied by the count. MJ-R1 now is, in three; 5.5.3 is applied in EK-08 only, and both texts say so.

### The plants

In copies outside the repository; nothing of them is in it.

| Planted in the vectors | What the checker said |
|---|---|
| KN-02's T3 "valid"; KN-22's order "by knots" | exit 1, 42 of 44: `attempt T3.answer: got "not valid", expected "valid"`; `beneath.order: got "fork", expected "by knots"` |
| EK-35's `lacking` test-ana; EK-28's `why` "not at the keepers" | exit 1, 31 of 33: `attempt T2.lacking: got ["test-ben"], expected ["test-ana"]`; `left_out T3.why: got "not anchored to the record the Terms name", expected "not at the keepers"` |
| MJ-32's qualifier none; MJ-15's rule 5.9.4 | exit 1, 29 of 31: `attempt T3.qualifier: got "as anchored", expected null`; `terms.rule: got "the frame, §6", expected "5.9.4"` |
| MJ-06, the right word with a wrong rule | exit 1, 30 of 31: `attempt statements.rule: got "MJ-R9", expected "MJ-R10"` |
| **KN-06, the tag 5.3.1 taken away** | exit 1, 43 of 44: `rules applied but not tagged: 5.3.1` |
| EK-04, a tag 5.7.4 added | exit 1, 32 of 33: `rules tagged but not applied: 5.7.4` |

The other way round, an old or wrong line put into a copy of the checker, and the cases that notice: a completion not given taken as valid, 45; a pointer's Terms act asked at its keepers only, EK-28, KN-40 and MJ-25; not valid with no qualifier, KN-47 and MJ-32; the majority on 5.9.4, MJ-15; signatures added across attempts, 12, the three new cases among them; no fork ever left out, 6; the guard on a filling's `role` removed, **none** (question 4).

### Found, not foreseen by the answers: questions for DubLaw

Nothing below is changed.

1. **The checker counts forks the core does not.** 5.6.2: "An act not at the keepers makes no fork (rule 5.9.2), and an unreachable keeper leaves the question unchecked"; 5.7.2: "an act not anchored where the Terms name a record is no tip, and two anchored acts are no fork (rule 5.9.5)". The checker reads a fork over every act it holds of the agreement (l.191-210), wherever those acts stand; so it did at `fa425a1`. Four variants of KN-17, run by hand: the rival act at no keeper; not anchored; both acts anchored; and its keeper out of reach. In all four the checker leaves out Ben's Statement and answers not valid. By the words above, it counts in the first three (valid) and the fourth is unchecked. No case holds any of the four, so no count above moves, and R6 (b) of the two cMIPs does not say it either. The new default of 5.3.1 reads forks the same way. Are the exceptions to go into the checker and R6, with a case each?
2. **The agreement's own Terms, beyond KN-04.** EK-31 and KN-16 put a keeper out of reach and mark the Statements unchecked, but not the agreement's own Terms. The checker never reads where those stand, and its first lines now say so. If the letter of 5.9.2 holds against DubLaw's lean, every answer under Terms whose keeper is out of reach is unchecked, whatever its own acts show, and KN-04 is one of them. Should the finding for the MOR lead say so?
3. **R11 against items 1 and 4.** MJ-R11 still cites 5.9.4 for a declaration not held, where MJ-R3 now cites the frame's §5; and both R11 list "the completion of a pointer's Terms" among what a count needs, though such a pointer is no longer put to the count. R11 is the same words in both cMIPs, so it is left. Should it be reworded in both?
4. **KN-44 reaches its word by another road than its note.** Xb's act fills a spot, so 5.4.4 sets it aside before any payload is compared; agr-x is then short of one signer's act (5.12.2). The comparison of payloads its note describes is held by EK-26 and MJ-28. For the same reason no case notices if the guard on `role` goes: KN-44 then gets to the same word by its payloads, and in KN-34, EK-33 and MJ-31 the guard on the spot's holder gives the same answer. Should KN-44 be redrawn?
5. **Four routes no case holds**, each run by hand and answered as the answers ask: new Terms whose completion socket names a cMIP that gives no answer; a pointer's Terms act not at its keepers; every Statement left out; new Terms that carry `for` (5.12.1). Should they be cases?
6. **The record's heading.** The answers' item 8 names an entry "Dubsar has centre stage". Those words are in the title of the commit that placed his line of 17:25 (`d9212e9`); the record itself has the heading "29 December 2026, 17:18: the rewrite is the text to read", and the texts cite that.
7. **Small, seen and left.** In k of n's §10 the row of KN-02 (l.191) has three cells for four columns. The built-on line names four rules the edits touch, the answers' item 7 three. `stand-ins.md` l.42 had the words without quotation marks, so there were none to take away.

### Not done

No bytes and no vectors with bytes. Nothing sent to the MOR lead: item 12's finding, item 4's question and the two wording notes are DubLaw's to send. MOR's repository, `docs/`, `answers-to-the-read.md`, `reports/dublaw/wave-1/C4/` and `reports/dublaw/wave-1/B/stranger/` untouched. Nothing merged; draft 2 stays draft 2. Before the push the whole diff was read for private keys, signing words, addresses, ports and personal names: none appears. To rerun, from the repository root: `node tools/dublaw/wave-1/endings/<text>/check.mjs`, for the three texts.

*Licence: CC BY 4.0 (`LICENSE-DOCS`). Author: Nobody, allegedly.*

## The scoping pass, 30 December 2026

*A session's, for DubLaw: his word of 30 December on keepers and records, and DubLaw's answers to the seven questions of the pass above (`answers-to-the-read.md`, "The answers pass's questions, answered"), placed in the three texts, their vectors and their checkers. The sections above are the record and are not edited. Marks: TRACED, COUNTED, INFERRED, as the texts use them. Author: Nobody, allegedly.*

**In plain words.** A keeper is the relay an agreement's acts are fetched from. The texts used to say that an act away from the keepers never counts. His word of 30 December narrows that to agreements that name keepers and no record. Where an agreement names a record, a blockchain for one, an act counts once it is anchored there, from any copy, and the keepers condition nothing. The three texts and their checker now read it so. An agreement whose keeper has died can still be left, by new Terms that point to it: that case, KN-04, was named as friction and is now settled by the core's own words. The checker has also stopped seeing a fork in acts the core says make none. All 122 cases pass, fourteen of them new, and no rule is added. Two things want DubLaw's eye before the lead reads the texts as final: the checker still applies a condition the core dropped on 30 December (question 1), and the core moved in one more chapter than the task lists (question 2).

### The ground

- The core: `docs/mir/next/MIR.md` at MOR main `dcde58a7`, SHA-256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, 1,946 lines, computed by the session and equal to the task's. A draft, not a frozen core: `PINS.md` on Dubsar's main names this commit under the heading "The core text: the MIR, not pinned yet".
- What moved in it since `f9875d9f`, COUNTED by diff, part by part: Agreements in fifteen lines, the frame in two, Development in four, Money throughout, Identity in two. Text and Envelopes did not move. The entries of 30 December in MOR's `docs/mir/next/decided-edits.md` were read before any text was touched.
- The branch at `23e5cf1`; nothing was pushed to it since.

### The counts, before and after (COUNTED)

| Text | Before (`23e5cf1`) | After | Words before | Words after |
|---|---|---|---|---|
| the default | 33 of 33, exit 0 | 37 of 37, exit 0 | not shown 13, unchecked 2, valid 20 | not shown 13, unchecked 2, valid 21 |
| k of n | 44 of 44, exit 0 | 51 of 51, exit 0 | invalid 2, not shown 1, not valid 13, unchecked 4, valid 26 | invalid 2, not shown 1, not valid 13, unchecked 5, valid 30 |
| the majority | 31 of 31, exit 0 | 34 of 34, exit 0 | invalid 1, not valid 13, unchecked 2, valid 18 | invalid 1, not valid 13, unchecked 3, valid 19 |

The rules applied, by number of cases. Before: the lines printed under "after" in the pass above, run again at `23e5cf1` and equal. After:

```
the default   5.11.4 1, 5.12.1 1, 5.12.2 8, 5.3.1 14, 5.3.2 1, 5.4.2(a) 35, 5.4.2(e) 35, 5.4.2(g) 1, 5.4.4 16, 5.4.5 35, 5.5.1 31, 5.5.3 1, 5.6.2 2, 5.7.2 1, 5.7.3 1, 5.7.4 1, 5.8.3 4, 5.9.2 6, 5.9.3 4, 5.9.5 6, KN-R2 1, KN-R7 1, the frame, §5 2
k of n        5.11.4 2, 5.12.2 8, 5.3.1 21, 5.4.2(a) 47, 5.4.2(e) 1, 5.4.2(g) 1, 5.4.4 24, 5.4.5 47, 5.5.1 42, 5.6.2 4, 5.7.2 4, 5.7.3 1, 5.7.4 1, 5.8.3 5, 5.9.2 8, 5.9.3 7, 5.9.4 3, 5.9.5 7, KN-R1 2, KN-R10 3, KN-R11 4, KN-R2 41, KN-R3 3, KN-R7 25, KN-R9 12, the frame, §6 2
the majority  5.11.4 2, 5.12.2 5, 5.3.1 11, 5.3.2 2, 5.4.2(a) 32, 5.4.2(g) 1, 5.4.4 13, 5.4.5 32, 5.5.1 30, 5.6.2 2, 5.7.2 1, 5.7.3 1, 5.7.4 1, 5.8.3 3, 5.9.2 4, 5.9.3 2, 5.9.4 1, 5.9.5 5, MJ-R1 3, MJ-R10 3, MJ-R11 2, MJ-R2 30, MJ-R3 1, MJ-R7 16, MJ-R9 12, the frame, §5 1, the frame, §6 1
```

Under the new checker, the vectors as they stood at `23e5cf1` pass in 105 cases of 108. The other three are MJ-15, KN-30 and KN-31, whose ground his word of 12:23 moved: 5.9.4, with the frame's §6 beside it. No old case changes its answer's word. The tags go from 665 to 750, the new ones written by hand before the checker first ran on them. A count says applied, never works.

### Each item, and where

Lines are the files' own after this pass. "Checker" is `tools/dublaw/wave-1/endings/_shared/endings-by-signatures.mjs`; "vectors" is the text's file under `vectors/`.

**Part one: his word of 30 December**

| Item | What was done | Where |
|---|---|---|
| 1, the keeper's scope | Every sentence on acts at the keepers, or on how many keepers an answer rests on, says "where the Terms name keepers and no record". 5.9.5 is quoted for Terms that name both. The two stated costs, 5.9.2's words and task 24's row are quoted in none of the three texts, so nothing there was to be re-quoted | default l.56-57, 70-71, 119, 167; k of n l.47, 74, 83-84, 86, 202, 221-222; majority l.40, 67, 76, 79, 178; the rows of EK-12, 30, 31, KN-15, 16, 42, MJ-13, 27 |
| 2, the dead keeper | 5.4.4 re-quoted to its end. KN-04 is a pass, settled, TRACED to 5.4.4 and to the ledger's entry. The majority text held none of 5.4.4's old words | k of n l.74, 194, 204, its vectors l.351; default l.57, 166; majority l.67 |
| 3, the checker | The keeper test runs only under Terms that name keepers and no record. Elsewhere the path holds 5.9.2, and the output says "a record named: the keepers of R condition nothing (5.9.2)" in place of a count | checker l.22-24, 164-194, 565, 593-595 |
| 4, two cases each | (a) an act anchored and at none of the keepers: EK-36, MJ-33, KN-48, valid, as anchored. (b) acts at the keeper and not anchored: EK-37, MJ-34, KN-49, not put (5.4.2(a), 5.9.5) | default's vectors l.3527-3721, rows l.114-115; majority's l.3314-3522, rows l.164-165; k of n's l.4946-5168, rows l.184-185 |
| 5, B1 | Not valid, as anchored where the Terms name a record, cites 5.4.2(c) beside the frame's §5 | k of n l.84, 90, 222; majority l.77, 83; default l.73; checker l.483 |
| 5, B2 | One sentence: a known party who also fills a spot is counted once (5.3.2). MJ-08 already holds such a signer, so no case was added | majority l.73; k of n l.80; default l.47, INFERRED before, now TRACED |
| 5, C2 | MJ-R3 and KN-R3 rest on 5.9.4's new sentence, the frame's §6 beside it. The question for the MOR lead in §11 is marked settled in both | majority l.34, 55, 75, 83, 147, 170, 182, its vectors l.9, 45, 47, 1494-1497, 1561; k of n l.41, 62, 82, 90, 166-167, 194, 217, its vectors l.9, 2956-2959, 3041-3044; checker l.63-98, 144-154 |
| 5, C4 | "an attempt none of whose acts remain is not put" quoted, TRACED | default l.56; k of n l.74; majority l.67; checker l.456-461 |
| 5, C5 | "among the acts of one attempt of (a)" quoted | default l.41, 43, 55, 69 |
| 5, K4 | One sentence: an answer as anchored is read again where the record no longer carries the act (5.9.5). No case | default l.69; k of n l.83; majority l.76 |
| 6, the built-on line | The line as the task words it, and a line of its own for what was checked when, where `f9875d9f` now stands alone | l.13 and 15 of each text; l.4 of each vectors file; checker l.2-3; the end of each `check.mjs` head |

**Part two: the seven answers**

| Answer | What was done | Where |
|---|---|---|
| 1, the forks that are none | The checker reads two acts from one `previous` by 5.6.2 and 5.7.2, and so does R6 (b), the same words in both cMIPs. Four cases: the rival act at no keeper (KN-50), not anchored (KN-51), both anchored (KN-52), all valid; its keeper out of reach (KN-53), unchecked, naming it | checker l.215-263, 281-292, 353-379; k of n l.74, majority l.67, default l.56; k of n's vectors l.5170-5649, rows l.186-189 |
| 2 | Done in part one | |
| 3, R11 | Both cite the frame's §5, and neither lists the completion of a pointer's Terms. The same words | k of n l.86; majority l.79 |
| 4, KN-44 | test-xb is a signer agr-x names and holds no filling. The two payloads differ at field 12, and that decides. The checker's first lines name KN-34, EK-33 and MJ-31 as the cases of the guard on `role` | k of n's vectors l.4447-4580; k of n l.194; checker l.25-28, 107-111, 328-334, 380-382, 394; the head of each `check.mjs` |
| 5, four routes | A completion socket whose cMIP gives no answer: MJ-35, unchecked, not put. A pointer's Terms act at none of its keepers: KN-54, not put. Every Statement left out: EK-38, not put. New Terms carrying `for`: EK-39, not put (5.4.4, 5.12.1) | majority's vectors l.3524-3609, row l.166; k of n's l.5651-5753, row l.190; default's l.3723-3923, rows l.116-117 |
| 6, the heading | Nothing to change: each text already cites the entry as the ledger heads it | |
| 7, the small ones | KN-02's row has its fourth cell. The built-on line names the four rules of 29 December and the nine lines of the morning of 30 December | k of n l.203; l.13 of each text |
| W1's pointer | A section, "The anchoring", in `stand-ins.md`, and a line for it in each text's list of stand-ins. The vectors' heads say what their plain numbers are | `stand-ins.md` l.51-57; default l.133, k of n l.129, majority l.122; `points`, l.7 of each vectors file |

Checked by script: all 122 table rows agree with the checker's output; every quotation of the core of twelve characters or more in the three texts stands word for word at `dcde58a7`, but for the one named in question 9; the blocks "Beneath" and R11 are the same words in both cMIPs, prefix and name apart.

### Choices, where an answer or his word left one

1. **KN-44.** Xb's act still carries `role`, and T2 still has the spot it names, since a `role` that names no role is invalid (5.11.2). What is gone is the filling. The guard on `role` would still have set the act aside first, so for an act made for an agreement the checker now compares the payloads before it asks the guard. A new key in the expectation, `differ_at`, names the field.
2. **KN-53.** The keepers' socket asks one of the two keepers. With both asked, the one out of reach would leave every act unchecked by itself (5.9.2), and the case would not show the fork.
3. **The cases (b)** leave both Statements unanchored, so that none of the attempt's acts remain and it is not put. With one of them anchored, it would be put with one signature.
4. **A declaration not held.** R3 and R11 cite both 5.9.4 and the frame's §5. The third answer asked for the frame's §5 because MJ-R3 then rested on the frame; C2 has since put the case in 5.9.4 itself.
5. **An unchecked completion** (MJ-35) is answered on 5.4.4 and the frame's §5, not on R11: no count is asked, and R11 no longer lists it.
6. **Whose Terms a fork is read under.** Those of the agreement whose line it is: in the line of the new Terms, the new Terms' keepers or record. The answer does not say.
7. **The scope's words** are 5.4.3's. Where 5.9.5 is quoted, the text says "both keepers and a record", as that rule does.
8. **What is compared.** The keepers an answer rests on, and "the keepers condition nothing", are now compared in every case, whether or not the expectation gives them.
9. **The built-on line** names Identity's two lines, which the task's list leaves out, because the line says COUNTED. It no longer calls 5.11.5 and 5.13.1 rules "this text cites": none of the three texts cites either.
10. **`stand-ins.md`** had no section on the anchoring, so W1's pointer is a new one, in that file's three parts.

### The plants

In copies outside the repository; nothing of them is in it.

| Two wrong expectations, planted in the vectors | What the checker said |
|---|---|
| KN-48 "not valid", with no qualifier; KN-53's `why` naming the wrong keeper | exit 1, 49 of 51: `attempt statements.answer: got "valid", expected "not valid"`; `attempt statements.why`: got "test-keeper-2 could not be reached", where test-keeper-1 was planted |
| EK-37 left to 5.9.2; EK-36 with a count of keepers | exit 1, 35 of 37: `not_put statements.rule: got "5.4.2(a), 5.9.5", expected "5.4.2(a), 5.9.2"`; `rests_on_keepers: got null, expected {"count":1,"which":["test-keeper-1"]}` |

| Changed in a copy of the checker | The cases that move |
|---|---|
| **The keeper test applied under Terms that name a record** | EK-36, MJ-33 and KN-48, the three cases (a), and no other |
| The same, and the count of keepers named there too | those three, with EK-37, MJ-34 and KN-49 |
| **Part two's item 1 undone** | KN-50, KN-51, KN-52 and KN-53, and no other |
| Only 5.6.2's exception undone; only 5.7.2's | KN-50 and KN-53; KN-51 and KN-52 |
| Field 12 dropped from the comparison of payloads | KN-44 (the same plant at `23e5cf1` moves none) |
| New Terms carrying `for` read by the default; a completion socket's cMIP read as the default | EK-39; MJ-35 |
| An attempt put though none of its acts remain | EK-37, EK-38, MJ-34 and KN-49 |
| A pointer put though its Terms act is left out | EK-28, MJ-25, KN-40 and KN-54 |
| The guard on `role` removed | none (question 3) |
| 5.5.1(b)'s old condition removed | none (question 1) |

### Found, not foreseen by the answers: questions for DubLaw

Nothing below is changed.

1. **The checker still applies a condition the core has dropped.** Until 30 December, 5.5.1(b) asked that whoever acts for an agreement be a known party of it. It now reads "who may act under a power being that power's cMIP's answer (task 20)" (C8). The task names C8 in the ground and asks for no change on it, so the checker's line stands, with a comment that says so (l.310-312). No case of the 122 reaches it, and none moves without it; the texts do not say it. By hand: a delegate who is no party of agr-x, under a power that answers valid, is not valid with the line and valid without it. *Lean*: take the line out, with one case for the delegate.
2. **Identity moved too.** The task lists Agreements, the frame, Development and Money "and no other". By diff, two lines of Identity moved as well, the `declaration` line of §3 and a row of §7 (`decided-edits.md`, 30 December, "a chain act that carries one pair of specification and kind twice is not an Identity act"). The endings do not meet them. Is the built-on line right to name them?
3. **The guard on `role` alone decides no case.** It fires in KN-34, EK-33 and MJ-31, but there the filling's holder is no signer the new Terms name either, so the answer is the same without it. A case where it would decide, by hand: Ben, a signer T2 names, whose one act on T2 carries `role`; not valid with the guard, valid without. Should it be drawn?
4. **New Terms that name keepers and no record, under an agreement that names a record.** The checker asks both: a pointer anchored to the old agreement's record but at none of its own Terms' keepers is left out (5.9.2). 5.9.5 says that an anchored act counts from any copy, and does not say which of the two Terms decides here. No case holds it. *Lean*: as it stands, since the pointer counts only once the new Terms are complete, and that is read under them.
5. **The default read's "unchecked"** (§4, l.71) still lists the completion of a pointer's Terms, which the third answer took out of R11 in the two cMIPs. The same reason holds there. Drop it?
6. **Two readings that 5.4.2(a)'s new words do not reach** stay INFERRED in the three texts: a pointer whose Terms act is left out is not put, even where an assent to it remains (KN-54); and where only assents are left out, the attempt is put with fewer signatures. Is the first a question of the letter for the MOR lead?
7. **`stand-ins.md`, beyond W1's pointer.** Two test cMIPs the new cases name, `test-completion` (MJ-35) and `test-keepers` (KN-53), are in no section of it. Its head still names `1fd7fd55` and `f9875d9f`. May both be put right?
8. **Five cases give a completion though no socket names a cMIP**: EK-02, EK-24, MJ-02, KN-03 and KN-26. With the socket empty, the answer is 5.3.1's default and nobody's to give. Should the five write the socket?
9. **Small, seen and left.** Item 7 of `answers-to-the-read.md` still says "the three rules"; the seventh answer says it is corrected to four. The default read's §3 (l.59) puts 5.4.5's sentence in quotation marks and not word for word: "B is shown after A where B meets…", where the rule has "one, B, is shown after the other, A, where B meets…".

### Not done

No bytes, and no vectors with bytes. Nothing sent to the MOR lead. MOR's repository was read and not written; `docs/`, `PINS.md`, `answers-to-the-read.md`, `reports/dublaw/stand-ins.md`, `reports/dublaw/wave-1/C4/` and `reports/dublaw/wave-1/B/stranger/` are untouched. Nothing merged; draft 2 stays draft 2, and whether the texts are final is the lead's to say. Before the push the whole diff was read for private keys, signing words, addresses, ports and personal names: none appears. To rerun, from the repository root: `node tools/dublaw/wave-1/endings/<text>/check.mjs`, for the three texts.

*Licence: CC BY 4.0 (`LICENSE-DOCS`). Author: Nobody, allegedly.*

## The last touch, 30 December 2026

*A session's, for DubLaw: DubLaw's answers to the scoping pass's nine questions (`answers-to-the-read.md`, "The scoping pass's questions, answered"), placed in the three texts, their vectors, `stand-ins.md` and the checker. The sections above are the record and are not edited. Marks: TRACED, COUNTED, INFERRED, as the texts use them. Author: Nobody, allegedly.*

**In plain words.** DubLaw answered the last pass's nine questions; each answer is now in its place. The checker no longer asks that whoever acts for an agreement be a party of it: the core dropped that on 30 December and leaves it to the power the agreement gives. Three cases are new. One is that delegate, whose act counts. One is a signer whose only act on the new Terms fills a spot in them: that is not the signer's own signature. One is new Terms whose pointer reached the old agreement's record and none of the keepers the new Terms name: it is left out. The two test names that had no section in `stand-ins.md` have one each. All 125 cases pass, no older case changes its answer, and no rule is added. Three things want DubLaw's eye before the lead reads the texts as final. Two are places where the checker answers wrongly on acts that no case holds, the texts being right: this pass's own change opens one (question 1), the other is older (question 2). The third is a condition of the core that neither the texts nor the vectors state (question 3).

### The ground

- The core: `docs/mir/next/MIR.md` at MOR main `dcde58a7`, SHA-256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, computed by the session and equal to the task's. A draft, not a frozen core.
- MOR's main has moved since (`51cb6b5` when looked at). COUNTED by diff, two lines of the MIR differ: one in Money, on a vault's entries, and task 18's row. The endings cite neither, and what is quoted from `dcde58a7` stands there in the same words. No text was moved to it.
- The branch at `c2caf8d`; nothing was pushed to it since.

### The counts, before and after (COUNTED)

| Text | Before (`c2caf8d`) | After | Words before | Words after |
|---|---|---|---|---|
| the default | 37 of 37, exit 0 | 38 of 38, exit 0 | not shown 13, unchecked 2, valid 21 | the same: EK-40 is not put |
| k of n | 51 of 51, exit 0 | 53 of 53, exit 0 | invalid 2, not shown 1, not valid 13, unchecked 5, valid 30 | invalid 2, not shown 1, not valid 14, unchecked 5, valid 31 |
| the majority | 34 of 34, exit 0 | 34 of 34, exit 0 | invalid 1, not valid 13, unchecked 3, valid 19 | the same |

The rules applied, by number of cases. Before: the lines printed under "after" in the pass above, run again at `c2caf8d` and equal. After:

```
the default   5.11.4 1, 5.12.1 1, 5.12.2 8, 5.3.1 15, 5.3.2 1, 5.4.2(a) 36, 5.4.2(e) 36, 5.4.2(g) 1, 5.4.4 17, 5.4.5 36, 5.5.1 31, 5.5.3 1, 5.6.2 2, 5.7.2 1, 5.7.3 1, 5.7.4 1, 5.8.3 4, 5.9.2 7, 5.9.3 4, 5.9.5 7, KN-R2 1, KN-R7 1, the frame, §5 2
k of n        5.11.3 1, 5.11.4 2, 5.12.2 9, 5.3.1 24, 5.3.2 1, 5.4.2(a) 49, 5.4.2(e) 1, 5.4.2(g) 1, 5.4.4 26, 5.4.5 49, 5.5.1 44, 5.6.2 4, 5.7.2 4, 5.7.3 1, 5.7.4 1, 5.8.3 5, 5.9.2 8, 5.9.3 7, 5.9.4 3, 5.9.5 7, KN-R1 2, KN-R10 3, KN-R11 4, KN-R2 43, KN-R3 3, KN-R7 26, KN-R9 13, the frame, §6 2
the majority  5.11.4 2, 5.12.2 5, 5.3.1 11, 5.3.2 2, 5.4.2(a) 32, 5.4.2(g) 1, 5.4.4 13, 5.4.5 32, 5.5.1 30, 5.6.2 2, 5.7.2 1, 5.7.3 1, 5.7.4 1, 5.8.3 3, 5.9.2 4, 5.9.3 2, 5.9.4 1, 5.9.5 5, MJ-R1 3, MJ-R10 3, MJ-R11 2, MJ-R2 30, MJ-R3 1, MJ-R7 16, MJ-R9 12, the frame, §5 1, the frame, §6 1
```

No older case changes its answer's word. Three gain 5.3.1 in their path: its default now answers what was given by hand (EK-24, KN-03, KN-26). Under the checker as it stood at `c2caf8d`, the new vectors pass in all but two: KN-55, not valid there (item 1), and KN-56, whose word is right and whose path lacks 5.11.3 and 5.3.2 (item 3). The tags go from 750 to 775, the new ones written by hand before the checker first ran on them. A count says applied, never works.

### Each item, and where

Lines are the files' own after this pass. "Checker" is `tools/dublaw/wave-1/endings/_shared/endings-by-signatures.mjs`; "vectors" is the text's file under `vectors/`.

| Item | What was done | Where |
|---|---|---|
| 1, the known-party line | Out, with its comment. KN-55 is KN-27 with one thing changed: the delegate is no party of agr-x. Valid, in agr-x's name | checker, above l.311; k of n's vectors l.5747-5872, row l.193 |
| 2, Identity's two lines | Nothing to change: the built-on line keeps them | l.13 of each text |
| 3, the guard on `role` | KN-56: not valid, one signature of two, TRACED to 5.11.3 and 5.3.2. The two rules stand beside the guard in R5 of both cMIPs, the same words, and in the default read, with field 12 named (5.12.2) | k of n's vectors l.5873-5992, row l.194; k of n l.73, majority l.66, default l.57; checker l.25-29, 378-385; `ending-k-of-n-named/check.mjs` l.11-13 |
| 4, the new Terms' keepers, the old one's record | EK-40: T2 left out (5.9.2), not put. The sentence, INFERRED, in §3 and in R6 | default's vectors l.3925-4022, row l.118; default l.57, k of n l.74, majority l.67 |
| 5, the default read's "unchecked" | The completion of a pointer's Terms is out of it | default l.71 |
| 6, the chain of rules | Beside the two readings, which stay INFERRED | default l.56, k of n l.74, majority l.67 |
| 7, `stand-ins.md` | Two sections, "The completion" and "The keepers", in the file's three parts. The head names `dcde58a7` and the SHA-256; the two older commits are in a line of history | l.3, 5, 61-73, 75-81; its lists of test names and of cases, l.17, 49, 57 |
| 8, the five completions | Dropped where the given was the default's own answer: EK-24, KN-03, KN-26. The socket written where the two differ, Cy's assent being lacking: EK-02, MJ-02. No answer's word moves | default's vectors l.205-208, 2297-2371; k of n's l.252-332, 2495-2609; majority's l.204-207 |
| 9, 5.4.5's sentence | Word for word | default l.59 |
| The heads | "Last touch, 30 December 2026 …" | l.5 of each text |
| What follows from these | How many cases there are and which are new, the rules counted, the rule cells of EK-24, KN-03 and KN-26, each text's list of stand-ins | default l.102, 120, 135, 141; k of n l.130-131, 138, 144, 164, 196, 198; majority l.123, 169 |

Checked by script, what it could not place being read by eye: all 125 table rows agree with the checker's output; every quotation of the core of eight characters or more, in the three texts and in `stand-ins.md`, stands word for word at `dcde58a7`, first letters and code marks apart; the blocks "Beneath" and R11 are the same words in both cMIPs, prefix and name apart. The vectors are written back as they are stored, and their diff holds no other line.

### Choices, where an answer left one

1. **"Where complete"** (item 6) stands nowhere in the core. The texts quote what 5.4.4 says: the pointer "counts once the new Terms are complete".
2. **KN-56 names a completion's cMIP**, `test-completion`, read as asking Ana's assent alone, its valid given by hand. With the socket empty, 5.3.1's default asks Ben's own assent, the one the case says is lacking: the pointer would not be put, and the guard never asked.
3. **The path of KN-56.** The checker records 5.11.3 and 5.3.2 only where the new Terms name the filling's signer as a signer too, so that the case can be traced to them. No older path moves.
4. **R5's and R6's new words are in both cMIPs**, because the block is the same in both. The cases are in one file each, as the task says, and the other texts name them.
5. **`given` goes whole** where the completion was all it held. What the five cases say they are about stays as it was.
6. **`stand-ins.md` l.9 keeps `1fd7fd55`**: it is the record of a struck stand-in, not the head.

### The plants

In copies outside the repository; nothing of them is in it.

| Two wrong expectations, planted in the vectors | What the checker said |
|---|---|
| KN-56 with Ben's filling counted: two names, none short | exit 1, 52 of 53: `attempt T2.names: got ["test-ana"], expected ["test-ana","test-ben"]`; `attempt T2.short: got 1, expected 0` |
| EK-40 left out by the record in place of the keepers | exit 1, 37 of 38: `not_put T2.rule: got "5.4.2(a), 5.9.2", expected "5.4.2(a), 5.9.5"` |

| Changed in a copy of the checker | The cases that move |
|---|---|
| **The known-party line restored** | KN-55, to not valid, and no other |
| **The guard on `role` removed** | KN-56, to valid, and no other |
| Its second half removed too, for an act made for an agreement | KN-56, and no other |
| That second half alone removed | none (question 6) |
| 5.11.3 and 5.3.2 not recorded | KN-56, in its path |
| A pointer's acts not asked at their own Terms' keepers where the old agreement names a record | EK-40 |

### Found, not foreseen by the answers: questions for DubLaw

Nothing below is changed. Questions 1 and 2 are the checker's, not the texts'; each was drawn by hand and run in the three readings, with one result.

1. **The line taken out also stopped someone who has no power at all.** Where an agreement's Terms give no power of the act's sort, it signs by every one of its signers: "one act by each party x's Terms name as a signer" (5.12.2). The checker does not ask whether an act made for agr-x is one of those; the old line happened to. By hand: Ana, and agr-x by both its signers, sign two rival pointers, T2 and T3, neither shown after the other. That is a fork, and the agreement is not dissolved (5.4.5, 5.7.2). Eve, no party of agr-x and with no power, then makes an act for agr-x on T2 that relies on T3's acts. The checker takes Eve's act for agr-x's signature on T2, and answers that T3 came first and dissolves. With the old line in place it still says a fork. *Lean*: draw this case, and in that branch count only the acts of those x's Terms name as signers, 5.12.2's own words. It is not the dropped condition: KN-55's delegate, who has a power, stays valid. Tried in a copy: all 125 cases pass, and this one answers a fork.
2. **An agreement's signature is read as sure when one of the acts that make it is unchecked.** agr-x signs by two signers. One act is at the keepers; the other would be fetched from a keeper out of reach. "Until every one is held, x is not shown as having signed" (5.12.2), so whether agr-x signed is unchecked, and so is an answer that rests on it (R11; 5.9.2; the frame, §5). The checker answers valid. It did so before this pass. *Lean*: draw this case, and read the signature as no surer than the least sure of its acts. Tried in a copy: all 125 cases pass, and this one answers unchecked.
3. **Nothing says that the agreement asked about is complete.** "Until Terms are complete, a verifier MUST answer not shown, with the same reason, for every question under them but the completion itself" (5.3.1), and an act made for an agreement counts in its name only "where that agreement's Terms are complete and not dissolved" (5.5.1(b)). R5 states the second half of that condition and not the first. The vectors' model speaks of the completion of "the Terms carrying a pointer" alone, and the checker asks no other. COUNTED by script: in 113 of the 125 cases an assent that 5.3.1's default asks to the Terms asked about is not written, and in all 22 that hold a party agreement's Terms, one to those. A stranger who builds from the core and the vectors would answer not shown there. *Lean*: one sentence in each vectors file's model, that the Terms asked about and a party agreement's are taken as complete; and the first half of the condition in R5.
4. **The chain of item 6 leaves out one road, by item 4's own reading.** It says that Terms whose own act is left out cannot be complete. That is so where their own keepers leave it out (KN-54, EK-40). Where the old agreement's record leaves it out and the new Terms name no record, those Terms can be complete under themselves. What keeps the attempt out there is that an act that would dissolve the agreement "counts only once anchored to it" (5.4.5, 5.9.5). By hand, the checker answers so: T2 not anchored, Ben's assent to it anchored, not put (5.4.2(a), 5.9.5). No case holds that road: EK-28, KN-40 and MJ-25 leave out the assent too. *Lean*: name 5.4.5 in the chain, beside 5.3.1.
5. **"Whatever the new Terms name for themselves"** (default §10, F5, l.168; k of n §11, F9, l.224) is wider than item 4's sentence: a record they name changes nothing there, keepers they name do. *Lean*: "whatever record the new Terms name for themselves".
6. **Small, seen and left.** Item 4's sentence cites 5.12.1 for "one level", as the answer does. 5.12.1 says it of an act made for an agreement; 5.9.2's last sentence says it of a pointer's Terms, "read by rule 5.4.4, at their own keepers". Should that be cited beside it? And the guard's second half, a filling made for an agreement under a power, is reached by no case; by hand it answers not valid. Should it be drawn?

### Not done

No bytes, and no vectors with bytes. Nothing sent to the MOR lead. MOR's repository was read and not written; `docs/`, `PINS.md`, `answers-to-the-read.md`, `reports/dublaw/stand-ins.md`, `reports/dublaw/wave-1/C4/` and `reports/dublaw/wave-1/B/stranger/` are untouched. Nothing merged; draft 2 stays draft 2, and whether the texts are final is the lead's to say. Before the push the whole diff was read for private keys, signing words, addresses, ports and personal names: none appears. To rerun, from the repository root: `node tools/dublaw/wave-1/endings/<text>/check.mjs`, for the three texts.

*Licence: CC BY 4.0 (`LICENSE-DOCS`). Author: Nobody, allegedly.*

## The second touch, 31 December 2026

*A session's, for DubLaw: DubLaw's answers to the last touch's six questions (`answers-to-the-read.md`, "The last touch's questions, answered"), placed in the three texts, their vectors, `stand-ins.md` and the checker. The sections above are the record and are not edited. Marks: TRACED, COUNTED, INFERRED, as the texts use them. Author: Nobody, allegedly.*

**In plain words.** DubLaw's six answers are now in their places. Two of them mend the checker. An act made for an agreement by someone who has no say in it is now nobody's signature. And an agreement that signs through two people is not taken to have signed while one of the two signatures cannot be checked. Three cases are new: one for each mend, and one for an agreement whose only act on the new Terms fills a spot in them, which is no signature. All 128 cases pass, no older case changes its answer, and no rule is added. Looking around the two mends, this pass found other places where the checker answers wrongly, on acts that no case holds. It is the checker that is wrong there and not the texts, and it was so before this pass. The first three matter most: a second signature by the same party, a stranger's signature, or a signature built on one that was stopped can each change the answer. They are questions below, each with a lean, most of the leans tried in a copy; nothing is changed for them.

### The ground

- The core: `docs/mir/next/MIR.md` at MOR main `dcde58a7`, SHA-256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, computed by the session and equal to the task's. A draft, not a frozen core.
- MOR's main stands at `51cb6b5`, as the last touch found it: the two lines of the MIR that differ are the two it named. No text was moved to it.
- The branch at `7b8eaa4`; nothing was pushed to it since.

### The counts, before and after (COUNTED)

| Text | Before (`7b8eaa4`) | After | Words before | Words after |
|---|---|---|---|---|
| the default | 38 of 38, exit 0 | 38 of 38, exit 0 | not shown 13, unchecked 2, valid 21 | the same |
| k of n | 53 of 53, exit 0 | 56 of 56, exit 0 | invalid 2, not shown 1, not valid 14, unchecked 5, valid 31 | invalid 2, not shown 1, not valid 15, unchecked 6, valid 33 |
| the majority | 34 of 34, exit 0 | 34 of 34, exit 0 | invalid 1, not valid 13, unchecked 3, valid 19 | the same |

The rules applied, by number of cases. Before: the lines printed under "After" in the section above, run again at `7b8eaa4` and equal. After: the same for the default and the majority; for k of n:

```
k of n        5.11.3 2, 5.11.4 2, 5.12.2 12, 5.3.1 26, 5.3.2 1, 5.4.2(a) 52, 5.4.2(e) 1, 5.4.2(g) 1, 5.4.4 28, 5.4.5 52, 5.5.1 47, 5.6.2 4, 5.7.2 5, 5.7.3 1, 5.7.4 1, 5.8.3 6, 5.9.2 9, 5.9.3 8, 5.9.4 3, 5.9.5 7, KN-R1 2, KN-R10 3, KN-R11 5, KN-R2 46, KN-R3 3, KN-R7 27, KN-R9 14, the frame, §6 2
```

For each of the 125 older cases the checker prints the same line before and after: word, rule, order and path. Under the checker as it stood at `7b8eaa4`, the new vectors pass in all but three: KN-57, where T3 came first; KN-58, valid there; and KN-59, whose word was right and whose path lacked 5.11.3. The tags go from 775 to 802, the new ones written by hand before the mended checker first ran on them. A count says applied, never works.

### Each item, and where

Lines are the files' own after this pass. "Checker" is `tools/dublaw/wave-1/endings/_shared/endings-by-signatures.mjs`; "vectors" is the text's file under `vectors/`.

| Item | What was done | Where |
|---|---|---|
| 1, no power at all | Where an agreement's Terms give no power of the act's sort, only the acts of those its Terms name as signers are read; one made for it by anyone else is nobody's signature (5.12.2). KN-57: T2 and T3 valid, a fork, the deal not dissolved (5.4.5, 5.7.2) | checker l.326-331, 339; k of n's vectors l.5993-6182, row l.195 |
| 2, no surer than its least sure act | An agreement's signature is unchecked where one of the acts that make it is (5.12.2; the frame, §5; R11). KN-58: unchecked, naming the keeper out of reach | checker l.304-305, 332-338, 399-401, 491; k of n's vectors l.6183-6329, row l.196; `stand-ins.md` l.79, 81 |
| 3, taken as complete | The sentence, at the end of `model.given`. R5 of both cMIPs has the whole condition, "complete and not dissolved", with 5.3.1 for the first half, the same words in both | l.45 of each vectors file; k of n l.73, majority l.66 |
| 4, the chain | 5.4.5 and 5.9.5 beside 5.3.1, with the road; INFERRED still, as the two readings are | default l.56, k of n l.74, majority l.67 |
| 5, F5 and F9 | "whatever record the new Terms name for themselves" | default l.168, k of n l.227 |
| 6, "one level", and the guard's second half | 5.9.2's last sentence quoted beside 5.12.1. KN-59: not valid, one signature of two, TRACED to 5.11.3, which the path now records | default l.57, k of n l.74, majority l.67; checker l.25-28, 406-412; `ending-k-of-n-named/check.mjs` l.11-13; k of n's vectors l.6330-6469, row l.197 |
| The heads | "Second touch, 31 December 2026 …" | l.5 of each text |
| What follows from these | How many cases there are and which are new; where `test-keepers` is used | k of n l.131, 138, 201, and its vectors' `model.given` |

Checked by script, outside the repository: the answer, the order and the rules of all 128 table rows are, word for word, what the checker and the tags give; every new quotation of the core stands word for word at `dcde58a7`; the blocks "Beneath" and R11 are the same words in both cMIPs, prefix and name apart. The vectors are written back as they are stored, and their diff holds no other line. Each case's acts were also written in 200 other orders: no answer moves, where at `7b8eaa4` KN-57's did.

### Choices, where an answer left one

1. **All three cases are in the k-of-n file**, so it holds 56 and not the 55 the task foresaw. KN-57 is KN-25 twice, KN-58 needs KN-53's keepers, KN-59 was asked for there. Run by hand under the default and the majority (Ben, who signs nothing there, taken out of the deal), each gives the same, the default saying not shown where a cMIP says not valid.
2. **KN-58 asks one keeper of two.** Where every keeper is asked, the default, one out of reach leaves every act unchecked, Ana's among them, and the answer would not turn on the agreement's signature. So `test-keepers` serves in a second case, and `stand-ins.md` says so: the one file touched beyond the texts, the vectors, the checker and this report.
3. **"The least sure of its acts" is read over one act by each signer**, 5.12.2's own words. Where a signer has made two in one signing, one held and one unchecked, the held one serves. No case reaches this.
4. **KN-59's path records 5.11.3 and not 5.3.2**, whose "counted once as such" is said of an identity. As for KN-56, it is recorded only where the new Terms name the filling's holder as a party too.
5. **Small, in the checker.** The fields at which acts differ are read among the agreement's signers' acts alone; no case reaches this. A `why` is said once, not once for each act of the agreement. KN-58's `why` is the checker's own sentence, written in once that was settled; the rest of its expectation was written before.
6. **The chain says "save that"**, and not that there is one road: there is more than one (question 6).

### The plants

In copies outside the repository; nothing of them is in it.

| Two wrong expectations, planted in the vectors | What the checker said |
|---|---|
| KN-57 with Eve's act counted: T3 first, T2 set aside | exit 1, 55 of 56: `beneath.order: got "fork", expected "by knots"`, and its rule, what dissolves and what is set aside |
| KN-59 with the filling counted as agr-x's signature | exit 1, 55 of 56: `attempt T2.answer: got "not valid", expected "valid"`, and its rule and names |

| Changed in a copy of the checker | The cases that move |
|---|---|
| **The no-power branch as it was** (item 1) | KN-57, to T3 first, and no other |
| **The signature read as sure** (item 2) | KN-58, to valid, and no other |
| **The guard's second half removed** (item 6) | KN-59, to valid, and no other |
| 5.11.3 not recorded in it | KN-59, in its path, and no other |
| The guard's first half removed | KN-56, to valid, and no other |

### Found, not foreseen by the answers: questions for DubLaw

Nothing below is changed. Questions 1 to 5 are the checker's and the vectors'; only question 6 touches a text's words. Each case was drawn by hand, and each gives the same answer at `7b8eaa4`: none is this pass's doing. "Tried in a copy" means that all 128 cases pass there, path included, and that the cases named answer as the core's words do, as the session reads them; the leans of 2 and of 4 (b) were tried on top of 1's, and then all of them together.

1. **A party's second signature can change which ending came first.** The checker keeps one act for each name, the last the file writes, and asks of that one alone whether it is shown after the rival's acts. A later attempt is one that meets the condition only with signatures shown after the first's acts, "and does not meet it without them" (5.4.5). By hand: KN-22 is a fork; Ben, who signed both pointers, assents to T2 again, relying on T3's acts, and the checker answers that T3 came first and dissolves. In KN-23 T2 came first; Ana assents to T2 again, relying on T3's acts, and the checker answers T3. It is the same with 5.7.3: KN-18's ending stands until Ana signs it once more. And where agr-x signs T3 by two acts, one of them shown after T2's, the answer turns on which of the two the file writes last. *Lean*: keep every act, or set of acts, by which a name signed, and call an attempt later only where fewer than k names are left without the late ones. Tried in a copy.
2. **Under a record, an act that counts for nothing moves the order.** This is the last touch's first question again, where the old agreement names a record; item 1's mend does not reach it. The checker places an attempt at the last anchored point of any act on it. By hand: KN-41, T2 anchored at 3 and 4, T3 at 5 and 6; a stranger's assent to T2, anchored at 9, and the checker answers that T3 dissolves. Eve's act in KN-57 does the same once the deal names a record. T2 was met at 4, and "the one anchored first dissolves" (5.4.5). *Lean*, INFERRED, since the core says it of an act and not of an attempt of several: an attempt stands at the last act it needs, which is the k-th signature, its Terms act, or an assent its completion needs. Tried in a copy. By knots the checker does not look at the completion either: T2 naming Ana, Ben and Cy, complete only by Cy's assent, and that one shown after T3's acts, is answered as a fork. A pointer "counts once the new Terms are complete" (5.4.4), so should T3 come first there? *Lean*: yes. Not tried.
3. **What is built on a stopped act is counted.** Where two acts are a fork, "a verifier MUST answer fork, naming the tips, for each of them and for every act that rests on either" (5.7.1), and shows "both tips of a fork, and what is built on each, as the fork's" (5.7.3). The checker stops the tips of a signer's forked line and nothing built on them. By hand: in KN-17 Ben's fork, not resolved, stops his ending Statement; Ben makes another that names the stopped one as its `previous`, and the checker answers valid. So it does where the two tips are notes and the ending Statement follows one of them. R6(b) has it right: "an act of a forked line whose fork is not resolved". *Lean*: leave out what is built on a tip as well, unchecked where the fork itself is. Tried in a copy.
4. **Two gaps for an agreement that signs by those who act for it.** (a) agr-x is dissolved after Xa's act for it and before Xb's. Xb's is not valid (5.5.3; 5.4.4), so not every act is held; the checker still reads it as one of the two, and answers valid. (b) KN-18 with agr-x in Ben's place: Xb's line forks after the ending, and that "does not reach back" (5.7.3). The checker asks this only of one who signs in their own name, and answers not valid; the same where Xa acts under a power. *Lean*: in (a), read the acts made before the dissolution and no others; in (b), ask 5.7.3 of one who acts for an agreement too. Tried in a copy.
5. **"Unless a case says otherwise": none does, and the checker would not read it.** It reads a completion given for the Terms that carry a pointer, and for no others: with agr-x's Terms given as not shown complete, KN-25 is still answered valid. So the first half of the condition R5 now states is applied by no case. *Lean*: one case, agr-x's Terms not shown complete, where "no act counts in the agreement's name" (5.3.1), and the checker reading it. Not tried.
6. **Three wordings in the texts, seen and left.** (a) The default read's §3, "In whose name" (l.58), gives 5.5.1(b) without its condition, as R5 did; the task names R5 alone. *Lean*: the same words there. (b) The road of item 4 is wider than the answer's words: new Terms that name another record, and are anchored to that one, can be complete under themselves too, and stay out for the same reason. The vectors give one point for each act and no record beside it, so no case can draw this. *Lean*: "naming no record of their own, or another". (c) R5's sentence on a filling, and the default read's (l.57), say that it "is no signature of its signer's"; KN-59's is made for an agreement. 5.11.3 says both, "Each signer or agreement that fills a spot". *Lean*: say both, and name KN-59 beside KN-56.

### Not done

No bytes, and no vectors with bytes. Nothing sent to the MOR lead. MOR's repository was read and not written; `docs/`, `PINS.md`, `answers-to-the-read.md`, `reports/dublaw/stand-ins.md`, `reports/dublaw/wave-1/C4/` and `reports/dublaw/wave-1/B/stranger/` are untouched. Nothing merged; draft 2 stays draft 2, and whether the texts are final is the lead's to say. Before the push the whole diff was read for private keys, signing words, addresses, ports and personal names: none appears. To rerun, from the repository root: `node tools/dublaw/wave-1/endings/<text>/check.mjs`, for the three texts.

*Licence: CC BY 4.0 (`LICENSE-DOCS`). Author: Nobody, allegedly.*

## The third touch, 31 December 2026

*A session's, for DubLaw: DubLaw's answers to the second touch's six questions (`answers-to-the-read.md`, "The second touch's questions, answered"), placed in the three texts, the k-of-n vectors and the checker. The sections above are the record and are not edited. Marks: TRACED, COUNTED, INFERRED, as the texts use them. Author: Nobody, allegedly.*

**In plain words.** DubLaw's six answers are now in their places. Most of them mend one thing: how the checker sees an ending. It used to remember one signature for each party, the last one written down. Now it keeps them all, with whatever else the ending needs to count. So a second signature by the same party, or a stranger's, no longer changes which of two endings came first. A signature built on one that was stopped is stopped with it. And an agreement that signs through its people is read by the same rules as a person who signs alone. Eleven cases are new. All 139 pass, no older case changes its answer, and no rule is added. In two of the eleven the expected answer is not the one in the task's brackets, because the core says otherwise: the first choice below says why. Looking around the mend, this pass found more places where the checker answers wrongly, on acts that no case holds; all of them are older than this pass. The first matters most: a party who signed the new agreement can later make the checker forget that the old one ended. They are questions below, each with a lean; nothing is changed for them.

### The ground

- The core: `docs/mir/next/MIR.md` at MOR main `dcde58a7`, SHA-256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, computed by the session and equal to the task's. A draft, not a frozen core.
- MOR's main stands at `c26ecce8`, and six lines of the MIR differ there (l.199, 312, 1053, 1593, 1837 and 1942). The passages of 12 letters or more that the three texts and `stand-ins.md` quote word for word from the core, 155 of them, marks of type aside, all stand there too. No text was moved to it.
- The branch at `9f554b3`; nothing was pushed to it since.

### The counts, before and after (COUNTED)

| Text | Before (`9f554b3`) | After | Words before | Words after |
|---|---|---|---|---|
| the default | 38 of 38, exit 0 | 38 of 38, exit 0 | not shown 13, unchecked 2, valid 21 | the same |
| k of n | 56 of 56, exit 0 | 67 of 67, exit 0 | invalid 2, not shown 1, not valid 15, unchecked 6, valid 33 | invalid 2, not shown 1, not valid 18, unchecked 6, valid 47 |
| the majority | 34 of 34, exit 0 | 34 of 34, exit 0 | invalid 1, not valid 13, unchecked 3, valid 19 | the same |

The rules applied, by number of cases. Before: the lines this report already prints for the three texts, run again at `9f554b3` and equal. After: the same for the default and the majority; for k of n:

```
k of n        5.11.3 2, 5.11.4 2, 5.12.2 17, 5.3.1 34, 5.3.2 1, 5.4.2(a) 63, 5.4.2(e) 1, 5.4.2(g) 1, 5.4.4 36, 5.4.5 63, 5.5.1 58, 5.5.3 1, 5.6.2 7, 5.7.1 1, 5.7.2 6, 5.7.3 4, 5.7.4 1, 5.8.3 12, 5.9.2 9, 5.9.3 8, 5.9.4 3, 5.9.5 9, KN-R1 2, KN-R10 3, KN-R11 5, KN-R2 57, KN-R3 3, KN-R7 35, KN-R9 17, the frame, §6 2
```

For each of the 128 older cases the checker prints the same line before and after: word, rule, order and path. The checker as it stood at `9f554b3` fails all eleven new ones. It puts T3 first in KN-60, KN-61, KN-64 and KN-65, sees a fork in KN-63 and KN-66, answers not valid in KN-62 and KN-69, and valid in KN-67, KN-68 and KN-70. The tags go from 802 to 895; the new cases, with their expectations and tags, were written by hand before the mended checker first ran on them. A count says applied, never works.

### Each item, and where

Lines are the files' own after this pass. "Checker" is `tools/dublaw/wave-1/endings/_shared/endings-by-signatures.mjs`; "vectors" is `vectors/ending-k-of-n-named.json`.

| Item | What was done | Where |
|---|---|---|
| 1, a party's second signature | Every act, or set of acts, by which a name signed is kept. An attempt is later only where, without the acts shown after the other's, fewer names are left than the condition asks (5.4.5): fewer than k for k of n, not every known party for the default, not more than half for the majority. KN-60: a fork. KN-61: T2 first. KN-62: the ending stands. KN-63: T2 first, whichever act is written last | checker l.32-38, 334-342, 376-381, 404-409, 457-508, 603-609; vectors l.6470-7081; k of n, rows l.198-201 |
| 2, where an attempt stands | The sentence, INFERRED, in R6 of both cMIPs, the same words, and in the default read's §3. In the checker, an attempt stands at the first point of the record by which it has all it needs; by knots, what completes the new Terms is among what it needs. KN-64 and KN-65: T2 first. KN-66: T3 first | k of n l.74, majority l.67, default l.59; checker l.301-305, 312-331, 389-399, 537, 593-597; vectors l.7082-7594; rows l.202-204 |
| 3, what is built on a stopped act | Left out with the tip, both tips named (5.7.1, 5.7.3); unchecked where the fork itself is. KN-67: not valid | checker l.273-299, 319-325, 425-445; vectors l.7595-7724; row l.205 |
| 4, an agreement that signs by those who act for it | (a) Once it is dissolved, only the acts made before that are read as its signature (5.5.3, 5.4.4). KN-68: not valid. (b) 5.7.3 is asked of an act made for an agreement too. KN-69: valid | checker (a) l.367-373, 386, (b) l.431-437, 493-508; vectors l.7725-8006; rows l.206-207 |
| 5, a party agreement's completion | The completion a case gives for it is read; where its Terms are not shown complete, "no act counts in the agreement's name" (5.3.1). KN-70: not valid | checker l.52-53, 347-353; vectors l.45, 8007-8134; row l.208 |
| 6, three wordings | (a) 5.5.1(b) with its condition. (b) "or another". (c) The signer and the agreement both, KN-59 beside KN-56 | (a) default l.58; (b) default l.56, k of n l.74, majority l.67; (c) default l.57, k of n l.73, majority l.66 |
| The heads | "Third touch, 31 December 2026 …" | l.5 of each text |
| What follows from these | How many cases there are, which rules they apply, which are new | k of n l.138, 210, 212 |

Checked by script, outside the repository: the answer, the order and the rules of all 139 table rows are, word for word, what the checker and the tags give; every new quotation of the core stands word for word at `dcde58a7`; the blocks "Beneath" and R11 are the same words in both cMIPs, prefix and name apart. The vectors are written back as they are stored, and their diff holds no other line. Each case's acts were also written in 200 other orders: no answer moves, where at `9f554b3` those of KN-60, KN-62 and KN-63 did. And because this mend touches how every attempt is read, the session wrote the same rules a second time, apart from the checker, and ran the two on 660,000 made-up cases: no answer differs, once a slip in the second writing was mended.

### Choices, where an answer left one

1. **Two cases follow the core, and not the task's brackets.** For KN-57 under a record the task writes "the fork stands". Under a record there is none: "the one anchored first dissolves, and the other, shown, counts for nothing; they are no fork" (5.4.5). KN-65 expects T2 first, which is what the question behind it asks. For KN-18 with agr-x in Ben's place the task writes "not valid, does not reach back". Where a fork does not reach back, "what those acts decided stands" (5.7.3), so KN-69 expects valid, as KN-18 does; not valid was the checker's wrong answer.
2. **All eleven cases are in the k-of-n file**, each drawn from a case there. Run by hand under the majority as they are, and under the default with the deal drawn for two parties, each gives the same, the default saying not shown where a cMIP says not valid.
3. **What an attempt needs is asked on both sides of the order by knots**: of the later one, as in KN-66, and of the first, whose own completion is among "A's acts" (5.4.5). No case turns on the second.
4. **By knots, an act not held leaves the order unchecked only where the order turns on it.** Before, one such act did so even where the other signatures were enough without it. No case reaches the difference.
5. **An act that 5.7.3 brings back is no surer than it was**, and the question is asked until it brings back no more. Before, an act of a kind whose cMIP is not held came back as a sure signature. No case reaches either.
6. **Item 3 reaches past its case.** What is built on an act whose fork is unchecked is unchecked: KN-53 with a second ending Statement, by hand, where the checker said valid before. What is built on a tip that a resolve set aside goes out with it (5.7.4): KN-45, by hand. KN-67's path holds 5.7.1 and 5.7.3, since the answer names both; the rule by which the act is left out is 5.7.1.
7. **KN-70 gives agr-x's completion by hand, though agr-x's socket is empty.** The vectors' model takes a party agreement's Terms as complete, so a case that means otherwise must say so. It is what the default of 5.3.1 answers too: Xb's assent to agr-x's Terms is not held. No test cMIP stands in.
8. **"TRACED to 5.11.3, and for a signer to 5.3.2 too"**, in the sentence of 6 (c): KN-59's path holds the first alone (the second touch's fourth choice).

### The plants

In copies outside the repository; nothing of them is in it.

| Two wrong expectations, planted in the vectors | What the checker said |
|---|---|
| KN-60 with T3 first and T2 set aside | exit 1, 66 of 67: `beneath.order: got "fork", expected "by knots"`, and its rule, what dissolves and what is set aside |
| KN-67 with Ben's second ending Statement counted | exit 1, 66 of 67: `attempt statements.answer: got "not valid", expected "valid"`, and its rule and names, the act left out and the order |

| Undone alone, in a copy of the checker | The cases that move |
|---|---|
| **Item 1**: one act kept for each name, the last written | KN-60 and KN-61, to T3 first; KN-62, to not valid; KN-63, to a fork; and no other |
| **Item 2, by the record**: an attempt stands at the last point of any act on it | KN-64 and KN-65, to T3 first, and no other |
| **Item 2, by knots**: the signatures alone asked | KN-66, to a fork, and no other |
| **Item 3**: the tip alone left out | KN-67, to valid, and no other |
| **Item 4 (a)**: the act made after the dissolution read with the rest | KN-68, to valid, and no other |
| **Item 4 (b)**: 5.7.3 not asked of an act made for an agreement | KN-69, to not valid, and no other |
| Item 5: the completion given for a party agreement not read | KN-70, to valid, and no other |

Items 2 and 4, each undone whole, move the same three and the same two, and no other.

### Found, not foreseen by the answers: questions for DubLaw

Nothing below is changed. Each case was drawn by hand, and each gives the same answer at `9f554b3`: none is this pass's doing. "Tried in a copy" means that all 139 cases pass there, path included, and that the cases named answer as the core's words do, as the session reads them; those leans were tried one by one, and then all together. Questions 1 to 8 are the checker's and the vectors'; 3 may be the core's.

1. **A party can undo the old agreement's end by a later fork of their own line in the new one.** The checker asks 5.7.3 of what meets the ending condition, and not of what completes the new Terms. By hand: Ana and Ben end the deal by T2 (KN-22 without T3). Ben then makes a note in T2 that names the same `previous` as Ben's assent and relies on both of T2's acts. The checker stops the assent, finds T2 not complete, and answers the deal not dissolved. But a fork made after the acts that meet the condition leaves standing "what those acts decided" (5.7.3), and "Neither a fork of a signer's own line nor a change of the signer's keys releases it from Terms that are complete" (5.6.2). *Lean*: ask 5.7.3 of the completion's assents too. Tried in a copy.
2. **Two lines that both fork after the ending.** The checker asks 5.7.3 of one stopped act at a time, and each waits for the other. KN-18, with Ana's line forking after the ending as well: nothing is put, the deal not dissolved. The same where the lines of both of agr-x's signers fork in KN-69. *Lean*: ask it of them together, and drop those whose fork is not so shown after. Tried in a copy.
3. **Another party's act that relies on a stopped one.** KN-17, where Ana and Cy both sign the ending, relying on Ben's stopped act: the checker counts both, and answers valid. 5.4.2(a) leaves out "an act of a forked line", and theirs are of none. But "a verifier MUST answer fork, naming the tips, for each of them and for every act that rests on either" (5.7.1), and an act rests on what it names in `relies_on` (5.7.6). Item 3's answer speaks of the line's own acts. It matters because each signer may well rely on the one before: read by 5.7.1, one party's unresolved fork also stops the signatures of the others who relied on it. *Lean*: 5.7.1's words, a MUST: left out until the fork is resolved, after which 5.7.6 says it stands. Not tried. If the two rules are at odds, it is a finding for the MOR lead.
4. **Where something is unchecked, 5.7.3 and the order are answered as if nothing were.** (a) KN-18, the forking act relying on Ana's ending Statement and on an act not held, where Ben's was: whether the fork came after the ending cannot be told, and the checker answers not valid. R11 names this very thing, "an act on the way of an order, 5.8.3". (b) KN-41, with T3 at 2, Ben's first assent to it at a point the anchoring task gives no answer for, a second at 6, and T2 at 3 and 4: the checker puts T2 first, though T3 may have been met before it. The same by knots, where Ben's first assent would be fetched from a keeper out of reach. *Lean*: unchecked in each. Tried in a copy.
5. **The resolve an attempt needs.** "Once a fork is resolved, the act `continues` names takes effect from the resolve on" (5.7.4). KN-22, with Ben's line in T2 forked and then resolved, the resolve relying on T3's acts: T2 counts only from the resolve, so T3 came first, and the checker answers a fork. *Lean*: a resolve is among the acts that the attempt it serves needs. Tried in a copy.
6. **A resolve that fails is passed over.** Such a resolve "may itself be a tip", and "A third act after the shared act of a forked line is a tip of the same fork, not a resolve of it" (5.7.8). KN-17, with a resolve of Ben's that names one tip alone and an ending Statement built on it: the checker answers valid, where the fork stands. *Lean*: read it as a tip. Tried in a copy.
7. **One who fills a spot and also acts for an agreement.** The guard on `role` drops every act on a pointer by one who holds a filling of its Terms and is no party they name, an act made for an agreement among them. KN-27, with Xa holding a filling of T2 in their own name: agr-x's signature is lost, and T2 is not valid. An act carrying `for` counts "in the agreement's name and never in its signer's own" (5.5.1). *Lean*: ask the guard only of acts in the signer's own name. Tried in a copy.
8. **Three gaps about completions.** (a) KN-41, with T2 naming Dee too, whose assent is held and is not anchored to the deal's record. T2 needs it, and the record gives it no place; the checker lets it move nothing, and T2 stays first, at 4. *Lean*, INFERRED: T2 has no place there until that assent has one, and T3 is first. Tried in a copy. (b) The completion's cMIP also says "which assents it requires" (task 19), and a completion given by hand in the vectors does not, so the order cannot ask for them: KN-66, with T2's completion given as valid, is a fork again. *Lean*: a case that needs the list gives it. Not tried. (c) `model.given` takes the Terms asked about as complete "unless a case says otherwise"; for the deal's own none does, and the checker would not read it. *Lean*: one case, and the checker reading it. Tried in a copy.
9. **Small, seen and left.** (a) `stand-ins.md`, which the task does not name, lists where hand-given answers are used. Its list for the anchoring (l.57) now lacks KN-64 and KN-65, and its list for `test-kind-note` (l.38) lacks KN-62, KN-67 and KN-69, as it already lacked KN-50 to KN-53. *Lean*: add them. (b) R6's heading does not name 5.7.1, by which KN-67's second act is left out. *Lean*: name it, in both cMIPs. (c) 5.7.3 is asked only where the count falls short. Where the condition is met without it, a party's act stopped by a later fork is still listed as left out, though the fork does not reach back; no word moves. *Lean*: ask it there too. Not tried.

### Not done

No bytes, and no vectors with bytes. Nothing sent to the MOR lead. MOR's repository was read and not written; `docs/`, `PINS.md`, `answers-to-the-read.md`, `stand-ins.md`, `reports/dublaw/stand-ins.md`, `reports/dublaw/wave-1/C4/` and `reports/dublaw/wave-1/B/stranger/` are untouched, and so are the default's and the majority's vectors. Nothing merged; draft 2 stays draft 2, and whether the texts are final is the lead's to say. Before the push the whole diff was read for private keys, signing words, addresses, ports and personal names: none appears. To rerun, from the repository root: `node tools/dublaw/wave-1/endings/<text>/check.mjs`, for the three texts.

*Licence: CC BY 4.0 (`LICENSE-DOCS`). Author: Nobody, allegedly.*

## The attack on the attempt model, 2 January 2027

*A session's, for DubLaw: B's pass of the day (the lead, 31 December, 17:19, and 2 January, 11:38), not the set's stranger's read. The checker's model of an attempt, patched four times in four days while the words of the three texts did not move, is rewritten here as one piece from the core's rules, and then attacked until a full pass of drawing changed no answer. The words of the three texts are left alone; where the attack showed a word in question it is raised below and not changed. The sections above are the record and are not edited. Marks: TRACED, COUNTED, INFERRED, as the texts use them. Author: Nobody, allegedly.*

**In plain words.** The three texts say, in the core's words, when an agreement's ending condition is met. The checker is a program that reads each text's cases and says whether the text and its cases agree. Inside it is a model of an "attempt": which acts count as one try at ending the agreement, which of them a fork stops, whose name each act counts in, and which try came first. That model had been mended four times in four days, each time where a case caught it out, and nobody had written down what it was supposed to be. Today it was written down first, as eight points in the core's words; the program was rewritten from the points, top to bottom, in one piece; and then cases were drawn against every point, to make it answer against a rule, until a whole round of drawing caught nothing. Every one of the 139 cases already held still passes, with the same expectations; 59 cases were added; five flaws in the rewritten model were found and mended on the way, each named below; the texts' words were not touched; six questions for DubLaw came out of it.

### The ground

- The core: `docs/mir/next/MIR.md` at MOR main `dcde58a7` (pull request 836), SHA-256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, 1,946 lines, computed by the session and equal to the task's; and task 18's row at `21b5e29a` (the invoice's payer field is `payer`), as the texts cite it. A draft, not a frozen core. MOR's main today stands at `0fe27665`: the Agreements part (its lines 1262 to 1695) differs from the pin in that row alone (line 1593, `to` read as `payer`, the same words as at `21b5e29a`), COUNTED by `diff`; the whole document differs at eight lines (199, 312, 1053, 1063, 1143, 1593, 1837, 1942), none of them in the Agreements part but that row. Nothing in MOR's repository was written. The rules named by the task were read whole and first, before any code: Agreements 5.3.1, 5.3.2, 5.4.2 to 5.4.5, 5.5.1 to 5.5.3, 5.6.1, 5.6.2, 5.7.1 to 5.7.8, 5.8.1 to 5.8.4, 5.9.2 to 5.9.6, 5.11.2, 5.11.3, 5.12.1, 5.12.2, 5.13.1; tasks 11, 19, 21, 24; the frame, §3 to §6.
- The branch `claude/dublaw-w1-b-endings` at `902db0c`, its head; Dubsar main's `docs/dubs/common.md` as of `903d41d`, its rule "Answer words"; `docs/dubs/cmip-form.md`, not edited.
- The three checkers, run once as they stood at `902db0c`, before anything was written: the default 38 of 38, k of n 67 of 67, the majority 34 of 34, each exit 0; the words and the rules applied are the lines the third touch prints above.

### The specification, written before the code

What follows was written down first, then the checker was written to it, then both were attacked. Each point is the core's words, TRACED to the rule it names; the three places where the core is silent and a reading had to be taken are marked INFERRED, each with the chain of rules it rests on. The model serves the three texts and decides none of their parameters (point 8).

1. **What an attempt is, and what it needs.** An attempt is an act put to the ending condition (§2, "An **attempt** to dissolve is an act put to the ending condition (rule 5.4.2(a))"), of one of two forms (5.4.2(a)): "the Statements within the agreement whose kind's cMIP declares that they would dissolve it (task 23), read together", one attempt; and "the Terms of another agreement whose `closing_pointer` names this agreement's root, with the assents to those Terms (rule 5.4.4), each closing pointer one attempt, read alone; each with the signatures counted on it". A pointer is put "once the new Terms are complete (rule 5.3.1)" (5.4.4). What an attempt needs, and no more: the signatures the condition requires, each being every act by which a name signed (a name: a party the Terms name as a signer, or an agreement by its root, 5.3.2), kept whole, a second act by one name beside the first; for a pointer, its Terms act; the assents its completion requires, "which assents it requires" being task 19's answer, by default 5.3.1's, "the publishing act for the signer of the Terms, and one Statement of kind `assent` naming the Terms for each other signer", and, where a case gives a completion's answer by hand, the list that case gives with it; and any resolve it rests on, since "Once a fork is resolved, the act `continues` names takes effect from the resolve on" (5.7.4). An act an attempt does not need, a stranger's or a surplus one, is nothing to it: it is neither counted nor placed, and the verifier only says of it what rule 5.4.2(a) asks, which it left out and why, where it left it out. INFERRED (DubLaw's reading of 31 December, the third touch's answer 8(a); the core says where an act stands and not where an attempt of several acts does): the needs of an attempt are the acts by which it stands, under point 4.
2. **In whose name an act counts** (5.5.1, 5.12.2, 5.5.3). "An act carrying no `for`, Terms or Statement, counts in its signer's name, as what it is" (5.5.1(a)); the Terms that carry a pointer and the assents to them count "in the signer's name as that party's act toward that agreement's ending, and as nothing else, with no power asked" (5.5.1(c)). "An act carrying `for` … counts in the agreement's name where that agreement's Terms are complete and not dissolved (rule 5.4), and a power of those Terms, of the act's sort, answers valid (rule 5.12.2), who may act under a power being that power's cMIP's answer (task 20)" (5.5.1(b)): the power's cMIP answers valid, not valid or ended (5.5.3), and where it gives no answer the verifier holds, unchecked (5.12.2; the frame, §5). "Where x's Terms give no power of that sort, x signs an act of this part by every one of its signers: one act by each party x's Terms name as a signer, each carrying `for` naming x. … One signing: the acts of x's signers are one signing where their payloads hold the same bytes at fields 1, 2, 3, 9, 10, 11 and 12 and their `for` is the same, and not otherwise. Until every one is held, x is not shown as having signed" (5.12.2); an act made for x by one its Terms do not name as a signer is, with no power, nobody's signature, and x's signature is no surer than the least sure of the acts that make it (5.12.2; the frame, §5: "An answer that depends on an unchecked answer is unchecked"). "An act made through the power of a dissolved agreement counts in the agreement's name where it was made before the dissolution … where it is shown after, it is not valid, with that reason; where nothing shows their order, it is not shown" (5.5.3): only acts made before the dissolution are read as x's. "A verifier that does not hold the Terms the root names answers unchecked" (5.12.2); until x's Terms are complete, "no act counts in the agreement's name" (5.3.1). "An act carrying `for` counts in the agreement's name and never in its signer's own (rule 5.5.2)" (5.5.1(b)).
3. **What is stopped, and what a later fork leaves standing.** "Two acts of one signer within one agreement naming the same `previous` are a fork of the signer's line" (5.6.2), "two acts of one signer within one agreement that each carry `[]` are a fork with no shared act, the Terms act being its signer's one first act" (5.7.2), read under that agreement's own Terms: "An act not at the keepers makes no fork (rule 5.9.2), and an unreachable keeper leaves the question unchecked" (5.6.2); "an act not anchored where the Terms name a record is no tip, and two anchored acts are no fork (rule 5.9.5)" (5.7.2). "Where two acts are a fork (rule 5.7.2), neither takes effect until the fork is resolved (rule 5.7.4): a verifier MUST answer fork, naming the tips, for each of them and for every act that rests on either" (5.7.1), and "An act rests on another where it names it by act id in one of its fields (the frame, §3, Knot): `terms`, `for`, `relies_on`, `previous`, `settlement`, `resolves`, `continues`, `bake_at` … `closing_pointer` never" (5.7.6): so a tip is stopped, and what is built on it by `previous`, the branch (§2, "the acts after the shared act that rest on the tip"), and another party's act that rests on an act of the branch, in `relies_on` or another field that knots, each until the fork is resolved, and then "What others relied on stands" (5.7.6). 5.4.2(a)'s list names "an act of a forked line" and not an act that rests on a tip: that is the wording note already sent to the MOR lead's batch by the third touch's answer 3, low, and it is named here and not resolved; the model reads 5.7.1 as the MUST it is. A fork is resolved by a resolve "within the agreement: it MUST name every tip in `resolves`, MAY name more acts than the tips, and names the one that continues in `continues`", "such an act of that line, signed by that signer, whose `previous` names the shared act", "two tips that each carry `[]` … by a resolve naming both and carrying `[]`" (5.7.4); "the other tips are set aside: each changes nothing". A resolve that fails "one that fails otherwise is not shown, with the reason it fails (rule 5.7.4); either may itself be a tip. A third act after the shared act of a forked line is a tip of the same fork, not a resolve of it" (5.7.8). "A fork of a signer's line made after the acts that meet the agreement's ending condition does not reach back: it is made after where the tip that competes with that signer's counted act is shown after acts enough for the ending condition; then what those acts decided stands, and the fork is of what came after. Where the fork is not so shown after them, the agreement is not shown as dissolved (rule 5.4.2(a))" (5.7.3): asked of every act an attempt needs, signatures and the completion's assents alike, since "Neither a fork of a signer's own line nor a change of the signer's keys releases it from Terms that are complete" (5.6.2); asked of the lines together where more than one forks, each fork being made after where its competing tip is shown after acts enough, the acts the forks let stand among them; asked wherever a stopped act is listed, whether or not the count falls short without it; and answered unchecked where it rests on an act not held (5.8.3).
4. **Where an attempt stands.** By the record: "Where the Terms name a record, an act that would dissolve the agreement counts only once anchored to it (rule 5.9.5), and two such acts are ordered by the record: the one anchored first dissolves, and the other, shown, counts for nothing; they are no fork. Two anchored at the same point of the record are the record's to order, through its Module; where it cannot, the anchoring task's (task 11)" (5.4.5); "An act made under unanchored Terms counts from the later of its own anchoring and theirs" (5.9.5). INFERRED (the third touch's answer 8(a), and R6 of both cMIPs: the core says it of an act, and not of an attempt of several): an attempt stands at the last act it needs, the least point of the record by which the acts anchored at or before it are all it needs, point 1; an act it needs that has no point gives it none, and an attempt with no place does not count yet, "as anchored"; an act it does not need moves it nowhere. By knots: "Where the Terms name no record, two such attempts are ordered by knots alone (rule 5.8.3): one, B, is shown after the other, A, where B meets the ending condition only when signatures shown after A's acts are counted, and does not meet it without them; then A dissolves, and B counts for nothing. Where each is so shown after the other, or neither is, they are a fork (rule 5.7.2), and the agreement is not dissolved. Where the order rests on an act the verifier does not hold, it is unchecked (rule 5.8.3)" (5.4.5); "B is shown after A where the verifier holds a path of knots from B back to A" (5.8.3), "the path proves after, never before" (the frame, §3, Order). "A's acts" are the acts A needs, its completion's assents and any resolve among them (point 1); B's signatures are late where shown after acts enough for A.
5. **Unchecked.** "An act a verifier does not hold decides nothing" and "Unchecked is never a yes and never a no. An answer that depends on an unchecked answer is unchecked" (the frame, §5). Wherever an act an attempt needs is not held, or its keeper could not be reached under Terms that name keepers and no record (5.9.2: "A verifier that could not reach a keeper the socket requires answers unchecked for every act it would have fetched from it, naming the keeper"), or "the anchoring task gives no answer" for a point it needs (5.9.5), or whether a line forks is unchecked (5.6.2), or the fork question of 5.7.3 or the order of 5.4.5 runs through an act not held (5.8.3: "a missing act never makes a fork, and never resolves one"), the answer that rests on it is unchecked, naming what is lacking (R11 of both cMIPs; the default read's §4); and where the signatures sure without it settle the answer, that answer stands. Nothing unchecked is ever read as if nothing were.
6. **The keepers and the record** (his word of 30 December). The keepers are a gate only "Where Terms name keepers and no record" (5.9.2): an act "counts for the agreement only where it is at the keepers (rule 5.9.3), as the verifier fetched it", "not shown at the keepers" where at none and "not valid at the keepers" where at some but not enough (5.9.3), the socket's default being every keeper named; "Where Terms name a record, the keepers they name condition nothing" (5.9.2), and "Where Terms name both keepers and a record, the record governs: an anchored act counts from any copy whose act id the record commits to" (5.9.5), counting by the anchoring alone. A pointer's acts are read "at their own keepers" (5.9.2, its last sentence; 5.4.4), and count toward the named agreement's ending under that agreement's record (5.9.5, 5.4.5); "the keepers the named agreement's Terms name are not asked for the new Terms" (5.4.4). Every answer under Terms that name keepers and no record "names how many keepers it rests on, and which" (5.9.3).
7. **The guard on `role`.** "Their signers, for the named agreement's ending, are the parties the new Terms name as signers or as agreements, never a filling" (5.4.4); "Each signer or agreement that fills a spot is a party in it from then on, the unknown party, and filling it counts in no other party's name" (5.11.3); a known party "is counted once as such where it also fills a spot" (5.3.2). An assent that fills a spot, which "names the role's position in `role`" (5.11.2), is no party's signature on the pointer. The guard is asked of acts in the signer's own name; an act carrying `for` "counts in the agreement's name and never in its signer's own" (5.5.1(b)), so it is read by point 2 first, and is a filling of the agreement's where it carries `role` (5.11.3, "or agreement"). Never counted, in either attempt: a filling's holder as such (5.4.4; 5.11.4, "The holder has no say in the dissolution"); one who is no known party (5.3.2).
8. **What the three texts add, each its own, and the model decides none of it.** The default: "the condition is met where every known party has signed, among the acts of one attempt of (a), an act of its own … a verifier answers valid, naming the default, "by default"; where one is lacking, the condition is not shown met, never not valid" (5.4.2(e)); unchecked is the verifier's, naming the default (the frame, §5). Ending by k of n named parties: the parties at the positions `named`, at least `k` of them (KN-R1, KN-R2), valid (KN-R7), not valid with its ground (KN-R9, KN-R10), unchecked (KN-R11), the Terms invalid where the parameters are out of form (KN-R3; 5.9.4). Ending by a majority of the known parties: the known parties (MJ-R1), more than half of `n` (MJ-R2), the same words (MJ-R3, R7, R9, R10, R11). Which cMIP answers is the socket's: empty, the default (5.4.2(e)); a cMIP not implemented, unchecked (5.4.2(g)). The model supplies to each the names that signed, in the name point 2 gives, on the acts points 3 to 7 let stand, and the order of point 4 beneath.

### The code to the specification

`tools/dublaw/wave-1/endings/_shared/endings-by-signatures.mjs`, rewritten whole: 945 lines, readable top to bottom in the order of the eight points, each piece commented with its rule number; its interface (`DEFAULT_LABEL`, `MODES`, `evaluate`, `compare`, `run`) unchanged, so the three `check.mjs` are untouched (COUNTED: `git diff` names the shared file alone under `tools/`). The old file was kept aside, outside the repository, to run every case through both models. What is new in the cases' form, written in each vectors file's `model.given`: a completion given by hand may carry the assents it requires, `{answer, requires: [act ids]}`, as task 19's answer does; task 11's answer may be given for a party agreement's own Terms, by their root; an attempt's answer may name the acts it relied on that a resolve set aside (`relied_on_set_aside`, 5.7.6), which the checker compares where the expectation gives it.

One clause of the specification was sharpened after the first run, and the specification above is left as it was written, so that the correction shows. Point 5 says "wherever an act an attempt needs is not held … the answer that rests on it is unchecked". As written, that would make every pointer whose completion lacks an assent unchecked, where 5.3.1 and 5.12.2 say not shown ("Until every one is held, x is not shown as having signed"; "where one is lacking, the condition is not shown met", 5.4.2(e)). The clause the code follows: an act that is *named*, by a held act (`previous`, `relies_on`, the other fields that knot) or by task 19's answer, and not held, leaves the answer that rests on it unchecked (the frame, §5; 5.8.3); an act that is merely absent, named by nothing, is lacking, and the answer is not shown or not valid, as the text's rule says. KN-90 and KN-91 are the pair that holds the line: the same given completion, one required assent stopped by a fork (not shown complete, lacking it) and one named and not held (unchecked).

### The counts, before and after

| checker | before, at `902db0c` | after |
|---|---|---|
| the default | 38 of 38, exit 0 | 46 of 46, exit 0 |
| k of n named | 67 of 67, exit 0 | 110 of 110, exit 0 |
| the majority | 34 of 34, exit 0 | 42 of 42, exit 0 |

COUNTED. The 139 held cases under the rewritten model print the same rules-applied and answer-words lines as under the old model, to the number (run on the vectors files as they stood at `902db0c`, kept aside): the default `5.11.4 1, 5.12.1 1, 5.12.2 8, 5.3.1 15, 5.3.2 1, 5.4.2(a) 36, 5.4.2(e) 36, 5.4.2(g) 1, 5.4.4 17, 5.4.5 36, 5.5.1 31, 5.5.3 1, 5.6.2 2, 5.7.2 1, 5.7.3 1, 5.7.4 1, 5.8.3 4, 5.9.2 7, 5.9.3 4, 5.9.5 7, KN-R2 1, KN-R7 1, the frame, §5 2`, words not shown 13, unchecked 2, valid 21; k of n `5.11.3 2, 5.11.4 2, 5.12.2 17, 5.3.1 34, 5.3.2 1, 5.4.2(a) 63, 5.4.2(e) 1, 5.4.2(g) 1, 5.4.4 36, 5.4.5 63, 5.5.1 58, 5.5.3 1, 5.6.2 7, 5.7.1 1, 5.7.2 6, 5.7.3 4, 5.7.4 1, 5.8.3 12, 5.9.2 9, 5.9.3 8, 5.9.4 3, 5.9.5 9, KN-R1 2, KN-R10 3, KN-R11 5, KN-R2 57, KN-R3 3, KN-R7 35, KN-R9 17, the frame, §6 2`, words invalid 2, not shown 1, not valid 18, unchecked 6, valid 47; the majority `5.11.4 2, 5.12.2 5, 5.3.1 11, 5.3.2 2, 5.4.2(a) 32, 5.4.2(g) 1, 5.4.4 13, 5.4.5 32, 5.5.1 30, 5.6.2 2, 5.7.2 1, 5.7.3 1, 5.7.4 1, 5.8.3 3, 5.9.2 4, 5.9.3 2, 5.9.4 1, 5.9.5 5, MJ-R1 3, MJ-R10 3, MJ-R11 2, MJ-R2 30, MJ-R3 1, MJ-R7 16, MJ-R9 12, the frame, §5 1, the frame, §6 1`, words invalid 1, not valid 13, unchecked 3, valid 19.

After, with the 59 cases added: the default `5.11.3 1, 5.11.4 1, 5.12.1 1, 5.12.2 8, 5.3.1 22, 5.3.2 3, 5.4.2(a) 44, 5.4.2(e) 44, 5.4.2(g) 1, 5.4.4 25, 5.4.5 43, 5.5.1 37, 5.5.3 1, 5.6.2 6, 5.7.1 2, 5.7.2 1, 5.7.3 3, 5.7.4 1, 5.7.6 2, 5.8.3 7, 5.9.2 7, 5.9.3 4, 5.9.5 8, KN-R2 1, KN-R7 1, the frame, §5 2`, words not shown 14, unchecked 2, valid 28; k of n `5.11.3 2, 5.11.4 2, 5.12.2 25, 5.3.1 43, 5.3.2 1, 5.4.2(a) 105, 5.4.2(e) 1, 5.4.2(g) 1, 5.4.4 47, 5.4.5 104, 5.5.1 96, 5.5.3 3, 5.6.2 28, 5.7.1 8, 5.7.2 9, 5.7.3 12, 5.7.4 11, 5.7.6 10, 5.7.8 2, 5.8.3 20, 5.9.2 14, 5.9.3 13, 5.9.4 3, 5.9.5 17, KN-R1 3, KN-R10 3, KN-R11 13, KN-R2 95, KN-R3 3, KN-R7 52, KN-R9 31, the frame, §5 2, the frame, §6 2`, words invalid 2, not shown 1, not valid 32, unchecked 16, valid 69; the majority `5.11.4 2, 5.12.2 7, 5.3.1 12, 5.3.2 3, 5.4.2(a) 40, 5.4.2(g) 1, 5.4.4 14, 5.4.5 40, 5.5.1 37, 5.6.2 5, 5.7.2 1, 5.7.3 3, 5.7.4 2, 5.8.3 5, 5.9.2 5, 5.9.3 2, 5.9.4 1, 5.9.5 6, MJ-R1 4, MJ-R10 3, MJ-R11 3, MJ-R2 37, MJ-R3 1, MJ-R7 20, MJ-R9 14, the frame, §5 2, the frame, §6 1`, words invalid 1, not valid 15, unchecked 5, valid 23. Newly applied by some case: 5.7.6 and 5.7.8 in k of n, 5.7.1, 5.7.6 and 5.11.3 in the default; the frame's §5 in k of n. A count is not a check: "applied" is said of a count, never "works".

### The attack: four passes of drawing

Cases were drawn by hand, each with its answer written before the model saw it, and each run through the rewritten model and the old one. For each rule of the specification: the case that meets it, the case that fails it, the case where what it needs is not held, and the case where two rules meet. The starting list was the third touch's eight answers ("The third touch's questions, answered", `answers-to-the-read.md`) and its earlier finds.

- **First pass**, 31 cases (KN-71 to KN-96, EK-41 to EK-46, MJ-36 to MJ-40). It found one flaw in the rewritten model: 5.7.3 asked per attempt. In KN-78 the Statements attempt proved Ben's fork made after the acts that decided, but the pointer's assents resting on his ending Statement were still stopped, since the pointer's own acts did not prove it. 5.7.3 is a question about the fork, not about the attempt: "the fork is of what came after". Mended: one question per fork, across every attempt put (`forkQuestion`), a fixed point twice, once for what may stand and once for what is sure. Two cases of the pass were drawn wrong by the hand and right by the model, and were redrawn: KN-89, first drawn with the pointer's Terms naming no keepers of their own, so that the keepers' answer for its assent meant nothing (5.4.4: "at their own keepers"); EK-43, first drawn with Ben's filling and his plain assent each carrying `[]`, which is a fork of his line (5.7.2), not a party who also fills a spot.
- **Second pass**, 9 cases (KN-97 to KN-103, EK-47, MJ-41). Two flaws: a resolve at none of the keepers (KN-99) left the fork standing, rightly, but the rule that made it stop nothing, 5.9.2, was not on the path; and the "last act of the continued branch" (5.7.4) was read as the branch's last act as the verifier holds it, so that two acts after the resolve, one naming the resolve and one the branch (KN-101), were read as one line and not "a fork". Mended: the resolve's rules are recorded on the line; the branch "as it stood at the resolve" is the acts of it the resolve is shown after (INFERRED, marked in the code), and an act naming the resolve as `previous` is read as naming that act.
- **Third pass**, 8 cases (KN-104 to KN-108, EK-48, MJ-42, MJ-43). Two flaws: 5.7.3 let an act of the line stand where the rival was shown after acts enough for the condition, even where that act itself came after the rival (KN-109 drew it out in the fourth pass; EK-48 showed its twin on the Terms asked about): "what those acts decided stands, and the fork is of what came after", so the act itself, or the act of the branch relied on, must be shown before the rival too. And a party agreement whose own Terms name a record and are not anchored to it (KN-108) was read as signing: "Until the Terms themselves are anchored, they are unanchored: a verifier MUST count nothing under them" (5.9.5), and whether its Terms are complete and in force is read under its own record (5.5.1(b), 5.12.1). Mended, both; the second is INFERRED so far as the checker reads a party agreement's own anchoring only here, from `given.anchored` by the agreement's root.
- **Fourth pass**, 5 cases (KN-109 to KN-113): the cases that meet the third pass's two mends, and the counterparts not yet drawn (an unchecked fork's resolve, KN-111; two first acts under a record, KN-112; a dissolved party agreement with no order shown, KN-113). It changed no answer of any case drawn before, COUNTED by running every case through the model before and after each mend. Drawing stopped there, as the task says.

Each mend was followed by the three checkers on the held cases: 139 of 139 after every one.

### Every case the old model answered otherwise

The old model (the file as it stood at `902db0c`) was run against the vectors files as they stand now: it fails 35 of the 59 new cases and none of the 139 held (COUNTED: exit 1 on each file, 4, 30 and 1 mismatches). In word, order or what is left out, with the rule:

- EK-41, KN-82: the Terms asked about are a tip of their signer's line, and every act made within or for the agreement rests on them (5.7.6): the old model put the attempt and answered; now nothing is put, "the state before them stays" (5.7.1), beneath: fork, naming the tips.
- EK-42: an assent the completion needs is not anchored; the old model ordered one attempt; now the attempt has no place, "not yet anchored" (5.9.5), by the reading of R6 that an attempt stands at the last act it needs.
- EK-45, MJ-39: a fork made after the acts that decided, where the acts that decided are the completion's assents (EK-45) or lie across two lines forking (MJ-39): the old model stopped the acts; now 5.7.3 lets them stand.
- KN-71: the resolve a continued tip rests on is among the acts the attempt needs (5.7.4, "takes effect from the resolve on"); the Statements are shown after nothing of it: fork (5.7.2), where the old model said by knots.
- KN-74, KN-88: another party's act resting on a tip by `relies_on` is stopped with it (5.7.6, 5.7.1); the old model counted it. KN-88 rests on a stranger's forked line and is a question below.
- KN-75: the same act, the fork made after: it stands, and the name it credits is counted; the old model left the tip out and counted two names, not three.
- KN-76, KN-77: a resolve that fails 5.7.4 (named by one who did not sign the line, or continuing an act not among the tips) is "not shown as a resolve", and "may itself be a tip" (5.7.8); two resolves continuing different acts "are themselves a fork" (5.7.4): the old model took the first resolve it found.
- KN-81: an act made for an agreement whose Terms are a tip rests on that tip (5.7.6, last clause); the old model counted the agreement.
- KN-84: by the record, an attempt stands at the last act it needs, not the first: the old model let the pointer dissolve by its Terms' point, though its completion's assent came later.
- KN-86: the fork question of 5.7.3 runs through an act not held: unchecked (5.8.3; the frame, §5), where the old model said not valid.
- KN-89, KN-98: a pointer whose completion is unchecked, and which is after the other attempt either way (by knots in KN-89, by the record in KN-98): the other dissolves; the old model said the order was unchecked.
- KN-90, KN-91: a completion given with the assents it requires (task 19): lacking the one stopped (KN-90); unchecked where one is named and not held (KN-91). The old model read no list.
- KN-92: the Terms asked about not shown complete (task 19's answer given for them): "whether the agreement is dissolved is not shown" (5.3.1), where the old model counted.
- KN-96, KN-102: a resolve that would be fetched from a keeper out of reach: whether the fork is resolved is unchecked (5.9.2, 5.7.4), and the attempt with it; the old model took the resolve.
- KN-97: the pointer's own Terms act is a tip: nothing of the attempt is put (5.4.2(a), 5.6.2), where the old model said not complete.
- KN-99: a resolve at none of the keepers "stops nothing" (5.9.2), and the fork stands; the old model took it.
- KN-101: two acts after the resolve, one naming it and one the last act of the continued branch: "a fork" (5.7.4); the old model read them as one line.
- KN-108, KN-110: a party agreement whose own Terms name a record, not anchored (5.9.5) or with no anchoring answer: nothing counts in its name, or it is unchecked; the old model counted it.
- KN-111: a resolve of a line whose fork is itself unchecked: unchecked either way (5.6.2, 5.7.8), where the old model counted.

The same word, the path or a detail otherwise: EK-48 and KN-78 (5.7.6 on the path, an act resting on a tip by `relies_on`), KN-83 and KN-106 (5.7.6 where the old tagged 5.7.1 alone), KN-87 (5.7.4: a stranger's resolve not shown as one), KN-93 (5.5.3 where the power answers ended), KN-94 (the act relied on and set aside named, 5.7.6), KN-109 (a later act of the branch left out, 5.7.1, which the old model kept).

### Expectations changed

None. Every expectation of the 139 held cases stands as it was: the diff of the three vectors files adds lines only, but one, the `model.given` sentence of the k of n file, which gains the new given forms (COUNTED: `git diff` shows one line removed and its replacement across the three files). The 59 cases added carry the expectations written by hand before the model ran, where the hand was right, and the model's answer where the hand was wrong and the case redrawn (KN-89, EK-43, above), each reviewed case by case against its rule.

### The plants

In copies of the checker outside the repository, each piece of the specification was undone alone and the three checkers run against the vectors files as they stand. Every piece is held by at least one case; where a held case moved, the piece was already held before today.

| plant | what was undone | cases that moved |
|---|---|---|
| P1 | point 1: the resolve a continued tip rests on is no need of the attempt (5.7.4 undone in the needs) | KN-71 |
| P2 | point 1: the assents a pointer's completion requires are no needs of it (task 19 / 5.3.1 undone) | EK-42, KN-66, KN-84 |
| P3 | point 2: an agreement with no power of the sort is shown as having signed by any one of its signers (5.12.2, 'every one', undone) | EK-07, EK-26, KN-26, KN-44, KN-68, KN-73, KN-80, MJ-28, MJ-41 |
| P4 | point 2: acts made for a dissolved agreement are read as made before its dissolution (5.5.3 undone) | EK-08, KN-68, KN-113 |
| P5 | point 3: an act built on a tip, or resting on one, is not stopped with it (5.7.1, 5.7.6 undone) | EK-48, KN-67, KN-76, KN-82, KN-95, KN-109 |
| P5b | point 3: an act resting on a tip by relies_on, terms or for is not stopped with it (5.7.6 alone undone) | EK-48, KN-74, KN-75, KN-78, KN-81, KN-82, KN-83, KN-88, KN-94, KN-97, KN-106 |
| P6 | point 3: every forked line stops its tips, made after the acts that decided or not (5.7.3 undone) | EK-20, EK-45, EK-48, KN-18, KN-62, KN-69, KN-75, KN-78, KN-83, KN-86, KN-106, KN-109, MJ-21, MJ-39, MJ-40 |
| P7a | point 3: a resolve counts whoever signed it (5.7.4, 'the signer's', undone) | KN-87 |
| P7b | point 3: two resolves of one fork that continue different acts are no fork of the line; the first counts (5.7.4's last sentence undone) | KN-77 |
| P8 | point 4: by the record, an attempt stands at the first act it needs, not the last (5.9.5 / R6 undone) | EK-42, KN-84, KN-103 |
| P9 | point 4: by knots, an attempt is later where any act it needs is shown after the first, whether or not it meets the condition without it (5.4.5's 'does not meet it without them' undone) | KN-57, KN-60 |
| P10 | point 5: an act named and not held on the road of the order is read as if nothing were (5.8.3 / the frame, §5 undone) | EK-21, EK-47, KN-24, KN-86 |
| P11 | point 6: the keepers are a gate under Terms that name a record too (5.9.2, 5.9.5 undone) | EK-36, EK-37, KN-48, KN-49, MJ-33, MJ-34 |
| P12 | point 7: an assent that fills a spot is its signer's signature on the pointer (5.4.4, 5.11.3 undone) | EK-43, KN-56 |
| P13 | point 8: a half is a majority (MJ-R2 undone; the model decides none of the texts' parameters) | MJ-02, MJ-04, MJ-06, MJ-28, MJ-43 |
| P14 | point 5: an act an attempt needs that is not held is read as if nothing were, where task 19 names it (the frame, §5 undone) | KN-91 |

P12 moved KN-56 and EK-43 alone: in the other cases of the guard (KN-34, KN-59, EK-33, MJ-31) the filler is no party the new Terms name, and 5.4.4's other clause refuses the act whatever `role` says; the guard alone decides in KN-56 and EK-43. P13 is a text's parameter, not the model's: it shows that the model supplies the names and decides none of the count.

Four wrong expectations were planted in a copy of the k of n vectors and the checker run: KN-71 with beneath "by knots" (the checker: `beneath.order: got "fork", expected "by knots"`, with the rule and what dissolves); KN-89 with one word of the `why` changed (`not_put T2.why: got "… is itself unchecked", expected "… is not held"`); KN-94 with the act relied on misnamed (`attempt statements.relied_on_set_aside: got ["e-ben"], expected ["e-ana"]`); KN-109 with 5.7.3 dropped from its tags (`rules applied but not tagged: 5.7.3`). Exit 1, "passed 106, failed 4, total 110".

### Choices taken, where the core left one

Each INFERRED, each named in the code where it is made.

- The Terms asked about are an act every attempt needs: 5.7.6's last clause ("an act made within, or for, an agreement whose Terms are of a tip rests on that tip"), so where they are a tip nothing is put, and the order beneath names the tips (EK-41, KN-82), and where the fork is made after the acts that decided they stand (KN-83, KN-106, EK-48).
- 5.7.3 is one question per fork, asked across every attempt put, and an act of the line stands only where the rival is shown after it too (KN-78, KN-109).
- An act named and not held leaves the answer unchecked; one merely absent is lacking (above, "The code to the specification").
- A met attempt that needs an act not yet anchored has no place and does not count yet: beneath, "not yet anchored" (5.9.5), the attempt's own word valid, as anchored (EK-42, KN-84's twin). A question below.
- A pointer whose completion is unchecked is not put, and no count is asked of it; the most it could be is kept for the order, so that another attempt it is after either way dissolves (KN-89, KN-98).
- A resolve at none of the keepers, or not anchored where the Terms name a record, stops nothing and resolves nothing (5.9.2, 5.9.5): the fork stands. A resolve that would be fetched from a keeper out of reach leaves the continued tip unchecked and the other out either way (KN-96, KN-102).
- Two resolves of one fork continuing different acts are "themselves a fork of the line they stand in" (5.7.4): neither counts, and the line's tips are all four acts (KN-77); a resolve that fails 5.7.4 is 5.7.8's where it is itself a tip (KN-76).
- The last act of the continued branch, as it stood at the resolve: the acts of the branch the resolve is shown after, the one of them no other names (KN-100, KN-101).
- A party agreement's own Terms that name a record count nothing in its name until anchored to it (5.9.5; 5.12.1), read from `given.anchored` by its root (KN-107, KN-108, KN-110).
- Two attempts anchored at the same point of the record: "the record's to order, through its Module; where it cannot, the anchoring task's" (5.4.5); the checker has neither and answers unchecked there, as before.
- `relied_on_set_aside` is added to an attempt's answer where an act it counts rests on an act a resolve set aside (5.7.6, "shown with the qualifier relied on, set aside"); the checker compares it where the expectation gives it (KN-94). The texts' tables show it as "relied on, set aside (5.7.6)".

### Questions for DubLaw

None of these changed a word of the three texts.

1. R6 of both cMIPs ("moved beneath") names 5.6.2, 5.7.2, 5.7.3 and 5.7.4 in its heading, and its words say what is left out is "a tip … and every act that rests on either"; 5.7.1 and 5.7.6, which say that, are not in the heading. Add them, or leave the heading as the list of where the texts' words come from?
2. 5.4.2(a)'s list says "an act of a forked line" and not an act resting on a tip: the wording note already in the MOR lead's batch (the third touch's answer 3). Named here, not resolved; the model reads 5.7.1 as the MUST it is.
3. A stranger's forked line (KN-88): Eve is no party, her line within the agreement forks, and Ana's ending Statement relies on one of its tips. 5.7.1 and 5.7.6 read literally stop Ana's act until Eve's fork is resolved, and the model does so. Is that the reading meant, or is a fork of one who is no party nothing to the condition, as the texts' R6 could be read?
4. An attempt with no place on the record (EK-42): the attempt's own word is valid, by default, as anchored, and beneath it "not yet anchored" (5.9.5). Should the attempt's own answer carry "not yet anchored" instead, since 5.9.5 says it of the act?
5. "Named and not held" (KN-91): task 19's answer names an assent the verifier does not hold. The frame's §5 makes what rests on it unchecked; 5.3.1's default would say not shown, lacking. The model says unchecked where the list is a cMIP's and lacking where the default's. Is the line drawn where the core draws it?
6. The two lines "A third act after the shared act of a forked line is a tip of the same fork, not a resolve of it" (5.7.8) and "two acts of the signer that name the one and the other are a fork" (5.7.4) meet in KN-101, where the acts after the resolve fork among themselves: the model reads the new fork as a fork of the same line after its resolve, its tips the two later acts and the set-aside tip staying set aside. Is that right, or do the four acts fork together?

The quotations of the core in the specification above were checked against the pin after the fact: one was not word for word, the clause of 5.7.8 quoted in point 3, which ran 5.7.4's words into 5.7.8's; it is corrected in place to the pin's ("one that fails otherwise is not shown, with the reason it fails (rule 5.7.4); either may itself be a tip"). The texts' own quotations were not rechecked today; the attack found no sentence of the texts wrong.

### Not tried, and what the model now says

Not tried today, for want of a case the core or the texts would decide: a resolve made through a power of sort `resolves` (5.7.5); a dissolving Statement that carries `role`; a fork of the dissolution itself (5.4.5, "they are a fork") resolved afterwards; the keepers' answer "not valid" for a resolve; a record's Module ordering two acts at one point; and, as ever, bytes and signatures, which the checker never reads, and the cMIPs that stand in (`stand-ins.md`). What the attack reached, it reached by drawing; a rule no case reaches is held by nothing, and the plants above say which cases hold which piece.

The model now answers nothing its three texts do not say, so far as four passes of drawing could make it: every word it gives is one of the frame's, on a path whose every rule is one the texts name beneath their own, and where the core is silent the reading taken is marked INFERRED in the specification, in the code and here, six of them raised as questions. What it could not be made to do is what this report cannot promise: a case nobody drew. The old model's answers that differed are listed above with the rule that decides against each; the texts' words were left as they were.

