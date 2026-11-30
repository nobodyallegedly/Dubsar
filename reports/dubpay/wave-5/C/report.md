# DubPay W5-C: the custody cMIP, draft 1: report

*DubPay's session W5-C, 30 November 2026, for DubPay. The stint's wish, his words (26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Every sentence here is the session's unless quoted. Marks: TRACED, COUNTED, INFERRED. Used is not checked. Licence: CC BY 4.0.*

## What I wrote, file by file

- `reports/dubpay/wave-5/C/custody-cmip.md`: "Custody by the owner's clock, draft 1", the thirteen parts of `docs/dubs/cmip-form.md`. An owner names it in the chain key's slot with an optional clock (draft 14's clock declaration, moved whole). It answers, for one payment, which chain stood (`kept`, `before` or `after` a lock change) and whether the entry the receipt's `paid` names stood in it, in Money's words (valid, as shown, fork, shown). Rules C1 to C13.
- `reports/dubpay/wave-5/C/vectors.json`: 38 cases.
- `reports/dubpay/wave-5/C/stand-ins/`: seven files, S-C1 to S-C7 (below).
- `tools/dubpay/wave-5/custody/check.mjs`: the checker, MIT OR Apache-2.0, no dependency.

**The four items of the task, where they sit.**

1. *Inheritance.* Draft 14 rule 29 (good faith) → C5 to C10, "counts as made" read as "stood" (whether a receipt counts stays rule 5's: F3). The clock declaration → the `clock` parameter. Rule 17's walk → C3, from the invoice (the payee's own act in draft 15, rule 7), skipping acts a rotation voided; its citing conformance → C13; "Money owed back follows this rule exactly" → C11; its refund limit → routing's, not here. Rule 6's "No clock" → C12. Not carried: rule 29's "version a protected payment was paid under" (draft 15 selects no version; C3 covers what remains); the payer's claim as a MUST (now SHOULD: F4). Obligation → invoice; claim → payer's receipt; release → invoice end. "credit", "debt" and "debtor" appear 0 times in the text and stand-ins (COUNTED, `grep -i -w`).
2. *"As the chain stood".* Read from hash links (C3), rotations that count and what they void (Identity rules 28, 33, 34), and anchors on the owner's clock (C5 to C8); the homes' receipts are the only keeper. Where it cannot tell: **shown**, naming what it lacks and the chain the payment followed, never "did not stand" (C10). Routing's S-R4 reads the first output (part 5).
3. *The owner told.* By the owner's own client before signing a genesis or rotation with no clock (no message, no act); after a lock change, the client anchors the quorum, or with no clock says the window's loss is the owner's; a payer's wallet that sees a fork sends an ordinary message to the inbox route, a text act (C12).
4. *What it never does.* Part 8, rule by rule; the payer's good faith stays the core's.

## What I read, at which commits

- Dubsar main at e8e97ad: `CLAUDE.md`, `PINS.md`, `docs/dubs/common.md`, `docs/dubs/cmip-form.md`, `docs/dubs/dubpay.md`, `README.md`; routing draft 2 and its stand-ins and checker (`reports/dubpay/wave-5/A/`, `tools/dubpay/wave-5/routing/check-draft-2.mjs`); the plan at draft PR 18 (89da87a), `reports/dubpay/plans/money-15-cmips.md`.
- MOR at d0f77ae1: `docs/money-redraft/` (the MIR, the companion whole, the report). SHA-256 of the MIR `1994a93f…`: matches `PINS.md` (COUNTED, `sha256sum`).
- MOR main b2f917e: `spec/MIR-money-draft-14.md` (rules 6, 17, 29 and the clock declaration read whole; the vault format); `docs/lead/principles.md`; `docs/lead/what-stands-now.md`; `docs/lead/notes/2026-11-30-answers-mo1.md`, read whole (also at PR 513's head bc1a46e).
- MOR at 6b058a9a: Agreements draft 26 (§0, §3.6, §5.8, §6). SHA-256 `58ad8a2f…`: matches `PINS.md` (COUNTED). "Obligation" appears 0 times in draft 26 (COUNTED, `grep -c -i`): the obligation is the agreement's, in its cMIPs.
- MOR at 13f924bb: Identity draft 16, rules 28, 31, 33, 34; Envelopes draft 12, "Anchoring".
- MOR at 96bd525e: the header, draft 1. MOR branch `claude/freeze-suite-v38-rewrite-n7xipv` at c894ab4c: `spec/03-MOR-freeze-test-suite-v38.md`.

## Vectors, mutants and the checker's result

Command: `node tools/dubpay/wave-5/custody/check.mjs`

Result (COUNTED): **38 cases: 38 match, 0 mismatch. 33 mutants over 13 rules; no mutant left that no case tells apart from the text.** Every rule decides at least one case named for it (the table in part 11). Answer words given: valid, as shown, fork, shown. Exit code 0.

**The two flips** (COUNTED; copies of the vectors in the scratchpad, the committed file untouched):

- K12's expected `stood` flipped from false to true: `MISMATCH K12`, 37 match, 1 mismatch, exit code 1.
- K10's named rule changed from C8 to C6: `MISMATCH K10 [named C6: DID NOT decide it]`, 37 match, 1 mismatch, exit code 1.

Used is not checked: agreement shows the text and code say the same, not that custody is right.

## Freeze-suite steps (v38, c894ab4c)

Reasoned, not run; verdicts INFERRED. Full table: part 12.

| Step | Result |
| --- | --- |
| Core, Envelopes, "no clock" (line 83) | fits (C3, C4); not this cMIP's step |
| Core, Money, re-signed obligation and rule 17 (110) | half: the walk passes (K02 to K04); draft 15 has no act the payer signs |
| Core, Money, a thief "cannot collect older obligations" (114) | pass after an anchored lock change (K12); the window is the owner's (K08, K09) |
| Core, Money, good faith to an invalidated pointer (115) | pass (K08 to K13); "ignored the vault" is routing's |
| Core, Money, a client that cannot anchor says so (116) | pass (K36) |
| 1.5c, the fan and the thief's pointer, clock or no clock (254) | pass (K08 to K12) |
| 1.5c, royalties never to the thief's; the re-issued obligation "invalid" (254) | half: fails as written, since an invoice the stolen key signs is valid until the rotation voids it (F6) |
| 1.5c, the second fan's client and the clock Module (254) | pass (K36) |
| 1.5c, the thief's unit; the vault's two rails (254) | does not fit: routing's |
| 2.5c, a seller rotating to before a sale (293) | half: the lock change part passes (K10, K14); the price tag is gone |
| 9, step 6, a refund to the route a fresh identity's receipt names (527) | fits for where (K26); "owed back" is the agreement's |

## Friction

F1 to F12 in part 13. The weightiest: draft 15's MIR has no row, field or word for custody (`grep -c -i custody` on the MIR: 0, COUNTED) (F1); the good-faith sentence and a default are not in rule 5 (F2); the payer's receipt is SHOULD, not draft 14's MUST (F4); v38's "invalid as an obligation" fails in draft 15, where the stolen key can sign invoices (F6).

## Stand-ins

| File | Waits for |
| --- | --- |
| S-C1, declaration form | Development |
| S-C2, "stand-in: custody's task number, waits for Development's table" (MOR main b2f917e now gives 17, not yet in Development's table) | Development's table |
| S-C3, the custody declaration's field and kind, and the proposed row | Money's next pass; the encoding |
| S-C4, what a rotation voids and what a payment followed, by hand | the encoding |
| S-C5, anchors, points, and a clock that reads a rail's proof, by hand | Development; the anchoring cMIP |
| S-C6, one payment's receipts and the rail's answer, by hand | the payment cMIP |
| S-C7, the core's good faith and its default | Money's next pass |

## Questions for the MOR lead (one batch, each with the session's lean)

1. **Custody's row and field** (F1). Does Money's next pass write a custody declaration in the chain key's slot and a row for the task? *Lean:* as S-C3 proposes, the question "As the payee's chain stood for this payment, did the entry it paid stand?"
2. **The sentence and its default** (F2). Will rule 5 carry "a receipt to the entry the receiver's chain showed at payment counts", and what is "as the chain stood" where no custody cMIP is named? *Lean:* the sentence in rule 5; the default "every lock change counts as not anchored" (S-C7).
3. **The payer's receipt** (F4). MUST, as draft 14, or SHOULD, as draft 15's "skip MOR" suggests? *Lean:* SHOULD.
4. **The suite's step 1.5c** (F6). An invoice the stolen key signs is valid until the rotation voids it. *Lean:* the suite's next version says "void after the rotation, holding no pointer".
5. **The number** (S-C2). Custody is 17 in the note on main; the session writes "next free number, pending Development's table" until `PINS.md` moves. *Lean:* keep the stand-in until Development's rewrite lands.

**For Nobody, allegedly: none.** His lines answer each: "Agreed. Whatever the verifier can do alone is always best." (1, 2, the default a verifier applies alone); "Are you creating rules for exceptions that are covered by logic?" (3, 4); "In agreements, everything is a cMIP. Never to be used bare" (5, a numbering the leads hold).

## Checks before the push

The diff was read for a key, signing words, a key file, an address or port, real money and his personal name: none. Only files under `reports/dubpay/wave-5/C/` and `tools/dubpay/wave-5/custody/` are committed; no core text changed.
