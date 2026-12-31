# Custody by the rail's order, draft 3: the session's report

*DubPay, wave 1 J, 31 December 2026, for DubPay's reread and the Dubsar Suite lead's. Nothing here is decided. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Marks: TRACED, the words of the pin or of the payment cMIP's draft 1 give it; COUNTED, by a script that can be rerun; INFERRED, this session's. Chapter and rule numbers are the pin's unless an older draft is named. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**In short.** The custody cMIP stands again, without its clock. The pin gives it everything draft 2 waited for: the task's number, 17; the socket, the custody declaration, kind 3; the declaration's form; what a rotation keeps and leaves out. What the pin takes away is the clock, the anchors and the owner's word on time, and with them 35 of draft 2's 52 cases. What is left to order a payment against a rotation is the frame's knots and the rail's own record, and on the suite's two rails the second is thin: on-chain, a payment to the new entry is the only witness of the change the rail can carry; on Lightning, nothing is. So the text answers `before`, `after`, or `not shown` with the dispute named, and the one count it adds beyond Money's own words, that a payment mined at or before the rail's first witness of the change counts, is DubPay's ground, labelled, stood in for (S-U2) and asked of the MOR lead (§6). The checker runs 47 cases and fails on each of 30 mutants; every citation exists (§3).

*DubPay's reread, 31 December 2026, 18:45: one line added to the checker, reported and not enforced: for each live case, whether a mutant of the rule it names (or of a rule in `also`) moves that case's own answer, as the rails', routing's and conversion's checkers enforce per case; here 44 of 47 are so moved, and three are not, K49 (C9, an empty display no mutant can move), K60 and K64 (C1, Money's own answers, not valid and unchecked, given before this cMIP is asked, which C1's mutants do not reach). Either a C1 mutant that asks the cMIP where rule 5 answers first and a C9 mutant for the no-declaration case, or those three cases labelled as the core's, is for the next pass. Rerun after the edit: 47 cases, 47 match; 30 mutants over 9 rules; 240 distinct citations, 240 found. Nothing else changed.*

## 1. The ground, checked (COUNTED)

- **The pin.** MOR main `dcde58a7`, `docs/mir/next/MIR.md`, sha256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, 1,946 lines. A draft, not a frozen core.
- **The payment cMIP's draft 1.** Dubsar main `dafd075`, `reports/dubpay/wave-1/payment/payment-cmip-draft-1.md`, sha256 `ff29b3f0…`, 235 lines, unchanged on main since; with its report (§8 of `report-draft-1.md`) and stand-ins S-P2 and S-P3.
- **After the pin.** MOR main at `61c8c52a…` (sha256 of its `MIR.md`, 31 December) differs from the pin in six lines and no more, all the MOR lead's. The prompt named four; the diff shows two more of the same commit's wording:
  1. Agreements, task 18's row, line 1593 (`21b5e29a`; named): "the payer is the identity the invoice names in `to`" now reads "the payer is the identity, or the agreement by its root, that the invoice names in `payer`". This text reads the payer from Money's rule 12 and never from that row.
  2. Money, §3, the `rail` line, line 1053 (`f5858da0`; named): "A list of `rails`, or of a vault's entries, with an entry twice is outside the format: not a Money act." now reads "A list of `rails` with an entry twice is outside the format: not a Money act; of a vault's entries, Outside a declaration's form, above." The text follows main's wording and says so (C1(b); part 13): a vault with an entry twice is read as none from that chain act on, and a receipt naming it is not valid, "a chain act that carries no vault declaration" (Money, rule 5; case K60).
  3. Development, rule 8, line 1837 (`7b490c8e`; named): "A cMIP named at the inside's `spec`" now reads "A specification named at the inside's `spec`". Touches no socket of a declaration.
  4. Development, the D1 row, line 1942 (`7b490c8e`; named): "whose type a cMIP defines" now reads "whose type a specification defines", the pointer "the cMIP, or that specification". Touches no line of this text (part 9: the declaration takes no header line).
  5. The frame, §5, line 199 (not named): "or with the cMIP's where a cMIP's type was named" now reads "or with the specification's where a type a specification defines was named (Development, rule 16)". The same wording change; this text says "not a Money act" of a vault outside its form and never names a cMIP's type.
  6. The frame, Appendix B, line 312 (not named): "cMIP" become "specification" three times in the common lines' sentence on `spec`. Touches no line of this text.
