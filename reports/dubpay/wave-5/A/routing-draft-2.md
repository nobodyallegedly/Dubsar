# Routing by unit limits, draft 2

> **WARNING.** In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".
>
> This cMIP is built on a draft, not a frozen core: Money draft 15 (d0f77ae1) is under review, not LATEST; Agreements draft 26 (6b058a9a). Every stand-in it rests on is in `stand-ins/`, labelled with what it waits for. It is a proposal, DubPay's, not a decision.

*DubPay's session W5-A2, 30 November 2026. Draft 2 of `routing-cmip.md` (draft 1, unchanged beside it), answering the stranger's read (`../A-check/findings.md` on branch `claude/dubpay-w5-a-check` at 905eb04) finding by finding in `answers.md`. Every sentence not quoted from him is DubPay's. Marks: TRACED (read at source, named), COUNTED (by code that can be rerun), INFERRED (DubPay's reading). Rules of this cMIP are R1 to R12; "Money rule N" is draft 15's at d0f77ae1. His words on the two pots, as draft 15's companion quotes them ("The header's lines, one by one", 29 November): "Yes, let’s keep the pots, with their two keys. What goes where is decided by the user. So, that part needs to become grammar for the cMIP that will rule it." This text is that grammar, one cMIP of many possible: an owner who wants other routing names another cMIP. Licence: CC BY 4.0.*

## In plain words

*Parts 1 and 2 of the wave's form are the title and the warning, above; parts 3 to 13 follow.*

Someone who receives money can keep two pots: an everyday one (the flow), which a phone can change, and a safe one (the vault), which only the identity's chain key can change. This cMIP lets the owner set, once, with the chain key, a size for each unit: a payment up to that size may go to the everyday pot; anything larger goes to the safe pot; a unit given no size goes only to the safe pot. "Larger" is measured on what actually moves: where a payment answers a bill, the bill's amount and the amount paid are both looked at, and the bigger one counts, so neither a big bill paid in small pieces nor a big payment against a small bill slips into the everyday pot. A payer's app reads all this before paying and finds the one place to pay. If there is no such place, it pays nothing and tells the owner by an ordinary message. It holds no money and moves none. It is draft 14's rule 3, moved out of the core into a cMIP, as he asked.

## 3. The task it plugs into

- **Task:** 16, Routing (Money draft 15, "Tasks handed to cMIPs"). TRACED. Task 16 is the next free number after Development draft 12's table, which ends at 15: TRACED; the number itself waits on the codemeister (draft 15's report, "What waits on the codemeister").
- **Socket:** the routing declaration's `routing` field, in the identity's declarations slot, changed only with the chain key (Money rules 2, 3; Identity rule 31). TRACED.
- **Its one question, quoted:** "Which entry does this payment land in?"
- **The way out.** This cMIP is about an identity, not an agreement. The owner leaves it by a new routing declaration, naming another cMIP or null, made with the chain key (Money rule 2), and needs no one's permission (`docs/dubs/common.md`, "The way out"). Payments made before stay where they landed.

One cMIP, one task, one socket.

## 4. Parameters

The routing declaration's `routing` field holds "the cMIP filling the routing task (task 16), by fingerprint, and its parameters, which only that cMIP reads" (draft 15). This cMIP's parameters:

```cddl
routing-by-unit-limits = {
  limits: [* [ unit: hash, limit: uint ] ]   ; keys are the encoding's (stand-in S-R2)
}
```

| Parameter | Type | Meaning, in draft 15's words where it has them |
| --- | --- | --- |
| `limits` | a list, possibly empty, of pairs | the owner's per-unit grammar for "what goes where" |
| `unit` | hash | a unit, "named by the act id of the Text act that defines it" (draft 15, Definitions) |
| `limit` | uint | the largest single payment in that unit, as a value "in its smallest part", that may land in the flow; 0: none may (the flow is off for that unit) |

Nothing else. A unit may be named twice; then the smaller limit is that unit's (R3).

