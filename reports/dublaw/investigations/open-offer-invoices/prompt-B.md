# DubLaw: the open-offer invoices investigation, prompt B (held)

*DubLaw, 30 November 2026. Author: Nobody, allegedly. Held, not given: it runs once DubPay has announced I2b's three new items (C-(i+ii), a′, K-line) through Nobody, allegedly, as the seams agreed ("A fourth candidate goes through him to all three first"). It runs in the cloud. Given whole when it can run (docs/dubs/common.md: only prompts ready to run are given).*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

## B: K in bytes

Environment: a cloud Code session on nobodyallegedly/Dubsar (reading nobodyallegedly/MOR, public, at the commits named). It pushes its own branch and opens a draft pull request; it never merges.
Model: Opus 5.5 (exact rule-by-rule reading of a proposed core change).

```
The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".

Above this whole investigation, his words (30 November 2026, quoted by the Dubsar Suite lead at 07:01): "Keep in mind. We’re doing this exploration to see if the core is missing something to make it elegant"

His answer to DubLaw's question "Are an open offer's Terms, with their price, already the invoice?" (30 November 2026, quoted by the lead at 07:00), whole: "From a money layer point of view, no it is not the invoice. It is a condition that points to or creates one I believe"

You are a Code session for DubLaw, the Dubsar Suite's window for Agreements. You have one task, below, in an investigation the Dubsar Suite lead ordered for the MOR lead; DubPay leads it and writes the one report (its session I3), which quotes DubLaw's texts whole. You test and write; you decide nothing. Every choice you make is a proposal, marked so.

Where you work. In the cloud, in nobodyallegedly/Dubsar (this repository). Read its CLAUDE.md, PINS.md and docs/dubs/common.md first, and docs/dubs/dublaw.md. You read MOR (nobodyallegedly/MOR, public) at the commits named below; clone it beside this repository to read it, never write to it.

Read first, in this repository:
- The lead's order: branch claude/lead-open-offer-invoices, commit 26cfcee, reports/lead/investigations/open-offer-invoices.md.
- DubLaw's texts so far: branch claude/dublaw-oi-a-candidates, commit 8f9deca7, reports/dublaw/investigations/open-offer-invoices/A/ (section.md, sketches.md); and branch claude/dublaw-open-offer-invoices, reports/dublaw/investigations/open-offer-invoices/ (A-after-his-answer.md, I2-recheck.md, answers-him.md), at its latest commit.
- DubPay's I2b: branch claude/dubpay-oo-i2b-shapes-0vdhj0, commit f63b925a76231d1823cfaee680178dc999d93b8a, reports/dubpay/investigations/open-offer-invoices/I2b/ (report.md, ingredients.md, shapes.md, measure.md), and DubPay's I2 at commit bce92cb (candidates.md). I2b ran before DubLaw's I2-recheck.md and did not read it.

The ground, in MOR:
- Agreements, draft 26: commit 6b058a9a32779b3837348fed0c8c662c392df2d0, docs/agreements-from-scratch/draft-26.md. Check first that its SHA-256 is 58ad8a2f5e46b6b8013d7961d65bb37a95959417bcc8059604f97df112d8eff3; if not, stop and say so. Read it whole, with encoding-3.md at the same commit.
- At MOR main, cited by the commit you read: docs/lead/what-stands-now.md, docs/lead/principles.md, docs/lead/notes/2026-11-29-ground-for-the-money-redraft.md (its plan: "`for` and `under` become the MICS's common fields, so that an agreement can … issue invoices and end them, signed for it under its Terms"), and the MICS's admission test (spec/02-MOR-MICS-v37.md): "Something belongs in the core only if it is part of the shared language every act is written in, or a guarantee no module may be able to break."
- Money's form is being redrafted: build nothing on it. Money's acts appear only as invoice, receipt and invoice end, each marked "Money's, to check with the redraft". Never write "credit" or "debt".

Your task, W-B: test DubPay I2b's finding in bytes against draft 26, from the Agreements side.

I2b finds that one ingredient, K, makes the open offer most elegant: a power whose sort in §4.2 `powers` may name an act type of another layer (by its specification's Text act id and the type it gives), with K3's input and 5.1.2 and 5.6.1(b) read as "a power for acts of that kind, or of that type". It names three things new, for DubLaw to test: C-(i+ii), one Terms whose power's cMIP accepts the taker or the payee's node as the invoice's signer; a′, copy and check, the invoice's amount checked equal to the Terms' by the power's K3 cMIP; and K-line, whether an act of another layer made for an agreement is "within" it, in its signer's line (5.7.1). I2b's lean on K-line: in no line.

Do this:
1. K, rule by rule. Write, for every rule of draft 26 that K touches (§4.2 `powers`; 5.1.2; 5.6.1; 5.6.3; 5.6.4; 5.7.1 and 5.7.2; §6's K3 row; 5.12.3; 5.13.1 and 5.13.3; 5.10.6; any other you find), the rule as it stands, the smallest change K needs, and what that change does to every other rule that reads it. Each change marked a proposal, never a text of the core. Say whether K passes the admission test, and on which half.
2. K-line, both readings. In a line: what forks, and what a fork stops (5.12.3), with many takers at once. In no line: what orders an act made for the agreement, and whether two of them can still be told apart and checked by a verifier alone. Your lean, with its rule.
3. Who may hold the power. Draft 26 says only known parties give powers (5.6.1(b)). Test C-(i+ii): can a power name "whoever fills this spot" (the taker, an unknown party) as a holder, through its K3 cMIP's parameters, without breaking 5.10.6 ("nothing that follows reaches a filling") or making the taker a party? And the payee's node as the other holder.
4. a′. Write it as the parameters and the one rule of a K3 cMIP, in a sketch, never a cMIP; say what it reads (the Terms' `amount`, the invoice's amount: Money's) and whether a K3 cMIP may read a field of another layer's act.
5. Against DubLaw's fifth-candidate reading. DubLaw's I2-recheck.md found the request derived from the assent the lightest of the five on the Agreements side, with nothing new in Agreements (the rail's rule in Money's socket on the price, 5.9.2). I2b, not having read it, places the fifth under "points to" and finds K most elegant. Put the two side by side by the lead's measure (acts and signers per taker's payment, what is said twice, who must be online, the same on push and pull rails or not), the Agreements side only; say where they truly differ and where they differ only because I2b did not read the recheck. Do not choose for DubPay's report: say what each costs.
6. Anything that breaks: a holder's power ended with the agreement, a taker's fork, two invoices for one assent, an invoice made for an ended agreement, a power given by a party who later leaves.

What not to do: no cMIP text, no vectors, no code; nothing on rails, who must be online for a payment beyond what an Agreements rule decides, or what a taker is shown (DubPay's and DubWeb's: say so beside it). Nothing held is touched: endings beyond what K's power needs, the vow, the vow marketplace, contests.

Marks: TRACED (to a rule, a line or an act), INFERRED (yours).

Write, under reports/dublaw/investigations/open-offer-invoices/B/:
- k-in-bytes.md: points 1 to 4 and 6, under 1,800 words, written to be quoted whole in DubPay's report.
- side-by-side.md: point 5, under 600 words.
- report.md: under 500 words: what you found, what you could not decide, and your questions for the MOR lead in one batch, each after the gate (MOR's docs/lead/principles.md: a question reaches Nobody, allegedly, only if those lines cannot answer it, naming the line it fails on; at most one for him, with your lean). Check MOR's what-stands-now.md and DubPay I2b's four questions first: never ask one already asked.

The rules that never bend (CLAUDE.md and docs/dubs/common.md):
- Never ask for or paste a private key, signing words or a key file. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port of a running service; nothing from the hosts' folders or the round's research copy beyond counts and act ids. The author is "Nobody, allegedly", never another name.
- Push to nobodyallegedly/Dubsar on a new branch of your own, cut from current main: claude/dublaw-oi-b-k-in-bytes. Commit only your files under reports/dublaw/investigations/open-offer-invoices/B/. Open a draft pull request into main titled "DubLaw, open-offer invoices, B: K in bytes". Never merge, never push to main, never change another branch: the Dubsar Suite lead merges, when he and the lead agree it is time (CLAUDE.md, "Merging").
- Your texts are under CC BY 4.0 (README.md).
- Before every push, read the diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the paths and the pull request link; do not paste the files. A result that is not pushed is not delivered.
```
