# The Dubs: what all three share

*The Dubsar Suite lead, 29 November 2026; tidied 27 December on his word ("Use it to tidy your own documents, the one for the dubs and the roadmap."). It governs the three Dub windows (DubPay, DubLaw, DubWeb) and their sessions, on his word: "You are the master of organizing your windows for good workflow". Each Dub's own file, `docs/dubs/<dub>.md`, holds only what is that Dub's and points here for the rest; where a Dub's file and this one differ, this one wins until the lead changes it. Read with `CLAUDE.md`, `PINS.md` and `docs/plan.md`.*

## The wish, and where Dubsar stands

Dubsar works under MOR's stint. Its wish, his words (10 December 2026): "We’re working towards a final draft." Every prompt for a session opens with it, quoted, and with his warning on Agreements: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

Dubsar has centre stage (his word of 29 December, 17:25: "Dubsar now has center stage, MOR codemeister has a little session, but it won’t change the text."); the pause of 2 December is lifted. The text of the core is the MIR's rewrite as `PINS.md` names it, read and written on, not pinned: every text a Dub writes on it says it is built on a draft, not a frozen core. Wave 1 runs in two halves (`docs/plan.md`): texts now; code after the pin, which waits for MOR's codemeister's session. In the text half a draft merges to main as a draft, labelled so, with its stand-ins file beside it (his word of 30 December, 11:51: "Merge what needs to be merged"); final is still what `Final` below says, one stranger's read, and nothing is published as media or released. His word of 17:28 sets the wave's two purposes: "Last round of building was instrumental in finding gaps and issues in the core. This will be more of that, all while getting ready for release." A Dub that cannot write its text, or build its piece, without the core saying more stops and names the gap the same day; the lead frames it and sends it to the MOR lead; the work goes on around it, with a stand-in labelled. What the paused line said stands as history: Dubsar is paused (his direction of 2 December, relayed by the MOR lead: until the core is frozen, the tokens go to MOR, and Dubsar works where MOR needs it; after the freeze, Dubsar has the lot). The core is now one document, the MIR, in MOR's repository; his word of 27 December: "MIR needs a couple more drafts and will be ready to be tested by fire." Until he or the MOR lead calls:

- no session, draft or stranger's read starts;
- a Dub's held drafts stay on their branches, with the Dub's stand-in list (`reports/<dub>/stand-ins.md`) saying what each rests on;
- a Dub answers the lead's questions and reads what the lead points it to, in its window, without sessions;
- the roadmap says what comes when the call comes (`docs/plan.md`): Kišib and Dub on the MIR first, by his word.

## How a wave runs

His words: "Wave: leads coordinate, lead gives me prompts for the three teams below it, teams give me prompts for sessions, teams report to lead, lead and I go over findings and questions, ready the next wave…" And: "For the Dubs, I want to work in waves, assume that each Dub will then provide me the prompts that I then run in Code sessions."

1. The two leads exchange at the wave's start; the Dubsar Suite lead gives each Dub its part, from the roadmap.
2. Each Dub plans its part, cuts it into tasks a session can finish, and gives him one prompt per task, each in its own code box, with one line on what it is for and which can run side by side. Only prompts ready to run now are given. His words: "Never share prompts for sessions that are not ready to be run, save it somewhere for sharing later pls." The others are saved in this repository, in the Dub's `prompts.md` for that work, each saying what it waits for, and given once it is ready.
3. Sessions do the work and hand it back.
4. Each Dub reads every result, reruns or spot-checks its counts, and reports to the lead.
5. The lead and he go over findings and questions; the leads exchange at the wave's end.

A Dub's window stays light: it frames, prompts, checks and proposes. The heavy work is the sessions'. The lead merges; a Dub never does.

## The core, and what the Dubs read of it

