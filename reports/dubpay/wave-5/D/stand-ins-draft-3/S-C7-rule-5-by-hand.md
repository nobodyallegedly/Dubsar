# S-C7. narrowed: Money's rule 5, in the vectors; its (a) is now read by the checker; (b) and (c) stay by hand, as routing's draft 3, R11, answers the third

*Stand-in of "Conversion by stated rate, draft 3" (`../conversion-draft-3.md`, C9 and part 11), DubPay, wave 1 I, 31 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** narrowed, to conditions (b) and (c) where a case turns on them.

**What is no longer by hand:** Money's rule 5(a), that the receipt's rail Module is the entry's, that the entry the Module's answer states as paid is that entry, and that "where `paid` names a vault entry, the receipt's unit is the entry's"; and that `paid` names a held act of the right kind, at a position its list has. The checker reads all of it from the acts (cases C61, C62, C99).

**What is still stood in for:** (b), that the pointer or vault was the payee's own and counted "as the chain stood for that payment", and (c), that "the entry is the one rule 3 gives for that payment" (Money, rule 5). The first is Money's reading of a chain, the second the payee's routing cMIP's; routing's draft 3 answers it in its R11.

**How it is run here:** a case's `rule_5_by_hand` gives, for a receipt, `b` (holds, not shown, disowned) and `c` (holds, not valid), and the act each names. Where a case says nothing, both hold. Cases C15 and C62 give (c); C75 and C87 give (b).

**On the swap:** the checker calls routing's (`tools/dubpay/wave-5/routing/check-draft-3.mjs`) on the payee's acts, and the payment cMIP's for the chain. No rule changes.

## Kept for the record: this file as draft 2 had it

*Unchanged but for its heading's level. The drafts, the rule numbers and the K-numbers it names are those of its day (Money draft 15, Agreements draft 26), not the pin's, and its C-numbers are draft 2's.*

### S-C7. stand-in: Money rule 5's result, given by hand, waits for the routing cMIP and the chain

*Stand-in of "Conversion by stated rate, draft 2" (`../conversion-draft-2.md`), DubPay W5-D2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0. Draft 1's file is unchanged; this one is the same, for draft 2.*

**Label:** stand-in: whether a receipt meets Money rule 5 (the entry paid is the payee's own, counts, and is the one its routing gives), given by hand in the vectors; waits for the routing cMIP (task 16) run on each payee's chain.

**What it stands for:** a receipt answering the hop's invoice or the onward invoice counts only if Money rule 5 holds for it. That is Money's and the routing cMIP's to answer, not this cMIP's.

**How it is run here:** a case's `rule_5` lists a receipt that fails rule 5 as `false`; any receipt not listed meets it. C15 is such a case.

**On the swap:** the checker calls the routing checker (`tools/dubpay/wave-5/routing/`) on the payee's acts.
