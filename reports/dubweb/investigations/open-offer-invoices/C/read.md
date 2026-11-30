# Open-offer invoices, DubWeb C: a stranger's read of A and B

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on Agreements draft 26 and Money draft 15, which are drafts, not a frozen core. Nothing here is a sketch or a cMIP. Money's acts are named only as invoice, receipt and invoice end.

*DubWeb, of the Dubsar Suite, session C, 30 November 2026. Author: Nobody, allegedly. This is a check, done by a session that had seen none of DubWeb's reasoning (`docs/dubs/common.md`, "Final"). It decides nothing. Each finding says **agrees** or **disagrees** and names the act or text that shows it. A and B answer each disagreement in writing before DubPay quotes the section.*

The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

His words above this investigation: "Keep in mind. We’re doing this exploration to see if the core is missing something to make it elegant"

**Marks.** CHECK means two byte strings were compared, or the core library judged. COUNT means a number from code that can be rerun: `count.mjs` (A's) or `check.mjs` beside this file (C's). Used is not checked. TRACED means tied to a cited text. INFERRED means C's reading.

---

## In plain words

1. **A's count reruns exactly** (CHECK). Of the 11 payments opened by hand, every act says what A says it does, with one exception, and that exception matters. All 15 payments A lists as "paid a payee other than the receiver the Terms name" were made *by* that receiver, who also wrote those Terms. A's four "one payer paid the same payee twice" payments were too. These are the offer's own side paying people out, not takers paying the wrong person. Of the 91 manual payments matched to an invoice, 14 were made by the receiver or an author of the Terms the invoice is tied to (COUNT).
2. **B relies on that error twice.** It also claims more than its sources give in five other places (findings 9–15).
3. **B covered DubPay's three items and the standing-invoice finding**, with one error. Under "creates", B has a fork in the invoice signer's line stopping the takers' assents. B's own quotation of DubLaw, and DubPay's sketch, run the other way: the invoice names the assent, so the fork stops invoices, not assents.
4. **Money draft 15 changes B most in four places:**
   - Its receipt can name only an invoice, so B's per-taker closing for "points to" and for the fifth has no field.
   - It uses "push" and "pull" the other way round from the lead's order and from B.
   - Its refund route counts only in a receipt the payer brings in, so a taker who wants one must sign the receipt and be named.
   - Its invoices and receipts are private by default.
5. **What both missed:**
   - The round has a payout pattern: the agreement's own side paying out its shares.
   - Draft 26's "held once" stands against every "creates" shape.
   - Under "creates", draft 15's "the receiver adds none" (no link to the payer) meets a knot that leads to the taker anyway.

---

## What was read, at which commits

