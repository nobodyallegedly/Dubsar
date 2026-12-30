# S-R7. FALLEN on the payment cMIP's draft 1: rules 4(j) and 9, and its vectors' `module_answers`. (stand-in: the rail Module's answer, in the vectors)

*Kept for the record: draft 3 rests on it no more. DubPay, wave 1 H, 30 December 2026, for draft 3 of this cMIP (`../routing-draft-3.md`). Built on the MIR's rewrite as pinned at MOR main dcde58a7 (docs/mir/next/MIR.md) and the payment cMIP's draft 1 (main dafd075): a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**What fell it.** The payment cMIP's rule 4(j) says what a rail Module's answer states: one of its four words, its own fingerprint, the trusted party it rests on or that none is relied on, the amount moved as `[ unit, value ]`, the entry reached as the Module sees it, and which payment this is. The payment cMIP's rule 10 matches those bytes with the entry `paid` names by position. Its vectors write such an answer by hand as `module_answers`, and draft 3's vectors take that shape as it is.

An answer written by hand is a test answer, not a proof checked. Running a rail Module's rule on a test proof is the payment cMIP's and its Modules', not this text's.

What this file said of the receipt's `amount`, that it is never read, is gone too: "a receipt whose `amount` is not the amount the Module's answer states, in value or in unit, is not valid" (Money, rule 9).

**In draft 3:** R4 and R11. Case C30, where the two differ, is now not valid before this cMIP is asked.

## For the record: the file as drafts 1 and 2 had it

**S-R7. stand-in: the rail Module's answer, in the vectors, waits for the payment cMIP and its rail Modules**

*Stand-in of "Routing by unit limits, draft 2" (`../routing-draft-2.md`), DubPay W5-A2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: the rail Module's answer to a receipt's proof, given by hand in the vectors; waits for the payment cMIP (task 6) and a rail Module whose rule can be run on a test proof.

**What it stands for:** R4 and R11 compare the amount the payment moved, which is "the amount the rail Module's answer states" (Money draft 15, rules 9 and 11), never the receipt's `amount` field, which its signer writes (draft 15, Receipt: "how much was received"). A vector carries no proof, so it cannot run the rail Module's rule.

**How it is run here:** a case's `rail_answers` gives, for each receipt a verifier asks about, the answer's word and the amount it states. The checker reads the amount there and never the receipt's `amount` field; a receipt with no valid answer is refused (rule 9 decides, not this cMIP). Case C30 has the field and the answer differ.

**On the swap:** the checker runs the named rail Module's rule on the receipt's `proof`; R4 and R11 read the same amount.
