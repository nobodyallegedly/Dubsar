# DubPay W5-A-check: a stranger's read of the routing cMIP: report

*DubPay session W5-A-check, 30 November 2026, a session that had not seen the text's reasoning (`docs/dubs/common.md`, "Final"). A record, nothing decided. CC BY 4.0. Marks: TRACED, COUNTED, INFERRED. Used is not checked.*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

Every finding, with its rule, severity and fix, is in `findings.md`. Nothing in the text, the vectors or the checker was changed.

## What I read

- **Dubsar**, branch `claude/dubpay-w5-a-routing-2qd1pk` at `8b512b2`: the cMIP, its vectors, the stand-ins and the checker. I read its `report.md` only after writing `findings.md`. Also Dubsar main at `82d2a9c`: `PINS.md` and `docs/dubs/`.
- **MOR**: Money draft 15 at `d0f77ae1` and Agreements draft 26 at `6b058a9a`, both SHA-256 matching `PINS.md` (COUNTED); the header draft 1 at `96bd525e`. MOR main at `36fb8c6`: Money draft 14, Identity draft 16, Development draft 12, `docs/lead/`.

## Checker and flip

The checker, rerun on a fresh copy: `28 match, 0 mismatch`, exit 0 (COUNTED).

**Flip:** I changed C28's expected answer to the vault. The checker then gave `MISMATCH C28`, exit 1 (COUNTED).

Seven more flips show the vectors are weak:

- C11 still passes with its expected rule set to R7.
- C03, C05, C11, C14, C18 and C25 keep their answer when their named rule no longer decides it.

## Findings: 16 (3 breaks, 8 misleads, 5 wording)

- **Breaks:**
  - B1: an overpayment answering a small invoice lands in the flow, because R4 compares the invoice's amount.
  - B2: R11 reads the receipt's `amount` field, where Money rule 9 gives the rail Module's answer.
  - B3: R9 leaves out how rule 1's rotation ends a fork.
- **Misleads:**
  - M1: part 8 contradicts R1 (`serves`) and R10 ("reads no payer").
  - M2: C21 states as Money's a reading that draft 15 leaves open.
  - M3: "brought in by the payer" cannot be told on push rails.
  - M4: a bake's money is routed where rule 2 says "pointer".
  - M5: R10 is silent on a refund within the limit on another rail.
  - M6: six cases pass without their named rule.
  - M7: missing vectors.
  - M8: the thirteen-part form is only on his machine.
- **Wording:** W1, the warning is not first; W2, "no entry" against the row's "one entry"; W3, R7 reads the vault "set" in an order; W4, R4 and a payment in another unit; W5, the way out is not said.

Part 8 names rules 8, 15 and 12. The stand-ins are each in their own labelled file. The task is stated. Friction items F1 to F7 and F9 are real, and F8 is a design choice. Part 13 lacks B1 to B3, M2 to M4 and W2.

## Where I differ from the session's report

1. **The amount compared.** The report's question 5 leans to the invoice's amount. I lean to the larger of the invoice's amount and the amount moved (B1).
2. **"Every rule has a case."** True as a count, but six cases do not decide their rule, and the checker accepts any rule on the path (M6).
3. **The refund route.** The report's question 2 skips a payer with no routing cMIP (M2), and how the payer is told (M3).
4. **Absent from the report:** B2, B3, M4, M5, M7 and M8.
5. **Ground.** The session read MOR main at `7eb7bfa`, I read `36fb8c6`, and I did not compare the two. I did not read the suite (part 12).

## Questions for the MOR lead, one batch (Money draft 15; my lean)

1. **Rules 3 and 16:** with no routing cMIP, does a payment to the refund route meet rule 5's third condition? *Lean:* yes; rule 16 to say so.
2. **Rule 16:** how is "the payer" told, when rules 11 and 12 let anyone bring in a public proof? *Lean:* the signer who is not the payee. On push rails, the route is shown and bounded, no more.
3. **Rule 2 against rule 3:** does a bare bake's money follow the uploader's routing? *Lean:* yes, "the uploader's pots".
4. **Rules 5 and 9:** is the amount compared the rail Module's answer, never the receipt's field? *Lean:* yes; task 16's row to say so.
5. **Task 16's row:** "one entry, or none" (rule 17)? *Lean:* yes.

**For the Dubsar Suite lead:** put the thirteen-part form into this repository (M8).

**For Nobody, allegedly: none.** His lines "Whatever the verifier can do alone is always best" and "In agreements, everything is a cMIP. Never to be used bare" answer each question's direction.

## Before the push

The diff holds no key, signing words, address, port or personal name. Only my two files are committed.
