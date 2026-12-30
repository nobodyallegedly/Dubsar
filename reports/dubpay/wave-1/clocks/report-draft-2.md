# The two clock Modules on the answers of 30 December: the session's report, draft 2

*DubPay, wave 1 C, 30 December 2026. Built on the anchoring cMIP, draft 1 (claude/dubpay-w1-a-anchoring-cmip, ecedcf2), on the MIR's rewrite at MOR main `dcde58a7150de1757c5a1a4db41133a91279ad3e`, `docs/mir/next/MIR.md`, sha256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`: a draft on a draft, not a frozen core. Licence: CC BY 4.0 (`LICENSE-DOCS`); the checker MIT or Apache 2.0. Marks: TRACED (to a rule or a line), COUNTED (by a script that can be rerun), INFERRED (this session's). Nothing here is decided. For Nobody, allegedly, through DubPay's reread and the Dubsar Suite lead's.*

**In plain words.** The two clock texts now carry the answers of 30 December. No rule is new, and no expected answer of the old vectors changed. Two things need a reader's eye, each with a lean in §7: the stamp act, now an act type of the clock's own, has its format only by pointing at an older draft; and one comparison in draft 3 had the core backwards, which this pass corrected. The core's text has since been pinned at a later commit. Nothing the two texts cite changed there, and DubPay moves their ground line at its reread.

## 1. What was placed, answer by answer

| Answer | Whose | Bitcoin clock, draft 5 | Timestamp clock, draft 4 |
|---|---|---|---|
| K1, a signature inside a payload | the MOR lead's reading, a confirmation needing nothing | not touched | rules T3, T4, T6 and T10; part 16, item 6 marked; S-B2 fallen |
| K2, a record outside MOR | his word | rule B1; the frame's definition requoted in rule B12 | rule T1; part 16, item 1 fell |
| K3, a Module's own act types | his word | not touched | part 1 (field 3) and rule T3; part 16, item 8 fell |
| K4, anchored, then not | his word | rule B10 and part 13; part 16, item 9 fell | rule T10 |
| 1, the bare signature | the Dubsar Suite lead, to check | not touched | rules T3 and T4; part 16, item 2 fell |
| 2, the header source by role | the lead, to check | rule B5; part 16, item 10 marked; S-B1 stays | not touched |
| 3, a proof not in its form: not entered | the lead, to check | rule B6; part 16, item 4 fell | rule T6; part 16, item 5 fell |
| 4, the tags as written | the lead, to check | rule B3; part 16, item 2 fell | rule T3; part 16, item 4 fell |
| 5, the depth six, the reach the tip | the lead, to check | rules B7 and B10; part 16, items 5 and 8 marked | not touched |
| 6, every bound key counts | the lead, to check | not touched | rules T6 and T10; part 16, item 6 marked |
| 7, the commit to stand on | moot | nothing | nothing |
| 8, the stamp act kept as the publication | the lead, to check | not touched | rule T3; part 16, item 3 fell |

In both texts the title line, the warning and the ground moved, part 15 opens with a "since" list, and part 1 names, without applying them, the lines of draft 1 that the rewrite has overtaken on keepers. The lead's eight answers are TRACED to this session's prompt alone: the message of 12:21 is not in the repository.

**Where this session had to choose:**

