# S-U1. stand-in: the rail's point of a payment on the rail's record, given by hand, waits for the payment cMIP's draft 2 (session F)

*Stand-in of "Custody by the rail's order, draft 3" (`../custody-draft-3.md`, part 5 and C3(b)), DubPay, wave 1 J, 31 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**Label:** stand-in: the rail's point in the rail Module's answer, waits for the payment cMIP's draft 2.

**What it stands for:** task 17 accepts "the rail's proof, where it orders the payment against the change" (Money, §5), and Money's rule 5 says "the rail's proof is what would show it: the rail Module's answer under task 6 (rule 9)". The rail Module's answer, as the payment cMIP's draft 1 shapes it (rule 4(j)), states the word, the fingerprint, the trusted party, the amount, the entry and which payment this is, and nothing of where the payment stands on the rail's own record. The on-chain rail Module's proof carries that place, `block: [ index, branch, headers ]` (its draft 4, rule O6), and its rule reads the block's height for the depth alone (rule O11); the Lightning rail Module's proof carries none (rule L11). Only the Module can read it, and no field of the answer carries it.

**How it is run here:** each receipt's `module_answers` entry carries `rail_point`, `{ network, height }` for the on-chain rail Module and `null` for the Lightning rail Module, given by hand, with `rail_point_by: "S-U1"`. The checker compares heights on one network and runs no Module.

**DubPay's lean, for the payment cMIP's draft 2 (INFERRED):** one more item of the Module's answer, "the payment's place on the rail's record, in the Module's own form, or none", stated by the Module and read by no rule of the payment cMIP; the on-chain Module states the block's height on the chain followed and the network; the Lightning Module states none. The finding is in the report, §5, first.

**On the swap:** `rail_point` is read from the Module's answer as draft 2 shapes it; the checker's comparison does not change.
