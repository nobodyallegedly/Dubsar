# Split, draft 1

Built on Money draft 15 (d0f77ae1) and Agreements draft 26 (6b058a9a), drafts, not a frozen core.

> **WARNING: not to be used bare.**
>
> Nobody, allegedly: **"This version of agreements is not to be used bare. Big warning needs to be placed on it."**
> And: **"If agreements it’s always a cMIP"**
>
> This cMIP is a draft written on drafts. Its task is not settled (§3). Every stand-in it rests on is in a file of its own under `stand-ins/`, never in this text. Nothing here is a rule of the core.

*DubPay's session W5-B, 30 November 2026. A proposal, DubPay's, for the Dubsar Suite lead and, through it, the MOR lead; it decides nothing. Author: Nobody, allegedly, with machine help. Licence: CC BY 4.0 (`LICENSE-DOCS`). The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His words on Money, as Money draft 15 quotes them: "all we have are invoices and receipts, invoices can then be marked as settled or not".*

*Ground: Money draft 15, MOR PR 509, `docs/money-redraft/MIR-money-draft-15.md` at d0f77ae1 (SHA-256 1994a93f…4452, checked against `PINS.md`), its companion and report; Agreements draft 26, MOR PR 292, `docs/agreements-from-scratch/draft-26.md` at 6b058a9a (SHA-256 58ad8a2f…eff3, checked); the header, draft 1, MOR PR 433 at 96bd525e; Money draft 14, `spec/MIR-money-draft-14.md` on MOR main at 7eb7bfa; MOR's `docs/lead/principles.md` and `docs/lead/what-stands-now.md` at 7eb7bfa. Marks: TRACED (to a rule or line, quoted or named), COUNTED (by the checker, rerunnable), INFERRED (DubPay's reading). Used is not checked.*

## In plain words

An agreement (a film, a band, a vow sold by a marketplace) receives money at its own pointer. This text says how that money is divided among those the agreement owes, to the last unit, and how anyone can check it. It uses only Money's three statements: each person's share is paid against an **invoice of their own**, answered by a **receipt**, and closed by an **invoice end**; each share is settled or not settled, by itself. A share nobody has paid stays owed in its holder's name until a later act closes it. Who acted for the agreement is Agreements' to answer; this text reads that answer and never gives it. It moves no money and holds none.

---

## 1. Title

**Split, draft 1.** Working name in the vectors: `cmip-split-d1`, a test label, not a fingerprint (`stand-ins/encoding-keys.md`).

## 2. The warning

In the box above, first. His two lines, quoted exactly.

## 3. The task it plugs into

**Pending, MOR lead.** Money draft 15's task table has tasks 6, 7 and 16 (Money, "Tasks handed to cMIPs"); none is the split's. Draft 26's are K1 to K5, K7 and K9 (§6); none is the split's either. Which task it plugs into changes the core's task table, so it is the MOR lead's. The stand-in: `stand-ins/task.md`, "stand-in: the split's task, waits for the MOR lead". No number is invented. *TRACED.*

**DubPay's lean, labelled as the lean (from DubPay's plan, Dubsar PR 18):** an Agreements K-task, since it divides what an agreement received; Money keeps only the knot (Money rule 13). Under the lean:

- **Socket:** a field of the receiving agreement's Terms, holding this cMIP by fingerprint and its parameters (the **plan**), signed as the Terms are signed. In the vectors: `split_socket` (stand-in).
- **Its one question:** *"How is what this agreement received divided among those it owes, and does a split made for it match the plan?"*

Until the task is answered, nothing is named in K1's parameters: draft 15's rule 6 ends the payment-side exception under which wave four put such cMIPs there (Money draft 15 report, "For Agreements" 4). *TRACED.*

## 4. Parameters

