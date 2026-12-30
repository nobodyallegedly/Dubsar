# S-R3. FALLEN on the pin: Money, rule 17, and the payment cMIP, rule 4(c). (stand-in: units a rail Module carries)

*Kept for the record: draft 3 rests on it no more. DubPay, wave 1 H, 30 December 2026, for draft 3 of this cMIP (`../routing-draft-3.md`). Built on the MIR's rewrite as pinned at MOR main dcde58a7 (docs/mir/next/MIR.md) and the payment cMIP's draft 1 (main dafd075): a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**What fell it.** The core now says where it is read: "as each rail Module's specification states what it carries" (Money, rule 17). And the payment cMIP's rule 4(c) has every rail Module's words state "the units it carries", each by the act id of its unit specification.

What is still a test name is the units' act ids themselves. That is the payment cMIP's stand-in S-P2 (`reports/dubpay/wave-1/payment/stand-ins/`), named here and not written twice.

**In draft 3:** R6. The vectors read a rail Module's `units` in its `words`, as the payment cMIP's vectors do; the old `carries` table is gone.

## For the record: the file as drafts 1 and 2 had it

**S-R3. stand-in: which units a rail Module carries, waits for Development (or Money)**

*Stand-in of "Routing by unit limits, draft 1" (`../routing-cmip.md`), DubPay W5-A, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: units a rail Module carries, waits for Development, a rail Module's specification (or Money's next draft).

**What it stands for:** R6 picks the first rail of the payee pointer "which carries the unit". Money draft 15 uses "carries" (rule 17: "no rail of its pointer and no entry of its vault carries") but a pointer's `rail` is `[module, address]`, with no unit, and Development draft 12's fields 5, 11 and 13 say what a rail Module implements, its kind and what its proof binds, not its units. A vault entry names its unit; a pointer's rail does not.

**How it is run here:** the vectors' top-level `carries` lists, for each test rail Module, the units it carries. The checker reads it there.

**On the swap:** a rail Module's specification states its units, by their Text acts' ids; R6 reads them there. No rule changes.
