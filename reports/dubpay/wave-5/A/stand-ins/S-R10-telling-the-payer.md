# S-R10. fallen: telling who the payer of a refund is; the invoice's `payer` says it (Money, rules 11 and 12; the payment cMIP, rule 14)

*Stand-in of "Routing by unit limits", re-read for draft 3 (`../routing-draft-3.md`, R10 and part 9), DubPay, wave 1 H, 30 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** fallen. The signer test of draft 2 is gone with it.

**What answered it (TRACED):** "A verifier MUST read the payer of a payment from the `payer` of the invoice its receipt answers (§2), and from nothing in the receipt or the proof; which receipt is the payer's is told by its signer, or by its `for` where the payer is an agreement (rule 11)" (Money, rule 12). And: "Where the invoice names no `payer`, or the receipt answers none, the payment has no payer in MOR, and no rule of this part that reads the payer applies (rules 11 and 16)" (Money, rule 12). The payment cMIP's rule 14 reads it the same way.

**What it could not do is done:** a stranger who holds a push rail's public proof can still sign a receipt and name a refund route in it, and that route counts for nothing: only the one in the payer's receipt does (Money, rule 16; C54; for the payee's own receipt, C19). With no payer in MOR, no route counts at all (C53).

**The other thing the words could mean, telling the payer something,** is Money's own client conformance and no stand-in: "a client that cannot run the routing cMIP the payee declared MUST say so before paying" (Money, rule 3). Part 9 says what a client shows a payer, and when.

## Kept for the record: this file as draft 2 had it

*Unchanged but for its heading's level. The drafts and the rule numbers it names are those of its day (Money draft 15, Development draft 12), not the pin's.*

### S-R10. stand-in: telling "the payer" of a refund route, waits for Money (rule 16)

*Stand-in of "Routing by unit limits, draft 2" (`../routing-draft-2.md`), DubPay W5-A2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: a receipt is taken as brought in by the payer where its signer is not the owner of the entry its `paid` names; waits for Money's answer on how rule 16 tells the payer.

**What it stands for:** Money draft 15, rule 16 counts a refund route only "in a receipt the payer brings in". Rule 11: a receipt is signed by "the payee that received, or the payer that paid", "on equal footing". Rule 12, stated cost: "anyone holding a push rail's public proof can bring it in as a receipt; where it names no payer, it names nobody." The bytes show who signed a receipt, not that the signer paid.

**How it is run here:** R10 takes the signer as the payer where the signer is not the identity owning the entry `paid` names; the refund route then goes to the signer's chain. Cases C17 to C20 and C33.

**What it cannot do (INFERRED):** on a push rail whose proof names no payer, a stranger holding the proof can sign such a receipt and name their own refund route; this cMIP cannot tell them from the payer. It bounds the harm per payment by the signer's own limit (R10) and the client shows who signed (part 9, line d). It decides no one's obligation.

**On the swap:** where Money says how the payer is told (a proof that binds the payer, or a field naming the payer's act), R10 reads that instead of the signer test.
