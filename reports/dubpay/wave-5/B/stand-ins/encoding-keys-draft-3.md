# stand-in: the encoding's keys, for draft 3, waits for the encoding

> **Not to be used bare.** Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP"
>
> **A stand-in, not a rule.** Kept apart in its own file so it can be swapped when what it waits for lands; never folded into `split-draft-3.md`, which cites it. DubPay's session W5-B3, 30 November 2026: a proposal, DubPay's. CC BY 4.0. Built on Money draft 15 (d0f77ae1) and Agreements draft 26 (6b058a9a), drafts, not a frozen core.

**Waits for:** the encoding, as `stand-ins/encoding-keys.md` (draft 1's, unchanged) says. This file carries what that one says, for draft 3, with draft 3's label (W9).

**What stands in their place.** Every field is written by its name in Money draft 15, Agreements draft 26 and Envelopes (`refs`, `prev`), `settled by` written `settled_by`. A `type` label (`invoice`, `receipt`, `invoice_end`, `payee_pointer`, `terms`, `statement`, `use_record`, `text`) says which act it is. No key, no byte, no hash. The inner names of `body` (`text`, `cmip`, `params`) are stand-ins for the encoding's (`stand-ins/words.md`).

**Test labels, not fingerprints.** Act ids, identities, units, rail Modules, payments, and this cMIP, **`cmip-split-d3`** (draft 1's was `cmip-split-d1`, draft 2's `cmip-split-d2`), are made-up labels. A real verifier names each by its fingerprint.

**Also the encoding's:** how a split's `content` (its lines, `fee_borne`, `month`) is written; how the plan's parameters are written in the socket.
