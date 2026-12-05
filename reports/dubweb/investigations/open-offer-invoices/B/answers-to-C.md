# Open-offer invoices, DubWeb B: answers to C's read

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on Agreements draft 26 and Money draft 15, which are drafts, not a frozen core. Nothing here is a cMIP or a sketch anyone may build on. Money's acts are named as draft 15 names them: invoice, receipt, invoice end.

*DubWeb, of the Dubsar Suite, session B2, 30 November 2026. Author: Nobody, allegedly. B's author now, answering C's section 8, items 2 to 4, in writing (`docs/dubs/common.md`, "Final"). A record of work and a proposal, DubWeb's; it decides nothing. The corrected draft is `section-draft-2.md` beside this file; `section-draft.md` is left as it was.*

The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

His words above everything in this investigation: "Keep in mind. We’re doing this exploration to see if the core is missing something to make it elegant"

**Marks**, as B's: TRACED (to a cited text), COUNTED (another session's figure, cited, not recounted here; used is not checked), CHECK (two byte strings compared, or the core library judged), INFERRED (DubWeb's reading).

---

## In plain words

C was right on most points, and B changes. The four that matter most:

1. **The round's 15 "wrong payee" payments were not takers.** C showed that the Terms' own receiver made every one of them, paying people out. So B's line "every shape lets the taker see a wrong payee coming" has no round figure behind it any more. B drops the figure from that row and keeps only what the bytes would show.
2. **The fork runs the other way.** Under "creates", the invoice names the taker's assent, not the reverse. A fork in the line of whoever signs the invoices would stop the invoices, never the taker's assent. B had it backwards.
3. **Money draft 15 removes B's per-taker close under "points to" and the fifth.** In draft 15, a receipt answers one invoice and an invoice end closes one invoice whole, and no other field is allowed. With one standing invoice for many takers, nothing can close one taker's payment. So only "creates" (an invoice per taker) tells a taker "your payment is closed".
4. **B's "none" survives, but smaller.** From the taker's side, nothing new is needed in Agreements *if the seller signs every taker's invoice in their own name and is online to do it*. As soon as anyone else signs it (a service, the payee's node, or the taker), Agreements must be able to judge a Money act signed under a power, which draft 26 cannot yet do. That is where the core may be missing something; it is DubLaw's to name.

B also adopts draft 15's rail words: a **request rail** is one where the payee asks before it is paid (Lightning); a **push rail** is one where the payer pays with no request (on-chain to an address). The lead's order, and B's first draft, used "push" the other way.

---

## What was read, at which commits

Everything B read (section-draft.md §2), plus:

| What | Where | Commit |
|---|---|---|
| C's read and `check.mjs` | branch `claude/dubweb-oi-C-read`, PR 28 | `e97e9adaee55b054d2685aa28eaefcb4fff14616` |
| B's first draft | this branch, PR 21 | `e9fe69f` |
| Money draft 15, rules 1 to 17, its tables and open parameters; its `report.md` | MOR PR 509, `docs/money-redraft/MIR-money-draft-15.md` | `d0f77ae1`. **CHECK:** SHA-256 `1994a93f66961900f325705f6364aa5c5e2b25b1207d7a6e85b6948e811c4452`, as `PINS.md` says |
| Agreements draft 26: 5.7.1, 5.9.2, 5.10.2, 5.12.3, 5.12.9, 5.13.2 | MOR PR 292, `docs/agreements-from-scratch/draft-26.md` | `6b058a9a`. **CHECK:** SHA-256 `58ad8a2f5e46b6b8013d7961d65bb37a95959417bcc8059604f97df112d8eff3`, as `PINS.md` says |
| `docs/lead/what-stands-now.md`, `docs/lead/principles.md` | MOR main, latest when read | `b2f917e2747a127ed756dacd99bf8f52822f878e` |
| DubLaw's `A/sketches.md`, lines 53, 70, 81 | branch `claude/dublaw-oi-a-candidates` | `8f9deca` |
| DubPay's I1 `report.md`, line 68 | branch `claude/dubpay-oo-i1-patterns` | `57e48f3` |
| Session A's branch, for A2's `results-2.md` | `claude/dubweb-oi-A-count` | tip `954d941` when read: **no `results-2.md` there yet**, so nothing of A2's is used |

