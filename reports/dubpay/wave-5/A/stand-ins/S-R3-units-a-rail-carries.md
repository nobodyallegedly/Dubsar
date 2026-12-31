# S-R3. fallen: which units a rail Module carries; its specification says so (the payment cMIP, rule 4(c), with that text's S-P2; Money, rule 17)

*Stand-in of "Routing by unit limits", re-read for draft 3 (`../routing-draft-3.md`, part 5 and R6), DubPay, wave 1 H, 30 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** fallen, as a stand-in of this text.

**What answered it (TRACED):** the payment cMIP's rule 4 lists what a rail Module's words MUST say, and its item (c) is "the units it carries", each "by the act id of its unit specification". Money reads them in the same place: "as each rail Module's specification states what it carries" (Money, rule 17). R6 reads them there.

**What still waits is the payment cMIP's:** the units' own act ids, its stand-in S-P2 (`reports/dubpay/wave-1/payment/stand-ins/S-P2-units-act-ids.md`). Named here, not written again.

**How it is run now:** the vectors' `modules` carry each test Module's units under `words`, as the payment cMIP's vectors do; the top-level `carries` of drafts 1 and 2 is gone. A Module whose specification is not held gives unchecked on the rail paid (C76), and is named beside the answer, unchecked, on another (C85).

## Kept for the record: this file as draft 2 had it

*Unchanged but for its heading's level. The drafts and the rule numbers it names are those of its day (Money draft 15, Development draft 12), not the pin's.*

### S-R3. stand-in: which units a rail Module carries, waits for Development (or Money)

*Stand-in of "Routing by unit limits, draft 1" (`../routing-cmip.md`), DubPay W5-A, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: units a rail Module carries, waits for Development, a rail Module's specification (or Money's next draft).

**What it stands for:** R6 picks the first rail of the payee pointer "which carries the unit". Money draft 15 uses "carries" (rule 17: "no rail of its pointer and no entry of its vault carries") but a pointer's `rail` is `[module, address]`, with no unit, and Development draft 12's fields 5, 11 and 13 say what a rail Module implements, its kind and what its proof binds, not its units. A vault entry names its unit; a pointer's rail does not.

**How it is run here:** the vectors' top-level `carries` lists, for each test rail Module, the units it carries. The checker reads it there.

**On the swap:** a rail Module's specification states its units, by their Text acts' ids; R6 reads them there. No rule changes.
