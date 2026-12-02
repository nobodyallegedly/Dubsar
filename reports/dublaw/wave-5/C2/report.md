# DubLaw, wave 5, C2: the buyer's contest and the baker's contest, draft 2 — the session's report

*DubLaw, wave 5, session C2, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. Built to DubLaw's spec C2 (`reports/dublaw/wave-5/spec-contests-draft-2.md` on `claude/dublaw-w5-endings` at `c02ab7878d6c4761086527c7826f2448c27fe818`), from draft 1 (Dubsar `d15e688`, branch `claude/dublaw-w5-c-contests-2jm5zy`, PR 53), with DubPay's refund spec (`reports/dubpay/wave-6/plan.md`, "Session B", and `seam-dublaw.md`, on `claude/dubpay-w6-plan` at `77a2c53`). Marks: TRACED, COUNTED, INFERRED.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) And: "If agreements it’s always a cMIP".

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

## 1. In plain words

Draft 2 of the two contest kinds, on the Agreements pass of 2 December (P18) and Money's third pass. Nothing of the two kinds' shape changed: a buyer names her assent and the receipt of the payment for it; a baker names his own act the claim rests on; neither decides or moves anything; each counts only for a known party or for a filling the spot's cMIP answers valid. What changed, in the words a reader meets first: the window that keeps an agreement open while a buyer's contest is undecided now runs from the buyer's assent, not from the receipt, because a receipt has no place on the Terms' clock and an assent does; one receipt gives one matter per signer, whatever a later contest says; a receipt that answers no invoice, or whose invoice is not its payee's, is simply not shown to be the payment for the assent; a party that is itself an agreement (a band, a mandate) contests by its own signature, the contest's `for` naming its root, and nobody contests in another person's name, since `under` is gone and `for` never names a person. The baker's `work` is his own naming, checked against nothing. Every item of the spec was done; two things were not specified and are left as they stood, said below.

## 2. The ground, checked

Every hash was checked before reading; all four matched (TRACED, by `sha256sum` over `git show <commit>:<path>` in a clone of MOR beside Dubsar; nothing was written to MOR):

| Text | Commit | SHA-256 |
|---|---|---|
| Agreements draft 26, P18 | `bbcdb0a0a56cb64377d2f5e87c42fd4c81dbcede` | `8f54292397f8d93c811a17e4a6c83e2faac96cc76a9544d18c03a59cbe157d7a` |
| Money draft 15, third pass | `31cdcbf06c0416df3712f14ae39ce3a7e4a490c3` | `36779977bb6a741fd99b8ce068256df5dfab044733fb21af6d105f194605170d` |
| The header, draft 2 | `54e5566a6e0caf5a40203220297436656bc44e6e` | `7c73a115a2894451f38029a870b572ee367d51cc8876fab5e92aa974725bd0d7` |
| The freeze test suite v38 | `c894ab4cbad2371fccea2e992ad7b854f4d5795a` | `18d5f16bb4e44bbcf82f0219a41f86afbf0a6703dcd37539cccd11e99123517d` |
| MOR main | `a6ef4e61ab32ed822aa96840ca29c9e105ea6416` | `docs/decisions.md`, `docs/lead/principles.md`, `docs/lead/what-stands-now.md`, `docs/lead/notes/2026-12-02-answers-dubsar-two-reports.md` |

Also read at `bbcdb0a0`: the companion's "For the Dubsar Suite (P18, 2 December)", scenarios 8.41 to 8.45 and 7.4; `encoding-3.md` for how it writes `for` (E11; its P18 notes). Nothing of MOR later than these was read. Dubsar: `CLAUDE.md`, `PINS.md` (main `3a924d7`), `docs/dubs/common.md`, `dublaw.md`, `cmip-form.md`; `ground-p18.md`, `seams.md` and the spec at `c02ab787`; draft 1 whole at `d15e688`.

**How the moved words were found** (COUNTED, a session-side check, rerunnable): the two drafts of each pinned text were diffed (`git diff d631e713 bbcdb0a0 -- docs/agreements-from-scratch/draft-26.md`; `git diff 50dc49b6 31cdcbf0 -- docs/money-redraft/MIR-money-draft-15.md`), and every string between double quotes of twelve characters or more in the two texts and the stand-ins was looked up verbatim (bold markers and runs of whitespace ignored) in the pinned texts, the companion, the MOR lead's notes and the ledger. Of draft 1's 155 quoted strings, one quote of a pinned rule had moved: Money rule 7's. The other misses are the texts' own reason words, quotes shortened with an ellipsis, and quotes of DubPay's files, which are not pins. Draft 2's 187 quoted strings were checked the same way after writing: no quote of a pinned rule is missing.

