# stand-in: the release kind, for draft 2, waits for its K7 cMIP

> **Not to be used bare.** Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP"
>
> **A stand-in, not a rule.** Kept apart in its own file so it can be swapped when what it waits for lands; never folded into `party-agreement-payouts-draft-2.md`, which cites it. DubPay's session W6-C, 2 December 2026: a proposal, DubPay's. CC BY 4.0. Built on Agreements draft 26 (bbcdb0a0) and Money draft 15, third pass (31cdcbf0), drafts, not a frozen core. Replaces, for draft 2, the `release-kind` half of draft 1's `stand-ins/kinds.md`; the performed kind there holds.

**Waits for.** The K7 cMIP of the Statement kind named in `release_kind`. Draft 26 §4.3: `kind` is "a socket (task K7): the fingerprint of the cMIP that says what a Statement of this kind states"; §6, K7: "What does a Statement of this kind state, and which cMIPs read it?"; "Acts it relies on are named in a field (§5.13), never in `content` alone". No such cMIP is written. TRACED.

**What it would state** (the spec's item 6, DubPay's; INFERRED): its `content` is closed: `due` (one due of V's parameters, by its id, as draft 1 has it; no act, so no knot) and `direction`, one of the words `payee`, `payer`. Made within V (`terms` V). **Toward the payee**: the held sum of that due is to go to B, at B's pointer; read by PA-R7 in the names `release_by` lists. **Toward the payer**: B gives up the due, and what was held goes back to W; read by PA-R16(b), B's signature alone (5.1.2: under a power of B's Terms whose sort is this kind, or every signer of B, one act each, the same `content`). `settlement` names the receipt where a release says a sum was paid (5.9.1): the receipt returning a held sum to W. **One receipt is named by one release only.** It is a choice, so signed: never computed, never implied by silence (PA-R17). It declares that it is no contest, would not dissolve V, and gives no power (K7's three questions). A release changes no due and no amount.

**What it is not.** Not the split's `cmip-release-d4` (a line's holder releasing a line of a split; the split's `stand-ins/release-kind.md`), nor the refund's waiver (DubPay's session B): three kinds, one shape, each read by its own cMIP. Not an ending.

**What a verifier answers meanwhile.** Where the plan names no `release_kind`, only payment meets a due (PA-R16(a)) and nothing is released (PA-R7); where the verifier lacks the kind's cMIP, PA-R7 answers **unchecked**. In the vectors the kind is the label `release-kind`, held where `given.kinds_held` lists it; the run records this file wherever it reads a release.

**To swap**: when the K7 cMIP is published, name it by fingerprint in `release_kind`; its `content` form follows that cMIP, and PA-R7 and PA-R16(b) read it as it says.
