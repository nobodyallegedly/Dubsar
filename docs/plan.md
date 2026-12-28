# Dubsar's roadmap

*The Dubsar Suite lead's. A proposal and a record of work, not a decision of Nobody, allegedly: every line of his that an item rests on is quoted whole in `docs/decisions.md`, and this file points to it. Begun on 11 December 2026 as a list, on his word: "Add it to the master plan no details yet. We’re adding to the list, assessing order, and then will expand them wave by wave." Tidied into this shape on 27 December, on his word of that day. The numbers in brackets are the list's of 11 and 12 December, kept because notes and messages cite them.*

## Where Dubsar stands, 27 December 2026

- **Paused.** Since 2 December Dubsar works only where MOR asks (`docs/decisions.md`, "until the freeze, Dubsar works where MOR needs it"). No session, draft or stranger's read starts until he or the MOR lead calls.
- **The core.** MOR's core is one document, the MIR, in MOR's repository: `docs/mir/MIR.md`, the final draft he had merged on 14 December, and `docs/mir/next/MIR.md`, its rewrite of 20 to 22 December, which he is reading whole. His word of 27 December: "MIR needs a couple more drafts and will be ready to be tested by fire." Dubsar pins the MIR after that, not before (`PINS.md`).
- **The move.** Done. Everything built on the core is here (`docs/move/`); MOR's repository keeps the core, closed on 15 December. The code and the five apps build and pass their tests here on the core as it stood on 12 December, before the MIR (`MOR-REV`); none of it is mended for the MIR.
- **The Dubs.** Three windows, DubPay, DubLaw and DubWeb, each with drafts held since 2 December (`reports/<dub>/`, the stand-in lists beside them). Their reactions to the MIR's full draft are in (`reports/<dub>/reactions-to-the-mir-2026-12-12.md`); the MOR lead's reading of them is MOR's `docs/lead/notes/2026-12-12-answers-reactions.md`.
- **The release.** The apps, Modules, cMIPs and the like publish from this repository; MOR's repository and the site point to each other (his word of 12 December). The release workflows are kept and switched off until the first app mended for the MIR, then started by hand only.

## What he fixed, in his words

The points below are his; the order around them is the lead's. Each is quoted whole in `docs/decisions.md` under the entry named.

- Dub and Kišib come back early ("Dub and Kišib early", 11 December).
- A set of example agreements tied to real cMIPs, exposing the rationale; a long-form reader in Dub, then Ummia; in Ummia, navigating the MIR's branches and forks by cMIPs and the app, with no picture of the tree ("what Dubsar needs by the release", 11 December).
- Every feature the new core leaves out is rebuilt as a cMIP, from the MOR lead's list and from the apps' screens ("the lost features", 11 December).
- For at least one socket, two rival cMIPs; the shower is the first model tested that way ("two rival cMIPs", 11 December).
- Trust, narrowly: a score for sellers and customers of vows, not needed by the suite now ("trust, the narrowest need", 11 December).
- A Module that lets one chapter of the MIR be forked; the mechanics of paying a specification, on the address the core gives ("lines of his in MOR's ledger", 12 December).
- At some point DubLaw becomes a sort of official tester (the same entry, 14 December).

## The order: waves, the lead's proposal, to check

Each wave is expanded into prompts only when it is reached. What a wave needs from MOR is said at its end.

### Wave 0, now: clean-up and preparation, nothing built on the MIR

On his word of 27 December ("I want to use them to give you (fable 5.1) a max amount of tokens to clean things up and prep."), three days of the lead's work, in this order, each piece a note or a table in this repository:

