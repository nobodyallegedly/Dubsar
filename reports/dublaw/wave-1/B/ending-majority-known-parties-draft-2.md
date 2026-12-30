# Ending by a majority of the known parties, draft 2

*Built on the MIR's rewrite (MOR 1fd7fd55, docs/mir/next/MIR.md, sha256 1e887822…), a draft, not a frozen core. Checked by DubLaw on 29 December 2026 against the rewrite at MOR main f9875d9f (sha256 b863dcd44e0caad240139f3459d5739c9e9fd5dcc69c0e406f1e174a38371a82): the ten lines edited on his word that evening (MOR's `docs/mir/next/decided-edits.md`, 29 December) leave every line number this text cites in place (ten lines, each changed in place: 564, 1149, 1364, 1387, 1439, 1505, 1526, 1540, 1705, 1728); of the rules this text cites, the edits touch four: 5.4.2(e), placed below; 5.9.5's added sentence on the carrier of an anchoring; 5.11.5's and 5.13.1's wordings, which change no answer in this text (the stranger's read, item 7; DubLaw, 30 December).*

*DubLaw, wave 1, session B, 29 December 2026. Draft 2 of `ending-majority-known-parties` (wave four, session B, draft 1, at `reports/dublaw/wave-4/B/`), brought onto the MIR's rewrite. Author: Nobody, allegedly. A proposal: every choice marked INFERRED is the session's and decides nothing. Ground: the rewrite at MOR main `1fd7fd55` (`docs/mir/next/MIR.md`, SHA-256 `1e88782223d10abd959672de3a66c630c82c47b8a02e897257577105aaa6f2dd`, computed by the session and checked against `PINS.md`; not pinned, so this text names it); MOR's `docs/lead/principles.md`, `docs/lead/what-stands-now.md`, `docs/lead/removed-from-the-core.md` and `docs/decisions.md` at MOR main `d804da78`; Dubsar's `docs/dubs/common.md`, `docs/dubs/cmip-form.md` (its thirteen parts, below; where it names draft 26's §6, §3.6 and §4, read the rewrite's Agreements §5, the frame's §5 and Agreements §3), `PINS.md` and `docs/plan.md` at Dubsar main `7178501`. Marks: TRACED (to a rule, a line, a step or an act), COUNTED (by the checker, rerunnable), INFERRED (the session's).*

