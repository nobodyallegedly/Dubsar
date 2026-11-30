# DubPay, wave 5: prompts for the cMIPs Money draft 15 hands to Dubsar

*DubPay's working file, 30 November 2026, under the Dubsar Suite lead's note of 13:50 (Money draft 15 in `PINS.md`, Dubsar main 82d2a9c; DubPay's plan, Dubsar PR 18, stands). Routing (A) and split (B) run now, side by side; custody (C) and conversion (D) after them. Prompts not yet ready are kept here and shared only when they are.*

*The form below is DubLaw's thirteen parts (`docs/dubs/common.md`, Seams), with only its sources moved for a Money cMIP: the task table, the answer words and the header lines are Money draft 15's, Agreements draft 26's where an act counts in an agreement; part 8 names the guarantees draft 15 keeps beneath it (agreed with DubLaw, 30 November, 13:51).*

| Session | What | Runs | Status |
|---|---|---|---|
| A | The routing cMIP (task 16) | cloud | ready |
| B | The split cMIP (K1) | cloud | ready |
| C | The custody cMIP (a task of its own, next free number, pending Development's table) | cloud | after A and B |
| D | The conversion cMIP (task 7) | cloud | after A and B |

---

## A: the routing cMIP

Environment: a Code session in the cloud, on the repository nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach.
Model: Opus.

```
DubPay session W5-A: the routing cMIP, task 16 of Money draft 15, draft 1.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".
His words on the two pots, as Money draft 15's companion quotes them ("The header's lines, one by one", 29 November): read them there, whole, before you write.

Who asks: DubPay, the Money window of the Dubsar Suite. What follows "His" is quoted; everything else is DubPay's wording or a lead's, labelled so.

THE GROUND
- In nobodyallegedly/Dubsar: PINS.md, docs/dubs/common.md, docs/dubs/dubpay.md, README.md (licences) on main at 82d2a9c or later. DubPay's plan: draft PR 18, reports/dubpay/plans/money-15-cmips.md.
- In nobodyallegedly/MOR, at the commits PINS.md names: Money draft 15, docs/money-redraft/ at d0f77ae1 (MIR-money-draft-15.md, its companion and report; check the MIR's SHA-256 against PINS.md); Agreements draft 26 at 6b058a9a (check its SHA-256); the header, draft 1, at 96bd525e. Money draft 14, spec/MIR-money-draft-14.md on main, for what draft 15's companion says went to the routing cMIP. MOR's docs/lead/principles.md and docs/lead/what-stands-now.md at the latest main; cite the commit.
- DubPay's earlier work, read, never restated: its Money stand-ins (MOR draft PR 456, A/stand-ins-money.md, S10) and its reread against draft 15 (Dubsar PR 1, reports/dubpay/wave-4/report.md, section 12); catalogue v2 (MOR branch claude/dubpay-w3-catalogue-v2, docs/dubpay/catalogue/v2/), its problems on where a payment lands.

THE TASK (DubPay's wording)
Write the routing cMIP, draft 1: the cMIP an identity names in its routing declaration (draft 15, "Routing declaration"; rule 2) to answer task 16, "Which entry does this payment land in?", from the declaration's parameters and the bytes the payer sees (the amount, its unit, the rail, the invoice and what it serves), producing one entry of the payee's pointer or vault, or the flow.
1. What it inherits, from draft 15's companion, section 2: draft 14's vault limits per unit and fail closed (rule 3), `limit` leaving the vault entry for the cMIP's parameters; the refund rail's limit (draft 14 rule 17); and draft 15's report, "What needs a choice" 7: any bound on a refund route is the routing cMIP's. Say for each how this cMIP carries it, or why not.
2. Its parameters: their grammar, each with type and meaning; what a payer's client must be able to read from bytes alone (rule 3's client conformance: worked out before paying, on request and push rails alike; a client that cannot run it says so).
3. Fail closed: what it answers when no entry fits, and how that meets rule 17's "nowhere to pay" (an ordinary message, no Money act).
4. How its answer meets rule 5's third condition, and rule 16's refund route (a payment to the payer's refund route is no entry rule 3 gives).
5. What it never does: it reads nothing above Money; it moves nothing; it decides no one's obligation.

THE FORM (DubLaw's thirteen parts, the form of every cMIP of the wave, docs/dubs/common.md "Seams"; for a Money cMIP its task table, answer words and header lines are Money draft 15's):
1. Title: "<name>, draft 1", and under it: "Built on Money draft 15 (d0f77ae1) and Agreements draft 26 (6b058a9a), drafts, not a frozen core."
2. The warning, first, in a box: his two lines quoted above.
3. The task it plugs into: its number in draft 15's table, its socket (the field that names it), and its one question, quoted. One cMIP, one task, one socket. Where no task fits, say so plainly: that is a finding.
4. Parameters: each with its type and meaning, in draft 15's words.
5. Accepts and produces: what draft 15's row says it is given and produces; anything more it needs, named.
6. What it declares it needs (a clock, a keeper, a fresh address source), in plain words, in a file under stand-ins/ labelled "stand-in: declaration form, waits for Development".
7. The rules a verifier or client applies under it: MUST, SHOULD, MAY. Every answer in draft 15's words (valid, shown, as shown, fork; the rail's four where a rail answers), naming this cMIP.
8. What it never does: each guarantee Money draft 15 keeps beneath it (among them rules 1, 2, 5, 9; rule 8, an invoice binds nobody; rule 15, Money does no sums; rule 12, a receipt carries nothing more of the payer), and Agreements draft 26's §6 guarantees only where an act counts in an agreement; and how this cMIP leaves each whole.
9. The header lines a client shows for it, by the header draft 1's line ids, read with draft 15's report "For the header"; any line a person would need that the header lacks.
10. Stand-ins: anything resting on a text not yet written (the encoding's keys, Development's declaration form, the MICS's common fields) in its own file under stand-ins/, labelled with the rule it waits for. None folded into the text.
11. Vectors: one JSON file of cases, each a set of acts in draft 15's field names (a payee pointer, a vault, a routing declaration, an invoice, a receipt), the question asked, and the expected answer with its words and the rule it names; at least one case per rule of the cMIP and one per answer word it can give, and the cases that must fail. No bytes: the keys are the encoding's (draft 15's open technical parameters); say so in the file. Identities are made-up test names.
12. Suite steps: every step of the freeze test suite v38 (MOR branch claude/freeze-suite-v38-rewrite-n7xipv, spec/03-MOR-freeze-test-suite-v38.md) that touches where a payment lands: how it runs with this cMIP, pass or fail, where it does not fit.
13. Friction and breaking: where it cannot be built on draft 15 as written; where another honest reader would build it differently; where the header misleads; what draft 15 lacks. Each with the rule's number and your lean, marked INFERRED.

The checker: one short Node script with no dependency, under tools/dubpay/wave-5/routing/, that reads the vectors, applies the cMIP's rules as code and prints each case's answer and whether it matches. It checks that the text and its vectors agree; it is no verifier of the core, and says so in its first lines. Flip one expected answer yourself and show it fails.

Your report (report.md, under 1,500 words): what you wrote, file by file; what you read, at which commits; the vectors' count and the checker's result (COUNTED, with the command); each suite step, pass or fail; the friction; the stand-ins, each with what it waits for; your questions, for the MOR lead in one batch (none for Nobody, allegedly, unless MOR's docs/lead/principles.md cannot answer it, naming the line it fails on).

HOW IT WILL BE CHECKED: DubPay reruns the checker on a fresh copy, flips an expected answer to see it fail, reads the text against draft 15 rule by rule, and has a session that has not seen your reasoning read it before it is called final.

RULES
- No code but the checker; no app; no change to any core text.
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Act ids in prose: first eight characters and an ellipsis.
- Licences (README.md): the text and report CC BY 4.0; the checker MIT or Apache 2.0.

HAND-BACK
- Push to nobodyallegedly/Dubsar, on a new branch cut from the current main (fetch it first): claude/dubpay-w5-a-routing. Commit only your files: the text, vectors, stand-ins and report under reports/dubpay/wave-5/A/; the checker under tools/dubpay/wave-5/routing/.
- Open a draft pull request into main titled "DubPay W5-A: the routing cMIP, draft 1", and name the branch, the commit and the pull request in your reply. Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file paths and the pull request link. Do not paste the report. Not pushed is not delivered.
```

---

## B: the split cMIP

Environment: a Code session in the cloud, on the repository nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach.
Model: Opus.

```
DubPay session W5-B: the split cMIP, draft 1, under Money draft 15.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".
His words on Money, as Money draft 15 quotes them: "all we have are invoices and receipts, invoices can then be marked as settled or not".

Who asks: DubPay, the Money window of the Dubsar Suite. What follows "His" is quoted; everything else is DubPay's wording or a lead's, labelled so.

ITS TASK: K1. The MOR lead's answer (30 November, MOR PR 513, docs/lead/notes/2026-11-30-answers-mo1.md, read it whole): no new task; Agreements draft 26's 5.9.2 puts splits in the words, so the split cMIP plugs into K1; Money keeps only the knot (rule 13); K8 is not reused. Name K1, its socket and its one question, quoted from draft 26 §6.

THE GROUND
- In nobodyallegedly/Dubsar: PINS.md, docs/dubs/common.md, docs/dubs/dubpay.md, README.md (licences) on main at 82d2a9c or later. DubPay's plan: draft PR 18, reports/dubpay/plans/money-15-cmips.md. DubPay's seam with DubLaw on the vow marketplace (Dubsar PR 1, reports/dubpay/wave-4/seam-vow-marketplace.md): the marketplace's fee and the maker's payouts are this cMIP's.
- In nobodyallegedly/MOR, at the commits PINS.md names: Money draft 15, docs/money-redraft/ at d0f77ae1 (the MIR, its companion and report; check the MIR's SHA-256 against PINS.md): its report's "For the Dubsar Suite" 7 ("payouts, each an invoice of its own for the agreement; the knot to what came in; fees; batches"), its "What needs a choice" 4 (one rail payment answering several invoices), its companion's section 2 (draft 14's rules 12 and 21, receipt field 8, the batch, all "the split cMIP") and its scenario of a payout for 30%. Agreements draft 26 at 6b058a9a (check its SHA-256): §5.6 and task K3, which answer whether an act made for an agreement counts in its name. Money draft 14, spec/MIR-money-draft-14.md on main. MOR's docs/lead/principles.md and docs/lead/what-stands-now.md at the latest main; cite the commit.
- DubPay's wave-four work, read and reused where it still holds, never restated: W4-B, the waterfall and play-count splits (MOR draft PR 469, reports/dubsar/dubpay/wave-4/B/); W4-D, payouts to a party that is an agreement (PR 466, .../D/); W4-E, the referrer's cut (PR 468, .../E/); the stand-ins reread against draft 15 (Dubsar PR 1, reports/dubpay/wave-4/report.md, section 12). Their payment-side cMIPs sat in K1's parameters under an exception that draft 15's rule 6 ends: here the split is itself the cMIP in K1's socket, and names no other cMIP in its parameters.

THE TASK (DubPay's wording)
Write the split cMIP, draft 1: how what an agreement received is divided among those it owes, in draft 15's three statements.
1. Each payout is an invoice of its own: who signs it (rule 7: its payee, or for an agreement under its Terms, rule 4), what it serves, who pays it for the agreement and in whose name (rule 4, read by Agreements' K3: cite it, never answer it), the receipt that answers it and the invoice end that closes it (rules 11, 13, 14, 15).
2. The knot to what came in: how a payout names the receipt or receipts it divides, in draft 15's fields where they suffice, and where they do not, a field this cMIP's own act carries; never a new field of Money.
3. The division: off-the-top shares, role shares, the owners' line; pro rata and by a use record (the play-count split, its use record a stand-in, Development's); every remainder an integer rule, an order and a worked example; each share its own result; an unpaid share owed in its holder's name until a later act closes it; fees (draft 14 rule 21's "payouts net of fees"), and who bears them.
4. Batches: one rail payment answering several invoices (draft 15's question 4, the scribe's lean: one receipt answers one invoice, several from one payment are the split cMIP's), and draft 15 rule 15's "two receipts never add up" and "an invoice paid in parts is several invoices".
5. Where it meets others' work: DubLaw's vow marketplace (its fee and payouts), the referrer's cut (W4-E), payouts to an agreement that is itself a party (W4-D). Endings stay held: money after an agreement ends is not written; say where the text stops for it.

THE FORM (DubLaw's thirteen parts, the form of every cMIP of the wave, docs/dubs/common.md "Seams"; for this cMIP its task is Agreements' K1, its answer words and header lines are Money draft 15's and Agreements draft 26's as each applies):
1. Title: "<name>, draft 1", and under it: "Built on Money draft 15 (d0f77ae1) and Agreements draft 26 (6b058a9a), drafts, not a frozen core."
2. The warning, first, in a box: his two lines quoted above.
3. The task it plugs into: K1, its socket (the field) and its one question, quoted from draft 26 §6.
4. Parameters: each with its type and meaning.
5. Accepts and produces.
6. What it declares it needs (a clock, a keeper, a use record), in plain words, in a file under stand-ins/ labelled "stand-in: declaration form, waits for Development".
7. The rules a verifier or client applies under it: MUST, SHOULD, MAY. Every answer in the core's words (Money draft 15's valid, shown, as shown, fork; settled, not settled; Agreements draft 26 §3.6's words where it answers in an agreement), naming this cMIP.
8. What it never does: each guarantee Money draft 15 keeps beneath it (among them rules 5, 7, 11, 14; rule 8, an invoice binds nobody; rule 15, Money does no sums; rule 12, a receipt carries nothing more of the payer), and Agreements draft 26's §6 guarantees (who signed, what names what, a fork, the stated where) where an act counts in an agreement; and how it leaves each whole. It moves nothing and holds nothing.
9. The header lines a client shows for it, by the header draft 1's line ids, read with draft 15's report "For the header"; any line a person would need that the header lacks.
10. Stand-ins: the use record, the encoding's keys, the MICS's common fields `for` and `under`, each in its own file under stand-ins/, labelled with what it waits for. None folded into the text.
11. Vectors: one JSON file of cases, each a set of acts in draft 15's and draft 26's field names, the question asked, and the expected answer with its words and the rule it names; at least one case per rule of the cMIP and one per answer word, the remainders worked, and the cases that must fail. No bytes: the keys are the encoding's; say so. Identities are made-up test names.
12. Suite steps: every step of the freeze test suite v38 (MOR branch claude/freeze-suite-v38-rewrite-n7xipv, spec/03-MOR-freeze-test-suite-v38.md) naming the waterfall split or the play-count split: how it runs with this cMIP, pass or fail, where it does not fit.
13. Friction and breaking: where it cannot be built on draft 15 and draft 26 as written; where another honest reader would build it differently; where the header misleads; what the core lacks. Each with the rule's number and your lean, marked INFERRED.

The checker: one short Node script with no dependency, under tools/dubpay/wave-5/split/, that reads the vectors, applies the cMIP's rules as code (the division and its remainders included) and prints each case's answer and whether it matches. It checks that the text and its vectors agree; it is no verifier of the core, and says so in its first lines. Flip one expected answer yourself and show it fails.

Your report (report.md, under 1,500 words): what you wrote, file by file; what you read, at which commits; what of W4-B, D and E you reused and what draft 15 changed in it; the vectors' count and the checker's result (COUNTED, with the command); each suite step, pass or fail; the friction; the stand-ins; your questions, for the MOR lead in one batch (none for Nobody, allegedly, unless MOR's docs/lead/principles.md cannot answer it, naming the line it fails on).

HOW IT WILL BE CHECKED: DubPay reruns the checker on a fresh copy, flips an expected answer to see it fail, works two remainders by hand, reads the text against draft 15 and draft 26 rule by rule, and has a session that has not seen your reasoning read it before it is called final.

RULES
- No code but the checker; no app; no change to any core text.
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Act ids in prose: first eight characters and an ellipsis.
- Licences (README.md): the text and report CC BY 4.0; the checker MIT or Apache 2.0.

HAND-BACK
- Push to nobodyallegedly/Dubsar, on a new branch cut from the current main (fetch it first): claude/dubpay-w5-b-split. Commit only your files: the text, vectors, stand-ins and report under reports/dubpay/wave-5/B/; the checker under tools/dubpay/wave-5/split/.
- Open a draft pull request into main titled "DubPay W5-B: the split cMIP, draft 1", and name the branch, the commit and the pull request in your reply. Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file paths and the pull request link. Do not paste the report. Not pushed is not delivered.
```

---

## C: the custody cMIP (not ready: after A and B)

To be written then: draft 14's good faith (rule 29) and clock declaration, the walk to which pointer is paid (rule 17), "no clock" (rule 6), all "the custody cMIP, named in the chain key's slot" (draft 15's companion, section 2); its task "next free number, pending Development's table" (the MOR lead's answer, MOR PR 513); the payer's good faith stays the core's (a receipt to the entry the receiver's chain showed at payment counts); DubWeb on what an owner is told.

## D: the conversion cMIP (not ready: after A and B)

To be written then: task 7; draft 14's rules 24 to 28 (hop, route, conversion service, first payer), receipt fields 6 and 7 and claim field 10, all "the conversion cMIP"; each hop an invoice and a receipt answering it.