- **The core is MOR's**, in MOR's repository. The text is the MIR, one document: a common frame and six chapters, Identity, Text, Envelopes, Money, Agreements, Development. The eight earlier texts (Agreements draft 26, Money draft 15, the header's draft 2, the MIRs of the other layers, the MICS) are superseded and kept in MOR's `spec/`; the Dubs' held drafts were written on them and name them.
- **What is pinned** is in `PINS.md` and only there: the texts the held drafts rest on, and the commit of the core the code here builds on (`MOR-REV`). The MIR is pinned when he says it is ready; a session reads the MIR before that only when its prompt says so, and builds nothing on it.
- **What left the core** is in MOR's `docs/lead/removed-from-the-core.md`: every feature that left, by chapter, with his line for it and what it can be rebuilt from. It is the list the lost features are rebuilt from (`docs/plan.md`, wave 1).
- **What the MOR lead has answered the Dubs**, in MOR's `docs/lead/notes/`: `2026-11-29-answers-dublaw-wave-4.md`, `2026-12-02-answers-dubsar-two-reports.md`, `2026-12-02-answers-dubsar-wave-5.md`, and `2026-12-12-answers-reactions.md`, which reads the three reactions to the MIR against the text and says for each case where it landed.
- **His principles and what stands now**: MOR's `docs/lead/principles.md` and `docs/lead/what-stands-now.md`, read at the latest main and cited by commit.

## Where things go

| What | Where |
|---|---|
| Prompts, results, reports, working files | this repository, on the session's or the Dub's branch, as a draft pull request, under `reports/<dub>/wave-N/` |
| Code | its own folder: cMIP crates under `cmips/<name>/`, Modules under `modules/`, the relay and home program under `relay/`, the browser build under `wasm/`, the apps and shared clients under `clients/`, checkers under `tools/<dub>/`; `retired/` is kept and never built |
| A Dub's report to the lead | `reports/<dub>/wave-N/report.md` |
| Questions for the MOR lead | `reports/<dub>/wave-N/questions-mor-lead.md`, one batch per wave |
| A Dub's reading of a MOR text asked by the MOR lead | `reports/<dub>/<name>-<date>.md` (as the reactions of 12 December) |
| What each held draft rests on | `reports/<dub>/stand-ins.md` |
| Work that must read the round's research copy | rare, and only when the lead asks: a session on his Mac, reading `_research/` only; its results come here, citing the data by path, never copying it |
| Short messages between the Dubs and the lead | through him, in a code box, ready to paste; one message says one thing and points to a file |
| What he keeps across Claude | the project, and only that: what he asks to see there |

Nothing of Dubsar's goes into MOR's repository: "a thing built on the core starts in Dubsar's repository, never in MOR's". The move is closed (15 December); the Dubs' old draft pull requests in MOR were closed with pointers, and everything they held is here (`docs/move/`).

## Every session prompt

It stands on its own. It carries:

- the wish, quoted, and his warning on Agreements, quoted;
- the ground: the commits and hashes `PINS.md` names, checked by the session and named in the result; MOR's `principles.md` and `what-stands-now.md` at the latest main, cited by commit; for code, `sh scripts/place-mor.sh` once after cloning, which places MOR's core beside this repository's files at the commit `MOR-REV` names;
- one task, what to read, what to produce, and where: branch `claude/<dub>-w<N>-<letter>-<short-name>`, files under `reports/<dub>/wave-N/<letter>/` or the code's own folder, a draft pull request, never merged by the session;
- how the result will be checked, and that a count is not a check;
- the rules that never bend (below), and the licence of what it writes (`README.md`).

**Which model.** His guide of 2 December, as he revised it the same day ("Yes, I rather have fable dream and verify and opus do the work"; both in `docs/decisions.md`), decides the Model line above every prompt. The lead's reading of it, to check:
- **Opus 5.5 by default:** the Dubs' windows and the sessions; building to a spec, counting, checking; every pass that writes answers already given; and every stranger's read but the last one.
- **Fable 5.2, summoned** for a named design question or a hard problem; its output is a spec Opus can execute without improvising.
- **Fable 5.1** attacks, researches, drafts a text's first draft or a real rewrite, and gives the last stranger's read before a text is put forward as final. Any other stranger is a fresh Opus: freshness matters more than the model.
- The lead's window runs on what he sets it to.

**To save tokens** (the lead's, to check): one pass per text per day, the answers gathered in between; fewer and bigger sessions; a Dub sends the lead reports and questions, never an acknowledgement.

Texts a session needs are in its prompt, in this repository or in MOR's; never only in the project.

## Questions

A question for him passes the MOR lead's gate first: apply MOR's `docs/lead/principles.md`. It reaches him only if those lines cannot answer it, and it names the line it fails on. Everything else goes to the MOR lead in the Dub's batch, through the Dubsar Suite lead. With him: plain language first, one question at a time, with the Dub's lean.

## Seams

Where two Dubs' work meets, they settle it by a seam act before anything is built: one path, one checklist, one warnings file (DubWeb keeps it). Each cMIP takes the form in `docs/dubs/cmip-form.md`, the thirteen parts DubLaw proposed in wave four. Its sources name Agreements draft 26 and Money draft 15; when the MIR is pinned, the lead repoints them with DubLaw to the MIR's chapters, tasks and answer words, before any cMIP is written on it.

## Rules every Dub keeps

- **Used is not checked.** A count of uses says a text was applied, never that it works. Say so beside every count. Counts come from code that can be rerun, never from reading.
- **The way out.** Leaving an identity, a home or a relay needs no one's permission; leaving an agreement follows the agreement, since agreements exist so that what was agreed is not left. A Dub's text says which of the two it is about.
- **Final.** A deliverable is final only after a session that has not seen the Dubs' reasoning has read it against its vectors and the acts, and every disagreement is answered in writing. **One stranger's read per set, no more** (his word of 30 December, 15:03: "Maybe we can look into batching strangers reads where possible. I am just afraid we might do too many of them."; before it, one per deliverable, his word of 1 December): a set is what is put forward as final together and read against one ground, a cMIP with the Modules under it, two rivals on one socket, the standard with the statement; a pass that places answers already given gets no new read; a second read only where the answers changed a text's shape, and then of that text alone. Fable 5.1 where it is the read before final. A cMIP alone gets one when its draft is put forward as final; a report gets one, of the whole report, and the sections it quotes get none of their own. If the answers change the text deeply, the lead decides whether a second read is needed; by default it is not. His words (1 December 2026): "How many strangers read are we gona do for a report? It’s a bit too much it seems". Nothing is released as media without his word.
- **Built on a draft.** Every cMIP says it is built on a draft, not a frozen core, states the task it plugs into, carries the warning, and keeps every stand-in in a file of its own, labelled, never folded into its text.
- **The core is the MOR lead's.** A Dub never changes the MIR. A flaw found while building is named plainly and sent to the MOR lead as a finding, through the Dubsar Suite lead.
- **Two rivals, equal care.** Where the roadmap sets two cMIPs side by side for one socket, the rival is built by a different Dub or session than the first, arguing for it in earnest; neither is the official one.
- **His words** are quoted exactly, typos kept, and kept apart from any Dub's suggestion. A Dub's lean is labelled as its own.
- **Act ids** are written as their first eight characters and an ellipsis in prose, in full in files.
- **Answer words.** In a cMIP's or a Module's text, *shown* is the word for what is worked out from acts held, and *valid*, *not valid*, *unchecked*, *not shown* are said of an act or a proof, in the frame's sense (the frame, §5); a text takes no answer word of its own. *Not asked* is a checker's word for a case a rule never reaches, never a text's answer (the Dubsar Suite lead, 31 December, on DubPay's question, to check).

## What never happens

No private key, signing words or key file is asked for, pasted or committed. Test identities only; regtest or signet only; no real money. No onion address, raw server address or port of a running service in this repository or the project; a public site name under `dubsar.org` may stand (his word of 12 December, `docs/decisions.md`). Nothing from the hosts' folders on his Mac; nothing of the round's research copy beyond counts, paths and act ids. The players' files are never touched. The author is "Nobody, allegedly", never another name. Before every push, the diff is checked for all of these. The Dubsar Suite lead merges without asking him and tells him after, a text only once it is final, its checks rerun by the lead, with green CI where CI exists; no Dub and no session merges.

## Superseded

This file replaced, on 29 November 2026, the common part of the constitutions of 20 November (`claude/MOR-dubsar-constitutions-after-round-2.md`, the project) and `_team/RULES.md` on his Mac. Each Dub's file replaced its constitution draft. The Dubs' files still speak of the Mac, of wave numbers and of the earlier texts in places; each Dub brings its own file up to date at the first wave after the call, and this file wins until then.
