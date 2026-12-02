# Stand-in: the contest obligation, a part of the body's K1 cMIP, waits for Development's parts

*DubLaw, wave 5, session C, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A stand-in, not part of either cMIP's text; swapped when what it waits for is written. Built on Agreements draft 26 (MOR `d631e713`) and Money draft 15 (MOR `50dc49b6`), drafts, not a frozen core.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly)

**Label:** stand-in: the obligation part BC-9 proposes, carried by the Terms' body (K1). **The rules it waits for:** draft 26, §7, fourth line, "How a cMIP names a part (§6, K1). The form in which a K1 cMIP names a part it gives, and another cMIP the part it reads: Development's"; and §6's "never two cMIPs in one socket". A SHOULD for the body's cMIP, a proposal at the seam with DubPay (DubLaw's `seams.md` B7; DubPay's `seam-dublaw.md` B7, at `d214099`, agreed). TRACED (the rules waited for); the part, INFERRED.

**Its parameter:** `contest_window`, a length on the Terms' clock, in the K1 cMIP's `params` (§7: how a clock's points are written is open; the vectors use plain numbers, `test-identities.md`).

**What it reads**, for one buyer's contest (the kind `buyers-contest-draft-1.md`):

1. Terms that set `contest_window` and state no clock: **invalid** (5.8.6), before the part is asked.
2. Only a contest with standing (BC-2, 5.14.1) is an obligation. Standing **unchecked**: **unchecked**. None: **not shown** as an obligation.
3. A contest that is not valid as a contest of this kind (BC-1, BC-3, BC-4): no obligation is read from it (**not shown**).
4. A decision held naming it: the states after a decision are DubPay's part, cited and not written here: "Decided against the contest: met"; "Decided for it, in whole or part: not met until a receipt to the refund route moves at least the amount decided, or the one owed signs a release"; "Undecided, past `decide_by`: as `on_silence` says, per clock" (DubPay, `seam-dublaw.md` B7, quoted). Here: **unchecked**, naming DubPay's part as not held.
5. **No clock, no window.** Terms that name no clock have no window: an undecided contest with standing is an open obligation **not met**, **as shown**, until a decision or the contest signer's own release; the agreement is then **not dissolved**, "an open obligation is not met" (5.5.3). *Client conformance (SHOULD):* before anyone signs such Terms, a client shows that an undecided contest keeps the agreement open with no end in time.
6. **With a window.** The contest's and the receipt's anchorings to the Terms' clock (5.8.5): either not anchored, **not shown**, per clock, "its place in the window is not shown"; the contest anchored at or after the receipt and no later than the receipt's anchoring plus `contest_window`, and undecided: **not met**, **as shown**, **per clock**, and the agreement **not dissolved** (5.5.3); outside it: **not shown** as an obligation, per clock.

"Met" and "not met" are 5.5.3's words for K1's output; the verifier's own answer that follows is **not dissolved** (§3.6). "Not decided" is an answer of absence, so it is **as shown** (5.5.3, "Answers of absence").

**In the vectors:** the question `obligation`, cases `b-window-inside`, `b-window-outside`, `b-window-no-standing`, `b-no-clock`, `b-window-without-clock`, `b-not-anchored`, `b-decided`; and for the baker's kind, `k-no-obligation` (it opens none).
