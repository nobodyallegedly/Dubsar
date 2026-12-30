# Module: Lightning rail, draft 4

## In plain words

On Lightning the payee's node issues an invoice: a short signed text saying how much to pay and carrying the fingerprint, the payment hash, of a secret the node keeps. Paying the invoice reveals the secret, the preimage, to the payer. The signed invoice with its preimage is the proof that it was paid, and anyone holding both can check it with no node of their own: the signature says which node issued it, the preimage says it was settled.

Two things tie that proof to MOR. The payee's own payee pointer, or the vault in its identity chain, names the node, so an invoice signed by any other node is not a payment to the payee. And the invoice's description hash is the payment commitment of the payment cMIP, one hash over who is paid, how much, for which invoice and into which entry, so the node has signed exactly what the receipt will say. A payer cannot forge the node's signature; a payee cannot take back the preimage once paid. What the proof never says is who paid: that is read from the invoice the receipt answers, never from the rail.

Draft 3 of this Module was written in October under the old payment cMIP and the old core. Draft 4 is the same rail rewritten under the payment cMIP's draft 1 and the MIR's rewrite: the same invoice, the same `h`, the same preimage, with the commitment now Money's four items and nothing more, the old claims, salts, purchases, theft windows and anonymous keys gone. It is built on a draft of a draft, and the warnings over Agreements stand over it wherever a receipt on this rail counts in an agreement.

## The title line

Built on the payment cMIP, draft 1 (main dafd075, reports/dubpay/wave-1/payment/payment-cmip-draft-1.md), on the MIR's rewrite at MOR main dcde58a7, sha256 f2360d96…: a draft on a draft, not a frozen core

