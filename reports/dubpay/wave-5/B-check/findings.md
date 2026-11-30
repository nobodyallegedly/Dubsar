# Split, draft 2: a stranger's findings

*DubPay's session W5-B-check, 30 November 2026. A record of work, this session's; it decides nothing and changes nothing in the text, its vectors or its checker. DubPay answers each finding in writing (`docs/dubs/common.md`, "Final"). Author: Nobody, allegedly, with machine help. Licence: CC BY 4.0 (`LICENSE-DOCS`). The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning, which stands over the text read here: "This version of agreements is not to be used bare. Big warning needs to be placed on it."*

*Read: Dubsar, branch `claude/dubpay-w5-b-split-cwpkk4` at a49bdc9 (`split-draft-2.md`, `vectors-draft-2.json`, `stand-ins/`, `tools/dubpay/wave-5/split/check-draft-2.mjs`). MOR: Agreements draft 26 at 6b058a9a, Money draft 15 at d0f77ae1 (both SHA-256 checked against `PINS.md`: they match), the header draft 1 at 96bd525e, and at MOR main 5fd9e25: `docs/lead/notes/2026-11-30-answers-mo1.md` (MOR PR 513), `docs/lead/principles.md`, `docs/lead/what-stands-now.md`. These findings were written before this session read `report-draft-2.md`, `report.md` or `split-draft-1.md`; where it differs from them is in `report.md` beside this file.*

*Marks: TRACED (to a rule or line of a text named), COUNTED (by rerunnable code: the published checker, or a copy of it changed in this session's scratch space and not committed), INFERRED (this session's reading). Severity: **breaks** (the text says something its ground does not allow, or its checker contradicts its text), **misleads** (a reader would take away something that does not hold), **wording**. Used is not checked: a case that matches says the text and its vectors agree, never that the cMIP works.*

---

## 1. The checker, rerun

On a fresh copy of the four paths at a49bdc9, under Node 22: **86 cases, 86 match, 0 mismatch, 30 cases that must fail; 20 of 20 rules named; 10 of 10 answer words; 40 suite steps (pass 11, pass in part 19, does not fit 4, open 6); 12 Terms acts, none carrying `split_socket`, every `body` naming a Text act held, none naming `cmip-split-d1`.** Exit 0. *COUNTED.* Draft 1's 81 cases (in `vectors.json` at a49bdc9) have the same question and expected answer in draft 2: 81 of 81. *COUNTED.*

**Flips, each on a scratch copy:**

| Flip | What changed | Result |
|---|---|---|
| A, an expected answer | c62's expected lines: m2 241 to 240, m3 240 to 241 | 85 match, 1 mismatch (c62), exit 1. *COUNTED* |
| B, a named rule in a case | c09's expected rule S6 to S10 | 85 match, 1 mismatch (c09: got S6), exit 1. *COUNTED* |
| C, a named rule in the checker | S8's tie-break reversed (a tie to the later holder in the stake) | 84 match, 2 mismatch (c62, c72), exit 1. *COUNTED* |

**Does each case decide its named rule?** Each rule's check was removed or changed in turn in a scratch copy, and the cases that then fail were listed (*COUNTED*). Most cases decide their rule: c20 (S1); c10, c11, c12 (S2); c14, c15, c16, c18 (S3); c19, c81 (S4); c06 (S5); c04, c09, c65 (S6); c04, c05, c85 (S7); c62, c72 (S8 and S9's tie by order); c73 to c80 (S9); c08 (S10); c06, c07, c63 (S11); c30, c32, c33, c34, c35, c67, c68 (S12); c36, c37, c53, c59 (S13); c41 (S14); c45 (S15, against a checker that would read K3 on the receipt); c52 to c55 (S16); c24, c69, c70 (S18); c21, c22, c23, c43, c44 (S19); c83, c84, c86 (S20). The ones that do not are findings M1 and M2 below.

---

## 2. Findings

### Breaks

