# S-R8. fallen: the order of a vault's entries; the vault is a list, its entries named by position (Money, §3)

*Stand-in of "Routing by unit limits", re-read for draft 3 (`../routing-draft-3.md`, R7), DubPay, wave 1 H, 30 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** fallen. The pin answers it.

**What answered it (TRACED):** a vault is `entries = [+ vault-entry]`, a list (Money, §3), and a receipt names "a chain act carrying a vault declaration and the entry in it, by its position in `entries`", where "A position counts from 0" (Money, §3, `paid`). So the entries have an order, the bytes'. "a list with an entry twice" is outside the form and the vault is read as none (C55). The kinds' table says "several of one unit allowed on different rails"; two of one unit on *one* rail Module, with two sources, are not the same entry twice, and nothing puts them outside the form, so they stand.

**What is this cMIP's own:** that the *first* such entry is the one. Money says of `rails` that they stand "in order of preference", and says nothing of the kind of a vault. R7 takes the first, as drafts 1 and 2 did, because a receipt names one entry and rule 5's third condition asks for the one this cMIP gives (C39; DubPay's ground, to check).

The Text chapter says nothing of it: read by search.

## Kept for the record: this file as draft 2 had it

*Unchanged but for its heading's level. The drafts and the rule numbers it names are those of its day (Money draft 15, Development draft 12), not the pin's.*

### S-R8. stand-in: the order of a vault's entries, waits for the encoding

*Stand-in of "Routing by unit limits, draft 2" (`../routing-draft-2.md`), DubPay W5-A2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: a vault's entries read in the order the encoding lists them; waits for the encoding (Money draft 15, "Open technical parameters": "The vault entry's form without its limit: the encoding's").

**What it stands for:** R7 takes "the first entry of the vault ... whose unit is the payment's and whose rail Module is the one paid on". Draft 15 calls the vault "an identity's declared set of receiving entries" and says "Several entries may share a unit, on different rails". A set has no first. Where two entries share a unit and a rail Module, R7 needs one of them.

**How it is run here:** the vectors write `entries` as a list; the checker reads it in list order. Case C39 has two entries of one unit on one rail Module: the first listed is the entry.

**On the swap:** if the encoding gives the entries an order, R7 reads it; if it forbids two entries of one unit on one rail Module, case C39 becomes an act that is not a vault, and R7 needs no order.
