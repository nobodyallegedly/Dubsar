# Split, draft 2

Built on Money draft 15 (d0f77ae1) and Agreements draft 26 (6b058a9a), drafts, not a frozen core.

> **WARNING: not to be used bare.**
>
> Nobody, allegedly: **"This version of agreements is not to be used bare. Big warning needs to be placed on it."**
> And: **"If agreements it’s always a cMIP"**
>
> This cMIP is a draft written on drafts. It plugs into Agreements' task K1, the words (§3). Every stand-in it rests on is in a file of its own under `stand-ins/`, never in this text. Nothing here is a rule of the core.

*DubPay's session W5-B2, 30 November 2026. A proposal, DubPay's, for the Dubsar Suite lead and, through it, the MOR lead; it decides nothing. Draft 1 (`split-draft-1.md`) stays as it is. Author: Nobody, allegedly, with machine help. Licence: CC BY 4.0 (`LICENSE-DOCS`). The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His words on Money, as Money draft 15 quotes them: "all we have are invoices and receipts, invoices can then be marked as settled or not".*

*Ground: Agreements draft 26, MOR PR 292, `docs/agreements-from-scratch/draft-26.md` at 6b058a9a (SHA-256 58ad8a2f…eff3, checked against `PINS.md` by `sha256sum`): §3.1, §3.2, §3.6, §4, 5.2.2, 5.5.3, 5.8.6, 5.9, 5.10, 5.13, §6; Money draft 15, MOR PR 509, `docs/money-redraft/MIR-money-draft-15.md` at d0f77ae1 (SHA-256 1994a93f…4452, checked), with its report; the MOR lead's answer on the split's task, MOR PR 513, `docs/lead/notes/2026-11-30-answers-mo1.md` (read whole; on MOR main at 36fb8c6); the header, draft 1, MOR PR 433 at 96bd525e; MOR's `docs/lead/principles.md` and `docs/lead/what-stands-now.md` at main 36fb8c6. Marks: TRACED (to a rule or line, quoted or named), COUNTED (by the checker, rerunnable), INFERRED (DubPay's reading). Used is not checked.*

## In plain words

An agreement (a film, a band, a vow sold by a marketplace) receives money at its own pointer. This text says how that money is divided among those the agreement owes, to the last unit, and how anyone can check it. The division is written in the agreement's own Terms, beside its words: this text is the program that reads the words, and the plan of the division sits next to it, as its settings. It uses only Money's three statements: each person's share is paid against an **invoice of their own**, answered by a **receipt**, and closed by an **invoice end**; each share is settled or not settled, by itself. A share nobody has paid stays owed in its holder's name until a later act closes it. Who acted for the agreement is Agreements' to answer; this text reads that answer and never gives it. It moves no money and holds none.

What changed since draft 1: draft 1 did not know where it plugged in, and invented a place for the plan. The MOR lead answered: in the words' task, K1. So the plan now sits in the socket of the Terms' `body`, and the invented place is gone.

---

## 1. Title

**Split, draft 2.** Working name in the vectors: `cmip-split-d2`, a test label, not a fingerprint (`stand-ins/encoding-keys.md`). Draft 1's label was `cmip-split-d1`.

## 2. The warning

In the box above, first. His two lines, quoted exactly.

## 3. The task it plugs into: K1

**The answer.** The MOR lead, 30 November 2026 (MOR PR 513), quoted: "**Split:** no new task. Draft 26 holds the split in the words (5.9.2: "Anything more (a split, a price per unit, payouts) is in the words and the cMIPs"), so the split cMIP plugs into K1, the words' task; Money keeps only the knot (rule 13). K8 is not reused." *TRACED.*

**K1, as draft 26 §6 has it**, quoted:

| # | Task | The socket (field) | Its one question | Accepts | Produces | Where the output is used | Trust |
|---|---|---|---|---|---|---|---|
| K1 | Body | Terms: `body`, the cMIP beside the words | What do these words say? | the Text act `body` names, by its act id (5.2.2) | a reading for people, and any parts for machines that other cMIPs and these grammar rules read: among them whether what a filling gave still applies, with its ground, on the clock its Terms name (5.10.6, 5.5.3) | §5.2, 5.5.3, 5.10.6, 5.10.7 | none: format only |

And §4.2's row for the field: `body` holds "the act id of the Text act that carries the words (§5.2), and the socket for the cMIP that says how to read them. The socket is the task (K1); the act id names an act, not a cMIP, and is no task (header: C4; D1 for its socket)". *TRACED.*

**Where the plan sits.** In K1's socket: the receiving agreement's Terms name this cMIP in `body`, beside the act id of their words, with the plan as its parameters (draft 26 §4: "Every socket holds a cMIP by fingerprint, with its parameters, which only that cMIP reads"). The split is the cMIP of the words. In the vectors: `body: { text, cmip, params }`, the inner names stand-ins for the encoding's (`stand-ins/words.md`). *TRACED* (the field); the inner names, a stand-in.

**One cMIP, two sockets.** This cMIP fills K1 in the receiving Terms and K7 in each split it reads: a split is a Statement whose `kind` names this cMIP (§7, S2). Draft 26 §3.1: "One cMIP may fill several sockets, of one act or of many; it is then asked each socket's question apart." *TRACED.*

