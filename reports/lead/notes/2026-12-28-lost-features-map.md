# The lost features, the code's and texts' side: what here implemented what left the core

*The Dubsar Suite lead, 28 December 2026; wave 0 of `docs/plan.md`, on his word of 27 December. The first half of wave 1's item 5: for each row of MOR's `docs/lead/removed-from-the-core.md` (48 rows at MOR main `c3a90b71`), what in this repository implemented or leaned on the thing that left, and a first sorting. The second half, the apps' screens, is DubWeb's preparation wave (`reports/dubweb/prep/`); the two are joined at the pin. Nothing here is a decision; the sorting is the lead's, to check against the MIR as pinned.*

**How it was counted.** `git grep -c -i -E` over the cMIP texts (`cmips/cmip-*.md`), the crates' and the relay's and the browser build's source, the clients' source and READMEs, and the Dubs' reports since wave 3 (vectors, built files and the texts from before wave 4 left out), with one or two words per row; the counts guided the reading and are not quoted as proof. A word can mislead: "fork" is also a chain's fork, "checker" also a test's, "hop" also a payment's, "machine" also a device. Read, not run.

**The sorting's words.** *Gone*: nothing to build, the thing left for good. *Mend*: code or a text here must change at the mending, no cMIP needed. *cMIP*: a cMIP (or a Module) replaces it; whose, and whether a draft exists. *Document*: a line or a section in one of the four overarching documents (roadmap, item 22). *Nothing here*: this repository never held it.

