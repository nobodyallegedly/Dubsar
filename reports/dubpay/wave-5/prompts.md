# DubPay, wave 5: prompts for the cMIPs Money draft 15 hands to Dubsar

*DubPay's working file, 30 November 2026, under the Dubsar Suite lead's note of 13:50 (Money draft 15 in `PINS.md`, Dubsar main 82d2a9c; DubPay's plan, Dubsar PR 18, stands). Routing (A) and split (B) run now, side by side; custody (C) and conversion (D) after them. Prompts not yet ready are kept here and shared only when they are.*

*The form below is DubLaw's thirteen parts (`docs/dubs/common.md`, Seams), with only its sources moved for a Money cMIP: the task table, the answer words and the header lines are Money draft 15's, Agreements draft 26's where an act counts in an agreement; part 8 names the guarantees draft 15 keeps beneath it (agreed with DubLaw, 30 November, 13:51).*

**From the lead, 30 November, 19:10:** PINS.md now names the freeze test suite v38 (MOR PR 373, spec/03-MOR-freeze-test-suite-v38.md at c894ab4c; Dubsar main ca70714): part 12 of every cMIP reads that, until v39 after the form pass. K1's exception (b) has ended (Money draft 15's report, "For Agreements" 4): the payment cMIP is named by the rail Module in the receiver's pointer or vault (rule 6); every cMIP from now follows it.

