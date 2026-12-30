# DubPay, wave 1 E: the two rail Modules under the payment cMIP, draft 1. Report

*DubPay, the Money window of the Dubsar Suite; 30 December 2026. Built on the payment cMIP's draft 1 (main `dafd075`, `reports/dubpay/wave-1/payment/payment-cmip-draft-1.md`), on the MIR's rewrite at MOR main `dcde58a7` (`docs/mir/next/MIR.md`, sha256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, 1,946 lines; the prompt said "check both; name them": both checked, both named): a draft on a draft, not a frozen core. Licence CC BY 4.0 (README.md). A draft for DubPay's reread and the Dubsar Suite lead's; not approved; nothing here is merged by this session.*

*Renamed at DubPay's reread, 30 December 2026, 18:20: this session's three stand-ins, S-R1 to S-R3 in the session's prompt and hand-back, became S-E1 to S-E3 in every file of the branch, since the routing cMIP's final (`reports/dubpay/wave-5/A/stand-ins/`) owns S-R1 to S-R10; the citations script's stand-in pattern was widened to S-E; and the two texts' header line names DubPay's prompt, cut on the Dubsar Suite lead's word, where it named the lead's. Rerun after the rename, from the branch: 72 cases, 72 match; 56 mutants over 28 rules; 104 distinct citations, 104 found. Nothing else changed.*

## In plain words

The payment cMIP's draft 1 says what every rail Module must state, in fifteen lines, (a) to (o). This session rewrote the two rail Modules of the Suite in that form: the Lightning rail, where the payee's node signs an invoice carrying the payment commitment and the preimage proves it settled, and the on-chain Bitcoin rail, where the payee's key is tweaked by a contract hash over the commitment and a nonce, the request key signs the contract, and the block with six confirmations proves it paid. Each text answers the fifteen lines in order, marks every line TRACED to the cMIP or the MIR, INFERRED with the other reading, or DubPay's ground to check, states its costs, lists what a client must do, and names what left since draft 3. Seventy-two vectors and one checker show each rule doing what the text says and refusing fifty-six other readings. Three stand-ins hold what no text fixes yet: the contract hash's tag and bytes, the request message's bytes, and testnet's successor. The findings go to the cMIP's draft 2, to the MOR lead through the Dubsar Suite lead, and to the lead as questions with leans.

## 1. What was placed, by section, per Module

Both texts: "In plain words" first; the title line as the prompt gives it; the two warnings in a box; then parts 1 to 15 for the cMIP's lines (a) to (o) in order, each marked; then parts 16 to 22. The Lightning text carries rules L1 to L14, the on-chain text rules O1 to O14, one rule per part 1 to 13 and one for part 16; parts 14 and 15 carry no rule, as lines (n) and (o) state costs and fields.

