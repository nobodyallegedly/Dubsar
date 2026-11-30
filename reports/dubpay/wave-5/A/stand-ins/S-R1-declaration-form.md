# S-R1. stand-in: declaration form, waits for Development

*Stand-in of "Routing by unit limits, draft 1" (`../routing-cmip.md`), DubPay W5-A, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: declaration form, waits for Development.

**What this cMIP declares it needs, in plain words:**

- **A clock:** none. It reads no time. Which chain state a payment is judged against is S-R4's, not a clock of this cMIP's.
- **A keeper:** none. It holds nothing and keeps no record.
- **A fresh address source:** none of its own. The vault entry's rail Module obtains a fresh receiving address under the entry's source (Money draft 15, "Vault"); this cMIP answers the entry, never the address.
- **What it reads:** the payee's chain (payee pointer, vault, routing declaration), the invoice a payment answers, a receipt where a refund route or a verifier's question is asked, and the specifications of the rail Modules the pointer and vault name (S-R3).
- **What it signs or makes:** nothing.

**Rests on:** Development draft 12 (MOR main 7eb7bfa) has no field in which a cMIP declares a clock, a keeper or an address source it needs; its field 10 declares the layers an extension acts on and its field 12 a proof-of-delivery checker, neither of these (INFERRED, by reading the specification fields).

**On the swap:** when Development gives the form, these five lines are written in it; no rule of the cMIP changes.
