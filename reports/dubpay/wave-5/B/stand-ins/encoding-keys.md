# stand-in: the encoding's keys, waits for the encoding

> **Not to be used bare.** Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP"
>
> **A stand-in, not a rule.** Kept apart in its own file so it can be swapped when what it waits for lands; never folded into `split-draft-1.md`, which cites it. DubPay's session W5-B, 30 November 2026: a proposal, DubPay's. CC BY 4.0. Built on Money draft 15 (d0f77ae1) and Agreements draft 26 (6b058a9a), drafts, not a frozen core.

**Waits for:** the encoding (the codemeister), for Money draft 15's acts ("The keys of the three statements and of the payee pointer … the encoding's", draft 15, "Open technical parameters"; draft 14's act types 1 to 5 and their keys "are not carried over") and for draft 26's (encoding 3).

**What stands in their place.** The vectors write every field by its name in draft 15 and draft 26 (`payee`, `amount`, `to`, `serves`, `for`, `under`, `rail`, `proof`, `paid`, `answers`, `closes`, `settled by` written `settled_by`, `terms`, `kind`, `content`, `settlement`, `relies_on`, `previous`), and Envelopes' `refs` by its name. A `type` label (`invoice`, `receipt`, `invoice_end`, `payee_pointer`, `terms`, `statement`, `use_record`) says which act it is. No key, no byte, no hash.

**Test labels, not fingerprints.** Act ids (`S-1`, `I-ana1`, `R-in1` …), identities (`id-ana` …), units (`unit-sat`), rail Modules (`mod-ln`), this cMIP (`cmip-split-d1`) and payments (`pay-in1`, `tx-1:0`) are made-up labels. A real verifier names each by its fingerprint.

**Also the encoding's:** how a split's `content` (its lines, `fee_borne`, `month`) is written; how the plan's parameters are written in the socket.
