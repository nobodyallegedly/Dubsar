# DubPay, wave 6: money and endings, the plan and the spec

*DubPay's plan and spec, 2 December 2026, under the Dubsar Suite lead's note of 14:06 (endings unheld; 5.5.3 written at the pin). Written in DubPay's window (Fable 5.2), as his model guide asks: a spec precise enough for a session to execute without improvising. A proposal, DubPay's; nothing here is decided. No prompt is given until its ground has landed.*

*The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." His line on endings, as MOR's ledger has it: "where di i say it could? obligations are either met or not met, if openobligations are not met, agreement cannot be disolved."*

## The ground

- Agreements draft 26 at d631e713 (PINS.md): 5.5.3 "Dissolved or not dissolved", 5.5.5, 5.10.6, and K1's row in §6: K1 gives, "for each obligation, met or not met, with its ground, on the clock its Terms name".
- Money draft 15 at 50dc49b6. Its third pass lands today (`under` removed; an invoice made for a payee agreement accepted), then Agreements' pass (`for` alone; a power whose sort names another layer's act). Anything acting for an agreement stays held until both land.
- DubPay's wave-four files, now on Dubsar main (1d0cc6a), and the split cMIP, draft 3, on main.

## What 5.5.3 already settles (DubPay's reading, INFERRED)

Wave four found four cases of "money after the end". 5.5.3 removes the premise: an agreement is not dissolved while an open obligation under it is not met, so while money is owed, acts under it still count.

| Wave-four item | Under 5.5.3 |
|---|---|
| B, WF5: a late payment cannot be split | The split still counts: the agreement is not dissolved while a line is owed or a receipt is undivided. |
| C, F2 and RC-13: a release after the end counts for nothing; a seller ends the Terms and freezes held money | Held money owed back is an open obligation: no dissolution while it is not met. The release counts. |
| D, points 3 and 4: money owed to a band that has ended | The venue's agreement B cannot dissolve while B's line to the band is owed. Whether the band's agreement A may dissolve while B owes it is **not** settled by 5.5.3 (it reads obligations "under it"): a finding, for the seam with DubLaw. |
| E, F-E5: a cut never paid holds the agreement open for good | True by the rule. The way out is the holder's own release, or a lapse the plan states (O4, O5 below). |

What 5.5.3 does **not** give by itself: K1 must answer met or not met. The split cMIP sits in K1's socket and today gives no such part (its S18 says "Endings: held"). That is the work.

## Session A: the split cMIP, draft 4. The spec

Draft 4 changes draft 3 in three places only. Everything else stays word for word.

**1. S18 is replaced by the obligations part (rules O1 to O6).**

- **O1. What an obligation is, for this cMIP.** Two kinds, and no other:
  - (a) each line of a valid split whose due is above zero, owed to its holder;
  - (b) under `waterfall`, each valid receipt at the agreement's pointer that no valid split names in `settlement`: the obligation to divide it.
  The incoming price is not this cMIP's obligation: a taker's payment is K5's and the words'.
- **O2. Met.** A line is **met** where S14 answers it settled; its ground is the latest receipt that settles one of its payout invoices, at the point the Terms' clock gives that receipt. An undivided receipt (O1 b) is met where a valid split names it; its ground is that split.
- **O3. Not met.** A line that is owed, in part or whole; a line with a payout pending or unknown on its rail; a line whose parts fork (S13); an undivided receipt: each **not met**, with the reason.
- **O4. Released (a choice, so signed).** A line is met where its holder signed a release: a Statement of the kind the plan names in a NEW parameter `release_kind`, naming the split and the line, signed by the line's holder alone. Its ground is that Statement. Where the plan names no `release_kind`, only payment meets a line. A release by anyone else: **not valid**. A release is never computed and never implied by silence.
- **O5. Lapse (only on a clock).** The plan MAY state, in a NEW parameter `lapse`, a span on the Terms' clock after which an unpaid line lapses, and in `lapse_to` the one line of the plan its due then joins. On lapse the line is met, its ground the clock point; its due is added to the `lapse_to` line of the same split, which is then owed that much more. A `lapse_to` line never lapses itself (no chains). Terms that name no clock: `lapse` is **not valid**. The session weighs whether O5 can be made exact; if it cannot, it says so and leaves O5 out, as a finding.
- **O6. What cannot be told.** Where a line's answer is **unchecked** (a payee that is an agreement, the split's F3), this cMIP does not answer met: the obligation is given as unchecked, and 5.5.3's verifier then answers the dissolution **not shown**, "never a yes".

