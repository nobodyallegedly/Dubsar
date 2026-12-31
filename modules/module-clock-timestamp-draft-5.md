# Module: Timestamp clock, draft 5

## In plain words

A timestamp clock is one server, an ordinary MOR identity, that signs a stamp: "this act id, at this time". The server's log of what it has signed is the record; a point of it is a time in whole seconds; an act is entered at a point where the server has signed the act id with that time. The proof is the server's signature, 64 bytes, carried in the carrier the anchoring cMIP defines. A reader checks the signature against the server's identity chain and nothing else: this Module says in so many words that the server's word is the record. A stamp proves that the server signed, never that the time is true, and it proves nothing to anyone who does not accept that server's word.

That is enough where nothing is at stake, and it is why this clock exists. In the words of Nobody, allegedly, 13 October 2026: "A feed like the public feed could easily rely on a dumb anchoring." And: "Anchoring precision and probability only matter when there is something to protect." Where something is to protect, a payment, a sale, a deadline that moves money, the parties name a record whose word rests on no one operator: the Bitcoin clock Module. Draft 3 was the timestamp clock rewritten under the anchoring cMIP's draft 1 and the MIR's rewrite, and draft 4 placed the answers of 30 December in it: one server's log is a record outside MOR like any other, the bare signature stands as the proof, and the server may publish its log in an act type of this Module's own. Draft 5 is draft 4 with two more answers placed in it, and no rule of it is new. The act by which a server publishes its log now has its form written here: a list of what the server stamped and when, each with the server's signature, so that a reader handed that act can check for itself how far the log has come. And every signing key the server's identity has bound goes on counting. It is built on a draft of a draft, and the warnings over Agreements stand over it.

## The title line

Built on the anchoring cMIP, draft 1 (claude/dubpay-w1-a-anchoring-cmip, ecedcf2), on the MIR's rewrite at MOR main dcde58a7, sha256 f2360d96…: a draft on a draft, not a frozen core

