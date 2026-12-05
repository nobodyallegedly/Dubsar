# DubPay, wave 4, wave one: session prompts

*DubPay, 29 November 2026. For Nobody, allegedly, to launch. Nothing here is decided. Revised at 14:30, after A and H were back and after DubLaw's and DubWeb's seam answers (`_team/dublaw/wave-4/seams.md`, `_team/dubweb/wave-4/seams.md`).*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

**Done:** A (Money's stand-ins, pull request 456) and H (the header study's Money lines, pull request 465). Both read and checked by DubPay; H's script rerun on a fresh copy, byte-identical.

**Five prompts left. B, C, D and F run now, side by side. E waits for DubWeb's W4-C (the referral spot) to be pushed.**

| Session | What it is for |
|---|---|
| B | The waterfall split and the play-count split: two of v38's four Money stand-ins, in DubLaw's form. |
| C | Refund after a contest: the money half of the buyer's and the baker's contests. |
| D | Payouts to a party that is an agreement: the money half of the band and the venue. |
| F | Payment by rail and words of sale: v38's two other Money stand-ins. |
| E | The referrer's cut: the money side of DubWeb's referral spot, as a stand-in file. |

**Changed since the first plan:** every cMIP takes DubLaw's thirteen-part form and a small checker of its own vectors (tools/dubpay/wave-4/); B drops the payouts after a share moves (wave two, a seam act with DubLaw first); F is new (DubLaw proposed that DubPay write all four Money stand-ins of v38); E writes a stand-in file, not a cMIP, after DubWeb's spot.

## B

Environment: a Code session in the cloud, on the repository nobodyallegedly/MOR (it reads the branches named in the prompt and pushes its own branch only); not linked to the Mac; no project needed; no files to attach.
Model: Opus.

