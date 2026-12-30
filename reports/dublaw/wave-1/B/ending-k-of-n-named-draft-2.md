# Ending by k of n named parties, draft 2

*Built on the MIR's rewrite (MOR 1fd7fd55, docs/mir/next/MIR.md, sha256 1e887822…), a draft, not a frozen core. Checked by DubLaw on 29 December 2026 against the rewrite at MOR main f9875d9f (sha256 b863dcd44e0caad240139f3459d5739c9e9fd5dcc69c0e406f1e174a38371a82): the ten lines edited on his word that evening (MOR's `docs/mir/next/decided-edits.md`, 29 December) leave every line number this text cites in place (ten lines, each changed in place: 564, 1149, 1364, 1387, 1439, 1505, 1526, 1540, 1705, 1728); of the rules this text cites, the edits touch four: 5.4.2(e), placed below; 5.9.5's added sentence on the carrier of an anchoring; 5.11.5's and 5.13.1's wordings, which change no answer in this text (the stranger's read, item 7; DubLaw, 30 December).*

*DubLaw, wave 1, session B, 29 December 2026. Draft 2 of `ending-k-of-n-named` (wave four, session B, draft 1, at `reports/dublaw/wave-4/B/`), brought onto the MIR's rewrite. Author: Nobody, allegedly. A proposal: every choice marked INFERRED is the session's and decides nothing. Ground: the rewrite at MOR main `1fd7fd55` (`docs/mir/next/MIR.md`, SHA-256 `1e88782223d10abd959672de3a66c630c82c47b8a02e897257577105aaa6f2dd`, computed by the session and checked against `PINS.md`; not pinned, so this text names it); MOR's `docs/lead/principles.md`, `docs/lead/what-stands-now.md`, `docs/lead/removed-from-the-core.md` and `docs/decisions.md` at MOR main `d804da78`; Dubsar's `docs/dubs/common.md`, `docs/dubs/cmip-form.md` (its thirteen parts, below; where it names draft 26's §6, §3.6 and §4, read the rewrite's Agreements §5, the frame's §5 and Agreements §3), `PINS.md` and `docs/plan.md` at Dubsar main `7178501`. Marks: TRACED (to a rule, a line, a step or an act), COUNTED (by the checker, rerunnable), INFERRED (the session's).*

