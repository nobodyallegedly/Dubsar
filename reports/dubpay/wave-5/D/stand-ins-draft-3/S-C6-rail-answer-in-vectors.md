# S-C6. fallen: the rail Module's answer in the vectors; the payment cMIP's draft 1 gives its shape (its rules 4(j) and 9 to 11)

*Stand-in of "Conversion by stated rate, draft 3" (`../conversion-draft-3.md`, part 11), DubPay, wave 1 I, 31 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** fallen. Nothing waits here any more: the shape is the payment cMIP's, and the vectors use it.

**What answered it (TRACED to the payment cMIP):** a rail Module under it answers in four words, valid, invalid, pending and unknown, and states the amount moved, the entry reached, which payment on the rail it is and the trusted party it rests on (its rules 4 and 9); its vectors write that as `module_answers`. Draft 3's vectors carry the same keys: `word`, `amount`, `entry`, `payment`, `trusted_party`, `commitment_carried`, and a `reason` where the word is not valid.

**What changed with it:** a receipt's own `amount` is now the Module's or the receipt is not valid (the payment cMIP, rule 11; Money, rule 9). Draft 2's cases C11, C13 and C22 had the two differ. C11 still does, and its answer changed; in C13 and C22 the receipt now says what the Module says (part 11).

No proof is run here, as none was in the payment cMIP's vectors: that is a limit of the count (part 11), and waits for no text.

## Kept for the record: this file as draft 2 had it

*Unchanged but for its heading's level. The drafts, the rule numbers and the K-numbers it names are those of its day (Money draft 15, Agreements draft 26), not the pin's, and its C-numbers are draft 2's.*

### S-C6. stand-in: the rail Module's answer, in the vectors, waits for the payment cMIP and its rail Modules

*Stand-in of "Conversion by stated rate, draft 2" (`../conversion-draft-2.md`), DubPay W5-D2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0. Draft 1's file is unchanged; this one names the cases of all four words.*

**Label:** stand-in: the rail Module's answer to a receipt's proof, given by hand in the vectors; waits for the payment cMIP (task 6) and rail Modules whose rule can be run on a test proof.

**What it stands for:** C7 and C8 compare "the amount the payment moved", which Money rule 9 says the rail Module's answer states, never the receipt's `amount` field, which its signer writes. A vector has no proof to run.

**How it is run here:** each case's `rail_answers` gives, per receipt, the word (valid, invalid, pending, unknown) and the amount. Cases C11, C13 and C22 have the field and the answer differ; C16, C17, C35, C36 and C49 give invalid; C19 and C20 pending; C48 unknown.

**On the swap:** the checker runs the named rail Module's rule on the receipt's `proof`.