```
DubPay session W4-B: the waterfall split and the play-count split, the suite's two split stand-ins.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning (28 November, as docs/decisions.md records it): "This version of agreements is not to be used bare. Big warning needs to be placed on it." and "If agreements it’s always a cMIP"
His condition for this wave (29 November, 12:58, as the Dubsar Suite lead's order of 29 November quotes it): "All three is fine, keeping in mind that work continues on money, development, …."
His ask (29 November, 01:26, docs/decisions.md): "Let”s clean it, finish it and compile the scenarios and the cMIP questions for the Dubsar team, they’ll build on it and tell us the friction and the breaking."

Who asks: DubPay, the Money side of the Dubsar Suite, in wave one of the second test of Agreements (DubLaw leads the wave; DubWeb holds the header in use). What follows "His" is quoted; everything else is DubPay's wording or the Dubsar Suite lead's, labelled so.

THE LEAD'S RULES FOR THIS WAVE (the Dubsar Suite lead's order of 29 November, quoted):
- "anything resting on Money or Development is a stand-in, labelled with the rule it waits for, and kept apart in its own file so it can be swapped when the redraft lands; never fold a stand-in into a cMIP's text. Your reports say which stand-ins you used."
- "Every cMIP written in this wave states the task it plugs into, carries draft 26's warning, and is marked as built on a draft, not a frozen core."
- What we give back: "the friction and the breaking: where a cMIP cannot be built on the core as written; where two Dubs would build the same thing differently because the core is unclear; where the header misleads; every case where the core lacked something."

THE GROUND (in the repository nobodyallegedly/MOR; fetch each branch you read):
- Agreements draft 26 at the commit the scribe's P14 leaves: branch claude/draft-26-outline-vbtvu7 (pull request 292), commit 6b058a9: docs/agreements-from-scratch/draft-26.md, encoding-3.md, draft-26-companion.md and draft-26-report.md (its section "For the Dubsar Suite").
- The header, draft 1: branch claude/header-section-mics-draft-kvusge (pull request 433): docs/header/header-section-draft-1.md and its companion.
- The freeze test suite v38: branch claude/freeze-suite-v38-rewrite-n7xipv (pull request 373): spec/03-MOR-freeze-test-suite-v38.md, its section "Stand-ins".
- On main: docs/lead/handover/2026-11-29-mor-to-dubsar.md; docs/lead/notes/2026-11-28-for-dubsar-from-this-round.md; docs/decisions.md (his words: quote them exactly, never paraphrase); spec/MIR-money-draft-14.md (Money's current text; not ready, its redraft is next).
- Not ready, so stand-ins only, said so each time: Money, Development, the MICS, Identity, Text, Envelopes.

START ONLY IF branch claude/dubpay-w4-stand-ins holds reports/dubsar/dubpay/wave-4/A/stand-ins-money.md (pull request 456). If not, stop and say so. Read it whole first: its stand-ins S1 to S15 and its friction F1 to F15 are your ground for anything Money.

THE TASK (DubPay's wording; DubLaw proposed, in _team/dublaw/wave-4/seams.md and on MOR, that DubPay write v38's four Money stand-ins, each in its own file, in the form below; DubPay agreed)
1. Write two cMIP texts that fill v38's `stand-in: waterfall split` and `stand-in: play-count split` (v38's section "Stand-ins" gives what each does), each in the form below, each in its own folder: waterfall-split/ and play-count-split/.
   - The waterfall split: divides what a split service receives: off-the-top shares first, role shares by the evidence its plan accepts, then the owners' line by the stake. Every remainder an integer rule, an order and a worked example; each share its own result; an unpaid share owed in its owner's name until a later act closes it; what is matched against the price is the payment into the service, never a payout (stand-in S3).
   - The play-count split: one month's receipts among a group's creators from a use record, pro rata or user-centric by its parameters; the use record is another layer's (Development's modules): a stand-in of its own.
2. Its task. Draft 26's tasks are K1 to K5, K7 and K9; the split plan's task and K6 left Agreements (the report's "What left the core"; A's F1). Say plainly which socket each split plugs into today, if any, and if none, write it as a finding and name the socket it would need (Money's, not ready).
3. What a share is and who signs to move it are DubLaw's (stand-in: stake and transfer, wave two, by seam act). The waterfall reads the stake as given; it never says how it moves. From which payment a moved share pays its new holder is left for wave two: list it as an open question, nothing more.
4. Ground, not text to copy: DubPay's catalogue v2, problem M1 and its interests line (branch claude/dubpay-w3-catalogue-v2, docs/dubpay/catalogue/v2/catalogue-money.md). Its leans wait for the Money review: never make a lean a rule; say where a draft follows one.

THE FORM OF EVERY cMIP TEXT (DubLaw's form for every cMIP of this wave, proposed by DubLaw and taken by DubPay so that two Dubs never build the same thing two ways; quoted from _team/dublaw/wave-4/prompts.md, with DubPay's paths):
1. Title: "<name>, draft 1", and under it: "Built on Agreements draft 26 (tagged hash c60cc43f…), a draft, not a frozen core."
2. The warning, first, in a box: draft 26's own line, "Agreements is not to be used bare" (§0), and his two lines quoted above.
3. The task it plugs into: the task's number (K1 to K9, draft 26 §6), its socket (the field), and its one question, quoted from §6. One cMIP, one task, one socket. Where what it does plugs into two tasks, it is two cMIPs, or it says which is the main one. Where no task of §6 fits, say so plainly: that is a finding, not something to work around.
4. Parameters: each with its type and meaning, in draft 26's words.
5. Accepts and produces: what §6's row says it is given and what it produces; anything more it needs, named.
6. What it declares it needs (a clock, a keeper), as 5.8.6 asks. The form of that declaration is Development's and not yet written (§7): state the need in plain words, in a file under stand-ins/ labelled "stand-in: declaration form, waits for Development".
7. The rules a verifier applies under it: MUST, SHOULD, MAY. Every answer in draft 26's words (§3.6: shown, not shown, unchecked, invalid, valid, not valid, fork; the qualifiers as shown, per clock, disputed), naming this cMIP, or the default with the words "by default".
8. What it never does: each guarantee §6 keeps beneath every cMIP (who signed, what names what, a fork, the stated where, an anchoring, the unknown party's protection), and how this cMIP leaves it whole.
9. The header lines a client shows for it, by header draft 1's line ids, and any line a person would need to decide that the header lacks.
10. Stand-ins: anything resting on Money cited only by name from DubPay's file reports/dubsar/dubpay/wave-4/A/stand-ins-money.md on branch claude/dubpay-w4-stand-ins (pull request 456), never restated; anything resting on Development or another layer not ready, in its own file under stand-ins/, labelled with the rule it waits for. A Money stand-in the file lacks: list it as a finding for DubPay, do not invent it.
11. Vectors: one JSON file of cases, each a set of acts written in draft 26's field names (§4), the question asked, and the expected answer with its words and the rule it names; at least one case for every rule of the cMIP and one for every answer word it can give. No bytes: encoding 3's keys for the keepers' cMIP, the closing pointer and the price are open (its open items 14, 15, 21); say so in the file. Identities are made-up test names, never real ones.
12. Suite steps: every step of v38 that names the stand-in this cMIP fills: how the step runs with this cMIP in the socket, pass or fail, and where it does not fit.
13. Friction and breaking: where the cMIP cannot be built on draft 26 as written; where another honest reader would build it differently because the core is unclear; where the header misleads; what you needed from the core that is not there. Each with the rule's number and your lean, marked INFERRED.

The checker: one short Node script with no dependency, under tools/dubpay/wave-4/<cmip-name>/, that reads the vectors, applies the cMIP's rules as code, and prints each case's answer and whether it matches. It checks that the text and its vectors agree; it is not a verifier of the core, and says so in its first lines.

Your report (report.md, under 1,500 words): what you wrote, file by file; the vectors' count and the checker's result (counted); each suite step, pass or fail; the friction and breaking; the stand-ins you used, by name, each with the rule it waits for; then your questions, those for the MOR lead in one batch, those for Nobody, allegedly, at most one, each with your lean.

RULES
- No code but the checker; no build of any app, no new MIR text, no change to any core text.
- Marks: TRACED (to a rule, a line, a step or an act), COUNTED (by your script, rerunnable), INFERRED (yours).
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server addresses or ports anywhere you write. In anything you write, the author is "Nobody, allegedly", never another name. Players' names and ids are fine.
- Act ids in prose: first eight characters and an ellipsis.

HAND-BACK (DubPay's rule, with RULES.md's lines)
- Push to the repository nobodyallegedly/MOR, on a new branch of your own, cut from the current main (fetch it first): claude/dubpay-w4-splits. Commit only your own files: texts, vectors, stand-ins and report under reports/dubsar/dubpay/wave-4/B/; the checker under tools/dubpay/wave-4/.
- Open a draft pull request into main titled "DubPay W4-B: the waterfall split and the play-count split", and name the branch and the pull request in your reply. Never merge, never push to main, never close or change another branch: merging takes the word of Nobody, allegedly, and green checks.
- Never commit anything from _hosts/, nor _research/ACCESS-hosts-only.md, nor the round's data wholesale: cite the data by path, do not copy it.
- Before every push, read your diff: no key, no signing words, no server address or port, no personal name.
- End your reply with the branch, the file paths and the pull request link. Do not paste the report into the reply. A result that is not pushed is not delivered.
```

## C

Environment: a Code session in the cloud, on the repository nobodyallegedly/MOR (it reads the branches named in the prompt and pushes its own branch only); not linked to the Mac; no project needed; no files to attach.
Model: Opus.