| Session | What | Runs | Status |
|---|---|---|---|
| A | The routing cMIP (task 16) | cloud | done: 4113be3, PR 22; part 8 completed by DubPay, 8b512b2 |
| A-check | A stranger's read of the routing cMIP | cloud | done: 905eb04, PR 25: 16 findings (3 breaks) |
| A2 | The routing cMIP, draft 2, answering the findings | cloud | done: fe6980e, PR 22, checked: 16 findings answered (13 accepted, 3 in part), 40 cases, 29 mutants caught |
| B | The split cMIP | cloud | done: a13abd8, PR 24; named its task "pending" (launched before the MOR lead's answer) |
| B2 | The split cMIP, draft 2: task set to K1 | cloud | done: a49bdc9, PR 24, checked |
| B-check | A stranger's read of the split cMIP, draft 2 | cloud | done: e9cecce, PR 27: 4 breaks, 9 misleads, 11 wording |
| B3 | The split cMIP, draft 3, answering the findings | cloud | done: 149ea69, PR 24, checked: 24 findings answered (21 accepted, 3 in part), 105 cases, 86 mutants |
| C | The custody cMIP (a task of its own, next free number, pending Development's table) | cloud | done: 0858a50, checked (38 cases, 33 mutants; flips caught) |
| C-check | A stranger's read of the custody cMIP | cloud | done: 06d8e9d: 3 breaks, 11 misleads, 7 wording |
| C2 | The custody cMIP, draft 2, answering the findings | cloud | done: 095c34d, checked: 21 answered (19, 2 in part); 52 cases, 47 mutants; flips caught |
| D | The conversion cMIP (task 7) | cloud | done: 4dc6f97, checked (38 cases, 35 mutants; flips caught) |
| D-check | A stranger's read of the conversion cMIP | cloud | done: a35f6b4: 1 break, 9 misleads, 5 wording |
| D2 | The conversion cMIP, draft 2, answering the findings | cloud | done: 77159a8, checked: 15 answered (13, 2 in part); 53 cases, 44 mutants; flips caught |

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

## A-check: a stranger's read of the routing cMIP

Environment: a Code session in the cloud, on the repository nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach.
Model: Opus.

```
DubPay session W5-A-check: a stranger's read of the routing cMIP, draft 1, before it is called final.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".

Who asks: DubPay, the Money window of the Dubsar Suite. You have seen none of the reasoning behind this text; that is why you read it. docs/dubs/common.md, "Final": "A Dub's text is final only after a session that has not seen the Dub's reasoning has read it against its vectors and the acts, and every disagreement is answered in writing."

WHAT YOU READ
- The text: nobodyallegedly/Dubsar, branch claude/dubpay-w5-a-routing-2qd1pk at 8b512b2: reports/dubpay/wave-5/A/routing-cmip.md, vectors.json, stand-ins/, and tools/dubpay/wave-5/routing/check.mjs. Do not read report.md until you have written your own findings; then read it and say where you differ.
- The ground, in nobodyallegedly/MOR at the commits Dubsar's PINS.md names: Money draft 15 (docs/money-redraft/ at d0f77ae1; check the MIR's SHA-256 against PINS.md), Agreements draft 26 (6b058a9a; check its SHA-256), the header draft 1 (96bd525e); Money draft 14 (spec/MIR-money-draft-14.md on main) for what draft 15's companion says moved to the routing cMIP; MOR's docs/lead/principles.md and docs/lead/what-stands-now.md at the latest main, cited by commit.
- docs/dubs/common.md and docs/dubs/dubpay.md on Dubsar main.

THE TASK
1. Rerun the checker on a fresh copy, then change one expected answer yourself and show it fails. COUNTED.
2. Read each rule R1 to R12 against Money draft 15, rule by rule: does it say anything draft 15 does not allow, or leave out anything draft 15's task 16 row, rule 3, rule 5, rule 16 and rule 17 require? Each finding TRACED to both texts.
3. Read every vector against the text: does each case's expected answer follow from the rules it names, and only from them? Work at least five by hand. Name any case that would pass with a wrong rule.
4. Check the thirteen parts are all there, the warning first, the task stated, part 8 naming the guarantees Money draft 15 keeps beneath it (among them rule 8, an invoice binds nobody; rule 15, Money does no sums; rule 12, a receipt carries nothing more of the payer), and every stand-in in its own labelled file, none folded in.
5. Read the friction (part 13): is each item real, and is any missing?
6. Then read report.md and say where your reading differs from the session's.

Write findings.md (each finding: what, where, which rule of which text, severity: breaks, misleads, or wording; and what would fix it) and a short report.md (under 800 words): what you read at which commits; the checker's result and your flip; your findings' count by severity; where you differ from the session's report; questions for the MOR lead in one batch (none for Nobody, allegedly, unless MOR's docs/lead/principles.md cannot answer it, naming the line it fails on). You change nothing in the text: DubPay answers your findings in writing.

RULES
- No code; no change to the text, the vectors or the checker; no change to any core text.
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Licence: CC BY 4.0 for what you write.

HAND-BACK
- Push to nobodyallegedly/Dubsar, on a new branch cut from the current main (fetch it first): claude/dubpay-w5-a-check. Commit only your files, under reports/dubpay/wave-5/A-check/ (findings.md, report.md).
- Open a draft pull request into main titled "DubPay W5-A-check: a stranger's read of the routing cMIP", and name the branch, the commit and the pull request in your reply. Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file paths and the pull request link. Do not paste the report. Not pushed is not delivered.
```

---

## B2: the split cMIP's task set to K1

Environment: a Code session in the cloud, on the repository nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach.
Model: Opus.

```
DubPay session W5-B2: the split cMIP, draft 2: its task set to K1, as the MOR lead answered.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".

Who asks: DubPay, the Money window of the Dubsar Suite. What follows "His" is quoted; everything else is DubPay's wording or a lead's, labelled so.

WHAT CHANGED SINCE DRAFT 1 WAS WRITTEN
- The MOR lead's answer on the split's task (30 November, MOR PR 513, docs/lead/notes/2026-11-30-answers-mo1.md; read it whole): no new task; Agreements draft 26's 5.9.2 puts splits in the words, so the split cMIP plugs into K1; Money keeps only the knot (rule 13); K8 is not reused.
- DubLaw's addition to the form, agreed (30 November): in part 8 a Money cMIP names the guarantees Money draft 15 keeps beneath it, among them rule 8 (an invoice binds nobody), rule 15 (Money does no sums), rule 12 (a receipt carries nothing more of the payer), and draft 26's §6 guarantees only where an act counts in an agreement.

WHAT YOU READ
- Draft 1: nobodyallegedly/Dubsar, branch claude/dubpay-w5-b-split-cwpkk4 at a13abd8: reports/dubpay/wave-5/B/ (split-draft-1.md, vectors.json, stand-ins/, report.md) and tools/dubpay/wave-5/split/check.mjs. Read it whole first.
- The ground, in nobodyallegedly/MOR at the commits Dubsar's PINS.md names: Agreements draft 26 at 6b058a9a (check its SHA-256): §6's row for K1, its socket (`body`) and its one question, 5.9.2, 5.10.7; Money draft 15 at d0f77ae1 (check its SHA-256). MOR's docs/lead/principles.md and docs/lead/what-stands-now.md at the latest main, cited by commit.

THE TASK (DubPay's wording)
1. On the same branch, write draft 2 as a new file, split-draft-2.md (draft 1 stays as it is): part 3 names K1, its socket and its one question, quoted from draft 26 §6; the plan sits in K1's socket, the split being the cMIP of the words; draft 1's lean socket (`split_socket`) goes, and with it the stand-in stand-ins/task.md, which you mark "answered: K1 (the MOR lead, 30 November)" in place, never deleting it.
2. Say what K1 changes in the rules: where the plan is read from; what 5.10.7 ("what a filling has is the Terms' alone") and 5.9.2 now give the split; whether K1's answer words fit what the split answers (settled, not settled are Money's, read; K1's are draft 26's). Where K1 does not fit something the split needs, say so as friction, never work around it.
3. Part 8 as DubLaw's addition asks, above.
4. The vectors and the checker: rename the socket in every case (`split_socket` to K1's socket, in draft 26's field names), add or change cases only where K1 changes an answer, keep every other case as it was. Rerun the checker; flip one expected answer and show it fails.
5. Friction: draft 1's F1 (no task) and F2 (where the plan sits) are answered; say so, with the answer. F3 (K3 cannot be asked of a Money act: draft 26's powers are for Statements, Money draft 15 rule 4 sends the name to K3) stands: keep it, it is a finding for the MOR lead. Any new friction from K1, added.
6. A short report-draft-2.md (under 800 words): what changed from draft 1 and why; the checker's result and your flip (COUNTED, with the command); the friction; questions for the MOR lead in one batch (none for Nobody, allegedly, unless MOR's docs/lead/principles.md cannot answer it, naming the line it fails on).

HOW IT WILL BE CHECKED: DubPay reruns the checker, flips an answer, and has a session that has seen none of this reasoning read draft 2 before it is called final.

RULES
- Change nothing in draft 1's files but stand-ins/task.md's mark; no change to any core text; no app.
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Licences: texts CC BY 4.0; the checker MIT or Apache 2.0.

HAND-BACK
- Push to the same branch, claude/dubpay-w5-b-split-cwpkk4, on top of a13abd8 (fetch it first): split-draft-2.md, report-draft-2.md, the vectors, the checker, stand-ins/task.md's mark. The draft pull request is PR 24: add a comment naming the new commit.
- Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file paths and the pull request link. Do not paste the report. Not pushed is not delivered.
```

---

## A2: the routing cMIP, draft 2, answering the stranger's read

Environment: a Code session in the cloud, on the repository nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach.
Model: Opus.

```
DubPay session W5-A2: the routing cMIP, draft 2, answering in writing every finding of the stranger's read.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".

Who asks: DubPay, the Money window of the Dubsar Suite. What follows "His" is quoted; everything else is DubPay's wording or a lead's, labelled so. docs/dubs/common.md, "Final": "A Dub's text is final only after a session that has not seen the Dub's reasoning has read it against its vectors and the acts, and every disagreement is answered in writing."

WHAT YOU READ
- Draft 1: nobodyallegedly/Dubsar, branch claude/dubpay-w5-a-routing-2qd1pk at 8b512b2: reports/dubpay/wave-5/A/ (routing-cmip.md, vectors.json, stand-ins/, report.md) and tools/dubpay/wave-5/routing/check.mjs.
- The stranger's read: branch claude/dubpay-w5-a-check at 905eb04: reports/dubpay/wave-5/A-check/findings.md and report.md: sixteen findings (three breaks: B1 an overpayment answering a small invoice lands in the flow; B2 R11 reads the receipt's `amount` where rule 9 gives the rail Module's answer; B3 R9 leaves out how rule 1's rotation ends a fork; eight misleads, M1 to M8; five wording, W1 to W5), and weak vectors (six cases keep their answer without their named rule).
- The ground, in nobodyallegedly/MOR at the commits Dubsar's PINS.md names: Money draft 15 at d0f77ae1 and Agreements draft 26 at 6b058a9a (check both SHA-256 against PINS.md); the header draft 1 at 96bd525e; MOR's docs/lead/principles.md and docs/lead/what-stands-now.md at the latest main, cited by commit. docs/dubs/common.md and docs/dubs/dubpay.md on Dubsar main.

THE TASK (DubPay's wording)
1. answers.md: every finding, one by one, answered in writing: accepted (and what changed, where), accepted in part, or not accepted (and why, TRACED to the rule). Where the stranger and draft 1's report differ (the stranger's report, "Where I differ"), say which reading draft 2 takes and why. A finding that only the MOR lead can settle is named as a question for him, and the text says what it does meanwhile.
2. routing-draft-2.md, a new file beside draft 1 (draft 1 unchanged): the thirteen parts, the warning first (W1), every accepted change made. On the amount compared (B1, R4), weigh the invoice's amount, the amount moved as the rail Module answers it (rule 9), and the larger of the two, and say which you take and why.
3. vectors-draft-2.json and tools/dubpay/wave-5/routing/check-draft-2.mjs (draft 1's files unchanged): every case decides its named rule, so that the case fails if that rule is removed or changed (M6); the missing cases (M7) added; the checker reports, per case, which rule decided it, and fails a case whose named rule did not. Rerun; flip one expected answer and one named rule, and show both fail.
4. Part 13 adds what the stranger found that it lacked (B1 to B3, M2 to M4, W2) as friction where it is friction.
5. report-draft-2.md (under 800 words): what changed and why; the checker's result and your two flips (COUNTED, with the command); what you did not accept and why; questions for the MOR lead in one batch, merging the session's seven and the stranger's five where they overlap (none for Nobody, allegedly, unless MOR's docs/lead/principles.md cannot answer it, naming the line it fails on).

HOW IT WILL BE CHECKED: DubPay reruns the new checker and flips answers and rules; the stranger's findings are read against answers.md one by one.

RULES
- Change nothing in draft 1's files or in the stranger's; no change to any core text; no app.
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Licences: texts CC BY 4.0; the checker MIT or Apache 2.0.

HAND-BACK
- Push to the same branch, claude/dubpay-w5-a-routing-2qd1pk, on top of 8b512b2 (fetch it first): answers.md, routing-draft-2.md, report-draft-2.md, vectors-draft-2.json under reports/dubpay/wave-5/A/; check-draft-2.mjs under tools/dubpay/wave-5/routing/. The draft pull request is PR 22: add a comment naming the new commit.
- Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file paths and the pull request link. Do not paste the report. Not pushed is not delivered.
```

---

## B-check: a stranger's read of the split cMIP, draft 2

Environment: a Code session in the cloud, on the repository nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach.
Model: Opus.

```
DubPay session W5-B-check: a stranger's read of the split cMIP, draft 2, before it is called final.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".

Who asks: DubPay, the Money window of the Dubsar Suite. You have seen none of the reasoning behind this text; that is why you read it. docs/dubs/common.md, "Final": "A Dub's text is final only after a session that has not seen the Dub's reasoning has read it against its vectors and the acts, and every disagreement is answered in writing."

WHAT YOU READ
- The text: nobodyallegedly/Dubsar, branch claude/dubpay-w5-b-split-cwpkk4 at a49bdc9: reports/dubpay/wave-5/B/split-draft-2.md, vectors-draft-2.json, stand-ins/, and tools/dubpay/wave-5/split/check-draft-2.mjs. Do not read report-draft-2.md, report.md or split-draft-1.md until you have written your own findings; then read them and say where you differ.
- The ground, in nobodyallegedly/MOR at the commits Dubsar's PINS.md names: Agreements draft 26 at 6b058a9a and Money draft 15 at d0f77ae1 (check both SHA-256 against PINS.md); the header draft 1 at 96bd525e; the MOR lead's answer on the split's task, MOR PR 513, docs/lead/notes/2026-11-30-answers-mo1.md; MOR's docs/lead/principles.md and docs/lead/what-stands-now.md at the latest main, cited by commit.
- docs/dubs/common.md and docs/dubs/dubpay.md on Dubsar main.

THE TASK
1. Rerun the checker on a fresh copy; change one expected answer and one named rule yourself and show each fails. COUNTED. Say whether each case decides its named rule (it would fail if that rule were removed or changed); name any that does not.
2. Read each rule S1 to S20 against draft 26 (K1's row in §6, 5.9.2, 5.10.7, §3.6's answer words) and Money draft 15 (rules 4, 7, 8, 11 to 15): does it say anything they do not allow, or leave out anything they require? Each finding TRACED to both texts.
3. Work at least four divisions by hand, remainders included (c02 and c62 among them), and two cases that must fail.
4. Read F3 (K3 cannot be asked of a Money act) against draft 26 §3.2 and §6 and Money draft 15 rule 4: does it hold?
5. Check the thirteen parts are all there, the warning first, K1 stated with its socket and question quoted, part 8 naming Money draft 15's guarantees (among them rules 8, 15, 12) and draft 26's §6 guarantees only where an act counts in an agreement, and every stand-in in its own labelled file, none folded in.
6. Read the friction (part 13): is each item real, and is any missing? Then read the session's reports and say where you differ.

Write findings.md (each finding: what, where, which rule of which text, severity: breaks, misleads, or wording; and what would fix it) and a short report.md (under 800 words): what you read at which commits; the checker's result and your flips; your findings by severity; where you differ from the session; questions for the MOR lead in one batch (none for Nobody, allegedly, unless MOR's docs/lead/principles.md cannot answer it, naming the line it fails on). You change nothing in the text: DubPay answers your findings in writing.

RULES
- No code; no change to the text, the vectors or the checker; no change to any core text.
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Licence: CC BY 4.0 for what you write.

HAND-BACK
- Push to nobodyallegedly/Dubsar, on a new branch cut from the current main (fetch it first): claude/dubpay-w5-b-check. Commit only your files, under reports/dubpay/wave-5/B-check/ (findings.md, report.md).
- Open a draft pull request into main titled "DubPay W5-B-check: a stranger's read of the split cMIP", and name the branch, the commit and the pull request in your reply. Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file paths and the pull request link. Do not paste the report. Not pushed is not delivered.
```

---

## B3: the split cMIP, draft 3, answering the stranger's read

Environment: a Code session in the cloud, on the repository nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach.
Model: Opus.

```
DubPay session W5-B3: the split cMIP, draft 3, answering in writing every finding of the stranger's read of draft 2.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".

Who asks: DubPay, the Money window of the Dubsar Suite. What follows "His" is quoted; everything else is DubPay's wording or a lead's, labelled so. docs/dubs/common.md, "Final": "A Dub's text is final only after a session that has not seen the Dub's reasoning has read it against its vectors and the acts, and every disagreement is answered in writing."

WHAT YOU READ
- Draft 2: nobodyallegedly/Dubsar, branch claude/dubpay-w5-b-split-cwpkk4 at a49bdc9: reports/dubpay/wave-5/B/ (split-draft-2.md, vectors-draft-2.json, stand-ins/, report-draft-2.md; draft 1's files for history) and tools/dubpay/wave-5/split/check-draft-2.mjs.
- The stranger's read: branch claude/dubpay-w5-b-check at e9cecce: reports/dubpay/wave-5/B-check/findings.md and report.md. Four breaks: B1 one extra invoice of 10 from a payee turns a paid, settled line into "owed" (c26, c37), against part 8's claim on Money rule 8; B2 S5 says lines of zero are not stated, the checker requires them; B3 S20 reads K4 to answer about a filling, against draft 26 5.10.6 ("MUST NOT read any ending, or any ending condition's answer, as reaching an unknown party's filling"); B4 the cMIP in K1's socket gives no reading of the words, while K1 asks "What do these words say?". Nine misleads (M1 to M9, among them M3: 57 of 86 cases rest on K3 answering valid for a pointer, which F3 says cannot be asked) and eleven wording. Cases that do not decide their rule, by name (the largest remainder above all).
- How routing answered its stranger, as a model (not to copy): branch claude/dubpay-w5-a-routing-2qd1pk at fe6980e: reports/dubpay/wave-5/A/answers.md and tools/dubpay/wave-5/routing/check-draft-2.mjs, whose checker runs each case again with each rule removed or changed ("mutants") and fails a case whose named rule did not decide it.
- The cMIP form, now in Dubsar: branch claude/dublaw-cmip-form, docs/dubs/cmip-form.md (Dubsar PR 26).
- The ground, in nobodyallegedly/MOR at the commits Dubsar's PINS.md names: Agreements draft 26 at 6b058a9a and Money draft 15 at d0f77ae1 (check both SHA-256 against PINS.md); the header draft 1 at 96bd525e; the MOR lead's answers, MOR PR 513, docs/lead/notes/2026-11-30-answers-mo1.md; MOR's docs/lead/principles.md and docs/lead/what-stands-now.md at the latest main, cited by commit. Endings stay held.

THE TASK (DubPay's wording)
1. answers.md: every finding, one by one, answered in writing: accepted (what changed, where), accepted in part, or not accepted (why, TRACED to the rule). Where only the MOR lead can settle it, name it as a question for him and say what the text does meanwhile.
2. On B3: where draft 26 5.10.6 forbids what S20 does, the text gives way to the core; anything about a filling after an ending is held with the endings, said so, never answered by reading K4.
3. On B4 and M3: say plainly what this cMIP answers under K1, and what rests on F3 (a Money act counting in an agreement's name). Where a case rests on an answer the core cannot yet give, it says "stand-in" in the case and names the stand-in file; the count of such cases goes in the report.
4. split-draft-3.md, a new file (drafts 1 and 2 unchanged): the thirteen parts as docs/dubs/cmip-form.md has them, every accepted change made.
5. vectors-draft-3.json and tools/dubpay/wave-5/split/check-draft-3.mjs (earlier files unchanged): every case decides its named rule, by mutants as routing's checker does; the largest remainder decided by a case where the stake's order gives another answer; the missing cases added. Rerun; flip one expected answer and one named rule, and show both fail.
6. report-draft-3.md (under 800 words): what changed and why; the checker's result, its mutants, and your two flips (COUNTED, with the command); what you did not accept and why; questions for the MOR lead in one batch, merging draft 2's seven and the stranger's six where they overlap (none for Nobody, allegedly, unless MOR's docs/lead/principles.md cannot answer it, naming the line it fails on).

HOW IT WILL BE CHECKED: DubPay reruns the new checker and its mutants, flips answers and rules, works two divisions by hand, and reads the stranger's findings against answers.md one by one.

RULES
- Change nothing in drafts 1 and 2 or in the stranger's files; no change to any core text; no app.
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Licences: texts CC BY 4.0; the checker MIT or Apache 2.0.

HAND-BACK
- Push to the same branch, claude/dubpay-w5-b-split-cwpkk4, on top of a49bdc9 (fetch it first): answers.md, split-draft-3.md, report-draft-3.md, vectors-draft-3.json and any new stand-in under reports/dubpay/wave-5/B/; check-draft-3.mjs under tools/dubpay/wave-5/split/. The draft pull request is PR 24: add a comment naming the new commit.
- Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file paths and the pull request link. Do not paste the report. Not pushed is not delivered.
```

---

## C: the custody cMIP

Environment: a Code session in the cloud, on the repository nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach.
Model: Opus.

```
DubPay session W5-C: the custody cMIP, draft 1, under Money draft 15.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".

Who asks: DubPay, the Money window of the Dubsar Suite. What follows "His" is quoted; everything else is DubPay's wording or a lead's, labelled so.

ITS TASK: a task of its own, "next free number, pending Development's table" (the MOR lead's answer, 30 November, MOR PR 513, docs/lead/notes/2026-11-30-answers-mo1.md; read it whole). Write it so, in a stand-in file labelled "stand-in: custody's task number, waits for Development's table". The MOR lead's answer also keeps the payer's good faith in the core: "a receipt to the entry the receiver's chain showed at payment counts". This cMIP never takes that away.

THE GROUND
- In nobodyallegedly/Dubsar, main at e8e97ad or later: PINS.md, docs/dubs/common.md, docs/dubs/cmip-form.md (the thirteen parts: follow it), docs/dubs/dubpay.md, README.md (licences). DubPay's plan: draft PR 18, reports/dubpay/plans/money-15-cmips.md. The routing cMIP, now on main (reports/dubpay/wave-5/A/routing-draft-2.md, its stand-in S-R4 "the chain as it stood for a payment", which waits for this cMIP), and its checker tools/dubpay/wave-5/routing/check-draft-2.mjs as the model for yours.
- In nobodyallegedly/MOR, at the commits PINS.md names: Money draft 15, docs/money-redraft/ at d0f77ae1 (check the MIR's SHA-256 against PINS.md): its companion's section 2, which sends to "the custody cMIP, named in the chain key's slot" draft 14's good faith (rule 29) and clock declaration, the walk to which pointer a debt is paid (rule 17), and "the owner is informed" with no clock (rule 6); its rules 1, 2 and 5. Money draft 14, spec/MIR-money-draft-14.md on main, those rules read whole. Agreements draft 26 at 6b058a9a (check its SHA-256) where an obligation is the agreement's. MOR's docs/lead/principles.md and docs/lead/what-stands-now.md at the latest main, cited by commit. Endings stay held.

THE TASK (DubPay's wording)
Write the custody cMIP, draft 1: what an identity's chain key names in its slot to keep, over time, which pointer and vault a payment was owed to, so that a payer acting in good faith on what the chain showed is never made to pay twice, and an owner whose chain changed is told.
1. What it inherits from draft 14 (rules 6, 17, 29, the clock declaration), as draft 15's companion sends it: for each, how this cMIP carries it under draft 15's labels (invoice, receipt, invoice end), or why not. Never "credit" or "debt".
2. "As the chain stood for that payment": what this cMIP reads to say it, with which clock or keeper, and what it answers when it cannot tell (routing's S-R4 waits for this).
3. The owner informed: how, by an ordinary message or an act, and when there is no clock.
4. What it never does: it holds no money, moves none, decides no one's obligation; the payer's good faith stays the core's.

THE FORM: docs/dubs/cmip-form.md, the thirteen parts, as it gives them for a Money cMIP (task table, answer words and header lines Money draft 15's; part 8 naming draft 15's guarantees beneath it, among them rules 8, 12 and 15; draft 26's §6 guarantees only where an act counts in an agreement).

The checker: one short Node script with no dependency, under tools/dubpay/wave-5/custody/, that reads the vectors, applies the rules as code, and, as routing's does, runs each case again with each rule removed or changed: a case matches only where its answer is expected and its named rule decided it. Its first lines say it checks the text against its vectors and verifies nothing of the core. Flip one expected answer and one named rule yourself and show both fail.

Your report (report.md, under 1,500 words): what you wrote, file by file; what you read, at which commits; the vectors' count, the mutants and the checker's result (COUNTED, with the command); each freeze-suite step (v38, MOR branch claude/freeze-suite-v38-rewrite-n7xipv) touching good faith, the walk or "no clock", pass or fail; the friction; the stand-ins; your questions, for the MOR lead in one batch (none for Nobody, allegedly, unless MOR's docs/lead/principles.md cannot answer it, naming the line it fails on).

HOW IT WILL BE CHECKED: DubPay reruns the checker and its mutants, flips an answer and a rule, reads the text against draft 15 rule by rule, and has a session that has not seen your reasoning read it before it is called final.

RULES
- No code but the checker; no app; no change to any core text.
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Act ids in prose: first eight characters and an ellipsis.
- Licences (README.md): the text and report CC BY 4.0; the checker MIT or Apache 2.0.

HAND-BACK
- Push to nobodyallegedly/Dubsar, on a new branch cut from the current main (fetch it first): claude/dubpay-w5-c-custody. Commit only your files: the text, vectors, stand-ins and report under reports/dubpay/wave-5/C/; the checker under tools/dubpay/wave-5/custody/.
- Open a draft pull request into main titled "DubPay W5-C: the custody cMIP, draft 1", and name the branch, the commit and the pull request in your reply. Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file paths and the pull request link. Do not paste the report. Not pushed is not delivered.
```

---

## D: the conversion cMIP

Environment: a Code session in the cloud, on the repository nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach.
Model: Opus.

```
DubPay session W5-D: the conversion cMIP, task 7 of Money draft 15, draft 1.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".

Who asks: DubPay, the Money window of the Dubsar Suite. What follows "His" is quoted; everything else is DubPay's wording or a lead's, labelled so.

THE GROUND
- In nobodyallegedly/Dubsar, main at e8e97ad or later: PINS.md, docs/dubs/common.md, docs/dubs/cmip-form.md (the thirteen parts: follow it), docs/dubs/dubpay.md, README.md (licences). DubPay's plan: draft PR 18, reports/dubpay/plans/money-15-cmips.md. The routing cMIP on main (reports/dubpay/wave-5/A/routing-draft-2.md) and its checker tools/dubpay/wave-5/routing/check-draft-2.mjs as the model for yours.
- In nobodyallegedly/MOR, at the commits PINS.md names: Money draft 15, docs/money-redraft/ at d0f77ae1 (check the MIR's SHA-256 against PINS.md): task 7's row ("How is a conversion priced and evidenced?": given "a conversion service's stated rate, and a payment received on one rail or unit"; produces "how the service's onward payment on another rail or unit is evidenced, as invoices and receipts of its own"); its companion's section 2, which sends to the conversion cMIP draft 14's routes (rules 24 to 28: a valid route, only conversion hops forward, disclosure along the route, a hop that forwarded nothing, failure named), receipt fields 6 and 7 and claim field 10; rules 5, 9, 11 to 15. Money draft 14, spec/MIR-money-draft-14.md on main, rules 24 to 28 read whole. Agreements draft 26 at 6b058a9a (check its SHA-256). MOR's docs/lead/principles.md and docs/lead/what-stands-now.md at the latest main, cited by commit.

THE TASK (DubPay's wording)
Write the conversion cMIP, draft 1: how a conversion service states its rate, and how each hop of a payment converted from one rail or unit to another is evidenced, each hop an invoice and a receipt answering it, in draft 15's three statements (invoice, receipt, invoice end; never "credit" or "debt").
1. What it inherits from draft 14 (rules 24 to 28, the fields named above): for each, how it is carried by invoices and receipts of the service's own, or why not.
2. The rate: where it is stated, by whom signed, how a payer sees it before paying, and how a receipt shows the rate applied; whole numbers in the smallest unit, every rounding an integer rule with a worked example.
3. A hop that forwarded nothing, a failure named, and what the payer can prove from bytes alone; what is the service's word.
4. Disclosure along the route: what each hop learns of the payer and the payee, against draft 15 rule 12 ("nothing more of the payer").
5. What it never does: it holds no one's money beyond the hop, decides no obligation, and adds no field to Money.

THE FORM: docs/dubs/cmip-form.md, the thirteen parts, as it gives them for a Money cMIP (task 7, its row quoted; part 8 naming draft 15's guarantees beneath it, among them rules 8, 12 and 15; draft 26's §6 guarantees only where an act counts in an agreement).

The checker: one short Node script with no dependency, under tools/dubpay/wave-5/conversion/, that reads the vectors, applies the rules as code (the rate's rounding included), and, as routing's does, runs each case again with each rule removed or changed: a case matches only where its answer is expected and its named rule decided it. Its first lines say it checks the text against its vectors and verifies nothing of the core. Flip one expected answer and one named rule yourself and show both fail.

Your report (report.md, under 1,500 words): what you wrote, file by file; what you read, at which commits; the vectors' count, the mutants and the checker's result (COUNTED, with the command); each freeze-suite step (v38, MOR branch claude/freeze-suite-v38-rewrite-n7xipv) touching routes or conversion, pass or fail; the friction; the stand-ins; your questions, for the MOR lead in one batch (none for Nobody, allegedly, unless MOR's docs/lead/principles.md cannot answer it, naming the line it fails on).

HOW IT WILL BE CHECKED: DubPay reruns the checker and its mutants, flips an answer and a rule, works two conversions by hand, reads the text against draft 15 rule by rule, and has a session that has not seen your reasoning read it before it is called final.

RULES
- No code but the checker; no app; no change to any core text.
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Act ids in prose: first eight characters and an ellipsis.
- Licences (README.md): the text and report CC BY 4.0; the checker MIT or Apache 2.0.

HAND-BACK
- Push to nobodyallegedly/Dubsar, on a new branch cut from the current main (fetch it first): claude/dubpay-w5-d-conversion. Commit only your files: the text, vectors, stand-ins and report under reports/dubpay/wave-5/D/; the checker under tools/dubpay/wave-5/conversion/.
- Open a draft pull request into main titled "DubPay W5-D: the conversion cMIP, draft 1", and name the branch, the commit and the pull request in your reply. Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file paths and the pull request link. Do not paste the report. Not pushed is not delivered.
```

---

## C-check: a stranger's read of the custody cMIP

Environment: a Code session in the cloud, on the repository nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach.
Model: Opus.

```
DubPay session W5-C-check: a stranger's read of the custody cMIP, draft 1, before it is called final.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".

Who asks: DubPay, the Money window of the Dubsar Suite. You have seen none of the reasoning behind this text; that is why you read it. docs/dubs/common.md, "Final": "A Dub's text is final only after a session that has not seen the Dub's reasoning has read it against its vectors and the acts, and every disagreement is answered in writing."

WHAT YOU READ
- The text: nobodyallegedly/Dubsar, branch claude/dubpay-w5-c-custody at 0858a50: reports/dubpay/wave-5/C/custody-cmip.md, vectors.json, stand-ins/, and tools/dubpay/wave-5/custody/check.mjs. Do not read report.md until you have written your own findings; then read it and say where you differ.
- The ground, in nobodyallegedly/MOR at the commits Dubsar's PINS.md names: Money draft 15 (docs/money-redraft/ at d0f77ae1; check the MIR's SHA-256 against PINS.md), Agreements draft 26 (6b058a9a; check its SHA-256), the header draft 1 (96bd525e); Money draft 14 (spec/MIR-money-draft-14.md on main), rules 6, 17 and 29 and the clock declaration, which draft 15's companion (section 2) sends to the custody cMIP; Identity draft 16 rules 28, 33 and 34 on main; the MOR lead's answers (MOR PR 513, docs/lead/notes/2026-11-30-answers-mo1.md), which keep the payer's good faith in the core; MOR's docs/lead/principles.md and docs/lead/what-stands-now.md at the latest main, cited by commit.
- docs/dubs/common.md, docs/dubs/cmip-form.md and docs/dubs/dubpay.md on Dubsar main.

THE TASK
1. Rerun the checker on a fresh copy, then change one expected answer and one named rule yourself and show each fails (pass the changed copy's path as the checker's argument). COUNTED.
2. Read each rule C1 to C13 against Money draft 15 (rules 1, 2, 5, 7, 11 to 15), draft 14's rules 6, 17 and 29, and the MOR lead's answer that "a receipt to the entry the receiver's chain showed at payment counts": does it say anything they do not allow, take away the payer's good faith, or leave out anything they require? Read its answer where it cannot tell (C10: shown, never "did not stand"). Each finding TRACED to both texts.
3. Read every vector against the text: does each case's expected answer follow from the rules it names, and only from them? Work at least five by hand. Name any case that would pass with a wrong rule.
4. Check the thirteen parts are all there, the warning first, the task stated, part 8 naming the guarantees Money draft 15 keeps beneath it (among them rule 8, an invoice binds nobody; rule 15, Money does no sums; rule 12, a receipt carries nothing more of the payer), and every stand-in in its own labelled file, none folded in.
5. Read the friction (part 13): is each item real, and is any missing?
6. Then read report.md and say where your reading differs from the session's.

Write findings.md (each finding: what, where, which rule of which text, severity: breaks, misleads, or wording; and what would fix it) and a short report.md (under 800 words): what you read at which commits; the checker's result and your flip; your findings' count by severity; where you differ from the session's report; questions for the MOR lead in one batch (none for Nobody, allegedly, unless MOR's docs/lead/principles.md cannot answer it, naming the line it fails on). You change nothing in the text: DubPay answers your findings in writing.

RULES
- No code; no change to the text, the vectors or the checker; no change to any core text.
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Licence: CC BY 4.0 for what you write.

HAND-BACK
- Push to nobodyallegedly/Dubsar, on a new branch cut from the current main (fetch it first): claude/dubpay-w5-c-check. Commit only your files, under reports/dubpay/wave-5/C-check/ (findings.md, report.md).
- Open a draft pull request into main titled "DubPay W5-C-check: a stranger's read of the custody cMIP", and name the branch, the commit and the pull request in your reply. Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file paths and the pull request link. Do not paste the report. Not pushed is not delivered.
```

---

## D-check: a stranger's read of the conversion cMIP

Environment: a Code session in the cloud, on the repository nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach.
Model: Opus.

```
DubPay session W5-D-check: a stranger's read of the conversion cMIP, draft 1, before it is called final.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".

Who asks: DubPay, the Money window of the Dubsar Suite. You have seen none of the reasoning behind this text; that is why you read it. docs/dubs/common.md, "Final": "A Dub's text is final only after a session that has not seen the Dub's reasoning has read it against its vectors and the acts, and every disagreement is answered in writing."

WHAT YOU READ
- The text: nobodyallegedly/Dubsar, branch claude/dubpay-w5-d-conversion at 4dc6f97: reports/dubpay/wave-5/D/conversion-cmip.md, vectors.json, stand-ins/, and tools/dubpay/wave-5/conversion/check.mjs. Do not read report.md until you have written your own findings; then read it and say where you differ.
- The ground, in nobodyallegedly/MOR at the commits Dubsar's PINS.md names: Money draft 15 (docs/money-redraft/ at d0f77ae1; check the MIR's SHA-256 against PINS.md), Agreements draft 26 (6b058a9a; check its SHA-256), the header draft 1 (96bd525e); Money draft 14 (spec/MIR-money-draft-14.md on main), rules 24 to 28, receipt fields 6 and 7 and claim field 10, which draft 15's companion (section 2) sends to the conversion cMIP; MOR's docs/lead/principles.md and docs/lead/what-stands-now.md at the latest main, cited by commit.
- docs/dubs/common.md, docs/dubs/cmip-form.md and docs/dubs/dubpay.md on Dubsar main.

THE TASK
1. Rerun the checker on a fresh copy, then change one expected answer and one named rule yourself and show each fails (pass the changed copy's path as the checker's argument). COUNTED.
2. Read each rule C1 to C12 against Money draft 15 (task 7's row, rules 5, 9, 11 to 15, the rail Module's definition) and draft 14's rules 24 to 28: does it say anything they do not allow, or leave out anything they require? Work two conversions by hand, both roundings included. Check its socket: the text names the service's Terms (K1's body socket) "under the payment-side exception"; Money draft 15's rule 6 ends that exception for cMIPs named in K1's parameters: is this cMIP in K1's socket or in its parameters, and is the label right? Each finding TRACED to both texts.
3. Read every vector against the text: does each case's expected answer follow from the rules it names, and only from them? Work at least five by hand. Name any case that would pass with a wrong rule.
4. Check the thirteen parts are all there, the warning first, the task stated, part 8 naming the guarantees Money draft 15 keeps beneath it (among them rule 8, an invoice binds nobody; rule 15, Money does no sums; rule 12, a receipt carries nothing more of the payer), and every stand-in in its own labelled file, none folded in.
5. Read the friction (part 13): is each item real, and is any missing?
6. Then read report.md and say where your reading differs from the session's.

Write findings.md (each finding: what, where, which rule of which text, severity: breaks, misleads, or wording; and what would fix it) and a short report.md (under 800 words): what you read at which commits; the checker's result and your flip; your findings' count by severity; where you differ from the session's report; questions for the MOR lead in one batch (none for Nobody, allegedly, unless MOR's docs/lead/principles.md cannot answer it, naming the line it fails on). You change nothing in the text: DubPay answers your findings in writing.

RULES
- No code; no change to the text, the vectors or the checker; no change to any core text.
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Licence: CC BY 4.0 for what you write.

HAND-BACK
- Push to nobodyallegedly/Dubsar, on a new branch cut from the current main (fetch it first): claude/dubpay-w5-d-check. Commit only your files, under reports/dubpay/wave-5/D-check/ (findings.md, report.md).
- Open a draft pull request into main titled "DubPay W5-D-check: a stranger's read of the conversion cMIP", and name the branch, the commit and the pull request in your reply. Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file paths and the pull request link. Do not paste the report. Not pushed is not delivered.
```

---

## C2: the custody cMIP, draft 2, answering the stranger's read

Environment: a Code session in the cloud, on the repository nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach.
Model: Opus.

```
DubPay session W5-C2: the custody cMIP, draft 2, answering in writing every finding of the stranger's read.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".

Who asks: DubPay, the Money window of the Dubsar Suite. What follows "His" is quoted; everything else is DubPay's wording or a lead's, labelled so. docs/dubs/common.md, "Final": "A Dub's text is final only after a session that has not seen the Dub's reasoning has read it against its vectors and the acts, and every disagreement is answered in writing."

WHAT YOU READ
- Draft 1: nobodyallegedly/Dubsar, branch claude/dubpay-w5-c-custody at 0858a50: reports/dubpay/wave-5/C/ (custody-cmip.md, vectors.json, stand-ins/, report.md) and tools/dubpay/wave-5/custody/check.mjs.
- The stranger's read: branch claude/dubpay-w5-c-check at 06d8e9d: reports/dubpay/wave-5/C-check/findings.md and report.md: twenty-one findings (three breaks: B1 replacing a routing declaration counts as a lock change even where the new one gives the same entry, putting out an honest payment to the owner's own live pointer, against draft 14 rule 29's "no longer follows"; B2 C12 tells a payer who sees a fork to pay the vault, where rules 3 and 5 make that receipt count for nothing; B3 Identity rule 34's acknowledgement rescue, which draft 14 closed for money, dropped; eleven misleads, among them M1: "never takes away" good faith overstates what C7 does; seven wording).
- The ground, in nobodyallegedly/MOR at the commits Dubsar's PINS.md names: Money draft 15 at d0f77ae1 and Agreements draft 26 at 6b058a9a (check both SHA-256 against PINS.md); the header draft 1 at 96bd525e; Money draft 14 and Identity draft 16 on MOR main (the rules the stranger cites: draft 14 rules 6, 17, 24 to 29; Identity rules 28, 33, 34); the MOR lead's answers, MOR PR 513; MOR's docs/lead/principles.md and docs/lead/what-stands-now.md at the latest main, cited by commit. docs/dubs/common.md, docs/dubs/cmip-form.md and docs/dubs/dubpay.md on Dubsar main.

THE TASK (DubPay's wording)
1. answers.md: every finding, one by one, answered in writing: accepted (and what changed, where), accepted in part, or not accepted (and why, TRACED to the rule). Where the stranger and draft 1's report differ (the stranger's report, "Where I differ"), say which reading draft 2 takes and why. A finding that only the MOR lead can settle is named as a question for him, and the text says what it does meanwhile.
2. custody-draft-2.md, a new file beside draft 1 (draft 1 unchanged): the thirteen parts as docs/dubs/cmip-form.md has them, every accepted change made. Where good faith is narrowed (M1), say so plainly, never "never takes away".
3. vectors-draft-2.json and tools/dubpay/wave-5/custody/check-draft-2.mjs (draft 1's files unchanged): every case decides its named rule, so that the case fails if that rule is removed or changed; the cases the stranger found missing or undecided added or fixed; the checker reports, per case, which rule decided it, and fails a case whose named rule did not. Rerun; flip one expected answer and one named rule, and show both fail.
4. Part 13 adds what the stranger found that it lacked, as friction where it is friction.
5. report-draft-2.md (under 800 words): what changed and why; the checker's result and your two flips (COUNTED, with the command); what you did not accept and why; questions for the MOR lead in one batch, merging the session's and the stranger's questions where they overlap (none for Nobody, allegedly, unless MOR's docs/lead/principles.md cannot answer it, naming the line it fails on).

HOW IT WILL BE CHECKED: DubPay reruns the new checker and flips answers and rules; the stranger's findings are read against answers.md one by one.

RULES
- Change nothing in draft 1's files or in the stranger's; no change to any core text; no app.
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Licences: texts CC BY 4.0; the checker MIT or Apache 2.0.

HAND-BACK
- Push to the same branch, claude/dubpay-w5-c-custody, on top of 0858a50 (fetch it first): answers.md, custody-draft-2.md, report-draft-2.md, vectors-draft-2.json and any new stand-in under reports/dubpay/wave-5/C/; check-draft-2.mjs under tools/dubpay/wave-5/custody/. Open a draft pull request into main for the branch if none is open, titled "DubPay W5-C: the custody cMIP", or comment on the open one naming the new commit.
- Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file paths and the pull request link. Do not paste the report. Not pushed is not delivered.
```


---

## D2: the conversion cMIP, draft 2, answering the stranger's read

Environment: a Code session in the cloud, on the repository nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach.
Model: Opus.

```
DubPay session W5-D2: the conversion cMIP, draft 2, answering in writing every finding of the stranger's read.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".

Who asks: DubPay, the Money window of the Dubsar Suite. What follows "His" is quoted; everything else is DubPay's wording or a lead's, labelled so. docs/dubs/common.md, "Final": "A Dub's text is final only after a session that has not seen the Dub's reasoning has read it against its vectors and the acts, and every disagreement is answered in writing."

WHAT YOU READ
- Draft 1: nobodyallegedly/Dubsar, branch claude/dubpay-w5-d-conversion at 4dc6f97: reports/dubpay/wave-5/D/ (conversion-cmip.md, vectors.json, stand-ins/, report.md) and tools/dubpay/wave-5/conversion/check.mjs.
- The stranger's read: branch claude/dubpay-w5-d-check at a35f6b4: reports/dubpay/wave-5/D-check/findings.md and report.md: fifteen findings (one break: two orders naming one onward invoice are both "forwarded" on one receipt, and an invoice paid by anyone counts, dropping draft 14 rule 24's "paid by the previous hop's payee", which the text says it carries; nine misleads, among them the socket's label (this cMIP is K1's socket's own cMIP, not one in K1's parameters, so exception (b) is not its ground), K1's own question unanswered, and the checker accepting any rule a mutant of which moves the answer; five wording).
- The ground, in nobodyallegedly/MOR at the commits Dubsar's PINS.md names: Money draft 15 at d0f77ae1 and Agreements draft 26 at 6b058a9a (check both SHA-256 against PINS.md); the header draft 1 at 96bd525e; Money draft 14 and Identity draft 16 on MOR main (the rules the stranger cites: draft 14 rules 6, 17, 24 to 29; Identity rules 28, 33, 34); the MOR lead's answers, MOR PR 513; MOR's docs/lead/principles.md and docs/lead/what-stands-now.md at the latest main, cited by commit. docs/dubs/common.md, docs/dubs/cmip-form.md and docs/dubs/dubpay.md on Dubsar main.

THE TASK (DubPay's wording)
1. answers.md: every finding, one by one, answered in writing: accepted (and what changed, where), accepted in part, or not accepted (and why, TRACED to the rule). Where the stranger and draft 1's report differ (the stranger's report, "Where I differ"), say which reading draft 2 takes and why. A finding that only the MOR lead can settle is named as a question for him, and the text says what it does meanwhile.
2. conversion-draft-2.md, a new file beside draft 1 (draft 1 unchanged): the thirteen parts as docs/dubs/cmip-form.md has them, every accepted change made. On the socket: name it as the stranger reads it, with task 7's own socket a question for the MOR lead; drop "under the payment-side exception".
3. vectors-draft-2.json and tools/dubpay/wave-5/conversion/check-draft-2.mjs (draft 1's files unchanged): every case decides its named rule, so that the case fails if that rule is removed or changed; the cases the stranger found missing or undecided added or fixed; the checker reports, per case, which rule decided it, and fails a case whose named rule did not. Rerun; flip one expected answer and one named rule, and show both fail.
4. Part 13 adds what the stranger found that it lacked, as friction where it is friction. Make the checker strict: a case matches only where its named rule is the one rule whose mutant moves its answer, or the text says why two rules decide it together.
5. report-draft-2.md (under 800 words): what changed and why; the checker's result and your two flips (COUNTED, with the command); what you did not accept and why; questions for the MOR lead in one batch, merging the session's and the stranger's questions where they overlap (none for Nobody, allegedly, unless MOR's docs/lead/principles.md cannot answer it, naming the line it fails on).

HOW IT WILL BE CHECKED: DubPay reruns the new checker and flips answers and rules; the stranger's findings are read against answers.md one by one.

RULES
- Change nothing in draft 1's files or in the stranger's; no change to any core text; no app.
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Licences: texts CC BY 4.0; the checker MIT or Apache 2.0.

HAND-BACK
- Push to the same branch, claude/dubpay-w5-d-conversion, on top of 4dc6f97 (fetch it first): answers.md, conversion-draft-2.md, report-draft-2.md, vectors-draft-2.json and any new stand-in under reports/dubpay/wave-5/D/; check-draft-2.mjs under tools/dubpay/wave-5/conversion/. Open a draft pull request into main for the branch if none is open, titled "DubPay W5-D: the conversion cMIP", or comment on the open one naming the new commit.
- Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file paths and the pull request link. Do not paste the report. Not pushed is not delivered.
```

