# Spec C2: the two contest kinds, draft 2

*DubLaw, 2 December 2026 (Fable 5.2). Author: Nobody, allegedly. CC BY 4.0. For a session on Fable 5.1 (a text extending an existing cMIP). Draft 1 is at Dubsar `d15e688` (branch `claude/dublaw-w5-c-contests-2jm5zy`, PR 53): `reports/dublaw/wave-5/C/` and `tools/dublaw/wave-5/contests/check.mjs`. Draft 2 keeps draft 1's shape, voice, rule ids and cases, and changes only what is listed here. Where an item cannot be done on the texts as pinned, stop at that item and say so; never improvise.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

**Ground:** `ground-p18.md`, beside this file.

## The changes, and no others

1. **The pins.** Every TRACED quote of Agreements and Money is read again at the new pins and corrected where the words moved; each correction is listed in the report. The title line of each text names draft 26 at `bbcdb0a0` and Money draft 15's third pass at `31cdcbf0`.
2. **BC-9, the window.** The window runs from the anchoring of the assent the contest names in `relies_on` (a Statement, anchored to the Terms' clock, 5.8.5), not from the receipt. Draft 1's F5 leaves "Friction and breaking" and is recorded in one line as answered in the text; the vectors no longer give a receipt an anchoring by hand.
3. **BC-5, the matter.** One matter per signer and receipt. Its `ground` and `asks` are those of the first such contest held in that signer's line; a later contest by the same signer on the same receipt is shown and adds nothing, whatever its `ground` or `asks`. Draft 1's F9 leaves.
4. **BC-4, said whole.** A receipt that answers no invoice, and an invoice invalid by Money rule 7: **not shown**, with BC-4's reason (draft 1's F10, now the rule's own words). BC-4 does not ask whether the receipt's proof holds: the contest names what is contested; whether money moved is the judge's and DubPay's to read (draft 1's F6, kept as a stated choice).
5. **A contest made for an agreement.** 5.14.1 now counts a contest where "its signer or the agreement its `for` names" has standing. BC-2 and KC-2 say so: a known party that is an agreement contests by its own signature (5.1.2: a power of that sort in its Terms, or every signer), `for` naming its root. BC-3's assent is then the assent made for that agreement. `for` naming a signer is **not an Agreements act** (§4.1; scenario 8.43). New cases: a contest made for a party agreement under its power (counts); the same with `for` a signer's identifier.
6. **5.6.4.** BC-8 and KC-8 quote 5.6.4 as now pinned ("acts enough for the agreement to be dissolved"); the line "coming" leaves.
7. **The stated cost.** Draft 1's F3 cites scenario 8.45 of the companion.
8. **The baker's `work`.** `work` names the act its signer says is the work. Nothing checks it against the contested Terms: that the two are the same work is "its signer's word" (KC-4). Draft 1's KF2 leaves. KC-3's "a Text or Envelopes act" stays, its act types in `stand-ins/claimant-spot.md`'s neighbour, a new `stand-ins/claim-act.md`, waiting for Envelopes (KF3 stays as friction).
9. **Part 9, the header lines.** Say which receipt `settlement` holds here (the receipt contested) and that DubPay's release names another (the refund's) in the same field; "serves your assent", never "you agreed", for the invoice (the MOR lead's finding 11).
10. **The obligation part's stand-in** cites DubPay's refund spec (Dubsar PR 49, `reports/dubpay/wave-6/plan.md` at `77a2c53`, items 5 and 6): the states after a decision, and the release of the one owed as the Terms' own condition. It writes none of them.
11. **The stated where.** One line in part 8 of each text: a contest counts for the agreement only at the where its Terms state (5.8.2), as any act of it.
12. **Coming.** Where a case rests on a known party's fork reaching or not reaching a filling, label it "coming" and build on the pin.
13. **The report's questions.** Draft 1's questions 1, 3 and 4 stay, each through the gate again at MOR main `a6ef4e61`; question 2 becomes a note (answered in the text by item 2).

## What to write

Under `reports/dublaw/wave-5/C2/`: `buyers-contest-draft-2.md`, `bakers-contest-draft-2.md`, `stand-ins/` (draft 1's six, changed only as above, and `claim-act.md`), `vectors/` (draft 1's cases with their answers kept except where items 2 to 6 change them, each change listed in the report; the new cases), `report.md` (plain words first; each item above, done or not, with what changed; counts with the command; friction and breaking; the questions). Under `tools/dublaw/wave-5/contests-2/`: `check.mjs`, draft 1's checker changed to the new rules, first lines unchanged in meaning; it also runs at least one planted wrong expectation and shows it is caught. Draft 1's files are not touched.
