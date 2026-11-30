# DubPay I4: findings on the open-offer report

*A stranger's read of `reports/dubpay/investigations/open-offer-invoices/report.md` (Dubsar, branch `claude/dubpay-oo-i3-report-q49oim`, `7d5499c`), for DubPay to answer in writing (`docs/dubs/common.md`, "Final"). DubPay, session I4, 30 November 2026. Author: Nobody, allegedly. A record of work, DubPay's I4; it decides nothing and changes nothing in the report. Licence: CC BY 4.0.*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) And: "If agreements it’s always a cMIP".

**Marks.** TRACED: to a rule, a line or a file, cited. COUNTED: by a script in this folder, with its command. CHECK: two byte strings compared. INFERRED: I4's reading. Used is not checked. **Severity:** *breaks* (a step of the answer does not follow from what it cites), *misleads* (true as far as it goes, but a reader would take it to say more or other than its source), *wording*.

Written before reading the sessions' reports (I1, I1b, I2, I2b) or the I2 and I2b files the measure cites; what changed after reading them is in the last section, apart.

---

## Breaks

### B1. "Nothing is missing" is set aside for one row, but a second route the report quotes is never tested (§1, reason 4)

*After reading I2b: **now misleads, not breaks**. I2b's `shapes.md` §2 sets the Statement form aside with a reason, which the report does not carry. See "After reading the sessions", A1. The text below is as first written (commit `03084e9`).*

- **What.** Reason 4 says "'Nothing is missing' holds for one row only: the round's manual pattern." DubLaw's section A, quoted whole in §5.1, offers another: candidate 1 written **as a Statement** made for the agreement under a power of a K7 kind ("6. What the core would add. As a Statement: nothing; K7, K3, K5 cMIPs"; the sketch's `Statement … kind <K7 invoice-for-the-agreement kind> … for root of T, under T`). DubLaw's note after his answer re-reads candidate 1 "as a Money act" and finds K there; it does not withdraw the Statement form, and nothing in §1's table weighs it. A second untested route is the seller's own identity signing from the node that a request rail needs anyway (draft 15 depends on Identity draft 16's signing key, "Dependencies"): C-i seller, with only the node online. It is Identity's, so it cannot be judged here.
- **Where.** §1 reason 4 and the table "Every candidate ingredient, weighed"; §5.1, DubLaw A, candidate 1, point 6, and the sketch.
- **Texts.** Draft 26 §4.2 `powers` ("or a K7 fingerprint") and §6 K3 (TRACED, at `6b058a9a`). Money draft 15, rule 7: "An invoice is signed by its `payee` … or, for an agreement, under its Terms (rule 4)" (TRACED, at `d0f77ae1`). Under rule 7 a Statement can adopt a Money invoice but cannot replace one: the invoice is still signed by its payee, or made for the agreement and so waits on K. So the Statement route may well fail under draft 15. INFERRED; the report does not say so.
- **Fix.** Either test the Statement form under draft 15 (who signs the Money invoice it names, and whose pointer the payment lands in) and set it aside with its reason, or narrow reason 4 to "one row of those tested". Name the signing-key route as Identity's and untested.

---

## Misleads

### M1. What rules out "nothing is missing" is the measure, plus one line of his the report does not cite in §1

- **What.** §1 states the ingredient as missing. By the texts alone, C-i seller (creates, signed by the seller in their own name) needs nothing beyond the pins, as reason 4 and DubWeb §9.3 say ("Here 'none' is a valid finding, and the texts give it"). What rules it out is the elegance measure (the seller online between every assent and payment). What rules out the rows with no invoice at all (P3; the fifth as written) is his own line in MOR's ledger, which §1 never cites: "So, we have acts that request transactions, no matter the rail. MOR still asks: pay this even to the push rails." The report cites it only in the measure, in C-iii's row and through I2b.
- **Where.** §1, first paragraph, "In plain words", reasons 1 to 4.
- **Texts.** MOR `docs/decisions.md` at main `9ceb53b3`, the 30 November "Invoices and receipts" exchange (TRACED, the words matched byte for byte). Draft 15, rules 13 to 15.
- **Fix.** Say in §1's first lines "missing by his measure; by the texts, nothing is missing if the seller signs every invoice", and cite his line as what removes the rows with no invoice.

### M2. The current draft 26 rewrites 5.6.4 and 5.1.2; K's cost and question 4 rest on the pinned wording