## 3. The thirteen items, done or not done

Each as the spec numbers them; "the texts" are `buyers-contest-draft-2.md` and `bakers-contest-draft-2.md`.

1. **The pins. Done.** Both title lines name draft 26 at `bbcdb0a0` and Money draft 15's third pass at `31cdcbf0`, with their SHA-256 values; the stand-ins and the vectors' `built_on` name the same. Corrections of TRACED quotes: (a) Money rule 7, draft 1's "An invoice signed by anyone else is invalid" is now "An invoice is signed by its `payee`, the one asking to be paid" and "An invoice whose signer is neither its `payee` nor so acting for a payee agreement is invalid" (BC-4; `stand-ins/money-draft-15.md`), and rule 4's `for`-and-`under` form is `for` alone, the invoice's `payee` then the agreement's root; the checker's rule-7 shortcut reads so. (b) 5.14.1's standing clause is quoted whole, with P18's words "its signer or the agreement its `for` names (5.6.1(b))" (BC-2, KC-2; draft 1 had an ellipsis there). (c) 5.6.4's words, item 6. (d) 5.9.2's new wording is not quoted by the texts; nothing to correct. (e) The decision acts of three vectors (`b-decision-after-dissolution`, `b-decision-no-order`, `b-decided`) carried `under`, a field §4's tables no longer give (§4.1: not an Agreements act); they carry `for` alone now, and `stand-ins/kinds.md` says so. (f) The header's pin did not move, but its A2 line translates "`for` and `under`" and its C3 writes a K7 kind as `under` and its cMIP; both texts' part 9 say that `under` there is the header's word, not a field of draft 26 at `bbcdb0a0`, and F7/KF5 record it as the header misleading, for its next pass. (g) The receipt's `amount` row of Money draft 15 now carries "the value the rail Module's answer states (rule 9)": the Money stand-in's line on what the receipt shows moved reads so. (h) v38's quote "their payer's claim of the payment" is given in the suite's own lower case.
2. **BC-9, the window. Done.** The window runs from the anchoring of the assent the contest names in `relies_on` (a Statement, which "names the clock of the Terms its `terms` names", 5.8.5), not from the receipt. Draft 1's F5 left "Friction and breaking" and is recorded in one line as answered (part 13, "Left since draft 1"). The vectors give no receipt an anchoring: `R1` left `env_defaults.anchor`, and `R3` left the one case that anchored it (`b-window-no-standing`); `stand-ins/test-identities.md`, `obligation-part.md` (item 6) and `declaration-form.md` say so. The checker's obligation part reads the assent's anchoring. No draft-1 window case changed its answer: with the assent at 20 and `contest_window` 50, a contest at 60 is inside and one at 100 outside, as before.
3. **BC-5, the matter. Done.** One matter per signer and receipt; `ground` and `asks` are the first such contest's in that signer's line; a later contest by the same signer on the same receipt is **shown**, adds nothing, whatever its `ground` or `asks`. F9 left, recorded in one line. `b-same-receipt-other-ground` keeps its answer; the checker's reason says so.
4. **BC-4, said whole. Done.** A receipt that answers no invoice, and an invoice invalid by Money rule 7: **not shown**, with BC-4's reason, now in the rule's own words (F10 left, recorded in one line). BC-4 says it does not ask whether the receipt's proof holds, with F6 kept in part 13 as a stated choice. `b-receipt-answers-none` and `b-invoice-rule-7` keep their answers.
5. **A contest made for an agreement. Done.** BC-2 and KC-2 quote 5.14.1 as pinned and say that a known party that is an agreement contests by its own signature (5.1.2: a power of that kind in its own Terms whose K3 cMIP answers valid, or every one of its signers), the contest's `for` naming its root, counting in that agreement's name and never in its signer's own (5.6.3). BC-3's assent is then the assent made for that agreement (its `for` the same root). `for` naming a signer is **not an Agreements act** (§4.1; §4.3; scenario 8.43), beneath, in both texts. New cases: `b-for-agreement-power` (counts, BC-2; valid matter, BC-5; an obligation not met inside the window from the assent made for the agreement, BC-9), `b-for-signer-identifier` (not an Agreements act, §4.1); for the baker, `k-for-agreement-power` (counts, KC-2) and `k-for-signer-identifier`. The checker reads 5.1.2 as a shortcut: the party agreement's Terms held and complete by 5.4.1's default, its power for the kind with a K3 answer given by hand (`env.k3`), or, with no such power, one matching act from every one of its signers (5.1.2, "Which acts are one signing"); its dissolution is not modelled (`stand-ins/test-identities.md`). The every-signer branch is written in the code and walked by no case. **Not specified, left as it stood:** KC-3 for a contest made for an agreement ("the signer's own act" the claim rests on): the baker's `for` cases ask standing only (part 13, KF7).
6. **5.6.4. Done.** BC-8 and KC-8 quote 5.6.4 as pinned: "the act counts where acts enough for the agreement to be dissolved (5.5.3) are shown after it; it does not count where it is shown after such acts". The line "coming" left both texts and `stand-ins/kinds.md`; F2 notes that the two sentences now place the same point. The three decision cases keep their answers.
7. **The stated cost. Done.** F3 cites the companion's scenario 8.45, quoting its answer and its stated cost (7.4).
8. **The baker's `work`. Done.** Part 4: `work` is "the act its signer says is the work"; KC-4 says nothing checks it against the contested Terms, their `envelope` or their body: that the two are the same work is its signer's word. KF2 left, recorded in one line. KC-3's "a Text or Envelopes act" stays; its act types are in the new `stand-ins/claim-act.md`, waiting for Envelopes; KF3 stays as friction.
9. **Part 9, the header lines. Done.** The buyer's part 9 says `settlement` on the contest holds the receipt contested, and that DubPay's release names the refund's receipt in the same field (its spec, "Session B", item 3), the C5 line reading the same on both; M3 reads "serves your assent", never "you agreed" (the MOR lead's finding 11). The baker's part 9 says this kind carries no `settlement`. Both add A1's `agreement` entry for a party that is an agreement and A2 for a contest with `for`.
10. **The obligation part's stand-in. Done.** `stand-ins/obligation-part.md` cites DubPay's refund spec (`plan.md` at `77a2c53`, "Session B", items 5 and 6): the states after a decision, quoted from item 6, and the release of the one owed as the Terms' own condition, quoted from item 5, with 5.10.7 beside it. It writes none of them: a decision held is still **unchecked** there, naming DubPay's part as not held (`b-decided`).
11. **The stated where. Done.** One line in part 8 of each text: a contest counts for the agreement only at the where its Terms state (5.8.2), as any act of it.
12. **Coming. Done, with nothing to label.** No case rests on a known party's fork reaching or not reaching a filling: `b-fork` and `k-fork` are the contest signer's own line (5.7.2). `stand-ins/test-identities.md` records the coming reading (5.10.6; the lead, 2 December, 15:23) and that such a case, were one written, would be labelled "coming" and built on the pin.
13. **The report's questions. Done.** Questions 1, 3 and 4 of draft 1 stay, each through the gate again at MOR main `a6ef4e61` (section 7); question 2 is a note, answered by item 2.

