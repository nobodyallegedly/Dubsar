# stand-in: the release kind, waits for its K7 cMIP

> **Not to be used bare.** Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP"
>
> **A stand-in, not a rule.** Kept apart in its own file so it can be swapped when what it waits for lands; never folded into `split-draft-4.md`, which cites it. DubPay's session W6-A, 2 December 2026: a proposal, DubPay's. CC BY 4.0. Built on Money draft 15, third pass (31cdcbf0) and Agreements draft 26 (bbcdb0a0), drafts, not a frozen core.

**Waits for:** the K7 cMIP of the Statement kind by which a line's holder releases it (O4). Draft 26 §4.3: a Statement's `kind` is "a socket (task K7): the fingerprint of the cMIP that says what a Statement of this kind states"; §6, K7: "What does a Statement of this kind state, and which cMIPs read it?" No such cMIP is written. The plan names the kind in `release_kind`; the vectors write it as the test label **`cmip-release-d4`**.

**What it would state** (DubPay's, INFERRED): that its signer, in their own name (5.6.1(a)), or the agreement its `for` names under a power of that agreement's Terms whose sort is this kind (5.6.1(b)), meets, by its own choice, the obligation on their line in the split the Statement names in `relies_on`: the line counts as met for 5.5.3, whatever has been paid on it; nothing moves, no due changes, no act of Money is made or read. It names the split in a field, never in `content` (5.13.1). A release by anyone else states nothing here (O4: **not valid**). It is a choice, so signed: never computed, never implied by silence.

**What it is not.** Not the refund's waiver (DubPay's session B): that one is a Statement of the refund cMIP's own kind, signed by the contest's signer. Not a counter signature, not a resolve, not an ending: a release dissolves nothing by itself; where every obligation is met, the ending condition (K4) still decides, and the dissolution stands at the later of its acts and the last ground (5.5.3).

**What a verifier answers meanwhile:** where the plan names no `release_kind`, only payment meets a line (O4) [c119]; where it names one, a Statement of that kind is read as O4 says, and the run records this file.
