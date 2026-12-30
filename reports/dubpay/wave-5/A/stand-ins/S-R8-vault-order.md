# S-R8. FALLEN on the pin: Money, §3: a vault is a list, and `paid` names an entry by its position. (stand-in: the order of a vault's entries)

*Kept for the record: draft 3 rests on it no more. DubPay, wave 1 H, 30 December 2026, for draft 3 of this cMIP (`../routing-draft-3.md`). Built on the MIR's rewrite as pinned at MOR main dcde58a7 (docs/mir/next/MIR.md) and the payment cMIP's draft 1 (main dafd075): a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**What fell it.** `entries = [+ vault-entry]` is a list, in the order its owner wrote it; `paid` names an entry of it "by its position in `entries`", and "A position counts from 0" (Money, §3). Only the very same entry twice is outside the form. Two entries of one unit on one rail Module, with two sources, are two entries: R7 needs their order, and the bytes give it.

That R7 takes the first is this cMIP's own rule, not the core's.

**In draft 3:** R7. Case C39 stands as it was; C49 is new.

## For the record: the file as drafts 1 and 2 had it

**S-R8. stand-in: the order of a vault's entries, waits for the encoding**

*Stand-in of "Routing by unit limits, draft 2" (`../routing-draft-2.md`), DubPay W5-A2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: a vault's entries read in the order the encoding lists them; waits for the encoding (Money draft 15, "Open technical parameters": "The vault entry's form without its limit: the encoding's").

**What it stands for:** R7 takes "the first entry of the vault ... whose unit is the payment's and whose rail Module is the one paid on". Draft 15 calls the vault "an identity's declared set of receiving entries" and says "Several entries may share a unit, on different rails". A set has no first. Where two entries share a unit and a rail Module, R7 needs one of them.

**How it is run here:** the vectors write `entries` as a list; the checker reads it in list order. Case C39 has two entries of one unit on one rail Module: the first listed is the entry.

**On the swap:** if the encoding gives the entries an order, R7 reads it; if it forbids two entries of one unit on one rail Module, case C39 becomes an act that is not a vault, and R7 needs no order.
