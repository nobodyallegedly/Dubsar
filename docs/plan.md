# Dubsar's master plan

*The lead's list, a proposal, not a decision of Nobody, allegedly; his words are in `docs/decisions.md`. Started 11 December 2026 on his word: "Add it to the master plan no details yet. We’re adding to the list, assessing order, and then will expand them wave by wave."*

Dubsar is paused until the core is frozen. Nothing here is started; one line each, no details yet; the order is not yet assessed.

## For the release

*Early, by his word (11 December, 22:30): "I’d like to regain access to dub fairly early in the process." "And kišib of course" Dub and Kišib working again on the new MIR come before the rest; what that takes is the lead's to set out.*

1. Example agreements, each tied to real cMIPs and showing the rationale.
2. A long-form reader in the apps: Dub, then Ummia.
3. Navigating the MIR's branches and forks in Ummia, by cMIPs and the app. With it, a Module that lets one chapter be forked, not only the whole document: his words of 12 December as the MOR lead relays them from MOR's ledger, "Dubsar will work on module that allows chapters to be forked, not only the full document." The lead's answer to the MOR lead on what such a Module needs from the core: `reports/lead/notes/2026-12-12-chapter-forking-sockets.md`.
4. The big warning on agreements, in every app.
5. The apps' standard in the apps: layer dots, the evolving item, the list screen.
6. The release site.
7. Every feature the new MIR leaves out, rebuilt as a cMIP, from the list the MOR lead keeps (MOR, `docs/lead/removed-from-the-core.md`; 36 rows when first read, 11 December, at MOR `2f367466`; 44 on 12 December; a running list). His words (11 December, 21:28): "One of the keys steps for me is to rebuild all the lost features via cMIPs I’ll ask Mor lead to keep a list." A second source, his words (21:29): "The apps will also inform this, the features are there on the gui but the mechanic behind them is broken"
8. A long-form cMIP with versions. His words (11 December, 21:51): "We need a cMIP for long form. A way to keep that act but stop its decryption if a new version is published in the same chain." Asked whether for sealed documents only (21:52): "Yes, as long as the key is a separate delivery (automatic) it works. All that needs to be done is to swap the key and the pointer when a new version is published." And (21:54): "The key is delivered by a bot on request, it’s not Mor that updates anything, it’s the bot"
9. For at least one socket, two rival cMIPs side by side (the lead's proposal; how a group decides is its first candidate). His answer (11 December, 22:04): "I’m fine with that. I intend to play fair because I truly believe in the power of some of my proposed models." Asked which of his models he most wants tested that way (22:06): "The shower is number 1" "Trust is probably the second" On trust (22:10): "Trust was not really developed, but it finds its way in the democracy, the education and other case studies. Some distributed interactions play with the idea of rating trustworthiness. The idea brushed in one of the movies is that the data and the computing of the score are kept separate. That makes two competitions. One, what data is needed to compute trust? This can vary from context to context and ideology to ideology. MOR contest offers one stream of data but what else can be used and gathered? The second is how to compute a score." And (22:12): "To me trust=truth/time… truth over time… what is truth? A non contradictory statement. What is a contradiction? Text vs text or text vs action."
10. Paying a specification: the mechanics of the shower, on the address the core gives. Moved to Dubsar by him on 12 December, relayed by the MOR lead from MOR's ledger (main `4342abdd`): "Let’s move this to Dubsar. With specs for specs of relays, clients, modules and cMIPs it gives an adress to map dynamically, we don’t build the mechanics, only the adressing"; "It’s treating the spec has a participant, the same way an agreement does. The spec is signed, so an ID can be traced, and so are the payment pointers. It’s a small price that helps implementing the shower economic model."; "Could the spec fill an unknown party slot?" Two points the MOR lead could not confirm, Dubsar's to check when the work starts: whether Agreements' 5.10 lets a spot's cMIP (task 22) count the specification itself as its holder's own act; and that Terms can only give to such a holder and never put a duty on them. With it, two fields that left the core for the cMIP and Module that publish specifications: the creator's stated fee and the proof-of-delivery checker's label. Held until called. The two points probed on 12 December at his word ("Maybe probe those two pls"): `reports/lead/notes/2026-12-12-specification-as-holder.md`.

## Carried from before the pause

11. The held drafts: DubPay (split, refund, Session C), DubLaw (contests, the judge, band and venue, the vow marketplace), DubWeb (Build 3).
12. The move from MOR, steps 3 to 5: Rust, clients and CI, MOR's closing pull request. Steps 3 and 4 done on 12 December (`docs/move/step-3.md`, `step-4.md`); step 5 is MOR's, on his word. Closed in MOR on or before 17 December (the MOR lead: pull request 653); what the MOR lead sent to hold for the next pin is in `reports/lead/notes/2026-12-17-for-the-next-pin.md`.
13. Self-hosted aggregating relays for the user's needs.
14. The pointer to a home, as a cMIP (the outbox research).
15. The rail Modules' proof and privacy costs.
16. Building on and breaking the new MIR, and the freeze test suite's scenarios, when called.
17. `PINS.md` moved to the new MIR.

## Not required by the suite at the moment

18. A trust score for sellers and customers of vows, the narrowest need, building on what other protocols have done. His words (11 December, 22:23): "I think we should concentrate on the simplest narrowest need of defining trust instead of demonstrating grand things. Nothing in the suite requires it at the moment. A whole lot of work has been done on other protocols and I don’t want to reinvent the wheel." "We will build vows, so build a trust score for vows sellers and customers makes sense. The gig economy needs it." On whose data (22:25): "cMIPs can be used to gather the data of willing participants, then the client offers the use of the cMIP as an option." On the score (22:27): "Scores begin in a neutral position. Good activity makes it climb, bad activity makes it drop. And we can have two cMIPs compete on how to compute teh score." This replaces trust as a model to set against a rival in item 9; his earlier lines on trust stay there as background.
