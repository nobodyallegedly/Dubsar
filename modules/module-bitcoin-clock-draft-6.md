# Module: Bitcoin clock, draft 6

## In plain words

The Bitcoin chain is a clock: each block comes after the one before, and nobody can put a block back in time. This Module reads one Bitcoin network's chain as a record for the anchoring cMIP. A point of the record is a block, named by its height and its hash. An act is entered at a point where a transaction in that block carries a commitment to the act's id: a small hash folded into an ordinary-looking Taproot output, which nobody without the proof can tell from any other payment. The proof travels in the carrier the cMIP defines: the leaf made from the act id, its path up to the root the output commits to, the transaction, and the transaction's place in the block. A reader checks the proof against the chain it follows, a list of block headers. A reader with its own node trusts the proof of work and nobody; a reader without one trusts whoever hands it the headers, and this Module makes it say who.

Draft 4 was the Bitcoin clock rewritten under the anchoring cMIP's draft 1 and the MIR's rewrite, and draft 5 placed the answers of 30 December in it. The answer a reader will feel: where the network drops a block, an act entered only in that block is anchored no longer, and whatever rested on it is read again. Draft 6 is draft 5 with the lines that lean on the on-chain rail Module, the Module for payments made on the chain, brought to that Module's new draft, and no rule of it is new. Both Modules still hide a small hash in the key a payment goes to, and in the same way; each marks its hash with a name of its own, so that neither can be taken for the other. And a chain made for a test on one's own machine may begin wherever the test began. Everything the old drafts carried for the old anchoring cMIP, payments read as anchors, tiers, tickets, the pooled service, custody, is gone; what is left is a record, a point, an entry, a proof, a check, a comparison, a span, a depth stated as a cost. It is built on a draft of a draft, and the warnings over Agreements stand over it.

## The title line

Built on the anchoring cMIP, draft 1 (claude/dubpay-w1-a-anchoring-cmip, ecedcf2), on the MIR's rewrite at MOR main dcde58a7, sha256 f2360d96…: a draft on a draft, not a frozen core