*DubPay, wave 1 E, 30 December 2026, from DubPay's session prompt of the same day, cut on the Dubsar Suite lead's word of 16:58. Draft 3 (`module-lightning-rail-draft-3.md`, 15 October 2026) is the ground where the cMIP and the lead's answers are silent. Licence: CC BY 4.0 (`LICENSE-DOCS`). Every section is marked TRACED (to the cMIP's draft 1 or to the rewrite, quoted), "DubPay's ground, to check" (the cMIP report's §6, or the Dubsar Suite lead's answers of 30 December, 16:58, to DubPay's eight questions, each labelled "the Dubsar Suite lead's answer, 30 December, to check") or INFERRED (this session's, the other reading in part 22). Nothing here is decided. Stand-ins are one file each, never folded into this text: shared, and named here without being written again, S-P1 (the commitment's bytes and tag), S-P2 (the units' act ids), S-P3 (the Modules' and the cMIP's act ids), under `reports/dubpay/wave-1/payment/stand-ins/`, and S-A2 (the Modules' machine), under `reports/dubpay/wave-1/anchoring/stand-ins/`; this session's, under `reports/dubpay/wave-1/rails/stand-ins/`, S-E3 (testnet's successor). The vectors are `reports/dubpay/wave-1/rails/vectors-draft-1.json`, the checker `tools/dubpay/wave-1/rails/check-draft-1.mjs`, the session's report `reports/dubpay/wave-1/rails/report-draft-1.md`. Formats are written in words and CDDL, never as code (the frame, §3; Development, rules 2 and 5).*

## The warning, first

> **Agreements is not to be used bare.** In the words of Nobody, allegedly: **"This version of agreements is not to be used bare. Big warning needs to be placed on it."** and **"If agreements it’s always a cMIP"**.
>
> This Module is built on the payment cMIP, draft 1 (main `dafd075`), on the MIR's rewrite at MOR main `dcde58a7`, sha256 `f2360d96…`, a draft under his read, not a frozen core: a draft on a draft. Every rule number below is draft 1's or the rewrite's and is re-read at the pin. A receipt on this rail counts in an agreement only through the invoice it answers and the act that invoice serves (Money, rule 13), and there his two lines stand.

## 1. The rail, and its networks

**Rule L1** (TRACED to the cMIP, rule 4(a); the numbering the Bitcoin clock's, rule B2, and draft 3's). The rail is **the Lightning Network**, payments by BOLT 11 invoices over channels of one of Bitcoin's networks. The networks are numbered as the on-chain rail Module, the Bitcoin clock Module and the Bitcoin units Module number them: **0 Bitcoin, 1 testnet, 2 signet, 3 regtest**. An address names its network by that number (part 4), and an invoice names it by its prefix: `lnbc` is network 0, `lntb` network 1, `lntbs` network 2, `lnbcrt` network 3. An invoice whose network is not the address's is **invalid** (part 7, step 3): a payment on one network is no payment on another. Which test network `lntb` and network 1 name, testnet3 or its successor, is **stand-in S-E3**; nothing in this round touches it. **This round runs on regtest and signet alone**, networks 3 and 2: network 0 is written for the form's sake and no test, draft or session of Dubsar uses it, no real money (the cMIP, rule 4(a): "the main network never in this round").

## 2. Its kind, and what its proof binds

**Rule L2** (TRACED to the cMIP, rule 3, and Money, §2; the fields draft 3's). This Module is **a request rail**: its specification act's **field 11 is 0**. Its proof **binds the payee and the purpose**, not the previous hop: its **field 13 is [0, 1]**. The payment cMIP "reads them from the specification, never from the Module's code" (Money, §2), and where these words and the fields were to disagree, the fields decide (the cMIP, rule 3; Money, §2). In words agreeing with the fields: the proof binds **the payee** through the node key the entry's address or source names, which the payee signed in its payee pointer or in its identity chain, so that an invoice signed by any other node is invalid (part 7, step 4); it binds **the purpose** through the invoice's description hash, which is the payment commitment and names the invoice answered (part 8), "a proof that binds the purpose binds the invoice answered" (Money, §2); it binds nothing of a previous hop, this Module reading no route. "A request rail Module whose field 13 lacks the payee or the purpose is no specification" (Money, §2); this one lacks neither.

## 3. The units

**Rule L3** (TRACED to the cMIP, rule 4(c), and Money, §2; the units' act ids stand-in S-P2; the reading on millisatoshi INFERRED). This Module carries **one unit per network**, each the act id of a unit specification of Development's kind 2 (`modules/units-bitcoin-draft-1.md`): the satoshi of Bitcoin for network 0, and the satoshi of testnet, of signet and of regtest for networks 1, 2 and 3, "worth nothing, never a satoshi". Until their specification acts are signed the act ids are S-P2's test names, `unit-sat-signet` and `unit-sat-regtest` for the two networks of this round. **An amount's value counts whole satoshis** of the address's network: the amount handed to this Module's rule is `[ unit, value ]` (Money, §2), its unit the act id of the network's unit, its value whole satoshis. An amount whose unit is not the unit of the address's network is **invalid** (part 7, step 3): a signet address paid in regtest satoshis, or an amount in any other unit, is no payment on this entry. Where `paid` names a vault entry, the receipt's unit is the entry's (the cMIP, rule 10; "Yes. Sorry, forgot I’d skipped that", Nobody, allegedly, 30 December, item 10 of Money's twenty, as the cMIP's text quotes it): this Module states the unit it read from the address's network, and the cMIP compares.

**The invoice's amount is in millisatoshi**, a thousandth of a satoshi, as BOLT 11 carries it: the invoice MUST carry an amount equal to the value **times 1,000 millisatoshis**, and an invoice whose amount is not that is **invalid** (part 7, step 6). **A fraction of a satoshi is no MOR payment** on this Module. INFERRED, why a millisatoshi unit is a reading this Module does not take (S-P2's item 2 raised it): a unit is one act id and "two amounts are in one unit only where they name the same act id" (Money, §2), so a Lightning entry in millisatoshi and an on-chain entry in satoshi of one vault would be two units no rule converts between (the cMIP, rule 11), and an invoice's unit would be a choice at every payment; and a millisatoshi is a channel's bookkeeping, not a coin the chain can hold, so a payment counted in it could never be settled on the chain the channel closes to. One unit per network, whole satoshis, as draft 3 and the units Module have it. The other reading is in part 22.

## 4. The address form

**Rule L4** (TRACED to the cMIP, rule 4(d), and Money, §3, `rail`; the CDDL draft 3's, re-read). A `rail`'s `address` on this Module is, encoded in deterministic CBOR (the frame, §3, Encoding):

```cddl
ln-address = [
  network: uint,          ; 0 Bitcoin, 1 testnet, 2 signet, 3 regtest (rule L1)
  node: bstr .size 33,    ; the compressed secp256k1 public key of the node that issues the payee's invoices
  ? endpoint: tstr        ; where the payee's side answers invoice requests: a hint, never load-bearing
]
```

It is "what a payer needs in order to pay to the payee on that rail" (Money, §3): the network, and the node whose signed invoices count. The `endpoint` is **a hint** (the frame, §3, Hint): it is "never checked, and MUST NOT be used for any validity decision"; this Module's rule reads nothing from it, and an address with or without one is the same entry to the rule. In every text and vector of Dubsar an endpoint is a plain test name, never a host, a port or a URL. Bytes that are not an `ln-address` are no address of this Module, and a proof checked against them is **invalid** (part 7, step 1).

## 5. The source form, and a fresh address

**Rule L5** (TRACED to the cMIP, rule 4(e), Money, §3, `vault-entry`, and Money, §5, task 6; the form draft 3's; the stated cost this Module's as Money asks it). A `vault-entry`'s `source` on this Module is **the same bytes as the address**, an `ln-address` whose `node` is the vault's node: "what the rail Module needs to obtain a fresh receiving address for each payment ... the key of a node that issues one" (Money, §3). **A fresh receiving address** is an invoice issued by the node the address or source names, with **a payment hash never used before** (Money, §5: "Each rail Module defines how a fresh receiving address is obtained from a vault entry's source"). Nothing is derived offline: the payer's side asks the payee's side for an invoice for this payment and checks it against the node key the payee signed; the way it is asked does not matter, since the invoice proves itself (part 7). The commitment the invoice carries is the cMIP's four items (part 8), and the freshness is this Module's, in the payment hash the node draws: "freshness is the Module's, in its proof form, never in the commitment" (the Dubsar Suite lead's answer, 30 December, to check, DubPay's question 2); on this rail no nonce is needed beside it.

**What a published source reveals** (Money, §3, stated cost, "a source published in a chain act is readable by all, and what it reveals of the payee's receipts on that rail is the rail Module's to state"): it reveals **the vault's node**, for good, in an act only the chain key changes; through the node's own gossip, where the node is announced, its channels and the coins behind them, and its network address where it publishes one; and every identity that names the same node is linked to it. It reveals **no receipt**: a payment hash is the node's own random secret, an invoice reveals no earlier payment, and no payment on Lightning can be recomputed from the node key. *Stated cost*, as Money asks it. The vault's node should be another node than the flow's: a vault is only as safe as the key of the node it names (part 17).

## 6. The proof form

**Rule L6** (TRACED to the cMIP, rules 4(f) and 7, and Money, §3, type 2, field 1; the CDDL draft 3's). A receipt's field 1 on this Module is the deterministic CBOR of

```cddl
ln-proof = [
  invoice: tstr,              ; a BOLT 11 invoice, lower case, as the payee's node issued it
  ? preimage: bstr .size 32   ; the preimage of its payment hash; absent while the payment is not settled
]
```

as one byte string (the cMIP, rule 7: "the deterministic CBOR of the Module's proof form, as one byte string"). **Before the payment is made** the proof is the invoice alone: a payer's wallet holds it from the moment it asked, and a proof without a preimage is **pending** (part 11). Bytes that do not decode as an `ln-proof` are **invalid**, "not in the proof form" (part 7, step 1); this Module decodes its own form, and the cMIP decodes nothing (the cMIP, rule 7). **A keysend or AMP payment**, whose preimage the payer chose, has no invoice of the payee's node: nothing of it is in this form, a proof made of it is invalid, and it is **no MOR payment** on this Module, since a payer holds its "proof" without paying.

## 7. How its rule checks a proof

**Rule L7** (TRACED to the cMIP, rules 4(g) and 9, and Money, rules 9 and 10; the steps draft 3's, re-read). **What it reads**: the proof (part 6); the bytes of the entry, an `ln-address` as address or as source (parts 4 and 5); the amount, `[ unit, value ]` (part 3); and the payment commitment the verifier recomputed from the receipt and hands it (the cMIP, rule 5). **What the client hands it of the rail: nothing.** The invoice and the preimage prove themselves: the invoice's signature recovers the node that issued it, and the preimage's hash is the payment hash. **What it trusts**: the node's signature and the preimage, **and no party** (Money, rule 10): a reader needs no node, no channel and no service to run this rule, and "anyone holding the proof can run the same rule" (Money, rule 9). Given those, the rule answers in this order and stops at the first step that answers:

1. **Invalid** if the entry's bytes are not an `ln-address` (rule L4), or the proof's bytes are not an `ln-proof` (rule L6): "not in the proof form".
2. **Invalid** if the invoice is not a valid BOLT 11 invoice: its bech32 checksum; its prefix one of `lnbc`, `lntb`, `lntbs`, `lnbcrt`; an amount present; exactly one payment hash; and its signature, from which the signing node's key is recovered, which must equal the invoice's `n` field where it carries one.
3. **Invalid** if the invoice's network, by its prefix, is not the address's (rule L1), or the amount's unit is not the unit of the address's network (rule L3).
4. **Invalid** if the key that signed the invoice is not the address's `node` (rule L2): a payment to another node is no payment to this entry.
5. **Invalid** if the invoice carries a plain description `d`, carries no description hash `h`, or its `h` is not the commitment handed (rule L8): the proof carries another commitment than the receipt says, and "the proof decides" (the cMIP, rule 6).
6. **Invalid** if the invoice's amount in millisatoshi is not the value times 1,000 (rule L3).
7. **Unknown** if the invoice requires a feature, an even feature bit set, other than var_onion_optin (8), payment_secret (14), basic_mpp (16) and option_payment_metadata (48): this Module cannot say what the feature changed of the payment, and says so with its word rather than guess (INFERRED, draft 3's list kept; part 22).
8. **Pending** if the proof carries no preimage: the payment is not shown settled (rule L11).
9. **Invalid** if the SHA-256 of the preimage is not the invoice's payment hash.
10. **Valid** otherwise, with the answer of part 10. No trusted party is relied on.

The invoice's expiry is never read: the core has no clock (rule L11). "Not in the proof form" and every other reason is given with the word, as the ground the cMIP carries into the frame's answers (the cMIP, rule 9; Money, rule 9).

## 8. Where the commitment rides

**Rule L8** (TRACED to the cMIP, rules 5 and 6; the carrier draft 3's and DubPay's ground, to check, the cMIP report's §6). The payment commitment rides in **BOLT 11's description hash, field `h`**: the payee's node sets `h` to the commitment, the cMIP's tagged hash over "payee, amount, answers or null, paid" (the cMIP, rule 5; its bytes and tag stand-in S-P1), and sets no plain description `d`. The commitment is over Money's four items and nothing more, the rail not among them (the Dubsar Suite lead's answer, 30 December, to check, DubPay's question 1), and this Module adds nothing to it: "No need for more bytes if less can do. Agreed with your lean" (Nobody, allegedly, 30 December, item 13 of Money's twenty, as the cMIP's text quotes it). So the node has signed, in the invoice, exactly what the receipt will say, and **the proof binds the payee and the purpose** (rule L2): a proof whose `h` is not the commitment the verifier recomputed from the receipt and handed is **invalid** (part 7, step 5), which is what the cMIP's rule 6 asks of a Module whose field 13 holds 0 and 1, "its rule refuses a proof whose carried commitment is not the one it is handed". A plain description `d` is refused even where its hash would equal the commitment: the invoice MUST carry `h`, so that the route and the payer's node see 32 bytes that say nothing, and so that one form is read. Draft 3 read `h` as the hash of a longer commitment with a salt and a purchase in it; those left (part 21).

## 9. Which payment a proof is

**Rule L9** (TRACED to the cMIP, rule 4(i), and Money, rule 11, "the rail Module says which payment a proof is"; draft 3's reading). **The payment hash**, once the proof carries its preimage: one payment hash is settled once on the network, so two proofs with one payment hash, another encoding of the invoice, an invoice the node issued again for the same hash, are **one payment**, counted once (the cMIP, rule 12). **A proof without a preimage shows no payment**: it names a payment hash and no payment yet, and this Module gives no identity of a payment for it. Two invoices with two payment hashes are two payments, whatever their `h`.

## 10. What its answer states

**Rule L10** (TRACED to the cMIP, rules 4(j) and 9, and Money, rule 9; the shape DubPay's ground, to check, the cMIP report's §6 and the Dubsar Suite lead's answer, 30 December, to check, DubPay's question 3). This Module's answer is, in its own words and never the frame's (the frame, §5): **its word**, one of **valid**, **invalid**, **pending** and **unknown** (Money, §2), with the reason of the step that gave it; **its fingerprint**, the act id of this specification act (stand-in S-P3; `mod-lightning-rail-draft-4` stands for it in the vectors); **the trusted party**, which on this rail is **none**, "no party"; **the amount moved**, `[ unit, value ]`, the unit the act id of the address's network's unit and the value the invoice's millisatoshis divided by 1,000, whole; **the entry reached**, as the address or source bytes it matched the invoice's node to, the `ln-address` handed, and never a position, which the cMIP names (the cMIP, rule 10); and **which payment this is**, the payment hash under rule L9. On **invalid** it states no amount, no entry and no payment, the proof showing none; on **pending** it states the amount and the entry and no payment; on **unknown** the same. The cMIP reads the word as Money's rule 9 does, compares the amount with the receipt's field 4 "in value or in unit" ("Agreed. Not valid. This is key. There is an act there is proof, matching them is key", Nobody, allegedly, 30 December, item 11 of Money's twenty, as the cMIP's text quotes it), the entry with the bytes `paid` names, and names this Module as the one that stated the payment: "An answer about the world, a payment made (Money, §2), a record read, MUST report who stated it: the act, the Module or the cMIP it rests on" (the frame, §5). A Module "whose proof shows no amount or no entry is no rail Module" (Money, rule 9); this one shows both.

## 11. The depth, stated as a cost

**Rule L11** (TRACED to the cMIP, rules 4(k) and 9, and Money, rule 9; the line on the clock the cMIP's part 13, item 10). A payment on this rail counts at **a settled preimage**: there is no deeper. **Without a preimage the proof is pending**, and stays pending for as long as none is shown; the cMIP reads pending as unchecked (Money, rule 9), so a receipt written at the moment of paying, with the invoice alone, is unchecked until a receipt with the preimage is held. **The invoice's expiry is never read**: the core has no clock, and this Module reads none; an invoice past its expiry whose preimage is shown is a settled payment, and one whose preimage is not shown is pending whatever its expiry says. *Stated cost*: a payer who holds the preimage and shows no receipt leaves the payee's receipt, written without it, pending for good; the payer is the one who completes the proof, and chooses to. It is the Module's cost and never a rule of the cMIP (the cMIP, rule 4(k)).

## 12. The margin, stated as a cost

**Rule L12** (TRACED to the cMIP, rule 4(l); draft 3's "Open", re-read). **The invoice's amount alone counts.** A Lightning payer may pay more than an invoice asks, up to twice its amount under the network's rules; the proof shows the invoice's amount only, and this Module states that and nothing else: an overpayment is the payer's loss to the proof and no payment of its own. **Routing fees** are paid by the payer to the nodes that forward the payment and are not in the proof: the amount stated is what the invoice asked and the payee's node received, not what the payer spent. The amount is **exact**: an invoice whose millisatoshis are not the value times 1,000 is invalid (part 7, step 6). This rail has **no floor** of the chain's dust kind and **no ceiling** of its own; what a channel can carry is the channel's, outside the proof. *Stated cost*.

## 13. The refund route

**Rule L13** (TRACED to the cMIP, rules 4(m) and 15, and Money, rule 16). A refund route is a `rail` (Money, §3, type 2, field 13), so on this Module its address is an `ln-address` (part 4) and nothing more: the node that issues the refund's invoices, which is the payer's own, named in the receipt the payer brings in. **A refund is an ordinary payment on this rail** to the route's address: the payer of the receipt refunded stands as payee of the refund (Money, rule 16), its node issues the invoice, and the invoice's `h` is the commitment the cMIP's rule 5 gives for the refund case, over the payer of the receipt refunded as `payee`, the amount, the invoice answered or null, and `[ 2, receipt ]` as `paid`. This Module's rule runs unchanged, the route's address as the entry: an invoice signed by any node but the route's is invalid (part 7, step 4), and a proof whose `h` is not that commitment is invalid (step 5). Whether anything is owed back is never this Module's, nor the cMIP's: it is Agreements' (Money, rule 16), and there his two lines stand.

## 14. What the rail reveals

TRACED to the cMIP, rule 4(n), Money, rule 12, and draft 3's "Costs, stated", re-said under the pin; each a *stated cost*.

- **Of the payee**: a public node. Naming the node in a payee pointer or a vault links the MOR identity to it publicly, for good in a vault: its channels and the coins behind them are visible where the node is announced, its network address may be, and identities that share a node are linked by it; it is a visible target. A hosted node, or a hosted side that answers invoice requests, learns every commitment and holds the node's key: it can issue invoices in the payee's name and it receives what they are paid. Mitigations are the payee's choice: an unannounced node, one node per identity, Tor; none is this Module's.
- **Of the payer**: its node is seen by the first hop it pays through; the payee's node sees the hop before it and the moment the payment arrives, and nothing else of the route; a payer that holds a channel with the payee's node is known to it. The amount is seen by every node on the route.
- **Of the purpose**: an amount in the clear, at the payee's node and along the route, that is exactly a published price names what was bought, from the rail alone; `h` reveals nothing to the route, being 32 bytes that say nothing without the receipt. An open book that shows a payment shows its amount and never a giver (DubWeb's principle 10: "The person who paid is never shown").
- **The payer's identifying data** (Money, rule 12: "Where a rail's proof cannot be checked without data that identifies the payer, that is a stated cost in the rail Module's specification, and the signer MAY make the receipt a private act, sealed to its recipients"). A proof on this rail is the invoice and the preimage, both the payee's node's: it **carries nothing of the payer**, no coins, no node, no route, and it names no MOR identity (Money, rule 12, "a rail's proof names no MOR identity"). This Module's proof can be checked without data that identifies the payer, and no cost of that kind arises here; a signer that seals its receipt does so for the receipt's own sake, not for the proof's. The other rail's Module states the opposite of its own proof.

## 15. Fields 5 and 6

TRACED to the cMIP, rule 4(o); Development, §3, fields 5 and 6, and Development, rule 18. This Module's specification act is of kind 1 (Development, §3, Kinds). Its **field 5** names **the payment cMIP, draft 1**, by the act id of that cMIP's specification act, which does not exist yet: stand-in S-P3 writes `cmip-payment-draft-1` as the test name standing for it, and so does this text; a verifier reads this Module's answer "only under that cMIP's rules, in the Module's own words, kept apart from the frame's" (Development, rule 9). Its **field 6**, the rule of part 7 published as a verification rule, names the rule's bytes by their work hash and the machine they run on (Development, rule 18): the machine is the anchoring cMIP's **stand-in S-A2**, named here and never filled; this draft's specification act carries no field 6, the words of this text are the rule, and a client adopts them by reading them (Development, rule 11). Field 0 is 1; field 9 the Text act of these words; field 11 is 0 and field 13 is [0, 1] (part 2); no field 2, a Module filling no task of its own; no field 3, this Module defining no act type (Development, rule 16). Its own act id, by which a receipt's field 0 names it, is S-P3's: `mod-lightning-rail-draft-4` stands for it in the vectors.

## 16. What it proves, and what it does not

**Rule L14** (TRACED to Money, rules 11 and 12, and the frame, §6; draft 3's "What a verifier ties together", re-read; the lines INFERRED where they are this Module's). A valid proof **proves** this and no more: that the node the entry names issued an invoice committing to exactly what the receipt says, and that the invoice's payment hash was settled, since its preimage is shown. It proves **nothing of who paid**: "a rail's proof names no MOR identity", and "A verifier MUST read the payer of a payment from the `payer` of the invoice its receipt answers (§2), and from nothing in the receipt or the proof" (Money, rule 12). So **a receipt names no payer**, and the question "who paid?" is never this Module's answer; asked it, this Module answers nothing, and the cMIP reads the invoice (the cMIP, rule 14).

- **"X paid me", read again.** Draft 3 said a payee's receipt naming a payer "proves only what the payee says". Under the pin a receipt names no payer at all: a payee whose node issued the invoice holds the preimage from the start, so **the payee alone can produce a valid proof** for a payment nobody made, and its receipt shows that its own node says the invoice was settled, the amount and the entry, and that the receipt answers an invoice naming a payer. What that is worth is Money's and Agreements': the receipt is the payee's (Money, rule 11), it discharges nothing of itself (Money, rule 15, "A receipt never settles an invoice alone"), and whether what the invoice serves is met is the body's cMIP's (task 18), where his two lines stand. "A record of status or of money counts only with something the one it benefits could not have produced alone" (the frame, §6): the one a payment benefits is the payer, and **the payer alone cannot produce a valid proof**, since the invoice must be signed by the node the payee's pointer or vault names and the preimage is learned only by paying it. A payee that writes receipts for payments never made pays itself and no one else.
- **A node on the route** learns the preimage as the payment settles and holds the invoice if the payer shared it; it can bring the proof in as a receipt of its own. Such a receipt is a third party's: "a third party's receipt shows that money arrived and decides nothing" (the Dubsar Suite lead's answer, 30 December, to check, DubPay's question 4); it is not the payer's, since the payer's receipt is signed by the identity the invoice names in `payer` (Money, rule 11), and no refund route in it counts (Money, rule 16).
- **A thief with the node's key** issues invoices the payee's pointer or vault vouches for and receives what they are paid: the binding of node to identity is only as strong as the key of the node it names. The vault's node, named by the chain key, stops a thief holding the MOR signing key, who cannot change it, and not one who takes the node. Which receipt counts after a change of the chain key, for a vault, is task 17's and never this Module's (the cMIP, rule 16).
- **Nothing here** proves that the invoice's amount was the price of anything, that the payer owed it, or that it was paid on time: there is no clock on this rail (part 11), and what a payment answers is the receipt's `answers` and the invoice's `serves`, "two knots and no cMIP's answer" (Money, rule 13).

## 17. Costs, stated

Each a *stated cost*; the ones Money requires of a rail Module are named as such.

- **A public node exposes its owner** (part 14; Money, §3, the source's reveal, required): the node, its channels, its coins, its address where it publishes one, and every identity sharing it.
- **The payer's identifying data** (part 14; Money, rule 12, required): none in the proof on this rail; the cost does not arise.
- **Pending with no clock** (part 11; the cMIP, rule 4(k)): a proof without its preimage is pending for good unless the payer shows it; the expiry is never read.
- **Fees and exact amounts** (part 12; the cMIP, rule 4(l)): routing fees are the payer's and outside the proof; an overpayment is lost to the proof; an invoice for a fraction of a satoshi, or for an amount that is not the value times 1,000, is no MOR payment.
- **A Lightning vault guards against one thief, not another** (part 16): it stops a thief holding the MOR signing key and not one who takes the node, which must stay online to issue invoices.
- **The payee alone can produce a valid proof** (part 16): a payee's receipt on this rail is its own node's word that the invoice was settled.
- **Keysend and AMP prove nothing** (part 6) and are no MOR payment here.
- **An unknown feature bit answers unknown** (part 7, step 7): a payment under a feature this Module does not know is unchecked under the cMIP until a Module that knows it is written.
- **Set aside, as draft 3 set them**: a Lightning Address (name@domain), whose invoices a later verifier cannot tie to the payee's node; a BOLT 12 offer, a reusable address that hides the node, which would be a second rail Module under the same cMIP (part 20).

## 18. Client conformance, in one list

*Client conformance*; no verifier can check any of it.

1. **The hand-back, in words.** The wallet that paid hands the client that writes the receipt the invoice and its preimage, over whatever channel the two share: a payment-request field for a proof of payment, a wallet connection's reply carrying the preimage, a file. No standard is named in a rule (the Dubsar Suite lead's answer, 30 December, to check, DubPay's question 5); the standards that carry a preimage back are in DubPay's reading of the wallet's end. "A client MUST NOT hold a wallet's key to obtain a proof, and a wallet MUST NOT hold a MOR signing key to write a receipt: the proof crosses, the keys do not" (the cMIP, rule 7).
2. **The payee's node** sets `h` to the commitment the cMIP's rule 5 gives for the entry paid, never `d`, and the amount to the value times 1,000 millisatoshis exactly (part 8); it signs invoices only for commitments naming an entry of its own payee's pointer or vault.
3. **A payer's wallet** pays the invoice as issued, exactly its amount, and never by keysend or AMP (parts 6 and 12).
4. **A client shows the costs** of part 17 before an owner declares a Lightning rail in a pointer or a vault, as draft 3 asked.
5. **A client displays** this Module's word beside a receipt as the Module's and marked so, with "no party" as what it rests on, in the shape the cMIP's part 9 gives: client conformance, never a line of a header (the Dubsar Suite lead's answer, 30 December, to check, DubPay's question 6).
6. **A payer's wallet writes its receipt** with the preimage once the payment settles; one written at the moment of paying, with the invoice alone, is pending until then (part 11).

## 19. Reference implementation

The crate `mor-lightning` (`modules/lightning/`) is draft 3's, written under the old payment cMIP and the old core: its BOLT 11 decoder stands, and its rule reads the old five-item commitment. It is not this draft's rule, and no line of it is read into this text. The code half of wave 1 rewrites it after the pin, as the report lists; a format is defined in words, never in a Module's code (Development, rule 5), and these words are the whole of the rule until field 6 names a program and its machine (part 15).

## 20. Open

- **The machine** (S-A2), and this Module's rule as a program on it: secp256k1 key recovery and SHA-256.
- **Invoice requests** over an inbox form, with a published shape that states what the payee's side learns; the `endpoint` hint stays a hint.
- **BOLT 12 offers**, whose invoices are signed by keys derived per offer: a second rail Module under the same cMIP, never this one.
- **A node that issues an invoice again for one payment hash**: one payment under rule L9; whether the cMIP wants the two invoices told apart is its draft 2's, and a finding in the report.

## 21. What left the text since draft 3, by name

One line each, so that no older word is read into this text.

- **Claims.** A claim is now the payer's receipt, signed by the identity the invoice names in `payer` (Money, rule 11; the cMIP, rule 14).
- **The purchase's claim and the salt in the commitment.** The commitment is Money's four items under the cMIP's rule 5, no salt, no purchase; on this rail the payment hash is the freshness, and no nonce is needed (part 5).
- **The old cMIP's items** (the payment cMIP drafts 2 and 3, "item 3", "item 6", W4). Now the cMIP's rules by number: rule 5 the commitment, rule 6 where it rides, rule 7 the proof in field 1, rule 9 the four words, rule 12 one payment, rule 15 the refund.
- **The theft window and Money rule 15 of the old core.** Custody is task 17's (Money, rule 5; the cMIP, rule 16), not this Module's; what a thief with the node key can do is a cost (part 17).
- **The anonymous payer's bare key (F113).** The payer is the invoice's `payer` and nothing in the proof (Money, rule 12); a payment answering no invoice, or an invoice naming none, has no payer in MOR.
- **Money rule 10a and the refund to a committed key.** A refund route is a `rail` in the payer's receipt (Money, rule 16; part 13).
- **"The same payment" by F200.** Kept as rule L9, the payment hash, without the finding's number.
- **Split services, their grants, tiers, lanes and pooled anything.** None is in the rewrite or the cMIP.
- **"Freeze scenarios"** as the old payment cMIP's. The vectors and the checker take their place (the report).
- **Every Money, Agreements and Development number of the older drafts** (Money draft 8's rule 11, Development draft 10's Q4 to Q6, F117, F128, F301, F326, F328), none of which is cited anywhere in this text; F-numbers are kept in this part alone.
- **The reference implementation as the rule.** The words are the rule until field 6 names a program (part 15; Development, rule 5).

## 22. The other readings, for every INFERRED line

1. **One unit per network, whole satoshis** (rule L3). Other reading: a millisatoshi unit per network beside the satoshi, so that an invoice for a fraction of a satoshi is a MOR payment. Refused here: it makes two units of one coin that no rule converts between (the cMIP, rule 11), a vault's entries in two units, and a payment that no chain can hold; S-P2's item 2 records the question.
2. **Unknown for an unknown even feature bit** (rule L7, step 7). Other reading: ignore the feature, since the payer's node paid the invoice whatever it required, and answer on the signature and the preimage alone. Refused here: a feature can change how a payment is settled, and a Module that cannot say so should not say valid; a later Module that knows the feature answers.
3. **A plain description refused even where its hash would match** (rule L8). Other reading: accept `d` where SHA-256 of it equals the commitment, as BOLT 11's own relation of `h` to a description. Refused here: one form, and 32 bytes that say nothing along the route.
4. **What a payee's own proof is worth** (rule L14). Other reading: a payee's receipt on this rail counts for nothing, since the payee could produce it alone. Refused here as beyond this Module: Money's rule 11 makes the payee's and the payer's receipts "stand on equal footing", and what a receipt is worth in an agreement is Agreements'; this Module states the cost and answers valid on the proof.
