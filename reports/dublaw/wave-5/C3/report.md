# DubLaw, wave 5, C3: the buyer's contest and the baker's contest, draft 3 — the session's report

*DubLaw, wave 5, session C3, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. Built to DubLaw's spec C3 (`reports/dublaw/wave-5/spec-contests-draft-3.md` on `claude/dublaw-w5-endings` at Dubsar `0584500421477beba1e72d97994b915b25ed8073`), with `answers-to-the-read-C2.md`, `on-C2-J2-BV.md` and `ground-p18.md` beside it; from draft 2 (Dubsar `f942163`, branch `claude/dublaw-w5-c2-contests-h7ejg0`, PR 57); answering the stranger's read (Dubsar `0e17305`, branch `claude/dublaw-w5-c2-read`, `reports/dublaw/wave-5/C2/stranger/read.md`); the judge's draft 2 read for one word (Dubsar `11429d2`, `reports/dublaw/wave-5/J2/judge-draft-2.md`). Marks: TRACED, COUNTED, INFERRED.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) And: "If agreements it’s always a cMIP".

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

## 1. In plain words

Draft 3 of the two contest kinds answers a stranger's read of draft 2. The kinds' shape did not change: a buyer names her assent and the receipt of the payment for it; a baker names what the contested Terms are for and his own act the claim rests on; neither decides or moves anything; each counts only for a known party, or for a filling the spot's cMIP answers valid. What changed, as a reader meets it:

- **One word for the kind's own check.** Both kinds now answer whether a contest is in form and names what it must with **valid** or **not valid**; **shown** is kept for what the core itself shows (that the contest is its signer's act, whether it counts, and the order of two acts). Draft 26 names no check under K7, so that is asked of the MOR lead.
- **The window rule moved out of the buyer's rules.** What the buyer's kind asks of the Terms' body (an undecided contest keeps the agreement open) is now a part of its own, 8a, marked as not a rule of the kind, with its own vector file. It answers **unchecked** where the verifier lacks the body's cMIP, as the core says, and a window with no clock is refused under the rule about what a cMIP declares it needs, not under the rule about ending conditions.
- **The buyer's text says plainly** that the window starts at her assent (so Terms should give a window longer than their delivery term), and that Terms whose body has no such part let the agreement dissolve with her contest open.
- **A malformed first contest no longer swallows a good second one.** The matter is the first contest's that passes the checks.
- **The baker's `work` is now checked** against the contested Terms' `envelope` where they carry one; the act his claim rests on stays in `relies_on`. A band member cannot contest in the band's name alone.
- **Every answer through a filling names its proof** and the Terms the proof names.
- **No rule rests on a text a stranger cannot check**: the MOR lead's notes are cited by commit and path, and DubPay's texts only in the stand-ins.

Every item of the spec was done. Thirty-one of draft 2's ninety-three expectations changed (section 4), each by a named item; twenty-one expectations are new.

## 2. The ground, checked

Every hash was checked before reading; all four matched (TRACED, by `sha256sum` over `git show <commit>:<path>` in a clone of MOR beside Dubsar; nothing was written to MOR):

| Text | Commit | SHA-256 |
|---|---|---|
| Agreements draft 26, P18 | `bbcdb0a0a56cb64377d2f5e87c42fd4c81dbcede` | `8f54292397f8d93c811a17e4a6c83e2faac96cc76a9544d18c03a59cbe157d7a` |
| Money draft 15, third pass | `31cdcbf06c0416df3712f14ae39ce3a7e4a490c3` | `36779977bb6a741fd99b8ce068256df5dfab044733fb21af6d105f194605170d` |
| The header, draft 2 | `833b5755e31e1a706f57ec1896cf472e2ea454c1` | `7514417a79ed2fd019de86a41c36967b694c40db5ce766336f96e5fb03963ed4` |
| The freeze test suite v38 | `c894ab4cbad2371fccea2e992ad7b854f4d5795a` | `18d5f16bb4e44bbcf82f0219a41f86afbf0a6703dcd37539cccd11e99123517d` |
| MOR main | `7ae27b9c24f291e78e0008de99fb62fd1caa8d01` | `docs/decisions.md`, `docs/lead/principles.md`, `docs/lead/what-stands-now.md`, `docs/lead/notes/2026-12-02-answers-dubsar-two-reports.md`, `docs/lead/notes/2026-12-02-answers-dubsar-wave-5.md` |