| Part | Line | Lightning rail, draft 4 | On-chain Bitcoin rail, draft 4 |
|---|---|---|---|
| 1 | (a) | Rule L1: Lightning, over Bitcoin's networks 0 to 3 by number; regtest and signet alone this round; network 1 by S-E3. TRACED. | Rule O1: Bitcoin's chain, networks 0 to 3; regtest any start, as the Bitcoin clock's rule B5. TRACED. |
| 2 | (b) | Rule L2: field 11 = 0, field 13 = [0, 1]; the fields decide (Money, §2). TRACED. | Rule O2: the same; the request's contract binds the purpose. TRACED. |
| 3 | (c) | Rule L3: one unit per network by S-P2's names, whole satoshis; invoice amount = value × 1,000 millisatoshi; a fraction of a satoshi no MOR payment; the millisatoshi unit a reading not taken. INFERRED, why said. | Rule O3: one unit per network; the output's value is the amount, exactly. TRACED. |
| 4 | (d) | Rule L4: `ln-address = [network, node 33 bytes, ? endpoint]` in CDDL; endpoint a hint; never a host, port or URL in the text. TRACED. | Rule O4: `onchain-address = [network, key 32, request 32, ? tree 32, ? endpoint]`. TRACED. |
| 5 | (e) | Rule L5: the source the same bytes; a fresh address is an invoice from the node named with an unused payment hash; what a published source reveals, stated (Money, §3). TRACED; the fresh address DubPay's ground, to check. | Rule O5: the source the same bytes; fresh address by pay-to-contract, `contract = tagged-hash(TAG, commitment ‖ nonce)` (S-E1), nonce 128 bits from the payer's client's CSPRNG, carried in the proof (the lead's answer 2); what a published source reveals. TRACED, the nonce DubPay's ground, to check. |
| 6 | (f) | Rule L6: `ln-proof = [invoice tstr, ? preimage 32]`, deterministic CBOR in field 1 (the cMIP, rule 7); keysend and AMP no MOR payment. TRACED. | Rule O6: `onchain-proof = [nonce 16, request, ? paid [tx, output, ? block [index, branch, headers]]]`; Bitcoin's byte order said. TRACED. |
| 7 | (g) | Rule L7: ten steps; the client hands nothing; trusts the node's signature and the preimage, no party. TRACED; step 7 INFERRED. | Rule O7: twelve steps; the client hands the headers from the genesis block (regtest any start); trusts proof of work and its own node, no party, or a header source by role, the party named by the client and carried (S-B1, shared). TRACED; step 9's unknown INFERRED. |
| 8 | (h) | Rule L8: the commitment in BOLT 11's `h`; a plain `d` refused; a proof carrying another commitment invalid (the cMIP, rule 6). TRACED; `d` refused INFERRED. | Rule O8: the commitment in the tweak by the contract hash; the request signed over the contract and the confirmations where named (S-E2); another commitment invalid. TRACED; the contract INFERRED, the other reading in part 22. |
| 9 | (i) | Rule L9: the payment hash, once the preimage is held; no preimage shows no payment. TRACED. | Rule O9: `[txid, output]`, one canonical index (CVE-2012-2459); no `paid` shows no payment. TRACED. |
| 10 | (j) | Rule L10: word, fingerprint, no party, `[unit, value]`, the address or source bytes matched (the lead's answer 3), the payment hash. TRACED. | Rule O10: the same, the party or none, `[txid, output]`. TRACED. |
| 11 | (k) | Rule L11: settled with the preimage, pending without, for good; the expiry never read. TRACED. | Rule O11: six confirmations or the request's more; "j of k" pending; a block not on the chain followed unknown; after a rewrite deeper than k, unknown on the chain handed now (the frame, §5); the rewrite a stated cost. INFERRED, the other reading given. |
| 12 | (l) | Rule L12: the margin as a cost: the invoice's amount stated, an overpayment not in the proof. TRACED. | Rule O12: fees from the payer's change; the 330-satoshi floor the network's, not a rule; exact amounts. INFERRED. |
| 13 | (m) | Rule L13: a refund route is a `rail` of this Module; the refund an ordinary payment under the cMIP's rule 5's refund commitment; the refunded receipt's payer its payee. TRACED. | Rule O13: the same. TRACED. |
| 14 | (n) | What the rail reveals, as costs: the proof carries nothing of the payer, so Money's rule 12 cost does not arise; sealing; a hosted endpoint; the node on the route. TRACED. | The proof carries the transaction and so the payer's coins: Money's rule 12 cost stated; an explorer or an Electrum server asked by address; sealing; a hosted endpoint. TRACED. |
| 15 | (o) | Field 5 the cMIP by S-P3's name; field 6 S-A2, named, never filled. TRACED. | The same; the Module's tags under `MOR/module/`. TRACED. |
| 16 | | Rule L14: what it proves and does not: the payer from the invoice's `payer`, never the proof; "X paid me" re-read under Money's rules 11 and 12 and the frame's §6; the payee alone can produce a valid proof, a cost. | Rule O14: the same; a chain watcher; a thief with the request key, a cost. |
| 17 | | Nine costs, each a line, Money's named. | Thirteen costs. |
| 18 | | Client conformance, six items. | Ten items. |
| 19 | | Reference implementation: the crate draft 3's, under the old cMIP; no code in the text; the code half after the pin (part 8 below). | The same. |
| 20 | | Open, four items. | Five items. |
| 21 | | What left since draft 3, eleven items, one line each. | Fourteen items. |
| 22 | | Other readings, four, one per INFERRED line. | Seven. |

Marks, COUNTED: Lightning 17 TRACED, 6 INFERRED, 3 "DubPay's ground, to check"; on-chain 17 TRACED, 6 INFERRED, 3 "DubPay's ground, to check". The 9 October 2026 decisions of the on-chain draft (a request rail, pay-to-contract, no OP_RETURN) are carried as the Module's ground in the build's words, as the prompt asks, and nowhere quoted as his. His three Money answers quoted in the cMIP's text are quoted from there where a Module line rests on one, exactly, typos kept: item 10 under rule L11 and O11 (pending with no clock), item 11 under rules L8 and O8 (a proof carrying another commitment invalid), item 13 under rule O5 (no more bytes than needed, in the nonce's size).