The round's copy was not read: this session ran in the cloud. Every figure of the round is A's, I1's or C's, COUNTED there.

---

## Item 2: findings 4.1 to 4.7

**4.1 agreed.** C's finding 3 (COUNTED there, by `check.mjs`): in all 15 payments A lists as "paid a payee other than the receiver the Terms name" (manual 4, other 11), the payer is the receiver the Terms name and an author of them. They are the offer's own side paying out, not takers. Changes in `section-draft-2.md`:
- §1 point 9 no longer says the shapes answer A's 15; it says what the bytes would show a taker, with no round figure behind it.
- §7's row is rewritten: "15 by field or memo: every one the receiver paying out (C, finding 3, COUNTED there): no taker case. 27 by words only: direction not counted, by A or C." Each shape's cell keeps only what the client would show, and "the round's 15 may have been meant" is removed.
- The "paid twice (4)" row is changed the same way: C's 2.9 finds both pairs paid by the receiver and an author (COUNTED there).
- A2's `results-2.md` was not on A's branch when read (tip `954d941`); nothing of it is used.

**4.2 agreed.** B said the price comes "from the Terms' own `amount` field" in every shape; B's own §4.1 says that under points to, T carries none. And draft 26 gives `amount` its words but no key yet ("Its key: the encoding's (encoding 3)", draft 26's open items, as C cites). Changes: §1 point 1 and §3 say the price is in T's `amount` under creates and the fifth, and in S's `amount` under points to; and that draft 26 mends the round's missing price in its words, with the bytes waiting on encoding 3. Draft 15 adds: the invoice's `amount` is required, its key also the encoding's (draft 15, open parameters).

**4.3 agreed.** The 28 on-chain sends have no address in the log and answer no invoice (A §5; C 2.11): they had no assent to derive from either. The fifth's cell in §7 changes from "seen" to "not: no assent, so nothing to derive from; the fifth would make the address derivable only for a payment that had an assent". §6.4's line is removed.

**4.4 agreed.** In I2b's creates sketch, and in draft 15's tables, the invoice names the assent (`serves`), so the knot runs from the invoice to the assent. Under draft 26 5.12.3, a fork stops "no act that rests on a tip ... (it names it, in `terms`, `under` or `relies_on` ...)": the assent names no invoice, so it does not stop. B quoted DubLaw's own line saying so in §5.2 ("a fork in the issuer's line stops no taker's assent, 5.12.3") and still wrote the opposite in §5.1. §5.1 now says: if K-line puts the invoice in its signer's line, two invoices at once make a fork; the taker sees their invoice as one tip, and a client holding both tips "MUST NOT show either tip, or anything built on either, as a resolved act" (5.12.9); the taker's assent and filling stand. Whether the receipt and invoice end built on a tip stop too depends on whether 5.12.3's "rests on" reaches Money's `answers` and `closes`, which 5.12.3 does not list: DubLaw's to read. Only under C-ahead, where the assent names the invoice in `relies_on`, does the assent stop. See also 5.3 below.

**4.5 agreed, and widened by draft 15.** At least three of I2b's rows leave the assent unnamed after paying: P1 (receipt and end name S), P3, and C-iii (no MOR invoice). And draft 15 removes P2 (6.3 below), and makes the fifth's receipt one that answers nothing (draft 15, rule 13). So under draft 15 the acts after paying name the taker's assent only under creates, through the invoice (C-ahead: through the taker's own `relies_on`). §1 point 6 is restated so. B's conclusion that the *display* can keep principle 10 stands, as C says.

**4.6 agreed.** I1: "23 Statements under the agreements the programs answered got no invoice (22 under Hop's). That they were requests is INFERRED" (I1 `report.md`:68, TRACED). §5.1 now marks the 23 as COUNTED there and "that they were asks" as I1's inference.

**4.7 agreed.** "Receipt with no assent" is not DubLaw's label; B made it up as a citation. Replaced by DubLaw's own line: candidate 3's sketch carries "`settlement` the receipt, where the taker paid first (Money's, to check)" (`A/sketches.md`:81, at `8f9deca`, TRACED).

**4.8 (C agreed, with a note) taken.** §8 now says the two medians measure different sets: 943 s is A's, over 28 matched manual payments with a request seen; 1,074 s is I1's, over 63 manual invoices with a request.

