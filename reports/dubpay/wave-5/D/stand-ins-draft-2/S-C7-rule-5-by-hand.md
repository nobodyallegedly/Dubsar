# S-C7. stand-in: Money rule 5's result, given by hand, waits for the routing cMIP and the chain

*Stand-in of "Conversion by stated rate, draft 2" (`../conversion-draft-2.md`), DubPay W5-D2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0. Draft 1's file is unchanged; this one is the same, for draft 2.*

**Label:** stand-in: whether a receipt meets Money rule 5 (the entry paid is the payee's own, counts, and is the one its routing gives), given by hand in the vectors; waits for the routing cMIP (task 16) run on each payee's chain.

**What it stands for:** a receipt answering the hop's invoice or the onward invoice counts only if Money rule 5 holds for it. That is Money's and the routing cMIP's to answer, not this cMIP's.

**How it is run here:** a case's `rule_5` lists a receipt that fails rule 5 as `false`; any receipt not listed meets it. C15 is such a case.

**On the swap:** the checker calls the routing checker (`tools/dubpay/wave-5/routing/`) on the payee's acts.