## 4. What was written

Under `reports/dublaw/wave-5/C2/`:
- `buyers-contest-draft-2.md`: the buyer's contest, K7, rules BC-1 to BC-10, the thirteen parts of `docs/dubs/cmip-form.md`; its heading says it replaces draft 1.
- `bakers-contest-draft-2.md`: the baker's contest, K7, rules KC-1 to KC-9, the same form.
- `stand-ins/`: draft 1's six, re-pinned and changed only as items 1, 2, 5, 8, 10 and 12 say (`declaration-form.md`, `kinds.md`, `money-draft-15.md`, `obligation-part.md`, `test-identities.md`; `claimant-spot.md` changed in its header only), and the new `claim-act.md` (item 8).
- `vectors/buyers-contest.json` (45 cases), `vectors/bakers-contest.json` (22 cases): draft 1's 63 cases, with the changes items 1, 2 and 5 list, and four new cases.
- `report.md`, this file.

Under `tools/dublaw/wave-5/contests-2/`: `check.mjs`, draft 1's checker changed to the new rules, its first lines unchanged in meaning (it checks the texts' rules against the vectors and is not a verifier of the core); it also plants one wrong expectation per file and shows it is caught.

Draft 1's files under `reports/dublaw/wave-5/C/` and `tools/dublaw/wave-5/contests/` are not touched. No judge, no ending condition for the band, no refund: a decision appears only as a stand-in act, `kind:test-decision`, now with `for` alone.