## 2. The checker and the citations, COUNTED

`tools/dubpay/wave-1/rails/check-draft-1.mjs`, plain Node 18 or later, no dependency, one checker for both Modules, over `reports/dubpay/wave-1/rails/vectors-draft-1.json`. Its first lines say what it is: it checks the two texts against the vectors, is not a verifier of the core, decodes no invoice, checks no signature, chain, tweak or proof bytes (what the Module reads is a stand-in the case states), and names task 6 and the cMIP's rule 9. Rerun from a fresh copy of the branch's files before the push; its two lines:

```
72 cases, 72 match
56 mutants over 28 rules
```

Cases: 25 Lightning, 47 on-chain. Cases per rule: L1 2; L2 3; L3 3; L4 1; L5 1; L6 3; L7 10; L8 2; L9 2; L10 1; L11 2; L12 1; L13 1; L14 2; O1 4; O2 4; O3 1; O4 2; O5 5; O6 2; O7 25; O8 6; O9 5; O10 2; O11 12; O12 3; O13 1; O14 2. Every rule has a case and every case names a rule the text carries (the checker reads the rule numbers out of the two texts and refuses a mismatch either way). Words produced: Lightning valid 6, invalid 13, pending 1, unknown 1; on-chain valid 8, invalid 19, pending 7, unknown 7. Every required case of the prompt is in the file: the Lightning thirteen (L01 to L13), the chain twenty-three (O01 to O23), and the rest are one per rule and per step. The mutants are readings another session could take, each named by its rule and killed by at least one case; the flipped expectations, one per rule, are all caught (the checker prints "Readings no case tells apart: none. Flipped expectations not caught: none."). "not asked" is the checker's own word for who paid (the lead's answer 8).

`tools/dubpay/wave-1/rails/check-citations.mjs`, adapted from `tools/dubpay/wave-1/payment/check-citations.mjs`: every "the cMIP, rule N" and "rule 4(x)" in the cMIP's draft 1, every MIR citation in the rewrite at the pin, every "rule Ln", "rule On" and "rule Bn" in its Module's text, every shared stand-in's file on main and every S-E file on the branch. Over the two texts, the three stand-ins, the vectors and this report, with the MIR at `dcde58a7` passed in:

```
104 distinct citations, 104 found
```

## 3. The stand-ins, by name

Shared, named and never duplicated, each a file on main: **S-P1** (the commitment's bytes and tag), **S-P2** (the units' act ids: `unit-sat-regtest`, `unit-sat-signet`), **S-P3** (the Module's and the cMIP's act ids: `cmip-payment-draft-1`, `mod-lightning-rail-draft-4`, `mod-onchain-rail-draft-4` as test names), **S-A2** (the Modules' machine, field 6 named and never filled), **S-B1** (the header source's trust, by role, the party named by the client).

