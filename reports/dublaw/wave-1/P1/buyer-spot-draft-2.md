# The buyer's spot, draft 2; the payer's spot of an order

*Part 1, the title; part 2, the warning, below; parts 3 to 13 as `docs/dubs/cmip-form.md` numbers them, and part 7a, after part 7, on a buyer named as a signer.*

*Built on the MIR's rewrite (`docs/mir/next/MIR.md` in MOR's repository, at MOR main `dcde58a7`, pull request 836, sha256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, 1,946 lines, computed and checked by this session on 2 January 2027), a draft, not a frozen core; and on one later line, task 18's row at MOR `21b5e29a`, where the invoice's field for the payer reads `payer`. The rewrite is one document: its frame, its Agreements part (rules 5.x.y; tasks 11, 18 to 24), its Money part (rules 1 to 17) and its Development part are cited by rule, section or field. A rule number with no name before it is Agreements'. Nothing in MOR's repository was changed.*

*DubLaw, wave 1, session P1, 2 January 2027. Author: Nobody, allegedly. CC BY 4.0. A proposal: nothing in it is chosen. **Draft 2 replaces draft 1** (`reports/dublaw/wave-4/E/buyer-spot-draft-1.md`, on Agreements draft 26, left where it is): it keeps draft 1's rule ids and its 46 cases, and moves them onto the rewrite. What moved, and why, is in `report.md`; every stand-in is in `stand-ins.md`. Marks: TRACED (to a rule of the rewrite, quoted short), COUNTED (by the checker, rerunnable), INFERRED (a choice, DubLaw's or this session's, to check).*

