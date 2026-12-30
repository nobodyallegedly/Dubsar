# The payment cMIP, draft 1: the session's report

*DubPay, wave 1 D, 30 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7`, `docs/mir/next/MIR.md`, sha256 `f2360d96…` (whole `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, 1,946 lines, COUNTED by `sha256sum` and `wc -l` in a clone at `dcde58a7150de1757c5a1a4db41133a91279ad3e`): a draft, not a frozen core. Licence: CC BY 4.0 (`LICENSE-DOCS`); the checker and the citations script MIT or Apache 2.0. Marks: TRACED (to a rule, a line or a step of the rewrite), COUNTED (by a script that can be rerun), INFERRED (this session's). Nothing here is decided. Where the prompt and the MIR differ, the MIR wins: §9 says where this session found a difference.*

## 1. What was written, by part

`payment-cmip-draft-1.md`, in the thirteen parts of `docs/dubs/cmip-form.md` read through the concordance of 28 December, opening with "In plain words":

1. **Title**: "The payment cMIP, draft 1", built on `dcde58a7`; its MOR name waits for its specification act (S-P3).
2. **The warning**, in a box: Agreements' own first line and his two lines, quoted whole; the three places a receipt counts in an agreement named, each marked again in rules 14, 15 and 16 and in part 5.
3. **The task**: task 6 through a receipt's `rail module`; field 2 `[6]`; how a rail Module reaches it (field 5); unchecked where the Module or the cMIP is lacking (Money, rule 6). TRACED.
4. **Parameters**: none; what varies is the Module's. TRACED to the socket's shape; INFERRED that the words and not a parameter carry it.
5. **Accepts and produces**: the row quoted; what more the cMIP needs (the Module's word, what the client hands it, the commitment, the payer).
6. **Needs**: field 14 absent. INFERRED.
7. **Sixteen rules**, in five groups: the socket and the Module (1 to 3), the Module form (4), the commitment and the proof (5 to 7), what a verifier does in order (8 to 15), what it never answers (16). Each labelled TRACED, "DubPay's ground, to check" or INFERRED; his words quoted where a rule rests on one (items 1, 10, 11, 13 and 14 of Money's twenty). COUNTED: 16.
8. **The frame's §6 guarantees**, each with how the cMIP leaves it whole, and Money's own four.
9. **Header**: no line added; Money's M1 to M4 as they stand; no D group on a receipt; the verifier's answer for a person displayed and never a line; the commitment never a line; the payer never shown.
10. **Stand-ins**: three of its own, two named from the anchoring cMIP's (§3 below).
11. **Vectors**: `vectors-draft-1.json`, 52 cases; the checker beside them.
12. **Suite steps**: the eight lines of v38 that name `stand-in: payment by rail`, one line each, COUNTED twice; 3 pass in substance, 5 do not fit, none fails.
13. **Friction and breaking**: 14 items, each INFERRED with the rule's number and the other reading; then what left since payment by rail and Dubsar Payments, by name.

## 2. The checker, COUNTED

`tools/dubpay/wave-1/payment/check-draft-1.mjs`, plain Node, no dependency; its first lines say it checks the text against its vectors and is no verifier of the core, checks no signature, no chain, no proof byte and no rail, takes the Module's word as a stand-in, and names task 6. Rerun from a fresh copy of the two folders on 30 December 2026 (Node v22.24.0), it printed:

```
52 cases, 52 match
44 mutants over 16 rules
```

and "Rules with a mutant some case tells apart from the text: 16 of 16. Mutants no case tells apart: none". Each rule has at least one mutant, a reading another session could take, written in plain words in the checker; a case passes only where its answer matches and its named rule is among those whose mutants change the answer, so the checker can be made to fail for every rule.

**Coverage, COUNTED by the checker's last two lines:** 16 rules in the text; 52 cases, every one naming a rule of the text; every rule has at least one case: R1 1, R2 4, R3 2, R4 1, R5 2, R6 1, R7 1, R8 3, R9 5, R10 8, R11 2, R12 3, R13 5, R14 6, R15 5, R16 3. Answers given, in the frame's words: not valid 20, unchecked 9, shown 10, valid 5, not shown 2; and three words that are not the cMIP's own: "invalid" (1, Development's rule 8 for a socket this cMIP does not fill), "not a Money act" (2, Money's format), "not asked" (3, the checker's word for a question this cMIP never answers). The four words of a rail Module each appear at least once as the Module's stand-in word (over the vectors' 56 `module_answers`: valid 52, invalid 2, pending 1, unknown 1; COUNTED by `grep -o` over the vectors' `"word"` values). Every case the prompt required is in: the request-rail payment whose two receipts agree (C31), the two disagreements on purpose, bound (C34) and unbound (C35), the stranger's push-rail receipt (C11), the amount wrong in value (C29) and in unit (C30), the vault entry of another unit (C22), the Module of another payment cMIP (C03), the request rail lacking the purpose (C06), the four words (C16 to C19, the trusted party C20), the address no entry carries (C21), the refund valid (C45), without a counting route (C46), not held (C47), the receipt for an agreement with power (C40) and without (C41), neither answers nor text (C13), two receipts of one payment (C31, C32), the position the list lacks (C23).

**Citations, COUNTED by script:** `tools/dubpay/wave-1/payment/check-citations.mjs`, adapted from the clock Modules' script, run over the text, the three stand-ins, the vectors and this report against the rewrite at `dcde58a7`: the count and the line "N distinct citations, N found" are in the hand-back; every "Money, rule N", "Development, rule N", "Agreements, 5.x.y", "the frame, §N", "task N" and "field N" cited exists in the rewrite, and every "the cMIP, rule N" in the text. A field number is checked against Development's table or Money's type tables, whichever holds it, and the script does not tell which was meant.

## 3. The stand-ins, by name

- **S-P1**, the payment commitment's bytes and tag (rules 5 and 6; Money, §6): to the MOR lead at the test by fire. Lean: `MOR/cmip/payment/commitment` over the deterministic CBOR of `[ payee, amount, answers / null, paid ]`; no salt in the commitment, a rail's freshness in the Module's proof form.
- **S-P2**, the units' act ids (rule 4(c); Money, §2 and §6): test names `unit-sat-regtest`, `unit-sat-signet`, `unit-msat-regtest` until the kind 2 acts are signed.
- **S-P3**, the rail Modules' act ids and this cMIP's own (parts 1 and 3; rules 2 and 4(o)): test names until the acts are signed, as the anchoring cMIP's S-A4.
- **S-A2**, the Modules' machine (rule 4(o)): the anchoring cMIP's, named, not duplicated.
- **S-A3**, the freeze test suite's version (part 12): the anchoring cMIP's, named, not duplicated.

## 4. Findings for the MOR lead

One batch, through the Dubsar Suite lead; each INFERRED, with the rule's number and DubPay's lean. Part 13 of the text has the other readings.

1. **A Module that is no specification: not valid or unchecked** (Money, rule 9; Money, §2; Development, §7; the cMIP, rules 2 and 3). Money's rule 9 says a receipt whose `rail module` "names no rail Module is not valid"; Development's §7 says a verifier that holds an act that is no specification "answers unchecked for every act that names it as its ... Module". Lean: unchecked, naming it, for a held Module that is no specification (a request rail lacking the purpose, a Module lacking fields 11 and 13); not valid for a valid specification that is no rail Module. One sentence in Money's rule 9 would say which.
2. **Task 18's row says `to`** (Agreements, §5, task 18's row: "the payer is the identity the invoice names in `to` (Money, §2 and rule 12)"). Money's field is `payer` (field 2), and it admits an agreement by its root (item 14 of Money's twenty). Lean: "the payer the invoice names in `payer`, an identity or an agreement by its root".
3. **The commitment's tag** (Money, §3, "No tag"; §6; the cMIP, rule 5; S-P1). Money hands the commitment to the payment cMIP and defines no tag; the frame lists the tags the core hashes under. Lean: the cMIP's own tag under `MOR/cmip/`, fixed at the test by fire, and no line of the core.
4. **The entry the Module states, for a vault** (Money, rule 5(a), "the entry the rail Module's answer states as paid"; task 6's accepts; the cMIP, rule 10). A fresh address derived from a source is not the entry's bytes; the Module must be handed the source and state it. Lean: task 6's "the entry paid, as `paid` names it" is read as resolved to the entry's bytes, address or source, before the Module is asked; a word in the accepts would fix it.
5. **Two receipts of the payee's that disagree** (Money, rule 11, which covers two of the payer's; the cMIP, rule 13). Lean: the proof where it binds, the payer's receipt where held, otherwise not shown, both named.
6. **A receipt that is neither side's** (Money, rules 11 and 12; the cMIP, rule 14). A stranger's receipt on a push rail, or one made for an agreement whose power Agreements refuses: what it is to a verifier is not written. Lean: it shows that the money arrived where its proof holds, decides nothing of the purpose, and no refund route in it counts; a clause at the end of rule 11.
7. **Field 14 for a cMIP with no needs** (Development, §3, field 14: `[+ uint]`; the cMIP, part 6). The row speaks only of a cMIP whose socket is a declaration. Lean: absent where the format already requires every field the cMIP reads; a half-sentence in the row.
8. **A push rail that binds the purpose** (Money, §2, "a push rail where the payer pays unasked"; Development, §3, field 13; the cMIP, rules 3 and 6). A push rail Module's field 13 may hold 1; whether a payment "unasked" can carry a commitment is not said, and suite step 3.9z assumes it. Lean: allowed where the Module's words say where the commitment rides; no change.
9. **Pending with no clock** (Money, rule 9; the cMIP, rule 9). A receipt whose proof the Module answers pending is unchecked for as long as no later proof is held. Lean: a stated cost of the Module, no rule; said once in Money's rule 9 or §6 so that no cMIP adds a clock.
10. **The refund's payee is two hops away** (Money, rule 16, "the payer standing, for the refund, as payee of the refund"; §8, M1's refund form; the cMIP, rule 15). The payee of a refund is read through the receipt refunded and its invoice's `payer`; where that payer is an agreement, through `for`. Lean: as rule 15 reads it; M1 already writes "the payer of that receipt".

