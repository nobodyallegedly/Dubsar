# DubLaw, wave 5, J2: a judge, draft 2 — the session's report

*DubLaw, wave 5, session J2, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. Built to DubLaw's spec J2 (`reports/dublaw/wave-5/spec-judge-draft-2.md` on `claude/dublaw-w5-endings` at `c02ab787`), with `ground-p18.md`, `seams.md` and `spec-contests-draft-2.md` beside it. Marks: TRACED, COUNTED, INFERRED.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) And: "If agreements it’s always a cMIP".

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

## 1. In plain words

The judge is the same judge as in draft 1: Terms name a chain of judges, each with a period on the clock; a party contests; the judge whose turn it is decides, or declines and passes the matter on; silence decides nothing. Draft 2 brings it to the Agreements pass of 2 December. A decision is now made for the agreement with one field, `for`, naming the agreement; the old second field, `under`, is gone, and a decision that still carries it is not an Agreements act at all. The judge need not be a party, and the text now says so on the core's word. A decision may name one of two new kinds of contest, the buyer's and the baker's, and decides the matter that kind gives: for a buyer, one matter per receipt, however many times she contests it. Where the contest is a buyer's and the judge decides for her, the decision may carry an amount; whether it is more than she paid is the refund's rules to check. A buyer who lets her contest go does not stop the judge: a later decision is still valid, and nothing more is owed by it. A decision counts only where the Terms say the agreement's acts are kept. And the one thing draft 1 could not do, deciding a contest after the agreement's ending, is answered where it can be: an undecided buyer's contest keeps the agreement from dissolving, so the judge's power still counts; only a contest made after the dissolution stays beyond any judge, a cost the core has stated. A decision never reaches a buyer's filling; it binds the known parties toward her.

## 2. The ground, checked

Every hash was checked before reading; all matched (TRACED, by `sha256sum` over `git show <commit>:<path>` in a clone of MOR beside Dubsar):

| Text | Commit | SHA-256 |
|---|---|---|
| Agreements draft 26 (P18) | `bbcdb0a0` | `8f54292397f8d93c811a17e4a6c83e2faac96cc76a9544d18c03a59cbe157d7a` |
| Money draft 15, third pass | `31cdcbf0` | `36779977bb6a741fd99b8ce068256df5dfab044733fb21af6d105f194605170d` |
| The header, draft 2 | `54e5566a` | `7c73a115a2894451f38029a870b572ee367d51cc8876fab5e92aa974725bd0d7` |
| The freeze test suite v38 | `c894ab4c` | `18d5f16bb4e44bbcf82f0219a41f86afbf0a6703dcd37539cccd11e99123517d` |
| MOR main | `a6ef4e61` | `docs/decisions.md`, `docs/lead/principles.md`, `docs/lead/what-stands-now.md`, `docs/lead/notes/2026-12-02-answers-dubsar-two-reports.md` |

Also read, at `bbcdb0a0`: the companion's "For the Dubsar Suite (P18, 2 December)", scenarios 8.41 to 8.45, 7.4, "What left draft 26 on 2 December, and where"; `encoding-3.md` (its open items). Nothing of MOR later than these was read; nothing was written to MOR. Dubsar: `PINS.md` at main `3a924d7`; draft 1 on main; the contest kinds at `d15e688`; DubPay's plan at `77a2c53`, "Session B".

**Draft 1's checker was at** `tools/dublaw/launch-set/judge/check.mjs` on main (placed there by the move's step 2, commit `1dde7a9`); its header still points at `reports/dubsar/dublaw/wave-4/I/`, the path before the move. Rerun on draft 1's vectors before anything was changed: 48 of 48 match (COUNTED).

## 3. What was written