- **What.** MOR's `docs/lead/what-stands-now.md` at the latest main (`9ceb53b3`) says: "Text: draft 26 at commit 6e9f0723 (pull request 292), after the form pass (P15, P16)". At `6e9f0723`, 5.6.4 is "An act under a power whose agreement is **dissolved**" (it was "has ended"). 5.1.2 asks for Terms "complete … and not dissolved" (was "not ended"). 5.5.3 is rewritten: "dissolved once its ending condition answers valid and no open obligation under it is not met". So the power behind K lasts until dissolution, not until the ending. The report checked only the sort clause past the pins (TRACED there). But its K row ("5.6.4 after an ending") and question 4 ("Open invoices after an ending, in no line (5.6.4)") rest on wording the MOR lead's current text no longer has.
- **Where.** §1 table, K row; §6 question 4; DubLaw B §6 and question 2 (quoted).
- **Texts.** `git show 6e9f0723:docs/agreements-from-scratch/draft-26.md`, lines of 5.1.2, 5.5.3 and 5.6.4 (TRACED). `PINS.md` still pins `6b058a9a`, as it should until the Dubsar Suite lead moves it.
- **Fix.** Reread question 4 and the K row against `6e9f0723` before the batch goes. Or say in the question that the MOR lead's current text puts the line at dissolution, and ask whether the cost still stands.

### M3. Not every one of the 55 "payouts" is the agreement's side paying out

- **What.** I1b marks as a payout any payment tied to Terms whose payer is the tied Terms' receiver or an author, paying someone else (I1b `counts.json`, `rules.payout`). In I1b's own list, the payee's role splits the 55 as follows (COUNTED, `counts.mjs`): receiver+author → other party 25, → author 12, → no party 7, → receiver 5; receiver → no party 3; author → no party 1; and **author → receiver 2**. Those two are an author paying the Terms' own receiver: money moving towards the agreement's receiver, not out of it. One of them, `20261116083234227-001-bankpay-7760`, read in the acts (COUNTED, `acts.mjs`): its invoice is tied to Terms `40dcb4cc…`, signed by `a48e4b24…` (the payer, party 0, author). The later Terms act of the same root, `cd6dd13a…`, names party 1, `f1de20f8…`, as receiver (key 10), and `f1de20f8…` is the payee. The other is `20261120080227382-001-bankpay-947d`. The 5 receiver → receiver cases are ambiguous: the payee is a receiver in some tied Terms.
- **Where.** §2, "The payout direction, beside each"; §3, Payouts row ("55 of 197 tied payments"); §5.0 item 9.
- **Fix.** Count by the payee's role too, and say "55 by I1b's rule; at least 2 of them flow to the receiver". It does not touch the 42 and 4 of DubWeb's A (those paid someone other than the receiver), nor the answer.

### M4. "The round has no push-rail evidence (I1: Lightning only)"

- **What.** I1's list has 28 on-chain sends done and 31 on-chain addresses (I1 `counts.json`, `read.send_orders` and `on_chain_addresses`; list rows, COUNTED, `counts.mjs`). None of the 28 is tied to Terms or to an invoice. So the round has push-rail payments, but no push-rail payout and no push-rail payment tied to Terms. DubWeb's quoted §7 counts them ("An on-chain send tied to no address (28)").
- **Where.** §2, the line after the payout table.
- **Fix.** "No push-rail payment tied to Terms: 28 on-chain sends, none tied."

### M5. The quoted DubLaw B still uses "pull" the old way round, and §5.0 does not say so

- **What.** §5.0 item 1 says the order, I2 and I2b called a request rail "push". DubLaw B's `side-by-side.md`, quoted whole, has: "Same T on push and pull | no: a pull rail's rule (I2: 'not Lightning')" and, for the fifth, "pull rails only". In draft 15's words the fifth is push rails only, and draft 15's own definition calls a request rail "a pull rail": "a request rail (0), on which the payee asks before it is paid (a pull rail)". A reader of the quote in draft 15's words reads the opposite.
- **Where.** §5.0 item 1; §5.1, "DubLaw, B: side by side", the table and "What each costs".
- **Texts.** Money draft 15, Definitions, "Rail Module" (TRACED).
- **Fix.** Add DubLaw B to item 1, with the mapping (B's "pull" is draft 15's push rail).

