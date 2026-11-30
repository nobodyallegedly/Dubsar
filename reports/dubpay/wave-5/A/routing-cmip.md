# Routing by unit limits, draft 1

Built on Money draft 15 (d0f77ae1) and Agreements draft 26 (6b058a9a), drafts, not a frozen core.

> **WARNING.** In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".
>
> This cMIP is built on a draft (Money draft 15 is under review, not LATEST). Every stand-in it rests on is in `stand-ins/`, labelled with what it waits for. It is a proposal, DubPay's, not a decision.

*DubPay's session W5-A, 30 November 2026. Every sentence not quoted from him is DubPay's. Marks: TRACED (read at source, named), COUNTED (by code that can be rerun), INFERRED (DubPay's reading). Rules of this cMIP are R1 to R12; "Money rule N" is draft 15's. His words on the two pots, as draft 15's companion quotes them ("The header's lines, one by one", 29 November): "Yes, let’s keep the pots, with their two keys. What goes where is decided by the user. So, that part needs to become grammar for the cMIP that will rule it." This text is that grammar, one cMIP of many possible: an owner who wants other routing names another cMIP.*

## In plain words

*Parts 1 and 2 of the wave's form are the title and the warning, above; parts 3 to 13 follow.*

Someone who receives money can keep two pots: an everyday one (the flow), which a phone can change, and a safe one (the vault), which only the identity's chain key can change. This cMIP lets the owner set, once, with the chain key, a size for each unit: payments up to that size may go to the everyday pot; anything larger goes to the safe pot; a unit given no size goes only to the safe pot. A payer's app reads that before paying and finds the one place to pay. If there is no such place, it pays nothing and tells the owner by an ordinary message. It holds no money and moves none. It is draft 14's rule 3, moved out of the core into a cMIP, as he asked.

## 3. The task it plugs into

- **Task:** 16, Routing (Money draft 15, "Tasks handed to cMIPs"). TRACED. Task 16 is the next free number after Development draft 12's table, which ends at 15 (`spec/MIR-development-draft-12.md`, MOR main 7eb7bfa): TRACED; the number itself waits on the codemeister (draft 15's report, "What waits on the codemeister").
- **Socket:** the routing declaration's `routing` field, in the identity's declarations slot, changed only with the chain key (Money rules 2, 3; Identity rule 31). TRACED.
- **Its one question, quoted:** "Which entry does this payment land in?"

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

**What a payer's client must read from bytes alone** (Money rule 3's client conformance): the payee's pointer chain (Money rule 1), its vault and its routing declaration as the chain stands (Money rule 2), the amount and unit it is to pay, the rail Module it pays on, and, where it answers an invoice, that invoice's `payee`, `amount` and `for`. Which units a rail Module carries it reads from the Module's specification (stand-in S-R3). All of these are acts or specifications the payer holds before paying; none is a rail's answer. So the entry is worked out before paying, on request rails and push rails alike. A client that cannot run this cMIP, or holds parameters it cannot parse, says so before paying (Money rule 3; R2).

## 5. Accepts and produces