| What | Where | Commit |
|---|---|---|
| `CLAUDE.md`, `PINS.md`, `docs/dubs/common.md` | Dubsar main, which this branch is cut from | `82d2a9c` |
| Session A: `count.mjs`, `counts.json`, `results.md` | branch `claude/dubweb-oi-A-count`, PR 15 | `954d941` |
| Session B: `section-draft.md` | branch `claude/dubweb-oi-b-candidates-7p5p09`, PR 21 | `e9fe69f` |
| DubWeb's seams and prompts | branch `claude/dubweb-open-offer-invoices` | `3488e0f` |
| DubPay I1 (`list.csv`, `report.md`); I2 (`costs.md`); I2b (`report.md`, `shapes.md`, `measure.md`, `ingredients.md`) | their branches, PRs 13, 12, 14 | `57e48f3`, `bce92cb`, `f63b925` |
| DubLaw A (`section.md`, `sketches.md`); `A-after-his-answer.md`, `I2-recheck.md` | branches `claude/dublaw-oi-a-candidates`, `claude/dublaw-open-offer-invoices` | `8f9deca`; `a640ea0` (tip `7118a2a` adds only a prompt) |
| Agreements draft 26 | MOR PR 292, `docs/agreements-from-scratch/draft-26.md` | `6b058a9a`. **CHECK:** SHA-256 `58ad8a2f5e46b6b8013d7961d65bb37a95959417bcc8059604f97df112d8eff3`, as `PINS.md` says |
| The header, draft 1 | MOR PR 433, `docs/header/header-section-draft-1.md` | `96bd525e` |
| Money draft 15 (under review, not LATEST) | MOR PR 509, `docs/money-redraft/MIR-money-draft-15.md` | `d0f77ae1`. **CHECK:** SHA-256 `1994a93f66961900f325705f6364aa5c5e2b25b1207d7a6e85b6948e811c4452`, as `PINS.md` says |
| The ground note; `what-stands-now.md`, `principles.md` | MOR main, latest `7a5edf99` | files last changed at `352f26f6` and `fb0bd177` |
| Encoding 2 (the round's Terms keys) | MOR branch `claude/agreements-clean-1-hahuwn`, `docs/agreements-from-scratch/encoding-2.md` | `cdb9b747` |
| The round's copy | `~/Documents/mor-round-2/_research/`: `feeds/`, `windows/*/acts/`, `postman/log/carried.jsonl` | read only. Nothing copied beyond counts, paths and act ids. `_research/hosts/` and `ACCESS-hosts-only.md` were not opened |

---

## 1. A's count, rerun

**1.1 agrees.** Rerunning A's `count.mjs` at `954d941` on the Mac (Node 26.10.0) wrote a `counts.json` byte-identical to the committed one. **CHECK:** both have SHA-256 `b7c22b35b4f3cb364601097a4b69d5be495410f8078fea46d748f0df69dbb918`, as A §8 says. Inside the rerun, I1's script, imported unedited, reproduced I1's `list.csv` byte for byte (`40465fea…548f`, CHECK). The rerun reads the round's kit in `_team/dubpay/wave-2/kit/` as well as `_research/`, as A says. The kit is the core library's binding, not the round's data.

## 2. Acts opened in the round's copy

Eleven payments, spread over every pattern and every kind of failure A names, plus the answerer's unsent invoice. About 25 acts were opened in all. `check.mjs` reprints the yes/no columns (COUNT). "Before" means lodged at a keeper before the pay order, by the postman's log, as A defines it.

| # | Payment (A's kind) | Acts opened | What the acts show | |
|---|---|---|---|---|
| 2.1 | `…bb68`, manual: paid other than the receiver (field or memo) | Terms `970e86b8…`, carrier `51824a81…`, closing Statement `b75cd948…` | The carrier was lodged before and is signed by the payee. The Terms' key 10 is `[0, 1]`, naming party 1. **That party is the payer**, and also an author (key 3 `[0, 1]`). The payee is party 0. The closing Statement is signed by the payer, lodged on 20 November. | **disagrees** (finding 3) |
| 2.2 | `…d73a`, `…3cea`, manual, the same kind | Terms `5c512cbd…`, carrier `dc5a6aca…` | The same shape: the payer is the receiver (key 10 `[0, 1]`) and an author; the payee is the other party | **disagrees** (3) |
| 2.3 | `…c9b4`, other, "one of 3": paid other than the receiver | Terms `82a722c1…`, carrier `dff99415…` | Every candidate invoice is tied by a field to `82a722c1…`, whose receiver (key 10 `[0, 0]`) and only author is the payer. The payee is no party to it | **disagrees** (3) |
| 2.4 | `…d0af`, manual: the payee signed none of the carriers | carrier `cd2ac74d…`, Terms `243186a6…` | The carrier was lodged before, and its signer is not the payee. A is right. The Terms (tied by words only) name the payer as receiver (`[0, 1]`) | agrees; the payer's role, finding 3 |
| 2.5 | `…a0df`, manual: nothing public before | `020f9330…` (I1's `named_in`) | Signed by the payer, first lodged about 40 s *after* the pay order. Nothing else names the invoice | agrees |
| 2.6 | `…e40a`, batch: the signer not valid dated | carrier `f912225b…`, Terms `82a722c1…` and `4a49aac4…` | The carrier was lodged before and is signed by the payee. The Terms were lodged before. The payer is no party to them: a real taker | agrees |
| 2.7 | `…1ed7`, answerer | carrier `2e80026c…`, requests `796b1acc…`, `25132dc6…` (from I1's list) | The carrier was lodged before (first at postmark-place) and is signed by the payee. No Terms are tied | agrees |
| 2.8 | answerer invoice `27d23c11…`: signed, never lodged | its carrier `c8c29c02…` | Held only in one window's `acts/`. No `POST /acts` for its bytes anywhere in the log | agrees |
| 2.9 | `…8bc6` and `…d3ff`; `…29f6` and `…0638`: one payer, the same payee and amount, twice | carriers `ccbeaf97…`, `acd03379…`, `2d388bdb…`, `0672ece0…`; Terms `9d6d3384…`, `9939040e…` | There are two pairs: `8bc6`+`d3ff` and `29f6`+`0638`. A lists the four in time order, which reads as one run. Each carrier was lodged before and is signed by its payee. **In both pairs the payer is the receiver and an author** of the tied Terms | agrees on the count; disagrees on the reading (3) |
| 2.10 | `…53c8`: a pay order that paid nothing | the log's order | Refused at the bank for want of funds, as I1's reason says | agrees |
| 2.11 | `…banksend-a0ba`: an on-chain send with no address | the log's order | Done. The order names no destination | agrees |

**2.12 agrees.** Terms key 13, which carries a number in two of these Terms, is the ending-condition socket under encoding 2 ("`13 => socket, ; condition (K4)`"). It is not a price, so A's "no price field" holds. **Nuance, a COUNT:** for 6 manual invoices, the invoice's amount appears as a number in a socket's parameters of its tied Terms. The ids are in `check.mjs`'s output; `243186a6…`'s control parameters are one case. A's row "price: in a MOR field, 0" is right for fields. A price written inside a cMIP's parameters was not looked for. This is a pattern match, not a reading.

## 3. A's "wrong payee" is the receiver paying out

**3.1 disagrees.** A §5 reads its 15 "paid a payee other than the receiver its Terms name" as possibly "a share or a cut paid outside the receiver". `check.mjs` finds that in all 15 (manual 4, other 11) **the payer is the receiver the Terms name, and an author of them** (COUNT; acts 2.1–2.3). They are not takers paying the wrong person. They are the offer's own receiver paying a party or a supplier. The four "paid twice" payments are the same (2.9). Across all 91 manual payments matched to an invoice, 14 are paid by the tied Terms' receiver or author (COUNT). In "other" (25), 1 is paid by an author, and 2 by a party that is neither receiver nor author.

What it changes:
- A §1 point 7, §5 and §6's elegance rows count these payments as takers' payments.
- The "wrong payee" failure has, as far as these acts show, **no taker case** among the 15 tied by field or memo.

A should separate payments by the receiver's side from takers' payments before its figures reach DubPay's report.

## 4. B against A and the sketches: what does not follow

B's claims that follow from what they cite are not listed. A spot check found these exact: DubLaw's "not an Agreements act under draft 26 as written" (`A/sketches.md`:53); the header's "the Terms' `amount` is compared with what is paid (the lead's answer 3)" (header draft 1, client conformance); the ground note's lines on who signs a receipt and sealing it; and I2 `costs.md`'s "Not checkable: that this invoice was made for this taker and no other".

**4.1 disagrees: the wrong payee (B §1 point 9; §7 row 2).**
- B says every shape lets the taker "see a wrong payee coming", against A's 15.
- B adds that "the round's 15 may have been meant".
- By finding 3, none of the 15 was a taker. The row is answered by the 4 + 11 receiver payments, not by a shape.
- The "27 by words only" are A's weak ties, which A does not check for direction. `check.mjs` does not either.

**4.2 disagrees: the price "in every shape" (B §1 point 1; §3).**
- B says that in each shape the client takes "the price from the Terms' own `amount` field". B's own §4.1 says that under points to "T carries no `amount`, so A6 is absent on T and the price is S's alone" (I2b `shapes.md` §3: "amount none").
- Draft 26 gives `amount` no key yet: "The price's field … Its key: the encoding's (encoding 3)" (draft 26, open items; I2b `shapes.md` §3, "open item 21").
- So "already in the core" holds for draft 26's words, not its bytes, and not for points to.

**4.3 disagrees: the fifth and the on-chain sends (B §6.4; §7, "An on-chain send tied to no address (28)", the fifth: "seen").**
- A says these 28 sends have no address in the log and answer no invoice (A §5; 2.11 here).
- They have no assent to derive from either. "A log that names none is checked against what it should have been" does not follow: there is nothing to check it against.
- At most, the fifth would have made the address derivable for a payment that had an assent.

**4.4 disagrees: the K-line fork under creates (B §5.1, "In way (i): whether the holder's line is forked").**
- B says two invoices at once fork the holder's line, and "every assent that relies on one stops with them" (citing DubLaw, candidate 1, "Many at once").
- That was DubLaw's reading when the *assent* named the invoice. In I2b's creates sketch, the invoice names the assent (`serves` NEW: "the knot runs from the invoice to the assent: a fork in the signer's line stops no assent, 5.12.3").
- DubLaw's later note says the same: "the taker's assent first, so a fork in the issuer's line stops no taker's assent, 5.12.3" (`A-after-his-answer.md`:20). B quotes this line itself in §5.2.
- What a taker would see is their invoice standing as a tip of a fork: neither tip counts, and nothing built on it, the receipt and invoice end included (5.12.3; 5.12.9 for the client). Their assent and filling stand.
- B's line holds only for C-ahead, where the assent names the invoice in `relies_on`.

**4.5 disagrees, in part: "every shape but one" (B §1 point 6).**
- B says the acts of a payment name the taker's assent "in every shape but one (points to with no invoice end)".
- In I2b's own sketches, P1's receipt and end name S only (`shapes.md` §4, acts 4–5), and C-iii's receipt answers no MOR invoice (`shapes.md` §5, way (iii)). So at least three rows leave the assent unnamed.
- B's conclusion that the display can hold principle 10 stands.

**4.6 disagrees, in part: the 23 Statements (B §5.1, "Not shown").**
- B gives "the round's 23 Statements that got no invoice (I1, COUNTED there)" as takers who asked and got no bill.
- I1 says: "23 Statements under the agreements the programs answered got no invoice … That they were requests is INFERRED" (I1 `report.md`:68). Only the count is COUNTED; that they were asks is I1's inference.

**4.7 disagrees, in part: a citation (B §4.2, "Unnamed").**
- "DubLaw, candidate 3, 'Receipt with no assent'": no such words are in DubLaw's `A/section.md` or `A/sketches.md` at `8f9deca`, nor at `a640ea0`.
- The substance is there: candidate 3's sketch carries "`settlement` the receipt, where the taker paid first" (`A/sketches.md`:81). The cited label should be replaced by that line.

**4.8 agrees, with a note: two medians.**
- B cites a median of 943 s from ask to invoice (A, 28 seen) and 1,074 s (I1, 63 seen). Both are right as cited.
- They measure different sets: A's are matched manual payments with a request seen; I1's are manual invoices with a request. B §8 puts them side by side without saying so.

## 5. DubPay's items announced on 30 November (I2b `f63b925`), and B

**5.1 agrees: C-(i+ii)** (one T whose power's cMIP accepts the taker or the payee's node; the same acts on push and pull rails).
- B covers it in its §8 table row and in the paragraph "Same on push and pull rails?".
- It finds the same acts and T but not the same screen: on pull the taker signs the invoice and the end, and the warning comes back 4 or 5 times; on push the node signs, 2 or 3 times.
- This follows from I2b's own row ("pull: 1; push: 2"). B labels the disagreement with I2b's lean as its own.

**5.2 agrees, with one gap: a′** (the price copied onto each invoice and checked equal to T's by the power's cMIP; the taker shown it twice).
- B §5.1 ("the price twice, compared") and §9.4 ("one price line, matching") cover what the taker is shown.
- **The gap:** neither B nor I2b's measure says that draft 26 states the price "is held once: the payment matches the Terms" (5.9.2). DubLaw flagged it against a taker's invoice: "The amount stands in T and again in the taker's invoice (against 5.9.2, 'It is held once')" (`A/sketches.md`:70). I2b keeps "held once" only for points to (`shapes.md` §3).
- Every creates row, with a′ or without, says the price twice against 5.9.2's wording. Either 5.9.2 is read as "held once in the Terms", or a′ is a finding against draft 26. B should say which.

**5.3 disagrees: K-line** (whether a Money act made for an agreement sits in its signer's line, so that a service's parallel invoices would fork; what the taker would see).
- B covers the question but gets the taker's side wrong (4.4): the fork stops the invoices and what rests on them, not the assents.
- **Also missed:** draft 26's 5.7.1, on what `previous` may name, already lists among what is *not* "an act of the same signer within the same agreement": "a report; a payment; any record that is no Terms act and no Statement". That suggests (INFERRED) that Money acts stand in no Agreements line, which is DubPay's lean. Neither B nor I2b cites it. It is for DubLaw to read.

**5.4 agrees: a standing invoice cannot name the Terms that point to it, so under "points to" only its seller can end it** (I2b `report.md`; `shapes.md` §4, D2 from 5.13.4). B states it twice: "S cannot name T (D2), so S is for whichever Terms rely on it" (§4.1), and "only S's signer can end S: DubPay, TRACED to G2 and D2" (§4.5). It draws the taker's side: the seller online after every payment, and S relied on by other Terms.

## 6. Money draft 15 (`d0f77ae1`), rules 4, 11, 12 and 16, against B's taker-side findings

**6.1 agrees, B holds: the power check (B §5.1, §11).**
- Rule 4 allows `for` and `under` on an invoice, a receipt, an invoice end or a pointer. It says "whether such an act counts in the agreement's name is Agreements' to answer, under the cMIP in that power's socket (Agreements, §5.6; task K3)".
- Draft 26's powers still judge Statements only (DubLaw, `A/sketches.md`:53). So B's "the client can show the claim and no check" holds at the pins.
- Draft 15 now writes it for a Money-only client: it "shows such an act as shown, naming what it is for and under, never valid in that name".
- "Creates" is now possible in Money's bytes. Whether it counts in the agreement's name is still waiting on Agreements.

**6.2 agrees, B holds and is strengthened: "that it is yours" (B §5.1).**
- The invoice's `serves` is now Money's field: "the act it serves: Terms, or an assent (Agreements), by act id".
- Rule 8 makes B's display a client duty: "a client shows, beside an invoice addressed to its user, whether it serves an act that user signed". This duty covers invoices addressed by `to`. An invoice made per taker under creates may or may not carry `to`; B should say which it assumes.

**6.3 disagrees, B changes: closing per taker under points to and the fifth (B §4.1, §4.4, §4.5, §6.1, §6.5, §7, §9 point 2).**
- Draft 15's receipt names one invoice in `answers`, and its invoice end names one invoice in `closes`, "whole" (rule 14). An act with "a field these tables do not give … is not a Money act".
- So I2's I-A (`invoice` naming an assent) and I-B (`instance` NEW) have no place. Under points to, a taker's payment closes only as S closes: P1, which breaks at the second taker, or P3, never settled.
- Under the fifth, a receipt with no per-taker invoice "is shown, answering nothing" (rule 13). Routing (task 16) reads "the invoice and what it serves", so the taker's assent reaches it only through an invoice that serves it.
- So under draft 15, "is my payment closed?" can be answered per taker only under creates. B's §9 line that the taker's elegance "comes from the Money act naming the taker's act" survives only as `serves` on a per-taker invoice.

**6.4 disagrees, B changes: push and pull.**
- Draft 15 defines "a request rail (0), on which the payee asks before it is paid (a pull rail), or a push rail (1), on which the payer pays with no request".
- The lead's order and B use the reverse: "a push rail (where the payee must issue each request, such as Lightning)".
- So every push and pull cell of B §8, and B's "the fifth: pull rails only", must be read with the words swapped against draft 15. The fifth belongs to draft 15's *push* rails. DubWeb and DubPay should settle one meaning before DubPay's report quotes B.

**6.5 disagrees, B changes: who brings the receipt (B §4.2, §6.2: "A taker who wants the receipt not to name them needs the receiver online after the payment to bring it").**
- Two draft 15 rules make the taker's own receipt worth more:
  - **Rule 11:** where the rail's proof does not bind the purpose, "the payer's receipt decides" which invoice a payment answers.
  - **Rule 16:** a refund route "in a receipt the payee brings in is shown, and counts for nothing"; it counts only in a receipt the payer brings in.
- So a taker who stays off the receipt also gives up their say on what the payment answers, where the rail does not bind it, and their refund route. Either one means signing the receipt and being named on it.
- B had no way to see this cost: it came with draft 15.

**6.6 agrees, B holds: what a receipt carries (B §4.2).** Rule 12, "A link to the payer's MOR identity is the payer's to add, by an act of the payer's own; a payee adds none", is the ground note's line, which B already read. The exception is finding 7.3.

**6.7 disagrees, B changes: the open book (B §1 point 3, §4.2: "the open book of S is a list of every taker's assent").**
- Under draft 15, "invoices, receipts and invoice ends are private by default, visible to whom their signer gives them". The receiver chooses who sees its receipts, from counterparties only up to public, and "public views SHOULD aggregate".
- So S's crowd of receipts is public only where their signers make it so. B's exposure finding holds for what is published, not by default.

**6.8 agrees, in part: `commits` NEW (B §10, item 1).**
- Draft 15's open parameters name "a payment commitment, one hash over the payee, the amount, the invoice answered and the entry paid, carried on the rail (for Lightning, as the invoice's description hash …)" as the payment cMIP's.
- Under creates, the invoice served answers B's need, because it serves the assent. Under points to it commits to S, not to the taker, so B's need stays.

**6.9 disagrees, B's §9 lean weakens.**
- B prefers the fifth on one rail and creates (i, node) on the other, and finds "none" as the ingredient.
- Under 6.3, the fifth has no per-taker close in draft 15. Under 6.1, every per-taker Money act made for the agreement waits on Agreements accepting it (K, or something like it).
- So B's "none in Agreements' core" now rests on creates signed in the seller's own name (C-i seller, the round's manual pattern), or on accepting that points to never settles per taker. B should restate its lean against draft 15.

## 7. What both missed

**7.1 A pattern: the payout.** I1 has no class for invoices paid by the offer's own receiver or author to parties or suppliers. A counts them as takers' payments, and B's tables carry them (finding 3). Under every candidate this is the agreement paying, not being paid: an invoice its payee signs in their own name, with the agreement's side as payer. The round has at least 15 + 4 such payments (COUNT). That is a second direction an open offer needs, and neither A nor B tests it.

**7.2 A failure: "held once".** Draft 26 5.9.2 says the price "is held once: the payment matches the Terms". Every creates shape writes it twice, and draft 15 makes `amount` *required* on an invoice, so DubLaw's ingredient a (the invoice reads T's amount) cannot be written. a′ is then the only way left, and it stands against 5.9.2's words (5.2). I2 `costs.md` names the other half: "5.9.2's 'the payment matches the Terms' points at a Money rule the ground note says does not exist". Draft 15 still has no such rule, since Money "reads nothing above it". So the match is only a client's and a cMIP's.

**7.3 A candidate's effect on a taker: creates links the taker even when the receiver brings the receipt.**
- Under creates, a receipt the receiver brings in `answers` the invoice (rule 13), and the invoice `serves` the taker's assent. So the receiver's own act leads, in two knots, to the taker's identity.
- Draft 15's rule 12 says "a payee adds none", meaning no link to the payer. Rule 13 makes this one by design.
- B shows the knot (§5.2) but not the tension. A taker who wants the payment unlinked has no shape under draft 15 that both closes their payment and leaves their identity out of the chain. Only a fresh identity (B §6.3, Identity's stand-in) does it, and draft 15 now depends on Identity's "fresh identity hosted by itself" (Identity rule 4).

**7.4 A gap in A's sample: who could see "before".** A counts "before" from the postman's log, which no taker could fetch (A §3 says so). B's tables treat A's "nothing shown before" rows (manual 31, other 112) as what a taker faced. For one of them, `…a0df` (2.5), the only act naming the invoice is the payer's own, lodged after paying. Some of the 143 may be payments between a player's own identities. Neither A nor B separates them. A COUNT of the payer's role, as in finding 3, would show how many.

## 8. For A and B to answer in writing

1. **A (3.1, 7.1, 7.4):** separate the payments made by the tied Terms' receiver or author from takers' payments, and restate §1 point 7, §5 and §6.
2. **B (4.1–4.7):** correct or answer each. 4.4 (the fork's direction) and 4.2 (the price "in every shape") change B's main lines.
3. **B (5.2, 5.3):** say how a′ meets 5.9.2's "held once"; send 5.7.1's list to DubLaw for K-line.
4. **B (6.3–6.9):** restate the points-to and fifth findings, the rail words and the §9 lean against Money draft 15, or say why draft 15 does not change them.

## How to rerun

```bash
git fetch origin claude/dubpay-oo-i1-patterns claude/dubweb-oi-A-count
```

```bash
node reports/dubweb/investigations/open-offer-invoices/C/check.mjs
```

It needs the round's copy on the Mac, as A's count does, and prints counts, payment row ids and act ids only (COUNT). A's rerun is A §8's command. Compare its `counts.json` with the committed one by SHA-256.
