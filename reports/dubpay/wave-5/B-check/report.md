# DubPay W5-B-check: a stranger's read of the split cMIP, draft 2: report

*DubPay's session W5-B-check, 30 November 2026. A record of work, this session's; it decides and changes nothing. CC BY 4.0. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Marks: TRACED, COUNTED, INFERRED. Used is not checked. In full: `findings.md`.*

## What I read

- Dubsar `claude/dubpay-w5-b-split-cwpkk4` at a49bdc9: the text, vectors, seven stand-ins, `check-draft-2.mjs`. Dubsar main at 82d2a9c: `CLAUDE.md`, `PINS.md`, `docs/dubs/common.md`, `docs/dubs/dubpay.md`.
- MOR: Agreements draft 26 at 6b058a9a, Money draft 15 at d0f77ae1, both SHA-256 **matching** `PINS.md` (TRACED); the header draft 1 at 96bd525e; at main 5fd9e25 the MOR lead's answers (PR 513), `docs/lead/principles.md`, `docs/lead/what-stands-now.md`.
- My findings were written before I read the session's reports or draft 1.

## The checker and my flips

Fresh copy: **86 of 86 match, 30 must fail, 20 of 20 rules named, 10 of 10 words, exit 0**; draft 1's 81 answers unchanged, 81 of 81. COUNTED.

Flips, on scratch copies, each exit 1: c62's expected lines swapped (c62 mismatches); c09's expected rule S6 to S10 (c09); S8's tie-break reversed in the checker (c62, c72). COUNTED.

Removing each rule's check in turn: most cases decide their rule. Not decided (COUNTED): the **largest remainder** (replaced by the stake's order, still 86 of 86); S3's invalid receipt, its count of receipts, and K3 on the pointer; S8 with no stake; S14 coming short and its `hold_below` reason; c31 passes by another branch; S17's cases pass on Money's givens.

## Findings by severity

**Breaks.**
- **B1.** One extra invoice of 10 from the payee turns Ben's paid, settled 340 into "owed 340" (c26, c37), against §8.1's claim on Money rule 8.
- **B2.** S5 says lines of zero are not stated; the checker requires them, so a split that follows the text is not valid (scratch probe, COUNTED).
- **B3.** S20 reads K4 to answer about a filling; draft 26, 5.10.6: "MUST NOT read any ending, or any ending condition's answer, as reaching an unknown party's filling".
- **B4.** The cMIP in K1's socket reads no word and gives no reading for people; K1 asks "What do these words say?".

**Misleads.** M1, M2: the undecided branches above. M3: 57 of 86 cases rest on K3 answering valid for a payee pointer, which F3 says cannot be asked; c82 rests on K4 absent. M4: user-centric's `to` is added on the payee side, against rule 12, "a payee adds none". M5: S7 asks K5 which referrer brought a sale, outside K5's question. M6: under S4 a later split strikes an earlier, paid one. M7: a receipt carries no clock. M8: `refs` against Money's "not a Money act". M9: a declaration that depends on the parameters.

**Wording.** W1 to W11; among them the checker's run line names `check.mjs`, and the stand-ins still name draft 1 and `cmip-split-d1`.

**By hand:** c02, c62, c04, c72, c73, c74 agree with the vectors; c09, c59, c63 fail as expected.

**F3 holds.** 5.1.2's "every one of its signers" route does not rescue it either, and it weighs more than §13 says (M3).

**The thirteen parts:** all present; the warning first; K1's row quoted whole; part 8 as asked, though two of 8.1's claims fail (B1, M4); stand-ins in their own files, but the checker's defaults are a stand-in with no file.

## Where I differ from the session

- Its flips touch only what it added (c82, c85, `split_socket`); draft 1's flipped c62's tie, never a largest remainder later in the stake. It reads "20 of 20 rules named" as coverage; I read it as tags.
- F18 holds S20 "by choice". Holding is a choice; reading K4 to hold crosses 5.10.6 (B3).
- F13 and F17 say this cMIP reads only the plan; I find it answers no part of K1's question (B4).
- B1, B2 and M1 were in draft 1 and carried over unchanged.
- I agree with F3, F14, F15, F16, and with no question for Nobody, allegedly.

## Questions for the MOR lead (one batch)

1. **F3:** can a Money act count in an agreement's name by 5.1.2's "every one of its signers", or does a power need a sort for acts of other layers? His line, "It's often my reply 'use the core differently then'", invites the first.
2. **B4:** may a K1 cMIP read only its parameters?
3. **B3:** does 5.10.6 forbid "still applies" turning on K4's answer?
4. **M8:** is Envelopes' `refs` on an invoice "a field these tables do not give"?
5. **M7:** how is a Money act anchored to an agreement's clock?
6. **M5:** whose question is "which filling this sale belongs to"?

**For Nobody, allegedly: none.** Each asks how the core's sockets carry a cMIP, which his lines answer: "In agreements, everything is a cMIP. Never to be used bare"; "ingrdients for cMIPs that is it".