*DubPay, wave 1 G, 30 December 2026: draft 4 (`module-clock-timestamp-draft-4.md`; wave 1 C) with the Dubsar Suite lead's two answers of 14:59 placed in it through DubPay's session prompt, a pass and not a rewrite, the ground unchanged. Draft 4 was draft 3 (`module-clock-timestamp-draft-3.md`; wave 1 B, from the Dubsar Suite lead's brief of 29 December, `reports/lead/briefs/2026-12-29-anchoring-cmip-brief.md`, §4) with the earlier answers of 30 December. Draft 2 (`module-clock-timestamp-draft-2.md`) is the ground where the lead's cut is silent. Licence: CC BY 4.0 (`LICENSE-DOCS`). Every section is marked TRACED (to the cMIP's draft 1 or to the rewrite), "the lead's cut, to check" (the brief's §4), "the Dubsar Suite lead, 30 December, on DubPay's question N, to check" (the lead's answers to the eight questions of draft 3's report, §6), "the Dubsar Suite lead's answer, 30 December, to check" (the lead's two answers of 14:59, to the two questions of draft 4's report, §7), "his word, 30 December" (K2, K3 and K4, in MOR's ledger, the Then lines of 12:03 to 12:18), "under K1" (the MOR lead's reading of the same day, a confirmation needing nothing) or INFERRED (DubPay's sessions'); nothing here is decided by a session. Stand-ins are in `reports/dubpay/wave-1/clocks/stand-ins/`, one file each, never folded into this text: S-B3 (this Module's own act id) is DubPay's; S-A2 (the Modules' machine) is the cMIP's, named here and not duplicated. The vectors are `reports/dubpay/wave-1/clocks/vectors-draft-3.json`, the checker `tools/dubpay/wave-1/clocks/check-draft-3.mjs`; the session's report is `reports/dubpay/wave-1/clocks/report-draft-3.md`.*

## The warning, first

> **Agreements is not to be used bare.** In the words of Nobody, allegedly: **"This version of agreements is not to be used bare. Big warning needs to be placed on it."** and **"If agreements it’s always a cMIP"**.
>
> This Module is built on the anchoring cMIP, draft 1 (claude/dubpay-w1-a-anchoring-cmip, ecedcf2), on the MIR's rewrite at MOR main `dcde58a7`, sha256 `f2360d96…`, a draft under his read, not a frozen core: a draft on a draft. Every rule number below is draft 1's or the rewrite's and is re-read at the pin.

## 1. What it implements

TRACED. A Module is a specification act of kind 1 (Development, §3, Kinds), whose field 5 names "the cMIP the Module implements, by its specification act's act id" (Development, §3, field 5; Development, rule 9). This Module's field 5 names **the anchoring cMIP, draft 1**, whose act id does not exist yet: the cMIP's stand-in S-A4 writes `cmip-anchoring-draft-1` as the test name standing for it, and so does this text. A verifier reads this Module's answers "only under that cMIP's rules, in the Module's own words, kept apart from the frame's" (Development, rule 9); this Module's words are the ones the cMIP's rule 11 asks for (part 7). Its own act id, by which the record identifier names it (the cMIP, rule 1), is **stand-in S-B3**: `mod-timestamp-clock-draft-5` stands for it in the vectors. Field 0 is 1; field 9 the Text act of these words; no field 2, a Module filling no task of its own; field 3 lists one act type, this Module's own: the stamp act, type 1, the server's publication of its log and never the proof (rules T3 and T4), since "A cMIP or a Module MAY define act types of its own, listed in field 3 for discovery" (Development, rule 16, at dcde58a7; his word, 30 December, K3: "K3 agreed."), its format written in rule T3 and never read from field 3 (Development, rules 2 and 5); field 6 is part 14. Two lines of draft 1 are overtaken by the rewrite at dcde58a7 and are on its draft 2's list, named here and not applied: the last sentences of the cMIP's rule 5, on keepers, and "a copy held from elsewhere than the keepers" in the cMIP's rule 17. Where Terms name a record, "the keepers they name condition nothing" (Agreements, 5.9.2), and nothing in this Module rests on a keeper.

## 2. The record, and what a point is

**Rule T1** (the lead's cut, to check: "the record is one server's log"; the point's form draft 2's, restated; the record outside MOR as the MIR at dcde58a7 says it, the frame, §3, his word, 30 December, K2). **The record** is one server's log: everything that one identity, the server the parameters name (rule T2), has signed as a stamp (rule T3). It is kept by the server, written by the server alone, and read by anyone who holds a stamp. A log written by a MOR identity's signing key is "a record outside MOR, one the core neither defines nor reads, a chain, a log or a service read through its Module (§6)" (the frame, §3, Anchoring), here a log: no act of the core makes a stamp, no layer reads one, and the time it carries is the server's. Draft 3 asked it of the MOR lead; it is settled, in the words of Nobody, allegedly, 30 December 2026: "K2 yes, the module is the link, gotta trust the module." **A point** is a time:

```cddl
point = uint   ; seconds since 1 January 1970 at midnight UTC, whole, leap seconds not counted (Unix time)
```

This Module's points are whole numbers in the sense of the cMIP's rule 14: a count of the server's seconds. The time is the server's own word: whatever its clock said, or whatever it chose to write.

## 3. The parameters

**Rule T2** (the lead's cut, to check: "the server is the trusted party, named"; the CDDL INFERRED). The parameters, the cMIP's rule 1's `params`, are the server, by its identity hash, and nothing else:

```cddl
params = server
server = hash   ; the identity hash of the server: the act id of its genesis (Identity, rule 1)
```

The record identifier, Terms' field 9, is the cMIP's rule 1 over the pair of this Module's act id and `server`, its recipe the cMIP's stand-in S-A1: one record per server, so two servers' stamps never compare (the cMIP, rule 13). No address of the server is a parameter or appears in any text of Dubsar: the server is named by its identity hash, in the vectors by a test name standing for one, and how a client reaches it is Envelopes' and the server's own business, never this Module's.

## 4. The entry

**Rule T3** (the lead's cut, to check: "a point is a stamp, the server's signature over the act id and its time"; the form, the bare signature, the Dubsar Suite lead, 30 December, on DubPay's question 1, to check, with K1; the tag as written, the Dubsar Suite lead, 30 December, on DubPay's question 4, to check; the stamp act kept as the server's publication, the Dubsar Suite lead, 30 December, on DubPay's question 8, to check, its type this Module's own on his word, 30 December, K3, and its format the Dubsar Suite lead's answer, 30 December, to check). An act id is **entered** at a point where the server has signed, with its signing key, that act id with that time: the **stamp**. What the server signs is the stamp hash, the tagged hash (the frame, §3, Hashes in an act), under this Module's stamp tag, of the deterministic CBOR encoding of

```cddl
stamped = [ act: hash / null, time: uint ]   ; the act id stamped, and the point; null, a stamp over no act (rule T7)
```

with the signature made as an act's is under founding scheme 1, BIP-340 Schnorr over the 32 bytes of the stamp hash (Identity, §3, Identity's conventions). The stamp is no act: "A signature inside a payload signs what its format says it signs, and nothing of the frame's" (the frame, §3, Encoding), and this Module's format says an act id and a time. The stamp tag is this Module's own: `MOR/module/timestamp-clock/stamp`, beginning `MOR/` as every tag under this document does (the frame, §3; Development, rule 22); it keeps a stamp hash apart from every act id, so that a stamp signature is never an act's signature and an act's never a stamp's. The signing is the entry: there is no other log than what the server has signed, and the server's word is the record.

**The stamp act** (kept as the server's publication of its log, the Dubsar Suite lead, 30 December, on DubPay's question 8, to check; its format written here, each entry with its stamp's signature and null allowed, the Dubsar Suite lead's answer, 30 December, to check; the letter of the CDDL INFERRED). A server MAY publish what it has stamped, in a public, everyday act of its own (Identity, §2), of type 1, the only act type this Module defines, listed in field 3 (part 1). An act of it "names that specification at the inside's `spec` and the type at `type` (the frame, §3); it fills no socket and asks no task" (Development, rule 16, at dcde58a7; his word, 30 December, K3). Its payload is a list of entries, one for each stamp published:

```cddl
stamp-act = { 0 => [+ entry] }   ; the payload of type 1, a closed map (the frame, §3); at least one entry
entry = [
  act: hash / null,              ; the act id stamped; null, a stamp over no act (rule T7)
  time: uint,                    ; the point, a time in whole seconds (rule T1)
  ? signature: bstr              ; the stamp's signature over this act id and this time, the 64 bytes rule T4 gives as the proof
]
```

- **What a reader takes from it.** A reader who fetches the server's acts from its relays finds there which act ids it stamped, and when. Handed a stamp act, this Module reads from it the stamps the reach needs (rule T7), each entry checked by its own signature, as rule T6 checks a proof, the entry's act id and time standing where the carrier's act and point stand.
- **An entry that does not check is not read.** Where an entry lacks its signature, or its signature does not check under a key rule T10 counts, this Module does not read that entry, and the reach takes nothing from it. The act's other entries are read all the same, and the act is still the server's publication. That is why the form lets an entry go without its signature: were one required, a single bare entry would put the whole act outside its form (Development, rule 2; INFERRED).
- **An entry rests on its signature, not on the act around it** (INFERRED, from rule T10). Whether the stamp act itself is valid is the verifier's to answer, by the frame's checks on every act (Development, rule 16). Where it is not, as when a rotation left it out, its entries are checked all the same, since a stamp is no act.
- **It is never the proof.** The cMIP's carrier is a Statement within the agreement (the cMIP, rule 3), with rule T4's proof bytes. A stamp act enters no act: to the core, an act id it lists is a knot and no anchoring (the frame, §3; rule T12). An entry over an act does hold the point and the proof that a carrier for that act would carry, and whoever anchors may take them from there (the cMIP, rule 5).
- **What it leaves open.** A server that publishes no stamp act is a server all the same. The list need not be complete, its order says nothing (rule T8), this Module sets no limit to its length and reads nothing of the act but its entries. The act carries no `text`: the core asks a route to a Text act of the acts of Envelopes, Money, Agreements and Development, and of no others (the frame, §4).

## 5. The proof bytes

**Rule T4** (the lead's cut, to check; the form, the bare signature, the Dubsar Suite lead, 30 December, on DubPay's question 1, to check, with K1). The carrier's `content` carries `proof: bstr` (the cMIP, rule 3): the stamp's signature, as bytes, and nothing else:

```cddl
proof = bstr .size 64   ; the server's signature, founding scheme 1, over the stamp hash of [ act, point ]
```

The act id and the point are the carrier's own `act` and `point` (the cMIP, rule 3), so the proof repeats neither; the stamp hash is recomputed from them (rule T3). Which of the server's signing keys made the signature is not written: the reader tries the keys the server's chain has bound (rule T6), which are few. A proof that is not 64 bytes shows no entry (rule T6). The form stands as the frame reads it (K1, 30 December, the MOR lead's reading, a confirmation needing nothing): a signature inside a payload, of which the core says that it signs what its format says and no more (rule T3). The key that signs it, what it binds, and what a rotation or the end does to it are this Module's to state, with its cost (rule T10).

## 6. How a reader checks an entry

**Rule T5. What it reads, what the client hands, what it trusts** (the lead's cut, to check: "the server is the trusted party, named; the cost stated in the Module's text: the server's word is the record"; the rest INFERRED). This Module reads one thing of the record: the server's signature, checked under a signing key of the server's identity as the server's identity chain binds it (Identity, §2, Signing key; Identity, rules 1 and 8, the key a genesis declares at field 0 or a rotation binds at field 2). Nothing else of the record is read: no log is fetched, no stamp act is looked for, no relay is asked, and the time is taken from the carrier's point as the server signed it.

**What the client hands** (the cMIP, rule 11): the carrier's `content`, the act id, the point and the proof; and the server's identity chain as the client holds it, resolved as Identity's rules resolve any identity's chain (Identity, rules 9, 10 and 11): the genesis and the rotations that count, and so the signing keys the counting chain acts bound. For the reach (rule T7), the stamps of this server the client holds, each as a `stamped` pair with its signature, handed by itself or as an entry of a stamp act (rule T3).

**What a reader trusts: the server, and only the server.** The server is the **trusted party** the cMIP's rule 12 asks this Module to name, and it is named in the record itself, by its identity hash (rule T2), so that it stands one step from every answer. The reader trusts the server for everything the entry says: that the time is a time at all, that the server signed when it says, that it did not sign the same act id earlier or later with another time. **The server's word is the record**: a stamp is the server's statement and this Module's answer is that statement read, as the cMIP's rule 12 has it, and never a fact about the world.

**Cannot tell** (the cMIP, rule 11): where no identity chain of the server is handed; where the chain handed cannot be read, or is another identity's, its genesis not the server the parameters name; where the chain handed stops before any signing key is bound (Identity, rule 11, no genesis held).

**Rule T6. The check** (the lead's cut, to check; the keys tried, the Dubsar Suite lead, 30 December, on DubPay's question 6, to check, under K1, and standing, as rule T10 says; the word for a proof not in its form, the Dubsar Suite lead, 30 December, on DubPay's question 3, to check; the order of the steps INFERRED). Given an act id, a point and a proof, with the server's chain, this Module checks in this order and stops at the first step that answers:

1. **The chain** (rule T5): **cannot tell** where no chain of the server is handed, or the chain handed cannot be read or is another identity's.
2. **The proof's form** (rule T4): **not entered**, "the proof shows no entry", where the proof is not 64 bytes or the point is not a whole number.
3. **The signature**: the stamp hash of `[ act id, point ]` (rule T3), checked under every signing key the server's chain bound by a counting chain act (rule T10): **entered**, at the point, where the signature is valid under one of them. Otherwise **not entered**, "no key of the server signed it": the signer is not the server the parameters name, or the bytes are no signature of these two.

There is no depth and no pending (rule T10): an entry counts once checked. "Not entered" is said of this proof: a stamp of another server is another record's entry, which this Module neither sees nor denies (the cMIP, rule 20); another proof may yet show the entry. The word for a proof not in its form is **not entered** (the Dubsar Suite lead, 30 December, on DubPay's question 3, to check), draft 1 naming none: the gap is a finding for the cMIP's draft 2.

## 7. What it accepts and produces

**Rule T7** (TRACED to the cMIP, rule 11; the reach INFERRED, as draft 1 has it). This Module accepts an act id, a point and proof bytes, as the carrier's `content` gives them, and the server's chain as rule T5 names it. It produces, in its own words and with its fingerprint, one of: **entered**, at that point; **not entered**; **cannot tell**; never pending, since it has no depth; each naming the server as the party whose word it is (rule T5). These are the Module's words and never the frame's (the frame, §5): the cMIP's rule 21 reads entered into shown as anchored, not entered into not shown "not yet anchored", cannot tell into unchecked; this Module never says shown, not shown, unchecked, valid or invalid.

**The reach**, which rule 11 of the cMIP says a Module MAY produce and rule 15 reads for deadlines (INFERRED, as draft 1 has it): the latest `time` among the stamps of this server the client hands (rule T5) whose signature this Module checks as rule T6 checks a proof, a stamp over an act or **a stamp over no act**, `act` null, which a server signs for this purpose and nothing else: "I am at this time". Where the client hands no such stamp, the reach is cannot tell. A server that has gone quiet has a reach that never grows, and every deadline on its record stays not yet reached: stated cost (part 13). The other reading is in part 16.

## 8. Comparison

**Rule T8** (the lead's cut, to check: "two stamps of one server order by time; across servers never"; the line on one second INFERRED). Two points of this record compare by time: the lower is the earlier. Two entries at one second are at one point, and this Module does not order them: there is nothing in a stamp to order them by, and the order is then the anchoring task's, which the cMIP answers from knots alone, else not shown (the cMIP, rule 19). Two servers' stamps never compare, two records being two records (the cMIP, rule 13), and this Module gives no answer across them: a stamp of another server is not an entry of this record (rule T6) and is read, under its own record, by that record's Module, per anchoring (the cMIP, rule 20).

## 9. The span

**Rule T9** (TRACED to the cMIP, rule 14). This Module's points are whole numbers (rule T1) and it declares no margin (rule T11), so the cMIP's rule 14 gives the span: from a point `a` to a point `b`, `a` not after `b`, the span is `b − a`, a count of the server's seconds; the point at a span `s` from `a` is `a + s`. The seconds are the server's: a span of a day on this record is a day as the server's clock counted it, and a server whose clock jumps makes a day shorter or longer than one, which nothing in the record shows.

## 10. The depth, stated as a cost

**Rule T10** (the lead's cut, to check; draft 2's "none"; which keys count, and what a rotation and the end do to a stamp, this Module's statement under K1, 30 December; every bound key counting, the Dubsar Suite lead, 30 December, on DubPay's question 6, to check, an answer that stands with the comparison with Identity corrected, the Dubsar Suite lead's answer, 30 December, to check). This Module has **no depth**: an entry counts once the stamp is checked (rule T6), and there is no chain to rewrite and no pending. What can change is the server's identity, and the core leaves what that does to a stamp to this Module. K1, in the MOR lead's words: "the core gives such a signature none of an act's guarantees (no sequence, no knot, no reading of a rotation or an end against it); which key, which binding, and what a rotation does to it are the Module's to state, with its stated cost" (MOR, `docs/lead/notes/2026-12-29-dubsar-reads-of-the-rewrite.md`). This Module states it so:

- **Which keys count.** The stamp hash is checked under every signing key the server's chain has bound by a counting chain act (Identity, rules 1, 8 and 10): the key the latest chain act binds, and every key a rotation has since replaced. A key bound by a rotation that does not count, or by no chain act of the server, is not the server's (rule T6). This is looser than Identity's rule for acts, by which an act under a replaced key stays valid only where the rotation keeps it, and a sequence the rotation names no kept tip for is left out whole (Identity, rules 16 and 18). Every bound key counts all the same (the Dubsar Suite lead's answer, 30 December, to check), for the reason wave 1 C gave: "K1 leaves it to the Module, and the reason given with the question stands: with the current key alone, the server's key-keeping becomes every agreement's risk." Where the chain now handed no longer counts the chain act that bound a key, a stamp under that key is not entered, and what follows is the core's to say and the verifier's to do: "where that record no longer carries the act, the act is unanchored from then, and every answer that rested on its anchoring is read again" (Agreements, 5.9.5, at dcde58a7; his word, 30 December, K4: "Understood. Thanks. And agreed"); INFERRED, wave 1 C's, rule T6 and 5.9.5 read together.
- **The stated cost: a rotation or an end does not end a stamp.** A stamp is no act: it lies in no sequence and names no chain act in a `binding`, so a rotation can neither leave it out nor disown it (Identity, rules 17 and 18 speak of acts, by their binding and their sequence), and the server's end (Identity, rule 14, The end) ends its later acts and not its stamps. So a signing key the server has rotated away from, lost or stolen, stamps on, with any time its holder likes, and nothing in the record shows it; an ended server's old keys likewise. A reader learns of a rotation or an end from the chain the client hands, and this Module gives it, beside the answer, as a fact of the chain: "the server has rotated since", "the server has ended"; the answer stays entered. A party that needs more than one operator's word, and a stamp an operator cannot forge after the fact, uses the Bitcoin clock Module. The other reading, in part 16: only the key the chain binds as current counts, so that a rotation or an end ends every stamp under the old key, which makes the server's keeping of its keys every agreement's risk; a third reading needs the stamp act as the proof, which Identity's rules reach as they reach any act.

## 11. Margin

**Rule T11** (TRACED to the cMIP, rule 10, "no margin" being the common case; the radius INFERRED). This Module declares **no margin**: a point is exactly the second the server wrote, and two stamps one second apart are two points in order (rule T8), whatever the server's clock was worth. A radius per stamp, so that two stamps closer than their radii are one point, is the reading DubPay's note of 28 December names (§4.2, after Roughtime's and RFC 3161's rule) for a later draft of this Module, not of the cMIP; draft 5 does not take it, and the other reading is in part 16.

## 12. What it proves, and what it does not

**Rule T12** (TRACED to the frame, §3, Anchoring, and the cMIP, rule 23; draft 2's lines restated; the feed's line INFERRED). An entry **proves** this and no more: that the server signed this act id with this time, its operator's word, read by this Module. It does **not** prove that the time is true: the operator writes whatever time its clock said, or any time it likes, earlier or later than when it held the act. It does not prove that the act did not exist before: an act is stamped when the server is given it or finds it, which may be long after it was signed. It does not prove who made the act, or that the act is valid under any part of the core. It proves nothing to a reader that does not take the server's word, and a reader under Terms that name this record has taken it by those Terms.

**A knot is not an anchoring.** An act that names a stamp, a time, or the server, in its words, in `refs` or anywhere in its bytes, and has no carrier whose proof this Module answers entered for, is not entered in the server's log: a stamp "says" nothing of an act that merely names it, and the server's log says nothing of an act that names the server. Such a naming is a knot or a reference and never an anchoring (the cMIP, rule 23; the frame, §3, Anchoring, and §4): the act is not yet anchored, and this Module reads nothing from the naming.

**A feed, outside an agreement.** A client that sorts a feed by a server's stamps, with no Terms naming the record, is doing its own ordering: no task is asked, since "only Agreements reads an anchoring, through its socket" (the frame, §3, Order; the cMIP, rule 22), and what the feed shows is the client's word, never an answer of the core and never this Module's. His words of 13 October stand over that use: "A feed like the public feed could easily rely on a dumb anchoring." and "Anchoring precision and probability only matter when there is something to protect." Draft 2's rule for linked acts, that a reply is never shown before the post it answers, is such a client's own rule, and no part of this Module (part 15).

## 13. Costs, stated

- **One operator's word** (rule T5): a server that lies, or whose clock is wrong, enters acts at times that are not theirs, and every answer on its record is its word; whoever holds a signing key of the server can stamp anything at any time, and after a rotation or an end the old key still can (rule T10). Acceptable where nothing is at stake: "Anchoring precision and probability only matter when there is something to protect."
- **A late stamp places an act late**: an act the server was not given until later is entered later, and an agreement that reads the entry reads the server's time, not the act's.
- **The server learns what it stamps**: act ids, from whoever hands them, and when; its publication, where it makes one (rule T3), tells everyone.
- **A server gone quiet** (rule T7): its reach stops, no deadline on its record passes, and nothing anchors to it until it signs again; a server's end leaves every agreement on its record with a record that never moves, and the parties' only way out is new Terms naming another.
- **No margin** (rule T11): two stamps a second apart are ordered, however little the server's clock is worth.
- **Two servers never compare** (rule T8): parties that name different servers have no common order, and an answer across them is per anchoring (the cMIP, rule 20).
- **A stamp is one signature**: no transaction, no fee, no wait; the cost is in the trust, not in the bytes.
- **What a reader must hold**: the server's identity chain, as for any identity, and the carrier; for the reach, the server's latest stamps, which the client must fetch from wherever the server publishes them, this Module saying nothing of where.

## 14. Field 6

TRACED to Development, §3, field 6, and rule 18; the Modules' machine the cMIP's **stand-in S-A2**, named here and not filled. This Module publishes no verification rule in this draft: its specification act carries no field 6. When the machine is named, field 6 names the bytes of a rule that performs rule T6, by their work hash, and the machine, by its fingerprint; until then the words of this text are the rule, and a client adopts them by reading them (Development, rule 11).

## 15. What left the text since draft 2, by name

**Since draft 4, in this pass:**

- **"in draft 2's form" (rule T3)**, and with it draft 2's form of the stamp act: one time over a list of up to 256 act ids, none twice, with no signature and no stamp over no act. A format is written in a specification's own words (Development, rule 5), and that form gave a reader none of the stamps the reach needs. Rule T3 now writes the format.
- **"nothing of this Module's check reads it" (rule T3).** The check of an entry still reads no stamp act (rule T6). The reach may, each of its entries on its own signature (rules T3, T5 and T7).

**Since draft 3, as draft 4 listed it:**

- **The ground at `f9875d9f`** (sha256 `b863dcd4…`). The title line, the warning and every line on the rewrite now stand on dcde58a7.
- **The stamp's form held open (S-B2).** Form (a), the bare signature, stands (K1; the Dubsar Suite lead's answer of 30 December to DubPay's question 1, to check). The file stays, marked fallen, with forms (b) and (c) for the record.
- **Rule T1's question to the MOR lead, and part 16's item 1**, whether a log signed by a MOR identity's key is a record outside MOR. Settled on his word (K2).
- **The doubt over field 3** (part 1; part 16's item 8). A Module may define act types of its own, on his word (K3).
- **Part 16's items 2, 3, 4 and 5**, the bare signature, the stamp act kept as the publication, the stamp tag, the word for a proof not in its form. They were only the questions the Dubsar Suite lead answered on 30 December (DubPay's questions 1, 8, 4 and 3, to check); rules T3, T4 and T6 stand as draft 3 wrote them, their INFERRED marks gone.
- **Rule T10's INFERRED marks**, on which keys count and on what a rotation and the end do to a stamp. They are this Module's statement under K1, every bound key counting (the Dubsar Suite lead's answer of 30 December to DubPay's question 6, to check); the cost stays in so many words.
- **Rule T10's parallel with Identity's default for acts**, "which a rotation keeps unless it leaves them out". The rewrite says the reverse: what a rotation does not keep is left out (Identity, rules 16 and 18). The line now says so, and the rule stands on K1 and the lead's answer; the report names it.

**Since draft 2, as draft 3 listed it:**

- **The stamp act as the proof, and its limit of 256 act ids.** The cMIP's carrier is a Statement within the agreement with the Module's proof bytes (the cMIP, rule 3); the proof is the signature over one act id and one time (rule T4), the stamp act staying as the server's publication (rule T3).
- **"Judged by its earliest stamp" (F178).** Which of two carriers' points stands is the cMIP's rule 4, by this Module's comparison; this Module no longer chooses.
- **"Reading the stamps of linked acts", the client conformance for feeds.** A feed's ordering is the client's own, outside any task (rule T12; the frame, §3, Order); it was never a rule of the record.
- **"The clock service"**: the HTTP form, the relays followed, "each act once", "never back in time", where it publishes. Programs are the code half's after the pin (the report lists what it must build), and a format is defined in words, never in a Module's code (Development, rule 5); of the service's habits the record knows nothing, and this Module promises none of them.
- **The reference `[ this Module's spec hash, clock ]`.** The record is named by the cMIP's rule 1 over this Module's act id and its `params` (stand-in S-A1), and a Module is named by its act id (Development, rule 1).
- **"Its standing ... judged by the core library"; "no data from the client is read".** The client hands the server's chain (rule T5), as the cMIP's rule 11 has every Module read what the client hands it.
- **"A rotation that voids an act voids a stamp".** A stamp is no act in this draft; rule T10 states what a rotation does and does not do to it, as a cost.
- **The website cMIP draft 8's rule 13a, the feed's page naming its clock.** Another text's, under the old core; nothing of it is this Module's.
- **The words valid and "places nothing" as this Module's answers.** The cMIP's rule 11 fixes entered, not entered and cannot tell, read into the frame's words by its rule 21.
- **The reference implementation and its tests** (`modules/timestamp/`, `clients/site/src/feed.ts`). Programs are the code half's after the pin; the report lists what it must build.
- **Every number of the older drafts** (F178, F326, F328, the old cMIP's items 2 and 4, the freeze suite's step 8.2). None is in the rewrite.

## 16. The other readings, for every INFERRED line

The numbers are draft 3's, with items 11 and 12 added by draft 5: an item that fell keeps its number and says who answered it, and an item the Dubsar Suite lead answered stays, marked, where its other reading is still worth recording.

1. *Fell since draft 3:* the record as "outside MOR" (rule T1), settled by the text: the frame, §3, at dcde58a7; his word, 30 December, K2.
2. *Fell since draft 3:* the proof as the bare signature (rules T3 and T4), which stands: the Dubsar Suite lead, 30 December, on DubPay's question 1, to check, with K1.
3. *Fell since draft 3:* the stamp act kept as the publication (rule T3): the Dubsar Suite lead, 30 December, on DubPay's question 8, to check.
4. *Fell since draft 3:* the stamp tag (rule T3), as written: the Dubsar Suite lead, 30 December, on DubPay's question 4, to check.
5. *Fell since draft 3:* the word for a proof not in its form (rule T6), not entered: the Dubsar Suite lead, 30 December, on DubPay's question 3, to check.
6. **Every bound key counts** (rules T6 and T10). Other reading: the current key alone; a third, the stamp act under Identity's rules. The cost of each is stated in rule T10. The Dubsar Suite lead's answer standing (30 December, on DubPay's question 6, to check): every bound key, this Module's statement under K1. It stands with rule T10's comparison with Identity corrected, for the reason rule T10 quotes (the Dubsar Suite lead's answer, 30 December, to check).
7. **The reach from a stamp over no act** (rule T7). Other reading: the reach is the latest stamp over an act, and a quiet server has no way to say it is alive; refused here because a deadline with no act before it could then never pass.
8. *Fell since draft 3:* field 3 (part 1), settled by the text: Development, rule 16, at dcde58a7; his word, 30 December, K3.
9. **The radius** (rule T11). Other reading: a radius per stamp, so that the server's clock's worth is in the record; a later draft's, as DubPay's note of 28 December has it, and the cMIP's rule 14 would then not give the span.
10. **The order at one second** (rule T8). Other reading: by the order in which the server signed, which the server could publish in its stamp act; refused here because the proof does not carry it and the cut says by time.
11. **An entry of a stamp act may lack its signature** (rule T3). Other reading: the signature required in the CDDL, so that a stamp act with one bare entry is no act of this Module's type and none of its entries is read (Development, rule 2); refused here because the act is to stay the server's publication, and a reader would lose the good stamps with the bare one.
12. **An entry read whatever becomes of the stamp act** (rules T3 and T10). Other reading: only the entries of a stamp act that is valid, so that a rotation that leaves the act out takes with it what the act published; refused here because each entry is checked by its own signature, and no rotation reaches a stamp (rule T10).
