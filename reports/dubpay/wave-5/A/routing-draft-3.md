# Routing by unit limits, draft 3

Built on the MIR's rewrite as pinned at MOR main dcde58a7, docs/mir/next/MIR.md, sha256 f2360d96…, and the payment cMIP's draft 1 (main dafd075): a draft on a draft, not a frozen core.

> **WARNING.** In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".
>
> This cMIP is built on a draft, not a frozen core: the MIR's rewrite is pinned at `dcde58a7` and still a draft under his read, and the payment cMIP's draft 1 (`dafd075`) is a draft on it. Every stand-in it rests on is in `stand-ins/`, labelled with what it waits for. It is a proposal, DubPay's, not a decision.
>
> The core's own line, which the form of every cMIP asks for: "**Agreements is not to be used bare.**" (Agreements, its first line.)

*DubPay, wave 1 H, 30 December 2026. Draft 3 of the routing cMIP: draft 2's rules, placed one by one on the core as it now reads. Drafts 1 and 2 stay beside it, unchanged (`routing-cmip.md`, `routing-draft-2.md`); why draft 2 settled what it did is in `answers.md`. The ground, whole: MOR main `dcde58a7150de1757c5a1a4db41133a91279ad3e`, sha256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, 1,946 lines (COUNTED by `sha256sum` and `wc -l`). Every "§" and every rule number below is that text's; "the payment cMIP, rule N" is its draft 1's; this cMIP's own rules are R1 to R12. Where this text and the MIR differ, the MIR wins. Every sentence not quoted from him, from the MIR or from the payment cMIP is DubPay's.*

*Marks. TRACED: the words of the pin or of the payment cMIP give it, and are quoted. "DubPay's ground, to check": one of DubPay's own reads gives it (`reports/dubpay/money-pin-read-2026-12-30.md`, `reports/dubpay/mir-next-read-2026-12-29.md`). INFERRED: this session's, the other reading in part 13. COUNTED: by code that can be rerun. And one more, for what no core text gives or should: "draft 2's", a rule of this cMIP's own grammar, standing as DubPay's final had it, its answers unchanged.*

*His words on the two pots, as draft 15's companion quotes them ("The header's lines, one by one", 29 November): "Yes, let’s keep the pots, with their two keys. What goes where is decided by the user. So, that part needs to become grammar for the cMIP that will rule it." This text is that grammar, one cMIP of many possible: an owner who wants other routing names another cMIP. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

## In plain words

*Parts 1 and 2 of the form are the title and the warning, above; parts 3 to 13 follow.*

Someone who receives money can keep two pots: an everyday one (the flow), which a phone can change, and a safe one (the vault), which only the identity's chain key can change. This cMIP lets the owner set, once, with the chain key, a size for each unit: a payment up to that size may go to the everyday pot; anything larger goes to the safe pot; a unit given no size goes only to the safe pot. "Larger" is measured on what actually moves: where a payment answers a bill, the bill's amount and the amount paid are both looked at, and the bigger one counts, so neither a big bill paid in small pieces nor a big payment against a small bill slips into the everyday pot. A payer's app reads all this before paying and finds the one place to pay. If there is no such place, it pays nothing and tells the owner by an ordinary message. It holds no money and moves none.

Two payments it is never asked about. Money given back on an earlier payment goes where the payer's own receipt says. And an agreement has no pots of this kind: money paid to one lands where the agreement's own terms say.

## 3. The task it plugs into

- **Task:** 16, Routing, Money's (the frame, §6, the one numbering; Money, §5). TRACED.
- **Its one question, quoted:** "which entry does this payment land in?"
- **Socket:** "Asked through the routing declaration of the payee's identity chain" (Money, §5). That is a declaration of kind 2 under Money's own fingerprint, carried by a genesis (Identity, type 0, field 4) or a rotation (Identity, type 1, field 8), "so each is made and changed by the chain key alone", and it "carries no `for`" (Money, §3). TRACED.
- **What stands in the socket:** `[ cmip, params ]`, "exactly two items", "with no map around it" (Money, §3): this cMIP's fingerprint, then the parameters of part 4. `null` in its place removes the declaration. TRACED.
- **A broken declaration and broken parameters are two things.** A value "that is not exactly two items, or whose first is not a hash" is outside the declaration's form and "is read as none", from that chain act on: the payee then has no routing declaration, and this cMIP is not asked (R12). But "what the parameters hold is never outside the form, since only the cMIP reads them" (Money, §3): parameters this cMIP cannot read are its own answer (R2), never a fault of the chain act. TRACED.
- **What it declares:** `[16]` in field 2 of its specification act, and no other task (Development, §3 and rule 8). Its name in MOR will be the act id of that act (Development, rule 1), which does not exist yet; the vectors write a test name.
- **The way out.** This cMIP is about an identity, not an agreement. The owner leaves it by a new routing declaration, naming another cMIP or `null`, made with the chain key, and needs no one's permission (`docs/dubs/common.md`, "The way out"). Payments made before stay where they landed.

One cMIP, one task, one socket.

**The names and their numbers**, once; after this the text uses the names.

