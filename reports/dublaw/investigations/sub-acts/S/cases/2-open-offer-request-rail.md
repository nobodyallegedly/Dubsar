# Case 2: the open offer on a request rail (should work, in part)

*DubLaw, session S, 1 December 2026. Author: Nobody, allegedly. A sketch in the notation (`../notation.md`, commit d613f31), never a cMIP, never a rule. TRACED, INFERRED.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on drafts, not a frozen core. Test identities only; regtest or signet only.

**In plain words.** The same offer as case 1, but the rail is one where the payee must ask before being paid (a request rail, such as Lightning). The sub-act still writes Ana's "pay this" in MOR with no one signing. It cannot write the rail's own request: Ana's node must do that, from a secret only it holds.

## The acts, and who signs each

As case 1 (X, T, A, S, R, E), same fields, same name: S = `tagged_hash("MOR/sub-act", [id(A), 0])`. One thing more, **outside MOR**:

| Act | Made by | What it is |
|---|---|---|
| Q, the rail's request | Ana's node, with the node's key | the rail's own payment request (for Lightning, an invoice of the rail); not a MOR act, not signed by Ana's MOR identity |

Money draft 15 names the place for tying Q to S: "A payment commitment, one hash over the payee, the amount, the invoice answered and the entry paid, carried on the rail (for Lightning, as the invoice's description hash, signed by the payee's node), is one such way" (open technical parameters, TRACED). Since S's name is computable from A alone (notation §3), Ana's node can compute the commitment over S without any MOR act being signed for this taker (INFERRED).

**The header line shown before signing:** block 2 as in case 1. Q has no line: the header translates MOR's bytes only (header draft 2, "The test for a line", TRACED).

## What the sub-act can and cannot do here

- **Can:** give the MOR invoice with no MOR signer per taker; give it a name the node can bind on the rail; keep the price said once (5.9.2).
- **Cannot:** make Q. A rail's request carries what the payee's node alone can make (on Lightning, a payment hash whose secret the node holds, and the node's signature). "A secret cannot be computed from public bytes" (the lead's note, morning, on Envelopes; TRACED to the note, applied here INFERRED). No cMIP computes Q; no sub-act can.

So on a request rail the sub-act removes **Ana as a MOR signer** per taker, not **Ana's node** as a machine that must answer. This is the narrower signer DubPay's report found missing (the lead's note: "a signer narrower than the seller's whole key"): the node key, which is the rail's, not MOR's (INFERRED).

## What a verifier answers

As case 1 for S. Of Q, nothing: it is the rail's. R's proof is checked by the rail Module's rule (Money rule 9): "valid, invalid, pending or unknown" (TRACED), DubPay's.

## One signature, both acts?

As case 1, for S. Q is a third thing, signed by the node: not covered by Ana's MOR signature and not claimed to be.

## One hop, by the bytes alone?

As case 1. Q is outside MOR and opens nothing in MOR.

## What breaks

1. **Ana's node offline: Ben cannot pay.** No sub-act changes how the rail works: "We cannot change how the rails work" (his words, the ledger, "Invoices and receipts", TRACED).
2. **A node that refuses.** A payment that does not meet the invoice may be refused by the rail and by the Module that speaks for it (the ledger, 29 November, the Arrived at on payments that fall short: refused "before money moves where it can be: by the rail, outside MOR, and by the Module that speaks for it", TRACED): here that refusal needs the node's code to read S, computed: the node must hold T and the cMIP. DubPay's.
3. **Closing S**: as case 1, item 1.
4. As case 1, items 2 to 4.

## What DubPay's side must give (DubPay's)

In Money draft 15's labels: the **Invoice** computed (`payee`, `amount`, `serves`, `to`), and which carried signature stands for rule 7; the **Receipt**'s `answers` holding a sub-act's name; the **Invoice end** and who signs it (rule 14) or whether it is computed (case 4); the **Rail Module**'s kind 0 and what its proof binds (Development field 13: payee, purpose, previous hop); the payment commitment.

## The cost, by his measure

| | Push rail (case 1) | Request rail (here) |
|---|---|---|
| Acts and signers, Ben | A; R | A; R |
| Acts and signers, Ana (MOR) | none per taker | none per taker |
| Outside MOR, per taker | none | Q, by Ana's node |
| Said twice | nothing | nothing in MOR; the amount again in Q, the rail's (the commitment ties them) |
| Online | Ben | Ben and Ana's node (a machine; no MOR key) |
| Closing S | Ana, unless case 4 | the same |
