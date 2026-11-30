# S-C1. stand-in: declaration form, waits for Development

*Stand-in of "Custody by the owner's clock, draft 1" (`../custody-cmip.md`), DubPay W5-C, 30 November 2026. Built on Money draft 15 (MOR d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: declaration form, waits for Development.

**What this cMIP declares it needs, in plain words** (Agreements draft 26, 5.8.6 and §6, ask a cMIP to declare it; the form is Development's, §7, not yet written):

- **A clock:** the owner's own, named in this cMIP's parameters (`clock`: a main reference and, optionally, a backup, each a clock Module under the anchoring cMIP with its parameters; Envelopes draft 12, task "Anchoring"). Not the reader's, not the payer's: the owner's, set with the chain key. With none named, the cMIP still answers, and every lock change counts as not anchored (rule C6).
- **A keeper:** none of its own. The rotations it reads are held by the owner's homes, whose receipts make a rotation count (Identity rule 28); that is Identity's, not a keeper this cMIP names.
- **An anchoring service:** none of its own. Anyone may anchor any act (Envelopes, "Anchoring"); the owner's and the payer's clients choose theirs (rules C12, C13).
- **What it reads:** the owner's chain (genesis, rotations that count, what each keeps and voids, the declarations slot), the payee pointers, the invoice a payment answers and the acts it cites, the receipts of one payment and their anchors, the rail Module's answer to each receipt's proof, and the clock Modules' answers to each anchor.
- **What it signs or makes:** nothing.

**Rests on:** Development draft 12 (MOR main 13f924bb, as `PINS.md` names) has no field in which a cMIP declares a clock, a keeper or a service it needs (the same reading as routing's S-R1, INFERRED).

**On the swap:** when Development gives the form, these lines are written in it; no rule of the cMIP changes.