| Name | Number | What this cMIP reads of it |
| --- | --- | --- |
| payee pointer | type 0 of Money | which pointer counts (fields 1, `version`, and 2, `previous`) and its `rails` (field 3) |
| receipt | type 2 of Money | for a verifier's question alone (R11): `rail module` (field 0), `amount` (4), `paid` (10), `answers` (11). Its `refund route` (13) is Money's to count (R10) |
| invoice | type 6 of Money | its `amount` (field 1). Its `payee` (0) says whose chain is asked; `payer` (2) and `serves` (3) are never read |
| invoice end | type 7 of Money | nothing |
| vault | kind 0 of Money's declarations | its entries, each `[ unit, module, source ]`, in the list's order |
| routing declaration | kind 2 | its second item, the parameters |
| custody declaration | kind 3 | nothing: task 17's |
| genesis, rotation | types 0 and 1 of Identity | the declarations they carry (fields 4 and 8), and which pointers a rotation keeps (Identity, rules 16 and 17) |

## 4. Parameters

The declaration's second item is "`any`", a value "that cMIP alone reads" (Money, §3 and rule 3). This cMIP's:

```cddl
routing-by-unit-limits = {
  0 => [* [ unit: hash, limit: uint ] ]   ; key 0 is `limits`; no other key
}
```

It is written in "the core deterministic encoding of RFC 8949, section 4.2.1" (the frame, §3), as the chain act around it is. TRACED. That the list stands in a map under key 0 is this cMIP's own form (draft 2's shape; the number INFERRED, part 13, F25).

| Parameter | Type | Meaning |
| --- | --- | --- |
| `limits` | a list, possibly empty, of pairs | the owner's sizes, one pair for each unit given one |
| `unit` | hash | a unit, "named by the act id of its specification, the act of Development that publishes it" (Money, §2) |
| `limit` | uint | the largest single payment in that unit that may land in the flow, counted in the unit's "smallest part" (Money, §2); 0: none may, the flow is off for that unit |

Nothing else. A unit may be named twice; then the smaller limit is that unit's (R3). What a payer's client reads before it pays, and what it says, is in part 9.

## 5. Accepts and produces

**Accepts** (Money, §5, task 16), TRACED: "the declaration's parameters and the bytes the payer sees: the amount and its unit, the rail, the invoice and what it serves; nothing a payer cannot see". Of the invoice this cMIP reads the `amount` alone, and never what it serves (R1).

**Produces** (the same row), TRACED: "one entry of the payee's pointer or vault". It is written as a receipt's `paid` names it, `[ 0, pointer, position ]` for a rail of the payee pointer and `[ 1, chain act, position ]` for an entry of the vault; "A position counts from 0" in the bytes (Money, §3) and "is displayed to a person counted from 1" (How to read this document). Or no entry at all (R8): beyond the row's words, though Money's rule 17 knows the case, "a payer's client that finds nowhere to pay under rules 3 and 5" (part 13, F16).

**What more it needs, named:**

1. *Which units a rail Module carries* (R6): "as each rail Module's specification states what it carries" (Money, rule 17). The payment cMIP's rule 4(c) has every rail Module state them, each by act id.
2. *The receipt, and the rail Module's answer to its proof*, for a verifier's question alone (R11).

## 6. What it declares it needs

"A cMIP whose socket is a declaration (Money, tasks 16 and 17) does not carry field 14: a declaration has no numbered fields, and what such a cMIP needs is in its parameters, in its own form" (Development, §3, field 14). TRACED. So its specification act carries no field 14. What it needs of its owner is the limits, in the form of part 4, and nothing else: no clock, no keeper, no record, and no fresh address, which the vault entry's rail Module obtains from the entry's `source` (Money, §3).

## 7. The rules

A payer's client applies R1 to R9 before it pays; a verifier applies them again to a receipt (R11). "A verifier MUST answer alike for the same acts held, whoever runs it" (the frame, §5), and so must this cMIP.

**The words.** A cMIP "gives its answer in the words of §5, with its ground" (the frame, §6). This one gives four, and names itself by fingerprint each time:

| What is found | The word | Said with it |
| --- | --- | --- |
| an entry | **shown**, as shown | the entry, and what the answer rests on: the pointer that counts and the last chain act read, no later one being held |
| no entry (R8) | **shown**, as shown | the same, and the rails on which this payment would land |
| parameters outside the grammar (R2); an order the acts held do not give (R11) | **not shown** | the chain act, and why |
| an invoice that is not held and could change the entry (R4) | **unchecked** | the invoice |

Where the question is not this cMIP's (R10, R12) it gives no word: the text says whose the question is, and the vectors write "not asked", the checker's own word, as the payment cMIP's checker does. **Fork** is Money's word on the pointer, displayed beside this cMIP's (R9). That an entry is shown and not valid is INFERRED (part 13, F17).

