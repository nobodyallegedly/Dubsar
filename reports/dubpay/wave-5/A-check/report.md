# DubPay W5-A-check: a stranger's read of the routing cMIP: report

*DubPay session W5-A-check, 30 November 2026. A session that had not seen the text's reasoning (`docs/dubs/common.md`, "Final"). The session's record, nothing decided. CC BY 4.0. Marks: TRACED, COUNTED, INFERRED. Used is not checked.*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

Findings, each with where, rule, severity and fix: `findings.md`. Nothing in the text, vectors or checker was changed.

## What I read

- **Dubsar** `claude/dubpay-w5-a-routing-2qd1pk` at `8b512b2`: the cMIP, vectors, six stand-ins, checker; its `report.md` only after `findings.md` was written. Dubsar main `82d2a9c`: `PINS.md`, `docs/dubs/common.md`, `docs/dubs/dubpay.md`.
- **MOR** at `PINS.md`'s commits: Money draft 15 at `d0f77ae1` (MIR, companion, report), SHA-256 `1994a93f…4452`, matches (COUNTED); Agreements draft 26 at `6b058a9a`, `58ad8a2f…eff3`, matches (COUNTED); the header, draft 1, at `96bd525e`.
- **MOR main `36fb8c6`:** Money draft 14, Identity draft 16, Development draft 12, `docs/lead/principles.md`, `docs/lead/what-stands-now.md`.

## Checker and flip

Fresh worktree of `8b512b2`: `28 cases: 28 match, 0 mismatch`, exit 0 (COUNTED). **My flip:** C28's expected answer changed from the flow to the vault, in a scratch copy: `MISMATCH C28`, 27 match, exit 1 (COUNTED). Seven further flips show the vectors are weaker than they look: C11's expected rule changed from R4 to R7 still passes, and in C03, C05, C11, C14, C18 and C25 the answer stays the same when the named rule no longer decides it.

## Findings: 16, of which 3 break, 8 mislead, 5 are wording

- **Breaks.** B1: an overpayment answering a small invoice lands in the flow (R4 compares only the invoice's amount). B2: R11 reads the receipt's `amount` field where Money rule 9 gives the amount the rail Module's answer states. B3: R9 leaves out Money rule 1's rotation that decides a fork.
- **Misleads.**
  - M1: part 8 says the cMIP reads `serves` and "reads no payer", which contradicts R1 and R10.
  - M2: C21 states as Money's a reading draft 15 leaves open.
  - M3: on push rails the bytes cannot show who brought a receipt in, so "brought in by the payer" cannot be checked.
  - M4: money to a bare bake is routed where rule 2 says "pointer".
  - M5: R10 says nothing about a refund within the limit on another rail.
  - M6: six cases pass without their named rule.
  - M7: vectors are missing for several cases.
  - M8: the thirteen-part form exists only on his machine, so I could not check it.
- **Wording.** W1: the warning is not the first line. W2: "no entry" against the row's "one entry". W3: a vault "set" read "in its order". W4: R4 says nothing about a payment in another unit. W5: the way out is not said.

Part 8 names rules 8, 15, 12 (with 1, 2, 5, 9). The stand-ins are each in their own labelled file, none folded in, and the task is stated. Of part 13, F1 to F7 and F9 are real. F8 is a design choice, not friction. Missing from part 13: B1, B2, B3, M2, M3, M4, W2.

## Where I differ from the session's report

1. **The amount compared.** Its question 5 leans to the invoice's amount, and its plain words send "anything else to the vault". R4 lets an overpayment past the limit (B1). I lean to the larger of the invoice's amount and the amount moved.
2. **"Every rule has a case."** I agree with the count. But six cases do not decide their rule, and the checker accepts any rule on the path (M6).
3. **The refund route.** Its question 2 covers only a payer with a routing cMIP. With none, rules 3 and 16 together give the flow (M2). It does not ask how the payer is told (M3).
4. **Absent there:** B2, B3, M4, M5, M7, M8.
5. **Ground.** It read MOR main at `7eb7bfa`, I read `36fb8c6`; I did not compare the two. I did not read the suite (part 12); its verdicts stay INFERRED.

## Questions for the MOR lead, one batch

Each question is on Money draft 15 and carries my lean.

1. **Rules 3 and 16.** A payer has no routing cMIP and is paid at their refund route. Does that payment meet rule 5's third condition, when rule 3 gives "the flow"? *Lean:* yes; rule 16 to say so.
2. **Rule 16, "a receipt the payer brings in".** Rule 11 lets either side sign a receipt, and rule 12's stated cost lets anyone bring in a public proof. So how is the payer told? *Lean:* the signer who is not the payee. On push rails the route is shown and bounded, no more.
3. **Rule 2's bake against rule 3.** Does a bare bake's money follow the uploader's routing cMIP? *Lean:* yes; rule 2 to say "the uploader's pots".
4. **Rules 5 and 9, task 16.** Is the amount compared the rail Module's answer, never the receipt's field? *Lean:* yes; the row to say so.
5. **Task 16's row.** May it read "one entry, or none" (rule 17)? *Lean:* yes.

**For the Dubsar Suite lead:** move the thirteen-part form into this repository (M8).

**For Nobody, allegedly: none.** His lines "Whatever the verifier can do alone is always best" and "In agreements, everything is a cMIP. Never to be used bare" answer their direction; the rest is drafting.

## Before the push

I read the diff for a private key, signing words, a key file, any address or port, and a personal name: none found. Only the two files under `reports/dubpay/wave-5/A-check/` are committed.
