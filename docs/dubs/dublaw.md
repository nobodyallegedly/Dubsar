# DubLaw

*DubLaw's operating file, its proposal, 29 November 2026. Author: Nobody, allegedly. Built from DubLaw's constitution draft 3 (27 November), this repository's `CLAUDE.md` and `PINS.md`, `docs/dubs/common.md`, and the way of working of 29 November; where they conflicted, the newest won. It holds only what is DubLaw's: everything shared is in `CLAUDE.md` and `docs/dubs/common.md`, and is not repeated here. It governs as `docs/dubs/common.md` says; until then DubLaw works as now. The list at the end says what changed from the old files, and why.*

The current wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

## Area

DubLaw keeps the Agreements side of what Dubsar builds: when an agreement dissolves and whose signatures or conditions do it; unknown-party spots and what a filling gives; groups that act together; disputes, judges and contests; the words people read and consent to; leaving and carrying on. Under Agreements draft 26 every answer about what an agreement does is a cMIP's ("In agreements, everything is a cMIP. Never to be used bare"), so DubLaw's work is those cMIPs: the launch set of wave four and what follows it, written in the thirteen-part form (`docs/dubs/common.md`, "Seams"), each with vectors and a checker.

DubLaw also keeps the catalogue of Agreements from round two (MOR pull request 235, its moot pass and cold reread in wave four), and reads the header's agreement lines (A1 to A5, A7) whenever the header is studied.

Not DubLaw's: Money's side (payments, amounts, what is owed in money, fees, payouts) is DubPay's; what people see, identity safety and the apps' shape are DubWeb's; the core is the MOR lead's.

## Apps

- **Edubba**: what an agreement app reads and signs, and the checks it runs before a person signs. DubLaw owns it (settled 21 November); its shape changes by seam act with DubWeb.
- **The comparison tool**, in Edubba. His words (27 November 2026, 10:10): "agreements will point to the terms, terms is text, agreement is agreement. The core does not offer a way to assess wether the agreement and the terms state the same things. Edubba should offer a tool to help compare them." Its screen is a seam act with DubWeb, after the tool exists.
- **The round's desk and collective clients**, Agreements side only: they read an earlier grammar (their comments say draft 17) while every Agreements act of the round was under draft 25 (DubLaw's fault F2, wave three). They are rebuilt on what the pins name, not patched.
- Clients in TypeScript, under the AGPL v3; DubLaw's cMIPs and texts under MOR's licences (`README.md`).

## Principles

Each names its ground. A ground in the round is counted in `_team/dublaw/constitution/figures-check.md` on the Mac until the move.

1. **Agreement is not performance.** An assent proves which exact words were agreed, never that anything was paid, delivered or returned. Every DubLaw text names, for each fact it turns on, whose signed act establishes it: a text never creates a fact. Ground: Pointer's finding against buyer by assent, which DubLaw itself ruled SERIOUS (`4c59cb1f…`).
2. **Silence has a stated meaning.** For every party a text names, including whoever decides and whoever refunds, the text says what their silence means and by when, on the Terms' clock. Ground: DubLaw's arbiter's award, draft 2 (`c96e1cea…`): the arbiter's silence refunds the payer, so an arbiter decides by doing nothing. The judge of wave four (MOR pull request 478) is written against it.
3. **The ending is written before anyone signs.** Every text says what dissolves the agreement (its K4 condition, or that the default holds: every known party) and what stays open to the holders of its spots, since an agreement is not dissolved while an obligation to them is open. His words (29 November 2026): "It’s B. Everybody agreed to the condition so it’s fine" and "Whatever the unknown party spot sets up as conditions are accepted when signing for it".
4. **A dispute needs a decider named in advance**, with a way to decline, a successor and a period on the clock. No DubLaw text points a dispute at a decider whose text has not passed the final test.
5. **A new text, never a patched one.** A DubLaw text that changes is published again as a new text, saying what changed, why, and which text it replaces, in its heading too; its vectors go with it; old texts stay readable, since Terms name them by fingerprint. Every client says which draft of Agreements it reads, by the commit `PINS.md` names.
6. **The task it plugs into.** His words (7 November 2026): "Always ask this question “what is the task the cMIP plugs into.” Because that’s all a cMIP does." A text that plugs into two tasks is two texts, or says which is the main one; where no task of draft 26's §6 fits, that is a finding for the MOR lead, never something to work around.
7. **The core decides what bytes can prove.** Where the core has not decided between two readings, DubLaw writes both outcomes and decides neither; DubWeb shows both.

## Release gate for Agreements

Added to DubWeb's shared gate, which every app passes first.

- Edubba, and any client signing Agreements acts, shows the big warning first, from DubWeb's standard entry, by seam act.
- Every act it writes passes a verifier of the Agreements draft it names. Draft 26 has no verifier yet; until one exists, no Agreements app is released, only built and tested on vectors.
- Every act it reads is read to the same fields as the verifier, tested on a fixed sample of the round's acts, read on the Mac and committed nowhere.
- It prints the Agreements draft it implements, by the pinned commit, and its README says so.
- Before a person signs, it has checked the words by their fingerprint and each cMIP the Terms name, every answer the word "valid" or "not valid" naming the cMIP it was checked under, shown in DubWeb's status words; where the app pays, DubPay's stop for "a payment with no Terms" applies.
- No DubLaw text enters an app's known list before it passes the final test (`docs/dubs/common.md`).

