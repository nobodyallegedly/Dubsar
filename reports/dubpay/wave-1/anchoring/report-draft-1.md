# The anchoring cMIP, draft 1: the session's report

*DubPay, wave 1 A, 29 December 2026. Built on the MIR's rewrite at MOR main `f9875d9f`, `docs/mir/next/MIR.md`, sha256 `b863dcd4…`: a draft, not a frozen core. Licence: CC BY 4.0 (`LICENSE-DOCS`); the checker MIT or Apache 2.0. Marks: TRACED (to a rule, a line or a step), COUNTED (by a script that can be rerun), INFERRED (this session's). Nothing here is decided.*

## 1. What was written, by part

`anchoring-cmip-draft-1.md`, in the thirteen parts of `docs/dubs/cmip-form.md` read through the concordance of 28 December, opening with "In plain words":

1. **Title**: "The anchoring cMIP, draft 1", built on `f9875d9f`; its MOR name waits for its specification act (S-A4).
2. **The warning**, in a box: Agreements' own first line and his two lines, quoted whole.
3. **The task**: task 11, Anchoring, through Terms' `anchoring`, the main one; task 23, Kind, for the carrier; field 2 `[11, 23]`. TRACED.
4. **Parameters**: none at either task; the kind socket `[ <this cMIP>, null ]`. INFERRED.
5. **Accepts and produces**: the two rows quoted; what more it needs (the Module's word, what the client hands the Module, the Terms' own carrier).
6. **Needs**: none beyond field 9; no field 14. The lead's cut.
7. **Twenty-three rules**, in seven groups: the identifier (1, 2), the carrier (3 to 8), by act id only (9), the Module (10 to 12), comparison and spans (13 to 15), the answers (16 to 22), what it never does (23). Each labelled the lead's cut or INFERRED. COUNTED: 23.
8. **The frame's §6 guarantees**, each with how the cMIP leaves it whole.
9. **Header**: A4 in the human form under a label `mrec` (INFERRED); the carrier's kind line; D1, D3, no D5; the verifier's answer "anchored at <point> on <record>", never a line.
10. **Stand-ins**: four, by name (§3 below).
11. **Vectors**: `vectors-draft-1.json`, 43 cases; the checker beside them.
12. **Suite steps**: the 24 lines of v38 that say "clock", one line each, COUNTED twice; 21 pass in substance, 3 do not fit (lines 116, 254, 407).
13. **Friction and breaking**: 13 items, each INFERRED with the rule's number and the other reading.

## 2. The checker

`tools/dubpay/wave-1/anchoring/check-draft-1.mjs`, plain Node, no dependency; its first lines say it checks the text against its vectors and is no verifier of the core, and name tasks 11 and 23. Rerun from a fresh copy of the two folders on 29 December 2026 (Node v22.24.0), it printed:

```
43 cases, 43 match
39 mutants over 23 rules
```

and "Rules with a mutant some case tells apart from the text: 23 of 23. Mutants no case tells apart: none". Each rule has at least one mutant, a reading another session could take, written in plain words in the checker; a case passes only where its answer matches and its named rule is among those whose mutants change the answer, so the checker can be made to fail for every rule. COUNTED.

**Coverage, COUNTED by script:** 23 rules in the text; 43 cases, every one naming a rule of the text as its primary; every rule has at least one case (R15 and R19 four each, R5, R6, R14, R17, R18 three). Answer words covered, in the frame's words: shown as anchored (17), shown without qualifier (3), not shown as anchored "not yet anchored" (11, two of them also per anchoring), not shown without qualifier (3), unchecked (5), per anchoring (1); "invalid" (2) and "not asked" (1) are the verifier's answer under 5.9.6 and Development's rule 8 and the checker's word for a task not asked, never the cMIP's own.