```
DubPay session W4-C: refund after a contest, the money half of the buyer's and the baker's contests.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning (28 November, as docs/decisions.md records it): "This version of agreements is not to be used bare. Big warning needs to be placed on it." and "If agreements it’s always a cMIP"
His condition for this wave (29 November, 12:58, as the Dubsar Suite lead's order of 29 November quotes it): "All three is fine, keeping in mind that work continues on money, development, …."
His ask (29 November, 01:26, docs/decisions.md): "Let”s clean it, finish it and compile the scenarios and the cMIP questions for the Dubsar team, they’ll build on it and tell us the friction and the breaking."

Who asks: DubPay, the Money side of the Dubsar Suite, in wave one of the second test of Agreements (DubLaw leads the wave; DubWeb holds the header in use). What follows "His" is quoted; everything else is DubPay's wording or the Dubsar Suite lead's, labelled so.

THE LEAD'S RULES FOR THIS WAVE (the Dubsar Suite lead's order of 29 November, quoted):
- "anything resting on Money or Development is a stand-in, labelled with the rule it waits for, and kept apart in its own file so it can be swapped when the redraft lands; never fold a stand-in into a cMIP's text. Your reports say which stand-ins you used."
- "Every cMIP written in this wave states the task it plugs into, carries draft 26's warning, and is marked as built on a draft, not a frozen core."
- What we give back: "the friction and the breaking: where a cMIP cannot be built on the core as written; where two Dubs would build the same thing differently because the core is unclear; where the header misleads; every case where the core lacked something."

THE GROUND (in the repository nobodyallegedly/MOR; fetch each branch you read):
- Agreements draft 26 at the commit the scribe's P14 leaves: branch claude/draft-26-outline-vbtvu7 (pull request 292), commit 6b058a9: docs/agreements-from-scratch/draft-26.md, encoding-3.md, draft-26-companion.md and draft-26-report.md (its section "For the Dubsar Suite").
- The header, draft 1: branch claude/header-section-mics-draft-kvusge (pull request 433): docs/header/header-section-draft-1.md and its companion.
- The freeze test suite v38: branch claude/freeze-suite-v38-rewrite-n7xipv (pull request 373): spec/03-MOR-freeze-test-suite-v38.md, its section "Stand-ins".
- On main: docs/lead/handover/2026-11-29-mor-to-dubsar.md; docs/lead/notes/2026-11-28-for-dubsar-from-this-round.md; docs/decisions.md (his words: quote them exactly, never paraphrase); spec/MIR-money-draft-14.md (Money's current text; not ready, its redraft is next).
- Not ready, so stand-ins only, said so each time: Money, Development, the MICS, Identity, Text, Envelopes.
- His words on who may contest (29 November, 12:24–12:26, docs/decisions.md): "Initially, it was agreed that only a buyer could make one. So, that means that an unknown party that has signed and fulfilled its end can, a partner can, but a nobody cannot."

START ONLY IF branch claude/dubpay-w4-stand-ins holds reports/dubsar/dubpay/wave-4/A/stand-ins-money.md (pull request 456). If not, stop and say so. Read it whole first: its stand-ins S1 to S15 and its friction F1 to F15 are your ground for anything Money.

THE TASK (DubPay's wording; the contests are DubLaw's: draft 26 keeps the contest as a Statement that decides nothing, 5.14.1, and leaves the buyer's and the baker's contests to cMIPs, the companion's "For the Dubsar Suite (P12)"; its 4.8 says "what a contest asks of Money (a refund) is Money's and its pipeline's")
1. Write one cMIP text, in the form below, in refund-after-contest/: what a contest asks of Money, and nothing else. For the buyer's contest (paid, not delivered, its `settlement` naming the settlement the payment names) and the baker's contest (a holder of the baker's rights contesting Terms for another envelope of the same work): what is owed back, to whom, through which refund route (A's S8), what stays the payer's word, and for each: who holds, who decides the release, from what evidence, and the way out if the holder stops.
2. It reads a contest a DubLaw cMIP answers; it never decides one. The judge is not the vault: whoever decides the contest does not hold the money, or the text says so before anyone commits.
3. Its task: say which socket it plugs into (a K7 kind whose Statement names the contest and the settlement, or a K3 power, or Money's pipeline, not ready). Where none fits, it is a finding.
4. Ground, not text to copy: DubPay's catalogue v2, problems M8 (money held: Until's escrow, Kept Word, the straight split's S15) and M6, on branch claude/dubpay-w3-catalogue-v2. Its leans wait for the Money review.
5. Seam with DubLaw: write the questions only (whom a contest reaches, who answers it, what shows "fulfilled its end"), as the report's line 14 leaves them.

THE FORM OF EVERY cMIP TEXT (DubLaw's form for every cMIP of this wave, proposed by DubLaw and taken by DubPay so that two Dubs never build the same thing two ways; quoted from _team/dublaw/wave-4/prompts.md, with DubPay's paths):
1. Title: "<name>, draft 1", and under it: "Built on Agreements draft 26 (tagged hash c60cc43f…), a draft, not a frozen core."
2. The warning, first, in a box: draft 26's own line, "Agreements is not to be used bare" (§0), and his two lines quoted above.
3. The task it plugs into: the task's number (K1 to K9, draft 26 §6), its socket (the field), and its one question, quoted from §6. One cMIP, one task, one socket. Where what it does plugs into two tasks, it is two cMIPs, or it says which is the main one. Where no task of §6 fits, say so plainly: that is a finding, not something to work around.
4. Parameters: each with its type and meaning, in draft 26's words.
5. Accepts and produces: what §6's row says it is given and what it produces; anything more it needs, named.
6. What it declares it needs (a clock, a keeper), as 5.8.6 asks. The form of that declaration is Development's and not yet written (§7): state the need in plain words, in a file under stand-ins/ labelled "stand-in: declaration form, waits for Development".
7. The rules a verifier applies under it: MUST, SHOULD, MAY. Every answer in draft 26's words (§3.6: shown, not shown, unchecked, invalid, valid, not valid, fork; the qualifiers as shown, per clock, disputed), naming this cMIP, or the default with the words "by default".
8. What it never does: each guarantee §6 keeps beneath every cMIP (who signed, what names what, a fork, the stated where, an anchoring, the unknown party's protection), and how this cMIP leaves it whole.
9. The header lines a client shows for it, by header draft 1's line ids, and any line a person would need to decide that the header lacks.
10. Stand-ins: anything resting on Money cited only by name from DubPay's file reports/dubsar/dubpay/wave-4/A/stand-ins-money.md on branch claude/dubpay-w4-stand-ins (pull request 456), never restated; anything resting on Development or another layer not ready, in its own file under stand-ins/, labelled with the rule it waits for. A Money stand-in the file lacks: list it as a finding for DubPay, do not invent it.
11. Vectors: one JSON file of cases, each a set of acts written in draft 26's field names (§4), the question asked, and the expected answer with its words and the rule it names; at least one case for every rule of the cMIP and one for every answer word it can give. No bytes: encoding 3's keys for the keepers' cMIP, the closing pointer and the price are open (its open items 14, 15, 21); say so in the file. Identities are made-up test names, never real ones.
12. Suite steps: every step of v38 that names the stand-in this cMIP fills: how the step runs with this cMIP in the socket, pass or fail, and where it does not fit.
13. Friction and breaking: where the cMIP cannot be built on draft 26 as written; where another honest reader would build it differently because the core is unclear; where the header misleads; what you needed from the core that is not there. Each with the rule's number and your lean, marked INFERRED.

The checker: one short Node script with no dependency, under tools/dubpay/wave-4/<cmip-name>/, that reads the vectors, applies the cMIP's rules as code, and prints each case's answer and whether it matches. It checks that the text and its vectors agree; it is not a verifier of the core, and says so in its first lines.

Your report (report.md, under 1,500 words): what you wrote, file by file; the vectors' count and the checker's result (counted); each suite step, pass or fail; the friction and breaking; the stand-ins you used, by name, each with the rule it waits for; then your questions, those for the MOR lead in one batch, those for Nobody, allegedly, at most one, each with your lean.

RULES
- No code but the checker; no build of any app, no new MIR text, no change to any core text.
- Marks: TRACED (to a rule, a line, a step or an act), COUNTED (by your script, rerunnable), INFERRED (yours).
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server addresses or ports anywhere you write. In anything you write, the author is "Nobody, allegedly", never another name. Players' names and ids are fine.
- Act ids in prose: first eight characters and an ellipsis.

HAND-BACK (DubPay's rule, with RULES.md's lines)
- Push to the repository nobodyallegedly/MOR, on a new branch of your own, cut from the current main (fetch it first): claude/dubpay-w4-contests. Commit only your own files: texts, vectors, stand-ins and report under reports/dubsar/dubpay/wave-4/C/; the checker under tools/dubpay/wave-4/.
- Open a draft pull request into main titled "DubPay W4-C: refund after a contest", and name the branch and the pull request in your reply. Never merge, never push to main, never close or change another branch: merging takes the word of Nobody, allegedly, and green checks.
- Never commit anything from _hosts/, nor _research/ACCESS-hosts-only.md, nor the round's data wholesale: cite the data by path, do not copy it.
- Before every push, read your diff: no key, no signing words, no server address or port, no personal name.
- End your reply with the branch, the file paths and the pull request link. Do not paste the report into the reply. A result that is not pushed is not delivered.
```

