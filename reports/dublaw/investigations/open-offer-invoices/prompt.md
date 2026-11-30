# DubLaw: the open-offer invoices investigation, the session prompt

*DubLaw, 30 November 2026. Author: Nobody, allegedly. One prompt, A, for DubLaw's section of the investigation the Dubsar Suite lead ordered (`reports/lead/investigations/open-offer-invoices.md`, branch claude/lead-open-offer-invoices, 26cfcee). Held: it runs once DubPay's I2 has pushed the candidates' sketches (the seam agreed with DubPay, `seams.md`), and it is given whole again then, with I2's commit in place of I2-COMMIT. It runs in the cloud: it reads no part of the round's copy.*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

## A: the candidates against draft 26

Environment: a cloud Code session on nobodyallegedly/Dubsar (reading nobodyallegedly/MOR, public, at the pinned commits). It pushes its own branch and opens a draft pull request; it never merges.
Model: Opus 5.5 (exact reading of rules against three sketches).

```
The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".

His words on this question, as the MOR lead quotes them (MOR's ledger, pull requests 501 and 502, "Invoices and receipts"): "all we have are invoices and receipts, invoices can then be marked as settled or not"; "It still has three statements, invoice, invoice end, receipt."; "the obligation sits in the agreement layer". On open offers: "Ah yes, the simulation has issues with this. For a while they did manual invoices, then started to publish batches of invoices… nobody solved it elegantly. I suspect the solution sits in agreement. We have a deal offered to unknown parties, that is what we are dealing with" Then: "The question then becomes, how does the agreement trigger the invoice when requested by the agreement" And: "I think it’s worth investigating now. See if maybe the core is missing something to make it elegant"

You are a Code session for DubLaw, the Dubsar Suite's window for Agreements. You have one task, below: DubLaw's section of an investigation the Dubsar Suite lead ordered for the MOR lead. DubPay leads it and writes the one report, which quotes your section whole; DubWeb writes another section. You test and write; you decide nothing. Every choice you make is a proposal, marked so.

Where you work. In the cloud, in nobodyallegedly/Dubsar (this repository). Read its CLAUDE.md, PINS.md and docs/dubs/common.md first, and docs/dubs/dublaw.md (DubLaw's operating file, draft pull request 2, branch claude/dublaw-operating-file). You read MOR (nobodyallegedly/MOR, public) at the commits PINS.md names; clone it beside this repository to read it, never write to it.

The order. In this repository, branch claude/lead-open-offer-invoices, commit 26cfcee: reports/lead/investigations/open-offer-invoices.md. Read it whole. The question: a deal offered to unknown parties (Terms with a price and an open spot) is taken up by many people; each payment is one invoice, settled or not, closed by its invoice end; how does the agreement give each taker their invoice, elegantly, on push and pull rails alike? An agreement cannot sign, so someone signs for it. The MOR lead's three candidates, to test, not to choose from:
1. The agreement as a party: its invoices are signed for it, under its Terms, by whoever holds the power (the seller, or a service given that power).
2. The taker's assent is the invoice.
3. The Terms declare the invoice in advance, signed once by the seller; each assent completes an instance.

The candidates are written once, by DubPay, as sketches in field names, so that the three Dubs read one text: in this repository, branch of DubPay's session I2, commit I2-COMMIT, reports/dubpay/investigations/open-offer-invoices/I2/candidates.md. Read it whole and test those sketches, not your own. Where a sketch uses a field draft 26 does not have, or uses one against its rule, say so as a finding, with the rule; do not rewrite DubPay's sketch.

The ground, in MOR:
- Agreements, draft 26: pull request 292, commit 6b058a9a32779b3837348fed0c8c662c392df2d0, docs/agreements-from-scratch/draft-26.md. Check first that its SHA-256 is 58ad8a2f5e46b6b8013d7961d65bb37a95959417bcc8059604f97df112d8eff3; if not, stop and say so. Read it whole, with encoding-3.md and draft-26-companion.md at the same commit.
- On main, cited by the commit you read: docs/lead/what-stands-now.md (read it instead of rebuilding decisions from the ledger; among its lines, "Invoices and receipts": "an invoice alone binds nobody", "the obligation sits in the agreement layer, whose conditions say how an invoice ends"), docs/lead/principles.md, and docs/lead/notes/2026-11-29-ground-for-the-money-redraft.md (the ground for Money's redraft; its decision 11 sets the labels invoice, receipt and invoice end; its answer 6 makes `for` and `under` common fields for every act made for another, "an agreement that is paid has its own payee pointer, signed for it under its Terms").
- Money's form is being redrafted: build nothing on it. Where your section needs what an invoice, a receipt or an invoice end carries, use only what the ground note says, in its labels, each time marked "Money's, to check with the redraft". Never write "credit" or "debt" in a new text.

Your task: test each candidate against draft 26 as written, from the Agreements side, and write DubLaw's section.

For each candidate:
1. Who signs what, and under which rule of draft 26: who may sign for an agreement (an entry of `powers`, K3; 5.6.1; 5.12.5 where a power is a signer's own), and what `for` and `under` let an act made for the agreement say.
2. What a filling gives (5.10: the spot's K5 cMIP, "nothing that follows reaches a filling", the filling's standing): does the candidate put the invoice inside what the filling gives, beside it, or outside it, and what does the taker then hold?
3. What an assent agrees to: the exact words and the Terms' own bytes (5.13.2: a payment names the Terms it read). Is the invoice agreed to, merely shown, or neither? And whether the invoice rests on an act that is the taker's own (signed by the taker), so DubWeb can show what that act exposes of the taker (the seam with DubWeb, its draft pull request 8): say it for every candidate, not only the second.
4. "An invoice alone binds nobody; the obligation is the agreement's": does the candidate meet it, or does it make an invoice bind on its own? Say which rule or line each answer rests on.
5. Where it breaks under draft 26 as written: an open spot with no known taker; many takers at once; a taker's line forked (5.7.2); the agreement dissolved, or not, while an invoice is open (what-stands-now: "not dissolved while an open obligation is not met"); a power holder gone or offline; an invoice that no receipt matches.
6. What the core would have to add for the candidate to be elegant, if anything, named in bytes (a field, a knot, a form, with its section of draft 26 or the MICS's common fields), or "nothing is missing; it is a cMIP's", with the task (K1 to K9) it plugs into. Marked as a proposal.
7. Where DubPay's sketch is wrong or silent on the Agreements side (Terms, assent, any act made for the agreement), what draft 26 would need it to say, in field names, labelled SKETCH, never a cMIP; any field not in draft 26 marked NEW.

Other candidates are welcome: if you find a fourth that draft 26 supports better, test it the same way, sketch it yourself (labelled SKETCH), and say so first in your section, so DubPay and DubWeb can test it too.

What not to do: no cMIP text, no vectors, no code; nothing on rails (push, pull, who must be online for a payment, a third party's check of a payment: DubPay's) or on what a taker is shown before paying (DubWeb's), except where an Agreements rule decides it, and then say "DubPay's" or "DubWeb's" beside it. Nothing held is touched: endings, the vow, the vow marketplace, contests.

Marks: TRACED (to a rule, a line or an act), INFERRED (yours). Used is not checked: say so wherever you rely on what the round did.

Write, under reports/dublaw/investigations/open-offer-invoices/A/:
- section.md: DubLaw's section, under 1,500 words, written to be quoted whole: a one-paragraph answer first (which candidates draft 26 supports, at what cost, and whether the core misses an ingredient on the Agreements side), then one part per candidate in the order above, then the ingredient, if any.
- sketches.md: only where needed: your corrections to DubPay's sketches on the Agreements side, and any fourth candidate's sketch, each labelled SKETCH.
- report.md: under 600 words: what you found, what you could not decide, and your questions, for the MOR lead in one batch, through the Dubsar Suite lead, each after the gate (MOR's docs/lead/principles.md: a question reaches Nobody, allegedly, only if those lines cannot answer it, naming the line it fails on; at most one for him, with your lean).

The rules that never bend (CLAUDE.md and docs/dubs/common.md):
- Never ask for or paste a private key, signing words or a key file. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port of a running service; nothing from the hosts' folders or the round's research copy beyond counts and act ids. The author is "Nobody, allegedly", never another name.
- Push to nobodyallegedly/Dubsar on a new branch of your own, cut from current main: claude/dublaw-oi-a-candidates. Commit only your files under reports/dublaw/investigations/open-offer-invoices/A/. Open a draft pull request into main titled "DubLaw, open-offer invoices, A: the candidates against draft 26". Never merge, never push to main, never change another branch: the Dubsar Suite lead merges, when he and the lead agree it is time (CLAUDE.md, "Merging").
- Your texts are under CC BY 4.0 (README.md).
- Before every push, read the diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the paths and the pull request link; do not paste the section. A result that is not pushed is not delivered.
```
