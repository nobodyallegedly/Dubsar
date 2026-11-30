# S-R7. stand-in: the rail Module's answer, in the vectors, waits for the payment cMIP and its rail Modules

*Stand-in of "Routing by unit limits, draft 2" (`../routing-draft-2.md`), DubPay W5-A2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: the rail Module's answer to a receipt's proof, given by hand in the vectors; waits for the payment cMIP (task 6) and a rail Module whose rule can be run on a test proof.

**What it stands for:** R4 and R11 compare the amount the payment moved, which is "the amount the rail Module's answer states" (Money draft 15, rules 9 and 11), never the receipt's `amount` field, which its signer writes (draft 15, Receipt: "how much was received"). A vector carries no proof, so it cannot run the rail Module's rule.

**How it is run here:** a case's `rail_answers` gives, for each receipt a verifier asks about, the answer's word and the amount it states. The checker reads the amount there and never the receipt's `amount` field; a receipt with no valid answer is refused (rule 9 decides, not this cMIP). Case C30 has the field and the answer differ.

**On the swap:** the checker runs the named rail Module's rule on the receipt's `proof`; R4 and R11 read the same amount.
