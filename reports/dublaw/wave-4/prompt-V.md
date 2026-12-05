# DubLaw wave 4: session V, the vow marketplace

*DubLaw, 30 November 2026. Author: Nobody, allegedly. Ready: the seam with DubPay is settled (DubPay, 13:48, `reports/dubpay/wave-4/seam-vow-marketplace.md`, 4109c1a). It runs in the cloud, alone.*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

## V: the vow marketplace

Environment: a cloud Code session on nobodyallegedly/Dubsar (reading nobodyallegedly/MOR, public, at the commits named). It pushes its own branch and opens a draft pull request; it never merges.
Model: Opus 5.5 (exact rules and vectors).

```
The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".

You are a Code session for DubLaw, the Dubsar Suite's window for Agreements. You have one task, below: the vow marketplace's Agreements side, held until Money's redraft and now unheld (the Dubsar Suite lead, 30 November, 13:45). You write texts, test vectors and a small checker that runs the vectors; you decide nothing. Every choice you make is a proposal, marked so.

Where you work. In the cloud, in nobodyallegedly/Dubsar (this repository). Read its CLAUDE.md, PINS.md and docs/dubs/common.md first, and docs/dubs/dublaw.md. You read MOR (nobodyallegedly/MOR, public) at the commits named below; clone it beside this repository to read it, never write to it.

The ground, in MOR:
- Agreements, draft 26: commit 6b058a9a32779b3837348fed0c8c662c392df2d0, docs/agreements-from-scratch/draft-26.md. Check first that its SHA-256 is 58ad8a2f5e46b6b8013d7961d65bb37a95959417bcc8059604f97df112d8eff3; if not, stop and say so. Read it whole, with encoding-3.md and draft-26-companion.md at the same commit.
- Money, draft 15: pull request 509, commit d0f77ae1, docs/money-redraft/MIR-money-draft-15.md (SHA-256 1994a93f66961900f325705f6364aa5c5e2b25b1207d7a6e85b6948e811c4452: check it; if not, stop and say so), with its report.md ("For the Dubsar Suite", "For Agreements"). A draft under review, not LATEST: say so wherever you rest on it. Never write "credit" or "debt".
- At MOR main, cited by the commit you read: docs/lead/what-stands-now.md (read it instead of rebuilding decisions from the ledger), docs/lead/principles.md.

In this repository, read:
- DubLaw's reread and plan: branch claude/dublaw-w4-money-15 (draft pull request 19), reports/dublaw/wave-4/reread-money-15.md, its last section, "The vow marketplace, unheld: the plan".
- DubPay's answer on the seam: branch claude/dubpay-w4-working, commit 4109c1a, reports/dubpay/wave-4/seam-vow-marketplace.md. Agreed: the agency agreement and the buyer's purchase are DubLaw's; the marketplace's fee and the maker's payouts are DubPay's split cMIP's. DubPay's three readings bind your text where they reach: (1) a sale by an agent is a purchase under the Terms the buyer assented to if and only if K3 answers that the invoice made for the maker's agreement under the Terms giving the power counts in its name; Money answers only settled or not (rule 15); (2) Money compares the receipt only with the invoice's own amount; which price applies is the Terms', checked by the power's K3 cMIP before the invoice counts ("copy and check"); (3) with no right to sell, the receipt is still a payment that happened and the invoice may be settled in Money's terms, but it counts in no one's name the buyer agreed with: no purchase.
- DubLaw's open-offer investigation, for the ingredient K (a power whose sort names an act type of another layer, so an invoice can be made for an agreement and count in its name): branch claude/dublaw-open-offer-invoices (draft pull request 9), reports/dublaw/investigations/open-offer-invoices/ (A-after-his-answer.md, I2-recheck.md). K is not in the core: draft 26's powers judge Statements only (§4.2, K3). Money draft 15's rule 4 makes the invoice possible and leaves its counting to Agreements.
- DubLaw's wave-four drafts this builds on, in MOR, never rewritten: the buyer's spot (K5) and the open-obligation part, branch claude/dublaw-w4-e-buyer-spot (#457); the endings by signatures, claude/dublaw-w4-b-ending-signatures (#464); the judge and the power to assent, claude/dublaw-w4-i-judge-contest-assent (#478).

Your task, W4-V: the vow marketplace, the Agreements side.

A marketplace sells a vow made by someone else, where the vow's publication names the marketplace. A vow is a cMIP's (draft 26 has none; his words: "If agreements it’s always a cMIP"): say, for this text's purpose only, what a vow is (a maker's signed promise, under Terms the maker publishes, that a buyer takes up through a spot), and write no general vow cMIP.

Write, in the form below:
1. **The agency agreement** between the vow's maker and the marketplace: who may sell, under which Terms (the maker's), with what the marketplace may say of the vow, and for how long. Which tasks it plugs into (who may sell: a K3 power the maker gives; what the marketplace states: a K7 kind, if any), one cMIP per task. Its ending condition is held: name one of B's ending cMIPs by its file and fingerprint as written there, and write no ending of your own.
2. **The buyer's purchase**: the buyer assents to the maker's Terms through a spot (E's buyer's spot, by reference); the invoice is made for the maker's agreement, serving the buyer's assent, signed by the marketplace under the maker's power (Money draft 15, rule 4; rules 7, 13, 15). The power to sign that invoice is ingredient K: write it as a stand-in, in its own file, labelled "stand-in: K, a power for another layer's act, waits for Agreements' form pass (MOR)", and name what the core lacks without it. Also write the path without K: the maker signs the invoice as payee (rule 7) and the marketplace only shows it; say what each costs by the lead's measure (acts and signers per buyer, what is said twice, who must be online).
3. **The price**: the K3 cMIP of the power checks the invoice's amount against the maker's Terms' `amount` before the invoice counts (copy and check, DubPay's reading 2): its parameters and its one rule, in your text.
4. **No right to sell**: an invoice made by the marketplace after the agency agreement ended, or outside what it allowed: K3 answers not valid, and the invoice counts in no one's name the buyer agreed with (DubPay's reading 3). That anything is then owed back, and how it is claimed, rests on the buyer's contest, which is held: say so and stop there; write no contest.
5. **The buyer is protected**: the agency agreement's ending never reaches a buyer's filling (5.10.6); the buyer's Terms are the maker's, never the marketplace's.

Not yours: the marketplace's fee and the maker's payouts (DubPay's split cMIP: name the seam, write nothing of it); what a buyer is shown before paying (DubWeb's: name the header lines your text needs, and any it lacks); endings, contests (held).

The form of every cMIP text you write. Every DubLaw session of this wave uses it, so that two sessions never build the same thing two ways:
1. Title: "<name>, draft 1", and under it: "Built on Agreements draft 26 (tagged hash c60cc43f…), a draft, not a frozen core."
2. The warning, first, in a box: draft 26's own line, "Agreements is not to be used bare" (§0), and his two lines quoted above.
3. The task it plugs into: the task's number (K1 to K9, draft 26 §6), its socket (the field), and its one question, quoted from §6. One cMIP, one task, one socket. Where what it does plugs into two tasks, it is two cMIPs, or it says which is the main one. Where no task of §6 fits, say so plainly: that is a finding, not something to work around.
4. Parameters: each with its type and meaning, in draft 26's words.
5. Accepts and produces: what §6's row says it is given and what it produces; anything more it needs, named.
6. What it declares it needs (a clock, a keeper), as 5.8.6 asks. The form of that declaration is Development's and not yet written (§7): state the need in plain words, in a file under stand-ins/ labelled "stand-in: declaration form, waits for Development".
7. The rules a verifier applies under it: MUST, SHOULD, MAY. Every answer in draft 26's words (§3.6: shown, not shown, unchecked, invalid, valid, not valid, fork; the qualifiers as shown, per clock, disputed), naming this cMIP, or the default with the words "by default".
8. What it never does: each guarantee §6 keeps beneath every cMIP (who signed, what names what, a fork, the stated where, an anchoring, the unknown party's protection), and how this cMIP leaves it whole.
9. The header lines a client shows for it, by header draft 1's line ids, and any line a person would need to decide that the header lacks.
10. Stand-ins: anything resting on Money, Development or another layer not ready, in its own file under stand-ins/, labelled with the rule it waits for.
11. Vectors: one JSON file of cases, each a set of acts written in draft 26's field names (§4) and, for Money's acts, in Money draft 15's field names (its tables "Invoice", "Receipt", "Invoice end"), the question asked, and the expected answer with its words and the rule it names; at least one case for every rule of the cMIP and one for every answer word it can give. No bytes: encoding 3's keys for the keepers' cMIP, the closing pointer and the price are open (its open items 14, 15, 21), and draft 15 has no encoding yet; say so in the file. Identities are made-up test names, never real ones.
12. Suite steps: every step of v38 that names the stand-in this cMIP fills (here `stand-in: vow marketplace`, in v38's section 1: read v38 in MOR at commit c894ab4cbad2371fccea2e992ad7b854f4d5795a, pull request 373, spec/03-MOR-freeze-test-suite-v38.md, and search it for the stand-in's name): how the step runs with this cMIP in the socket, pass or fail, and where it does not fit.
13. Friction and breaking: where the cMIP cannot be built on draft 26 as written; where another honest reader would build it differently because the core is unclear; where the header misleads; what you needed from the core that is not there. Each with the rule's number and your lean, marked INFERRED.

The checker: one short TypeScript or plain Node script with no dependency, under reports/dublaw/wave-4/V/checkers/<cmip-name>/, that reads the vectors, applies the cMIP's rules as code, and prints each case's answer and whether it matches. It checks that the text and its vectors agree; it is not a verifier of the core, and says so in its first lines.

Marks, as the scribe's reports use them: TRACED (to a rule, a line, a step or an act), COUNTED (by your script, rerunnable), INFERRED (yours).

The rules that never bend (CLAUDE.md and docs/dubs/common.md):
- Never ask for or paste a private key, signing words or a key file. Test identities only; regtest or signet only; no real money.
- No server address, onion address or port of a running service; nothing from the hosts' folders or the round's research copy beyond counts and act ids. The author is "Nobody, allegedly", never another name.
- Push to nobodyallegedly/Dubsar on a new branch of your own, cut from current main: claude/dublaw-w4-v-vow-marketplace. Commit only your files under reports/dublaw/wave-4/V/ (texts, stand-ins in stand-ins/, vectors, checkers). Open a draft pull request into main titled "DubLaw wave 4 V: the vow marketplace". Never merge, never push to main, never change another branch: the Dubsar Suite lead merges, when he and the lead agree it is time (CLAUDE.md, "Merging").
- Your texts are under MIT or Apache 2.0, and CC BY 4.0 for texts (README.md).
- Before every push, read the diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the paths and the pull request link; do not paste the report. A result that is not pushed is not delivered.

Your report (report.md, under 1,200 words): what you wrote, file by file; the vectors' count and the checker's result (COUNTED); the friction and breaking; the stand-ins you used, each with the rule it waits for; then your questions, for the MOR lead in one batch, each after the gate (MOR's docs/lead/principles.md: a question reaches Nobody, allegedly, only if those lines cannot answer it, naming the line it fails on; at most one for him, with your lean). Check what-stands-now.md and the investigation's questions first: never ask one already asked.
```
