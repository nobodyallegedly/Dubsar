# The rails' fees, one page

*DubPay, the Money window of the Dubsar Suite, in its own window, no session, 28 December 2026 (Fable 5.1). Author: Nobody, allegedly. CC BY 4.0. Asked by the Dubsar Suite lead (28 December, 02:41, item 3) for DubLaw's cost-to-move measure (`reports/dublaw/trust/3-trust-scores.md`, §3 and §7, question 4; `docs/plan.md`, wave 0, item 20: "the cost-to-move measure takes the rails' fees from DubPay when its pause lifts"). From the two rail Modules' own texts and their test networks only; nothing was rerun today (every figure is READ from a file, by path, or STATED as a network's default, never COUNTED). Chooses nothing; INFERRED where marked.*

## What the Modules' texts say

- **On chain** (`modules/module-onchain-rail-draft-3.md`, "Costs, stated"): "The payer pays the network's fee from its own change. An amount below what the network relays (330 satoshis for a Taproot output) cannot be paid on this rail." Exact amounts: an overpayment or underpayment is no payment under the Module. A payment counts at N = 6 confirmations, or at the larger number a payee's request names; on a test network "six confirmations there prove only that the test ran". The fee itself the Module does not state: it is the network's market price at the moment of paying, per virtual byte, chosen by the payer's wallet.
- **Lightning** (`modules/module-lightning-rail-draft-3.md`, "Costs, stated"): no fee is stated. The costs it states are exposure (a public node links the identity to its channels and coins), the vault's node, and that keysend and AMP prove nothing. A routing fee, where a route has hops, is paid by the payer to the forwarding nodes and is not in the proof: the invoice's amount is exact in millisatoshis, and the receipt shows what reached the payee, not what the payer spent.
- **Anchoring, for completeness** (`modules/module-bitcoin-clock-draft-3.md`, "Costs, stated"): a batch anchor costs one transaction and at least one 330-satoshi output, shared by every act in the batch; the timestamp clock costs nothing on any network.

## What the test networks do

- **Lightning regtest** (`modules/lightning/regtest/up.sh`, READ): three lnd nodes on btcd regtest; the first opens one channel to each of the other two, 5,000,000 satoshis each; the script sets no fee policy, so lnd's defaults stand (STATED, lnd's documented defaults: a base fee of 1,000 millisatoshis and a rate of 1 part per million per forwarded payment). A payment between the first node and either other is direct and pays no routing fee; a payment between the other two would route through the first and pay its default: 1 satoshi plus one millionth of the amount (INFERRED from the topology; not counted today).
- **On-chain regtest** (`retired/harness/tests/onchain_rail.rs`, READ; retired code, not built or run here): the payer's test transaction pays the exact amount to the tweaked address and returns the rest to its own key less a flat 1,000 satoshis, the fee, with no fee estimation; six blocks are mined by the test. The live on-chain tests under `modules/onchain/tests/` run offline against made headers and pay no fee at all; the custody test (`custody.rs`) models a batch's fee as 1,000 and 1,200 satoshis to show the arithmetic, not a market.

So the test networks say nothing about fees that a measure can use: regtest blocks cost nothing, the Lightning channels are direct, and the one on-chain fee is a constant the test chose.

## For the cost-to-move measure

INFERRED, DubPay's reading of §3 of DubLaw's text ("One real settled sale per unit of G, at the rail's fee"):

1. **On Lightning the rail's fee is near zero** for a ring that controls its own nodes: direct channels between the ring's nodes pay nothing, and a ring routes through nobody. The only cost of a settled sale between two identities the same person holds is the capital locked in a channel, which comes back. The fee bounds nothing.
2. **On chain the rail's fee is a market price** the payer chooses, and a ring batches: one transaction can pay many tweaked addresses, each output a sale, so the fee per sale falls with the ring's size; the floor per sale is the 330-satoshi dust output the Module names, plus the amount itself, which the ring pays to itself. The fee bounds a ring only by the number of outputs it is willing to create, which is cheap.
3. **What does cost a ring** is not the rail but the sale's amount under the Terms it settles, where that amount leaves the ring: a payout to a party outside it (the split's cut to a third party; a service's charge; a referral the ring does not own), or the Money the agreement's rails cannot refund. A measure that wants a cost per unit of G should take it from there, with DubLaw's own remedies in S1 (the per-buyer and per-cluster caps), not from the rail.
4. **What the fee can still do** is date and place a sale: an on-chain sale has a block and a visible amount (the on-chain Module's own stated privacy cost), and a batch of equal amounts in one transaction is a ring's signature on the chain. That is evidence for a reader, not a cost to the ring.

What DubPay would offer DubLaw, if asked: not a fee table (there is none in the Modules to give) but the line that the rail's fee is a client's choice and a market's price, outside the proof, and that the Modules state it so.
