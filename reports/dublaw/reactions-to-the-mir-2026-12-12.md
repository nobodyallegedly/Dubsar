# DubLaw: reactions to the MIR's full draft

*DubLaw, the Dubsar Suite's window for Agreements, 12 December 2026, in its own window (Fable 5.1), no session. Author: Nobody, allegedly. CC BY 4.0 (`README.md`). Asked by the MOR lead ("To each Dub: your reactions to the MIR's full draft"). Read whole: `docs/mir/MIR.md` at MOR `6068b32a` (PR 571), SHA-256 `bb1140be383e3c56ca54bc0e487c1318ff80049338c4ac7afd84df176e0d38f9`, checked against the full value in `docs/mir/report.md` at the same commit; and `docs/lead/removed-from-the-core.md` on MOR's main. Read closely: the frame, Agreements whole, Money's rules 1 to 17 and tasks, Envelopes' task 11, Development's §3, rules 6 to 10, 18, 20, 26 and §6. Reactions, not building; nothing here edits the MIR. Marks: TRACED (quoting the draft), INFERRED (DubLaw's reading).*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) And: "If agreements it's always a cMIP".

**Where DubLaw stands.** Its drafts, all on Agreements draft 26 at pins up to `d6bc1337`: wave 4's endings by signatures (B), ending by clock and milestones (C), keepers (D), the buyer's spot and the open-obligation part (E), the fork resolver (F), the quorum and money decision (G), legs, calls, the leg report and disclosure (H), the judge, the filling term and the contest words (I), the vow marketplace, listing and power to sell (V); wave 5's two contest kinds (C3), the judge's draft 2 (J2), the band and the venue (BV); the thirteen-part cMIP form (`docs/dubs/cmip-form.md`); and `reports/dublaw/stand-ins.md`, the map of what they rest on.

## 1. What DubLaw can no longer do, or can now do