**R1. What it reads** (TRACED; that it leaves `serves` unread is draft 2's). Its parameters; the amount and its unit; the rail Module paid on; the `amount` of the invoice the payment answers, where there is one; and, of the payee, the pointer that counts (Money, rule 1), the vault (Money, rule 2) and the units each rail Module of the pointer carries (R6). It never reads what the invoice `serves`, nor its `payer`, and its answer never turns on either.

- *As the chain stands, and as it stood.* A payer's client reads the payee's acts "as the chain stands" (Money, rule 3). A verifier reads them "as the chain stood for that payment" (Money, rule 5). No anchoring stands behind that any more: what would show the order is "the rail Module's answer under task 6 (rule 9), and no anchoring". Where nothing shows it, Money answers (b) not shown and this cMIP is not asked (R11). Which receipt counts for a vault after a change of the chain key is task 17's, the custody cMIP's; this cMIP names it and decides nothing of it. What stays open is stand-in S-R4.
- *An entry twice.* This text follows the line as MOR's main has it since `f5858da0`, after the pin: "A list of `rails` with an entry twice is outside the format: not a Money act; of a vault's entries, Outside a declaration's form, above." So a payee pointer with a rail twice is no act of its line, and the pointer before it still counts; a vault with an entry twice is read as none from that chain act on. The pin's line reads: "A list of `rails`, or of a vault's entries, with an entry twice is outside the format: not a Money act." Why the later wording: a vault is a declaration, which is no act of Money, and the pin itself lists "a list with an entry twice" among the values outside a declaration's form.

**R2. The grammar** (draft 2's; that this is the cMIP's own answer, TRACED; its word, INFERRED). Parameters with any key but 0, or without key 0, or whose key 0 holds anything but a list of pairs, each exactly a hash and a `uint`, are not this cMIP's grammar. Nor is `null`, which the core gives "for a cMIP that takes none" (Money, §3): this one takes its list, empty or not. The answer is **not shown**, no entry, naming the chain act that declared them. It is never a fault of that chain act (part 3); nor is the socket empty, since the payee did name a cMIP, so the flow by default is not the answer either. A payer's client MUST NOT pay then, and says before paying that it cannot run the routing the payee declared (part 9).

**R3. A unit's limit** (draft 2's; that two units never meet, TRACED). A unit's limit is the smallest `limit` of the pairs naming it. A unit no pair names has limit 0, and the answer says so, "by this cMIP's default" (the frame, §5). A limit is read for its own unit only: "Two amounts are in one unit only where they name the same act id" (Money, §2), and "An amount in one unit meets no amount in another" (Money, rule 15). So a limit in one unit is never compared with an amount in another, "satoshi against millisatoshi" among them (the payment cMIP, rule 11).

