# The four overarching documents: outlines

*The Dubsar Suite lead, 28 December 2026; wave 0 of `docs/plan.md`, item 22's first step. His breakdown, 27 December 2026 (`docs/decisions.md`): "the Dubsar document. Then, one document for clients, one document for relays, one document for cMIPs and modules." "See it as a website… but as documents." "Exactly, so it’s built backwards from the Development texts." And what is needed above the texts the core forces: "a set of overarching documents and some commentary for those who wish to browse". The outlines are the lead's proposal, to check with him; the placement of pieces among the four is the open question already on his list. Nothing is written yet: the documents are written last, from the specifications as published.*

## What "built backwards from the Development texts" gives (the lead's reading)

Development makes every piece publish a text of its own, as a specification act (Development, §3): a **client** (kind 10) names itself and states the layers (field 16) and the specifications (field 4) it implements, a new build being a new specification; a **relay program** (kind 9) says which of the three verbs it answers, what it keeps and of which layers, which roles it can play (relay, home, inbox, keeper), where an act naming a held act in `refs` is delivered, on what grounds it refuses a lodge, and the limits it fixes, and says nothing of any running relay; a **cMIP** (kind 0) declares the tasks it fills (field 2) and may declare the act types, dependencies, rules, needs and declaration kinds; a **Module** (kind 1) names what it implements (field 5), a rail Module its kind and what its proof binds (fields 11 and 13); a **unit** (kind 2) and a **signature scheme** (kind 5) say what the MIR lists for them. So three of the four documents are, at bottom, an ordered reading of specifications of one kind, each linked by act id, with commentary; the first is the one document the core does not force.