**What goes.** Draft 1's lean socket, `split_socket`, a field draft 26 does not give (draft 1, F2), is gone from the text and from every case of the vectors (COUNTED by the checker: 12 Terms acts, 0 carrying it). Its stand-in, `stand-ins/task.md`, is marked "answered: K1 (the MOR lead, 30 November)" in place, and kept.

### 3.1 What K1 changes in the rules

- **Where the plan is read from.** From the parameters of the cMIP in the Terms' `body` socket, and only where that cMIP is this one (S1). Never from the words themselves: the grammar does not read them (5.2.2), and this cMIP reads its parameters, not prose. The words are where a person reads the plan (the header's C4, §9); that the words and the parameters say the same is checked by nothing (F17). Because an agreement has no versions (5.5.1), a plan is never changed: another plan is another agreement. *TRACED* (5.2.2, 5.5.1, §4); the reading, *INFERRED*.
- **What 5.10.7 gives the split.** 5.10.7, quoted: "An unknown party's filling (§3.2) has exactly what the Terms its proof names give, as their K1 cMIP reads them (task K1), with every condition they put on it." (DubPay's brief shortens this as "what a filling has is the Terms' alone".) This cMIP is that K1 cMIP. So: (a) a role line is filled only by a filling whose proof names the Terms whose plan the split reads; a filling under other Terms has what those Terms give, and fills no line here (S7) [c85]; (b) "Nothing changes what a filling has except an assent its holder signs in their own name": a later agreement with another plan never changes the line of a referrer who filled a spot under the earlier Terms; what that line is once the earlier agreement has ended is held (S18); (c) K1 must answer "whether what a filling gave still applies" (§6, 5.5.3, 5.10.6): this cMIP answers it for the role lines it reads (S20) [c82, c83, c84, c86]. *TRACED* (the quotes); (a) to (c), *INFERRED*.
- **What 5.9.2 gives the split.** Its home: "Anything more (a split, a price per unit, payouts) is in the words and the cMIPs": the split and its payouts are the words' cMIP's, not Money's (Money keeps the knot, rule 13). And the price is "held once": the Terms' `amount` is matched with what came in, once; a payout is never matched against the price (F9's lean now has a ground). Money draft 15's report ("For Agreements" 1) notes that 5.9.2's "the payment matches the Terms (Money, §2)" points at a Money rule that does not exist; this cMIP does not read the price at all: R is what moved (S3). *TRACED* (the quotes); the reading, *INFERRED*.
- **Rule 6 is not crossed.** Money draft 15, rule 6: the payment cMIP is named by the rail Module, and "Nothing else names it: no field of an invoice, a receipt or an invoice end, and no field of the Terms an invoice serves." This cMIP is no payment cMIP: it divides receipts the payment cMIP has already checked. Its being in `body` names no payment cMIP. Draft 1's §3 sentence, that rule 6 kept the split out of K1's parameters, read the Money report's item ("K1's stand-in exception (b) for payment-side cMIPs ends") too widely: that item is about payment-side cMIPs. *TRACED* (the quotes); the correction, *INFERRED*.
- **Whether K1's answer words fit what the split answers.** Money's words are read, never given: **settled**, **not settled** (rule 15), **as shown**, and a rail Module's **valid**, **invalid**, **pending**, **unknown** (rule 9). The words this cMIP gives are draft 26's (§3.6): **valid**, **not valid**, **unchecked**, **shown**, **not shown**, **fork**, **invalid** (beneath only), with **as shown** and **per clock**. Where they fit, and where not:
  - S20's answer is K1's own named check (§3.6, *A task's output*: "whether what a filling gave still applies (K1)"): **valid** or **not valid** fits exactly. *TRACED.*
  - A split's **valid** or **not valid**, and a payout's, are this cMIP's checks of acts against the plan. §3.6 lists, for K1, only the filling's check, and says **valid** "is said of every check made under a socket … and of nothing else". K7's row produces "the meaning of `content`", no check. Whether a split's match is a check made under K1's socket is friction, F16, not worked around: draft 2 keeps the words draft 1 gave and asks.
  - A line's **settled** or **not settled** is Money's word on each payout invoice, read, and this cMIP's answer for the line only as the sum of those it reads (S14): the word is Money's, the line is this cMIP's. *INFERRED.*

## 4. Parameters (the plan)

The parameters of the cMIP in K1's socket, read only by this cMIP (draft 26 §4). Amounts are in the unit's smallest part (Money, Definitions, **Amount**). Shares are whole millionths. Unchanged from draft 1 but for where they sit.

| Parameter | Type | Meaning |
|---|---|---|
| `service` | an identity | who signs each split for the agreement, and pays the payouts for it (S2, S15) |
| `unit` | a unit, by its Text act's id | every amount divided and paid; nothing converts (conversion is task 7's) |
| `division` | one of the words `waterfall`, `play_count` | which division S5 to S9 apply |
| `top` | list of (`line`, `to`, `share`) | waterfall: off-the-top lines, in order; `to` an identity or an agreement's root |
| `fee` | (`to`, `max`) | the service's own fee line, at most `max` millionths of what came in; the split states it |
| `roles` | list of (`line`, `share`, `spot`) | waterfall: role lines, in order; `spot` the role in `parties` whose K5 answer fills it |
| `owners` | (`of`) | waterfall: the root of the agreement whose stake divides the owners' line (`stand-ins/stake-as-given.md`) |
| `cut` | (`to`, `share`) | play-count: the service's cut, off the top of each receipt |
| `model` | one of the words `pro_rata`, `user_centric` | play-count: how a month divides |
| `creators` | list of identities | play-count: the creators, in order; the order breaks ties |
| `module` | an identity | play-count: who signs the use record (`stand-ins/use-record.md`) |
| `hold_below` | a value in `unit` | a due below it is held, owed, until gathered (S13, S14) |
| `rail_fee` | one of the words `service`, `receiver` | who bears a payout's rail fee (S16) |
| `max_fee` | a value in `unit` | under `receiver`: the most rail fee one line bears; absent, none |

## 5. Accepts and produces

| | |
|---|---|
| **Accepts** | as K1: the Text act `body` names, by its act id; as every socket's cMIP (§6): its parameters (the plan), the acts held, and the answers of the clock the Terms name. Beyond those, it reads: one split (a Statement, §7, S2); the receipts it names and Money's answers on them (rules 5, 9, 11); Agreements' K3 answers on acts made for an agreement (§5.6); for role lines, the K5 answer of the role's spot and the Terms its proof names (5.10.7); for S20, the ending condition's answer (K4); the stake as given (stand-in); for play-count, the use record and each receipt's anchoring on the Terms' clock; the payout invoices, their receipts and invoice ends. K1's row lists none of the answers in this last part (F14). |
| **Produces** | as K1: whether what a filling gave still applies, for each filling of a role the plan names, with its ground (S20): **valid**, **unchecked**, *as shown*; as this cMIP's parts for machines: for a split, **valid** or **not valid**, naming this cMIP and the first rule it fails, or **unchecked**, with the lines it computes; for each payee's line: **settled**, **not settled**, **not shown** (owed, with the amount), **unchecked** or **fork**, *as shown*, each its own result; for a payout invoice: **valid** or **not valid** under this cMIP; for a receipt that came in: **shown** divided, or **not shown**, owed whole, *as shown*. A reading for people it does not produce: the words are read by people directly (§9). |
| **Never produces** | whether an act counts in an agreement's name (K3's); whether a spot is filled (K5's); whether the agreement is ended (K4's); a rail's answer (the rail Module's, rule 9); settled or not settled itself (Money rule 15, read). |

