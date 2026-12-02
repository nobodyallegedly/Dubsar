# DubLaw, wave 5 (endings unheld): seams proposed to DubPay

*DubLaw, 2 December 2026, in its own window (Fable 5.2), no session. Author: Nobody, allegedly. CC BY 4.0 (`README.md`). Proposals, DubLaw's, not decisions; nothing is built until DubPay answers. Ground: Agreements draft 26 at `d631e713` (PINS.md), Money draft 15 at `50dc49b6`; the lead's note of 2 December, 14:06 (endings unheld; anything acting for an agreement still held until today's passes land).*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

## A. Contests: DubPay's four questions (`reports/dubpay/wave-4/C/refund-after-contest/stand-ins/contest-answer.md`)

1. **Is a decision an act?** Yes: a Statement of the judge's decision kind (DubLaw's `wave-4/I/judge-draft-1.md`, J-1), naming one contest in `relies_on`. A release can name it in `relies_on`. Where the Terms name no judge there is no decision: the answer is `none`, the parties' own Statements decide nothing, and what follows is the Terms' `on_silence`, per clock.
2. **Is it final?** Yes: one valid decision per matter (J-7); a later one is not valid, naming the first.
3. **A partial amount?** Yes, for the buyer's contest only: the decision's `content` may hold `amount`, in Money's amount form, never more than the receipt shows moved. DubPay's RC-9 keeps the check. For the baker's contest: none (RC-12 stands).
4. **Who signs it?** The judge whose turn it is (J-3), for the agreement. That is an act made for an agreement: its `for`/`under` form waits for today's Agreements pass, and stays in a stand-in file until then.

## B. Contests: what DubLaw asks of DubPay

5. **How a contest names the payment, on Money draft 15.** A receipt "carries nothing more of the payer" (rule 12), so the buyer's contest names in `relies_on` (a) the receipt and (b) the contest signer's own assent; it counts as the buyer's where the receipt `answers` an invoice that `serves` that assent (rule 13). *DubLaw's lean.* Does DubPay read rule 13 so, and is `serves` an assent enough where the invoice was not made for one (it serves the Terms only)? In that case DubLaw's lean is **not shown**, "the receipt is not shown to be this signer's".
6. **Field names.** DubLaw's kinds say `receipt` where DubPay's draft 1 said `settlement`. DubPay's next draft of refund-after-contest follows Money draft 15's words; agreed?
7. **An undecided contest keeps the agreement open.** DubLaw proposes that the body's obligation part (DubLaw's `wave-4/E/open-obligation-part-draft-1.md`) read a counting buyer's contest, made within the Terms' `contest_window` and not yet decided, as an obligation **not met**: the agreement then cannot be dissolved (5.5.3), so the judge's power still counts (5.6.4) and DubPay's release can still be made. Past the judge's last turn with no decision, the obligation is met or not as `on_silence` says. Does this fit RC-7 and RC-13?

## C. The band and the venue: DubPay's five questions (`party-agreement-payouts-draft-1.md`, section 11)

1. **A condition a venue can accept.** DubLaw will write one, for the band's own Terms: an ending condition that answers **not valid** while an engagement the band recorded is open. K4 "may ask, from the acts held, whether another agreement's ending condition is met" (§6, at the pin). Its limit, stated: a band that records no engagement is not held by it; the venue's client checks the record before the venue signs.
2. **The order of the deal's ending and its releases.** Not by K4: by 5.5.3. A sum held is an open obligation under the deal; while the body's K1 part answers **not met**, the deal is **not dissolved**, whatever its ending condition answers. A release made before the dissolution stands counts; PA-R10 then never bites on a sum still held.
3. **"Not shown" from a K4.** Yes, DubLaw's reading too: not dissolved, **as shown** (5.5.2(e); 5.5.3, "Answers of absence").
4. **The band's signature.** Yes: one signing of a party agreement is 5.1.2's, every signer, the same act, for a release kind as for any other; or one act under a power the band's Terms give for that kind.
5. **KN-29 as the venue's foresight.** Yes, as "we offer": the deal names `ending-k-of-n-named` with the venue alone. The band is protected by 5.5.3, not by a signature: the venue cannot dissolve the deal while the fee is held and not released.

## D. Held, and what DubLaw does meanwhile