**B1. A payee's extra invoice turns a paid line into "owed whole".**
- *What.* S13: payout invoices of one payee naming a split "whose amounts together exceed the due are each **not valid**"; S14: a line with no valid payout invoice is **not shown**, owed whole. So once Ben's 340 is paid in two settled parts (c26: 200 and 140, each settled), one more invoice of 10, signed by Ben alone, makes both settled invoices not valid and the line "not shown, owed 340" (c37 expects exactly this). *COUNTED* (c26, c37 as published).
- *Where.* `split-draft-2.md` §7, S13 and S14; §8.1, rule 8's row; vectors c36, c37.
- *Which rule.* Money draft 15, rule 8: "An invoice alone binds nobody, addressed or not"; rule 15: each invoice "settled or not settled whole". §8.1 claims the text leaves rule 8 whole because "what is owed is read from the split, made under the Terms, never from an invoice". Here an unpaid invoice changes what is owed, and money already settled is shown as owed. *TRACED* (the rules and the claim); the effect, *COUNTED*.
- *Fix.* Read the parts in order: a part invoice is valid while the parts shown before it, with it, stay within the due; one that takes the parts above the due is not valid, alone; where nothing orders two such invoices, they are a fork, shown, never chosen between (as draft 26 treats competing acts, §5.12). A settled part never loses its ground to a later ask. c37 then answers **settled**.

**B2. The checker demands the lines of zero that S5 says are not stated.**
- *What.* S5: "Lines of zero are not stated." The checker computes every `top`, role and owners' line and the play-count cut, zero or not, and compares the whole list; only creators of zero are dropped. A split that follows the text is answered **not valid** (S11). Probe on a scratch copy: trio's Terms, R 2, no fee: 0.8, 0.6, 0.6, floors 0, 0, 0, two units to m1 and m2; the split states m1 1 and m2 1 and no line for m3; the checker answers **not valid (S11)**, its computed lines including "m3 0". *COUNTED.* No published case has a line of zero, so 86 of 86 hides it.
- *Where.* `check-draft-2.mjs`, the `computed` list in `splitRaw` (waterfall `tops`, `roles`, `owners`; play-count `cut`); S5.
- *Which rule.* The text's own S5 against its checker; `docs/dubs/dubpay.md` §5: conservation and remainder rules tested on random sequences. *TRACED.*
- *Fix.* Drop lines of zero from `computed` before comparing, in both divisions; add a case with a zero owners' line and one with a zero `top` line.

**B3. S20 reads the ending condition to answer about a filling.**
- *What.* S20 answers whether what a filling gave still applies by reading K4: not ended, **valid**; ended, **unchecked** (S18); K4 unchecked, **unchecked**. So the answer about a filling turns on the agreement's ending.
- *Where.* §7, S20; §3.1 (c); vectors c82, c83, c86; F18.
- *Which rule.* Draft 26, 5.10.6: "A verifier MUST NOT read any ending, or any ending condition's answer, as reaching an unknown party's filling"; §6, K4's row: "It is never asked about a filling (5.10.6)"; 5.4.3 and 5.10.6: what a filling's Terms give counts "for as long as their words say, on the clock they name … whether or not the agreement has since ended". And 5.5.3 asks K1's answer only for an ended agreement (dissolved is "ended, and no filling still applies"), so S20's **valid** is given only where nobody asks it, and **unchecked** wherever it is asked. *TRACED* (the quotes); the reading, *INFERRED*.
- *Fix.* S20 does not read K4. The plan states no end for a role line, so what the filling gave applies, by the words and on the Terms' clock, **valid**, *as shown*, ended or not; what is paid on that line after the ending stays held under S18, which is about splits and payouts, not about the filling. If DubPay would rather hold S20 too, it answers **unchecked**, naming S18, in every case, without reading K4. Either way c83 and c86 change, and K4 leaves S20's Accepts.

