# Routing by unit limits, draft 3

Built on the MIR's rewrite as pinned at MOR main dcde58a7, docs/mir/next/MIR.md, sha256 f2360d96…, and the payment cMIP's draft 1 (main dafd075): a draft on a draft, not a frozen core.

> **WARNING.** In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".
>
> This cMIP is built on a draft, not a frozen core: the MIR's rewrite, pinned and still under his read, and a payment cMIP that is itself a first draft. The core's own line stands beside his: "Agreements is not to be used bare." (Agreements, its first line). Every stand-in it rests on is in `stand-ins/`, labelled with what it waits for. It is a proposal, DubPay's, not a decision.

*DubPay, wave 1 H, 30 December 2026. Draft 3 of `routing-cmip.md`: draft 2's rules (30 November; drafts 1 and 2 stay beside it, unchanged) placed on two new texts, rule by rule and field by field. The form is `docs/dubs/cmip-form.md`. "Money, rule N", "Identity, rule N", "Development, rule N", "Agreements, 5.x.y" and "the frame, §N" are the MIR's at `dcde58a7`; "the payment cMIP, rule N" is its draft 1's (`reports/dubpay/wave-1/payment/payment-cmip-draft-1.md`); R1 to R12 are this text's. Where this text and the MIR differ, the MIR wins. Labels: TRACED, where one of those two texts gives it, quoted or named; "DubPay's ground, to check", where it is draft 2's and DubPay's re-reads of 29 and 30 December say it stands, or is those re-reads' own (`reports/dubpay/mir-next-read-2026-12-29.md`, `reports/dubpay/money-pin-read-2026-12-30.md`, `reports/dubpay/money-encoding-read-2026-12-29.md`); INFERRED, where it is this session's, the other reading in part 13; COUNTED, by code that can be rerun. His words on the two pots, as draft 15's companion quotes them ("The header's lines, one by one", 29 November): "Yes, let’s keep the pots, with their two keys. What goes where is decided by the user. So, that part needs to become grammar for the cMIP that will rule it." This text is one such cMIP, of many possible: an owner who wants other routing names another. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

## In plain words

*Parts 1 and 2 of the form are the title and the warning, above; parts 3 to 13 follow.*

Someone who receives money can keep two pots: an everyday one (the flow), which a phone can change, and a safe one (the vault), which only the identity's chain key can change. This cMIP lets the owner set, with the chain key, a size for each unit: a payment up to that size may go to the everyday pot; anything larger goes to the safe pot; a unit given no size goes only to the safe pot. "Larger" is measured on what actually moves: where a payment answers a bill, the bill's amount and the amount paid are both looked at, and the bigger one counts, so neither a big bill paid in small pieces nor a big payment against a small bill slips into the everyday pot.

Money sent back to someone who paid is measured the same way, by that person's own sizes: a small refund goes to the place their receipt names for it, a large one to their safe pot.

A payer's app reads all this before paying and finds the one place to pay. If there is no such place, it pays nothing and tells the payee by an ordinary message. If something it needs in order to decide is missing, it says what is missing, and never takes the everyday pot in its place. This cMIP holds no money and moves none.

## 3. The task it plugs into

- **Task 16, Routing**, Money's (the frame, §6, the one numbering; Money, §5). Its specification act declares `[16]` in field 2 and no other task (Development, rule 8). TRACED.
- **Its one question, quoted:** "which entry does this payment land in?" (Money, §5). TRACED.
- **Its socket:** "Asked through the routing declaration of the payee's identity chain" (Money, §5): a declaration "carried by a genesis or a rotation, under this part's fingerprint `MONEY` and the kind the table gives, so each is made and changed by the chain key alone (Identity, rule 14)" (Money, §3). Its value is `[ cmip, params ]`, "with no map around it", and it "carries no `for`" (Money, §3). TRACED.
- **Outside its form.** "A declaration of this part whose value is outside its form is read as none: from that chain act on, the payee has no vault, no routing declaration or no custody declaration, as the kind says, until a later chain act declares one" (Money, §3). For this one that is "a value that is not exactly two items, or whose first is not a hash; what the parameters hold is never outside the form, since only the cMIP reads them" (Money, §3). So a fault in the parameters is this cMIP's to answer (R2) and never the chain act's. TRACED.
- **The numbers, written once, here.** Money's types: payee pointer 0, receipt 2, invoice 6, invoice end 7. Money's declarations, by kind: vault 0, routing declaration 2, custody declaration 3 (Money, §3). Everywhere below, the names.
- **A refund asks a different question.** Money's rule 16 says of a payment to a refund route that "whether anything bounds it is the payer's routing cMIP's (task 16)": not which entry, but whether the payer's limits bound a refund to the route the payer's receipt names (the Dubsar Suite lead, 30 December, 17:36, to check). R10 answers it.
- **The way out.** This cMIP is about an identity, not an agreement. The owner leaves it by a later chain act: a routing declaration naming another cMIP, or `null` in its place, which "removes the kind" (Money, §3); no one's permission is needed (`docs/dubs/common.md`, "The way out"). Where an agreement's Terms name it, leaving follows the agreement. Payments made before stay where they landed.

One cMIP, one task, one socket.

## 4. Parameters

The declaration's second item is "the parameters only that cMIP reads" (Money, §3). This cMIP's, in its own form, as deterministic CBOR (the frame, §3, Encoding):

```cddl
params = { 0 => limits }
limits = [* [ unit: hash, limit: uint ] ]   ; the list may be empty
```

So the whole declaration is `[ this cMIP's fingerprint, { 0: [ [ unit, limit ], … ] } ]`.

| parameter | type | meaning |
| --- | --- | --- |
| `limits`, key 0 | a list, possibly empty, of pairs | the owner's sizes, by unit |
| `unit` | `hash` | a unit, "named by the act id of its specification, the act of Development that publishes it" (Money, §2) |
| `limit` | `uint` | the largest single payment in that unit, "counted in a unit's smallest parts" (Money, §2), that may land in the flow; 0: none may, the flow is off for that unit |