Under `reports/dublaw/wave-5/J2/`, started from draft 1's files, copied; draft 1's own files are untouched:
- `judge-draft-2.md`: the text, in the thirteen parts of `docs/dubs/cmip-form.md` (title and warning, then parts 1 and 3 to 12 as the form's 3 to 13; part 2, the award, is draft 1's record kept), rules J-0 to J-13, every answer in draft 26's words, every rule marked TRACED or INFERRED.
- `stand-ins/`: `kinds.md` (the decision kind, its content closed; the two contest kinds, read from C; the release kind, DubPay's), `declaration-form.md`, `clock-and-anchoring.md` (carried; `env.ended` and `env.not_at_where` added), `obligation-part.md` (new: what the body's part reads, cited from C and DubPay, for 5.6.4 at the seam), `money-amount.md` (new: Money draft 15's amount form, for J-12).
- `vectors/judge.json`: 74 cases; draft 1's 48 with `under` removed from every decision, 26 new.

Under `tools/dublaw/wave-5/judge/`: `check.mjs`, draft 1's checker changed to the new rules, plain Node, no dependency; its first lines say it checks the text against its vectors and is not a verifier of the core; it plants one wrong expectation in memory on every run and shows it is caught.

Not written: the contest kinds, the band's ending condition, DubPay's refund. A contest of the buyer's or the baker's kind and a release appear only as acts the vectors hold.

## 4. The eleven items, each done or not done

| # | Item | Done? | What changed |
|---|---|---|---|
| 1 | The pins | **Done** | Title line names draft 26 at `bbcdb0a0` and Money draft 15's third pass at `31cdcbf0`. Every TRACED quote reread at the pin; three corrected (section 5 below). |
| 2 | J-1, `for` alone | **Done** | Part 1's "How it binds" rewritten on §1, 5.1.2 and 5.6.3: `for` names the root, no `under`; the agreement's signature; counts in the known parties' names, never the judge's own. J-1 reads `for` alone. A decision carrying `under`, or `for` holding a signer's identifier, is **not an Agreements act** (§4.1, case 1), said before the rules. Every decision in the vectors lost its `under` field (an act change, no answer change). New cases `j-under-present`, `j-for-names-signer`, `j-for-other-agreement`. |
| 3 | The judge need not be a party | **Done** | Part 3: TRACED to the companion's "who holds a power is the cMIP's, and no holder need be a party" and scenario 8.42 (draft 1 had it INFERRED). Case `j-judge-no-party`. |
| 4 | Draft 1's F1 answered | **Done** | Part 4's "Produces" quotes K3's row at the pin, "For a power whose acts answer a matter: the matter's state, per clock". F1 is one line in part 12, "answered by the pin". The declaration stand-in says it is no longer a need beyond the row. |
| 5 | J-2, which contests | **Done** | J-2 names a Statement of kind `contest`, or of a K7 kind whose cMIP declares it a contest (§4.3), the buyer's and the baker's among them (BC-2, KC-2); the matter is the kind's (BC-5: one per signer and receipt, the receipt in `settlement`, BC-3). Standing reads "its signer or the agreement its `for` names" (5.14.1 at the pin): `j-contest-for-agreement`. For kind `contest` and the baker's kind, which give no matter, the contest itself is read as the matter: said as a reading (F7), not a rule. Cases `j-buyers-contest`, `j-buyers-contest-kind-not-held`, `j-buyers-contest-no-receipt`, `j-bakers-contest`. |
| 6 | The decision's `content`, closed; J-12 | **Done** | J-5 now closes `content` to `outcome`, `favours`, `grounds`, `amount` (favours absent for `declined`; an amount in Money's form). **J-12** (MUST): an amount only on a decision of a buyer's-kind contest favouring its signer's side (her position, or the `role` of the assent the contest names, 5.10.2); any other, **not valid**; above what the receipt moved is DubPay's (its item 4), not checked here. Cases `j-buyers-amount`, `j-buyers-amount-above-moved`, `j-amount-against-buyer`, `j-bakers-amount`, `j-amount-bare-contest`, `j-amount-out-of-form`, `j-content-extra-key`, `j-decline-with-favours`. `stand-ins/kinds.md` and `stand-ins/money-amount.md` carry the forms. |
| 7 | J-13, a release before or after | **Done** | **J-13** (MUST): a release of the one owed (DubPay's kind, `waived`) undoes no decision and stops none; a decision after it is **valid**; what is owed is the obligation part's; nothing is owed where the one owed released it; J-7 stands. The judge reads no release; the checker names J-13 beside a valid decision where the vectors hold one. Cases `j-after-release`, `j-release-after-decision`. |
| 8 | Draft 1's F2 answered at the seam | **Done** | Part 6, "The dissolution": 5.6.4 as pinned ("acts enough for the agreement to be dissolved (5.5.3)") with 5.5.3's "If open obligations are not met, the agreement cannot be dissolved"; an undecided contest with standing inside its window is **not met** (BC-9), so the decision's power still counts. **`j-after-ending` walked again: answer kept** (not valid, 5.6.4, as shown). Tom's contest there is of kind `contest`, which no part of the body reads as an obligation, so nothing kept the agreement from dissolving; its `says` says so. F2 stays only for a contest made after the dissolution, a stated cost (8.45, the companion's 7.4). Cases `j-open-contest-not-dissolved`, `j-contest-outside-window-dissolved`, `j-contest-after-dissolution`; `stand-ins/obligation-part.md`. |
| 9 | The stated where | **Done** | Part 6 (beneath) and part 7: a decision counts only at the where the Terms state (5.8.2), by default at every keeper named (5.8.3): **not valid** by default, no act of the agreement; a contest not there is no matter (J-2). Cases `j-not-at-where`, `j-contest-not-at-where`, `j-at-where`. The answer word is a reading (F9, question 2). |
| 10 | J-10 and 5.10.7 | **Done** | J-10 rewritten: a decision counts in the agreement's name and its known parties', never the judge's own (5.6.3); it never reaches a filling, "no act is made for a person, a filling's holder included" (the lead, 15:23, as the spec quotes it; §4.3; 5.6.3; 5.10.7); the buyer's side is reached only through what the known parties owe her (5.10.6, quoted). `r-holder`'s and `r-known-party`'s `says` and grounds reworded; answers kept. F4 reworded to the pin. |
| 11 | The decision kind stays a stand-in | **Done** | `stand-ins/kinds.md`: `kind:test-decision`, `for` alone, `content` as item 6. |

Nothing stopped: no item was found undoable on the texts as pinned.

**Beyond the eleven, found while rereading at the pin, and said in the text, not acted on as rules:** the header draft 2's D5 (`parameters`) answers draft 1's "parameters take no line (question 23)" (part 8); the header's A2 still shows `under` and "the signer's `mid`" (F6, question 1); his decision "No authors line" turns draft 1's F3 from a question into a stated cost (F3, part 8).

## 5. TRACED quotes corrected at the pin (item 1)

| Where | Draft 1 quoted | At `bbcdb0a0` |
|---|---|---|
| Part 1, K3's one question | "Does this act, of the kind this power's sort names, count in the parties' names: was it made by those who may?" | "Does this act, of the kind or type this power's sort names, count in the agreement's name, and in its parties' names: was it made by those who may?" |
| Part 1, §4.2 `powers` | "a power whose sort is a K7 kind is for every Statement whose kind names that cMIP" | the same words, now followed by ", whatever parameters that Statement's kind carries"; quoted whole |
| Part 4, K3's "Accepts" | "the Terms that give the power; the act asked about (a Statement of that kind)" | "the Terms that give the power; the act asked about (a Statement of that kind, or an act of that type, made for the agreement); for sort `resolves`, the fork's tips; it may ask whether an assent in a given name counts, as K2 may (5.4.1, 5.4.5)" |

Also brought to the pin without a quote having moved: 5.6.4's measure (part 6: "acts enough for the agreement to be dissolved", where draft 1 paraphrased "after the agreement's ending"); 5.14.1's standing (J-2: "its signer or the agreement its `for` names", where draft 1 paraphrased "made in the name of a known party"); §6's list of what lies beneath every cMIP gains "dissolved or not dissolved, and met or not met (5.5.3)" (part 7). Money draft 15 is quoted only for the amount form (`stand-ins/money-amount.md`); its third pass moved none of those words.

## 6. Every draft-1 case whose answer changed

**None.** The 48 expectations of draft 1 are byte for byte those of draft 2 (COUNTED, by a comparison of the two files' `expect` objects by case id). What changed in them: every decision act lost its `under` field (item 2); every power names `fp:judge-draft-2`; the `says` of seven cases was brought to draft 2 (`j-wrong-fields`, `j-after-ending`, `j-ending-no-order`, `j-contest-stranger`, `r-known-party`, `r-holder`, and `j-after-ending`'s note on item 8). `j-after-ending` was walked again (item 8) and its answer kept, for the reason section 4 gives.

## 7. The counts, and what they are

Rerun from the repository root:

```
node tools/dublaw/wave-5/judge/check.mjs
```

It printed (COUNTED), its last line:

```
74 of 74 cases match (a count, not a check of the core); answer words given: fork, invalid, not an Agreements act, not shown, not valid, shown, unchecked, valid; rules named: 5.10.7, 5.14.1, 5.6.1(b), 5.6.4, 5.7.2, 5.8.2, 5.8.5, 5.8.6, J-0, J-1, J-10, J-12, J-13, J-2, J-3, J-4, J-5, J-6, J-7, J-8, J-9, §3.6, §4.1; planted wrong expectation caught.
```

and, before it: `planted: j-decide-in-turn with the expectation "not valid" in place of "valid": caught (FAIL, as it should be)`.

- **What is a count and what is a check.** "74 of 74 match" says the text's rules, written as code, give the answers its vectors expect. It is not a check of the core, nor of whether the rules are right. The checker reads JSON, never bytes; it takes the anchorings, the spot's answers, the ending condition's answer and the keepers' fetch answers from the vectors by hand (`stand-ins/clock-and-anchoring.md`), and reads the contest kinds' matter and the body's part as stand-ins, not as their own checkers do.
- **Did any case not match at first?** No. The first run of the changed checker on the changed vectors matched 74 of 74. So that a pass means something, the checker itself plants a wrong expectation on every run (the first case's answer flipped, in memory) and prints whether it was caught; it was. Exit code 1 if any case differs or the plant is not caught.
- **74 cases**: 59 decisions, 12 matters, 3 on whom a decision reaches; 48 of draft 1, 26 new. Every rule J-0 to J-10, J-12 and J-13 is named by at least one case (J-11 shapes the report). The eight answer words printed include §3.6's **not an Agreements act**, which is no answer of the grammar rules: the two cases that give it never reach them.

## 8. Friction and breaking

Gathered from the text's part 12; each INFERRED, with its lean there.

- **Answered by the pin or at the seam, no longer open:** F1 (K3's row gives the matter's state); F2 for a contest made before the dissolution (BC-9 and 5.5.3 keep the agreement open; 5.6.4 as pinned); F3 (his decision "No authors line": a stated cost, a client shows J-6's answer as the verifier's); draft 1's "parameters take no line" (header draft 2's D5).
- **A stated cost that stands (F2's remainder).** A contest made after the dissolution is shown and can never be decided under the dissolved Terms (5.5.3; scenario 8.45; the companion's 7.4: the header's "dissolved" is what protects the payer).
- **The header misleads (F6).** A2 translates "`for` and `under`" and shows "the signer's `mid` or the agreement's root, then `under`": at the pin there is no `under` and `for` never names a signer. Question 1.
- **Two readers differ (F9).** The answer word for an act not at the where, with one keeper and the keepers' socket empty: **not valid** by default (5.8.3's words) or **not shown**. Question 2.
- **Readings a building session had to make, each said in the text:** the matter of a contest of kind `contest` or of the baker's kind is the contest itself (F7); a filling holder's "side" is the `role` of the assent her contest names, unchecked where it is not held (F8); the body's part is read for a buyer's-kind contest only, with the window from the assent's anchoring (F10; spec C2, item 2); `grounds` keeps draft 1's two words and is not checked for its value; the judge reads no release (J-13), and the checker finds one among the acts held only to name the rule. None adds a rule, field or parameter beyond the spec's items.
- **Breaking:** nothing wholly. No item of the spec was found undoable at the pin.

## 9. Questions for the MOR lead, one batch

Each through the gate of MOR's `docs/lead/principles.md` (at `a6ef4e61`): a question reaches Nobody, allegedly, only if those lines cannot answer it, and it names the line it fails on. None of these is his: each is about the wording of a text, which the principles leave to the MOR lead.

1. **The header's A2 after P18** (F6). Header draft 2's A2 translates "`for` and `under`" and shows "the signer's `mid` or the agreement's root, then `under` and the Terms' `mact`". Draft 26 at the pin gives no `under` (§1) and lets `for` name no signer (§4.3). Should A2 show `for` alone, the agreement's root? *DubLaw's lean:* yes; the header's own test ("A line with no byte behind it has no place in the template") decides it. *The gate:* "what is needed in order to decide must have the human translation of the bytes" says the line is needed; which bytes it translates is the header's, so the principles do not answer the wording. For the MOR lead, for the header's next pass.
2. **5.8.3's answer word with one keeper** (F9). 5.8.3 answers **valid** or **not valid**, "naming that cMIP or the default", "Where the Terms name several keepers". Where they name one and the socket is empty, is an act not there answered **not valid** "by default" (as this text reads the default, "every keeper named") or **not shown**, under 5.8.2 alone? *DubLaw's lean:* **not valid** by default; one clause in 5.8.3 ("one or several") would settle it. *The gate:* "Agreed. Whatever the verifier can do alone is always best" bounds the answer and does not give the word. For the MOR lead.
3. **A note, joined to C's question 4 (K7's "Accepts").** K3's row lists "the act asked about"; this judge reads the contest the decision names in `relies_on`, and, for J-12, the assent that contest names, each by fingerprint in a field (the guards' reasoning). §6's opening gives every cMIP "the acts held"; whether the row should name "and the acts its fields name" is the same question C asked for K7. No new question.

