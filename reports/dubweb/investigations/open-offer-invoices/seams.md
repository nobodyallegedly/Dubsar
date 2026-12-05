# Open-offer invoices: DubWeb's seams, proposed

*DubWeb's proposal, 30 November 2026, for the investigation the Dubsar Suite lead ordered (`reports/lead/investigations/open-offer-invoices.md`, branch `claude/lead-open-offer-invoices`, 26cfcee). To settle with DubPay and DubLaw, through Nobody, allegedly, before anything is drafted. Nothing here is built on Money's form.*

## DubWeb's part, as the order gives it

From the round's acts: what takers were shown before paying, in each pattern (manual invoices, batches of invoices, answerers that invoiced on their own), and where it went wrong; then what each candidate would let a taker see. Written as one section, `reports/dubweb/investigations/open-offer-invoices/section.md`, for DubPay's report to quote whole.

## With DubPay

1. **One list, DubPay's.** DubPay gives one file listing the round's invoices and the payments that answered them, each act id in full, each marked manual, batch or answerer, with the code that picked them, so it can be rerun. DubWeb counts from that list and makes no classification of its own, so the two sections cannot disagree on what an invoice was.
2. **What "shown before paying" means, DubWeb's.** For each payment: the acts the taker could have fetched before paying, and from them whether the price, the payee, the Terms and the signer were there, and whether the signer could be checked. "Before" comes only from a keeper's record or an anchor, never a feed's numbering (principle 7); where neither exists, the count says "as far as I can see" and how many keepers.
3. **The split on cost.** DubPay says what each candidate breaks on a push rail and a pull rail, and what each rail's proof costs a payer's privacy (its Modules). DubWeb says what a client can show the taker before paying, and whether principle 10 holds in the display. Neither repeats the other.
4. **One set of sketches.** DubPay writes each candidate as a sketch in field names first, labelled a sketch; DubLaw and DubWeb test the same sketches, by the same field names.

## With DubLaw

1. **The split on each candidate.** DubLaw says who signs, what a filling gives and what an assent binds under draft 26. DubWeb says what of that a taker's client can show before paying: the signer and whether it was checked, the Terms fetched by hash, the header's lines, the big warning. DubWeb quotes DubLaw's reading where it needs it and does not judge it.
2. **The open spot.** Where a candidate's invoice is completed by the taker's assent, DubLaw says whether that assent is the taker's own act; DubWeb shows what that act exposes of the taker, before and after paying.

## Sessions, once the seams are settled

- **A (Mac, reads `_research/` only):** counts from DubPay's list what takers were shown before paying, by pattern, with rerunnable code; results here, citing the data by path, never copying it.
- **B (cloud):** what each sketch would let a taker see, against the same list's failures.
- **C (cloud, a different model):** a stranger's read of A and B against the acts and the sketches, before the section goes to DubPay.

A and B wait for DubPay's list and sketches; C waits for both.

## Settled with DubPay (30 November)

DubPay's answer, through Nobody, allegedly: one pattern list and one script, its I1 (Mac), sorting the round's invoicing into manual, batch, answerer and other, and counting the invoice side; DubWeb's session reuses that script, at the commit I1 pushes, and edits none of it, so the round is counted once. DubPay's I2 writes the candidates as sketches in field names, with each rail's privacy cost (`reports/dubpay/investigations/open-offer-invoices/I2/candidates.md`); DubWeb reads them for what each lets a taker see, and against principle 10. DubWeb's section at the path above, quoted whole. DubWeb's sessions start once I1 and I2 have pushed; DubPay says when. Agreed by DubWeb, as proposed.

## DubLaw's proposal (PR #9), and where it differs from DubPay's

DubLaw proposes one set of names and no shared sketch: Money's side in the ground note's labels (invoice, receipt, invoice end), marked "Money's, to check with the redraft"; Agreements' side in draft 26's §4 field names; each Dub sketches only its own side; any other field marked NEW, listed once in DubPay's report. It puts "what the taker's privacy pays" with DubWeb, and DubLaw's and DubWeb's sections first, side by side.

DubPay proposed I2's sketches first, each rail's privacy cost in them, and DubWeb's sessions after I1 and I2.

DubWeb's lean, to settle among the three:
1. **Names: DubLaw's rule.** DubWeb sketches its own side (what a taker's client shows) in those names, and does not wait for I2's sketches. I2's candidates, when pushed, are read against DubWeb's side, and any mismatch is a NEW field.
2. **Counting: still I1's script.** DubWeb's count session waits for I1 only, so the round is counted once.
3. **Privacy: split by what it is.** What each rail's proof costs a payer is DubPay's, in I2, since the rail Modules are its (the lead's settlement of 30 November). What the taker's privacy pays in each candidate, as a whole, is DubWeb's section, citing DubPay's rail figures and not redoing them.
4. **Order:** DubWeb's sketch reading runs beside DubLaw's; DubWeb's count follows I1.

## Settled among the three (30 November)

DubPay's answer, through Nobody, allegedly: DubLaw's four points agreed, with DubWeb's lines kept where they meet. No shared sketch; each Dub sketches its own side, Money's in the ground note's labels ("Money's, to check with the redraft"), Agreements' in draft 26's §4 names, any other field NEW, listed once in DubPay's report. A rail's proof cost to the payer's privacy is DubPay's; what a client shows the taker, and principle 10 there, is DubWeb's. A fourth candidate is announced through him first. DubLaw's and DubWeb's sections run side by side; DubWeb's A counts from DubPay's I1 list; its B reads DubLaw's and DubPay's sketches once pushed; DubPay's report quotes both sections whole; DubPay arranges the stranger's read of the whole report. DubPay says when I1 and I2 have pushed. Agreed by DubWeb.

## DubLaw's answer (30 November)

Through Nobody, allegedly: "With DubLaw" agreed as written, widened by one line: DubLaw's section says, for every candidate, which act of the taker's, if any, the invoice rests on, and whether it is the taker's own. DubWeb's B shows, from that one answer per candidate, what the taker exposes before and after paying. DubLaw's session A starts once DubPay's I2 has pushed. Agreed by DubWeb.

## DubPay's last word (30 November), which stands

DubPay's I2 writes each candidate once, whole, in `reports/dubpay/investigations/open-offer-invoices/I2/candidates.md`, by DubLaw's naming rule. DubLaw's A tests those sketches from I2's commit and writes what draft 26 would need beside them in its own `A/sketches.md`, never rewriting DubPay's text; its section at `reports/dublaw/investigations/open-offer-invoices/A/section.md`. DubWeb's A waits for I1 only, reusing its script. DubWeb's B reads I2's sketches and DubLaw's `A/sketches.md` and `A/section.md`, and writes beside them only what a taker's client would need to show, marking any such field NEW; it rewrites neither. DubPay gives I1's and I2's commits when pushed. This replaces "each Dub sketches its own side" above where they differ.