Nothing else, and no order asked of the pairs. A unit may be named twice; the smaller limit is then that unit's (R3). `null`, "for a cMIP that takes none" (Money, §3), is within the declaration's form and outside this grammar: this cMIP takes parameters (R2). The pairs are draft 2's: DubPay's ground, to check. Key 0 is INFERRED (part 13, F17).

## 5. Accepts and produces

**Accepts**, in the row's words: "the declaration's parameters and the bytes the payer sees: the amount and its unit, the rail, the invoice and what it serves; nothing a payer cannot see" (Money, §5). TRACED. The vectors' question is these and nothing else. This cMIP accepts all of them ("A cMIP that fills a task MUST accept everything the task requires and produce only what it allows", Development, rule 7) and rests nothing on what the invoice serves (R1).

**Produces**, in the row's words: "one entry of the payee's pointer or vault" (Money, §5). TRACED. The entry is written as a receipt's `paid` writes it (Money, §3): `[ 0, pointer, rail ]`, the payee pointer act and a position in its `rails`; or `[ 1, chain-act, entry ]`, the chain act that carries the vault and a position in it. Positions count from 0 in the bytes and are displayed from 1 (the frame, Appendix B). Two answers go beyond the row's words: *no entry* (R8), which Money's rule 17 knows, "a payer's client that finds nowhere to pay under rules 3 and 5" (part 13, F16); and *the refund route*, `[ 2, receipt ]` (R10), which Money's rule 16 hands to this task (part 13, F2).

**What more it needs, named:**

1. *Which units a rail Module carries* (R6). Its specification says so, "each by the act id of its unit specification" (the payment cMIP, rule 4(c)); Money's rule 17 reads them there too, "as each rail Module's specification states what it carries". The units' act ids are the payment cMIP's stand-in S-P2.
2. *For a refund* (R10): the receipt refunded, the invoice it answers, and the payer's chain in the payee's place.
3. *For a receipt* (R11): its `rail module`, `amount`, `paid` and `answers`, and what the rail Module's answer states, its word, the amount and the entry (Money, rule 9; the payment cMIP, rules 9 to 11).
4. *For an agreement as payee* (R12): what its Terms name in a declaration's place, stand-in S-R6.

## 6. What it declares it needs

No field 14, and Development says why: "A cMIP whose socket is a declaration (Money, tasks 16 and 17) does not carry field 14: a declaration has no numbered fields, and what such a cMIP needs is in its parameters, in its own form" (Development, §3, field 14). TRACED. What this cMIP needs is its `limits` (part 4), and nothing of the act that names it: no record, no keeper, no clock.

Its specification act carries kind 0, field 2 `[16]` and field 9, its text; it defines no act type and no declaration kind, so neither field 3 nor field 15. Its MOR name is that act's act id (Development, rule 1), which does not exist yet: the vectors write a test name, as the payment cMIP's stand-in S-P3 does for its own.

## 7. The rules

A payer's client runs these rules before it pays, and a verifier runs them again on a receipt (R11). "A verifier MUST answer alike for the same acts held, whoever runs it" (the frame, §5).

**The answers.** Each is one word of the frame's closed list (the frame, §5), given with its ground and naming this cMIP, or, where a default answered, "by default" or "by this cMIP's default":

- **shown, as shown**: the entry, or that there is none. The acts held establish it, and it rests on no later pointer and no later chain act being held: "Every answer of absence (nothing later, not ended, no second act) carries it" (the frame, §5).
- **fork**, beside it, where the payee's pointer line forks (R9).
- **not shown**: nothing is lacking, and the acts held name no entry: parameters outside the grammar (R2); money back on a payment that has no payer in MOR (R10).
- **unchecked**: something the answer needs is not held, and the answer names it: an invoice (R4), a Module's specification (R6, R8), a chain, an agreement's Terms, another routing cMIP (R12). "Unchecked is never a yes and never a no" (the frame, §5).
- Of a receipt, **valid** and **not valid** are Money's answers, by its rule 5, which takes this cMIP's for its third condition (R11).

That an entry is shown, where draft 2 said valid, is INFERRED (part 13, F18). The rail's four words are never this cMIP's: they are the rail Module's, read by the payment cMIP (its rule 9).

### A. Reading