This session's, under `reports/dubpay/wave-1/rails/stand-ins/`:

- **S-E1**, the on-chain contract hash: its tag (lean `MOR/module/onchain-rail/contract`, fixed with S-P1 at the test by fire), its bytes (commitment 32 ‖ nonce 16, raw), the nonce's size (16 bytes) and place (first item of the proof). Five readings.
- **S-E2**, the request message's bytes under the new contract hash: lean `MOR/module/onchain-rail/request` over the contract alone at N, with the confirmations as 8 bytes big-endian where the request names more. Four readings.
- **S-E3**, testnet's successor: network 1 is testnet3 or the network that succeeds it; lean, one network 1 named by the units Module's next draft. Three readings.

## 4. Findings for the cMIP's draft 2

Each INFERRED, with the rule and DubPay's lean; for DubPay's reread first, then the Dubsar Suite lead.

1. **"Carries" in rule 6** (the cMIP, rule 6; rules L8 and O8). The on-chain proof carries no commitment bytes: the commitment is in the tweak and recomputed from the commitment handed and the proof's nonce; the Lightning proof carries it as `h`. Rule 6's "a proof whose carried commitment is not the one handed is invalid" is read by both Modules as "whose binding is to another commitment". Lean: rule 6 says "carries or binds, as the Module's words say", so that no reading requires the bytes.
2. **The entry matched for a refund** (the cMIP, rules 10 and 15; rules L13 and O13). `paid = [2, receipt]` has no position; the Modules state the refund route's `address` bytes as the entry. Lean: rule 15 says the entry matched is the route's address in the payer's receipt refunded.
3. **The trusted party is the client's to name** (the cMIP, rule 4(j); rule O7, S-B1). The Module carries a party it never chooses. Lean: a clause in rule 4(j): "the party, where any, as the client named it; the Module's answer carries it and never picks it".
4. **One payment hash, two invoices** (the cMIP, rule 12; rule L9). A node can issue a second invoice for one payment hash; rule L9 counts one payment. Lean: rule 12 says the rail's identity decides and the invoice's bytes do not; no change beyond the sentence.
5. **An answer that changes with the chain handed** (the cMIP, rule 9; rule O11). A proof valid on one chain handed is unknown on another after a rewrite; rule 9 maps unknown to unchecked. Lean: a sentence in rule 9 that the verifier answers from the chain the client hands now and keeps no earlier answer (the frame, §5), so that no cMIP or client adds a memory.
6. **Overpayment differs by rail** (the cMIP, rule 4(l); rules L12 and O12). Lightning states the invoice's amount and cannot read more; the chain reads the output exactly and refuses more. Lean: rule 4(l) says the margin and what the rail can read of it are the Module's, and asks each Module to say which; both texts now do.
7. **A unit finer than the chain's** (the cMIP, rule 4(c); rule L3; S-P2 item 2). Lean: rule 4(c) says one unit per network per Module, and a Module that reads a finer unit of the rail says how it rounds, or refuses the fraction as these do.
8. **What the proof reveals beyond the answer** (the cMIP, rule 4(n), part 9). The on-chain proof shows the paying coins to anyone shown the receipt. Lean: the display shape of part 9 gains "the proof shows: <what the Module's part 14 names>", client conformance, so that DubWeb's principle 10 can be kept by the client.
9. **Rule 3's ground** (the cMIP, rule 3; rules L2 and O2). Rule 3 cites Development, rule 20 for the fields standing over the words; the lead's correction, in the prompt, puts the ground in Money's §2. Lean: rule 3 cites Money's §2 and keeps Development, rule 5 for the words; Development, rule 20 leaves the cMIP.

## 5. Findings for the MOR lead

One batch, through the Dubsar Suite lead; each INFERRED, with the line and DubPay's lean. The payment report's findings 2, 3 and 10 stand and are not repeated.