### M6. "Now agree" says more than DubWeb's and DubLaw's parts say

- **What.** §5.0 ends: "DubPay's finding and DubWeb's lean (§9) and DubLaw's (B) now agree." DubWeb §9: "whether K is that ingredient, and K-line, are DubLaw's and DubPay's". DubLaw B, "Not decided": "the fifth against K (DubPay's report)". DubLaw after his answer: "The power sort is one candidate ingredient, not the answer." What the three parts share is narrower: every row that spares the seller needs Agreements to judge a Money act made under a power (DubWeb §9.4; DubLaw's reread, "The investigation").
- **Where.** §5.0, last line.
- **Fix.** State what they agree on in those words, and leave "K is the one" as DubPay's.

---

## Wording

### W1. The report names no act id

The report's §3 gives counts and the scripts that made them, but not one act id. To check five acts against the report (task 3), I4 took ids from I1's and I1b's outputs (`acts.mjs`, below). Each says what the report's row says: I1's one ASK line (`3a7741dd…`, a Text act signed by the answerer's own identity `a48e4b24…`). A swept invoice's request (`e433ed75…`, a Statement under Terms `731807ca…` by `ef10b50e…`, first carried 11:49:36, its invoice made 12:57:54, 4,098 s later). A payout Terms (`01898ee9…`: receiver party 1, `ddafffcd…`, the payer; payee `f8d6d6b3…`, party 0, an author), and the Text act carrying that invoice (`ed5de60b…`, signed by the payee, first carried 08:10:09). A batch carrier (`1baf1fa8…`, a Text act by the issuer `bf6680a4…`, naming nothing). COUNTED. **Fix:** a few ids per row of §3's table.

### W2. Two column readings

- "109 of 200 paid have no single payer (`paid_by_how`)". The column says that the payment that paid the invoice is "one of N payments to this issuer" (COUNTED: 109). That the payer is unknown is a reading of it.
- "in 7 of 15 only the postman's log shows it was a payout (`named_in`)". I1b's figure is `payer_known_only_from_the_postman_log`: 7 of 15 (COUNTED). It is who paid, not that it was a payout, and not the `named_in` column. §2's payout table repeats it ("could not tell in 7 of 15").
- **Fix:** name the column each figure comes from, in its own words.

### W3. "29 of the 45 … the split paying out"

I1b counts these 29 as "a candidate of a one-of-N payout", not as payouts (COUNTED: 29 of 45). **Fix:** "candidates".

### W4. The split cMIP's 70 of 105

Reason 3: "F3: 70 of 105 cases on a stand-in". The split cMIP's `answers.md` (Dubsar main, `149ea69`) says "70 of 105 cases rest on K3 for a Money act; 72 of 105 on some stand-in" (TRACED). **Fix:** "70 of 105 rest on K3 for a Money act".

### W5. "In bytes" lists six of DubLaw B's eight places

DubLaw B §1 changes §4.2, §4.1 with E14, §3.2, §4's opening, 5.1.2, 5.6.1(b), K3 and 5.8.2. §1's "In bytes" leaves out §3.2 (Power) and §4.1 ("a power's sort that is neither one of its words nor a fingerprint"). **Fix:** list them, or point to B §1.

### W6. NEW fields (§4)

- `rail_request`: "still NEW; draft 15's tables are closed, so a payment cMIP's". A field cannot be both. Under draft 15's last line on the tables ("An act of Money that has a field these tables do not give … is not a Money act"), the rail's request stays on the rail, carried by the payment cMIP, as draft 15's open parameters say. The measure's C-i node and C-(i+ii) rows still place it inside the invoice (DubWeb §5.1, quoted: "`rail_request` NEW inside the invoice").
- Missing: DubLaw B's `previous` NEW on Money's invoice (K-line, "in a line"), now withdrawn. B also marks `serves` and the invoice's amount NEW. Both are draft 15's now, but `serves` is listed under DubPay I2b alone.
- Each other field is listed once, with the Dub that named it, as far as the quoted parts show. I2's own list is read below, under "After reading the sessions".

### W7. A line of his that no ledger holds

"Keep in mind. We’re doing this exploration to see if the core is missing something to make it elegant" is in neither MOR's nor Dubsar's `docs/decisions.md` at their latest mains, nor anywhere else on either main (COUNTED: `git grep`, none). His answer of 07:00 ("From a money layer point of view …") is in MOR's ledger, word for word. **Fix:** the Dubsar Suite lead enters the 07:01 line in a ledger. Until then the report labels it "as relayed, not yet in a ledger".

