# S-C5. fallen: no clock; the rail's own record takes its place, and its point is S-U1

*Stand-in of "Custody by the rail's order, draft 3" (`../custody-draft-3.md`, C3(b)), DubPay, wave 1 J, 31 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** fallen. It waited for Development's clock Modules and the anchoring cMIP, so that anchors, points and a clock that reads a rail's proof could be given by hand. Money reads no anchoring: "the rail's proof is what would show it: the rail Module's answer under task 6 (rule 9), and no anchoring (the frame, §3, Order)" (Money, rule 5).

**What takes its place (TRACED for the proof's form; the reading C3(b)'s):** the on-chain rail Module's proof carries the block, `[ index, branch, headers ]`, and "the chain's order is the only clock this Module reads, and only for the depth" (its draft 4, rules O6 and O11); the Lightning rail Module's proof carries no time and no order (its draft 4, rule L11). The payment's place on the chain followed, its block's height, is the rail's point, which the payment cMIP's draft 1 does not hand: S-U1.

**What is left:** nothing of a clock. Whether the rail's point may close the window as C3(b) reads it is S-U2.

## Kept for the record: this file as draft 2 had it

*Unchanged but for its headings' level. The drafts and the rule numbers it names are those of its day (Money draft 15, draft 14, Identity draft 16), not the pin's.*

### S-C5. stand-in: anchors, points and a clock that reads a rail's proof, given by hand, waits for Development and the anchoring cMIP

*Stand-in of "Custody by the owner's clock, draft 1" (`../custody-cmip.md`), DubPay W5-C, 30 November 2026. Built on Money draft 15 (MOR d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: clock answers given by hand, and which clock Module reads a rail's proof as the payment's anchor, waits for Development (the clock Modules' specifications under the anchoring task, Envelopes draft 12) and the anchoring cMIP.

**What it stands for:**

- **Anchors and points.** A clock Module answers whether an act was anchored, and at which point of its clock. The vectors give each anchor and each lock change's point as `{ clock, at }`, a whole number on a named test clock; `held: false` marks an anchor whose clock answer the verifier does not hold (rule C10). Two points are compared only on the same clock (Envelopes, "Anchoring": "anchors on clocks that cannot be compared order nothing").
- **A lock change's point** is when the home receipts its quorum needs are all anchored (Identity rule 28; draft 14's rule 29); a self-hosted identity's, its rotation's own anchor. The vectors give the point, not the receipts.
- **A clock that reads a rail's proof.** Draft 14 gave "the Bitcoin clock Module and the on-chain rail" as an example. Whether a clock Module reads a given rail Module's proof as the payment's anchor would be said in the clock Module's specification; Development draft 12 has no field for it (INFERRED). The vectors' `clocks` table says it by hand (`reads_rail_proof`), and give the block holding a payment as `proof_point`.

**On the swap:** rules C5, C8 and C10 read the clock Modules' answers; no rule changes.
