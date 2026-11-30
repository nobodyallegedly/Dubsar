# Split, draft 3

Built on Money draft 15 (d0f77ae1) and Agreements draft 26 (6b058a9a), drafts, not a frozen core.

> **WARNING: not to be used bare.**
>
> Agreements draft 26, §0: **"Agreements is not to be used bare."**
>
> Nobody, allegedly: **"This version of agreements is not to be used bare. Big warning needs to be placed on it."**
> And: **"If agreements it’s always a cMIP"**
>
> This cMIP is a draft written on drafts. It plugs into Agreements' task K1, the words (§3), and does not answer the whole of K1's question (§3.2). Most of its cases rest on answers the core cannot yet give; each such answer is a stand-in in a file of its own under `stand-ins/`, never in this text. Nothing here is a rule of the core.

*DubPay's session W5-B3, 30 November 2026. A proposal, DubPay's, for the Dubsar Suite lead and, through it, the MOR lead; it decides nothing. Drafts 1 and 2 (`split-draft-1.md`, `split-draft-2.md`) stay as they are. Draft 3 answers, in `answers.md`, every finding of a stranger's read of draft 2 (Dubsar, branch `claude/dubpay-w5-b-check` at e9cecce, `reports/dubpay/wave-5/B-check/findings.md`). Author: Nobody, allegedly, with machine help. Licence: CC BY 4.0 (`LICENSE-DOCS`). The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His words on Money, as Money draft 15 quotes them: "all we have are invoices and receipts, invoices can then be marked as settled or not".*

*Ground: Agreements draft 26, MOR PR 292, `docs/agreements-from-scratch/draft-26.md` at 6b058a9a (SHA-256 58ad8a2f…eff3, checked against `PINS.md` by `sha256sum` over `git show`): §0, §3.1 to §3.6, §4, 5.1.2, 5.2.2, 5.4.1, 5.4.3, 5.5.3, 5.6.4, 5.8.5, 5.8.6, 5.9, 5.10, 5.12, 5.13, §6, §7; Money draft 15, MOR PR 509, `docs/money-redraft/MIR-money-draft-15.md` at d0f77ae1 (SHA-256 1994a93f…4452, checked); the MOR lead's answers, MOR PR 513, `docs/lead/notes/2026-11-30-answers-mo1.md`, MOR's `docs/lead/principles.md` and `docs/lead/what-stands-now.md`, all read at MOR main 7a5edf99; the header, draft 1, MOR PR 433 at 96bd525e; the cMIP form, Dubsar `docs/dubs/cmip-form.md` (branch `claude/dublaw-cmip-form`, Dubsar PR 26). Marks: TRACED (to a rule or line, quoted or named), COUNTED (by the checker, rerunnable), INFERRED (DubPay's reading). Used is not checked.*

## In plain words

An agreement (a film, a band, a vow sold by a marketplace) receives money at its own pointer. This text says how that money is divided among those the agreement owes, to the last unit, and how anyone can check it. The plan of the division sits in the agreement's Terms, as the settings of the program that reads its words. It uses only Money's three statements: each person's share is paid against an **invoice of their own**, answered by a **receipt**, and closed by an **invoice end**; each share is settled or not, by itself. A share nobody has paid stays owed in its holder's name. A share paid in parts stays paid when someone later asks for more: the later ask is the one refused. Who acted for the agreement is Agreements' to answer; today Agreements cannot answer it for a payment, so most of what this text shows rests on a stand-in, said so in every case.

What changed since draft 2: a stranger read it and found four breaks. A later invoice could un-pay a paid share; the checker asked for lines of zero the text said not to write; the text read the agreement's ending to answer about a referrer's place, which the core forbids; and the program in the words' socket gave no reading of the words. Each is answered (`answers.md`); the text gives way to the core where they differ.

---

## 1. Title

**Split, draft 3.** Working name in the vectors: `cmip-split-d3`, a test label, not a fingerprint (`stand-ins/encoding-keys-draft-3.md`). Draft 1's label was `cmip-split-d1`, draft 2's `cmip-split-d2`.

## 2. The warning

In the box above, first: draft 26's own line (§0), then his two lines, quoted exactly.

## 3. The task it plugs into: K1

**The answer.** The MOR lead, 30 November 2026 (MOR PR 513), quoted: "**Split:** no new task. Draft 26 holds the split in the words (5.9.2: "Anything more (a split, a price per unit, payouts) is in the words and the cMIPs"), so the split cMIP plugs into K1, the words' task; Money keeps only the knot (rule 13). K8 is not reused." *TRACED.*

**K1, as draft 26 §6 has it**, quoted:

| # | Task | The socket (field) | Its one question | Accepts | Produces | Where the output is used | Trust |
|---|---|---|---|---|---|---|---|
| K1 | Body | Terms: `body`, the cMIP beside the words | What do these words say? | the Text act `body` names, by its act id (5.2.2) | a reading for people, and any parts for machines that other cMIPs and these grammar rules read: among them whether what a filling gave still applies, with its ground, on the clock its Terms name (5.10.6, 5.5.3) | §5.2, 5.5.3, 5.10.6, 5.10.7 | none: format only |

And §4.2's row for the field: `body` holds "the act id of the Text act that carries the words (§5.2), and the socket for the cMIP that says how to read them. The socket is the task (K1); the act id names an act, not a cMIP, and is no task (header: C4; D1 for its socket)". *TRACED.*

**Where the plan sits.** In K1's socket: the receiving agreement's Terms name this cMIP in `body`, beside the act id of their words, with the plan as its parameters (draft 26 §4: "Every socket holds a cMIP by fingerprint, with its parameters, which only that cMIP reads"). In the vectors: `body: { text, cmip, params }`, the inner names stand-ins for the encoding's (`stand-ins/words.md`). *TRACED* (the field); the inner names, a stand-in.

**One cMIP, two sockets.** This cMIP fills K1 in the receiving Terms and K7 in each split it reads: a split is a Statement whose `kind` names this cMIP (§7, S2). Draft 26 §3.1: "One cMIP may fill several sockets, of one act or of many; it is then asked each socket's question apart." *TRACED.*

### 3.1 What K1 changes in the rules

- **Where the plan is read from.** From the parameters of the cMIP in the Terms' `body` socket, and only where that cMIP is this one (S1). Never from the words themselves: the grammar does not read them (5.2.2), and this cMIP reads its parameters, not prose. Because an agreement has no versions (5.5.1), a plan is never changed: another plan is another agreement. *TRACED* (5.2.2, 5.5.1, §4); the reading, *INFERRED*.
- **What 5.10.7 gives the split.** 5.10.7, quoted: "An unknown party's filling (§3.2) has exactly what the Terms its proof names give, as their K1 cMIP reads them (task K1), with every condition they put on it." This cMIP is that K1 cMIP. So: (a) a role line is filled only by a filling whose proof names the Terms whose plan the split reads; a filling under other Terms has what those Terms give, and fills no line here (S7) [c85]; (b) "Nothing changes what a filling has except an assent its holder signs in their own name": a later agreement with another plan never changes the line of a referrer who filled a spot under the earlier Terms; (c) K1 answers "whether what a filling gave still applies" (§6, 5.5.3, 5.10.6): this cMIP answers it for the role lines it reads, from the words' plan alone, **never reading any ending** (S20) [c82, c83, c84, c86]. *TRACED* (the quotes); (a) to (c), *INFERRED*.
- **What 5.10.6 forbids, and what is held.** 5.10.6, quoted: "A verifier MUST NOT read any ending, or any ending condition's answer, as reaching an unknown party's filling (5.5.2)"; and what the filling's Terms give counts "for as long as their words say, on the clock those Terms name (task K1), whether or not the agreement has since ended (5.5.3)". K4's row: "It is never asked about a filling (5.10.6)". *TRACED.* So S20 reads no ending; draft 2 read K4 there, and draft 3 gives way to the core. What stays held with endings is money, not the filling: a split, a receipt it divides or a payout made after an ending (S18), and whether a plan may state an end for a role line at all (F18). Nothing about a filling after an ending is answered by reading K4.
- **What 5.9.2 gives the split.** Its home: "Anything more (a split, a price per unit, payouts) is in the words and the cMIPs": the split and its payouts are the words' cMIP's, not Money's (Money keeps the knot, rule 13). And the price is "held once": the Terms' `amount` is matched with what came in, once; a payout is never matched against the price. This cMIP does not read the price at all: R is what moved (S3). *TRACED* (the quotes); the reading, *INFERRED*.
- **Rule 6 is not crossed.** Money draft 15, rule 6: the payment cMIP is named by the rail Module, and "Nothing else names it". This cMIP is no payment cMIP: it divides receipts already checked. *TRACED*.
- **K1's answer words, and the split's.** Money's words are read, never given: **settled**, **not settled** (rule 15), **as shown**, and a rail Module's **valid**, **invalid**, **pending**, **unknown** (rule 9). The words this cMIP gives are draft 26's (§3.6): **valid**, **not valid**, **unchecked**, **shown**, **not shown**, **fork**, **invalid** (beneath only), with **as shown** and **per clock**. S20's answer is K1's own named check (§3.6, *A task's output*: "whether what a filling gave still applies (K1)"): **valid** fits exactly. Draft 26 §3.6 says of **valid**: "The word is said of every check made under a socket (*A task's output*, above), and of nothing else in this text but what a closing pointer says of the agreement it names". Whether a split's match is a check made under K1's socket is F16, asked, not worked around.

