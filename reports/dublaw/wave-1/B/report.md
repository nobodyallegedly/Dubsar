# DubLaw, wave 1, session B: the three endings on the rewrite (draft 2), the report

*Built on the MIR's rewrite (MOR 1fd7fd55, docs/mir/next/MIR.md, sha256 1e887822…), a draft, not a frozen core.*

*DubLaw, wave 1, session B, 29 December 2026. Author: Nobody, allegedly. CC BY 4.0 (`README.md`, `LICENSE-DOCS`). A record of work, the session's; nothing here is a decision. Marks: TRACED (to a rule, a line, a commit), COUNTED (by code rerun in this session), INFERRED (the session's choice). "Applied" is said of a count, never "works": a count is not a check.*

> **"We’re working towards a final draft."** (Nobody, allegedly, 10 December 2026, 16:59; MOR's `docs/decisions.md`, "Current wish".)
>
> **WARNING.** His words (MOR's `docs/decisions.md`): **"This version of agreements is not to be used bare. Big warning needs to be placed on it."** and **"If agreements it’s always a cMIP"**

## 1. Ground, checked

| What | Where | Commit | Check |
|---|---|---|---|
| The MIR's rewrite | MOR, `docs/mir/next/MIR.md` | main `1fd7fd553f7f3bb871198b2939cef819e3ef0d82`, 29 December 2026, 17:16 CET, "Merge pull request #788 …" | sha256 `1e88782223d10abd959672de3a66c630c82c47b8a02e897257577105aaa6f2dd`, computed in this session (`git show 1fd7fd55:docs/mir/next/MIR.md \| sha256sum`); equal to `PINS.md`'s line and to the file at MOR's main of this evening, `fa932fe7a1e4703d4b9af81f1cf0437c7c6e56d8` (byte-identical). The texts quote it by rule number (5.x.y), by "the frame, §n", by "Development, §3" and by task number. |
| MOR's lead documents | `docs/lead/principles.md`, `docs/lead/what-stands-now.md`, `docs/lead/removed-from-the-core.md`, `docs/lead/answers-dublaw-wave-4.md` | last changed `3d6300a` | read whole |
| MOR's ledger and the lead's note on Dubsar's reads | `docs/decisions.md`; `docs/lead/notes/2026-12-29-dubsar-reads-of-the-rewrite.md` | `87f7783` | the entries quoted are read whole: "The counter signature goes…" (28 December, 21:33–21:38), "DubLaw's six, wave four" (29 November, 14:22–14:38), "Three traps on the way out are stated as costs, not fixed by rules" (12 December, 14:48–14:50); the note's L1, L2 |
| MOR's decided edits | `docs/mir/next/decided-edits.md` | `f21310e` | the counter signature's line read |
| Dubsar main | this repository | `71785015a9e806b6c16db3288a79abb16aa578fb`, "The roadmap: the three Dubs' reads of the rewrite are in" | `docs/dubs/common.md`, `docs/dubs/cmip-form.md`, `PINS.md`, `docs/plan.md`, `docs/decisions.md` (the entry of 29 December, 17:18) read; this session's branch starts here (§11 on its name) |
| DubLaw's and the lead's reads of the rewrite | `reports/dublaw/mir-next-read-2026-12-29.md` (§2.1, §3.1 rows for B, §5 F2); `reports/lead/notes/2026-12-29-mir-next-read.md` | at `71785015` | read whole |
| Draft 1 | `reports/dublaw/wave-4/B/` (three texts, three vector files, the stand-ins, the report), `tools/dublaw/launch-set/_shared/endings-by-signatures.mjs` and the three `check.mjs` | at `71785015` | read whole; the checkers rerun before any change (§2) |

**Not available to this session, said plainly.** The freeze test suite v38 (MOR `c894ab4c`, pull request 373's branch) is not in this session's clone of MOR (shallow, main only; `spec/` holds v37). The suite steps in the three texts are re-read as draft 1's §11 reports them, and the texts say so; v38's own words are not re-checked here.

**Every quotation of the rewrite in the four texts was checked against the file** (COUNTED: a script took every string in straight quotes of 18 characters or more from the texts and looked for it, whole, in the MIR at `1fd7fd55`, normalising only whitespace and the apostrophe; what is not found there is his words, found whole in the ledgers; draft 1's words, found in its texts; the lead's and DubLaw's, found in their notes; `PINS.md`'s line; and the session's own labels). Two errors of the first writing were caught by that check and corrected before this commit: a quotation of 5.4.2(e) that was not the rule's words, and the words "the missing act may exist", which are draft 26's and not the rewrite's.

## 2. The three wave-four checkers, as they stood, before any change

Run from the repository root at `71785015`, each exit 0 (COUNTED; nothing of wave 4 is touched by this session):

```
$ node tools/dublaw/launch-set/ending-every-known-party/check.mjs
24 of 24 match; 0 mismatch. answer words: valid 10, not shown 9, fork 1, not valid 1, unchecked 3;
rules applied: EK-R1 1, EK-R10 1, EK-R11 2, EK-R12 1, EK-R2 22, EK-R3 1, EK-R4 5, EK-R5 6, EK-R6 5, EK-R7 9, EK-R8 3, EK-R9 9
$ node tools/dublaw/launch-set/ending-k-of-n-named/check.mjs
37 of 37 match; 0 mismatch. answer words: valid 15, not valid 4, not shown 11, unchecked 5, fork 2;
rules applied: 5.5.2(e) 1, KN-R1 1, KN-R10 2, KN-R11 4, KN-R12 2, KN-R2 33, KN-R3 2, KN-R4 6, KN-R5 7, KN-R6 7, KN-R7 14, KN-R8 4, KN-R9 10
$ node tools/dublaw/launch-set/ending-majority-known-parties/check.mjs
22 of 22 match; 0 mismatch. answer words: valid 9, not shown 7, not valid 2, fork 1, unchecked 3;
rules applied: MJ-R1 1, MJ-R10 1, MJ-R11 2, MJ-R12 2, MJ-R2 20, MJ-R3 1, MJ-R4 4, MJ-R5 3, MJ-R6 5, MJ-R7 8, MJ-R8 2, MJ-R9 7
```

The wave-four paths are as the checkers are laid out at `71785015` (`tools/dublaw/launch-set/<text>/check.mjs`); the counts are what they printed.

## 3. What this session wrote

Under `reports/dublaw/wave-1/B/`: `the-default-ending-condition-read.md` (the default of 5.4.2(e), read; not a cMIP), `ending-k-of-n-named-draft-2.md`, `ending-majority-known-parties-draft-2.md`, `stand-ins.md` (every stand-in, one labelled section each), `vectors/` (one JSON per text), and this report. Under `tools/dublaw/wave-1/endings/`: `_shared/endings-by-signatures.mjs` and one `check.mjs` per text. Nothing else in the repository is touched: not `wave-4/B`, not `wave-1/C4`, not `reports/dublaw/stand-ins.md`, not the form, not `PINS.md`, not `docs/`.

**The checkers after the change** (COUNTED; the full output is pasted in §10):

| Checker | Cases | Passed | Failed | Exit |
|---|---|---|---|---|
| `tools/dublaw/wave-1/endings/the-default-ending-condition-read/check.mjs` | 31 | 31 | 0 | 0 |
| `tools/dublaw/wave-1/endings/ending-k-of-n-named/check.mjs` | 43 | 43 | 0 | 0 (and the shared rules identical in the two texts) |
| `tools/dublaw/wave-1/endings/ending-majority-known-parties/check.mjs` | 29 | 29 | 0 | 0 (and the shared rules identical) |

Each run also asserts that the struck cases are absent from the vectors (EK-15, EK-16; KN-19, KN-20, KN-21; MJ-17), that every rule a case tags was applied in it, and, for the default's file, that the F2 mark stands exactly where a pointer's assent is counted. These counts say the texts' rules and the vectors' expectations agree as the code reads them; they check nothing of the core.

## 4. What changed from draft 1, text by text and rule by rule

### 4.1 `ending-every-known-party` becomes `The default ending condition, read`

Not a cMIP. The rewrite's 5.4.2(e) gives the default in words and A3 labels `empty` with it, "by default"; a cMIP for the same answers differed from the default only where a socket can fail (parameters given, the cMIP lacking: draft 1's EK-13, EK-14), and the brief took it out. Terms leave `condition` empty; the answers are valid, by default, and not shown, by default; no socket, no fingerprint, no parameters, no declaration. Draft 1's §10 (the cMIP against the default, case by case) is the body (§3 of the new text), re-read under the rewrite. The reading is given as D-1 to D-8 (§2 of the text); where a draft-1 rule stood:

| Draft 1 | Draft 2 | What changed |
|---|---|---|
| EK-R1 (who) | D-1 | the known parties by 5.3.2, quoted; a filling's holder by 5.11.4 |
| EK-R2 (how many: all) | D-1, D-4 | `n` from the bytes; the stated cost quoted from 5.4.2 |
| EK-R3 (parameters given → not valid) | D-7 | gone with the cMIP: parameters are a named cMIP's, and out of form they make the Terms invalid (5.9.4) |
| EK-R4 (which acts) | D-2 | the verifier's attempts, (a); read apart, INFERRED, F3 |
| EK-R5 (in whose name) | D-3 | 5.5.1 and 5.12.2; `under` gone; the mandate as a party; F2 for a pointer's assent |
| EK-R6 (never counted, with the counter-signature clause) | D-2, D-8 | the leaving-out is the verifier's (5.4.2(a)); **struck**: the counter-signature clause (his word of 28 December) |
| EK-R7 (valid) | D-4 | "a verifier answers valid, naming the default" |
| EK-R8 (two endings, ordering) | D-8 | moved beneath (5.4.5): each attempt answered alone, the order stated beneath the case |
| EK-R9 (not shown) | D-5 | "where one is lacking, the condition is not shown met, never not valid" |
| EK-R10 (not shown by the bytes) | D-5 | kept as not shown: the default has no not valid (F4) |
| EK-R11 (unchecked) | D-6 | the list of what can be lacking; 5.4.2(g) never applies to the default |
| EK-R12 (no answer reaches a filling) | D-8 | moved beneath (5.11.4) |

**Vectors** (24 → 31): struck EK-15, EK-16 (the counter signature); 22 re-expressed in the rewrite's fields; EK-25 moved in from KN-07 (the fourth film's deal is on the default; its question is the default's); new EK-26 (a party gone for good: not shown, never not valid), EK-27 and EK-28 (a party agreement signs the pointer by one signing; by acts whose content differs: not one signing), EK-29 (a power of the kind's sort), EK-30 (two parties, each an assent to the pointer's Terms: the pure F2 case), EK-31 (a record named; one pointer's assents anchored, another's not: as anchored), EK-32 (two keepers: rests on 2), EK-33 (no attempt given). Expectations that changed word: EK-24 (one party's pointer) is **not put** to the condition, the new Terms not complete (5.4.4); EK-10, EK-21, EK-22 (two pointers) are **each valid, by default**, the fork, the order and the unchecked order stated beneath (5.4.5, 5.7.2, 5.8.3); EK-11, EK-12 keep not shown, with the forked or off-keeper act in `left_out`, the verifier's; EK-13, EK-14 become **not the default's** (the socket names a cMIP); EK-17, EK-23 (the agent) are a **mandate agreement** named as a party, its member's act carrying `for`; EK-08 (the band dissolved) keeps not shown, the stated cost.

### 4.2 `ending-k-of-n-named`, draft 2

| Rule | Draft 2 | What changed |
|---|---|---|
| KN-R1 | kept, own rule | TRACED to 5.3.2 and 5.11.4 now |
| KN-R2 | kept | unchanged |
| KN-R3 | changed | parameters out of form: the Terms **invalid** under 5.9.4, naming the need and the cMIP (was: not valid for every ending); INFERRED, F1 |
| KN-R4 | **moved beneath (5.4.2(a), 5.4.4)** | which acts are attempts is the verifier's; the pointer's completion gate (5.4.4); the kinds' cMIPs define what dissolves (task 23) |
| KN-R5 | rewritten on 5.5.1 and 5.12.2 | `under` gone: an act with `for` counts in the agreement's name by its power or by one signing of every signer; a pointer's signature only in the name of a party its own Terms name, "never a filling" (5.4.4) |
| KN-R6 | **moved beneath (5.4.2(a); 5.11.4)**, and clause (d) **struck (the counter signature; his word of 28 December)** | the leaving-out is the verifier's, which says which and why; (d) "an assent a counter signature cancels" struck |
| KN-R7 | kept, one clause **moved beneath (5.4.5)** | "and no other ending competes with it" leaves the cMIP: the verifier orders attempts |
| KN-R8 | **moved beneath (5.4.5, 5.7.2)** | the cMIP answers each attempt alone; the order is stated beneath each two-attempt case, not checked |
| KN-R9 | changed word | lacking signatures: **not valid** with the ground "signatures lacking" (was: not shown), by 5.4.2(c); §5 below |
| KN-R10 | kept | not valid by the bytes; now of one word with R9 (draft 1's F3 closed) |
| KN-R11 | kept, list rewritten | what can be lacking under the rewrite; 5.4.2(g) the verifier's |
| KN-R12 | **moved beneath (5.11.4)** | quoted |

**Vectors** (37 → 43): **struck** KN-19, KN-20, KN-21 (the counter signature: after the completion, unordered, cancelling an assent); **moved** KN-07 to the default's file (EK-25); 33 re-expressed; **new** KN-38 (a party gone for good, `k` reached: valid), KN-39 (fewer than `k` left: not valid, R9), KN-40 (one signing, same bytes), KN-41 (content differs: not one signing), KN-42 (`relies_on` differs: still one signing, 5.12.2 compares fields 1, 2, 3, 9, 10, 11, 12), KN-43 (a power of the kind's sort), KN-44 (a record named: one pointer valid as anchored, one not valid as anchored, its unanchored assent left out), KN-45 (two keepers: rests on 2), KN-46 (an act not valid at the keepers, left out), KN-47 (a key other than `named` and `k`: invalid). Expectations that changed word: KN-03 **not put** (5.4.4); KN-05 and KN-11 **no attempt**; KN-09, KN-13, KN-14, KN-15, KN-17, KN-26 **not valid** (were not shown); KN-08 and KN-09 the agent as a **mandate** agreement with `for`; KN-22, KN-23, KN-24, KN-33 (two attempts) **each valid**, the order beneath (were valid/fork/unchecked as one answer); KN-30, KN-31 **invalid** (5.9.4); KN-32 **unchecked** by 5.4.2(g); KN-16 the keepers' socket answering unchecked for one act, so **unchecked**.

### 4.3 `ending-majority-known-parties`, draft 2

The same rule table as 4.2 with MJ for KN, and: MJ-R1 kept, `n` from the bytes, TRACED to 5.3.2; MJ-R2 kept but for the tie's word (not valid under R9, was not shown); MJ-R3 changed (parameters not `null`: invalid, 5.9.4); MJ-R7's "with no rival" moved beneath (5.4.5); MJ-R9 changed word (not valid; draft 1: not shown "since the others may still sign"); MJ-R10 kept; R4, R6, R8, R12 moved beneath; R6's clause **struck (the counter signature; his word of 28 December)**.

**Vectors** (22 → 29): **struck** MJ-17 (the counter signature); 21 re-expressed; **new** MJ-23 to MJ-30 (a party gone for good with a majority left: valid; with fewer than a majority: not valid; content differs; `relies_on` differs; a power of the kind's sort; a record named; two keepers; an act not valid at the keepers). Expectations that changed word: MJ-02 (the tie) **not valid**; MJ-06, MJ-07, MJ-12, MJ-13, MJ-20 **not valid** (were not shown); MJ-08 lists the known party's own filling in `fillings_not_reached` (INFERRED, §6); MJ-10, MJ-11 (two majorities) **each valid**, the order beneath; MJ-15 **invalid** (5.9.4); MJ-18, MJ-19 the agent as a **mandate**.

### 4.4 The shared rules

R4, R5, R6, R8, R11 and R12 are the same words in the two cMIP texts, byte for byte between the HTML markers `shared-rules-begin` and `shared-rules-end` (COUNTED: both checkers compare the blocks and fail where they differ). Draft 1 shared R4–R6, R8, R11, R12 in words; draft 2 adds the check. The brief listed R4–R6, R8, R11, R12; R5 is among them (R4 to R6).

### 4.5 The stand-ins

Draft 1's `stand-ins/declaration-form.md` is **withdrawn**: Development's field 14 (`needs`) is the form, and each cMIP writes its specification act's fields in its §4 (field 2 `[21]`; field 3 none; field 14 none; the parameter-dependent need stated under 5.9.4). Draft 1's `spec-hash.md` becomes section 2 of `stand-ins.md` (a cMIP's name; the fingerprint stays a stand-in, Agreements §6). `test-identities.md` becomes section 3 (test names only). New: section 1 (F2, the default's wording), section 4 (the dissolving kind: task 23's declaration as an input), section 5 (the anchoring task's answer as an input, with one line on what replaces it).

### 4.6 The checker

Built from `tools/dublaw/launch-set/_shared/endings-by-signatures.mjs`. What changed (also in the module's header): acts are maps keyed by the rewrite's field numbers, `for` the inside's field 11; no counter signature (nothing reads kind 1, sort 1 or a cancelling); no `under` (an act with `for` counts in the agreement's name by its power, 5.5.1(b), or by one signing of every signer comparing fields 1, 2, 3, 9, 10, 11, 12 and `for`, 5.12.2); what the verifier leaves out is applied from the case's `left_out`, not computed (no fork detection, no "shown after", no reach-back); two attempts are not ordered (5.4.5 is the verifier's): each is answered alone, and the case's `beneath` is printed, not checked; lacking signatures are not valid for a cMIP and not shown for the default; parameters out of form make the Terms invalid under 5.9.4; every valid and not valid carries as shown (with how many keepers it rests on) or as anchored; a mode for the default of 5.4.2(e) requiring the F2 mark where a pointer's assent is counted; the shared-rules comparison. Plain Node, no dependency, run from the repository root; exit 0 only where every case passes; prints passed, failed, total.

## 5. Where this session disagrees with DubLaw's read, rule quoted

- **"No change of substance" for `ending-k-of-n-named` and, "as k-of-n", for the majority** (DubLaw's read, §3.1). The session finds one change of substance: the answer word for lacking signatures. Draft 1's KN-R9 and MJ-R9 answered **not shown**; the rewrite's 5.4.2(c) says: "Not valid: the acts given do not meet the condition; a verifier MUST answer not valid, with the cMIP's ground, and MUST name the condition's cMIP; the agreement is not dissolved, as shown." And not shown is given to the default alone, 5.4.2(e): "where one is lacking, the condition is not shown met, never not valid." So draft 2's R9 answers not valid, as shown, with the ground; the texts say where this disagreement sits (KN-R9, MJ-R9). INFERRED that (c) means this of merely lacking signatures: §7, F-2.
- **The default kept "as the explicit cMIP only if the lead wants one"** (DubLaw's read, §3.1, row B `ending-every-known-party`). The brief took it out; the session agrees, with the reason in the default's text, §1: a cMIP for the default can only differ from it where a socket fails.
- Everything else of DubLaw's reading is applied as read: the strikes, the renumbering (5.5.2 → 5.4.2, 5.5.4 → 5.4.4, 5.5.5 → 5.4.5, 5.6.1 → 5.5.1, 5.12.3 → 5.7.3, 5.13.3 → 5.8.3), "each pointer is one ending, judged by its own signatures" as 5.4.2(a)'s "each closing pointer one attempt, read alone", F2 as the one stand-in of the default's reading.

## 6. INFERRED choices, the session's, each labelled in the texts

1. **The qualifier on valid**: valid and not valid carry as shown (naming how many keepers the answer rests on, 5.9.3) or as anchored (5.9.5); the frame puts as shown on answers of absence, and 5.9.3 asks it of "every answer under Terms that name keepers". Unchecked carries none and names no keeper.
2. **5.9.4's reach**: parameters out of form (a role named, `k` out of range, a key other than the two; for the majority, any parameters) make the Terms invalid, naming the need and the cMIP. The brief's line covers `named`; the extension is the session's (KN §11, F1).
3. **The default read per attempt**: 5.4.2(e)'s "among the acts of (a)" read as each attempt alone, as (a) gives them; no vector turns on the difference (default's text, D-2 and F3; §7, F-1).
4. **The mandate**: every "agent for a party" of draft 1 is re-expressed as a mandate agreement named as a party from the start, its member's act carrying `for` (5.5.2; the frame, §4, its stated cost quoted in KN §11, F5).
5. **Not put**: a closing pointer whose Terms are not complete is not put to the condition (5.4.4), and the vectors say `not_put` rather than an answer word.
6. **No attempt**: where nothing is given, the cMIP is not asked; the vectors say `no_attempt`, and "not dissolved, as shown" is the verifier's (5.4.3).
7. **All dissolving kinds' Statements as one attempt** (R4; KN §11, F3): (a) says "read together".
8. **MJ-08**: a known party who also fills a spot is counted once as a known party, and its filling is listed among the fillings no answer reaches (5.11.4).
9. **D5's translation** for k of n: `<k> of: party <p1>, party <p2>, …`, positions displayed from 1 (the frame, Appendix B).
10. **Rule ids**: kept where the rule survives; "moved beneath" where the rewrite's grammar does it; "struck" for the counter signature; R3's id kept with changed content, R9's id kept with changed word.
11. **The checker requires the F2 mark** on exactly the cases that count a pointer's assent for the default; a case that rests on the stand-in cannot pass unmarked.
12. **`beneath` is stated, not checked**: the verifier's order of two attempts (5.4.5) is written in each such case for the reader and printed by the checker, and no code of this session computes it.

## 7. Findings for the MOR lead, in the rewrite, named plainly

Nothing in MOR's repository is changed by this session. Each finding below is the session's; what is already in a lead's hands is said.

- **F-1. 5.4.2(e) and a closing pointer's assents (F2).** Already found: DubLaw's read, §5, F2; the MOR lead's note of 29 December, L1 ("Real", with a proposed wording). What this session adds: (e) says "among the acts of (a)" of all the attempts at once, while (a) gives them "each closing pointer one attempt, read alone" and 5.4.5 presumes two attempts that each meet the condition; a word in (e) saying whether every known party must sign **one** attempt would close it. The session reads one attempt (§6, item 3). Not a flaw that breaks a text; a wording to settle with F2.
- **F-2. 5.4.2(c) and signatures merely lacking.** (c) makes a cMIP's answer for acts that do not meet the condition **not valid**, "the agreement is not dissolved, as shown"; the default's (e) makes the same lack **not shown**, "never not valid: the missing act may exist" being draft 26's reason and the rewrite's "never not valid" keeping the word. A reader could hold that (c) means the acts given are of the wrong shape, and that a cMIP too should say not shown of a lack. The texts follow (c) as written and say so; the lean is as written, since "as shown" carries what may still come. Worth one line in (c) or (e) saying which.
- **F-3. 5.9.4 and a socket's parameters out of form.** 5.9.4 names a keeper, a record, a part of the words, and says the need "may depend on the socket's parameters"; whether parameters the cMIP declares out of form (a position naming no party; `k` above the count) are "what it needs" the Terms do not supply is not said. The texts read them so (invalid); the alternative leaves the Terms valid with a condition that can never be met. One clause would settle it.
- **F-4. 5.12.2's one signing compares fields 1, 2, 3, 9, 10, 11 and 12, and `for`.** Field 6 (`previous`) and field 8 (`relies_on`) are left out, rightly, since each signer's line is its own; a client that labels two acts "one signing" should show the differing reliances beside the label. For the header, not the core.
- **F-5. The frame, §4, stated cost, against the suite.** "A party that wants an agent is, from the start, a mandate: an agreement as a party, built by its cMIP." v38's 1.10 (an agent for the giver, as draft 1 reports it) and the templates with an agent need the mandate written into the parties when the Terms are made. A finding for the suite's next edition and for the templates, not for the core, which states the cost on purpose.
- **F-6. 5.9.3 and a pointer read at its own keepers.** "Every answer under Terms that name keepers names how many keepers it rests on, and which"; a closing pointer is read at the new Terms' keepers (5.4.4), so the answer under the old Terms rests on keepers the old Terms' A7 does not list. Not a flaw; a line for the header or the client.
- **F-7. v38 3.9am against 5.3.1** (draft 1's F3, unchanged): Terms whose only party is an agreement have no signer; the collective templates ("we use") need a member beside "we are". For the templates.
- **F-8. A leftover of kind 1 in Agreements §3.** The Statement's CDDL comment (the rewrite, line 1364: "content: never for kind 0, 1 or 3; optional for kind 2; as the kind says") and the list of invalid Statements (line 1387: "`content` with kind 0, 1 or 3") still name kind 1, which §3 says "is not written, and never reused" and 5.4.2(b) marks "Not written, and never reused". Harmless, since no act carries kind 1; a leftover of the counter signature's removal. The session looked for it in the two reads of 29 December (`reports/lead/notes/2026-12-29-mir-next-read.md`, `reports/dublaw/mir-next-read-2026-12-29.md`) and did not find it there; if a lead already holds it, this is a repeat.
- **For the gate** (`docs/lead/principles.md`): of F-1 to F-3 the session finds no line that answers them; the nearest, "The known parties are protected by their signatures, or the signature scheme they agreed to.", says whose signatures protect, not which act counts or which word is said of a lack. The lead decides whether any reaches him; the texts stand under the session's leans until then.

## 8. The F2 stand-in and what rests on it

`stand-ins.md`, section 1. The default's reading counts a known party's assent to the Terms of a new agreement whose closing pointer names this one as the party's "act of its own that names this agreement" (5.4.2(e)), as 5.5.1(c) says it counts "toward that agreement's ending"; read by the letter of (e) alone, the assent names the new Terms. 13 of the default's 31 cases rest on it (COUNTED): EK-01, EK-02, EK-03, EK-09, EK-10, EK-17, EK-21, EK-22, EK-25, EK-26, EK-27, EK-30, EK-31. The two cMIPs rest on nothing of it: they count a pointer's assents under 5.5.1(c) by their own rules. When his word comes through the MOR lead: if the text takes the lead's wording, the section goes and the cases stand; if another reading, every marked case is re-expected, and the checker's F2 requirement is what finds them.

## 9. Questions for DubLaw, with the session's lean

1. **Not valid or not shown for a cMIP's lacking signatures** (§5). Lean: not valid, by 5.4.2(c); keep R9's id.
2. **5.9.4 for `k`, for foreign keys, for the majority's non-null parameters** (§6, item 2). Lean: invalid, as the texts say; the alternative in each text's friction.
3. **The default read per attempt** (§6, item 3; §7, F-1). Lean: per attempt; ask the MOR lead with F2.
4. **MJ-08's filling in `fillings_not_reached`** (§6, item 8). Lean: list it; 5.11.4 reaches the filling, not the party.
5. **The qualifier on valid** (§6, item 1). Lean: keep; 5.9.3 asks it of every answer.
6. **EK-25 in the default's file** (the fourth film). Lean: yes; the question is the default's, and KN-06 keeps the third film's under the cMIP.
7. **Grouping all dissolving kinds' Statements as one attempt** (§6, item 7). Lean: (a)'s "read together"; a kind's cMIP that wants otherwise declares it.
8. **Unchecked carrying no keepers.** Lean: none; it rests on nothing yet.

## 10. Commands to rerun, with the output pasted

From the repository root, on this branch (COUNTED; each exit 0). "Applied" below is the checker's count of the cases in which a rule's logic ran; it is not a check of the core.

```
$ node tools/dublaw/wave-1/endings/the-default-ending-condition-read/check.mjs
The default ending condition, read: 31 cases from /home/user/Dubsar/reports/dublaw/wave-1/B/vectors/the-default-ending-condition-read.json
answers checked under: the default of 5.4.2(e), by default
pass EK-01: T2: valid, as shown (5.4.2(e)) [test-ana, test-ben, test-cy]
pass EK-02: T2: not shown, as shown (5.4.2(e)) [test-ana, test-ben]
pass EK-03: T2: not shown, as shown (5.4.2(e)) [test-ana, test-ben]
pass EK-04: statements: valid, as shown (5.4.2(e)) [test-ana, test-ben, test-cy]
pass EK-05: statements: valid, as shown (5.4.2(e)) [test-ana]; fillings not reached: test-dana
pass EK-06: statements: valid, as shown (5.4.2(e)) [agr-x, test-ben, test-cy]
pass EK-07: statements: not shown, as shown (5.4.2(e)) [test-ben, test-cy]
pass EK-08: T2: not shown, as shown (5.4.2(e)) [test-venue]
pass EK-09: T2: valid, as shown (5.4.2(e)) [agr-x, test-eve]
pass EK-10: T2: valid, as shown (5.4.2(e)) [test-ana, test-ben, test-cy]; T3: valid, as shown (5.4.2(e)) [test-ana, test-ben, test-cy]
     beneath (the verifier's, not checked): Neither attempt is shown after the other: a fork of the dissolution (5.4.5, 5.7.2); the agreement is not dissolved (5.7.3).
pass EK-11: statements: not shown, as shown (5.4.2(e)) [test-ana]
pass EK-12: statements: not shown, as shown (5.4.2(e)) [test-ana] rests on 1 keeper(s)
pass EK-13: not the default's
pass EK-14: not the default's
pass EK-17: T2: valid, as shown (5.4.2(e)) [agr-m, test-ana]
pass EK-18: statements: unchecked (the frame, §5) []
pass EK-19: statements: valid, as shown (5.4.2(e)) [test-ana, test-ben]
pass EK-20: statements: valid, as shown (5.4.2(e)) [test-ana, test-ben]
     beneath (the verifier's, not checked): n-ben is shown after e-ana and e-ben, acts enough for the condition: the fork is of what came after (5.7.3).
pass EK-21: T2: valid, as shown (5.4.2(e)) [test-ana, test-ben]; T3: valid, as shown (5.4.2(e)) [test-ana, test-ben]
     beneath (the verifier's, not checked): Whether T3 is shown after T2 rests on act-not-held: unchecked (5.8.3); no dissolution stands.
pass EK-22: T2: valid, as shown (5.4.2(e)) [test-ana, test-ben]; T3: valid, as shown (5.4.2(e)) [test-ana, test-ben]
     beneath (the verifier's, not checked): T3 meets the condition only when signatures shown after T2's acts are counted: T3 is shown after T2 (5.4.5); T2 dissolves the agreement, T3 counts for nothing.
pass EK-23: statements: not shown, as shown (5.4.2(e)) [test-ana]
pass EK-24: T2: not put (5.4.4)
pass EK-25: T2: not shown, as shown (5.4.2(e)) [test-ana, test-ben]
pass EK-26: T2: not shown, as shown (5.4.2(e)) [test-ana, test-ben]
pass EK-27: T2: valid, as shown (5.4.2(e)) [agr-x, test-ana]
pass EK-28: statements: not shown, as shown (5.4.2(e)) [test-ana]
pass EK-29: statements: valid, as shown (5.4.2(e)) [agr-x, test-ana]
pass EK-30: T2: valid, as shown (5.4.2(e)) [test-ana, test-ben]
pass EK-31: T2: valid, as anchored (5.4.2(e)) [test-ana, test-ben]; T3: not shown, as anchored (5.4.2(e)) [test-ana]
     beneath (the verifier's, not checked): Attempts are ordered by the record (5.4.5): T2, anchored and met, dissolves the agreement, as anchored.
pass EK-32: statements: valid, as shown (5.4.2(e)) [test-ana, test-ben] rests on 2 keeper(s)
pass EK-33: no attempt given
struck cases absent, as draft 2 says: EK-15, EK-16

passed 31, failed 0, total 31
answer words (per attempt): valid 19, not shown 11, not the default's 2, unchecked 1, not put 1, no attempt 1
rules applied (cases): 5.11.4 1, 5.12.2 9, 5.3.2 1, 5.4.2(a) 6, 5.4.2(e) not shown 11, 5.4.2(e) valid 16, 5.4.4 1, 5.5.1(b) 4, 5.5.1(c) 14, 5.9.3 2, 5.9.5 1, F2 13, not the default's 2, unchecked 1
$ echo $?
0
```

```
$ node tools/dublaw/wave-1/endings/ending-k-of-n-named/check.mjs
Ending by k of n named parties, draft 2: 43 cases from /home/user/Dubsar/reports/dublaw/wave-1/B/vectors/ending-k-of-n-named.json
answers checked under: ending-k-of-n-named
pass KN-01: T2: valid, as shown (KN-R7) [test-ana, test-ben] rests on 1 keeper(s)
pass KN-02: T3: not valid, as shown (KN-R10) [test-ana]
pass KN-03: T3: not put (5.4.4)
pass KN-04: T2: valid, as shown (KN-R7) [test-ana, test-ben] rests on 1 keeper(s)
     beneath (the verifier's, not checked): Every act of the deal that would have been fetched from test-keeper-1 is unchecked, the copies held shown as evidence (5.9.2); the pointer rests on the new Terms' keeper alone.
pass KN-05: no attempt given
pass KN-06: T2: valid, as shown (KN-R7) [test-ana, test-ben]
pass KN-08: T2: valid, as shown (KN-R7) [agr-m, test-ana]
pass KN-09: statements: not valid, as shown (KN-R9) [test-ana]
pass KN-10: statements: valid, as shown (KN-R7) [test-ana, test-cy]
pass KN-11: no attempt given
pass KN-12: statements: unchecked (KN-R11) []
pass KN-13: statements: not valid, as shown (KN-R9) [test-ana]; fillings not reached: test-dana
pass KN-14: statements: not valid, as shown (KN-R9) [test-ana]
pass KN-15: statements: not valid, as shown (KN-R9) [test-ana] rests on 1 keeper(s)
pass KN-16: statements: unchecked (KN-R11) [test-ana]
pass KN-17: statements: not valid, as shown (KN-R9) [test-ana]
     beneath (the verifier's, not checked): The fork is not shown after acts enough for the condition: the agreement is not shown as dissolved (5.7.3).
pass KN-18: statements: valid, as shown (KN-R7) [test-ana, test-ben]
     beneath (the verifier's, not checked): n-ben is shown after e-ana and e-ben (5.8.3), acts enough for the condition: what they decided stands, and the fork is of what came after (5.7.3).
pass KN-22: T2: valid, as shown (KN-R7) [test-ana, test-ben]; T3: valid, as shown (KN-R7) [test-ben, test-cy]
     beneath (the verifier's, not checked): Neither attempt is shown after the other, no knot running between them (5.8.3): a fork of the dissolution (5.4.5, 5.7.2); the agreement is not dissolved (5.7.3). Ben's two assents are in two agreements: no fork of his line (5.6.1).
pass KN-23: T2: valid, as shown (KN-R7) [test-ana, test-ben]; T3: valid, as shown (KN-R7) [test-ben, test-cy]
     beneath (the verifier's, not checked): T3 meets the condition only when signatures shown after T2's acts are counted (T3 and a-ben-T3 both name them): T3 is shown after T2 (5.4.5); T2 dissolves the deal, and T3 counts for nothing.
pass KN-24: T2: valid, as shown (KN-R7) [test-ana, test-ben]; T3: valid, as shown (KN-R7) [test-ben, test-cy]
     beneath (the verifier's, not checked): Whether T3 is shown after T2 rests on act-not-held: unchecked (5.8.3); no dissolution stands.
pass KN-25: T2: valid, as shown (KN-R7) [agr-x, test-ana]
pass KN-26: T2: not valid, as shown (KN-R9) [test-ana]
pass KN-27: T2: valid, as shown (KN-R7) [agr-x, test-ana]
pass KN-28: T2: unchecked (KN-R11) [test-ana]
pass KN-29: T2: valid, as shown (KN-R7) [test-venue]
pass KN-30: Terms invalid (5.9.4: position 2 of named is a role, not a party named as a signer or as an agreement)
pass KN-31: Terms invalid (5.9.4: k = 4 is not between 1 and 3, the number of positions named)
pass KN-32: unchecked (5.4.2(g))
pass KN-33: T2: valid, as shown (KN-R7) [test-ana, test-ben]; T3: valid, as shown (KN-R7) [test-ana, test-cy]
     beneath (the verifier's, not checked): Neither shown after the other: a fork of the dissolution (5.4.5, 5.7.2); not dissolved.
pass KN-34: T2: not valid, as shown (KN-R10) [test-ana]
pass KN-35: statements: valid, as shown (KN-R7) [test-cy]
pass KN-36: T2: valid, as shown (KN-R7) [test-ana, test-ben]; fillings not reached: test-dana
pass KN-37: T2: valid, as shown (KN-R7) [test-ana, test-ben, test-cy]
pass KN-38: T2: valid, as shown (KN-R7) [test-ana, test-ben]
pass KN-39: statements: not valid, as shown (KN-R9) [test-ana]
pass KN-40: statements: valid, as shown (KN-R7) [agr-x, test-ana]
pass KN-41: statements: not valid, as shown (KN-R9) [test-ana]
pass KN-42: statements: valid, as shown (KN-R7) [agr-x, test-ana]
pass KN-43: statements: valid, as shown (KN-R7) [agr-x, test-ana]
pass KN-44: T2: valid, as anchored (KN-R7) [test-ana, test-ben]; T3: not valid, as anchored (KN-R9) [test-cy]
     beneath (the verifier's, not checked): Where the Terms name a record, attempts are ordered by the record (5.4.5): T2 is the one anchored and met; it dissolves the deal, as anchored.
pass KN-45: statements: valid, as shown (KN-R7) [test-ana, test-cy] rests on 2 keeper(s)
pass KN-46: statements: not valid, as shown (KN-R9) [test-ana] rests on 2 keeper(s)
pass KN-47: Terms invalid (5.9.4: a key other than named and k)
struck cases absent, as draft 2 says: KN-19, KN-20, KN-21

passed 43, failed 0, total 43
answer words (per attempt): valid 26, not valid 12, not put 1, no attempt 2, unchecked 4, invalid 3
rules applied (cases): 5.11.4 2, 5.12.2 10, 5.4.2(a) 8, 5.4.2(g) 1, 5.4.4 2, 5.5.1(b) 4, 5.5.1(c) 19, 5.9.3 6, 5.9.4 3, 5.9.5 1, KN-R1 1, KN-R10 2, KN-R11 3, KN-R12 2, KN-R2 36, KN-R3 3, KN-R4 6, KN-R5 11, KN-R6 5, KN-R7 22, KN-R8 5, KN-R9 10, unchecked 3
shared rules (R4 to R6, R8, R11, R12) identical in the two texts: 6 lines
$ echo $?
0
```

```
$ node tools/dublaw/wave-1/endings/ending-majority-known-parties/check.mjs
Ending by a majority of the known parties, draft 2: 29 cases from /home/user/Dubsar/reports/dublaw/wave-1/B/vectors/ending-majority-known-parties.json
answers checked under: ending-majority-known-parties
pass MJ-01: T2: valid, as shown (MJ-R7) [test-ana, test-ben]
pass MJ-02: T2: not valid, as shown (MJ-R9) [test-ana, test-ben]
pass MJ-03: T2: valid, as shown (MJ-R7) [test-ana, test-ben, test-cy]
pass MJ-04: T2: not valid, as shown (MJ-R10) [test-ana, test-ben]
pass MJ-05: statements: valid, as shown (MJ-R7) [test-ana]; fillings not reached: test-dana
pass MJ-06: statements: not valid, as shown (MJ-R9) [test-ana]
pass MJ-07: statements: not valid, as shown (MJ-R9) [test-ana]; fillings not reached: test-dana
pass MJ-08: statements: valid, as shown (MJ-R7) [test-ana, test-ben]; fillings not reached: test-ben
pass MJ-09: T2: valid, as shown (MJ-R7) [test-ben, test-venue]
pass MJ-10: T2: valid, as shown (MJ-R7) [test-ana, test-ben]; T3: valid, as shown (MJ-R7) [test-ben, test-cy]
     beneath (the verifier's, not checked): Neither shown after the other: a fork of the dissolution (5.4.5, 5.7.2); the agreement is not dissolved (5.7.3).
pass MJ-11: T2: valid, as shown (MJ-R7) [test-ana, test-ben]; T3: valid, as shown (MJ-R7) [test-ben, test-cy]
     beneath (the verifier's, not checked): T3 meets the condition only when signatures shown after T2's acts are counted: T3 is shown after T2 (5.4.5); T2 dissolves the agreement, T3 counts for nothing.
pass MJ-12: statements: not valid, as shown (MJ-R9) [test-ana]
pass MJ-13: statements: not valid, as shown (MJ-R9) [test-ana] rests on 1 keeper(s)
pass MJ-14: statements: unchecked (MJ-R11) []
pass MJ-15: Terms invalid (5.9.4: params is not null: this cMIP takes no parameters)
pass MJ-16: unchecked (5.4.2(g))
pass MJ-18: T2: valid, as shown (MJ-R7) [agr-m, test-ana]
pass MJ-19: statements: unchecked (MJ-R11) [test-ana]
pass MJ-20: statements: not valid, as shown (MJ-R9) [test-ana]
pass MJ-21: statements: valid, as shown (MJ-R7) [test-ana, test-ben]
     beneath (the verifier's, not checked): n-ben is shown after e-ana and e-ben, acts enough for the condition: the fork is of what came after (5.7.3).
pass MJ-22: statements: valid, as shown (MJ-R7) [agr-x, test-ana]
pass MJ-23: T2: valid, as shown (MJ-R7) [test-ana, test-ben]
pass MJ-24: statements: not valid, as shown (MJ-R9) [test-ana]
pass MJ-25: statements: not valid, as shown (MJ-R9) [test-ana]
pass MJ-26: statements: valid, as shown (MJ-R7) [agr-x, test-ana]
pass MJ-27: statements: valid, as shown (MJ-R7) [agr-x, test-ana]
pass MJ-28: T2: valid, as anchored (MJ-R7) [test-ana, test-ben]; T3: not valid, as anchored (MJ-R9) [test-cy]
     beneath (the verifier's, not checked): Attempts are ordered by the record (5.4.5): T2, anchored and met, dissolves the agreement, as anchored.
pass MJ-29: statements: valid, as shown (MJ-R7) [test-ana, test-cy] rests on 2 keeper(s)
pass MJ-30: statements: not valid, as shown (MJ-R9) [test-ana] rests on 2 keeper(s)
struck cases absent, as draft 2 says: MJ-17

passed 29, failed 0, total 29
answer words (per attempt): valid 17, not valid 11, unchecked 3, invalid 1
rules applied (cases): 5.11.4 3, 5.12.2 6, 5.3.2 1, 5.4.2(a) 6, 5.4.2(g) 1, 5.5.1(b) 3, 5.5.1(c) 10, 5.9.3 3, 5.9.4 1, 5.9.5 1, MJ-R1 1, MJ-R10 1, MJ-R11 2, MJ-R12 3, MJ-R2 27, MJ-R3 1, MJ-R4 3, MJ-R5 6, MJ-R6 5, MJ-R7 15, MJ-R8 3, MJ-R9 10, unchecked 2
shared rules (R4 to R6, R8, R11, R12) identical in the two texts: 6 lines
$ echo $?
0
```

## 11. Before the push

The whole diff was read for a private key, signing words or a key file (none: test names only, `stand-ins.md`, section 3), for an onion address, a raw server address or a port of a running service (none), for anything from the hosts' folders or the round's research copy (none), and for any personal name of the author (none: "Nobody, allegedly" throughout). Regtest or signet only, no real money: the vectors carry no money at all. The commit is authored "Nobody, allegedly" <nobody@invalid>. The pull request is a draft and is not merged by this session: the Dubsar Suite lead merges, after DubLaw's rerun and read.

**The branch.** The brief named `claude/dublaw-w1-b-endings`. When this session pushed, that branch already carried another run of the same brief (commit `c17ea7c`, draft pull request #96), with the same file names and different content (its stand-ins as a folder of four files, its vectors 32, 43 and 30 cases); a merge would have been add/add conflicts in every file, and nothing of either run is force-pushed or rewritten. This run is therefore on the session's own branch, `claude/beautiful-clarke-vxia3f`, as a second draft pull request beside #96, for DubLaw and the lead to compare; the two runs were not read against each other here.

## 12. Licence

This report and the texts: CC BY 4.0 (`README.md`, `LICENSE-DOCS`). The checker: MIT or Apache 2.0, at your choice (`README.md`; `LICENSE-MIT`, `LICENSE-APACHE`). Author: Nobody, allegedly.
