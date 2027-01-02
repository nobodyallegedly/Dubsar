# DubLaw, wave 1, session S1: the settlement kind, draft 1, report

*For DubLaw. Session S1, 2 January 2027. Author: Nobody, allegedly. CC BY 4.0. Built on the MIR (MOR main `dcde58a7`, `docs/mir/next/MIR.md`, sha256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`), a draft, not a frozen core, with task 18's row at `21b5e29a`. Marks: TRACED (the MIR's rule, quoted short), COUNTED (from code rerun here), INFERRED (this session's choice). A count says applied, never works: the checker checks the text against its vectors and is no verifier of the core.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) "If agreements it’s always a cMIP". The wish (10 December 2026): "We’re working towards a final draft."

## 1. The ground, checked

| What | Where | Checked |
|---|---|---|
| The MIR | MOR `docs/mir/next/MIR.md` at main `dcde58a7` (pull request 836) | sha256 computed here: `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, equal to `PINS.md`'s and the brief's; `wc -l`: 1,946 lines, equal. The short commit ids of the brief resolved to `dcde58a7150de1757c5a1a4db41133a91279ad3e` and `21b5e29a9aef499e2e37ae483c1bf0f391d814cb` in a read-only clone of MOR. MOR's repository was read, never edited. |
| The one later line | task 18's row at `21b5e29a` (30 December) | `diff` of the pin against `21b5e29a`: one line, 1593, task 18's row, "the identity the invoice names in `to`" → "the identity, or the agreement by its root, that the invoice names in `payer`" (COUNTED). |
| MOR main today | `0fe27665` (2 January 2027, 11:47) | `diff` of the pin against main: eight lines differ in the whole document (199, 312, 1053, 1063, 1143, 1593, 1837, 1942); the Agreements part (lines 1262 to 1695) differs in task 18's row alone, as the brief said (COUNTED). Every rule this text cites was read at the pin. |
| MOR's lead documents | `docs/lead/principles.md`, `docs/lead/what-stands-now.md`, `docs/decisions.md` | read at `0fe27665` |
| The form | `docs/dubs/cmip-form.md`; `docs/dubs/common.md` at Dubsar `903d41d` ("Answer words", "The way out") | read whole; the concordance note `reports/lead/notes/2026-12-28-cmip-form-concordance.md` read whole (task K7 → 23; answer words → the frame, §5; fields → Agreements, §3) |
| The two texts the form is taken from | DubPay's anchoring cMIP (`reports/dubpay/wave-1/anchoring/`, draft 1, its report and stand-in S-A4); DubLaw's buyer's contest draft 4 (`reports/dublaw/wave-1/C4/`, with `stand-ins.md`, `report.md`, `vectors/buyers-contest.json`, and `tools/dublaw/wave-1/contests/check.mjs`, on `claude/dublaw-w1-c4-contests` at `0f30ab6`) | read whole; the form taken, the content not |
| The need | DubPay's S-C9 (`reports/dubpay/wave-5/D/stand-ins-draft-3/S-C9-the-statement-that-names-a-receipt.md`); conversion's draft 3, C6 to C9, C13, its part 13 (F16, F17, F20, F23); DubLaw's read of 31 December, §3 (merged at main `ef25c8e`); the collective's shapes, §5, item 4 | read |
| The freeze test suite v38 | MOR pull request 373's head, `spec/03-MOR-freeze-test-suite-v38.md` | sha256 `18d5f16bb4e44bbcf82f0219a41f86afbf0a6703dcd37539cccd11e99123517d`, equal to `PINS.md`'s (COUNTED); part 12 reads four of its steps |
| Dubsar main | `422e568` | the branch `claude/dublaw-w1-s1-settlement-kind` starts there |

Nothing outside `reports/dublaw/wave-1/S1/` and `tools/dublaw/wave-1/settlement-kind/` was touched: not `reports/dublaw/stand-ins.md`, not the form, not `PINS.md`, not `docs/`, not any other branch.

## 2. The counts (COUNTED)

From the repository root, `node tools/dublaw/wave-1/settlement-kind/check.mjs`, exit 0:

```
settlement-kind-draft-1.md: 35 cases, 35 match (51 questions, 51 match); words given: disputed, fork, invalid, not an Agreements act, not shown, not valid, shown, unchecked, valid; rules named: 5.1.4, 5.10.1, 5.12.2, 5.3.1, 5.4.4, 5.5.1, 5.6.1, 5.6.2, 5.7.7, 5.9.3, 5.9.5, Agreements, §3, Agreements, §5, Development, rule 8, SK-1, SK-2, SK-5, SK-6, SK-7, the frame, §4
ALL: 35 cases, 35 match; answer words given: disputed, fork, invalid, not an Agreements act, not shown, not valid, shown, unchecked, valid; planted wrong expectations: 2, caught: 2
```

Every answer word given is of the frame's list (§5); "not an Agreements act" is the frame's "not an act of that layer", said with the layer's name. **SK-3 and SK-4 are not in "rules named"** by design: SK-3's answers are the core's (5.10.1: not valid for a held act that is no receipt, unchecked for one not held) and the kind adds nothing, so the rule named is 5.10.1 (`s-settlement-no-receipt`, `s-receipt-not-held`) and SK-3 stands in the ground and in the note of `s-receipt-proof-invalid`; SK-4 restates where and when an act counts, which is the core's (5.9.3, 5.9.5, 5.4.4), so its cases name those rules, SK-4 in the ground. The word **valid** names SK-1, the tie stated, once SK-1 to SK-3 pass.

**The cases**, one line each (the word and rule are the `ties` answer's unless said otherwise):

| id | what | answer |
|---|---|---|
| `s-sound` | the service names the onward receipt | valid, SK-1; counts: shown, 5.5.1; declares: shown, SK-6; readers: shown, SK-7 |
| `s-content-present` | `content` present | not valid, SK-1 |
| `s-params-not-null` | parameters in the kind's socket | not valid, SK-1 |
| `s-settlement-absent` | no `settlement` | not valid, SK-2 |
| `s-settlement-two-hashes` | two hashes in `settlement` | not an Agreements act, Agreements, §3 (the core's word) |
| `s-settlement-no-receipt` | a held Text act in `settlement` | not valid, 5.10.1 |
| `s-receipt-not-held` | the receipt not held | unchecked, 5.10.1 |
| `s-two-receipts-relies-on` | a second receipt in `relies_on` | valid, SK-1, with the note that the tie is `settlement`'s alone |
| `s-receipt-proof-invalid` | the rail Module answers invalid | valid, SK-1, with Money's word in the note |
| `s-terms-not-held` | the Terms not held | unchecked, 5.1.4 (ties and counts) |
| `s-terms-no-terms-act` | `terms` names a Text act | not valid, 5.1.4 |
| `s-terms-not-complete` | the payer's assent not held | not shown, 5.3.1, as shown (ties and counts) |
| `s-stranger` | a stranger ties the receipt | valid, SK-1, noted; counts: shown, SK-5 |
| `s-by-payee` | the onward payee ties its own receipt | valid, SK-1, noted; counts: shown, SK-5 |
| `s-for-power-valid` | made for a party agreement, its power answering valid | valid, SK-1; counts: valid, 5.5.1 |
| `s-for-power-not-valid` | the power answering not valid | counts: not valid, 5.5.1 |
| `s-for-power-unchecked` | the power's cMIP not implemented | counts: unchecked, 5.12.2 |
| `s-for-no-power-one-signer` | no power of the sort; one signer's Statement | counts: not shown, 5.12.2, as shown |
| `s-for-no-power-all-signers` | no power; every signer's Statement, one signing | counts: shown, 5.12.2 (both Statements) |
| `s-for-identity` | `for` names an identity | not valid, the frame, §4 |
| `s-for-terms-not-held` | `for` names Terms not held | unchecked, 5.12.2 |
| `s-role-present` | `role` present | not an Agreements act, Agreements, §3 |
| `s-previous-wrong` | `previous` names another's act | invalid, 5.6.1 |
| `s-fork` | two Statements naming the same `previous` | fork, 5.6.2 |
| `s-record-anchored` | a record; all anchored | valid, SK-1; counts: shown, 5.5.1, as anchored |
| `s-record-statement-not-anchored` | the Statement not anchored | valid, SK-1; counts: not shown, 5.9.5, as anchored |
| `s-record-terms-not-anchored` | the Terms not anchored | valid, SK-1; counts: not shown, 5.9.5, as anchored |
| `s-keepers-at` | two keepers, no record; at both | valid, SK-1; counts: shown, 5.5.1, as shown, naming the two keepers |
| `s-keepers-at-none` | at none of the keepers | valid, SK-1, noted (evidence, 5.9.2); counts: not shown, 5.9.3, as shown |
| `s-keepers-at-some` | at one of two | counts: not valid, 5.9.3, as shown |
| `s-dissolved-after` | anchored after the dissolution | valid, SK-1, noted; counts: shown, 5.4.4, as anchored (counts for nothing new) |
| `s-dissolved-before` | anchored before it | counts: shown, 5.5.1, as anchored |
| `s-kind-not-implemented` | the kind's cMIP not implemented | unchecked, Agreements, §5 |
| `s-kind-no-task-23` | a held cMIP declaring no task 23 | invalid, Development, rule 8 |
| `s-disputed-pointer` | the receipt paid to a disowned pointer | disputed, 5.7.7, as shown (ties and counts) |

**Planted, in a copy** (nothing on disk in the repository changed): `settlement-kind.json` copied to the scratchpad; `s-content-present`'s `ties` expectation changed to valid, and `s-keepers-at-none`'s `counts` rule changed to 5.9.2; `node tools/dublaw/wave-1/settlement-kind/check.mjs <the copy>`: `35 cases, 33 match (51 questions, 49 match)`, two DIFFER lines, exit 1 (§10). The two plants built into the checker (`s-stranger`'s counting named 5.13.1; an unanchored Statement expected shown) print CAUGHT on every run.

## 3. What was written, part by part

`settlement-kind-draft-1.md`, in the form's thirteen parts and part 8a:
- **Title and warning.** The title, the ground (the pin, the one later line, main today, COUNTED), his three lines, his word of 2 January as the lead relayed it (marked as the lead's words), and the line "proves a tie and never a payment".
- **In plain words.** Why the kind exists (5.2.1's "no second assent"; 5.10.1's "through the Statement"), what a Statement of it says, what it never says, and the cost (anyone may make one).
- **3. The task.** Task 23, the socket, the row's question and what it produces; the four declarations (no `content`; the receipt in a field; does not dissolve; not a contest); the specification act's fields in plain words (`[23]`, no field 14); the kind's name, `settlement`.
- **4. Parameters.** `null`; parameters present not valid under the kind (INFERRED, F3); `content` none.
- **5. Accepts and produces.** The row's words; what the kind reads (one fact of Money) and does not; valid and not valid as the frame's §5 gives them; shown and not shown of the counting.
- **6. Needs.** None; task 23's last sentence has nothing to bite on; no keeper, no record of its own.
- **7. Rules.** Beneath (the core's answers first, in the core's words, with 5.7.7 among them); the order SK-1, SK-2, SK-3; **SK-1** what it states, no `content`, `null`; **SK-2** the knot, `relies_on` no part of the tie; **SK-3** the receipt (5.10.1; Money's word beside; a receipt not valid under Money leaves the Statement valid under the kind); **SK-4** where and when it counts (the core's; after the dissolution, shown, counting for nothing new, INFERRED); **SK-5** anyone, no standing, 5.5.1(a) and (b) and 5.12.2, the cost stated; **SK-6** never dissolves, never a contest, reads nothing of the payment, client MUST NOT display "paid"; **SK-7** the readers (the body through 5.10.1; never the anchoring task).
- **8. What it never does.** The frame's §6 list and the Agreements part's own, each left whole.
- **8a. What it asks of the body's cMIP.** Whose Statement it reads (SHOULD; DubLaw's lean for conversion); what it reads of the receipt.
- **9. Header lines.** The kind line with `settlement`; the chain line `terms; settlement; relies_on`; A2; D1 and D3, no D5; the receipt's Money lines; what a person needs that the header lacks.
- **10 to 12.** The stand-ins' sections; the vectors' layout and questions; the suite's four steps read on the MIR.
- **13. Friction.** F1 to F13, each with the rule and DubLaw's lean (§4 below).

`stand-ins.md`: eight labelled sections (the kind's fingerprint; the spec hash; Money's answers by hand; the anchoring; the keepers; a power's answer; the dissolution; the test identities), each with what the core fixes, what the vectors do meanwhile and what replaces it.

`vectors/settlement-kind.json`: 35 cases, 51 questions, in the buyer's contest's layout, MIR field names, no bytes, test identities only. `tools/dublaw/wave-1/settlement-kind/check.mjs`: plain Node, no dependency, the core's rules beneath as shortcuts over JSON, the kind's rules as code, every answer in the frame's words with its rule, two plants, exit 0 only where all pass.

## 4. Every INFERRED choice, and DubLaw's lean

1. **`content` present: not valid under the kind** (SK-1; F4), not "not read" and not the core's "not an Agreements act". Reason: the format admits the field "as the kind says for a socket", so only the kind can refuse it, and a kind that says "nothing more" must.
2. **Parameters in the kind's socket: not valid under the kind** (part 4; F3). The core gives Terms invalid for this (5.9.4) and says nothing of a Statement's socket.
3. **Two hashes in `settlement`: the core's word, not an Agreements act** (part 7, Beneath; F1). The brief grouped the case with the kind's not valid; the field's form is one hash, and bytes outside it are the core's to refuse.
4. **"With none" read as 5.12.2's not shown** (SK-5; F2): a Statement carrying `for` where the agreement's Terms give no power of the kind's sort is not shown, as shown, until every signer's Statement is held, then shown; not valid only where a power answers so.
5. **A receipt not valid under Money leaves the Statement valid under the kind** (SK-3; F5), Money's word beside.
6. **After the dissolution: shown, counting for nothing new** (SK-4; F6), by §7's pattern; a question for DubLaw.
7. **No standing asked** (SK-5; F9), the cost stated and the restriction left to the body (part 8a), as DubLaw's read leaned.
8. **`relies_on` is no part of the tie** (SK-2; F7).
9. **Which questions the anchoring stops**: the counting, not the kind's reading of the form (part 7), as the buyer's contest reads 5.9.5.
10. **The readers' list** (SK-7): the body; a refund, release or decision kind or an ending condition where their texts say; never the anchoring task.
11. **The client rule** (SK-6): never "paid", never "settled", never an assent.
12. **The kind's name, `settlement`** (F13), as DubLaw's read named it.
13. **The words for the constants** (`declares`, `readers`: shown, SK-6 and SK-7): the checker's convention, following the buyer's contest's `readers`; a constant of the text, not a computation, the ground says so.
14. **The keepers read for the Statement asked about alone** (`stand-ins.md`, "The keepers"), the Terms and the assents taken as at the keepers.

## 5. The stand-ins, and what rests on each

| Section | Cases resting on it (COUNTED by reading the cases' `env`) |
|---|---|
| the kind's fingerprint | every case: `kind:test-settlement` in every socket |
| the spec hash | `s-kind-no-task-23` (`env.spec`) |
| Money's answers by hand | `s-receipt-proof-invalid` (`env.money`); "no receipt" and "not held" are the acts held, no env |
| the anchoring | `s-record-anchored`, `s-record-statement-not-anchored`, `s-record-terms-not-anchored`, `s-dissolved-after`, `s-dissolved-before` (`env.anchor`) |
| the keepers | `s-keepers-at`, `s-keepers-at-none`, `s-keepers-at-some` (`env.keepers_holding`) |
| a power's answer | `s-for-power-valid`, `s-for-power-not-valid`, `s-for-power-unchecked` (`env.power`, `env.cmips_held`) |
| the dissolution | `s-dissolved-after`, `s-dissolved-before` (`env.dissolved`) |
| the test identities | every case |

## 6. Questions for DubLaw, with this session's lean

1. **The word after the dissolution** (F6): shown, counting for nothing new, naming 5.4.4? §7 has no row for an act in its signer's own name after the dissolution; 5.5.3 gives not valid for an act made through a power. Lean: shown; if DubLaw judges that §7 should carry the row, a finding for the MOR lead through DubLaw.
2. **Parameters in a Statement's kind socket** (F3): does the core need one sentence for every Statement socket, as 5.9.4 has it for Terms? Lean: the kind's rule is enough for this text; the question is the core's and goes out only if DubLaw judges so.
3. **Refuse `content`, or not read it** (F4)? Lean: refuse.
4. **A second receipt in `relies_on`** (F7): leave it to the core, or forbid it? Lean: leave it.
5. **The brief's two groupings** (F1, F2): two hashes under not valid; "with none" under not valid. Lean: the core's words, as taken; nothing of the kind moves either way.
6. **The name** (F13): keep `settlement` for the kind? Lean: keep.
7. **The test name** (§8): should DubPay's conversion vectors take `kind:test-settlement` now, or keep `cmip-kind-payment-named-test` until the swap? Lean: at DubPay's next pass, one name, this text's; either stands for the one act id to come.
8. **Whether `counts` should name the kind's rules** (SK-4, SK-5) or the core's: this session named the core's where the kind adds nothing and SK-5 where the kind's lean, no standing, is what the case shows. Lean: as taken.

## 7. Seam note for DubPay's conversion (draft 3, C7, C8, C13, F16; S-C9)

- **The socket to write in a Statement's `kind`:** `[<this cMIP's fingerprint>, null]`; in vectors, `{"cmip": "kind:test-settlement", "params": null}`. The kind takes no parameters and no `content`; the Statement names the order in `terms`, the receipt in `settlement`, and the signer's previous act within the order in `previous` (`[]` for a first act; the service's is `[<the order's act id>]`, its Terms act being its first act within the agreement, 5.6.1). Conversion's `cmip-kind-payment-named-test` and this text's `kind:test-settlement` stand for one act id to come; one name at DubPay's next pass (§6, question 7).
- **Whose Statement C7 and C8 read (SHOULD):** this kind restricts no one (SK-5), so C7 and C8 SHOULD read a Statement of this kind only from the order's signer, the filling's holder or the onward invoice's payee (part 8a; DubLaw's read, §3), which closes the route C13 would otherwise open. C7's "the tie is a knot, and the receipt proves what it proves whoever named it" (case C106) stays true of the knot; the SHOULD is about whose knot the body reads, not about the knot.
- **What C7 and C8 read of the receipt:** Money's answers, through the Statement (5.10.1; task 18's row), never this kind's word, which says only "tied" (SK-6); a Statement of this kind naming a receipt the rail Module answers invalid is valid under the kind and the receipt counts for nothing under Money (`s-receipt-proof-invalid`), which is C9's table's first two rows as they stand.
- **What moves in S-C9:** the stand-in's "what this cMIP would ask of the kind" is met: `settlement` carries one receipt; nothing in `content`; who may make it is not narrowed to the parties. Its "On the swap: … unless the kind says who may make it: then C7 names that too" is answered: the kind does not, and C7 names whose Statement it reads by the SHOULD above.
- **F16 and F17 of conversion's part 13:** F16's "what is lacking is a kind" is this text; F17 (5.8.2's last sentence against the row) is with the MOR lead, and this text's F11 says what changes for the kind under either reading (nothing of the onward receipt).

## 8. Seam note for DubPay's split (draft 3 on draft 26; draft 5 on the pin, to come)

- **The split act needs no kind of this text:** a split is a Statement whose `kind` names the split cMIP itself and names the receipt it divides in its own `settlement` (the split's S2, S3). That stays.
- **Where a payout's receipt must be tied to the agreement and nothing else said**, by the split's doer or by the payout's payee, whose only other act within the agreement may be nothing at all: a Statement of this kind, `[<this cMIP's fingerprint>, null]` in `kind`, the payout's receipt in `settlement`, made within the receiving Terms. Whether the split's draft 5 needs such a Statement, or reads payouts' receipts through its own acts, is the split's to say.
- **Whose Statement the split's body part reads (SHOULD), in the split's own words:** the doer's, or the payout's payee's, never a stranger's, for the same reason as conversion's (part 8a; F9). The kind carries no such restriction; the body must.
- **A payout under a power** (a treasurer, a split's doer acting for the agreement): the Statement carries `for` naming the agreement's root and counts in its name where a power of this kind's sort, this cMIP's fingerprint, answers valid (5.5.1(b); `s-for-power-valid`); with no power of the sort, one signing by every signer (5.12.2; `s-for-no-power-all-signers`). The holders' power cMIP the lead briefed on 2 January is that power's cMIP.

## 9. Findings for the MOR lead

None sent out: questions for the MOR lead go to DubLaw (§6, items 1 and 2), and DubLaw judges. Nothing in this text needed the core changed, and nothing of MOR's repository was touched.

## 10. Commands and output

```
$ sha256sum <MIR.md at dcde58a7>; wc -l
f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d   1946
$ diff <pin> <21b5e29a> | grep -E '^[0-9]'
1593c1593
$ diff <pin's Agreements part, lines 1262-1695> <main's Agreements part>   # one row, task 18's
$ node tools/dublaw/wave-1/settlement-kind/check.mjs | tail -3
settlement-kind-draft-1.md: 35 cases, 35 match (51 questions, 51 match); words given: disputed, fork, invalid, not an Agreements act, not shown, not valid, shown, unchecked, valid; rules named: 5.1.4, 5.10.1, 5.12.2, 5.3.1, 5.4.4, 5.5.1, 5.6.1, 5.6.2, 5.7.7, 5.9.3, 5.9.5, Agreements, §3, Agreements, §5, Development, rule 8, SK-1, SK-2, SK-5, SK-6, SK-7, the frame, §4
ALL: 35 cases, 35 match; answer words given: disputed, fork, invalid, not an Agreements act, not shown, not valid, shown, unchecked, valid; planted wrong expectations: 2, caught: 2
(exit 0)
$ node tools/dublaw/wave-1/settlement-kind/check.mjs <scratchpad copy with two wrong expectations> | grep -A1 DIFFER
DIFFER  s-content-present [ties S1]: not valid, SK-1: it carries `content` ({"note":"paid on, 2 January"}) where the kind takes none: ...
        expected: valid (), SK-1
DIFFER  s-keepers-at-none [counts S1]: not shown (as shown), 5.9.3: ... S1 is at none of them: not shown at the keepers; ...
        expected: not shown (as shown), 5.9.2
ALL: 35 cases, 33 match; ... planted wrong expectations: 2, caught: 2
(exit 1)
```

## 11. Checks before push

The diff read whole: no private key, signing words or key file; test identities only (`*.test`); no real money; no onion address, server address or port; nothing from the hosts' folders or the round's research copy; no personal name: the author is "Nobody, allegedly". The branch `claude/dublaw-w1-s1-settlement-kind` from main `422e568`; one commit; a draft pull request against main; nothing merged; no other branch touched.

## 12. What DubLaw checks next

- The eight questions of §6, and F1 to F13 of the text's part 13.
- Whether `counts` should carry `as shown` where Terms name no keepers and no record (this session gives none, the answer resting on the act's bytes and the completion, not on an absence).
- Whether `declares` and `readers` should be questions of the checker at all, or lines of the text only.
- A stranger's read, once DubLaw puts the draft forward as final (`docs/dubs/common.md`, one per set).
