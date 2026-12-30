# S-R1. FALLEN on the pin: Development, §3, field 14. (stand-in: declaration form)

*Kept for the record: draft 3 rests on it no more. DubPay, wave 1 H, 30 December 2026, for draft 3 of this cMIP (`../routing-draft-3.md`). Built on the MIR's rewrite as pinned at MOR main dcde58a7 (docs/mir/next/MIR.md) and the payment cMIP's draft 1 (main dafd075): a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**What fell it.** "A cMIP whose socket is a declaration (Money, tasks 16 and 17) does not carry field 14: a declaration has no numbered fields, and what such a cMIP needs is in its parameters, in its own form" (Development, §3, field 14). There is no form left to wait for. This cMIP carries no field 14; what it needs of its owner is its parameters, the limits, and the lines below ask for nothing beyond them.

**In draft 3:** part 6. No rule changed.

## For the record: the file as drafts 1 and 2 had it

**S-R1. stand-in: declaration form, waits for Development**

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
