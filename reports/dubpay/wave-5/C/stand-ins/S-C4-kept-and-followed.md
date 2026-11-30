# S-C4. stand-in: what a rotation voids and what a payment followed, given by hand, waits for the encoding

*Stand-in of "Custody by the owner's clock, draft 1" (`../custody-cmip.md`), DubPay W5-C, 30 November 2026. Built on Money draft 15 (MOR d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: a rotation's voided acts and a payment's followed acts, given by hand in the vectors, waits for the encoding (Identity's rotation format and its kept ancestry) and the core library.

**What it stands for:** which of the owner's acts a rotation leaves out or disowns is Identity's (rules 33 and 34), read from the rotation's kept ancestry; which acts a payment followed is read from its receipt's `paid` (the pointer or vault entry) and, where the payer applied a routing cMIP, the routing declaration standing then (Money rule 3). The checker computes neither: each rotation lists in `voids` the acts it leaves out, disowns or replaces (a vault entry, a routing declaration), and each receipt lists in `followed` what it followed. Acts that Identity rule 34 keeps as disputed (relied on) are not modelled; the vectors hold none.

**On the swap:** rules C3 to C9 read the same two facts from the bytes; no rule changes.