**What a payer's client must read from bytes alone** (Money rule 3's client conformance): the payee's pointer chain (Money rule 1), its vault and its routing declaration as the chain stands (Money rule 2), the amount and unit it is to send, the rail Module it pays on, and, where it answers an invoice, that invoice's `payee`, `amount` and `for`. Which units a rail Module carries it reads from the Module's specification (stand-in S-R3). All of these are acts or specifications the payer holds before paying; none is a rail's answer. So the entry is worked out before paying, on request rails and push rails alike. A verifier asking after the payment reads, in place of the amount sent, the amount the rail Module's answer states (R11). A client that cannot run this cMIP, or holds parameters it cannot parse, says so before paying (Money rule 3; R2).

## 5. Accepts and produces

**Accepts** (draft 15's row): "the routing declaration's parameters, and the bytes the payer sees: the amount, its unit, the rail, the invoice and what it serves". This cMIP reads the invoice's `payee`, `amount` and `for`, and never `serves` (R1).

**Produces** (draft 15's row): "one entry of the payee's pointer or vault; with no cMIP declared, the flow". Here: a rail of the pointer that counts, or an entry of the vault, or no entry (R8). "No entry" is beyond the row's words; Money rule 17 supports it: "A payer's wallet that finds nowhere to pay under rules 3 and 5" (TRACED; part 13, F16).

**What more it needs, named:**

1. *Which units a rail Module carries* (R6): draft 15 says a rail or entry "carries" a unit (Money rule 17) but gives no field for it on a pointer's rail. Stand-in S-R3.
2. *The refund route* (R10): a payment to the refund route a payer's receipt names is no entry of a pointer or vault (draft 15's report, "What needs a choice" 7). This cMIP accepts that receipt and may produce "the refund route" as its answer: beyond the row. Part 13, F2.
3. *The receipt and the rail Module's answer*, for a verifier's question (R11): the row accepts the payer's bytes; a verifier rerunning rule 5's third condition holds a receipt instead, and reads its `rail`, `paid` and `answers`, and the amount the rail Module's answer states (Money rule 9), never its `amount` field.

## 6. What it declares it needs

No clock, no keeper, no fresh address source of its own (the vault entry's rail Module obtains the fresh address: draft 15, "Vault"). It needs to read: the payee's chain (pointer, vault, routing declaration, and the rotations that keep its pointers), the rail Module specifications its pointer and vault name, and, for a verifier, the rail Module's answer to a receipt's proof. In `stand-ins/S-R1-declaration-form.md`, labelled "stand-in: declaration form, waits for Development".

## 7. The rules

Each answer is in draft 15's words: **valid** (the bytes and the rules agree), **shown** (held and read, no further answer), **as shown** (resting on the acts the verifier holds), **fork**. Every answer names this cMIP. No rail answers under it: the rail's four words are the payment cMIP's (Money rule 9).

**R1. What it reads.** It MUST read only: the parameters; the payee's pointer that counts (Money rule 1), vault and routing declaration as the chain stands for that payment (Money rules 2, 5; stand-in S-R4); the amount and its unit, which for a payer is the amount it is to send and for a verifier the amount the rail Module's answer states (R11); the rail Module paid on; where the payment answers an invoice, that invoice's `payee`, `amount` and `for`; for a refund, the receipt naming the refund route and its signer (R10); for a verifier, the receipt checked (R11); which units a rail Module carries (S-R3). It never reads `serves`, nor a receipt's `amount` field. Its answer rests on which of these acts are held: every answer that names an entry or none is **valid, as shown**.

**R2. The grammar.** Parameters with any field but `limits`, without `limits`, or with a pair that is not a unit (a hash) and a whole number not below 0, are not this cMIP's grammar: the answer is **shown**, no entry. A payer's client MUST NOT pay then, and MUST say before paying that it cannot run the routing the payee declared (Money rule 3).

**R3. A unit's limit.** A unit's limit is the smallest `limit` of the pairs naming it. A unit no pair names has limit 0.

**R4. The amount compared.** The amount compared is in the unit paid. Where the payment answers an invoice whose `amount` is in that unit, it is the larger of the invoice's amount and the amount paid. Otherwise it is the amount paid; an invoice in another unit is not compared, its unit's limit not being this payment's. The amount paid is, for a payer, the amount it is to send, and, for a verifier, the amount the rail Module's answer states (Money rules 9, 11), never the receipt's `amount` field.

*Why the larger (INFERRED). The invoice's amount alone lets a payment of any size answering a small invoice into the flow; whoever holds the phone could sign such an invoice. The amount paid alone lets a large invoice be paid in the flow by a payment under the limit, though it leaves the invoice not settled: an invoice is settled only by one receipt that meets its whole amount (Money rule 15). The larger closes both, and keeps draft 14's rule 3 bound, which is on "a single payment".*

**R5. Which pot.** Where the unit's limit is above 0 and the amount compared is no larger than it, the payment lands in the flow (R6). Otherwise it lands in the vault (R7).

**R6. Which entry of the flow.** The first rail of the pointer that counts, in its order of preference, whose rail Module is the one paid on and which carries the unit. Where there is none, the vault entry R7 gives: a payment within the limit MAY land in the vault.

**R7. Which entry of the vault.** The first entry of the vault whose unit is the payment's and whose rail Module is the one paid on, in the order the encoding lists the vault's entries (stand-in S-R8; draft 15 calls the vault a set).

**R8. Fail closed.** Where R5 to R7 (or R10) give no entry, the answer is **valid, as shown**: no entry, on this rail. It MUST NOT be the flow. The answer names the rail Modules on which this payment would land, in pointer then vault order; where it names none, there is nowhere to pay. A payer's wallet that finds nowhere to pay SHOULD send the payee the ordinary message of Money rule 17 ("what it tried to pay, in which unit, and why it could not"); that message is a text act, no Money act, and this cMIP makes no act. An invoice that cannot be paid stays not settled (Money rule 17).

**R9. A forked pointer.** Where the pointer chain forks, the flow is the last pointer before the fork, and the answer carries **fork** beside valid, as shown, so the client shows it. Where the owner's later rotation keeps one side of the fork, that rotation decides it (Money rule 1; Identity rule 33): the chain goes on through the side kept, its latest pointer counts, and no fork is shown. Which pointer stood for a payment made before that rotation is the chain as it stood (Money rule 5; stand-in S-R4).

**R10. The refund route.** For a payment to the refund route a receipt names (Money rule 16), the refund goes to the receipt's signer, and the chain read is the signer's. The receipt counts as brought in by the payer where its signer is not the identity that owns the entry its `paid` names (stand-in S-R10).

- Brought in by the payer, paid on the refund route's rail Module, and the unit's limit (R3) above 0 and the amount (R4) no larger than it: the answer is the refund route.
- Brought in by the payer, on the refund route's rail Module, above the limit: the payer's vault entry on that rail Module (R7); none, R8.
- Brought in by the payer, on another rail Module: answered as any payment to the payer (R5 to R8).
- Brought in by the payee: its refund route counts for nothing (Money rule 16); the payment is answered as any payment to that identity (R5 to R8).

On a push rail whose proof names no payer, anyone holding the proof can sign a receipt (Money rule 12's stated cost): the bytes cannot then tell the payer from a stranger, and neither can this cMIP. It bounds what goes to the route by the signer's own limit, per payment, and the client shows who signed (part 9, line d). Where the signer declares no routing cMIP, or names another, this cMIP is not asked (R12): whether a payment to the refund route then meets rule 5's third condition is Money's, open at d0f77ae1 (draft 15's report, "What needs a choice" 7), and this cMIP's answer is **shown**, no entry from it. The bound is per payment: Money does no sums, and this cMIP keeps no tally (part 13, F3).

**R11. Rule 5's third condition.** A verifier asks it of a receipt: rerun R1 to R10 with the receipt's `rail`, the amount R4 gives from the amount the rail Module's answer states (Money rules 9, 11) and the invoice the receipt `answers`, and the chain as it stood for that payment (stand-in S-R4). The receipt's `amount` field is never read: it is its signer's word, and rule 11 says "the amount received is the one the rail Module's answer states". Where the rail Module's answer is not valid, rule 9 decides and this cMIP is not asked. The receipt meets the condition only where the answer is the entry its `paid` names. Otherwise it "counts for nothing, whatever its rail's proof shows" (Money rule 5): Money's answer, not this cMIP's.

**R12. Who is asked.** This cMIP answers only for a payee whose chain declares it.

- Where the invoice is made for an agreement (it carries `for`), the payee is the agreement, which has "no vault and no routing declaration" (Money rule 4): this cMIP is not asked, and the flow is the agreement's pointer (Money rule 3; stand-in S-R6).
- Where the payee declares no routing: the flow (Money rule 3).
- Where the declaration names another cMIP: this one is not asked; the answer is **shown**, no entry from this cMIP.
- Money sent to a bare bake goes to its uploader (Money rule 2). Rule 2 says "its uploader's pointer"; rule 3 says the payee's routing cMIP decides the entry. DubPay reads rule 3 as deciding for the uploader as for any payment to the uploader: this cMIP is asked of the uploader's chain. This is DubPay's reading, labelled so, until the MOR lead answers (stand-in S-R9; part 13, F15).

## 8. What it never does

| Money keeps | How this cMIP leaves it whole |
| --- | --- |
| Money rule 1, which pointer counts, its fork, and the rotation that decides it | R9 reads rule 1 whole; it chooses no pointer of its own |
| Money rule 2, which pot by which key | it reads the vault and its own parameters from the chain key's slot only; the signing key can change only the flow's rails, never a limit, so a thief with the phone cannot widen what lands in the flow, and cannot sign a small invoice to bring a large payment into the flow (R4) (draft 14's reasoning, kept: INFERRED) |
| Money rule 5, the payee accepts its rails | it gives one entry; whether a receipt counts is rule 5's, applied by the verifier (R11) |
| Money rule 9, the rail's proof | it reads no proof and judges none; the amount moved is the rail Module's answer, read as given (R4, R11) |
| Money rule 12, nothing more of the payer | it adds nothing to a receipt; for a refund it reads the payer's own chain and the route the payer's receipt names (R10) |
| Money rule 8, an invoice binds nobody | it reads an invoice's `payee`, `amount` and `for`, never what it `serves`, and never whether anyone owes it |
| Money rule 15, settled or not, Money does no sums | it compares one amount with a limit (R4) and keeps no tally; settled or not settled is never its answer |

It reads nothing above Money: no Terms, no assent, no `serves`, no agreement's words. It moves nothing, holds nothing, signs nothing, and makes no act. It decides no one's obligation: whether anything is owed, or owed back, is never its answer (Money rules 8, 16). It says where a payment lands, never whether it should be made.

## 9. The header lines a client shows for it

By the header, draft 1 (96bd525e), read with draft 15's report, "For the header". TRACED unless marked.

- **The routing declaration itself takes no line.** It sits in the declarations slot, and "Acts of Identity and of Text find no text, and carry no header lines"; the header says: "A vault's limits take no line in this draft (proposal): Money's rewrite gives the grammar for them first." This text is that grammar.
- **On an invoice:** M1 `receiver` (its `payee`), A6 `amount`. Neither names the pot.
- **On a receipt:** A6 `amount`; M1 from `paid` ("header to add", draft 15's companion); M2 `refund route` where present, "`exists, through` and the rail Module's `mspec`; never that a refund will be made".
- **D group (D1, D3, D4):** the header lists the fields where a cMIP's D group is shown; the routing declaration's `routing` is not among them, and draft 15's report does not add it. Where a client shows it: D1 `cmip` the fingerprint, `in routing`; D3 `tasks` `Money 16` (the header's proposal form); D4: none, this cMIP states no fee.

**Lines a person would need that the header lacks** (INFERRED): (a) on a receipt, the pot of `paid`: flow or vault; (b) before paying, the routing answer: the entry, or no entry and on which rails it would land, with the limit and the amount compared that decided it; (c) the routing cMIP a payee declares, as a D group; (d) before paying a refund route, who signed the receipt naming it, and that the bytes do not show the signer paid (R10). Without (b), a payer cannot see why a payment it meant for the flow is asked for the vault. Part 13, F6.

## 10. Stand-ins

Each in its own file under `stand-ins/`, labelled with what it waits for. None is folded into this text. S-R1 to S-R6 are draft 1's files, unchanged, read for draft 2 as they stand (their headers name draft 1); S-R7 to S-R10 are new.

| File | What | Waits for |
| --- | --- | --- |
| `S-R1-declaration-form.md` | what this cMIP declares it needs | Development's declaration form |
| `S-R2-parameter-keys.md` | the keys of `limits` and its pairs; the routing declaration's kind | the encoding (draft 15, open technical parameters) |
| `S-R3-units-a-rail-carries.md` | which units a rail Module carries | Development (a rail Module's specification) or Money |
| `S-R4-chain-as-it-stood.md` | "as the chain stood for that payment", with no clock | the custody cMIP |
| `S-R5-paid-for-a-refund-route.md` | what a receipt's `paid` names for a payment to a refund route | Money (its next draft) |
| `S-R6-agreement-payee.md` | telling an agreement's root from an identity in `payee` by `for` | the MICS's common fields |
| `S-R7-rail-answer-in-vectors.md` | the rail Module's answer to a receipt's proof, given by hand in the vectors | the payment cMIP and its rail Modules |
| `S-R8-vault-order.md` | the order of a vault's entries (R7) | the encoding |
| `S-R9-bare-bake.md` | a bare bake's money routed on its uploader's chain (R12) | the MOR lead (Money rule 2 against rule 3) |
| `S-R10-telling-the-payer.md` | a receipt brought in by the payer, told by its signer (R10) | Money (rule 16) |

This cMIP replaces DubPay's `stand-in: flow or vault by Money's rule 3` (S10, MOR draft PR 456, `reports/dubsar/dubpay/wave-4/A/stand-ins-money.md`), as S10's "On the swap" says: a citing cMIP stops applying rule 3 and reads the routing cMIP the payee declares.

## 11. Vectors

`vectors-draft-2.json`: 40 cases (COUNTED by the checker). Each holds the acts in draft 15's field names, the question, and the expected answer with its words and the rule that decides it. No bytes: keys are the encoding's; ids are test names; units are signet or test units. Checker: `tools/dubpay/wave-5/routing/check-draft-2.mjs`.

**Each case decides its rule.** The checker gives every rule its mutants: the rule removed, or changed into another reading (29 in all, each named in plain words in the checker). It runs each case as this text says, then once under each mutant. A case passes only where its answer is the expected one and at least one mutant of its named rule changes that answer. Every mutant changes the answer of at least one case (COUNTED). Which cases decide which rule (COUNTED):

| Rule | Cases |
| --- | --- |
| R1 | C16 |
| R2 | C12, C13, C34, C35 |
| R3 | C05, C08, C14 |
| R4 | C11, C24, C29, C37 |
| R5 | C02, C07, C28 |
| R6 | C09, C10, C38 |
| R7 | C03, C39 |
| R8 | C04, C06, C20, C27 |
| R9 | C15, C31 |
| R10 | C17, C18, C19, C33 |
| R11 | C22, C23, C30, C40 |
| R12 | C01, C21, C25, C26, C32, C36 |

Two limits of that count: C25 is decided by R12 only in who answers (Money rule 4 against rule 3), never in the entry, since an agreement has no routing declaration; C22 and C23 are decided by R11 only through the rule removed (no rerun), C30 and C40 by R11 changed. Thirteen cases must fail or find no entry (C04, C06, C12, C13, C20, C23, C24, C27, C30, C34, C35, C38, C40). Two carry `reading`, an answer that is DubPay's (C21, C32). Used is not checked: the vectors agreeing with the checker shows the text and the code say the same, not that the routing is right.

## 12. Suite steps

The freeze test suite v38 (MOR branch `claude/freeze-suite-v38-rewrite-n7xipv`, c894ab4c), every step touching where a payment lands. v38 is written on Money draft 14, so each step's Money rule numbers are draft 14's. Carried from draft 1; v38 was not reread for draft 2, and these verdicts stay INFERRED. Pass means: this cMIP, declared with the parameters named, gives the step's answer.

| Step | What it asks | With this cMIP | Result |
| --- | --- | --- | --- |
| Core, Money: "the wallet checks the vault" | a payer reads the vault | R1, R5 to R7 | pass (C02, C03) |
| Core, Money: flow and vault, smallest limit, unit switch to the vault, dead vault rail covered, flow off | per-unit limits | `limits` per unit; R3 smallest; unit not named: 0; two entries on two rails (C04 names the other rail); limit 0 | pass (C04, C05, C07, C08, C14) |
| Core, Money: "a thief changing the flow pointer cannot collect older obligations" | rule 17's walk | not this cMIP's: the custody cMIP's | does not fit |
| Core, Money: good faith; "a payment that ignored the vault is not protected" | rule 29 | R11 gives the entry; protection is the custody cMIP's | half fits |
| Core, Money: undeliverable payment, the inbox message | rules 5, 6 | R8 and Money rule 17 | pass (C06, C27); "kept as an open obligation" is no longer Money's (draft 15: not settled) |
| Core, Money: a refund to the refund rail the claim names | rule 17's refund | R10, per payment | pass in shape (C17, C18, C33); v38's "up to the payer's vault limit ... over every payment" is a sum: fails as written (F3) |
| Core, Money: a receipt counts only on a rail Module the payee's pointer or vault names | rule 4 | R11 | pass (C22, C23, C30) |
| 1.5c: thief's flow in a unit the vault lacks; two vault rails, one dies | rules 3, 29 | the thief's pointer changes no limit, and a small invoice the thief signs cannot lift a large payment into the flow (C29) | pass for routing; the clock half is custody's |
| 2.4e: a service names two Modules for one rail | rule 4 | R6 takes the first in order of preference (C10) | pass |
| 2.4j: on a rail binding neither, the address the pointer or vault gave decides | rule 11 | R11 gives the entry; deciding between receipts is Money rule 11's | fits, not this cMIP's answer |
| 2.6b: a node claims the refund naming its own address | rule 17 | R10: only a payer-brought receipt's route (C19); on a push rail naming no payer, the signer test cannot tell (S-R10, F14) | pass on request rails; open on push rails |
| 3.7r: a vault bypassing the split service | Agreements | not this cMIP's: a split or control cMIP compares pots | does not fit |
| 3.7w: "up to the payer's vault limit for its unit, above it only once it reaches the vault" | rule 17 | R10 (C17, C18) | pass per payment; fails as a sum (F3) |
| 3.7ai: the collective's reserve paid to its vault | Agreements | an agreement has no vault (Money rule 4, C25); a collective's identity with a vault: R7 | does not fit draft 15 (F7) |
| 5.2: flow off for one unit; limits 10,000 and 100,000, 50,000 to the vault; an uncovered unit refused, the inbox told | rules 3, 6 | R3, R5, R8 | pass (C07, C08, C06) |

## 13. Friction and breaking

Each with the rule's number and DubPay's lean. All INFERRED. F1 to F9 are draft 1's, kept; F10 to F16 are what the stranger found that draft 1 lacked (`answers.md`).

*A later commit on Money's pull request (PR 509, 3c32202, "the MOR lead's answers written in the MIR", not the commit `PINS.md` names) rewrites rule 16: "the third does not apply to it, and any bound on it is the routing cMIP's (task 16)" (TRACED at 50dc49b). That would settle F2 and F13 as draft 1 leaned. This text does not follow it until `PINS.md` moves.*

- **F1. Rule 5 asks for one entry; draft 14 let the vault take any payment.** Rule 5's third condition is "the entry ... rule 3 gives". A payment within the limit paid to the vault on a rail the flow also carries is not that entry, and counts for nothing (C40), though the vault is the safer pot. *Lean:* R6's fallback covers only a rail the flow lacks; rule 5 might read "an entry rule 3 admits". For the MOR lead.
- **F2. The refund route is outside task 16's row** (Money rule 16; report, choice 7). Rule 16 says the third condition "applies to it as to any payment", but a refund route is no entry a routing cMIP produces. *Lean:* as the report's lean, the third condition does not apply to it; the bound is this cMIP's (R10).
- **F3. Draft 14's refund bound was a sum** ("over every payment to it", rule 17). Money now "does no sums" (rule 15). *Lean:* per payment (R10); a sum, if wanted, is the refund's agreement's.
- **F4. "Carries" has no field** (Money rule 17): a pointer's rail names a rail Module and an address, no unit. *Lean:* the rail Module's specification states its units (S-R3), for Development.
- **F5. "As the chain stood for that payment"** (Money rule 5) has no clock in Money; draft 14 used rule 29. *Lean:* the custody cMIP's (S-R4).
- **F6. The header is silent on routing** (part 9): no line for the pot paid, the routing answer, or who signed a refund route's receipt. *Lean:* a Money line "lands in" (flow or vault, and the entry), shown before paying and on a receipt.
- **F7. Rule 2 and a routing declared with no vault.** Rule 2: "An identity that declares no vault has one pot, the flow." With this cMIP declared and no vault, a payment above a limit has no entry (C27). *Lean:* the client warns at declaration (Money rule 17's "Before signing", widened to the declaration).
- **F8. Not friction: another honest reading.** Another reader might route by the invoice's `serves`, or let an unnamed unit go to the flow. Both are other cMIPs of task 16, not a clash with a rule; this one keeps draft 14's fail closed.
- **F9. The amount compared** (R4): draft 15's row gives the amount and the invoice; it does not say which is compared. *Lean:* the larger of the two in the unit paid (F10).
- **F10. The row's "the amount" against draft 14's "single payment"** (B1). Draft 14's rule 3 bounded "a single payment"; the companion moves it to this cMIP; the row names both the amount and the invoice. Comparing the invoice's amount alone lets an overpayment through (Money rule 15: "What a receipt moved beyond its invoice's amount answers nothing"). *Lean:* the larger (R4); the row to say so.
- **F11. Two amounts on a receipt** (B2). The receipt's `amount` is "how much was received", written by its signer; rule 9's answer "states the amount the payment moved"; rule 11 says "the amount received is the one the rail Module's answer states" only where two receipts disagree. *Lean:* the answer always (R4, R11); the receipt's row to say the field is the signer's word.
- **F12. A fork decided by a rotation, and payments before it** (B3). Rule 1's rotation decides a fork; rule 5 counts "as the chain stood for that payment". A payment made to the pointer before the fork, before the rotation, is the custody cMIP's (S-R4). *Lean:* R9 follows rule 1 whole for payments after the rotation.
- **F13. A refund route with no routing cMIP** (M2). Rule 16 applies the third condition "as to any payment"; rule 3 gives the flow with none declared; the refund route is not the flow. *Lean:* as F2: the third condition does not apply to a refund route; with no routing cMIP, no bound.
- **F14. "The payer brings in" cannot be told on push rails** (M3). Rule 16 counts a route only in the payer's receipt; rules 11 and 12 let anyone holding a push rail's public proof sign a receipt. *Lean:* the signer who is not the payee (S-R10); on push rails the route is shown and bounded, no more.
- **F15. A bare bake: rule 2's "pointer" against rule 3** (M4). *Lean:* "the uploader's pots", routed by the uploader's routing (S-R9).
- **F16. The row's "one entry" against rule 17's "nowhere to pay"** (W2). *Lean:* the row reads "one entry of the payee's pointer or vault, or none".
