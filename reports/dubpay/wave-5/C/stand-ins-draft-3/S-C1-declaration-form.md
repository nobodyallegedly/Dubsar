# S-C1. fallen: the declaration's form and what this cMIP needs, given by Money, §3 and Development, §3, field 14

*Stand-in of "Custody by the rail's order, draft 3" (`../custody-draft-3.md`, parts 4 and 6), DubPay, wave 1 J, 31 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** fallen. It waited for Development to give the form in which a cMIP declares what it needs (Agreements draft 26, 5.8.6). The pin gives two answers and this cMIP needs the second alone.

**What the pin gives (TRACED):** the custody declaration's value is `custody = [ cmip: hash, params: any ]`, "exactly two items", "params: null for a cMIP that takes none", "with no map around it" (Money, §3). "A cMIP whose socket is a declaration (Money, tasks 16 and 17) does not carry field 14: a declaration has no numbered fields, and what such a cMIP needs is in its parameters, in its own form" (Development, §3, field 14). This cMIP's parameters are `null` (part 4), so it declares no need beyond being named.

**What fell with it:** the clock and the clock Modules this file said the cMIP needed. Money reads no anchoring (rule 5; the frame, §3, Order); nothing of a clock is needed or allowed (part 8).

**What is left:** nothing of this file. What the verifier hands the cMIP (part 5) is not a need declared; the rail's point among it is S-U1.

## Kept for the record: this file as draft 2 had it

*Unchanged but for its headings' level. The drafts and the rule numbers it names are those of its day (Money draft 15, draft 14, Identity draft 16), not the pin's.*

### S-C1. stand-in: declaration form, waits for Development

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
