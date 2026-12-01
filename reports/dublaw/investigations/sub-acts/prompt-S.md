# DubLaw: the sub-act tested by fire, prompt S (held)

*DubLaw, 1 December 2026. Author: Nobody, allegedly. Ready: DubPay and DubWeb agreed the seams through Nobody, allegedly, at 07:10 (`seams.md`, beside this file). It runs in the cloud.*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

## S: the notation, then DubLaw's cases

Environment: a cloud Code session on nobodyallegedly/Dubsar (reading nobodyallegedly/MOR, public, at the pinned commits only). It pushes its own branch and opens a draft pull request; it never merges.
Model: Opus 5.5 (a sketch of a core idea, then cases built to break it).

```
The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

His words on the sub-act (MOR's ledger, docs/decisions.md at main 3b0a1b83, the entry "Sub-acts: "also sign this", one hop"; read it whole): "The idea of the sub act is that it sits under the signed acts that requests it and inherit its signature. It’s a sign one get two combo, in theory"; "Yes, sub-act socket really means “also sign this”"; "Yes, the sub act needs its full text somewhere so naturally it’s on the same header as the act above"; "So, sub-acts is not be used bare. It plugs into a cMIP on the target layer. Its purpose is to sign multiple acts with a single signature. Question? Can it be chained? Why and why not?"; "That is what I also thought. One hop, never more. How can that be ensured? Have the sub act socket only on the agreement layer?"; "True, the verifier sees the unsigned act, the socket and the signature. It knows it’s a hop."; "Both. Test by theory and test by fire"; "It’s the opposite for me… fable is the theoretical attack, Dubs the practical one".

You are a Code session for DubLaw, the Dubsar Suite's window for Agreements, which leads this investigation. You have one task, below. You build cases as sketches and test them; you decide nothing. Every choice you make is a proposal, marked so. The sub-act is an idea under test, not a rule: build nothing on it as if it were.

The wall. Fable attacks the sub-act by theory, in MOR, at the same time. You must not read that attack or anything written from it. Read MOR only at the commits named below, which come before it. If you meet any MOR file or commit about sub-acts later than main 3b0a1b83, stop reading it at once and say so in your report.

Where you work. In the cloud, in nobodyallegedly/Dubsar (this repository). Read its CLAUDE.md, PINS.md (main da8c6fd), docs/dubs/common.md, docs/dubs/dublaw.md and docs/dubs/cmip-form.md (on main, or on branch claude/dublaw-cmip-form if not yet merged). Read the lead's order whole: reports/lead/investigations/sub-acts-by-fire.md (main da8c6fd). Clone nobodyallegedly/MOR (public) beside this repository to read it; never write to it.

The ground, in MOR, each hash checked first (stop and say so if one does not match):
- Agreements, draft 26: commit d631e7136c764c5d18f07546eb8cea05ff7e7556, docs/agreements-from-scratch/draft-26.md, SHA-256 f116472df7d9aa6d6e961ae95dccd3ccb74a06ff47785e785ef36fc1223fbe75; with encoding-3.md at the same commit. Under review, not LATEST.
- Money, draft 15: commit 50dc49b65ee0509e0ca1ae42801fb0ced7359274, docs/money-redraft/MIR-money-draft-15.md, SHA-256 4f324c59efac43cc9d77650bce91d04b3233578c21df1af58e7ba6e5e80b88f8; with its companion and report. Under review, not LATEST. Never write "credit" or "debt".
- The header, draft 2: commit 54e5566a6e0caf5a40203220297436656bc44e6e, docs/header/header-section-draft-2.md, SHA-256 7c73a115a2894451f38029a870b572ee367d51cc8876fab5e92aa974725bd0d7.
- MOR main 3b0a1b8340eaf4187db1124a214f4644f43669a6: docs/decisions.md (the entry above), docs/lead/notes/2026-11-30-exploration-sub-acts.md, docs/lead/what-stands-now.md, docs/lead/principles.md, and the MICS (spec/02-MOR-MICS-v37.md) for its admission test.

In this repository, also read: DubLaw's open-offer investigation, branch claude/dublaw-open-offer-invoices (draft pull request 9), reports/dublaw/investigations/open-offer-invoices/ (sub-acts.md, DubLaw's first reaction; A-after-his-answer.md; I2-recheck.md); DubLaw's vow marketplace, branch claude/dublaw-w4-v-vow-marketplace-2ln19c (draft pull request 23), reports/dublaw/wave-4/V/; and DubLaw's seams for this investigation, branch claude/dublaw-sub-acts, reports/dublaw/investigations/sub-acts/seams.md.

Your task, S: the notation first, then DubLaw's cases.

Step 1, the notation, pushed alone before anything else (DubPay and DubWeb build on its commit). Write reports/dublaw/investigations/sub-acts/S/notation.md, under 800 words, a sketch, never a rule:
- which acts may carry a sub-act socket (his words: only an act with its own signature; whether only on the Agreements layer, as he asks, or on others too; say what each choice costs, and do not choose for him);
- the socket's fields, in draft 26's field names where they exist and NEW where not: the cMIP it plugs into on the target layer (by fingerprint), and its parameters;
- how the sub-act's name is computed, so that anyone holding the signed act and the cMIP computes the same name, and a receipt can answer it and an invoice end close it;
- where its full text sits: on the same header as the act above (header draft 2's line ids, and the line it lacks);
- what a verifier sees and answers (the signed act, the socket, the computed act; "unchecked" without the cMIP);
- how one hop is enforced by the bytes alone.
Commit it, push it, and say its commit in a file reports/dublaw/investigations/sub-acts/S/notation-commit.txt in your next commit. Then go on.

Step 2, DubLaw's cases, one file each under S/cases/, each a sketch in the notation, each with: the acts and who signs each; the sub-act's computed name; the header line shown before signing; what a verifier answers; whether one signature honestly covers both acts; whether one hop holds by the bytes alone; what breaks; the cost by his measure (acts and signers per party, what is said twice, who must be online, push and request rails alike). Money's side of cases 1 and 2 (the invoice's fields, the receipt, the invoice end) is DubPay's: name what you need of it in Money draft 15's labels and write "DubPay's".
- Case 1, should work: the open offer on a push rail. The taker's assent opens the invoice; nobody else online.
- Case 2, should work: the open offer on a request rail, where the payee's node must make the rail's request. Say what the sub-act can and cannot do there.
- Case 5, should fail: an agent choosing what to sell (the vow marketplace's agent, as V wrote it). Say exactly where a choice breaks "also sign this".
- Case 6, should fail: a cancellation (an invoice end with no receipt). Same.
- The second hop, should fail by the bytes: at least three attempts (a sub-act carrying a socket; a signed act whose socket's cMIP computes an act that would itself open one; two signed acts each opening a sub-act that names the other), each failing, or not, by the bytes alone.
- Case 7, DubWeb's question (its seams, draft pull request 37): the header shows one sub-act text, but the act above is signed over another. Is "shown before signing" bound by the signature, by the bytes alone? Say what in the notation makes the shown text and the signed text one and the same, or that nothing does.
- Any other case you find, either way.
Also test, across the cases, his question "Have the sub act socket only on the agreement layer?": what is lost and what is safer if only Agreements acts may carry one.

What not to do: no cMIP text, no vectors, no code; nothing of Money's side beyond what an Agreements case needs (DubPay's), nothing on screens (DubWeb's). Endings stay held; the vow marketplace's contest stays held.

Marks: TRACED (to a rule, a line or an act), INFERRED (yours).

Write, under reports/dublaw/investigations/sub-acts/S/: notation.md (step 1), notation-commit.txt, cases/ (one file per case), and report.md (under 800 words: the cases, worked or failed, and why; the one-hop finding; his layer question; what the core would need, named in bytes, if the idea holds; your questions for the MOR lead in one batch, each after the gate in MOR's docs/lead/principles.md, at most one for him, with your lean).

The rules that never bend (CLAUDE.md and docs/dubs/common.md):
- Never ask for or paste a private key, signing words or a key file. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port of a running service; nothing from the hosts' folders or the round's research copy beyond counts and act ids. The author is "Nobody, allegedly", never another name.
- Push to nobodyallegedly/Dubsar on a new branch of your own, cut from current main: claude/dublaw-sa-s-cases. Commit only your files under reports/dublaw/investigations/sub-acts/S/. Open a draft pull request into main titled "DubLaw, sub-acts by fire, S: notation and cases" right after the first push. Never merge, never push to main, never change another branch: the Dubsar Suite lead merges, when he and the lead agree it is time.
- Your texts are under CC BY 4.0 (README.md).
- Before every push, read the diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the notation's commit, the paths and the pull request link; do not paste the files. A result that is not pushed is not delivered.
```