- This repository's documents kept current: this roadmap, `docs/dubs/common.md`, `PINS.md`, `README.md`, the record. (Done on 27 December.)
- **DubWeb's preparation wave**: done 28 December, six sessions, merged (`reports/dubweb/prep/`: the five apps' inventories, 1,559 rows in 292 tables, every `data-action`, form and command named, read not run; the relay program surveyed for his personal fetch-relay, 13 tables; DubWeb's report, `report.md`). The inventories are the second source for the lost features (wave 1, item 5); the survey is item 17's ground. Nothing read the MIR or the removal list. Of the inventories' findings, one touches his warning: Dub shows no warning on Agreements before a publication is withdrawn or a contest signed; the standard's entry reaches the apps at wave 2, item 11, before anything is released. For the pin: DubWeb's script pre-marking the inventories' rows by the removal list's names, written when the lead gives the word (the runbook, `docs/move/next-pin.md`).
- **DubPay's night** (his words of 28 December, 02:40 and 02:42, `docs/decisions.md`): done the same night, in its window, no session, merged: a reading on anchoring, the ground of wave 1's first cMIP (`reports/dubpay/anchoring/reading-2026-12-28.md`: what the MIR asks, what others built, ten lessons, the two clock Modules against task 11, the clocks in the held drafts, five questions for the brief); the wallet's end, on his line of 02:42 (`reports/dubpay/outside/wallet-end-2026-12-28.md`: what a wallet already has rail by rail, the hand-back, what never enters the wallet, what each kind of wallet must add, four questions); the rails' fees for the trust competition's cost-to-move measure (`reports/dubpay/fees/`). One finding for the MOR lead, from the anchoring reading: the frame's definition of an anchoring and task 11 read in opposite directions; sent 06:52, settled by him the same morning (one direction: the record commits to the act; `docs/decisions.md`), the brief's five questions answered by the lead (`reports/lead/notes/2026-12-28-anchoring-the-clocks.md`, §4).
- **DubLaw's reading on trust data and trust scores** (his word of 28 December, 00:50 and 00:52, `docs/decisions.md`): done the same night, in DubLaw's window, no session, merged (`reports/dublaw/trust/`: what others built, thirteen lessons; three kinds of trust data and 32 metrics, 17 in the narrowest need; the sale-by-vow record; the score act, twelve design rules, S1 and S2 sketched, eight measures). Nothing the core needs. The building stays item 20.
- **For the pin:** done 28 December: every place this repository's code builds an act's inside, and the map of the browser build's exports (`reports/lead/notes/2026-12-28-the-pin-prepared.md`, with `tools/lead/wasm-export-map.py` to rerun it); the runbook for moving `MOR-REV` (`docs/move/next-pin.md`, seven steps, Kišib's named).
- **For the lost features:** done 28 December: the code's and texts' side of the walk (`reports/lead/notes/2026-12-28-lost-features-map.md`, 48 rows sorted, the lead's reading; the apps' side is DubWeb's inventory); the catalogue of the 88 older cMIP texts in `cmips/README.md` (25 families, each with the drafts it cites, the task it served and the rows that touch it).
- **For Kišib:** done 28 December: its new-Agreements files taken from MOR's branch `claude/verifier-3` and held (`reports/lead/held/kishib-agreements-new/`), read against the MIR (`reports/lead/notes/2026-12-28-kishib-reading-note.md`: the shape holds, the words change, one live question on how a draft is checked before signing).
- **For the documents:** done 28 December: the outlines of the four overarching documents (`reports/lead/notes/2026-12-28-four-documents-outlines.md`, the lead's proposal, placement to check with him); the concordance from the cMIP form's sources to the MIR (`reports/lead/notes/2026-12-28-cmip-form-concordance.md`, provisional until the pin, repointed then with DubLaw).
- **Added 28 December, with the tokens left:** the relay program mapped against the removal list for wave 1's mending and the fetch-relay (`reports/lead/notes/2026-12-28-relay-program-map.md`: four bounded cuts, none touching the fetch verb); the MIR's anchoring task put beside the Dubs' clock stand-ins (`…-anchoring-the-clocks.md`), the brief of wave 1's first cMIP. The lead's files are indexed in `reports/lead/README.md`.
- **Housekeeping:** done for the checks (they skip pushes that change documents only, since `2796037`); each Dub's own file brought up to date by that Dub, in its window (DubWeb's 27 December; DubLaw's and DubPay's 28 December): done.
- Each Dub's stand-in list stands (`reports/<dub>/stand-ins.md`); DubPay's and DubLaw's held drafts do not move.

### Wave 1: the mending. Kišib and Dub on the MIR

Starts when the MIR has had its couple more drafts and MOR says which commit of the core speaks it.

1. **Pin the MIR** and move `MOR-REV` to that core. What the next pin brings is in `reports/lead/notes/2026-12-17-for-the-next-pin.md`: the act's new common field `for` in every inside this code builds; MOR's browser build trimmed to the core; MOR's own build script. [17]
2. **Kišib on the MIR**, first, since it rests on Identity alone: a fresh identity on the new rules; the end, the link and the transfer as the MIR has them, succession no longer being Identity's. Its files for the new Agreements wait on MOR's branch `claude/verifier-3` and come in here; the MOR lead is told when they are taken. [early]
3. **Dub at its simplest**: an identity, posting, reading, a picture, a message; money and agreements greyed out, marked "not yet", so no screen shows a broken mechanic. [early]
17. **The personal fetch-relay**, moved here on his word of 27 December ("just for me to reduce traffic and processing on my phone, and is a nice piece of demo."): a relay he runs for himself, apart from the public relay, which fetches what he follows from the relays and homes he lists and serves his smartphone, Dub on the phone pointing at it. It serves his identity only; its address never enters this repository. The self-hosted aggregating relay of 10 December, in its first and narrowest form; the general one, for any user's needs, follows from it. Rests on the relay and home program (`relay/`) and on Identity and Envelopes as the MIR has them. Its ground: DubWeb's survey (`reports/dubweb/prep/fetch-relay-survey.md`): what the program gives today, the sockets to add (a list of sources, the fetch loop with per-source positions, identity records served by a non-home, the statement of gaps, the read gate), what it refuses, the way out; the lead's relay map (`reports/lead/notes/2026-12-28-relay-program-map.md`): none of the removal list's cuts touches the fetch verb. One question for him before the build, through the gate: how whom he follows reaches the relay (the survey's five ways; the lead's lean, to check: the phone, which alone can open the sealed list, hands the hashes over the same pairing that gates reading).
4. **`wasm/` becomes Dubsar's own crate** over MOR's core: what MOR's build dropped and a client here still calls (the four functions that compute about an agreement among them) is built here.
5. **The lost features, walked from both lists**: MOR's `docs/lead/removed-from-the-core.md` (48 rows on 17 December) and the five apps' screens, one line per row and per button: the mechanic stands; it needs a cMIP, and which task; it is retired. The two lists check each other. [7]
6. **The held drafts, re-read against the MIR** through the stand-in lists: the split, the refund, custody's session C (DubPay); contests, the judge, band and venue, the vow marketplace (DubLaw); Build 3 (DubWeb). Resumed where wave 3 needs them, retired where the MIR made them moot. [11]
7. **Building on and breaking the MIR**, and the freeze test suite's scenarios for it, when the MOR lead calls; DubLaw as the tester, by his line. [16]

Needs from MOR: the word that the MIR is ready; the core's commit; MOR's freeze test suite for the MIR; whether the four makers and readers of Agreements' acts return to MOR's browser build or are built here.

### Wave 2: reading, editions, the document itself

8. **The long-form reader in the apps**: one shared piece on `clients/longform` (whose tests set out to prove the rendering faithful to the signed bytes; read, not run), in Dub, then Ummia; Edubba too, the lead's, since reading Terms before signing is the same job. [2]
9. **Editions of a long document**: the cMIP (each edition an act naming the one before; how a reader asks for the key; what the bot does on a newer edition; the stated cost) and the key bot, a program anyone can run. A candidate for the first cMIP built on the MIR: it rests on Text and Envelopes alone. [8]
10. **Navigating the MIR's forks and branches in Ummia**: his four questions (who forked it, how many, where to read it, was the fork forked), answered by a cMIP that says how a fork names its parent and is announced, and by the app; with it the chapter-forking Module (`reports/lead/notes/2026-12-12-chapter-forking-sockets.md`). [3]
11. **The big warning on agreements, in every app.** [4]
12. **The apps' standard in the apps**: the layer dots, the evolving item, the list screen (`reports/dubweb/standard/layers-and-items.md`), with the three defaults still his to confirm. [5]

Needs from MOR: nothing the core does not give already; the MIR's Development chapter as it names a part (the seven names), for item 10.

### Wave 3: the examples, and the shower against its rival

13. **The example agreements**, each a document: the situation; the Terms socket by socket; which real cMIP sits in each socket and why; what each choice costs; what a person sees before signing; the test cases. Five proposed on 11 December (a sale to anyone; a shared work; a group that decides; a sale gone wrong; selling for someone else); the set is not settled, and inheritance and the mandate are candidates since both became agreements. [1]
14. **Two rival cMIPs for at least one socket**: the shower (splits that reward everyone along the pipe) beside the status quo fair version, each built by a different Dub or session, each arguing for itself; the example "a shared work" carries both. [9]
15. **Paying a specification**: the mechanics of the shower on the address the core gives. The route that asks nothing of the core first (a cMIP reads the specifications the Terms name, finds each creator by signature, pays the payee pointer); whether a specification may fill a spot stays a question for him and the MOR lead (`reports/lead/notes/2026-12-12-specification-as-holder.md`). With it the creator's fee and the checker's label, as fields of the publishing cMIP and Module. [10]

Needs from MOR: the MIR's Agreements and Money chapters as pinned; an answer on the spot, if the second route is wanted.

### Toward the release

22. **The community texts.** Most texts the core forces: every relay program, client, cMIP and Module is published on MOR as a specification and so has its own (his word of 27 December, `docs/decisions.md`, "the community texts"). Above them, four overarching documents, his breakdown ("the four overarching documents", the same evening): **the Dubsar document**; **one for clients**; **one for relays**; **one for cMIPs and Modules**. "See it as a website… but as documents." Each a long-form Text act on MOR, kept in editions, read in the reader, linking to the others and down to each specification's own text; the site is one rendering of them. Where the pieces land (the lead's, to check): what Dubsar is, how to build on MOR and the warning in use, in the Dubsar document; the apps' standard in the clients' document; the public relay and the personal fetch-relay in the relays' document; the map of cMIPs and Modules in the fourth, with the example agreements of item 13 as documents of their own linked from it, and a short companion in plain words beside each cMIP and Module for those who wish to browse, shown in Ummia beside the text. Built backwards from the Development texts (his word, 23:41): the specifications come first, published on MOR; the four documents are assembled from them and link down to them by act id, so they are written last. The map in the fourth can be drawn by a tool from what is published (a listing says what exists, not what works); the commentary and the four texts are written by hand. The outlines with wave 2's reader; the set once the pieces it describes are published, with wave 3's examples.
16. **The site**, and the two links: MOR's repository and the site pointing to each other; the six places here that name MOR as "the code" repointed at the mending. The first release from this repository, by hand. [6]