- **The ground.** *Moved at DubPay's reread, 30 December 2026, 15:05: every `53c5ada3` and `c8d255fd…` in the two texts, the README rows, this report, the vectors, S-B1, S-B3 and the checker became `dcde58a7` and `f2360d96…` (32 mentions, COUNTED), on the Dubsar Suite lead's word of 12:44 ("the clock Modules' draft 2 on it") and 12:38 ("the ground line moving at your reread"); DubPay reran the checker (56 cases, 56 match; 70 mutants over 24 rules) and the citations script against the MIR at `dcde58a7` (84 distinct citations, 84 found, the two texts given under the names the script knows) before the move, and the session's own count below stands as written. The session's paragraph follows as it wrote it, with the commit it was given.* The prompt fixes `53c5ada3`, "not pinned", and it was followed. Dubsar's `PINS.md` has since named `dcde58a7` (sha256 `f2360d96…`), pinned by the MOR lead at 12:42, and DubPay's note of the day moves these texts' ground line there at its reread (`reports/dubpay/money-pin-read-2026-12-30.md`, on main). COUNTED: every rule of the rewrite that the two texts, the stand-ins and the vectors cite reads the same at both commits (`53c5ada3` and `dcde58a7`), and every passage the two texts quote is found at both. One correction to that note's count: four lines of Agreements moved, not three, and none names a type number. They are the clauses of MOR's pull request 835, in rules 5.3.2, 5.4.2 and 5.9.4 and the table's row for invalid Terms. The two texts cite none of them.
- **Rule T10's comparison with Identity.** Draft 3 called "every bound key counts" parallel to Identity's own default for acts, "which a rotation keeps unless it leaves them out". TRACED: Identity says the reverse. An act under a replaced key stays valid only where the rotation keeps it, and a sequence the rotation names no kept tip for is left out whole (Identity, rules 16 and 18). The MIR wins, so the line now says the Module is looser than Identity. The rule is untouched. S-B2 leaned on the same misreading and is kept as written, being fallen.
- **Rule T10 under K4** (INFERRED). Where the server's chain no longer counts the chain act that bound a key, a stamp under that key is not entered, and 5.9.5 says what follows. This is rule T6 and 5.9.5 read together, and T28 is its case.
- **Part 16, item 5 of the Bitcoin clock stays**, though the lead answered it: the lean left DubLaw to say whether its deadlines want the reach less the depth. DubLaw's read of 30 December supports the reach and does not say.
- **The branch.** Pull request 104 is merged. This branch is cut from its head, `574387d`, which main holds, so its pull request shows this session's files alone.

## 2. The checks

COUNTED, from a fresh copy:

- `node tools/dubpay/wave-1/clocks/check-draft-2.mjs`: **56 cases, 56 match**; **70 mutants over 24 rules**; no reading left untold, no flipped expectation missed, exit 0. The first checker still prints its own 50 and 63.
- **Kept and added.** All 50 case ids are kept and no expected answer changed; B14 and T14 only lose their INFERRED mark (answer 3). Added: B28, T24 to T28. T13, T06 and B08 already held the plain form of three of the cases asked for, so the new ones go further: the old key stamping at a time after the new key was in use (T24); a server that never rotated and ended (T25); a second act whose block is gone, with 5.9.5's sentence named as the verifier's next step (B28). T26 is the stamp act as a publication, and T27 the same act refused as a proof.
- **From outside the checker.** Each of its 42 distinct mutants was forced on as the running rule, and each of the 56 expected answers was spoiled in turn: the checker failed every time.
- **Citations.** `check-citations.mjs`, with the MIR at dcde58a7 and draft 1, over the two texts, the stand-ins, the vectors and this report: **87 distinct citations, 87 found**. That script knows the Modules by the old drafts' file names and was not this session's to change, so it was given copies of the new texts under those names; run on the real names it misses the 24 B and T rules and nothing else. One citation its patterns do not catch, Development's rule 18 (part 14), was read by hand.
- **Quotations.** Every passage the two texts, S-B1 and S-B3 quote from the MIR, draft 1, the brief or MOR's record is found there word for word.

A count says that the texts and the vectors agree, nothing more.

## 3. The stand-ins

- **S-B1**, the header source's trust: stays, waiting only for the cMIP's draft 2 on rule 12.
- **S-B2**, the stamp's form: fallen, its first line says so, forms (b) and (c) kept for the record.
- **S-B3**, the two Modules' act ids: stays, with the new drafts' test names.
- **S-A2**, the Modules' machine: the cMIP's, named in part 14 of both. No new stand-in.

## 4. Findings for the cMIP's draft 2

