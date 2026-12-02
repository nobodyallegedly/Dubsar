# stand-in: the encoding's keys, for draft 4, waits for the encoding

> **Not to be used bare.** Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP"
>
> **A stand-in, not a rule.** Kept apart in its own file so it can be swapped when what it waits for lands; never folded into `split-draft-4.md`, which cites it. DubPay's session W6-A, 2 December 2026: a proposal, DubPay's. CC BY 4.0. Built on Money draft 15, third pass (31cdcbf0) and Agreements draft 26 (bbcdb0a0), drafts, not a frozen core.

**Waits for:** the encoding, as `stand-ins/encoding-keys.md` (draft 1's, unchanged) says. This file carries what that one and draft 3's say, for draft 4, with draft 4's labels.

**What stands in their place.** Every field is written by its name in Money draft 15 (third pass), Agreements draft 26 (P18) and Envelopes (`refs`, `prev`), `settled by` written `settled_by`. A `type` label (`invoice`, `receipt`, `invoice_end`, `payee_pointer`, `terms`, `statement`, `use_record`, `text`) says which act it is. No key, no byte, no hash. The inner names of `body` (`text`, `cmip`, `params`) are stand-ins for the encoding's (`stand-ins/words.md`). A power is written `{ sort, cmip }` in `powers`; a sort that names another layer's act type is written as the pair `[specification, type]`, with `spec-money` standing for Money's specification by its Text act id (`stand-ins/power-for-money-acts.md`). An act made for an agreement carries `for` alone: `under` is no longer given (draft 26, §1).

**Test labels, not fingerprints.** Act ids, identities, units, rail Modules, payments, the K3 cMIPs in the powers' sockets (`cmip-k3-svc`, `cmip-k3-ptr`, `cmip-k3-inv`, `cmip-k3-end`, `cmip-k3-rel`), the release kind (**`cmip-release-d4`**, `stand-ins/release-kind.md`) and this cMIP, **`cmip-split-d4`** (draft 1's was `cmip-split-d1`, draft 2's `cmip-split-d2`, draft 3's `cmip-split-d3`), are made-up labels. A real verifier names each by its fingerprint.

**Also the encoding's:** how a split's `content` (its lines, `fee_borne`, `month`) is written; how the plan's parameters are written in the socket; the pair's bytes (encoding 3, E14, listed there).
