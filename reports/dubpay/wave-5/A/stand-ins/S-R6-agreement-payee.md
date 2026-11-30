# S-R6. stand-in: an agreement as payee, waits for the MICS's common fields

*Stand-in of "Routing by unit limits, draft 1" (`../routing-cmip.md`), DubPay W5-A, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: telling an agreement's root from an identity, waits for the MICS's common fields (`for` and `under`; draft 15, "Open technical parameters").

**What it stands for:** an invoice's `payee` is "the identity to be paid ... or, for an invoice made for an agreement (rule 4), that agreement's root". R12 tells them apart by `for`: an invoice carrying `for` is made for an agreement, which has no routing declaration (Money rule 4), so this cMIP is not asked.

**How it is run here:** the vectors carry `for` and `under` as named fields (case C25).

**On the swap:** the MICS's form of the two fields replaces Money's own; R12 reads the same thing.
