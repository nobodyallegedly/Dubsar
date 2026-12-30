# The two clock Modules under the anchoring cMIP, draft 1: the session's report

*DubPay, wave 1 B, 30 December 2026. Built on the anchoring cMIP, draft 1 (claude/dubpay-w1-a-anchoring-cmip, ecedcf2), on the MIR's rewrite at MOR main `f9875d9f`, `docs/mir/next/MIR.md`, sha256 `b863dcd4…`: a draft on a draft, not a frozen core. Licence: CC BY 4.0 (`LICENSE-DOCS`); the two scripts MIT or Apache 2.0. Marks: TRACED (to a rule or a line), COUNTED (by a script that can be rerun), INFERRED (this session's). Nothing here is decided. For Nobody, allegedly, through DubPay's reread and the Dubsar Suite lead's.*

## 1. What was written, by section

Two texts, each opening with "In plain words", then the title line the prompt fixed, then the two warnings in a box, then sixteen parts in the prompt's order, each marked TRACED, "the lead's cut, to check" or INFERRED:

**`modules/module-bitcoin-clock-draft-4.md`**, draft 3 the ground where the lead's cut is silent. 1, what it implements (field 5 `cmip-anchoring-draft-1`; its own act id S-B3). 2, rule B1: the record one network's chain of blocks; a point `[ height, block hash ]`, the height the whole number; never the block's time. 3, rule B2: `params = network`, 0 to 3 by number, only 2 and 3 tested, no address ever. 4, rule B3: the entry, draft 3's batch anchor restated in draft 1's words, the leaf of act id and blind (the blind's reason stated: the reading's lesson 6), the tree with the count bound, the Taproot tweak as the rail Module's; the tags the Module's own (INFERRED). 5, rule B4: the proof in CDDL, `block` required and one header, the depth read from the chain handed (INFERRED, draft 3's six headers the other reading). 6, rule B5: the chain followed, what the client hands, what a reader trusts: proof of work with its own node, else the header source as trusted party, named by role, the client naming the party (S-B1); rule B6: the check in seven steps and the word for each. 7, rule B7: accepts and produces, the four words with the fingerprint and the trusted party; the reach the tip (INFERRED). 8, rule B8: by height, then by the transaction's position in the block; two in one transaction not ordered. 9, rule B9: the span `b.height − a.height`, a count of blocks. 10, rule B10: the depth six as a cost, the rewrite cost stated with draft 3's facts. 11, rule B11: no margin. 12, rule B12: what it proves and does not; a block says nothing of an act that names it. 13, costs, one a line. 14, field 6: S-A2 named. 15, what left since draft 3, by name. 16, the other reading of every INFERRED line.

