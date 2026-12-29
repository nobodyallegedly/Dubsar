# The default ending condition, read

*Built on the MIR's rewrite (MOR 1fd7fd55, docs/mir/next/MIR.md, sha256 1e887822…), a draft, not a frozen core.*

*DubLaw, wave 1, session B, 29 December 2026. Author: Nobody, allegedly. CC BY 4.0 (`README.md`, `LICENSE-DOCS`). **Not a cMIP**: a reading of rule 5.4.2(e), the default a verifier applies where Terms leave `condition` empty, with vectors and a checker. Draft 1 was a cMIP, `ending-every-known-party` (`reports/dublaw/wave-4/B/ending-every-known-party.md`), whose one use was to name the default in a socket; the rewrite names the default itself, so the cMIP goes and the reading stays. Marks: TRACED, COUNTED, INFERRED, as in `ending-k-of-n-named-draft-2.md`.*

> **"We’re working towards a final draft."** (Nobody, allegedly, 10 December 2026, 16:59; MOR's `docs/decisions.md`, "Current wish".)
>
> **WARNING.** His words (MOR's `docs/decisions.md`): **"This version of agreements is not to be used bare. Big warning needs to be placed on it."** and **"If agreements it’s always a cMIP"**
>
> This reading is a draft, written on a draft: the rewrite is not pinned (`PINS.md` names it as the text he set Dubsar to read, and says of the MIR "Dubsar pins it after that, on the MOR lead's word"); it is written here on the lead's brief, under his words of 29 December (Dubsar's `docs/decisions.md`): 17:18, "The current text is at docs/mir/next/MIR.md on the MOR repo. You and the dubs should give it a read in relation to your roadmap"; 17:25, "Dubsar now has center stage, MOR codemeister has a little session, but it won’t change the text."; 17:28, "Last round of building was instrumental in finding gaps and issues in the core. This will be more of that, all while getting ready for release."

**This reading rests on one stand-in, F2** (`stand-ins.md`, section 1, "F2, the default's wording"): whether an assent to the Terms of a new agreement whose closing pointer names this one is "an act of its own that names this agreement" (5.4.2(e)), as rule 5.5.1(c) says it counts "toward that agreement's ending", or whether the default reads the words of (e) alone, under which the pointer's assents name the new Terms and not this agreement, and no closing pointer ever meets the default. DubLaw's read of the rewrite (`reports/dublaw/mir-next-read-2026-12-29.md`, §5, F2) and the MOR lead's note of 29 December (L1, "Real", with a proposed wording) both lean to the first; the MOR lead's answer, when it comes, may change this reading, and every vector that rests on it is marked `rests_on: ["F2"]` (13 of 31, COUNTED; the checker refuses a case that counts a pointer's assent without the mark, and a mark where none is counted). Nothing enters this text from the stand-in's file beyond that one line.

**Ground, checked**: as `ending-k-of-n-named-draft-2.md` states it (MOR main `1fd7fd55`, sha256 `1e887822…` computed; MOR's lead documents at `3d6300a`, its ledger at `87f7783`; Dubsar main `71785015`). It rests on no counter signature, no clock, no `under`, no report block, no keeper's order and no witness act (MOR's `docs/lead/removed-from-the-core.md`).

## 1. What the default is

Rule 5.4.2(e), quoted whole (TRACED): "**Where the socket is empty, the default: the condition is met where every known party has signed, among the acts of (a), an act of its own that names this agreement, each party by its own key or, for a party that is an agreement, by an act counting in its name (rules 5.12.2 and 5.5.1); a verifier answers valid, naming the default, "by default"; where one is lacking, the condition is not shown met, never not valid.**" And its stated cost, in the rewrite's own words beneath the rule: "under the default, one known party gone for good, its signing key lost with no rotation to come, means the agreement can never be dissolved. The core has no act for it; Terms that want another way out name a condition." A cost stated and not fixed by a rule, on his word (MOR's `docs/decisions.md`, "Three traps on the way out are stated as costs, not fixed by rules", 12 December 2026, 14:48–14:50; arrived at, to check: "the three are stated as costs, each once, where its rule stands"; his answer: "It is fine."); rule 5.4.5's commentary names it again: an agreement with a party gone for good "ends only as its condition allows, which is the stated cost under rule 5.4.2".

So the default is the grammar's, not a cMIP's: **Terms leave `condition` empty** (Agreements, §3: "an empty socket is the field left out, and the default this part gives the field then applies"; field 13 absent); the answer is **valid, by default** or **not shown, by default**, never not valid; **no socket, no fingerprint, no parameters**; nothing for a verifier to lack and nothing for the Terms to supply. Draft 1's cMIP differed from the default in exactly two cases (its §10: parameters given, the cMIP lacking), both of which an empty socket cannot have; the rewrite's A3 labels `empty` with the default, "by default" (Agreements, §8), so a reader sees the default named without a cMIP. The reading below says what a verifier does under (e), case by case, in the frame's words.

## 2. The reading, rule by rule

Each line names the rule it reads; INFERRED where the words leave a choice, with the lean.

- **D-1. Of whom.** Every **known party** of these Terms, 5.3.2: "the parties `parties` names as signers or as agreements, the signer of the Terms among them, and no one else"; a role is not one, and "an assent that fills a spot makes its signer no known party, whatever the words say". A filling's holder has no say (5.11.4) and is never asked. A known party who also fills a spot is asked once, as a known party. `n` is read from the bytes; a party gone for good stays among them (the stated cost, §1). TRACED.
- **D-2. Which acts.** "among the acts of (a)": the attempts the verifier gives, the acts it left out already gone (5.4.2(a); not at the keepers, 5.9.2 and 5.9.3; a forked line, 5.6.2; unanchored where the Terms name a record, 5.9.5). INFERRED, the reading of "among": **each closing pointer is read alone, the Statements of a dissolving kind together**, as (a) gives them ("each closing pointer one attempt, read alone"); a verifier never adds a pointer's signatures to a Statement's. A question for the MOR lead (`report.md`, §7): (e) says "among the acts of (a)" of all the attempts at once, while (a) gives them apart; the vectors read apart, and no vector turns on the difference.
- **D-3. "an act of its own that names this agreement".** (i) A Statement within this agreement names it in `terms` (field 1): a known party's own Statement of a dissolving kind, carrying no `for`, is its act (5.5.1(a)). (ii) (e) itself: "each party by its own key or, for a party that is an agreement, by an act counting in its name (rules 5.12.2 and 5.5.1)". An act carrying `for` is the act of the agreement it names, never its signer's (5.5.2); the party agreement x has signed where 5.12.2 says so: by a power of the act's sort answering valid (task 20, taken as given), or by every one of its signers, "one signing where their payloads hold the same bytes at fields 1, 2, 3, 9, 10, 11 and 12 and their `for` is the same, and not otherwise"; x's Terms not held, unchecked; x dissolved, no act made for it counts for anything new (5.4.4). (iii) **A closing pointer**: the new Terms name this agreement in `closing_pointer` (field 21); the Terms act is its signer's assent (5.2.1) and the assents to them are "that party's act toward that agreement's ending, and as nothing else, with no power asked" (5.5.1(c)); whether such an assent is an act "that names this agreement" is **F2**, the stand-in; this reading counts it, and marks every case that does. A pointer's signature counts only in the name of a party the new Terms name "as signers or as agreements, never a filling" (5.4.4). TRACED but for F2.
- **D-4. Valid, by default.** Every known party having signed one attempt: **valid, by default** ("a verifier answers valid, naming the default"); as shown, naming how many keepers it rests on where the Terms name keepers (5.9.3), or as anchored where they name a record (5.9.5). The condition met "is not yet dissolved" (5.4.2; 5.4.3). TRACED.
- **D-5. Not shown, by default.** Any known party's act lacking on an attempt: **not shown**: "where one is lacking, the condition is not shown met, never not valid"; as shown or as anchored. So under the default there is no "not valid by the bytes": a pointer whose own Terms name two of the three parties is not shown (EK-03), and a party gone for good is not shown for ever (EK-26), where `ending-k-of-n-named` answers not valid (KN-R10, KN-R9). TRACED.
- **D-6. Unchecked.** Where the answer turns on what the verifier lacks (a kind's cMIP, task 23; a power's cMIP, task 20; a party agreement's Terms, 5.12.2; whether an act is at enough of the keepers, 5.9.2; whether a pointer's Terms are complete, task 19): **unchecked**, naming what is lacking (the frame, §5); no qualifier. The default itself is never lacking: no socket, no cMIP (5.4.2(g) never applies). TRACED.
- **D-7. Not the default's.** Terms whose socket names a cMIP ask that cMIP (5.4.2(c), (d), (g)); the default answers nothing for them, and its words (valid by default, not shown) are never given of them. A cMIP's parameters out of form make the Terms invalid under 5.9.4 (`ending-k-of-n-named-draft-2.md`, §4), never fall back to the default. TRACED; the vectors EK-13 and EK-14 carry it.
- **D-8. Beneath, the verifier's.** A pointer before its Terms are complete is not put to the condition (5.4.4; EK-24); no attempt given, nothing asked, the agreement "stays not dissolved as shown" (5.4.4, 5.4.3; EK-33); two attempts that each meet the default are ordered by the record or by knots, else a fork (5.4.5; EK-10, EK-21, EK-22, stated beneath each case and not checked); a filling's holder is reached by no answer (5.11.4; EK-05); an act after the dissolution counts for nothing new (5.4.4, 5.5.3). TRACED.

## 3. Draft 1's answers against the default, case by case

Draft 1's §10 compared the cMIP `ending-every-known-party` with the default under draft 26; the body of this reading is that table, re-read under the rewrite. COUNTED by the checker (`vectors/the-default-ending-condition-read.json`): the draft 2 column is what each case expects and the checker computes. "F2" marks a case that rests on the stand-in.

| Case | What happens | Draft 1 (the cMIP, draft 26) | Draft 2 (the default, the rewrite) | What changed, and why |
|---|---|---|---|---|
| EK-01 (F2) | all three sign the new Terms pointing to the deal | valid, as shown | valid, by default, as shown, resting on the new Terms' keeper | the pointer's assents under 5.5.1(c); as shown names the keepers (5.9.3) |
| EK-02, EK-03 (F2) | two of three sign; the new Terms name two of three (v38 1.9b) | not shown | not shown, by default, as shown | the same word; (e)'s "never not valid" |
| EK-24 | one party's pointer: Terms naming the three, signed by one | not shown | **not put**: the new Terms are not complete, so the pointer is not yet put to the condition (5.4.4) | draft 26 had no completion gate on the pointer |
| EK-04 | every party's own ending Statement | valid | valid, by default, as shown | kind's dissolving declared, task 23, an input |
| EK-05 | an offer: the one known party's Statement; a buyer's filling | valid; filling not reached | valid, by default; `fillings_not_reached` the buyer (5.11.4) | the same |
| EK-06, EK-07 | a party agreement signs by both its signers; by one (v38 2.6) | valid; not shown | valid; not shown | 5.12.2 now says it: one signing, same bytes at 1, 2, 3, 9, 10, 11, 12 |
| EK-08 | the party agreement (the band) is dissolved | not shown | not shown, by default: no act made for it counts for anything new (5.4.4) | the stated cost in the open; KN-29 and MJ-09 are the way out |
| EK-09 (F2) | "we use" signed by "we are" by its power (v38 3.9am) | valid | valid, by default; the power's answer taken as given (task 20) | an assent with `for`, 5.5.1(b), 5.12.2 |
| EK-10, EK-22, EK-21 (F2) | two pointers, each by all three: unordered; one shown after the other; order through a missing act | fork; valid; unchecked | **each attempt valid, by default**, alone; beneath, the verifier's: a fork (5.7.2); the first dissolves, the second counts for nothing (5.4.5); unchecked (5.8.3) | ordering left the condition (5.4.5): the default answers each attempt |
| EK-11, EK-12 | a forked line of acts; an act off its keepers | not shown; not shown | not shown, by default, the forked or off-keeper act **left out by the verifier** (5.4.2(a); 5.6.2; 5.9.2) | left out is said by the verifier, which and why; EK-12 rests on 1 keeper |
| EK-20 | a fork of the line after the ending | valid | valid, by default; the fork does not reach back (5.7.3), beneath | the same |
| EK-15, EK-16 | a counter signature after the completion; unordered | valid; not shown | **struck**: the counter signature left the core; his word of 28 December, "Drop it. Signing a contract cannot be back tracked only the contract clauses can free the signer from any pending obligations" | no act cancels an assent |
| EK-17, EK-23 (EK-17: F2) | an agent for a party, its power valid; not valid | valid; not shown | valid; not shown: the party is a **mandate agreement** named as a party from the start, its member's act carrying `for` it (5.5.2: "No one acts in a person's name"; the frame, §4) | draft 1's "under P for Ben" is gone with `under` |
| EK-18 | a Statement of a kind whose cMIP is lacking | unchecked | unchecked (task 23) | the same |
| EK-19 | a stranger signs a Statement too | valid | valid, by default; the stranger no known party (5.3.2), counted for nothing | the same |
| EK-13 | the socket carries parameters | not valid (EK-R3) | **not the default's**: the socket names a cMIP; its parameters are that cMIP's, and out of form they make the Terms invalid (5.9.4) | the two cases where draft 1 had to differ from the default |
| EK-14 | the verifier lacks the cMIP named | unchecked (5.5.2(g)) | **not the default's**: unchecked is the verifier's answer for that cMIP (5.4.2(g)); the default answers nothing | |
| EK-25 (F2; from KN-07) | the fourth film's deal, on the default, Dee not signing (v38 1.10) | not shown (counted among the k-of-n vectors) | not shown, by default; moved here, the question being the default's | |
| EK-26 (F2), new | a known party gone for good; the others sign the pointer | | not shown, by default, as shown; never not valid; the stated cost | |
| EK-27, EK-28, new | a party agreement signs the pointer by one signing; its signers' acts differ in content | | valid, by default (F2); not shown: not one signing (5.12.2) | |
| EK-29, new | a party agreement signs a Statement by a power of the kind's sort | | valid, by default (task 20 taken as given) | |
| EK-30 (F2), new | two parties, each assenting to the new Terms, and nothing else | | valid, by default: the pure F2 case, an assent counted as the party's act | |
| EK-31 (F2), new | the Terms name a record; two pointers, one with every assent anchored, one with an assent unanchored | | the first valid, by default, **as anchored**; the second not shown, as anchored, the unanchored assent left out (5.9.5) | |
| EK-32, new | the Terms name two keepers; every party's Statement at both | | valid, by default, as shown, resting on 2 keepers (5.9.3) | |
| EK-33, new | no pointer, no Statement of a dissolving kind | | no attempt given; not dissolved, as shown (5.4.3), the verifier's | |

**What the table says in one line**: the default and draft 1's cMIP answered alike in 22 of 24; under the rewrite the cMIP is gone, its two differing cases (EK-13, EK-14) are a named cMIP's cases, two cases are struck with the counter signature, and the default's answers change word in three places only: the fork and the ordering leave the condition (EK-10, EK-21, EK-22), the pointer's completion gate holds EK-24 back, and "left out" is the verifier's say (EK-11, EK-12). Every other answer keeps its word.

## 4. The stated cost, and the way out

What the default costs is in 5.4.2's own words (§1): one known party gone for good, and "the agreement can never be dissolved" (EK-26, EK-08). Terms that want another way out name a condition: `ending-k-of-n-named` ends on `k` of the parties named (KN-38) and cannot avoid fewer than `k` left (KN-39); `ending-majority-known-parties` ends on more than half (MJ-23) and cannot avoid fewer than a majority left (MJ-24). Each is a cMIP, under his word "If agreements it’s always a cMIP", and each binds a party who did not sign the ending only by the condition it signed: "It’s B. Everybody agreed to the condition so it’s fine" (MOR's `docs/decisions.md`, "DubLaw's six, wave four").

## 5. Header lines

A3 `ending`: `empty`, which a client labels with the default, "by default" (Agreements, §8); "a default a cMIP gives itself is never so labelled". The verifier's valid, by default, and not shown are displayed beside the line, never written in a header. No D-lines: no cMIP is in the socket. Draft 1's H1 (named, the default says less than empty) is answered: there is nothing to name.

## 6. Vectors and checker

`vectors/the-default-ending-condition-read.json`: **31 cases** (COUNTED; `cmip: null`): draft 1's 24 less EK-15 and EK-16 (struck), 22 re-expressed, plus EK-25 (from KN-07) and eight new (EK-26 to EK-33). Each case holds the acts as maps keyed by the rewrite's field numbers, the other sockets' answers as inputs (`given`), what the verifier left out and why (`left_out`), the verifier's order where two attempts stand (`beneath`, stated, not checked), the question, and the expected answer per attempt in the frame's words with its qualifier; `rests_on: ["F2"]` where the case counts a pointer's assent. Test names only (`stand-ins.md`, section 3); no bytes, no key.

**The checker**: `node tools/dublaw/wave-1/endings/the-default-ending-condition-read/check.mjs`, from the repository root; plain Node, no dependency; exit 0 only where every case passes; prints passed, failed, total. It is not a verifier of the core: it computes only what this reading says the default does, and takes every other socket's answer as given. It requires the F2 mark exactly where a pointer's assent is counted.

## 7. Suite steps

v38 (MOR `c894ab4c`, pull request 373's branch, not in this session's clone of MOR: the steps are taken as draft 1's §11 reports them) is on draft 26; re-read under the rewrite, the steps that run on the default:

| Step | Under the default, the rewrite | Vector |
|---|---|---|
| 1.1 | nothing ends the deal; A3 `empty`, "by default" | none needed |
| 1.9b | two of three sign the new Terms: not shown, by default; the pointer closes nothing (v38's words as draft 1 quotes them: "The pointer closes nothing") | EK-02, EK-03 |
| 1.7 | every party signs: valid, by default; one party's pointer: not put, the new Terms not complete (5.4.4) | EK-01, EK-24 |
| 1.9d | each pointer closes only with its own parties' assents; the investor, no party, counts for nothing | EK-19 (as a Statement) |
| 1.10, the fourth film | Dee does not sign: not shown, by default | EK-25 |
| 2.6 | the ownership agreement signs by its co-owners, one signing: valid; one co-owner: not shown | EK-06, EK-07 |
| 3.9am | "we use" whose only party is "we are": Terms with no signer are invalid (5.3.1, as in draft 1's F3); written with a member beside "we are", "we are" signs by its power | EK-09 |
| 9.6 | the parties end it by Statements: valid, by default; the payment's place is Money's | EK-04 |

## 8. Friction and breaking

INFERRED, each with the rule and the session's lean.

- **F2, the stand-in**: §0 and `stand-ins.md`, section 1. *Lean*: the assent counts (5.5.1(c) is written for this), and (e) should say "an act of its own toward this agreement's ending (rule 5.5.1)", or name the pointer's assents; the MOR lead's wording (his note of 29 December, L1) does. For the MOR lead's gate (`principles.md`): the session finds no line there that answers it; the nearest, "The known parties are protected by their signatures, or the signature scheme they agreed to.", says whose signatures protect a party, not which act counts as its signature toward an ending; the lead decides whether it reaches him.
- **F3, (e)'s "among the acts of (a)": one attempt or all.** D-2. If every known party has signed, but across two pointers and not on one, (e) read pooled is met and (a) read apart is not. *Lean*: apart, as (a) gives them and as 5.4.5 presumes (two attempts each meeting the condition); a word in (e), "on one attempt", would close it.
- **F4, "never not valid" against the bytes.** A pointer whose own Terms name too few parties can never meet the default, yet the default says not shown for ever (EK-03), though no act to come can meet it. *Lean*: as written; the cost is named in the rule, and a named cMIP answers not valid there (KN-R10). Draft 1's F1, now the core's own choice.
- **F5, the mandate.** Every "agent for a party" in v38 and the templates must be a mandate agreement named as a party from the start (the frame, §4; 5.5.2); breaking for the suite's next edition, not for the core.
- **F6, 3.9am**: Terms whose only party is an agreement have no signer: invalid under 5.3.1. Breaking for the collective templates ("we use"), as draft 1 said.
- **H1**: answered (§5).

## 9. Licence

Text: CC BY 4.0 (`README.md`, `LICENSE-DOCS`). The vectors with it. The checker: MIT or Apache 2.0, at your choice (`README.md`; `LICENSE-MIT`, `LICENSE-APACHE`). Author: Nobody, allegedly.