### 3.2 What this cMIP answers under K1, and what it does not

Said plainly (B4, M3):

- **K1's question, "What do these words say?": not answered.** This cMIP accepts the Text act `body` names (K1's Accepts) and reads only its act id, as the grammar does (5.2.2). It never reads the words. Its **reading for people** is of the plan, the parameters, labelled "the plan, as the parameters of the cMIP in K1's socket state it; not a reading of the words" (S21) [c105]. So it fills K1's socket without answering K1's question in full. Whether a K1 cMIP may read its parameters only, leaving the words to a cMIP that names it or to people, is a question for the MOR lead (F19). *TRACED* (K1's row; 5.2.2); the gap, *INFERRED*.
- **K1's parts for machines: answered.** (1) Whether what a filling gave still applies, for a filling of a role the plan names (S20); (2) the split's lines, a split's match, each payee's line and each payout invoice (S1 to S17), which other cMIPs and clients read. Whether (2) may be called **valid** is F16.
- **What rests on F3.** Whether a Money act made for an agreement counts in its name is K3's (Money rule 4), and K3 cannot be asked of a Money act (F3). Every split divides a receipt that landed at the agreement's pointer, a Money act made for it (S3); every payout to an agreement payee is one (S12). So, without a stand-in, a verifier answers **unchecked** for all of them. The vectors give K3's answer on Money acts as a stand-in, `stand-ins/k3-on-money-acts.md`, and every case that reads it lists it: **70 of 105 cases** (COUNTED by the checker). Draft 2's checker gave K3 **valid** wherever a case was silent; draft 3 has no default: a K3 answer not given is not held, and the answer is **unchecked**, never a yes [c98].

## 4. Parameters (the plan)

The parameters of the cMIP in K1's socket, read only by this cMIP (draft 26 §4). Amounts are in the unit's smallest part (Money, Definitions, **Amount**). Shares are whole millionths.

| Parameter | Type | Meaning |
|---|---|---|
| `service` | an identity | who signs each split for the agreement (S2) |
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
| `hold_below` | a value in `unit` | a due below it is shown "held below `hold_below`" while unpaid (S14); its payee may still invoice it at once (S13) |
| `rail_fee` | one of the words `service`, `receiver` | who bears a payout's rail fee (S16) |
| `max_fee` | a value in `unit` | under `receiver`: the most rail fee one line bears; absent, none |

## 5. Accepts and produces

| | |
|---|---|
| **Accepts** | as K1: the Text act `body` names, by its act id (read as an act id only, §3.2); as every socket's cMIP (§6): its parameters (the plan), the acts held, and the answers of the clock the Terms name. Beyond those, it reads: one split (a Statement, §7, S2); the receipts it names and Money's answers on them (rules 5, 9, 11); Agreements' K3 answers on acts made for an agreement (§5.6; on Money acts a stand-in, `stand-ins/k3-on-money-acts.md`); for role lines, K5's answer for the sale a receipt answers (`stand-ins/sale-to-filling.md`) and the Terms its proof names (5.10.7); for S20, K5's answer on the filling; the stake as given (stand-in); for play-count, the use record (stand-in), the Terms' own anchoring (5.8.5), and each receipt's anchoring on the Terms' clock (`stand-ins/receipt-anchoring.md`); the payout invoices, their receipts and invoice ends, with Envelopes' `refs` and `prev` (`stand-ins/envelopes-fields-on-money-acts.md`). It never reads K4. K1's row lists none of the answers in this list (F14). |
| **Produces** | as K1: a reading for people of the plan, not of the words (S21); whether what a filling gave still applies, for each filling of a role the plan names, with its ground (S20): **valid**, *as shown*, or **unchecked**. As this cMIP's parts for machines: for a split, **valid** or **not valid**, naming this cMIP and the first rule it fails, or **unchecked** or **not shown**, with the lines it computes; for each payee's line: **settled**, **not settled**, **not shown** (owed, with the amount), **unchecked** or **fork**, *as shown*, each its own result; for a payout invoice: **valid**, **not valid** or **fork** under this cMIP; for a receipt that came in: **shown** divided, or **not shown**, owed whole, *as shown*. |
| **Never produces** | whether an act counts in an agreement's name (K3's); whether a spot is filled (K5's); whether the agreement is ended (K4's); a rail's answer (the rail Module's, rule 9); settled or not settled itself (Money rule 15, read); what the words say (§3.2). |