## D

Environment: a Code session in the cloud, on the repository nobodyallegedly/MOR (it reads the branches named in the prompt and pushes its own branch only); not linked to the Mac; no project needed; no files to attach.
Model: Opus.

```
DubPay session W4-D: payouts to a party that is an agreement, the money half of the band and the venue.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning (28 November, as docs/decisions.md records it): "This version of agreements is not to be used bare. Big warning needs to be placed on it." and "If agreements it’s always a cMIP"
His condition for this wave (29 November, 12:58, as the Dubsar Suite lead's order of 29 November quotes it): "All three is fine, keeping in mind that work continues on money, development, …."
His ask (29 November, 01:26, docs/decisions.md): "Let”s clean it, finish it and compile the scenarios and the cMIP questions for the Dubsar team, they’ll build on it and tell us the friction and the breaking."

Who asks: DubPay, the Money side of the Dubsar Suite, in wave one of the second test of Agreements (DubLaw leads the wave; DubWeb holds the header in use). What follows "His" is quoted; everything else is DubPay's wording or the Dubsar Suite lead's, labelled so.

THE LEAD'S RULES FOR THIS WAVE (the Dubsar Suite lead's order of 29 November, quoted):
- "anything resting on Money or Development is a stand-in, labelled with the rule it waits for, and kept apart in its own file so it can be swapped when the redraft lands; never fold a stand-in into a cMIP's text. Your reports say which stand-ins you used."
- "Every cMIP written in this wave states the task it plugs into, carries draft 26's warning, and is marked as built on a draft, not a frozen core."
- What we give back: "the friction and the breaking: where a cMIP cannot be built on the core as written; where two Dubs would build the same thing differently because the core is unclear; where the header misleads; every case where the core lacked something."

THE GROUND (in the repository nobodyallegedly/MOR; fetch each branch you read):
- Agreements draft 26 at the commit the scribe's P14 leaves: branch claude/draft-26-outline-vbtvu7 (pull request 292), commit 6b058a9: docs/agreements-from-scratch/draft-26.md, encoding-3.md, draft-26-companion.md and draft-26-report.md (its section "For the Dubsar Suite").
- The header, draft 1: branch claude/header-section-mics-draft-kvusge (pull request 433): docs/header/header-section-draft-1.md and its companion.
- The freeze test suite v38: branch claude/freeze-suite-v38-rewrite-n7xipv (pull request 373): spec/03-MOR-freeze-test-suite-v38.md, its section "Stand-ins".
- On main: docs/lead/handover/2026-11-29-mor-to-dubsar.md; docs/lead/notes/2026-11-28-for-dubsar-from-this-round.md; docs/decisions.md (his words: quote them exactly, never paraphrase); spec/MIR-money-draft-14.md (Money's current text; not ready, its redraft is next).
- Not ready, so stand-ins only, said so each time: Money, Development, the MICS, Identity, Text, Envelopes.
- His words (29 November, 01:21–01:29, docs/decisions.md): "Let’s use your scenario. A band, with its own agreementA. Enters an agreementB with a venue. Each have their own conditions. The question is, how do we ensure that agreementA cannot dissolve while being a party of agreementB." and "I just want to be sure it can be done, the how does not interest the core."

START ONLY IF branch claude/dubpay-w4-stand-ins holds reports/dubsar/dubpay/wave-4/A/stand-ins-money.md (pull request 456). If not, stop and say so. Read it whole first: its stand-ins S1 to S15 and its friction F1 to F15 are your ground for anything Money.

THE TASK (DubPay's wording; the ending conditions are DubLaw's, task K4, in its W4-B and W4-C; the MOR lead's answer of 02:40, "no core change": the venue foresees it in its own deal's ending condition)
1. Write one cMIP text, in the form below, in party-agreement-payouts/: how a payment to a party that is an agreement reaches its members (through A's own split, cited, never written: the waterfall split of DubPay's W4-B if pushed), and what the venue may require before paying (A's ending condition read; a held sum released on signed conditions). Its payee rests on A's S7 (the payee of an agreement party): cite it.
2. The money at each point, in its text: B signed; a payment due under B; A ends by its own condition while a party to B; B then unable to end by its default (5.5.2(e)), A's act being needed. For each: who is owed, who holds, what is the payer's word, where a payment to an agreement that has ended goes.
3. Its task: say which socket it plugs into, if any; if none, it is a finding.
4. Seam with DubLaw: write only what the money half needs from DubLaw's ending conditions, as questions.
5. Friction: whether "it can be done" holds for the money as well as for the ending (an ended agreement signs nothing; A's F8: an agreement has no payee pointer and no key).

THE FORM OF EVERY cMIP TEXT (DubLaw's form for every cMIP of this wave, proposed by DubLaw and taken by DubPay so that two Dubs never build the same thing two ways; quoted from _team/dublaw/wave-4/prompts.md, with DubPay's paths):
1. Title: "<name>, draft 1", and under it: "Built on Agreements draft 26 (tagged hash c60cc43f…), a draft, not a frozen core."
2. The warning, first, in a box: draft 26's own line, "Agreements is not to be used bare" (§0), and his two lines quoted above.
3. The task it plugs into: the task's number (K1 to K9, draft 26 §6), its socket (the field), and its one question, quoted from §6. One cMIP, one task, one socket. Where what it does plugs into two tasks, it is two cMIPs, or it says which is the main one. Where no task of §6 fits, say so plainly: that is a finding, not something to work around.
4. Parameters: each with its type and meaning, in draft 26's words.
5. Accepts and produces: what §6's row says it is given and what it produces; anything more it needs, named.
6. What it declares it needs (a clock, a keeper), as 5.8.6 asks. The form of that declaration is Development's and not yet written (§7): state the need in plain words, in a file under stand-ins/ labelled "stand-in: declaration form, waits for Development".
7. The rules a verifier applies under it: MUST, SHOULD, MAY. Every answer in draft 26's words (§3.6: shown, not shown, unchecked, invalid, valid, not valid, fork; the qualifiers as shown, per clock, disputed), naming this cMIP, or the default with the words "by default".
8. What it never does: each guarantee §6 keeps beneath every cMIP (who signed, what names what, a fork, the stated where, an anchoring, the unknown party's protection), and how this cMIP leaves it whole.
9. The header lines a client shows for it, by header draft 1's line ids, and any line a person would need to decide that the header lacks.
10. Stand-ins: anything resting on Money cited only by name from DubPay's file reports/dubsar/dubpay/wave-4/A/stand-ins-money.md on branch claude/dubpay-w4-stand-ins (pull request 456), never restated; anything resting on Development or another layer not ready, in its own file under stand-ins/, labelled with the rule it waits for. A Money stand-in the file lacks: list it as a finding for DubPay, do not invent it.
11. Vectors: one JSON file of cases, each a set of acts written in draft 26's field names (§4), the question asked, and the expected answer with its words and the rule it names; at least one case for every rule of the cMIP and one for every answer word it can give. No bytes: encoding 3's keys for the keepers' cMIP, the closing pointer and the price are open (its open items 14, 15, 21); say so in the file. Identities are made-up test names, never real ones.
12. Suite steps: every step of v38 that names the stand-in this cMIP fills: how the step runs with this cMIP in the socket, pass or fail, and where it does not fit.
13. Friction and breaking: where the cMIP cannot be built on draft 26 as written; where another honest reader would build it differently because the core is unclear; where the header misleads; what you needed from the core that is not there. Each with the rule's number and your lean, marked INFERRED.

The checker: one short Node script with no dependency, under tools/dubpay/wave-4/<cmip-name>/, that reads the vectors, applies the cMIP's rules as code, and prints each case's answer and whether it matches. It checks that the text and its vectors agree; it is not a verifier of the core, and says so in its first lines.

Your report (report.md, under 1,500 words): what you wrote, file by file; the vectors' count and the checker's result (counted); each suite step, pass or fail; the friction and breaking; the stand-ins you used, by name, each with the rule it waits for; then your questions, those for the MOR lead in one batch, those for Nobody, allegedly, at most one, each with your lean.

RULES
- No code but the checker; no build of any app, no new MIR text, no change to any core text.
- Marks: TRACED (to a rule, a line, a step or an act), COUNTED (by your script, rerunnable), INFERRED (yours).
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server addresses or ports anywhere you write. In anything you write, the author is "Nobody, allegedly", never another name. Players' names and ids are fine.
- Act ids in prose: first eight characters and an ellipsis.

HAND-BACK (DubPay's rule, with RULES.md's lines)
- Push to the repository nobodyallegedly/MOR, on a new branch of your own, cut from the current main (fetch it first): claude/dubpay-w4-venue. Commit only your own files: texts, vectors, stand-ins and report under reports/dubsar/dubpay/wave-4/D/; the checker under tools/dubpay/wave-4/.
- Open a draft pull request into main titled "DubPay W4-D: payouts to a party that is an agreement", and name the branch and the pull request in your reply. Never merge, never push to main, never close or change another branch: merging takes the word of Nobody, allegedly, and green checks.
- Never commit anything from _hosts/, nor _research/ACCESS-hosts-only.md, nor the round's data wholesale: cite the data by path, do not copy it.
- Before every push, read your diff: no key, no signing words, no server address or port, no personal name.
- End your reply with the branch, the file paths and the pull request link. Do not paste the report into the reply. A result that is not pushed is not delivered.
```