| # | What left | Here, in code and texts | First sorting | Roadmap |
|---|---|---|---|---|
| 1 | The collective | texts collective-control (6 drafts), appended-collective, member-keys; the crate `cmips/control`; the browser build's `agreementsCollectiveOf` and kin; clients collective, repo, grants, desk, kishib (a collective's rotation from its members' shares) | *cMIP*, DubLaw: an agreement as a party, a face agreement and appointments under powers; the clients collective and repo are rebuilt on it or retired; Kišib's collective screen goes | 13 ("a group that decides"), 5 |
| 2 | Control | the crate `cmips/control` ("Agreements rule 99", which the core's tests and the browser build held); collective-control; `agreementsControlPack`, `agreementsControlCmip`; clients collective, repo, desk | *cMIP*, DubLaw: powers in the Terms, each with its cMIP; the crate retired | 13, 5 |
| 3 | The accounting of money passed on (K6) | the Dubs' wave-four reports; two functions of the browser build | *cMIP*, DubPay: sums over receipts made for the agreement, the knot receipt–invoice–Terms; custody and routing (final) already read receipts this way | 6 |
| 4 | The grant | text grant-limits (4 drafts); `readGrant` in the browser build; clients grants, connector, desk, dub; **the relay program handles grants** (20 places) | *cMIP*, DubLaw with DubPay: a mandate is an agreement between the two; Damgar's spending grant becomes one; the grants client retired; *mend* the relay | 13 ("selling for someone else"), 2 |
| 5 | `under` (Statement key 5) | every maker of a Statement in the crates and the browser build | *mend*: `for` alone, at the pin | 1 |
| 6 | Versions, updates, the clone | collective-control (378 mentions); `agreementsClonePlan`, `agreementsVersionInForce`; **the relay program** (69 places); clients collective, repo | *cMIP*, DubLaw: a dissolution and a new agreement with a closing pointer (its K4 ending work); *mend* the relay | 6, 13 |
| 7 | Shares, stakes, how they move; referrals | collective-control; text split; `agreementsDivideStake`, `agreementsSplitTally`; DubPay's split cMIP (`reports/dubpay/wave-5/B`, final draft 3) carries shares as its own words | *cMIP*, DubPay: the split (exists, to re-read); stakes and referrals: a cMIP only if an example needs one | 14 (the shower) |
| 8 | The keeper's ordered record | DubLaw's wave four (keepers, K9); desk | *cMIP*, DubLaw, with the relay in the keeper role (DubWeb): how many keepers count; the relay program's keeper service | 6 |
| 9 | The report block | DubWeb's wave three and four; DubLaw's wave four | *cMIP*, DubLaw: Statement kinds under the kinds' task, tied by a knot; the contests and the judge already use Statements | 6, 13 ("a sale gone wrong") |
| 10 | A clock, and time | text anchoring (8 drafts), the crate `cmips/anchoring`; **DubLaw's endings and contests** (deadlines), **DubPay's custody and routing** (timeouts), conversion, grant-limits, website | *cMIP*, DubPay: the anchoring cMIP, new, the first dependency of wave 1; then every "clock" in the held drafts becomes an anchoring | 6, 9 |
| 11 | Extensions and xtypes as a field of the Terms | text website (87), collective-control; Ummia shows kinds | *mend*: Development's kinds now; Ummia's kinds list and the website cMIP re-read | 10, 12 |
| 12 | The collective's identity | member-keys; Kišib's shares screens; `dealChainKey`, `verifyShare`, `shareOnPaper`, `rebuildChainKey*` | *gone* as an identity; the shares' functions are the open question of `2026-12-28-the-pin-prepared.md`, §2, kind 1 | 2 |
| 13 | The chain signature (type 16) | the relay program (7 places), text runner | *mend*: the relay stops accepting type 16; Kišib's runner re-read | 2, 17 |
| 14 | Reliance | DubWeb's standard ("relied on" as a shown word), DubLaw's contests, nudge, runner, payment | *mend*: the apps show **disputed** as the MIR has it; the standard's words re-read | 12 |
| 15 | The witness act | DubWeb's wave three (60), text runner, the apps' witness functions (desk, kishib, dub, damgar) | *gone*: to keep an act visible, it is reposted; the witness screens go | 5 |
| 16 | Succession | collective-control, website, the browser build; **Kišib's successor screens** (naming, confirming) | *gone* from Identity; *cMIP*, DubLaw: the inheritance agreement (a candidate example); Kišib keeps the end and the transfer, the door out, and shows them | 2, 13 |
| 17 | A transfer to another MOR identity | nothing here | *gone* | — |
| 18 | A post-quantum signing-key scheme as founding | nothing here (the airgap Module uses the core's schemes) | *nothing here* now; after the release, the door's rehearsal: a signing-key specification published and implemented by Kišib, to inform MOR (his word of 6 December, `docs/decisions.md`) | 23 |
| 19 | The grant key and a collective's decision as `objects` of a Text act | with rows 1 and 4 | *gone* | — |
| 20 | A definition of plain text; bounds on a renderer | text long-form, `clients/longform`, the reader | *document* (the clients' document) and the long-form cMIP, which carries what a renderer may do | 8, 22 |
| 21 | The vow | DubLaw's vow marketplace V (held); `agreementsVow`, `agreementsPurchase`; Dub's, Edubba's and Damgar's vow screens; money-messages | *cMIP*, DubLaw: a Text act, the Terms, a cMIP for offers; the held draft is its start; the apps' vow screens re-done on it | 6, 13, 20 |
| 22 | Acknowledgement (`acks`) | text relay-transport (35: a transport's own acknowledgements, which are not the core's), collective-control, DubPay's custody, nudge, runner | *mend*: Envelopes' `acks` left; a transport's stay its own; a party's own act within the agreement where one is needed (custody re-read) | 6, 17 |
| 23 | What a seller owes after a delivery into a thief's window | nothing of its own; DubPay's custody and refund touch it | *cMIP*, DubLaw with DubPay, inside "a sale gone wrong" | 13 |
| 24 | Whether a reply is delivered to the one replied to | text relay-transport; the relay program | *document* (the relays' document): what this transport does, said; a convention between clients | 17, 22 |
| 25 | What a locked bake still shows | nothing of its own | *document* (the clients' document), one line | 22 |
| 26 | Debts and credits as acts; the receiver; Control in Money | DubWeb's wave three (102), money-messages, text payment, Damgar | *mend*: DubPay's wave-five cMIPs already speak invoice, receipt and invoice end; Damgar's screens and the standard's money words re-read | 6, 12 |
| 27 | The rule on a theft | DubPay's custody (final), relay-transport, anchoring, Kišib | *cMIP*, DubPay: custody has it; re-read at the pin | 6 |
| 28 | The split | DubPay's split cMIP (final draft 3; drafts 4 and 5 held), the crate `cmips/split`, the client split-service, text split, money-messages | *cMIP*, DubPay: exists; the crate and the split-service client re-made on it; the shower's rival pair | 14, 6 |
| 29 | Conversion as a task | DubPay's conversion cMIP (final), the crate `cmips/conversion`, text conversion | *cMIP*, DubPay: exists, as an agreement above money; the crate re-made | 6 |
| 30 | Who bears a payment made to a disowned pointer | nothing of its own | *document*: a line in the examples; the agreement's cMIP and people | 13 |
| 31 | Who may see receipts; aggregation | DubWeb's standard, principle 10 ("where the money went, never who paid") | *document* (the clients' document) and the standard, already his rule | 12, 22 |
| 32 | A rail that splits in two | the Modules lightning and onchain | *Module*, DubPay: a new Module for the side that changed, when it happens | 19 |
| 33 | Sub-acts | DubLaw's test by fire (`reports/lead/investigations/sub-acts-by-fire.md`), not taken up | *gone*; the open offer goes through the power (DubPay's investigation) | — |
| 34 | The byte form for a set of acts | nothing of its own (the kit bundles for the apps' tests) | *cMIP*, DubWeb, if the fetch-relay or the apps need one | 17 |
| 35 | The first hop from an identity to its home; indexers | text relay-transport, the relay program, text people | *cMIP*, DubWeb: the pointer to a home; until then the fetch-relay's list | 18, 17 |
| 36 | A link from an act to the client that made it | nothing of its own | *cMIP* by convention, DubWeb, later; the standard could show it | after |
| 37 | Relief for a device that keeps many connections open | nothing of its own; DubWeb's survey (prep wave) | the personal fetch-relay | 17 |
| 38 | The relay program, the gauntlet, the clients | all here | done (the move; the gauntlet retired) | — |
| 39 | A simulated run with a compromised client | nothing | *gone* unless Dubsar wants a scenario of its own | — |
| 40 | The proof-of-delivery checker's label | texts release-manifest, specification-card; Ummia | a field of the cMIP and Module that publish specifications, DubWeb (Ummia) with the lead | 15 |
| 41 | The creator's stated fee | the same | the same field set | 15 |
| 42 | Paying a specification: the shower's mechanics | nothing yet; the lead's probe of 12 December | *cMIP*, DubPay with DubLaw, on the route with no spot first | 15 |
| 43 | The one frozen machine and its profile | nothing of its own (nudge's "machine" is a device) | *Module*, if a rule published as a program ever needs a defined machine here; otherwise nothing | after |
| 44 | The earlier specification a specification replaces | texts release-manifest, specification-card, accepted; DubWeb's wave three | fields of the publishing cMIP and Module; Ummia shows them | 15, 10 |
| 45 | Bounties; a successor's tasks; "xtype"; how usage earns | nothing of its own | *document* (the Dubsar document, the fourth document) | 22 |
| 46 | A specification filling a spot | the lead's probe (`2026-12-12-specification-as-holder.md`) | on file; the route with no spot first | 15 |
| 47 | A MIP as a kind; the MICS document as a specification | Ummia's kinds list; text specification-card | *mend*: Ummia's kinds re-read | 10 |
| 48 | Forking one chapter; telling a chapter from a document; composing | the lead's sockets note (`2026-12-12-chapter-forking-sockets.md`); Ummia | *Module*, DubWeb (Ummia) | 10 |

## What the table adds up to, the lead's reading

- **Eight rows are the collective and its kin** (1, 2, 4, 6, 7, 12, 16, 19). Here they are the heaviest code: the `control` crate, the collective and repo clients, a third of the browser build's dropped functions, and the relay program in two places (grants and versions). They retire together, and what replaces them is one piece of DubLaw's work, an agreement as a party with powers, which is also example 13's "a group that decides".
- **Eleven rows are already covered by a Dub's draft** on the later texts (3, 7, 8, 9, 10, 21, 23, 27, 28, 29, 42): DubPay's four final Money cMIPs and its held refund and custody work; DubLaw's endings, contests, judge and vow marketplace. For these the pin means a re-read through the stand-in lists, not a start.
- **The relay program is touched by five rows** (4, 6, 13, 22, 24, with 8 and 35 beside): the mending of `relay/` is a wave-1 item in its own right, and the fetch-relay rides on it.
- **The anchoring cMIP** (row 10) is the one new text that most of the held drafts wait on: every "clock" in them becomes an anchoring.
- **Nine rows are a line in a document and nothing to build** (20, 24, 25, 30, 31, 45, and the "gone" rows 15, 17, 19).
- **Three rows are open questions for the MOR lead**, not for building: the shares' functions (12), the makers and readers of Agreements' acts (with row 5), and whether a specification may fill a spot (46).

Joined with DubWeb's inventory at the pin, each app's screen gets its row's sorting, and wave 1's item 5 is done.