## 5. Questions for the Dubsar Suite lead

With leans; each INFERRED.

1. **The commitment's four items** (rule 5): payee, amount, invoice or null, entry paid, as Money §6 names them, or also the rail Module, so that a commitment cannot be replayed across rails? Lean: the four; the proof is rail-specific already.
2. **Freshness** (rule 5, S-P1, part 13 item 3): leave a nonce to the Module's proof form, as drafted, or put it in the commitment as draft 6 did? Lean: the Module's; it keeps the commitment rail-agnostic and the receipt unchanged. The on-chain Module's draft 3 changes with it either way.
3. **The entry the Module states** (rule 10, rule 4(j)): the address or source bytes, matched by this cMIP against `paid`'s position, as DubPay's ground has it? Lean: yes; the vectors assume it.
4. **A third party's receipt** (rule 14, finding 6): "shows that money arrived, decides nothing", as drafted, or "shown and counts for nothing"? Lean: as drafted; Money's rule 12 lets anyone bring a push proof in.
5. **The hand-back's examples** (rule 7, client conformance): keep the shapes named in words (a payment-request field for a proof of payment, a wallet connection's reply, a file), or name the standards? Lean: words, outside MOR; the wallet's end report names the standards.
6. **The verifier's answer for a person** (part 9): keep the display shape "paid on <rail>, <amount> <unit>, to <entry>; the rail says: <word>; rests on: <party or own node>" as client conformance? Lean: keep; DubWeb reads it (§7).
7. **Part 12's five steps that do not fit**: propose to the suite's rewrite that a payment cMIP is named by the Module's field 5 and a payee's rails, never by Terms? Lean: yes, one line for the rewrite's authors.
8. **The checker's "not asked"** (rule 16): keep as the checker's own word, as the anchoring checker did? Lean: keep.

