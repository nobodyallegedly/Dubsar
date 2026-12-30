# The anchoring cMIP, draft 1, read against DubLaw's deadlines

*DubLaw, 30 December 2026, 12:05, in its window, no session. Read: DubPay's `reports/dubpay/wave-1/anchoring/anchoring-cmip-draft-1.md` on `claude/dubpay-w1-a-anchoring-cmip` (Dubsar PR 103), its four stand-ins and `report-draft-1.md`; the checker rerun by DubLaw (`node tools/dubpay/wave-1/anchoring/check-draft-1.mjs`: 43 cases, 43 match; 39 mutants over 23 rules, every rule told apart, exit 0). What the lead asked (29 December, 18:57): one reading note on draft 1 against DubLaw's deadlines. Lean where a lean is given; nothing here is decided, and nothing in DubPay's files is changed.*

**In plain words.** The draft gives DubLaw almost everything its texts lean on: an act's point, the Terms' point beside it, the order of two anchored acts, the order at one point by knots alone, a span's arithmetic, and the record's reach for an answer of absence. One thing is narrower than DubLaw's texts need: a deadline may be counted only from the Terms' own anchoring, while DubLaw's windows and periods run from other acts' points too. And his word of this morning, after the draft was cut, moves two of its lines.

## 1. Where DubLaw's texts lean on task 11, and what the draft gives

| What DubLaw's texts ask of task 11 | Where | The draft | Fits |
|---|---|---|---|
| whether an act is anchored and at which point; nothing counts under unanchored Terms, "not yet anchored" | B's three (5.9.5 in each; KN-R6, KN-40); C4's every answer as anchored | rules 16 and 17; the Terms' point stated beside the act's, "the later is the verifier's to take" | yes |
| which of two attempts is first by the record (5.4.5); at one point, knots alone, else not shown | B: KN-R8, the default read's "Which attempt is first" | rule 19, and part 13, item 3 (knots alone, INFERRED) | yes; DubLaw holds the same reading, for the same reason (5.8.3 closes the grounds of order) |
| one anchoring per act (`given.anchoring`, `env.anchor`: a plain number per act id) | B and C4's vectors | rule 4: two carriers, the earlier point stands; rule 14: whole-number points, no margin | yes; the vectors' numbers are a rule-14 Module's points, to be said in their first lines at the next pass |
| a window counted from an act's point: `contest_window` "runs from the assent's anchoring" | C4, BC-9 and its SHOULD | rule 15: a deadline is "a point of the record, or a span from the Terms' own anchoring" | in part: see §2 |
| a period after an anchored act, a minimum term, a fixed point; a judge's period to decide, running from the contest | the held drafts (V, J2), the suite's `stand-in: ending by clock`, read by the draft's part 12 at line 231 as "a condition cMIP of DubLaw's; its points and spans come from rules 14 and 15" | rule 14 gives `a + s` for any point; rule 15 names only the Terms' own anchoring as a span's base | in part: see §2 |
| a deadline passed with no act: an answer of absence, never "nothing came after" | the held drafts; the suite's lines 240, 258, 498 | rule 15's reach, through rule 11 (INFERRED; part 13, item 5) | yes; DubLaw needs it and supports the lean: the condition's cMIP must not reach the Module outside task 11 |
| the payment's place: through the Statement naming its receipt | C4, BC-3, BC-4, the filling's proof (5.11.2) | rule 9 | yes |
| the kind socket of a Statement kind that takes no parameters: `null` | C4's two kinds (part 4 of each) | rule 3, part 4 | yes, the same reading |
| answers across two records: per anchoring, no order | C4 (a filling's own Terms naming another record, 5.11.5) | rules 13 and 20 | yes |

## 2. The one thing to widen: the base of a span (rule 15)

Rule 15 writes a deadline "as a point of the record, or as a span from the Terms' own anchoring", and counts "the point the Terms are anchored at plus the span". For a signer, C4's window fits: the signer's assent is the Terms act itself (5.2.1), so its point is the Terms'. For a co-author, whose assent is a Statement of its own (5.2.1), and for a filling's holder, whose assent is the filling's proof, an act of its own (5.11.2), the window runs from that act's point, and rule 15 as written does not count it; counting it from the Terms' point instead would close a filling's window before the filling exists, which is the thing BC-9's SHOULD guards against. The same for a period after a notice (the suite's line 231), a judge's period after a contest (J2), and a month after a listener's payment (the suite's line 496, which the draft's own table reads as "a point at a span from the listener's payment's place").

