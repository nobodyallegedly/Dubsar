# DubLaw rechecks I2's Agreements fields, and tests the fifth candidate

*DubLaw, 30 November 2026, in its window, no session (the lead, 07:00). Author: Nobody, allegedly. Read: DubPay's I2, Dubsar draft pull request 12, branch claude/dubpay-oo-i2-candidates-7rp00a, commit bce92cb, `reports/dubpay/investigations/open-offer-invoices/I2/candidates.md`, against Agreements draft 26 at MOR `6b058a9a` (SHA-256 `58ad8a2f…8eff3`). A record of work and a proposal, DubLaw's; for DubPay's report, to quote whole beside section A and `A-after-his-answer.md`. TRACED: to a rule; INFERRED: DubLaw's.*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

## The Agreements fields of I2's sketches

I2 takes DubLaw's Terms sketch unchanged, and its use of draft 26's fields mostly holds. Five points, each for I2b:

1. **A Statement carries `terms`.** `terms` is required in every Statement (§4.3, TRACED). Candidate 4's request (its act 3) lists `kind`, `content`, `for`, `under`, `previous` and `relies_on`, but not `terms`; candidate 1a's invoice names T only "(`terms`/`under`)". Both MUST carry `terms` = T beside `for` = T's root and `under` = T (5.1.2, TRACED).
2. **What the Terms' `relies_on` binds.** I2 reads a Module or a payee pointer named in T's `relies_on` as part of T (5.2.1, 5.2.3, TRACED). That holds for what is part of the Terms. Whether a taker's assent also agrees to it is open: it is question 1 of DubLaw's second batch to the MOR lead ("Does an assent agree to what `relies_on` names?", DubLaw's lean: no; 5.13.2: a naming in `relies_on` says the act is relied on). Candidates 3b and 5 rest on its answer: under DubLaw's lean, a payee or a rule named only in `relies_on` is relied on by the taker, not agreed to.
3. **Where a rail's rule belongs.** Draft 26 already gives the place: the price "points to Money's sockets" for how it is settled (5.9.2, TRACED). A rail Module that turns an assent into a destination (candidate 5) plugs in there, beside `amount`, as Money's socket, not in `relies_on`. That puts it in the Terms' own bytes, which settles point 2 for candidate 5 without waiting on the batch (INFERRED; Money's socket is Money's, to check with the redraft).
4. **An invoice end for the agreement is the same ingredient again.** In candidate 1b the power holder signs the invoice and then the invoice end, both Money's acts made for the agreement; each needs the power sort for another layer's act (§4.2 `powers`, K3; section A). The ingredient is needed twice per taker, not once (INFERRED).
5. **`settlement` on the assent (candidate 3).** Draft 26's field holds "the evidence, from Money, that a payment was made" (5.9.1, TRACED); under his labels it would name a receipt. The field name is draft 26's and stays; what it names is Money's, to check with the redraft.

No sketch uses a field draft 26 lacks on the Agreements side; every NEW field I2 lists is on Money's side.

## The fifth candidate, on the Agreements side

The request derived from the assent: the Terms name a rail Module whose rule computes each taker's destination from the payee's standing key and the assent's act id; nobody signs per taker before payment.

- **Who signs.** The seller once (T); each taker once (the assent, 5.6.1(a)). No power, no act made for the agreement (TRACED).
- **What a filling gives.** What T gives (5.10.7); the destination is computed from T and the assent, so nothing that follows changes it (5.10.6, TRACED).
- **What the assent agrees to.** T's bytes, the rail Module included where it stands in Money's socket (point 3). The invoice, as "pay this, here", rests on the taker's own act, the assent: DubWeb's to show what that exposes (the seam with DubWeb).
- **Binds nobody alone.** Met: the obligation is T's; the computed destination binds nothing by itself (INFERRED).
- **Where it bends.** The assent must be made before the payment, since its act id makes the destination; so K5 fills on the assent, with the receipt as its proof of payment (5.10.2; K5's). A taker whose line forks makes two destinations; both tips stop until resolved (5.12.3), the payment's included: the taker's own (5.7.2, TRACED). The agreement dissolved while a computed destination is unpaid holds nothing open: no filling is held until K5 says so (5.5.3, INFERRED).
- **What the core would add.** Nothing on the Agreements side: draft 26's Money socket on the price is the place (5.9.2). Whether a computed "pay this", signed by nobody, is an invoice in his labels is Money's: his answer of 07:00 ("a condition that points to or creates one") leaves it to the redraft.

## By the elegance measure, the Agreements side

| Way | Acts per taker, and signers | Said twice | Online when a taker takes | Ingredient |
|---|---|---|---|---|
| Creates (candidate 1b, the fourth) | the taker's assent; an invoice signed for the agreement; an invoice end signed for it | the price | the power holder, for every taker | the power sort, used twice |
| Points to (candidate 3b) | the taker's assent | nothing, if T carries no `amount` | nobody | none on this side; point 2's answer |
| Derived (the fifth) | the taker's assent | nothing | nobody | none on this side; the rule sits in Money's socket (5.9.2) |

DubLaw's reading (INFERRED, a proposal): on the Agreements side the fifth is the most elegant of the five, and asks nothing new of Agreements; it costs a rail that can be paid while its payee is offline, which is DubPay's (I2's `costs.md`: not Lightning).