**Nothing for Nobody, allegedly.** No question here passes the gate.

**Draft 1's batch, where it stands:** its question 1 (a matter's state under K3) is answered by the pin; its question 2 (contests after the ending) is answered at the seam for a contest before the dissolution and is a stated cost after it (the MOR lead's answer to DubLaw A's 4); its question 3 (which task reads a contest) is answered by §4.3 at the pin; its questions 4 and 5 are the filling term's and the power to assent's; its question 6 is answered in two parts: the `authors` line by his decision ("No authors line"), the `contested` line asked again by C (its question 3).

## 10. For the Dubsar Suite lead

- **Branch.** `claude/dublaw-w5-j2-judge`, cut from main `3a924d7`; only files under `reports/dublaw/wave-5/J2/` and `tools/dublaw/wave-5/judge/` are committed. Draft 1's files, the C branch, the endings branch and main are untouched.
- **To DubPay** (a note, not a question): J-12 leaves the comparison with what the receipt moved to its refund cMIP (its item 4); J-13 is written as its item 5 asked ("a later decision then opens nothing owed"); `stand-ins/obligation-part.md` cites its items 5 and 6 and writes none of them. The release's fields the vectors assume are in `stand-ins/kinds.md`, for DubPay to correct when its draft 2 is written.
- **To C2's session** (a note): the judge reads BC-9's window from the assent's anchoring, as spec C2's item 2 says; where C2 lands otherwise, `stand-ins/obligation-part.md` and the checker's `openObligation` change, no rule of the judge.
- **Final?** Not yet: by `docs/dubs/common.md`, one stranger's read (Fable 5.1, fresh) of the text against its vectors comes before it is put forward as final.
