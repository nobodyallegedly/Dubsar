# S-R10. stand-in: telling "the payer" of a refund route, waits for Money (rule 16)

*Stand-in of "Routing by unit limits, draft 2" (`../routing-draft-2.md`), DubPay W5-A2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: a receipt is taken as brought in by the payer where its signer is not the owner of the entry its `paid` names; waits for Money's answer on how rule 16 tells the payer.

**What it stands for:** Money draft 15, rule 16 counts a refund route only "in a receipt the payer brings in". Rule 11: a receipt is signed by "the payee that received, or the payer that paid", "on equal footing". Rule 12, stated cost: "anyone holding a push rail's public proof can bring it in as a receipt; where it names no payer, it names nobody." The bytes show who signed a receipt, not that the signer paid.

**How it is run here:** R10 takes the signer as the payer where the signer is not the identity owning the entry `paid` names; the refund route then goes to the signer's chain. Cases C17 to C20 and C33.

**What it cannot do (INFERRED):** on a push rail whose proof names no payer, a stranger holding the proof can sign such a receipt and name their own refund route; this cMIP cannot tell them from the payer. It bounds the harm per payment by the signer's own limit (R10) and the client shows who signed (part 9, line d). It decides no one's obligation.

**On the swap:** where Money says how the payer is told (a proof that binds the payer, or a field naming the payer's act), R10 reads that instead of the signer test.
