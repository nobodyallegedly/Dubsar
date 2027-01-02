# DubPay, wave 6: prompts

*DubPay's working file, 2 December 2026. The plan and the specs: `plan.md` beside this file. Both sessions run now, side by side, on both pins (PINS.md at Dubsar main 3a924d7). Prompts are shared only when ready to run.*

| Session | What | Runs | Model | Status |
|---|---|---|---|---|
| A | The split cMIP, draft 4 | cloud | Fable 5.1 | ready |
| B | Refund after a contest, draft 2 | cloud | Fable 5.1 | ready |
| A-read, B-read | One stranger's read each, fresh | cloud | Fable 5.1 | after A and B |
| C | Payouts to a party that is an agreement (the band and the venue) | cloud | to set | after DubLaw's band and venue drafts |

---

## A: the split cMIP, draft 4

Environment: a Code session in the cloud, on the repository nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach.
Model: Fable 5.1 (a text extending an existing cMIP, as common.md's "Which model" has it).

```
DubPay session W6-A: the split cMIP, draft 4: the obligations part, `for` alone, and the power for a payee agreement.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".
His line on endings, as MOR's ledger has it ("Obligations end, agreements dissolve"; read the entry whole): "where di i say it could? obligations are either met or not met, if openobligations are not met, agreement cannot be disolved."

Who asks: DubPay, the Money window of the Dubsar Suite. What follows "His" is quoted; everything else is DubPay's wording, or a lead's or another Dub's, labelled so.

THE GROUND (check each SHA-256 against Dubsar's PINS.md, main 3a924d7 or later, and name it in your report)
- In nobodyallegedly/MOR: Agreements draft 26 at bbcdb0a0 (docs/agreements-from-scratch/draft-26.md, SHA-256 8f542923…; its companion at the same commit, "For the Dubsar Suite (P18, 2 December)" and scenarios 8.41 to 8.45); Money draft 15, third pass, at 31cdcbf0 (docs/money-redraft/MIR-money-draft-15.md, SHA-256 36779977…); the header and the freeze test suite as PINS.md names them; MOR's docs/lead/principles.md, docs/lead/what-stands-now.md and docs/lead/notes/2026-12-02-answers-dubsar-two-reports.md at the latest main, cited by commit.
- In nobodyallegedly/Dubsar, main: PINS.md, docs/dubs/common.md, docs/dubs/cmip-form.md (the thirteen parts: follow it), docs/dubs/dubpay.md, README.md (licences).
- `under` is gone from both drafts: an act made for an agreement carries `for`, the root, alone. No act is made for a person. Never "credit" or "debt"; the Money act is a receipt.

WHAT YOU READ
- The spec, which you execute and do not improvise on: nobodyallegedly/Dubsar, branch claude/dubpay-w6-plan at d8d9a97, reports/dubpay/wave-6/plan.md: "Session A: the split cMIP, draft 4. The spec" (rules O1 to O6, the sentence after a dissolution, `for` alone), and its three later sections ("The MOR lead's answers…", "Money draft 15, third pass, pinned", "Agreements pinned"), which say how each pass bears on draft 4. Where the spec and a pinned text disagree, the pinned text wins, and you say so as friction.
- Draft 3, on Dubsar main: reports/dubpay/wave-5/B/ (split-draft-3.md, vectors-draft-3.json, stand-ins/, answers.md, report-draft-3.md) and tools/dubpay/wave-5/split/check-draft-3.mjs. DubPay's list of its `under` uses, as your checklist for the reread: branch claude/dubpay-under-list, reports/dubpay/notes/under-uses.md.
- DubLaw's seam on the parts of a body: Dubsar PR 50, reports/dublaw/wave-5/seams.md, sections E and G: each Dub writes its part of a K1 body as a part, with its own rule ids and vectors; which parts one body carries stays a stand-in (Development's). Draft 4 says so and does not claim the whole socket.

THE TASK (DubPay's wording)
1. split-draft-4.md, a new file beside draft 3 (drafts 1 to 3 unchanged): draft 3 word for word, except: S18 replaced by O1 to O6 as the spec gives them; the sentence after a dissolution; every `under` gone and every act made for an agreement on `for` alone; S12 and the cases that rested on F3 rewritten to the power whose sort names Money's invoice (draft 26 §4.2, 5.6.1(b), 5.8.2, K3), as the spec's "Agreements pinned" section says; part 3 saying this text is one part of a K1 body. A short "What changed from draft 3" at the top, rule by rule.
2. O5 (lapse): weigh whether it can be made exact on the Terms' clock with whole numbers and no chain. If it can, write it with a worked example. If it cannot, leave it out and say why, as a finding.
3. Part 13: F1, F2 and F3 marked answered, each with the text that answers it; F18 (a role line after the ending) reread against 5.5.3 and 5.10.6; any new friction, each with the rule's number and your lean, marked INFERRED.
4. vectors-draft-4.json and tools/dubpay/wave-5/split/check-draft-4.mjs (earlier files unchanged): draft 3's 105 cases keep their answers except those that named S18, F3 or `under`, each change listed; the new cases the spec names, at least. The checker runs every case again with each rule removed or changed, and a case matches only where its answer is expected and its named rule decided it. Rerun; flip one expected answer and one named rule, and show both fail.
5. report-draft-4.md (under 1,000 words): what changed and why, at which pins; the cases' count, the mutants and the checker's result (COUNTED, with the command); O5 in or out; the friction; questions for the MOR lead in one batch (none for Nobody, allegedly, unless MOR's docs/lead/principles.md cannot answer it, naming the line it fails on).

HOW IT WILL BE CHECKED: DubPay reruns the checker and its mutants, flips an answer and a rule, works two divisions and one lapse by hand, and reads O1 to O6 against 5.5.3 word for word; then one stranger's read, fresh.

RULES
- No code but the checker; no app; no change to any core text, nor to any earlier draft's files.
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Act ids in prose: first eight characters and an ellipsis.
- Licences (README.md): texts CC BY 4.0; the checker MIT or Apache 2.0.

HAND-BACK
- Push to nobodyallegedly/Dubsar, on a new branch cut from the current main (fetch it first): claude/dubpay-w6-a-split-draft-4. Commit only your files: split-draft-4.md, vectors-draft-4.json, report-draft-4.md and any new or changed stand-in under reports/dubpay/wave-5/B/; check-draft-4.mjs under tools/dubpay/wave-5/split/.
- Open a draft pull request into main titled "DubPay W6-A: the split cMIP, draft 4", and name the branch, the commit and the pull request in your reply. Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file paths and the pull request link. Do not paste the report. Not pushed is not delivered.
```

---

## B: refund after a contest, draft 2

Environment: a Code session in the cloud, on the repository nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach.
Model: Fable 5.1 (a text extending an existing cMIP, as common.md's "Which model" has it).

```
DubPay session W6-B: refund after a contest, draft 2: on Money draft 15, DubLaw's contest kinds and the ending rule.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".
His line on endings, as MOR's ledger has it ("Obligations end, agreements dissolve"; read the entry whole): "where di i say it could? obligations are either met or not met, if openobligations are not met, agreement cannot be disolved."

Who asks: DubPay, the Money window of the Dubsar Suite. What follows "His" is quoted; everything else is DubPay's wording, or a lead's or another Dub's, labelled so.

THE GROUND (check each SHA-256 against Dubsar's PINS.md, main 3a924d7 or later, and name it in your report)
- In nobodyallegedly/MOR: Agreements draft 26 at bbcdb0a0 (docs/agreements-from-scratch/draft-26.md, SHA-256 8f542923…; its companion at the same commit, "For the Dubsar Suite (P18, 2 December)" and scenarios 8.41 to 8.45); Money draft 15, third pass, at 31cdcbf0 (docs/money-redraft/MIR-money-draft-15.md, SHA-256 36779977…); the header and the freeze test suite as PINS.md names them; MOR's docs/lead/principles.md, docs/lead/what-stands-now.md and docs/lead/notes/2026-12-02-answers-dubsar-two-reports.md at the latest main, cited by commit.
- In nobodyallegedly/Dubsar, main: PINS.md, docs/dubs/common.md, docs/dubs/cmip-form.md (the thirteen parts: follow it), docs/dubs/dubpay.md, README.md (licences).
- `under` is gone from both drafts: an act made for an agreement carries `for`, the root, alone. No act is made for a person. Never "credit" or "debt"; the Money act is a receipt.

WHAT YOU READ
- The spec, which you execute and do not improvise on: nobodyallegedly/Dubsar, branch claude/dubpay-w6-plan at d8d9a97, reports/dubpay/wave-6/plan.md: "Session B: refund after a contest, draft 2. The spec" (items 1 to 8, the vectors), and its three later sections on how each pass bears on it. DubPay's seam answers beside it: reports/dubpay/wave-6/seam-dublaw.md (B5 to B7). Where the spec and a pinned text disagree, the pinned text wins, and you say so as friction.
- Draft 1, on Dubsar main: reports/dubpay/wave-4/C/refund-after-contest/ (refund-after-contest-draft-1.md, RC-1 to RC-13; stand-ins/; vectors/) and tools/dubpay/wave-4/refund-after-contest/check.mjs.
- DubLaw's contest kinds, as built: branch claude/dublaw-w5-c-contests-2jm5zy at d15e688: reports/dublaw/wave-5/C/ (buyers-contest-draft-1.md, BC-1 to BC-10; bakers-contest-draft-1.md, KC-1 to KC-9; stand-ins/obligation-part.md). DubLaw's judge, draft 1, on main: reports/dublaw/wave-4/I/judge-draft-1.md (J-1 to J-11); its next draft is not yet written: cite draft 1, and say where the refund waits for the next. DubLaw's seams: Dubsar PR 50, reports/dublaw/wave-5/seams.md, sections E, F and G (the two wordings agreed: inputs named, never found; the waiver as the Terms' own condition).
- The routing cMIP, on main (reports/dubpay/wave-5/A/routing-draft-2.md): any bound on a payment to a refund route is its, cited, never restated.

THE TASK (DubPay's wording)
1. refund-after-contest-draft-2.md, a new file beside draft 1 (draft 1 unchanged), in the thirteen parts of docs/dubs/cmip-form.md: draft 1's shape kept (a K3 power whose Statements are the holder's releases), with the spec's items 1 to 8 made, each new or changed rule numbered on from RC-13 or marked as replacing the rule it replaces. A short "What changed from draft 1" at the top, rule by rule.
2. The obligation part (the spec's item 6) in its own stand-in file under stand-ins/, labelled as a part of the body's K1 cMIP waiting for Development's parts, beside and citing DubLaw's obligation-part.md; DubPay's table from seam-dublaw.md B7 word for word.
3. Friction, said plainly, never worked around: under the spec's 2a, the contest's signer may waive money that another paid; what a payer who is not the contest's signer can and cannot do; where the rail Module's answer does not yet state the entry a payment reached (Money rule 9, coming); what waits for DubLaw's next judge draft and its contests' draft 2 (the window from the assent's anchoring).
4. vectors-draft-2.json and tools/dubpay/wave-4/refund-after-contest/check-draft-2.mjs (draft 1's files unchanged): draft 1's 47 cases keep their answers except where the spec's items change them, each change listed; the new cases the spec names, at least. The checker runs every case again with each rule removed or changed, and a case matches only where its answer is expected and its named rule decided it. Rerun; flip one expected answer and one named rule, and show both fail.
5. report-draft-2.md (under 1,000 words): what changed and why, at which pins; the cases' count, the mutants and the checker's result (COUNTED, with the command); each freeze-suite step that names a refund or a contest's money, pass or fail; the friction; questions for the MOR lead in one batch (none for Nobody, allegedly, unless MOR's docs/lead/principles.md cannot answer it, naming the line it fails on).

HOW IT WILL BE CHECKED: DubPay reruns the checker and its mutants, flips an answer and a rule, reads every rule against Money draft 15 and 5.5.3, and DubLaw's rule ids against d15e688; then one stranger's read, fresh.

RULES
- No code but the checker; no app; no change to any core text, nor to any earlier draft's files.
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Act ids in prose: first eight characters and an ellipsis.
- Licences (README.md): texts CC BY 4.0; the checker MIT or Apache 2.0.

HAND-BACK
- Push to nobodyallegedly/Dubsar, on a new branch cut from the current main (fetch it first): claude/dubpay-w6-b-refund-draft-2. Commit only your files: refund-after-contest-draft-2.md, vectors-draft-2.json, report-draft-2.md and the stand-in under reports/dubpay/wave-4/C/refund-after-contest/; check-draft-2.mjs under tools/dubpay/wave-4/refund-after-contest/.
- Open a draft pull request into main titled "DubPay W6-B: refund after a contest, draft 2", and name the branch, the commit and the pull request in your reply. Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file paths and the pull request link. Do not paste the report. Not pushed is not delivered.
```


## W6-A-read: a stranger's read of the split cMIP, draft 4 (added 2 December, after DubPay's check of a48d7a9; one word mended at 630632d)

Environment: a Code session in the cloud, on nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach; started fresh.
Model: Fable 5.1 (a stranger's read).

```
DubPay session W6-A-read: a stranger's read of the split cMIP, draft 4.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".
His line on endings, as MOR's ledger has it ("Obligations end, agreements dissolve"; read the entry whole): "where di i say it could? obligations are either met or not met, if openobligations are not met, agreement cannot be disolved."

Who asks: DubPay, the Money window of the Dubsar Suite. What follows "His" is quoted; everything else is DubPay's wording.

YOU ARE A STRANGER. You have not seen this text being written and you owe it nothing. You are an implementer who must build a verifier from it, with only the text, its stand-in files and the two core drafts it is built on. Your job is to find where it fails, not to confirm that it works.

WHAT YOU READ, AND NOTHING ELSE
- In nobodyallegedly/Dubsar, branch claude/dubpay-w6-a-split-draft-4 at 630632d: reports/dubpay/wave-5/B/split-draft-4.md, the files it names under reports/dubpay/wave-5/B/stand-ins/, and reports/dubpay/wave-5/B/vectors-draft-4.json. Do not read the session's report, the spec, the checker's source, the earlier drafts or any earlier read, before you have written your findings; you may run the checker.
- In nobodyallegedly/MOR: Agreements draft 26 at bbcdb0a0 (docs/agreements-from-scratch/draft-26.md) and Money draft 15, third pass, at 31cdcbf0 (docs/money-redraft/MIR-money-draft-15.md). Check each SHA-256 against Dubsar's PINS.md on main and say so.
- Dubsar main: docs/dubs/common.md and docs/dubs/cmip-form.md (the thirteen parts).

THE TASK (DubPay's wording)
1. Read the text cold, once, and write down each place where you had to guess: a word used before it is defined, a rule that needs another rule you were not pointed to, a field whose value you could not fill.
2. Read O1 to O6 against draft 26's 5.5.3, word for word. Say, for each, whether a verifier that follows the rule gives 5.5.3 the answer it asks of K1 ("for each obligation, met or not met, with its ground"), and name any state of a line or of a receipt for which the text gives no answer, or two.
3. Read S3 and S12 against draft 26's §4.2, 5.1.2, 5.6.1, 5.6.4 and 5.8.2, and every use of the receipt, the invoice and the invoice end against Money draft 15's rules 4, 7 to 16. Name each sentence that the pinned text does not carry.
4. Work by hand, from the text alone, without the checker: three divisions (one with a remainder to place, one with a line held below `hold_below`, one where a later split asks for more than is left), one release (O4) and one case of your own making that you think the text gets wrong. Then compare with the vectors; where a case is missing, say which.
5. Try to break it: build three situations, in words, where two honest verifiers holding the same acts would answer differently, or where someone is owed and the text answers met. For each, say whether the text refuses it and by which rule.
6. Run the checker (node tools/dubpay/wave-5/split/check-draft-4.mjs) and report its result as COUNTED. Flip one expected answer and one named rule of your own choosing in a scratch copy of the vectors (never in the repository's file) and say whether each fails.
7. Is it final, by docs/dubs/common.md's "Final"? Answer yes or no, with the findings that stand in the way, each marked blocking or not, most serious first.

WHAT YOU WRITE
- reports/dubpay/wave-5/B/read-draft-4.md, under 1,200 words: the findings, each with the rule's number, the sentence quoted, what is wrong, and what would mend it (your lean, marked INFERRED); the hand-worked cases; the checker's count; the yes or no. No praise, no summary of the text.
- Change no other file. Do not mend the text.

RULES
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Licence (README.md): texts CC BY 4.0.

HAND-BACK
- Push to nobodyallegedly/Dubsar, on a new branch cut from claude/dubpay-w6-a-split-draft-4 at 630632d: claude/dubpay-w6-a-read. Commit only read-draft-4.md.
- Open a draft pull request into claude/dubpay-w6-a-split-draft-4 titled "DubPay W6-A-read: a stranger's read of the split cMIP, draft 4", and name the branch, the commit and the pull request in your reply. Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file path and the pull request link. Do not paste the read. Not pushed is not delivered.
```


## W6-B-read: a stranger's read of refund after a contest, draft 2 (added 2 December, after DubPay's check of c0c64bc and its reread against DubLaw's C2 and J2, at 150f90c)

Environment: a Code session in the cloud, on nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach; started fresh.
Model: Fable 5.1 (a stranger's read).

```
DubPay session W6-B-read: a stranger's read of refund after a contest, draft 2.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".
His line on endings, as MOR's ledger has it ("Obligations end, agreements dissolve"; read the entry whole): "where di i say it could? obligations are either met or not met, if openobligations are not met, agreement cannot be disolved."

Who asks: DubPay, the Money window of the Dubsar Suite. What follows "His" is quoted; everything else is DubPay's wording.

YOU ARE A STRANGER. You have not seen this text being written and you owe it nothing. You are an implementer who must build a verifier from it, with only the text, its stand-in files, the texts it reads and the two core drafts it is built on. Your job is to find where it fails, not to confirm that it works.

WHAT YOU READ, AND NOTHING ELSE
- In nobodyallegedly/Dubsar, branch claude/dubpay-w6-b-refund-draft-2-1s6yns at 150f90c: reports/dubpay/wave-4/C/refund-after-contest/refund-after-contest-draft-2.md, the files it names under stand-ins/ there, and vectors-draft-2.json beside it. Do not read the session's report, the spec, the checker's source, draft 1 or any earlier read, before you have written your findings; you may run the checker.
- What it reads of DubLaw's, as built: the two contest kinds, branch claude/dublaw-w5-c2-contests-h7ejg0 at f942163 (reports/dublaw/wave-5/C2/buyers-contest-draft-2.md, bakers-contest-draft-2.md); the judge, branch claude/dublaw-w5-j2-judge at 11429d2 (reports/dublaw/wave-5/J2/judge-draft-2.md). The routing cMIP on main (reports/dubpay/wave-5/A/routing-draft-2.md), for its R10 only.
- In nobodyallegedly/MOR: Agreements draft 26 at bbcdb0a0 (docs/agreements-from-scratch/draft-26.md) and Money draft 15, third pass, at 31cdcbf0 (docs/money-redraft/MIR-money-draft-15.md). Check each SHA-256 against Dubsar's PINS.md on main and say so.
- Dubsar main: docs/dubs/common.md and docs/dubs/cmip-form.md (the thirteen parts).

THE TASK (DubPay's wording)
1. Read the text cold, once, and write down each place where you had to guess: a word used before it is defined, a rule that needs another rule you were not pointed to, a field whose value you could not fill.
2. Follow the money, in words, for four people: a buyer who paid and brought in her own receipt with a refund route; a buyer whose payee brought in the receipt; someone who paid an invoice that serves another's assent; a baker. For each, say from the text alone who is owed, how much, by whom, what shows it paid, and who may let it go. Name every point where the text gives no answer, or two.
3. Read every rule that names the receipt, the invoice, the invoice end or the refund route against Money draft 15's rules 4, 7 to 16, and RC-18 with its stand-in against draft 26's 5.5.3, 5.6.4, 5.10.6 and 5.14.1, word for word. Name each sentence the pinned text does not carry.
4. Read every DubLaw rule id the text names (BC, KC, J) against DubLaw's two texts at the commits above. Name each that says something other than what this text takes from it.
5. Try to break it: build four situations, in words, where the holder keeps money that is owed back and the text answers met or shown paid; where one refund is counted twice or one receipt serves two contests; where two honest verifiers holding the same acts answer differently; where a waiver gives away money that is not its signer's. For each, say whether the text refuses it and by which rule.
6. Run the checker (node tools/dubpay/wave-4/refund-after-contest/check-draft-2.mjs) and report its result as COUNTED. Flip one expected answer and one named rule of your own choosing in a scratch copy of the vectors (never in the repository's file) and say whether each fails. Name three cases you looked for and did not find.
7. Is it final, by docs/dubs/common.md's "Final"? Answer yes or no, with the findings that stand in the way, each marked blocking or not, most serious first.

WHAT YOU WRITE
- reports/dubpay/wave-4/C/refund-after-contest/read-draft-2.md, under 1,200 words: the findings, each with the rule's number, the sentence quoted, what is wrong, and what would mend it (your lean, marked INFERRED); the four people; the checker's count; the yes or no. No praise, no summary of the text.
- Change no other file. Do not mend the text.

RULES
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Licence (README.md): texts CC BY 4.0.

HAND-BACK
- Push to nobodyallegedly/Dubsar, on a new branch cut from claude/dubpay-w6-b-refund-draft-2-1s6yns at 150f90c: claude/dubpay-w6-b-read. Commit only read-draft-2.md.
- Open a draft pull request into claude/dubpay-w6-b-refund-draft-2-1s6yns titled "DubPay W6-B-read: a stranger's read of refund after a contest, draft 2", and name the branch, the commit and the pull request in your reply. Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file path and the pull request link. Do not paste the read. Not pushed is not delivered.
```


## W6-C: payouts to a party that is an agreement, draft 2 (added 2 December; the spec at b7e9fd9)

Environment: a Code session in the cloud, on nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach.
Model: Fable 5.1 (a text extending an existing cMIP).

```
DubPay session W6-C: payouts to a party that is an agreement, draft 2: the band is paid as the band, and the deal stays open while it is owed.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".
His line on endings, as MOR's ledger has it ("Obligations end, agreements dissolve"; read the entry whole): "where di i say it could? obligations are either met or not met, if openobligations are not met, agreement cannot be disolved."

Who asks: DubPay, the Money window of the Dubsar Suite. What follows "His" is quoted; everything else is DubPay's wording, or a lead's or another Dub's, labelled so.

THE GROUND (check each SHA-256 against Dubsar's PINS.md on main, and name it in your report)
- In nobodyallegedly/MOR: Agreements draft 26 at bbcdb0a0 (docs/agreements-from-scratch/draft-26.md, SHA-256 8f542923…; its companion at the same commit, "For the Dubsar Suite (P18, 2 December)" and scenarios 8.41 to 8.45, 8.42 above all); Money draft 15, third pass, at 31cdcbf0 (docs/money-redraft/MIR-money-draft-15.md, SHA-256 36779977…); the header and the freeze test suite as PINS.md names them; MOR's docs/lead/principles.md, docs/lead/what-stands-now.md and docs/lead/notes/2026-12-02-answers-dubsar-two-reports.md at the latest main, cited by commit.
- In nobodyallegedly/Dubsar, main: PINS.md, docs/dubs/common.md, docs/dubs/cmip-form.md (the thirteen parts: follow it), docs/dubs/dubpay.md, README.md (licences).
- `under` is gone from both drafts: an act made for an agreement carries `for`, the root, alone. No act is made for a person. Never "credit" or "debt"; the Money act is a receipt.

WHAT YOU READ
- The spec, which you execute and do not improvise on: nobodyallegedly/Dubsar, branch claude/dubpay-w6-plan at b7e9fd9, reports/dubpay/wave-6/plan.md: "Session C: payouts to a party that is an agreement, draft 2 (wave four's D). The spec" (items 1 to 7, the vectors, the friction), and the plan's three later sections on how each pass bears on it. Where the spec and a pinned text disagree, the pinned text wins, and you say so as friction. Where the spec is silent, stop at that point, say so, and do not fill it.
- Draft 1, on Dubsar main: reports/dubpay/wave-4/D/party-agreement-payouts/ (party-agreement-payouts-draft-1.md, PA-R1 to PA-R14; stand-ins/; vectors/) and tools/dubpay/wave-4/party-agreement-payouts/.
- The split cMIP, draft 4: branch claude/dubpay-w6-a-split-draft-4 at 630632d, reports/dubpay/wave-5/B/split-draft-4.md: S3 and S12 (an invoice and a pointer made for an agreement), cited, never restated; its F26.
- DubLaw's band and venue, as built: branch claude/dublaw-w5-bv-band-venue-puz41q at 3f7d82c, reports/dublaw/wave-5/BV/ (engagement-draft-1.md, EG-1 to EG-6; ending-not-while-engaged-draft-1.md, NE-1 to NE-6; band-and-venue-we-offer.md; stand-ins/dissolved-answer.md, completion-with-engagement.md, who-may-sign.md; the walked vectors W-01 to W-05). Its draft 2 is coming and keeps these numbers; DubLaw's answers for it: branch claude/dublaw-w5-endings at a2b0bbb, reports/dublaw/wave-5/on-C2-J2-BV.md. DubLaw's seams: reports/dublaw/wave-5/seams.md on that branch, sections C, E and G.

THE TASK (DubPay's wording)
1. party-agreement-payouts-draft-2.md, a new file beside draft 1 (draft 1 unchanged), in the thirteen parts of docs/dubs/cmip-form.md: the spec's items 1 to 7 made, each new or changed rule numbered on from PA-R14 or marked as replacing the rule it replaces. A short "What changed from draft 1" at the top, rule by rule. Part 3 says this text is one part of V's K1 body.
2. Stand-ins, each in a file of its own under stand-ins/, labelled with the rule it waits for: the parts of a K1 body (Development's); DubLaw's dissolved answer and completion, cited where they are and not copied; anything else the pinned texts do not yet give.
3. Friction, said plainly, never worked around: the spec's list, at least; each with the rule's number and your lean, marked INFERRED.
4. vectors-draft-2.json and tools/dubpay/wave-4/party-agreement-payouts/check-draft-2.mjs (draft 1's files unchanged): draft 1's 44 cases keep their answers except where the spec's items change them, each change listed with its reason; the new cases the spec names, at least. The checker runs every case again with each rule removed or changed, and a case matches only where its answer is expected and its named rule decided it. Rerun; flip one expected answer and one named rule, and show both fail.
5. report-draft-2.md (under 1,000 words): what changed and why, at which pins; the cases' count, the mutants and the checker's result (COUNTED, with the command); DubLaw's W-01 to W-05 read from Money's side, agreeing or not; each freeze-suite step that names a payment to an agreement, pass or fail; the friction; questions for the MOR lead in one batch (none for Nobody, allegedly, unless MOR's docs/lead/principles.md cannot answer it, naming the line it fails on). DubLaw's question on K4 ("may K4 ask whether another agreement is dissolved") is cited, never asked again.

HOW IT WILL BE CHECKED: DubPay reruns the checker and its mutants, flips an answer and a rule, walks the band and the venue by hand from the first Terms to both dissolutions, and reads PA-R15 to PA-R18 against 5.5.3 and DubLaw's ids against 3f7d82c; then one stranger's read, fresh.

RULES
- No code but the checker; no app; no change to any core text, nor to any earlier draft's files, nor to DubLaw's.
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Act ids in prose: first eight characters and an ellipsis.
- Licences (README.md): texts CC BY 4.0; the checker MIT or Apache 2.0.

HAND-BACK
- Push to nobodyallegedly/Dubsar, on a new branch cut from the current main (fetch it first): claude/dubpay-w6-c-payouts-draft-2. Commit only your files: party-agreement-payouts-draft-2.md, vectors-draft-2.json, report-draft-2.md and any new stand-in under reports/dubpay/wave-4/D/party-agreement-payouts/; check-draft-2.mjs under tools/dubpay/wave-4/party-agreement-payouts/.
- Open a draft pull request into main titled "DubPay W6-C: payouts to a party that is an agreement, draft 2", and name the branch, the commit and the pull request in your reply. Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file paths and the pull request link. Do not paste the report. Not pushed is not delivered.
```