**Accepts** (draft 15's row): "the routing declaration's parameters, and the bytes the payer sees: the amount, its unit, the rail, the invoice and what it serves". This cMIP reads the invoice's `payee`, `amount` and `for`, and never `serves` (R1).

**Produces** (draft 15's row): "one entry of the payee's pointer or vault; with no cMIP declared, the flow". Here: a rail of the pointer that counts, or an entry of the vault, or no entry (R8).

**What more it needs, named:**

1. *Which units a rail Module carries* (R6): draft 15 says a rail or entry "carries" a unit (Money rule 17) but gives no field for it on a pointer's rail. Stand-in S-R3.
2. *The refund route* (R10): a payment to the refund route a payer's receipt names is no entry of a pointer or vault (draft 15's report, "What needs a choice" 7). This cMIP accepts that receipt and may produce "the refund route" as its answer: beyond the row. A finding (part 13, F2).
3. *The receipt*, for a verifier's question (R11): the row accepts the payer's bytes; a verifier rerunning rule 5's third condition holds a receipt instead, and reads its `rail`, `amount`, `paid` and `answers`.

## 6. What it declares it needs

No clock, no keeper, no fresh address source of its own (the vault entry's rail Module obtains the fresh address: draft 15, "Vault"). It needs to read: the payee's chain (pointer, vault, routing declaration), and the rail Module specifications its pointer and vault name. In `stand-ins/S-R1-declaration-form.md`, labelled "stand-in: declaration form, waits for Development".

## 7. The rules

Each answer is in draft 15's words: **valid** (the bytes and the rules agree), **shown** (held and read, no further answer), **as shown** (resting on the acts the verifier holds), **fork**. Every answer names this cMIP. No rail answers under it: the rail's four words are the payment cMIP's (Money rule 9).

**R1. What it reads.** It MUST read only: the parameters; the payee's pointer that counts (Money rule 1), vault and routing declaration as the chain stands for that payment (Money rules 2, 5; stand-in S-R4); the amount and its unit; the rail Module paid on; where the payment answers an invoice, that invoice's `payee`, `amount` and `for`; for a refund, the receipt naming the refund route (R10); for a verifier, the receipt checked (R11); which units a rail Module carries (S-R3). Its answer rests on which of these acts are held: every answer that names an entry or none is **valid, as shown**.

**R2. The grammar.** Parameters with any field but `limits`, without `limits`, or with a pair that is not a unit and a whole number not below 0, are not this cMIP's grammar: the answer is **shown**, no entry. A payer's client MUST NOT pay then, and MUST say before paying that it cannot run the routing the payee declared (Money rule 3).

**R3. A unit's limit.** A unit's limit is the smallest `limit` of the pairs naming it. A unit no pair names has limit 0.

**R4. The amount compared.** Where the payment answers an invoice, the amount compared is that invoice's `amount`, in its unit; otherwise the amount paid. *An invoice is settled only by one receipt that meets its whole amount (Money rule 15): a payer cannot split a large invoice into payments under the limit, since two receipts never add up.*

**R5. Which pot.** Where the unit's limit is above 0 and the amount is no larger than it, the payment lands in the flow (R6). Otherwise it lands in the vault (R7).

**R6. Which entry of the flow.** The first rail of the pointer that counts, in its order of preference, whose rail Module is the one paid on and which carries the unit. Where there is none, the vault entry R7 gives: a payment within the limit MAY land in the vault.

**R7. Which entry of the vault.** The first entry of the vault, in its order, whose unit is the payment's and whose rail Module is the one paid on.

**R8. Fail closed.** Where R5 to R7 (or R10) give no entry, the answer is **valid, as shown**: no entry, on this rail. It MUST NOT be the flow. The answer names the rail Modules on which this payment would land, in pointer then vault order; where it names none, there is nowhere to pay. A payer's wallet that finds nowhere to pay SHOULD send the payee the ordinary message of Money rule 17 ("what it tried to pay, in which unit, and why it could not"); that message is a text act, no Money act, and this cMIP makes no act. An invoice that cannot be paid stays not settled (Money rule 17).

**R9. A forked pointer.** Where the pointer chain forks, the flow is the last pointer before the fork (Money rule 1); the answer carries **fork** beside valid, as shown, so the client shows it.

**R10. The refund route.** For a payment to the refund route a receipt names (Money rule 16), the chain read is the payer's, the one the refund goes to:

- where that receipt was brought in by the payer, and the payment is on the refund route's rail Module, and the unit's limit (R3) is above 0 and the amount no larger than it: the answer is the refund route;
- above the limit, the payer's vault entry (R7) on the rail paid; none, R8;
- where the receipt was brought in by the payee, its refund route counts for nothing (Money rule 16): the payment is answered as any payment to that identity (R5 to R8).

Where the payer declares no routing cMIP, this cMIP is not asked: the refund route counts by Money rule 16. The bound is per payment: Money does no sums, and this cMIP keeps no tally (part 13, F3).

**R11. Rule 5's third condition.** A verifier asks it of a receipt: rerun R1 to R10 with the receipt's `rail`, the amount R4 gives (the invoice it `answers`, else the receipt's `amount`, which is the rail Module's answer: Money rules 9, 11), and the chain as it stood for that payment. The receipt meets the condition only where the answer is the entry its `paid` names. Otherwise it "counts for nothing, whatever its rail's proof shows" (Money rule 5): Money's answer, not this cMIP's.

**R12. Who is asked.** This cMIP answers only for a payee whose chain declares it. Where the invoice is made for an agreement (it carries `for`), the payee is the agreement, which has "no vault and no routing declaration" (Money rule 4): this cMIP is not asked, and the flow is the agreement's pointer (Money rule 3). Where the payee declares no routing, the flow (Money rule 3). Where the declaration names another cMIP, this one is not asked: the answer is **shown**, no entry from this cMIP. Money sent to a bare bake goes to its uploader's pointer (Money rule 2), so this cMIP is asked of the uploader's chain.

## 8. What it never does

| Money keeps | How this cMIP leaves it whole |
| --- | --- |
| Money rule 1, which pointer counts, and its fork | R9 reads rule 1; it chooses no pointer of its own |
| Money rule 2, which pot by which key | it reads the vault and its own parameters from the chain key's slot only; the signing key can change only the flow's rails, never a limit, so a thief with the phone cannot widen what lands in the flow (draft 14's reasoning, kept: INFERRED) |
| Money rule 5, the payee accepts its rails | it gives one entry; whether a receipt counts is rule 5's, applied by the verifier (R11) |
| Money rule 9, the rail's proof | it reads no proof; the amount moved is the rail Module's answer |
| Money rule 12, nothing more of the payer | it reads no payer; the refund route is the payer's own act (R10) |
| Money rule 8, an invoice binds nobody | it reads an invoice and what it `serves` only to give an entry; it never says whether anyone owes it |
| Money rule 15, settled or not, Money does no sums | it compares one amount with a limit (R4) and keeps no tally; settled or not settled is never its answer |

It reads nothing above Money: no Terms, no assent, no `serves`, no agreement's words. It moves nothing, holds nothing, signs nothing, and makes no act. It decides no one's obligation: whether anything is owed, or owed back, is never its answer (Money rules 8, 16). It says where a payment lands, never whether it should be made.

## 9. The header lines a client shows for it

By the header, draft 1 (96bd525e), read with draft 15's report, "For the header". TRACED unless marked.

- **The routing declaration itself takes no line.** It sits in the declarations slot, and "Acts of Identity and of Text find no text, and carry no header lines"; the header says: "A vault's limits take no line in this draft (proposal): Money's rewrite gives the grammar for them first." This text is that grammar.
- **On an invoice:** M1 `receiver` (its `payee`), A6 `amount`. Neither names the pot.
- **On a receipt:** A6 `amount`; M1 from `paid` ("header to add", draft 15's companion); M2 `refund route` where present, "`exists, through` and the rail Module's `mspec`; never that a refund will be made".
- **D group (D1, D3, D4):** the header lists the fields where a cMIP's D group is shown; the routing declaration's `routing` is not among them, and draft 15's report does not add it. Where a client shows it: D1 `cmip` the fingerprint, `in routing`; D3 `tasks` `Money 16` (the header's proposal form); D4: none, this cMIP states no fee.

**Lines a person would need that the header lacks** (INFERRED): (a) on a receipt, the pot of `paid`: flow or vault; (b) before paying, the routing answer: the entry, or no entry and on which rails it would land, with the limit that decided it; (c) the routing cMIP a payee declares, as a D group. Without (b), a payer cannot see why a payment it meant for the flow is asked for the vault. Part 13, F6.

## 10. Stand-ins

Each in its own file under `stand-ins/`, labelled with what it waits for. None is folded into this text.

| File | What | Waits for |
| --- | --- | --- |
| `S-R1-declaration-form.md` | what this cMIP declares it needs | Development's declaration form |
| `S-R2-parameter-keys.md` | the keys of `limits` and its pairs; the routing declaration's kind | the encoding (draft 15, open technical parameters) |
| `S-R3-units-a-rail-carries.md` | which units a rail Module carries | Development (a rail Module's specification) or Money |
| `S-R4-chain-as-it-stood.md` | "as the chain stood for that payment", with no clock | the custody cMIP |
| `S-R5-paid-for-a-refund-route.md` | what a receipt's `paid` names for a payment to a refund route | Money (its next draft) |
| `S-R6-agreement-payee.md` | telling an agreement's root from an identity in `payee` by `for` | the MICS's common fields |

This cMIP replaces DubPay's `stand-in: flow or vault by Money's rule 3` (S10, MOR draft PR 456, `reports/dubsar/dubpay/wave-4/A/stand-ins-money.md`), as S10's "On the swap" says: a citing cMIP stops applying rule 3 and reads the routing cMIP the payee declares.

## 11. Vectors

`vectors.json`: 28 cases (COUNTED by the checker). Each holds the acts in draft 15's field names, the question, and the expected answer with its words and the rule. No bytes: keys are the encoding's; ids are test names; units are signet or test units. Every rule R1 to R12 has a case; every answer word (valid, as shown, shown, fork) has a case; eight are cases that must fail (C04, C06, C12, C13, C20, C23, C24, C27). Checker: `tools/dubpay/wave-5/routing/check.mjs`. Used is not checked: the vectors agreeing with the checker shows the text and the code say the same, not that the routing is right.

## 12. Suite steps

The freeze test suite v38 (MOR branch `claude/freeze-suite-v38-rewrite-n7xipv`, c894ab4c), every step touching where a payment lands. v38 is written on Money draft 14, so each step's Money rule numbers are draft 14's. Pass means: this cMIP, declared with the parameters named, gives the step's answer; INFERRED unless a case is named.

| Step | What it asks | With this cMIP | Result |
| --- | --- | --- | --- |
| Core, Money: "the wallet checks the vault" | a payer reads the vault | R1, R5 to R7 | pass (C02, C03) |
| Core, Money: flow and vault, smallest limit, unit switch to the vault, dead vault rail covered, flow off | per-unit limits | `limits` per unit; R3 smallest; unit not named: 0; two entries on two rails (C04 names the other rail); limit 0 | pass (C03, C04, C05, C07, C08) |
| Core, Money: "a thief changing the flow pointer cannot collect older obligations" | rule 17's walk | not this cMIP's: the custody cMIP's | does not fit |
| Core, Money: good faith; "a payment that ignored the vault is not protected" | rule 29 | R11 gives the entry; protection is the custody cMIP's | half fits: the entry, yes; good faith, no |
| Core, Money: undeliverable payment, the inbox message | rule 5, 6 | R8 and Money rule 17 | pass (C06, C27); "kept as an open obligation" is no longer Money's (draft 15: not settled) |
| Core, Money: a refund to the refund rail the claim names | rule 17's refund | R10, per payment | pass in shape (C17, C18); v38's "up to the payer's vault limit ... over every payment" is a sum: fails as written (F3) |
| Core, Money: a receipt counts only on a rail Module the payee's pointer or vault names | rule 4 | R11 | pass (C22, C23) |
| 1.5c: thief's flow in a unit the vault lacks; two vault rails, one dies | rules 3, 29 | the thief's pointer changes no limit: a unit not named goes to the vault, none there: no entry (C06's shape); other rail named (C04) | pass for routing; the clock half is custody's |
| 2.4e: a service names two Modules for one rail | rule 4 | R6 takes the first in order of preference (C10) | pass |
| 2.4j: on a rail binding neither, the address the pointer or vault gave decides | rule 11 | R11 gives the entry; deciding between receipts is Money rule 11's | fits, not this cMIP's answer |
| 2.6b: a node claims the refund naming its own address | rule 17 | R10: only a payer-brought receipt's route (C19) | pass |
| 3.7r: a vault bypassing the split service | Agreements | not this cMIP's: a split or control cMIP compares pots | does not fit |
| 3.7w: "up to the payer's vault limit for its unit, above it only once it reaches the vault" | rule 17 | R10 (C17, C18) | pass per payment; fails as a sum (F3) |
| 3.7ai: the collective's reserve paid to its vault | Agreements | an agreement has no vault (Money rule 4, C25); a collective's identity with a vault: R7 | does not fit draft 15 (F7) |
| 5.2: flow off for one unit; limits 10,000 and 100,000, 50,000 to the vault; an uncovered unit refused, the inbox told | rules 3, 6 | R3, R8 | pass (C07, C08, C06) |

## 13. Friction and breaking

Each with the rule's number and DubPay's lean. All INFERRED.

- **F1. Rule 5 asks for one entry; draft 14 let the vault take any payment.** Rule 5's third condition is "the entry ... rule 3 gives". If a routing cMIP gave only the flow below the limit, a payer paying the vault below it would count for nothing, though the vault is the safer pot. *Lean:* R6's fallback (a payment within the limit on a rail only the vault carries lands in the vault); another honest reader might answer two entries, and rule 5 would need "an entry". For the MOR lead.
- **F2. The refund route is outside task 16's row** (Money rule 16; report, choice 7). Rule 16 says the third condition "applies to it as to any payment", but a refund route is no entry a routing cMIP produces. *Lean:* as the report's lean, the third condition does not apply to it; the bound is this cMIP's (R10); rule 16 and the row should say so.
- **F3. Draft 14's refund bound was a sum** ("over every payment to it", rule 17). Money now "does no sums" (rule 15), and draft 15's routing reads the bytes the payer sees, not a tally. *Lean:* per payment (R10); a sum, if wanted, is the refund's agreement's.
- **F4. "Carries" has no field** (Money rule 17): a pointer's rail names a rail Module and an address, no unit. *Lean:* the rail Module's specification states its units (S-R3), for Development.
- **F5. "As the chain stood for that payment"** (Money rule 5) has no clock in Money; draft 14 used rule 29. *Lean:* the custody cMIP's (S-R4); this cMIP takes the chain state as given.
- **F6. The header is silent on routing** (part 9): no line for the pot paid or the routing answer. *Lean:* a Money line "lands in" (flow or vault, and the entry), shown before paying and on a receipt.
- **F7. Rule 2 and a routing declared with no vault.** Rule 2: "An identity that declares no vault has one pot, the flow." With this cMIP declared and no vault, a payment above a limit has no entry (C27). Not a conflict (rule 3 decides), but a reader of rule 2 alone may expect the flow. *Lean:* the client warns at declaration (Money rule 17's "Before signing", widened to the declaration).
- **F8. Another honest reader** might route by the invoice's `serves` (a Terms' payments to the vault), or let an unnamed unit go to the flow. Both are other cMIPs of task 16; this one keeps draft 14's fail closed.
- **F9. The amount compared** (R4): draft 15's row gives the amount and the invoice; it does not say which is compared. *Lean:* the invoice's, so rule 15's one-receipt settling closes the splitting door.
