# A stranger's read of Split, draft 4

*DubPay's session W6-A-read, 2 December 2026. Read: `split-draft-4.md`, its stand-ins and `vectors-draft-4.json` at Dubsar 630632d; draft 26 at MOR bbcdb0a0 (SHA-256 `8f542923…157d7a`), Money draft 15, third pass, at 31cdcbf0 (SHA-256 `36779977…605170d`), both equal to `PINS.md` at Dubsar main 3a924d7 (COUNTED); `common.md`, `cmip-form.md`. Not read before writing: the report, the spec, the checker's source, earlier drafts and reads. Author: Nobody, allegedly, with machine help. CC BY 4.0. Used is not checked.*

## 1. Where a cold reader guesses

- **"line"** is a share of a split (S5, S14) and draft 26's chain of acts (S4, S13) in the same rules.
- **A play-count split's month.** S9 reads "month m"; nothing says how a split states m (only a stand-in names `month` in `content`).
- **"dues" in a gathering** (S13): the whole due, or what is left after a part shown before (R9)?

## 2. O1 to O6 against 5.5.3

5.5.3 asks K1 "met or not met, as the body's cMIP answers". O2 to O4 answer for a line settled, not settled, owed, pending, forked in its parts, released, and for an undivided receipt. TRACED. No answer, or two:

- **R3 (blocking). A line whose S14 answer is fork by two invoice ends** (S19, c43). O3 names only "a line whose parts fork (S13)"; O2 needs settled; O6 lists S12's and S14's unchecked cases, not this. Verifiers differ: not met, or unchecked. *Mend (INFERRED):* O3 reads "a line answered fork (S13, S19)".
- **R2 (blocking). An undivided receipt under `play_count`.** O1(b): "under `waterfall`, each valid receipt … that no valid split names". A month's receipt no split divides is owed and is no obligation: the whole-Terms word is **met** while money sits undivided. F28 admits and keeps it. *Mend:* strike "under `waterfall`".
- **O6's third word.** 5.5.3 gives K1 two words; O1 lets the whole-Terms word be unchecked. §3.6 allows it for an act not held; say so in O6. Not blocking.

## 3. Sentences the pinned text does not carry

- **R4 (blocking). S3, S12: "the Terms give no power of that sort: unchecked, naming S3 and 5.1.2, whose fallback … is listed and not written".** 5.1.2 as pinned writes it, for "a power for acts of that kind, or of that type": "Where x's Terms give no such power, x signs by every one of its signers: one act by each of them, its `for` naming x". A verifier following 5.1.2 looks for a matching Money act from every signer and answers shown or not shown; one following S3 answers unchecked. *Mend:* S3 and S12 apply the fallback ("the same act but for their signer"); unchecked only where a signer's act is named and not held.
- **R5. S12 lists 5.6.1(b)'s conditions and drops two:** G's Terms "carry their own assent, counted in their name, as a known party" and "were complete (5.4.1)". S3 checks the pointer for the power and K3 only: not 5.4.1, not 5.8.2 ("only where it is at the where the Terms state"), not 5.6.4. Not blocking.
- **R6. S19: "An invoice end signed by another than the invoice's signer closes nothing (rule 14)."** Rule 14 first says: made for the agreement its invoice was made for, "by a signer other than the invoice's, Money shows, made for that agreement; whether it closes the invoice in the agreement's name is Agreements'"; S14 never asks K3 of such an invoice end, though `power-for-money-acts.md` says it reads sort `invoice_end`. Not blocking.
- **R7. S19 reads 5.5.3's "Nothing made within an agreement after it is dissolved counts under it" onto a payout invoice to an identity and its receipt**, which §8.2 says "count in no agreement's name". Uncarried, harmless.
- **R11. §4.2's "two or more powers of one sort … any one of them":** S3 and S12 read one. Not blocking.

The rest of S3, S12 to S15 and S19 against rules 4, 7 to 16: carried (TRACED).

## 4. Hand-worked, then compared

1. **Remainder.** R 1,001, distributor 150,000, no fee, role unfilled, owners 600,000/400,000: 150; O = 851; 510.6, 340.4; one left, to the larger remainder: **150, 511, 340.** = c02.
2. **Held below.** R 100, no top, `fee.max` 0, owners 60/40, `hold_below` 100. Ben's 40: S14 not shown "held below `hold_below`", owed 40; O3 not met. = c56.
3. **A later part asks for more than is left.** Due 340; part 200 settled; next part 150: 350 > 340, not valid alone (S13); line not settled, 140 owed; O3 not met. **Missing:** c36 overshoots after full payment, c53 is one gross invoice; none overshoots while the line is still owed.
4. **Release.** The distributor's 150 owed; a Statement of kind `cmip-release-d4`, `terms` T-film, `relies_on` S-1, signed by id-dist: met, ground that Statement; the whole Terms met. = c117, c125.
5. **My own case: R1 (blocking).** Ana's line: invoice I, receipt R (valid, 510), invoice end E. Ana signs the dissolving act D after R and before E in her `prev` line; the other parties' D acts too. O2: met, ground R. 5.5.3: the dissolution stands at the later of the D acts and the grounds: at D. E is shown after them. Rule 15: "A receipt never settles an invoice by itself; where it answers one, the invoice end says so": E alone settles the line. S19 names "a split, a payout invoice, a release or a receipt" shown after the dissolution, not the invoice end. Verifier one reads E: met, dissolved at D. Verifier two excludes it as it excludes the receipt: not met, not dissolved. The text refuses neither; the dissolution stands before the act that met the obligation. **Missing:** any invoice end after a dissolution. *Mend (INFERRED):* O2's ground is the invoice end that closes the last part; S19 names the invoice end.

## 5. Breaking

- **Two verifiers differ:** case 5 (R1), R3, R4; the text refuses none. **Owed, answered met:** R2.
- **R9, not blocking.** Ana's due 60 in S-s1 and 60 in S-s2; a part of 30 on S-s1 settled; she gathers 90. S13: the amount "MUST equal the payee's dues in all of them": by S13's due, 120, so not valid; by what is left, valid. Two readers differ. *Mend:* "less the parts shown before it".
- **R10, for the MOR lead through the lead.** No Agreements act names a receipt, so "the later of" the ending's acts and a receipt (5.5.3) is shown only through a `prev` line or a `relies_on`: a dissolution grounded on receipts will mostly stand nowhere.

## 6. The checker (COUNTED)

`node tools/dubpay/wave-5/split/check-draft-4.mjs`: 135 cases, 135 match, 0 mismatch; 110 mutants over 25 rules, none left untold apart; 43 must fail; no crash. In a scratch copy, the repository's file untouched: c02's expected answer flipped to `not valid`: **fails**, 1 mismatch. c56's named rule flipped from S14 to S13: **fails**, 1 mismatch (decided by S8 and S14).

## 7. Final?

**No.** Blocking: R1 (the ground, and the invoice end after a dissolution), R2 (the undivided play-count receipt answered met), R3 (a line forked by two invoice ends has no answer), R4 (S3 and S12 against 5.1.2's fallback). Not blocking: R5 to R7, R9 to R11, §1. The vectors lack §4's two cases.
