# S-C6. fallen: which receipts are of one payment is the payment cMIP's rule 12 and the rail Modules' rules O9 and L9

*Stand-in of "Custody by the rail's order, draft 3" (`../custody-draft-3.md`, C3(a)), DubPay, wave 1 J, 31 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** fallen. It waited for the payment cMIP and its rail Modules to say which payment a proof shows and what the Module's answer states. Both are drafts now, and this cMIP reads them as drafts.

**What the drafts give (TRACED):** "One payment, one count: the rail Module says which payment a proof is; two proofs of one payment are one payment, counted once" (Money, rule 11); the payment cMIP, rule 12, counts every receipt whose proof the Module says is the same payment as one; the on-chain Module names a payment by `[ txid, output ]` (rule O9) and the Lightning Module by the payment hash once the preimage is shown (rule L9). The Module's answer has the payment cMIP's shape, rule 4(j).

**How the vectors give it:** `module_answers`, in that shape, by hand, as the payment cMIP's own vectors give it; the checker takes `payment` from it and runs no Module. That is the payment cMIP's stand-in for a Module's run, not this cMIP's, and this file is not kept for it.

## Kept for the record: this file as draft 2 had it

*Unchanged but for its headings' level. The drafts and the rule numbers it names are those of its day (Money draft 15, draft 14, Identity draft 16), not the pin's.*

### S-C6. stand-in: the receipts of one payment and the rail's answer, given by hand, waits for the payment cMIP

*Stand-in of "Custody by the owner's clock, draft 1" (`../custody-cmip.md`), DubPay W5-C, 30 November 2026. Built on Money draft 15 (MOR d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: which receipts are of one payment, and the rail Module's answer to each, given by hand, waits for the payment cMIP (task 6) and its rail Modules.

**What it stands for:** which payment a proof shows is its rail Module's answer (Money rule 11, "One payment, one count"); the answer to a proof is valid, invalid, pending or unknown (Money rule 9). The vectors give each receipt a `payment` (a test name; receipts with the same one are of one payment) and a `rail_answer`.

**On the swap:** rules C7, C8 and C10 read the rail Module's answers; no rule changes.