**R4. The amount compared** (draft 2's; which amount a verifier reads, TRACED; the invoice not held, INFERRED). The amount compared is in the unit paid. It is the amount paid or, where the payment answers an invoice whose `amount` is in that unit, the larger of the two. An invoice in another unit is not compared (R3). The amount paid is, for a payer, the amount it is to send; for a verifier, the receipt's `amount`, which by then is the amount the rail Module's answer states, since "a receipt whose `amount` is not the amount the Module's answer states, in value or in unit, is not valid" (Money, rule 9; the payment cMIP, rule 11). Where the invoice a receipt answers is not held, what it asks could move the entry from the flow to the vault: the answer is **unchecked**, naming the invoice (Money, rule 13), unless the amount paid alone already settles the entry.

*Why the larger (draft 2's, INFERRED). The invoice's amount alone lets a payment of any size answering a small invoice into the flow; whoever holds the phone could sign such an invoice. The amount paid alone lets a large invoice be paid in the flow by a payment under the limit, though that settles nothing: an invoice is settled only by a receipt that moved "at least the invoice's amount" (Money, rule 15). The larger closes both.*

**R5. Which pot** (draft 2's). Where the unit's limit is above 0 and the amount compared is no larger than it, the payment lands in the flow (R6). Otherwise it lands in the vault (R7).

**R6. Which entry of the flow** (draft 2's; what "carries" means, TRACED). The first rail of the pointer that counts, "in order of preference" (Money, §3), whose rail Module is the one paid on and whose specification states the unit as one it carries (Money, rule 17; the payment cMIP, rule 4(c)). Where there is none, the vault entry R7 gives: a payment within the limit MAY land in the vault.

**R7. Which entry of the vault** (draft 2's; that the entries have an order, TRACED). The first entry of the vault whose unit is the payment's and whose rail Module is the one paid on, in the order of the declaration's own list: a vault is a list, `entries = [+ vault-entry]`, and `paid` names an entry of it "by its position in `entries`" (Money, §3). That the first is taken is this cMIP's rule, not the core's.

**R8. Fail closed** (draft 2's; the Module not held, INFERRED). Where R5 to R7 give no entry, the answer is no entry on this rail, **shown**, as shown. It MUST NOT be the flow. It names the other rail Modules on which this payment would land, those of the pointer first, then those of the vault; where there is none, there is nowhere to pay. Where one of the pointer's rail Modules is not held, what it carries cannot be read: it is named beside the answer, as unchecked, and "nowhere" is not said. What a payer's client then does is Money's rule 17 (part 9); this cMIP makes no act. An invoice that cannot be paid stays not settled (Money, rule 15).

**R9. A forked pointer** (TRACED). "The pointer that counts is the latest act of that line while it is unbroken and unforked" (Money, rule 1). Where the line forks, "a client uses the last act before the fork and warns the owner, who resolves it by rotating" (the frame, §3): the flow is that last pointer's, and Money's **fork** is displayed beside the answer. Two pointers of version 1 are a fork from the start, "so that none counts from there": there is no flow, and only the vault is left. Where the owner's later rotation keeps one side, "a fork behind an act the owner's later rotation kept is resolved by that rotation (Identity, rules 16 and 17)": the line goes on through the side kept, its latest pointer counts, and no fork is displayed.

**R10. A refund** (TRACED; that this cMIP sets no bound, INFERRED: part 13, F19). This cMIP is not asked of a payment to a refund route, and sets no bound on one. Money, rule 16: "A payment to a refund route is read by rule 5 as if the payer had named the route as its own entry, the payer standing, for the refund, as payee of the refund: conditions (a) and (b) are met by the route, and (c) does not apply, the routing answer of rule 3 not bounding it; whether anything bounds it is the payer's routing cMIP's (task 16)." Money owed back that is paid to the payer's own pointer or vault instead is a payment like any other, asked through the payer's own chain.

**R11. A verifier's question** (TRACED; the order of the checks, and a routing declaration changed alone, INFERRED). A verifier asks this cMIP for condition (c) of Money's rule 5: "the entry is the one rule 3 gives for that payment". It asks it last, after what Money and the payment cMIP answer without it:

| Found first | Whose answer | The receipt | Case |
| --- | --- | --- | --- |
| neither `answers` nor `text` | Money, §3 (type 2); the frame, §4 | not valid | C68 |
| no `text`, and the invoice it `answers` not held | Money, §3 (The route to a text) | unchecked | C70 |
| the rail Module, or the payment cMIP it works under, not held | Money, rule 6; the payment cMIP, rule 2 | unchecked | C71 |
| the Module's word is invalid | Money, rule 9; the payment cMIP, rule 9 | not valid | C72 |
| the Module's word is pending or unknown | the same | unchecked | C73 |
| the act `paid` names is not held | Money, rule 5; the payment cMIP, rule 10 | unchecked | C56 |
| `paid` names a held act not of its case's kind, a chain act with no vault, or a position its list does not have | the same | not valid | C55, C74 |
| another rail Module, or another entry stated by the Module's answer, than those of the entry `paid` names; or another unit than the vault entry's | Money, rule 5(a); the payment cMIP, rule 10 | not valid | C54, C75 |
| the `amount` is not the Module's, in value or in unit | Money, rule 9; the payment cMIP, rule 11 | not valid | C30 |
| the pointer or vault is not the payee's own, or did not count | Money, rule 5(b) | not valid | none here: Money's alone |
| nothing orders the payment against a later pointer, or a rotation that changed the vault or left the pointer out | Money, rule 5(b) | not shown, the order named | C44 |
| a rotation left out or disowned the pointer or the entry | Money, rule 5 | two facts stated, nothing counted | C58 |
| `paid` is `[ 2, receipt ]` | Money, rule 16; the payment cMIP, rule 15 | (c) does not apply (R10) | C52 |

Then the verifier runs R1 to R9 again, with the receipt's `rail module`, its `amount` and the invoice it `answers`, and compares the entry given with the one `paid` names, act and position both. The same: (c) holds. Another, or none (R2, R8): (c) fails, and "A verifier MUST answer not valid of a receipt that fails any of the three, since each is read from acts beyond the receipt's own bytes (the frame, §5); it counts for nothing" (Money, rule 5). That verdict is Money's; this cMIP gives the entry.

Where a rotation changed the routing declaration alone, and nothing orders the payment against it, both declarations are tried. The same entry from both: (c) holds. Two entries: (c) is **not shown**, the order named (stand-in S-R4; part 13, F20).

**R12. Who is asked** (TRACED; an agreement whose Terms are silent, INFERRED). This cMIP answers only for a payee whose own chain names it.

- *No routing declaration.* "where the payee's chain holds no routing declaration, the socket is empty and the answer is the flow, by default: the counting payee pointer's `rails`, in their order of preference" (Money, rule 3). The same where `null` removed it, and where its value is outside the form (part 3).
- *Another cMIP named.* It is that one's question: "A verifier that does not hold the cMIP the routing declaration names answers unchecked for the entry" (Money, rule 3).
- *The payee is an agreement.* A pointer or an invoice made for an agreement "names in `payee` that agreement's root" and carries `for` (Money, rule 4). "An agreement has no vault, no routing declaration and no rotation (Identity, Money): it holds no key" (Agreements, §5.12), so this cMIP is never asked, and never through the chain of whoever signed that pointer or invoice. "Where a payment to an agreement lands is set by the rules that agreement designs, through its Terms and the cMIPs they name: this part specifies no single way" (Money, rule 4). Where its Terms say nothing of it, DubPay leans to the flow by default, the `rails`, in order, of the pointer made for the agreement that counts: INFERRED, stand-in S-R6 and part 13, F18.
- *The payer is an agreement*, named by its root in the invoice's `payer`. The answer is the one a person paying would get (DubPay's ground, to check: the pin read, §2).
- *A bare bake.* "money sent for it lands where its baker's payments land, by the baker's pointer, vault and routing" (Money, rule 2): this cMIP is asked through the baker's chain.

*The payer.* This cMIP reads no payer. Who the payer is decides one thing beside it: whether a refund route counts (R10). Money reads the payer "from the `payer` of the invoice its receipt answers (§2), and from nothing in the receipt or the proof" (rule 12): an identity, or an agreement by its root. The payer's receipt "is told by its signer, or by its `for` where the payer is an agreement (rule 11)", and whether that one counts in the agreement's name is Agreements' answer, named and waited on (the payment cMIP, rule 14). "Where the invoice names no `payer`, or the receipt answers none, the payment has no payer in MOR, and no rule of this part that reads the payer applies" (Money, rule 12).

Wherever a receipt counts in an agreement, his two lines stand: "This version of agreements is not to be used bare. Big warning needs to be placed on it." "If agreements it’s always a cMIP".

## 8. What it never does

| What Money keeps | How this cMIP leaves it whole |
| --- | --- |
| rule 1, which pointer counts, and its fork | R9 takes Money's answer; it chooses no pointer |
| rule 2, which pot changes with which key | it reads the vault and its own parameters from chain acts alone. The signing key can change the flow's rails, never a limit: a thief with the phone cannot widen what lands in the flow, nor sign a small invoice to bring a large payment into it (R4). INFERRED |
| rule 4, an agreement designs its own | it is never asked for an agreement (R12) |
| rule 5, whether a receipt counts | it gives one entry; the verdict on the receipt is Money's (R11) |
| rule 8, an invoice binds nobody | it reads an invoice's `amount` alone, never what it `serves`, and never whether anyone owes it |
| rule 9, the rail's proof | it reads no proof and judges none; the amount moved is the rail Module's answer |
| rule 12, nothing more of the payer | it asks nothing of a receipt and reads no payer |
| rule 15, settled or not settled | it compares one amount with one limit, adds nothing up and keeps no tally; neither word is ever its answer |
| rule 16, a refund, and whether money is owed back | not asked (R10); whether anything is owed is Agreements' |
| task 17, custody | which receipt counts after a change of the chain key is never its answer (R1) |

It relaxes none of what the frame lists under "What no cMIP may break" (the frame, §6): it makes no act, signs nothing, moves nothing and holds nothing, and it reads no Terms. It says where a payment lands, never whether it should be made.

## 9. The header lines, and what a client shows

**The lines are Money's** (Money, §8), as pinned. TRACED.

- **The routing declaration takes no line**: there is none for "an act or a field of Identity" (the frame, Appendix B), and "no line translates a receipt's `rail module` or `proof`, a payee pointer's `rails`, or a vault entry" (Money, §8).
- **M1, `receiver`**, on a receipt, now shows the pot: the payee, "then `, through` the act `paid` names, `mact`, and `rail` or `entry` and its position in it". On an invoice it is the `payee`, and names no pot.
- **M2, `refund route`**: "`exists, through` the rail Module's `mspec`; never that a refund will be made; the entry of rule 3 does not bound it, any bound is the routing cMIP's (rule 16), and never a line". This cMIP sets none.
- **M3, `your signature`**, on an invoice: nothing of routing.
- **M4, `amount`**: "the value in the unit's smallest parts, a space, then the unit's `mact`, its specification": the two things R3 and R4 compare.

This cMIP's answer is a verifier's, "which a client displays beside the header, marked as the verifier's, and never in it" (the frame, Appendix B).

**The payer's client, before it pays.** *Client conformance*, Money's rule 3: "a payer's client MUST work out the entry before it pays, on a request rail and a push rail alike, from the payee's pointer, vault and routing declaration as the chain stands, and MUST pay there and nowhere else; a client that cannot run the routing cMIP the payee declared MUST say so before paying. No verifier can check where a client meant to pay; it reads the receipt."

*What it holds by then.* The payee's pointers and chain acts; the amount and its unit; the rail Module it pays on; the invoice, where it answers one; and the specifications of the pointer's rail Modules. All of these are acts it can hold before paying, and none is a rail's answer: that is why a push rail makes no difference.

*What it displays, beside the header* (draft 2's, re-read; INFERRED): the entry, its pot and its position counted from 1, or that there is none and on which rails this payment would land; the limit and the amount compared that decided it, without which a payer cannot see why a payment meant for the flow is asked for the vault; **fork**, where the pointer forks; and this cMIP, by its `mspec`.

*When it does not pay, it says why:*

1. it does not hold the cMIP the payee declared: "a client that cannot run the routing cMIP the payee declared MUST say so before paying" (Money, rule 3), and "A client MUST NOT sign, pay or accept anything whose specification it does not implement" (the frame, §2);
2. the parameters are outside the grammar (R2): the same;
3. there is no entry on this rail (R8): it names the rails that would do, and the payer may choose one;
4. there is nowhere to pay (R8): "a payer's client that finds nowhere to pay under rules 3 and 5 SHOULD send the payee an ordinary message to its inbox route (Identity), a Text act and no act of this part, saying what it would pay, in which unit, and why it cannot" (Money, rule 17).

**The payee's client.** It "displays such a declaration to the owner" where the value is outside its form (Money, §3). It "SHOULD warn before its user signs an invoice in a unit that no rail of the user's payee pointer, as each rail Module's specification states what it carries, and no entry of the user's vault carries" (Money, rule 17). And it warns an owner who declares limits and no vault that a payment above them has nowhere to land (INFERRED, part 13, F7).

## 10. Stand-ins

Each in its own file under `stand-ins/`, its first line saying where it stands. None is folded into this text. Eight have fallen and are kept for the record; two stand, narrowed.

| File | What it stood for | Now |
| --- | --- | --- |
| `S-R1-declaration-form.md` | what this cMIP declares it needs | fallen: Development, §3, field 14 (part 6) |
| `S-R2-parameter-keys.md` | the parameters' keys, and the declaration's kind | fallen: kind 2 and the encoding are the core's (Money, §3; the frame, §3); key 0 is this cMIP's own (part 4) |
| `S-R3-units-a-rail-carries.md` | which units a rail Module carries | fallen: Money, rule 17; the payment cMIP, rule 4(c), whose stand-in S-P2 holds the units' act ids |
| `S-R4-chain-as-it-stood.md` | the chain as it stood for a payment | **narrowed**: Money, rule 5(b), says what would show the order; no rail Module's answer has a place to state it yet, and rule 5 does not name a rotation that changed the routing declaration alone |
| `S-R5-paid-for-a-refund-route.md` | what `paid` names for a refund | fallen: Money, rule 16, `[ 2, receipt ]` |
| `S-R6-agreement-payee.md` | an agreement as payee | **narrowed**: Money, rule 4, and Agreements, §5.12, tell an agreement from an identity; what stands is where a payment lands when the agreement's Terms do not say |
| `S-R7-rail-answer-in-vectors.md` | the rail Module's answer, in the vectors | fallen: the payment cMIP, rules 4(j) and 9, and its vectors' `module_answers` |
| `S-R8-vault-order.md` | the order of a vault's entries | fallen: a vault is a list, and `paid` names an entry by its position (Money, §3) |
| `S-R9-bare-bake.md` | money for a bare bake | fallen: Money, rule 2, "by the baker's pointer, vault and routing" |
| `S-R10-telling-the-payer.md` | whose receipt is the payer's | fallen: Money, rules 11, 12 and 16; the payment cMIP, rule 14 |

Named here and written elsewhere: the payment cMIP's S-P2 (the units' act ids) and S-P3 (the rail Modules' act ids), in `reports/dubpay/wave-1/payment/stand-ins/`; the anchoring cMIP's S-A3 (the freeze suite's version), in `reports/dubpay/wave-1/anchoring/stand-ins/`.

This cMIP replaces DubPay's `stand-in: flow or vault by Money's rule 3` (S10, MOR draft PR 456, `reports/dubsar/dubpay/wave-4/A/stand-ins-money.md`), as S10's "On the swap" says.

## 11. Vectors

`vectors-draft-3.json`: 75 cases (COUNTED by the checker). Draft 2's 40 are all kept, by id; C41 to C75 are new. Each holds the acts, in the pin's field names with the encoding's numbers beside them, the question, and the expected answer with its word and its ground. A question of the entry hands this cMIP what task 16 accepts and nothing else. No bytes: every hash, address and proof is a test name, on signet or regtest by number, and every amount is a test amount. The checker: `tools/dubpay/wave-5/routing/check-draft-3.mjs`. It checks that this text and its vectors agree; it is no verifier of the core.

**Each case decides its rule.** The checker gives every rule its mutants: the rule removed, or changed into another reading, each named in plain words in the checker, 52 in all over the 12 rules (COUNTED). It runs each case as this text says, then once under each mutant. A case passes only where its answer is the expected one and at least one mutant of its named rule changes that answer. Every mutant changes the answer of at least one case (COUNTED).

| Rule | Cases that decide it (COUNTED) |
| --- | --- |
| R1 | C16, C41, C42, C43, C44 |
| R2 | C12, C13, C34, C35, C69 |
| R3 | C05, C08, C14, C45 |
| R4 | C11, C24, C29, C37, C46, C47, C48 |
| R5 | C02, C07, C28 |
| R6 | C09, C10, C38 |
| R7 | C03, C39, C49 |
| R8 | C04, C06, C27, C50 |
| R9 | C15, C31, C51 |
| R10 | C17, C18, C19, C20, C21, C33, C36, C52, C53 |
| R11 | C22, C23, C30, C40, C54 to C61, C68, C70 to C75 |
| R12 | C01, C25, C26, C32, C62, C63, C64, C65, C66, C67 |

**Draft 2's forty.** DubPay's pin read expected none of the answers to change "as far as its shapes show" (§2; DubPay's ground, to check). 33 give the same entry, or the same want of one (COUNTED). Seven do not: C17 to C21 and C36, the refunds this cMIP routed and is no longer asked of (Money, rule 16); and C30, a receipt whose `amount` is not the rail Module's, still counting for nothing but now not valid before this cMIP is asked (Money, rule 9). The words moved with the pin (F17): an entry is shown where draft 2 said valid; C12, C13, C34 and C35 are not shown where it said shown; and in C26 a verifier that does not hold the other cMIP answers unchecked where it said shown. Each case says in `since_draft_2` what became of it.

A case that carries `reading` rests, in part, on an INFERRED reading of part 13. Used is not checked: that the vectors and the checker agree shows the text and the code say the same thing, not that the routing is right.

## 12. Suite steps

The freeze test suite v38 (MOR branch `claude/freeze-suite-v38-rewrite-n7xipv`, `c894ab4c`), every step touching where a payment lands, read again whole on the pin. The rule numbers inside the suite are the old drafts' and are not repeated here; its version is the anchoring cMIP's stand-in S-A3. Nothing of the suite is rewritten. Pass means: this cMIP, with the parameters the step describes, gives the step's answer. The verdicts are INFERRED.

| Step | With this cMIP | Verdict |
| --- | --- | --- |
| Core, Money: money for a bare bake goes to its uploader; "the wallet checks the vault" | R12 (C32); R1, R5 to R7 (C02, C03) | pass |
| Core, Money: "Only identities have payee pointers" | an agreement has them too, made for it (Money, rule 4; C25) | does not fit |
| Core, Money: flow and vault, the smallest limit, a unit switch, a dead vault rail, flow off | C08; C05; C04; C07 | pass |
| Core, Money: a thief's pointer "cannot collect older obligations" | which pointer or vault counted for a payment is Money's rule 5(b), and custody's (task 17) | does not fit |
| Core, Money: good faith; "a payment that ignored the vault is not protected" | good faith is gone: Money states two facts (C58). A payment that ignored the vault fails (c) (C23) | does not fit; the second half passes |
| Core, Money: an undeliverable payment, "the payee told by the refusing wallet, in its inbox" | R8 and Money, rule 17 (C06, C27) | pass; "an open obligation" is not Money's to say |
| Core, Money: a refund paid to the rail the payer's claim names | not asked (R10; C17, C52) | does not fit: Money's rule 16 answers it |
| Core, Money: a receipt counts only on a rail Module the payee named | Money's rule 5(a), before this cMIP is asked (R11) | pass |
| 1.5c: a thief's pointer in a unit the vault lacks; two vault rails, one dies | the thief changes no limit (C29); R8 names the other rail (C04) | pass for routing; the clock's half is custody's |
| 2.4e: one service, two Modules for one rail | R6 takes the rail Module paid on, first in order (C10) | pass |
| 2.4j: whose payment it is, by the address | not this cMIP's: the payment cMIP, rules 10 and 13 | does not fit |
| 2.6b: a routing node claims the refund to its own address | not asked: only the payer's receipt names a route that counts (C19, C53) | does not fit: Money's rule 16 answers it |
| 3.7r: a vault that goes around the split service | what an agreement allows its members is not routing's | does not fit |
| 3.7w: a repayment to the payer's refund rail, "up to the payer's vault limit for its unit, above it only once it reaches the vault" | no bound on a refund (R10; C18, C20) | fails as written: Money's rule 16 has no such bound (F19) |
| 3.7ai: a collective's reserve, paid to its vault | an agreement has no vault (Agreements, §5.12) | does not fit |
| 5.2: flow off for one unit; two limits, 50,000 to the vault; a unit nobody covers refused, the inbox told | C07; C08; C06 | pass; its refund half is not asked |
| 7.8b: a split's cuts, each "at its own flow address" (not in draft 2's list) | where a participant declares limits, a cut above its own lands in its vault (R5) | pass only where every cut is within its participant's limit |

## 13. Friction and breaking

Each with its place and DubPay's lean. All INFERRED. F1 to F16 are draft 2's, by number; F17 to F25 are new.

**Kept.**

- **F1. One entry, though the vault is safer** (R11; Money, rule 5(c)). "the entry is the one rule 3 gives": one entry. A payment within the limit paid to the vault, on a rail the flow also carries, is not that entry, and its receipt is not valid (C40); the same for the second of two rails on one Module (C57). *Lean:* rule 5(c) to read "an entry rule 3 admits", this cMIP then admitting the vault wherever it gives the flow. For the MOR lead; until then, one entry.
- **F7. Limits and no vault** (R8). "an identity that declared no vault has one pot, the flow" (Money, rule 2): with limits declared, a payment above them has no entry (C27). *Lean:* the payee's client warns when the limits are declared (part 9).
- **F8. Not friction: other routing.** Another reader might route by what the invoice serves, or let a unit without a limit go to the flow. Both are other cMIPs of task 16; this one fails closed.
- **F9, F10. Which amount** (R4). Task 16 accepts "the amount and its unit" and "the invoice", and does not say which amount is compared. *Lean:* the larger, in the unit paid; the row to say so. Narrowed: what an overpayment does is settled, "what a receipt moved beyond the invoice's amount answers nothing" (Money, rule 15).
- **F16. One entry, or none** (R8). The row produces "one entry of the payee's pointer or vault"; rule 17 knows a client "that finds nowhere to pay"; and a cMIP must "produce only what it allows" (Development, rule 7). *Lean:* the row to read "one entry of the payee's pointer or vault, or none". For the MOR lead.

**Answered, narrowed or struck, by the pin's words.**

- **F2, F13. The refund route**: answered. "(c) does not apply, the routing answer of rule 3 not bounding it" (Money, rule 16).
- **F3. A refund's bound as a sum**: struck. "This part adds nothing up" (Money, rule 15), and rule 16 sets no bound.
- **F4. "Carries" has no field**: answered. "as each rail Module's specification states what it carries" (Money, rule 17; the payment cMIP, rule 4(c)).
- **F5, F12. The chain as it stood**: narrowed. "Where the acts held do not order the payment against a later payee pointer, or a rotation that changed the vault or left the pointer out, (b) is not shown" (Money, rule 5). What is left is S-R4 and F20.
- **F6. The header and routing**: narrowed. M1 shows the pot paid. This cMIP's answer goes beside the header, never in it (part 9). A line for the declared cMIP is struck: no field of Identity takes one.
- **F11. Two amounts on a receipt**: answered. A receipt whose `amount` is not the Module's "is not valid" (Money, rule 9).
- **F14. Telling the payer on a push rail**: answered. The payer's receipt is the one signed by the identity "that invoice names in `payer`" (Money, rule 11); where the payment has no payer in MOR, "none counts" (rule 16).
- **F15. A bare bake**: answered. "by the baker's pointer, vault and routing" (Money, rule 2).

**New.**

- **F17. The words** (part 7; R2). Draft 2 said "valid, as shown" of an entry and "shown" of parameters it could not read. In the pin valid is said of an act that "passes every check the core makes from bytes" (the frame, §5), and an entry is no act: so shown. Parameters outside the grammar establish nothing: so not shown, with the reason. *The other reading* keeps valid of an entry, as an ending condition answers "valid or not valid" (Agreements, §5, task 21). For a receipt, parameters outside the grammar fail (c), since no entry is given (C61); the other reading leaves (c) not shown. Either way the receipt counts for nothing.
- **F18. An agreement as payee, its Terms silent** (R12; S-R6). *Lean:* no chain, so no declaration; the socket is empty, and rule 3's default answers: the flow of the pointer made for the agreement. *The other reading:* rule 3 ends "For an agreement, rule 4", and rule 4 says of the three declarations "what stands in their place for an agreement is its Terms'" and "this part specifies no single way": nothing is given by default, and where the Terms are silent no entry is given either. For the MOR lead.
- **F19. A refund, the other reading** (R10). Rule 16 goes on: "whether anything bounds it is the payer's routing cMIP's (task 16)". Draft 2 took that place: up to the payer's own limit the route, above it the payer's vault, asked through the payer's chain. Not taken. Task 16's row puts no such question, and "a cMIP's answer to a question the core did not put is no answer of the core" (Development, rule 7). *What it costs:* the payer's receipt, and so the route, is signed with the signing key; whoever holds a payer's phone can point a refund of any size at themselves until the payer rotates. A payer is safer where money owed back is paid to their own pointer or vault, where their limits hold (C33). For the MOR lead: rule 16 hands the routing cMIP an answer its row never asks for.
- **F20. A rotation that changed the routing alone** (R11; S-R4; C59, C60). Rule 5's sentence on the order names a rotation "that changed the vault or left the pointer out", and not one that changed only the routing declaration, though (c) turns on it. *Lean:* the same answer, not shown, the order named, unless both declarations give the entry paid. *The other reading:* the declaration in force when the verifier asks; a good receipt would then turn not valid the day its payee lowers a limit. For the MOR lead.
- **F21. Which condition answers first** (R11; C44). The pin gives (a), (b) and (c) no order. A receipt to an older pointer may have (b) not shown and (c) failing. *Lean:* this cMIP last, so what Money answers alone stands. *The other reading:* a condition that fails decides, whatever another leaves open. Either way the receipt counts for nothing. For the MOR lead.
- **F22. A rail Module not held** (R8; C50). *Lean:* it takes nothing from the answer, which is about the rail paid on; it is named beside, as unchecked. *The other reading:* the whole answer unchecked.
- **F23. A routing declaration naming a specification that does not fill task 16** (R12). Development's rule 8 says "the act that so names it is invalid"; here the act is a chain act, and "An act of Identity is checked in Identity alone, by Identity's rules, whatever rests on it" (the frame, §2). *Lean:* the socket is filled "with nothing", so the flow by default, and the chain act stands. *The other reading* would strike a genesis or a rotation for one wrong hash. For the MOR lead.
- **F24. An invoice not held** (R4; C47, C48). *Lean:* unchecked only where the invoice could change the entry. *The other reading:* unchecked whenever it is not held, as "unchecked for everything that rests on the invoice" could be read (Money, rule 13).
- **F25. Key 0** (part 4). A map with one key keeps draft 2's shape. *The other shape:* the bare list, with no map.

**What left since draft 2**, one line each:

- the refund's own routing: R10's four cases, "the refund goes to the receipt's signer", and the chain read for the refund: Money, rule 16;
- the declaration's old form, a `routing` field in a slot with the encoding's keys to come: now `[ cmip, params ]`, kind 2;
- the claim, in the suite's steps: the payer's receipt;
- `to` and `under`: now `payer` and `for`; and the invoice's own `payee` and `for` among what R1 reads: whose chain is asked is Money's;
- the old numbers: Money's rules, cited at 1 to 5, 8, 9, 11, 12 and 15 to 17, stand at the same numbers in the pin, re-found by their words; Identity's old 31 is now Identity, rule 14, and its old 33 Identity, rules 16 and 17; Envelopes' old 23, the bare bake, is Envelopes, §2;
- "never the receipt's `amount` field": that field is now the Module's amount, or the receipt is not valid (Money, rule 9);
- what draft 2 told of draft 14, and its answer words, "valid, as shown" among them (F17);
- the proposals for the header, and the lines for a declared cMIP (F6);
- the note on MOR's pull request 509: what it announced is in the pin, as rule 16;
- eight stand-ins (part 10).

**Two mechanical lines moved on MOR's main after the pin**, both the MOR lead's, both of 30 December; this text reads the pin and names them:

1. Agreements, task 18's row (`21b5e29a`, 15:07). The pin: "the payer is the identity the invoice names in `to` (Money, §2 and rule 12)". Main: "the payer is the identity, or the agreement by its root, that the invoice names in `payer` (Money, §2 and rule 12)". It is what Money's §2 and rule 12 already say in the pin; this cMIP reads no payer (R12).
2. Money, §3, the `rail` line (`f5858da0`, 15:14): both wordings are in R1, which follows main's.