### After the release

- Self-hosted aggregating relays for any user's needs, with the relay and home program: what follows from his personal fetch-relay (item 17, wave 1). [13]
18. **The pointer to a home**, as a cMIP (the outbox research in MOR, pull request 566, `docs/research/nostr-outbox-model-first-phase.md` on its branch `claude/nostr-outbox-research-m99yy1` at `a611668a`, not on MOR's main). [14]
19. **The rail Modules' proof and privacy costs** (DubPay owns the Modules; DubWeb reads them against principle 10). [15] With it, on his word of 28 December ("how to work outside of Mor for Mor"): the wallet's end, DubPay's reading of 28 December as its ground, a Module's text and a companion, never core; its four questions (the reading's §8) go to the leads' batch when the payment cMIP is reopened.
20. **A trust score for vows**: one data cMIP over willing participants' sales by vow; two score cMIPs competing on the formula over the same data; every score starts neutral. Only what someone committed to counts. DubLaw's reading (`reports/dublaw/trust/`, 28 December) is its ground; the building waits for the vow cMIP (item 7, wave 1, with the lost features' row 21). The lead's answers to the reading's five questions (its §7), to check: the user's choice of scorers lives in the client first, an act of the user's own later, when a second client exists; one text now, the sale record only, other record forms as texts of their own when a feature needs them; `[−1, +1]` with `0` neutral in the rule, `0` to `100` on screens, the certainty always shown beside (the apps' standard, item 12); the cost-to-move measure takes the rails' fees from DubPay when its pause lifts; whether S2 reads judges' decisions as ratings is left to the two texts, since that is the competition. [18]
23. **The door's rehearsal** (his word of 6 December, in MOR's ledger: "It is Dubsar, but to inform MOR not simply build. If valuable let’s use it."): one signing-key specification (Development, kind 5) published and implemented by one client, Kišib, so that an owner can rotate the day a break is confirmed; done to inform MOR, when the work reaches it. With the lost features' row 18.
21. **Machine, allegedly's diary**: his, said on 11 December, not asked of Dubsar; an app in which the diary cannot be read without a public statement of it. Noted so it is not lost. (Its sealed-text-and-key shape is item 9's.)

## Not on the list

- A bridge to Nostr: asked about on 11 December, an estimate given (two cMIPs, a third for money, a Module, a bridge program), not taken up.
- A picture of the tree of forks: he does not want one; navigating it is item 10.
- The sub-act: tested by fire in wave four and not taken up (`reports/lead/investigations/sub-acts-by-fire.md`).

## Concordance with the list of 11 and 12 December

1 examples → 13; 2 reader → 8; 3 forks → 10; 4 warning → 11; 5 standard → 12; 6 site → 16; 7 lost features → 5; 8 editions → 9; 9 rivals → 14; 10 paying a specification → 15; 11 held drafts → 6; 12 the move → done; 13 aggregating relays → 17 (wave 1, his personal fetch-relay first, since 27 December); 14 pointer to a home → 18; 15 rail costs → 19; 16 breaking the MIR → 7; 17 the pins → 1; 18 trust for vows → 20. Added 27 December: 22, the community texts.