## 6. What the rail Modules' session needs from this draft

- **The Module form** (rule 4), lines (a) to (o), each a line of the Module's words: rail and network by number; kind and binds agreeing with fields 11 and 13; units by act id (S-P2); the address form and the source form in CDDL, with the fresh-address derivation and the stated cost of a published source; the proof form in CDDL, with its pending state; how the rule checks a proof, what it reads, what the client hands it, what it trusts, the trusted party named or none; where the commitment rides; which payment a proof is; what the answer states; depth and margin as costs; the refund route's form (a `rail`); what the rail reveals; field 5 this cMIP (S-P3), field 6 S-A2.
- **The commitment's placement** (rule 6): BOLT 11's description hash for Lightning; the pay-to-contract tweak for on-chain, with the freshness question of S-P1 answered first (lean: a nonce in the proof, hashed with the commitment under a tag of the Module's; the salt leaves the commitment). Both Modules' draft 3 carry "the payment commitment" of the older cMIP, five items with a salt and a purchase; both are re-read to the four items.
- **The answer's shape** (rule 4(j)): `{ word, fingerprint, trusted party or none, amount [unit, value], entry (the address or source bytes matched), payment (the rail's identity of the transaction) }`; the vectors' `module_answers` are this shape in test form.
- **The proof in field 1** (rule 7): deterministic CBOR of the proof form, one byte string; a proof that does not decode answers invalid in the Module's word.
- **The refund route's form** (rule 15, rule 4(m)): a `rail`, nothing more; the Module says so.
- **Fields 11 and 13**: `0` and `[0, 1]` for both current Modules; a push-rail Module says in words what it binds (rule 3).
- **Stated costs** Money requires (rule 4(e), (n)): what a published source reveals; what identifying data a proof needs; pending with no clock; fees, dust floor, exact amounts.

## 7. What DubWeb's standard needs shown

For a receipt a stranger reads (DubWeb's principle 10, `docs/dubs/dubweb.md`): the rail, by the Module's words; the rail's word as the Module's, marked so and kept apart from the frame's (the frame, §5); the trusted party by name, or "own node"; the amount by M4, value and unit by the unit's words, "displayed, not compared"; the entry by M1, the position counted from 1; this cMIP's answer in the frame's word with its ground, beside the receipt and never in a header (part 9). Never the payer: "the payer, or a gift, takes no line" (Money, §8) and "The person who paid is never shown" (DubWeb, principle 10); never the commitment (no line translates `proof`); never a sum (rule 16).

## 8. What the four finals' passes take

- **The payer** (rule 14): read from the invoice's `payer` alone; an identity or an agreement's root; the payer's receipt told by its signer or by `for`, Agreements' answer named and waited on; no payer in MOR where the invoice names none or the receipt answers none. The finals' word "claim" becomes "the payer's receipt" everywhere.
- **`paid`'s positions** (rule 10): three cases told apart by the first item; positions from 0 in the bytes, from 1 in M1; a position the list lacks is not valid, an act not held unchecked.
- **The unit line** (rules 10 and 11; M4): a receipt's unit is the Module's and, for a vault entry, the entry's; "an amount in one unit meets no amount in another" (Money, rule 15); the finals' examples in satoshi against millisatoshi are not valid, never converted.
- **The refund case** (rule 15): `paid = [ 2, receipt ]`; the route counts only in the payer's receipt; the refund's payee is the refunded payment's payer; M1's refund form; the refund MAY answer an invoice serving the act that makes it due, and nothing here says whether it is due.

## 9. Where the prompt and the MIR differ

Nothing of substance: every rule the prompt named was found in the rewrite as the prompt read it. One wording: the prompt lists "receipt with neither answers nor text (not valid, format's, as ground)"; in the rewrite that receipt is within the format and not valid by Money's own sentence under type 2, with the frame's §4 as its reason, while "not a Money act" is the format's word (item 1 of Money's twenty: "So not valid it is"). The vectors give the ground as "Money, §3, type 2 (the frame, §4)" (C13), and keep "not a Money act" for a payload outside the format (C14, C15).

## 10. Checks before the push, COUNTED

Every cited rule number exists in the rewrite (§2, by script); every stand-in named in the text has its file (three, `ls`, and the two of the anchoring cMIP's exist on main); every vector names a rule and every rule has a vector (§2, by the checker's own count); the checker reruns clean from a fresh copy and fails on each mutant (§2); no line ends in a space (`grep -rn ' $'`, no match); nothing forbidden (no key, no address, no port, no real money, test names only; the 64-hex values are the MIR's and the suite's sha256 from `PINS.md` and the pin's full commit); his personal name nowhere; only `reports/dubpay/wave-1/payment/` and `tools/dubpay/wave-1/payment/` on the branch.
