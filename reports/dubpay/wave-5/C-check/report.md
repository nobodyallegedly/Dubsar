# DubPay W5-C-check: a stranger's read of the custody cMIP: report

*DubPay W5-C-check, 30 November 2026. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Marks: TRACED, COUNTED, INFERRED. Used is not checked. Licence: CC BY 4.0. Full findings: `findings.md`, written before the session's report was read.*

## What I read

- Dubsar `claude/dubpay-w5-c-custody` at `0858a50` (the cMIP, vectors, S-C1 to S-C7, checker; its `report.md` last); Dubsar main `b9a7f6f` (`common.md`, `cmip-form.md`, `dubpay.md`, `PINS.md`).
- MOR `d0f77ae1`, Money draft 15 with companion and report (MIR SHA-256 `1994a93f…` matches `PINS.md`, COUNTED); `6b058a9a`, Agreements draft 26 (`58ad8a2f…` matches, COUNTED); `96bd525e`, the header draft 1.
- MOR main `16e8a6b`: Money draft 14 (rules 6, 17, 29, the clock), Identity draft 16 (rules 4, 28, 31, 33, 34, the evidence rule), the MOR lead's answers (PR 513, `bc1a46e3`), `principles.md`, `what-stands-now.md`.

## The checker and the flips (COUNTED)

Fresh copy: 38 cases, 38 match, exit 0; 33 mutants, none unkilled. K12's `stood` flipped to true: `MISMATCH K12`, exit 1. K10's rule changed to C6: `MISMATCH K10 [named C6: DID NOT decide it]`, exit 1. Four probes (P1 to P4) through the unchanged checker part from the text: 4 of 4.

Hand-worked (INFERRED): K02, K04, K10, K15 follow from their rules; K12, K22, K26 from rules that outrun their sources (M1, B1, M7). Passing on readings the text does not state: K37 (W3); K19, K24, K25 (M6); K17, K18 (M8); K21 (through B1).

## Findings (COUNTED, by heading)

**3 breaks, 11 misleads, 7 wording: 21.**

- **B1.** Replacing a routing declaration counts as a lock change even where the new one gives the same entry. That puts out an honest payment to the owner's own live pointer (K22). Draft 14 rule 29 counts a lock change only where the payment "no longer follows" the chain.
- **B2.** C12 tells a payer who sees a fork to pay the vault, where rules 3 and 5 make that receipt count for nothing.
- **B3.** Identity rule 34 lets an acknowledgement rescue a left-out act. Draft 14 closed that for money ("whatever acknowledgement keeps it visible as disputed"); the cMIP drops the clause, and the gap sits in S-C4's note.
- **Weightiest misleads:** M1, "never takes away" good faith overstates: C7 drops a payer who paid while the chain showed the thief's pointer but did not anchor in time. M2, draft 14's stated costs to payers are dropped. M7, rule 16 already treats a refund route as meeting rule 5's first two conditions, so C11 answers what rule 16 does not ask.

## Where I differ from the session's report

- It says good faith "stays the core's" and calls F12 another reading; I read a narrowing to be stated plainly (M1).
- It accepts F10's lean; I read a break (B1).
- It says suite step 9.6 "fits for where"; I read C11 against rule 16 as unsettled (M7).
- Its "Not carried" omits the acknowledgement clause and draft 14's stated costs (B3, M2).
- Agreed: F1 to F9 and F11 are real; `grep -c -i custody` gives 0 again (COUNTED).
- Its MUST-or-SHOULD question I would not ask (rule 11 leaves it to the cMIP).

## Questions for the MOR lead (one batch, through the Dubsar Suite lead)

1. **"Showed at payment"** (M1). May a custody cMIP read the good-faith sentence as "shown by the owner's receipt or the payer's anchor", so that a payer with neither bears the loss after an anchored lock change (draft 14 rule 29)? *Lean:* yes, said plainly in rule 5 and the cMIP.
2. **Rule 34's rescue** (B3). Does the next Money pass keep "whatever acknowledgement keeps it visible as disputed"? *Lean:* yes, in the core.
3. **The refund route** (M7). With rule 16 deeming rule 5's first two conditions met, is custody asked at all? *Lean:* only on when the route's receipt stopped counting (Identity's evidence rule).
4. **No custody named** (M9, M10). Who warns that owner, and what default follows a C2 failure? *Lean:* rule 17 warns; S-C7's default covers both.

For the Dubsar Suite lead: `PINS.md` names no suite version, though form part 12 asks for one (M11).

**For Nobody, allegedly: none.** Question 1 is answered by "Protect the unknown parties." and "Agreed. Whatever the verifier can do alone is always best." (an anchor is what a verifier checks alone); questions 2 to 4 by "Are you creating rules for exceptions that are covered by logic?"

## Checks before the push

Diff read for keys, signing words, addresses, ports, real money and his personal name: none. Only these two files are committed.
