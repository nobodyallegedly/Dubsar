# DubPay W6-B: refund after a contest, draft 2. The session's report

*DubPay, wave 6, session B, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. For DubPay's window, then the Dubsar Suite lead. Used is not checked.*

**The ground, checked.** Agreements draft 26 at MOR `bbcdb0a0` (`8f542923…`), Money draft 15, third pass, at `31cdcbf0` (`36779977…`), the header draft 2 at `54e5566a`, the suite v38 at `c894ab4c`: all four SHA-256s match `PINS.md` at Dubsar main `3a924d7` (COUNTED). MOR main `a6ef4e61` for the lead's texts. The spec: `claude/dubpay-w6-plan` at `d8d9a97`. DubLaw's kinds at `d15e688`; its seams at `2507da1`.

## What changed, and why

Draft 1's shape stands: a K3 power whose Statements are the holder's releases. The spec's items change, rule by rule (the text's opening table):

- **Money's words** (1): receipt, invoice, invoice end; the amount moved is the rail Module's answer (rule 9).
- **Who is owed** (2; RC-14 replaces RC-9): the refund route of a receipt its payer brought in (rule 16), else the assent's signer, at their own invoice or pointer.
- **Paid** (3; RC-15 replaces RC-11): R1, R2, R3; one receipt, no sums (rule 15); the release names the receipt; one receipt, one release (RC-16, new); the routing cMIP's R10 cited for any bound.
- **The amount** (4): the decision's, else what moved, never above it.
- **The waiver** (5; RC-17, new): the contest signer's own Statement, no `for`, under the K7 socket; it undoes no decision.
- **The obligation part** (6; RC-18 replaces RC-13): `stand-ins/obligation-part-draft-2.md`, DubPay's B7 table word for word; not dissolved while not met (5.5.3). Draft 1's F2 is answered by it.
- **`for` alone** (8, P18): a release is made `for` the agreement's root under the power; `under` is gone; nothing is made for a person.

## The count

`node tools/dubpay/wave-4/refund-after-contest/check-draft-2.mjs`, from the repository root (COUNTED):

- **92 cases: 92 match, 0 do not.** Draft 1's 47 all carried: 26 keep answer, rule and qualifiers; 21 change, each case's `change` field saying why; 45 new (the spec's list, and more: the entry not stated, a release naming no decision, a release after the dissolution).
- **62 mutants over 24 rules; none that no case tells apart.** A case matches only where its answer is expected and a mutant of its named rule changes it; a stricter reading bites only on cases the text passes.
- **The flips** (COUNTED): `owed-upheld`'s expected answer set to `not shown`: 91 match, 1 does not, exit 1. `release-wrong-amount`'s named rule set to `RC-5`: 91 match, 1 does not ("named RC-5: DID NOT decide it"), exit 1. Draft 1's checker still gives 47 of 47 on its unchanged files.

**The four changes of answer** among the 21: `release-after-ending` (not valid → valid: 5.5.3 holds the agreement open); `owed-not-own-settlement` (not valid → not shown: BC-4's answer, an input); `owed-no-holder` (to the refund rail → to the assent's signer: a payee-brought route counts for nothing, rule 16); `paid-vault-bound` (not shown → shown: no sums; R10). The other 17 are renumberings, the owed answer's form, Money's words, or a named rule corrected (`owed-no-power`, `baker-spot-upheld`).

## Suite steps naming a refund or a contest's money (v38; INFERRED)

Core, Money, line 117 (the refund to the payer's route; the gift): fits in part; differs on the gift (a payment for an assent is owed back). Core, Agreements, line 177 (a contest changes no refund): passes. 2.1: passes. 2.4l (hop by hop): fits in part; the onward hop is the conversion cMIP's. 2.6b (a node claims the refund): fits in part; open on push rails. 9.6: passes for the contest; the racing payment's refund is the words'; RC-18 would hold the agreement open, which v38 lacks. Lines 162, 176 and the collectives' "refund terms": do not fit.

## Friction (the text's part 13)

F1: under 2a the contest's signer may waive money that would return to another payer's route; that payer, without standing, can neither contest nor waive it. F2: rule 9 does not yet state the entry a payment reached; R2 and R3 answer unchecked without it. F3: the spec's 2b, read for the baker's contest, would owe the buyer's money to the baker; written to rule 13's assent. F4: the window from the assent's anchoring waits for DubLaw's contests' draft 2. F5: a decision after a waiver waits for DubLaw's next judge draft. F6: no text fixes which outcome word is "for the contest". F7: the header writes `under`; M3 misleads. F8: "decided against: met" leaves the holder's payout outside this part. F9: a refund above the payer's limit lands in their vault, counted as paid. F10: one stand-in file beyond the hand-back's list.

## Questions for the MOR lead, one batch (none for Nobody, allegedly)

1. **Money rule 9, the entry.** Will the rail Module's answer state the entry a payment reached, and for a payment to a refund route, what does `paid` name (the routing cMIP's S-R5)?
2. **5.5.3 and a dismissed contest.** With "decided against: met", the agreement may dissolve while the holder still holds the payee's money. Is the payout an obligation K1 reads (the words'), or a stated cost? DubPay's lean: the words' cMIP's.
3. **A Statement made for its own agreement.** A holder's release is a Statement within T1 whose `for` names T1's root, under T1's power (5.1.2, 5.6.1(b)). Is that the intended form?
4. **5.6.4 against the dissolution.** Draft 2 reads 5.6.4 as placed by 5.5.3 (the lead's note, 2.10). Does the pinned sentence suffice?

Each passes the gate: his lines answer the principle ("Protect the unknown parties"; "if openobligations are not met, agreement cannot be disolved"); what is left is the lead's reading of a rule.

## The hand-back

Branch `claude/dubpay-w6-b-refund-draft-2-1s6yns` (the session's assigned name; the prompt asked for one without the suffix, and the environment allows no other), from main `3a924d7`. Files: under `reports/dubpay/wave-4/C/refund-after-contest/`, the text, `vectors-draft-2.json`, this report and the two stand-ins; `tools/dubpay/wave-4/refund-after-contest/check-draft-2.mjs`. Draft 1's files and every other file unchanged. The diff holds no key, signing words, address, port or personal name (checked before the push).