## 6. What it declares it needs

In plain words, in `stand-ins/declaration-form.md` ("stand-in: declaration form, waits for Development"), unchanged: **no keeper**; **a clock**, the one the Terms name, only under `division = play_count`; **a use record** of the module the plan names, under `play_count`; **the stake as given**, under `waterfall`. Draft 26's 5.8.6 can name only "a clock, a keeper"; the use record and the stake have no form there. Under K1, Terms that name this cMIP in `body` with `play_count` and no clock are **invalid** (5.8.6), beneath [c79]. *TRACED* (5.8.6); the gap, *INFERRED*.

## 7. The rules a verifier or client applies under it

Every answer names **"split, draft 2"** and its rule (S1 to S20). A split, a line, a payout and a filling are each answered alone. Where a rule follows wave four, it says so. Rules changed from draft 1: **S1** (the socket), **S7** (5.10.7), **S19** (the socket's name), **S20** (new). The others are draft 1's, word for word but for the socket's name.

### The split, and what came in

- **S1. The plan (MUST).** A split is asked of this cMIP only where the Terms it is made within name this cMIP in K1's socket, their `body`, beside the act id of their words; the plan is that socket's parameters. Parameters missing `service`, `unit` or `rail_fee`; a share outside 0 to 1,000,000; `top`, `roles` and `fee.max` summing above 1,000,000; an unknown word: every split under it is **not valid**, naming S1 [c20]. *Follows W4-D's PA-R1.*
- **S2. The split act (MUST).** A split is a Statement within the agreement's Terms (`terms`), its `kind` a socket naming this cMIP (K7), carrying `for` the agreement's root and `under` its Terms, signed by `service`. Another signer, or another `for` or `under`: **not valid**, naming S2 [c10]. Whether it counts in the agreement's name is Agreements' (5.1.2, 5.6.1(b), task K3): this cMIP reads K3's answer and never gives it. K3 **not valid**: the split is **not valid**, naming S2 and the K3 cMIP [c11]; K3 **unchecked**: **unchecked**, naming S2 [c12].
- **S3. What came in: the knot (MUST).** Under `waterfall`, the split names the one receipt it divides in `settlement` (draft 26, 5.9.1; "`settlement` names a receipt", Money draft 15 report, "For Agreements" 3). Under `play_count`, it names each receipt of the month, and the use record, in `relies_on` (5.13.2). These are Agreements' fields on this cMIP's own act: Money gains no field. Each receipt divided MUST be valid on its rail (rule 9), count under rules 5 and 11, land at a pointer made for the agreement (`paid` naming a payee pointer whose `payee` is the agreement's root, rule 4, counted in its name by K3), and be in `unit`. A named act not held: **unchecked** [c13]. A rail answer pending or unknown: **not shown**, with that reason [c14]. A receipt invalid, failing rule 5 or counting for nothing under rule 11, paid elsewhere, or in another unit: **not valid** [c15, c16]. What came in, R, is the amount the rail Module's answer states (rule 11, last bullet; rule 9), not the invoice's, and never the Terms' price (5.9.2). A receipt that came in and that no valid split names is **not shown** divided, *as shown*, owed whole [c17]; one a valid split names is **shown** divided [c18]. *Follows W4-B's P10.*
- **S4. One payment, one split (MUST).** Two splits of the same Terms whose receipts show one payment (rule 11: "two proofs of one payment are one payment, counted once") are each **not valid**, naming S4 [c19]. Within one split, receipts of one payment count once [c81]. *Follows W4-B's W9.*

### The division

- **S5. Order (MUST).** A split states its lines in this order: each `top` line, in the plan's order; the `fee` line; each role line, in the plan's order; the owners' line, last, holder by holder in the stake's order. Under `play_count`: the cut, then each creator in `creators`' order. Lines of zero are not stated. The right lines in another order: **not valid**, naming S5 [c06]. *Follows W4-B's W1.*
- **S6. The integer rule off the top (MUST).** Each `top` line and each role line is `floor(R × share / 1,000,000)`. The fee line is what the split states, to `fee.to`, at most `floor(R × fee.max / 1,000,000)`; above it, **not valid**, naming S6 [c09, c65]. What the floors leave falls to the owners' line. *Worked* [c02]: R = 1,001, the distributor at 150,000: `floor(150.15)` = 150; the 0.15 goes on. *Follows W4-B's W2.*
- **S7. Role lines, by the spot's answer, under the Terms its proof names (MUST).** A role line is filled for X where the K5 answer of the role's spot, for the buyer's assent the incoming invoice serves, is **valid** with X its holder, and the filling's proof names the Terms whose plan the split reads: read, never decided (W4-E's R1; draft 26, 5.10.2, 5.10.7). A filling whose proof names other Terms has what those Terms give, and fills no line here: the line falls to the owners' line [c85]. Several holders share the line equally, each `floor(line / n)`; what is left goes to the owners' line [c04]. A spot not filled: the line falls to the owners' line [c01]. K5 **unchecked**: the role line and the owners' line cannot be computed, and the split is **unchecked**, naming S7 [c05]. A verifier names, with each filling, the Terms its proof names (5.10.7): a role line's ground names them. *The referrer's cut (W4-E) is such a role line, paid by the split.* *Worked* [c85]: R = 1,000, distributor 150, fee 10, Lea's filling under other Terms: the referrer's 50 falls to the owners' line, O = 840: **504 and 336**.
- **S8. The owners' line (MUST).** O = R − the `top` lines − the fee − the filled role lines. Each holder of the stake as given (`stand-ins/stake-as-given.md`) is paid `floor(O × part / total parts)`; the k units left go one each to the k holders with the largest remainders `(O × part) mod total`, ties broken by the stake's order. *Worked* [c02]: O = 851, Ana 600,000 and Ben 400,000: 510.6 and 340.4, floors 510 and 340, one unit left, to Ana: **511 and 340**. *Worked* [c62]: R = 902, fee 100, O = 802, parts 400,000, 300,000, 300,000: 320.8, 240.6, 240.6, floors 800, two left: m1 (0.8), then m2 over m3 (0.6 each, m2 first in the stake): **321, 241, 240**. No stake held: **unchecked**, naming S8. *Follows W4-B's W5.*
- **S9. The play-count division (MUST).** Under `play_count`: (a) a receipt counts for month m only where its own anchoring to the clock the Terms name places it in m (draft 26, 5.8.5): another month, **not valid**, *per clock* [c75]; no such anchoring, **unchecked** [c76]; (b) the split names exactly one use record signed by `module` for m, else **not valid** [c77]; two such records that disagree, **unchecked** [c78]; (c) the cut is the sum of `floor(v × cut.share / 1,000,000)` over the receipts, the pool the rest; (d) `pro_rata`: each creator `floor(pool × plays / all plays)`, the units left by largest remainder, ties by `creators`' order; a month with no plays, equally [c71, c72, c80]; (e) `user_centric`: each listener's own receipts, less their cut, by that listener's plays, listeners in ascending order of identity; a listener is the `to` of the invoice the receipt answers (Money's invoice field); receipts whose invoice names no `to`, or a listener with no plays, form one pool divided pro rata [c73, c74]. Terms that state no clock: the Terms are **invalid**, beneath (5.8.6), and this cMIP gives no answer [c79]. *Worked* [c72]: 111 in, cut 11, pool 100, three creators with one play each: 33.33 each, floors 99, one left, the tie to `id-a`, first: **34, 33, 33**. *Follows W4-B's P1 to P7.*
- **S10. Sum (MUST).** The lines stated sum to R exactly; otherwise **not valid**, naming S10 [c08].
- **S11. The match (MUST).** A split is **valid**, naming this cMIP, where S1 to S10 hold and every line it states is the line computed. Otherwise **not valid**, naming the first rule it fails, in this order: S19 and S18 (beneath, and held); S1; S2; S3; S4; then S6, S7 and S8 under `waterfall`, or S9 under `play_count`; S16; S10; S5; S11 [c07, c63]. Whether "valid" may be said of this check under K1 is F16. *Follows W4-B's W7.*

### The payouts

- **S12. Each payout is an invoice of its own (MUST).** A payout is paid against an invoice that: is signed by its `payee` (Money rule 7), or, for a payee that is an agreement G, carries `payee` G's root, `for` G and `under` G's Terms (rule 4), and counts in G's name only where K3 answers **valid** for it (draft 26, §5.6; task K3: cited, never answered) [c66, c67, c68]; `serves` the receiving agreement's Terms (rules 8, 13); is in `unit`; and names in `refs` (the Envelopes field, a knot: draft 26, 5.13.1) the split or splits whose lines it pays. An invoice that lacks one of these is no payout under this cMIP: **not valid**, naming S12 [c32, c33, c35]; a split it names not held, **unchecked** [c34]. An invoice signed by another than its payee is **invalid** by Money's rule 7, and this cMIP is not asked [c30]. *Who signs:* the payee asks to be paid; the service never signs a payee's invoice (rule 7), so a share whose holder signs nothing stays owed (S14).
- **S13. Dues, parts and gathering (MUST).** A payee's **due** in a split is the sum of its lines there, less the rail fee the split states it bears (S16). A payout invoice naming one split pays a part of the due: "An invoice paid in parts is several invoices" (rule 15) [c26]. One naming several splits **gathers**: its amount MUST equal the payee's dues in all of them [c57, c58]; otherwise **not valid** [c59]. Payout invoices of one payee naming a split whose amounts together exceed the due are each **not valid**, naming S13 [c36, c37]. An invoice from one with no line in a split it names: **not valid** [c31]. The sum is this cMIP's, over invoices: Money does none.
- **S14. Each line its own result (MUST).** A line is **settled**, *as shown*, where the valid payout invoices that pay it are each settled (Money rule 15, read) and come to its due [c25, c26]; **not settled**, *as shown*, with what is still owed, where some are not settled or they come short [c38]; **not shown**, *as shown*, owed in its holder's name, where no valid payout invoice is held [c27], with the reason "held below `hold_below`" where the due is below it [c56]; **unchecked** where an invoice end names a receipt not held [c41], though Money answers that invoice not settled, *as shown* [c42]. An unpaid line stays owed in its holder's name, is never spread to another line, never kept, never netted against another line, until a later act closes it. One line's answer never changes another's. *Follows W4-B's W10 and W11, W4-E's R12.*
- **S15. Who pays, and in whose name (MUST NOT).** The receipt answering a payout invoice may be brought in by its payee, or by whoever paid it: for the agreement, it carries `for` and `under` (rules 4, 11). This cMIP MUST NOT read who paid: a line rests on its invoice's settlement alone (rule 15), and a receipt carries nothing more of the payer (rule 12). Whether a receipt made for the agreement counts in its name is Agreements' (§5.6, K3), cited and never answered [c45]; a Money-only client shows it **shown**, naming what it is for and under (rule 4) [c46, c47].
- **S16. Fees (MUST).** The service's fee is the `fee` line (S6). A payout's rail fee: under `rail_fee = service`, the payer bears it, the payee invoices its whole due, and a split stating a fee borne is **not valid** [c55]; under `receiver`, the split states each line's `fee_borne`, at most `max_fee`, else **not valid** [c54], and the payee invoices the line less it [c51, c52], since a receipt short of its invoice settles nothing (rule 15) [c53]. *This is draft 14's rule 21, "payouts net of fees", rebuilt on draft 15's rule 15.*
- **S17. Batches (MUST).** One rail payment carrying several payouts, as draft 15 leaves it (report, "What needs a choice" 4: "one receipt answers one invoice; several from one payment are the split cMIP's"; the MOR lead, 30 November: "As leaned"). (a) Several payees in one transaction: where the rail Module answers each output a payment of its own (rule 11), each receipt answers its own invoice; no batch is needed [c48]. (b) One payment for several dues of one payee: one invoice gathers them (S13) [c58]. (c) Several receipts of one payment answering several invoices: one payment, one count; rule 11 says which counts; this cMIP reads no share of a payment and adds no batch field; the other invoices are not settled [c49, c50]. "Two receipts never add up" (rule 15) [c40].

### Where the text stops, what is beneath, and K1's own part

- **S18. Endings: held (MUST).** Money after an agreement ends is not written ("Obligations end, agreements dissolve", to write). Where a split, a receipt it divides, or a payout invoice is not shown before the ending of the agreement it is made for (draft 26, 5.6.4, 5.13.4), this cMIP gives no answer: **unchecked**, naming S18, the reason "held: money after an agreement ends is not written" [c24, c69, c70]. This covers a payee agreement that has ended (W4-D's after_party_end), held likewise; and S20 after the ending [c83].
- **S19. Beneath (MUST).** A split **invalid** under the grammar (5.7.1) and a **fork** of the service's line (5.7.2) are not asked of this cMIP [c22, c23]. Two invoice ends for one payout invoice: its line is a **fork** until a later act ends it (draft 15 report, question 3; the MOR lead, 30 November: "As leaned: a fork, shown") [c43]. An invoice end signed by another than the invoice's signer closes nothing (rule 14) [c44]. A verifier that lacks the cMIP in K1's socket answers **unchecked** (draft 26 §6) [c21].
- **S20. What a filling gave: K1's own part (MUST).** Asked whether what a filling gave still applies (draft 26 §6, K1; 5.5.3, 5.10.6), this cMIP reads K5's answer on the filling and the Terms its proof names (5.10.2, 5.10.7), and answers for a filling of a role the plan of those Terms names: the plan states no end for a role line, so where the ending condition (K4, read) does not answer the agreement ended, what the filling gave still applies: **valid**, naming this cMIP, *as shown* (5.5.3: answers of absence) [c82]; where K4 is **unchecked**, **unchecked**, naming S20, never a yes [c86]; where K4 answers it ended, held with endings: **unchecked**, naming S18 [c83]. For a spot the plan names no line for, what else the words give is not this cMIP's to read: **unchecked**, naming S20 [c84] (F13). It never answers **not valid** for a filling it holds: no act it reads shows that what a filling gave has stopped. So no agreement is shown dissolved on its word while a line it reads could still be owed (5.5.3; and his line, in MOR's `docs/lead/principles.md`, quoted whole: "where di i say it could? obligations are either met or not met, if openobligations are not met, agreement cannot be disolved."). *New in draft 2: K1 asks it.*

**Qualifiers:** *as shown* on every line, receipt, settled answer and S20's valid; *per clock* on S9(a). Never *disputed* in this draft.

## 8. What it never does

It moves nothing and holds nothing: it reads acts and answers. Two sets of guarantees lie beneath it (DubLaw's addition to the form, agreed 30 November): **Money draft 15's**, beneath every act this cMIP reads; and **draft 26's §6**, beneath only where an act counts in an agreement.

### 8.1 What Money draft 15 keeps beneath it

| Money's guarantee | How this cMIP leaves it whole |
|---|---|
| **Rule 8: an invoice binds nobody** ("An invoice alone binds nobody, addressed or not") | what is owed is read from the split, made under the Terms, never from an invoice: a payout invoice asks, and binds neither the service nor the agreement; the incoming invoice binds no buyer; a line stays owed in its holder's name because the plan and a valid split say so, not because an invoice was signed (S12, S14) |
| **Rule 15: Money does no sums** ("Money does no sums: two receipts never add up to one invoice's amount") | every sum here is this cMIP's own, over lines and invoices (S6 to S10, S13), and named as its own (F10); it never adds two receipts toward one invoice, and reads settled or not settled whole, invoice by invoice (S14, S17) |
| **Rule 12: a receipt carries nothing more of the payer** | it never reads who paid (S15); user-centric reads the incoming invoice's `to`, a field the payee chose to fill (S9(e), F6) |
| Rule 4: for an agreement | an act made for an agreement counts in its name only by K3's answer, read (S2, S3, S12) |
| Rule 5: the payee accepts its rails | it divides only receipts that count under rule 5 (S3); it never names where a payout lands: the payee's own pointer, routing and rule 3 do |
| Rule 7: who signs an invoice | every payout is its payee's own invoice, or its agreement's under its Terms (S12); the service signs none |
| Rule 11: who brings a receipt in; one payment, one count | it reads Money's answer on which receipt counts; it never splits one payment into shares (S4, S17) |
| Rule 13: a payment names what it answers | it reads the knot rule 13 gives (receipt to invoice to Terms) and adds none to Money (S3, S12) |
| Rule 14: who closes an invoice | it reads invoice ends as rule 14 counts them (S19) |

### 8.2 What draft 26's §6 keeps beneath it, where an act counts in an agreement

§6, quoted: "Beneath every cMIP, these grammar rules keep what no cMIP may break: who signed (§5.1, §5.4, §5.6, §5.7), what names what (§5.13), a fork (§5.12), the stated where (§5.8), an anchoring (§5.8), and the unknown party's protection (§5.10, 5.5.3)." They hold beneath this cMIP for the agreement's own acts (the Terms, each split) and for a Money act only as far as it counts in an agreement's name (rule 4, K3). A payout invoice to an identity, its receipt and its invoice end count in no agreement's name: Money's guarantees alone are beneath them (8.1). *TRACED* (the quote); the line between, DubLaw's addition, read.

| Draft 26's guarantee | How this cMIP leaves it whole |
|---|---|
| Who signed | a split counts only signed by `service`, in the agreement's name only where K3 says (S2); an act made for an agreement, only by K3's answer (S3, S12, S15) |
| What names what | knots in fields only: `body`, `settlement`, `relies_on`, `refs`, `serves`, `answers`, `closes`, `settled by`; never `content` read as a knot (5.13.1) |
| A fork | never asked of a tip; two invoice ends a fork, never chosen between (S19) |
| The stated where | every *as shown* rests on the acts held, at the where the Terms state (5.8.2) |
| An anchoring | a month is placed only by a receipt's own anchoring to the clock the Terms name, *per clock* (S9(a)) |
| The unknown party's protection | a role line's holder has what the Terms its proof names give, and no later plan reaches it (S7, 5.10.7); an unpaid line stays owed in its holder's name (S14); S20 never shows a filling stopped (5.5.3, 5.10.6) |

## 9. The header lines a client shows for it

By the header, draft 1 (96bd525e), read with draft 15's report, "For the header".

- **The Terms:** A1, C4 (the words, directly by `body`), A3, A7; and now one D group (D1, D3, D4) for the cMIP in `body`'s socket: the header lists it ("The fields: in Agreements' Terms, the socket of `body` (task K1), …", "Development's lines"). D1 shows this cMIP and `in body`; D3, the tasks its specification declares (`Agreements K1`, `Agreements K7`). The plan itself, the parameters, has no line, as A7 says of K9's: "The number itself is in the cMIP's parameters, which no line shows". A person reads the plan in the words (C4), where 5.9.2 puts the split (F17). *TRACED* (the quotes); the reading, *INFERRED*.
- **A split:** C1, C2, C3 (`Agreements, Statement`, `under` and this cMIP), C4 (through `terms`), C5 (`terms`, `settlement`, `relies_on`), A2 (`for` and `under`), D1, D3, D4 for the K7 kind. Its lines are `content`: no line.
- **A payout invoice:** C1, C2; M1 from `payee` and A6 from `amount` (the header's rows still name draft 14's Obligation, type 1: "header to add", draft 15 report items 1 and 3); C4 through `serves` (draft 15 report item 5); C5 `serves`. Its `refs` naming the split: none ("a reference (`refs`) [is] never [an entry] of C5"). For an agreement payee, `for` and `under` have no line (A2 translates a Statement's only).
- **A receipt, an invoice end:** as draft 15's report items 1, 3 and 4 have them.
- **Lines a person needs that the header lacks:** the plan as the machine reads it (the parameters); a split's lines (received, each line, owed); the knot from a payout to its split. *INFERRED.*

## 10. Stand-ins

Each in its own file under `stand-ins/`, labelled with what it waits for, never folded here. The five carried from draft 1 are unchanged: their text names draft 1, and what they say holds for draft 2 as written.

| File | Label |
|---|---|
| `stand-ins/task.md` | stand-in: the split's task, waits for the MOR lead; **marked "answered: K1 (the MOR lead, 30 November)"**, kept |
| `stand-ins/words.md` | stand-in: the words, waits for the Text act a split's Terms name (new) |
| `stand-ins/declaration-form.md` | stand-in: declaration form, waits for Development |
| `stand-ins/use-record.md` | stand-in: use record, waits for Development |
| `stand-ins/encoding-keys.md` | stand-in: the encoding's keys, waits for the encoding |
| `stand-ins/for-and-under.md` | stand-in: `for` and `under`, waits for the MICS's common fields |
| `stand-ins/stake-as-given.md` | stand-in: stake as given, waits for DubLaw's stake and transfer (held) |

## 11. Vectors

`vectors-draft-2.json`: 86 cases in seven fixtures. Draft 1's 81 cases are kept, each with the same question and the same expected answer (COUNTED: the checker of each draft gives the same 81 answers); in each, `split_socket` became `body` (`text`, `cmip`, `params`) and `cmip-split-d1` became `cmip-split-d2`; each fixture gained one Text act per Terms act, the words `body` names (`stand-ins/words.md`). Five cases are added where K1 changes or adds an answer: c82, c83, c84 and c86 (S20, K1's own part) and c85 (5.10.7, a filling under other Terms). 30 are cases that must fail. Every rule S1 to S20 is named by at least one case, and every answer word (valid, not valid, invalid, unchecked, shown, not shown, fork, settled, not settled, as shown) is given. The checker also counts the vectors' form: 12 Terms acts, none carrying `split_socket`, each `body` naming a Text act held, no act naming `cmip-split-d1` (all COUNTED). **No bytes:** field names only; the keys are the encoding's. Identities and act ids are made-up test labels. Money's and Agreements' own answers a case needs are in its `given`: the checker reads them and never computes them.

Checker: `node tools/dubpay/wave-5/split/check-draft-2.mjs`. It checks that this text and its vectors agree; it is no verifier of the core. Draft 1's checker and vectors stay as they were.

## 12. Suite steps

Freeze test suite v38 (MOR branch `claude/freeze-suite-v38-rewrite-n7xipv` at c894ab4): the 40 steps that name a split, with their verdicts and reasons, are carried in `vectors-draft-2.json`, `suite_steps`, unchanged from draft 1: **pass 11, pass in part 19, does not fit 4, open 6, fail 0** (COUNTED by the checker). That K1 changes none of them is DubPay's reading, *INFERRED*: no step names where the plan sits. The table is draft 1's §12.

## 13. Friction and breaking

Each with the rule, DubPay's lean, and the mark INFERRED unless said.

**Answered since draft 1.**

- **F1. No task: answered.** K1, the words' task (the MOR lead, 30 November, MOR PR 513): "no new task … the split cMIP plugs into K1, the words' task; Money keeps only the knot (rule 13). K8 is not reused." *TRACED.*
- **F2. Where the plan sits: answered.** In K1's socket: the Terms' `body`, the plan as the parameters of the cMIP beside the words (§3). Neither of draft 1's two readings (a socket of its own; a K3 power's parameters) was taken. `split_socket` is gone. *TRACED.*

**Carried from draft 1.**

- **F3. K3 cannot be asked of a Money act.** *Stands; a finding for the MOR lead, the core unchanged here.* Money draft 15 rule 4: whether an act made for an agreement counts in its name "is Agreements' to answer, under the cMIP in that power's socket (Agreements, §5.6; task K3)". But draft 26's power is "an entry in Terms saying that a Statement of a given kind counts" (§3.2), its sort "a kind of Statement" (§4.2), and K3 accepts "the act asked about (a Statement of that kind)" (§6). An invoice, a receipt, an invoice end or a pointer is no Statement and has no sort. S2's split is a Statement; S3's pointer, S12's agreement invoice and S15's receipt are not. K1 does not change this. *TRACED* (the quotes). *Lean:* Agreements gives powers a sort for acts of other layers, written with the MICS's common `for` and `under`.
- **F4. The knot out rides `refs`.** As draft 1. *Lean:* `refs`, and the MOR lead says whether it suffices.
- **F5. What moved beyond the invoice.** As draft 1; the MOR lead's answer 1 to MO1 ("the amount received is the one the rail Module's answer states") supports the lean: divide what moved.
- **F6. User-centric's listener.** As draft 1. *Lean:* `to`.
- **F7. The rail fee and "at least that amount".** As draft 1. *Lean:* as S16.
- **F8. Two invoice ends.** The MOR lead's answer 3 to MO1, "As leaned: a fork, shown", to check, to ride in the next Money pass. S19 follows it.
- **F9. Where the header misleads.** Partly answered: the cMIP in `body` now has its D group (§9). Still: a payout invoice's `serves` reaches the receiving Terms, and "the Terms' `amount` is compared with what is paid", so a payout of 510 shows "not matching" a price of 1,000. 5.9.2's "held once" grounds the lean: matching compares A6 only for the incoming invoice; C5 carries the knot out.
- **F10. Gathering is a sum.** As draft 1: this cMIP's sum, not Money's (§8.1).
- **F11. "Invalid" from a cMIP.** As draft 1.
- **F12. Endings held** (S18). As draft 1; it now reaches S20 (F18).

**New from K1.**

- **F13. One socket for the whole words** (draft 26 §3.1: "A socket holds at most one cMIP"; K1's question "What do these words say?"). The cMIP in `body` reads all of an agreement's words; this cMIP reads only the plan. Words that say more than a split (a film's licence, a vow) need a K1 cMIP that reads them all, and then this cMIP is not in the socket, and S1 does not ask it. Not worked around: S1 asks for this cMIP in K1's socket, and S20 answers **unchecked** for what it does not read [c84]. *Lean:* a K1 cMIP may name others in its own parameters, and S1 then reads "this cMIP, in K1's socket or named there by the cMIP in it"; whether that is a cMIP's matter or the core's is the MOR lead's.
- **F14. K1 accepts no other answer** (§6: K1 accepts "the Text act `body` names, by its act id (5.2.2)"; every cMIP is also given "its own parameters, the acts held, and the answers of the clock the Terms name"). This cMIP reads answers that are not acts: K3's, K5's, K4's, a rail Module's (rule 9). K2's row has "it may ask whether an assent in a given name counts"; K1's has no such clause. *TRACED.* *Lean:* K1's Accepts gains a like clause: it may ask the answers of the other sockets and layers the words rely on.
- **F15. K1's trust: "none: format only"** (§6). This cMIP trusts more: the module that signs a use record (S9), a rail Module and any trusted party it names (rules 9, 10), K5's confirmers (S7). *TRACED.* *Lean:* K1's trust reads as K3's does: "none where the cMIP only computes; otherwise whoever its modules name".
- **F16. Valid, said of a split under K1** (§3.6: valid "is said of every check made under a socket (*A task's output*, above), and of nothing else"; *A task's output* names for K1 only "whether what a filling gave still applies"; K7 produces "the meaning of `content`"). *Two honest readers differ:* one reads a split's match as a check made under K1's socket, by the cMIP in it (K1 produces "any parts for machines that other cMIPs and these grammar rules read"), so **valid** fits; another reads §3.6's list as closed, so a split's match is a part for machines, answered **shown** or **not shown**, never valid. *Lean:* the first; draft 2 keeps **valid** and **not valid** for a split and a payout, and asks.
- **F17. The words and the parameters** (5.9.2: "in the words and the cMIPs"; §4: parameters "which only that cMIP reads"; the header: no line shows a cMIP's parameters). The plan a machine reads and the plan a person reads can differ, and nothing checks that they agree. *Lean:* the words MUST state the plan (`stand-ins/words.md`); the header gains a line that shows a K1 cMIP's parameters, or "a mismatch is the client's call" (`docs/lead/what-stands-now.md`) is read to cover it.
- **F18. A filling after the ending** (5.5.3: "Not dissolved while a filling still applies"; 5.10.6). K1 must answer whether a filling still applies, after the ending too; money after an agreement ends is not written. S20 answers **unchecked** after the ending [c83], so no agreement is shown dissolved on this cMIP's word while a role line could be owed. The plan states no end for a role line; whether it should be able to (a parameter) waits for endings. *Where the text stops*, by choice.

## 14. What wave four gave, and what draft 15 changed in it

As draft 1's §14, unchanged: W4-B's waterfall and play-count rules kept in S4 to S11 and S9; W4-D's payee agreement rebuilt on rule 4 (S12), after_party_end held (S18); W4-E's spot answer read and each cut its own result (S7, S14). Draft 1's sentence "The plan leaves K1's parameters" is reversed by the MOR lead's answer: the plan is K1's again, now as the cMIP of the words, not as a payment-side exception.

## 15. What changed from draft 1

| Draft 1 | Draft 2 | Why |
|---|---|---|
| task "pending, MOR lead" | K1, its socket `body`, its one question quoted (§3) | the MOR lead's answer, 30 November |
| the plan in `split_socket` (a stand-in) | the plan in `body`'s socket (S1); `stand-ins/task.md` marked answered | the same |
| — | §3.1, what K1 changes | the brief |
| S7 | a filling under other Terms fills no line (5.10.7) [c85] | K1's reading of 5.10.7 |
| — | S20, K1's own part [c82, c83, c84, c86] | K1 produces it (§6) |
| §8, one table | §8.1 Money draft 15's guarantees (rules 8, 15, 12 first), §8.2 draft 26's §6, where an act counts in an agreement | DubLaw's addition, agreed |
| §9: no line shows the plan | a D group for `body`'s cMIP; the parameters still unshown | the header lists K1's socket |
| F1, F2 | answered | the MOR lead |
| — | F13 to F18 | friction from K1 |
| 81 cases | 86 cases, the 81 answers unchanged | §11 |
