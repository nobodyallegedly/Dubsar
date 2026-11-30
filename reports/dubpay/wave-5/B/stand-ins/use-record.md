# stand-in: use record, waits for Development

> **Not to be used bare.** Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP"
>
> **A stand-in, not a rule.** Kept apart in its own file so it can be swapped when what it waits for lands; never folded into `split-draft-1.md`, which cites it. DubPay's session W5-B, 30 November 2026: a proposal, DubPay's. CC BY 4.0. Built on Money draft 15 (d0f77ae1) and Agreements draft 26 (6b058a9a), drafts, not a frozen core.

**Waits for:** Development's modules: how a module is named, signs, and records use (v38 step 7.4: "A play-count module reports listening, with its own signed use record"). Taken from DubPay's W4-B (MOR draft PR 469, `play-count-split/stand-ins/use-record.md`), unchanged but for the receipt's listener.

**What it stands for.** One act, signed by the identity the plan's `module` names, for one month on the Terms' clock, listing (listener, creator, number of plays). In the vectors: `{ type: "use_record", signer, month, plays: [[listener, creator, count], …] }`, labels only, no bytes.

**What Split, draft 1, asks of it (S9):** signed by `module`; one per month, two that disagree leaving the split unchecked; named by the split in `relies_on`, so the split is read against it as a knot (draft 26, 5.13.1).

**What changed from wave four.** The listener of a receipt is now the `to` of the invoice the receipt answers (Money draft 15, Invoice), since a receipt carries "nothing more of the payer" (rule 12). The record's listener and the invoice's `to` must name the same identity.

**What Development must say:** how a module is named and signs; what makes one listener one listener; whether a record is public or sealed; how it ties to the month on a clock.