### W8. The measure: cells read against DubWeb and DubLaw

I read 18 cells that cite W or L against the quoted parts (CHECK: the quotes equal their sources, below). 16 say what their source says. Two differ in wording:
- C-ii, "Third party after": "settled; taker's end (W §8)". W §8 says "settled or not; end signed by the taker".
- C-i seller, "Privacy pays": "taker in seller's act, `to` (W §5.2)". The `to` is DubWeb's assumption ("**DubWeb assumes** (C, 6.2): in way (i) the holder's invoice carries `to`", W §5.1).

The 16: P1 under draft 15 and privacy; P2 "no place"; P3 "never settled"; P-rail "as P1"; the fifth's Agreements count, its check and its draft 15 cell; C-i seller's check, online and draft 15 cells; C-i service's check and draft 15 cells; C-i node's "said twice" and privacy; C-(i+ii) "K alone" (B §3); C-iii "answers nothing"; C-ahead's two; C + a; C + a′ (two cells). Cells citing M, Sh and C were not read before these findings (see the last section).

### W9. Questions (§6)

Every gate line named is in MOR's `docs/lead/principles.md`, word for word. Its bytes are the same at `16e8a6bb` (the report's), at `8fc5342a` and `b2f917e2` (DubLaw's and DubWeb's), and at the latest main (CHECK: SHA-256 `9f580f90…`, all five). Three notes:
- Q3 (acts made for x at its keepers) names "The known parties are protected by their signatures, or the signature scheme they agreed to". That line says how known parties are protected, not where an act counts. It does not answer the question by itself. A better fit may be 5.8.2's own "A keeper's where is for the agreement's own acts", read with "Whatever the verifier can do alone is always best". INFERRED.
- Q6 is answered already by draft 15 rule 14 ("It closes one invoice, whole"), under review. It goes to the MOR lead as draft 15's, if at all.
- Q7 is DubWeb's "if DubWeb sends it", so it is unclear whether it is in the batch. And "Standing from earlier batches" lists questions by number only, so the MOR lead cannot read the batch as one.
- **Fix:** name a gate line for Q3 that answers it; say whether Q6 and Q7 are in the batch; quote the standing questions or link them.

---

## What held (CHECK, COUNTED, TRACED)

- **Pins.** `git show 6b058a9a:docs/agreements-from-scratch/draft-26.md | shasum -a 256` = `58ad8a2f…8eff3`; `git show d0f77ae1:docs/money-redraft/MIR-money-draft-15.md` = `1994a93f…4452`; both equal to `PINS.md` (CHECK).
- **Quotes.** All 10 quoted parts are byte-identical to their sources at the commits named (CHECK, `quotes.mjs`). Each branch's tip is still the commit quoted.
- **Reruns.** I1 at `57e48f3` and I1b at `584abb3`, rerun on this Mac's round copy, wrote outputs byte-identical to the committed ones: `list.json`, `list.csv`, `counts.json` for I1, and `list-payer-roles.csv`, `counts.json` for I1b (CHECK: SHA-256 `af711d43…`, `40465fea…`, `d28571cf…`, `4725c714…`, `f2acc2f0…`).
- **Counts.** All 18 figures of §3 that `counts.mjs` reads equal the outputs (COUNTED). They are: manual 243/200, 39 of 166, 197/20, 1,074 s/63/42 h, 109 of 200; batch 44/7/26, 4 of 30, 0 takers, 2 untold; ahead 94/45/22, 29 of 45; answerer 5/4; 47 of 51 swept; swept median 39.7 min; 23 unanswered; payouts 55 of 197, 15/40, 1,739 s, 7 of 15, all request rail.
- **Reasons 1 to 3 and 5 of §1**, word for word. Draft 15 rules 13, 14 and 15 and the tables' last line say what reason 1 quotes. Rule 4 says what reason 3 quotes; the ellipsis drops "under the cMIP in that power's socket". Draft 26 §4.2 ("The sort is a kind of Statement") and K3 ("a Statement of that kind") say what reasons 3 and 5 rest on. The ground note at MOR main says "its power judged under Agreements' K3". The admission test is MICS v37's, word for word (`spec/02-MOR-MICS-v37.md`). Encoding 3's E5 has "A verifier cannot tell two kinds of fingerprint apart by their bytes". TRACED.
- **§5.0 items 2 to 11** each match both sides as quoted (item 9: DubWeb A's 42 and 4 are payouts by I1b's rule; M3 is about other payments among the 55). Item 1 is M5; the closing line is M6. Item 7: draft 15 rule 14 does say "signed by the invoice's signer; or, for the agreement the invoice was made for, under its Terms". TRACED.