Each document is a long-form Text act on MOR, kept in editions (item 9's cMIP), read in the reader (item 8), linking to the other three and down to each specification's own text by act id; the site (item 16) is one rendering. Where a document lists what exists, a tool draws the list from what is published; the commentary is written by hand. A listing says what exists, never that it works: "used is not checked" holds in the documents too.

## 1. The Dubsar document

The one the core does not force. For someone who arrives knowing nothing.

1. **What Dubsar is.** The first suite built on MOR, by Nobody, allegedly, with Claude's windows and sessions; one repository (`nobodyallegedly/Dubsar`); what it is not (not the core, not the only suite, not required).
2. **The core it stands on.** The MIR, by its fingerprint; the pin (the commit of MOR's repository Dubsar's code speaks); what the core decides (a signature, a hash, an order) and what it leaves to people; the way out, in one paragraph.
3. **The warning, in use.** His two lines, quoted, and what they mean in each app: an agreement is always a cMIP's; nothing in the suite asks anyone to trust Agreements bare.
4. **The map.** The three documents below, each in a sentence, and how they link; the examples (item 13) as documents of their own.
5. **How Dubsar plays.** Rivals built with equal care; every example names the road not taken; the apps make swapping a cMIP visible; the Dubs (DubPay, DubLaw, DubWeb) and the leads, who they are and what each owns; what counts as final (one stranger's read; "used is not checked").
6. **How to take part.** Fork the repository; write a rival cMIP; publish it on MOR; report what breaks. What never enters the repository.
7. **The record.** Where his decisions are, in his words (`docs/decisions.md` of both repositories); the findings; the roadmap.
8. **Licences and names.** CC BY 4.0 for the documents; the code's licences; "Nobody, allegedly".

Placement to check with him: the apps' standard (today the lead places it in the clients' document, §2) and the personal fetch-relay (in the relays' document, §3).

## 2. The clients' document

An ordered reading of the suite's client specifications (kind 10), each linked by act id, with the standard they share.

1. **What a client is on MOR.** Published as a specification; adopts specifications by its user's opt-in and never signs, pays or accepts under one it has not adopted (Development, rules 10 and 11); a new build is a new specification; no act carries the client that made it.
2. **The apps' standard.** The layer dots, the evolving item, the list screen (`reports/dubweb/standard/`); principle 10 ("where the money went, never who paid"); the big warning as shown (item 11); disputed as the MIR has it; the three defaults still his to confirm.
3. **The suite, app by app**, each with its specification's act id, the layers it implements and the specifications it adopts, in one plain paragraph: Kišib (keys, signing, the runner through which the others sign; Nakišib beside it), Dub (the wall and the reader), Edubba (the desk: agreements and deals), Damgar (money), Ummia (specifications: what exists, by kind and task), and the smaller ones kept after the mending (the lost-features map decides: `2026-12-28-lost-features-map.md`). The retired ones named once, as history (collective, repo, grants, …), so a reader who meets their names knows.
4. **What the apps share.** The kit; the browser build (Dubsar's own crate after wave 1); the releases, how a build is checked against its specification (reproducible builds).
5. **The reader and the editions.** How these very documents are read and kept (items 8 and 9).
6. **Where to report, and the way out of a client**: nothing a client holds is needed to leave it; keys, acts and agreements are carried out by the person.

## 3. The relays' document

An ordered reading of the relay program specifications (kind 9), and the operator's side, kept apart as the MIR keeps them.

1. **What a relay is on MOR.** The three verbs (lodge, relay, fetch); the roles a program can play (relay, home, inbox, keeper); a relay program's text versus a running relay's terms (address, operator, price, how long, for whom: the operator's acts and Terms, never the specification).
2. **The public relay program**, by its specification: the verbs it answers, what it keeps and of which layers, the roles, where a `refs` naming is delivered, its refusal grounds, its limits.
3. **The home**, as the same program or another: what a home receipt is, what a home keeps for an identity, how an identity leaves a home (the way out, Identity's).
4. **The keeper role** (Agreements 5.8): what a keeper holds, at how many keepers an act must be (task 24), what a relay in that role states.
5. **The personal fetch-relay** (item 17): the program, not the address; what it is for (one person's traffic and processing, a demonstration), what it keeps (the list of what its person follows), what it never does (serve others; replace a home). Its address never enters any text.
6. **Running one.** The operator's checklist (the runbook, test identities, what never leaves the operator's machine); the operator's own acts; what the program fixes and what the operator chooses.
7. **Self-hosted aggregating relays** (after the release): the general form, once the fetch-relay has shown the shape.

## 4. The cMIPs and Modules document

An ordered reading of the cMIP (kind 0) and Module (kind 1) specifications, drawn by a tool from what is published, with the commentary by hand.

1. **How to read a cMIP.** The frame's words in a page: task, socket, answer, ground; a cMIP counts only for the tasks it declares; what no cMIP may break (the frame, §6), quoted; the warning.
2. **The map, by task.** The one numbering (tasks 1 to 6, 11, 16 to 24, as the MIR gives them): for each task, its one question, and the cMIPs published for it, rivals side by side with equal care, each by act id, with its companion line. Empty sockets said empty; their defaults named (the ending condition's default, the routing default).
3. **The Modules, under what they implement.** The rails (lightning, onchain: kind, what the proof binds, the rule's binary and machine), the anchoring Modules (the Bitcoin clock, the timestamp) under the anchoring cMIP, the media types (jpeg, audio, video), the airgap signers and the carry and seed Modules under Identity.
4. **The units and signature schemes**, as the MIR lists them (kinds 2 and 5), if the suite publishes any beyond the founding ones.
5. **The examples.** The example agreements (item 13), each a document of its own linked from here, the first the shower sale's (his word of 29 December: it links to the shower text and lists every cMIP that makes the sale happen; written from the acts once the sale runs, each cMIP by act id): "a group that decides", "a sale gone wrong", "selling for someone else", the shower against the status quo fair, and the rest, each ending with the cMIPs and Modules it needs.
6. **The commentary.** Beside each cMIP and Module, a short companion in plain words for those who wish to browse, shown in Ummia beside the text; it says what the thing is for, what it decides and what it leaves to the people in the agreement, never that it works.
7. **History.** The older texts in `cmips/` (the catalogue in its README) and which families have successors; "used is not checked" over every count.

## What decides the order of writing

The specifications come first, published on MOR; the four documents are assembled from them and link down by act id; so they are written last (his word, 23:41). The outlines are enough now to know what each specification's text must contain so that the documents can be assembled from it: that is their use in wave 1 and wave 2, when the Dubs write the cMIPs and the apps' texts.