**B4. The cMIP in K1's socket does not answer K1's question.**
- *What.* K1 asks "What do these words say?" and produces "a reading for people, and any parts for machines". §5 of the text: "A reading for people it does not produce: the words are read by people directly"; §3.1 and `stand-ins/words.md`: the plan is read from the parameters, "never from the words". So the cMIP in K1's socket reads no word and gives no reading.
- *Where.* §3.1, §5 (Produces), `stand-ins/words.md`; F13 and F17 come near it and do not name it.
- *Which rule.* Draft 26 §6, K1's row (question and Produces); §3.1, **The words**: "The grammar does not read them; the body's cMIP does (task K1)"; 5.10.7: a filling "has exactly what the Terms its proof names give, as their K1 cMIP reads them". *TRACED.*
- *Fix.* Say it plainly as friction, beside F13: either the split, in K1's socket, gives a reading for people (at least: the plan as its parameters state it, labelled as the parameters, not the words), or the MOR lead says a K1 cMIP may read its parameters only and leave the reading to a cMIP that names it (F13's lean). Until answered, §5 says the split fills K1's socket without answering K1's question.

### Misleads

**M1. No case decides the largest remainder.**
- *What.* With the largest-remainder rule replaced by "the units left go to the holders in the stake's order", all 86 cases still match. *COUNTED.* In every published case the largest remainder is also first in the stake (c02: Ana 0.6, first; c61: m1 0.4; c62: m1 0.8, then the tie; c72: a tie). A probe (trio, R 3, no fee: 1.2, 0.9, 0.9, two units to m2 and m3) matches under the published checker and fails under the changed one. *COUNTED.*
- *Where.* S8, S9(d); vectors c02, c61, c62, c72; §11: "Every rule S1 to S20 is named by at least one case".
- *Which rule.* `docs/dubs/dubpay.md` §4, principle 9: "every remainder an integer rule, an order and a worked example"; Dubsar `CLAUDE.md`: "Used is not checked". *TRACED.*
- *Fix.* Add a case like the probe, for S8 and for S9(d); say in §11 that "named" counts tags, not decided rules.

**M2. Other named branches no case decides.** Each removed in a scratch copy with no case failing, or failing only by a crash (*COUNTED*):
- S3, a receipt invalid on its rail, failing rule 5, or counting for nothing under rule 11: no case (the text cites c15 and c16, which test the pointer and the unit);
- S3, a waterfall split naming no receipt or two: no case;
- S3, K3 on the pointer answering other than valid: no case (and see M3);
- S3, the named act not held (c13) and S12, no `refs` (c33): decided only by a crash of the changed checker, not by a mismatch;
- S8, no stake held, **unchecked**: no case;
- S13, an invoice from one with no line (c31): still **not valid (S13)** with that check removed, by the "exceeds the due" branch;
- S14, valid payouts each settled that "come short": no case (c38's shortfall is Money's not settled, not a short sum);
- S14, the reason "held below `hold_below`" (c56): the checker never compares reasons;
- S17: c48 to c50 pass on Money's givens (rule 11's answer); no check of S17's own decides them.
- *Which rule.* As M1. *Fix.* One case per branch; the checker compares the reason where the text names one.

**M3. Most answers rest on an answer F3 says the core cannot give, and on defaults.**
- *What.* The checker reads an absent K3 answer as **valid**, an absent K4 answer as **not ended**, and an absent `terms` on a K5 answer as the split's own Terms (`given_keys`, documented). With K3 on the payee pointer answered **unchecked**, as F3 reads draft 26, 57 of 86 cases change; c82 is **valid** only because K4 is absent. *COUNTED.*
- *Where.* S3 ("counted in its name by K3"), S12, S20; `check-draft-2.mjs`, `k3()` and `filling()`; vectors `given_keys`.
- *Which rule.* Draft 26 §3.6, **Unchecked**: "A missing act never becomes a yes, and never a no"; the text's own F3. *TRACED.*
- *Fix.* Write the defaults as a stand-in file of their own, labelled ("stand-in: K3 on Money acts, waits for F3"); S3 and S12 say what a verifier answers while F3 stands; give K3 and K4 explicitly in each case that needs them.

