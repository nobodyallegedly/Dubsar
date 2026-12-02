# A stranger's read: refund after a contest, draft 2

*DubPay, wave 6, session B-read, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0 (`README.md`). Read: the text at `150f90c`, stand-ins, vectors; BC, KC at `f942163`; J at `11429d2`; R10 (main); draft 26 at MOR `bbcdb0a0`, Money draft 15 at `31cdcbf0`, both SHA-256 as `PINS.md` gives them (TRACED, `sha256sum`); `common.md`, `cmip-form.md`. Not read: the report, spec, checker source, draft 1.*

## Findings, most serious first (B = blocking)

1. **RC-7 (B).** "A refund follows a valid decision for the contest (the judge's `upheld`, J-5)". J-5: "The outcome is one of `outcomes` or `declined`; an outcome names, by position, a party of the Terms it favours". No `upheld` there. Terms whose `outcomes` are `for_buyer`, `for_seller`: every decision is "against", RC-18 answers **met**, the holder keeps the money. Nothing refuses it. Mend (INFERRED): read `favours` against the contest signer's position, as J-12.
2. **RC-7, RC-18 row 4 (B).** "past `decide_by`, `on_silence`, per clock". J-8: "Silence never gives an outcome, for either side." `decide_by` is not the chain's end: a decision valid under J-3 after it leaves two outcomes; RC-10 keeps whichever release came first; rows 3 and 4 both apply. Mend (INFERRED): no outcome by silence, or `decide_by` is the last turn's end.
3. **RC-18 (B).** "ground that receipt, invoice or waiver". 5.5.3: "A dissolution stands at the later of the acts that meet the ending condition and the ground K1 gives for the last obligation met". The receipt counts only "named by a valid release" (R2), and the release is shown after it (5.13.4): the dissolution stands at the receipt, the release is after it, 5.6.4 says it does not count, and the obligation is not met again. Circular; `release-after-ending` gives `after_ending` by hand. Mend (INFERRED): the ground is the release.
4. **RC-14, RC-12, RC-18 (B).** `baker-spot-upheld` owes the buyer's 700 by the market; RC-18: "The baker's contest opens none (KC-9)". Nothing holds the agreement open: it dissolves unpaid, and a release after counts for nothing (5.6.4). RC-6 reads "the receipt asked about" for the baker's contest, but KC-3 names "a Text or Envelopes act" and KC's `content` is `work`, `asks`, `words`: no field names a receipt. Mend (INFERRED): the part reads this refund too; say from which act the receipt comes.
5. **RC-16 (B).** "One receipt is named in `settlement` by one release only". Money rule 11: "two proofs of one payment are one payment, counted once". The holder's receipt and the buyer's receipt of one refund payment, named by two releases for two contests: both valid, both shown paid. And by 5.7.1 ("A signer's line starts afresh in each agreement") one receipt serves two agreements of one holder. Mend (INFERRED): key on the payment the rail Module's answer names.
6. **RC-15 R1 (B).** "the one owed signed an invoice of their own ... whose `serves` names that assent and whose `amount` is the amount owed, and it is settled". No tie to a contest or a release. A buyer paid in parts (rule 15: "An invoice paid in parts is several invoices"), two contests (BC-5), two decisions of 500: one settled invoice shows both paid. Mend (INFERRED): the holder's release names R1's invoice, under RC-16.
7. **RC-15 R3.** "an entry of the payee pointer of the one owed". Rule 3: "Where the payee's chain declares a routing cMIP, the entry to pay is that cMIP's answer". A refund in her vault by her own routing cMIP is not shown paid; the agreement stays open though she holds the money. Mend: "the entry rule 3 gives".
8. **RC-8.** "what the receipt contested moved (Money rule 9) for a release". After `owed-partial` (400 of 1000) no release of the 600 to `release_to` passes RC-8.
9. **RC-14(a).** "brought in by its payer (its signer is not the one whose entry `paid` names, Money rule 11)". Rule 11 carries no such sentence; it is R10's stand-in S-R10. By rule 12's cost a stranger holding a push rail's proof is "the payer", owed "to no one else"; R10 is "not asked" where the signer declares no routing cMIP. Mend: mark INFERRED, cite R10.
10. **RC-15 R2, R3.** "read from the rail Module's answer (Money rule 9, where it states one: coming)". Rule 9 at `31cdcbf0` states the amount, no entry: on the pinned text no refund by R2 or R3 is ever shown paid; every `paid: shown` case but `paid-r1-settled` rests on `rail[R].entry` by hand.
11. **RC-17.** 5.10.7: "Nothing changes what a filling has except an assent its holder signs in their own name (5.6.1(a)), to Terms of a new agreement, or one made for them under a power they gave". A waiver is neither; "the Terms' own condition" needs the words to say so. The order "RC-4, then RC-17" skips RC-6: a waiver on a contest without standing is **valid**. For `reads: baker` the contest's signer is the baker, waiving the buyer's money.
12. **RC-10, RC-16 against part 8**, "never an act found among those held": a verifier given only named inputs cannot see "an earlier release of the holder's line".

## Where a cold reader guessed

`holder` is defined twice (part 4: the invoice's payee; RC-1: the K1 parameters' receiver); nothing maps a party position to a pointer entry. `contest_window` is no parameter of this cMIP or BC; the vectors keep it in the body's, unsaid. "DubPay's A3", "B5", "B7", the companion's "P18 list": texts not named. The decision's `amount` has no unit stated against the receipt's. Nothing says the holder must release: under R1 none exists.

## Four people, from the text alone

- **Buyer, own receipt with a route.** Owed the decision's amount, else what the receipt moved, to the route, by the holder (RC-14(a)); paid by R2 only; waiver hers. No answer: as pinned, "reached that route" is **unchecked** (10); a dead route leaves her the waiver alone.
- **Buyer, payee brought the receipt.** Owed to her, by the holder (RC-14(b)); paid by R1 or R3; waiver hers. Two answers: pointer or vault (7); having signed an invoice, a receipt to her pointer "shows nothing" though paid.
- **Payer of another's invoice.** With a route, owed to the route, by the holder; the assent's signer may waive it (the text's F1). Without one, owed to the assent's signer; the payer gets nothing, and without standing (BC-3) can neither contest nor waive. A stranger's receipt: no answer (9).
- **Baker.** Owed nothing (RC-12). Upheld, the buyer's money is owed to the buyer by the holder with no obligation behind it (4), and by RC-17 the baker may let it go (11).

## The checker (COUNTED)

`node tools/dubpay/wave-4/refund-after-contest/check-draft-2.mjs`: 92 cases, 92 match, 0 do not; 62 mutants over 24 rules, none untold; exit 0. Scratch copies, the repository's file untouched: `paid-r3-pointer` expected shown → not shown: MISMATCH, exit 1; `waiver-with-for` rule RC-17 → RC-5: MISMATCH, "DID NOT decide it", exit 1. Looked for, not found: two receipt acts of one refund payment under two releases (5); a decision for the buyer whose outcome is not `upheld` (1); a valid decision after `decide_by` (2).

## Final?

**No**, by `common.md`'s "Final": findings 1 to 6 block; 7 to 12 do not.