## 5. The counts, and what they are

Rerun from the repository root:

```
node tools/dublaw/wave-5/contests-2/check.mjs
```

It printed (COUNTED):

```
buyers-contest-draft-2.md: 45 cases, 45 match (62 questions, 62 match); words given: fork, invalid, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; rules named: 5.6.4, 5.7.1, 5.7.2, 5.8.6, BC-1, BC-10, BC-2, BC-3, BC-4, BC-5, BC-6, BC-7, BC-8, BC-9, §4.1, §6 (K7)
bakers-contest-draft-2.md: 22 cases, 22 match (31 questions, 31 match); words given: fork, not an Agreements act, not shown, not valid, shown, unchecked; rules named: 5.7.2, KC-1, KC-2, KC-3, KC-4, KC-5, KC-6, KC-7, KC-8, KC-9, §4.1
ALL: 67 cases, 67 match; answer words given: fork, invalid, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; planted wrong expectations: 2, caught: 2
```

- **What is a count and what is a check.** "67 of 67 match" is a count: it says the two texts' rules, written as code, give the answers their vectors expect. It is not a check of the core, and not of whether the rules are right. The checker reads JSON, never bytes, and takes the dissolution, the spots' answers, a party agreement's K3 answers and the anchorings from the vectors by hand (`stand-ins/test-identities.md`).
- **Did any case not match at first?** No. The new checker was first run on draft 1's 63 cases as copied (before any vector was changed): 63 matched, since draft 1's anchors (assent at 20, receipt at 30, window 50) give the same inside and outside answers from the assent as from the receipt, and the decision acts' `under` was a field the checker never read. Then the vectors were changed (item 1's `under` removed, item 2's receipt anchorings removed) and the four new cases added: 67 matched at the first run after that. So that a pass means something, the checker itself plants one wrong expectation per file (the first case's first expected answer, changed to `valid` or `not valid`) and prints `CAUGHT` where it differs; both were caught, and the exit code depends on it.
- **Every draft-1 case whose answer changed: none.** Every one of draft 1's 63 cases keeps its answer word, qualifiers and rule. What changed in them: three decision acts lost `under` (item 1); `R1` and `R3` left `env.anchor` (item 2); the reasons the checker prints for `b-same-receipt-twice`, `b-same-receipt-other-ground` (item 3), `b-receipt-answers-none`, `b-invoice-rule-7` (item 4), the three decision cases (item 6) and the window cases (item 2) read the new words. The reason is not compared by the checker; the answer, rule and qualifiers are.
- **Every rule named.** BC-1 to BC-10 and KC-1 to KC-9 are each named by at least one case (COUNTED, the "rules named" lists).
- **The answer words.** All seven of §3.6 are given across the two files (shown, not shown, unchecked, invalid, valid, not valid, fork), and 5.5.3's **not met** for the K1 part, as in draft 1. One more string appears: **not an Agreements act**, for `for` holding a signer's identifier (§4.1). It is not one of §3.6's seven answers but §3.6's own name for a form at fault, which draft 26 gives no answer; the vectors' `draft_2` note and both texts' part 11 say so. The baker's file does not reach **valid** or **invalid**, as in draft 1.

## 6. The v38 steps that name a contest