**`modules/module-clock-timestamp-draft-3.md`**, draft 2 the ground. 1, what it implements (field 5; S-B3; field 3 open). 2, rule T1: the record one server's log, a point `uint` seconds, whole; whether a MOR identity's log is "outside MOR" sent to the MOR lead. 3, rule T2: `params = server`, an identity hash, no address. 4, rule T3: the entry is the server's signature over the stamp hash of `[ act, time ]` under the Module's tag; what becomes of draft 2's stamp act: the server's publication of its log, not the proof (INFERRED, the lean labelled, the other reading given). 5, rule T4: the proof `bstr .size 64` (S-B2's lean, labelled). 6, rule T5: the server's chain as handed, the server the trusted party, "the server's word is the record" in so many words; rule T6: the check in three steps. 7, rule T7: the words, never pending; the reach from the latest stamp handed, over an act or over no act (INFERRED). 8, rule T8: by time; one second not ordered; two servers never. 9, rule T9: the span `b − a` seconds. 10, rule T10: no depth; every key the chain bound counts, a rotation or an end stated as a cost (INFERRED). 11, rule T11: no margin; the radius a later reading. 12, rule T12: what it proves and does not; a knot; a feed outside an agreement is the client's own ordering, his two lines of 13 October in the text. 13 to 16 as the Bitcoin text's.

**Where the prompt and draft 1 differed**, draft 1 was followed: the brief's "a point is a stamp, the server's signature over the act id and its time" is read with draft 1's rule 10 and rule 3, the point being the time and the stamp the proof. **Where draft 1 and the rewrite at `f9875d9f` differ**: nothing was found in what these two Modules rest on. The rewrite has moved since (§5, finding 1).

`modules/README.md` gains the two rows and nothing else.

## 2. The checker

`tools/dubpay/wave-1/clocks/check-draft-1.mjs`, plain Node, no dependency; its first lines say it checks the two texts against their vectors, is no verifier of the core, checks no signature, chain or proof bytes (a proof's truth is a stand-in the case states), and names tasks 11 and 23 as what the Modules serve. Rerun from a fresh copy of the two folders on 30 December 2026 (Node v22.24.0), it printed:

```
50 cases, 50 match
63 mutants over 24 rules
```

and "Readings no case tells apart: none. Flipped expectations not caught: none." Every rule has at least one mutant written in plain words, a reading another session could take (39 readings), and for every rule one case's expected answer is flipped and the mismatch confirmed (24 flips). COUNTED.

**Coverage, COUNTED by the checker:** 24 rules in the two texts, B1 to B12 and T1 to T12; 50 cases, every one naming a rule of its Module as its primary; every rule has at least one case (B8 five; B5, T7 and T8 four; B2, B10 three). The words produced, by the cases that expect them: entered 7, not entered 10, cannot tell 8, pending 1, ordered 4, not ordered 2, no order 1, earlier 2, span 2, no span 1, reach 4, no margin 2, not an anchoring 2; the checker's own two, "not this Module's answer" 3 (two records) and "the client's own ordering" 1 (a feed). The cases the prompt asked for are B02, B03, B04, B05, B06, B07, B08, B09, B10 and T02, T03, T04, T05, T06, T07, T08.

**Citations, COUNTED by `tools/dubpay/wave-1/clocks/check-citations.mjs`**, run over the two texts, the three stand-ins, the vectors and this report against the rewrite at `f9875d9f` and draft 1 at `ecedcf2`: 85 distinct citations (the cMIP's rules and stand-ins, Agreements' numbered rules, Development's, Identity's and Money's rules, the frame's and the parts' sections, Development's fields, tasks, and the Modules' own rules), every one found.

## 3. The stand-ins, by name

- **S-B1**, `stand-ins/S-B1-header-source-trust.md` (rules B5, B6): what a reader with no node trusts, and how the Module names a party the reader chooses without naming a service; waits for the cMIP's draft 2 on rule 12 and for the lead. Lean: by role, the client naming the party beside the answer.
- **S-B2**, `stand-ins/S-B2-stamp-form.md` (rules T3, T4, T6, T10): the stamp's form where draft 2's stamp act and draft 1's proof part ways; waits for the MOR lead (a signing key signing bytes that are no act, inside a payload; what a rotation and the end do to them) and for the lead's choice. Lean: the bare signature.
- **S-B3**, `stand-ins/S-B3-the-modules-act-ids.md` (part 1 of each text): the two Modules' own act ids; `mod-bitcoin-clock-draft-4` and `mod-timestamp-clock-draft-3` stand for them.
- **S-A2**, the cMIP's (`reports/dubpay/wave-1/anchoring/stand-ins/S-A2-modules-machine.md`): field 6 of each Module, named in part 14 of each text and not filled; not duplicated here.

## 4. Findings for the cMIP's draft 2

DubPay's, each INFERRED, with the rule and this session's lean. Nothing of draft 1 was changed.

1. **Rule 12 and a party the reader chooses.** The rule asks that the trusted party stand "named in the Module's words"; a header source is the reader's choice, not the Module's, and the Module can name only its role (S-B1). Lean: rule 12 to add "or, where the party is the reader's own choice, the Module's words name its role and bind the client to name the party beside every answer".
2. **No word for a proof not in its form** (rules 11, 17, 18). Lean: not entered, "the proof shows no entry", read into not yet anchored; rule 11 to list it among not entered's grounds.
3. **Rule 4 and a point whose block is gone** (rule B10's cost). "The earlier point stands" presumes points that stay; after a rewrite deeper than the depth the earlier carrier's proof answers not entered. Lean: the earlier point stands among the carriers the Module answers entered for, and a carrier answered not entered anchors nothing (rule 17), whatever its point.
4. **Rule 14's "points are whole numbers" and a pair point** (rule B1). The Bitcoin clock's point is `[ height, block ]`. Lean: "a Module whose words name a whole number in its point, by which it compares".
5. **Rule 19's order within a point rests on the proof bytes** (rule B8: the transaction's position is in the proof). Lean: rule 11 to let a Module produce the order of two entries at one point as a word of its own, and rule 19 to read it.
6. **The reach's form, and what the client hands for it** (rules 11 and 15). The Bitcoin clock's reach is a point of the chain handed; the timestamp clock's needs stamps the client hands, a stamp over no act among them (rule T7), which rule 11's "what the client hands it of the record" does not name. Lean: rule 11 to say "and, for the reach, what its words name".
7. **A point at a span, for rule 15's comparison** (rule B9). A height alone compares; its block hash is not known until the chain reaches it. Lean: rule 15 to say a point computed from a span is written as the Module's words say for comparison.
8. **Rule 10 and the depth of a Module without one** (rule T10). "When an entry counts, its own depth, stated as its cost": the timestamp clock has none and the cost is elsewhere, in the server's keys. Lean: "its depth, where it has one, and the cost that stands in its place where it has none".

## 5. Findings for the MOR lead

One batch, through the Dubsar Suite lead; each INFERRED but the first, which is COUNTED.

1. *Withdrawn by DubPay at the reread, 30 December 2026 (COUNTED by `git log` and `git merge-base` in MOR): `1fd7fd55` (17:16) is the older commit and `f9875d9f` (18:47) the newer, the one that added the sentence on his word "Agreed. Exclusion is enough"; `PINS.md` names `f9875d9f`, not `1fd7fd55`; and the sentence stands at MOR main `390743ca` this morning. The session read the diff in the wrong direction. The finding below is kept as the session wrote it, for the record; nothing of it is sent.* **Rule 5.9.5 lost the carrier's sentence between `f9875d9f` and `1fd7fd55`**, the rewrite `PINS.md` names since 29 December (MOR's merge of pull request 788, "lead housekeeping after queue"). COUNTED by `git diff f9875d9f 1fd7fd55 -- docs/mir/next/MIR.md` on 30 December 2026: 10 hunks, 20 lines; among them 5.9.5 drops "A Statement that carries an act's anchoring is read by the anchoring task (task 11) and is not an act this rule counts.", and the sentence stands nowhere else in the text at `1fd7fd55`. Draft 1's rule 5 and his word of 29 December, "Agreed. Exclusion is enough", rest on it. The other hunks that touch Agreements reword 5.4.2(a), 5.11.5 and 5.13.1 and add kind 1 to the Statements whose `content` is never written; none touches what the two Modules say. Lean: ask whether the sentence was dropped on purpose; if it was, draft 2 of the cMIP needs another ground for the carrier counting for nothing under the Terms, and the brief's §2 is out of date.
2. **A signing key signing bytes that are no act, inside a payload** (the frame, §3, "A signature inside a payload signs what its format says it signs"; Identity, §2, the signing key "signs an identity's acts"). The timestamp clock's proof is such a signature (S-B2). Lean: allowed, under a tag of the Module's; and a line in Identity saying what a rotation and the end do to such a signature, which lies in no sequence (the Module's lean: nothing, stated as a cost).
3. **Whether a MOR identity's log is "a record outside MOR"** (the frame, §3, Anchoring; rule T1). Lean: it is, since no act of the core makes a stamp and no layer reads one; a word in the frame's definition would close it.
4. **A Module's own act types** (Development, rule 16, "A cMIP MAY define act types of its own"; the Kinds table lets a Module carry field 3). The timestamp clock keeps draft 2's stamp act as the server's publication, an act type of a Module's. Lean: rule 16 to read "a cMIP or a Module", the act read under the cMIP the Module works under.
5. **An act anchored, then not** (5.9.5: "Anchored to a record, in this part, means that the anchoring task answers that the act is in that record, at a point of it"). The Bitcoin clock's answer changes after a rewrite deeper than its depth, and the part says what "anchored late" is and not what "anchored, then not" is. Lean: a line that an act is anchored as the task answers from what the verifier now holds, and that an answer that changes is given as anchored with both chains named through the Module.

## 6. Questions for the Dubsar Suite lead

With leans; each INFERRED.

1. **The stamp's form** (S-B2): the bare signature, the stamp act with the act's place, or both? Lean: the bare signature, once the MOR lead answers finding 2; the stamp act kept as the publication.
2. **The header source by role** (S-B1, rule B5): accept the lean, or require a node of every reader of the Bitcoin clock? Lean: the lean; a phone has no node.
3. **The word for a proof not in its form** (rules B6, T6): not entered, or cannot tell? Lean: not entered; a carrier that cannot be read should leave the act not yet anchored, not unchecked.
4. **The tags** (rules B3, T3): the Modules' own strings as written, or draft 3's kept? Lean: as written.
5. **The depth six and the reach as the tip** (rules B7, B10). Lean: as written; DubLaw says whether its deadlines want the reach less the depth.
6. **Every bound key counts** (rule T10), or the current key alone? Lean: every bound key, the cost stated; the other reading makes the server's key-keeping every agreement's risk.
7. **The rewrite commit the texts are re-read on**: `f9875d9f`, as draft 1, or `1fd7fd55`, as `PINS.md`? Lean: stay on `f9875d9f` with draft 1 until finding 1 is answered, then move the cMIP and both Modules together. *DubPay at the reread: moot; `PINS.md` names `f9875d9f`, and the sentence stands at main (finding 1, withdrawn).*
8. **Draft 2's stamp act kept as the server's publication** (rule T3), or dropped whole? Lean: kept; the reach needs a place to find stamps.

## 7. What the code half after the pin must build

**The Bitcoin clock** (Rust, `modules/onchain`, from the rail's code): the three tagged hashes and the tree with the count bound; the Taproot tweak by the root, the rail's own; the proof's encoding and decoding as rule B4's CDDL, in the core's deterministic CBOR; the chain followed, the rail's header chain reader with the genesis checked per network; the check of rule B6 as one function returning the Module's words, the trusted party passed in by the client; the comparison, the order within a block, the span and the reach of rules B7 to B9; a batcher that makes a batch of one with its own key on regtest or signet and signs the carrier as a Statement within given Terms, a program and no service; the end-to-end test on regtest with a rewrite deeper than six, and a smoke test on signet; the vectors of `vectors-draft-1.json` with bytes in place of the test names, the same ids kept; the client's naming of its header source beside every answer (S-B1).

**The timestamp clock** (TypeScript, `modules/timestamp`): the stamp hash under its tag and the signature under scheme 1 with the server's signing key; the check of rule T6 with a reader of the server's chain that lists the signing keys counting chain acts bound, the end and the rotations noted; the reach from stamps over acts and over no act; the server program that signs a stamp on request and a stamp over no act at its own pace, and that publishes its log as draft 2's stamp act where its operator wants it; the carrier made by the client that anchors, as a Statement within given Terms; the vectors with bytes; and, where S-B2 resolves to the stamp act, the second check in place of the first.

## 8. What DubWeb's standard needs from each

INFERRED, for the header's A4 and the verifier's answer beside it (the cMIP, part 9):

- **A point.** Bitcoin: "block <height> on <regtest | signet>", the block hash in the frame's human form of a hash on request, never the block's time as the point; and, while pending, "<n> of 6 blocks". Timestamp: the second as a UTC date and time, marked "the server's time", with the server named.
- **A record.** From the carrier's pair and the Module's name (the cMIP, part 9): "the <regtest | signet> chain, read by the Bitcoin clock Module" or "the log of server <identity, short>, read by the timestamp clock Module"; and the A4 line's `mrec` beside it.
- **A trusted party.** Bitcoin: "read from the headers <source> handed" where the client names a header source, or "read against this device's own node"; never an address. Timestamp: "the server's word", the server's identity named, and the chain's facts where the Module gives them: "the server has rotated since", "the server has ended".
- **The words.** entered as "anchored at <point> on <record>"; pending as "not yet anchored: <n> of 6 blocks"; not entered with its reason, "the block is not on the chain followed" or "the proof shows no entry" or "no key of the server signed it"; cannot tell as "unchecked: <what is lacking>". A feed ordered by stamps outside any Terms says "ordered by <server>, this page's own order", never "anchored".

## 9. Checks before the push, COUNTED

Every cited rule, task, section, field and stand-in exists in the texts cited (`check-citations.mjs`, §2: 85 of 85); every stand-in named has its file (three, `ls`), S-A2 the cMIP's; every vector names a rule and every rule has a vector (the checker, §2: 24 rules, 50 cases); the checker reruns clean from a fresh copy and fails on each mutant (§2); no line ends in a space (`grep`); nothing forbidden (no key, no address, no port, no onion name, no real money, test names only, the networks by number); only `modules/module-bitcoin-clock-draft-4.md`, `modules/module-clock-timestamp-draft-3.md`, the two rows of `modules/README.md`, `reports/dubpay/wave-1/clocks/` and `tools/dubpay/wave-1/clocks/` on the branch (`git status`).