1. **Task 6's "fresh receiving address"** (Money, §5, task 6's row: "Each rail Module defines how a fresh receiving address is obtained from a vault entry's source"). On the chain the fresh thing is an address; on Lightning the address, the node key, is fixed and the fresh thing is the invoice. Rule L5 reads the row as "a fresh request of the rail, from the source". Lean: the row says "a fresh receiving address, or the rail's fresh request", one clause.
2. **A proof the payee alone can produce** (the frame, §6: "A record of status or of money counts only with something the one it benefits could not have produced alone"; Money, rule 11: the payee's and the payer's receipts "stand on equal footing"). On Lightning the payee's node issues the invoice and holds the preimage from the start; on the chain the payee can pay its own address under its own request. A payee's receipt on either rail is a record of money the payee could have produced alone, so by §6 it counts only with something else: the payer's receipt or the agreement's act. Rules L14 and O14 state it as a cost. Lean: Money's rule 11 says in one sentence what a payee's receipt alone is, "that money arrived where the payee says, which the payee could show alone", and leaves what it counts for to Agreements.
3. **The entry for a refund** (Money, rule 16, the refund route "in a receipt the payer brings in"; rule 5(a), "the entry the rail Module's answer states as paid"). For a refund the entry is the route's `address`, which no pointer and no vault holds. Lean: one clause in rule 16: "the route's address stands as the entry paid".
4. **Who names tags under `MOR/`** (the frame, §3: tags begin `MOR/`; S-P1, S-E1, S-E2). The frame says what the core hashes under and not who may make a tag for a Module's or a cMIP's own hash. The payment report's finding 3 asks for the cMIP's; the Modules need the same. Lean: one line in §3: a Module's tags under `MOR/module/<name>/`, a cMIP's under `MOR/cmip/<name>/`, fixed at the test by fire, and no line of the core.
5. **The two lines that moved on MOR main since the pin, where a Module touches them.** (1) Agreements' task 18 row (`21b5e29a`): the pin says "the payer is the identity the invoice names in `to`"; main says "the payer is the identity, or the agreement by its root, that the invoice names in `payer`". Rules L14 and O14 read the payer from the invoice's `payer` (Money, rule 12), as main has it; the Module's words name no field of the invoice. (2) Money's §2 `rail` line (`f5858da0`): the pin says "A list of `rails`, or of a vault's entries, with an entry twice is outside the format: not a Money act."; main says "A list of `rails` with an entry twice is outside the format: not a Money act; of a vault's entries, Outside a declaration's form, above." Rules L4 and O4 and the Modules' address forms say nothing of a duplicate, which is the format's; both readings leave the Modules as they are. No finding beyond naming them; both are re-read at the pin.

## 6. Questions for the Dubsar Suite lead

With leans; each INFERRED.

1. **The nonce** (rule O5; S-E1): 16 bytes, drawn by the payer's client, first in the proof, hashed raw after the commitment under a tag of the Module's? Lean: yes; his item 13 ("No need for more bytes if less can do") read as 16 and not 32.
2. **The request message** (rule O8; S-E2): over the contract alone at N, the confirmations as 8 bytes big-endian only where the request names more? Lean: yes; a request at N carries no number and the two forms cannot collide.
3. **Testnet's successor** (rule L1, O1; S-E3): network 1 named once by the units Module's next draft, the rail Modules carrying the number alone? Lean: yes.
4. **Whole satoshis only** (rule L3; S-P2 item 2): no millisatoshi unit on either rail? Lean: yes; the other reading is in part 22 of the Lightning text.
5. **Unknown for an unknown even feature bit** (rule L7, step 7): unknown, not valid on the signature and preimage alone? Lean: unknown; a later Module that knows the bit answers.
6. **Unknown after a rewrite deeper than k** (rule O11): the answer from the chain handed now, "a payment counted stays counted" gone? Lean: yes, from the frame's §5; a MOR finding is not raised, since no line of the core keeps an answer.
7. **The payee's own proof** (rules L14 and O14): valid on the proof, the cost stated, what it is worth left to Money and Agreements? Lean: yes; finding 2 to the MOR lead carries the rest.
8. **The floor** (rule O12): stated as the network's relay policy and not read by the rule? Lean: yes; a payment below it cannot be made, so no rule is needed to refuse one that was.
9. **One checker for both Modules** with the rules read out of the texts by their bold numbers: keep for the clocks' and units' next drafts too? Lean: keep; a case that names a rule the text lacks fails.
10. **The header source's name in the answer** (rule O7; S-B1): carried with pending as well as valid and unknown, as the vectors have it (case O11)? Lean: yes; every answer that read the chain says whose chain.

