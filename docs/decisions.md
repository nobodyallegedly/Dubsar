# Dubsar: what Nobody, allegedly, decided

*Kept by the Dubsar Suite lead. Exchanges read whole; his words quoted exactly, typos kept; what each exchange arrived at marked "to check"; any lead's wording labelled. Decisions about the core are in MOR's ledger (`docs/decisions.md` in MOR's repository), not here.*

## The current wish

His words (26 November 2026, 16:46): "We need to change the current wish to updating the core after the findings"

## 29 November 2026: Dubsar's own repository

The exchange about the repository itself, and what moves to it, is recorded whole in MOR's ledger, under "MOR is MOR; cMIPs and apps become Dubsar" (MOR pull requests 486 to 490), since it settles what MOR keeps. It is not copied here.

With the Dubsar Suite lead, the same evening:
- He: "A Dubsar repo?" Then, to the lead's lean (a private repository, after the form pass, put to the MOR lead first): "Yes. The current repo is a mess. I think that the release repo might be a copy of a cleaned version, to decide later"
- To the lead's question whether the relay program stays in MOR (both leads' reading: yes): "Relay software is a community implementation, it should be Dubsar. There is no single way to do it."
- He gave the link to this repository, then, to the lead's question whether to lay its ground before the form pass: "Ok, more room and a clean slate to organize yourself"
- To the lead's account of the ground laid, which had called the repository private (the lead's word, from its earlier lean): "The repo is public, we build in the open"
- *Arrived at (to check):* Dubsar has its own repository, public: Dubsar builds in the open; the relay program moves to it; its ground (this file, `README.md`, `CLAUDE.md`, `PINS.md`, the licences) is laid now, with no code; everything else moves after the form pass on Agreements, in the leads' five steps. Whether a release repository is a cleaned copy is for later.

## 29 November 2026: the licences

The lead had copied MOR's licences into the repository's ground without asking. He: "I did not set the license yet, did not know what to chose" The lead set out three choices (MOR's, permissive; copyleft; mixed), with its lean, MOR's. He: "Because of the apps I’d say copyleft" The lead asked whether copyleft covers the whole repository or the apps only, leaning apps only. He: "Apps only. The cMIPs and modules can have the same license as MOR"
- *Arrived at (to check):* the suite's apps under the AGPL, version 3 (the lead's choice of copyleft licence, for apps that run in browsers and on servers); cMIPs and Modules under MOR's licences (MIT or Apache 2.0; CC BY 4.0 for texts). The relay program, the shared clients and the tools were not named in his answer; the lead files them with the cMIPs and Modules, as the "apps only" choice reads, for him to overrule.

## 29 November 2026: who merges

The lead explained that a public repository can be read by anyone but changed only by those he invites, and offered branch protection on `main`, so that every change would need his approval. He: "No. The leads to the merging" The lead read it as the leads merging on their own and wrote that into the instructions. He: "Well, we always agree it’s time to merge. But I do not merge, Claude does"
- *Arrived at (to check):* no branch protection. A merge happens when he and the Dubsar Suite lead agree it is time; the lead does the merging, with green CI where CI exists. No Dub and no session merges.

## 30 November 2026: merging without asking

After a day of the lead asking "Shall I merge?" for each finished piece, and his answers "Yes pls", he said: "I feel left out… ha" The lead answered and offered to explain the work in plain words. He: "You know what, merge without asking me"
- *Arrived at (to check):* the Dubsar Suite lead merges without asking him, and tells him after. The lead's own limits on it (the lead's, not his): a text merges only once it is final by `docs/dubs/common.md` and the lead has rerun its checks; green CI where CI exists; no Dub and no session merges.

## 30 November 2026: the open-offer investigation's measure

