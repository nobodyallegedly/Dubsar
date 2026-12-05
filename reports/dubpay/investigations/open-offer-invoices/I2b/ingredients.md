# The ingredients, in bytes, and the finding

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on Agreements draft 26, a draft, not a frozen core. Every ingredient below is **named for testing, never a change to any core text**: DubPay changes no MIR. Nothing is built on Money's form; Money's acts appear only as invoice (M), receipt (M), invoice end (M), "Money's, to check with the redraft".

*DubPay, session I2b, 30 November 2026. Author: Nobody, allegedly. A proposal, DubPay's; it decides nothing. His words: "Keep in mind. We’re doing this exploration to see if the core is missing something to make it elegant"*

**The admission test** (MOR, `spec/02-MOR-MICS-v37.md` at main `1499aac8`, TRACED): "Something belongs in the core only if it is part of the shared language every act is written in, or a guarantee no module may be able to break."

**Marks.** TRACED, COUNTED, INFERRED, as in `shapes.md`. Rows named are `measure.md`'s; their counts are counted in the sketch, not in any act.

---

## K. DubLaw's power sort for another layer's act

**In bytes** (DubLaw's, A `section.md`, "The ingredient", restated, not changed):
- **Field:** draft 26 §4.2 `powers`, each entry's sort. Today: "a kind of Statement: `assent`, `counter_signature`, `contest`, `resolves` …, or a K7 fingerprint" (TRACED). With K, the sort may also be **an act type of another layer**, named by the act id of its specification's Text act ("A specification is a Text act, named by its id", what stands now, TRACED) and the type it gives (NEW).
- **The act it sits on:** Terms.
- **The rule a verifier applies:** 5.1.2 and 5.6.1(b) read "a power for acts of that kind, **or of that type**"; K3's input (§6) reads "the act asked about (a Statement of that kind, **or an act of that type**)". An act of another layer whose `for` names x's root and whose `under` names x's Terms, complete and not ended (5.6.4's placing), counts in x's name exactly where K3 answers valid, and in no signer's own name (5.6.3).
- **Its one open part, K-line (DubPay I2b's, new):** 5.7.1 says "Every act within an agreement MUST name in `previous` its signer's previous act". Whether an act of another layer made for x is "within" x, and so in its signer's line, K must say. If it is, a service's parallel invoices fork its line (5.7.2), as DubLaw found for Statements (A `section.md`, candidate 1, "Many at once"). If it is not, nothing forks from load, and its order is read from its knots alone (it `serves` the assent, so it is shown after it, 5.13.3). DubPay's lean: in no line (INFERRED).

**What it makes simpler** (rows C-i service, C-i node, C-ii, C-(i+ii)): an invoice per taker signed by whoever the rail needs, the seller offline. On a pull rail, one signer and nobody else online per payment (C-ii); on both rails the same T and the same six acts (C-(i+ii)). Money's three statements stay as he gave them: each invoice "settled or not" (TRACED, ledger), each end closing "one invoice, whole" (the ground note, TRACED to the MOR lead). INFERRED.

**What it costs:** one widened sort, one widened K3 input, the K-line rule; four MOR acts per taker's payment, against three in points to (row P2-A); the price said twice unless a or a′. INFERRED.

**Core or cMIP:** **core.** In whose name an act counts is "a guarantee no module may be able to break": draft 26 gives it only by its grammar rules (5.1.2, 5.6.1, 5.6.3), and no cMIP can make Money's act count in an agreement's name where 5.1.2 says no. The ground note already plans for it ("`for` and `under` become the MICS's common fields, so that an agreement can … issue invoices and end them, signed for it under its Terms, its power judged under Agreements' K3", TRACED to the MOR lead); K is the byte that plan lacks in draft 26. TRACED; the verdict INFERRED.

## a. DubLaw's amount read from the Terms

**In bytes:** **field** `amount` NEW on the invoice (M), absent where its `under` names Terms carrying `amount`; **the act it sits on:** Money's invoice; **the rule:** such an invoice's amount is the `amount` of the Terms its `under` names; one carrying both is not valid. (DubLaw's, `A-after-his-answer.md`, last paragraph; the bytes DubPay's.)

**What it makes simpler:** the price said once (row C + a). INFERRED.

**What it costs:** an invoice (M) alone no longer says how much, though "it’s a MOR act that says pay this" (his, ledger, TRACED). A Money rule would read an Agreements field, where the ground note says Money "reads nothing above it" (TRACED to the MOR lead). On points to it **cannot apply**: S comes before T and cannot name it (row P + a; `shapes.md`, D2). INFERRED.

**Core or cMIP:** **neither as a core rule.** It breaks the layering the ground note states, and a′ does its work inside a cMIP. INFERRED.

## a′. Copy and check (DubPay I2b's, **new**)

**In bytes:** no core field. The invoice (M) carries `amount` NEW; the K3 cMIP of T's invoice power answers valid only where that amount equals T's `amount` (and, for way (ii), where `serves` NEW names the signer's own assent). BOLT 12 does the same on its rail: the invoice request "MUST copy all fields from the offer" (I2 `costs.md`, TRACED there).

**What it makes simpler:** the price is said twice and can never differ (row C + a′); the invoice still says "pay this" alone. **Costs:** the price said twice. **Core or cMIP:** **a cMIP's** (K3's): it needs K, and nothing else. INFERRED.

## I-A. I2's instance, as A: Money's acts name the taker's assent

**In bytes** (I2 `report.md`, (A)): **field** `invoice` NEW on the receipt (M) and the invoice end (M); **the rule:** it may name an assent to Terms that rely on a standing invoice (M), and then it answers or closes that instance, not the standing invoice.

**What it makes simpler:** points to closes per taker in three acts, nothing said twice (row P2-A).

**What it costs:** the standing invoice is settled once per taker, where an invoice is "settled or not" (TRACED, ledger) and an end closes "one invoice, whole" (ground note). Money reads an assent and through it T to reach S, above itself (ground note). The seller is online after every payment: only S's signer can end S, since S cannot be made for the agreement (`shapes.md`, §4). An invoice that many pay, read per payer, is close to the price tag the ground note removes ("The price tag (type 5) … " goes, TRACED). Not the same on push and pull rails (row P2-A). INFERRED.

**Core or cMIP:** it would be Money's core, a rule for an exception that creates covers by logic: "Are you creating rules for exceptions that are covered by logic?" (his, principles, TRACED). DubPay's lean: not core (INFERRED).

## I-B. I2's instance, as B: `instance` NEW

**In bytes:** **field** `instance` NEW on the receipt (M) and the invoice end (M), the assent's act id, beside `invoice` NEW naming S. **Simpler/costs:** as I-A, plus one field on two acts (row P2-B). **Core or cMIP:** as I-A.

---

## The finding

**One ingredient, K, with its K-line rule, makes the open offer most elegant; a′ goes with it, as a cMIP's.** INFERRED, on these rows:

1. **C-(i+ii)** is the one row the same on push and pull rails in acts and in T: six acts, one T; only the invoice's signer changes, as the rail asks. It needs K. No points-to row is the same on both rails (P2-A, P2-B, P3, P-rail). INFERRED from the sketch.
2. **C-ii**, on a pull rail: one signer and nobody else online per payment. Without K, the best creates row is C-i seller: the seller online between every assent and its payment, as in the round's manual invoices (median 1,074 s, I1, COUNTED there).
3. **P2-A** spends fewer acts (3 against 4) but needs I-A in Money's core, bends "settled or not" and "one invoice, whole", and puts the seller online after every payment. **P3** spends 2 but leaves S never settled, against "we need the Ended act to close the invoice" (TRACED). **P1** breaks at the second taker.
4. **C + a** says the price once, at the cost of an invoice that cannot say how much alone and a Money rule reading above Money; **C + a′** keeps the invoice whole and makes the two prices unable to differ, with no core change.

So, read in his answer: the condition **creates** the invoice; "points to" holds where one invoice is paid once (a known party's bill the Terms name), not for many takers. TRACED to the rows; the lean INFERRED.

To his question, "how does the agreement trigger the invoice when requested by the agreement": the agreement's Terms give the power (K); the taker's assent is the request; the invoice is made for the agreement, serving that assent, by the taker or by the node, as the rail needs. INFERRED.

**Not proven here:** K is DubLaw's to test in bytes against draft 26 (5.1.2, 5.6, 5.7, K3); what a taker sees, DubWeb's; whether Money's redraft carries `for`, `under` and `serves` NEW, the MOR lead's. Nothing was signed, posted or paid; no rail was run.
