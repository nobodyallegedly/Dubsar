# The anchoring cMIP, draft 1

Built on the MIR's rewrite at MOR main f9875d9f, docs/mir/next/MIR.md, sha256 b863dcd4…: a draft, not a frozen core.

*DubPay, wave 1 A, 29 December 2026, from the Dubsar Suite lead's brief of the same day (`reports/lead/briefs/2026-12-29-anchoring-cmip-brief.md`). The form is `docs/dubs/cmip-form.md`, its sources repointed at the MIR by `reports/lead/notes/2026-12-28-cmip-form-concordance.md`. Licence: CC BY 4.0 (`LICENSE-DOCS`). Where a line is the lead's cut it says "the lead's cut, to check"; where it is this session's it says INFERRED; nothing here is decided. Stand-ins are in `stand-ins/`, one file each, never folded into this text: S-A1 (the record identifier's recipe), S-A2 (the Modules' machine), S-A3 (the freeze suite's version), S-A4 (this cMIP's own act id).*

## In plain words

MOR has no clock of its own. When an agreement needs to know that something happened by a certain moment, its Terms name a record outside MOR, a blockchain or a time-stamping server, and the acts of the agreement are anchored to it: the act's id is entered in that record, and a small act beside it, the carrier, says where in the record the entry is and carries the proof. A verifier that holds the carrier asks a piece of code written for that record, its Module, whether the entry is really there. If it is, the act counts "as anchored" at that point of the record; if no carrier is held, or the Module finds no entry, the act is "not yet anchored" and counts for nothing yet; if the verifier has no code for the record, it says "unchecked" and decides nothing.

This text says how the Terms name their record in 32 bytes, what the carrier looks like, what a Module must publish about its record, how two anchored acts are ordered, what a span between two points means for a deadline, and what a verifier may never do with any of it. Two Modules will be written under it, a Bitcoin clock and a timestamp clock; neither is in this text. It is built on a draft of the core, and the warnings over Agreements stand over it.

## 1. Title

**The anchoring cMIP, draft 1.** Built on the MIR's rewrite at MOR main `f9875d9f`, `docs/mir/next/MIR.md`, sha256 `b863dcd4…` (whole: `b863dcd44e0caad240139f3459d5739c9e9fd5dcc69c0e406f1e174a38371a82`, COUNTED by `sha256sum` on 29 December 2026): a draft, not a frozen core. Its MOR name will be the act id of its specification act (Development, rule 1), which does not exist yet: stand-in S-A4.

## 2. The warning, first

> **Agreements is not to be used bare.** (Agreements, its first line.)
>
> In the words of Nobody, allegedly: **"This version of agreements is not to be used bare. Big warning needs to be placed on it."** and **"If agreements it’s always a cMIP"**.
>
> This text is built on the MIR's rewrite at `f9875d9f`, a draft under his read, not a frozen core. Every rule number below is the rewrite's and is re-read at the pin.

## 3. The task it plugs into

**Task 11, Anchoring**, Agreements' (the frame, §6, the one numbering). Its socket: Terms' `anchoring`, field 9, "the record, by its identifier, which names the Module that reads it and that Module's parameters; the anchoring cMIP is the one the Module works under (the frame, §6)" (Agreements, §5). The socket names the record, not a cMIP: this cMIP is reached through the Module whose specification names it in field 5 (Development, rule 9). Its one question, quoted from the row: **"Is this act anchored to the record the Terms name, and at which point of it?"** TRACED.

**Task 23, Kind**, Agreements', is the second task this cMIP fills, for the carrier (part 7, rules 3 to 8): its socket is the carrier's `kind`, "What does a Statement of this kind state, and which cMIPs read it?" (Agreements, §5). The core says the carrier is this cMIP's to define: "The core defines no act for it: the Statement kind that carries it is the anchoring cMIP's to define (task 23)" (Agreements, §6). The form's "one cMIP, one task" allows a text that fills two and says which is main: **task 11 is the main one**; task 23 is filled only for the one kind that carries task 11's proof. The specification act declares both in field 2, `[11, 23]` (Development, §3, field 2; rule 8). The lead's cut, to check.

## 4. Parameters

- **At task 11**: this cMIP takes no parameters of its own. The socket holds 32 bytes, the record's identifier (rule 1); what varies from record to record is the Module and the Module's parameters, named inside those bytes, and the Module's text shapes its parameters (rule 10). TRACED to Agreements, §3, Kinds of value: "A record's identifier is 32 bytes, at field 9: it names the record by its Module and that Module's parameters; how the 32 bytes name them is the anchoring task's".
- **At task 23**: the carrier's kind socket is `[ cmip: hash, params: any ]` (Agreements, §3); this cMIP takes no parameters there either, and the socket is written `[ <this cMIP's act id>, null ]`, `null` being what a cMIP that takes no parameters is given (Agreements, §3, Kinds of value). INFERRED; the other reading is in part 13, item 6.

## 5. Accepts and produces

From the task 11 row (Agreements, §5), TRACED:

- **Accepts**: "an act, by its act id; the record the Terms name, through its Module; what the cMIP holds as the act's anchoring (§6)". What this cMIP holds as the act's anchoring is the carrier (rule 3), and through it the Module's proof bytes.
- **Produces**: "whether the act is anchored to the record, and the point of the record at which it is, as anchored; the order of two anchored acts by that record, and of two at one point where the record's Module cannot order them (rule 5.4.5)".
- **More that it needs**, named: the Module's answer in the Module's own words (rule 11); what the client hands the Module of the record (block headers, a server's signed stamp), which the Module's text names and this cMIP reads only through the Module (rule 11); the Terms' own carrier, so that the Terms' point is known (rules 15 and 16).

From the task 23 row (Agreements, §5), for the carrier, TRACED: accepts "the kind's cMIP, by fingerprint, the Statement's `content`, and the acts its fields name"; produces "the meaning of `content`, and how cMIPs may read it; among them, whether a Statement of this kind would dissolve the agreement it is made within (rule 5.4.2(a)), and whether it is a contest (rule 5.13.1)". Rule 6 gives the answers.

## 6. What it declares it needs

**None beyond field 9 itself, which is the socket** (the lead's cut, to check): the one thing this cMIP needs of Terms is that they name a record, and Terms that name none ask task 11 nothing, so there is nothing for field 14 to require. The specification act carries **no field 14** (rule 8). The form of the declaration is Development's and is written: field 14 of the specification act (Development, §3; Agreements, 5.9.4). The form's part 6 names a stand-in file for the declaration's form; none is needed here, since the form exists and the declaration is empty. Where field 14 cannot say what this cMIP would otherwise need to say of the carrier, see part 13, item 2.

## 7. The rules a verifier applies under it

Every answer below is one of the frame's words (the frame, §5), given with its ground and naming this cMIP by its fingerprint (S-A4) and the Module by its fingerprint, as the frame's rules on every answer require. The words this cMIP gives: **shown**, **not shown**, **unchecked**, with the qualifiers **as anchored** and **per anchoring**; the frame's word for "the act is anchored at a point" is **shown**, as anchored (part 13, item 9). This cMIP never gives valid, not valid, invalid, fork, disputed, dissolved, met or settled: those are the verifier's under Agreements' own rules, which read this cMIP's answers.

### A. The record's identifier

**Rule 1. What the 32 bytes are** (the lead's cut, to check). The record's identifier, Terms' field 9, is the fingerprint, under a tag of this cMIP's, of the pair `[ Module, parameters ]`: the Module by the act id of its specification act (Development, rule 1), its parameters as the Module's words shape them (rule 10). In CDDL:

```cddl
record = [ module: hash, params: any ]   ; the Module's specification act, by act id; its parameters, as its words shape them
; field 9 = the tagged hash, under this cMIP's tag, of the deterministic CBOR encoding of `record` (the frame, §3, Encoding)
```

The recipe's fixed parts, the tag's text and the exact bytes hashed, are **stand-in S-A1**: the MOR lead reads the recipe at the pin, and nothing here chooses in its place. A verifier that recomputes the identifier from a `record` pair and finds the 32 bytes of field 9 has found the Terms' record; one that finds other bytes has found another record (rule 20).

**Rule 2. How a verifier reaches the Module** (INFERRED). The 32 bytes cannot be reversed: a verifier learns the pair from the carrier, which carries it in the clear (rule 3), recomputes the identifier and compares it with field 9. Until it holds a carrier for the Terms act itself, the Terms are unanchored and nothing counts under them (rule 5.9.5), so nothing is lost by not yet knowing the Module. Terms that name a record SHOULD name the Module's specification act in `relies_on`, as "fingerprints of every other piece the Terms use" (Agreements, §3, Terms; rule 5.1.3), so that a reader knows which Module to adopt before any carrier exists; a verifier reads nothing of validity from it. The other reading is in part 13, item 1.

### B. The carrier

**Rule 3. The carrier's form** (the lead's cut, to check; the CDDL INFERRED). The carrier is a Statement (Agreements, type 1) made within the Terms whose field 9 names the record: its `terms` names those Terms, its `previous` its signer's previous act within the agreement or `[]`, as every Statement's do (Agreements, §3). Its `kind` is the socket `[ <this cMIP>, null ]`. Its `content` is:

```cddl
anchoring-content = [
  record,        ; the record, as rule 1's pair: the Module by act id, its parameters
  act: hash,     ; the anchored act, by its act id, and nothing else (rule 9)
  point: any,    ; the point of the record, in the form the Module's words give (rule 10)
  proof: bstr    ; the Module's proof bytes, as the Module's words shape them (rule 10)
]
```

A Statement of this kind whose `content` is absent or not in this form states nothing this cMIP can read: it is **shown**, as a Statement of the agreement, and no anchoring is read from it; the act it would have anchored stays as if the carrier were not held, the carrier named beside the answer. It is never invalid or not valid for it: this cMIP makes no act invalid. The carrier MAY carry `for`, `relies_on`, `settlement` and `refs` as any Statement may; this cMIP reads none of them for the anchoring (rule 6). INFERRED where the lead's cut is silent: the order of the four items, and that `record` rides in the carrier (rule 2).

**Rule 4. One carrier per act per record** (the lead's cut, to check). One carrier anchors one act to one record. A second carrier for the same act on the same record at another point is read, and the earlier point stands: the act is anchored at the earlier of the two, by the Module's comparison of points (rule 10). Where the Module cannot say which of the two points is earlier, the act is anchored, shown as anchored, and its point is not shown, both points named; every order that rests on its point is then not shown (rule 19). INFERRED, the last sentence.

**Rule 5. Whoever anchors** (the lead's cut, to check). The carrier is signed by whoever anchors. "Any act can be anchored (the frame, §3)" and the carrier "is read by the anchoring task (task 11) and is not an act this rule counts" (rule 5.9.5): a carrier counts for task 11 whatever its signer's standing in the agreement, a known party, a filling's holder or a stranger alike, and it counts for nothing under the Terms: it completes nothing, dissolves nothing, fills no spot, and is no attempt (rule 5.4.2(a)). A carrier is never itself anchored for the task to read it; his words on this, 29 December 2026: "Agreed. Exclusion is enough". Where the Terms name keepers, a carrier is at the keepers like any act within the agreement (rule 5.9.2): this cMIP reads a carrier the verifier fetched from the keepers, and a copy held from anywhere else only is evidence, **shown**, read for no anchoring, and the act it would anchor stays **not shown**, as anchored, "not yet anchored", the copy named as what might show it (the frame, §5). INFERRED, the reading of rule 5.9.2 on carriers; the other reading is in part 13, item 4.

**Rule 6. What the kind declares, under task 23** (the lead's cut, to check). A Statement of this kind states one thing: that the act its `content` names is entered in the record its `content` names, at the point it names, with the proof it carries. It would dissolve nothing (rule 5.4.2(a)); it is no contest (rule 5.13.1); it is read by this cMIP alone, under task 11, and no other cMIP reads its `content`. The anchored act is named in `content`, so the carrier does not rest on it (rule 5.7.6; rule 5.8.1): no reliance, no branch, nothing relied on, set aside. INFERRED: the carrier MAY also name the anchored act in `refs`, the frame's "look at this", a knot for order and nothing else (the frame, §4), so that a relay's `fetch naming` by the act id finds its carriers (Development, §3); this cMIP reads the anchoring from `content` only and never from `refs`. The other reading is in part 13, item 8.

**Rule 7. The specification act** (the lead's cut, to check). This cMIP is published as a Development specification act: field 0, kind 0; field 2, `[11, 23]`, task 11 the main one (part 3); field 9, the Text act of these words; no field 3, since the carrier is Agreements' type 1 and this cMIP defines no act type of its own (Development, rule 16); no field 14 (rule 8); no field 6 in this draft, the Modules' verification rules and their machine being the Modules' (stand-in S-A2). The one kind it defines is named **`anchoring`**, so that the kind line of a carrier reads `Agreements, Statement, ` then this cMIP's `mspec` and `anchoring` (Agreements, §8). Named in any socket but a Statement's `kind`, this cMIP fills it with nothing: the act that so names it is invalid, naming this cMIP and the task, where the verifier holds this cMIP (Development, rule 8). TRACED to Development, §3 and rule 8.

**Rule 8. Needs** (the lead's cut, to check). This cMIP needs nothing of Terms beyond field 9, which is the socket: field 14 is absent. Terms that carry no field 9 name no record, ask task 11 nothing, and anchor nothing (rule 5.9.6). A carrier made within such Terms is the task 23 row's case of Terms that "do not supply what the cMIP needs": its kind's answer is **not shown**, naming the need, a record (rule 5.9.4), and it anchors nothing. The carrier's own `content` is required by rule 3, as the kind's rule, and not by field 14; part 13, item 2 says why.

### C. By act id only

**Rule 9. Every anchoring is of an act id** (the lead's cut, to check). The Module is handed an act id and nothing else: no bytes of an act, no text, no payment, no key. A payment takes its place in the order of the agreement's acts "through the Statement that names its receipt, and through nothing the receipt itself carries: as anchored where the Terms name a record" (rule 5.10.1): the Statement naming the receipt in `settlement` is the act anchored, and its point is the payment's; a carrier anchoring the receipt's own act id is read as any carrier is, and places the payment nowhere in the agreement. Money reads no anchoring (Money, rule 5).

### D. The Module

**Rule 10. What a Module under this cMIP publishes** (the lead's cut, to check). A Module is a specification act of kind 1 whose field 5 names this cMIP by act id (Development, §3; rule 9). Its words MUST say: what its record is, and what a **point** of it is, and whether its points are whole numbers; the form of its proof bytes; how a reader checks that an act id is entered at a point: what outside source it reads, and what it trusts, the **trusted party** named where there is one; whether and how two of its anchorings compare, and how two at one point are ordered, or that they are not; what its parameters are and how they are written (rule 1's `params`); its **margin**, where it has one, "no margin" being the common case; and when an entry counts, its own depth, stated as its cost. Its field 6, where it publishes its rule as a verification rule, names the rule's bytes and the machine (Development, rule 18): **stand-in S-A2**. Nothing of a Module's words is read by a verifier in checking an act (the frame, §3, Order): a client adopts a Module by reading them (Development, rule 11), and a verifier that has adopted it implements them.

**Rule 11. What a Module accepts and produces** (the lead's cut, to check). A Module accepts an act id, a point and proof bytes, as the carrier's `content` gives them, and what the client hands it of the record, as its words name it. It produces, in its own words, with its fingerprint: **entered**, at that point; **not entered**; or **cannot tell**, where what it was handed of the record does not reach the point or cannot be read. It MAY also produce its **reach**, the latest point of the record it has read from what the client handed it (rule 15; INFERRED). A Module's answer is in the Module's words and never in the frame's (the frame, §5): rule 21 reads it into this cMIP's answers.

**Rule 12. The trusted party is named** (the lead's cut, to check). Where a Module's reading of its record rests on a source that is not the reader's own, a server's stamp, a header service, the party whose word it is stands named in the Module's words, and the Module's answer is that party's word read by the Module. Every answer of this cMIP that rests on a Module names the Module as the one that stated the entry (the frame, §5, "An answer about the world ... MUST report who stated it"), so that the trusted party is one step away and never hidden. *Client conformance* (INFERRED): a client MUST NOT adopt, under this cMIP, a Module whose words leave such a party unnamed; no verifier can check it.

### E. Comparison and spans

**Rule 13. One record** (the lead's cut, to check). Two anchorings compare only on one record. Across records, never: an answer that would set one record's point against another's is **per anchoring**, each record named (rule 5.9.5; the frame, §5), and no order is given (rule 20).

**Rule 14. The span** (the lead's cut, to check; the arithmetic INFERRED). For a Module whose points are whole numbers and that declares no margin, this cMIP defines the span from a point `a` to a point `b`, where `a` is not after `b`, as the count of points `b − a`; the point at a span `s` from `a` is `a + s`. For any other Module, the span is the Module's, given in the Module's words through this cMIP, naming the Module; where the Module's words give none, the span is **not shown**, naming the Module. A span is never counted across two records (rule 13).

**Rule 15. Deadlines, and the record's reach** (the lead's cut, to check; the reach INFERRED). A deadline is written, in the parameters of the cMIP that reads it, as a point of the record, or as a span from the Terms' own anchoring: the deadline's point is then the point the Terms are anchored at plus the span (rule 14), and where the Terms are unanchored the deadline is **not shown**, as anchored, "not yet anchored" (rule 5.9.5). An act meets a deadline where its own point, as rule 16 gives it, is not after the deadline's point, by the Module's comparison. Whether a deadline has passed with no act anchored is an answer of absence: this cMIP gives the record's **reach**, the latest point the Module has read from what the client handed it (rule 11), as anchored, naming the Module, and the answer "no act anchored by that point" is given as anchored, naming the reach and the acts held, and never says that nothing came after (the frame, §3, Order, stated cost). Where the Module gives no reach, the answer is not shown, naming the Module. The core's rows give no output for the reach: part 13, item 5.

### F. The answers

**Rule 16. Anchored, at a point** (the lead's cut, to check). Where a carrier for the act on the Terms' record is held, fetched as rule 5 says, and the Module answers entered at the carrier's point, the answer is **shown**, as anchored: "anchored at <point> on <record>", naming this cMIP, the Module as the one that stated the entry, and the carrier. For an act under Terms that name a record, the answer gives the Terms' own point beside the act's, so that the verifier counts the act "from the later of its own anchoring and theirs" (rule 5.9.5): the later is the verifier's to take, and this cMIP states both.

**Rule 17. Not yet anchored** (the lead's cut, to check). The answer is **not shown**, as anchored, with the reason "not yet anchored", where no carrier for the act on the Terms' record is held, or the Module answers not entered, or the Module's own answer is pending, its depth not yet reached (rule 10). With it the verifier states what might show it: a carrier not held, a copy held from elsewhere than the keepers (rule 5), the depth lacking (the frame, §5). Terms that are not yet anchored are unanchored, and everything under them is not shown with the same reason (rule 5.9.5).

**Rule 18. Unchecked** (the lead's cut, to check). The answer is **unchecked**, naming what is lacking, where the Module the record names is not held or not adopted, or is held under another cMIP than this one (Development, rules 9 and 10); where the Module answers cannot tell, its outside source unreadable or not reaching the point; where the carrier is private and not opened (the frame, §3, Public and private); where the Terms the carrier is made within are not held; where the Module's specification act is not held (Development, rule 1). Unchecked is never a yes and never a no, and everything that rests on it is unchecked (the frame, §5).

**Rule 19. The order of two acts** (the lead's cut, to check). Two acts anchored to the Terms' record are ordered by their points, by the Module's comparison: the earlier point is first, as anchored. Two at one point are ordered as the Module's words order them within a point; where the Module cannot, the order is this task's (rule 5.4.5), and this cMIP answers it from knots alone: where one is shown after the other by a path of knots, that order, **shown**, from the knot and with no qualifier (rule 5.8.4); otherwise **not shown** (rule 5.8.3). This cMIP never orders two acts by their act ids, by a carrier's signer or point of publishing, by a keeper's word, by either's place in its signer's sequence, or by any record the Terms do not name (rule 5.8.3). An act whose point is not shown (rule 4) has no order shown against another but by knots. INFERRED, that "the anchoring task's" is read as knots alone: part 13, item 3.

**Rule 20. Per anchoring** (the lead's cut, to check). A carrier whose `record` pair computes to other 32 bytes than the Terms' field 9 anchors the act to another record: under these Terms the act is **not shown**, as anchored, "not yet anchored", and the answer is **per anchoring**, naming the other record and the point the act has on it as that record's Module answers; the act counts for nothing under the Terms by it (rule 5.9.5). Where an answer rests on acts under two agreements whose Terms name different records, it is per anchoring, each record named, and no point of one is ordered against a point of the other (rules 5.9.5 and 13).

**Rule 21. The Module's words, kept apart** (the lead's cut, to check). The Module's own words are read into this cMIP's answers and never given as the verifier's: entered, at the carrier's point, into rule 16; not entered and pending into rule 17; cannot tell into rule 18. A Module's word of another shape, a rail's valid or unknown among them, is read into none of these and the answer is unchecked, naming the Module. Every answer names the Module's word as its ground, and the Module as the one who stated it (the frame, §5).

**Rule 22. When the task is not asked** (the lead's cut, to check). Task 11 is asked only under Terms that carry field 9. Terms that name no record anchor nothing, and their acts are ordered by knots alone (rules 5.9.6 and 5.8.3); this cMIP gives no answer for them. Terms whose condition leans on a record they do not name, in the condition cMIP's declaration or in the socket's parameters, are **invalid** by the verifier's own rule (rules 5.9.6 and 5.9.4), and the task is not asked; where only a cMIP's answer leans on another record, that answer is set aside and its question unchecked (rule 5.9.4), and this cMIP's answers on the Terms' own record stand. This cMIP adds nothing to those rules and never makes Terms invalid itself.

### G. What it never does

**Rule 23. The guarantees, whole** (the lead's cut, to check). This cMIP changes nothing the frame's §6 keeps beneath every cMIP, and in particular: it never orders acts anchored to different records (rule 13); it never counts a carrier under the Terms (rule 5); it never reads a knot or a reference to the record, or to the Terms that name it, as an anchoring: an act that names the record in `refs` or in its words and has no carrier is not yet anchored (the frame, §3, Anchoring; §4); it never gives a Module's word as the verifier's (rule 21); it never lets a Module's trusted party stand unnamed (rule 12); it anchors nothing but an act id (rule 9). Part 8 says how each of the frame's guarantees is left whole.

## 8. What it never does: each guarantee, and how it is left whole

The frame's §6, "What no cMIP may break", TRACED, each with this cMIP's answer:

- **The shape of an act and the act id.** The carrier is a Statement in Agreements' format; `content` is "as the kind says for a socket" (Agreements, §3). This cMIP defines no act type and no field.
- **One signer and its signature.** The carrier is signed by whoever anchors (rule 5); its signer's standing changes nothing of the anchoring and the anchoring changes nothing of who signed.
- **Held, or not held.** A carrier not held decides nothing: the act is not yet anchored (rule 17); a carrier held in part is unchecked (rule 18).
- **The reading of knots and of a fork.** An anchoring is no knot and places no act after another (rule 5.8.3); the carrier rests on nothing by its `content` (rule 6); two anchored acts are no fork (rule 5.7.2), and this cMIP resolves none.
- **The closed list of answers and their grounds.** Shown, not shown, unchecked, with as anchored and per anchoring (part 7, F); every answer names this cMIP, the Module and the carrier.
- **A cMIP counts only for the tasks it declares.** Field 2, `[11, 23]`; named elsewhere it fills nothing (rule 7).
- **A record of status or of money counts only with something the one it benefits could not have produced alone.** An anchoring is a record of neither, and the entry is in a record outside MOR that no party writes alone; the Module's trusted party, where there is one, is named (rule 12). A carrier its own beneficiary signed proves the entry only as far as the Module's source shows it.
- **A protection over a party changes only with that party's signature.** A carrier changes no protection: it counts for nothing under the Terms (rule 5).
- **No answer over a dispute without naming it.** This cMIP answers nothing of a dispute; disputed is the verifier's word (rule 5.7.7), and an anchored act that is disputed stays disputed.
- **The direction between the layers.** This cMIP reads Agreements' acts and a record outside MOR; it hands nothing to Money, Envelopes, Text or Identity, and Money reads no anchoring (Money, rule 5).

Agreements' own guarantees beside these (Agreements, §1 and rules 5.9.2, 5.9.5, 5.11.5): the keeper's word orders nothing (rule 5.9.1), and this cMIP reads none; the unknown party's filling is read under the anchoring of its own Terms (rule 5.11.5), and this cMIP answers for those Terms as for any.

## 9. The header lines

- **A4, `anchoring`** (Agreements, §8): "the record, by its identifier, in the form the anchoring task fixes (§6); `none` where `anchoring` is absent". The form this cMIP fixes (INFERRED): the 32 bytes of field 9 in the frame's human form of a hash (the frame, Appendix A), under a label of this cMIP's, **`mrec`**, "a cMIP MAY define a label of its own for the hashes it introduces" (Appendix A). The line writes the identifier and nothing of the Module: the Module and its parameters are in the carrier's bytes, and "the Module an anchoring names" is displayed by A4 "with no D group" (Development, §8).
- **The carrier's kind line**: `Agreements, Statement, ` then this cMIP's `mspec` and `anchoring` (rule 7; Agreements, §8).
- **Development's lines for the carrier's kind socket** (Development, §8): **D1** `cmip`, this cMIP's `mspec` then `in kind`; **D3** `tasks`, `Agreements, Anchoring; Agreements, Kind`, every task it declares; **D5** `parameters` is not written, the socket holding `null` (part 4).
- **The chain line** of a carrier: `terms` and its `mact`, as every Statement's; `relies_on` and `settlement` where present (Agreements, §8). `refs` is never in the chain line (the frame, Appendix B).
- **What a person needs that the header lacks**: whether the act is anchored, and where: **"anchored at <point> on <record>"**, or "not yet anchored", or "unchecked". It is the verifier's answer, "never a line" (Agreements, §8, A4), displayed beside A4 and beside the carrier, naming the Module and, through it, the trusted party. A client MAY also display, from a held carrier, the Module's `mspec` and its parameters as the Module's words translate them, marked as taken from the carrier.

## 10. Stand-ins

Each in its own file under `stand-ins/`, labelled with what it waits for, never folded into this text:

- **S-A1**, `stand-ins/S-A1-record-identifier-recipe.md`: the record identifier's recipe, rule 1's tag and bytes, to the MOR lead at the pin.
- **S-A2**, `stand-ins/S-A2-modules-machine.md`: the Modules' machine, Development's field 6, rule 10; the Modules' session carries it.
- **S-A3**, `stand-ins/S-A3-freeze-suite-version.md`: the freeze test suite's version, part 12 being read on v38, the older texts'.
- **S-A4**, `stand-ins/S-A4-this-cmips-act-id.md`: this cMIP's own act id, its MOR name, which every answer names and which does not exist until its specification act is signed.

## 11. Vectors

`vectors-draft-1.json`, beside this text: acts in the rewrite's field names, no bytes and no encoding, said in its first lines; identities, records and Modules are made-up test names; one case at least for every rule of part 7 and for every answer word of part 7, F, and the cases the lead's brief and the session prompt name. The checker, `tools/dubpay/wave-1/anchoring/check-draft-1.mjs`, applies part 7 as code, prints each case's answer and whether it matches, then runs every rule's mutants; it checks that the text and its vectors agree and is no verifier of the core, as its first lines say. COUNTED: the two lines it prints are in `report-draft-1.md`.

## 12. Suite steps

The freeze test suite at the version `PINS.md` names is v38 (`c894ab4c`, sha256 `18d5f16b…`, COUNTED), written for the older texts: **stand-in S-A3**. Every line of it that says "clock" (24 lines, `grep -c -i clock`, COUNTED on 29 December 2026, twice), read as anchoring, with this cMIP in the socket, one line each; nothing of the suite is rewritten. The suite's stand-ins, `stand-in: ending by clock` and the rest, are condition and body cMIPs of DubLaw's, not this cMIP; where a step names one, this cMIP is read as the task 11 beneath it.

| v38 line | step | with this cMIP in the socket | pass, fail, or does not fit |
| --- | --- | --- | --- |
| 21 | principles: an agreement lives until its ending condition is met, "a clock among them" | the condition's cMIP reads the record through task 11 (rule 15: a point or a span), as anchored | passes |
| 26 | principles: "An act that names a clock is anchored to it"; "provisional until anchored", "not yet anchored"; "an ending by clock triggers" | naming is a knot, not an anchoring (rule 23); the carrier anchors; unanchored Terms are not shown "not yet anchored" (rule 17); "in force" is no word of the rewrite | passes in substance; the words "in force" and "names a clock is anchored" do not fit |
| 83 | core components: ordering by knots and forks, "no clock" | untouched: knots and forks are read with no record (rule 22) | passes |
| 116 | a payer's client that cannot anchor on the payee's clock says so before paying, protection against a lock change | Money reads no anchoring (Money, rule 5) and the rewrite has no lock change read by a clock | does not fit |
| 126 | the ending condition, task K4: "a clock among them"; an ending by clock needs no further act | task 21; rule 5.4.2(d), valid on what the condition's cMIP reads from the record through this cMIP (rule 15) | passes, as task 21 |
| 231 | `stand-in: ending by clock`: a period after an anchored notice, a minimum term, a fixed point; met, not yet met, or "not yet anchored" | a condition cMIP of DubLaw's; its points and spans come from rules 14 and 15; "not yet anchored" is rule 17 | passes, the stand-in to be rewritten on the rewrite |
| 233 | `stand-in: open obligation check`: a filling's standing "by the words and the clock it was earned under" | a filling is read under the anchoring of its own Terms (rule 5.11.5); this cMIP answers those Terms' record | passes |
| 239 | `stand-in: abandonment clause`: absence "judged on the terms' clock" | a condition or kind cMIP reads spans through rule 14 and the reach through rule 15 | passes, where the Module gives a reach |
| 240 | `stand-in: milestone terms`: a deadline on the terms' clock, "met, missed (as far as the acts held show) or unknown, from the delivery's own anchoring" | rule 15: met where the delivery's point is not after the deadline's; "missed" is an answer of absence, as anchored naming the reach, in place of as shown | passes; "as far as the acts held show" becomes as anchored |
| 253 | 1.5b: a rotation to a point before a sale; the keeper keeps no order | rule 5.9.1 unchanged; where the sale's acts are anchored, the record orders them against the rotation only where both are anchored to the Terms' record (rule 19) | passes |
| 254 | 1.5c: a thief's pointer, a fan's tip "counts as made only if the fan's client anchored the claim before or at that point" | Money reads no anchoring (Money, rule 5); whether a tip counts is Money's, not this task's | does not fit |
| 258 | 1.8: a deadline "judged against the block height, the deal's clock"; a delivery "anchored nowhere before the point": missed "as far as" | rule 15: the delivery not yet anchored, the deadline passed by the reach, as anchored; the delivery "at neither of the two keepers left" is rule 5.9.2's | passes; the qualifier becomes as anchored |
| 267 | 1.9i: a deal that ends by notice, `stand-in: ending by clock`, a period after a party's notice | the notice is anchored at a point (rule 16); the period is a span (rule 14); the end at the point at that span, read by the condition's cMIP through rule 15 | passes |
| 270 | scenario 1, passes if: splits, receipts and cMIPs' answers; the clock in the list | the ending by clock passes as above; nothing else of the line is this cMIP's | passes, for its clock clause |
| 296 | 2.7: a release to the public domain from a future point; the release "names the clock and is anchored to it"; the agreement "has ended by clock, with no further act" | the release is anchored by its carrier (rule 3), not by naming (rule 23); the ending is rule 5.4.2(d) through rule 15 | passes; "names the clock and is anchored to it" does not fit as written |
| 374 | 3.9e: a timed release, "until its anchoring is shown it is not shown, with the reason 'not yet anchored'" | rule 17, word for word | passes |
| 405 | 3.9aj: a publication over an ended owner; a payment after the dissolution's line | the payment's place is through the Statement naming its receipt (rule 9), as anchored where the Terms name a record; after the dissolution by rule 5.5.3 | passes |
| 407 | 3.9al: a band that changes its singer; the venue's ending condition "the venue's and..." | no anchoring in the line but the ending by condition; this cMIP is not reached | does not fit (no clock read) |
| 489 | 7.7b: a minimum term not yet met; the publication "names its clock (its time reference)" and `stand-in: ending by clock` | the Terms name the record (rule 1); the term is a span from the Terms' own anchoring (rule 15); not yet met where the reach is before the point | passes |
| 490 | 7.7c: a reader without the ending condition's cMIP: "unknown", "never in force by default" | unchecked for the condition (rule 5.4.2(g)); this cMIP's answers on the anchorings stand apart; "in force" is no word of the rewrite | passes as unchecked; the words do not fit |
| 491 | 7.7d: a partner leaving: an ending "anchored after the point" | the ending's point by rule 16, after the deadline's point by rule 15's comparison | passes |
| 495 | 7.9: a subscription that states a clock, its month "counted on a block height"; "provisional", "not in force" | the month is a span (rule 14) on a whole-number Module; unanchored Terms not shown "not yet anchored" (rule 17); "in force" does not fit | passes in substance |
| 496 | 7.10: no dissolving while a listener's month is open: "a month that has not run out on the clock" | the month's end is a point at a span from the listener's payment's place (rules 9, 14 and 15); the obligation not met stops the dissolving (rule 5.4.3), the body's cMIP's | passes |
| 498 | scenario 7, passes if: "the lapse is verifiable against the time reference" | the lapse is a deadline passed by the reach, as anchored (rule 15) | passes, for its clock clause |

COUNTED: 24 lines read, 24 in the table. Three lines do not fit (116, 254, 407): two because Money reads no anchoring in the rewrite, one because no clock is read in it. Wording that does not fit anywhere: "in force", "names a clock is anchored to it", "as far as the acts held show" where the record is named: the rewrite's words are not shown, the carrier, and as anchored.

## 13. Friction and breaking

Each INFERRED, with the rule's number and this session's lean; each a finding for the MOR lead through the Dubsar Suite lead (`report-draft-1.md`, "Findings for the MOR lead").

1. **The 32 bytes cannot be reversed** (Agreements, §3, Kinds of value; §6; rule 5.9.5). The core names the record by a fingerprint of its Module and parameters and gives no field in which the pair itself travels. Lean: the carrier carries the pair (rules 2 and 3), and Terms SHOULD name the Module's specification in `relies_on` (rule 5.1.3). Other reading: the pair travels only in the Terms' `relies_on` and the client's own knowledge, the carrier carrying the 32 bytes alone; a third, the identifier is itself the act id of a published "record declaration" act, which the core does not have.
2. **Field 14 cannot tell Terms' keys from a Statement's** (Development, §3, field 14: "by their numbers in the format of the layer whose socket it fills"). A cMIP filling a Terms task and a Statement task on one layer has one field 14 and two key spaces: `3` is `authors` on Terms and `content` on a Statement. Lean: field 14 absent (rule 8), the carrier's `content` required by the kind's own rule. Other reading: field 14 `[3]`, read against the Statement only, since this cMIP is never named in a Terms socket.
3. **"Where it cannot, the anchoring task's"** (rule 5.4.5) says what decides, not from what. Lean: knots alone, else not shown (rule 19), since rule 5.8.3 closes the grounds of order and names none for this task. Other reading: a rule of this cMIP's own at one point, by the carriers' own order or by act id bytes; refused here as a ground the core does not give.
4. **Rule 5.9.2 and the carrier.** The carrier "is not an act this rule counts" (rule 5.9.5), and rule 5.9.2 speaks of what "counts for the agreement". Lean: the carrier is at the keepers like any act within the agreement, and a copy from elsewhere is evidence (rule 5; the brief's §2). Other reading: a carrier is read wherever held, since the task reads it and the Terms never count it.
5. **The record's reach** (Agreements, §5, task 11's row; rule 5.4.2(d); task 21's accepts, "the record the Terms name, through task 11"). A condition's cMIP "MAY answer valid on what it reads from the record", through this task, but the row's "produces" has no output for how far the record has been read. Lean: the Module's reach, handed through this cMIP as anchored (rules 11 and 15). Other reading: the condition's cMIP reaches the Module itself, outside task 11; refused here, since only Agreements reads an anchoring through its socket (the frame, §3, Order).
6. **The kind socket's parameters** (Agreements, §3, `kind`). Lean: `null` (part 4). Other reading: the record identifier in the parameters, so that the kind line tells the record; refused as a second place for one fact.
7. **The form of A4** (Agreements, §8). The core leaves the identifier's written form to this task. Lean: Appendix A's human form under a label of this cMIP's, `mrec` (part 9). Other reading: the Module's `mspec` and its parameters written in the line, which the header cannot do from the Terms' bytes alone.
8. **`content` names, `refs` knots** (rules 5.7.6 and 5.8.1; the frame, §4). The anchored act in `content` makes no knot, so `fetch naming` by the act id finds no carrier. Lean: `refs` MAY name it (rule 6). Other reading: `relies_on` MUST name it, which would make the carrier rest on the act and bring it under rule 5.7.6; refused here.
9. **No word for "anchored"** (the frame, §5; Agreements, §7). The frame's closed list has no word for the positive answer of task 11; Agreements' table of answers lists the qualifier as anchored and no row for it. Lean: shown, as anchored, stated as "anchored at <point> on <record>" (rule 16). Other reading: valid, which the frame reserves for the check of an act's own bytes and rules.
10. **Two carriers at two points the Module cannot order** (rule 4). The cut says the earlier stands and nothing of a Module that cannot say which is earlier. Lean: anchored, point not shown. Other reading: the first carrier held by knots.
11. **The span's arithmetic** (rule 14). The cut says "a count of points". Lean: `b − a` with `a` not after `b`, and `a + s` for a deadline. Other reading: a count inclusive of both ends.
12. **The Terms' completion and their own anchoring** (rule 5.3.1). Until Terms are complete, "a verifier MUST answer not shown ... for every question under them but the completion itself"; whether the Terms' own anchoring is such a question is not said. Lean: this cMIP answers the Terms' anchoring whenever asked, and the verifier applies rule 5.3.1 to what rests on it. Other reading: not shown until complete.
13. **A carrier's malformed `content`** (rule 3; the frame, §5). The frame reserves invalid to the core's own checks and a layer's part. Lean: shown, no anchoring read. Other reading: not valid under task 23's rule.
