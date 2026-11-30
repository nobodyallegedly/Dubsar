# stand-in: a receipt's anchoring, waits for the MOR lead (M7)

> **Not to be used bare.** Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP"
>
> **A stand-in, not a rule.** Kept apart in its own file so it can be swapped when what it waits for lands; never folded into `split-draft-3.md`, which cites it. DubPay's session W5-B3, 30 November 2026: a proposal, DubPay's. CC BY 4.0. Built on Money draft 15 (d0f77ae1) and Agreements draft 26 (6b058a9a), drafts, not a frozen core.

**Waits for:** how a Money act is anchored to an agreement's clock. Draft 26: "An act that names a clock is anchored to it" (§3.4, 5.8.5), and an act's place against a time "is shown only by its own anchoring to the clock"; §7 leaves open "How an act is anchored to a clock". Money draft 15's receipt has no field that names a clock (`rail`, `proof`, `amount`, `paid`, `answers`, `refund route`, `for`, `under`), and a Money act with a field the tables do not give "is not a Money act". *TRACED.* So whether a receipt can be anchored to an agreement's clock at all is not said.

**What stands in its place.** In the vectors, `given.anchors` gives a receipt's month on the clock the Terms name, written `{ answer, "stand-in": "receipt-anchoring.md" }`. A receipt with none is **unchecked** (S9(a), c76).

**What a verifier answers meanwhile:** if a receipt cannot be anchored, every play-count split is **unchecked**, naming S9 and the clock. This stand-in does not say it can.
