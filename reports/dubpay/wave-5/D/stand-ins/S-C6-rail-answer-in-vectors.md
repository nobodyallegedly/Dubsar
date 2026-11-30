# S-C6. stand-in: the rail Module's answer, in the vectors, waits for the payment cMIP and its rail Modules

*Stand-in of "Conversion by stated rate, draft 1" (`../conversion-cmip.md`), DubPay W5-D, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: the rail Module's answer to a receipt's proof, given by hand in the vectors; waits for the payment cMIP (task 6) and rail Modules whose rule can be run on a test proof.

**What it stands for:** C7 and C8 compare "the amount the payment moved", which Money rule 9 says the rail Module's answer states, never the receipt's `amount` field, which its signer writes. A vector has no proof to run.

**How it is run here:** each case's `rail_answers` gives, per receipt, the word (valid, invalid, pending, unknown) and the amount. Cases C11, C13 and C22 have the field and the answer differ.

**On the swap:** the checker runs the named rail Module's rule on the receipt's `proof`.
