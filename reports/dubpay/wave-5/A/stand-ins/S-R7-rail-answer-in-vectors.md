# S-R7. fallen: the shape of a rail Module's answer, in the vectors; the payment cMIP gives it (its rules 4(j), 9, 10 and 11)

*Stand-in of "Routing by unit limits", re-read for draft 3 (`../routing-draft-3.md`, R11 and part 11), DubPay, wave 1 H, 30 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** fallen. The vectors write a rail Module's answer in the payment cMIP's shape and wait on nothing for it.

**What answered it (TRACED):** the payment cMIP says what a Module's answer states and who compares it: its rule 9, the word and what the Module is handed; its rule 10, the entry, resolved to its bytes; its rule 11, the amount and its unit. Money's rule 9 says what each side of the comparison is worth: "a receipt whose `amount` is not the amount the Module's answer states, in value or in unit, is not valid, since a receipt is a record of what the proof shows".

**What moved here with it:** the amount this cMIP compares is the Module's, and a receipt that states another never reaches this cMIP (C30, whose ground moved from this cMIP to Money's rule 9).

**How it is run now:** a case's `module_answers` gives, for each receipt asked about, the word, the amount as `[ unit, value ]`, the entry as bytes under a test name, the payment, the trusted party or none, and the commitment, which this cMIP never reads. It is still written by hand, as in the payment cMIP's own vectors: running a real Module on a real proof is that text's and its Modules', not this one's.

## Kept for the record: this file as draft 2 had it

*Unchanged but for its heading's level. The drafts and the rule numbers it names are those of its day (Money draft 15, Development draft 12), not the pin's.*

### S-R7. stand-in: the rail Module's answer, in the vectors, waits for the payment cMIP and its rail Modules

*Stand-in of "Routing by unit limits, draft 2" (`../routing-draft-2.md`), DubPay W5-A2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: the rail Module's answer to a receipt's proof, given by hand in the vectors; waits for the payment cMIP (task 6) and a rail Module whose rule can be run on a test proof.

**What it stands for:** R4 and R11 compare the amount the payment moved, which is "the amount the rail Module's answer states" (Money draft 15, rules 9 and 11), never the receipt's `amount` field, which its signer writes (draft 15, Receipt: "how much was received"). A vector carries no proof, so it cannot run the rail Module's rule.

**How it is run here:** a case's `rail_answers` gives, for each receipt a verifier asks about, the answer's word and the amount it states. The checker reads the amount there and never the receipt's `amount` field; a receipt with no valid answer is refused (rule 9 decides, not this cMIP). Case C30 has the field and the answer differ.

**On the swap:** the checker runs the named rail Module's rule on the receipt's `proof`; R4 and R11 read the same amount.
