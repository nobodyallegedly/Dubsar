# DubPay W5-A-check: a stranger's read of the routing cMIP: report

*DubPay session W5-A-check, 30 November 2026, a session that had not seen the text's reasoning (`docs/dubs/common.md`, "Final"). A record, nothing decided. CC BY 4.0. Marks: TRACED, COUNTED, INFERRED. Used is not checked.*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

Each finding, with its rule, severity and fix, is in `findings.md`. Nothing in the text, vectors or checker was changed.

## What I read

- **Dubsar** `claude/dubpay-w5-a-routing-2qd1pk` at `8b512b2`: the cMIP, vectors, six stand-ins and checker. I read its `report.md` only after writing `findings.md`. Also Dubsar main at `82d2a9c`: `PINS.md`, `docs/dubs/common.md`, `docs/dubs/dubpay.md`.
- **MOR**, at the commits `PINS.md` names: Money draft 15 at `d0f77ae1` (SHA-256 `1994a93f…4452`, matches, COUNTED); Agreements draft 26 at `6b058a9a` (`58ad8a2f…eff3`, matches, COUNTED); the header, draft 1, at `96bd525e`.
- **MOR main at `36fb8c6`:** Money draft 14, Identity draft 16, Development draft 12, `docs/lead/principles.md`, `docs/lead/what-stands-now.md`.

## Checker and flip

On a fresh worktree: `28 cases: 28 match, 0 mismatch`, exit 0 (COUNTED). **Flip:** I changed C28's expected answer from the flow to the vault in a scratch copy. Result: `MISMATCH C28`, exit 1 (COUNTED).

Seven more flips show the vectors are weaker than they look. Changing C11's expected rule to R7 still passes. Six cases keep their answer when their named rule no longer decides it: C03, C05, C11, C14, C18 and C25.

## Findings: 16 (3 breaks, 8 misleads, 5 wording)

- **Breaks:**
  - B1: an overpayment answering a small invoice lands in the flow, because R4 compares only the invoice's amount.
  - B2: R11 reads the receipt's `amount` field, where Money rule 9 gives the rail Module's answer.
  - B3: R9 omits rule 1's rotation that decides a fork.
- **Misleads:**
  - M1: part 8 says the cMIP reads `serves` and "reads no payer", against R1 and R10.
  - M2: C21 states as Money's a reading that draft 15 leaves open.
  - M3: "brought in by the payer" cannot be told from the bytes on push rails.
  - M4: money sent to a bare bake is routed where rule 2 says "pointer".
  - M5: R10 says nothing of a refund within the limit on another rail.
  - M6: six cases pass without their named rule.
  - M7: vectors are missing.
  - M8: the thirteen-part form is only on his machine, so a stranger cannot check it.
- **Wording:**
  - W1: the warning is not the first line.
  - W2: "no entry" against the row's "one entry".
  - W3: the vault is a "set", but R7 reads it "in its order".
  - W4: R4 says nothing of a payment in another unit.
  - W5: the way out is unsaid.

Part 8 names rules 8, 15 and 12. The stand-ins are each in their own labelled file. The task is stated. Part 13's F1 to F7 and F9 are real friction; F8 is a design choice. Part 13 lacks B1, B2, B3, M2, M3, M4 and W2.

## Where I differ from the session's report

1. **The amount compared.** The report's question 5 leans to the invoice's amount. I lean to the larger of the invoice's amount and the amount moved (B1).
2. **"Every rule has a case".** The count holds, but six cases do not decide their rule, and the checker accepts any rule on the path (M6).
3. **The refund route.** The report's question 2 covers only a payer with a routing cMIP. With no routing cMIP, rules 3 and 16 give the flow (M2). How the payer is told goes unasked (M3).
4. **Absent from the report:** B2, B3, M4, M5, M7 and M8.
5. **Ground.** The session read MOR main at `7eb7bfa` and I read `36fb8c6`; the two were not compared. The suite (part 12) was not read here.

## Questions for the MOR lead, one batch (Money draft 15, my lean)

1. **Rules 3 and 16.** A payer with no routing cMIP is paid at their refund route. Does that payment meet rule 5's third condition, when rule 3 gives "the flow"? *Lean:* yes, and rule 16 should say so.
2. **Rule 16, "a receipt the payer brings in".** How is the payer told, when rules 11 and 12 let anyone sign a receipt for a public proof? *Lean:* the signer who is not the payee. On push rails, the refund route is shown and bounded, no more.
3. **Rule 2 against rule 3.** Does a bare bake's money follow the uploader's routing cMIP? *Lean:* yes, and rule 2 should say "the uploader's pots".
4. **Rules 5 and 9.** Is the amount compared the rail Module's answer, never the receipt's field? *Lean:* yes, and task 16's row should say so.
5. **Task 16's row.** May it read "one entry, or none" (rule 17)? *Lean:* yes.

**For the Dubsar Suite lead:** put the thirteen-part form in this repository (M8).

**For Nobody, allegedly: none.** His lines "Whatever the verifier can do alone is always best" and "In agreements, everything is a cMIP. Never to be used bare" answer the direction of each question; the rest is drafting.

## Before the push

I read the diff for a private key, signing words, a key file, an address, a port and a personal name, and found none. Only my two files are committed.