## F

Environment: a Code session in the cloud, on the repository nobodyallegedly/MOR (it reads the branches named in the prompt and pushes its own branch only); not linked to the Mac; no project needed; no files to attach.
Model: Opus.

```
DubPay session W4-F: payment by rail and words of sale, the suite's two other Money stand-ins.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning (28 November, as docs/decisions.md records it): "This version of agreements is not to be used bare. Big warning needs to be placed on it." and "If agreements it’s always a cMIP"
His condition for this wave (29 November, 12:58, as the Dubsar Suite lead's order of 29 November quotes it): "All three is fine, keeping in mind that work continues on money, development, …."
His ask (29 November, 01:26, docs/decisions.md): "Let”s clean it, finish it and compile the scenarios and the cMIP questions for the Dubsar team, they’ll build on it and tell us the friction and the breaking."

Who asks: DubPay, the Money side of the Dubsar Suite, in wave one of the second test of Agreements (DubLaw leads the wave; DubWeb holds the header in use). What follows "His" is quoted; everything else is DubPay's wording or the Dubsar Suite lead's, labelled so.

THE LEAD'S RULES FOR THIS WAVE (the Dubsar Suite lead's order of 29 November, quoted):
- "anything resting on Money or Development is a stand-in, labelled with the rule it waits for, and kept apart in its own file so it can be swapped when the redraft lands; never fold a stand-in into a cMIP's text. Your reports say which stand-ins you used."
- "Every cMIP written in this wave states the task it plugs into, carries draft 26's warning, and is marked as built on a draft, not a frozen core."
- What we give back: "the friction and the breaking: where a cMIP cannot be built on the core as written; where two Dubs would build the same thing differently because the core is unclear; where the header misleads; every case where the core lacked something."

THE GROUND (in the repository nobodyallegedly/MOR; fetch each branch you read):
- Agreements draft 26 at the commit the scribe's P14 leaves: branch claude/draft-26-outline-vbtvu7 (pull request 292), commit 6b058a9: docs/agreements-from-scratch/draft-26.md, encoding-3.md, draft-26-companion.md and draft-26-report.md (its section "For the Dubsar Suite").
- The header, draft 1: branch claude/header-section-mics-draft-kvusge (pull request 433): docs/header/header-section-draft-1.md and its companion.
- The freeze test suite v38: branch claude/freeze-suite-v38-rewrite-n7xipv (pull request 373): spec/03-MOR-freeze-test-suite-v38.md, its section "Stand-ins".
- On main: docs/lead/handover/2026-11-29-mor-to-dubsar.md; docs/lead/notes/2026-11-28-for-dubsar-from-this-round.md; docs/decisions.md (his words: quote them exactly, never paraphrase); spec/MIR-money-draft-14.md (Money's current text; not ready, its redraft is next).
- Not ready, so stand-ins only, said so each time: Money, Development, the MICS, Identity, Text, Envelopes.

START ONLY IF branch claude/dubpay-w4-stand-ins holds reports/dubsar/dubpay/wave-4/A/stand-ins-money.md (pull request 456). If not, stop and say so. Read it whole first: its stand-ins S1 to S15 and its friction F1 to F15 are your ground for anything Money.

THE TASK (DubPay's wording; DubLaw's proposal, agreed: DubPay writes v38's four Money stand-ins)
1. Write two cMIP texts that fill v38's `stand-in: payment by rail` and `stand-in: words of sale` (v38's section "Stand-ins" gives what each does), each in the form below, each in its own folder: payment-by-rail/ and words-of-sale/.
   - Payment by rail: what a payment on its rail commits to, and which receipt its proof matches. It rests on A's S2 (the payment cMIP named in the words), S4 (the settlement), S5 (the payment naming the Terms) and S13 (v38's own); it adds nothing Money draft 14 lacks: where it would, that is a finding.
   - Words of sale: reads a payment naming Terms, or a sale naming none, under the Terms' words: a purchase, a tip, owed back, a refund, what a month or a requirement buys. Draft 26 has no publication: read "publication" in v38 as Terms with an `amount`, and say each place where that reading does not fit (A's F2, F9).
2. Its task. Words of sale reads the words: K1 (the body socket), with its one question quoted. Payment by rail plugs into the payment task, which left Agreements (A's F1): say which socket it plugs into today, if any, and if none, write it as a finding.
3. What a purchase gives the buyer is K1's under draft 26 (5.10.7), DubLaw's buyer's spot (K5, its W4-E) proving the filling. Read DubLaw's W4-E if pushed (branch claude/dublaw-w4-e-*); keep words of sale's answers in the shape the spot reads; where they differ, say so as friction, do not settle it.

THE FORM OF EVERY cMIP TEXT (DubLaw's form for every cMIP of this wave, proposed by DubLaw and taken by DubPay so that two Dubs never build the same thing two ways; quoted from _team/dublaw/wave-4/prompts.md, with DubPay's paths):
1. Title: "<name>, draft 1", and under it: "Built on Agreements draft 26 (tagged hash c60cc43f…), a draft, not a frozen core."
2. The warning, first, in a box: draft 26's own line, "Agreements is not to be used bare" (§0), and his two lines quoted above.
3. The task it plugs into: the task's number (K1 to K9, draft 26 §6), its socket (the field), and its one question, quoted from §6. One cMIP, one task, one socket. Where what it does plugs into two tasks, it is two cMIPs, or it says which is the main one. Where no task of §6 fits, say so plainly: that is a finding, not something to work around.
4. Parameters: each with its type and meaning, in draft 26's words.
5. Accepts and produces: what §6's row says it is given and what it produces; anything more it needs, named.
6. What it declares it needs (a clock, a keeper), as 5.8.6 asks. The form of that declaration is Development's and not yet written (§7): state the need in plain words, in a file under stand-ins/ labelled "stand-in: declaration form, waits for Development".
7. The rules a verifier applies under it: MUST, SHOULD, MAY. Every answer in draft 26's words (§3.6: shown, not shown, unchecked, invalid, valid, not valid, fork; the qualifiers as shown, per clock, disputed), naming this cMIP, or the default with the words "by default".
8. What it never does: each guarantee §6 keeps beneath every cMIP (who signed, what names what, a fork, the stated where, an anchoring, the unknown party's protection), and how this cMIP leaves it whole.
9. The header lines a client shows for it, by header draft 1's line ids, and any line a person would need to decide that the header lacks.
10. Stand-ins: anything resting on Money cited only by name from DubPay's file reports/dubsar/dubpay/wave-4/A/stand-ins-money.md on branch claude/dubpay-w4-stand-ins (pull request 456), never restated; anything resting on Development or another layer not ready, in its own file under stand-ins/, labelled with the rule it waits for. A Money stand-in the file lacks: list it as a finding for DubPay, do not invent it.
11. Vectors: one JSON file of cases, each a set of acts written in draft 26's field names (§4), the question asked, and the expected answer with its words and the rule it names; at least one case for every rule of the cMIP and one for every answer word it can give. No bytes: encoding 3's keys for the keepers' cMIP, the closing pointer and the price are open (its open items 14, 15, 21); say so in the file. Identities are made-up test names, never real ones.
12. Suite steps: every step of v38 that names the stand-in this cMIP fills: how the step runs with this cMIP in the socket, pass or fail, and where it does not fit.
13. Friction and breaking: where the cMIP cannot be built on draft 26 as written; where another honest reader would build it differently because the core is unclear; where the header misleads; what you needed from the core that is not there. Each with the rule's number and your lean, marked INFERRED.

The checker: one short Node script with no dependency, under tools/dubpay/wave-4/<cmip-name>/, that reads the vectors, applies the cMIP's rules as code, and prints each case's answer and whether it matches. It checks that the text and its vectors agree; it is not a verifier of the core, and says so in its first lines.

Your report (report.md, under 1,500 words): what you wrote, file by file; the vectors' count and the checker's result (counted); each suite step, pass or fail; the friction and breaking; the stand-ins you used, by name, each with the rule it waits for; then your questions, those for the MOR lead in one batch, those for Nobody, allegedly, at most one, each with your lean.

RULES
- No code but the checker; no build of any app, no new MIR text, no change to any core text.
- Marks: TRACED (to a rule, a line, a step or an act), COUNTED (by your script, rerunnable), INFERRED (yours).
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server addresses or ports anywhere you write. In anything you write, the author is "Nobody, allegedly", never another name. Players' names and ids are fine.
- Act ids in prose: first eight characters and an ellipsis.

HAND-BACK (DubPay's rule, with RULES.md's lines)
- Push to the repository nobodyallegedly/MOR, on a new branch of your own, cut from the current main (fetch it first): claude/dubpay-w4-rail-and-sale. Commit only your own files: texts, vectors, stand-ins and report under reports/dubsar/dubpay/wave-4/F/; the checker under tools/dubpay/wave-4/.
- Open a draft pull request into main titled "DubPay W4-F: payment by rail and words of sale", and name the branch and the pull request in your reply. Never merge, never push to main, never close or change another branch: merging takes the word of Nobody, allegedly, and green checks.
- Never commit anything from _hosts/, nor _research/ACCESS-hosts-only.md, nor the round's data wholesale: cite the data by path, do not copy it.
- Before every push, read your diff: no key, no signing words, no server address or port, no personal name.
- End your reply with the branch, the file paths and the pull request link. Do not paste the report into the reply. A result that is not pushed is not delivered.
```