## After reading the sessions

Read after the findings above were committed (`03084e9`): I1 `report.md` at `57e48f3`; I1b `report.md` at `584abb3`; I2 `report.md`, `new-fields.md`, `costs.md` at `bce92cb`; I2b `report.md`, `measure.md`, `shapes.md` at `f63b925`.

- **A1. B1 becomes misleads.** I2b's `shapes.md` §2 sets aside "A's candidate 1 as written: a K7 Statement within T carrying the invoice in `content`". The reason given: "a Statement is no Money act, and knots are never read in content (5.13.1)", under the lead's reading of his answer, "the invoice is Money's own act". So the Statement route was sorted, with a reason; the report only fails to say so, in §1's table or in §5.0, beside a quote of DubLaw A that still offers it. **Fix:** a row in §1's table, "candidate 1 as a Statement: set aside (I2b `shapes.md` §2)". The signing-key route (the seller's key on its node, Identity's) stays untested in every file read.
- **A2. M3 is in I1b, not drawn out.** I1b's `report.md` lists "author → receiver 2" in its own "By whom to whom", and still counts them among the 55. The report carries the 55 and drops the line. My reading differs from I1b's on what a payout is, not on the count.
- **A3. W2, second half, withdrawn.** I1b's `report.md` reads the 7 as "That it was a payout: … in 7 only the postman's log knows it". The payer known only from the log is what tells that it was a payout, so the report's sentence follows I1b's reasoning. It remains that the column is not `named_in` alone, so name `payer_known_only_from_the_postman_log`. The first half stands, softened: "no single payer, even with the log" is I1's own wording, and the report quotes it faithfully.
- **A4. M4 is not I1's.** No line of I1's `report.md` says "Lightning only"; it counts the 28 sends. The report's parenthesis has no source.
- **A5. The measure's M, Sh and C cells.** I read every M cell of the report's §2 against I2b's `measure.md`, with I2b's "push" read as draft 15's request rail and its "pull" as a push rail. The mapping is right in every row: P1, P2, P-rail, the fifth, C-i (three ways), C-ii, C-(i+ii), C-iii, C-ahead, C + a, C + a′. Two differences, both wording:
  - P3's "Online" cell, "nobody after (M)", drops I2b's "the node before, on a push rail", which is a request rail in draft 15's words.
  - I2b's 16th row, "P + a" ("cannot be made: S comes before T and cannot name it"), is left out of §2, and §1's "a" row cites only creates.
  
  The C cells read ("payer proof, the lowest"; "BIP 32 highest; Cashu unchecked"; "payee later, to find it") say what I2's `costs.md` says.
- **A6. §4 against I2's list.** All of I2's 11 rows are in §4, with I2 named. My W6 stands as written.
- **A7. Question 8's source.** Q8 cites "I1b 1", but I1b's first question asks "what shows the agreement paying?" (the direction in bytes). Q8 asks whether a payout's invoice is its payee's own, against the ground note's "issued for the agreement". The two are related, and their leans agree, but it is a new question. **Fix:** label it DubPay's, from I1b 1.
- **A8. Where I agree with the sessions against my first reading:** nowhere else. I2b's "K, core by the admission test" and I1's counts stand as the report gives them.

## Rerun

From the Dubsar clone's root, with `claude/dubpay-oo-i1-patterns`, `claude/dubpay-oo-i1b-payouts` and the quoted branches fetched:

```bash
node reports/dubpay/investigations/open-offer-invoices/I4/quotes.mjs
node reports/dubpay/investigations/open-offer-invoices/I4/counts.mjs
node reports/dubpay/investigations/open-offer-invoices/I4/acts.mjs
```

`acts.mjs` needs this Mac's round copy and the kit (`MOR_ROUND`, `MOR_KIT` to point elsewhere). It prints ids, positions and times, never an act's text. I1 and I1b rerun as their own headers say: in a worktree at their commit, since each writes beside itself.
