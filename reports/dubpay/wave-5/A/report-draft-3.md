# Routing by unit limits, draft 3: the session's report

*DubPay, wave 1 H, 30 December 2026. Nothing here is decided. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Marks: TRACED (the words of the pin or of the payment cMIP give it), COUNTED (by a script that can be rerun), INFERRED (this session's). Texts CC BY 4.0; the two checkers MIT or Apache 2.0.*

**In short.** Draft 2's routing stands: of its 40 cases, 33 give the same entry, or the same want of one (COUNTED). Seven do not: six refunds, which this cMIP is no longer asked of, and C30, a receipt whose amount is not the rail's. What changed is where each rule rests and the words it answers in. Eight of ten stand-ins fell. Of the seven findings for the MOR lead (§6), two matter most: by the letter, one wrong hash in a routing declaration could strike an identity; and a refund of any size follows the payer's signing key, with nothing to bound it.

## 1. The ground, checked

- **The MIR as pinned**: MOR main `dcde58a7150de1757c5a1a4db41133a91279ad3e`, `docs/mir/next/MIR.md`, sha256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, 1,946 lines (COUNTED by `sha256sum` and `wc -l`). A draft, not a frozen core.
- **The payment cMIP's draft 1**: Dubsar main `dafd075`; its files are the same on main today (COUNTED by `git diff`).
- **After the pin**: MOR main at `304ae448` differs from it in two lines and no more (COUNTED by `diff`), both the MOR lead's, both of 30 December:
  1. Agreements, task 18's row (`21b5e29a`, 15:07): "the payer is the identity the invoice names in `to`" now reads "the payer is the identity, or the agreement by its root, that the invoice names in `payer`". Read as main has it; this cMIP reads no payer.
  2. Money, §3, the `rail` line (`f5858da0`, 15:14). It touches routing: a pointer with a rail twice is no act of Money, a vault with an entry twice is read as none. R1 follows main's wording, quotes the pin's beside it and says why; cases C42 and C43.
- **The MOR lead's list for the next sitting** (`docs/lead/notes/2026-12-31-money-second-coffee.md`, at `304ae448`) holds proposals, not text. It was read so that §6 repeats none of it; its items are named where a finding joins one.
- **On Dubsar's main since this session began**: the two rail Modules' draft 4 (`6668f4d`), written under the payment cMIP's draft 1. They are not this pass's ground, and were read for two things. Neither Module's answer states an order for a payment (their rules L10 and O10), which finding 1 of §5 rests on. Each carries one unit per network, the satoshi. Nothing in the text turns on that; the made-up Lightning Module of the vectors carries two so that C45 and C54 can show that two units never meet.

## 2. What was placed, by item of the prompt

"Unchanged" means the rule gives draft 2's answer; every rule's sentences were rewritten on the pin.

| Item | What changed | Label |
| --- | --- | --- |
| 1. Title, ground, warning | the new ground line; his two lines exact; the box gains the core's own line on Agreements, which the cMIP form asks for | TRACED |
| 2. Names and numbers | `payer`, `for`, "the payer's receipt", tasks 18 to 24. Every old number re-found by its words. Money's stand at the same numbers; Identity's and Envelopes' moved. The table of names and numbers is in part 3 | TRACED |
| 3. The socket | `[ cmip, params ]`, kind 2. A broken declaration is read as none, so the flow by default (R12); broken parameters are this cMIP's own answer (R2), `null` among them | TRACED |
| 4. Needs | no field 14; part 6 is one short paragraph | TRACED |
| 5. What it reads, who asks | task 16's accepts, word for word, is the vectors' question and nothing else (R1, R12) | TRACED |
| 6. The payer's client | rule 3's client conformance quoted whole in part 9, with what the client says each time it does not pay | TRACED; what it displays INFERRED |
| 7. The payer | read from the invoice's `payer`, by Money. This cMIP reads none; it matters only to whether a refund route counts (R12) | TRACED |
| 8. The refund | R10 is now "not asked", with rule 16 quoted whole. Draft 2's refund routing is gone | TRACED; that no bound is set, INFERRED |
| 9. The entry | R6 and R7 unchanged. R11 lists what Money and the payment cMIP answer first, with a case for every row but one, then runs R1 to R9 again | TRACED; the order INFERRED |
| 10. The unit | R3, and R4's "larger of the two", unchanged; a limit never meets an amount in another unit | TRACED; the larger, draft 2's |
| 11. An agreement as payee | never asked. Where its Terms are silent, the flow by default (R12) | INFERRED; finding 3 of §6 |
| 12. As the chain stood | Money's rule 5(b), no anchoring. R9's fork re-found in Money's rule 1 and the frame, §3 | TRACED |
| 13. An entry twice | main's wording (§1 above) | TRACED |
| 14. The header | Money's M1 to M4. No line of routing's own; draft 2's proposals for one are struck | TRACED |
| 15. The suite | 17 rows: 8 pass, 8 do not fit, 1 fails as written: 3.7w, the bound on a refund (COUNTED; the verdicts INFERRED) | INFERRED |
| 16. Part 13 | draft 2's F1 to F16 each kept, answered, narrowed or struck, with the pin's words; F17 to F25 new; what left, by name | INFERRED |
| 17. Stand-ins | §4 below | TRACED |

**The words.** An entry is now **shown**, not valid: the frame says valid of an act. Parameters outside the grammar are **not shown**, with the reason (F17). An invoice not held that could change the entry is **unchecked** (F24).

**A fourth mark.** The text labels this cMIP's own grammar "draft 2's": no core text gives it, and it is not this session's.

## 3. The checkers (COUNTED)

From a fresh copy of the branch's files, Node v22.24.0:

```
node tools/dubpay/wave-5/routing/check-draft-3.mjs
75 cases, 75 match
52 mutants over 12 rules
```

It exits 0, and exits 1 under each of the 52 mutants run alone (`--mutant <name>`). Every case names a rule and every rule has at least three cases. It checks that the text and the vectors agree; it is no verifier of the core.

```
node tools/dubpay/wave-5/routing/check-citations.mjs <the MIR at the pin>
256 distinct citations, 256 found (13 files read)
```

It checks that what is cited exists, not what is said of it. With `--quotes` it also looks up every quotation word for word; those found in neither the MIR nor the payment cMIP were read by eye against their own sources.

**The vectors**: draft 2's 40 cases kept by id, 35 new. 94 payee pointers, each with its `text`; 73 vaults, each a list; 33 receipts and 18 invoices, each reaching a text but the two receipts, C68 and C70, whose cases are about that.

## 4. Stand-ins

- **Fallen (8)**: S-R1, S-R2, S-R3, S-R5, S-R7, S-R8, S-R9, S-R10. Each file's first line says on what; draft 2's text is kept below it.
- **Narrowed (2)**: **S-R4**, to two things: no rail Module's answer has a place for the order of a payment, and Money's rule 5 does not name a rotation that changed the routing alone. **S-R6**, to an agreement whose Terms do not say where a payment lands.
- **Standing whole**: none.

## 5. Findings for the payment cMIP's draft 2

In 2 and 5 draft 1 and the MIR differ; the MIR's reading is the one placed.

1. **The payment cMIP, rule 4(j): a Module's answer has no place for the order of a payment.** Money's rule 5 says what would order a payment against a later pointer or rotation: "the rail Module's answer under task 6 (rule 9)". Draft 1 lists what that answer states, and an order is not on the list, so a receipt to an older pointer is always not shown (C44). *Lean:* the Module states an order, or says that it states none. Should the MOR lead's B3 and B4 be taken, this falls. TRACED.
2. **The payment cMIP, rule 15: its quotation of Money's rule 16 ends too soon**, at "(c) does not apply". The sentence goes on: "the routing answer of rule 3 not bounding it; whether anything bounds it is the payer's routing cMIP's (task 16)". *Lean:* quote it whole; this routing cMIP sets no bound (R10). TRACED.
3. **The payment cMIP, rules 10 and 16: that task 16 is asked last is not said.** *Lean:* one line in the first of them: where an earlier check already settles the receipt, the routing cMIP is not asked, as R11's table has it. INFERRED.
4. **The payment cMIP, rule 4(c): the units a Module lists decide whether a payer has anywhere to pay** (R6, R8). *Lean:* say that the list is closed, and that a payer's client reads it before paying. INFERRED.
5. **The payment cMIP, rule 10, and its header part, cite "the frame, §2"** for positions displayed from 1. In the pin that line is in "How to read this document" and Appendix B. TRACED.

## 6. Findings for the MOR lead

In order of weight. All INFERRED, the words quoted TRACED.

1. **One wrong hash in a routing declaration could strike an identity** (Development, rule 8; the frame, §2; F23). Rule 8 of Development says of a socket naming a specification that does not fill its task: "the act that so names it is invalid". Here that act is a genesis or a rotation. The frame says "An act of Identity is checked in Identity alone, by Identity's rules, whatever rests on it". *Lean:* the frame's line decides: the socket is filled with nothing, the default answers, the chain act stands. One clause in Development's rule 8 for declarations, task 17's too.
2. **Rule 16 hands the routing cMIP an answer nobody asks it for** (Money, rule 16, §5 and M2; Development, rule 7; F19; joins B11). "whether anything bounds it is the payer's routing cMIP's", but task 16 asks one thing, where a payment lands, through the payee's chain; and "a cMIP's answer to a question the core did not put is no answer of the core". What it costs: a refund route is signed with the signing key, so whoever holds a payer's phone can point money coming back, of any size, at themselves until the payer rotates. *Lean:* the row asks it, through the payer's chain: may this refund land on its route, yes or no. Otherwise the clause goes from rule 16 and M2, and rule 16 states the cost.
3. **An agreement is paid and its Terms do not say where** (item 11; Money, rules 3 and 4; F18, S-R6). The pin gives no answer: rule 3's default is for a payee's chain, an agreement has none, and rule 4 sends the question to the Terms. B13 says what a verifier answers of (c), not where a payer pays. *Lean:* a clause in rule 4: where the Terms say nothing of it, the flow by default, the `rails` of the agreement's pointer that counts.
4. **A rotation that changed only the routing** (Money, rule 5; F20, S-R4; joins B4). Rule 5's sentence on the order names a rotation "that changed the vault or left the pointer out". Condition (c) turns on the routing declaration too, and B4 mends (b) alone. *Lean:* B4's words for (c) as well: the entry rule 3 gives at a point of the chain where the pointer or vault `paid` names counted. Otherwise a payee who lowers a limit unsettles good receipts already made (C59).
5. **"One entry"** (Money, §5, task 16; F16, F1; joins B2). Two things. Rule 17 knows a payer's client "that finds nowhere to pay", and the row has no word for it: *lean*, "or none". And where B2 lets any rail of the pointer count by default, a routing cMIP still gives one entry only, so a payment made to the vault when the flow would do is not valid (C40): *lean*, rule 5(c) to read "an entry rule 3 admits".
6. **Which of rule 5's conditions decides** (F21; joins B8). B8 says a check that fails decides over one left unchecked. It does not say so over one not shown, which is what (b) can answer. *Lean:* the same for both; R11 would then ask this cMIP there too.
7. **Which amount task 16 reads** (F9, F10; joins C11). *Lean:* C11's clause as it stands is enough for this cMIP, which compares the larger of what the payer intends and what the invoice asks.

## 7. Questions for the Dubsar Suite lead

1. **A bound on refunds.** Should the row come to ask for one (finding 2 of §6), does this cMIP answer as draft 2 did? *Lean:* yes: up to the payer's own limit the route, above it no. A limit is the one thing a thief with the phone cannot change.
2. **The word for what a cMIP works out.** "Shown" here, "valid" in draft 2 (F17). The other three finals meet the same choice. *Lean:* one habit for all four: valid of an act or a proof, shown of an entry worked out from them.
3. **This cMIP's own act id** does not exist yet and has no stand-in file; the text says so in part 3, and the vectors write a test name. *Lean:* widen the payment cMIP's S-P3 to every specification of DubPay's.
4. **The suite's lines.** Nine of the 17 rows do not fit or fail. *Lean:* DubPay hands them over in one list, once the four finals' passes are in.

None is for Nobody, allegedly.

## 8. What conversion's pass can take

- **The vectors' shapes**: a declaration's value bare; a vault as its list; `paid` in its three cases; a rail Module's answer in the payment cMIP's form; one act to a line. The checker refuses a case whose act lacks a required field or a route to a text, unless the case tests that.
- **The name-to-number table**: part 3 of the text; `numbers` and `field_names` in the vectors; `TYPES`, `KINDS` and `FIELDS` in the checker. `check-citations.mjs` checks them against the pin's own rows.
- **The unit line**: units are compared as act ids and never converted. A receipt's unit is the Module's (Money, rule 9) and, for a vault entry, the entry's (rule 5(a)); an amount in one unit meets no amount in another (rule 15).
- **`check-citations.mjs`** itself, with its file paths changed.

## 9. Where the prompt and the ground differ

The ground was followed each time.

1. The prompt writes the declaration `[ routing, params ]`; the pin, `[ cmip: hash, params: any ]`.
2. The prompt puts the `rail` line in Money's §2; it stands in §3.
3. The prompt's quotation of rule 16 stops at "(c) does not apply"; the sentence goes on (finding 2 of §6). R10 quotes it whole.
4. The prompt reads S-R10 as what a client tells the payer. The file was about telling who the payer is. What a client says before paying is Money's rule 3's, in part 9.
5. The prompt lists a fingerprint in a Module's answer in test form. The payment cMIP's vectors write none there, though the payment cMIP's rule 4(j) lists one: the receipt's `rail module` names the Module. These vectors follow them.
6. The 51 vault-shaped objects of draft 2's vectors are 38 vaults, 12 expected entries and one `paid` (COUNTED). The first became lists; the others, `[ 1, chain act, position ]`.

## 10. Before the push

- **Counted.** Both checkers run clean from a fresh copy, and the first fails under each mutant. Every case names a rule of the text, and every rule has a case. Every stand-in named has its file. No line ends in a space.
- **Read.** The whole diff, for a key, signing words, a key file, an address of any node, service or wallet, an onion address, a port, real money, a personal name: none. Test identities and test units only, on signet and regtest by number.
- **On the branch.** The text, its vectors, this report, the ten stand-ins and the two checkers. No core text, no other final, no other Dub's file is changed.
