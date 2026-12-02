# stand-in: a power whose sort names a Money act type, waits for encoding 3 (E14) and a K3 cMIP of that sort

> **Not to be used bare.** Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP"
>
> **A stand-in, not a rule.** Kept apart in its own file so it can be swapped when what it waits for lands; never folded into `split-draft-4.md`, which cites it. DubPay's session W6-A, 2 December 2026: a proposal, DubPay's. CC BY 4.0. Built on Money draft 15, third pass (31cdcbf0) and Agreements draft 26 (bbcdb0a0), drafts, not a frozen core.

**Answers F3, and replaces `stand-ins/k3-on-money-acts.md` for draft 4.** Agreements' pass P18 (draft 26 at bbcdb0a0, §3.2 **Power**, §4.1, §4.2 `powers`, 5.1.2, 5.6.1(b), 5.8.2, K3): a power's sort may be "an act type of another layer, named as a pair: that layer's specification, by its Text act id, and the act type"; such a power "is for every act of that type made for this agreement"; K3 accepts "the act asked about (a Statement of that kind, or an act of that type, made for the agreement)". So K3 may be asked of a payee pointer, an invoice, a receipt or an invoice end made for an agreement, and draft 3's F3 ("K3 cannot be asked of a Money act") is answered. *TRACED.*

**Waits for:** (1) the pair's bytes: "The pair's bytes are the codemeister's (encoding 3, E14, listed)" (the companion, "For the Dubsar Suite (P18)"); (2) a K3 cMIP for a power of that sort: none is written; the companion's scenario 8.41 runs on "a test cMIP" whose rule is sketched (valid where the act is of that type, its `for` the root, its signer signed the assent the invoice serves, the amount equal to the Terms'); (3) 5.1.2's fallback ("x signs by every one of its signers") for an act of another layer: "Listed, not written" (the companion, the same section).

**What stands in its place.** In the vectors, every Terms act carries `powers`; a power for a Money act type is written `{ "sort": ["spec-money", type], "cmip": label }`, `spec-money` a test label for Money's specification by its Text act id, `type` one of `payee_pointer`, `invoice`, `receipt`, `invoice_end`, and `cmip` a test label for the K3 cMIP in its socket. The power's presence is read from the Terms act held; the K3 cMIP's answer is given in `given.k3`, plain (no longer wrapped as a stand-in), since the power is now the grammar's own. The run records this file wherever it reads a power of such a sort.

**What Split, draft 4, reads of it:** S3 (the agreement's own pointer, sort `payee_pointer`; the companion's 8.44), S12 (a payout invoice to a payee that is an agreement, sort `invoice`; 8.41), S14 through Money's rule 14 (an invoice end made for a payee agreement, sort `invoice_end`). Never S15: who paid is not read, and a receipt's power is not asked.

**What a verifier answers meanwhile** (the text, S3 and S12): where the Terms acted for are not held, or give no power of that sort (the fallback being listed and not written), or the power's cMIP is not held: **unchecked**, naming the rule and 5.1.2, never a yes [c98, c130, c131, c134]. This stand-in lets the vectors show what the rules do once such a cMIP is written; it does not say K3 would answer valid.

**How many cases rest on it:** COUNTED by the checker, printed as "by file".
