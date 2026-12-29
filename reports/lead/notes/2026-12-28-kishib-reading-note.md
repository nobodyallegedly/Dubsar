# Kišib's new-Agreements files, read against the MIR: a reading note for wave 1

*The Dubsar Suite lead, 28 December 2026; wave 0 of `docs/plan.md`. The files are held at `reports/lead/held/kishib-agreements-new/` (taken from MOR's branch `claude/verifier-3` at `c625dd77`, byte for byte; its README has the provenance). Read against the MIR at MOR main `c3a90b71` (`docs/mir/MIR.md`, sha256 `eb18dae5…`); the rewrite under his read (`docs/mir/next/MIR.md`) is in scribe passes and not read here. A reading, not a build: nothing is pinned, nothing changed in `clients/kishib/`.*

## 1. In plain words

In November, Kišib learned to write, check and sign the acts of the Agreements written from scratch, as they stood then (draft 25, encoding 2). The way it does it is the part to keep: the app asks through the runner, or the person types the command; Kišib builds the bytes with the core's own builder, signs a draft with a throwaway key, runs the core's checker on it, refuses with the rule named if it fails, shows a screen of what the act is and what signing it means, signs with the identity's key only when the person says so, and checks the signed act once more before it leaves. An agreements act always asks; there is no standing yes. The screen says what a pass means and what it does not.

What changed under it is the text. The MIR's Agreements chapter keeps the two acts (Terms, the Statement) and the Statement's kinds, but it writes them in encoding 3's bytes with `for` as a common field, drops `under` and the report act, gives the verifier's answers in the frame's words, and, most of all, has a way out that draft 25 said it lacked. So the files are a shape with the wrong words in it. The mending is a rewrite of their words and vectors inside a shape that holds, plus one new question about how a draft is checked before signing (§4, finding 6).

## 2. The shape that holds (the lead's reading)

- The two doors (the runner's `agreements: { act, input }` with `held` and `termsWords`; the command line `specs | build | check | sign`), the always-ask, the refusal with the rule named, the check after signing, the screen in the panel and in Waiting, the words shown only where handed and matching.
- The test's method: every valid vector signed again through the runner by a test identity Kišib holds and passing the checker with the vector's notes; every invalid vector refused with the vector's rule, nothing signed or left waiting; chained vectors signed in their signers' sequences; the command line answering verdict and rule and exiting 1.
- The report's rule: a pass means only that the bytes are well formed and signed; the grammar's answers are the verifier's and are said with their qualifiers.

## 3. What changes at the pin, item by item

1. **The bytes.** Encoding 2 → the MIR's: encoding 3's rules E1 to E28, and `for` at the inside's key 11, not in the payload (the frame, §3; `core/src/act.rs` already has `for_` at MOR `517df403`). `NEW_SPECS` (two spec hashes of encoding 2) → the one specification `AGREEMENTS`, type 0 Terms, type 1 Statement; its value waits for the frozen text (the MIR's §3), so the mending keeps it a constant read from the core, never typed.
2. **`under` goes** (removal list, row 5): `statementFields`, the runner's reading of `for`/`under`, and the screen's G5.1(b) line.
3. **The report act goes** (row 9): `agreementsNewReportPayload`, `reportFields`, the `report` word of `build` and `sign`, the test's report round trip. Report blocks are Statement kinds a cMIP defines (task 23), DubLaw's.
4. **The Terms' fields** are the MIR's: `parties` (a signer, a role with its spot socket, or an agreement by its root), `authors`, `body` (the words' act id and the body's socket), `relies_on`, `closing_pointer`, `completion`, `powers` (sort and socket), `keeper` and the keepers' socket, `anchoring`, `bake` and `bake_at`, `condition`, `amount`, `previous`. `termsFields` rewrites to that list; the receiver's two forms of encoding 2 go.
5. **The Statement's fields**: `terms`, `kind` (`assent`, `counter_signature`, `contest`, `resolve`, or a socket), `content`, `role` (an assent filling a spot), `previous`, `relies_on`; a resolve names `resolves` and `continues` (5.12.4).
6. **The grammar's lines** (`agreementsNewAsk`: `in_force`, `bound`, `resolution`, G-rules) → the frame's answers: shown, not shown, unchecked; valid, not valid; dissolved, not dissolved; met, not met; disputed, both sides named; the qualifiers as shown, as anchored, relied on, set aside (the MIR's "The answers"). What Kišib asks before an assent becomes: in whose name the act will count (5.6.1), whether the Terms are complete (5.4), what the ending condition is and whether it is the default (5.5.2(e)), and, before a resolve, which tips it sets aside (5.12.4).
7. **The screen's "what you can always do"** is rewritten from the MIR: an act counts in your name only as 5.6.1 says; your counter signature cancels your own assent and no one else's, and sets nothing aside (5.4.5); a contest is made within any agreement, dissolved or not, and is shown either way (5.14.1); Terms are never replaced (5.5.1); **the way out**: the parties dissolve an agreement by a new agreement whose closing pointer meets its ending condition, by default the signature of every known party (5.5.2(e), 5.5.4), and no particular server or software need remain for that (§1). The line "No default way out" goes; what remains true is that the ending condition is set in the Terms.
8. **The author's assent.** The Terms act is its signer's assent to them (§3, "An author's first act"); the screen's line that stating Terms is not agreeing to them reverses, and the author assents no second time.
9. **The eight functions.** Makers and readers of the acts may return to MOR's build when asked; the computing ones are Dubsar's to carry in its own `wasm/` crate (wave 1, item 4), built from the verifier MOR's PR 658 put on main (`tools/agreements-check`), not from verifier 2's.
10. **The vectors**: encoding 2's 44 valid and 116 invalid → the MIR's, whichever set the codemeister names at the pin (`core/vectors/agreements-26/` today, the MIR's own when written). The counts in the test and the report are numbers, to be recounted by code.

## 4. The report's eight findings, against the MIR

| # | The finding (15 November) | Now |
|---|---|---|
| 1 | draft 25 has no "what the person can always do" and no way to leave Terms in force | answered by the text: dissolution by a new agreement with a closing pointer (5.5), and the protective rules of 5.4.5, 5.6.1, 5.14.1. The screen's block is written anew (§3, item 7) |
| 2 | which signatures bind a person to Terms is not said | answered: the Terms act is its author's assent; the others assent each in an act of their own (§3, "An author's first act") |
| 3 | the words of Terms are only a fingerprint in the bytes | stays, changed: `body` names the words' Text act by act id (5.2.2), so Kišib can fetch them by id where it has a home to ask, and show them; the lean to refuse without them is for the mending, with DubWeb |
| 4 | an assent whose Terms Kišib was not handed can be signed | stays: the one place short of the client rule; one line in `screen` to refuse, his or the lead's to choose |
| 5 | an act for a collective is not read where the runner reads it | moot: the collective left the core (row 1); `for` is the common field and the runner reads it |
| 6 | the check before signing relies on E1's present reading (a draft signed with a throwaway key passes) | **settled 29 December** (the MOR lead, 18:50, on the lead's D2): the checker reports each part's answers on one act apart, never folded, noted in MOR's `docs/state-of-mor.md` for the first post-merge code session; under the rewrite's Identity rule 7 a draft whose binding is not held is unchecked for Identity, and Agreements' answers are read beside it. Earlier reading: **live.** Identity, rule 5: a verifier MUST check that an everyday act's binding names an act of the signer's chain that bound that key and counts. A throwaway key has no binding, so a MIR verifier rejects the draft. Two ways, to settle at the pin: a check of the payload before signing, offered by the core (a question for the MOR lead through the pin's runbook); or the report's own fallback, sign with the identity's key and withhold the act until the check passes |
| 7 | the grammar's answers are about the draft, not the act signed | holds, in whichever way 6 is settled |
| 8 | a report's one leg is not in its bytes | moot: the report act is gone |

## 5. For the runbook

`docs/move/next-pin.md`, step 6 (tests in order) gains Kišib's line: apply the four patches, place the three files, rewrite by §3, run `test/agreements-new.test.ts` against the pinned vectors, and settle finding 6 before the first Terms act is signed by a test identity. Nothing of this is started before his word.