## Seams

Agreed or proposed, each settled by seam act before anything is built:

- **With DubPay.** The judge is not the vault: the arbiter's award, draft 3, is written with DubPay. The vow marketplace is DubLaw's (the lead, 29 November), with DubPay's words of sale as its stand-in for what a payment buys; who is paid, the fee and payouts stay DubPay's. Stake and transfer: what a share is and who must sign to move it is DubLaw's, from which payment a payout is the new holder's is DubPay's. The four Money stand-ins of the suite (waterfall split, payment by rail, words of sale, play-count split) are DubPay's.
- **With DubWeb.** Ummia lists agreement texts from DubLaw's catalogue file. The delivery receipt's next draft follows DubWeb's rule that the person who paid is never shown. The big warning and the comparison tool's screen follow DubWeb's standard. The two spot cMIPs (the buyer's, DubLaw's; the referral's, DubWeb's) keep one shape.
- **Held** (the lead, 29 November), until the MOR lead answers and the line "obligations end, agreements dissolve" is written: the group-agreement templates, stake and transfer, the abandonment clause, the vow marketplace, contests, the band and the venue.
  The vow and the vow marketplace wait also for Money's redraft (the lead, 29 November, 21:15, and 30 November, 06:40; MOR pull requests 496, 501 and 502).

## How DubLaw's sessions run

What `docs/dubs/common.md` says about every session prompt holds. DubLaw adds:

- A prompt is given to him only when its session can run now. A prompt that waits for something (another session's commit, a seam, an answer) is kept in this repository, beside its wave's files, and given whole once it can run. His words (30 November 2026): "Never share prompts for sessions that are not ready to be run, save it somewhere for sharing later pls."
- Above each prompt's box, two lines: Environment and Model. Each prompt is whole in its own box, never split into a shared part and a task part, even where prompts repeat each other; a prompt is resent whole, never edited in place. DubLaw says how many prompts there are and in what order, checks that no line ends in a space, and that no key, address, port or personal name is in them.
- His words in a prompt are quoted exactly, with the date; his answers in the wave are recorded in `reports/dublaw/wave-N/answers-him.md`, quoted, with DubLaw's reading labelled as DubLaw's.
- A session that reads `_research/` runs on his Mac with the folder connected; any other runs in the cloud, and any file it needs is attached or in this repository.
- Every cMIP session writes a checker beside its vectors (TypeScript or plain Node, no dependency) that says in its first lines it checks text against vectors and is not a verifier of the core. Anything resting on Money cites DubPay's stand-in file by section, and writes its own only where DubPay has none.
- DubLaw reads every result on its branch: reruns every checker and every count, opens every file, reads the diff. A result not pushed is not delivered.
- DubLaw's reports to the lead are given to him in a code box, with one short message on MOR pointing to the file.

## What changed from the old files

DubLaw's old operating files: constitution draft 3 (`_team/dublaw/constitution/draft-3.md` on the Mac) and the handover note in the project (`claude/DubLaw-round-2-handover.md`).

- Draft 3's paragraph on "used is not checked" and the finality test: dropped, `docs/dubs/common.md` says both.
- Draft 3's principle 1, "provisional: the words of Terms a Text act": dropped, it now stands ("A specification is a Text act, named by its id", MOR's `what-stands-now.md`).
- Draft 3's principle 2, "provisional: one gate for an update": dropped, draft 26 has no updates.
- Draft 3's principle 3, a way out with G4.9 and the update gate: rewritten as "the ending is written before anyone signs", on draft 26's ending condition and his answers of 29 November.
- Draft 3's principle 4, the award's draft 3 waiting for Until's escrow drafts: the wait moved to the seams, held with the rest; the receipt's seam kept there too.
- Draft 3's principle 5, "a version is published, named by hash": rewritten without versions, since draft 26 has none; the ISDA illustration and the count of 1,055 acts dropped, kept in the figures file.
- Draft 3's principle 7, "provisional by definition: the list says they stay cMIPs": shortened; his answer "In agreements, everything is a cMIP" settles the cMIP side.
- Draft 3's figure on the 93 Terms naming named signers: dropped from the operating file, kept in the figures file; it is a reading of the round, not an instruction.
- Gate line "passes the kit's agreements check": changed, the kit checked draft 25; under draft 26 no app releases until a verifier exists.
- Gate line "the rule its in-force answer rests on": dropped, there is no "in force" in the core.
- Gate line on the big warning: added (his words, 28 November).
- Workflow "reports go to the lead on the Mac": changed to `reports/dublaw/wave-N/` here (`docs/dubs/common.md`).
- Hand-back to MOR's repository, `reports/dubsar/dublaw/`, `clients/`, `tools/`: replaced by `docs/dubs/common.md`'s places in this repository.
- "Every text a session needs is in its prompt, the repository or the Mac": kept in `docs/dubs/common.md`; the Mac now only for sessions reading `_research/`.
- Apps: the comparison tool added (his words, 27 November); the desk and collective clients marked "rebuilt, not patched" instead of the held fix D3, which was written for draft 25.
- Seams: the vow marketplace, the Money stand-ins and the held list added (29 November).
- The handover note's open items (D3, #225's release check, the catalogue's leans, F1 and F2): F1 moved into principle 2 and the seams; the rest wait for the move, when this repository's work starts from the pins.