**M4. User-centric's listener is a link the payee side adds.**
- *What.* S9(e): "a listener is the `to` of the invoice the receipt answers". The incoming invoice is signed for the agreement by the service (stream fixture: `I-l1`, signer `id-svc`, `to` `id-l1`). So the payee side names whose money it was. And `to` names whom an invoice is addressed to, not who paid it.
- *Where.* S9(e); §8.1, rule 12's row ("a field the payee chose to fill"); F6; `stand-ins/use-record.md`.
- *Which rule.* Money draft 15, rule 12: "A link to the payer's MOR identity is the payer's to add, by an act of the payer's own; a payee adds none"; rule 8: "An invoice alone binds nobody, addressed or not". *TRACED* (the rules and the fixture); the reading, *INFERRED*.
- *Fix.* §8.1 does not claim rule 12 whole for user-centric; F6 quotes "a payee adds none" and names the two readings (the payee side's `to`; an act of the payer's own, as rule 12 asks) for the MOR lead.

**M5. S7 asks K5 a question K5 does not answer.**
- *What.* S7 fills a role line from "the K5 answer of the role's spot, for the buyer's assent the incoming invoice serves" (vectors key it by receipt: `spot-ref@R-in3`). K5 says who fills a spot; which filling a given sale belongs to (which referrer brought this buyer) is no part of its question or its Accepts.
- *Where.* S7; vectors `given.k5`; not in §13.
- *Which rule.* Draft 26 §6, K5's row: question "Who fills this spot, by which proof, and on whose word; and does it still take new identities?", Accepts "the role (its socket's parameters) as the Terms its proof names state it". *TRACED.*
- *Fix.* Name it as friction: where the tie of a sale to a filling is read from (the buyer's assent naming the referrer's act in `relies_on`; or the spot's cMIP, with a question K5 does not have), with DubPay's lean.

**M6. A later split un-grounds an earlier, paid one.**
- *What.* S4: two splits of one Terms on one payment "are each **not valid**". A service that signs a second split on a second receipt of the same payment turns the first split, and every payout already settled under it, not valid.
- *Where.* S4; c19. *Which rule.* Draft 26 §5.12 and 5.13.3 (competing acts: the one shown after does not count, or a fork, never both struck); principles, "Nothing is ever updated, it's new acts". *TRACED* (the rules); the effect, *INFERRED*.
- *Fix.* As B1: the one shown after is not valid; with no order, a fork, shown.

**M7. A receipt carries no clock.**
- *What.* S9(a) places a receipt in a month only by "its own anchoring to the clock the Terms name". Money draft 15's receipt has no clock field (rail, proof, amount, paid, answers, refund route, for, under), and draft 26 says "An act that names a clock is anchored to it". Whether a receipt can be anchored to an agreement's clock at all is not said; if not, every play-count split is **unchecked** (c76).
- *Where.* S9(a); not in §13. *Which rule.* Draft 26 §3.4 **Anchoring**, 5.8.5; Money draft 15, the receipt's table. *TRACED*; the consequence, *INFERRED*.
- *Fix.* Friction, for the MOR lead: how a Money act is anchored to an agreement's clock.

**M8. `refs` on a Money invoice.**
- *What.* S12 needs a payout invoice to name its split in `refs`. Money draft 15: "An act of Money that has a field these tables do not give … is not a Money act", and the invoice's table has no `refs`; Money's dependencies name Envelopes' `refs`, and draft 26 5.13.1 reads "the layer below's `prev` and `refs`". If `refs` counts as a field the table does not give, every payout invoice is no Money act.
- *Where.* S12; F4. *Which rule.* Money draft 15, "The data each act carries", last sentence. *TRACED*; the reading, *INFERRED*.
- *Fix.* F4 quotes that sentence and asks it with the rest.

**M9. A declaration that depends on the parameters.** The text declares a clock "only under `division = play_count`" (§6). Draft 26, 5.8.6: a cMIP "declares what it needs in its own published text", and Terms that do not supply it are **invalid**. Whether a declaration may depend on the parameters is not said, and `stand-ins/declaration-form.md` does not name it as part of its gap. *TRACED* (5.8.6); *INFERRED* (the gap). *Fix:* add it to the stand-in's gap and to §13.

### Wording

- **W1.** `check-draft-2.mjs`, line 15: "Run: node tools/dubpay/wave-5/split/check.mjs" names draft 1's checker. *TRACED.*
- **W2.** S11 lists "S19 and S18 (beneath, and held)" among the rules a not valid answer names first; neither gives **not valid** (they give invalid, fork, unchecked). Say they are asked before S1, and stop the split's answer there.
- **W3.** S1 and S19 do not say what is answered for a split whose `kind` names this cMIP when the Terms' `body` names another cMIP; the checker gives **unchecked (S19)**, which S19 words as a verifier that "lacks" the cMIP. c21's `what` still says "the split socket".
- **W4.** `hold_below`: §4 says a due below it "is held, owed, until gathered", but S13 lets a payee invoice it at once, and only S14's reason changes. Say which.
- **W5.** S16: the checker also answers not valid where `fee_borne` is above the line's amount; the text does not state that rule.
- **W6.** §8.2's knots omit `paid` (receipt to pointer).
- **W7.** §3's quote of §3.6 stops at "and of nothing else"; draft 26 goes on "in this text but what a closing pointer says". Quote it whole or mark the cut.
- **W8.** F5 cites the MOR lead's answer 1 to MO1, which is about which receipt's amount stands (rule 11); the ground for dividing what moved beyond the invoice is rule 15's "What a receipt moved beyond its invoice's amount answers nothing" read with S3. Cite that.
- **W9.** Five stand-ins carried from draft 1 still say "Split, draft 1" and "never folded into `split-draft-1.md`"; `encoding-keys.md` gives this cMIP's label as `cmip-split-d1`, while the vectors use `cmip-split-d2`. §10 says they hold as written; the label does not.
- **W10.** §6 restates the declaration's content in the text; it is the stand-in's. Point to it, do not restate it.
- **W11.** Draft 26 5.8.5 and 5.4.1: Terms that state a clock are provisional until anchored, and "nothing counts under them". Every play-count Terms states one; S19's list of what is beneath names invalid and fork only. Name "not yet anchored" there.

---

## 3. Divisions worked by hand

All in `unit-sat`, shares in millionths. *Each worked by hand; each agrees with the vector and with the checker's output (COUNTED for the latter).*

- **c02** (film, R 1,001). Distributor 1,001 × 150,000 / 1,000,000 = 150.15, floor **150**. The referrer's spot is not filled: its line falls to the owners. No fee. O = 1,001 − 150 = 851. Ana 851 × 600,000 = 510,600,000: 510, remainder 600,000; Ben 851 × 400,000 = 340,400,000: 340, remainder 400,000. Floors 850, one left, to the larger remainder, Ana: **511, 340**. Sum 150 + 511 + 340 = 1,001.
- **c62** (trio, R 902). Fee stated 100, at most floor(902 × 120,000 / 1,000,000) = floor(108.24) = 108: within. O = 802. m1 802 × 400,000: 320, remainder 800,000; m2 and m3 802 × 300,000: 240, remainder 600,000 each. Floors 800, two left: m1 (800,000), then m2 over m3 (600,000 each, m2 first in the stake): **321, 241, 240**. Sum 100 + 802 = 902.
- **c04** (film, R 1,030). Distributor 154.5, floor **154**. Referrer 1,030 × 50,000 / 1,000,000 = 51.5, floor 51; two holders, floor(51 / 2) = **25** each; the unit left goes to the owners. O = 1,030 − 154 − 25 − 25 = 826. Ana 495.6, Ben 330.4: floors 825, one left, to Ana: **496, 330**. Sum 1,030.
- **c72** (stream, 111 in). Cut floor(111 × 100,000 / 1,000,000) = floor(11.1) = **11**. Pool 100, three creators with one play each: 33.33 each, floors 99, one left; remainders equal (100 mod 3 = 1 each); the tie to `id-a`, first in `creators`: **34, 33, 33**. Sum 111.
- **c73** (stream, user-centric). R-l1 600 (`to` id-l1): cut 60, net 540, by l1's plays (a 30, b 10): a 405, b 135. R-l2 400 (`to` id-l2): cut 40, net 360, by l2's plays (b 60): b 360. Cut **100**, a **405**, b **495**. Sum 1,000.
- **c74** (c73 plus R-l3 100, `to` id-l3, no plays). Cut 10, net 90 to the common pool, by all plays (a 30, b 70 of 100): a 27, b 63. Cut **110**, a **432**, b **558**. Sum 1,100.

**Two that must fail, by hand.**
- **c09** (film, R 1,000). The split states a fee of 30; the most is floor(1,000 × 20,000 / 1,000,000) = 20. 30 > 20: **not valid, S6**.
- **c59** (small). One invoice gathers Ana's dues in S-s1 and S-s2, 60 + 60 = 120, for 110. A gathering must equal the dues it names: **not valid, S13**.

And **c63** (trio, R 1,000): 100 + 430 + 270 + 200 = 1,000, so S10 holds; the computed lines are 360, 270, 270, so **not valid, S11**. *Each by hand.*

---

## 4. F3, read

**It holds.** Money draft 15, rule 4: whether an act made for an agreement counts in its name "is Agreements' to answer, under the cMIP in that power's socket (Agreements, §5.6; task K3)". Draft 26: a power is "an entry in Terms saying that a Statement of a given kind counts" (§3.2); its sort is "a kind of Statement: `assent`, `counter_signature`, `contest`, `resolves` … or a K7 fingerprint", and a sort that is neither those words nor a fingerprint makes the Terms no Agreements act (§4.1, §4.2); a K7 sort is "for every Statement whose kind names that cMIP"; K3 accepts "the act asked about (a Statement of that kind)" (§6). An invoice, a receipt, an invoice end and a payee pointer have no `kind`, so no power can be written for them. *TRACED.*

**One reading F3 leaves out.** 5.1.2 gives a second route: "Where x's Terms give no such power, x signs by every one of its signers: one act by each of them". It speaks of "an act", but its test of "one signing" names Statement fields (`terms`, `kind`, `content`, `settlement`, `resolves`, `continues`), and Money's rule 4 names K3 only. So it does not rescue the Money acts either, but a reader of F3 should see it was weighed. *TRACED* (the quote); *INFERRED* (that it does not apply). F3's weight is larger than §13 says: M3 counts 57 of 86 cases resting on K3 answering for a payee pointer.

---

## 5. The thirteen parts

Present, in order, numbered 1 to 13 (14 and 15 are extra): title; warning; task; parameters; accepts and produces; what it declares; rules; what it never does; header lines; stand-ins; vectors; suite steps; friction. *TRACED* (read).
- **The warning first:** yes, the box opens the text after its title line and the line naming its ground; his two lines quoted exactly; part 2 points to it.
- **K1, its socket and its question quoted:** yes, draft 26 §6's row whole, and §4.2's row for `body`.
- **Part 8:** Money draft 15's guarantees come first, rules 8, 15 and 12 leading (8.1); draft 26 §6's are quoted and held "only as far as it counts in an agreement's name" (8.2). Two of the claims in 8.1 do not hold as written: rule 8's (B1) and rule 12's for user-centric (M4).
- **Stand-ins:** seven, each in its own file under `stand-ins/`, each labelled with what it waits for. Two are partly folded or out of date: §6 restates the declaration (W10); five name draft 1 and one names `cmip-split-d1` (W9). The checker's defaults (M3) are a stand-in with no file.

---

## 6. The friction, read

Each of F1 to F18 is real as stated, read against the texts it cites; F1 and F2 are answered (MOR PR 513, quoted correctly); F9's quote of the header checks out (header draft 1, "the Terms' `amount` is compared with what is paid"). *TRACED.*

Where an item is weaker or stronger than it says:
- **F3** is stronger: most of the vectors rest on it (M3).
- **F6** (carried "as draft 1"; draft 1's F6 quotes rule 12's "nothing more of the payer" and rule 8) should also quote rule 12's next sentence, "a payee adds none", which the `to` of an invoice signed on the payee side meets head on (M4).
- **F4** should quote Money's "not a Money act" sentence (M8).
- **F13 and F17** should name that the cMIP in K1 answers no part of K1's question (B4).
- **F18** should be read with B3: reading K4 crosses 5.10.6. Holding S20 is a choice; doing it by reading the ending is not.

Missing: B3 (5.10.6), B4 (K1's question), M5 (K5 and the sale), M7 (a receipt's anchoring), M8 (`refs`), M9 (a declaration that depends on the parameters).
