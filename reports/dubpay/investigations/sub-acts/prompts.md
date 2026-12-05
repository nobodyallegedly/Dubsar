# DubPay: prompts for the sub-act test by fire

*DubPay's working file, 1 December 2026, for the Dubsar Suite lead's order (`reports/lead/investigations/sub-acts-by-fire.md`, main `da8c6fd`). Seams settled with DubLaw (Dubsar PR 38, 196ec83) and DubWeb (PR 37), through Nobody, allegedly. Prompts are shared only when ready to run.*

**The test's working assumption** (the lead, 1 December, 07:29; his answer to DubLaw's question "Should the recipe sit only in agreements, while anything signed may set it off?", quoted whole: "Agreed, as a test"): the recipe sits only in an agreement's Terms; any signed act may set it off (an assent, a receipt). Not a rule. P1 was written before it: DubPay checks P1's cases against it, case 4 above all (a receipt setting off its invoice's end under a Terms' recipe).

| Session | What | Runs | Status |
|---|---|---|---|
| P1 | The Money cases: 3, 4, the Money side of 1 and 2, the Money instance of 7, second-hop attempts | cloud | done: 00e5c12, checked (pins and quotes at source) |

---

## P1: the Money cases

Environment: a Code session in the cloud, on the repository nobodyallegedly/Dubsar, reading nobodyallegedly/MOR; not linked to the Mac; no files to attach.
Model: Opus.