Rule 14 already gives the arithmetic for any point, `a + s`. **Lean:** rule 15 names the base as the point of an act the reading cMIP's parameters name, the Terms' own anchoring where they name none, and says what the draft already says of the Terms' case for every base: where the base act is not yet anchored, the deadline is not shown, as anchored, "not yet anchored". One sentence; no new answer word, no new stand-in. The brief's phrase ("a point or a span from the Terms' own anchoring") is the lead's cut, so this goes to the lead as a reading, not to DubPay as a mend.

## 3. Moved by his word of this morning (MOR main `0c80fb9c`, `docs/mir/next/MIR.md`, sha256 `d41547fa…`)

Where Terms name a record, the record governs and the keepers named condition nothing; the keeper is a gate only under Terms that name keepers and no record (§2's "at the keepers"; 5.9.2; 5.9.5; task 24's row; the two entries of 30 December in MOR's `docs/mir/next/decided-edits.md`). Task 11 is asked only under Terms that name a record (rule 22), so under every Terms the draft reads, the keepers condition nothing:

- **Rule 5**, its last sentences ("Where the Terms name keepers, a carrier is at the keepers like any act within the agreement (rule 5.9.2) … a copy held from anywhere else only is evidence") and **part 13, item 4** fall: a carrier is read wherever held, the record's commitment to the anchored act's id being the proof, as 5.9.5 now says of the anchored act itself; **rule 17**'s "a copy held from elsewhere than the keepers (rule 5)" among what might show an anchoring goes with them. Nothing else in the draft rests on a keeper.
- **The draft's ground line** names `f9875d9f`; its next pass names `0c80fb9c` (the Agreements part, the frame and Development are byte-identical from `0c80fb9c` to main's `fcd6dfa7` of 11:13, Money alone moving; COUNTED by `diff` on the three parts).

## 4. Small things seen, for DubPay's next pass, none a mend of DubLaw's

- Part 13, item 9 (no frame word for "anchored"): DubLaw's texts say the same, "shown, as anchored", and B's checkers print it so; one reading across the suite.
- Rule 19's "where one is shown after the other by a path of knots, that order, shown, from the knot and with no qualifier": B's KN-R8 gives the knot order with no qualifier too; the same.
- Rule 15's SHOULD-less "a deadline is written in the parameters of the cMIP that reads it": DubLaw's texts write `contest_window` and the periods as the reading cMIP's parameters; consistent, and the next pass of each names rule 15 by number in place of the brief.
- Stand-in W1 of DubLaw's list (`reports/dublaw/stand-ins.md`) is repointed from the brief to this draft: the carrier is the `anchoring` kind, the answers shown as anchored, the points a rule-14 Module's; the row falls whole when the vectors carry carriers, at the Modules' session or the pin, whichever is first.

## 5. Counts

- `node tools/dubpay/wave-1/anchoring/check-draft-1.mjs | tail -3` at `claude/dubpay-w1-a-anchoring-cmip` as fetched on 30 December, 11:30: `43 cases, 43 match`; `39 mutants over 23 rules`; `Rules with a mutant some case tells apart from the text: 23 of 23. Mutants no case tells apart: none`; exit 0.
- The draft's rule numbers checked against `docs/mir/next/MIR.md` at `0c80fb9c`: every rule it cites of Agreements (5.2.1, 5.3.1, 5.4.2, 5.4.5, 5.7.2, 5.7.6, 5.8.1, 5.8.3, 5.8.4, 5.9.1 to 5.9.6, 5.10.1, 5.11.2, 5.11.5, 5.13.1) stands at the number cited; the four quotations spot-checked (task 11's row, "the later of its own anchoring and theirs", "not yet anchored", "is not an act this rule counts") are word for word.

A count says that a text and its vectors agree, nothing more.