**Citations, COUNTED by script:** 33 distinct rule, task and numbered-rule citations across the text, this report and the stand-ins, every one found in the rewrite at `f9875d9f` (Agreements' "5.x.y." rules, Development's and Money's "Rule N.", the task table). The older draft's numbers in S-A3 stand on lines that name draft 26 and were not checked against the rewrite.

## 3. The stand-ins, by name

- **S-A1**, the record identifier's recipe (rule 1; Agreements §6): the tag's text and the bytes hashed, to the MOR lead at the pin. Lean: `MOR/cmip/anchoring/record` over the deterministic CBOR of `[ module, params ]`.
- **S-A2**, the Modules' machine (rule 10; Development field 6, rule 18): the Modules' session carries it; nothing of this cMIP changes with it.
- **S-A3**, the freeze test suite's version (part 12): v38 is the older texts'; the three lines that do not fit will not return.
- **S-A4**, this cMIP's own act id (parts 1 and 7; Development rule 1): the test name `cmip-anchoring-draft-1` stands for it in the vectors.

## 4. Findings for the MOR lead

One batch, through the Dubsar Suite lead; each INFERRED, with the rule's number and DubPay's lean. Part 13 of the text has the other readings.

1. **The 32 bytes of field 9 cannot be reversed** (Agreements, §3, Kinds of value; §6; 5.9.5). The core names the record by a fingerprint of `[ Module, parameters ]` and gives no field for the pair. Lean: the carrier carries the pair (rules 2 and 3), and Terms SHOULD name the Module in `relies_on` (5.1.3); if the core wants the pair in the Terms, that is a field of the core's to add.
2. **Field 14 has one key space for two act types** (Development, §3, field 14: "by their numbers in the format of the layer whose socket it fills"). A cMIP filling a Terms task and a Statement task of Agreements cannot say "`content` on the Statement" without saying "`authors` on Terms". Lean: field 14 absent (rule 8); or a sentence in field 14's row that the keys are read against the type whose socket names the cMIP.
3. **"Where it cannot, the anchoring task's"** (5.4.5) names what decides and not from what. Lean: knots alone, else not shown (rule 19), since 5.8.3 closes the grounds of order; a half-sentence in 5.4.5 or 5.8.3 would close it.
4. **The record's reach** (Agreements, §5, task 11's row; 5.4.2(d); task 21's accepts). A condition's cMIP "MAY answer valid on what it reads from the record", through task 11, yet the row's produces has no output for how far the record has been read, without which no deadline can be "passed". Lean: add to the row's produces "and how far the record is read, as the Module states it" (rules 11 and 15).
5. **No word for the positive answer of task 11** (the frame, §5; Agreements, §7). The closed list has shown, not shown, unchecked; "anchored" is Agreements' term, and §7's table has the qualifier and no row for the answer itself. Lean: shown, as anchored (rule 16); a row in Agreements §7, "shown | an act anchored at a point of the record | rule 5.9.5", would say so.
6. **5.9.2 and the carrier.** The carrier "is not an act this rule counts" (5.9.5) and 5.9.2 speaks of what "counts for the agreement". Lean: the carrier is at the keepers like any act within the agreement, a copy from elsewhere evidence (rule 5); one clause in 5.9.5 would settle it.
7. **5.3.1 and the Terms' own anchoring.** Until complete, "every question under them but the completion itself" is not shown; whether the Terms' own anchoring is such a question is not said. Lean: it is answered (rule 16 counts from the later of the two anchorings anyway); a word in 5.3.1 or 5.9.5.
8. **A carrier whose `content` is not in its kind's form** (the frame, §5, invalid; task 23). Invalid is reserved to the core's checks and a layer's part; what a kind's cMIP says of a Statement whose `content` it cannot read is not given. Lean: shown, no anchoring read (rule 3).
9. **Two anchored acts at one point of a record whose Module cannot order them, and 5.7.2**: "two anchored acts are no fork" holds, and the order is not shown (rule 19); if both would dissolve the agreement, 5.4.5 leaves the agreement with two attempts neither of which is first and no fork: the text should say what then stands (lean: not dissolved, as anchored, both named, until a knot or a later act orders them).

## 5. Questions for the Dubsar Suite lead

With leans; each INFERRED.

1. **The pair in the carrier** (rules 2 and 3, finding 1): keep the pair in `content`, or the 32-byte identifier alone? Lean: the pair; it is what lets "per anchoring" name the other record.
2. **`refs` MAY name the anchored act** (rule 6): keep as MAY, make it MUST, or forbid? Lean: MAY; it costs nothing and lets `fetch naming` find carriers.
3. **The keepers and the carrier** (rule 5, finding 6): read carriers only from the keepers, as drafted? Lean: yes, as the brief's §2 reads 5.9.2.
4. **The reach** (rules 11 and 15, finding 4): keep it in draft 1 as INFERRED, or cut it until the MOR lead answers? Lean: keep; DubLaw's deadlines cannot be read without it.
5. **The span's arithmetic** (rule 14): `b − a`, with `a` not after `b`; a deadline at `a + s`. Lean: as drafted; DubLaw says whether its deadlines want the ends counted.
6. **Field 14 absent** (rule 8, finding 2), or `[3]`? Lean: absent, as the brief cut it.
7. **The kind socket's parameters `null`** (part 4) and the kind's name **`anchoring`** (rule 7), the label **`mrec`** (part 9): all three INFERRED; any may change without a rule changing.
8. **The three suite lines that do not fit** (116, 254, 407): drop them in the suite's rewrite, or keep them as Money's no-anchoring cases? Lean: keep 116 and 254 rewritten as what Money does without an anchoring (Money, rule 5; task 17's "or nothing"), DubPay's earlier finding 2 standing.

## 6. What the Modules' session will need from this draft

- **The Module form** (rule 10), as a list its words fill: the record; the point and whether whole numbers; the proof bytes' form; how an entry is checked, what source, what is trusted, the trusted party named; comparison, and the order within a point or that there is none; the parameters' form (rule 1's `params`); the margin; the depth as cost; field 5 this cMIP; field 6, S-A2.
- **What it accepts and produces** (rule 11): act id, point, proof, what the client hands it; entered, not entered, pending, cannot tell, in its own words with its fingerprint; its reach (rule 15); its order within a point (rule 19). The vectors' Module descriptors (`point_kind`, `margin`, `compares`, `orders_within_point`, `span`, `span_words`, `trusted_party`) are these fields in test form.
- **The proof forms this draft expects** (INFERRED, from the brief's §4): for the Bitcoin clock, the commitment to the act id in a transaction of the block, the path from the commitment to the block, the block's place in the chain as read against the header source, and the position in the block for the order within a point; the point a height, whole, no margin, the depth stated as cost; `params` the network, regtest or signet only. For the timestamp clock, the server's signature over the act id and its time; the point whole seconds; the server the trusted party, named in `params` by its identity hash; no order within a second.
- **What a Module says of a knot**: that an act merely naming a block or a stamp is not anchored (rule 23).

## 7. What DubLaw's reading should test first

The span rule against its deadlines: C, E, F, I, J2 and C3 by DubLaw's A1 (`reports/dublaw/stand-ins.md`), each written as a point of the record or as a span (rules 14 and 15), read on both suite Modules alike: a height on the chain, seconds on the stamp server. In particular: whether every deadline counts from the Terms' own anchoring, as the brief and rule 15 say, or some from another anchored act (a notice, a delivery: v38's 1.9i), which rule 14's arithmetic gives from any point but rule 15's wording does not name; whether "missed" is readable with the reach as drafted (rule 15, finding 4); whether the "not yet anchored" of unanchored Terms (rule 17) is what DubLaw's texts expect where Terms are anchored late; and whether an act at the deadline's own point meets it (rule 15: "not after"). The cases C23 to C26 and C20 to C22 are the ones to read.

## 8. Checks before the push, COUNTED

Every cited rule number exists in the rewrite (script, §2); every stand-in named in the text has its file (four, `ls`); every vector names a rule and every rule has a vector (script, §2); the checker reruns clean from a fresh copy and fails on each mutant (§2); no line ends in a space (`grep`); nothing forbidden (no key, no address, no port, no real money, test names only; the two 64-hex values are the MIR's and the suite's sha256 from `PINS.md`); only `reports/dubpay/wave-1/anchoring/` and `tools/dubpay/wave-1/anchoring/` on the branch.