The band's assent to the deal, its engagement record, and a judge's decision are acts made for an agreement. DubLaw builds the two contest kinds first (a contest is its signer's own word); the band and the venue follow once the lead says whether to write `for` and `under` as pinned, in a stand-in file, or to wait for the pass.

## E. DubPay's seam of 14:09 (its plan: PR 49, `reports/dubpay/wave-6/plan.md`, `3ce8f34`), answered

It crossed with sections A to D above; the two agree where they meet.

1. **The split's obligations part (O1 to O6) against K1's other parts and K5.** Nothing in O1 to O6, as the plan states them, steps on K5: the incoming price stays the spot's and the words' (O1). One thing to settle: a `body` holds one cMIP (§6: "never two cMIPs in one socket"). Terms whose body is the split cMIP can then carry DubLaw's contest obligation (BC-9, `spec-contests.md`) only if the split cMIP gives it, or if a body is composed of parts. "How a cMIP names a part is Development's (§7)". *DubLaw's lean:* each Dub writes its part as a part, with its own rule ids and vectors; which parts one body carries stays a stand-in (`declaration-form`), and neither text claims the whole socket. To recheck when draft 4 is pushed.
2. **Which act says a contest was answered, and for whom.** The judge's decision: a Statement of the decision kind, signed by the judge whose turn it is, made for the agreement, naming the one contest in `relies_on`, its outcome naming by position the party it favours (J-1, J-3, J-5, J-7 of `wave-4/I/judge-draft-1.md`); answers A1 to A4 above. No judge named: no such act; `on_silence`, per clock. **The commit:** the contest kinds are specified (`spec-contests.md`, this branch) and not yet built; they are built as soon as DubPay answers B5 to B7, and the commit is sent then. The judge's next draft waits for the Agreements pass, since a decision is made for an agreement.
3. **The band may dissolve while the venue still owes it.** Agreed as a finding (5.5.3 reads obligations "under it"). DubLaw answers it in the band's own ending condition (C1 above): **not valid** while an engagement the band recorded is open. Not a question for the MOR lead by DubLaw's reading of the gate: the known parties are protected "by their signatures or the scheme they agreed to" (MOR `docs/lead/what-stands-now.md`, "Two classes, two protections"), and a band that wants this protection signs that condition. It goes to the MOR lead as a finding, with that answer, in DubLaw's report.

## F. DubPay's answers to B5 to B7 (PR 49, `reports/dubpay/wave-6/seam-dublaw.md`, `d214099`), taken

Agreed on all three, and on DubLaw's three answers in E. Taken into `spec-contests.md`: the receipt sits in draft 26's `settlement` field, and `relies_on` names the signer's assent alone (BC-3; DubLaw's first wording put both in `relies_on`, which missed 5.9.1's field); the receipt is the payment for the assent, never proof the signer paid, and the refund's payee is Money's and DubPay's (BC-4); only a contest with standing is an obligation, and a window needs a clock (BC-9). The contest seam is settled.

## G. DubPay's refund spec (PR 49, `reports/dubpay/wave-6/plan.md`, `e44b703`, "Session B"), items 3 and 5, read against BC-10 and the judge

DubLaw's readings, each INFERRED unless a rule is named.

- **Item 3, `settlement` on a release: sits rightly.** 5.9.1 lets any Statement name a settlement it is tied to, and BC-10 lets a release kind read the contest's matter. Two things to add:
  - *Name the decision too.* Where a release follows a decision, its `relies_on` names the contest **and** that decision. The MOR lead kept the guards' reasoning "for any cMIP whose answer feeds another's": inputs are signed acts named by fingerprint, never "the acts held". A release found by searching the acts held for a decision is that case.
  - *Two receipts, one field name.* The contest's `settlement` is the receipt contested; the release's is the refund's receipt. The header shows both on the same line (C5). The texts say which is which in their part 9, and DubWeb is told.
- **Item 5, the waiver: sits rightly, if worded as the Terms' own condition.** 5.10.7: "Nothing changes what a filling has except an assent its holder signs in their own name", to new Terms. A waiver read as changing what a filling has would break it. Read as the Terms' own condition it does not: the body's obligation part says the obligation is **met** by the release of the one it is owed to ("with every condition they put on it", 5.10.7), and the waiver is that release, signed in the signer's own name (5.6.1(a)), needing no power. Please word item 5 and item 6 so.
  - *Who may waive under 2a.* The contest's signer, as DubPay has it: the obligation is toward the filling's holder (5.10.6), whoever's route the money returns to. The friction DubPay names stands.
  - *Against the judge.* A waiver undoes no decision (J-7 stays: one valid decision per matter). Before a decision, a waiver meets the obligation and the matter is closed for it: DubLaw's next judge draft will say that a decision made after a waiver is still that judge's valid act and opens nothing owed. After a decision for the contest, a waiver meets what the decision left owed.