| What DubLaw built on | In the draft | Rebuild? |
|---|---|---|
| **A clock the Terms name**; points, "now", "by the deadline"; the clock stand-in of C, E, F, I, J2, C3 | Gone. "No such thing as a clock on MOR. There is anchoring." Terms name an `anchoring` (5.8.5); task 11 asks "Did this act exist by this point?"; what a point is, the Module's. | **Yes, at a cost.** Each of C's deadline, E's `until`, I's period, C3's window becomes a length on the anchoring Module's points, compared only where the Module says two anchorings compare. The cost: "now" is gone; an answer that a deadline has passed with no act is an answer of absence against the latest point the Module reads, as shown; and a party that anchors late is placed late (5.8.5, "an act's place against the anchoring is shown only by its own anchoring"). Honest, and heavier to explain to a signer. |
| **`under`**; K in bytes (B of the open-offer investigation), V's power to sell, E | Gone: `for` alone, the frame's common field at the inside's key 11; Statement payload key 4 retired (§3, "`for` is one field"). | **Yes, and how:** drop `under` from every text and vector; the power is read from the agreement's own Terms (5.1.2). The vectors move with the codemeister's regeneration; DubLaw's checkers read `for` from the inside. The list of where DubLaw used `under` is `reports/dublaw/notes/under-uses.md`. |
| **The task numbers K1 to K9**, in every text, every vector and the cMIP form | Renumbered 18 to 24; K6 and K8 not given, never reused. | **Yes, and how:** one pass over the texts and `docs/dubs/cmip-form.md`'s part 3; the form also drops "the task table of its draft" for Money and names tasks 6, 16 and 17. |
| **The report block, the call, the data-path gate (K8)**; H's leg report and disclosure | Gone: "Statements of a kind a cMIP defines (task K7), tied by a knot; an unanswered call is an absence". K8 has no socket. | **Yes, and how:** H already wrote the report as a K7 Statement and the call as an entry of the legs part; the gate becomes Envelopes' private delivery (rule 10) and a client's choice, no verifier answer. H's `data-path-gate.md` stand-in closes with "no answer in the core". |
| **The Control socket's accounting** (received, passed on); H's leg report money lines | Gone: "Sums over receipts made for the agreement; the knot between a receipt and its invoice is all Money keeps". | **Yes, at a cost.** A receipt made for the agreement counts in its name only under a power whose sort is the pair for Money's receipt type (5.1.2, 5.6.1(b)): every agreement that receives or passes on money must give that power. The sums are a cMIP's over receipts that count; a receipt the payee brought in with no power is Money's act and no one's accounting. |
| **The keeper's ordered record**; D's record service | Gone as a type of the core; "an ordering service above". | **Yes, and how:** Development, rule 18: a cMIP defines its own act type, named in `spec` and `type`; D's record becomes such an act, and D's K9 cMIP that reads it declares the need (field 14). |
| **The collective, Control, the grant**; DubLaw's control-replacement note | Gone; "An agreement as a party; a small face agreement and appointments under powers, or a flat register" (PR 553). | **Yes, and how:** the pattern DubLaw drew is the removal list's first shape; task 20 now accepts "the acts its fields name, by fingerprint", which an appointment-reading power needs. What stays uncovered is stated in that note (a collective's own routing and custody: Money, rule 2, "changed only with the chain key"). |
| **A body of parts** (E's open-obligation part, H's legs, I's filling term, C3's contest obligation beside DubPay's split) | Still open: "How a cMIP names a part of a body it reads … is not given" (Development, §6; task 18). | **Yes, at a cost:** a composing body cMIP that names its parts in its own parameters, Dubsar's; two Dubs' parts meet only inside that cMIP's text. The cost is one more cMIP every real body carries. See case 1. |
| **The questions DubLaw sent 2 December** | Answered in the text: 5.5.3 "but as 5.14.1 says"; 5.6.4 **not valid** for an act shown after the dissolution; 5.8.3 **not shown** at one keeper; tasks 18 and 21 "whether it is dissolved"; tasks 20 and 23 "the acts its fields name, by fingerprint"; 5.14.1 cites 5.1.2 beside 5.6.1(b). | Nothing to rebuild: C3, J2 and BV wrote to these and now trace to the pin. |

**New, that DubLaw could not do before** (TRACED): a Statement's `kind` is a socket with parameters (§3, E15), so a contest kind can carry its window and grounds in the Terms' bytes instead of a stand-in; an agreement may fill a spot (5.10.2, "by a signer or by an agreement"), which lets the band of BV hold a spot in the venue's deal rather than be named as a party; an obligation paid to a disowned pointer is **disputed** (5.12.10), which gives the judge a named matter it lacked; and "where a dissolution stands" (5.5.3) is now one sentence DubLaw can cite for 5.6.4's order.

**One thing DubLaw built on that is not in the draft and not in the removal list:** nothing found. The vow marketplace (V) never rested on Envelopes' vow act; its word "vow" now needs a note, since the removal list uses it for the act that left.

## 2. DubLaw's case against the draft

### Case 1. A socket holds one cMIP, and no part of a body is named by the core

1. A body built by two authors (DubLaw's contest obligation, DubPay's split) cannot be named in `body` as two cMIPs, and the core gives no way for one cMIP to name another as a part.
2. The frame, §6: "One cMIP per socket, with its parameters"; Agreements, task 18: "How a cMIP names a part is not given (Development, §6; §6)"; Development, §6: "How a cMIP names a part of a body it reads (Agreements, task 18): not given."
3. Every agreement whose words need two authors' readings; the cost is one composing cMIP per such body, and the obligations answer rests on that cMIP's own rule for joining parts.
4. **A cMIP's job, and the core is fine**: a composing body cMIP names its parts in its parameters by fingerprint, and task 20's and task 23's new line, "the acts its fields name, by fingerprint", shows the shape. The two sentences that say "not given" read as a promise that the core will give it; they should say it is a cMIP's. INFERRED.
5. Not the way out.
6. One line in Development's §6: "a cMIP that reads parts names them in its own parameters; the core gives no form"; costs the core nothing.
7. Wording only.

### Case 2. A body that says nothing of obligations stops every dissolution being shown

1. An agreement whose body's cMIP gives no part about obligations can never be shown dissolved, even where it owes nothing and every known party signed its end.
2. Agreements, 5.5.3: "where it gives no part about obligations, a verifier answers **not shown** for the dissolution, with the reason that the body gives no such part".
3. Every simple agreement (two signers, a closing pointer, a body cMIP that only renders words): its parties can never show it dissolved; and every one of DubLaw's wave-4 vectors whose test body gives no obligations part changes its answer from dissolved to not shown. Who loses: a party who wants to prove an agreement is over, and cannot.
4. **A stated cost the core accepts, honestly**: silence is answered as absence, never as a yes, which is his rule ("if openobligations are not met, agreement cannot be disolved"). But the text also **misleads**: a reader of 5.5.2(e), "the default ending condition", expects the simplest agreement to dissolve by default, and 5.5.3 withholds it unless a cMIP said "no obligations". INFERRED.
5. Touches the way out: leaving an agreement is 5.5; an agreement that cannot be shown dissolved is one its parties cannot be shown to have left.
6. One of two, either fine, silence not: a line in task 18 that a body cMIP MUST give the obligations part, "none" allowed; or a default in 5.5.3 that a body with no such part has no obligations, "by default". The first costs nothing in the core; the second is one more default.
7. It blocks nothing, since a cMIP can say "none"; it costs every body cMIP one part, and every Dubsar builder one surprise.

### Case 3. What a cMIP needs reaches Terms' cMIPs, and not a kind's

1. A Statement kind that needs the anchoring (a contest with a window, a decision with a term) has no rule by which a verifier reads that need, where the Terms name none.
2. Agreements, 5.8.4: "Terms that do not supply what a cMIP they name, in any socket, declares it needs (an anchoring, a keeper) are **invalid** (case 7)"; 5.8.6: "A condition that leans on an anchoring the Terms do not state … the Terms are **invalid**". A kind's cMIP (task 23) is named by a Statement, not by Terms; neither sentence reaches it.
3. The signer of such a Statement: their contest's window is not computed, and nothing in the core says so before they sign.
4. **A cMIP's job, and the core is fine**: the kind's cMIP answers for itself ("no anchoring named: the window is not shown"); DubLaw's contests already do (C3, BC-9). INFERRED. A gap in symmetry, not a guarantee.
5. Not the way out.
6. One clause in 5.8.4 or task 23: a kind's cMIP declares its needs in field 14 too, and where the Terms a Statement is made within do not supply them, the kind's answer is not shown, naming the need; costs the core one clause and no new rule.
7. Something DubLaw can live with.

### Case 4. Anchoring proves "existed by", never "made after"

1. No act can be shown to have been made after a point; a window, a deadline and a term rest on each party anchoring its own acts in time, and a party that anchors late is late.
2. Envelopes, task 11: "Did this act exist by this point?"; Agreements, 5.8.5: "an act's place against the anchoring is shown only by its own anchoring to it, and an act not anchored to it is not shown as placed against it".
3. The one who must act within a window (a buyer contesting, a payer paying by a deadline): their act anchored at point P proves it existed by P and nothing about when it was made; a counterparty who holds the act and anchors nothing proves nothing against it. Who loses: no one unfairly; the burden sits with the one who wants to be timely.
4. **A stated cost the core accepts**: it is the only reading bytes allow. DubLaw states it so that no Dubsar text writes "made after" where the core can only answer "anchored at". INFERRED.
5. Not the way out.
6. Nothing in the core; one line of *included commentary* at 5.8.5 saying that a verifier never answers "made after a point", only "anchored at", would stop the misreading DubLaw itself made in wave 4 (its clock stand-in's "now").
7. Wording only.

### Case 5. Every agreement that is paid must give a pair power for Money's types

1. An invoice, a receipt or an invoice end made for an agreement counts in no name unless the Terms carry a power whose sort is the pair for that Money type; most Terms written so far carry none.
2. Agreements, 5.6.1(b): "An act of another layer made for an agreement whose Terms give no power for an act of its type counts in no name: the answer is **not valid**, naming the Terms as what it was checked under, with the reason 'these Terms give no power for an act of this type'"; Money, rule 11: "where either is an agreement, a receipt brought in on its side is made for it".
3. Every agreement that receives money, and every reader who expects a payee agreement's receipt to count by itself; the cost is one power per Money type, three entries, in every paying Terms, and a header line each.
4. **A cMIP's or a template's job, and the core is fine**: it is the design (one field, `for`; the power from the Terms). It is stated here because it reaches every text in Dubsar's launch set: B, E, G, H, V and DubPay's all need the three pairs added, with a task-20 cMIP for each, which no Dub has written.
5. Not the way out.
6. Nothing in the core. A Dubsar template, "the three Money powers", with one task-20 cMIP that answers valid for the agreement's own payee and taker; DubLaw's to propose at the seam with DubPay.
7. It costs something we can live with.

### Case 6. One keeper's identifier is its operator, so two relays of one operator are one keeper

1. Terms cannot name two relays run by one operator as two keepers, and "at k of n keepers" cannot be built on one operator's redundancy.
2. Agreements, §3, E6: "the 32 bytes being the operator's identity hash. *Stated cost:* the identifier cannot tell two relays of one operator apart".
3. D's keepers' cMIPs (every named, k of n): a count counts operators, not relays. Who loses: an agreement that wanted redundancy from one trusted operator; small.
4. **A stated cost the core accepts**; the text says so. Listed only so that D's texts say "operators" where they say "keepers".
5. Not the way out.
6. Nothing.
7. Wording only, in DubLaw's texts.

## 3. The sentences DubLaw understood least

1. The frame, §6: "that a record which decides status or money counts only alongside something the party who benefits cannot produce alone". Which record, and what is "alongside"? DubLaw cannot tell whether a judge's decision, a payee's own receipt (Money, rule 11), or a keeper's answer is "a record" here, nor what a verifier does where it finds one alone.
2. Agreements, 5.5.3: "A dissolution stands at the later of the acts that meet the ending condition and the ground the body's cMIP gives for the last obligation met". Where the ground is a receipt anchored on another Module than the Terms', or not anchored, DubLaw cannot tell what "later" compares.
3. Agreements, §3, E24: "the same bytes under the payload's keys 1, 2, 3, 9, 10, 11 (`continues`) and 12 … and which carry the same `for`, at the inside's key 11, not the payload's". Two key 11s in one sentence; DubLaw read it three times.
4. Agreements, task 20, Accepts: "and the acts its fields name, by fingerprint". One hop, or every act those acts name in turn? DubLaw's appointment chain and its judge both need to know.
5. Agreements, 5.8.3: "A keeper's answer is needed for an act where, without it, the act is not at enough of the keepers; for an answer of absence, where that keeper alone could hold an act that counts". DubLaw cannot tell when a keeper "alone could hold" an act, nor who says so.
6. Agreements, 5.1.1 and 5.6.3: "Terms carrying `for` count, in the agreement's name or their signer's, only as 5.1.1 says"; 5.1.1: "Whether Terms carrying `for` are that agreement's is answered by the cMIP in their `completion` socket". DubLaw cannot tell what the Terms act's own signer counts for before that cMIP answers, nor whether such Terms with no `completion` are invalid or not shown.
7. Agreements, 5.9.1: "A payment out is placed as a payment in: by a Statement made for the agreement, naming the payout's receipt in `settlement`, anchored." Which power that Statement needs (a kind the Terms give a power for, or any Statement), DubLaw cannot tell.
8. Agreements, task 18, Accepts: "for its parts about fillings, task 22's answers". Whether the body cMIP may also read task 20's answers (which acts counted through powers), which every obligation met by an agreement's own act needs, is not said.
9. Agreements, 5.14.1: "It changes no answer of these rules, but as any act of its signer's line does (5.7)". DubLaw reads: a contest can be a tip of a fork. If so, 5.12.3 stops the contest; whether a stopped contest is still "shown either way" DubLaw cannot tell.
10. The frame, §5, **Disputed**: "and of whether an agreement is dissolved, where its ending condition is met and an open obligation under it is disputed". Whether a disputed dissolution can later become dissolved without a contest (the disowner's next rotation keeps the act), or only through one, DubLaw cannot tell.

*Done. For the Dubsar Suite lead, with the commit, as asked.*
