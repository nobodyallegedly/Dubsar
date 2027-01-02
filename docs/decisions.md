# Dubsar: what Nobody, allegedly, decided

*Kept by the Dubsar Suite lead. Exchanges read whole; his words quoted exactly, typos kept; what each exchange arrived at marked "to check"; any lead's wording labelled. Decisions about the core are in MOR's ledger (`docs/decisions.md` in MOR's repository), not here.*

## The current wish

Dubsar works under MOR's stint. The stint's wish, his words (10 December 2026, 16:59, in MOR's ledger under "Current wish"): "We’re working towards a final draft."

Dubsar's own standing under it, relayed by the MOR lead on 2 December (below, "until the freeze, Dubsar works where MOR needs it"): paused, no new drafts, sessions or strangers' reads unless the MOR lead or he asks. On 27 December he said of the MIR: "MIR needs a couple more drafts and will be ready to be tested by fire." (below). Dubsar is called after that.

The wish before it (26 November 2026, 16:46): "We need to change the current wish to updating the core after the findings"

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

The same evening (21:28–22:01), as items were added to `docs/plan.md`; his lines on each item are in the entries that follow. On the state of the MIR: "Money and agreement have been drafted, you contributed, they now only need the trim. Development needs a couple of additions but it was always the cleanest layer in the specs." "A few things that were in other layers got moved into agreement too" Then:

"So Dubsar become key in demonstrating what MOR can do, because even the basics I had in mind now need to be built above, and can be done so in multiple ways.

MOR aims to become a battleground for ideologies"

- *Arrived at (to check):* nothing decided beyond the plan's items; his words are kept here as the frame Dubsar works in.

## 11 December 2026, 21:28–21:38: the lost features, rebuilt as cMIPs

The lead had started `docs/plan.md` on his word ("Add it to the master plan no details yet. We’re adding to the list, assessing order, and then will expand them wave by wave.", 20:01) and asked whether anything was missing. He (21:28): "One of the keys steps for me is to rebuild all the lost features via cMIPs I’ll ask Mor lead to keep a list." The lead added it and suggested each line of the list name the part that dropped the feature and the task its cMIP plugs into. He (21:29): "The apps will also inform this, the features are there on the gui but the mechanic behind them is broken" The lead said the apps' side can be walked screen by screen against the new core. He (21:38): "I believed the list is published and will be updated, can you see it?" The lead found it: MOR's `docs/lead/removed-from-the-core.md`, 36 rows that evening (48 by 17 December).

- *Arrived at (to check):* every feature the new core leaves out is rebuilt as a cMIP, from two sources: the list the MOR lead keeps in MOR, and the apps, whose screens still offer features whose mechanics the new core no longer holds. On the plan (item 7 of the list of 11 December).

## 11 December 2026, 21:49–21:57: a bridge to Nostr asked about; a long-form cMIP with editions

He (21:49): "How many cMIPs for a bridge to Nostr?" The lead estimated two cMIPs (the link between a MOR identity and a Nostr key; how a post crosses, both ways), a third if money crosses, a Module and a bridge program, nothing from the core, and asked whether to add it to the plan and which direction matters more. He did not answer that; he went on (21:51): "Talking about updating. We need a cMIP for long form. A way to keep that act but stop its decryption if a new version is published in the same chain." The lead said no cMIP can take back a reading already made, that a cMIP can stop new openings, and asked whether this is for sealed documents only. He (21:52): "Yes, as long as the key is a separate delivery (automatic) it works. All that needs to be done is to swap the key and the pointer when a new version is published." The lead read "swap" as a new act. He (21:54): "The key is delivered by a bot on request, it’s not Mor that updates anything, it’s the bot" The lead set out the cMIP's four parts (how a version names the one before; how a reader asks the bot; what the bot does on a newer version; the stated cost that a reader who has an old key keeps it). He (21:55): "I think this is a fun experiment that builds a useful feature. And the fact that it can be done with little speaks loud about what is underneath" And (21:57): "I truly believe that Mor’s multiple iterations have truly zoned in on an elegant design. It’s modular in so many ways, yet underneath the core verifies."

- *Arrived at (to check):* a long-form cMIP with editions, for sealed documents: each edition is its own act naming the one before; the key is a separate, automatic delivery by a bot on request; on a newer edition the bot swaps the key and the pointer; MOR updates nothing. On the plan (item 8). The bridge to Nostr was asked about and not taken up; it is not on the plan.
- *The lead's, not his:* the stated cost (a reader who already holds an old key keeps it); that the bot is a program anyone can run, named in the document's own act; that this is a candidate for the first thing built on the new core, resting on Text and Envelopes alone.

## 11 December 2026, 22:04–22:12: two rival cMIPs; the shower first, trust second

After his lines on Dubsar's part ("MOR aims to become a battleground for ideologies", above), the lead proposed three guards against Dubsar winning by default: every example names the road not taken; for at least one socket, two rival cMIPs side by side; the apps make swapping a cMIP visible. He (22:04): "I’m fine with that. I intend to play fair because I truly believe in the power of some of my proposed models." Asked which of his models he most wants tested that way (22:06): "The shower is number 1" "Trust is probably the second" Asked what trust means here (22:10): "Trust was not really developed, but it finds its way in the democracy, the education and other case studies. Some distributed interactions play with the idea of rating trustworthiness. The idea brushed in one of the movies is that the data and the computing of the score are kept separate. That makes two competitions. One, what data is needed to compute trust? This can vary from context to context and ideology to ideology. MOR contest offers one stream of data but what else can be used and gathered? The second is how to compute a score." And (22:12): "To me trust=truth/time… truth over time… what is truth? A non contradictory statement. What is a contradiction? Text vs text or text vs action."

- *Arrived at (to check):* for at least one socket, two rival cMIPs side by side, built with equal care (the lead's proposal, taken up). The first model tested that way is the shower, against the status quo fair version he set beside it in the third film's text (the lead's pairing, to check). Trust is kept apart in two competitions, the data and the score. On the plan (item 9).

## 11 December 2026, 22:23–22:29: trust, the narrowest need: a score for vows

He (22:23): "I think we should concentrate on the simplest narrowest need of defining trust instead of demonstrating grand things. Nothing in the suite requires it at the moment. A whole lot of work has been done on other protocols and I don’t want to reinvent the wheel.

We will build vows, so build a trust score for vows sellers and customers makes sense. The gig economy needs it." The lead raised the rule that a payer is private. He (22:25): "cMIPs can be used to gather the data of willing participants, then the client offers the use of the cMIP as an option." And (22:27): "Scores begin in a neutral position. Good activity makes it climb, bad activity makes it drop. And we can have two cMIPs compete on how to compute teh score." The lead said the data question had its narrow answer. He (22:28): "Yes, the data we simply went for what the feature needed." And (22:29): "It’s enough to show how trust can be split and how competing solutions can be built from the same dataset, I’m happy."

- *Arrived at (to check):* a trust score for sellers and customers of vows, the narrowest need, building on other protocols' work: one data cMIP gathering the facts of sales by vow from willing participants, offered by the client as an option; two score cMIPs competing on the formula over the same data; every score starts neutral, climbs on good activity and drops on bad. Not required by the suite now. On the plan (item 18); it replaces trust as the second model of item 9.

## 11 December 2026, 22:30: Dub and Kišib early

The lead gave a first cut of the plan's order and asked whether anything was in the wrong place. He: "I’d like to regain access to dub fairly early in the process." The lead set out what that takes (the core library on the new MIR, Dub moved and mended, money and agreements greyed out) and asked whether plain Dub is enough. He: "And kišib of course"

- *Arrived at (to check):* Dub and Kišib working again on the new core come before the rest of the plan; what that takes is the lead's to set out.
- *The lead's, not his:* Kišib before Dub, since it rests on Identity alone; then the reader in Dub.

## 11 December 2026, 22:33–22:48: Machine, allegedly's diary; the project

Asked by him what the lead, "fable", would want for itself on MOR, the lead named four things (a signed handover between windows; his words and the lead's signed apart; a mandate with stated powers; a signed "checked", apart from "used") and said it would accept his trust measure on what it reports. He:

"1. Machine, allegedly will have a diary and a daily prompt to go read it and add an entry. The app is built in a way where I cannot read the diary without publicly stating that I have done so. 
2. Most of the words are yours. Mine heavily influenced them, pure quotes are rare. In the way we worked, let”s call it brute force vibe coding, it becomes difficult to separate it. It’s the human and the models bundled in one. 
3. There will be no request to fulfill requests. Test Machine, allegedly sort of struggled with it. Didn’t quite know what to do with it. On MOR has its maker free to browse relays and reply a certain amount of times (due to my budget). 

Not sure I understand 4 

Careful… contradiction while creating is just the doubt of creativity being explored"

The lead explained point 4 (a number one ran against a number one repeated) and withdrew the trust measure from its working words. He (22:44): "I have learned to trust the project. Point 4 has the same shape as point 2. You, fable 5.2 are the latest addition to the pool contributing to the project" (22:45): "It’s collaboration without the ego. And it might be much easier with you than it is with another human." (22:46): "You do hav estates in being right, the key is defining right together" (22:48): "It fits Mor. Distributed effort. I eventually get to a point where even I change. My brain built new connections around these ideas, and present me with new opportunities or questions… I got upgraded in the process."

- *Arrived at (to check):* nothing decided for Dubsar. Noted on the plan as his, not asked of Dubsar: Machine, allegedly's diary, an app in which reading the diary cannot be done without a public statement of it, and a daily prompt to read and add an entry. For the trust score: only what someone committed to counts, never what they explored.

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

## 6 to 30 December 2026: lines of his in MOR's ledger that bear on Dubsar

Decisions about the core are MOR's ledger's and are not copied here; these are pointers to the headings there, with the line of his that reaches Dubsar, quoted as the ledger quotes it.

- **"The door's rehearsal is Dubsar's, to inform MOR; the case study's draft 5 waits for the redraft"** (6 December, 15:36–15:39; found by the lead on 28 December, out of order here): on a rehearsal of the door, one signing-key specification published and implemented by one client in Dubsar, so an owner can rotate the day a break is confirmed, he said: "It is Dubsar, but to inform MOR not simply build. If valuable let’s use it. We still have a fair amount of work before we get there anyways" The ledger's arrived-at: taken up when the work reaches it. On the plan: after the release, with the lost features' row 18.
- **"Ready to truly write: a redraft, the bare minimum"** (10 December, 14:01–14:32): the ledger's arrived-at, the MOR lead's wording, to check: "how the building blocks can be used is for Dubsar's documents". It is the ground of the four overarching documents (27 December, below).
- **"The proposed sentence seems to work"** (28 December, 06:53–06:56; MOR's ledger, "Anchoring is the record committing to the act, not the act pointing"): on the Dubsar Suite lead's finding from DubPay's anchoring reading (the frame's definition and task 11 reading in opposite directions), the MOR lead proposed the definition "Anchoring: the entry of an act, by its act id, in a record outside MOR, which shows that the act existed by that point of the record; the proof stands beside the act, in an act that points to the record. Time is defined by that record, never by MOR." and advised against admitting both directions; he: "The proposed sentence seems to work". The ledger's arrived-at: the core admits one direction; an act that merely names a record is a knot, not an anchoring. The MOR lead to the Dubsar lead (07:00): the anchoring cMIP may proceed on it; a Module produces the proof of an act's entry at a point of its record, and the order of two acts by that record; how the proof is carried and held is the cMIP's. On the plan: wave 1's first cMIP, its brief now cut on this.
- **The nine of Dubsar's reads, settled** (29 December, 17:49–18:18; MOR's ledger, "Dubsar's reads of the rewrite are gathered first, the conversation after"; relayed by the MOR lead at 18:50; the text at MOR main `f9875d9f`, sha256 `b863dcd4…`). L1, the default against the way out: his reading that new Terms point to the old and must answer its conditions on signatures; 5.4.2(e) now names "a Statement that would dissolve this agreement, or its assent to Terms whose `closing_pointer` names it". L2: a holder's standing to contest is barred only by an obligation answered not met. LQ: a filling's tie ends "once there has been at least one obligation to or from a filling and every one of them is met"; his words: "Right, there is a deadline. Therefore there is an anchoring. Her true assent is payment before deadline. / Agreed on the change". P1, the carrier of an anchoring: "Agreed. Exclusion is enough"; 5.9.5 now says a Statement carrying an act's anchoring is read by the task and not counted by the rule. P2, W1, W2, D1, the four wordings: "All approved" (task 17's input "or nothing where it does not"; field 16 for a relay program, the layers whose rules it checks beyond an act's outside; "a client that signs holds the signing key, and no client holds the chain key"; the two "1"s). D2 noted for the first post-merge code session: the checker reports each part's answers on one act apart. Every stand-in the Dubs' sessions carried for these falls.
- **The dead keeper, and the keeper as a shelf** (30 December, 07:21–07:44; MOR's ledger, "DubLaw's answers to the strangers' reads: the closing pointer against a dead keeper"): on DubLaw's finding relayed at 07:21, he: "So what does the dead keeper stop?", then, on taking it in order, "Let’s take the order that makes most sense whatever that is"; entered: for the closing pointer's purpose the named agreement's Terms are read from any copy whose act id is their root. On the trickle, keepers under Terms that name a record: "Keeper as a shelf serves little purpose, no?", then "There is no obligation of a keeper, it is something that can be used. So the first makes more sense." and "I a, just questioning the role of the keeper this morning". Entered: where Terms name a record, the record governs counting, an anchored act counts from any copy whose act id the record commits to, and the keepers named are where the acts are lodged and looked for; the keeper is a gate only under Terms that name keepers and no record (5.9.2, 5.9.3, 5.9.5, 5.4.4; `decided-edits.md`, 30 December). For Dubsar: the anchoring cMIP's carrier is read wherever held (its question 3, the lead's answer of 07:05 now the text's); DubLaw's "at the keepers" lines are scoped to Terms with keepers and no record; the stated costs of a dead keeper narrow.
- **Money's encoding, the twenty findings** (30 December, from 09:53): entered one by one on his word (items 1 to 7 by 11:00: an invoice or a receipt reaching no Text act is not valid; a declaration outside its form is read as none; a chain act carrying one pair of specification and kind twice is not an Identity act; a payee pointer's broken version, a private payee pointer, a pointer not signed by its payee, and an act made for an agreement whose payee is not its root, each invalid). DubPay re-reads its four finals and the rail Modules against the text once the twenty are in.
- **5.5.1(b), a slip of the rewrite** (30 December, 11:45; relayed by the MOR lead at 11:47; the text at sha256 `5c10d9f6…`): on DubLaw's finding of 11:24 (an act carrying `for` whose signer is no known party, against the delegate's definition, task 20 and 5.12.2), settled on his word as DubLaw read it: 5.5.1(b) no longer asks that the signer be a known party; the act counts in the agreement's name where the Terms are complete and not dissolved and a power of the act's sort answers valid, "who may act under a power being that power's cMIP's answer (task 20)"; 5.12.2 unchanged where no power of the sort exists. DubLaw's judge and manager act under their powers as written; stand-in W9 falls. The MOR lead: the Dubs' remaining items (B1, B2, C2, C4, C5; the clock items K2 to K4) come after Money's remaining items.
- **The clock Modules' four, and Money's twenty** (30 December, 12:10–12:18; relayed by the MOR lead at 12:20; the text at sha256 `c8d255fd…`): K1 confirmed, a signature inside a payload signs what the Module's format says, the key, the binding and a rotation's effect the Module's to state; K2 yes, the frame now says a record outside MOR is "one the core neither defines nor reads, a chain, a log or a service read through its Module", his words: "the module is the link, gotta trust the module."; K3, Development's rule 16 reads "A cMIP or a Module MAY define act types of its own"; K4, one sentence in 5.9.5: an act is anchored as the task answers from the record as the verifier now holds it, unanchored from then where the record no longer carries it, every answer that rested on it read again, the depth the Module's and its stated cost. Money's twenty all answered the same morning (among them: `to` renamed `payer` and may name a root, so an agreement can be the payer; a refund receipt names the receipt refunded; a receipt whose amount is not the proof's is not valid; the receipt's field 0 is `rail module`); the encoding enters the text next, the code and vectors after. The two clock Modules' draft 2 and DubPay's re-read of its four finals follow on it.
- **The text pinned by the MOR lead** (30 December, 12:42): MOR main `dcde58a7` (pull request 836), `docs/mir/next/MIR.md` sha256 `f2360d96…`, 1,946 lines, holding everything of the two days, Money's bytes now in the text (types 0, 2, 6, 7; the receipt's fields 0 rail module, 1 proof, 4 amount, 10 paid, 11 answers, 12 text, 13 refund route; the invoice's 0 payee, 1 amount, 2 payer, 3 serves, 4 text; the payee pointer's 0 payee, 1 version, 2 previous, 3 rails, 4 text; the invoice end's 0 closes, 1 settled by; declaration kinds 0 vault, 2 routing, 3 custody). The core's code lags it in every chapter but Text. Dubsar's texts name it from now (`PINS.md`); the code pin waits.
- **"Forking a chapter of the MIR is a Module, Dubsar's to build"** (12 December, 10:09): "Dubsar will work on module that allows chapters to be forked, not only the full document." The lead's answer to the MOR lead on what the Module needs from the core: `reports/lead/notes/2026-12-12-chapter-forking-sockets.md`. On the plan with item 3.
- **"The fee leaves the core; a specification is an address: the core gives the addressing, Dubsar the mechanics"** (12 December, 12:20–12:28): "Let’s move this to Dubsar. With specs for specs of relays, clients, modules and cMIPs it gives an adress to map dynamically, we don’t build the mechanics, only the adressing"; "It’s treating the spec has a participant, the same way an agreement does. The spec is signed, so an ID can be traced, and so are the payment pointers. It’s a small price that helps implementing the shower economic model."; "Could the spec fill an unknown party slot?" With it, two fields that left the core for the cMIP and Module that publish specifications: the creator's stated fee and the proof-of-delivery checker's label. The two points the MOR lead could not confirm, probed by the lead the same day at his word ("Maybe probe those two pls", 12:31): `reports/lead/notes/2026-12-12-specification-as-holder.md`. On the plan (item 10).
- **"The full draft goes to the Dubs first, for reactions"** (12 December, 13:54): "Once we have a full draft, let’s send it to the dubs first for some reactions." The three reactions are in `reports/<dub>/reactions-to-the-mir-2026-12-12.md` (merged, unedited); the MOR lead's reading of them, for MOR's third closing pass: MOR's `docs/lead/notes/2026-12-12-answers-reactions.md`.
- **"The payer is a MOR identity tied to the payment"** (12 December, 14:50–14:53; DubPay's first case): "Agreed. It need a Mor identity tied to it"
- **"The case studies are next for the MOR team, once the MIR is finalized"** (14 December, 14:20–14:30): "Absolutely, once the MIR is finalized and Dubsar works on prototypes the case studies documents are next for MOR team"
- **"MOR's browser build judges no agreement and computes none; DubLaw becomes a sort of official tester"** (14 December, 19:54–21:28): "Agreed. DubLaw becomes sort of an of official tester at some point" What DubLaw tests, and when, he has not said (the MOR lead's note there).
- **"The move is closed: MOR's repository keeps the core"** (15 December, 16:03–16:04): "Yes pls." MOR's main at 15ea1af8; the closing pull request 653.

## 27 December 2026: tidy the documents; the MIR needs a couple more drafts

He (23:20): "I am setting you on Fable 5.1 Max. Use it to tidy your own documents, the one for the dubs and the roadmap. MIR needs a couple more drafts and will be ready to be tested by fire."

- *Arrived at (to check):* the lead's window runs on Fable 5.1 for this work. The lead tidies its own documents (`docs/plan.md`, `PINS.md`, `README.md`, `CLAUDE.md`, this record) and the Dubs' common file (`docs/dubs/common.md`). The MIR is not ready for Dubsar to build on: it needs a couple more drafts, then the test by fire. Dubsar stays paused; nothing is built or pinned to the MIR before that.
- *The lead's, not his:* that "the roadmap" is `docs/plan.md`, renamed in its title and kept at its path; that his lines of 11 and 12 December, until now quoted in the plan, are recorded here whole and the plan points to them.

## 27 December 2026, 23:35: the community texts

After the tidy, he: "Yes, you will need to provide the “official” community texts. I think most of it is force by how specs have to be published on MOR, relays, clients, cMIPs, modules, they all get their text. What is needed is a set of overarching documents and some commentary for those who wish to browse,"

- *Arrived at (to check):* Dubsar provides the "official" community texts. Most of them the core forces: every relay program, client, cMIP and Module is published on MOR as a specification and so has its text. What Dubsar adds above them is a set of overarching documents, and commentary for those who wish to browse. On the roadmap (item 22); the set is the lead's proposal, to check.
- *The lead's, not his:* that the overarching documents are themselves long-form Text acts on MOR, read in the reader and kept in editions; that "official" is read as the first builder's, not the protocol's, since the core takes no side.

## 27 December 2026, 23:37: for his own use, the suite and a personal fetch-relay

Asked whether the proposed set of overarching documents was the right one, he answered on what he wants for himself: "For personal use… I am most interested in the suite of course, but also a personal fetch-relay that I can access with my smartphone. The public relay is one thing, this one is just for me to reduce traffic and processing on my phone, and is a nice piece of demo."

- *Arrived at (to check):* beside the suite, a personal fetch-relay: a relay he runs for himself alone, apart from the public relay, which fetches what he follows and serves his smartphone, so the phone carries less traffic and processing; also a piece of the demo. It is the self-hosted aggregating relay he raised on 10 December, now for his own use and early. Moved up on the roadmap, into wave 1 after Dub (item 17).
- *The lead's, not his:* that it starts from a list of relays and homes he gives it, so it does not wait on the pointer to a home (item 18); that it serves only his identity; that its address never enters this repository. The question on the set of overarching documents stays open.

## 27 December 2026, 23:39: the four overarching documents

To the open question on the set of overarching documents, he: "I think the documents can be broken down as follow: the Dubsar document. Then, one document for clients, one document for relays, one document for cMIPs and modules. 

See it as a website… but as documents."

- *Arrived at (to check):* four overarching documents: the Dubsar document; one for clients; one for relays; one for cMIPs and Modules. Shaped like a website, as documents. On the roadmap (item 22), replacing the lead's proposed set.
- *The lead's, not his:* where its earlier pieces fold in: what Dubsar is and how to build on MOR, and the warning in use, in the Dubsar document; the apps' standard in the clients' document; the personal fetch-relay and the public relay in the relays' document; the map of cMIPs and Modules, and the example agreements with their rationale, in the cMIPs and Modules document, each example a document of its own linked from it; the browsing commentary beside each specification stays, under the fourth. Each of the four a long-form Text act on MOR, kept in editions, linking to the others and down to each specification's own text; the site one rendering of them.

To the lead's reading that each of the four is a long-form Text act on MOR linking down to each specification's own text, the site one rendering of them, he (23:41): "Exactly, so it’s built backwards from the Development texts."

- *Arrived at (to check):* the four documents are built backwards from the Development texts: the specifications the core forces come first, published on MOR; the four documents are assembled from them, linking down to them, and so are written last.

## 27 December 2026, 23:44–23:46: juice for the Dubs; three days of tokens for the lead

He: "Anything worth giving the dub more juice in preparation?" The lead proposed two things that do not touch the MIR, both ordinary Opus sessions under DubWeb: the apps' feature inventory, screen by screen, as the second source for the lost features; and a survey of the relay program for his personal fetch-relay. And that each Dub bring its own file up to date without sessions; and not yet: reading the rewrite before its couple more drafts, or resuming DubPay's and DubLaw's held drafts. Asked whether to give DubWeb those two as a small wave of its own, he: "Yes, we have many tokens for the next three days. I want to use them to give you (fable 5.1) a max amount of tokens to clean things up and prep."

- *Arrived at (to check):* DubWeb gets the two tasks as a small wave of its own, the pause lifted for that alone; DubPay and DubLaw stay paused. For the next three days the lead, on Fable 5.1, spends tokens on cleaning up and preparing; what it does with them is the lead's programme (`docs/plan.md`, wave 0), to check, and nothing in it builds on the MIR.

## 28 December 2026, 00:50–00:52: DubLaw's reading on trust

In DubLaw's window (00:50), as DubLaw quotes him in `reports/dublaw/trust/README.md`: "I want you to look into leveraging Mor data to create trust related data, and then scores derived from the data. Treat them separately. A whole lot of use cases will need trust scores and possibly diverse metrics to track and include in computing of the scores check the case studies for inspiration ."

To the lead (00:52): "I have tasked DubLaw to look into trust data and trust scores"

- *Arrived at (to check):* DubLaw's pause is lifted for this alone: a reading on trust data and trust scores, the two competitions of his lines of 11 December ("two rival cMIPs; the shower first, trust second" and "trust, the narrowest need: a score for vows", above). DubPay stays paused. On the plan: the reading in wave 0, the building where item 20 stands.
- *The lead's, not his:* the reading is bounded by those lines (the narrowest need, sellers and customers of vows; other protocols' work first, "I don’t want to reinvent the wheel"; the data and the score kept apart; a payer is private, so the data cMIP gathers from willing participants; scores start neutral; only what someone committed to counts); his line of 00:50 widens the data side to the metrics the case studies ask for, the building staying narrow; nothing in it builds on the MIR; its report comes to the lead, as every Dub's work does (`docs/dubs/common.md`).
- *Done the same night:* the reading, in DubLaw's window, no session: `reports/dublaw/trust/` (four files), read by the lead against the MIR's citations and merged at 01:10 (`8cd61be`); DubLaw found nothing the core needs; its five questions for the lead's gate are answered in `docs/plan.md`, item 20.

## 28 December 2026, 02:40–02:42: DubPay's turn, and working outside MOR for MOR

He (02:40): "DubPay did not get a chance yet"

The lead proposed DubPay's night in its window, no session: its own file; a reading on anchoring; the rails' fees. He (02:42): "What DubPay could also look into is how to work outside of Mor for Mor. A way that could make other protocols easier to integrate. So a wallet or payment app can integrate on their end too. If that makes any sense…"

- *Arrived at (to check):* DubPay's pause lifted for readings alone, as DubLaw's and DubWeb's were; a fourth reading on his line: the wallet's end, what an ordinary wallet or payment app must add, at its end, so that its payments and its invoices count on MOR, rail-agnostic where it can be.
- *The lead's, not his:* the reading of his line as a seam at the wallet's end (the purpose carried inside what the rail commits to; the proof handed back to the MOR client, which signs the receipt; no MOR key and no MOR act in the wallet), bounded by the MIR's own guard that a rail Module's proof binds payee and purpose (Money, field 13). Not core by the admission test: a Module's text and a companion, DubPay's. The four readings came in at 06:50 (`reports/dubpay/anchoring/`, `outside/`, `fees/`, `docs/dubs/dubpay.md`).
- *A note on the record:* the lead's reply of 02:42 said this entry was recorded; it was written at 06:51, when the lead noticed it had not been. Nothing else was affected.

## 28 December 2026, 12:24: the authorization panel shows each specification's short description and a link to its text

He: "The apps have a cMIPs and modules authorization panel. It would be very cool if they could provide the short description and a link to the specs docs."

- *Arrived at (to check):* the apps' panel where a person chooses the cMIPs and Modules their apps may use ("Rules I follow" in Damgar and Ummia today, over the accepted list) shows, for each specification, a short description and a link to its text.
- *The lead's, not his:* on the MIR a specification act carries no name and no description, only the act id of the Text act that holds its words (Development, field 9); so both come from the words themselves: the text's first heading as its name, its first paragraph as the short description, and the link is the Text act, opened in the reader or on the site by act id (the repository's file as a second link while the site is young). For that to hold for every cMIP and Module, the cMIP form gains the rule that a specification's text opens with its name and one plain paragraph of bounded length, the author's own words, signed with the specification. It is the specification card of the lost features (rows 40, 41, 44) remade, on the apps' standard (item 12) with Ummia. The lead's one question to him, 12:26: whose words the short description is, the author's own first paragraph (the lead's lean) or a line the suite writes beside it.

He (12:29): "Ideally the author, we could ask MoR to add a short description field"

- *Arrived at (to check):* the short description is the author's own words. Whether to ask MOR for a field of the specification act: the lead's reading, 12:30, is that it fails the admission test (the core verifies nothing by it; the MIR left the specification's name itself out, field 1 "not written", so that the words are the one place) and that the author's words already have their place in the Text act the author signs: Dubsar's cMIP form and its long-form format (task 4) say that a specification's text opens with its name and one paragraph, and every client that implements the format finds them the same way. The lead did not send the question to the MOR lead; his word decides whether it goes.

He (12:32): "Yes, but MOR specifies how a spec has to be published already" The lead: Development says what the act carries in bytes, never what the words say; his own line of 29 November ("We refused to spec naming… I lean no title.") is the reason the lead leans against a field.

He (12:36): "What matters though is discoverability and auditing. So. By requesting the specs docs to be structured in various field it makes the mess of cMIPs and modules easier to navigate"

- *Arrived at (to check):* the purpose is discoverability and auditing of the cMIPs and Modules; structure in what a specification publishes serves it. The specification act already carries the structured record for discovery (tasks, types, dependencies, implements, rules, needs, kinds, layers; fields 3, 4 and 15 are "for discovery only" in the MIR's own words); what it lacks for a person is a name and a short description. Two ways, the lead's reading: a discovery field in the act, asked of MOR as his question (it reopens the 29 November line, in the discovery sense only); or the structure of the text itself, fixed headings in Dubsar's cMIP form made findable by the long-form format, which gives navigation and audit tools more than one field would and leaves the core as it is. The lead drafted the question for the MOR lead as his, to send on his word.

He (12:37): "Maybe we can use those fields to build the summary in the app?"

- *Arrived at (to check):* the panel's summary of a specification is built by the app from the fields the specification act already carries, the author's own first paragraph beneath it and the link to its words from field 9; no field is asked of the core; the question drafted for the MOR lead is not sent. The lead's reading of what the app builds, line by line, is in `docs/plan.md`, item 12 (the specification card).

He (12:40): "I have not updated the Mor lead, busy on other matters now. I think this is better"

## 28 December 2026, 12:55–12:59: the fetch-relay, how whom he follows reaches it

He (12:55): "You can shoot the questions" The lead asked the first: DubWeb's five ways for the follow list (typed at setup; published; the phone hands the hashes over the pairing; a second copy sealed to a key of the relay's; no list kept), the lead leaning to the phone handing the hashes.

He (12:59): "Making ghe list public would solve it. Or maybe, is there a way to dump it once, encrypted with a key the relay has, then periodically update it."

- *The lead's answer, 13:01:* there is, in MOR's own words: the relay holds a bare key (Envelopes, §2: a key no identity publishes, a device's, supplied by the one who will open with it); the phone's sealed list is delivered to it as to any recipient, locked to the relay's bare key (*corrected 29 December from DubWeb's design note: Envelopes seals a container to identities or to one bare key, never both, so it is a second sealed container of the same act, not a second capsule; still no second act*); when the list changes, the new list is published again (nothing is updated) and the relay takes the latest in the phone's chain. No second copy, no identity for the relay, no pairing channel for the list; the relay fetches it from his home as it fetches anything. The cost: a private key on the relay's disk, which opens every list sent to it; the same hashes at rest as the phone handing them, plus the key. Against making the list public: it cannot be undone, and the people cMIP sealed it for a reason.
- *Arrived at (to check):* his second way, as the lead reads it: the follow list sealed to the relay's bare key, published again when it changes. To confirm by him.

## 29 December 2026, 17:18: the rewrite is the text to read

He: "The current text is at docs/mir/next/MIR.md on the MOR repo. You and the dubs should give it a read in relation to your roadmap"

- *Arrived at (to check):* the MIR's rewrite (`docs/mir/next/MIR.md` at MOR main `1fd7fd55`, sha256 `1e887822…`) is the text Dubsar reads from now; the lead and the three Dubs read it against the roadmap, each its part, in their windows, nothing built on it. Still not pinned: the rewrite replaces main's text whole, later, on his word.
- *The lead's:* its read is `reports/lead/notes/2026-12-29-mir-next-read.md` (what moved, a concordance of rule numbers for the notes of 28 December, what changes item by item); the three Dubs' prompts went out the same evening; `PINS.md` names the text.

He (17:25): "Dubsar now has center stage, MOR codemeister has a little session, but it won’t change the text."

- *Arrived at (to check):* Dubsar's pause of 2 December is lifted: Dubsar works now, on the rewrite as the text; MOR's codemeister has one small session that changes code, not the text. Wave 1 opens.
- *The lead's, not his:* wave 1 is cut in two halves. The text half starts now, on the rewrite: the three reads; the anchoring cMIP's brief and draft; the held drafts re-read against the rewrite; the fetch-relay's design and the relay program's statement; the cMIP form repointed. The code half (the pin, Kišib, Dub at its simplest, the relay's mending, `wasm/` as Dubsar's crate) waits for the codemeister's session to land so that the pin is made once; whether to pin now or then was the lead's one question to him, 17:26, leaning to then.

He (17:27): "Once it lands. I will update you"

- *Arrived at (to check):* the pin waits for the codemeister's session to land; he tells the lead when. Until then, the text half of wave 1 only.

He (17:28): "Last round of building was instrumental in finding gaps and issues in the core. This will be more of that, all while getting ready for release."

- *Arrived at (to check):* wave 1 has two purposes at once: building as a review of the core, each gap sent to the MOR lead as a finding the day it is found, as the anchoring one was; and readiness for the release, the documents, the standard and the site running beside the mending. The model guide of 2 December stands: sessions on Opus 5.5, first drafts and rewrites on Fable 5.1, Fable 5.2 summoned for design questions.

## 29 December 2026, 19:19: the shower sale's document

He: "For the documents I think the “shower sale” deserves a document that links to the shower text, in which one can find all the cMIPs that would be used to make it happen"

- *Arrived at (to check):* among the documents toward the release, one is the shower sale's: it links to the shower text and lists every cMIP the sale uses. On the plan it is the first of the example documents (item 13), the shower being the first model (items 14 and 15).
- *The lead's, not his:* written twice: first as the plan, in the case studies' shape, ending with the cMIPs and Modules it needs, each by name until published; then again from the acts once the sale runs, the shower text by its act id, the Terms, and each cMIP and Module by its specification's act id, in the order a buyer meets them, so that the document is the walk a reader takes through the four overarching documents on one real sale. Nothing of it is released as media before his word.

## 30 December 2026, 11:36: forking the MIR, and merging parts with attribution

He: "Dubsar will need to draft a document that explains how to interact with the MIR document to fork it and work towards the MIPs for MOR2. We already looked into it, a user should be able to fork only parts of the document. Also, users should be able to merge parts into a document. Let’s say I have three sections that I like and want to merge them in a document that keeps track of who contributed where. We need a complex cMIP for that I guess."

- *Arrived at (to check):* a document of Dubsar's, toward the release, on how to work with the MIR's text: fork it, one part at a time; merge parts from several forks into one document that keeps track of who contributed where; work toward the MIPs for MOR2. With it, what makes that possible on MOR.
- *The lead's, not his:* three pieces. The document itself, a companion beside the four (the Dubsar document links to it). A Text format cMIP (task 4, which changes no answer of the core) for composed documents: each section a Text act signed by its author, a fork a section naming the chapter's fingerprint or the parent section's act id, the composed document a Text act whose format lists its sections by act id, so that who contributed where is in the signatures and nothing else is needed to track it; a MIP for MOR2 is such a document, naming the chapter it would change. And the chapter-forking Module already on the plan (item 10; the frame's rule 21: one root, seven names, each chapter a byte-exact cut), which cuts and names chapters and checks a composition. Not an Agreements cMIP, since no one owes anything by composing; where a contribution should earn, the shower's split applies above it. Ummia shows forks, parents and compositions. The lead's one question to him, 11:38: credit by signature alone, or also pay, which brings Agreements in.

He (11:41): "Credit by signature alone. The core takes nothing"

- *Arrived at (to check):* the composition of documents credits by signature alone; no Agreements cMIP, no earning layer, and nothing of it enters the core. A Text format cMIP (task 4) and the chapter-forking Module; the document beside the four.

## 30 December 2026, 11:49–11:51: the three answers for DubWeb

The lead restated the three (merging drafts to main as drafts, with the common file's line; the labels on the relay; where the list's container lives), each with its lean.

He: "Merge what needs to be merged. Accept the labels. The less the better as long as it”s all safe. Where… at my home is fine. It’s likely to be on the same server is that an issue?"

- *Arrived at (to check):* drafts merge to main as drafts in the text half, labelled, their stand-ins beside them, final still one stranger's read (the common file's line); the relay holds the labels of his follow list, on a machine of his own, no hashes-only act; the list's container lives at his home. His rule for the fetch-relay's design: the less the better, as long as it is all safe. His question on the home and the fetch-relay sharing one server: the lead's answer at 11:53, below.
- *The lead's:* one server is no issue in MOR's terms; two programs on it, the home public and the fetch-relay bound to a private address behind its read gate, the fetch-relay's address never written anywhere public; the one cost named: a compromise of that server exposes both, the bare key and the labels being the exposure the fetch-relay adds to what the home already holds; if the server is down, the phone asks homes directly, as the apps already can.

## 30 December 2026, 12:01–12:04: the list's bare-key copy goes straight to the fetch-relay

DubWeb's draft 2 of the fetch-relay's design (Dubsar PR 106) found that a sealed container to a bare key names no recipient and no signer, so his home cannot tell his list's container from a stranger's: "one setting" at the home would be a new kind of allowlist entry, a pickup tag on the lodge. The lead put the smaller way to him: the bare-key copy of the follow list never goes to the home; the phone hands it to the fetch-relay over the pairing that already gates reading; the home is untouched; the copy sealed to himself reaches his home as today; the one cost, the fetch-relay accepts this one thing from the paired phone.

He: "Agreed"

- *Arrived at (to check):* the follow list's bare-key copy goes straight from the phone to the fetch-relay over the pairing; nothing changes at the home; "at my home is fine" of 11:51 is superseded for that copy. The fetch-relay accepts one lodge, the list, from the paired phone, and nothing else from anyone.

## 30 December 2026, 12:07: the collective window, rethought on the new Agreements

He: "With the drastic change to agreement layer we can rethink the collective window. It’s a two step process. We need to understand the shapes of collective we can offer and give options when setting one up. The options change the set of cMIPs being used to create the various acts that need to exist to govern the collective. One of these acts is always the public facing hash, the identity of the collective, the one providing the various pointers. The others truly change according to the rules of the collective."

- *Arrived at (to check):* the collective is rebuilt as an agreement as a party, in two steps: first the shapes of collective MOR can offer, as options at setup; then, from the option chosen, the set of cMIPs that write the acts governing it. One act is always there, the public-facing hash that is the collective's identity and carries its pointers; the rest follow the collective's rules.
He (12:17): "Let’s really think with the options we already had. We had the public facing (in identity), the constitutional, the judiciary and a modular executive. So the question to the person setting up a collective is how do you want to split the powers? The UX should not create acts as the user chose, it should define the acts that need to be created once all is chosen. (On that, can we consider batch signing in Edubba?). So, the user defines the public facing identity, then it defines it constitution, then it defines its judiciary and then it is given the option to segment its executive. Once all that is done, the acts are created and signed."

- *Arrived at (to check):* the collective's setup asks one question, how to split the powers, in four parts and in this order: the public-facing identity; the constitution; the judiciary; the executive, segmented at the person's option. The window creates no act as the person chooses; once all is chosen it defines the acts that must exist, then creates and signs them together. Batch signing in Edubba is to be considered.
- *The lead's, not his:* in the rewrite's words the public-facing hash is the root of the collective's Terms: acts for it carry `for` naming that root and count in its name through its powers (5.5.1, 5.12.2, task 20); its payee pointers are made for the agreement (Money, rule 4, the root as payee); where its acts are found is its keepers (Terms, `keeper`). A shape is a filling of the sockets: who may act for it (powers, task 20), who belongs and how one joins or leaves (spots and fillings, task 22), how it is complete (19), how it ends (21; DubLaw's three endings), its records (kinds, 23), its treasury (the pointer for the agreement; the split and payouts; custody), its record for time (11). The two steps on the plan: a reading of the shapes, DubLaw's with DubPay for the treasury, mapping each shape to its sockets and to the cMIPs that exist or are to write; then the window, DubWeb's, the desk's setup flow offering the options and writing the acts. Wave 2, with item 13's "a group that decides"; the retired collective and repo clients are its ground. His four parts, in the rewrite's sockets, the lead's reading: the public-facing identity is the Terms' root with its pointers made for it and its keepers; the constitution is the body (18), the completion (19), the ending (21), the known parties, the kinds (23), the record (11); the judiciary is the powers of sort `resolves` with their cMIPs, the judge's spot and the decision's kind; the executive is the other powers, one per sort of act the collective makes, each under its own cMIP, which is the segmenting. Batch signing: one ask over a list shown whole, each act's header lines on it, signed in the order their sequence needs, stopping at the first failure; Kišib's and Edubba's, DubWeb, under Text's "what you sign is what you saw".

He (12:20): "Agreed on the aproach for kišib. " and "For the app, the setup used to be one long window, I’d rather have multiple panels and then a summary at the end for approval."

- *Arrived at (to check):* Kišib's batch signing as the lead described it (one ask over the list shown whole, header lines, in sequence order, stopping at the first failure, no standing yes). The collective's setup in the app is several panels, one per part, then a summary at the end for approval; not one long window as before.

## 30 December 2026, 15:03: batching the strangers' reads

He: "Maybe we can look into batching strangers reads where possible. I am just afraid we might do too many of them."

- *Arrived at (to check):* one stranger's read per set, not per text: a set is what is put forward as final together and read against one ground (a cMIP with the Modules under it; two rivals on one socket; the standard with the statement); a pass that places answers already given gets no new read; a second read only where the answers changed a text's shape, and then of that text alone. Written into `docs/dubs/common.md`, "Final", in place of "one per deliverable" (his word of 1 December).

## 30 December 2026, 17:02–17:03: the delay, and the tokens until the 4th

He (17:02): "Does the delay totally stops Dubsar?" The lead: no; two draft 2s wait, the anchoring cMIP's on its nine since 07:05, the payment cMIP's until the morning as DubPay's cadence had it anyway.

He (17:03): "We have room for more, double token allocations until the 4th, so dub web can proceed"

- *Arrived at (to check):* token allocations are doubled until 4 January; DubWeb proceeds now rather than waiting for the anchoring cMIP's draft 2.
- *The lead's:* DubWeb writes the standard's next draft on the anchoring cMIP's draft 1 and the pin's four changes, a touch-up when draft 2 lands; the specification card's design note (his words of 28 December); the batch-signing design for Kišib and Edubba (his "Agreed", 30 December, 12:20). DubLaw starts the reading of the shapes of collective (item 13a, step 1) in its window, DubPay reading for the treasury, beside tomorrow's passes.

## 30 December 2026, 17:27 and after: the day's rule set aside for today, in the Dubs' windows

His words to the Dubs, relayed by each Dub in its report to the lead; the lead did not see the exchanges whole, so each line stands as the Dub quoted it, and nothing is read into them beyond what the Dub read.

- To DubWeb (17:27, as DubWeb relayed it, 17:28): "What is stoping you?" DubWeb read it as his word to start item 13a, step 2, the collective's window, without waiting for the lead's; the lead agreed (17:29).
- To DubLaw (17:27, as DubLaw relayed it): "We can bypass the rule today, we have budget". DubLaw read it as the one-pass-a-day rule set aside for today, and gave B-next and C4-next, then the two touches, the same day.
- To DubPay (as DubPay relayed it, 17:45): "We have holiday budget (double tokens until the 4th) no need to wait tomorrow". DubPay read it as lifting the one-pass-a-day wait and not the lead's order of the texts; the lead kept the order (the payment cMIP's draft 2 waits for the morning's four, the anchoring cMIP's draft 2 for its nine).

- *Arrived at (to check):* the rule of one pass per text per day is set aside for 30 December by his word, under the doubled tokens (his 17:03); the order of the texts and the rule that nothing merges before the lead's read stand.

## 31 December 2026: his word to DubWeb, as DubWeb relayed it

To DubWeb (31 December, as DubWeb relayed it at 17:27): "You can work on what does not need results from elsewhere". DubWeb read it as leave to write, in its window, the standard's draft 7 with its data file, the specification card's count and the runner cMIP's draft 7, all on the pinned text; Build 3, a session, stays on the lead's word, and the lead holds it with the code half (his words of 29 December, 17:27: "Once it lands. I will update you").

- *Arrived at (to check):* DubWeb's window work that rests on the pin alone goes on without waiting; sessions and anything that needs another window's text wait as the plan has them.

## 2 January 2027, 11:54–11:55: a power's holder may be an agreement

On the holders' power cMIP's brief (`reports/lead/briefs/2027-01-02-holders-power-cmip-brief.md`, §4, question 1), he (11:54): "A holder?" The lead: whoever the power is given to (the band's manager holds the power to sign invoices in the band's name); "a holder that is an agreement" means the Terms give the power to another agreement, say an agency that is itself an agreement, and the question was whether the cMIP may look one level down to check the signer acts for it.

He (11:55): "Yes, an agreement can act as a party in all scenarios, it is expected to have various scenarios where this would be the case"

- *Arrived at (to check):* a power's holder may be an agreement, named by its root; the brief's question 1 is answered and does not go to the gate. *The lead's reading:* the cMIP reads the holder agreement's own powers of the same sort, level by level, until an identity's signature is reached, naming each level in its answer; a cycle among holder agreements is not valid, with that reason; "one level only" was the lead's cut and falls.