## 7. What the code half after the pin must build, per Module

Lists, no code; the crates of draft 3 are the start and not the rule.

**Lightning rail (`modules/lightning/`):**
- The proof form's deterministic CBOR decode (rule L6): `[invoice, ? preimage]`, anything else invalid.
- A BOLT 11 decoder: bech32 with the long-string checksum, the prefix to a network number, the amount to millisatoshi, the tagged fields `p`, `h`, `d`, `n`, `9` and the rest skipped by length, signature recovery to a key, `n` compared where present (rule L7, steps 2 to 7).
- The feature bits known (8, 14, 16, 48) and the unknown even bit to unknown.
- SHA-256 of the preimage against `p` (step 9).
- The answer shape (rule L10) with the fingerprint from the specification act's id, the amount in the unit named, the entry bytes handed back, the payment hash.
- The address form's decode (rule L4) and the source's, the same (rule L5).
- The vectors made real: a regtest pair of nodes issuing the invoices the cases name, their bytes replacing the test names in a second vectors file, the checker's stand-ins replaced by the decoder's reads; the mutants kept.
- Client conformance (part 18): the hand-back shapes in words, no node key in the client, the invoice fetched by the payer's client and the proof crossing without keys.

**On-chain Bitcoin rail (`modules/onchain/`):**
- The proof form's decode (rule O6): `[nonce 16, request, ? paid]`, the two request forms, Bitcoin's byte order for txid and headers.
- The contract hash under S-E1's tag and the request message under S-E2's; BIP 340 verification under the request key (rules O5, O8).
- `lift_x`, `TapTweak`, `TapBranch` and the output's key compared (rule O7, steps 4 and 6).
- Transaction parsing without witness, the 64-byte refusal, the txid, the output's value exactly (step 6).
- The Merkle branch with the canonical index (CVE-2012-2459), header parsing, chaining and the target (step 8; rule O9).
- The chain followed: signet's genesis block and its headers, regtest any start, the header source as a named input and the party carried; the block on the chain, the later headers compared, the count from the block (step 9 and 10; rule O11).
- The depth: N = 6, k the request's where named, "j of k", more than k invalid.
- The answer shape (rule O10) with the party or none.
- The nonce from the client's CSPRNG, 128 bits, and the request fetched by the payer's client (part 18).
- The vectors made real on regtest: the transactions, blocks and headers the cases name, the reorganisation case mined twice, the twin-index case built by hand.

## 8. What DubWeb's standard needs, per Module