> **WARNING.** **"Agreements is not to be used bare."** (the rewrite, Agreements, its opening line: "What an agreement does is always a cMIP's answer.")
>
> His words (MOR's ledger, `docs/decisions.md` at `d804da78`, lines 566 and 573): **"This version of agreements is not to be used bare. Big warning needs to be placed on it."** and **"If agreements it’s always a cMIP"**
>
> This cMIP is itself a draft, written on a draft. Nothing here is a rule of the core.

**The wish** (10 December 2026, 16:59, MOR's ledger): "We’re working towards a final draft."

**His words this session works under** (quoted exactly, as the session prompt relays them): 29 December, 17:18: "The current text is at docs/mir/next/MIR.md on the MOR repo. You and the dubs should give it a read in relation to your roadmap"; 17:25: "Dubsar now has center stage, MOR codemeister has a little session, but it won’t change the text."; 17:28: "Last round of building was instrumental in finding gaps and issues in the core. This will be more of that, all while getting ready for release." On the counter signature (28 December; the ledger, line 348): "Drop it. Signing a contract cannot be back tracked only the contract clauses can free the signer from any pending obligations". On the ending condition against his line of 28 November, 15:31 (29 November; the ledger, line 723): "It’s B. Everybody agreed to the condition so it’s fine". On a spot's conditions (29 November; the ledger, line 727): "Whatever the unknown party spot sets up as conditions are accepted when signing for it".

**What this cMIP is for, in one sentence.** The stated cost under the default (5.4.2: "under the default, one known party gone for good, its signing key lost with no rotation to come, means the agreement can never be dissolved") is what this cMIP exists to avoid (MJ-23); what it cannot avoid: fewer than a majority of the known parties left able to sign, `n` being read from the bytes and never shrinking, and then no attempt can ever meet it (MJ-24).

## 1. The task it plugs into

- **Task**: 21, Ending condition (Agreements, §5, the task table; the frame, §6, the one numbering). TRACED.
- **Socket**: the Terms field `condition`, key 13 (Agreements, §3): `[cmip, params]`, "exactly two items; cmip: a fingerprint (rule 5.1.1)". One cMIP, one task, one socket.
- **Its one question** (task 21's row): *"Do these acts meet the ending condition?"*
- It is the launch set's "a majority" (wave four's handover). No v38 step names a majority; none is filled by it (§10).

## 2. Parameters

**None.** The socket holds this cMIP with `params` `null`. Anything else is **out of form**: a need the Terms do not supply (MJ-R3; 5.9.4). PROPOSAL, unchanged from draft 1: a majority of a subset of the parties is `ending-k-of-n-named`'s, with `k` written out.

## 3. Accepts and produces

As task 21's row, TRACED. It **accepts** "the Terms that name it, and the acts that would dissolve the agreement, with the signatures counted on them (rule 5.4.2(a)); the record the Terms name, through task 11; it may ask whether another agreement's ending condition is met, or whether it is dissolved". It **produces** "valid or not valid, with its ground: an act, or what it read from the record, as anchored; which acts meet it and whose signatures they need is part of that one answer (rule 5.4.2(d))".

**What more it needs, named** (INFERRED): the answers other sockets give, each taken as given and never computed by this cMIP: the completion of the Terms carrying a pointer (task 19; 5.4.4); the kind's cMIP's word on whether a Statement of its kind would dissolve the agreement (task 23); the power's cMIP's word on an act made for a party that is an agreement (task 20; 5.12.2); whether each act is at the keepers (task 24; 5.9.2, 5.9.3); whether each act is anchored, where the Terms name a record (task 11; 5.9.5); and, for a party named as an agreement, that agreement's own Terms (5.12.2). Its ground is always acts and who signed them.

## 4. What it declares it needs

Its specification act (Development, §3, type 0; `stand-ins.md`, "The spec hash" for its name), TRACED to the field table:

| Field | Value | Why |
|---|---|---|
| 0, kind | `0`, a cMIP | it fills a task |
| 2, tasks | `[21]` | the one task it fills; "a cMIP fills only the tasks it declares" (Development, rule 8) |
| 3, types | absent | it defines no act type |
| 4, dependencies | MAY name the Agreements chapter by its fingerprint, `AGREEMENTS` | "for discovery; each entry is its creator's own claim" (rule 15) |
| 9, text | the Text act of this text | required of every specification |
| 14, needs | **absent: none** | it needs no keeper (`keeper`, key 8) and no record (`anchoring`, key 9); Terms that name it are never invalid under 5.9.4 for lacking one. Where the Terms name keepers or a record, it reads them as the grammar does (R6, beneath) |

**Needs that depend on the parameters** (5.9.4; Development, §6: "not in field 14; whether the act supplies it is read where the socket is"): that the socket holds no parameters, `params` being `null`. Where it holds any, the Terms do not supply what this cMIP needs, a bare socket, and "the Terms are invalid, naming the need and the cMIP" (5.9.4; MJ-R3). INFERRED (the session's reading, §11, F3).

## 5. The rules a verifier applies under it

Every answer names this cMIP, `ending-majority-known-parties` (a working name until its specification act is signed: `stand-ins.md`, "The spec hash"), as what it was checked under (the frame, §5; 5.4.2(c)).

### Beneath: the grammar's, before and after this cMIP is asked

TRACED. These lines are the verifier's under the rewrite, not this cMIP's: draft 1 wrote them as rules of the cMIP, and the rewrite now writes each in the core. They are kept here with their draft 1 ids, marked "moved beneath", so that a reader of draft 1 finds where each went; this cMIP adds nothing to them and relaxes none (the frame, §6). They are the same words, this cMIP's name and prefix apart, in `ending-k-of-n-named` and `ending-majority-known-parties`, so that no two readers count them two ways (checked by `diff` in the report).

- **MJ-R4, moved beneath (5.4.2(a), 5.4.4). Which acts are an attempt.** What the condition is given: "the Statements within the agreement whose kind's cMIP declares that they would dissolve it (task 23), read together, and the Terms of another agreement whose `closing_pointer` names this agreement's root, with the assents to those Terms (rule 5.4.4), each closing pointer one attempt, read alone; each with the signatures counted on it" (5.4.2(a)). A pointer is put once its Terms are complete: "The pointer counts once the new Terms are complete (rule 5.3.1)" (5.4.4; the completion's answer, task 19, taken as given); until then it is not put, and "the pointer is shown, and the named agreement stays not dissolved as shown". A Statement of a kind whose cMIP answers that it would not dissolve the agreement is no attempt; where that cMIP is not held, whether it would is unchecked (task 23). Signatures on two attempts never add up. This cMIP defines no Statement kind: "which kinds do is the kinds' cMIPs' and the condition's" (5.4.2(a)); it counts every kind whose cMIP declares it would dissolve the agreement alike (`stand-ins.md`, "The dissolving kinds").
- **MJ-R5, moved beneath (5.5.1, 5.12.2, 5.5.3). In whose name a signature counts.** An act carrying no `for` counts in its signer's name (5.5.1(a)); the Terms carrying a pointer and the assents to them count "in the signer's name as that party's act toward that agreement's ending, and as nothing else, with no power asked" (5.5.1(c)). An act carrying `for` counts in that agreement's name and never in its signer's own (5.5.1(b); 5.5.2): where the agreement's Terms give a power of the act's sort (`assent` for a pointer's assent, the kind's cMIP for a Statement), as the power's cMIP answers (task 20), valid, not valid or ended (5.5.3); where they give none, "by every one of its signers: one act by each party x's Terms name as a signer, each carrying `for` naming x", one signing "where their payloads hold the same bytes at fields 1, 2, 3, 9, 10, 11 and 12 and their `for` is the same, and not otherwise"; "Until every one is held, x is not shown as having signed" (5.12.2). An act made for a dissolved agreement counts only where made before the dissolution (5.5.3): after it, not valid; with no order shown, not shown. The agreement's Terms not held: unchecked (5.12.2). `for` names an agreement and never a signer (the frame, §4; 5.5.2: "No one acts in a person's name"): draft 1's "agent" is a mandate, an agreement as a party. On a pointer, a signature counts only in the name of a party the pointer's own Terms name as a signer or an agreement, "never a filling" (5.4.4).
- **MJ-R6, moved beneath (5.4.2(a), 5.9.2, 5.6.2, 5.7.3, 5.11.4). What is left out, and what is never counted.** The verifier leaves out, and "says which it left out, and why" (5.4.2(a)): (a) an act not at the keepers the Terms name (5.9.2): "not shown at the keepers" where at none, "not valid at the keepers" where at some but not enough (5.9.3), a pointer's acts at their own Terms' keepers (5.4.4); (b) an act of a forked line whose fork is not resolved (5.6.2; resolved by a resolve of the line naming every tip and the one that continues, 5.7.4), save that "a fork of a signer's line made after the acts that meet the agreement's ending condition does not reach back" (5.7.3); (c) an act not anchored where the Terms name a record (5.9.5). Never counted: a filling's holder, as such (5.4.4, "never a filling"; 5.11.4, "The holder has no say in the dissolution"); one who is no known party (5.3.2). **(d) struck (the counter signature; his word of 28 December):** draft 1's "an assent cancelled by a counter signature (5.4.5)" and its "a pointer whose completion is in a fork with a counter signature" are gone with the counter signature: "An assent is never taken back by its signer" (5.3.2); kind 1 and sort 1 are "not written, and never reused" (§3).
- **MJ-R8, moved beneath (5.4.5, 5.7.2, 5.8.3). Two attempts.** Which of two attempts that each meet the condition is first is the verifier's: "Where the Terms name a record, an act that would dissolve the agreement counts only once anchored to it (rule 5.9.5), and two such acts are ordered by the record: the one anchored first dissolves, and the other, shown, counts for nothing; they are no fork … Where the Terms name no record, two such attempts are ordered by knots alone (rule 5.8.3): one, B, is shown after the other, A, where B meets the ending condition only when signatures shown after A's acts are counted, and does not meet it without them; then A dissolves, and B counts for nothing. Where each is so shown after the other, or neither is, they are a fork (rule 5.7.2), and the agreement is not dissolved. Where the order rests on an act the verifier does not hold, it is unchecked (rule 5.8.3)" (5.4.5). This cMIP answers of each attempt alone and never of their order; a fork of the dissolution "is resolved only through such a power" of sort `resolves` (5.7.4). The third kind of fork, of a line of another layer made for the agreement, a payee pointer line among them (5.7.2; Money, rule 4), touches no ending. Draft 1's F6 (which acts of a later ending must be shown after) is answered by 5.4.5's words.
- **MJ-R12, moved beneath (5.11.4, 5.4.3). No answer reaches a filling.** "a verifier MUST NOT read any ending condition's answer as reaching a filling" (5.11.4); whether the agreement is dissolved waits on every obligation, "obligations to and from fillings among them" (5.4.3); "the ending condition met is not yet dissolved" (5.4.2).

### This cMIP's own rules

- **MJ-R1. Of whom.** The parties counted are **the known parties** of these Terms (5.3.2): "the parties `parties` names as signers or as agreements, the signer of the Terms among them, and no one else"; never a party named by role, never one whose only place is a filling. A known party who also fills a spot is counted once, as a known party (5.3.2; MJ-08). `n` is their number, read from the Terms' bytes: it never shrinks for a party that cannot sign (a dissolved agreement, a key gone for good) and never grows (PROPOSAL, unchanged; §11, F2). A signature in any other name is not counted.
- **MJ-R2. The majority.** A majority is **more than half of `n`**: `m = ⌊n/2⌋ + 1`. Nothing is rounded: half is not a majority. So `n = 1` asks 1; `n = 2` asks 2; `n = 3`, 2; `n = 4`, 3; `n = 5`, 3. **A tie** is exactly half (`n` even, `n/2` signatures on one attempt): no majority; the attempt is not met, answered under MJ-R9. Two attempts each signed by a majority share at least one party (two majorities of one `n` always overlap); which is first is the verifier's (R8, beneath). Each party counts once per attempt. Unchanged from draft 1 but for the last clause.
- **MJ-R3. Parameters out of form.** Where `params` is not `null`, the Terms do not supply what this cMIP needs (a bare socket): "the Terms are invalid, naming the need and the cMIP" (5.9.4), the verifier's answer at the socket, before any attempt is put to this cMIP. Where the verifier does not hold this cMIP's declaration, the question is unchecked (5.9.4; MJ-R11). **Changed from draft 1**, which answered not valid for every ending (INFERRED; §11, F3).
- **MJ-R7. Valid.** Where an attempt is signed by at least `m` of the known parties, a verifier MUST answer **valid**, naming this cMIP, with its ground: the acts of the attempt and who signed them, and which signatures the attempt needed, since "which acts meet it, and whose signatures they need, is part of that one answer, the cMIP's and not the verifier's" (5.4.2(d)); **as anchored** where the Terms name a record, else with no qualifier. **Changed from draft 1**: its "with no rival" is struck: which attempt is first is the verifier's (R8, beneath; 5.4.5); and its "as shown (the keepers it rests on)" moves to the verifier's answers beside (5.9.3), valid being no answer of absence (the frame, §5).
- **MJ-R9. Not valid.** Where an attempt is not met by the signatures counted on it, a tie among them, "a verifier MUST answer not valid, with the cMIP's ground, and MUST name the condition's cMIP; the agreement is not dissolved, as shown" (5.4.2(c)). The ground: how many of the known parties have a signature counted, how many more a majority needs, what the verifier left out and why (R6, beneath). **Changed from draft 1** (its MJ-R9 was "Not shown … never not valid"): under the rewrite the condition's cMIP produces "valid or not valid" (task 21), and the "never not valid" is the default's alone (5.4.2(e)). This cMIP never answers **not shown**: that is the verifier's word for an absence beside, and the default's.
- **MJ-R10. The ground where the bytes rule it out.** Where the Terms carrying a pointer name, as signers or agreements, fewer than `m` of the known parties, the ground of MJ-R9's not valid says so: no later assent to those Terms can meet it. **Changed from draft 1**: no longer a separate answer with its own word; both cases are not valid under 5.4.2(c).
- **MJ-R11. Unchecked.** Where a count needs something the verifier lacks (a kind's cMIP, task 23; a power's answer, task 20; a party agreement's Terms, 5.12.2; a keeper it could not reach, 5.9.2; the completion of a pointer's Terms, task 19; an act on the way of an order, 5.8.3) and the signatures counted without it do not settle the answer, a verifier MUST answer **unchecked**, saying what it lacks (the frame, §5: "Unchecked is never a yes and never a no"). Where the verifier lacks this cMIP itself: unchecked (5.4.2(g)); where it lacks this cMIP's declaration and the parameters are in question: unchecked (5.9.4). The same words in both cMIPs of this session.

**Which acts it counts, in short**: assents to complete Terms that carry a closing pointer naming this agreement, with the Terms act as its signer's own (5.4.4, 5.5.1(c)), each pointer alone; and the Statements within the agreement of a kind whose cMIP declares it would dissolve the agreement (task 23), together; each signature counted once, in the name 5.5.1 and 5.12.2 give it; more than half of the known parties.

**Answer words it gives** (the frame, §5): **valid** and **not valid**, each with its ground, naming this cMIP; **as anchored** where the Terms name a record. **unchecked** is the verifier's where it lacks what the count needs (MJ-R11), and the Terms' **invalid** under MJ-R3 is the verifier's at the socket (5.9.4). It never gives **not shown**, **fork**, **shown**, **disputed**, **per anchoring**, **dissolved** or **not dissolved**. "not dissolved, as shown", beside not valid, is the verifier's (5.4.2(c)). COUNTED: each word this cMIP gives is expected by at least one vector.

## 6. What it never does

The frame, §6, "What no cMIP may break", each item quoted and how this cMIP leaves it whole; then Agreements' own guarantees beside them. TRACED.

| The frame's guarantee | How this cMIP leaves it whole |
|---|---|
| "the shape of an act and the act id" | it reads acts as the verifier holds them and makes none |
| "one signer and its signature" | it counts a signature only in the name 5.5.1 and 5.12.2 give it, and never an act for another in its signer's own name (5.5.2) |
| "held, or not held" | an act not held decides nothing: where a count needs one, unchecked (MJ-R11) |
| "the reading of knots and of a fork" | it reads no order itself: which attempt is first is the verifier's (5.4.5); a forked line is left out by the verifier, a resolve read by 5.7.4 (MJ-R6, MJ-R8, beneath) |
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
- **D1 `cmip`**: `mspec in condition`. **D3 `tasks`**: `Agreements, Ending condition`. **D5 `parameters`**: not written, "wherever the socket holds parameters" being its place, and this socket holds none.
- **A1 `parties`**, "party and its position", from which a person counts `n`, roles among the entries not counted; **A7 `keepers`**; **A4 `anchoring`**; **A2 `for`**; **A8 `role`** (never a signature on a pointer, 5.4.4).
- On the acts of an attempt: the chain line's `closing_pointer` entry ("no longer valid"); the kind line of a Statement of a kind that would dissolve.

**What a person lacks** (INFERRED; §11, H1): the **number** a majority is. A1 lists the parties, roles among them; the person must count the known ones and halve. The header labels only `empty` with the default; a named cMIP's meaning is in its text. *Lean*: the verifier's answer beside A3, which the header allows ("a client MAY display beside the line"), says "valid, naming this cMIP: 2 of 3" or "not valid: 1 of 3, 1 more needed", and that is where the number is read.

## 8. Stand-ins

All in one file, `stand-ins.md`, one labelled section each, never folded into this text; none rests on Money (the lead's condition of 29 December, 17:48; folded by DubLaw at the check):

- **The spec hash**: a cMIP's name, waits for the one re-signing (Development, rules 1 and 21; Agreements, 5.1.1).
- **The test identities**: identities as test names, waits for vectors with bytes.
- **The dissolving kinds**: the Statement kinds the vectors name, waits for a kind's cMIP (task 23): `test-kind-ends`, `test-kind-note`; the test cMIPs `test-power` and `test-spot`.
- **F2, the default's wording**: struck on his word of 29 December, 17:57; this cMIP never rested on it.

Wave four's `declaration-form.md` is gone: what a cMIP needs is field 14 of its specification act (§4 above).

## 9. Vectors

`vectors/ending-majority-known-parties.json`: 30 cases (COUNTED), the model in the file's `model` map, as `ending-k-of-n-named`'s: acts as maps in the rewrite's field names; every other socket's answer in `given`, taken as given; what the verifier leaves out in `expect.left_out`, with why; the question `ask: {of: root}`; the expected answer per attempt in the frame's words, with its ground and qualifier; the verifier's ordering in `expect.beneath`; the rule ids in `rules`. `n` = 1, 2, 3 and 4 (the tie at 2 of 4), an agreement party counted in `n`, a filling outside `n`, a known party who fills a spot, two overlapping majorities (a fork; ordered), a mandate, a fork after the ending, each word. No bytes; test identities only. The checker: `tools/dublaw/wave-1/endings/ending-majority-known-parties/check.mjs`, run from the repository root; it exits 0 only where every case passes.

| Case | What happens | The answer, per attempt | Beneath (the verifier's) | Rules applied |
|---|---|---|---|---|
| MJ-01 | three known parties; two sign | T2: **valid** (test-ana, test-ben) | one attempt: T2 (5.4.5) | MJ-R2, MJ-R7 |
| MJ-02 | four known parties; two sign: a tie | T2: **not valid** (test-ana, test-ben), 1 more needed | none met (5.4.5) | MJ-R2, MJ-R9 |
| MJ-03 | four known parties; three sign | T2: **valid** (test-ana, test-ben, test-cy) | one attempt: T2 (5.4.5) | MJ-R7 |
| MJ-04 | four known parties; the pointer's Terms name two | T2: **not valid** (test-ana, test-ben), 1 more needed; the pointer's Terms rule it out | none met (5.4.5) | MJ-R9, MJ-R10 |
| MJ-05 | one known party and a filling; the party signs | statements: **valid** (test-ana) | one attempt: statements (5.4.5); test-dana's filling not reached | MJ-R7, 5.11.4 |
| MJ-06 | two known parties; one signs | statements: **not valid** (test-ana), 1 more needed | none met (5.4.5) | MJ-R9 |
| MJ-07 | a filling's holder signs beside one party | statements: **not valid** (test-ana), 1 more needed | none met (5.4.5); test-dana's filling not reached | MJ-R9, 5.11.4 |
| MJ-08 | a known party who also fills a spot signs | statements: **valid** (test-ana, test-ben) | one attempt: statements (5.4.5) | MJ-R7 |
| MJ-09 | the band dissolved; the venue and its manager, two of three (line 13) | T2: **valid** (test-ben, test-venue) | one attempt: T2 (5.4.5) | MJ-R7 |
| MJ-10 | two overlapping majorities, no order shown | T2: **valid** (test-ana, test-ben); T3: **valid** (test-ben, test-cy) | fork: T2, T3 (5.7.2) | MJ-R7, 5.4.5, 5.7.2 |
| MJ-11 | two overlapping majorities, ordered by knots | T2: **valid** (test-ana, test-ben); T3: **valid** (test-ben, test-cy) | by knots: T2 (5.4.5) | MJ-R7, 5.4.5 |
| MJ-12 | a forked line, not resolved | statements: **not valid** (test-ana), 1 more needed; e-ben left out (5.6.2) | none met (5.4.5) | MJ-R9, 5.6.2 |
| MJ-13 | an act at none of the keepers | statements: **not valid** (test-ana), 1 more needed; e-cy left out (5.9.2) | none met (5.4.5); rests on 1 keeper | MJ-R9, 5.9.2 |
| MJ-14 | the kind's cMIP not held | statements: **unchecked** | unchecked (5.4.5) | MJ-R11 |
| MJ-15 | parameters given to a cMIP that takes none | the Terms **invalid** (5.9.4) |  | MJ-R3 |
| MJ-16 | the verifier lacks this cMIP | no attempt | unchecked (5.4.2(g)) | 5.4.2(g) |
| MJ-18 | a mandate assents under its power | T2: **valid** (agr-p, test-ana) | one attempt: T2 (5.4.5) | MJ-R7, 5.12.2 |
| MJ-19 | a mandate's act; the power's answer not held | statements: **unchecked** (test-ana) | unchecked (5.4.5) | MJ-R11, 5.12.2 |
| MJ-20 | a stranger signs beside one party | statements: **not valid** (test-ana), 1 more needed | none met (5.4.5) | MJ-R9 |
| MJ-21 | a fork after the ending | statements: **valid** (test-ana, test-ben) | one attempt: statements (5.4.5) | MJ-R7, 5.7.3 |
| MJ-22 | two known parties, one an agreement, both sign; one signing | statements: **valid** (agr-x, test-ana) | one attempt: statements (5.4.5) | MJ-R7, 5.12.2 |
| MJ-23 | a known party gone for good; a majority remains | statements: **valid** (test-ana, test-ben) | one attempt: statements (5.4.5) | MJ-R7 |
| MJ-24 | two of three gone for good; fewer than a majority left | statements: **not valid** (test-ana), 1 more needed | none met (5.4.5) | MJ-R9 |
| MJ-25 | a record named; one pointer anchored, one not | T2: **valid**, as anchored (test-ana, test-ben); T3: **not valid**, 2 more needed; T3 left out (5.9.5); a-ben-T3 left out (5.9.5) | one attempt: T2 (5.4.5) | MJ-R7, MJ-R9, 5.9.5 |
| MJ-26 | a record named; two pointers ordered by the record | T2: **valid**, as anchored (test-ana, test-ben); T3: **valid**, as anchored (test-ben, test-cy) | by the record: T2 (5.4.5) | MJ-R7, 5.4.5 |
| MJ-27 | two keepers; an act at one of them | statements: **not valid** (test-ana), 1 more needed; e-cy left out (5.9.2) | none met (5.4.5); rests on 2 keepers | MJ-R9, 5.9.2 |
| MJ-28 | a party agreement's signers, not one signing (field 3 differs) | statements: **not valid** (test-ana), 1 more needed | none met (5.4.5) | MJ-R9, 5.12.2 |
| MJ-29 | a party agreement by a power of the kind's sort | statements: **valid** (agr-x, test-ana) | one attempt: statements (5.4.5) | MJ-R7, 5.12.2 |
| MJ-30 | a forked line, resolved | statements: **valid** (test-ana, test-ben) | one attempt: statements (5.4.5) | MJ-R7, 5.7.4 |
| MJ-31 | a known party fills the new Terms' spot by her assent | T2: **not valid** (test-ana), 1 more needed; the pointer's Terms rule it out | none met (5.4.5) | MJ-R9, MJ-R10, 5.4.4 |

COUNTED, `tools/dublaw/wave-1/endings/ending-majority-known-parties/check.mjs`: every rule MJ-R1, R2, R3, R7, R9, R10 and R11 is applied in at least one case, and every line beneath (5.4.2(a), 5.4.4, 5.4.5, 5.5.1, 5.6.2, 5.7.2, 5.7.3, 5.7.4, 5.9.2, 5.9.5, 5.11.4, 5.12.2) in at least one; the checker's last lines print the counts (the output is pasted in the report). A count is not a check: "applied" is said of a count, never "works".

**Struck** from draft 1: MJ-17 (a counter signature unordered against the completion), with the counter signature (his word of 28 December; 5.3.2). **Re-expressed**: MJ-18 and MJ-19 with a mandate in the agent's place; MJ-15 now expects the Terms invalid (5.9.4); the competition cases MJ-10 and MJ-11 expect this cMIP's answer for each attempt alone, the verifier's ordering beneath; MJ-02 and the other unmet attempts now expect not valid, not not shown. **New**: MJ-23 to MJ-31, as the table shows.

## 10. Suite steps

No v38 step (at `c894ab4c`) names a majority; none is filled. Where v38 runs on the default and a majority would change the answer: step 1.9b (two of three contributors sign; the pointer closes nothing under the default) would meet the condition under a majority, which is why the deal keeps the default there. The report's line 13, the band and the venue (MJ-09): under a majority of three, a dissolved band no longer blocks the deal's end.

## 11. Friction and breaking

INFERRED, each with the rule's number and the session's lean. What `ending-k-of-n-named`'s §11 answers from draft 1 (its F1, F3, F4, F5, F6) is answered here the same way; its F9 (a pointer attempt under Terms that name a record: MJ-25, MJ-26), F10 (how many keepers an answer about a pointer rests on: MJ-13, MJ-27) and F11 (the qualifier of valid and not valid) are this cMIP's too, answered alike.

- **F1, 5.4.2 and his words.** Of 28 November, 15:31: "That agreement cannot come to an end unless all parties agree. (Unknown parties excluded, they remain covered by terms)"; of 29 November, to DubLaw's question whether those words bind every agreement or state the default: "It’s B. Everybody agreed to the condition so it’s fine" (MOR's ledger at `d804da78`, line 723). Answered: a majority is a scheme the outvoted party signed (his 08:58 of 28 November). Draft 1's one question to him is closed; nothing here goes to him.
- **F2, 5.3.2: `n` from the bytes.** A party that can no longer sign (a dissolved agreement, 5.5.3; a key gone for good) stays in `n`: with `n = 2`, a lost party blocks for ever, as under the default (MJ-24). The core gives no way to tell who is present, and 5.4.5's commentary says a party's end "dissolves nothing and releases no one". *Lean*: bytes only, unchanged.
- **F3, 5.9.4: parameters given to a cMIP that takes none.** The session reads a socket that holds parameters this cMIP does not read as one whose Terms do not supply what the cMIP needs, a bare socket, and so invalid under 5.9.4; another honest reader could say 5.9.4 speaks of needs the Terms must supply, not of surplus, and keep draft 1's not valid for every attempt, or ignore the parameters. *Lean*: invalid, with `ending-k-of-n-named`'s F2; one answer for both cMIPs. A question for DubLaw, in the report.
- **H1, A3 and D5.** The majority's number has no line and no D5 (no parameters); the verifier's answer beside the line carries it (§7). *Lean*: as §7 says; no new line asked of the header.

**Shared with `ending-k-of-n-named`, word for word** (this cMIP's name and prefix apart): the block "Beneath: the grammar's" (R4, R5, R6, R8, R12) and R11; checked by `diff` in the report.

*Licence: CC BY 4.0 (`LICENSE-DOCS`), as every document of this repository. Author: Nobody, allegedly.*
