# S-R3. stand-in: which units a rail Module carries, waits for Development (or Money)

*Stand-in of "Routing by unit limits, draft 1" (`../routing-cmip.md`), DubPay W5-A, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: units a rail Module carries, waits for Development, a rail Module's specification (or Money's next draft).

**What it stands for:** R6 picks the first rail of the payee pointer "which carries the unit". Money draft 15 uses "carries" (rule 17: "no rail of its pointer and no entry of its vault carries") but a pointer's `rail` is `[module, address]`, with no unit, and Development draft 12's fields 5, 11 and 13 say what a rail Module implements, its kind and what its proof binds, not its units. A vault entry names its unit; a pointer's rail does not.

**How it is run here:** the vectors' top-level `carries` lists, for each test rail Module, the units it carries. The checker reads it there.

**On the swap:** a rail Module's specification states its units, by their Text acts' ids; R6 reads them there. No rule changes.