For a receipt a stranger reads (DubWeb's principle 10: "The person who paid is never shown"):

- **Both:** the rail by the Module's words; the Module's word marked as the Module's, apart from the frame's (the frame, §5); the party by its name or "own node"; the amount by the unit's words; the entry as the Module stated it, address or source, never resolved to a person; the payment's identity; the stated cost the Module's part 14 names, shown as a line.
- **Lightning:** the payment hash is the identity of the payment and the one thing of the rail a receipt shows; where it appears in an open book is the seam act of the three Dubs that DubWeb holds until the pin (`docs/dubs/dubweb.md`, principle 10); the proof carries nothing of the payer, so DubWeb shows no payer from it.
- **On-chain:** the proof carries the transaction, and the transaction's inputs are the payer's coins; DubWeb must show the payment as `[txid, output]` and never derive, link or show an address or an identity from the inputs; the explorer question (part 14: an explorer or an Electrum server asked by address learns the address) is the client's cost, stated to the reader where the client asks one.

## 9. What the stranger's read should look at first

1. **Rule O5 and S-E1**: whether the nonce in the proof lets a stranger shown two receipts link two payments of one commitment (it does not without the nonce; with the proof, the contract is recomputable, as it must be).
2. **Rules L8 and O8** against the cMIP's rule 6: whether "carries" is met by a binding (finding 1 to the cMIP).
3. **Rule O11**: unknown after a rewrite deeper than k, and whether any reader needs the earlier answer.
4. **Rule L7, step 7**: unknown for an unknown feature bit, against the alternative of valid.
5. **The vectors' `reads`**: whether the stand-ins are what a real decoder gives, field by field; a stand-in that a decoder could not produce is a flaw of the vectors.
6. **Rules L14 and O14**: what a payee's own proof is, against the frame's §6 (finding 2 to the MOR lead).

## 10. Where the prompt and the MIR differ; where the prompt and the cMIP differ

- **The MIR wins** where they differ. Nothing of substance: every rule, section, task and field the prompt named was found in the rewrite at the pin as the prompt read it (the citations script, 104 of 104).
- **The cMIP's draft 1 wins** where the prompt and it differ, and one place differs. The cMIP's rule 3 grounds "where the words and the fields disagree, the fields stand" on Development, rule 20; the prompt carries the lead's correction, taken from DubPay, that the ground is Money's §2 ("the payment cMIP reads them from the specification, never from the Module's code"), and asks the Modules to cite Money's §2 for it and not Development's rule. The prompt's own instruction decides here: both texts cite Money's §2 in rules L2 and O2 and cite Development, rule 20 nowhere; the cMIP's draft 2 moves the ground (finding 9 above). Nothing else differs: the prompt's fifteen lines are rule 4's (a) to (o) in its order, and the answer shape the prompt gives is the vectors' `module_answers` shape of the cMIP's draft 1.
- **The lead's answers** (30 December, 16:58) are followed as DubPay's ground, to check: answer 2 (freshness the Module's, in the proof form, never in the commitment) decides rule O5; answer 3 (the entry stated is the address or source bytes) decides rules L10 and O10; answer 8 ("not asked" the checker's word) decides the checker's who-paid cases.

## 11. Checks before the push, COUNTED

| Check | Result |
|---|---|
| Every cited rule, section, task, field and stand-in exists (`check-citations.mjs`, the MIR at `dcde58a7` passed in) | 104 distinct citations, 104 found |
| Every stand-in named has its file: S-E1 to S-E3 on the branch, S-P1, S-P2, S-P3, S-A2, S-B1 on main | 8 of 8 (the citations script asks git for main's) |
| Every vector names a rule the text carries, every rule has a vector | 72 cases over 28 rules, none without |
| Checker rerun from a fresh copy | 72 cases, 72 match; 56 mutants over 28 rules; none unkilled; no flip uncaught |
| No line ends in a space, in every file written or changed | 0 lines |
| Nothing forbidden: no key, signing words or key file; test identities and test amounts only, networks 2 and 3; no onion, server or node address, port, endpoint, explorer, Electrum, header-service or wallet address; nothing of the hosts' folders or the research copy; his personal name nowhere | grep over the diff: 0 hits |
| Only the two Module files, two README rows, `reports/dubpay/wave-1/rails/` and `tools/dubpay/wave-1/rails/` on the branch | `git status`: 2 changed, 2 directories added, nothing else |
| The cMIP's draft 1, the clock Modules, the units Module and the Modules' code unchanged | `git diff --stat` against main shows none of them |