Unchanged from draft 1 (v38's pin did not move; `grep -c -i contest` over v38 at `c894ab4c` still finds 22 lines, COUNTED): each is in the texts' part 12, with the same pass / fits in part / does not fit. v38 names no stand-in for a contest (its "Stand-ins" list has fourteen entries, none a contest; COUNTED), so no step runs with these kinds in a socket.

## 7. Friction and breaking

Gathered from the two texts' part 13; each INFERRED, with its lean there.

- **Breaking, the baker's case (KF1; 5.14.1).** Unchanged: a rights holder with no place in the contested Terms is **not shown** as an act of the agreement; what is missing is a K5 cMIP for a claimants' spot (`stand-ins/claimant-spot.md`). Not a question for the core.
- **Two readers differ (F1, KF4; 5.5.3 against 5.14.1).** Unchanged; question 1.
- **The header misleads (F7, KF5; C3, C5, and now A2).** C5 writes `contested` only for kind `contest`; A2 and C3 still carry `under`, which draft 26 at `bbcdb0a0` no longer gives. Question 3, and for the header's next pass with the MOR lead's finding 11.
- **Stated costs, not findings (F3, F4).** Unchanged; F3 now cites scenario 8.45.
- **A stated choice (F6).** BC-4 does not ask whether the receipt's proof holds; kept as the spec says.
- **Not specified (KF7, new).** What act a claim rests on where a band contests by its own signature (KC-3 with `for`): the spec gives BC-3's assent for the buyer and nothing for the baker. The baker's `for` cases ask standing only. For the spec's next draft; DubLaw's lean in the text.
- **Readings a building session had to make, each said in the texts or the stand-ins:** the checker's 5.1.2 shortcut (completion by 5.4.1's default from the acts held; the party agreement read as not dissolved; its K3 answer by hand; the every-signer branch in code, walked by no case); `for` told from an identifier by the test names' form (`.test`), since the encoding is not pinned here; Money rule 7's second form (`payee` the root `for` names) read as Money shows it, walked by no case. None adds a rule, a field or a parameter.
- **Answered since draft 1:** F5 (the receipt's anchoring: the window runs from the assent), F9 (one matter per signer and receipt), F10 (BC-4's words), KF2 (`work` is the signer's naming).
- **Where the spec could not be built as written:** nowhere. The one item left partly as it stood is item 5 for the baker's KC-3, above.

## 8. Questions for the MOR lead, one batch

Each through the gate of MOR's `docs/lead/principles.md` at `a6ef4e61`, read again for this draft: a question reaches Nobody, allegedly, only if those lines cannot answer it. None of these is his: each is about the wording of a text, which the principles leave to the MOR lead. The three stand as draft 1 put them; the rules they name did not move between the pins (5.5.3, 5.14.1's "shown either way", C5, §6's K7 row are unchanged at `bbcdb0a0` and `54e5566a`).

1. **5.5.3 and 5.14.1, a contest made after the dissolution.** Does 5.5.3's "Nothing made within an agreement after it is dissolved counts under it" reach a contest, which 5.14.1 shows "either way" and counts by standing? *DubLaw's lean:* no; one clause in 5.5.3, "but as 5.14.1 says". *The gate, again at `a6ef4e61`:* no line of the principles speaks to a contest after a dissolution; "Protect the unknown parties" leans the same way, and does not decide the wording; "Are you creating rules for exceptions that are covered by logic?" asks whether the clause is needed at all, and does not say which rule governs. For the MOR lead.
2. **A note, not a question (draft 1's question 2).** A Money receipt has no anchoring to the Terms' clock (5.8.5 anchors "an act that names a clock"). Answered in the text by item 2: BC-9's window runs from the anchoring of the assent the contest names, a Statement; "Whatever the verifier can do alone is always best" covers it. Nothing is asked of the core.
3. **The header's C5 for a K7 contest kind.** C5 writes a `terms` entry as `contested` "on a Statement of kind `contest`". §4.3 reads a K7 kind that declares itself a contest under 5.14.1. Should C5 write `contested` for such a Statement too; and A2 and C3, which still carry `under`, follow P18? *DubLaw's lean:* yes to both. *The gate, again:* "what is needed in order to decide must have the human translation of the bytes" says a line is needed; which line, and its words, are the header's. For the MOR lead.
4. **K7's "Accepts".** §6's K7 row lists "the `kind` fingerprint, the Statement's `content`"; these kinds read the acts their `settlement`, `relies_on` and `for` name (by fingerprint, as the guards' reasoning asks). §6's opening gives every cMIP "the acts held"; is that the ground, or should the row say "and the acts its fields name"? *DubLaw's lean:* the row names them, so that the guard reads in the core. *The gate, again:* no principle speaks to a task's row; "Whatever the verifier can do alone is always best" is served either way. For the MOR lead.

**Nothing for Nobody, allegedly.** No question here passes the gate.

## 9. For the Dubsar Suite lead

- **Branch.** The prompt named `claude/dublaw-w5-c2-contests`; this session's environment assigns `claude/dublaw-w5-c2-contests-h7ejg0`, cut from current main (`3a924d7`), and the work is pushed there. Nothing else is touched; draft 1's branch is not changed.
- **To DubPay** (a note, not a question): `stand-ins/obligation-part.md` cites "Session B" items 5 and 6 and writes none of them; the texts' part 9 say which receipt each `settlement` holds, as item 3 of that spec asks; the window runs from the assent, as item 6 there already reads it.
- **For the spec's next draft:** KF7 (the baker's KC-3 with `for`).
- **Final?** Not yet: by `docs/dubs/common.md`, one stranger's read (Fable 5.1, fresh) of each text against its vectors comes before either is put forward as final.