Also read at `bbcdb0a0`: the companion's "For the Dubsar Suite (P18, 2 December)", scenarios 8.41 to 8.45, 4.8 and 7.4; `encoding-3.md` (E6, E11, E14, E15, E18). Draft 26 and Money draft 15 read whole. Nothing of MOR later than these was read. Dubsar: `CLAUDE.md`, `PINS.md`, `docs/dubs/common.md`, `dublaw.md`, `cmip-form.md` (main `f31e762`); the spec, the answers, `on-C2-J2-BV.md` and `ground-p18.md` at `0584500`; the read whole at `0e17305`; draft 2 whole at `f942163`; the judge's draft 2 at `11429d2` for its 5.6.4 word.

**Quotations** (COUNTED, a session-side check, rerunnable from the scratch script described here, not delivered): every string between double quotes of twelve characters or more in the two texts and the seven stand-ins (227) was looked up verbatim, bold markers, back-ticks and runs of whitespace ignored, in the pinned texts above (draft 26, Money draft 15, the header, v38, the companion, encoding 3, and the five MOR main files). The 73 not found are the texts' own reason words ("content out of form", "not what these Terms are for"), headings of these texts, test names, quotes of DubPay's files (in the stand-ins, by Dubsar commit), and fragments cut wrongly where a quote holds a quote. No quote of a pinned rule is missing. A read, not a check of meaning.

## 3. The twenty-two items, done or not done

"The texts" are `buyers-contest-draft-3.md` and `bakers-contest-draft-3.md`. Items 1 to 19 are the rows of `answers-to-the-read-C2.md`, done as its last column says.