- **Where the prompt and the MIR differ.** One place, and not a contradiction: the prompt's reading (b), that a payment to the old entry proven at or before the earliest payment proven to the replacing entry "is before the change as the rail shows it". Money's rule 5 says of a payment the acts do not order "(b) is not shown, the order named as the reason; the rail's proof is what would show it", and whether the rail's first witness of the change is the rail's proof ordering the payment is what the MIR leaves open and this text cannot close. The text keeps the prompt's reading as DubPay's ground, says in C3(b) what it shows and does not, keeps the strict reading in part 13 (F24), stands it in (S-U2) and asks (§6, finding 2). Everywhere else the prompt and the pin say the same.
- **Where the prompt and draft 1 differ.** Nowhere found. The prompt's shape of the Module's answer, its "no rail point", and what it says of the payment cMIP's rules 5, 6, 10, 12 and 16 are draft 1's as read.
- **Where draft 1 and the MIR differ.** Nothing that stopped this text. What draft 1 lacks for task 17, the payment's place on the rail's record in the Module's answer, is a gap and not a difference: §5, finding 1. Draft 1's line that custody is task 17's (the payment cMIP, rule 16: "which receipt counts after a change of the chain key, for a vault: task 17's (Money, rule 5)") is the pin's.
- **The siblings read, not built on.** The on-chain rail Module's draft 4 (rules O6, O7, O9, O10, O11), the Lightning rail Module's draft 4 (L6, L9, L10, L11, L14, and its line that custody is task 17's and never the Module's), routing's draft 3 (R1, R9, R11, S-R4), conversion's draft 3 (its report, §10; its C9 table). The freeze suite at `PINS.md`'s version, v38 (MOR `c894ab4c`, sha256 `18d5f16b…`, 541 lines, fetched from the branch that carries it), read for part 12; the suite's rewrite on the MIR is S-A3's.
- **The MOR lead's list** of 31 December (`docs/lead/notes/2026-12-31-money-second-coffee.md`, MOR main `c26ecce8`), items B3, B4, B5, B6, B8, H3 and H5, read as the MOR lead's leans of their date, labelled so where the text uses them; nothing of it is the pin.
- **His words.** The wish of 29 December (17:25 and 17:28) and the stint's wish of 26 November, as the prompt gives them and draft 2 keeps the latter, quoted exactly in the text's head; the MOR lead's three answers of 30 November labelled the MOR lead's; nothing of his paraphrased into a rule.

## 2. What was placed, by part

- **The title.** "Custody by the rail's order, draft 3": DubPay's lean, the two titles not taken and why in part 13 (F21).
- **The ground line and the warning box** as the prompt gives them, his two sentences exact, the core's own line of Agreements beside them, and the line that a receipt counting in an agreement is the agreement's cMIPs' and never this one's.
- **In plain words** retold for the rail's order: what happened when the owner changed the key, and what can and cannot be said of a payment made around it.
- **Part 3, the task.** Task 17, `[17]` in field 2 (Development, rule 8); the socket, kind 3; the question and what it accepts, quoted whole from Money's §5; what is not this task's, each with its rule (a pointer, Money's rule 1; a refund route, rule 16; an agreement, Agreements' §5.12; the order of two acts, the frame's §3; whether a payment was ever made, Money's rules 6 and 9); the way out, Money's two facts (§6).
- **Part 4, parameters.** None, `params: null`, in CDDL; why none and the two readings not taken (F22).
- **Part 5, accepts and produces.** The receipt and its `paid`, the payee's chain as the verifier holds it, the rail Module's answer with the rail's point beside it by hand (S-U1), the custody declaration's value; the words produced, `kept`, `before`, `after`, `not shown`, and "before, no yes" where it cannot tell; what it hands routing's S-R4 as its ground and not as an answer (S-U3).
- **Part 6, needs.** No field 14 (Development, §3, field 14); nothing of a clock.
- **Part 7, rules C1 to C9.** C1 who is asked and of what, Money's checks first; C2 the chain walked and the change; C3 what orders, (a) knots, (b) the rail's record, (c) neither, in that order; C4 what counts; C5 the payee's own receipt after the change (INFERRED); C6 the invoice places the payment, draft 2's clockless rule kept by the invoice's `binding` and the receipt's `answers` where the rail Module's proof binds the purpose (field 13); C7 the refund route, not asked; C8 without this cMIP, the two facts shown, the cMIP not held unchecked; C9 client conformance, the owner told at a rotation that replaces an entry, the payer's client told of a rotation that does not yet count, the payee's told that a receipt will count against it.
- **Part 8, what it never does.** No clock, no anchoring, no time; never that something did not happen; counts toward nothing; judges no chain act; reads no parameter; narrows nothing of the payer (draft 2's narrowing gone, and why); Money's guarantees whole.
- **Part 9.** M1 to M4 as pinned; the declaration takes no line (the frame, Appendix B); draft 2's F7 refused.
- **Parts 10 to 13.** Stand-ins (§4 below); vectors (§3); the suite's six lines; friction, F1 to F30, draft 2's twenty each kept, struck or answered with the pin's words, this draft's ten, what left since draft 2 by name, the six lines of §1.
- **What of draft 2 survived.** Its shape and its question; 17 of its 52 cases by id; its socket, task and declaration, now the pin's; its clockless rule (C6); its refund rule (C7); its no-declaration rule (C8), with the "good faith" gone; its client lines for the owner and the payee (C9), the clock lines gone; F1, F3, F5, F6, F10, F11, F12, F14, F16, F17, F18, F19 and F20 answered or kept, the rest struck with the clock. What did not: the clock and its parameters, the anchors, the clock Modules, the flow's pointers, the walk through `previous`, "voided" and "acknowledged", the payer's MUST, the header line, 35 cases.

## 3. The checkers (COUNTED)

`tools/dubpay/wave-5/custody/check-draft-3.mjs`, plain Node 18 or later, no dependency, run on the vectors from a fresh clone of the commit before the push:

```
47 cases, 47 match
30 mutants over 9 rules
```

Each of the 30 mutants, run alone with `--mutant <name>`, changes at least one case's answer and the checker fails on it (COUNTED: 30 of 30, by a loop over `--list`). The 35 fallen cases are listed, each with the line that fell it, and not run. Cases per rule: C1 17, C2 8, C3 24, C4 24, C5 5, C6 5, C7 1, C8 6, C9 4 (a case counts for its rule and the rules its `also` names); every live case names a rule of this text and every rule has at least one case, the checker exiting 1 otherwise. The checker says in its first lines what it is not: no verifier, no Module run, no chain and no proof read; the rail's point, routing's answer and which chain acts count are by hand (S-U1, S-C8; Identity's rules 9, 10 and 30).