*DubPay, wave 1 G, 30 December 2026: draft 5 (`module-bitcoin-clock-draft-5.md`; wave 1 C) with its five lines on the on-chain rail Module re-read against that Module's draft 4 (`module-onchain-rail-draft-4.md`; wave 1 E, 3588518) and brought to its words, through DubPay's session prompt, a pass and not a rewrite, the ground unchanged; a rule number that begins with O is that Module's, re-read when it moves. Draft 5 was draft 4 (`module-bitcoin-clock-draft-4.md`; wave 1 B, from the Dubsar Suite lead's brief of 29 December, `reports/lead/briefs/2026-12-29-anchoring-cmip-brief.md`, §4) with the answers of 30 December. Draft 3 (`module-bitcoin-clock-draft-3.md`) is the ground where the lead's cut is silent. Licence: CC BY 4.0 (`LICENSE-DOCS`). Every section is marked TRACED (to the cMIP's draft 1 or to the rewrite), "the lead's cut, to check" (the brief's §4), "the Dubsar Suite lead, 30 December, on DubPay's question N, to check" (the lead's answers to the eight questions of draft 4's report, §6), "his word, 30 December" (K2 and K4, in MOR's ledger, the Then lines of 12:03 to 12:18) or INFERRED (DubPay's sessions'); nothing here is decided by a session. Stand-ins are in `reports/dubpay/wave-1/clocks/stand-ins/`, one file each, never folded into this text: S-B1 (the header source's trust) and S-B3 (this Module's own act id) are DubPay's; S-A2 (the Modules' machine) is the cMIP's, named here and not duplicated. The vectors are `reports/dubpay/wave-1/clocks/vectors-draft-3.json`, the checker `tools/dubpay/wave-1/clocks/check-draft-3.mjs`; the session's report is `reports/dubpay/wave-1/clocks/report-draft-3.md`.*

## The warning, first

> **Agreements is not to be used bare.** In the words of Nobody, allegedly: **"This version of agreements is not to be used bare. Big warning needs to be placed on it."** and **"If agreements it’s always a cMIP"**.
>
> This Module is built on the anchoring cMIP, draft 1 (claude/dubpay-w1-a-anchoring-cmip, ecedcf2), on the MIR's rewrite at MOR main `dcde58a7`, sha256 `f2360d96…`, a draft under his read, not a frozen core: a draft on a draft. Every rule number below is draft 1's or the rewrite's and is re-read at the pin.

## 1. What it implements

TRACED. A Module is a specification act of kind 1 (Development, §3, Kinds), whose field 5 names "the cMIP the Module implements, by its specification act's act id" (Development, §3, field 5; Development, rule 9). This Module's field 5 names **the anchoring cMIP, draft 1**, whose act id does not exist yet: the cMIP's stand-in S-A4 writes `cmip-anchoring-draft-1` as the test name standing for it, and so does this text. A verifier reads this Module's answers "only under that cMIP's rules, in the Module's own words, kept apart from the frame's" (Development, rule 9); this Module's words are the ones the cMIP's rule 11 asks for (part 7). Its own act id, by which the record identifier names it (the cMIP, rule 1), is **stand-in S-B3**: `mod-bitcoin-clock-draft-6` stands for it in the vectors. Field 0 is 1; field 9 the Text act of these words; no field 2, a Module filling no task of its own; no field 3, this Module defining no act type; field 6 is part 14. Two lines of draft 1 are overtaken by the rewrite at dcde58a7 and are on its draft 2's list, named here and not applied: the last sentences of the cMIP's rule 5, on keepers, and "a copy held from elsewhere than the keepers" in the cMIP's rule 17. Where Terms name a record, "the keepers they name condition nothing" (Agreements, 5.9.2), and nothing in this Module rests on a keeper.

## 2. The record, and what a point is

**Rule B1** (the lead's cut, to check; the record outside MOR as the MIR at dcde58a7 says it, the frame, §3, his word, 30 December, K2; the whole-number line and the line on block times INFERRED). **The record** is the chain of blocks of one Bitcoin network, the network the parameters name (rule B2), as the reader is handed it (rule B5): "a record outside MOR, one the core neither defines nor reads, a chain, a log or a service read through its Module (§6)" (the frame, §3, Anchoring), here a chain, written by no party to any agreement and read by anyone. In the words of Nobody, allegedly, 30 December 2026: "K2 yes, the module is the link, gotta trust the module." **A point** is a block of that chain, written as its height with its block hash:

```cddl
point = [ height: uint, block: bstr .size 32 ]   ; the block's height on the chain followed, and the block's hash
```

The height is the whole number the cMIP's rule 14 asks about: this Module's points are whole numbers in that rule's sense, the height, and the block hash beside it says which block stands at that height on the chain followed. Two points with one height and two hashes are not two points of this record: at most one of them is on the chain followed, and the other names a block that is no point of it (rule B6). A point is never the block's time. Bitcoin's block times are the miners' words, allowed by the network's rules to run backwards from one block to the next (a block's time need only be later than the median of the eleven before it, and not far ahead of the network's clock), and nothing of this Module reads them: a block whose time is earlier than its parent's is still one height higher (part 10). The other reading is in part 16.

## 3. The parameters

**Rule B2** (the lead's cut, to check; the CDDL INFERRED). The parameters, the cMIP's rule 1's `params`, are the network, by number, and nothing else:

```cddl
params = network
network = 0 / 1 / 2 / 3   ; 0 Bitcoin, 1 testnet, 2 signet, 3 regtest, as the on-chain rail Module, draft 4, numbers them (its rule O1)
```

The record identifier, Terms' field 9, is the cMIP's rule 1 over the pair of this Module's act id and `network`, its recipe the cMIP's stand-in S-A1: one record per network, so a regtest point never compares with a signet one (the cMIP, rule 13). No server, node, header source or address is a parameter: a network is named by its number, its chain by the genesis block the network's rules fix, regtest excepted (rule B5), and whatever hands a reader its headers is named beside the answer, never in the record (rule B5; stand-in S-B1). Only networks 2 and 3, signet and regtest, are tested in this suite; network 0 is written for the form's sake, and no test, draft or session of Dubsar uses it: no real money.

## 4. The entry

**Rule B3** (the lead's cut, to check: "a commitment to the act id in a transaction of that block, in the form the Module fixes"; the form draft 3's batch anchor, restated; the tags as written, the Dubsar Suite lead, 30 December, on DubPay's question 4, to check). An act id is **entered** at a point where a transaction of the block at that point carries a commitment to the act id, in this form and no other:

- **The leaf.** For the act id `act` and a **blind**, 32 bytes chosen at random by whoever anchors, the leaf is the tagged hash (the frame, §3, Hashes in an act), under this Module's leaf tag, of `act` followed by `blind`. The blind is carried in the proof and is no secret once the carrier is public; its reason is the batch: a proof shows the sibling leaves of its batch, and without a blind a sibling is the bare hash of an act id, so anyone holding candidate act ids could tell which acts were anchored together and when; with it, a sibling leaf tells nothing to one who does not hold its own proof (DubPay's reading of 28 December, lesson 6).
- **The tree.** A batch is `count` leaves, `count` at least 1, in order. Each row pairs its nodes left to right into a node, the tagged hash under this Module's node tag of the left node followed by the right; an odd node at the end of a row is paired with itself; rows are made until one node is left, the top. **The root** is the tagged hash under this Module's root tag of `count`, written as eight bytes, most significant first, followed by the top: the count is bound, so that a row padded by its last node never gives the root of a longer batch.
- **One proof per leaf.** The proof's `index` and `count` fix the leaf's place in the batch, and a path that would put a leaf where `count` allows none shows no entry: the one canonical position of the on-chain rail Module, draft 4 (its rule O9), applied to the batch, where `count` rules out the second index of a node paired with itself, as that rule does by the index's bits.
- **The output.** The transaction's output `output` is a Taproot output (witness version 1) paying the internal key `key` tweaked by the root, exactly as the on-chain rail Module, draft 4, tweaks a payee's declared key by its contract, a tagged hash over the payment commitment and a nonce (its rule O5; BIP 341's tweak): the root stands where the rail's contract stands, alone or beside a script tree `tree` where one is given; the output's value is not read; nothing else is written on the chain, no OP_RETURN. The two are told apart by their tags, in the rail's own words, "this Module" there being the rail: "a contract is a tagged hash under this Module's tag and a Bitcoin clock batch root under that Module's, so the two can never be equal, and the two Modules share the tweak and nothing of what is tweaked" (the on-chain rail Module, draft 4, part 15).
- **Whose key.** The key is anyone's: a batch of one, made by whoever anchors with its own key, is an entry like a batch of thousands made by a service. The key is declared nowhere and this Module reads nothing of who holds it: what proves the entry is the chain.

**The tags** are this Module's own: `MOR/module/bitcoin-clock/leaf`, `MOR/module/bitcoin-clock/node` and `MOR/module/bitcoin-clock/root`, each beginning `MOR/` as every tag under this document does (the frame, §3; Development, rule 22). Draft 3's tags were the old anchoring cMIP's, and draft 1 of the new one defines no leaf, so the tags move to the Module that defines the entry.

## 5. The proof bytes

**Rule B4** (the lead's cut, to check: "the commitment's path to the block and the block's place in the chain"; the CDDL draft 3's shape restated, INFERRED where it departs). The carrier's `content` carries `proof: bstr` (the cMIP, rule 3): the deterministic CBOR encoding (the frame, §3, Encoding) of

```cddl
proof = [
  blind: bstr .size 32,           ; the leaf's blind (rule B3)
  index: uint,                    ; the leaf's position in the batch, counted from 0
  count: uint,                    ; the batch's number of leaves, at least 1
  branch: [* bstr .size 32],      ; the sibling nodes from the leaf up to the top, in order
  key: bstr .size 32,             ; the x-only internal key the output's key is tweaked from
  tree: bstr .size 32 / null,     ; the script tree's hash beside the root, or null where there is none
  tx: bstr,                       ; the transaction, serialised without its witness: the bytes its txid is the hash of
  output: uint,                   ; the output of tx that pays the tweaked key
  block: [
    index: uint,                  ; the transaction's position in the block, counted from 0: its one canonical position
    branch: [* bstr .size 32],    ; the transaction's path up to the header's Merkle root
    header: bstr .size 80         ; the header of the block the carrier's point names
  ]
]
```

Where this departs from draft 3, INFERRED, the other readings in part 16: `block` is required and no longer optional, since a carrier names a point and a proof that names no block anchors nothing (an unmined batch is no entry, and the carrier is signed once there is a block to name); and the proof carries one header, the block's own, and not the six of draft 3: the blocks built on it are read from the chain the client hands (rule B5), where they stand whether or not the proof's maker had seen them, so that a proof is fixed when the carrier is signed and the depth is the chain's (rule B10). A proof not in this form shows no entry (rule B6).

## 6. How a reader checks an entry

**Rule B5. What it reads, what the client hands, what it trusts** (the lead's cut, to check: "read against a header source the Module names and trusts as a trusted party where it is not the reader's own node"; the source named by its role and the party by the client, the Dubsar Suite lead, 30 December, on DubPay's question 2, to check, and stand-in S-B1 while the cMIP's rule 12 is draft 1's; the rest INFERRED). This Module reads one thing of the record: **the chain followed**, the headers of the network's chain as the client hands them, in order, from the network's genesis block, "on regtest from any start, a test chain being whatever the test made", each naming the one before and each meeting the target its own bits state: the chain the verifier follows, as the on-chain rail Module, draft 4, has it (its rule O7). Of that chain it reads the header at the point's height, and how many headers stand from that one to the chain's tip. Nothing else of the record is read: no transaction but the proof's, no block's time (rule B1), no node's opinion of the mempool or of anything.

**What the client hands** (the cMIP, rule 11): the carrier's `content`, the act id, the point and the proof, as rule 3 of the cMIP gives them; and the chain followed, as above.

**What a reader trusts.** A reader with its own node trusts the proof of work and no party: the chain its node holds is the valid chain with the most work it has seen, and its answer names no trusted party, "own node". A reader without a node is handed headers by a **header source**, a service, a peer, another client; its answer rests on that source's word that these are the network's headers, a word that costs the source the work of mining to forge and nothing to withhold (an old tip hides new blocks: rule B7's reach). That source is the **trusted party** the cMIP's rule 12 asks this Module to name. This Module names it by its role, **the header source**, and asks of a client (client conformance) that it hand the Module the source's name with the chain and give it beside every answer: an identity hash where the source is a MOR identity, the client's own words otherwise, and never an address, a port or an onion name, which no text of Dubsar carries. How a Module's words name a party the reader, not the Module, chooses, which the cMIP's rule 12 does not foresee, is **stand-in S-B1**, and a finding for the cMIP's draft 2.

**Cannot tell** (the cMIP, rule 11: "what it was handed of the record does not reach the point or cannot be read"): where no chain is handed; where the chain handed is another network's, its first header not the network's genesis block or, for regtest, the genesis block of another network, since a regtest chain "begins wherever the test began" (the on-chain rail Module, draft 4, rule O1); where the headers handed do not chain or do not meet their targets; where the chain does not reach the point's height.

**Rule B6. The check** (the lead's cut, to check; the word for a proof not in its form, the Dubsar Suite lead, 30 December, on DubPay's question 3, to check; the order of the steps INFERRED). Given an act id, a point `[ height, block ]` and a proof, with the chain followed, this Module checks in this order and stops at the first step that answers:

1. **The chain** (rule B5): **cannot tell** where no chain is handed, or the chain handed cannot be read, is another network's, or does not reach `height`.
2. **The proof's form** (rule B4): **not entered**, "the proof shows no entry", where the bytes are not in the form, `tx` is not exactly one transaction serialised without witness, or `header` is not 80 bytes.
3. **The block**: the header of the chain followed at `height` hashes to `block`, and the proof's `header` is that header. Otherwise **not entered**, "the block is not on the chain followed".
4. **The leaf and the root** (rule B3): the leaf from the act id and `blind`, at `index` of `count` with `branch`, gives a root, and output `output` of `tx` pays `key` tweaked by that root, beside `tree` where one is given. Otherwise **not entered**.
5. **The transaction in the block** (rule B4): the txid of `tx`, at `block.index` with `block.branch`, gives the header's Merkle root, at its one canonical position. Otherwise **not entered**.
6. **The depth** (rule B10): **pending** where fewer than six headers of the chain followed stand from the block to the tip, the block itself counted.
7. Otherwise **entered**, at the point.

"Not entered" is said of this proof: another proof, in another carrier, may yet show the entry, and this Module says so with the word. The word for a proof not in its form is **not entered** (the Dubsar Suite lead, 30 December, on DubPay's question 3, to check), draft 1 naming none: the gap is a finding for the cMIP's draft 2.

## 7. What it accepts and produces

**Rule B7** (TRACED to the cMIP, rule 11; the reach INFERRED, as draft 1 has it, and the tip as the reach, the Dubsar Suite lead, 30 December, on DubPay's question 5, to check). This Module accepts an act id, a point and proof bytes, as the carrier's `content` gives them, and the chain followed as rule B5 names it. It produces, in its own words and with its fingerprint, one of: **entered**, at that point; **not entered**; **cannot tell**; **pending**, the depth not yet reached; each with the trusted party of rule B5 beside it, "own node" or the header source's name. These are the Module's words and never the frame's (the frame, §5): the cMIP's rule 21 reads entered into shown as anchored, not entered and pending into not shown "not yet anchored", cannot tell into unchecked; this Module never says shown, not shown, unchecked, valid or invalid.

**The reach**, which rule 11 of the cMIP says a Module MAY produce and rule 15 reads for deadlines (INFERRED, as draft 1 has it): the point of the last header of the chain followed, its height with its hash, the tip of what the client handed. Where no chain is handed the reach is cannot tell. The reach is the tip, not the tip less the depth: an entry within six blocks of the tip is pending, and the verifier says so of it (the cMIP, rule 17); the other reading is in part 16.

## 8. Comparison

**Rule B8** (the lead's cut, to check: "two anchorings order by height, then by position in the block"; the line on one transaction INFERRED). Two points of this record compare by height: the lower height is the earlier point. Two entries at one height are in one block; this Module orders them by the position in the block of the transaction carrying each, the proof's `block.index`, the lower first. Two entries carried by one transaction, two leaves of one batch, or two outputs of one transaction, are at one point and one position, and this Module does not order them: the order is then the anchoring task's, which the cMIP answers from knots alone, else not shown (the cMIP, rule 19). The position in a block is the miner's order, not time's: a miner may put a later-made transaction first, and the two could have been made in either order; stated cost. This Module compares points of one record only; two records, two networks, never compare (the cMIP, rule 13), and this Module gives no answer across them.

## 9. The span

**Rule B9** (TRACED to the cMIP, rule 14; the line on a point at a span INFERRED). This Module's points are whole numbers by their height (rule B1) and it declares no margin (rule B11), so the cMIP's rule 14 gives the span: from a point `a` to a point `b`, `a` not after `b`, the span is `b.height − a.height`, a count of blocks, the block hashes not read. The point at a span `s` from `a` is at height `a.height + s`; for the comparison the cMIP's rule 15 makes, a height alone is enough, since this Module compares by height, and the block hash at that height is read from the chain followed once the chain reaches it. Until it does, the point is beyond the reach (rule B7), and the cMIP says so. On regtest a block is made whenever its operator asks; on signet and Bitcoin, about every ten minutes on average and never regularly: a span of blocks is a count of blocks, never a duration.

## 10. The depth, stated as a cost

**Rule B10** (the lead's cut, to check; the six as written, draft 3's where the cut is silent, the Dubsar Suite lead, 30 December, on DubPay's question 5, to check; what follows a rewrite, the MIR at dcde58a7, 5.9.5, his word, 30 December, K4). An entry counts at a **depth of six**: the block at the point and five blocks built on it, on the chain followed. Below six it is **pending** (rule B6). The depth is this Module's own and a stated cost, not a guarantee: "at what depth of its record a Module answers anchored is the Module's, and its stated cost" (Agreements, 5.9.5).

- **A rewrite deeper than the depth.** Where the chain followed no longer holds the block, because the network's heaviest chain now passes another way at that height, this Module answers **not entered**, "the block is not on the chain followed", for a proof it once answered entered for. Nothing of this Module keeps an earlier answer: it answers from the chain handed now (the cMIP, rule 11). What follows is the core's to say and the verifier's to do, never this Module's: "An act is anchored as the task answers from the record as the verifier now holds it: where that record no longer carries the act, the act is unanchored from then, and every answer that rested on its anchoring is read again" (Agreements, 5.9.5, at dcde58a7; his word, 30 December, K4: "Understood. Thanks. And agreed"). So an act entered only in a block the chain followed no longer carries is unanchored from then, and what rested on it is read again. A verifier that holds the old chain and one that holds the new one answer differently, each naming its header source. Stated cost. It has happened twice on Bitcoin from software faults, as draft 3 recorded it (August 2010, about 53 blocks; March 2013, about 24 blocks), and an attack needs a majority of the hash rate; on regtest anyone can rewrite at will, and on signet the signers can: a test chain shows the rule, never Bitcoin's cost. What the cMIP's rule 4 ("the earlier point stands") says of a carrier's point whose block is gone, draft 1 does not say: a finding for the cMIP's draft 2, named in the report.
- **Points are coarse.** Six blocks is about an hour on Bitcoin on average, and a reader that wants an act anchored waits for it; the parties choose that wait (Agreements, 5.9.5, its stated cost).
- **The point is the height, never the block's time** (rule B1): the depth counts blocks, and a block whose time runs backwards counts as one block all the same.
- **Why six**, where the cut is silent: draft 3's number; the least the on-chain rail Module, draft 4, asks of a payment, "N, the confirmations a payment needs at least, is 6 on every network, the block itself counted", where a payee's request may name more (its rule O11); and the network's long habit. A reader that wants more waits for more blocks of its own accord, and the cMIP reads the Module's pending until then; a Module with another depth is another Module.

## 11. Margin

**Rule B11** (TRACED to the cMIP, rule 10, "no margin" being the common case). This Module declares **no margin**: a point is exactly its block, two points at two heights are two points however close in time they were made, and the comparison of rule B8 and the span of rule B9 are exact.

## 12. What it proves, and what it does not

**Rule B12** (TRACED to the frame, §3, Anchoring, and the cMIP, rule 23; the lines INFERRED where they are this Module's). An entry **proves** this and no more: that the act id was committed in a transaction of that block, so that the act existed by the time the block was built, in the record's own order: "the entry of an act, by its act id, in a record outside MOR, one the core neither defines nor reads, a chain, a log or a service read through its Module (§6), which shows that the act existed by that point of the record" (the frame, §3, at dcde58a7). It does **not** prove who made the act, that the act is valid under any part of the core, that the act was not made long before, that the block's time is true, or that no other entry of the act stands elsewhere. It proves nothing to a reader handed a false chain, and that reader's answer names whom it trusted (rule B5).

**A knot is not an anchoring.** An act that names a block, by its hash or its height, in its words, in `refs` or anywhere in its bytes, and has no carrier whose proof this Module answers entered for, is not entered in that block: a block "says" nothing of an act that merely names it. Such a naming is a knot or a reference and never an anchoring (the cMIP, rule 23; the frame, §3, Anchoring, and §4): the act is not yet anchored, and this Module reads nothing from the naming. An act whose bytes name a block that did not yet exist when the act claims to have been made shows only that the act was made after that block existed, which is a knot's direction and the verifier's reading, not this Module's.

## 13. Costs, stated

- **Headers held, or a header source trusted** (rule B5): the chain followed is about 75 MB of headers on Bitcoin in 2026 and about 4 MB more a year, as draft 3 counted it; far less on signet and regtest. A reader without a node trusts its header source and names it with every answer (stand-in S-B1).
- **A rewrite deeper than six** (rule B10): an answer of entered becomes not entered on the chain now followed; an act entered only in a block that chain no longer carries is unanchored from then, and what rested on it is read again, by the verifier and not by this Module (Agreements, 5.9.5, at dcde58a7; his word, 30 December, K4). The depth at which this Module answers is its own, and this is its stated cost.
- **The point is coarse** (rule B10): a block every ten minutes on average, an hour to the depth, and every entry in one block is at one point.
- **Order within a block is the miner's** (rule B8): two entries in one block are ordered by a position the miner chose; two in one transaction are not ordered by this Module.
- **The block's time is not read** (rule B1): a reader that wants a time of day for a block has a miner's word, not this Module's answer.
- **An entry costs a transaction**, whatever the batch's size: at least a dust output (330 satoshis for a Taproot output under the network's relay rules) and the fee, on regtest and signet in this suite, where the satoshis are not satoshis (the Bitcoin units Module); who pays it, and under what terms, is no business of this Module.
- **The proof's size**: 32 bytes per level of the batch's tree and of the block's tree, the transaction's bytes and one header; a carrier is an act, and an act's size is Envelopes' and the relays' to bear.
- **The blind must be kept** by whoever anchors, from the moment the leaf is made to the moment the carrier is signed; a lost blind is a lost proof, and the act is anchored again by a new entry.
- **A script-path spend publishes the key and the root** where a `tree` is given, as on the rail; a key-path spend publishes nothing.
- **Whoever anchors is anyone** (the cMIP, rule 5), and the key is anyone's (rule B3): this Module answers the same for a stranger's entry as for a party's.

## 14. Field 6

TRACED to Development, §3, field 6, and rule 18; the Modules' machine the cMIP's **stand-in S-A2**, named here and not filled. This Module publishes no verification rule in this draft: its specification act carries no field 6. When the machine is named, field 6 names the bytes of a rule that performs rule B6, by their work hash, and the machine, by its fingerprint; until then the words of this text are the rule, and a client adopts them by reading them (Development, rule 11).

## 15. What left the text since draft 3, by name

**Since draft 5, in this pass:** only what its five lines said of the on-chain rail Module, whose draft 4 replaced draft 3 under the payment cMIP. Rules B2, B3, B5 and B10 cite draft 4 by its rules.

- **The Bitcoin units Module as a numbering of the networks** (rule B2). It has one text per network and numbers none; the numbers stand in this rule and in the rail's rule O1.
- **The payment commitment as what the rail tweaks by, and as a hash under the rail's tag** (rule B3). The rail tweaks by its contract, a hash of its own over the commitment and a nonce (its rule O5); the commitment is the payment cMIP's.
- **The genesis block asked of every network** (rules B2 and B5). A regtest chain may begin anywhere (the rail's rules O1 and O7).
- **"one number for payments and entries"** (rule B10). Six is the least a payment needs, and a payee's request may name more (the rail's rule O11); an entry counts at six.

**Since draft 4, as draft 5 listed it:**

- **The ground at `f9875d9f`** (sha256 `b863dcd4…`). The title line, the warning and every line on the rewrite now stand on dcde58a7.
- **The frame's definition of an anchoring as it stood there**, quoted in rule B12. It is quoted as it now stands, with K2's phrase in it.
- **"nothing reopens and nothing is kept"** (part 13). What rested on the act is read again (K4); that this Module keeps no earlier answer stays (rule B10).
- **Part 16's item 9, the rewrite cost's shape.** Answered by the text, 5.9.5, on his word (K4). What the cMIP's rule 4 says of a point whose block is gone stays a finding for its draft 2, named in the report.
- **Part 16's items 2 and 4, the tags and the word for a proof not in its form.** They were only the questions the Dubsar Suite lead answered on 30 December (DubPay's questions 4 and 3, to check); rules B3 and B6 stand as draft 4 wrote them, their INFERRED marks gone.

**Since draft 3, as draft 4 listed it:**

- **The on-chain payment read as an anchor (F201, F202, F203).** Money reads no anchoring (Money, rule 5; the frame, §3, Order), and a payment takes its place through the Statement naming its receipt, as anchored (Agreements, 5.10.1; the cMIP, rule 9): a payment's proof is the rail's, never this Module's.
- **The reference `[ this Module's spec hash, network ]`.** The record is named by the cMIP's rule 1 over this Module's act id and its `params` (stand-in S-A1), and a Module is named by its act id, never by a hash of its words (Development, rule 1).
- **The tiers, the tickets, the pooled service and its judgment of leaves.** They were the old anchoring cMIP's items; draft 1 has no service, and whoever anchors signs the carrier (the cMIP, rule 5).
- **The custody reading of a batch's transaction, and the conversion cMIP's clock.** The cMIPs they served are gone with the old core; nothing in the rewrite asks a clock for them.
- **"Once counted it stays counted" (F220).** A Module answers from what the client hands it (the cMIP, rule 11), and a rewrite deeper than the depth changes the answer: rule B10 states it as a cost instead.
- **The owner's remedy of two services or its own transaction (F226, Money rule 15's client conformance).** The lock change it protected is read by no clock in the rewrite; what remains of it is a cost line: the key is anyone's, and a batch of one is an entry.
- **The headers in the proof, exactly six (F205), "fewer, pending; more, invalid".** The depth is read on the chain followed; the proof carries the block's header alone (rule B4).
- **The words valid, invalid, unknown and pending as this Module's answers.** The cMIP's rule 11 fixes entered, not entered, cannot tell and pending, read into the frame's words by its rule 21.
- **The lock change's point, "before or at", and every Money and Agreements number of the older drafts** (Money rule 15, the old cMIP's items 13a and 15, F-numbers throughout). None of them is in the rewrite; the lead's brief cuts them.
- **The reference implementation and its tests** (`modules/onchain/src/clock.rs`, `harness/tests/anchoring.rs`). Programs are the code half's after the pin, and the report lists what it must build; a format is defined in words, never in a Module's code (Development, rule 5).
- **The optional `block` in the proof.** Required now, since a carrier names a point (rule B4).
- **The tags `MOR/cmip/anchoring/leaf`, `node` and `root`.** The old cMIP's; this Module's own tags take their place (rule B3).

## 16. The other readings, for every INFERRED line

The numbers are draft 4's: an item that fell keeps its number and says who answered it, and an item the Dubsar Suite lead answered stays, marked, where its other reading is still worth recording.

1. **The point as a pair** (rule B1). Other reading: the height alone, the hash left to the proof's header; refused here because a carrier that names only a height names no block, and a rewrite would leave it pointing at whatever block stands there.
2. *Fell since draft 4:* the tags (rule B3), as written: the Dubsar Suite lead, 30 December, on DubPay's question 4, to check.
3. **`block` required; one header in the proof** (rule B4). Other reading: draft 3's, the six headers in the proof and `block` optional with pending for an unmined batch; it makes a proof that must be remade as blocks arrive, and a carrier that may name no point.
4. *Fell since draft 4:* the word for a proof not in its form (rule B6), not entered: the Dubsar Suite lead, 30 December, on DubPay's question 3, to check.
5. **The reach as the tip** (rule B7). Other reading: the tip less five, so that no pending entry lies below the reach; refused here as the least, since the verifier already states pending entries (the cMIP, rule 17). The Dubsar Suite lead's answer standing (30 December, on DubPay's question 5, to check): the tip, as written; the reading is kept, since the answer leaves DubLaw to say whether its deadlines want the reach less the depth.
6. **Two entries in one transaction not ordered** (rule B8). Other reading: by output index, then by leaf index; refused here because neither is an order in the record, only in the anchorer's bytes.
7. **A point at a span as a height alone** (rule B9). Other reading: no point until the chain reaches the height, the deadline not shown until then; refused here because rule 15 of the cMIP compares points, and this Module compares by height.
8. **The depth of six** (rule B10). Other reading: a parameter of the record, `[ network, depth ]`; refused here because it makes one record per depth, and the cut names the network alone. The Dubsar Suite lead's answer standing (30 December, on DubPay's question 5, to check): six, as written.
9. *Fell since draft 4:* the rewrite cost's shape (rule B10), answered by the text: Agreements, 5.9.5, at dcde58a7; his word, 30 December, K4.
10. **The trusted party by role** (rule B5, stand-in S-B1). Other readings are in the stand-in's file: the header source as a parameter of the record; a node required of every reader. The Dubsar Suite lead's answer standing (30 December, on DubPay's question 2, to check): by role, the client naming the party; the stand-in waits for the cMIP's draft 2 on rule 12.