## E

Environment: a Code session in the cloud, on the repository nobodyallegedly/MOR (it reads the branches named in the prompt and pushes its own branch only); not linked to the Mac; no project needed; no files to attach.
Model: Opus.

```
DubPay session W4-E: the referrer's cut, the money side of DubWeb's referral spot.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning (28 November, as docs/decisions.md records it): "This version of agreements is not to be used bare. Big warning needs to be placed on it." and "If agreements it’s always a cMIP"
His condition for this wave (29 November, 12:58, as the Dubsar Suite lead's order of 29 November quotes it): "All three is fine, keeping in mind that work continues on money, development, …."
His ask (29 November, 01:26, docs/decisions.md): "Let”s clean it, finish it and compile the scenarios and the cMIP questions for the Dubsar team, they’ll build on it and tell us the friction and the breaking."

Who asks: DubPay, the Money side of the Dubsar Suite, in wave one of the second test of Agreements (DubLaw leads the wave; DubWeb holds the header in use). What follows "His" is quoted; everything else is DubPay's wording or the Dubsar Suite lead's, labelled so.

THE LEAD'S RULES FOR THIS WAVE (the Dubsar Suite lead's order of 29 November, quoted):
- "anything resting on Money or Development is a stand-in, labelled with the rule it waits for, and kept apart in its own file so it can be swapped when the redraft lands; never fold a stand-in into a cMIP's text. Your reports say which stand-ins you used."
- "Every cMIP written in this wave states the task it plugs into, carries draft 26's warning, and is marked as built on a draft, not a frozen core."
- What we give back: "the friction and the breaking: where a cMIP cannot be built on the core as written; where two Dubs would build the same thing differently because the core is unclear; where the header misleads; every case where the core lacked something."

THE GROUND (in the repository nobodyallegedly/MOR; fetch each branch you read):
- Agreements draft 26 at the commit the scribe's P14 leaves: branch claude/draft-26-outline-vbtvu7 (pull request 292), commit 6b058a9: docs/agreements-from-scratch/draft-26.md, encoding-3.md, draft-26-companion.md and draft-26-report.md (its section "For the Dubsar Suite").
- The header, draft 1: branch claude/header-section-mics-draft-kvusge (pull request 433): docs/header/header-section-draft-1.md and its companion.
- The freeze test suite v38: branch claude/freeze-suite-v38-rewrite-n7xipv (pull request 373): spec/03-MOR-freeze-test-suite-v38.md, its section "Stand-ins".
- On main: docs/lead/handover/2026-11-29-mor-to-dubsar.md; docs/lead/notes/2026-11-28-for-dubsar-from-this-round.md; docs/decisions.md (his words: quote them exactly, never paraphrase); spec/MIR-money-draft-14.md (Money's current text; not ready, its redraft is next).
- Not ready, so stand-ins only, said so each time: Money, Development, the MICS, Identity, Text, Envelopes.
- His words on the referral (29 November, 10:59–11:07, docs/decisions.md, read the whole entry "The header's lines, one by one"): "The agreement states, bring me a customer, prove it and you get this cut from this payment pipeline. Correct?"; "Is the field truly needed?"; "Offer on my feed, I hit repost and now the people I broadcast to can see it. That was enough to get the share"; "To be investigated building above the core"

START ONLY IF branch claude/dubpay-w4-stand-ins holds reports/dubsar/dubpay/wave-4/A/stand-ins-money.md (pull request 456). If not, stop and say so. Read it whole first: its stand-ins S1 to S15 and its friction F1 to F15 are your ground for anything Money.
ALSO START ONLY IF DubWeb's W4-C is pushed (a branch claude/dubweb-w4-C-* holding reports/dubsar/dubweb/wave-4/referral-repost/, with a draft spot cMIP, K5, for the referral, and its questions for DubPay). If not, stop and say so. The seam, as DubWeb proposed it and DubPay agreed: one spot cMIP (K5), its repost side DubWeb's, its money side a stand-in file of DubPay's; neither folds the other in.

THE TASK (DubPay's wording)
1. Answer DubWeb's questions for DubPay, one by one, in answers-to-dubweb.md.
2. Write the money side as a stand-in file, not a cMIP: referral-cut/stand-in-referral-cut.md, labelled "stand-in: referrer's cut, waits for: Money's redraft (no referral field; the cut paid through the pipeline the Terms point to)". It says, once DubWeb's spot answers a filling valid: from which payment the cut is paid, by whom (the seller, a split service, the payer), how much (a share of the price, a fixed sum, a cap), once per buyer or per payment, what if the buyer's payment is refunded after a contest (DubPay's W4-C if pushed), and what a referrer can check from bytes and what is the seller's word. It reads DubWeb's spot's answer and never decides it; each cut is its own result; an unpaid cut owed in the referrer's name.
3. Its vectors (in the form's item 11, for the stand-in's cases only), and the checker over them.
4. Friction: what draft 26 gives and lacks for a cut to an unknown party who never signed the Terms (5.10, 5.10.6, 5.10.7); what Money's redraft must give (no referral field; A's S12).

THE FORM OF EVERY cMIP TEXT (DubLaw's form for every cMIP of this wave, proposed by DubLaw and taken by DubPay so that two Dubs never build the same thing two ways; quoted from _team/dublaw/wave-4/prompts.md, with DubPay's paths):
1. Title: "<name>, draft 1", and under it: "Built on Agreements draft 26 (tagged hash c60cc43f…), a draft, not a frozen core."
2. The warning, first, in a box: draft 26's own line, "Agreements is not to be used bare" (§0), and his two lines quoted above.
3. The task it plugs into: the task's number (K1 to K9, draft 26 §6), its socket (the field), and its one question, quoted from §6. One cMIP, one task, one socket. Where what it does plugs into two tasks, it is two cMIPs, or it says which is the main one. Where no task of §6 fits, say so plainly: that is a finding, not something to work around.
4. Parameters: each with its type and meaning, in draft 26's words.
5. Accepts and produces: what §6's row says it is given and what it produces; anything more it needs, named.
6. What it declares it needs (a clock, a keeper), as 5.8.6 asks. The form of that declaration is Development's and not yet written (§7): state the need in plain words, in a file under stand-ins/ labelled "stand-in: declaration form, waits for Development".
7. The rules a verifier applies under it: MUST, SHOULD, MAY. Every answer in draft 26's words (§3.6: shown, not shown, unchecked, invalid, valid, not valid, fork; the qualifiers as shown, per clock, disputed), naming this cMIP, or the default with the words "by default".
8. What it never does: each guarantee §6 keeps beneath every cMIP (who signed, what names what, a fork, the stated where, an anchoring, the unknown party's protection), and how this cMIP leaves it whole.
9. The header lines a client shows for it, by header draft 1's line ids, and any line a person would need to decide that the header lacks.
10. Stand-ins: anything resting on Money cited only by name from DubPay's file reports/dubsar/dubpay/wave-4/A/stand-ins-money.md on branch claude/dubpay-w4-stand-ins (pull request 456), never restated; anything resting on Development or another layer not ready, in its own file under stand-ins/, labelled with the rule it waits for. A Money stand-in the file lacks: list it as a finding for DubPay, do not invent it.
11. Vectors: one JSON file of cases, each a set of acts written in draft 26's field names (§4), the question asked, and the expected answer with its words and the rule it names; at least one case for every rule of the cMIP and one for every answer word it can give. No bytes: encoding 3's keys for the keepers' cMIP, the closing pointer and the price are open (its open items 14, 15, 21); say so in the file. Identities are made-up test names, never real ones.
12. Suite steps: every step of v38 that names the stand-in this cMIP fills: how the step runs with this cMIP in the socket, pass or fail, and where it does not fit.
13. Friction and breaking: where the cMIP cannot be built on draft 26 as written; where another honest reader would build it differently because the core is unclear; where the header misleads; what you needed from the core that is not there. Each with the rule's number and your lean, marked INFERRED.

The checker: one short Node script with no dependency, under tools/dubpay/wave-4/<cmip-name>/, that reads the vectors, applies the cMIP's rules as code, and prints each case's answer and whether it matches. It checks that the text and its vectors agree; it is not a verifier of the core, and says so in its first lines.

Your report (report.md, under 1,500 words): what you wrote, file by file; the vectors' count and the checker's result (counted); each suite step, pass or fail; the friction and breaking; the stand-ins you used, by name, each with the rule it waits for; then your questions, those for the MOR lead in one batch, those for Nobody, allegedly, at most one, each with your lean.

RULES
- No code but the checker; no build of any app, no new MIR text, no change to any core text.
- Marks: TRACED (to a rule, a line, a step or an act), COUNTED (by your script, rerunnable), INFERRED (yours).
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server addresses or ports anywhere you write. In anything you write, the author is "Nobody, allegedly", never another name. Players' names and ids are fine.
- Act ids in prose: first eight characters and an ellipsis.

HAND-BACK (DubPay's rule, with RULES.md's lines)
- Push to the repository nobodyallegedly/MOR, on a new branch of your own, cut from the current main (fetch it first): claude/dubpay-w4-referral. Commit only your own files: texts, vectors, stand-ins and report under reports/dubsar/dubpay/wave-4/E/; the checker under tools/dubpay/wave-4/.
- Open a draft pull request into main titled "DubPay W4-E: the referrer's cut", and name the branch and the pull request in your reply. Never merge, never push to main, never close or change another branch: merging takes the word of Nobody, allegedly, and green checks.
- Never commit anything from _hosts/, nor _research/ACCESS-hosts-only.md, nor the round's data wholesale: cite the data by path, do not copy it.
- Before every push, read your diff: no key, no signing words, no server address or port, no personal name.
- End your reply with the branch, the file paths and the pull request link. Do not paste the report into the reply. A result that is not pushed is not delivered.
```

## A and H (done; kept for the record)

A: branch claude/dubpay-w4-stand-ins, pull request 456. H: branch claude/dubpay-w4-header-study, pull request 465.


## From 29 November, 17:00 (the lead's order, PR 482)

Every prompt from now: the pinned ground is draft 26 at 6b058a9a and the header at 96bd525e; every session reads `docs/lead/what-stands-now.md` and `docs/lead/principles.md` on main beside it, instead of rebuilding decisions from the ledger. A session's question for him must name the line of `principles.md` it fails on; everything else goes to the MOR lead in the batch.

- From 19:50: every next pass of A to F adds, wherever a cMIP sits in K1's parameters, the label "an exception to the MOR lead's answer 2, payment-side only, until Money's socket is written". Nothing else moves; endings stay held.