**R1. What it reads** (TRACED; that nothing rests on what the invoice serves is DubPay's ground, to check). A verifier MUST answer from these and nothing else:

- the parameters (part 4);
- the payee's counting pointer (Money, rule 1), its vault and its routing declaration, as the chain stands for that payment (Money, rules 2, 3 and 5). Of each declaration "the latest value in the counting chain stands; a value of `null` removes the kind; a chain act that names no declaration leaves them as they were" (Identity, rule 14);
- what the payer sees, as the row gives it: the amount and its unit, the rail Module it pays on, and the invoice, of which this cMIP reads `payee`, with the `for` that says it is an agreement's root, and `amount` (R4);
- which units a rail Module carries (R6);
- for a refund, what R10 names; for a receipt, what R11 names.

It accepts what the invoice serves and rests nothing on it: two payments that differ in that alone land in one place. It never reads a rail's address or a vault entry's source, which "only that rail Module reads" (Money, §3), nor an anchoring, nor a time.

*A list with an entry twice.* The pin's line on `rails` reads "A list of `rails`, or of a vault's entries, with an entry twice is outside the format: not a Money act." MOR's main has since read (f5858da0): "A list of `rails` with an entry twice is outside the format: not a Money act; of a vault's entries, Outside a declaration's form, above." This text follows main's wording, because a vault is a declaration and no act of Money's, and the pin itself lists "a list with an entry twice" among what is outside the vault's form and "read as none" (Money, §3). So: a pointer whose `rails` holds a rail twice is not a Money act, and the pointer before it counts (C56); a vault with an entry twice leaves the payee with no vault from that chain act on, and the chain act is not faulted (C55).

**R2. The grammar** (that this cMIP alone reads its parameters, TRACED; the answer's word INFERRED). Parameters that are not in the form of part 4, with another key, without key 0, with a pair that is not a unit and a `uint`, or `null`, are outside this cMIP's grammar. The answer is **not shown**, naming the parameters. It is no fault of the chain act, and the declaration stands: the parameters MUST NOT be read as no routing declaration, nor as an empty list, since either would send money where the owner named no place. A payer's client MUST NOT pay then: it is "a client that cannot run the routing cMIP the payee declared", which "MUST say so before paying" (Money, rule 3).

### B. The limit and the amount

**R3. A unit's limit** (DubPay's ground, to check; that units never meet, TRACED). A unit's limit is the smallest `limit` of the pairs naming it. A unit no pair names has the limit 0, and the answer says "by this cMIP's default". A limit is compared with an amount in its own unit and in no other: "An amount in one unit meets no amount in another" (Money, rule 15), and "Two amounts are in one unit only where they name the same act id" (Money, §2). Nothing is converted, a satoshi against its thousandth included (C61).

**R4. The amount compared** (DubPay's ground, to check; a receipt's amount TRACED; the invoice not held INFERRED). The amount compared is in the unit paid. Where the payment answers an invoice whose `amount` is in that unit, it is the larger of the invoice's amount and the amount paid. Otherwise it is the amount paid: an invoice in another unit is not compared.

The amount paid is, for a payer, the amount it is to send, and, for a verifier, the amount the rail Module's answer states. A receipt that states another "in value or in unit, is not valid, since a receipt is a record of what the proof shows" (Money, rule 9; the payment cMIP, rule 11), so by the time this cMIP is asked the two are one (C30).

Where the invoice answered is not held, its amount could be the larger. The answer is **unchecked**, naming the invoice (C62), except where any larger amount would give the same answer: the amount paid is above the limit by itself (C63), or the flow has no rail for this payment and the vault's entry is the one either way (C84). Money reads it so too: such a receipt "is unchecked for everything that rests on the invoice" (Money, rule 13), and for nothing else.

*Why the larger (draft 2's reason, INFERRED there).* The invoice's amount alone would let a payment of any size answering a small invoice into the flow, and whoever holds the phone can sign such an invoice. The amount paid alone would let a large invoice be paid into the flow in small pieces, though no piece settles it: "an invoice paid in parts is several invoices" (Money, rule 15). The larger closes both.

### C. The entry

**R5. Which pot** (DubPay's ground, to check). Where the unit's limit is above 0 and the amount compared is no larger than it, the payment lands in the flow (R6). Otherwise it lands in the vault (R7).

**R6. Which entry of the flow** (the order and the units TRACED; the fallback DubPay's ground, to check; a Module not held INFERRED). The first of the counting pointer's `rails`, which stand "in order of preference" (Money, §3), whose rail Module is the one paid on and carries the unit, as its specification says (part 5). Where there is none, the vault entry R7 gives: a payment within the limit MAY land in the vault. Where the flow has a rail on the Module paid and the verifier does not hold that Module's specification, or has not adopted it, whether it carries the unit cannot be read: the answer is **unchecked**, naming the Module, and never the vault in its place (C76).

**R7. Which entry of the vault** (the list and its positions TRACED; the first of several DubPay's ground, to check). The first entry of the vault, by its position in `entries`, whose unit is the payment's and whose rail Module is the one paid on.

**R8. Fail closed** (DubPay's ground, to check; the message TRACED; a Module not held INFERRED). Where R5 to R7, or R10, give no entry, the answer is **shown, as shown**: no entry. It MUST NOT be the flow. The answer says on which rail Modules this payment would land, those of the pointer's `rails` first and then the vault's, and the payer may choose one (C04). Where there is none, there is nowhere to pay on any rail (C06, C27): a payer's client pays nothing, and "SHOULD send the payee an ordinary message to its inbox route (Identity), a Text act and no act of this part, saying what it would pay, in which unit, and why it cannot" (Money, rule 17). Where the amount is within the limit and another rail of the flow is on a Module whose specification is not held, whether the payment would land there cannot be read: the answer names that Module beside, **unchecked**, and MUST NOT say that there is nowhere to pay (C85). This cMIP makes no act. An invoice that cannot be paid stays not settled (Money, rule 15).

**R9. A forked pointer line** (TRACED). Money, rule 1: "The pointer that counts is the latest act of that line while it is unbroken and unforked; its `rails` are the flow. A pointer a rotation left out or disowned never counts (Identity, rule 17); a receipt to it is read by rule 5. A client displays a fork of the line to the payee; the payee's rotation resolves it, as the frame says. Which pointer counts is answered as shown." So, under a fork:

- the flow is the last pointer before it, "a client uses the last act before the fork and warns the owner, who resolves it by rotating" (the frame, §3, Numbered lines), and the answer carries **fork** beside shown, as shown (C15);
- two pointers of version 1 are a fork "from the start", so none counts and there is no flow (C57);
- where the owner's later rotation keeps one side, the line goes on through that side to its latest pointer, and no fork is carried (C31);
- among pointers made for an agreement, which has no rotation, a fork is "the agreement's to resolve, by a resolve made for it" and "with no resolve no pointer counts from the fork" (Money, rule 4).

Which pointer, vault or routing stood for a payment already made is R11's.

### D. Money sent back

**R10. The refund route** (the question TRACED; the answer DubPay's ground, to check, on the stand-in S-R5). Money's rule 16, whole: "A payment to a refund route is read by rule 5 as if the payer had named the route as its own entry, the payer standing, for the refund, as payee of the refund: conditions (a) and (b) are met by the route, and (c) does not apply, the routing answer of rule 3 not bounding it; whether anything bounds it is the payer's routing cMIP's (task 16)." So a routing cMIP is asked of a refund, a different question: whether its limits bound a refund to the route the payer's receipt names. This cMIP answers it so:

- **Whose chain.** The payer's, the payer standing as payee of the refund. The payer is read from the `payer` of the invoice that the receipt refunded answers, "and from nothing in the receipt or the proof" (Money, rule 12; the payment cMIP, rules 14 and 15): an identity, or an agreement by its root. It is the payer's pointer, vault and routing declaration that are read, never those of the side paying back.
- **Which route.** The one in the payer's receipt, and no other: "one in any other receipt is shown and counts for nothing" (Money, rule 16). Which receipt is the payer's "is told by its signer, or by its `for` where the payer is an agreement" (Money, rule 12); for an agreement, whether the receipt counts in its name is Agreements' answer, named and waited on (the payment cMIP, rule 14), and **unchecked** where its Terms are not held (C67).
- **Within the limit.** The route stands as the flow's one entry. The amount compared is the refund's, in its unit (R4), with the payer's limit for that unit (R3). No larger, and the refund lands on the route, `[ 2, receipt ]` (C17).
- **Above it.** The payer's vault: the first entry whose unit is the refund's and whose rail Module is the route's (R7; C18). Where the vault has none, no entry (R8; C20).
- **No routing declared by the payer.** The socket is empty and nothing bounds the refund: the route, by default, whatever the amount (C21). **Another cMIP declared:** that one is asked, by R12 (C36).
- **An agreement as payer.** The limits are those its Terms name (R12). It declares no vault, so above the limit there is no entry (C81). Where its Terms name no routing, the route, by default (C66): INFERRED, as R12's default is.
- **Not a payment to the route.** Money sent back on another rail Module than the route's, or where the only route named counts for nothing, is answered as any payment to that identity, by R1 to R8 (C19, C33, C54).
- **No payer in MOR.** "Where the invoice names no `payer`, or the receipt answers none, the payment has no payer in MOR, and no rule of this part that reads the payer applies" (Money, rule 12): no route counts, there is no chain to ask, and the answer is **not shown** (C53).
- **Not held.** The receipt refunded, its invoice or the payer's chain: **unchecked**, naming it (C65, C79).

The bound is per payment: "This part adds nothing up" (Money, rule 15), and this cMIP keeps no tally (part 13, F3). Whether money is owed back is never its answer: "it is Agreements', through the act the invoice serves" (Money, rule 16). Where an act of Agreements makes the refund due, or the payer is an agreement, his two lines stand: "This version of agreements is not to be used bare. Big warning needs to be placed on it." "If agreements it’s always a cMIP".

### E. A receipt

**R11. The third condition of Money's rule 5** (TRACED; that this cMIP is asked last, a refund above the limit, and a routing changed since, INFERRED). A verifier asks of a receipt whether "the entry is the one rule 3 gives for that payment" (Money, rule 5(c)). What Money and the payment cMIP answer by themselves comes first, and where one of these fails or is lacking, this cMIP is not asked:

- the receipt reaches a text: through its own `text`, or the invoice it answers; one whose route runs through an act not held is unchecked (Money, §3; C77);
- the rail Module's word on the proof is valid: at invalid the receipt is not valid; at pending or unknown, or with a Module or a payment cMIP not implemented, it is unchecked (Money, rules 6 and 9; C64);
- `paid` is resolved to its entry, `rails[position]` or `entries[position]` (the payment cMIP, rule 10): an act not held, unchecked (C50); a position the list does not have, not valid (Money, rule 5; C49);
- the entry's rail Module is the receipt's, the entry the Module states is that entry, and, for a vault entry, the unit is the receipt's (Money, rule 5(a); C48);
- the receipt's `amount` is the one the Module states (Money, rule 9; C30);
- the pointer or the vault is the payee's own, and counted as the chain stood for that payment (Money, rule 5(b)): not ordered against a later pointer, not shown (C58; part 13, F26); left out by a rotation, Money's two facts "and no more" (C72); made for an agreement, shown on whether it is the agreement's own (Money, rules 4 and 5), which no case here asks.

Then the verifier reruns R1 to R10 on that payment: the rail Module is the receipt's `rail module`; the amount, the one the Module's answer states; the invoice, the one `answers` names; the payee, the one the pointer names, the identity whose chain act carries the vault, or, for a refund, the payer. Where the answer is the entry `paid` names, the condition holds (C22). Where it is another entry, or none, it fails, and the receipt is **not valid**: "A verifier MUST answer not valid of a receipt that fails any of the three, since each is read from acts beyond the receipt's own bytes (the frame, §5); it counts for nothing" (Money, rule 5; C23, C24, C40). Where this cMIP's answer is unchecked or not shown, so is the condition, for the same reason (C62, C73, C74).

*A receipt of a refund.* `paid` tells which question is asked. `[ 2, receipt ]` asks R10's: the third condition of Money's rule 5 "does not apply" (Money, rule 16), and the payer's limit answers in its place. Within it, the receipt is valid (C41). Above it, this text reads the bound as saying where the refund lands, so a receipt to the route is **not valid** (C43): INFERRED, on the stand-in S-R5. A refund paid into the payer's vault names the payer's own chain act, `[ 1, chain-act, entry ]`, and is read as any payment to that identity (C42).

*A routing changed since.* Money's rule 5 names the order of a payment against "a later payee pointer, or a rotation that changed the vault or left the pointer out", for its second condition. It does not name a rotation that changed the routing declaration, which touches the third. Where the entry `paid` names is the one under one declaration and not under a later one, and nothing held orders the payment between them, the condition is **not shown**, naming the chain act (C70): INFERRED, on the stand-in S-R4. Where both give the same entry, the order changes nothing (C71).

"Which receipt counts after a change of the chain key, for a vault, is task 17's answer" (Money, rule 5): this cMIP names it and decides nothing of it.

### F. Who is asked

**R12. Who is asked** (TRACED; an agreement whose Terms name no routing INFERRED). This cMIP answers only where it is the one named.

- **No routing declared**, none left after a `null`, or one outside its form: "the socket is empty and the answer is the flow, by default: the counting payee pointer's `rails`, in their order of preference" (Money, rule 3). This cMIP is not asked, and no limit applies (C01, C44, C45, C69).
- **The chain not held.** An empty socket is read from the chain, never from its absence: where the verifier does not hold the payee's identity chain, whether a routing is declared cannot be read, and the answer is **unchecked**, naming the chain (the frame, §5; C82).
- **Another cMIP named.** This one is not asked. "A verifier that does not hold the cMIP the routing declaration names answers unchecked for the entry" (Money, rule 3), naming it (C26, C36, C73, C83).
- **An agreement as payee.** It is no missing socket (the Dubsar Suite lead, 30 December, 17:36, to check). Money's rule 3 ends "For an agreement, rule 4.", and rule 4 says: "An agreement holds a payee pointer only through acts made for it; the three declarations are an identity's (§2), and what stands in their place for an agreement is its Terms'. Where a payment to an agreement lands is set by the rules that agreement designs, through its Terms and the cMIPs they name: this part specifies no single way." So this cMIP says what it needs named, its parameters, the limits in the form of part 4, and leaves the naming to the Terms: how Terms name a routing cMIP and its parameters in a declaration's place is Agreements' and the Terms' body cMIP's, stand-in S-R6. So named, it answers for the agreement as for an identity with no vault: within the limit, the agreement's counting pointer, which carries `for` and names the root in `payee` (Money, rules 1 and 4); above it, no entry, since "An agreement has no vault, no routing declaration and no rotation" (Agreements, §5.12); whether its Terms put anything in a vault's place is theirs to say, within S-R6 (C46, C47). Whether a pointer made for the agreement counts in its name is Agreements' answer (Agreements, 5.5.1), taken here and not given.
  - Its Terms not held: **unchecked**, naming them (C80).
  - Its Terms held and naming no routing: the counting pointer's `rails` in order, by default, as under the empty socket of Money's rule 3. INFERRED, and a finding for the MOR lead (C25; part 13, F23).
- **An agreement as payer** changes nothing of where its payment lands: the payee's routing answers, as for any payer (C51).
- **A bare bake.** "money sent for it lands where its baker's payments land, by the baker's pointer, vault and routing" (Money, rule 2): this cMIP is asked of the baker's chain (C32).

Over every answer for an agreement, his two lines stand: "This version of agreements is not to be used bare. Big warning needs to be placed on it." "If agreements it’s always a cMIP".

## 8. What it never does

The frame's list, "What no cMIP may break" (the frame, §6), then Money's own guarantees, and how each is left whole. TRACED.

| The core keeps | How this cMIP leaves it whole |
| --- | --- |
| the shape of an act and the act id | it defines no act and no type, and reads Money's and Identity's in their own forms |
| one signer and its signature | it reads who signed only to tell the payer's receipt (R10), as Money tells it |
| held, or not held | what is not held gives unchecked, named, and never a pot (R4, R6, R8, R10, R12) |
| the reading of knots and of a fork | the line and its fork are Money's rule 1, read whole (R9); it orders no two acts of its own (R11) |
| the closed list of answers and their grounds | the frame's words only, each with its ground (part 7) |
| a cMIP counts only for the tasks it declares | task 16 alone (part 3) |
| a record of status or of money counts only with something the one it benefits could not have produced alone | it records nothing; the amount of a receipt is the rail Module's, from the proof (R4, R11) |
| a protection over a party changes only with that party's signature | the limits are the owner's, in the owner's chain, by the chain key; the signing key can change the flow's rails and never a limit |
| no cMIP answers over a dispute without naming it | a receipt to a pointer left out is Money's two facts, taken as they are (R11) |
| the direction between the layers | it reads of Agreements only what an agreement's Terms name for it, and that an act made for an agreement counts (R10, R12) |
| Money, rule 2: the two pots change with different keys | a thief with the phone cannot widen what lands in the flow, nor bring a large payment into it by signing a small invoice (R4; C29) |
| Money, rule 5: the payee accepts its rails | it gives one entry; whether a receipt counts is rule 5's (R11) |
| Money, rule 8: an invoice binds nobody | it reads an invoice's `payee`, `amount` and `payer`, never whether anyone owes it |
| Money, rule 9: the proof is the rail Module's to judge | it reads no proof; the amount moved is the Module's answer, read as given |
| Money, rule 12: nothing more of the payer | it adds nothing to a receipt, and reads the payer from the invoice alone |
| Money, rule 15: nothing is added up | it compares one amount with one limit, keeps no tally, and never answers settled |
| Money, rule 16: whether money is owed back | never its answer: Agreements' |
| task 17, custody | named, and nothing of it decided (R11) |

It moves nothing, holds nothing, signs nothing and makes no act. It says where a payment lands, never whether it should be made.

## 9. The header lines, and what a client shows

**The lines, Money's (Money, §8), none changed and none added.** TRACED.

- **The declaration takes no line**: "No line for ... an act or a field of Identity" (the frame, Appendix B), and a declaration is a field of a chain act. So the routing cMIP a payee declares is shown by no header line, and no D line names it there; on this cMIP's own specification act, D3 reads `Money, Routing` (Development, §8).
- **M1, `receiver`**, on a receipt: from `paid`, the payee, then `, through` the act `paid` names, "`mact`, and `rail` or `entry` and its position in it", counted from 1. So a reader sees which pot was paid, `rail` for the flow and `entry` for the vault: the line draft 2 found lacking (its item (a)) is there. For a refund receipt, "the payer of that receipt, `mid`, then `, through` that receipt's `mact`".
- **M2, `refund route`**: "`exists, through` the rail Module's `mspec`; never that a refund will be made; the entry of rule 3 does not bound it, any bound is the routing cMIP's (rule 16), and never a line".
- **M3, `your signature`**, on an invoice a client displays, and **M4, `amount`**, "on a receipt, displayed, not compared", say nothing of routing.

No line a person needs is lacking: where a payment *landed* is on the receipt; where one *is to land* is no byte of an act but an answer, and stands beside the header (below). INFERRED.

**What a payer's client does.** Money, rule 3, whole: "*Client conformance:* a payer's client MUST work out the entry before it pays, on a request rail and a push rail alike, from the payee's pointer, vault and routing declaration as the chain stands, and MUST pay there and nowhere else; a client that cannot run the routing cMIP the payee declared MUST say so before paying. No verifier can check where a client meant to pay; it reads the receipt." TRACED. Everything R1 to R10 read is in acts and specifications the client holds before it pays, and none of it is a rail's answer.

**What it shows a person** (INFERRED, client conformance). The routing answer is a verifier's, "which a client displays beside the header, marked as the verifier's, and never in it" (the frame, Appendix B). Beside it, in plain words:

1. *Before paying:* the pot and the entry; the limit, the amount compared and, where it is the invoice's, that it is; and "by default" or "by this cMIP's default" where one answered. Without it, a payer cannot see why a payment meant for the everyday pot is asked for the vault.
2. *Where there is no entry on the rail chosen:* that it will not pay on it, and on which rails the payment would land; where there is none, that the payee is being told (R8).
3. *Where it cannot run the payee's routing,* another cMIP it does not hold or parameters outside the grammar: that it cannot, and that it will not pay: "A client MUST NOT sign, pay or accept anything whose specification it does not implement" (the frame, §2). It never falls back on the flow.
4. *Where something is lacking:* what, and that it is fetching it or will not pay.
5. *Before sending money back:* who the payer is, by the invoice's `payer`; whether the route counts; and, where the refund is above the payer's limit, that it goes to the payer's vault. Money allows the first two beside M2 ("Whether a refund route counts (rule 16)", Money, §8), and "the payer, or a gift, takes no line".

**What the payee's client does** (INFERRED, client conformance). Before the owner signs a rotation that declares this cMIP, it SHOULD warn where the chain declares no vault, and name each unit the pointer's rails carry that no pair names: such payments will have nowhere to land, or will all go to the vault (part 13, F7). A declaration outside its form it "displays ... to the owner" (Money, §3).

## 10. Stand-ins

Each in its own file under `stand-ins/`, its first line saying whether it has fallen, narrowed or stands, and on what. None is folded into this text.

| File | State | On what |
| --- | --- | --- |
| `S-R1-declaration-form.md` | fallen | Money, §3, gives the declaration's form; Development, §3, field 14, says such a cMIP declares nothing there |
| `S-R2-parameter-keys.md` | fallen | the frame, §3, gives the encoding and Money, §3, the kind; the one key left is this cMIP's own, fixed in part 4 |
| `S-R3-units-a-rail-carries.md` | fallen | the payment cMIP, rule 4(c), with its S-P2; Money, rule 17 |
| `S-R4-chain-as-it-stood.md` | narrowed | Money, rule 5, answers pointer and vault; left: a rotation that changed the routing declaration (R11) |
| `S-R5-paid-for-a-refund-route.md` | narrowed | Money, §3 and rule 16, give `paid` its third case; left: what bounding a refund means, and whether the payer's vault stands in above the limit (R10, R11) |
| `S-R6-agreement-payee.md` | narrowed | Money, rule 4; left: the form in which Terms name a routing cMIP and its parameters (R12) |
| `S-R7-rail-answer-in-vectors.md` | fallen | the payment cMIP, rules 4(j) and 9 to 11, gives the answer's shape |
| `S-R8-vault-order.md` | fallen | Money, §3: the vault is a list, its entries named by position |
| `S-R9-bare-bake.md` | fallen | Money, rule 2 |
| `S-R10-telling-the-payer.md` | fallen | Money, rules 11 and 12; the payment cMIP, rule 14 |

Named and not written again: the payment cMIP's S-P2 (the units' act ids) and S-P3 (the Modules' act ids, and the pattern for this cMIP's own), in `reports/dubpay/wave-1/payment/stand-ins/`; the anchoring cMIP's S-A3 (the suite's version), in `reports/dubpay/wave-1/anchoring/stand-ins/`.

This cMIP takes the place of an earlier stand-in of DubPay's, S10, `stand-in: flow or vault by Money's rule 3` (`reports/dubpay/wave-4/A/stand-ins-money.md`), as S10's own "On the swap" says: a citing cMIP "reads the routing cMIP the payee's chain key declares".

## 11. Vectors

`vectors-draft-3.json`: 85 cases (COUNTED), draft 2's 40 kept by id and 45 new. Each holds acts in the rewrite's field names with the encoding's numbers beside them, the question in task 16's own accepts, and the expected answer in the frame's words, with who gives it and the rule that decides it. No bytes: every hash, address, source and proof is a test name; units are regtest's and signet's; no real money. The checker is `tools/dubpay/wave-5/routing/check-draft-3.mjs`; it checks that this text and its vectors agree and is no verifier of the core.

**Each case decides its rule.** The checker gives every rule its mutants, the rule removed or changed into another reading, 64 in all (COUNTED), each named there in plain words. A case passes only where its answer is the expected one and a mutant of its named rule changes that answer; and every mutant changes at least one case.

| Rule | Cases |
| --- | --- |
| R1 | C16, C55, C56, C68, C69 |
| R2 | C12, C13, C34, C35, C52, C74 |
| R3 | C05, C08, C14, C61 |
| R4 | C11, C24, C29, C37, C59, C62, C63, C75, C84 |
| R5 | C02, C07, C28 |
| R6 | C09, C10, C38, C76 |
| R7 | C03, C39, C60 |
| R8 | C04, C06, C20, C27, C85 |
| R9 | C15, C31, C57 |
| R10 | C17, C18, C19, C33, C43, C53, C54, C66, C67, C78, C79, C81 |
| R11 | C22, C23, C30, C40, C41, C42, C48, C49, C50, C58, C64, C65, C70, C71, C72, C77 |
| R12 | C01, C21, C25, C26, C32, C36, C44, C45, C46, C47, C51, C73, C80, C82, C83 |

**Against draft 2** (COUNTED). 39 of its 40 cases keep their entry, or their want of one; the words around them moved, valid to shown first among them. One changed: C21, a refund where the payer declares no routing, had no entry while Money's rule 16 was open, and now lands on the route, by default. C30 is not valid as before, on another ground: Money's rule 9 answers it before this cMIP is asked.

**Limits of the count.** Twelve cases rest on a stand-in and carry its name: S-R5 (C17, C18, C20, C41, C43, C75, C83), S-R6 (C46, C47), S-R4 (C70, C71), and C81 on S-R5 and S-R6 both. Five carry `reading`, an answer no text gives (C25, C43, C58, C66, C70). Where a receipt fails two checks (C48 and C49, whose entry is also not the one this cMIP gives), both answer not valid; one case rests on which check is answered first, C58 (part 13, F26). Used is not checked: that the vectors and the checker agree shows that the text and the code say the same, not that the routing is right.

## 12. Suite steps

The freeze test suite v38 (stand-in S-A3), read again for this draft: every step draft 2 read, one line each, nothing of the suite rewritten. v38 is written on the older texts, so its rule numbers are theirs and its "claim" is now the payer's receipt. Pass: this cMIP, declared with the parameters named, gives the step's answer. The verdicts are INFERRED, by reading.

| Line of v38 | What it asks | Result |
| --- | --- | --- |
| 103 | a receipt counts only on a rail Module the payee's pointer or vault names | pass, beneath this cMIP (Money, rule 5(a); R11); that the Module implements the Terms' payment cMIP does not fit (Money, rule 6) |
| 113 | the wallet checks the vault; money for a bare bake goes to its uploader's | pass (C02, C03, C32) |
| 114 | two limits for one unit, the smallest; a unit switch goes to the vault; a dead vault rail covered by another; flow off | pass (C08, C05, C04, C07) |
| 114 | a thief changing the flow pointer cannot collect older obligations | does not fit: Money's two facts and its order (Money, rule 5), and task 17's |
| 115 | good faith; a payment that ignored the vault is not protected | does not fit: there is no good faith on the pin; that such a payment counts for nothing is R11 (C23) |
| 117 | nowhere to pay: the payee told in its inbox | pass (C06, C27; R8); the "open obligation" is now not settled (Money, rule 15) |
| 117 | a refund to an anonymous payer's fresh identity, on the rail its claim names; a payment naming no payer owed none | pass (C17, C53): the fresh identity is the invoice's `payer` |
| 254 (1.5c) | a thief's flow in a unit the vault lacks is not paid; two vault rails, one dies | pass (C06, C04); the clock half does not fit |
| 283 (2.4e) | a service names two Modules for one rail | pass (C10): the entry is the first on the Module paid |
| 288 (2.4j) | a rail binding the payee only, or neither | does not fit: which receipt decides is Money's rule 11 |
| 295 (2.6b) | a routing node claims the refund to its own address; a gift is owed none | pass, now on push rails too (C54, C53): the payer is the invoice's `payer`, never a signer |
| 327 (3.7r) | a client shows a pointer or a vault that bypasses the split service | does not fit: a split's or a control cMIP's |
| 332 (3.7w) | a repayment to the refund rail, "up to the payer's vault limit for its unit, above it only once it reaches the vault" | pass, on the stand-in S-R5 (C17, C18, C42, C43); the sum over payments draft 2 read here was Money draft 14's, and v38's words hold none (F3) |
| 342 (3.7ai) | a collective's reserve paid to its vault | does not fit: an agreement has no vault (Money, rule 4) |
| 450 (5.2) | flow off for one unit; limits of 10,000 and 100,000, and 50,000 goes to the vault; a unit the vault lacks is refused and the payee told | pass (C07, C08, C06) |

Fifteen rows: ten pass, in whole or in the half named, five do not fit, none fails. One step draft 2 did not list also turns on where a payment lands: 494 (7.8b), a split's cuts, each paid "at its own flow address". It passes where each cut is within its participant's limit (C02), and not above it, where the cut lands in the vault (C03).

## 13. Friction and breaking

All INFERRED but the quotations. F1 to F16 are draft 2's, each kept, struck or answered with the pin's words; F17 to F26 are this draft's, each a choice with its other reading, or a place where the core's text pulls two ways.

- **F1. One entry, though the vault is the safer pot. Kept.** Money's rule 5(c) still asks for "the one rule 3 gives": a payment within the limit paid to the vault, on a rail the flow also carries, counts for nothing (C40). *Lean:* "an entry rule 3 admits".
- **F2. The refund route is outside task 16's row. Answered in part.** Money's rule 16 now says the question is the payer's routing cMIP's. The row still does not name the receipt refunded among what the task accepts, nor the route among what it produces, and "a cMIP's answer to a question the core did not put is no answer of the core" (Development, rule 7): until the row puts it, R10 answers by Money's rule 16 alone. A finding for the MOR lead.
- **F3. The refund bound was a sum, in Money's draft 14. Kept.** "This part adds nothing up" (Money, rule 15): the bound is per payment, so many small refunds may reach the route. *Lean:* a sum, if wanted, is the refund's agreement's.
- **F4. "Carries" has no field. Answered:** "as each rail Module's specification states what it carries" (Money, rule 17), and the payment cMIP, rule 4(c).
- **F5. "As the chain stood for that payment". Answered in part:** "Where the acts held do not order the payment against a later payee pointer, or a rotation that changed the vault or left the pointer out, (b) is not shown, the order named as the reason; the rail's proof is what would show it" (Money, rule 5). Left: F24 and F26.
- **F6. The header is silent on routing. Answered in part:** M1 shows the pot and the entry paid; the answer before paying is a verifier's, and never a line; the payer takes none (part 9).
- **F7. A routing declared with no vault. Kept** (C27, C55): above a limit there is nowhere to pay. *Lean:* the client warns at the declaration (part 9).
- **F8. Another honest reading. Kept.** Another cMIP might route by what the invoice serves, or let an unnamed unit go to the flow. Both are other cMIPs of task 16; this one fails closed.
- **F9 and F10. Which amount. Kept.** The row gives "the amount and its unit" and "the invoice", and does not say which is compared; "what a receipt moved beyond the invoice's amount answers nothing" (Money, rule 15) covers the invoice and not the pot. *Lean:* the larger, in the unit paid (R4), the row to say so. The other readings: the amount paid alone; the invoice's alone.
- **F11. Two amounts on a receipt. Answered:** "a receipt whose `amount` is not the amount the Module's answer states, in value or in unit, is not valid" (Money, rule 9).
- **F12. A fork a rotation decides, and payments before it. Answered:** a receipt to a pointer kept, with a later one held, is not shown for want of order; one to a pointer left out is two facts (Money, rule 5; R11).
- **F13. A refund route with no routing cMIP. Answered:** "(c) does not apply, the routing answer of rule 3 not bounding it" (Money, rule 16): the route, unbounded (C21).
- **F14. The payer cannot be told on push rails. Answered:** the payer is read "from the `payer` of the invoice its receipt answers (§2), and from nothing in the receipt or the proof" (Money, rule 12). A stranger's receipt names a route that counts for nothing (C54).
- **F15. A bare bake: Money's rule 2 against its rule 3. Answered:** "by the baker's pointer, vault and routing" (Money, rule 2).
- **F16. "One entry" against "nowhere to pay". Kept.** Task 16's row produces "one entry of the payee's pointer or vault"; Money's rule 17 has a client "that finds nowhere to pay"; and a cMIP must "produce only what it allows" (Development, rule 7). *Lean:* the row reads "one entry of the payee's pointer or vault, or none". A finding for the MOR lead.
- **F17. The parameters' form** (part 4). Taken: a map with one key, draft 2's `limits` with a number for its name, as the core writes its maps. The other reading: the bare list of pairs, two bytes shorter, which loses nothing.
- **F18. Shown, where draft 2 said valid** (part 7). The frame's valid is said of an act that "is held fully, and passes every check the core makes from bytes" (the frame, §5); an entry is no act but a thing worked out from acts. The other reading: valid, as the ending condition's row has it, "valid or not valid, with its ground" (Agreements, task 21). A question for the Dubsar Suite lead: one habit for the four finals.
- **F19. Not shown, for parameters outside the grammar** (R2). The other readings: unchecked, as for a cMIP the verifier does not hold, though here it lacks nothing; or the harder word Agreements has for Terms, "Terms whose socket carries parameters the cMIP named does not take are invalid" (Agreements, 5.9.4), which cannot be said here, since Money "faults nothing in" the chain act.
- **F20. An invoice not held** (R4). Taken: unchecked, unless any larger amount would give the same answer. The other readings: always unchecked, which holds back an answer nothing could change; or the amount paid compared alone, which lets a large invoice into the flow by not showing it.
- **F21. A Module's specification not held** (R6, R8). Taken: unchecked on the rail paid; named beside the answer on another. The other reading, on the rail paid: the vault, as the safer pot; but a verifier that holds the specification would then find the entry to be the flow's and the receipt not valid.
- **F22. What bounding a refund means** (R10, R11; S-R5). Taken, DubPay's lean: above the payer's limit the refund lands in the payer's vault, on the route's rail Module, and a receipt to the route is not valid. **The other reading, not taken: a refund is never bounded, and the route alone answers,** as Money's rule 16 gives it where no routing cMIP is asked; C18, C20, C43, C75 and C81 would then give the route. A third: the limit binds the client and not the receipt. *Why the bound:* a refund route is named with the signing key, so whoever steals a phone can name their own on every payment its owner made; the limit, which only the chain key changes, caps what each refund can lose, as it does for the flow (Money, rule 2, stated cost). A finding for the MOR lead.
- **F23. An agreement whose Terms name no routing** (R12). Taken: the default of Money's rule 3, the counting pointer's `rails` in order. The other reading: its rule 4 gives an agreement no default, and "where the part gives none, an empty socket asks nothing" (the frame, §6), so no entry is answered and rule 5's third condition is not shown. Read the same for an agreement as payer (C66). A finding for the MOR lead.
- **F24. A rotation that changed only the routing** (R11; S-R4). Taken: not shown, where the two declarations give two entries, as Money's table of answers has it in its widest words, "the order of a payment against a later pointer or a rotation, where the acts held do not give it" (Money, §7); rule 5's own sentence names only a rotation that changed the vault or left the pointer out. The other reading: the declaration in effect now is read, and a payment made in good order fails once its payee lowers a limit. A finding for the MOR lead.
- **F25. A declaration that names the wrong kind of cMIP.** Development's rule 8 says of a cMIP named in a socket of a task it does not declare that "the act that so names it is invalid"; here that act would be a genesis or a rotation, and "An act of Identity is checked in Identity alone, by Identity's rules, whatever rests on it" (the frame, §2), while Money "faults nothing in it" (Money, §3). *Lean:* the socket is filled with nothing and the chain act stands. No case here rests on it. A finding for the MOR lead.
- **F26. A receipt to a pointer since replaced** (R11; C58). Taken: Money's second condition answers, not shown for want of order, and this cMIP is not asked, since a payment with no place in the chain has no routing to be read at. The other reading: the third condition is read on the chain as it stands now, where the older pointer is not the entry, so it fails and the receipt is not valid. Either way it counts for nothing. A finding for the MOR lead, with F24.

**What left since draft 2**, by name, one line each:

- *the refund to the receipt's signer*: the refund's payee is the payer of the receipt refunded, read from its invoice (R10);
- *the signer test* (S-R10), a payer told by not being the payee: with it;
- *the declaration's old form*, a `routing` field in a slot, with named parameters: now `[ cmip, params ]` (part 3);
- *the claim*, a word of the suite's rows alone: the payer's receipt;
- *an agreement never asked*, "no vault and no routing declaration": its Terms may name this cMIP (R12);
- *"valid, as shown"* of an entry, and *"shown, no entry"* of a grammar's fault or another cMIP: now shown, not shown and unchecked (part 7);
- *the clock* behind "as the chain stood", and the custody cMIP as its keeper: Money reads the order, and no anchoring (R11);
- *the uploader*, for a bare bake: the baker;
- *the old numbers*: every rule of Money drafts 14 and 15, of Agreements draft 26, of Identity (31, 33) and of Envelopes (23), and the amount's old header line, A6. None is cited here.

**Two lines moved on MOR's main after the pin**, both by the MOR lead, both mechanical: the `rail` line, followed here (f5858da0; R1); and task 18's row, whose pin reads "the payer is the identity the invoice names in `to`" and main "the payer is the identity, or the agreement by its root, that the invoice names in `payer`" (21b5e29a), as Money's §2 and rule 12 already say in the pin. This text reads the payer from Money and never from that row.
