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