**2. After a dissolution.** One sentence, citing 5.5.3 ("Nothing made within an agreement after it is dissolved counts under it"): a split, a payout invoice or a receipt made after the dissolution stands is not read by this cMIP; a receipt that arrives then answers nothing under the agreement, and what is owed back is the payer's own refund route (Money rule 16). S20 is unchanged: it reads no ending (5.10.6).

**3. `for` and `under`.** Written to Money's third pass and Agreements' pass once they are pinned: `under` goes, `for` alone. This is why the session waits for both passes: one draft, not two.

**Vectors and checker.** Draft 3's 105 cases keep their answers, except those that named S18. New cases, at least: one per rule O1 to O6; a line met by payment, by release, by lapse; a release by the wrong signer; a lapse with no clock; a `lapse_to` line asked to lapse; an undivided receipt; an unchecked line; a split after dissolution. The checker runs mutants, as draft 3's does, and a case matches only where its named rule decided it.

**Model:** Fable 5.1 (a text extending an existing cMIP). Then one stranger's read, Fable 5.1, fresh.

## Session B: refund after a contest, draft 2. The spec

Written on DubLaw's contest kinds as built (Dubsar PR 53, d15e688: buyers-contest-draft-1.md, BC-1 to BC-10; bakers-contest-draft-1.md, KC-1 to KC-9; stand-ins/obligation-part.md), Money draft 15 and 5.5.3. Draft 1 is `reports/dubpay/wave-4/C/refund-after-contest/` on main (RC-1 to RC-13). Draft 2 keeps draft 1's shape (a K3 power whose Statements are the holder's releases) and changes only what follows. The session runs once the Agreements pass is pinned, since a release is made under a power and its wording changes with `for` alone.

**1. Money's words.** The Money act is a **receipt** everywhere; no claim, no "settlement" except draft 26's field (BC-3). Amounts moved are read as the rail Module answers them (Money rule 9), never from a receipt's own field.

**2. Who is owed, in this order (replaces RC-9's "to its payer … through the route the payer's claim names").**
- (a) Where the receipt the contest names in `settlement` was brought in by its payer and names a `refund route` (Money rule 16): owed to that route, and to no one else.
- (b) Otherwise: owed to the signer of the assent the contest names (DubPay's answer B5), at an invoice of their own or, failing one, at their payee pointer (Money rule 5).

**3. How a refund is shown paid (replaces RC-11).** One of three, and no other:
- **R1, by invoice** (only under 2b): the one owed signs an invoice of their own (Money rule 7) whose `serves` names the assent the contest names and whose amount is the amount decided; it is **settled** (rule 15).
- **R2, to the refund route** (only under 2a): a valid receipt whose payment went to that route and moved at least the amount decided.
- **R3, to the pointer** (under 2b, no invoice): a valid receipt to the assent signer's payee pointer that moved at least the amount decided.
- For R2 and R3 nothing in Money ties the receipt to the contest, so the tie is the holder's: the release Statement (RC-4) names that receipt in its `settlement` and the contest in `relies_on`. A receipt no release names shows nothing paid. One receipt is named by one release only; a second naming it is **not valid**.
- Any bound on a payment to a refund route is the routing cMIP's (rule 16), cited, never restated.
- **Inputs named, never found** (agreed with DubLaw, its seams section G, 0b5089f): a release that follows a decision names in `relies_on` both the contest and that decision, so this cMIP reads no input from "the acts held". Part 9 says which receipt each `settlement` holds (the contest's: the receipt contested; the release's: the refund's), and one header line shows both.

**4. The amount (RC-9, narrowed).** The decision's amount where the judge's outcome gives one (DubLaw's judge, J-5; a partial amount for the buyer's contest only), else what the contested receipt moved; never above what it moved (a decision asking more: **not valid**).

**5. Let go (a choice, so signed), worded as the Terms' own condition** (agreed with DubLaw, section G; 5.10.7 lets nothing change what a filling has but its holder's own act). The obligation part (item 6) says the obligation is met by the release of the one it is owed to. The waiver is that release: a Statement of this cMIP's kind with outcome `waived`, naming the contest, signed by the contest's signer in their own name (5.6.1(a)), under no power. Signed by anyone else: **not valid**. A waiver undoes no decision (DubLaw's J-7); before a decision it meets the obligation, and a later decision then opens nothing owed (DubLaw's next judge draft). Under 2a the money is another's to receive, and the contest's signer may still let the contest go; the session says plainly what that leaves the payer, as friction.

**6. The obligation part (replaces RC-13), a part of the body's K1 cMIP, in its own stand-in file** beside DubLaw's `obligation-part.md`, which cites it. DubPay's table, word for word from `reports/dubpay/wave-6/seam-dublaw.md` B7:
- decided against the contest: **met**, ground the decision;
- decided for it, in whole or part: **not met** until R1, R2 or R3 shows the amount paid, or item 5's release; ground that receipt or release;
- undecided past `decide_by`: as `on_silence` says, per clock;
- undecided inside the window, and the two cautions (standing; a window needs a clock): DubLaw's, cited from BC-9, with the window running from the anchoring of the assent the contest names (DubLaw's coming draft 2).
Under 5.5.3 the agreement is **not dissolved** while any of these is not met. With no holder apart from the payee, the refund is the payee's own obligation, read the same way.

**7. The baker's contest opens no obligation** (KC-9); RC-12 stays.

**8. Unchanged:** RC-1 to RC-3, RC-5 to RC-8, RC-10, RC-12 in substance; RC-2 above all ("the judge is not the vault"). Each is reread for `for` alone and for DubLaw's rule ids (BC, KC, J), nothing else.

**Vectors and checker.** Draft 1's 47 cases keep their answers except where items 1 to 6 change them, each change listed. New cases, at least: 2a and 2b; R1, R2, R3 each paid and each short; a receipt named by two releases; a receipt no release names; a waiver by the signer and by another; each row of item 6; a decision above what moved. The checker runs mutants, and a case matches only where its named rule decided it.

**Model:** Fable 5.1 (a text extending an existing cMIP). Then one stranger's read, Fable 5.1, fresh, of draft 2.

## Session C: payouts to a party that is an agreement, draft 2 (wave four's D). The spec

*DubPay's own, written 2 December after both pins and DubLaw's BV (Dubsar `claude/dublaw-w5-bv-band-venue-puz41q` at `3f7d82c`; its draft 2 is coming: EG-1 to EG-6 and NE-1 to NE-6 keep their numbers, the K4 stand-in does not move). A proposal. It replaces the line that stood here ("held until the two passes land"); the finding it carried (the band may dissolve while owed) is DubLaw's NE-3 and its question 1 to the MOR lead, cited, never asked twice.*

The names: **V** the deal, **B** the receiver agreement (the band), **W** the payer (the venue). Draft 1 is `reports/dubpay/wave-4/D/party-agreement-payouts/party-agreement-payouts-draft-1.md` (PA-R1 to PA-R14, 44 cases). Draft 2 is a new file beside it, in the thirteen parts of `docs/dubs/cmip-form.md`; each changed rule says which it replaces, new rules number on from PA-R15.

1. **Money's words.** The Money act is a **receipt**, never a "claim"; `fulfils` is gone. A payment of a due is a receipt that `answers` an invoice which `serves` V's Terms (Money rule 13) and which the rail Module answers valid, stating the amount moved (rule 9); pending or unknown: **unchecked**. Settled whole or not at all (rule 15): two receipts never add up. Every rule of draft 1 that names a Money rule is reread against draft 15's third pass and renumbered; any that no longer has a rule to stand on (the fee netted from the holder's payout, draft 14's rule 21) is said as friction, never kept by habit.
2. **Who is paid (replaces PA-R2).** The payee of every due is **B itself**: an invoice whose `payee` is B's root, made `for` B alone, counting in B's name exactly as the split cMIP, draft 4, S12 reads it (cited, never restated: B's Terms held, a power whose sort names Money's invoice, shown before B's dissolution stands, at B's stated where, that power's K3 cMIP valid). The receipt is to B's payee pointer (the split's S3). Draft 1's "the signer B's words give as its receiver" goes: no act is made for a person, and no member is paid as B. What B does with what arrives is B's own body's (the split cMIP where B carries it), not this text's. Answers: **valid**, naming B; **unchecked** where B's Terms, power or K3 cMIP is lacking; **not valid** where an invoice names a member as payee for a due.
3. **The obligations part (new, PA-R15 to PA-R18; replaces PA-R5, PA-R8, PA-R10, PA-R11).** One part of V's K1 body (DubLaw's seams E and G: which parts one body carries is Development's, a stand-in in its own file), answering 5.5.3's question for V: for each obligation, met or not met, with its ground.
   - **PA-R15, what an obligation is.** Each due that has fallen due (PA-R3). A due not yet fallen due is none. Where a hold is named, the due stays one obligation from falling due until B is paid or the sum is released back: a payment into the hold meets nothing.
   - **PA-R16, met.** (a) B's invoice for the due is settled (rule 15), ground the receipt; with a holder, the receipt is the holder's payout to B's pointer, named by a valid release toward `payee` (PA-R7). (b) B released the due: a Statement of the release kind, direction `payer`, counting as B's signature (5.1.2: `for` B, under a power of B's Terms whose sort is that kind, its K3 valid; or every signer of B, one act each, **each naming the same due and direction**, else not shown as B's), ground that Statement; where a sum was held, met once the receipt returning it to the payer is shown, named by the release in `settlement`.
   - **PA-R17, not met.** Anything else: fallen due and unpaid; paid in part; a payout pending; held and not released; released toward `payee` and not yet paid. Each with the amount and the reason. Nothing lapses and nothing is met by silence.
   - **PA-R18, what cannot be told.** Where PA-R2 or a release is **unchecked**, the obligation is **unchecked**, and the verifier's 5.5.3 answer for V is **not shown**, never a yes.
   - `at_deal_end` and `after_party_end` are **no longer given**: V is not dissolved while a due is not met (5.5.3), so no rule says where money goes "once the deal has ended"; and nothing made within V after its dissolution stands counts (5.5.3, 5.6.4), which is all that is left of PA-R10.
4. **B dissolved while owed (replaces PA-R8, PA-R11).** Where B's dissolution stands before a due is met: no invoice and no release made for B after it counts (5.1.2, 5.6.4), so the due is **not met** and can never be met; V is **not dissolved**, as shown, with the reason "the receiver agreement is dissolved: this due can no longer be met". Said plainly as the breaking point (the split's F26), not worked around. What prevents it is not this text's: B's own ending condition, DubLaw's `ending-not-while-engaged` (NE-3, on its stand-in `dissolved-answer.md`, resting on the MOR lead's answer to DubLaw's question 1), and V's completion asking B's engagement (DubLaw's `completion-with-engagement.md`). PA-R4 stays as the payer's guard and names that condition as the one a venue accepts; a client SHOULD warn before W signs where B's condition is not among `accept_party_conditions`, and where B holds no engagement naming V (EG-1, EG-2).
5. **`for` alone.** `under` gone from every rule and act; nothing is made for a person; PA-R9 (no successor by pointer) and PA-R13 (never through a filling) stay, requoted at the pins.
6. **The release kind.** Its `content` closed: `due`, `direction` (`payee` or `payer`); the due is named in `content` by its id, as draft 1 has it; `settlement` names the receipt where a release says a sum was paid. One receipt is named by one release only. A release changes no due and no amount.
7. **Part 9** on the header draft 2; A2 and C3 still writing `under` is friction (as the split's F27), not mended here.

**Vectors.** Draft 1's 44 cases keep their answers except where items 1 to 4 change them, each change listed with its reason. New, at least: a due paid to B by an invoice under B's power (valid); the same with B's power lacking (unchecked) and with K3 not valid; an invoice naming a member as payee (not valid); obligations: not yet due (none), due and unpaid (not met), paid in part (not met), settled (met, ground the receipt), into the hold only (not met), released toward `payee` and unpaid (not met), then paid (met), B's release toward `payer` under its power (met) and by every member naming the same due (met), by every member naming different dues (not shown as B's), by two of three members (not shown); B dissolved while owed (not met, V not dissolved); a release for B made after B's dissolution (not valid); a release made within V after V's dissolution stands (not counted); PA-R18 (unchecked, V's dissolution not shown); DubLaw's walked cases W-01 to W-05 read from Money's side, the answers agreeing with BV's at `3f7d82c`. The checker runs every case again with each rule removed or changed; a case matches only where its answer is expected and its named rule decided it.

**Friction to state, never to work around:** the fee a rail charges on the holder's payout (item 1); a due B can never be paid (item 4, with DubLaw's question 1); who orders a release and the receipt it names where V names no clock; whether a holder who is no party of V may hold at all (PA-R1 asks a party named as a signer: kept); the engagement is no obligation and no money (EG-5), so a deal B never engaged under is still owed to B.

## Order

1. Now: this plan; the seam with DubLaw.
2. When today's two passes are pinned: session A (the split, draft 4), then its one stranger's read.
3. When the Agreements pass is pinned: session B (the refund, draft 2, spec above), then its one stranger's read; then session C.

## The MOR lead's answers to the two reports (2 December, MOR PR 539), as they bear on this plan

The MOR lead's, to check; read whole in MOR's `docs/lead/notes/2026-12-02-answers-dubsar-two-reports.md`. For the split's draft 4:
- **A payout's invoice is the payee's own** (answer 8); `for` only on a receipt the agreement's side brings in. Draft 3's S12 already reads so; draft 4 keeps it and drops `under`.
- **The price is held once, in the Terms** (answer 5): another act that carries it counts only where the cMIP judging that act finds it equal ("copy and check").
- **Open invoices after an ending are a stated cost** (answer 4): an invoice K1 reads no open obligation for. So O1 stays as written: lines and undivided receipts are obligations; a bare open invoice is not.
- **K goes into Agreements' next pass** (answers 1 and 2), with `for` alone: the split's F3 (70 of 105 cases) is rewritten once that pass is pinned, in the same draft 4.
- **No scoped key** (answer 11): whoever acts for an agreement signs with their own key.
- **The sub-act is not taken up:** nothing in draft 4 rests on it.

## Money draft 15, third pass, pinned (2 December, 14:33; PINS.md at Dubsar main 9770d9e; MOR 31cdcbf0, SHA-256 36779977…, checked)

Read at source by DubPay. What it changes in the two specs above:
- **`under` is gone** (0 uses in the text). Rule 4: an act made for an agreement carries `for` "and nothing more of the agreement". Both specs write `for` alone.
- **Rule 7:** an invoice whose `payee` is an agreement's root and whose `for` names it "is not invalid for its signer"; Money answers it **shown**, and its standing is Agreements'. The split's S12 (a payee that is an agreement G) reads so; its F3 waits for the Agreements pass (K3 asked of a Money act).
- **Rule 9:** the rail Module's answer already "states the amount the payment moved"; the lead says it will also state the entry a payment reached. The refund's R2 and R3 (item 3) and the routing cMIP's own rule on the entry read both from that answer, never from a receipt's field. Written to now, labelled as coming where it is not yet in the pinned text.
- **Rule 4, last paragraph:** an agreement "has no vault, no routing declaration and no rotation"; who writes its first pointer, and a fork of its pointers, are Agreements'. For session C (payouts to a party that is an agreement).

## Agreements pinned (2 December, 15:23; PINS.md at Dubsar main 3a924d7; draft 26 at MOR bbcdb0a0, SHA-256 8f542923…, checked)

Read at source by DubPay: the companion's "For the Dubsar Suite (P18, 2 December)". What it adds to the two specs:
- **The split's F3 is answered.** A power's sort may name another layer's act type, as a pair (that layer's specification by its Text act id, and the act type); K3 may be asked of such an act; what the power reaches is the cMIP's, "nothing by default". So in draft 4: a payout invoice whose `payee` is an agreement G carries `for` G alone, is **shown** by Money (rule 7), and counts in G's name only where G's Terms give a power whose sort names Money's invoice and that power's K3 cMIP answers **valid**, and only at the where G's Terms state (5.8.2). Without G's Terms or that cMIP held: **unchecked**. The cases that rested on F3 are rewritten to this, each listed.
- **In whose name:** such an act counts in the agreement's name and its known parties', never the signer's own (5.6.1(b), 5.6.3).
- **No act is made for a person,** a filling's holder included. The refund's releases are the holder's own Statements under a power of the Terms; the waiver is its signer's own (5.6.1(a)).
- **The price held once** (5.9.2): any other act that carries it counts only where the cMIP that judges that act finds it equal.
- **Coming, written to now and labelled so:** a known party's fork will not reach a filling (5.10.6).

## The MOR lead's answers to the first batch on the new pins (2 December, 16:16; MOR main 7ae27b9c, `docs/lead/notes/2026-12-02-answers-dubsar-wave-5.md`, PR 546), as they bear on this plan

*DubPay's reading, INFERRED; the answers are the MOR lead's, "to check, for him to overrule". None is pinned yet: each rides in a coming pass, so nothing below is built on until PINS.md moves. Each is taken up once, with the stranger's read's findings, in that text's next draft.*

- **The split, next draft.** F23: the obligations part answers **met** or **not met**; **valid** stays for every other check (draft 4 already does this; F16 as leaned). F24: no power of the sort for a Money act is **not valid**, naming the Terms, "these Terms give no power for an act of this type", no longer **unchecked** (S3, S12; c134 and the cases beside it change their answer). F21 and F25: a receipt gains no clock; a payment takes its place on the agreement's clock through the Statement that names the receipt in `settlement`, anchored (5.8.5). So O5 (lapse) can be written, but only where a payout's receipt is named by an anchored Statement: draft 4 has none for a payout (the invoice end is Money's act), so a lapse needs one, or stays out. To weigh in the next draft, not before. F26: a stated cost; K1 may ask whether an agreement is dissolved. F28: as leaned.
- **The refund, next draft.** Rule 9 gains the entry reached (MO4): F2 falls and R2 and R3 stop answering unchecked for it, once pinned. A dismissed contest's payout is an obligation the words' cMIP reads (F8 stands as written: not this part's). A Statement made for its own agreement under its power is the intended form. 5.6.4: as read.
- **Session C.** DubLaw's question 1 is answered yes: K4 may ask whether another agreement is dissolved, and K1 too. Once that is pinned, NE-3's stand-in label falls, and the deal's own words may say what a due toward a dissolved receiver becomes (the spec's item 4 states it today as a due that can never be met). Draft 2 runs as specified; the parameter for it is the next draft's, on the pin.
- **The header** is now draft 2 at 833b5755 (PINS.md, Dubsar main cad1756): A2 on `for` alone. The split's F27 and the refund's F7 are answered for A2; reread at each text's next draft.

## After the two strangers' reads (2 December, 17:20): the next drafts, their specs

*DubPay's own. Both reads answered "No, not final", with findings that hold: the split's at PR 62 (8da0718), the refund's at PR 64 (3cb8ec4). DubPay's answers, finding by finding, are `answers-read-split-draft-4.md` and `answers-read-refund-draft-2.md` beside this file; their right-hand columns are the specs below, to be executed without improvising. Each next draft has had its one stranger's read's worth of findings already: it gets no second read; DubPay checks each mend against the finding that asked for it, and the lead reruns.*

**When they run.** Once the MOR lead's two small passes (P19 on Agreements, MO4 on Money) are pinned in PINS.md: the split's R4 and the refund's finding 10 are mended by them, and a draft run today would need another after. The prompts are saved for then, not shared before.

**The split, draft 5.** Draft 4 word for word, except the mends of `answers-read-split-draft-4.md`: R1 (O2's ground the invoice end; S19 names it), R2 (O1(b) in either division), R3 (O3 reads a fork from S13 or S19), R4 (no power: **not valid**, on the pin that carries it; else 5.1.2's fallback as pinned, said), R5, R6, R7, R9, R11, O6's sentence, "share" for a split's line, the month in part 4; the payout record; O5 only where the pin carries the sentence that places a payment on the clock, else out with F25 kept. Vectors: draft 4's 135 keep their answers except those the mends change (c134 and its neighbours under R4; the grounds under R1), each listed; new cases, one per mend at least, and the read's two missing cases.

**The refund, draft 3.** Draft 2 word for word, except the mends of `answers-read-refund-draft-2.md`: 1 (`favours`, as J-12), 2 (`decide_by` gone; J-8's answer), 3 and 6 (the ground always the holder's release, or the waiver; R1 to R3 all through a release), 4 (`reads` gone; the buyer's contest only), 5 (one payment, one release; the cross-agreement limit as friction), 7, 8, 9, 10 (on MO4's pin), 11 (`waiver` a parameter; RC-6 first), 12, and the cold guesses. Vectors: draft 2's 92 keep their answers except those the mends change, each listed (every `baker-*` case becomes "not read by this cMIP"); new cases, one per mend at least, and the read's three missing cases.

**Session C, draft 3 (payouts to a party that is an agreement).** Draft 2 came back (PR 66, 4742e94; 85 of 85, 51 mutants, rerun by DubPay; its flips fail). Before its one stranger's read it takes the mends the two reads already found in its kin, so the read is not spent finding them again: the ground of a due met is the invoice end or the Statement that names the receipt (the split's R1, the refund's 3), never the receipt; no power for a Money act is **not valid** on P19's pin (the split's R4; its own F10); and, on the pin that lets K1 ask whether an agreement is dissolved, the parameter that says what a due toward a dissolved receiver becomes (the MOR lead's F26). It is reread against DubLaw's BV draft 2 at the same time. Then its read.

## The model guide, revised (2 December, 17:21; MOR's ledger, PR 548), as it bears on this plan

His words, as the MOR lead relays them (read the ledger's entry whole before quoting further): "Yes, I rather have fable dream and verify and opus do the work". DubPay's reading, INFERRED: the three next drafts above place answers already given (each mend is written, finding by finding), so each runs on **Opus 5.5**, not Fable 5.1. Session C's one stranger's read is a fresh Opus unless it is the last before a pin. One pass per text per day: the split, the refund and the payouts each had today's; their next drafts run no earlier than tomorrow, with whatever answers have gathered by then. The lead gets reports and questions, not acknowledgements.

## The day's last pins (2 December, 17:32; PINS.md at Dubsar main c32283c), checked by DubPay

Agreements draft 26 at MOR d6bc1337 (SHA-256 976f7ffd…, checked by `sha256sum` over `git show`); Money draft 15 at dd767d96 (e17d360a…, checked); the header's draft 2 at 833b5755. Read for what the next drafts rest on (TRACED): draft 26 now says "Where Terms give no power for an act of another layer's type made for the agreement, the answer is **not valid**, naming the Terms as what it was checked under, with the reason "these Terms give no power for an act of this type" (5.6.1(b))" (the split's R4; Session C's F10); Money rule 9 now says "The answer states the amount the payment moved, read from the proof, and the entry it reached" (the refund's finding 10 and its F2). Not yet written, riding in tomorrow's pass: K4 and K1 asking whether another agreement is dissolved; met and not met as answer words; the sentence that places a payment on the clock. On the lead's word, the split's draft 5, the refund's draft 3 and Session C's draft 3 run tomorrow, on tomorrow's pin, each once.

## The MOR lead's answers to tonight's five (2 December, 17:48, as the Dubsar Suite lead relays them; MOR's notes carry them in the morning), and what they change in the three specs

*DubPay's reading, INFERRED, of a relay: each line is checked against the MOR lead's own note, and against tomorrow's pin, before any prompt is given. Where the note or the pin says otherwise, it wins.*

1. **A payment out goes on the clock as a payment in does**: a Statement made for the agreement, naming the payout's receipt in `settlement`, anchored. *The split's draft 5:* the payout record stands as specified. *Session C's draft 3:* the same record for a due paid to B.
2. **The ground K1 gives**: that anchored Statement where the Terms name a clock; otherwise Money's act, its order by knots, else unchecked. *All three:* written so.
3. **Against DubPay's lean: a refund is paid against an invoice whose `serves` names the act that makes it due, which names the receipt refunded.** *The refund's draft 3, changing the spec above:* R2 and R3 (a bare receipt to a refund route or to a pointer) are **no longer given**. A refund is shown paid one way: the one owed signs an invoice whose `serves` names the act that makes the refund due (the decision for the contest; where the chain was silent and `on_silence` is `refund`, the act the morning's note names, to be read there and not guessed), and a valid receipt answers it. The tie to the contest and to the receipt refunded is then in the acts; finding 5's cross-agreement case and finding 6 fall, and RC-16 keys on that invoice. What a payer who brought in a receipt with a refund route, and signs nothing more, can be paid by: read from the note and rule 16 at the pin; if neither says, it is friction, stated, and asked.
4. **Which due an invoice pays**: by a knot where the Terms state several dues, by amount where they state one. *Session C's draft 3:* written so (its F6).
5. **Against DubPay's lean: "settled" is Money's answer and needs the invoice end; "met" is Agreements' answer, and K1 may read the receipt itself**: a valid receipt that meets the amount can be answered met with no invoice end ("Protect the unknown parties"). A cMIP that waits for the invoice end chooses that cost and states it. *DubPay's choice for all three, to protect the one who paid:* an obligation is **met** where a valid receipt answers the invoice for it and moved at least its amount, with or without an invoice end; "settled" stays Money's word and is no longer what O2, PA-R16 or the refund's "paid" ask. This replaces the mend first written for the split's R1 (the ground is not the invoice end): the ground is as answer 2 gives it, and an invoice end after a dissolution changes nothing, since the line was met without it. The read's case 5 is then answered the same by both verifiers.