`tools/dubpay/wave-5/custody/check-citations.mjs`, from conversion's with the paths changed and the reading of "C" and a number fixed to a rule (cases are "K" and a number here), run on the text, the eleven stand-ins' new parts, the vectors and this report against the pin, the payment cMIP's draft 1, routing's draft 3 and the text itself:

```
240 distinct citations, 240 found
```

Its `--quotes` pass finds every quotation of three words or more in the texts it searches but for those that are this session's own words (the titles, "before, no yes", the checker's lines), the suite's lines (the suite is not among its texts; read by eye against v38, part 12) and the MOR lead's list (in MOR's repository); read by eye, each of those is where the text says.

**The vectors**, `reports/dubpay/wave-5/C/vectors-draft-3.json`, 82 cases, 47 live, 35 fallen, generated by a script that is not part of the deliverable and checked by the two above. Shape: routing's and conversion's (`numbers`, `field_names`, `identity_field_names`, one act to a line, acts in the pinned fields by number, every test name made up, regtest and signet by number, test amounts in test units, no address of any service). The names-and-numbers table of the vectors is checked against the pin by the citations checker: 40 of 40.

## 4. Stand-ins

Eleven files in `reports/dubpay/wave-5/C/stand-ins-draft-3/`; draft 2's eight keep their names and their old text below a "Kept for the record" line.

- **Fallen (7):** S-C1 (the declaration's form and the needs: Money, §3; Development, §3, field 14), S-C2 (task 17: the frame, §6), S-C3 (the custody declaration and task 17's row: Money, §3 and §5), S-C4 (kept and left out: Identity, type 1, rules 16 and 17; `paid`: Money, §3), S-C5 (no clock: Money, rule 5; the frame, §3), S-C6 (one payment: the payment cMIP, rule 12; the Modules' O9 and L9), S-C7 (no good-faith sentence in the pin; two facts).
- **Narrowed (1):** S-C8, routing's answer: routing's draft 3 exists and R11 answers; its run is still by hand in one case (K76).
- **Standing (0).**
- **New (3):** S-U1, the rail's point in the Module's answer (waits for the payment cMIP's draft 2, session F); S-U2, what task 17 can order on the two rails and whether the rail's `before` is the cMIP's to count (waits for the MOR lead); S-U3, what this cMIP hands routing's S-R4 is its ground, not an answer (waits for routing's draft 4 and the Dubsar Suite lead).
- **Cited, not restated:** S-P2, S-P3 (the payment cMIP's), S-A3 (the anchoring cMIP's, the suite's version), S-R4 (routing's).

## 5. Findings for the payment cMIP's draft 2

Numbered, with the rule of draft 1 and DubPay's lean; the rail's point first.

1. **The rail's point** (the payment cMIP, rule 4(j); S-U1). The Module's answer states the word, the fingerprint, the trusted party, the amount, the entry and which payment this is, and nothing of where the payment stands on the rail's own record, though the on-chain Module's proof carries the block (its draft 4, rule O6) and task 17 accepts "the rail's proof, where it orders the payment against the change". Lean: one more item of the answer, "the payment's place on the rail's record, in the Module's own form, or none", stated by the Module and read by no rule of the payment cMIP; for the on-chain Module the height on the chain followed and the network; for the Lightning Module none.
2. **The network of the chain followed** (the payment cMIP, rule 4(j)). Two points order each other only on one record (C3(b); K69); the Module's answer names no network, and the vectors carry it by hand inside `rail_point`. Lean: part of finding 1's item, never a second field.
3. **Whether the proof binds the purpose** (the payment cMIP, rule 6; the Module's field 13). C6 lets the invoice place the payment only where the rail Module's proof binds the purpose, which this text reads from the Module's own text (field 13 holding 1) and not from anything the verifier is handed. Lean: the payment cMIP's rule 4 says where a verifier reads it, or the answer carries the word; this text asks for no change of rule 6.
4. **The commitment's `paid`** (the payment cMIP, rule 5). Where the proof binds the purpose, the payment committed to the receipt's `paid` as well as to the invoice, so the chain act and the position a receipt names are the payer's word at payment and not after. Task 17 rests on that (C1(b), C6). Lean: a line in draft 2 saying so, for task 17's sake, no new rule.
5. **The receipts of one payment as knots** (the payment cMIP, rule 12). That rule counts them once; C3(a) reads each as a knot for the payment's order, the payer's and the payee's alike, none preferred. Lean: a line in rule 12 that a receipt of the payment is a knot for its order wherever a rotation's kept ancestry holds it, and that two receipts of one payment do not order each other.
6. **The payment cMIP's rule 16** names task 17 as the pin does; nothing to change.

## 6. Findings for the MOR lead

As DubPay's read of 29 December already sent finding 2 of the rewrite; these go through the Dubsar Suite lead.

1. **Task 17's row names an input that rarely exists** (Money, §5; the MOR lead's list, item B3, says as much). On the suite's two rails the rotation is not on the rail: an on-chain proof carries a height and a rotation has none; a Lightning proof carries no order at all. "The rail's proof, where it orders the payment against the change" is met on the on-chain rail only by a payment to the replacing entry (C3(b)) and on Lightning never. Should the row say so, "or nothing where it does not" carrying the weight it does? Lean: a sentence in the row or in rule 5's two-facts passage, so that a reader does not look for a clock the rail does not have.
2. **May a cMIP of task 17 count a receipt the acts do not order?** Money's rule 5 says "(b) is not shown, the order named as the reason; the rail's proof is what would show it"; this text counts a payment mined at or before the rail's first witness of the change as before it (C3(b), first half), which the rail does not strictly show (part 13, F24). Is that room task 17's, "Which receipt counts after a change of the chain key, for a vault, is task 17's answer", or is the cMIP bound to not shown there? The MOR lead's leans in items B4 and B5, a rule 5(b) that asks no order ("at a point of the chain the verifier holds") and task 17 asked only of a receipt to a replaced entry, would make the question moot by taking the order out of (b). S-U2.
3. **The word for the two facts** (Money, rule 5 and §6; item B5). Where the chain holds no custody declaration, "this part states both facts": the text answers shown, the two facts named (C8), as item B5 leans and §7's row "shown | a receipt to a pointer that was left out or disowned" says of a pointer; rule 5's own sentence for a rotation that changed the vault says "(b) is not shown". Which is the receipt's word where no cMIP is named, shown of the facts or not shown of (b)? Lean: shown, the facts named, since nothing is lacking and nothing is asked.
4. **When task 17 is asked.** Item B5 leans to a receipt "to a vault entry a later rotation replaced"; this text asks the cMIP wherever a counting rotation after the chain act `paid` names is held and answers `kept` where none took the entry away (C1(e), C2). Lean: the row says of which receipts the cMIP is asked, so that two cMIPs of task 17 agree on it.
5. **Money's §3 on main.** Followed: a vault with an entry twice is the declaration's "Outside a declaration's form", none from that chain act on, and a receipt naming it is not valid by rule 5's own words (K60). Nothing to ask; said so that the lead knows the text is on main's wording there.
6. **The frame's §6 guarantee holds on the two rails** as read: a rotation's own words place nothing; the rail's witness is a payment the payee can bring about and the payer cannot move; the knots are what the payee kept. No flaw in the MIR found by this rewrite; finding 2 is a question of reach, not of error.

## 7. For routing's draft 4

1. **S-R4's handoff is a ground, not an answer** (Development, rule 7; S-U3). What this cMIP can hand routing is the chain as it stood for the payment, which it states as its ground (the frame, §5); task 17 produces which receipt counts and nothing else. Lean: routing's R11 reads the chain itself where it needs the declaration that stood, or the Dubsar Suite lead says how a verifier hands one cMIP's stated ground to another; this text asks (§9, question 3).
2. **The rotation that changed the routing declaration** stays routing's (R11); this text reads only the vault (C2) and names routing's rule where a case turns on 5(c) (K76).

## 8. For the rail Modules' next pass

1. **The on-chain Module** (draft 4): the answer should carry the payment's height on the chain followed and the network, once the payment cMIP's draft 2 gives the item (§5, finding 1); its line that custody is task 17's (its part on the theft window) stands.
2. **The Lightning Module** (draft 4): its line that "which receipt counts after a change of the chain key, for a vault, is task 17's and never this Module's" is right and is what this text rests on for C3(b)'s "nothing" (K56); its answer carries no point, and should say none rather than be silent.
3. **The push rail**, if one is written: field 13 says whether its proof binds the purpose; where it does not, the invoice places nothing (C6; K72).

## 9. Questions for the Dubsar Suite lead

With leans.

1. **"Shown" of what is worked out, "valid" of an act or a proof.** The text follows the lead's habit of 31 December for the four finals; no record of it stands in the repository. Lean: a line in `docs/dubs/common.md`, so that the four texts can cite it.
2. **"Not asked", the checker's word.** It stands in the vectors' `expected.answer` and `cmip` fields for a receipt the cMIP is not asked of, and in no answer of the text. Lean: keep it as the checker's word only, said so in the checker's head, as here.
3. **One cMIP's ground for another** (S-U3; §7). Lean: a verifier hands nothing; routing reads the chain itself.
4. **The rail's `before`** (C3(b), first half; S-U2). Keep it in draft 3, labelled DubPay's ground, while the MOR lead is asked, or pull it to not shown now? Lean: keep it labelled; the cases that turn on it (K17, K30, K53) are named in S-U2, and pulling it is a one-line change to C3(b) and three expected answers.
5. **The stand-ins' letter.** S-U for this cMIP's new stand-ins, since S-C on main is also conversion's and S-R routing's; draft 2's S-C1 to S-C8 keep their names. Lean: confirm, and give the next custody draft S-U from the start.
6. **The title.** F21. Lean: as chosen.

## 10. What the split's draft 5 can take

- The words for a receipt to a vault around a rotation, `kept`, `before`, `after`, `not shown`, and that `not shown` names the dispute and decides nothing (C3(c), C4), for the split service's receipts to a payee's vault (conversion's report, §10, its cases 61 and 62).
- C8 as written: where the payee's chain holds no custody declaration, the two facts, shown; the split's words should not count such a receipt either way.
- The vectors' shape for a receipt to a vault: `paid` as `[1, chain act, position]`, the chain acts in Identity's pinned fields, `counts` by hand, the Module's answer with the rail's point beside it (S-U1).
- The line that a cMIP's ground is not its answer (S-U3), where the split's text wants to read what custody worked out.

## 11. Limits

- The rail Module is not run, the chain is not walked by Identity's own rules and no proof is read: all three by hand in the vectors, labelled (S-U1, S-C8, `counts`). The checker checks the text against its vectors and nothing else.
- The suite's six lines are read, not run; no step of v38 runs this cMIP as written, and the rewrite is S-A3's.
- The two lines of MOR main that the prompt did not name (the frame's §5 and Appendix B) are placed by the diff of the two files and the wording of commit `7b490c8e`; their commit is not read from MOR's history here.
- C3(b)'s first half is DubPay's ground and may fall (S-U2); C5 and C6's reading of the Module's field 13 are INFERRED; the rest is TRACED to the pin or to draft 1, each rule saying which.
- Nothing of the payment cMIP's draft 1, of routing's or conversion's draft 3, of the Modules or of another Dub's file was changed; the six paths of the prompt are the whole of the branch.