The MOR lead gave Dubsar the investigation of how an open offer gives each taker their invoice ("Give it to Dubsar, they deal with it", in MOR's ledger). DubLaw asked him, through the lead: "Are an open offer's Terms, with their price, already the invoice?" He: "From a money layer point of view, no it is not the invoice. It is a condition that points to or creates one I believe" (recorded in MOR's ledger and in DubLaw's answers-him.md). The lead passed it to the three Dubs, leaning on one candidate ingredient. He: "Keep in mind. We’re doing this exploration to see if the core is missing something to make it elegant"
- *Arrived at (to check):* the measure of the investigation is elegance (how many acts and signers per taker, what is said twice, who must be online, push and pull rails alike), not whether a candidate can be made to work; "nothing is missing" is a valid answer.

## 1 December 2026: layer dots in the apps

To DubWeb, his words exactly: "Idea for the Dubsar apps: color coded dots that show the layers involved."
- *Arrived at (to check):* an idea for the shared standard, not built. DubWeb's lean (its own, not his): one dot per layer an act touches, a sub-act's target included, each carrying its layer's initial (I, T, E, M, A, D) so colour is never alone; the dots say which layers are involved, never a status, which stays in the three words beside them.

Then, to the lead: "Also, MOR has separate acts, but when they interact with each other via agreements the apps could show it as one unique item that evolves"
- *Arrived at (to check):* an idea for the apps, not built. The lead's reading (its own): the acts stay separate and none is updated; the app gathers the acts tied to one agreement (its Terms, assents, invoices, receipts, invoice ends, endings) into one item whose state it computes from them, and shows that it is assembled, from which acts, and what it cannot see.

Then: "Of course, if the user wants to see the actual acts it can access them via a list screen"
- *Arrived at (to check):* the evolving item has a list screen behind it, showing the actual acts it is built from.

## 2 December 2026: which model for which work

His guide, quoted whole:

> Model selection guide — MOR / Dubsar
>
> Default: Opus 5.5 executes. Everything below is an exception you request explicitly.
>
> 	•	Fable 5.2 — leads and problem-solvers (MOR Lead, Codemeister, Dubsar Lead, DubLaw, DubPay, DubWeb). Use for architecture, hard reasoning, multi-step technical problems, and anything where the spec doesn't exist yet. Output of a 5.2 role is a spec precise enough that Opus can execute it without improvising.
> 	•	Fable 5.1 — MOR Research, and the adversarial reviewer. Use when the task is to argue back, find the hole, or read a structure someone else built and say where it fails. The reviewer must not have produced the work it reviews; request it fresh.
> 	•	Scribe — Fable 5.1 for any text that extends an existing constitution or MIP (voice continuity). Fable 5.2 may be tried on a fresh document; compare before adopting.
> 	•	"A stranger should read this" — that is the reviewer role, not a different Scribe. Request Fable 5.1 with no prior context, and give it the document, the constitution it must conform to, and the question to answer.

- *Arrived at (to check):* every Dub session prompt names its model by this guide (`docs/dubs/common.md`, "Which model"). The lead's reading of how it maps onto Dubsar's sessions is labelled as the lead's there.

The lead noted that DubPay's stranger's reads so far (the four Money cMIPs, the open-offer report) ran on Opus, before the guide, and leaned not to rerun them. He: "Yes, only for new material."
- *Arrived at (to check):* the guide applies to new material; nothing already read is rerun for it.

## 2 December 2026: the model guide, revised

In MOR's ledger, "Fable dreams and verifies; Opus does the work" (17:18–17:19, MOR PR 548), read whole there. He: "We need to find out where opus can replace fable, at this speed we win’s last 3 days" The MOR lead set out where Opus can take over and that the number of passes costs more than the model. Asked whether to write it into the guide: "Yes, I rather have fable dream and verify and opus do the work"
- *Arrived at (to check):* Fable dreams and verifies; Opus does the work. The MOR lead's reading and its working practice (one pass per text per day; reports and questions, not acknowledgements) are in `docs/dubs/common.md`, "Which model", labelled as the lead's.

## 2 December 2026, evening: until the freeze, Dubsar works where MOR needs it

Relayed by the MOR lead (19:39), in the MOR lead's words, not his; his own words are for MOR's ledger: "his direction, relayed: until the core is frozen, the tokens go to MOR, and Dubsar works where MOR needs it; after the freeze, Dubsar has the lot."
- *Arrived at (to check, against MOR's ledger once it carries his words):* from 3 December, no new drafts, sessions or strangers' reads on Dubsar's side unless the MOR lead asks; the runs planned for 3 December are held. One thing asked, without sessions: each Dub lists every stand-in its drafts still rest on (`reports/<dub>/stand-ins.md`). The Dubs are called again for the MICS and Development drafts, the freeze test suite's scenarios, and the rest of the move.

## 10 December 2026: two things for when Dubsar is called

Relayed by the MOR lead; Dubsar stays paused, no sessions asked.

1. His words, as the MOR lead quotes them: "I think it's worth encouraging Dubsar to look into "self hosted aggregating relays for the user's needs"". The MOR lead's gloss, not his: a relay a user runs or chooses for themselves, which gathers what they follow and serves their devices, so a device keeps few connections open.
2. Background, the MOR lead's reading, not his words: the Nostr outbox research (MOR pull request 566, `docs/research/nostr-outbox-model-first-phase.md`) is Dubsar's to read. The first hop from an identity to its home is not the core's; the app's way of sharing an identity with a pointer to its home is the right direction, and its form is a cMIP's. Indexers, where someone wants them, are built on top, and being listed is by a user's own agreement.

- *Arrived at (to check):* both are kept for the first wave after Dubsar is called. The lead's note on where they land (its own): the aggregating relay is a relay and home program's shape, with DubWeb's "finding and reading" and "homes and the way out"; the pointer's form is a cMIP, DubWeb's with DubLaw where being listed is an agreement.


## 11 December 2026: what Dubsar needs by the release

One exchange (19:44–19:59), read whole; Dubsar stays paused, nothing here starts a session. The lead had offered a pick of things to work on.

He: "Interesting options. Now, reassess thinking about the release. What Dubsar needs to have by then… with all of agreements needing cMIPs I think it would be key to draft a few documents are the key ones we include in the suite. It’s a set of examples of how agreement can be used tied to real cMIPs but exposing the rationale."

The lead proposed five examples (a sale to anyone; a shared work; a group that decides; a sale gone wrong; selling for someone else) and asked whether five is the right set. He did not answer that; he went on:

"We don’t have a good long form reader yet now that I think about it." "There is a begining of it on the website, but none in the apps. Dub is the right place, and then also in Ummia."

"Maybe give it a look now, either you, a dub or a session. See what was already built for the website." "Also, the repo needs an interface… MOR already provides the branching but we need a simple way to navigate it for devs."

The lead looked (MOR `clients/longform`, `clients/reader`; read, not run) and asked which navigating he meant. He: "Yes, let”s focus on the planning. FYI we’re at Envelopes of the final draft, still money, agreements and development to draft. We’re not editing, we are truly writing new drafts using all we have learned the past few months." "For Ummia, I meant navigating the branches and forks. The final document is rebranded as MIR, one document that contains everything, the overarching specs, and the layers one by one. MOR2 will build from that document, hopefully from a community, branches of sections of the document, forks of full documents… MOR repo. What it needs in Ummia is a way of navigating the development and track the tree."

The lead proposed a tree view and a note to the MOR lead. He: "I don’t think we need to see the tree. We need to be able to navigate it. The best way to do so is to control via cMIPs and a well made app how people interact with the core document. Who forked it? How many people? Where can I read their fork? Was their fork forked too?"

Asked whether to write the MOR lead a note on what a branch must name: "No need for the Mor lead. You can use envelopes the way you wish."

- *Arrived at (to check):* three things for Dubsar by the release, none started: (1) example agreements, each tied to real cMIPs and showing the rationale, the set not yet settled; (2) a long-form reader in the apps, Dub first, then Ummia; (3) in Ummia, a way to navigate the branches and forks of the MIR, by cMIPs and the app, with no picture of the tree, answering his four questions. For (3) Dubsar builds on Envelopes as it sees fit and asks the MOR lead for nothing.
- *The lead's, not his:* the order (the reader first, since it rests on Text alone; the examples after the new Agreements part); Edubba as a third place for the reader; that "how many" can only mean as many as the relays asked know of.

## 11 December 2026, later: Dubsar's part in showing what MOR can do

The same evening (21:28–22:01), as items were added to `docs/plan.md`, where his lines on each item are quoted. On the state of the MIR: "Money and agreement have been drafted, you contributed, they now only need the trim. Development needs a couple of additions but it was always the cleanest layer in the specs." "A few things that were in other layers got moved into agreement too" Then:

"So Dubsar become key in demonstrating what MOR can do, because even the basics I had in mind now need to be built above, and can be done so in multiple ways.

MOR aims to become a battleground for ideologies"

- *Arrived at (to check):* nothing decided beyond the plan's items; his words are kept here as the frame Dubsar works in.

## 12 December 2026: the move resumes, before adversarial review

Relayed by the MOR lead (13:39), who quotes him; his own words are in MOR's ledger: "We need to finish the move to free you from that" and "Before adversial review". The order, in the MOR lead's words: the MIR's closing pass, then the move, then adversarial review. Nothing is removed from MOR until Dubsar's checks are green and he says so.

The Dubsar Suite lead reported where the five steps stand (`docs/move/status-2026-12-12.md`) and proposed, to free the MOR lead before the closing pull request, that once Dubsar's checks run the clients' tests, MOR's checks stop running them, nothing being removed by that. Relayed by the MOR lead (13:44): his answer, 13:43, "Agreed".

- *Arrived at (to check):* step 3 may start (the MOR lead, 13:43): copied from MOR's main at `1b977624` as it is, the core pinned at the same commit, `wasm/` taken whole. Once Dubsar's checks run the clients' tests (step 4), the MOR lead changes MOR's workflow, when the Dubsar Suite lead names the green run. "Green" means: what passed in MOR at the copied commit passes here on the same core; it does not mean the moved code speaks the MIR (both leads; to be said in the closing report).

## 12 December 2026: which addresses stay out of this repository

During step 3 of the move, the lead found the two test homes named by hostname in two README files, and asked him: "The clients name `dubsar.org` addresses in many places (the reader, the apps' web clients, the homes), and they are already public in MOR's repository. Should Dubsar's rule keep every `dubsar.org` hostname out, or only addresses that aren't meant to be public (the onion, raw server addresses, ports)? I'd keep the public site names and leave out only the second kind, but it's your security rule, so it's yours to say." He (13:49): "Agreed"

- *Arrived at (to check):* public site names under `dubsar.org` may stand in this repository, as they stand in MOR's. An onion address, a raw server address and a port of a running service stay out. `CLAUDE.md` carries the reading beside the rule. The onion-shaped string in the relay's tests is a made-up value (its checksum does not hold), and stays.

## 12 December 2026: releases publish from Dubsar

After step 4 of the move, the lead proposed four points on releases to the MOR lead (`docs/move/step-4.md`, "What is next"; the proposal of 15:43): the apps' releases publish from Dubsar, the `built/` folder here being the release; the checks that compare a server with a release need no change; the six release workflows stay switched off until the first app mended for the MIR, then started by hand only; the six places that name MOR's repository as "the code" are repointed at the mending. The MOR lead (15:55) agreed with the last three and with "started by hand only, never on a commit message", and left the first to him. The lead asked him: "do the apps' releases publish from Dubsar from now on?" He (15:58): "Yes, the apps , modules, cMIPs and such will be published on Dubsar. The MOR repo and the website will point to each other"

- *Arrived at (to check):* the apps, Modules, cMIPs and the like are published from Dubsar's repository. MOR's repository and the website point to each other; how and where each link is written is not settled here. The release workflows stay off (`docs/move/workflows-from-MOR/`) until the first mended app, and are started by hand only.