Wave 1 B's eight, none struck; INFERRED, with the leans of its report (§4):

1. **Rule 12, a party the reader chooses:** kept; the lead's answer 2, for the Modules, goes the way it leans.
2. **No word for a proof not in its form:** kept; answered for the two Modules, and rule 11 still names none.
3. **Rule 4, a point whose block is gone:** kept, and now pressing: 5.9.5 makes the act unanchored from then, while "the earlier point stands" presumes points that stay.
4. **Rule 14, whole numbers and a pair point:** kept.
5. **Rule 19, order within a point from the proof bytes:** kept.
6. **The reach's form, and what the client hands for it:** kept; DubLaw's read (§1) needs the reach.
7. **A point at a span, for rule 15:** kept; DubLaw's read (§2) asks for the same rule to be widened, the base of a span being any act's point.
8. **Rule 10, a Module without a depth:** kept; under K1, the cost that stands in the depth's place is the Module's to state.

New:

9. **Rules 17 and 21, an act anchored and then not.** A Module's not entered is read as "not yet anchored", which an act once anchored is not. Lean: the same answer, with draft 2 saying that it covers an act no longer anchored and that what rested on it is read again (5.9.5).
10. **The keepers' lines** (already on the list): rule 5's last sentences, part 13's item 4, and rule 17's "a copy held from elsewhere than the keepers" fall (5.9.2; DubLaw's read, §3). Nothing in the Modules rests on them. COUNTED: the 45 passages of the rewrite that draft 1 quotes are unchanged at `53c5ada3` and at `dcde58a7`.
11. **Parameters a Module does not take.** A record can carry parameters outside its Module's form, a network the Bitcoin clock does not number, and neither draft 1 (rules 11 and 18) nor the two Modules say what is then answered. The pinned text makes Terms invalid for parameters their cMIP does not take (5.9.4), but task 11's socket names a record and not a cMIP. Lean: not entered, as for a proof not in its form, and rule 11 to say so.

## 5. Findings for the MOR lead

None. The text at dcde58a7 says what the two Modules need.

## 6. Left as wave 1 B wrote it

Lines that need a choice none of the answers makes (INFERRED):

- **Rule B10, "Why six":** "the cMIP reads the Module's pending until then" can be read as pending lasting past six for a reader that wants more. The Module answers entered at six.
- **Rule T10, both facts at once:** it does not say which is given where the server has rotated and then ended. The checker gives the end alone.
- **Rule T10, the key an ending rotation binds:** every rotation binds a signing key (Identity, rule 8). By the rule's letter that key counts, while an act bound to that rotation is not valid (Identity, rule 14, The end). Neither the text nor the vectors say so.

One slip that needs no choice: rule T5's label joins two clauses of the brief as one quotation, with no mark where words were left out.

## 7. Questions for the Dubsar Suite lead

None was expected; two came up, the leans INFERRED.

1. **Where is the stamp act's format written?** Rule T3 gives it "in draft 2's form". A format is defined in the specification's own words (Development, rule 5), and an act is read by its own specification's format (Development, rule 2). Draft 2's form also holds only a time and act ids. It carries no signature and cannot hold a stamp over no act, so it does not give a reader the stamps the reach needs (rule T7), which was the reason given for keeping it (question 8). Lean: write the format in rule T3 at the next draft, each entry with its stamp's signature, and null allowed.
2. **Does answer 6 stand, now that the comparison with Identity is corrected?** Lean: yes. K1 leaves it to the Module, and the reason given with the question stands: with the current key alone, the server's key-keeping becomes every agreement's risk.

## 8. What remains for the texts' final

The cMIP's draft 2, and both texts reread on it (S-B1 with it); the ground line at the pin, at DubPay's reread; the stamp act's format (question 1); DubLaw's word on the reach; the Opus read. After them the specification acts, the cMIP's first (S-B3). What the code half must build is wave 1 B's §7 as it stands, less the second check it kept for S-B2; its §8, for DubWeb, is unchanged.