> **WARNING.** **"Agreements is not to be used bare."** (the rewrite, Agreements, its opening line: "What an agreement does is always a cMIP's answer.")
>
> His words (MOR's ledger, `docs/decisions.md` at `d804da78`, lines 566 and 573): **"This version of agreements is not to be used bare. Big warning needs to be placed on it."** and **"If agreements it’s always a cMIP"**
>
> This cMIP is itself a draft, written on a draft. Nothing here is a rule of the core.

**The wish** (10 December 2026, 16:59, MOR's ledger): "We’re working towards a final draft."

**His words this session works under** (quoted exactly, as the session prompt relays them): 29 December, 17:18: "The current text is at docs/mir/next/MIR.md on the MOR repo. You and the dubs should give it a read in relation to your roadmap"; 17:25: "Dubsar now has center stage, MOR codemeister has a little session, but it won’t change the text."; 17:28: "Last round of building was instrumental in finding gaps and issues in the core. This will be more of that, all while getting ready for release." On the counter signature (28 December; the ledger, line 348): "Drop it. Signing a contract cannot be back tracked only the contract clauses can free the signer from any pending obligations". On the ending condition against his line of 28 November, 15:31 (29 November; the ledger, line 723): "It’s B. Everybody agreed to the condition so it’s fine". On a spot's conditions (29 November; the ledger, line 727): "Whatever the unknown party spot sets up as conditions are accepted when signing for it".

**What this cMIP is for, in one sentence.** The stated cost under the default (5.4.2: "under the default, one known party gone for good, its signing key lost with no rotation to come, means the agreement can never be dissolved") is what this cMIP exists to avoid (KN-38); what it cannot avoid: fewer than `k` of the named parties left able to sign, and then no attempt can ever meet it (KN-39).

## 1. The task it plugs into

- **Task**: 21, Ending condition (Agreements, §5, the task table; the frame, §6, the one numbering). TRACED.
- **Socket**: the Terms field `condition`, key 13 (Agreements, §3): `[cmip, params]`, "exactly two items; cmip: a fingerprint (rule 5.1.1)". One cMIP, one task, one socket.
- **Its one question** (task 21's row): *"Do these acts meet the ending condition?"*
- It fills v38's `stand-in: ending by two of three signatures` with `k = 2` and three parties named (v38 at `c894ab4c`, section 1, step 10), as draft 1 did. TRACED.

## 2. Parameters

The socket's `params` are read by this cMIP alone ("what the spot asks being that cMIP's parameters" is said of task 22; of every socket, the frame, §6: "A socket MUST name at most one cMIP, with the parameters that cMIP takes"). PROPOSAL, unchanged from draft 1 in substance:

| Parameter | Type | Meaning |
|---|---|---|
| `named` | a list of one or more positions in the Terms' `parties`, each an unsigned integer counting from 0, as the bytes count `authors` (Agreements, §3) | the parties whose signatures count: each a party named **as a signer** (`[0, hash]`) or **as an agreement** (`[2, root]`), never one named by role (`[1, map]`, 5.3.2); no position twice |
| `k` | an unsigned integer, `1 ≤ k ≤` the number of positions in `named` | how many of the named parties must sign one attempt |

`params` is a map of exactly these two keys. Anything else is **out of form**: a need the Terms do not supply (KN-R3; 5.9.4). The header displays positions counted from 1 (the frame, Appendix B; A1); the bytes count from 0: draft 1's H2, answered by the frame.

## 3. Accepts and produces

As task 21's row, TRACED. It **accepts** "the Terms that name it, and the acts that would dissolve the agreement, with the signatures counted on them (rule 5.4.2(a)); the record the Terms name, through task 11; it may ask whether another agreement's ending condition is met, or whether it is dissolved". It **produces** "valid or not valid, with its ground: an act, or what it read from the record, as anchored; which acts meet it and whose signatures they need is part of that one answer (rule 5.4.2(d))".

**What more it needs, named** (INFERRED): the answers other sockets give, each taken as given and never computed by this cMIP: the completion of the Terms carrying a pointer (task 19; 5.4.4); the kind's cMIP's word on whether a Statement of its kind would dissolve the agreement (task 23); the power's cMIP's word on an act made for a party that is an agreement (task 20; 5.12.2); whether each act is at the keepers (task 24; 5.9.2, 5.9.3); whether each act is anchored, where the Terms name a record (task 11; 5.9.5); and, for a party named as an agreement, that agreement's own Terms (5.12.2). Its ground is always acts and who signed them; it reads nothing from a record but the anchoring task's answer.

## 4. What it declares it needs

Its specification act (Development, §3, type 0; `stand-ins.md`, "The spec hash" for its name), TRACED to the field table:

| Field | Value | Why |
|---|---|---|
| 0, kind | `0`, a cMIP | it fills a task |
| 2, tasks | `[21]` | the one task it fills; "a cMIP fills only the tasks it declares" (Development, rule 8) |
| 3, types | absent | it defines no act type |
| 4, dependencies | MAY name the Agreements chapter by its fingerprint, `AGREEMENTS` | "for discovery; each entry is its creator's own claim" (rule 15) |
| 9, text | the Text act of this text | required of every specification |
| 14, needs | **absent: none** | "the fields that an act naming this cMIP in a socket must carry for it, in every case": it needs no keeper (`keeper`, key 8) and no record (`anchoring`, key 9); Terms that name it are never invalid under 5.9.4 for lacking one. Where the Terms name keepers or a record, it reads them as the grammar does (R6, beneath) |

**Needs that depend on the parameters** (5.9.4: "the need may depend on the socket's parameters"; Development, §6: "not in field 14; whether the act supplies it is read where the socket is"): every position in `named` is a position of `parties` that names a known party, a signer or an agreement, no position twice; `k` is between 1 and the number of positions named; `params` holds these two keys and no other. Where the Terms do not supply it, "the Terms are invalid, naming the need and the cMIP" (5.9.4; KN-R3).

## 5. The rules a verifier applies under it

Every answer names this cMIP, `ending-k-of-n-named` (a working name until its specification act is signed: `stand-ins.md`, "The spec hash"), as what it was checked under: "In Agreements, valid is always given under the cMIPs the agreement names, and the answer names them" (the frame, §5); not valid "MUST name the condition's cMIP" (5.4.2(c)).

### Beneath: the grammar's, before and after this cMIP is asked

TRACED. These lines are the verifier's under the rewrite, not this cMIP's: draft 1 wrote them as rules of the cMIP, and the rewrite now writes each in the core. They are kept here with their draft 1 ids, marked "moved beneath", so that a reader of draft 1 finds where each went; this cMIP adds nothing to them and relaxes none (the frame, §6). They are the same words, this cMIP's name and prefix apart, in `ending-k-of-n-named` and `ending-majority-known-parties`, so that no two readers count them two ways (checked by `diff` in the report).

- **KN-R4, moved beneath (5.4.2(a), 5.4.4). Which acts are an attempt.** What the condition is given: "the Statements within the agreement whose kind's cMIP declares that they would dissolve it (task 23), read together, and the Terms of another agreement whose `closing_pointer` names this agreement's root, with the assents to those Terms (rule 5.4.4), each closing pointer one attempt, read alone; each with the signatures counted on it" (5.4.2(a)). A pointer is put once its Terms are complete: "The pointer counts once the new Terms are complete (rule 5.3.1)" (5.4.4; the completion's answer, task 19, taken as given); until then it is not put, and "the pointer is shown, and the named agreement stays not dissolved as shown". A Statement of a kind whose cMIP answers that it would not dissolve the agreement is no attempt; where that cMIP is not held, whether it would is unchecked (task 23). Signatures on two attempts never add up. This cMIP defines no Statement kind: "which kinds do is the kinds' cMIPs' and the condition's" (5.4.2(a)); it counts every kind whose cMIP declares it would dissolve the agreement alike (`stand-ins.md`, "The dissolving kinds").
- **KN-R5, moved beneath (5.5.1, 5.12.2, 5.5.3). In whose name a signature counts.** An act carrying no `for` counts in its signer's name (5.5.1(a)); the Terms carrying a pointer and the assents to them count "in the signer's name as that party's act toward that agreement's ending, and as nothing else, with no power asked" (5.5.1(c)). An act carrying `for` counts in that agreement's name and never in its signer's own (5.5.1(b); 5.5.2): where the agreement's Terms give a power of the act's sort (`assent` for a pointer's assent, the kind's cMIP for a Statement), as the power's cMIP answers (task 20), valid, not valid or ended (5.5.3); where they give none, "by every one of its signers: one act by each party x's Terms name as a signer, each carrying `for` naming x", one signing "where their payloads hold the same bytes at fields 1, 2, 3, 9, 10, 11 and 12 and their `for` is the same, and not otherwise"; "Until every one is held, x is not shown as having signed" (5.12.2). An act made for a dissolved agreement counts only where made before the dissolution (5.5.3): after it, not valid; with no order shown, not shown. The agreement's Terms not held: unchecked (5.12.2). `for` names an agreement and never a signer (the frame, §4; 5.5.2: "No one acts in a person's name"): draft 1's "agent" is a mandate, an agreement as a party. On a pointer, a signature counts only in the name of a party the pointer's own Terms name as a signer or an agreement, "never a filling" (5.4.4).
- **KN-R6, moved beneath (5.4.2(a), 5.9.2, 5.6.2, 5.7.3, 5.11.4). What is left out, and what is never counted.** The verifier leaves out, and "says which it left out, and why" (5.4.2(a)): (a) an act not at the keepers the Terms name (5.9.2): "not shown at the keepers" where at none, "not valid at the keepers" where at some but not enough (5.9.3), a pointer's acts at their own Terms' keepers (5.4.4); (b) an act of a forked line whose fork is not resolved (5.6.2; resolved by a resolve of the line naming every tip and the one that continues, 5.7.4), save that "a fork of a signer's line made after the acts that meet the agreement's ending condition does not reach back" (5.7.3); (c) an act not anchored where the Terms name a record (5.9.5). Never counted: a filling's holder, as such (5.4.4, "never a filling"; 5.11.4, "The holder has no say in the dissolution"); one who is no known party (5.3.2). **(d) struck (the counter signature; his word of 28 December):** draft 1's "an assent cancelled by a counter signature (5.4.5)" and its "a pointer whose completion is in a fork with a counter signature" are gone with the counter signature: "An assent is never taken back by its signer" (5.3.2); kind 1 and sort 1 are "not written, and never reused" (§3).
- **KN-R8, moved beneath (5.4.5, 5.7.2, 5.8.3). Two attempts.** Which of two attempts that each meet the condition is first is the verifier's: "Where the Terms name a record, an act that would dissolve the agreement counts only once anchored to it (rule 5.9.5), and two such acts are ordered by the record: the one anchored first dissolves, and the other, shown, counts for nothing; they are no fork … Where the Terms name no record, two such attempts are ordered by knots alone (rule 5.8.3): one, B, is shown after the other, A, where B meets the ending condition only when signatures shown after A's acts are counted, and does not meet it without them; then A dissolves, and B counts for nothing. Where each is so shown after the other, or neither is, they are a fork (rule 5.7.2), and the agreement is not dissolved. Where the order rests on an act the verifier does not hold, it is unchecked (rule 5.8.3)" (5.4.5). This cMIP answers of each attempt alone and never of their order; a fork of the dissolution "is resolved only through such a power" of sort `resolves` (5.7.4). The third kind of fork, of a line of another layer made for the agreement, a payee pointer line among them (5.7.2; Money, rule 4), touches no ending. Draft 1's F6 (which acts of a later ending must be shown after) is answered by 5.4.5's words.
- **KN-R12, moved beneath (5.11.4, 5.4.3). No answer reaches a filling.** "a verifier MUST NOT read any ending condition's answer as reaching a filling" (5.11.4); whether the agreement is dissolved waits on every obligation, "obligations to and from fillings among them" (5.4.3); "the ending condition met is not yet dissolved" (5.4.2).

### This cMIP's own rules

- **KN-R1. Who is counted.** A verifier MUST count only the parties at the positions `named`: each a signer, or an agreement by its root. A signature in any other name (a known party not named, one who is no party, a filling's holder) MUST NOT be counted. A known party who also fills a spot is counted once, as a known party (5.3.2). Unchanged from draft 1 but for the rule's number.
- **KN-R2. How many.** An attempt meets the condition where at least `k` distinct named parties have a signature counted on it (R5 and R6, beneath). Each party counts once per attempt, however many of its acts are on it. Unchanged.
- **KN-R3. Parameters out of form.** Where `params` is not as §2 says (a position out of range, naming a role, or named twice; `k` outside `1..n`; another key, or a missing one), the Terms do not supply what this cMIP needs: "the Terms are invalid, naming the need and the cMIP" (5.9.4), the verifier's answer at the socket, before any attempt is put to this cMIP. Where the verifier does not hold this cMIP's declaration, the question is unchecked (5.9.4; KN-R11). **Changed from draft 1**, which answered not valid for every ending with the ground "parameters out of form" and asked, in its F2, whether the core would add a case: 5.9.4 is that case. INFERRED (the session's reading, §11, F2).
- **KN-R7. Valid.** Where an attempt is met (KN-R2), a verifier MUST answer **valid**, naming this cMIP, with its ground: the acts of the attempt and who signed them, and which signatures the attempt needed, since "which acts meet it, and whose signatures they need, is part of that one answer, the cMIP's and not the verifier's" (5.4.2(d)); **as anchored** where the Terms name a record, else with no qualifier. **Changed from draft 1**: its "and no other ending competes with it" is struck: which attempt is first is the verifier's (R8, beneath; 5.4.5); and its "as shown (naming the keepers it rests on)" moves to the verifier's answers beside (5.9.3), valid being no answer of absence (the frame, §5).
- **KN-R9. Not valid.** Where an attempt is not met by the signatures counted on it, "a verifier MUST answer not valid, with the cMIP's ground, and MUST name the condition's cMIP; the agreement is not dissolved, as shown" (5.4.2(c)). The ground: how many of the named parties have a signature counted, how many more it needs, what the verifier left out and why (R6, beneath). **Changed from draft 1** (its KN-R9 was "Not shown … and MUST NOT answer not valid: the missing act may exist"): under the rewrite the condition's cMIP produces "valid or not valid" (task 21) and the "never not valid" is the default's alone (5.4.2(e)). This cMIP never answers **not shown**: that is the verifier's word for an absence beside (a pointer's Terms not complete, 5.4.4; an act not shown at the keepers, 5.9.3; Terms not yet anchored, 5.9.5) and the default's word. Whether a later assent may still meet the condition is said in the ground, never in the word.
- **KN-R10. The ground where the bytes rule it out.** Where the Terms carrying a pointer name, as signers or agreements, fewer than `k` of the parties named, the ground of KN-R9's not valid says so: no later assent to those Terms can meet it, since no act not held can add a name to them. **Changed from draft 1**: no longer a separate answer with its own word; both cases are not valid under 5.4.2(c), and draft 1's F3 ("two honest builders differ") is answered by the rule: not valid is the cMIP's word for every unmet attempt, and the default's not shown is the default's.
- **KN-R11. Unchecked.** Where a count needs something the verifier lacks (a kind's cMIP, task 23; a power's answer, task 20; a party agreement's Terms, 5.12.2; a keeper it could not reach, 5.9.2; the completion of a pointer's Terms, task 19; an act on the way of an order, 5.8.3) and the signatures counted without it do not settle the answer, a verifier MUST answer **unchecked**, saying what it lacks (the frame, §5: "Unchecked is never a yes and never a no"). Where the verifier lacks this cMIP itself: unchecked (5.4.2(g)); where it lacks this cMIP's declaration and the parameters are in question: unchecked (5.9.4). The same words in both cMIPs of this session.

**Which acts it counts, in short**: assents to complete Terms that carry a closing pointer naming this agreement, with the Terms act as its signer's own (5.4.4, 5.5.1(c)), each pointer alone; and the Statements within the agreement of a kind whose cMIP declares it would dissolve the agreement (task 23), together; each signature counted once, in the name 5.5.1 and 5.12.2 give it; at least `k` of the parties `named`.

**Answer words it gives** (the frame, §5): **valid** and **not valid**, each with its ground, naming this cMIP; **as anchored** where the Terms name a record. **unchecked** is the verifier's where it lacks what the count needs (KN-R11), and the Terms' **invalid** under KN-R3 is the verifier's at the socket (5.9.4). It never gives **not shown** (the default's and the verifier's), **fork** (the verifier's, of two attempts, 5.7.2), **shown**, **disputed**, **per anchoring**, **dissolved** or **not dissolved** (5.4.3's). "not dissolved, as shown", beside not valid, is the verifier's (5.4.2(c)). COUNTED: each word this cMIP gives is expected by at least one vector.

## 6. What it never does

The frame, §6, "What no cMIP may break", each item quoted and how this cMIP leaves it whole; then Agreements' own guarantees beside them. TRACED.

| The frame's guarantee | How this cMIP leaves it whole |
|---|---|
| "the shape of an act and the act id" | it reads acts as the verifier holds them and makes none |
| "one signer and its signature" | it counts a signature only in the name 5.5.1 and 5.12.2 give it, and never an act for another in its signer's own name (5.5.2) |
| "held, or not held" | an act not held decides nothing: where a count needs one, unchecked (KN-R11) |
| "the reading of knots and of a fork" | it reads no order itself: which attempt is first is the verifier's (5.4.5); a forked line is left out by the verifier, a resolve read by 5.7.4 (KN-R6, KN-R8, beneath) |
| "the closed list of answers and their grounds, and how they are given" | it answers valid or not valid, with its ground, naming itself; it gives no word of its own, and no word in a header |
| "a cMIP counts only for the tasks it declares" | field 2 of its specification act declares task 21 and nothing else (§4) |
| "a record of status or of money counts only with something the one it benefits could not have produced alone" | it counts signatures only; it reads no record of status or of money |
| "a protection over a party changes only with that party's signature" | a known party is bound by the condition it signed (5.3.2; his word of 28 November, 08:58: "The known parties are protected by their signatures, or the signature scheme they agreed to."); a party that did not sign an attempt is bound by it only through the condition in its own Terms, which it signed |
| "no cMIP answers over a dispute without naming it, and what is disputed is shown disputed until it is settled" | it answers over no dispute: a disputed act (5.7.7) is the verifier's to name, and the answer that rests on it disputed |
| "the direction between the layers" | it reads nothing of Identity, Money or Envelopes but what Agreements hands it through the acts and the sockets |

Agreements' own, beside them: nothing is replaced (5.4.1); no dissolving with an obligation not met (5.4.3: its valid is "the ending condition met", not yet dissolved); the pointer carries nothing forward (5.4.4); a filling is never counted and never reached (5.4.4, 5.11.4; his word of 29 November: "Whatever the unknown party spot sets up as conditions are accepted when signing for it"); the competition between attempts is the verifier's (5.4.5); an assent is never taken back (5.3.2). It rests on nothing that left the core (MOR's `docs/lead/removed-from-the-core.md` at `d804da78`): no counter signature, no clock, no `under`, no report block, no keeper's order, no witness act.

## 7. The header lines a client shows for it

TRACED to Agreements, §8, and Development, §8, and the frame, Appendix B.

- **A3 `ending`**: `conditions exist under` and this cMIP's `mspec`. "Never what the conditions are." Valid or not valid, with its ground, are the verifier's answers, which "a client MAY display beside the line in those words and never writes in a header".
- **D1 `cmip`**: `mspec in condition`. **D3 `tasks`**: `Agreements, Ending condition`. **D5 `parameters`**: `as` this cMIP's `mspec` `reads them:` and the translation this cMIP's own specification gives, which is this (INFERRED; Development, §6: "The form in which a specification gives the translation of its parameters (D5): not given"): `k` `of` and the parties at the positions `named`, each written as A1 writes it, `party` and its position counted from 1, separated by `, `; for `named = [0, 1, 2]`, `k = 2`: `as <mspec> reads them: 2 of party 1, party 2, party 3`. Draft 1's H1 (the parameters had no line) is answered by D5.
- **A1 `parties`**, "party and its position", the positions `named` points into, displayed from 1; **A7 `keepers`**; **A4 `anchoring`**; **A2 `for`** on every act that carries it; **A8 `role`** on an assent that fills a spot (never a signature on a pointer, 5.4.4).
- On the acts of an attempt: the chain line's `closing_pointer` entry, which says "no longer valid" apart from every other field (Agreements, §8); the kind line of a Statement of a kind that would dissolve, `Agreements, Statement, ` and "the `mspec` of the kind's cMIP and the kind's name".

**Lines a person needs to decide, which the header lacks**: none left, INFERRED. D5 shows two of which three; A1's positions and `named`'s are both displayed from 1 (the frame, Appendix B), the bytes counting from 0.

## 8. Stand-ins

All in one file, `stand-ins.md`, one labelled section each, never folded into this text; none rests on Money (the lead's condition of 29 December, 17:48; folded by DubLaw at the check):

- **The spec hash**: a cMIP's name, waits for the one re-signing (Development, rules 1 and 21; Agreements, 5.1.1).
- **The test identities**: identities as test names, waits for vectors with bytes.
- **The dissolving kinds**: the Statement kinds the vectors name, waits for a kind's cMIP (task 23): `test-kind-ends`, `test-kind-note`; the test cMIPs `test-power` and `test-spot`.
- **F2, the default's wording**: struck on his word of 29 December, 17:57; this cMIP never rested on it.

Wave four's `declaration-form.md` is gone: what a cMIP needs is field 14 of its specification act (§4 above).

## 9. Vectors

`vectors/ending-k-of-n-named.json`: 43 cases (COUNTED), the model in the file's `model` map: acts as maps in the rewrite's field names, each name standing for the field number the map lists; every other socket's answer in `given`, taken as given; what the verifier leaves out under 5.4.2(a) in `expect.left_out`, with why; the question `ask: {of: root}`; the expected answer per attempt in the frame's words, with its ground and qualifier; the verifier's ordering in `expect.beneath`; the rule ids in `rules`. No bytes; test identities only. The checker: `tools/dublaw/wave-1/endings/ending-k-of-n-named/check.mjs`, run from the repository root; it exits 0 only where every case passes.

| Case | What happens | The answer, per attempt | Beneath (the verifier's) | Rules applied |
|---|---|---|---|---|
| KN-01 | Ana and Ben sign a new agreement pointing to the deal, at another keeper (v38 1.10) | T2: **valid** (test-ana, test-ben) | one attempt: T2 (5.4.5); rests on 1 keeper | KN-R2, KN-R7, 5.4.2(a), 5.5.1 |
| KN-02 | Ana alone; her Terms name her alone (v38 1.10) | T3: **not valid** (test-ana), 1 more needed; the pointer's Terms rule it out | none met (5.4.5) | KN-R9, KN-R10 |
| KN-03 | Ana's Terms name Ben too; not complete | T3 not put (5.4.4) | none met (5.4.5) | 5.4.4 |
| KN-04 | the old keeper dead (v38 1.10) | T2: **valid** (test-ana, test-ben) | one attempt: T2 (5.4.5); rests on 0 keepers | KN-R7 |
| KN-05 | without the pointer (v38 1.10) | no attempt | none met (5.4.5) | 5.4.2(a) |
| KN-06 | several pointers: the third film (v38 1.10) | T2: **valid** (test-ana, test-ben) | one attempt: T2 (5.4.5) | KN-R7 |
| KN-07 | several pointers: the fourth film, by default (v38 1.10) | T2: **not shown, by default**, as shown (test-ana, test-ben), lacking test-dee | none met (5.4.5) | 5.4.2(e) |
| KN-08 | a mandate assents under its power (v38 1.10, the agent) | T2: **valid** (agr-p, test-ana) | one attempt: T2 (5.4.5) | KN-R7, 5.12.2 |
| KN-09 | a mandate's act; the power answers not valid | statements: **not valid** (test-ana), 1 more needed | none met (5.4.5) | KN-R9, 5.12.2 |
| KN-10 | two ending Statements | statements: **valid** (test-ana, test-cy) | one attempt: statements (5.4.5) | KN-R7, 5.4.2(a) |
| KN-11 | Statements of a kind that would not dissolve | no attempt | none met (5.4.5) | 5.4.2(a) |
| KN-12 | the kind's cMIP not held | statements: **unchecked** | unchecked (5.4.5) | KN-R11 |
| KN-13 | a filling's holder signs beside one named party | statements: **not valid** (test-ana), 1 more needed | none met (5.4.5); test-dana's filling not reached | KN-R9, 5.11.4 |
| KN-14 | a known party not named signs beside one | statements: **not valid** (test-ana), 1 more needed | none met (5.4.5) | KN-R1, KN-R9 |
| KN-15 | an act at none of the keepers | statements: **not valid** (test-ana), 1 more needed; e-cy left out (5.9.2) | none met (5.4.5); rests on 1 keeper | KN-R9, 5.9.2 |
| KN-16 | the keeper cannot be reached | statements: **unchecked** | unchecked (5.4.5); rests on 0 keepers | KN-R11 |
| KN-17 | a forked line, not resolved | statements: **not valid** (test-ana), 1 more needed; e-ben left out (5.6.2) | none met (5.4.5) | KN-R9, 5.6.2 |
| KN-18 | a fork after the ending | statements: **valid** (test-ana, test-ben) | one attempt: statements (5.4.5) | KN-R7, 5.7.3 |
| KN-22 | two pointers, no order shown (8.4) | T2: **valid** (test-ana, test-ben); T3: **valid** (test-ben, test-cy) | fork: T2, T3 (5.7.2) | KN-R7, 5.4.5, 5.7.2 |
| KN-23 | two pointers ordered by knots (8.3) | T2: **valid** (test-ana, test-ben); T3: **valid** (test-ben, test-cy) | by knots: T2 (5.4.5) | KN-R7, 5.4.5 |
| KN-24 | two pointers; the order through an act not held (8.8) | T2: **valid** (test-ana, test-ben); T3: **valid** (test-ben, test-cy) | unchecked (5.8.3) | KN-R7, 5.4.5, 5.8.3 |
| KN-25 | a party agreement by both its signers, one signing | T2: **valid** (agr-x, test-ana) | one attempt: T2 (5.4.5) | KN-R7, 5.12.2 |
| KN-26 | the same, by one signer only | T2: **not valid** (test-ana), 1 more needed | none met (5.4.5) | KN-R9, 5.12.2 |
| KN-27 | a party agreement by a power of sort assent | T2: **valid** (agr-x, test-ana) | one attempt: T2 (5.4.5) | KN-R7, 5.12.2 |
| KN-28 | the party agreement's Terms not held | T2: **unchecked** (test-ana) | unchecked (5.4.5) | KN-R11, 5.12.2 |
| KN-29 | the band dissolved; the venue alone, k = 1 (line 13) | T2: **valid** (test-venue) | one attempt: T2 (5.4.5) | KN-R7 |
| KN-30 | parameters out of form: a role named | the Terms **invalid** (5.9.4) |  | KN-R3 |
| KN-31 | parameters out of form: k above the positions named | the Terms **invalid** (5.9.4) |  | KN-R3 |
| KN-32 | the verifier lacks this cMIP | no attempt | unchecked (5.4.2(g)) | 5.4.2(g) |
| KN-33 | the double assent (8.7) | T2: **valid** (test-ana, test-ben); T3: **valid** (test-ana, test-cy) | fork: T2, T3 (5.7.2) | KN-R7, 5.4.5, 5.7.2 |
| KN-34 | a known party fills the new Terms' spot by her assent | T2: **not valid** (test-ana), 1 more needed; the pointer's Terms rule it out | none met (5.4.5) | KN-R9, KN-R10, 5.4.4 |
| KN-35 | k = 1 | statements: **valid** (test-cy) | one attempt: statements (5.4.5) | KN-R7 |
| KN-36 | a filling of the deal's spot beside the ending | T2: **valid** (test-ana, test-ben) | one attempt: T2 (5.4.5); test-dana's filling not reached | KN-R7, 5.11.4 |
| KN-37 | k = n | T2: **valid** (test-ana, test-ben, test-cy) | one attempt: T2 (5.4.5) | KN-R7 |
| KN-38 | a named party gone for good; two of three suffice | statements: **valid** (test-ana, test-ben) | one attempt: statements (5.4.5) | KN-R7 |
| KN-39 | two named parties gone for good; fewer than k left | statements: **not valid** (test-ana), 1 more needed | none met (5.4.5) | KN-R9 |
| KN-40 | a record named; one pointer anchored, one not | T2: **valid**, as anchored (test-ana, test-ben); T3: **not valid**, 2 more needed; T3 left out (5.9.5); a-ben-T3 left out (5.9.5) | one attempt: T2 (5.4.5) | KN-R7, KN-R9, 5.9.5 |
| KN-41 | a record named; two pointers ordered by the record | T2: **valid**, as anchored (test-ana, test-ben); T3: **valid**, as anchored (test-ben, test-cy) | by the record: T2 (5.4.5) | KN-R7, 5.4.5 |
| KN-42 | two keepers; an act at one of them | statements: **not valid** (test-ana), 1 more needed; e-cy left out (5.9.2) | none met (5.4.5); rests on 2 keepers | KN-R9, 5.9.2 |
| KN-43 | parameters out of form; the declaration not held | the Terms **unchecked** (5.9.4) |  | KN-R3 |
| KN-44 | a party agreement's signers, not one signing (field 12 differs) | T2: **not valid** (test-ana), 1 more needed | none met (5.4.5) | KN-R9, 5.12.2 |
| KN-45 | a forked line, resolved | statements: **valid** (test-ana, test-ben) | one attempt: statements (5.4.5) | KN-R7, 5.7.4 |
| KN-46 | a party agreement by a power of the kind's sort | statements: **valid** (agr-x, test-ana) | one attempt: statements (5.4.5) | KN-R7, 5.12.2 |

COUNTED, `tools/dublaw/wave-1/endings/ending-k-of-n-named/check.mjs`: every rule KN-R1, R2, R3, R7, R9, R10 and R11 is applied in at least one case, and every line beneath (5.4.2(a), 5.4.4, 5.4.5, 5.5.1, 5.5.3, 5.6.2, 5.7.2, 5.7.3, 5.7.4, 5.8.3, 5.9.2, 5.9.5, 5.11.4, 5.12.2) in at least one; the checker's last lines print the counts (the output is pasted in the report). A count is not a check: "applied" is said of a count, never "works".

**Struck** from draft 1: KN-19, KN-20 and KN-21 (a counter signature cancelling an assent; one unordered against the completion; one after it), with the counter signature (his word of 28 December; 5.3.2). **Re-expressed**: KN-08 and KN-09 with a mandate in the agent's place; KN-30 and KN-31 now expect the Terms invalid (5.9.4); the competition cases KN-22, KN-23, KN-24 and KN-33 expect this cMIP's answer for each attempt alone, the verifier's ordering beneath. **New**: KN-38 to KN-46, as the table shows.

## 10. Suite steps

v38 at `c894ab4c`, section 1, step 10, *"A closing pointer under two of three"*, with this cMIP in the deal's `condition`, `named = [0, 1, 2]`, `k = 2`; a next edition of the suite is not this session's. Each variant is a vector:

| Variant | Vector | Answer | Pass |
|---|---|---|---|
| Ana and Ben sign a new agreement pointing to the deal, at another keeper | KN-01 | valid, naming this cMIP: T2, Ana and Ben; the answer about the deal rests on the deal's one keeper | **pass** |
| "Ana alone signs such a pointer: it closes nothing" | KN-02 (her Terms name her alone): **not valid**, with the ground that no later assent to them can meet it; KN-03 (her Terms name Ben too, not complete): the pointer is not put (5.4.4) | **pass**: it closes nothing. v38's "the deal stays in force" is human speech: the verifier says not dissolved, as shown |
| The old keeper dead | KN-04 | valid: the pointer is read at its own Terms' keeper (5.4.4); the answer about the deal rests on none of the deal's keepers, and says so | **pass**; the deal's own acts in copies are unchecked, the grammar's (5.9.2) |
| Without the pointer | KN-05 | no attempt; not dissolved, as shown | **pass**; "that act binds them" when the keeper returns is 5.5.1's, not this cMIP's |
| Several pointers | KN-06, KN-07 | the third film's deal: valid; the fourth's, the default: not shown, by default | **pass** |
| An agent signs for the giver | KN-08 | valid: the giver is a mandate, an agreement as a party; Eve's assent counts in its name under its power (5.12.2) | **pass**, on the rewrite's own words (no reading of 5.4.4 needed: draft 1's F4 is answered by 5.5.1(b)) |

"Cy was protected by the scheme of signatures Cy agreed to": his word of 28 November, 08:58, and 5.3.2; Cy is bound by the condition in the deal's Terms, which Cy signed, and by nothing in the new agreement. **Pass.**

Companion scenarios that run on the same stand-in: 8.3 (KN-23), 8.4 (KN-22), 8.7 (KN-33), 8.8 (KN-24). The report's line 13, the band and the venue (KN-29): a deal naming the venue alone among `named`, `k = 1`, can still be dissolved after the band is, where the default cannot (EK-08).

## 11. Friction and breaking

INFERRED, each with the rule's number and the session's lean. Draft 1's F1 (do Statements and pointers add up) is answered by 5.4.2(a) ("read together"; "each closing pointer one attempt, read alone"); F3 ("not valid") by 5.4.2(c) and (e); F4 ("counted in their signers' names") by 5.5.1(b) and (c); F5 (a filling as a signature on a pointer) by 5.4.4 ("never a filling"); F6 (which acts must be shown after) by 5.4.5's words. What is left, and what is new:

- **F2, 5.9.4 and Development's field 14: parameters out of form.** The rewrite says of a need the Terms do not supply that "the Terms are invalid, naming the need and the cMIP", and that a need "may depend on the socket's parameters". The session reads parameters out of form as such a need: the Terms do not supply positions this cMIP can read. Another honest reader could say that 5.9.4 speaks of a keeper, a record and the words, not of the parameters' form, and keep draft 1's not valid for every attempt. *Lean*: invalid under 5.9.4; it is what 5.9.6 does for a condition that leans on a record the Terms do not name ("where the bytes show it, in the cMIP's declaration or the socket's parameters, the Terms are invalid"). A question for DubLaw, in the report.
- **F7, 5.6.2: a line forked by a Statement of a kind that would not dissolve.** Ben's note, carrying the same `previous` as his ending Statement, stops it (KN-17) until he resolves the fork (KN-45). The core's, and right; a client should warn before a second act from the same `previous`.
- **F8, 5.12.2 and 5.5.3: a dissolved party agreement signs no more.** This cMIP lets the other named parties dissolve the deal without it (KN-29); the default cannot (EK-08). His word of 29 November, "It’s B. Everybody agreed to the condition so it’s fine", answers draft 1's question to him.
- **F9, 5.4.5 and 5.9.5: a pointer attempt under Terms that name a record.** The old agreement's Terms name a record; the new Terms may name another, or none. *Lean*: the pointer's acts count for the old agreement's condition once anchored to the old agreement's record (5.4.5, "an act that would dissolve the agreement counts only once anchored to it"), whatever the new Terms name for themselves; where the new Terms name another record, the answer is per anchoring (5.9.5). KN-40 and KN-41 are written so. A question of the letter for the MOR lead, through the lead.
- **F10, 5.9.3 against 5.4.4: how many keepers an answer about a pointer rests on.** The pointer is read at its own Terms' keepers; the answer about the old agreement, where its Terms name keepers, "names how many keepers it rests on, and which". *Lean*: the old agreement's keepers reached, the pointer's keepers named beside (KN-01: one; KN-04: none). A question of the letter, through the lead.
- **F11, the frame, §5, and 5.4.2(c): the qualifier of valid and not valid.** The cMIP form says every answer is given "as shown naming keepers or as anchored"; the frame gives as shown to "every answer of absence", and valid and not valid are no absence. *Lean*: the cMIP's valid and not valid carry as anchored where the Terms name a record and no qualifier else; the verifier's "not dissolved, as shown" beside them carries the keepers' count (5.9.3). The vectors are written so. A question for DubLaw.
- **H1, D5.** The form in which a specification gives the translation of its parameters is "not given" (Development, §6); this cMIP gives one in words (§7). *Lean*: for the header's next session, a form; until then "no translation given" is what a tool writes, and this text's words are a proposal.

**Shared with `ending-majority-known-parties`, word for word** (this cMIP's name and prefix apart): the block "Beneath: the grammar's" (R4, R5, R6, R8, R12) and R11; checked by `diff` in the report.

*Licence: CC BY 4.0 (`LICENSE-DOCS`), as every document of this repository. Author: Nobody, allegedly.*