Read only by this cMIP (draft 26 §4: "Every socket holds a cMIP by fingerprint, with its parameters, which only that cMIP reads"). Amounts are in the unit's smallest part (Money, Definitions, **Amount**). Shares are whole millionths.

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
| **Accepts** | the receiving agreement's Terms and the plan in their split socket; one split (a Statement, §7, S2); the receipts it names and Money's answers on them (rules 5, 9, 11); Agreements' K3 answers on acts made for an agreement (§5.6); for role lines, the K5 answer of the role's spot; the stake as given (stand-in); for play-count, the use record and each receipt's anchoring on the Terms' clock; the payout invoices, their receipts and invoice ends. |
| **Produces** | for a split: **valid** or **not valid**, naming this cMIP and the first rule it fails, or **unchecked**, with the lines it computes; for each payee's line: **settled**, **not settled**, **not shown** (owed, with the amount), **unchecked** or **fork**, *as shown*, each its own result; for a payout invoice: **valid** or **not valid** under this cMIP; for a receipt that came in: **shown** divided, or **not shown**, owed whole, *as shown*. |
| **Never produces** | whether an act counts in an agreement's name (K3's); whether a spot is filled (K5's); a rail's answer (the rail Module's, rule 9); settled or not settled itself (Money rule 15, read). |

## 6. What it declares it needs

In plain words, in `stand-ins/declaration-form.md` ("stand-in: declaration form, waits for Development"): **no keeper**; **a clock**, the one the Terms name, only under `division = play_count` (a month is placed per clock); **a use record** of the module the plan names, under `play_count`; **the stake as given**, under `waterfall`. Draft 26's 5.8.6 can name only "a clock, a keeper"; the use record and the stake have no form there. *TRACED* (5.8.6); the gap, *INFERRED*.

## 7. The rules a verifier or client applies under it

Every answer names **"split, draft 1"** and its rule (S1 to S19). Answer words are the core's: Money draft 15's **valid**, **shown**, **as shown**, **fork**, **settled**, **not settled**; draft 26 §3.6's **valid**, **not valid**, **invalid**, **unchecked**, **shown**, **not shown**, **fork**, where it answers in an agreement. A split, a line and a payout are each answered alone. Where a rule follows wave four, it says so.

### The split, and what came in

- **S1. The plan (MUST).** A split is asked of this cMIP only where the Terms it is made within name this cMIP in their split socket. Parameters missing `service`, `unit` or `rail_fee`; a share outside 0 to 1,000,000; `top`, `roles` and `fee.max` summing above 1,000,000; an unknown word: every split under it is **not valid**, naming S1 [c20]. *Follows W4-D's PA-R1.*
- **S2. The split act (MUST).** A split is a Statement within the agreement's Terms (`terms`), its `kind` a socket naming this cMIP (K7), carrying `for` the agreement's root and `under` its Terms, signed by `service`. Another signer, or another `for` or `under`: **not valid**, naming S2 [c10]. Whether it counts in the agreement's name is Agreements' (5.1.2, 5.6.1(b), task K3): this cMIP reads K3's answer and never gives it. K3 **not valid**: the split is **not valid**, naming S2 and the K3 cMIP [c11]; K3 **unchecked**: **unchecked**, naming S2 [c12].
- **S3. What came in: the knot (MUST).** Under `waterfall`, the split names the one receipt it divides in `settlement` (draft 26, 5.9.1; "`settlement` names a receipt", Money draft 15 report, "For Agreements" 3). Under `play_count`, it names each receipt of the month, and the use record, in `relies_on` (5.13.2). These are Agreements' fields on this cMIP's own act: Money gains no field. Each receipt divided MUST be valid on its rail (rule 9), count under rules 5 and 11, land at a pointer made for the agreement (`paid` naming a payee pointer whose `payee` is the agreement's root, rule 4, counted in its name by K3), and be in `unit`. A named act not held: **unchecked** [c13]. A rail answer pending or unknown: **not shown**, with that reason [c14]. A receipt invalid, failing rule 5 or counting for nothing under rule 11, paid elsewhere, or in another unit: **not valid** [c15, c16]. What came in, R, is the amount the rail Module's answer states (rule 11, last bullet; rule 9), not the invoice's. A receipt that came in and that no valid split names is **not shown** divided, *as shown*, owed whole [c17]; one a valid split names is **shown** divided [c18]. *Follows W4-B's P10.*
- **S4. One payment, one split (MUST).** Two splits of the same Terms whose receipts show one payment (rule 11: "two proofs of one payment are one payment, counted once") are each **not valid**, naming S4 [c19]. Within one split, receipts of one payment count once [c81]. *Follows W4-B's W9.*

### The division

- **S5. Order (MUST).** A split states its lines in this order: each `top` line, in the plan's order; the `fee` line; each role line, in the plan's order; the owners' line, last, holder by holder in the stake's order. Under `play_count`: the cut, then each creator in `creators`' order. Lines of zero are not stated. The right lines in another order: **not valid**, naming S5 [c06]. *Follows W4-B's W1.*
- **S6. The integer rule off the top (MUST).** Each `top` line and each role line is `floor(R × share / 1,000,000)`. The fee line is what the split states, to `fee.to`, at most `floor(R × fee.max / 1,000,000)`; above it, **not valid**, naming S6 [c09, c65]. What the floors leave falls to the owners' line. *Worked* [c02]: R = 1,001, the distributor at 150,000: `floor(150.15)` = 150; the 0.15 goes on. *Follows W4-B's W2.*
- **S7. Role lines, by the spot's answer (MUST).** A role line is filled for X where the K5 answer of the role's spot, for the buyer's assent the incoming invoice serves, is **valid** with X its holder: read, never decided (W4-E's R1). Several holders share the line equally, each `floor(line / n)`; what is left goes to the owners' line [c04]. A spot not filled: the line falls to the owners' line [c01]. K5 **unchecked**: the role line and the owners' line cannot be computed, and the split is **unchecked**, naming S7 [c05]. *The referrer's cut (W4-E) is such a role line, paid by the split.*
- **S8. The owners' line (MUST).** O = R − the `top` lines − the fee − the filled role lines. Each holder of the stake as given (`stand-ins/stake-as-given.md`) is paid `floor(O × part / total parts)`; the k units left go one each to the k holders with the largest remainders `(O × part) mod total`, ties broken by the stake's order. *Worked* [c02]: O = 851, Ana 600,000 and Ben 400,000: 510.6 and 340.4, floors 510 and 340, one unit left, to Ana: **511 and 340**. *Worked* [c62]: R = 902, fee 100, O = 802, parts 400,000, 300,000, 300,000: 320.8, 240.6, 240.6, floors 800, two left: m1 (0.8), then m2 over m3 (0.6 each, m2 first in the stake): **321, 241, 240**. No stake held: **unchecked**, naming S8. *Follows W4-B's W5.*
- **S9. The play-count division (MUST).** Under `play_count`: (a) a receipt counts for month m only where its own anchoring to the clock the Terms name places it in m (draft 26, 5.8.5): another month, **not valid**, *per clock* [c75]; no such anchoring, **unchecked** [c76]; (b) the split names exactly one use record signed by `module` for m, else **not valid** [c77]; two such records that disagree, **unchecked** [c78]; (c) the cut is the sum of `floor(v × cut.share / 1,000,000)` over the receipts, the pool the rest; (d) `pro_rata`: each creator `floor(pool × plays / all plays)`, the units left by largest remainder, ties by `creators`' order; a month with no plays, equally [c71, c72, c80]; (e) `user_centric`: each listener's own receipts, less their cut, by that listener's plays, listeners in ascending order of identity; a listener is the `to` of the invoice the receipt answers (Money's invoice field); receipts whose invoice names no `to`, or a listener with no plays, form one pool divided pro rata [c73, c74]. Terms that state no clock: the Terms are **invalid**, beneath (5.8.6), and this cMIP gives no answer [c79]. *Worked* [c72]: 111 in, cut 11, pool 100, three creators with one play each: 33.33 each, floors 99, one left, the tie to `id-a`, first: **34, 33, 33**. *Follows W4-B's P1 to P7.*
- **S10. Sum (MUST).** The lines stated sum to R exactly; otherwise **not valid**, naming S10 [c08].
- **S11. The match (MUST).** A split is **valid**, naming this cMIP, where S1 to S10 hold and every line it states is the line computed. Otherwise **not valid**, naming the first rule it fails, in this order: S19 and S18 (beneath, and held); S1; S2; S3; S4; then S6, S7 and S8 under `waterfall`, or S9 under `play_count`; S16; S10; S5; S11 [c07, c63]. *Follows W4-B's W7.*

### The payouts

- **S12. Each payout is an invoice of its own (MUST).** A payout is paid against an invoice that: is signed by its `payee` (Money rule 7), or, for a payee that is an agreement G, carries `payee` G's root, `for` G and `under` G's Terms (rule 4), and counts in G's name only where K3 answers **valid** for it (draft 26, §5.6; task K3: cited, never answered) [c66, c67, c68]; `serves` the receiving agreement's Terms (rules 8, 13); is in `unit`; and names in `refs` (the Envelopes field, a knot: draft 26, 5.13.1) the split or splits whose lines it pays. An invoice that lacks one of these is no payout under this cMIP: **not valid**, naming S12 [c32, c33, c35]; a split it names not held, **unchecked** [c34]. An invoice signed by another than its payee is **invalid** by Money's rule 7, and this cMIP is not asked [c30]. *Who signs:* the payee asks to be paid; the service never signs a payee's invoice (rule 7), so a share whose holder signs nothing stays owed (S14).
- **S13. Dues, parts and gathering (MUST).** A payee's **due** in a split is the sum of its lines there, less the rail fee the split states it bears (S16). A payout invoice naming one split pays a part of the due: "An invoice paid in parts is several invoices" (rule 15) [c26]. One naming several splits **gathers**: its amount MUST equal the payee's dues in all of them [c57, c58]; otherwise **not valid** [c59]. Payout invoices of one payee naming a split whose amounts together exceed the due are each **not valid**, naming S13 [c36, c37]. An invoice from one with no line in a split it names: **not valid** [c31]. The sum is this cMIP's, over invoices: Money does none.
- **S14. Each line its own result (MUST).** A line is **settled**, *as shown*, where the valid payout invoices that pay it are each settled (Money rule 15, read) and come to its due [c25, c26]; **not settled**, *as shown*, with what is still owed, where some are not settled or they come short [c38]; **not shown**, *as shown*, owed in its holder's name, where no valid payout invoice is held [c27], with the reason "held below `hold_below`" where the due is below it [c56]; **unchecked** where an invoice end names a receipt not held [c41], though Money answers that invoice not settled, *as shown* [c42]. An unpaid line stays owed in its holder's name, is never spread to another line, never kept, never netted against another line, until a later act closes it. One line's answer never changes another's. *Follows W4-B's W10 and W11, W4-E's R12.*
- **S15. Who pays, and in whose name (MUST NOT).** The receipt answering a payout invoice may be brought in by its payee, or by whoever paid it: for the agreement, it carries `for` and `under` (rules 4, 11). This cMIP MUST NOT read who paid: a line rests on its invoice's settlement alone (rule 15), and a receipt carries nothing more of the payer (rule 12). Whether a receipt made for the agreement counts in its name is Agreements' (§5.6, K3), cited and never answered [c45]; a Money-only client shows it **shown**, naming what it is for and under (rule 4) [c46, c47].
- **S16. Fees (MUST).** The service's fee is the `fee` line (S6). A payout's rail fee: under `rail_fee = service`, the payer bears it, the payee invoices its whole due, and a split stating a fee borne is **not valid** [c55]; under `receiver`, the split states each line's `fee_borne`, at most `max_fee`, else **not valid** [c54], and the payee invoices the line less it [c51, c52], since a receipt short of its invoice settles nothing (rule 15) [c53]. *This is draft 14's rule 21, "payouts net of fees", rebuilt on draft 15's rule 15.*
- **S17. Batches (MUST).** One rail payment carrying several payouts, as draft 15 leaves it (report, "What needs a choice" 4: "one receipt answers one invoice; several from one payment are the split cMIP's"). (a) Several payees in one transaction: where the rail Module answers each output a payment of its own (rule 11), each receipt answers its own invoice; no batch is needed [c48]. (b) One payment for several dues of one payee: one invoice gathers them (S13) [c58]. (c) Several receipts of one payment answering several invoices: one payment, one count; rule 11 says which counts; this cMIP reads no share of a payment and adds no batch field; the other invoices are not settled [c49, c50]. "Two receipts never add up" (rule 15) [c40].

### Where the text stops, and what is beneath

- **S18. Endings: held (MUST).** Money after an agreement ends is not written ("Obligations end, agreements dissolve", to write). Where a split, a receipt it divides, or a payout invoice is not shown before the ending of the agreement it is made for (draft 26, 5.6.4, 5.13.4), this cMIP gives no answer: **unchecked**, naming S18, the reason "held: money after an agreement ends is not written" [c24, c69, c70]. This covers a payee agreement that has ended (W4-D's after_party_end), held likewise.
- **S19. Beneath (MUST).** A split **invalid** under the grammar (5.7.1) and a **fork** of the service's line (5.7.2) are not asked of this cMIP [c22, c23]. Two invoice ends for one payout invoice: its line is a **fork** until a later act ends it (draft 15 report, question 3, the scribe's lean, not a rule) [c43]. An invoice end signed by another than the invoice's signer closes nothing (rule 14) [c44]. A verifier that lacks the cMIP in the split socket answers **unchecked** (draft 26 §6) [c21].

**Qualifiers:** *as shown* on every line, receipt and settled answer; *per clock* on S9(a). Never *disputed* in this draft.

## 8. What it never does

It moves nothing and holds nothing: it reads acts and answers.

| Guarantee | How this cMIP leaves it whole |
|---|---|
| Money rule 5: the payee accepts its rails | it divides only receipts that count under rule 5 (S3); it never names where a payout lands: the payee's own pointer, routing and rule 3 do |
| Money rule 7: who signs an invoice | every payout is its payee's own invoice, or its agreement's under its Terms (S12); the service signs none |
| Money rule 11: who brings a receipt in; one payment, one count | it reads Money's answer on which receipt counts; it never splits one payment into shares (S4, S17) |
| Money rule 12: nothing more of the payer | it never reads who paid (S15); user-centric reads the invoice's `to`, a field the payee chose to fill (S9) |
| Money rule 14: who closes an invoice | it reads invoice ends as rule 14 counts them (S19) |
| Money rule 15: settled or not, no sums | it reads settled or not settled; it adds invoices and lines, never receipts (S13, S17) |
| Agreements: who signed | a split counts only signed by `service`, in the agreement's name only where K3 says (S2) |
| Agreements: what names what | knots in fields only: `settlement`, `relies_on`, `refs`, `serves`, `answers`, `closes`, `settled by`; never `content` read as a knot (5.13.1) |
| Agreements: a fork | never asked of a tip; two invoice ends a fork, never chosen between (S19) |
| Agreements: the stated where | every *as shown* rests on the acts held, at the where the Terms state (5.8.2) |

## 9. The header lines a client shows for it

By the header, draft 1 (96bd525e), read with draft 15's report, "For the header".

- **The Terms:** A1, C4 (directly by `body`), A3, A7; the split socket's cMIP takes a D group (D1, D3, D4) only once the socket is a field the header lists ("Development's lines": "the fields: in Agreements' Terms, the socket of `body` (task K1), `completion` (K2) …"). Until the task is answered, **no line shows the plan** (F9).
- **A split:** C1, C2, C3 (`Agreements, Statement`, `under` and this cMIP), C4 (through `terms`), C5 (`terms`, `settlement`, `relies_on`), A2 (`for` and `under`), D1, D3, D4 for the K7 kind. Its lines are `content`: no line.
- **A payout invoice:** C1, C2; M1 from `payee` and A6 from `amount` (the header's rows still name draft 14's Obligation, type 1: "header to add", draft 15 report items 1 and 3); C4 through `serves` (draft 15 report item 5); C5 `serves`. Its `refs` naming the split: none ("a reference (`refs`) [is] never [an entry] of C5"). For an agreement payee, `for` and `under` have no line (A2 translates a Statement's only).
- **A receipt, an invoice end:** as draft 15's report items 1, 3 and 4 have them.
- **Lines a person needs that the header lacks:** the plan (who is off the top, at what share, what divides the owners' line); a split's lines (received, each line, owed); the knot from a payout to its split. *INFERRED.*

## 10. Stand-ins

Each in its own file under `stand-ins/`, labelled with what it waits for, never folded here:

| File | Label |
|---|---|
| `stand-ins/task.md` | stand-in: the split's task, waits for the MOR lead |
| `stand-ins/declaration-form.md` | stand-in: declaration form, waits for Development |
| `stand-ins/use-record.md` | stand-in: use record, waits for Development |
| `stand-ins/encoding-keys.md` | stand-in: the encoding's keys, waits for the encoding |
| `stand-ins/for-and-under.md` | stand-in: `for` and `under`, waits for the MICS's common fields |
| `stand-ins/stake-as-given.md` | stand-in: stake as given, waits for DubLaw's stake and transfer (held) |

## 11. Vectors

`vectors.json`: 81 cases in seven fixtures, each a set of acts in draft 15's and draft 26's field names, the question asked, and the expected answer with its word, its rule and, where asked, the lines and what is owed. 30 are cases that must fail. Every rule S1 to S19 is named by at least one case, and every answer word (valid, not valid, invalid, unchecked, shown, not shown, fork, settled, not settled, as shown) is given (COUNTED by the checker). **No bytes:** field names only; the keys are the encoding's (`stand-ins/encoding-keys.md`). Identities and act ids are made-up test labels. Money's and Agreements' own answers a case needs are in its `given`: the checker reads them and never computes them.

Checker: `node tools/dubpay/wave-5/split/check.mjs`. It checks that this text and its vectors agree; it is no verifier of the core.

## 12. Suite steps

Freeze test suite v38, MOR branch `claude/freeze-suite-v38-rewrite-n7xipv` at c894ab4, `spec/03-MOR-freeze-test-suite-v38.md`: 40 steps name the waterfall split (37) or the play-count split (3) (COUNTED by a line search, the stand-ins list excluded). Each is run as read onto draft 15 and draft 26; verdicts **pass**, **pass in part** (a part does not fit, named), **does not fit**, **open** (held: endings, stake and transfer), **fail**. The verdict and its reason for each are in `vectors.json`, `suite_steps`, and counted by the checker: **pass 11, pass in part 19, does not fit 4, open 6, fail 0** (COUNTED).

| Steps | Verdict |
|---|---|
| 1.9d, 1.9f, 2.1, 2.2, 2.5b, 3.9b, 3.9v, 3.9am, 3b.7aj, 2.4d, 7.8 | pass |
| 1.3, 1.7a, 2.3, 2.4, 2.4f, 2.4k, 3.7q, 3.7t, 3.7x, 3.7ai, 3.9h, 3.9t, 3.9z, 3.9ag, 7.1, 7.4, 7.7, 7.8a, 7.8b | pass in part |
| 1.9g, 2.4e, 2.4l, 3.9u | does not fit |
| 1.4, 3.6, 3.9o, 3.9ad, 7.7d, 9.1 | open (held) |

What does not fit, in short: v38's receipt "field 9" naming the stake's agreement (the plan names it); a referral in the buyer's claim (no claim act in draft 15); backup services (draft 24's publication fields); routes (task 7's); "invalid" said of what a cMIP can only answer not valid (F11).

## 13. Friction and breaking

Each with the rule, DubPay's lean, and the mark INFERRED unless said.

- **F1. No task** (Money draft 15, "Tasks handed to cMIPs"; draft 26 §6). *Where it cannot be built as written.* *Lean:* an Agreements K-task (§3). Pending, MOR lead.
- **F2. No field for the socket** (draft 26 §4: "An act that … carries a field these tables do not give, is not an Agreements act"). Terms carrying `split_socket` are not Agreements acts as draft 26 stands. *Two honest readers differ:* one writes the plan in a K3 power's parameters, the power's sort a K7 split kind, so that "was it made by those who may" (K3) includes "does it match the plan"; another (DubPay) asks for a socket of its own. *Lean:* a socket of its own, since K3 "never answers about the Terms themselves" and a plan is more than who may.
- **F3. K3 cannot be asked of a Money act.** *Where it cannot be built as written; a finding for the MOR lead, the core unchanged here.* Money draft 15 rule 4: whether an act made for an agreement counts in its name "is Agreements' to answer, under the cMIP in that power's socket (Agreements, §5.6; task K3)". But draft 26's power is "an entry in Terms saying that a Statement of a given kind counts" (§3.2), its sort "a kind of Statement" (§4.2), and K3 accepts "the act asked about (a Statement of that kind)" (§6). An invoice, a receipt, an invoice end or a pointer is no Statement and has no sort. S2's split is a Statement; S3's pointer, S12's agreement invoice and S15's receipt are not. *TRACED* (the quotes). *Lean:* Agreements gives powers a sort for acts of other layers, written with the MICS's common `for` and `under`.
- **F4. The knot out rides `refs`** (Money draft 15, Invoice: `serves` holds "Terms, or an assent"). A payout invoice cannot name its split in `serves` (a split is neither). It names it in Envelopes `refs`, a knot for Agreements (5.13.1, "the layer below's `prev` and `refs`") but never a line of the header (F9). *Two readers differ:* another names no knot out and matches lines by payee and amount alone, which cannot tell two splits' lines apart. *Lean:* `refs`, and the MOR lead says whether it suffices.
- **F5. What moved beyond the invoice** (rule 15: "What a receipt moved beyond its invoice's amount answers nothing"). S3 divides what the rail answer says moved. *Two readers differ:* another divides only the incoming invoice's amount, the overshoot left with the service. *Lean:* divide what moved: the agreement received it, and an overshoot kept by the service is money no line owes.
- **F6. User-centric's listener** (rule 12: a receipt carries "nothing more of the payer"; rule 8: an invoice's `to` binds nobody). S9(e) reads the incoming invoice's `to`. *Lean:* `to`, the one field draft 15 gives; a payee that leaves it empty sends that money to the common pool.
- **F7. The rail fee and "at least that amount"** (rule 15). A fee the receiver bears is known only on paying, but the payee must sign its invoice before. S16 makes the split state each fee before. *Lean:* as S16; draft 14's "net of fees" did not survive rule 15 as written.
- **F8. Two invoice ends** (draft 15 has no rule; report question 3, lean "a fork"). S19 follows the lean. *Lean:* as the scribe's.
- **F9. Where the header misleads** (header draft 1, "Client conformance: matching"; the chain's fields). A payout invoice reaches its text through `serves`, the receiving agreement's Terms; "the Terms' `amount` is compared with what is paid": where the Terms carry a price, a payout of 510 shows "not matching" a price of 1,000 (as W4-B's WF7). M1 and A6 still name draft 14's types. `refs` is never C5, so the knot from a payout to its split has no line; the plan has none until its socket is listed. *Lean:* matching compares A6 only for the incoming invoice; C5 carries the knot out.
- **F10. Gathering is a sum** (rule 15: "Money does no sums"). S13's gathering adds dues, not receipts: this cMIP's sum. *Lean:* consistent with draft 15; noted so another reader does not read it as Money's.
- **F11. "Invalid" from a cMIP** (draft 26 §3.6, **Invalid**: "the cases are those the grammar rules of §5 name"). v38 says "invalid" of a split not summing (3.7t), Terms with no vault (3.7ai) and ownership Terms naming a split cMIP (3.9t). This cMIP can answer only **not valid**. *As W4-B's WF4; lean:* v38's next version rewords them.
- **F12. Endings held** (S18). A payout owed for money that came in before the ending, paid after it, is not written (W4-B's WF5, carried). *Where the text stops*, by choice.

## 14. What wave four gave, and what draft 15 changed in it

- **W4-B, waterfall split** (MOR draft PR 469 at 9b07366): W1, W2, W3, W5, W6, W7, W9 kept as S5, S6, S7, S8, S10, S11, S4; W8 (one numbering) dropped: a payout names its split by act id; W10 (a payout's receipt naming the split in `fulfils`) replaced by S12 (the payee's invoice, its `refs`); W11 kept as S14; W12 (never the price) kept in S3 (R is what moved); W14 kept as S19 and S18. The plan leaves K1's parameters.
- **W4-B, play-count split** (same PR): P1, P3, P4, P5, P6, P7 kept in S9; P2 (no clock, not valid) becomes the grammar's **invalid** (5.8.6), since the plan is in a socket; user-centric's payer, "finding FD4", now the incoming invoice's `to` (F6).
- **W4-D, payouts to a party that is an agreement** (MOR draft PR 466 at f2286ac): PA-R2's "a member the band's words name as its receiver" replaced: draft 15's rule 4 gives the agreement its own pointer and invoices made for it (S12); after_party_end and the hold are held with endings (S18).
- **W4-E, the referrer's cut** (MOR draft PR 468 at 27954b6): R1 (the spot's answer read) and R12 (each cut its own result) kept in S7 and S14; R9 and R10 (draft 14's obligation, rule 17's flow or vault) gone with draft 14.