> **Warning. Agreements is not to be used bare.** The rewrite's own first line of its Agreements part: "**Agreements is not to be used bare.** What an agreement does is always a cMIP's answer."
>
> His words (MOR's `docs/decisions.md`): "This version of agreements is not to be used bare. Big warning needs to be placed on it." and "If agreements it’s always a cMIP"
>
> The wish (Nobody, allegedly, 10 December 2026): "We’re working towards a final draft."
>
> This cMIP is a draft, built on a draft, and two openings in it are known and not closed (part 13, N1 and N2). Do not sell, pay or convert anything of value under it.

**In plain words.** Someone writes Terms and leaves one place in them open: for whoever buys, or for whoever pays an order. This text says how that place, the spot, is taken. Whoever takes it signs one act, an assent, which agrees to the Terms and names the place. Where the Terms carry a price, the payment comes first: the seller's invoice names the Terms and names who is to pay, the buyer pays it, and the assent then names the receipt. No payment, no place. The one who takes the place may be a person or, where the Terms allow it, an agreement. From then on the holder has what those Terms give, and nothing anyone else does later takes it away; the holder has no say in how the agreement ends, and cannot take the assent back. The place may be for one or for many. It may close on a date or at a number, both read from the outside record the Terms name and from nobody's clock, and it closes when the agreement ends.

**Two things are not right yet** (part 13). As the rules stand, a buyer can write the invoice herself, pay herself, and take the place with the seller paid nothing (N1). And the buyer's contest, as it is written, does not see a payment made in this order, so a buyer who paid would be told she may not contest (N2). Each has a mend of one sentence, tried in a scratch copy, and each is DubLaw's to decide.

## 3. The task it plugs into

- **Task:** 22, Spot (Agreements, §5). **Socket:** "the socket of each role in `parties`", in Terms. One role, one socket: Terms with two roles have two, each asked apart. TRACED.
- **Its one question** (the row, quoted): "Who fills this spot, by which proof, and on whose word; and does it still take new identities?"
- **One text, two uses.** In a purchase the holder is the buyer; in an order, the payer (DubPay's conversion, its stand-in `S-C3-payer-spot.md`). No rule differs between them. INFERRED.
- **One cMIP, one task, one socket.** What a holder is owed or owes, and whether a payment meets the price as an obligation, is the body's (task 18).
- **Its specification act** (Development, §3) is not yet published (`stand-ins.md`, section 1). It will be a cMIP, kind 0; field 2, tasks, `[22]`; field 9, this text. It carries no field 14: what this cMIP needs turns on its parameters, and "A need that depends on the socket's parameters is not in field 14; whether the act supplies it is read where the socket is (Agreements, 5.9.4)". Part 6 says what it needs.

## 4. Parameters

The socket is `[this cMIP's fingerprint, params]`, `params` a closed map, and "its parameters are read by that cMIP alone" (5.11.1).

| Parameter | Type | Meaning |
|---|---|---|
| `holds` | the word `one` or `many` | whether the spot holds one filling or many. `one` is read as a `count` of 1 |
| `count` | a whole number, 1 or more; optional, only with `many` | the most fillings the spot takes |
| `until` | a point of the record the Terms name in `anchoring`, in the form that record's Module gives its points; optional | the last point at which an assent is in time. A point, never a span |
| `admits` | the word `signers`, `agreements` or `both`; optional | who may fill the spot: an identity by its own signature, an agreement by its root, or either. Absent, `signers`, "by this cMIP's default". New in draft 2; INFERRED, from this session's prompt (N4) |

Any other key, any other word, and `params` left `null`: "Terms whose socket carries parameters the cMIP named does not take are invalid" (5.9.4). TRACED.

No parameter names the price: it is the Terms' own `amount` (5.10.2), held once. No parameter narrows what a holder gets: a filling "has exactly what the Terms its proof names give it" (5.11.5).

## 5. Accepts and produces

**Accepts** (the row, TRACED): "the role, by its socket's parameters, as the Terms its proof names state it (rule 5.11.2); the assents whose `role` names it, and the other acts of a would-be holder; the answers of the ending condition and of the completion".

**Needs more, which the row does not list** (INFERRED; N10): Money's answers on a receipt and its invoice; the points of the record and its reach (task 11); for a payment with no invoice, what the words allow (task 18); for an act made for an agreement, its power's answer (task 20). Each is an input, named by the cMIP that gives it. This cMIP computes none of them.

**Produces** (the row, TRACED): "each filling: the signer, or the agreement by its root, that fills it, its proof (the acts it rests on, an act of its holder's own among them), and the Terms that proof names (rule 5.11.5); or none; whether the spot holds one filling or many; whether it admits an agreement; whether it still takes new identities, and why".

**The proof** is the assent, which is the "act of its holder's own" that 5.11.2 asks for (TRACED), and, where the Terms carry a price, the receipt its `settlement` names. On whose word: the holder's own signature and, for the payment, the rail Module's. No seller and no third party confirms a filling.

**Its words.** Of a holder's proof: **valid**, **not valid**, **not shown**, **unchecked**. Of what is worked out from the acts held, whether the spot still takes and what it holds: **shown** (the frame, §5; `docs/dubs/common.md`, "Answer words"). **Fork** and **invalid** are the core's, given beneath. Agreements' §7 lists "a filling as shown" under shown: the filling is what is shown, and its proof is what is valid. A filling is given *as shown*, because it rests on an absence (no ending, no fork, no earlier filling among the acts held), and *as anchored* in its place where the Terms name a record.

## 6. What it declares it needs

- **A record**, where `until` or `count` is set, or `holds` is `one`. Which assent is in time, and which came first, can be read from nothing else: "a verifier MUST NOT order two acts by a keeper's word, by the position of either in its signer's sequence, or by any record the Terms do not name" (5.8.3). Terms that set one of these and name no record in `anchoring` are **invalid**, "naming the need and the cMIP" (5.9.4). TRACED. *Cost:* an order that holds one payer must name a record, even where it has no deadline.
- **No keeper, and no part of the words.** Where the Terms name keepers, they are the verifier's, beneath.

## 7. The rules a verifier applies under it

**Beneath** (the core's, applied first, not this cMIP's; TRACED).
*Of the Terms:* the spot's cMIP not named by fingerprint, **invalid** (5.1.1); this cMIP not implemented, **unchecked** (5.11.1); this cMIP held, and its specification act declaring no task 22, **invalid** (Development, rule 8); the record's Module giving no answer, **unchecked** (5.9.5); the Terms not yet anchored to the record they name, **not shown**, as anchored (5.9.5); a keeper that cannot be reached, where the Terms name no record, **unchecked** (5.11.4, 5.9.2).
*Of the assent:* its Terms not held, **unchecked** (5.1.4); a `role` that names no position, or no role, **invalid** (5.11.2); a `previous` that is not its signer's, or not within the agreement, **invalid** (5.6.1); a `for` that names an identity, **not valid** (the frame, §4); a `settlement` that names a held act that is no receipt, **not valid** (5.10.1); not yet anchored to the record the Terms name, **not shown**, as anchored (5.9.5); a tip of a fork of its signer's line, **fork** until it is resolved (5.6.2), which two acts anchored to the Terms' record never are (5.7.2), and a tip a resolve set aside, **not shown** (5.7.4: it "changes nothing, and is shown so").

**How the faults weigh** (INFERRED). An assent is read against every rule below, and the most certain fault decides: one fault that stands whatever else comes, **not valid**; else one thing not held or not implemented, **unchecked**; else one thing the acts held do not establish, **not shown**. Of a holder's several assents one that passes is enough; where none passes, the answer is that of the one most open, in the order unchecked, fork, not shown, not valid, invalid.

Every answer names this cMIP by its fingerprint. One that rests on an empty `completion` or `condition` says "by default", naming 5.3.1 or 5.4.2(e); one that rests on `admits` left out says "by this cMIP's default" (the frame, §5).

- **BS-1** (MUST) **Which spot.** The one the assent names: "An assent that fills a spot names the role's position in `role`" (5.11.2). By it two roles of one Terms under this cMIP are told apart. An assent that names no role fills none. TRACED.

- **BS-2** (MUST) **The holder's own act.** The proof holds an assent to T, the Terms, of the holder's own.
  - *A signer's* is its own Statement, with no `for`.
  - *An agreement's* is an act whose `for` names the agreement's root and which counts in its name: "an act carrying `for` naming x counts in x's name where a power of x's own Terms, of the act's sort, answers valid (rule 5.5.1)" (5.12.2). The sort is `assent`; who may act under that power is its cMIP's answer (task 20). Where the agreement's Terms give no such power it signs "by every one of its signers" (5.12.2), and the proof lists each of their acts. The holder is the agreement, by its root, never the one who signed for it. Where no power answers valid, **not valid**; where the agreement's Terms are not held, or the power's cMIP is not implemented, **unchecked**; until every signer's act is held, or while the agreement's own Terms are not complete, **not shown** (5.12.2, 5.5.1(b)). TRACED.
  - An assent of a holder that `admits` leaves out is **not valid**. INFERRED.
  - None held: **not shown**, as shown. An absence is never not valid.

- **BS-3** (MUST) **The payment.** Where T carry `amount`, the assent's `settlement` names one receipt, the payment in (5.10.1), and all four hold:
  1. *It counts under Money*: its proof holds, it was paid to an entry of the payee its invoice names, and its purpose is shown (Money, rules 9, 5 and 11, as the payment cMIP's draft 1 reads them).
  2. *It pays for these Terms*: it `answers` an invoice whose `serves` names T, or an act within T (Money, rule 13: "through that invoice the act it serves and, where that act is made within Terms, those Terms"); and that invoice is signed by its payee (rule 7), or is made for the agreement its `payee` names (rule 4) and counts in that agreement's name (5.5.1(b), 5.12.2).
  3. *The payer is the holder*: the invoice names in `payer` the assent's signer, or the agreement the assent is made for (Money, rule 12; task 18's row at `21b5e29a`).
  4. *It moved the price*: at least T's `amount` (5.10.2), in its unit. One receipt, no sum: "This part adds nothing up", and "An amount in one unit meets no amount in another" (Money, rule 15). The invoice's own amount is not asked.

  TRACED, but for one reading, INFERRED: "the payee" of rule 5 is the one the invoice names, "whoever is to be paid" (Money, §2), as DubPay's conversion reads it too (C7). So a buyer who answers the seller's invoice by paying herself has not paid it. Where T carry no `amount`, no payment is asked.

  **Not valid:** no receipt named; a receipt that is not valid to Money, by its proof, its entry or its form; a payment that went to anyone but the payee its invoice names; an invoice that serves something else, or nothing; another payer, or none named; less than the price, or another unit. **Unchecked:** the receipt, the invoice or the act it serves not held; the Module's word pending or unknown; the Terms, or the power's cMIP, of an agreement the invoice is made for not held. **Not shown**, as shown: under rule 5, no order against a later pointer; under rule 11, the purpose; and a receipt that answers an invoice invalid by rule 4 or rule 7, or one that does not count in its agreement's name.

  *Why that last is not shown, and never not valid.* By the buyer's contest's BC-11 such a receipt "shows no purpose, so met is not shown from it", on task 18's row: "where Money answers the purpose not shown, met is not shown from that receipt". The fault is the invoice's, and nothing held says she did not pay. (Its BC-4 answers not valid of the same receipt, but of another question: whether the contest names what it contests.) INFERRED. *Cost:* a buyer who paid on an invoice the seller made wrongly fills no spot until she pays and names a good one, so her client checks rules 4 and 7 before she pays.

  *No invoice end is read*: the body "MAY answer met from a valid receipt that meets the amount, with no invoice end" (5.10.2), and this cMIP reads the payment the same way, so that no payee undoes it by closing the invoice. *Cost:* a filling may stand while Money answers the invoice not settled.

  *A payment with no invoice* counts only where the Terms' words allow one, as the body's cMIP answers, naming the payee. The receipt then carries `text` (Money, §3) and was paid to that payee's own pointer; it "has no payer in MOR" (Money, rule 12), and her own assent is all that ties it to her. INFERRED. *Cost:* "anyone holding a push rail's public proof can bring it in as a receipt" (rule 12), so two may claim one payment.

  *One payment, one count* (Money, rule 11). One payment is the proof of one filling. Named by one holder for two spots, it counts for the first, and for the later the assent is **not valid**; named by two holders, **not shown** for each, naming the other. INFERRED (N8).

  *Whose invoice it was is named and not checked*: the answer gives the payee, with Money's own comparison (Money, §8), and no rule here refuses the invoice of a stranger to the Terms (N1).

- **BS-4** (MUST) **The Terms are complete** (task 19; empty, 5.3.1's default). Where they are not shown complete, every question here is **not shown**, naming the assents lacking (5.3.1); where that is unchecked, **unchecked**. An assent that carries `role` is a filling's, and is not its signer's assent as a party: "filling it counts in no other party's name" (5.11.3), the guard on `role` the endings' texts place. TRACED; the guard INFERRED.

- **BS-5** (MUST) **The ending.** "a dissolved agreement's spots take none (rule 5.4.4)" (5.11.2). An assent after the dissolution is **not valid**; one before it stands (BS-11). Where the dissolution stands is 5.4.3's; after or before it is read from the record where the Terms name one, and otherwise from knots (5.8.4). "A filling with no order shown against the acts that would dissolve the agreement is read as a filling, as shown" (5.11.2): **valid**, the acts named beside. TRACED. Where the ending condition is unchecked and the assent is after the acts that would meet it, **unchecked**. An assent after the ending condition is met is **not valid** too, though an obligation still keeps the agreement from being dissolved (5.4.3), as in draft 1: INFERRED (N6).

- **BS-6** (MUST) **The date.** Where `until` is set, the point the assent counts from, "the later of its own anchoring and theirs" (5.9.5), is not after `until`, by the Module's comparison (the anchoring cMIP's draft 1, rules 15 and 16). After it, **not valid**, as anchored. TRACED. *Cost:* the payment's own time is not read: "A payment takes its place in the order of the agreement's acts through the Statement that names its receipt, and through nothing the receipt itself carries" (5.10.1). Who pays in time and anchors the assent late is late (N5).

- **BS-7** (MUST) **The count.** Where `count` is set, or `holds` is `one`, the holders with a proof that meets BS-1 to BS-6 are ordered by the points their assents count from, and at one point as the Module orders them, or else by knots (the anchoring cMIP, rule 19). Fewer than `count` before this one: it fills the spot. `count` or more: **not valid**, as anchored. Tied at the edge with nothing to order them: **not shown**, as anchored, for each. Turning on an earlier or tied proof that is unchecked: **unchecked**. An assent that fails BS-3 holds no place, so nobody keeps a priced spot by an assent alone. TRACED to the row ("whether the spot holds one filling or many") and, for the order, to the anchoring cMIP; the tie, INFERRED.
  - *One holder, one filling.* A holder's second proof is the same filling and takes one place, that of its first. The filling rests on the proof that a later act of the holder's own within the agreement names in `relies_on`, as a contest does; where none does, on the first anchored, or, where the Terms name no record, the first in the holder's line. INFERRED, from this session's prompt (the contests' third touch) and, for the place, this session (N9).

- **BS-8** (MUST) **The class.** `known party` where T name the holder in `parties`, as a signer or as an agreement; otherwise `unknown party`. "an identity that signed as a party is a known party, bound as the known parties are, whatever the words call it, and is counted once as such where it also fills a spot" (5.3.2). The filling's assent is not that party's signature toward the ending either: the signers there are "never a filling" (5.4.4). TRACED.

- **BS-9** (MUST) **Whether the spot still takes new identities**: **shown**, with the reason. It takes none once the ending condition is met, once `count` holders stand, or once the record's reach, "the latest point the Module has read" (the anchoring cMIP, rule 15), is after `until`; until then it takes, as shown or as anchored. With `until` set and no reach given, **not shown**, naming the Module. Where the ending, or a proof on which the count turns, is unchecked, **unchecked**. TRACED to the row; the words INFERRED.

- **BS-10** (MUST) **What she relied on.** A filling whose assent relied on an act of a branch its signer later set aside stands, with the qualifier relied on, set aside, "naming the party and its act; it is not disputed" (5.7.6). TRACED. Where that fork is not yet resolved the filling stands too, the fork named beside it: "no fork reaches a filling's standing" (5.11.4), read over 5.7.1. INFERRED.

- **BS-11** (MUST NOT) **Nothing later changes a filling.** No later agreement, closing pointer, ending, power or fork is read as changing one (5.11.4). TRACED.
  - *Nor an act of the holder's own.* "An assent is never taken back by its signer" (5.3.2). The core leaves a holder's way out to this cMIP: a holder "leaves only as the spot's cMIP allows" (5.11.3). This one allows none. What walking back gives a buyer is for her Terms' words, and her place stays counted. INFERRED (N11).
  - *Nor a payee who disowns the pointer she paid.* Money then "neither counts the receipt toward anything nor answers not valid for the disowning", and leaves what rests on it to Agreements (rule 5). This cMIP does not read that as a fault under BS-3: the filling stands, and the payment is named disputed beside it, with both names and neither at fault (5.7.7). INFERRED, and against the letter of 5.7.7 (N3).

- **BS-12** (MUST; draft 1 said SHOULD) **What is named with a filling**: its holder, its class, its proof by act id, and "the Terms its proof names, and each such later act" (5.11.5), a later act being an assent the holder signs in their own name to Terms that name T or an act of the proof (the reading of "such", INFERRED). With a price, the payee, Money's comparison and the payer. Asked of the spot as a whole: what it holds, whom it admits, and every holder. TRACED.

**A contest** (5.13.1; beneath). A holder has standing where the filling counts and none of the holder's own obligations is answered not met, until the tie ends (5.11.5). The two contests read it so in their BC-2 and KC-2, cited and not restated. What the buyer's contest then does with this spot's payment is N2.

## 7a. A buyer named as a signer is a partner

Terms that name the buyer in `parties` as a **signer** give her no spot: she is a known party. TRACED.

| | Through this spot | Named as a signer |
|---|---|---|
| What binds her | the Terms her proof names (5.11.3), and nothing later (5.11.4) | what she signed, its ending condition among it (5.11.3) |
| Her say in the ending | none: "The holder has no say in the dissolution" (5.11.4) | by default, her act is needed (5.4.2(e)); under a named condition, as it says |
| What an ending takes from her | nothing (5.11.4) | what the condition and the words say |
| A power over her | none (5.11.4) | any the Terms carry, "given by their known parties" (5.5.2) |
| Her way out | none under this cMIP (BS-11) | only as the ending condition allows (5.3.2) |
| Her contest | counts, by the rule above | counts, as a known party's (5.13.1) |

**What a client says before she signs** (DubLaw's words, INFERRED; the payment's two sentences and the record are new):

- *Before an assent that fills this spot:* "You are taking part through a spot. You are bound by these Terms only, and nothing anyone does later reaches what you get. You cannot take this assent back, and you have no say in how this agreement ends. What you get lasts as these Terms' words say. This spot [takes one / takes N / closes at point D of the record these Terms name]. [Where there is a price:] Before you pay, check that the invoice names these Terms, names you as the payer, and names as its payee someone these Terms name. Your place begins with this assent, naming your receipt [and anchored], not with the payment."
- *Before an assent to Terms that name her as a signer:* "You are signing as a party: a partner. You are bound as every party is, by what you sign, its ending condition included [the A3 line]. The protection of those who take part through a spot does not stand for you. Under this ending condition, an ending you do not sign can end what you have."

## 8. What it never does

The frame's §6, "**What no cMIP may break**", and how this one leaves each whole, but for one:

- **The shape of an act and the act id; one signer and its signature:** it defines no act, no type and no kind; it counts only an assent of the holder's own, or one that counts in an agreement's name by that agreement's own Terms; it counts a filling in no one else's name.
- **Held, or not held:** what is not held is unchecked, never a fault of the holder's.
- **Knots and forks:** it reads T by `terms`, the spot by `role`, the payment by `settlement`, `answers` and `serves`, and order by knots or the record. A fork is the core's answer, and it never chooses a tip.
- **The closed list of answers and their grounds:** it adds no word, and every answer names its rule.
- **Only the tasks it declares:** 22 and no other.
- **"a record of status or of money counts only with something the one it benefits could not have produced alone": not left whole, for a priced spot, as the rules stand** (N1). For a spot with no price, that something is the seller's own Terms, which offer the place to whoever takes it.
- **A protection over a party:** a spot that closes, closes to newcomers, and every filling already made stands (BS-11).
- **A dispute:** named beside the filling, with both names, and never settled here (BS-11).
- **The direction between the layers:** it takes Money's answers and gives Money none.

## 9. The header lines a client shows

By Agreements' §8, Money's §8 and Development's §8 (TRACED). No verifier reads a header, and no answer of this cMIP is ever written in one.

- **On the Terms:** A1, `spot, under` and this cMIP's `mspec`, at the role's position; A3, `ending`; A4, `anchoring`; A6, `amount`; and for this cMIP D1 (`in parties, party 3`), D3 (`Agreements, Spot`) and D5. **The translation D5 asks of this cMIP's specification**, in this order: `holds one` or `holds many`; `, at most` and `count`; `, closes after point` and `until`; `, admits signers`, `agreements` or `both`, with `by this cMIP's default` where the socket leaves it out. INFERRED.
- **On the assent:** the kind line, `Agreements, Statement, assent`; the chain line, `terms`, `relies_on` and `settlement`; A8, `role`; A2, `for`, where it is made for an agreement.
- **On the invoice:** M1, `receiver`, and beside it Money's comparison, `a signer the Terms name`, `the agreement's own pointer` or `neither`; M3, `your signature`; M4, `amount`; the chain line, `serves`. **On the receipt:** the chain line, `answers`; M1; M4.
- **What no line gives her:** who the invoice says is to pay ("an invoice's `payer` takes none"), on which BS-3 turns; and how long what she gets lasts, which is the words'. Whether the spot still takes, and whether her filling stands, a client displays beside the header, as the verifier's answers.

## 10. Stand-ins

All in `stand-ins.md`, one labelled section each: 1, this cMIP's fingerprint and specification act; 2, the anchoring (points and reach); 3, what Money still leaves by hand; 4, words that allow a payment with no invoice; 5, the answers of the other tasks; 6, the test identities; 7, what became of draft 1's three stand-ins.

## 11. Vectors

`vectors/buyer-spot.json`, run by `node tools/dublaw/wave-1/payer-spot/check.mjs` from the repository root. No bytes; test identities only. COUNTED: 156 cases and 201 questions, 46 cases carried from draft 1 and 110 new, each with the rules it tests, and at least one for every rule BS-1 to BS-12 and for every answer word this cMIP gives. Three cases show an opening as the rules stand and say so in capitals: `bs-payee-herself` and `bs-order-place-taken` (N1), `bs-assent-then-payment` (N2). A count says the text and its cases agree, never that the text is right.

## 12. Suite steps

The freeze test suite v38 (MOR `c894ab4c`, as `PINS.md` names it) has no stand-in for a spot, and predates the rewrite: each step below is read in the rewrite's words (INFERRED).

- **7.10**, a listener's month whose spot takes no more once it ends: **passes**, by BS-5 and BS-9. The ending's answer, which draft 1 had to declare for itself, is now in the task's row.
- **3.7w** and **3.9f**, a buyer through a spot who is owed something back: **pass** for the filling (`bs-price-ok`); what is owed is the body's.
- **3.9am**, an album's buyers and a later agreement: **passes** (`bs-closing-pointer`).
- **1.9d**, an investor who holds a share by a spot: **does not fit**. That proof is a share's transfer, not an assent and a payment; it is another task-22 cMIP's.
- The companion's **8.10**, **8.11**, **8.29**, **8.36** and **8.39** run on a test cMIP of their own. 8.29, an author who fills her own spot, **passes** by BS-8 (`bs-author-fills`).

## 13. Friction and breaking

**Settled by the rewrite** (TRACED): **F1**, which spot an assent fills, by `role` (5.11.2). **F2**, the ending's answer, by task 22's row and 5.11.2. **F3**, no order against the ending, by 5.11.2's last sentence. **F4**, the counter signature, gone from the core. **F5**, the word for "still takes", now *shown*. **F7**, the author who fills a spot, by 5.3.2. **F6** in part: A8 gives the spot and D5 the parameters; the payer still has no line.

**Open.** Each with its rule and a lean, INFERRED; each is a question for DubLaw in `report.md`.

- **N1 (BS-3): breaking. Nothing checks whose invoice it is.** Anyone may sign an invoice that `serves` any Terms, with itself as the payee. So a buyer writes one naming herself as payee and as payer, pays herself, and holds a valid filling with the seller paid nothing (`bs-payee-herself`). On an order that holds one it is worse: a stranger does it first, and the payer who paid the service is refused (`bs-order-place-taken`). It breaks the frame's own guarantee, "a record of status or of money counts only with something the one it benefits could not have produced alone" (§6). DubPay's C6 closes it for the order's obligation; nothing closes it for the spot, and the buyer's contest's BC-11 has the same opening. Money's comparison reads `neither` for such a payee, and also for an honest one that is an agreement the Terms name (`bs-order-for-an-agreement`), so it does not tell them apart. *Lean:* one sentence in BS-3: the invoice's payee MUST be a party T name, as a signer or as an agreement; or the agreement T are made for; or T's own root. Tried in a scratch copy, it changes those two cases and no other. *Cost:* Terms whose price goes to an agreement that only receives must name it in `parties`.
- **N2 (BS-3; the buyer's contest, BC-4 and BC-11): breaking, at the seam.** Here the assent names the receipt, so the invoice was written before the assent and can serve only T, or an earlier act. The contest reads the tie the other way: the invoice must serve the assent, and one that serves "the Terms only" is not valid. Put to the contests' own checker (pull request 97, at `0461b4b`), this spot's ordinary purchase leaves a buyer who paid with no standing. One road is left, to assent twice and contest the first (`bs-two-assents-invoice-serves-the-first`); DubLaw's answer 4 of 2 January 2027 reads her standing from the assent her filling rests on, and once placed there it closes that road too. *Lean:* one clause in BC-4 and in BC-11: the receipt is also the payment for the assent where the assent itself names it in `settlement` and its invoice serves the Terms, or an act within them. Tried in a scratch copy of that checker, with answer 4 and without it, the clause opens every road, and none of their 132 cases changes. *The other way:* this spot could take a later Statement of hers that names the receipt, now that DubLaw's settlement kind (draft 1) exists; that costs her one more act.
- **N3 (5.7.7 against 5.11.4): the pointer she paid, later disowned.** 5.7.7: "a verifier MUST answer disputed for it and for everything that rests on it"; her filling rests on that payment. 5.11.4: "what a filling earned changes only by an act of its holder's own". Money takes no side (rule 5). *Lean:* as BS-11 has it. Since his word of 29 December 2026 (18:01 to 18:07) a disputed payment no longer bars a holder from contesting (5.13.1), and a payee could otherwise unsettle any filling by a rotation of its own. *Cost:* where a thief wrote the pointer, she keeps her place and the payee has nothing. The same tension stands for an unresolved fork she relied on (5.7.1; BS-10). If DubLaw agrees, one clause in 5.7.7 and in 5.7.1 is a finding for the MOR lead.
- **N4 (`admits`): the default.** `signers`, as given. His word of 2 January 2027, on who may hold a power: "Yes, an agreement can act as a party in all scenarios, it is expected to have various scenarios where this would be the case". *Lean:* `both`, a closed spot being the one that says so.
- **N5 (BS-6; 5.10.1): paid in time, assented late.** The payment is made before the date, and the assent that names it is anchored after: no filling, and the money is gone. The assent cannot come first, since it names the receipt; and the core places a payment only through the Statement that names it. His word of 29 December 2026, on an option's payment deadline: "Right, there is a deadline. Therefore there is an anchoring. Her true assent is payment before deadline. / Agreed on the change". Whether it reaches this case is DubLaw's to read. *Lean:* keep the rule, and have the client say, before she pays, that the payment, the assent and its anchoring must all fit before the date.
- **N6 (BS-5; 5.4.3): the ending condition met, the agreement not yet dissolved.** The core closes the spot only at the dissolution. This text closes it once the condition is met, as draft 1 did, because "A spot opens new obligations with each filling it takes" (5.11.5), and newcomers could keep the agreement from ever ending. *Lean:* keep.
- **N7 (BS-3): an invoice that names no payer** fills no spot, by this text's MUST. The buyer's contest gives a case of a buyer with standing on one (`b-payer-none`), and DubPay's C6 says only that the service SHOULD name the payer. *Lean:* keep the MUST, and a MUST in C6 where the order's role is under this cMIP.
- **N8 (BS-3; Money, rule 11): one payment claimed for two fillings.** With an invoice only its named payer can claim it. With none, anyone can copy the public proof and leave both claims not shown. *Lean:* keep, and words that allow no invoice say so to the buyer.
- **N9 (BS-7): her place, where the filling rests on a later assent.** The first proof's place, the later proof's ground. *Lean:* keep.
- **N10 (task 22's row): what the task accepts.** It lists neither Money's answers nor the record's points, and a priced spot, a dated one and a counted one each need them; task 18's row lists Money's answers in full. *Lean:* one clause in the row, a low finding for the MOR lead.
- **N11 (BS-11; 5.3.2, 5.11.3): no way out.** The core asks a spot's cMIP how a holder leaves, and this one answers: by no act. *Lean:* keep; Terms that want a way out write it in their words.

## Licence

CC BY 4.0 (`README.md`, "Documents"). Author: Nobody, allegedly.
