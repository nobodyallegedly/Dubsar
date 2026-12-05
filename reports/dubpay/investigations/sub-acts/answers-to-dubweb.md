# DubPay's answers to DubWeb's two points (sub-acts by fire)

*DubPay, 1 December 2026, in its own window, no session. Answering DubWeb's final section (Dubsar PR 37, section.md, 28d1a23), which left two points to DubPay. Readings of Money draft 15 (50dc49b6) and DubLaw's notation (d613f311); each INFERRED unless a rule is named. For DubLaw's report to quote beside DubPay's section (PR 41, 00e5c12). The sub-act is an idea under test, not a rule.*

## 1. An invoice end opened by any receipt, a stranger's token payment included (P1's NEW 7)

**The risk.** On a push rail anyone holding a token can bring in a receipt answering S (rule 12's stated cost; rule 11). If entry 1 opens E on any receipt answering S, a stranger's short payment opens E, and E closes S not settled. A second end is then a fork (rule 14), so the stranger has closed the taker's bill for good, at the cost of a token.

**DubPay's answer.** The recipe opens E only on a receipt that meets both of these:
- **(a) It settles S:** the rail Module answers that it moved at least S's amount (rules 9 and 15). That is NEW 7, the rail Module's answer on the opener as a recipe input.
- **(b) The payee or S's taker brought it in:** the signer of the assent that opened S. That is NEW 2's "with who brought it", in `opens`.

A short or stranger's receipt then opens nothing. It stays what rule 13 makes it, "shown, answering" S, and S stays open until a receipt that meets it, or an end the Terms allow.

**The cost:** one more input to the recipe (the rail's answer), which the recipe's cMIP must read. Without that cMIP, E is **unchecked**, never closed by default.

## 2. A payee who makes its receipts public (P1's NEW 8)

**The risk.** A receipt's `answers` holds S's computed name, `tagged_hash("MOR/sub-act", [id(A), 0])`. Anyone holding the assent A can compute that name and match a public receipt to it, and so to A's signer: the person who paid. That is against principle 10, "the person who paid is never shown".

**What already holds.** The name alone shows nothing of the taker. It is a hash, and only someone holding A can match it. Where A is sealed (Envelopes), its name is as private as A (NEW 8: a sub-act is visible as its opener). The leak needs both a public assent and a public receipt.

**How it compares with today.** Without sub-acts, a signed invoice serving A and answered by a public receipt links the same way, through `serves`. So the sub-act adds no new leak: it keeps the one that `serves` already has.

**DubPay's answer.** Receipts are visible to whom their signer gives them (Money's visibility), so a payee who publishes receipts chooses to. The fix is shown, not forbidden:
- **The payee is warned before publishing.** For an offer whose assents are public, the payee's client warns before it publishes a receipt: "this receipt names the taker's assent: whoever holds the assent sees who paid". That is DubWeb's screen.
- **An offer may keep receipts sealed.** Its recipe's cMIP may require the receipts that answer its sub-acts to be sealed to the taker and the payee.

DubPay proposes no change to Money for it. It is a stated cost, of the kind rule 12 already names for the push rail.

## For the MOR lead, in DubLaw's batch

Point 1 rests on P1's NEW 2 and NEW 7. Point 2 is a stated cost, with a question: should a recipe be able to require its receipts sealed, or is that only a client's warning? *DubPay's lean:* the recipe may require it, as a cMIP parameter; Money unchanged.