```
DubPay session P1, the sub-act test by fire: the Money cases.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".
His words (MOR's ledger, PR 529, "Sub-acts: "also sign this", one hop", main 3b0a1b83; read the entry whole): among them "Yes, sub-act socket really means “also sign this”"; "Yes, the sub act needs its full text somewhere so naturally it’s on the same header as the act above"; "So, sub-acts is not be used bare. It plugs into a cMIP on the target layer. Its purpose is to sign multiple acts with a single signature."; "That is what I also thought. One hop, never more."; "Both. Test by theory and test by fire".

Who asks: DubPay, the Money window of the Dubsar Suite. DubLaw leads this investigation and writes the one report; DubWeb writes what each party sees. What follows "His" is quoted; everything else is DubPay's wording, or a lead's or another Dub's, labelled so.

THE WALL (agreed by the three Dubs): read MOR only at the pinned commits (main 3b0a1b83 and the three drafts below). On sub-acts, read only the ledger entry above (PR 529) and the lead's note docs/lead/notes/2026-11-30-exploration-sub-acts.md. Any other MOR file about sub-acts, of any date, you do not open. Another test of the same idea, by theory, runs elsewhere; you do not look for it.

WHAT YOU READ
- The order: nobodyallegedly/Dubsar, main da8c6fd or later, reports/lead/investigations/sub-acts-by-fire.md, whole. The seams: DubLaw's (PR 38, reports/dublaw/investigations/sub-acts/seams.md, 196ec83) and DubWeb's (PR 37, reports/dubweb/investigations/sub-acts/seams.md).
- DubLaw's notation, the shape every case uses: branch claude/dublaw-sa-s-cases-bsd5pd at d613f311: reports/dublaw/investigations/sub-acts/S/notation.md (DubLaw's own cases, for reference, at eb3bdfd under S/cases/). Use its fields and words as written; any field outside it or the texts is marked NEW, and listed for DubLaw.
- DubPay's final split cMIP, on Dubsar main: reports/dubpay/wave-5/B/split-draft-3.md and its vectors; and DubPay's open-offer report, draft 2 (branch claude/dubpay-oo-i3-report-q49oim, 064ee13), for the candidates already measured. docs/dubs/common.md, docs/dubs/cmip-form.md, docs/dubs/dubpay.md, PINS.md on main.
- The ground, in nobodyallegedly/MOR, as PINS.md names it (check each SHA-256 and name it in your report): Agreements draft 26 at d631e713, Money draft 15 at 50dc49b6, the header's draft 2 at 54e5566a, MOR main 3b0a1b83 (docs/lead/principles.md, docs/lead/what-stands-now.md). Rail words as Money draft 15 has them: a request rail (the payee asks before it is paid) and a push rail (the payer pays with no request).

THE TASK (DubPay's wording, from the order and the seams)
Build each case as a sketch in field names, labelled "a sketch, never a cMIP": the acts in order, who signs each, the one signature and what it covers, the sub-act's computed name, the header line shown before signing, what a verifier answers. For each case answer the order's questions: does one signature honestly cover both acts? What does the verifier see (the unsigned act, the socket, the signature)? Is one hop enforced by the bytes alone? What breaks? What does it cost by his measure (acts and signers per party, what is said twice, who must be online, request and push rails alike)?
1. Case 3, a split's payouts: one act of the split cMIP (final on main) opening, as sub-acts, the payout invoices it decides. Who signs the act above; whether a payout invoice, signed by no payee, can be a sub-act at all under Money draft 15's rule 7 (an invoice signed by its payee, or for an agreement under its Terms); what the payees see (DubWeb's to show). Compare with the split cMIP's own answer today.
2. Case 4, a payee's receipt that also signs the end of the invoice it meets (Money to Money). Is this a sub-act or two acts chained, as he asked ("The money example you used is money to money through. Isn't that just acts chaining?")? Read it against his answer ("Wait… no, I was wrong. The second act does not inherit the signature, which is the purpose of the sub act") and Money draft 15's rules 11, 13 to 15.
3. The Money side of cases 1 and 2: the invoice the taker's assent opens as a sub-act, the receipt that answers it, and its end; on a push rail (case 1: nobody else online) and on a request rail (case 2: the payee's node must still make the rail's own request for each taker). Who is named payee; what the taker's one signature covers of the invoice; how the receipt names the sub-act.
4. Case 7's Money instance (DubLaw's case 7): the taker is shown an invoice of 10 to the seller; the cMIP computes another amount or payee. Does the taker's one signature bind what was shown, or what was computed, by the bytes alone? DubLaw writes case 7's Agreements side; the report puts the two together.
5. A second hop in each of your cases (for example, a payout invoice that would open its own invoice end, or a receipt's sub-act opening another): show how the bytes refuse it, or say plainly that they do not.

Your section (section.md, under 2,500 words, for DubLaw to quote whole): what you read, at which commits, each hash checked; each case as above; a table by his measure; every NEW field once; what breaks, with the rule's number; questions for the MOR lead in one batch (none for Nobody, allegedly, unless MOR's docs/lead/principles.md cannot answer it, naming the line it fails on). The sketches in cases.md beside it.

HOW IT WILL BE CHECKED: DubPay reads every sketch against the notation and the rules it cites; DubWeb reads it for what each party sees; then the report's stranger, arranged by DubLaw.

RULES
- No code; no app; no change to any core text; build nothing on the form: the sub-act is an idea under test, not a rule.
- Marks: TRACED, COUNTED, INFERRED. Used is not checked.
- Never ask for or paste a private key, signing words or a key file. Sign nothing, post nothing, pay nothing. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port anywhere you write. The author is "Nobody, allegedly", never another name.
- Act ids in prose: first eight characters and an ellipsis.
- Licence: CC BY 4.0.

HAND-BACK
- Push to nobodyallegedly/Dubsar, on a new branch cut from the current main (fetch it first): claude/dubpay-sa-p1-money-cases. Commit only your files, under reports/dubpay/investigations/sub-acts/P1/ (section.md, cases.md).
- Open a draft pull request into main titled "DubPay P1: the sub-act's Money cases", and name the branch, the commit and the pull request in your reply. Never merge, never push to main, never touch another branch.
- Before every push, read your diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the commit, the file paths and the pull request link. Do not paste the section. Not pushed is not delivered.
```