1. **The obligation answers and what is held. Done.** `env_defaults.cmips_held` now holds the body's K1 cMIP (`fp:k1-words-test`) and the decision power's (`fp:judge-draft-1`) in the buyer's and the obligation part's files; the checker's obligation part reads them, and answers **unchecked** under 5.5.3 where the body's cMIP is not held (new case `b-body-cmip-not-held`); the decision question answers **unchecked** under §6 where the decision power's cMIP is not held and 5.6.4's knots do not answer alone (new case `b-decision-cmip-not-held`).
2. **A window with no clock. Done.** Under 5.8.4 (§4.4, case 7), not 5.8.6: **invalid** where the body's cMIP is held and declares it needs a clock where `contest_window` is set (the declaration written by hand in `env.declares`, labelled in `stand-ins/declaration-form.md`); **unchecked** where it is not held (new case `b-window-without-clock-cmip-not-held`). `b-window-without-clock` keeps **invalid**, now naming 5.8.4. Part 8a, part 6, `declaration-form.md` and `obligation-part.md` say so.
3. **The answer word for the kind's own check. Done.** BC-1, BC-3, BC-4, BC-5 and KC-1, KC-3 answer **valid** or **not valid**, naming the cMIP (part 5 of each text, and each rule). BC-4's four "not shown" answers became **not valid**; KC-4 answers the matter **valid** where the form holds, keeping "its signer's word"; **shown** stays only for what 5.14.1 shows. Part 13 of the buyer's text records that §3.6's list names no check under K7, with the question and its lean (F11); the baker's part 5 points to it.
4. **BC-5's first contest. Done.** The matter is that of the first contest "that passes BC-1, BC-3 and BC-4"; the checker skips an earlier contest that fails one. New case `b-first-malformed` (the read's probe A).
5. **A contest made for an agreement by every signer. Done.** BC-2 and KC-2 TRACE the fallback to 5.1.2 ("Where x's Terms give no such power, x signs by every one of its signers") and to the MOR lead's answer F24 (MOR `7ae27b9c`, `docs/lead/notes/2026-12-02-answers-dubsar-wave-5.md`: "the fallback being for Statements"). New case `b-for-agreement-every-signer` walks it: the checker's every-signer branch, walked by no case in draft 2, is now walked. The note for the MOR lead (5.14.1 could cite 5.1.2 beside 5.6.1(b)) is the buyer's F13 and section 8 below.
6. **After the dissolution. Done.** The core: F1 and KF4 answered and coming (item 20). The checker: BC-8 and KC-8 are named only where the contest is shown after every act in `env.dissolved.by` (5.13.4), and those acts are held in both files. To show it by knots, `b-after-dissolution` and `k-after-dissolution` put the signer's own contest of draft 26's kind `contest`, naming the dissolving assent in `relies_on`, before the kind's contest in the signer's line (a kind's contest names one act in `relies_on`, so it could not otherwise be shown after them); `stand-ins/test-identities.md` and `kinds.md` say so. New cases `b-before-dissolution` (the read's probe B) and `k-before-dissolution`: BC-2 and KC-2, not BC-8 and KC-8.
7. **"The receipt at 30". Done.** `b-window-inside` and `b-window-outside` now say "the assent A1 at 20".
8. **BC-5's qualifiers. Done.** The first contest's **valid** carries **as shown** (that none came before is an answer of absence); a later contest on the same receipt is **shown**, no qualifier (5.13.4). How this meets item 3 is said in the buyer's F14: the later contest's answer is the order shown, not a second verdict.
9. **A filling names its proof. Done.** `env.k5` answers are now `{answer, proof, terms}`; every standing answer through a filling names the proof and the Terms the proof names (5.10.7), and the vectors expect them (`filling`), which the checker compares.
10. **`work`. Done.** KC-1: where the contested Terms carry `envelope`, `work` equals it; otherwise **not valid**, "not what these Terms are for". With no `envelope`, `work` is its signer's word. KC-3 unchanged; part 4 and the plain words name the two acts apart. New cases `k-work-not-envelope`, `k-terms-no-envelope`. The baker's KF8 records the reversed choice and its cost.
11. **No unpinned source. Done.** In the texts' rules: the guards' reasoning and the MOR lead's finding 11 now cite MOR `7ae27b9c`, `docs/lead/notes/2026-12-02-answers-dubsar-two-reports.md`, §3; his "a nobody cannot" cites the companion's 4.8 at `bbcdb0a0`; F24, F23, F16 and answers 2 to 5 cite `docs/lead/notes/2026-12-02-answers-dubsar-wave-5.md` at `7ae27b9c`. DubPay's texts are cited only in `stand-ins/`, each by Dubsar commit (`d214099`, `77a2c53`, `77159a8`, `1dde7a9`); the baker's KF1 and KF6 and the buyer's BC-9 and part 9 lost their DubPay citations, which moved to `claimant-spot.md`, `money-draft-15.md` and `obligation-part.md`. Part 9 of each text: the header at `833b5755`; M3 in its own words (`serves an act you signed`, `serves an act made for`); A2 on `for` alone; C3's "`under` and the cMIP of a K7 kind" as the header's word; C5's `contested` for a K7 contest kind "coming" (the MOR lead's answer 3). The Dubsar files a text names as background (`line-14-contest.md`) carry their commit.
12. **5.6.4's word. Done.** The decision cases answer as the judge's draft 2 does: shown after the acts that dissolved, **not valid**, naming 5.6.4, **as shown** (`b-decision-after-dissolution`); nothing showing the order, **not shown**, naming 5.6.4, **as shown** (`b-decision-no-order`, which draft 2 gave no qualifier; the judge's `j-ending-no-order` gives it, and 5.6.4 says "MUST answer from knots (§5.13), **as shown**"). Asked of the MOR lead (section 8).
13. **Beneath gains two answers. Done.** The Terms not held: **unchecked** (5.2.4); `role` on a contest: **not an Agreements act** (§4.1). The checker no longer throws on the first. New cases `b-terms-not-held` (the read's probe D) and `b-role-on-contest`.
14. **KC-5 only the wall. Done.** A filling's standing is KC-2's; `k-claimant-filling` now names KC-2. The checker picks the rule by the answer, never by a stand-in's name.
15. **BC-9 out of the rules. Done.** BC-9 keeps its id and stands in the new part 8a of the buyer's text, "What this kind asks of the body's cMIP (not a rule of this kind)", after part 8; the thirteen parts keep their order. The baker's text has a part 8a too, saying it asks nothing. Draft 2's obligation cases moved to `vectors/obligation-part.json`, whose head says it tests the stand-in `stand-ins/obligation-part.md`, not the kind.
16. **The window's edges. Done.** Both ends included, said in part 8a and the stand-in; how a clock's points are written stays a stand-in. New cases `b-window-edge-start` (20), `b-window-edge-end` (70), `b-window-edge-after` (71).
17. **BC-6's quote. Done.** BC-6 and KC-6 are marked INFERRED; 5.10.6's heading is cited as leaning, and its quoted line said not to carry the rule.
18. **The story after the dissolution. Done.** `b-after-dissolution`: the good delivered and the obligation met; T1 dissolved; she contests `not_as_agreed` afterwards.
19. **Money rule 7 as pinned. Done.** Signed by its `payee`, or, whoever signed, its `payee` an agreement's root and its `for` holding that root, both by the kind of value. New case `b-invoice-for-identifier` (the read's probe C): **not valid**.

**The first reader.** (a) **Done**: the buyer's plain words say the window starts at the assent; part 8a adds the SHOULD that `contest_window` be longer than the Terms' own delivery term, and a line a client shows beside D5. (b) **Done**: the buyer's plain words and part 8a say that Terms whose body carries no such part let the agreement dissolve with her contest open. (c) **Done**: the baker's plain words and KC-2 say a member cannot contest in the band's name alone; new case `k-for-member-alone`. (d) No change, as the answers say.

20. **5.5.3, "but as 5.14.1 says". Done.** F1 (buyer) and KF4 (baker) stay in part 13, each with one line: answered, coming, not at the pin.
21. **An act not at the one keeper. Done, in words only.** Part 8 of the buyer's text, on the stated where: **not shown**, naming how many keepers were asked (his "As far as I can see is the honest answer"); **not valid** by default for an act at some of several keepers; labelled coming; the baker's part 8 points to it. No case: neither kind answers the stated where, which is the grammar's beneath (5.8.2), and no draft-2 case answered it.
22. **K7's "Accepts". Done.** Draft 2's question 4 leaves the batch: recorded as answered in the buyer's part 13 ("Answered since draft 2") and as coming in part 5 of both texts.

**The checker** (`tools/dublaw/wave-5/contests-3/check.mjs`), as the spec lists: it reads `cmips_held` (1); reads the order for BC-8 and KC-8 (6); names KC-5 only for the wall (14); checks rule 7 as pinned (19); answers the two beneath cases (13); decides "not an Agreements act" by the kind of value a field holds, from each vector file's `identifiers`, which stand for encoding 3's E11 tag, never by a name's ending (`stand-ins/test-identities.md`, "Kinds of value"); runs the read's four probes A to D as cases of its own, built from `b-filling-counts`; and plants two wrong expectations (a wrong rule on `b-stranger`; KC-5 for a filling's standing on `k-claimant-filling`, draft 2's answer). Its first lines say it is not a verifier of the core.

**Not done:** nothing. **Stopped at:** nothing; no item needed a rule, field or parameter the pinned texts do not give. Two things the vectors carry by hand, each labelled as a stand-in: the body's declaration (`env.declares`, waiting for Development) and the kinds of value (`identifiers`, standing for the encoding's tag).

## 4. Every draft-2 case whose answer changed

Of draft 2's 67 cases and 93 expectations (COUNTED by a scratch script comparing each expectation by case, question and act): 62 kept word, qualifiers and rule (seven of them moved, unchanged, to `obligation-part.json`); 31 changed, none was dropped; 21 expectations are new. Each change, with the item that made it:

| Case | Question | Draft 2 | Draft 3 | Item |
|---|---|---|---|---|
| `b-filling-counts`, `b-content-no-ground`, `b-content-bad-ground`, `b-content-bad-asks`, `b-content-bad-amount`, `b-content-extra-field`, `b-content-words-not-fp`, `b-paid-by-another` | counts | shown, BC-2 | shown, BC-2, naming the filling's proof (A1) and Terms (T1) | 9 |
| `b-after-dissolution` | counts | shown, BC-8 | shown, BC-8, naming the filling; now shown after the dissolving acts | 9, 6, 18 |
| `b-filling-counts`, `b-known-party`, `b-content-words-ok`, `b-paid-by-another`, `b-same-receipt-twice` (C1), `b-after-dissolution`, `b-for-agreement-power` | matter | valid, BC-5 | valid, **as shown**, BC-5 | 8 |
| `b-asks-above` | matter | valid, BC-7 | valid, **as shown**, BC-7 | 8 |
| `b-same-receipt-twice` (C1b), `b-same-receipt-other-ground` (C1b) | matter | shown, as shown, BC-5 | shown, no qualifier, BC-5 | 8 |
| `b-invoice-serves-other`, `b-invoice-serves-terms`, `b-receipt-answers-none`, `b-invoice-rule-7` | matter | not shown, BC-4 | **not valid**, BC-4 | 3 |
| `b-decision-after-dissolution` | decision | not shown, as shown, 5.6.4 | **not valid**, as shown, 5.6.4 | 12 |
| `b-decision-no-order` | decision | not shown, 5.6.4 | not shown, **as shown**, 5.6.4 | 12 |
| `b-window-without-clock` (now in `obligation-part.json`) | obligation | invalid, 5.8.6 | invalid, **5.8.4** | 2, 15 |
| `k-known-party`, `k-no-standing`, `k-content-share-words` | matter | shown, KC-4 | **valid**, KC-4 | 3 |
| `k-claimant-filling` | counts | shown, KC-5 | shown, **KC-2**, naming the filling | 14, 9 |
| `k-claimant-filling` | matter | shown, KC-4 | **valid**, KC-4 | 3 |

**Moved, unchanged** (item 15): the obligation question of `b-window-inside`, `b-window-outside`, `b-window-no-standing`, `b-no-clock`, `b-not-anchored`, `b-decided`, `b-for-agreement-power`; their `says` lines for `b-window-inside` and `b-window-outside` corrected (item 7). **Acts changed, answer kept:** `k-after-dissolution` holds its dissolving acts (T2, A9) and the baker's own contest X1 before K1 (item 6); `b-after-dissolution` likewise (items 6, 18); cases that name `cmips_held` hold the body's and the decision power's cMIPs (item 1).

**New expectations** (21): `b-first-malformed` (2; item 4, probe A), `b-before-dissolution` (6, probe B), `b-invoice-for-identifier` (19, probe C), `b-terms-not-held` (2; 13, probe D), `b-role-on-contest` (2; 13), `b-for-agreement-every-signer` (2; 5), `b-decision-cmip-not-held` (1); `k-work-not-envelope` (2; 10), `k-terms-no-envelope` (10), `k-before-dissolution` (6), `k-for-member-alone` (first reader, c); in `obligation-part.json`, `b-body-cmip-not-held` (1), `b-window-without-clock-cmip-not-held` (2), `b-window-edge-start`, `b-window-edge-end`, `b-window-edge-after` (16).

## 5. What was written

Under `reports/dublaw/wave-5/C3/`:
- `buyers-contest-draft-3.md`: the buyer's contest, K7, rules BC-1 to BC-8 and BC-10, and BC-9 in part 8a; the thirteen parts of `docs/dubs/cmip-form.md` and part 8a; its heading says it replaces draft 2.
- `bakers-contest-draft-3.md`: the baker's contest, K7, rules KC-1 to KC-9; the same form, part 8a saying it asks nothing.
- `stand-ins/`: draft 2's seven, each headed as draft 3 of the stand-in and changed only as the items say (`obligation-part.md`: items 1, 2, 15, 16, first reader a and b; `declaration-form.md`: item 2; `test-identities.md`: kinds of value, items 6 and 9; `kinds.md`: items 1, 6, 12; `money-draft-15.md`: items 11, 19; `claimant-spot.md`: items 9, 11, 14; `claim-act.md`: item 11, MOR's file by commit).
- `vectors/buyers-contest.json` (45 cases), `vectors/bakers-contest.json` (26), `vectors/obligation-part.json` (13, the stand-in's).
- `report.md`, this file.

Under `tools/dublaw/wave-5/contests-3/`: `check.mjs`. Draft 2's files under `reports/dublaw/wave-5/C2/` and `tools/dublaw/wave-5/contests-2/` are not touched. No judge, no ending condition for the band, no refund: a decision appears only as a stand-in act, `kind:test-decision`.

## 6. The counts, and what they are

Rerun from the repository root:

```
node tools/dublaw/wave-5/contests-3/check.mjs
```

It printed (COUNTED; exit code 0):

```
buyers-contest-draft-3.md: 45 cases, 45 match (65 questions, 65 match); words given: fork, invalid, not an Agreements act, not shown, not valid, shown, unchecked, valid; rules named: 5.2.4, 5.6.4, 5.7.1, 5.7.2, BC-1, BC-10, BC-2, BC-3, BC-4, BC-5, BC-6, BC-7, BC-8, §4.1, §6, §6 (K7)
bakers-contest-draft-3.md: 26 cases, 26 match (36 questions, 36 match); words given: fork, not an Agreements act, not shown, not valid, shown, unchecked, valid; rules named: 5.7.2, KC-1, KC-2, KC-3, KC-4, KC-5, KC-6, KC-7, KC-8, KC-9, §4.1
buyers-contest-draft-3.md (obligation part): 13 cases, 13 match (13 questions, 13 match); words given: invalid, not met, not shown, unchecked; rules named: 5.5.3, 5.8.4, BC-9
ALL: 84 cases, 84 match; answer words given: fork, invalid, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; probes: 4, match: 4; planted wrong expectations: 2, caught: 2
```

- **What is a count and what is a check.** "84 of 84 match" is a count: it says the two texts' rules and the stand-in's part, written as code, give the answers their vectors expect. It is not a check of the core, and not of whether the rules are right. The checker reads JSON, never bytes, and takes the dissolution, the spots' answers, a party agreement's K3 answers, the declarations, the kinds of value and the anchorings from the vectors by hand (`stand-ins/test-identities.md`).
- **Did any case not match at first?** No. The vectors were written from draft 2's by a scratch script applying each item's change to the expected answers (and adding the new cases with their expected answers written in it), separately from the checker; the checker was then run once on all three files and gave 84 of 84, the four probes and both planted errors as above. The probes and plants are what show a pass means something: each planted error printed `CAUGHT`, and the exit code depends on them.
- **Every rule named.** BC-1 to BC-8 and BC-10, KC-1 to KC-9, and BC-9 in the stand-in's file, each by at least one case (COUNTED, the "rules named" lists).
- **The answer words.** All seven of §3.6 are given across the files, and 5.5.3's **not met** in the stand-in's. The baker's file now reaches **valid** (KC-4) and still not **invalid**. **Not an Agreements act** is §3.6's own name for a form at fault, not one of its answers.

## 7. Friction and breaking

Gathered from the two texts' part 13; each INFERRED, with its lean there.

- **Breaking, the baker's case (KF1; 5.14.1).** Unchanged: a rights holder with no place in the contested Terms is **not shown** as an act of the agreement; what is missing is a K5 cMIP for a claimants' spot. Not a question for the core.
- **Answered, coming (F1, KF4; 5.5.3 against 5.14.1).** 5.5.3 will read "but as 5.14.1 says". Leaves when the pin moves.
- **The header (F7, KF5; C5).** A2 and C3 follow P18 at `833b5755`; C5's `contested` for a K7 contest kind is coming.
- **No check named under K7 (F11; §3.6).** Question 1 below.
- **5.6.4's word (F12).** Question 2 below.
- **5.14.1 and 5.1.2 (F13).** A note below.
- **Items 3 and 8 meet at a later contest (F14).** Built as the order shown, not a verdict; another reader could answer **valid**. DubLaw's reading.
- **`work` against `envelope` (KF8).** The choice reversed by item 10; the cost: Terms naming a transfer of the chain in `envelope_at` are still read by `envelope` alone.
- **Stated costs, a stated choice (F3, F4, F6).** Unchanged.
- **Not specified (KF7).** What act a claim rests on where a band contests by its own signature. Unchanged; for the spec's next draft.
- **How the dissolution is shown in the vectors.** A kind's contest names one act in `relies_on`, so to be shown after the acts that dissolved, it follows in its signer's line an act that names them: here the signer's own contest of draft 26's kind `contest`. A real buyer would rarely sign one; any act of her line in that agreement that names the dissolving acts would do. Said in the stand-ins; it adds no rule.
- **Where the spec could not be built as written:** nowhere.

## 8. Questions for the MOR lead, one batch

Each through the gate of MOR's `docs/lead/principles.md` at `7ae27b9c`, read again: a question reaches Nobody, allegedly, only if those lines cannot answer it. None of these is his: each is about the wording of a text, which the principles leave to the MOR lead.

1. **§3.6 and K7 (item 3; the buyer's F11).** §3.6's *A task's output* lists the checks made under a socket (K2, K3, K4, K5, K9, K1) and not K7; §6's K7 row gives "Trust: none: definition only". These kinds answer their own check of form and naming **valid** or **not valid**, naming the cMIP. Does §3.6's list take K7, for what a Statement of a K7 kind states? *DubLaw's lean:* yes, one entry, as the MOR lead read K1's other checks (F16). *The gate:* "please, use my language, it was precise for a reason" asks for one word pair per check, and does not say whether K7 makes one; "Whatever the verifier can do alone is always best" says such a check is welcome, not under which word. For the MOR lead.
2. **5.6.4's word for "does not count" (item 12; the buyer's F12).** 5.6.4 gives **not shown** only where "nothing shows their order"; for a decision shown after the acts that dissolved, it says "does not count" and no word. These texts and the judge's draft 2 answer **not valid**, naming 5.6.4, **as shown**. Which word? *DubLaw's lean:* not valid. Asked with the judge's batch. *The gate:* "obligations are either met or not met" and "dissolved, not dissolved" fix words for other answers, not this one. For the MOR lead.
3. **A note, not a question (item 5; the buyer's F13).** 5.14.1 cites 5.6.1(b), a power, for "the agreement its `for` names"; the texts also read 5.1.2's fallback (every signer's matching act), which the MOR lead's F24 keeps for Statements. 5.14.1 could cite 5.1.2 beside 5.6.1(b). Nothing asked.

**Recorded as answered, out of the batch:** draft 2's question 1 (5.5.3 and 5.14.1: answer 2, coming), question 3 (C5, A2 and C3: answer 3; A2 and C3 at `833b5755`, C5 coming), question 4 (K7's "Accepts": answer 4, coming; item 22).

**Nothing for Nobody, allegedly.** No question here passes the gate.

## 9. For the Dubsar Suite lead

- **Branch.** The prompt named `claude/dublaw-w5-c3-contests`; this session's environment assigns `claude/dublaw-w5-c3-contests-etow8q`, cut from current main (`f31e762`), and the work is pushed there. Nothing else is touched; draft 2's branch is not changed.
- **Whether a second read is needed** is the lead's (`docs/dubs/common.md`, "Final"). DubLaw's answers file read the change as not deep but for KC-1 (item 10) and BC-5 (item 4); this session adds that the baker's matter word (KC-4, **valid**) and BC-4's word (**not valid**) changed with item 3, and that BC-9 left the kind's rules (item 15).
- **To DubPay** (a note, not a question): the texts no longer cite DubPay's files; `stand-ins/obligation-part.md` and `money-draft-15.md` cite them by Dubsar commit. BC-9 keeps its id. The obligation part's words are **met** and **not met** (F23).
