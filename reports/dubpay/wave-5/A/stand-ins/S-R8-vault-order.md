# S-R8. stand-in: the order of a vault's entries, waits for the encoding

*Stand-in of "Routing by unit limits, draft 2" (`../routing-draft-2.md`), DubPay W5-A2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: a vault's entries read in the order the encoding lists them; waits for the encoding (Money draft 15, "Open technical parameters": "The vault entry's form without its limit: the encoding's").

**What it stands for:** R7 takes "the first entry of the vault ... whose unit is the payment's and whose rail Module is the one paid on". Draft 15 calls the vault "an identity's declared set of receiving entries" and says "Several entries may share a unit, on different rails". A set has no first. Where two entries share a unit and a rail Module, R7 needs one of them.

**How it is run here:** the vectors write `entries` as a list; the checker reads it in list order. Case C39 has two entries of one unit on one rail Module: the first listed is the entry.

**On the swap:** if the encoding gives the entries an order, R7 reads it; if it forbids two entries of one unit on one rail Module, case C39 becomes an act that is not a vault, and R7 needs no order.