## 6. What it declares it needs

In `stand-ins/declaration-form-draft-3.md` ("stand-in: declaration form, for draft 3, waits for Development"), not restated here (W10). Under K1, Terms that name this cMIP in `body` with `play_count` and no clock are **invalid** (5.8.6), beneath [c79]. That the declaration turns on the parameters is part of that stand-in's gap (M9; F22).

## 7. The rules a verifier or client applies under it

Every answer names **"split, draft 3"** and its rule (S1 to S21). A split, a line, a payout and a filling are each answered alone. Where a rule follows wave four, it says so. Rules changed from draft 2: **S3, S4, S5, S11, S13, S14, S16, S19, S20**; new: **S21**. The others are draft 2's, word for word but for the draft's name and a note of what decides them.

### The split, and what came in

- **S1. The plan (MUST).** A split is asked of this cMIP only where the Terms it is made within name this cMIP in K1's socket, their `body`, beside the act id of their words; the plan is that socket's parameters. Where `body` names another cMIP, this cMIP is not asked; a verifier that holds only this one lacks the cMIP in the socket and answers **unchecked**, naming S19 (draft 26 §6) [c21]. Parameters missing `service`, `unit` or `rail_fee`; a share outside 0 to 1,000,000; `top`, `roles` and `fee.max` summing above 1,000,000; an unknown word: every split under it is **not valid**, naming S1 [c20]. *Follows W4-D's PA-R1.*
- **S2. The split act (MUST).** A split is a Statement within the agreement's Terms (`terms`), its `kind` a socket naming this cMIP (K7), carrying `for` the agreement's root and `under` its Terms, signed by `service`. Another signer, or another `for` or `under`: **not valid**, naming S2 [c10]. Whether it counts in the agreement's name is Agreements' (5.1.2, 5.6.1(b), task K3): this cMIP reads K3's answer and never gives it. K3 **not valid**: the split is **not valid**, naming S2 and the K3 cMIP [c11]; K3 **unchecked** or not held: **unchecked**, naming S2 [c12].
- **S3. What came in: the knot (MUST).** Under `waterfall`, the split names the one receipt it divides in `settlement` (draft 26, 5.9.1; `settlement` holds one act, so two cannot be named); an act there that is not a receipt: **not valid** [c96]. Under `play_count`, it names each receipt of the month, and the use record, in `relies_on` (5.13.2). These are Agreements' fields on this cMIP's own act: Money gains no field. Each receipt divided MUST be valid on its rail (rule 9), count under rules 5 and 11, land at a pointer made for the agreement (`paid` naming a payee pointer whose `payee` is the agreement's root, rule 4, counted in its name by K3: on a Money act a stand-in, §3.2), and be in `unit`. A named act not held: **unchecked**, never a no [c13]. A rail answer pending or unknown: **not shown**, with that reason [c14]. A receipt invalid on its rail [c93], failing rule 5 [c94], or counting for nothing under rule 11 [c95]: **not valid**. Paid elsewhere [c15], or in another unit [c16]: **not valid**. K3 on the pointer **not valid**: **not valid** [c97]; **unchecked** or not held: **unchecked** [c98]. What came in, R, is the amount the rail Module's answer states (rule 11, last bullet; rule 9), not the receipt's `amount` field, not the invoice's, and never the Terms' price (5.9.2) [c99]. A receipt that came in and that no valid split names is **not shown** divided, *as shown*, owed whole [c17]; one a valid split names is **shown** divided [c18]. *Follows W4-B's P10.*
- **S4. One payment, one split (MUST).** Where two splits of the same Terms divide receipts that show one payment (rule 11: "two proofs of one payment are one payment, counted once"), the one **shown after** the other in the service's line (by `previous`, draft 26 5.13.3) is **not valid**, naming S4 [c19]; the earlier stands, with every payout settled under it [c87]. Where no order is shown between them, both are **not shown**, with the reason; where an act of the line is not held, **unchecked**. Two splits naming the same `previous` are a fork of the service's line, beneath (S19). Within one split, receipts of one payment count once [c81]. *Follows W4-B's W9; changed by M6: a later act never strikes an earlier one ("Nothing is ever updated, it’s new acts").*

### The division

- **S5. Order, and lines of zero (MUST).** A split states its lines in this order: each `top` line, in the plan's order; the `fee` line; each role line, in the plan's order; the owners' line, last, holder by holder in the stake's order. Under `play_count`: the cut, then each creator in `creators`' order. **Lines of zero are not stated**, in either division [c88, c89]; a split that states one is **not valid**, naming S5 [c90]. The right lines in another order: **not valid**, naming S5 [c06]. *Follows W4-B's W1.*
- **S6. The integer rule off the top (MUST).** Each `top` line and each role line is `floor(R × share / 1,000,000)` [c02]. The fee line is what the split states, to `fee.to`, at most `floor(R × fee.max / 1,000,000)` [c64]; above it, **not valid**, naming S6 [c09, c65]. What the floors leave falls to the owners' line. *Worked* [c02]: R = 1,001, the distributor at 150,000: `floor(150.15)` = 150; the 0.15 goes on. *Follows W4-B's W2.*
- **S7. Role lines, by the spot's answer, under the Terms its proof names (MUST).** A role line is filled for X where K5's answer for the sale the incoming receipt answers is **valid** with X its holder, and the filling's proof names the Terms whose plan the split reads: read, never decided (W4-E's R1; draft 26, 5.10.2, 5.10.7) [c03]. Which filling a sale belongs to is no part of K5's question (F20): it is a stand-in, `stand-ins/sale-to-filling.md`. A filling whose proof names other Terms has what those Terms give, and fills no line here: the line falls to the owners' line [c85]. Several holders share the line equally, each `floor(line / n)`; what is left goes to the owners' line [c04]. No filling: the line falls to the owners' line [c01]. K5 **unchecked**, or not held: the split is **unchecked**, naming S7 [c05]. A role line's ground names the Terms its proof names (5.10.7). *Worked* [c85]: R = 1,000, distributor 150, fee 10, Lea's filling under other Terms: the referrer's 50 falls to the owners' line, O = 840: **504 and 336**.
- **S8. The owners' line (MUST).** O = R − the `top` lines − the fee − the filled role lines. Each holder of the stake as given (`stand-ins/stake-as-given.md`) is paid `floor(O × part / total parts)`; the k units left go one each to the k holders with the **largest remainders** `(O × part) mod total`, ties broken by the stake's order [c60, c61]. *Worked* [c91]: R = 3, no fee, parts 400,000, 300,000, 300,000: 1.2, 0.9, 0.9, floors 1, 0, 0, two left: to m2 and m3 (0.9 each), not to m1, first in the stake: **1, 1, 1** (the stake's order alone would give 2, 1, 0). *Worked* [c62]: R = 902, fee 100, O = 802: 320.8, 240.6, 240.6, floors 800, two left: m1 (0.8), then m2 over m3 (0.6 each, m2 first in the stake): **321, 241, 240**. No stake held: **unchecked**, naming S8 [c100]. *Follows W4-B's W5.*
- **S9. The play-count division (MUST).** Under `play_count`: (a) a receipt counts for month m only where its own anchoring to the clock the Terms name places it in m (draft 26, 5.8.5); a receipt names no clock (F21), so its anchoring is a stand-in (`stand-ins/receipt-anchoring.md`): another month, **not valid**, *per clock* [c75]; no anchoring, **unchecked** [c76]; (b) the split names exactly one use record signed by `module` for m, else **not valid** [c77]; two such records that disagree, **unchecked** [c78]; (c) the cut is the sum of `floor(v × cut.share / 1,000,000)` over the receipts, the pool the rest; (d) `pro_rata`: each creator `floor(pool × plays / all plays)`, the units left by largest remainder, ties by `creators`' order [c71, c72, c92]; a month with no plays, equally [c80]; (e) `user_centric`: each listener's own receipts, less their cut, by that listener's plays, listeners in ascending order of identity; a listener is read as the `to` of the invoice the receipt answers, a stand-in (`stand-ins/listener.md`, F6); receipts whose invoice names no `to`, or a listener with no plays, form one pool divided pro rata [c73, c74]. Terms that state no clock: the Terms are **invalid**, beneath (5.8.6), and this cMIP gives no answer [c79]. *Worked* [c92]: 10 in, cut 1, pool 9, plays a 3, b 1, c 1: 5.4, 1.8, 1.8, floors 5, 1, 1, two left: to b and c (0.8 each), not to a, first in `creators`: **5, 2, 2**. *Follows W4-B's P1 to P7.*
- **S10. Sum (MUST).** The lines stated sum to R exactly; otherwise **not valid**, naming S10 [c08].
- **S11. The match (MUST).** A split is **valid**, naming this cMIP, where S1 to S10 and S16 hold and every line it states is the line computed [c01]. Otherwise **not valid** [c07, c63]. A verifier asks the rules in this order and names the first that stops it: **S19 and S18 first**, which stop the answer without a **not valid** (they give invalid, fork, not shown or unchecked, beneath or held); then S1; S2; S3; S4; S6, S7 and S8 under `waterfall`, or S9 under `play_count`; a line of zero stated (S5); S16; S10; the order (S5); the match (S11). Whether "valid" may be said of this check under K1 is F16. *Follows W4-B's W7.*

### The payouts

- **S12. Each payout is an invoice of its own (MUST).** A payout is paid against an invoice that: is signed by its `payee` (Money rule 7), or, for a payee that is an agreement G, carries `payee` G's root, `for` G and `under` G's Terms (rule 4), and counts in G's name only where K3 answers **valid** for it (a stand-in, §3.2) [c66, c67, c68]; `serves` the receiving agreement's Terms (rules 8, 13) [c32]; is in `unit` [c35]; and names in `refs` (Envelopes' field, a knot: draft 26, 5.13.1; a stand-in as a field of a Money act, F4) the split or splits whose lines it pays. An invoice that lacks one of these is no payout under this cMIP: **not valid**, naming S12 [c33]; a split it names not held, **unchecked** [c34]. An invoice signed by another than its payee is **invalid** by Money's rule 7, and this cMIP is not asked [c30]. *Who signs:* the payee asks to be paid; the service never signs a payee's invoice (rule 7), so a share whose holder signs nothing stays owed (S14).
- **S13. Dues, parts, their order, and gathering (MUST).** A payee's **due** in a split is the sum of its lines there, less the rail fee the split states it bears (S16). A payout invoice naming one split pays a **part** of the due: "An invoice paid in parts is several invoices" (rule 15) [c28]. Parts are read **in order**: in the payee's own line, by Envelopes' `prev`, read as knots (draft 26, 5.13.1, 5.13.3; `stand-ins/envelopes-fields-on-money-acts.md`). A part is **not valid**, naming S13, where it and the parts shown before it exceed the due; it alone, never a part shown before it [c36]. So a settled part keeps its ground whatever is asked after it [c37]. Where two parts have no order shown between them (a fork of the payee's line) and they cannot both stand within the due, each is a **fork**, shown, never chosen between (draft 26, §3.3 and 5.12.1) [c102]. Where an act of the line is not held, **unchecked**. One invoice naming several splits **gathers**: its amount MUST equal the payee's dues in all of them [c57, c58]; otherwise **not valid** [c59]; it counts as the whole due of each split it names. An invoice from one with no line in a split it names: **not valid**, with that reason [c31]. The sums are this cMIP's, over invoices: Money does none.
- **S14. Each line its own result (MUST).** A line is **settled**, *as shown*, where the valid payout invoices that pay it are each settled (Money rule 15, read: a receipt that moved at least the invoice's amount) and their amounts come to its due [c25, c26]; **not settled**, *as shown*, with what is still owed, where some are not settled [c38] or the settled ones come short [c101]; **not shown**, *as shown*, owed in its holder's name, where no valid payout invoice is held [c27], with the reason "held below `hold_below`" where the due is below it [c56]; **fork** where a part is (S13) or an invoice has two invoice ends (S19); **unchecked** where an invoice end names a receipt not held [c41], though Money answers that invoice not settled, *as shown* [c42]. Money's own answer on an invoice is read whole [c29, c39]. An unpaid line stays owed in its holder's name, is never spread to another line, never kept, never netted against another line, until a later act closes it. One line's answer never changes another's. *Follows W4-B's W10 and W11, W4-E's R12.*
- **S15. Who pays, and in whose name (MUST NOT).** The receipt answering a payout invoice may be brought in by its payee, or by whoever paid it: for the agreement, it carries `for` and `under` (rules 4, 11). This cMIP MUST NOT read who paid: a line rests on its invoice's settlement alone (rule 15), and a receipt carries nothing more of the payer (rule 12) [c45, c50]. Whether a receipt made for the agreement counts in its name is Agreements' (§5.6, K3), cited and never answered; a Money-only client shows it **shown**, naming what it is for and under (rule 4), and reads no power [c46, c47].
- **S16. Fees (MUST).** The service's fee is the `fee` line (S6). A payout's rail fee: under `rail_fee = service`, the payer bears it, the payee invoices its whole due, and a split stating a fee borne is **not valid** [c55]; under `receiver`, the split states each line's `fee_borne` [c51], at most `max_fee` [c54] and at most the line's own amount [c103], else **not valid**; the payee invoices the line less it [c52], since a receipt short of its invoice settles nothing (rule 15), and an invoice for the whole line exceeds the due [c53]. *Draft 14's rule 21, "payouts net of fees", rebuilt on draft 15's rule 15.*
- **S17. Batches (MUST).** One rail payment carrying several payouts, as draft 15 leaves it (report, "What needs a choice" 4; the MOR lead, 30 November: "As leaned: one receipt answers one invoice; one payment answering several is the split cMIP's"). (a) Several payees in one transaction: where the rail Module answers each output a payment of its own (rule 11), each receipt answers its own invoice; no batch is needed [c48]. (b) One payment for several dues of one payee: one invoice gathers them (S13) [c58]. (c) Several receipts of one payment answering several invoices: one payment, one count; rule 11 says which counts; this cMIP reads no share of a payment and adds no batch field; the other invoices are not settled [c49]. "Two receipts never add up" (rule 15) [c40].

### Where the text stops, what is beneath, and K1's own part

- **S18. Endings: held (MUST).** Money after an agreement ends is not written ("Obligations end, agreements dissolve", to write). Where a split, a receipt it divides, or a payout invoice is not shown before the ending of the agreement it is made for (draft 26, 5.6.4, 5.13.4), this cMIP gives no answer: **unchecked**, naming S18, the reason "held: money after an agreement ends is not written" [c24, c69, c70]. This covers a payee agreement that has ended (W4-D's after_party_end), held likewise. **It is about acts of money, never about a filling**: S20 reads no ending (5.10.6).
- **S19. Beneath (MUST).** A split **invalid** under the grammar (5.7.1) and a **fork** of the service's line (5.7.2) are not asked of this cMIP [c22, c23]. Terms that state a clock and are not yet anchored to it: nothing counts under them (5.4.1, 5.8.5): **not shown**, "not yet anchored"; their anchoring not held, **unchecked** [c104]. Two invoice ends for one payout invoice: its line is a **fork** until a later act ends it (the MOR lead, 30 November: "As leaned: a fork, shown") [c43]. An invoice end signed by another than the invoice's signer closes nothing (rule 14) [c44]. Where K1's socket holds another cMIP, see S1 [c21].
- **S20. What a filling gave: K1's own part (MUST).** Asked whether what a filling gave still applies (draft 26 §6, K1; 5.5.3, 5.10.6), this cMIP reads K5's answer on the filling and the Terms its proof names (5.10.2, 5.10.7), and answers for a filling of a role the plan of those Terms names. The plan states no end for a role line, so what the filling gave applies, by the words and on the clock of those Terms: **valid**, naming this cMIP, *as shown* (5.5.3: answers of absence) [c82]. It **MUST NOT** read the ending condition (K4) or any ending: its answer is the same whether or not the agreement has since ended, and whatever K4 answers or fails to answer (5.10.6; K4's row: "It is never asked about a filling") [c83, c86]. For a spot the plan names no line for, what else the words give is not this cMIP's to read: **unchecked**, naming S20 [c84] (F13, F19). K5's answer on the filling not held: **unchecked**. It never answers **not valid** for a filling it holds: no act it reads shows that what a filling gave has stopped. So no agreement is shown dissolved on its word while a line it reads could still be owed (5.5.3; and his line, in MOR's `docs/lead/principles.md`, quoted whole: "where di i say it could? obligations are either met or not met, if openobligations are not met, agreement cannot be disolved."). *Changed by B3: draft 2 read K4 here, against 5.10.6.*
- **S21. The reading for people (MUST).** Asked K1's reading for people, this cMIP gives the plan, each parameter in plain words, labelled "the plan, as the parameters of the cMIP in K1's socket state it; not a reading of the words": **shown**, naming S21 [c105]. It MUST NOT present it as what the words say: it does not read them (§3.2, F19). *New in draft 3: B4.*

**Qualifiers:** *as shown* on every line, receipt, settled answer and S20's valid; *per clock* on S9(a). Never *disputed* in this draft.

## 8. What it never does

It moves nothing and holds nothing: it reads acts and answers. Two sets of guarantees lie beneath it (the cMIP form, part 8): **Money draft 15's**, beneath every act this cMIP reads; and **draft 26's §6**, beneath only where an act counts in an agreement.

### 8.1 What Money draft 15 keeps beneath it

| Money's guarantee | How this cMIP leaves it whole |
|---|---|
| **Rule 8: an invoice binds nobody** ("An invoice alone binds nobody, addressed or not") | what is owed is read from the split, made under the Terms, never from an invoice: a payout invoice asks, and binds neither the service nor the agreement; the incoming invoice binds no buyer. A later invoice changes nothing already settled: a part that takes the parts above the due is refused alone, and the parts shown before it keep their ground (S13, B1) [c37] |
| **Rule 15: Money does no sums** ("Money does no sums: two receipts never add up to one invoice's amount") | every sum here is this cMIP's own, over lines and invoices (S6 to S10, S13), and named as its own (F10); it never adds two receipts toward one invoice, and reads settled or not settled whole, invoice by invoice (S14, S17) |
| **Rule 12: a receipt carries nothing more of the payer** ("A link to the payer's MOR identity is the payer's to add, by an act of the payer's own; a payee adds none") | it never reads who paid (S15). **Not claimed whole for user-centric:** S9(e) reads a listener from the `to` of an invoice signed on the payee side, which rule 12 does not give as the payer's own act; that reading is a stand-in (`stand-ins/listener.md`, F6, M4) |
| Rule 4: for an agreement | an act made for an agreement counts in its name only by K3's answer, read (S2, S3, S12); on Money acts K3 cannot yet be asked (F3) |
| Rule 5: the payee accepts its rails | it divides only receipts that count under rule 5 (S3); it never names where a payout lands |
| Rule 7: who signs an invoice | every payout is its payee's own invoice, or its agreement's under its Terms (S12); the service signs none |
| Rule 11: who brings a receipt in; one payment, one count | it reads Money's answer on which receipt counts; it never splits one payment into shares (S4, S17) |
| Rule 13: a payment names what it answers | it reads the knot rule 13 gives (receipt to invoice to Terms) and adds none to Money (S3, S12) |
| Rule 14: who closes an invoice | it reads invoice ends as rule 14 counts them (S19) |

### 8.2 What draft 26's §6 keeps beneath it, where an act counts in an agreement

§6, quoted: "Beneath every cMIP, these grammar rules keep what no cMIP may break: who signed (§5.1, §5.4, §5.6, §5.7), what names what (§5.13), a fork (§5.12), the stated where (§5.8), an anchoring (§5.8), and the unknown party's protection (§5.10, 5.5.3)." They hold beneath this cMIP for the agreement's own acts (the Terms, each split) and for a Money act only as far as it counts in an agreement's name (rule 4, K3). A payout invoice to an identity, its receipt and its invoice end count in no agreement's name: Money's guarantees alone are beneath them (8.1). *TRACED* (the quote).

| Draft 26's guarantee | How this cMIP leaves it whole |
|---|---|
| Who signed | a split counts only signed by `service`, in the agreement's name only where K3 says (S2); an act made for an agreement, only by K3's answer (S3, S12) |
| What names what | knots in fields only: `body`, `settlement`, `relies_on`, `previous`, `refs`, `prev`, `serves`, `answers`, `paid`, `closes`, `settled by`; never `content` read as a knot (5.13.1); a later act never strikes an earlier one (S4, S13) |
| A fork | never asked of a tip; two invoice ends, or two parts with no order that cannot both stand, a fork, never chosen between (S13, S19) |
| The stated where | every *as shown* rests on the acts held, at the where the Terms state (5.8.2) |
| An anchoring | a month is placed only by a receipt's own anchoring to the clock the Terms name, *per clock* (S9(a)); Terms not yet anchored count nothing (S19) |
| The unknown party's protection | a role line's holder has what the Terms its proof names give, and no later plan reaches it (S7, 5.10.7); an unpaid line stays owed in its holder's name (S14); S20 reads no ending and never shows a filling stopped (5.5.3, 5.10.6) |

## 9. The header lines a client shows for it

By the header, draft 1 (96bd525e), read with draft 15's report, "For the header". Unchanged from draft 2 but for the reading (S21).

- **The Terms:** A1, C4 (the words, directly by `body`), A3, A7; and one D group (D1, D3, D4) for the cMIP in `body`'s socket: D1 shows this cMIP and `in body`; D3, the tasks its specification declares (`Agreements K1`, `Agreements K7`). The plan itself, the parameters, has no line ("The number itself is in the cMIP's parameters, which no line shows", A7 of K9's). S21's reading is this cMIP's output for people, not a header line; a person still reads the words by C4 (F17). *TRACED* (the quotes); the reading, *INFERRED*.
- **A split:** C1, C2, C3 (`Agreements, Statement`, `under` and this cMIP), C4 (through `terms`), C5 (`terms`, `settlement`, `relies_on`), A2 (`for` and `under`), D1, D3, D4 for the K7 kind. Its lines are `content`: no line.
- **A payout invoice:** C1, C2; M1 from `payee` and A6 from `amount` (the header's rows still name draft 14's Obligation: "header to add", draft 15 report items 1 and 3); C4 through `serves`; C5 `serves`. Its `refs` naming the split: none ("a reference (`refs`) [is] never [an entry] of C5"). For an agreement payee, `for` and `under` have no line.
- **A receipt, an invoice end:** as draft 15's report items 1, 3 and 4 have them.
- **Lines a person needs that the header lacks:** the plan as the machine reads it; a split's lines (received, each line, owed); the knot from a payout to its split; which parts of a line came first (S13). *INFERRED.*

## 10. Stand-ins

Each in its own file under `stand-ins/`, labelled with what it waits for, never folded here. Seven are carried; seven are new in draft 3. Drafts 1 and 2 stay as they are, so the carried files are not edited: `task.md`, `words.md`, `use-record.md`, `for-and-under.md` and `stake-as-given.md` hold for draft 3 as their content says, though five of them name "Split, draft 1" in their header (W9); `encoding-keys.md` and `declaration-form.md` are replaced, for draft 3, by files of their own.

| File | Label | Cases whose run reads it (COUNTED) |
|---|---|---|
| `stand-ins/task.md` | the split's task; **answered: K1 (the MOR lead, 30 November)**, kept | — |
| `stand-ins/words.md` | the words, waits for the Text act a split's Terms name | — |
| `stand-ins/declaration-form-draft-3.md` | declaration form, for draft 3, waits for Development (new: M9, W10) | — |
| `stand-ins/use-record.md` | use record, waits for Development | 8 |
| `stand-ins/encoding-keys-draft-3.md` | the encoding's keys, for draft 3, waits for the encoding (new: W9) | — |
| `stand-ins/for-and-under.md` | `for` and `under`, waits for the MICS's common fields | — |
| `stand-ins/stake-as-given.md` | stake as given, waits for DubLaw's stake and transfer (held) | 52 |
| `stand-ins/k3-on-money-acts.md` | K3 on Money acts, waits for F3, the MOR lead (new: M3) | **70** |
| `stand-ins/sale-to-filling.md` | which filling a sale belongs to, waits for the MOR lead (new: M5) | 34 |
| `stand-ins/receipt-anchoring.md` | a receipt's anchoring, waits for the MOR lead (new: M7) | 11 |
| `stand-ins/listener.md` | user-centric's listener, waits for the MOR lead (new: M4) | 2 |
| `stand-ins/envelopes-fields-on-money-acts.md` | `refs` and `prev` on Money acts, waits for the MOR lead (new: M8) | 30 |
| `stand-ins/declaration-form.md`, `stand-ins/encoding-keys.md` | draft 1's, kept for drafts 1 and 2 | — |

The last column counts the stand-ins that answer something a case reads (a given or a field); the others name forms, and no case's answer turns on them. **72 of 105 cases rest on at least one stand-in** (COUNTED).

## 11. Vectors

`vectors-draft-3.json`: **105 cases** in seven fixtures: draft 2's 86, changed where a finding was accepted (`answers.md` names each), and 19 added (c87 to c105). **37 must fail.** Each case names in `decides` the one rule it is there to decide.

**What the checker checks** (`node tools/dubpay/wave-5/split/check-draft-3.mjs`): every rule S1 to S21 has mutants, **86 in all**, each the rule removed or changed into a reading another session could take, draft 2's own readings among them (S4 both struck, S5 zeros stated, S13 parts unordered, S20 reading K4). Every case runs once as this text says and once under each mutant. A case matches only where its answer is the expected one, **the rule it names is among those whose mutants change its answer**, and the stand-ins its run reads are exactly those it lists. **105 of 105 match; every mutant is told apart by at least one case; no crash** (COUNTED). Draft 2's "every rule named by a case" counted tags; this counts decisions. A crash under a mutant fails the run and never counts as a decision.

**No defaults.** An answer of K3, K5 or a clock that a case does not give is not held: **unchecked**, never a yes. Givens that rest on a stand-in are written `{ answer, "stand-in": file }`.

**No bytes:** field names only; the keys are the encoding's. Identities and act ids are made-up test labels. Money's and Agreements' own answers a case needs are in its `given`: the checker reads them and never computes them. Draft 1's and draft 2's checkers and vectors stay as they were.

## 12. Suite steps

Freeze test suite v38 (MOR branch `claude/freeze-suite-v38-rewrite-n7xipv` at c894ab4): the 40 steps that name a split, with their verdicts and reasons, are carried in `vectors-draft-3.json`, `suite_steps`, unchanged from drafts 1 and 2: **pass 11, pass in part 19, does not fit 4, open 6, fail 0** (COUNTED by the checker). That draft 3's changes move none of them is DubPay's reading, *INFERRED*: no step names the order of parts, a line of zero, or S20. The table is draft 1's §12.

## 13. Friction and breaking

Each with the rule, DubPay's lean, and the mark INFERRED unless said.

**Answered.**

- **F1. No task: answered.** K1, the words' task (the MOR lead, MOR PR 513). *TRACED.*
- **F2. Where the plan sits: answered.** In K1's socket (§3). *TRACED.*

**Carried, some sharpened by the stranger's read.**

- **F3. K3 cannot be asked of a Money act.** *Stands; a finding for the MOR lead, the core unchanged here.* Money draft 15 rule 4: whether an act made for an agreement counts in its name "is Agreements' to answer, under the cMIP in that power's socket (Agreements, §5.6; task K3)". Draft 26's power is "an entry in Terms saying that a Statement of a given kind counts" (§3.2), and K3 accepts "the act asked about (a Statement of that kind)" (§6). 5.1.2's other route, "x signs by every one of its signers", tests one signing by Statement fields, and rule 4 names K3 only: it does not reach them either. *TRACED.* **Its weight:** 70 of 105 cases rest on it (COUNTED), and without the stand-in every split at an agreement's pointer is unchecked (§3.2). *Lean:* Agreements gives powers a sort for acts of other layers, written with the MICS's common `for` and `under`; or, by his "use the core differently then", the receiving agreement's pointer is read through the split's own K3 answer, which names the receipt.
- **F4. The knot out rides `refs`; the order of parts rides `prev`.** Money draft 15: "An act of Money that has a field these tables do not give, lacks a required field, or holds in a field another kind of value than its own, is not a Money act"; its tables give neither `refs` nor `prev`; draft 26 5.13.1 reads "the layer below's `prev` and `refs`". If they count as fields the tables do not give, every payout invoice is no Money act. *TRACED.* *Lean:* Envelopes' fields are every act's (`stand-ins/envelopes-fields-on-money-acts.md`).
- **F5. What moved beyond the invoice.** Rule 15: "What a receipt moved beyond its invoice's amount answers nothing"; read with S3, R is what moved, the rail Module's answer (rules 9, 11). *TRACED.* *Lean:* divide what moved.
- **F6. User-centric's listener.** Rule 12: "A link to the payer's MOR identity is the payer's to add, by an act of the payer's own; a payee adds none." The incoming invoice is signed on the payee side; its `to` is "the payer it is addressed to" (rule 8's table), not who paid. Two readings: the payee side's `to` (drafts 1 to 3), or an act of the payer's own, not yet written. *TRACED* (the rules). *Lean:* the second; until then a stand-in (`stand-ins/listener.md`).
- **F7. The rail fee and "at least that amount".** As draft 1. *Lean:* as S16.
- **F8. Two invoice ends.** The MOR lead's answer 3 to MO1, "As leaned: a fork, shown", to ride in the next Money pass. S19 follows it.
- **F9. Where the header misleads.** A payout invoice's `serves` reaches the receiving Terms, and "the Terms' `amount` is compared with what is paid", so a payout of 510 shows "not matching" a price of 1,000. *Lean:* matching compares A6 only for the incoming invoice; C5 carries the knot out.
- **F10. Gathering is a sum.** This cMIP's sum, not Money's (§8.1).
- **F11. "Invalid" and "fork" from a cMIP.** Draft 26's three forks are the grammar's (5.12.2); §3.3 adds "or any other such pair (§5.12)". S13 answers **fork** for two parts that compete for one due with no order shown. *Lean:* that is "any other such pair"; the MOR lead says whether a cMIP may answer it.
- **F12. Endings held** (S18), for acts of money only.

**From K1.**

- **F13. One socket for the whole words** (draft 26 §3.1: "A socket holds at most one cMIP"). Words that say more than a split need a K1 cMIP that reads them all, and then this cMIP is not in the socket. Not worked around: S1 asks for this cMIP in K1's socket, and S20 answers **unchecked** for what it does not read [c84]. *Lean:* a K1 cMIP may name others in its own parameters.
- **F14. K1 accepts no other answer.** This cMIP reads K3's, K5's, a rail Module's, an anchoring's. K2's row has "it may ask whether an assent in a given name counts"; K1's has no such clause. *TRACED.* *Lean:* K1's Accepts gains a like clause.
- **F15. K1's trust: "none: format only".** This cMIP trusts more: the module that signs a use record, a rail Module and any trusted party it names, K5's confirmers. *TRACED.* *Lean:* K1's trust reads as K3's does.
- **F16. Valid, said of a split under K1.** §3.6: valid "is said of every check made under a socket … and of nothing else in this text but what a closing pointer says of the agreement it names"; *A task's output* names for K1 only the filling's check. *Lean:* a split's match is a check made under K1's socket, by the cMIP in it; draft 3 keeps **valid** and **not valid**, and asks.
- **F17. The words and the parameters** may state different plans; nothing checks that they agree. *Lean:* the words MUST state the plan (`stand-ins/words.md`); S21's reading is labelled as the parameters, so a person can compare it with the words.
- **F18. A role line after the ending.** Whether a plan may state an end for a role line (a parameter), and what a role line pays after an ending, wait for endings. S20 answers from the words alone, never from K4 (5.10.6); holding is by choice, reading the ending is not (B3).
- **F19. The cMIP in K1's socket does not answer K1's question.** K1 asks "What do these words say?" and produces "a reading for people". This cMIP reads no word; S21 gives the plan, labelled as the parameters. *TRACED* (K1's row; §3.1 **The words**: "The grammar does not read them; the body's cMIP does (task K1)"). *Lean:* a K1 cMIP may read its parameters only, the words' reading being people's (C4) or another cMIP's that names it (F13); the MOR lead says.

**New from the stranger's read.**

- **F20. Which filling a sale belongs to** (M5). K5 asks "Who fills this spot, by which proof, and on whose word; and does it still take new identities?" (§6); which referrer brought a given buyer is no part of it. *TRACED.* *Lean:* the buyer's assent names the referrer's act in `relies_on`, read as a knot (`stand-ins/sale-to-filling.md`).
- **F21. A receipt carries no clock** (M7). Draft 26: "An act that names a clock is anchored to it" (§3.4); Money's receipt names none, and a field the tables do not give makes it no Money act. *TRACED.* If a receipt cannot be anchored, every play-count split is unchecked. *Lean:* the receipt is anchored through what names it (the split, in `relies_on`) or by the rail's own time as the clock's layer gives it; the MOR lead says.
- **F22. A declaration that turns on the parameters** (M9). 5.8.6: a cMIP "declares what it needs in its own published text". Whether the need may depend on the parameters is not said. *Lean:* it may, the declaration naming the parameter it turns on.

## 14. What wave four gave, and what draft 15 changed in it

As draft 1's §14: W4-B's waterfall and play-count rules kept in S4 to S11 and S9; W4-D's payee agreement rebuilt on rule 4 (S12), after_party_end held (S18); W4-E's spot answer read and each cut its own result (S7, S14).

## 15. What changed from draft 2

| Draft 2 | Draft 3 | Why (`answers.md`) |
|---|---|---|
| parts above the due: each not valid; a paid line shown owed | parts read in order by `prev`; the one that takes them over the due is refused alone; no order and no room, a fork (S13) [c36, c37, c102] | B1 |
| the checker required lines of zero | lines of zero not stated in either division; one stated, not valid (S5) [c88, c89, c90] | B2 |
| S20 read K4 | S20 reads no ending, ever (5.10.6) [c82, c83, c86]; S18 is about money only | B3 |
| no reading for people | S21: the plan, labelled as the parameters; §3.2 says K1's question is not answered | B4 |
| K3, K5 terms, K4 read by default | no defaults; seven new stand-in files; each case lists the stand-ins it reads; 70 of 105 rest on K3 for Money acts | M3 |
| "every rule named by a case" | every case decides its named rule, by 86 mutants | M1, M2 |
| a later split strikes an earlier one | the later one is not valid; the earlier stands (S4) [c19, c87] | M6 |
| — | F19 to F22; F3, F4, F5, F6, F11, F18 sharpened | B4, M4, M5, M7, M8, M9, W8 |
| 86 cases | 105 cases | the above |
