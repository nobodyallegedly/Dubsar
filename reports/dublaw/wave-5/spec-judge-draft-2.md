# Spec J2: a judge, draft 2

*DubLaw, 2 December 2026 (Fable 5.2). Author: Nobody, allegedly. CC BY 4.0. For a session on Fable 5.1 (a text extending an existing cMIP). Draft 1 is on Dubsar main: `reports/dublaw/wave-4/I/judge-draft-1.md`, its `stand-ins/`, `vectors/judge.json`, and its checker (find it under `tools/` or beside the vectors; say where). Draft 2 keeps draft 1's shape, voice, rule ids J-0 to J-11 and cases, and changes only what is listed. Where an item cannot be done on the texts as pinned, stop at that item and say so; never improvise.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

**Ground:** `ground-p18.md`, beside this file. Also read: the contest kinds as built (Dubsar `d15e688`, `reports/dublaw/wave-5/C/`), `spec-contests-draft-2.md` and `seams.md` beside this file, DubPay's refund spec (PR 49, `reports/dubpay/wave-6/plan.md` at `77a2c53`, Session B).

## The changes, and no others

1. **The pins.** As spec C2's item 1.
2. **J-1, `for` alone.** A decision is a Statement of the decision kind whose `for` names the agreement's root; no `under`. It is that agreement's signature (5.1.2) and counts in its known parties' names, never in the judge's own (5.6.3). Part 1's "How it binds" is rewritten so.
3. **The judge need not be a party.** TRACED now: "who holds a power is the cMIP's, and no holder need be a party" (the companion, "For the Dubsar Suite (P18)"; scenario 8.42). Say it in part 3.
4. **Draft 1's F1 is answered.** K3's row now produces "the matter's state, per clock". Part 4's "Produces" cites it; F1 leaves "Friction and breaking", recorded in one line as answered by the pin.
5. **J-2, which contests.** A decision names one contest: a Statement of kind `contest`, or of a K7 kind that declares itself a contest (§4.3), the buyer's and the baker's among them (BC-2, KC-2). The matter it decides is the contest kind's (BC-5: one matter per signer and receipt).
6. **The decision's `content`.** Closed: `outcome` (one of `outcomes`, or `declined`), `favours` (a party of the Terms, by position; absent for `declined`), `grounds` (as draft 1), and `amount`, optional, in Money's amount form, allowed only where the contest decided is of the buyer's kind and the outcome favours its signer's side. **J-12** (MUST): an `amount` on any other decision is **not valid**. Whether the amount is above what the receipt moved is not the judge's to check: DubPay's refund cMIP answers it (its item 4).
7. **J-13** (MUST), a release before or after. A release of the one owed (DubPay's kind, outcome `waived`) undoes no decision and stops none: a decision made after it, in its turn, is **valid**; what is then owed is the obligation part's to answer, and nothing is owed where the one owed released it. J-7 stands.
8. **Draft 1's F2 is answered at the seam.** An undecided contest with standing, inside its window, is an obligation not met (BC-9): the agreement is not dissolved, so the decision's power still counts (5.6.4, as now pinned). F2 stays only for a contest made after the dissolution, as a stated cost (scenario 8.45 is its neighbour). The case `j-after-ending` is walked again and its answer kept or changed, said which.
9. **The stated where.** A decision counts only at the where the Terms state (5.8.2).
10. **J-10 and 5.10.7.** Reread: "no act is made for a person, a filling's holder included" (the lead, 15:23). A decision never reaches a filling; say that the buyer's side is reached only through what the known parties owe her (5.10.6).
11. **The decision kind** stays a stand-in (`kind:test-decision`), its `content` now as item 6.

## What to write

Under `reports/dublaw/wave-5/J2/`: `judge-draft-2.md`, `stand-ins/`, `vectors/judge.json` (draft 1's cases with their answers kept except where items 2 to 10 change them, each change listed; new cases at least: a decision with `under` present (a field these tables do not give: **not an Agreements act**), `for` naming a signer, a judge who is no party, a decision on a buyer's-kind contest with an amount, an amount on a baker's-kind contest (J-12), a second contest on the same receipt decided once (BC-5, J-7), a decision after a release (J-13), a decision not at the stated where, an undecided contest keeping the agreement not dissolved), `report.md` (as spec C2 asks). Under `tools/dublaw/wave-5/judge/`: `check.mjs`, draft 1's checker changed to the new rules, running at least one planted wrong expectation. Draft 1's files are not touched.