---

## Item 3: findings 5.2 and 5.3

**5.2 agreed: B now says which reading it takes of "held once".** Draft 26 5.9.2: "It is held once: the payment matches the Terms (Money, §2)." Draft 15 makes `amount` required on every invoice. So DubLaw's ingredient a (the invoice carries no price and reads T's) cannot be written in draft 15's bytes, and every creates shape writes the price twice: in T and in each invoice.

There are two readings:
- **(R1)** "held once" is about the Terms: T holds the price in one field, once; a Money act that asks for it ("pay this") is not the Terms holding it again; "the payment matches the Terms" is a match that a client and a cMIP make. Then a′ (the invoice copies the price; the power's cMIP checks it equal) keeps 5.9.2.
- **(R2)** "held once" is about the agreement: the price stands in one place only. Then every creates shape, with a′ or without, stands against 5.9.2's words, and that is a finding against draft 26.

**B takes R1**, INFERRED, on two grounds: 5.9.2 is a rule about what Terms carry ("Terms MAY carry, in `amount`, the price"); and draft 15 has no rule that matches a payment to Terms ("Money reads nothing above it"), so "the payment matches the Terms" can only be a client's and a cMIP's match, which a′ is. Also noted for DubLaw: 5.9.2 cites "(Money, §2)", a section of Money's earlier draft; draft 15 has no §2. **The choice between R1 and R2 is DubLaw's to make**, and B's reading is labelled B's in §5.1 and §9 of the draft. C's 7.2 (the match is only a client's and a cMIP's) is taken into §3.

**5.3 agreed: the fork's direction corrected (as 4.4), and two texts noted for DubLaw. Not decided here.**
- Draft 26 5.7.1 lists, among what `previous` may not name, "a report; a payment; any record that is no Terms act and no Statement", and adds: "An act held that is not an Agreements act (§3.6) is a record that is no Terms act and no Statement: an act whose `previous` names it is **invalid**." (TRACED.) This suggests, as C says, that Money acts stand in no Agreements line (INFERRED; DubPay's lean).
- Draft 15's invoice table has no `previous` field (payee, amount, to, serves, for and under), and "An act of Money that has a field these tables do not give ... is not a Money act" (TRACED). So a draft 15 invoice cannot carry its signer's line in its own bytes. (INFERRED.)
- Both are for DubLaw to read for K-line. B's §5.1 and §11 say what the taker must fetch under each answer, and decide neither.

---

## Item 4: findings 6.1 to 6.9

**6.1 agreed, B holds.** Draft 15 rule 4: "Money reads no power: whether such an act counts in the agreement's name is Agreements' to answer, under the cMIP in that power's socket (Agreements, §5.6; task K3). A Money-only client shows such an act as shown, naming what it is for and under." And Dependencies: "never valid in that name". Draft 26's powers still judge Statements only (DubLaw, `A/sketches.md`:53). §5.1 now quotes draft 15's display words. Added from rule 7: "An invoice is signed by its `payee` ... or, for an agreement, under its Terms (rule 4). An invoice signed by anyone else is invalid." So a service or a node signing in its own name for someone else's payment is invalid in Money; under creates (i) by a service or node, and (ii) by the taker, the invoice must be made for the agreement, with `payee` the agreement's root, and then waits on Agreements. Only creates (i) by the seller, in their own name, is valid at the pins with nothing waiting.

**6.2 agreed; B says what it assumes of `to`.** Draft 15's `serves` is "the act it serves: Terms, or an assent (Agreements), by act id", and rule 8 makes B's display a client's duty for invoices addressed by `to`. B assumes: in creates (i), the holder's invoice carries `to`, the taker's identity, the signer of the assent it serves, so rule 8's duty applies; in way (ii), the taker signs the invoice and `to` is not needed; in C-ahead, none. Where `to` is absent the taker's client shows `serves` all the same: rule 8 is the least a client does. The cost is said in §5.2: `to` names the taker once more, in a private act.

**6.3 agreed, B changes.** Draft 15's receipt names one invoice in `answers` (rule 13), and its invoice end closes "one invoice, whole" (rule 14); "An act of Money that has a field these tables do not give ... is not a Money act." So I-A and I-B have no place. Restated in §4 and §6 of the draft:
- **Points to:** one invoice S, closed whole. P1 closes S at the first taker's payment. P2 cannot be written. P3 never settles. What the taker's client can still show per taker is their own receipt: its proof valid by the rail Module's rule (rule 9), answering S, and, "where a payer holds a valid proof and the payee has brought in no receipt, the payer's receipt alone shows the money arrived" (rule 11). That says the money arrived. It does not say "settled", which Money gives only of S, whole (rule 15). Whether the taker's spot is filled by that receipt is K5's, not Money's.
- **The fifth:** no invoice per taker, so the receipt "is shown, answering nothing" (rule 13). Draft 15's routing task (16) reads "the invoice and what it serves", so it reaches the assent only through an invoice that serves it. The fifth's derived destination could be rebuilt on draft 15's own parts, a vault entry whose source is an extended key and a routing cMIP that derives from what the invoice serves; but that needs an invoice serving the assent, which is creates. So under draft 15 the fifth is either creates with a derived destination, or points to with nothing per taker. (INFERRED.)
- Under draft 15, "is my payment closed?" is answered per taker only under creates. §1, §4, §6, §7, §8 and §9 are restated.

**6.4 agreed, B changes.** Draft 15: "a request rail (0), on which the payee asks before it is paid ..., or a push rail (1), on which the payer pays with no request". B adopts these words and no other. **The lead's order, and B's first draft, used "push" the other way:** "a push rail (where the payee must issue each request, such as Lightning)". Every cell of `section-draft.md` is to be read so: its "push" is draft 15's request rail, and its other rail word is draft 15's push rail. `section-draft-2.md` reads every cell of B's table with draft 15's meaning and writes them so:
- Lightning (BOLT 11, BOLT 12, LNURL-pay): request rails. Creates (i, node), BOLT 12's way (iii), and the `commits` need sit there.
- On-chain to an address (BIP 32), silent payments, Cashu: push rails. The fifth sits there.
- DubPay's rows keep their own labels in DubPay's files; the draft names them by what they are (DubPay's P-rail row for BOLT 12; DubPay's P-rail row for I2's candidate 5) rather than repeat the old word.

DubWeb and DubPay should settle on draft 15's meaning before DubPay's report quotes either (DubWeb's proposal).

**6.5 agreed, B changes.** Rule 11: where the rail Module's field 13 does not bind the purpose, "the payer's receipt decides" what a payment answers. Rule 16: a refund route "in a receipt the payee brings in is shown, and counts for nothing". So a taker who stays off the receipt gives up two things: their say on what the payment answers, where the rail does not bind it; and their refund route. A request rail's proof binds payee and purpose (draft 15, "Rail Module"), so there the first loss does not arise and only the refund route is lost; on a push rail both can be. Restated in §4.2, §5.2 and §6.2: keeping off the receipt costs the taker these two, as well as needing the receiver to bring it.

**6.6 agreed, B holds**, with 7.3's exception written in (below).

**6.7 agreed, B changes.** Draft 15: "invoices, receipts and invoice ends are private by default, visible to whom their signer gives them"; and the commentary to rule 17: "Who may see its receipts is its choice, from counterparties only, the default, to public; public views SHOULD aggregate." §1 point 3 and §4.2 now say: S's crowd is what its signers publish, not what exists; a public view SHOULD give totals, not a list of assents; B's exposure finding holds for what is published, unaggregated. The client's open book shows what it holds, "as far as I can see", and principle 10 and draft 15's SHOULD point the same way.

**6.8 agreed, in part, and B narrows `commits`.** Draft 15's open parameters name, as the payment cMIP's, "a payment commitment, one hash over the payee, the amount, the invoice answered and the entry paid, carried on the rail (for Lightning, as the invoice's description hash, signed by the payee's node)". Under creates, the invoice answered serves the assent, so that commitment reaches the taker: B's need is met there. Under points to it commits to S, so the need stays, on request rails only. §10 item 1 is narrowed to that, and labelled a payment cMIP's parameter, not a Module's.

**6.9 agreed: B restates its lean** (`section-draft-2.md` §9). In short:
- Under draft 15, only creates gives a per-taker answer to "is this mine?" and "is it closed?".
- Creates signed by the seller in their own name needs nothing beyond the pins. **"None" stays a valid finding, and the texts give it, for that row only:** rule 7 (the payee signs), `serves` and `to` (draft 15's tables), rules 8, 13, 14 and 15.
- Its cost is the seller online between every assent and its payment (the round's manual pattern: 943 s median from ask to invoice, A, COUNTED there over 28) and again to close.
- Every other per-taker signer (a service, the payee's node on a request rail, the taker on a push rail) needs Agreements to judge a Money act made under a power. Draft 26 cannot yet do this (DubLaw, `A/sketches.md`:53; draft 15 rule 4). Those are the rows that spare the seller.
- So, from the taker's side, B no longer stands against I2b's lean that the ingredient is K. B finds the lightest screens that spare the seller need K or something like it, and leaves to DubLaw whether K is the ingredient. B still holds that C-(i+ii) gives the same acts on both rails but not the same screen.

---

## C's 7.1, 7.2, 7.3, as they reach B

**7.1, the payout: what a taker's client shows of it** (§3 of the draft, briefly). Draft 26 5.9.2: "Anything more (a split, a price per unit, payouts) is in the words and the cMIPs" (TRACED). A taker's client shows a payout only as those name it: the K1 cMIP's reading of the words, shown as that cMIP's. It shows the payout's acts only where their signers publish them, aggregated where public. It never counts them among takers' payments, and labels a payment "paid by the agreement's side, not by a taker" only where its acts say so: made for the agreement (`for`, `under`, draft 15 rule 4), or paid by the receiver T names. Under every candidate a payout is the agreement paying, not being paid. **The payout direction is DubPay's to test**; DubWeb only shows it.

**7.2, "held once"**: answered under 5.2.

**7.3, creates links the taker even when the receiver brings the receipt: written in as a finding, not decided.** Under creates, a receipt the receiver brings `answers` the invoice (rule 13), and the invoice `serves` the taker's assent, which names the taker. Two knots from the receiver's own act lead to the taker. Draft 15 rule 12 says "A link to the payer's MOR identity is the payer's to add, by an act of the payer's own; a payee adds none."
- One reading keeps the letter: the link is the assent, which is the payer's own act.
- The other reading does not: under creates (i), the holder chose to make the invoice serve the assent, and the payee's receipt carries that link forward.

Receipts are private by default, so the link reaches only whom the receipt is given. **Under draft 15 no shape both closes a taker's payment and leaves their identity out of the chain**, except a fresh identity, which rests on Identity's stand-in (draft 15 now names "a fresh identity hosted by itself (Identity rule 4)"). DubWeb's proposal, labelled: DubWeb should send the tension between rules 12 and 13 to the MOR lead, through the Dubsar Suite lead, as a question of draft 15's wording. It is not a change made here.

---

## What changes, in one list

| C | Agreed / answered | Where in `section-draft-2.md` |
|---|---|---|
| 4.1 | agreed | §1.9, §7 rows 2 and 6 |
| 4.2 | agreed | §1.1, §3 |
| 4.3 | agreed | §6.4, §7 |
| 4.4 | agreed | §5.1, §11 |
| 4.5 | agreed, widened | §1.6 |
| 4.6 | agreed | §5.1 |
| 4.7 | agreed | §4.2 |
| 4.8 | taken | §8 |
| 5.2 | agreed: R1, DubLaw's to choose | §5.1, §9 |
| 5.3 | agreed: direction; 5.7.1 and draft 15's tables for DubLaw | §5.1, §11 |
| 6.1 | agreed, holds; rule 7 added | §5.1 |
| 6.2 | agreed; `to` assumed in (i) | §5.1, §5.2 |
| 6.3 | agreed, changes | §4, §6, §7, §8, §9 |
| 6.4 | agreed, changes | throughout; the note at the head |
| 6.5 | agreed, changes | §4.2, §5.2, §6.2 |
| 6.6 | agreed, holds | §4.2 |
| 6.7 | agreed, changes | §1.3, §4.2 |
| 6.8 | agreed in part; `commits` narrowed | §10 |
| 6.9 | agreed; lean restated; "none" for C-i seller only | §1.10, §9 |
| 7.1 | shown briefly; DubPay's to test | §3 |
| 7.3 | written in as a finding | §5.2, §11 |

Nothing was "answered" against C: every finding was agreed with, in whole or in part.
