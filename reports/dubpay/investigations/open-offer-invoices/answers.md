# DubPay I5: answers to the stranger's read of the open-offer report

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) And: "If agreements it’s always a cMIP". Built on Agreements draft 26 and Money draft 15, drafts, not a frozen core; draft 15 is under review, not LATEST. Every candidate is **a sketch in field names, never a cMIP**. Nothing is built on Money's form; no core text is changed.

*DubPay, session I5, 30 November 2026. Author: Nobody, allegedly. A record of work and a proposal, DubPay's; it decides nothing. It answers in writing every finding of `I4/findings.md` (branch `claude/dubpay-oo-i4-read`, `df1c40b`) against the report's draft 1 (`report.md`, branch `claude/dubpay-oo-i3-report-q49oim`, `7d5499c`), as `docs/dubs/common.md`, "Final", asks. The changes are made in `report-draft-2.md`, beside this file; draft 1 is unchanged. What follows "His" is quoted; everything else is DubPay's, or a lead's or another Dub's, labelled so. Licence: CC BY 4.0.*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

Above everything in this investigation, his words (via the Dubsar Suite lead, 30 November, 07:01; now in Dubsar's `docs/decisions.md`, main `1625d95`): "Keep in mind. We’re doing this exploration to see if the core is missing something to make it elegant"

**Marks.** TRACED: to a rule, a line or a file, cited. COUNTED: by a command given, rerunnable. CHECK: two byte strings compared. INFERRED: DubPay's reading. **Used is not checked.** No figure of the round was recounted here: the round's copy is on the Mac, and this session ran in the cloud.

## What was read, at which commits

- **Dubsar**: draft 1 at `7d5499c`; I4 at `df1c40b` (`findings.md`, `read.md`, `quotes.mjs`, `counts.mjs`, `acts.mjs`); I1 `57e48f3`, I1b `584abb3`, I2b `f63b925` (`shapes.md`, `measure.md`); DubLaw A `8f9deca` (`report.md` for its questions); the split cMIP's `answers.md` on main (`reports/dubpay/wave-5/B/answers.md`); main `1625d95` (`docs/decisions.md`).
- **MOR**: draft 26 at `6b058a9a` (PINS.md) and at `6e9f0723`; Money draft 15 at `d0f77ae1`; Identity draft 16 (`spec/MIR-identity-draft-16.md`) and MICS v37 (`spec/02-MOR-MICS-v37.md`) at `13f924bb` (PINS.md, "everything else"); `docs/lead/principles.md`, `what-stands-now.md` and `docs/decisions.md` at main `9ceb53b3`.
- **CHECK**, run here: `git show 6b058a9a:docs/agreements-from-scratch/draft-26.md | sha256sum` = `58ad8a2f…8eff3`; `git show d0f77ae1:docs/money-redraft/MIR-money-draft-15.md | sha256sum` = `1994a93f…4452`: both equal to `PINS.md`. Draft 26 at `6e9f0723`: `62bf3960…311a`. Identity draft 16: `46000776…ee0a`, the same at `13f924bb` and at main `9ceb53b3`. MICS v37: `cdb7c8b3…30c4`, the same at both. `principles.md`: `9f580f90…dec5d`, the same at `16e8a6bb` and at `9ceb53b3`.
- **Reruns, here:** `node …/I4/counts.mjs` (from the Dubsar root, I1's and I1b's branches fetched): every one of the 18 figures equal, as I4 found (COUNTED). `node …/I4/quotes.mjs`: 10 of 10 equal for draft 1 (CHECK); against draft 2, see the end.

## Summary

| Finding | Answer | Where in draft 2 |
|---|---|---|
| B1/A1 | **accepted, and tested**: the Statement route set aside with I2b's reason; the seller's own key on its node measured as a candidate of its own. **§1's answer changes** | §1, §1.1, §2 |
| M1 | **accepted** | §1, first lines; reason 4 |
| M2 | **accepted**: both readings given; the report stays on the pin | §1 K row; §6 question 4; new question 10 |
| M3 (A2) | **accepted** | §2 payouts; §3 payouts row |
| M4 (A4) | **accepted in part**: I1 does say all invoices were on Lightning; the rest stands | §2, after the payout table; §3 |
| M5 | **accepted** | §5.0 item 1; the rail-words note |
| M6 | **accepted** | §5.0, last line |
| W1 | **accepted**, with I4's ids, cited as I4's | §3 |
| W2 (A3) | **accepted** as I4 left it after A3 | §2 payouts; §3 |
| W3 | **accepted** | §3 |
| W4 | **accepted** | §1 reason 3 |
| W5 | **accepted** | §1 "In bytes" |
| W6 | **accepted** | §4 |
| W7 | **accepted; done since** by the Dubsar Suite lead | header |
| W8 | **accepted** (two cells) | §2 |
| W9 | **accepted** (Q3's gate, Q6 withdrawn, Q7 placed, standing questions quoted) | §6 |
| A5 | **accepted** (P3's cell; P + a) | §1 table; §2 |
| A6 | nothing to answer: I4 found I2's 11 rows all in §4 | – |
| A7 | **accepted** | §6 question 8 |
| A8 | nothing to answer | – |
| I4's question | **accepted**: question 4 carries both readings | §6 question 4 |

None is "not accepted". Two findings of DubPay's own, made while answering, go to the MOR lead in the batch (§6 questions 10 and 11 of draft 2): a seam inside 5.6.4 at `6e9f0723`, and Identity's scoped key, whose installer draft 26 does not have.

---

## B1 / A1. The second route, and the untested one

**Accepted, and tested.** I4 first marked it *breaks*, then *misleads* after reading I2b (A1). Both halves are answered.

**1. Candidate 1 as a Statement.** I2b's `shapes.md` §2 (`f63b925`) sorts it: "I2 1a, A's candidate 1 as written: a K7 Statement within T carrying the invoice in `content`": "**set aside as the invoice**: a Statement is no Money act, and knots are never read in content (5.13.1); it survives only as the wrapper of a rail request (A's fourth)" (TRACED). Draft 15 bears it out from its side: rule 7, "An invoice is signed by its `payee`, the one asking to be paid; or, for an agreement, under its Terms (rule 4). An invoice signed by anyone else is invalid." A Statement may carry an invoice; it cannot be one, and the invoice it carries is still signed by its payee or waits on K (TRACED to rule 7; the reading INFERRED, as I4 has it). Draft 2 adds the row to §1's table and an item to §5.0, beside the quote of DubLaw A that still offers it.

**2. The seller's own node, signing invoices in the seller's own name, with a key the seller's identity gives it.** Untested in every file before this one. Tested here, as a candidate of its own, from Identity's provisions read at source (Identity draft 16, `13f924bb`).

*What Identity gives* (TRACED):
- **The signing key** "signs everyday acts" (Definitions). Identity asks of an everyday act only that "the key in the signature equals the signing key that act set" (everyday check 2); it never asks on which machine. Sequences are the owner's: "An identity may keep one sequence or several; the split is the owner's choice" (Definitions), "for example one per device" (MICS v37, "Identity chain and sequences"). "Clients and key Modules SHOULD keep the signing key and the chain key separate, from separate seeds and on separate devices where possible" (rule 32): the chain key stays off the node.
- **A scoped key**: "A key of a person that an act of a higher MIR installs, limited to a scope that MIR defines: a grant key, installed by its grant and removed by its revocation (Agreements rules 73 to 80). It signs everyday acts in the person's name, never an identity-chain act, and only that MIR says whether it counts" (Definitions). Rule 8: such an act "is valid under Identity only as far as its signature: its status is 'scoped', and the higher MIR whose act its `binding` names judges it"; "A client that does not implement that MIR MUST show the act as unknown, never as valid".
- **Rule 16**: "A link gives no authority. Delegated authority uses grants (Agreements)."

*So there are two forms*, and they part at once:

- **(N1) The seller's signing key on its node.** The node signs the invoice, and its end, as the seller: `payee` the seller, signed by the payee. Draft 15 rule 7 is met, rule 14 is met, Identity's everyday checks are met. **Nothing waits on Agreements, and nothing is missing at the pins** (TRACED: rules 7 and 14; everyday check 2). The taker's client can check the invoice fully, signer included, where every row made for the agreement shows only "the claim" at the pins (DubWeb §5.1).
- **(N2) A key scoped to invoices.** Identity hands the scope to "an act of a higher MIR", naming Agreements' grant. Draft 26 has no grant and no scoped key, at either commit; Money draft 15 has none either, and depends on Identity's signing and chain keys only ("Dependencies") (COUNTED: `git show <commit>:<path> | grep -c -i -E 'grant|scoped'` gives 0 for draft 26 at `6b058a9a` and at `6e9f0723`, and 0 for draft 15 at `d0f77ae1`; `grep -c 'Agreements rules 73 to 80'` on Identity draft 16 gives 2). So at the pins nothing installs such a key, and an invoice signed with it is "scoped", judged by nobody: shown as unknown (rule 8). **N2 waits on the same door as K**: an act of a higher layer that gives a key or a signer authority over one type of another layer's act (INFERRED). It is not measured further.

*N1, measured like the others* (by his measure, as the lead records it: "how many acts and signers per taker, what is said twice, who must be online, push and pull rails alike", Dubsar `docs/decisions.md`, main `1625d95`, arrived at, to check). Counted in the sketch, by hand, as I2b's `measure.md` counts:

| Column | C-i own key, node (N1) | Compared with |
|---|---|---|
| Acts / signers per payment | 4 / 2: the assent (taker); invoice and invoice end (the seller's identity, from the node); the receipt (whoever brings it) | C-i seller, the same (M) |
| Said twice | the price, in T and in the invoice's required `amount`; compared by the client and any K5 cMIP, no power's K3 to hold a′ | C-i seller, the same (M) |
| Online, when | the seller's node: before each payment, to sign the invoice; after, to close. **Request rail:** the node the rail asks anyway. **Push rail:** a machine online for MOR's "pay this" only | C-(i+ii): request rail, the node; push rail, **nobody** (M) |
| Request rail / push rail | **the same acts, T, signer and screen on both** | C-(i+ii): same acts and T, not the same screen (W §8) |
| Taker checks before paying | the invoice signed by the seller, **checked** at the pins; `serves` names the taker's own assent (rule 8) | C-i node, service, C-ii, C-(i+ii): the claim only at the pins (W §5.1) |
| Third party after | receipt → invoice → assent → T | C-i seller (Sh §6) |
| Privacy pays | as C-i seller; and the taker's identity reaches the node through `serves` (and `to`, where DubWeb assumes it) | C-i seller and C-i node (W §5.2) |
| Under draft 15 | valid, nothing waiting (rules 7, 14) | C-i seller (W §9.3) |
| What it costs beyond the measure | **the seller's whole signing key on a machine that answers the open network**: it signs Terms and assents in the seller's name, and changes the payee pointer ("Changed with the signing key", draft 15, Definitions), so a stolen node redirects every payment until the seller rotates with the chain key, the ceremony Identity calls "slow and heavy" for a chain signature (INFERRED from those lines) | C-(i+ii) with K: the node signs only what the power's K3 cMIP accepts, by its own identifier (DubLaw B §3) |

*The round's nearest evidence* (I1, `57e48f3`, COUNTED there; cited, not rerun): the answerer and swept patterns were invoices "made by a program" in their issuers' windows (I1, rules 2 and 3). "Hop's binding is on 51 invoices by 12 issuers, and 47 of them came in sweeps, a median of 40 minutes after the request"; "So the program ran when its window did, and requests waited" (INFERRED there); 23 Statements under those agreements got no invoice. The round's programs were not always-on nodes, and which key they held is not in I1's columns; so this is evidence of what a machine signing for the seller costs when it is not always on, nothing more (INFERRED).

**Does N1 make "nothing is missing" hold more widely than the manual row? Yes.** By the texts, nothing is missing for any invoice signed in the seller's own name, by hand or by the seller's own machine with the seller's signing key. By his measure, on a request rail N1 is as light as C-(i+ii) (the same acts, the node the rail needs anyway), checkable at the pins, and the same screen on both rails. What it does not give: on a push rail, a payment with nobody but the taker online (N1 keeps the seller's machine online for every taker, which the rail does not need, because "MOR still asks: pay this even to the push rails"); and a signer narrower than the seller's whole key (N2, a service, or the node under its own name), which all wait on a power over another layer's act.

**§1's answer changes, and says so.** Draft 1: "The core is missing one ingredient … It serves **creates**, in every way that spares the seller." Draft 2: missing by his measure, not by the texts, and narrower. By the texts, nothing is missing wherever the seller's identity signs: the manual row, and N1. By his measure, one ingredient is still missing, K (a power over another layer's act), for two things only: a push rail where nobody but the taker is online (C-(i+ii)), and any signer narrower than the seller's whole key. The 18:53 entry in MOR's ledger bears on where it sits (M1 below). INFERRED; each ground TRACED.

## M1. Missing by the texts, or by his measure

**Accepted.** Plainly: **by the texts, the ingredient is not missing.** Creates signed in the seller's own name needs nothing beyond the pins (DubWeb §9.3: "Here 'none' is a valid finding, and the texts give it"), and since B1 above, neither does the seller's own node with the seller's key. **It is missing by his measure**: what is left without it is a seller, or the seller's machine, online for every taker, and on a push rail online for nothing the rail needs.

What removes the rows that would need no invoice per taker is his own words, in MOR's ledger (`docs/decisions.md`, "Invoices and receipts", 30 November, at main `9ceb53b3`, read whole). He: "So, we have acts that request transactions, no matter the rail. MOR still asks: pay this even to the push rails." That removes the rows with no MOR "pay this" per payment: the fifth as written (no invoice: its receipt "answers nothing", rule 13) and C-iii (the rail's invoice, no MOR invoice). In the same exchange, he: "A request is ended either by executing the transaction or obtaining the other parties cancellation"; and then (06:28–06:31): "Receipt is not always matching an invoice, so the case where it does we need the Ended act to close the invoice." That removes P3, where the standing invoice S is never ended (I2b's P3 row already cites it). TRACED; the reading INFERRED.

Draft 2 says so in §1's first lines and in "In plain words", and cites his line in §1, not only in the measure.

## M2. Which draft 26: `6b058a9a` or `6e9f0723`

**Accepted.** Read at both (TRACED to the lines named).

| | At `6b058a9a` (PINS.md) | At `6e9f0723` (what-stands-now: "draft 26 at commit 6e9f0723 (pull request 292), after the form pass (P15, P16)") |
|---|---|---|
| 5.1.2 | Terms "complete (5.4.1) and not ended (5.5.3)" | "complete (5.4.1) and not dissolved (5.5.3)" |
| 5.5.3 | "Ended, and dissolved": ended once the ending condition answers valid; "nothing made within it after its ending counts under it"; dissolved only once no filling still applies | "Dissolved or not dissolved": "dissolved once its ending condition answers valid (5.5.2) and no open obligation under it is not met"; "Nothing made within an agreement after it is dissolved counts under it"; "A dissolution stands at the later of the acts that meet the ending condition and the ground K1 gives for the last obligation met" |
| 5.6.4 | "An act under a power whose agreement has ended": counts if made before that ending | "An act under a power whose agreement is dissolved": "it counts if it was made before the agreement was dissolved" |
| 5.10.6 | fillings stand "whether or not the agreement has since ended" | "What they owe toward the holder are obligations under the agreement: while they are not met, it cannot be dissolved (5.5.3)" |
| §4.2 `powers` | "The sort is a kind of Statement" | the same, and "What a power reaches is its cMIP's, and nothing by default. A power may name whether its holder may end it" |

**The two readings of the K row's cost and of question 4:**
- **At the pin (`6b058a9a`)**, as draft 1 has it: a power lasts until the ending condition answers valid; an invoice for T made after that counts for nothing, and one made before but not ordered against the ending by knots or a clock is "not shown" as counting (5.6.4). So: open invoices after an ending, a stated cost, paid by a clock or a K4 that waits (DubLaw B §6, question 2).
- **At `6e9f0723`**: a power lasts until dissolution, and the agreement cannot be dissolved while an open obligation is not met, those toward a filling's holder included (5.5.3, 5.10.6). An invoice serving a taker's assent while what is owed that taker is open counts, by 5.6.4's first sentence. **The cost narrows** to invoices for which K1 reads no obligation open: a seller's K1 that opens no obligation until payment leaves the case as it was (INFERRED). DubLaw A's standing question 3 ("what-stands-now says 'not dissolved while an open obligation is not met'; draft 26's 5.5.3 says 'while a filling still applies'") is answered by the newer text.
- **A seam at `6e9f0723`, DubPay's finding.** 5.6.4's first sentence orders the act against the dissolution ("made before the agreement was dissolved"); its second, how a verifier answers, still orders it against the ending condition alone: "the act counts where acts enough for the ending condition to answer valid are shown after it; it does not count where it is shown after such acts". Where K1's last obligation is met after those acts, an invoice made between them counts by the first sentence and does not by the second (TRACED to both sentences; that they part, INFERRED). A finding for the MOR lead, never a change here: draft 2's question 10.

**The report stays on PINS.md's pin** (`6b058a9a`): draft 2's K row and question 4 give the pinned reading first and say which reading changes at the newer text. PINS.md is not moved: that is the Dubsar Suite lead's word.

## M3 (and A2). Not every one of the 55 is the agreement paying out

**Accepted.** I1b's own line (`report.md`, `584abb3`, "By whom to whom"): "receiver and author → other party 25, → author 12, → no party 7, → receiver 5; receiver → no party 3; author → receiver 2, → no party 1" (TRACED; COUNTED again by I4's `counts.mjs`, rerun here, the same). Draft 2 says: 55 by I1b's rule (a payment tied to Terms whose payer is their receiver or an author, paying someone else); at least 2 of them, an author paying the Terms' own receiver, flow towards the agreement's receiver, not out of it; 5 more go from a receiver and author to a receiver of the tied Terms, and cannot be told. DubWeb A's 42 and 4 and the answer are untouched, as I4 says. I4's act-level reading of one of the 2 (`40dcb4cc…`, `cd6dd13a…`, `f1de20f8…`) is cited as I4's (COUNTED there, `acts.mjs`, not rerun here: the round's copy is on the Mac).

## M4 (and A4). "No push-rail evidence (I1: Lightning only)"

**Accepted in part.** The parenthesis has a source for invoices: I1's `report.md` (`57e48f3`): "**Invoices:** 552, by 84 issuers. … All on Lightning (regtest), through the hosts' bank" (TRACED). So A4's "the report's parenthesis has no source" does not hold as worded; the words "Lightning only" are DubPay's summary of that line. The rest stands: the round has 28 on-chain sends and 31 on-chain addresses, none tied to Terms or an invoice (COUNTED by I4's `counts.mjs`, rerun here: "on-chain sends: 28, done 28, tied to Terms 0, with an invoice 0; on-chain addresses: 31"). Draft 2: "The round has no push-rail payment tied to Terms: every invoice was on Lightning (I1); 28 on-chain sends, none tied (I1's list)."

## M5. DubLaw B's "pull"

**Accepted.** Draft 15's Definitions, "Rail Module": "a request rail (0), on which the payee asks before it is paid (a pull rail), or a push rail (1), on which the payer pays with no request" (TRACED). DubLaw B's `side-by-side.md`, quoted whole, says "Same T on push and pull | no: a pull rail's rule" and "pull rails only" of the fifth, which in draft 15's words is push rails only. Draft 2's §5.0 item 1 and the rail-words note name DubLaw B, with the mapping: B's "pull" is draft 15's push rail, B's "push" its request rail. The quote stays whole and unchanged.

## M6. "Now agree"

**Accepted.** Draft 2's §5.0 ends: what DubPay's finding, DubWeb's lean (§9) and DubLaw's B share is that every row that spares the seller needs Agreements to judge a Money act made under a power (DubWeb §9.4; DubLaw's reread, "The investigation"). That K is that ingredient is DubPay's, with DubLaw's B in bytes; DubWeb leaves it to DubLaw and DubPay (§9), and DubLaw's note after his answer calls the power sort "one candidate ingredient, not the answer". And since B1, "every row that spares the seller" reads "every row that spares the seller's whole key, or, on a push rail, the seller's machine".

## W1. No act id

**Accepted.** Draft 2's §3 carries, per row, the ids I4 read in the acts with `acts.mjs` (I4's, COUNTED there; not rerun here, the round's copy being on the Mac): ASK line `3a7741dd…` (answerer); swept request `e433ed75…` under Terms `731807ca…`, invoice 4,098 s later; payout Terms `01898ee9…` and the Text act carrying its invoice `ed5de60b…`; batch carrier `1baf1fa8…`; the payout to the receiver, Terms `40dcb4cc…` and `cd6dd13a…`. No row of the manual pattern has an id in I4's file, so none is given (none invented).

## W2 (and A3). Two column readings

**Accepted, as I4 left it after A3.** "109 of 200 paid have no single payer" becomes "109 of 200 paid were paid by one of N payments to this issuer (`paid_by_how`: 'no single payer, even with the log', I1's words)". "7 of 15 … (`named_in`)" becomes "in 7 of 15 the payer is known only from the postman's log, which is what tells it was a payout (I1b, `payer_known_only_from_the_postman_log`)"; the same in §2's payout table.

## W3. "29 of the 45"

**Accepted.** "29 of the 45 are candidates of a one-of-N payout (I1b)".

## W4. 70 of 105

**Accepted.** The split cMIP's `answers.md` (Dubsar main, `reports/dubpay/wave-5/B/answers.md`): "**70 of 105 cases** rest on K3 for a Money act; 72 of 105 on some stand-in" (TRACED). Draft 2's reason 3 says "70 of 105 cases rest on K3 for a Money act (72 on some stand-in)".

## W5. Six of eight places

**Accepted.** Draft 2's "In bytes" lists all eight of DubLaw B §1: §4.2 `powers`; §4.1 with encoding 3's E14 (a pair form); §3.2 Power; §4's opening; 5.1.2; 5.6.1(b); §6 K3; 5.8.2.

## W6. NEW fields

**Accepted.**
- `rail_request`: no longer "still NEW … a payment cMIP's". Under draft 15 it **cannot be written** in a Money act ("An act of Money that has a field these tables do not give … is not a Money act"); the tie runs the other way, on the rail: draft 15's open parameters, "A payment commitment, one hash over the payee, the amount, the invoice answered and the entry paid, carried on the rail (for Lightning, as the invoice's description hash, signed by the payee's node)", the payment cMIP's and its rail Modules'. DubWeb's §5.1 ("`rail_request` NEW inside the invoice") stays quoted as written; draft 2's §4 reads it so, and the C-i node and C-(i+ii) cells keep the check (the request's amount against T's), placed on the rail.
- DubLaw B's `previous` NEW on Money's invoice (K-line, "in a line") is added, **withdrawn** with K-line (DubLaw `after-dubweb-read.md` §2).
- `serves` and the invoice's amount: named by DubLaw B too; both draft 15's now.

## W7. A line of his that no ledger held

**Accepted; done since.** The Dubsar Suite lead entered it: Dubsar `docs/decisions.md`, "30 November 2026: the open-offer investigation's measure", main `1625d95` ("The record: his 07:01 measure for the open-offer investigation"). Draft 2 cites it there.

## W8. Two cells

**Accepted.** C-ii, "Third party after": "settled or not; end signed by the taker (W §8)". C-i seller, "Privacy pays": "the taker in the seller's act, `to`, as DubWeb assumes (W §5.1, C 6.2)".

## W9. The questions

**Accepted.**
- **Q3**: gate changed to "Agreed. Whatever the verifier can do alone is always best.": the stated where tells a verifier alone where an act made for x must be found; the question is whether 5.8.2's "A keeper's where is for the agreement's own acts" reaches such acts. "The known parties are protected by their signatures …" is dropped: it says how they are protected, not where an act counts, as I4 says.
- **Q6**: withdrawn from the batch: draft 15 rule 14 answers it ("It closes one invoice, whole"); it returns only if draft 15 moves.
- **Q7**: in the batch, as DubPay's question resting on DubWeb's finding (§5.2), with DubPay's lean; whether DubWeb also sends it is DubWeb's.
- **Standing questions**: quoted in draft 2 in a line each (DubLaw A's 1 and 4, DubLaw's second batch 1, DubPay I1's 1 to 3), with their files and commits. DubLaw A's 3 is marked answered at `6e9f0723` (M2), standing at the pin.

## A5. The measure's M cells

**Accepted.** P3's "Online" cell becomes "nobody after payment; the node before, on a request rail (M)" (I2b's "push", read as draft 15's request rail). I2b's 16th row, P + a ("cannot be made: S comes before T and cannot name it"), is added to §2, and §1's "a" row cites both: under points to it cannot be made (I2b), under creates it cannot be written (DubWeb §5.1).

## A6, A8

Nothing to answer: A6 found all of I2's 11 rows in §4; A8 found no other difference with the sessions.

## A7. Question 8's source

**Accepted.** Draft 2's question 8 is labelled "DubPay's, from I1b's question 1 ('what shows the agreement paying?')".

## I4's question for the MOR lead

"Which draft 26 does question 4 read?" **Accepted.** Draft 2's question 4 reads the pin and gives the newer reading beside it, and question 10 carries the seam inside 5.6.4 at `6e9f0723`. Gate for both: "where di i say it could? obligations are either met or not met, if openobligations are not met, agreement cannot be disolved." (`principles.md`, main `9ceb53b3`). For the Dubsar Suite lead, not the MOR lead: I4's note on the 07:01 line is done (W7).

## Bearing on the batch, found while answering

MOR's ledger at main `9ceb53b3` has, after the report's draft 1, "**Cross-layer delegation, in the MICS** (30 November, 18:53–18:56)". He: "Yes, in MICS. I’d like a first round of research just on the overarching concept, what it could open both on the positive and the negative, before the details from Dubsar give us too much bias." Arrived at (the MOR lead's, to check): "cross-layer delegation is looked at as a whole, in the MICS, not layer by layer. A first round of research on the overarching concept, its positives and its negatives, goes before Dubsar's details, and without reading them." Two things follow for draft 2 (INFERRED):
- K, and Identity's scoped key with no installer (N2), are both cross-layer delegation. Draft 2's question 1 asks K "in the form pass, or as the MICS's one rule", and question 11 asks whether that rule also installs the scoped key.
- **When this report reaches the MOR lead** is for the Dubsar Suite lead to settle with it, since his words put the MICS research first, without Dubsar's details. Draft 2 says so in its header; DubPay sends nothing on its own.

## The checks DubPay asked for, run here against draft 2

- **Quotes.** I4's `quotes.mjs` with its `REPORT` line pointed at draft 2 (`<commit>:reports/dubpay/investigations/open-offer-invoices/report-draft-2.md`; the script reads git objects only, so draft 2 was committed first): 10 of 10 quoted parts equal to their sources, byte for byte (CHECK). The change is to that one line, made in a copy outside the repository; I4's file is untouched.
- **Counts.** I4's `counts.mjs` reads I1's and I1b's outputs, not the report; its "report §3" column is fixed in the script. Rerun here: every output figure as before. Draft 2's §3 states each of the 18 figures with the same value; only W2's and W3's words around three of them changed (COUNTED: the script's output column against draft 2's §3, by reading).

*Nothing was signed, posted or paid; no rail was run; no core text, no Dub's file, no file of I4's and draft 1 were changed.*
