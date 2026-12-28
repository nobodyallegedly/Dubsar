# The cMIP form's sources, repointed at the MIR: a provisional concordance

*The Dubsar Suite lead, 28 December 2026; wave 0 of `docs/plan.md`. `docs/dubs/cmip-form.md` names its sources as Agreements draft 26 (its task table §6, its answer words §3.6, its field names §4), the header at the pinned commit, and Money draft 15's task table. The MIR holds all of them in other places and partly in other words. This note says where each went, read at MOR main `c3a90b71` (`docs/mir/MIR.md`); it is provisional until the pin, when the lead repoints the form with DubLaw (`docs/dubs/common.md`, "seams"). Nothing is changed in the form today.*

## 1. Where each source went

| The form names | In the MIR | What moved |
|---|---|---|
| Agreements draft 26 §6, the task table (K1 to K9) | the frame, §6, one numbering for the whole document; the rows for Agreements in its §5 | K1 Body → task 18; K2 Completion → 19; K3 Power → 20; K4 Ending condition → 21; K5 Spot → 22; K7 Kind → 23; K9 Keepers → 24. K6 (money passed on) is gone (removal list, row 3); K8 was not given. The letters go; the numbers stay for good ("a number is never reused") |
| Money draft 15's task table (6, 7, 16, 17) | Money, §5 | 6 Payment, 16 Routing, 17 Custody stand; 7 Conversion is no task (row 29): "Number 7 is not given, and never reused" |
| the other layers' tasks, which the form did not name | the frame, §6 | 1 Identity proofs and credentials, 2 Naming, 3 Outside link proofs (Identity); 4 Text format (Text); 5 Media interpretation, 11 Anchoring (Envelopes). A cMIP of these takes the same form |
| draft 26 §3.6, the answer words | the frame, §5, "The answers", for every layer; Agreements §2, "The answers", for which of them this part gives | shown, not shown, unchecked; valid, not valid; invalid; fork; dissolved, not dissolved; met, not met; disputed, both sides named; the qualifiers as shown, as anchored, per anchoring, relied on, set aside. "In force", "bound" and the G-rule words of the drafts are gone |
| draft 26 §4, the field names | Agreements, §3: the Terms table (type 0) and the Statement table (type 1) | `for` is the frame's common field at the inside's key 11, never in the payload; `under` is gone (row 5); every field is listed with the rules that read it, so a vector names a field and the rule |
| the header at the pinned commit | the frame, §7, "The header, and the three verbs" | the lines the tables cite (A1 to A8, C3 to C5, D1); Development's own lines translate a cMIP's specification for every act that names it in a socket |
| "the task it plugs into" (the form's part 3) | the frame, §6; Development, §3 (field 2 of a specification) | a cMIP declares every task it fills in field 2 of its specification act, by number, ascending; a verifier counts it only for the tasks it declares (Development, rule 8). One cMIP per socket, with its parameters; the same question asked in two fields is two tasks |
| "accepts and produces" (part 5) | the task's row in its layer's §5 | each row gives the one question, what it accepts and what it produces; the "needs" an act must carry for the cMIP go in field 14 of its specification (Agreements, 5.8.4) |
| "what it never does" (part 8): draft 26 §6's guarantees | the frame, §6, "What no cMIP may break"; Agreements 5.8 (the stated where), 5.8.5 (the anchoring), 5.10.6 (the unknown party) | who signed; what names what; a fork; the words and how a reader gives them; declared tasks only; a record that decides status or money counts only with something its beneficiary could not have produced alone; every protection others hold over a party needs that party's signature to change; no answer over a dispute without naming it |
| "vectors" (part 11): acts in the source's field names | Agreements §3 and Money §3, in the MIR's bytes (encoding 3 with `for` at key 11) | the vectors are rewritten when the codemeister's set exists; the form's demand (at least one case per answer word the task can give) stands |
| the warning (part 2) | Agreements, the included commentary at its head: "Agreements is not to be used bare." | unchanged; his two lines stay quoted beside it |

## 2. What the form gains (the lead's proposal, to check with DubLaw at the pin)

- **The specification act.** A cMIP is published as a Development specification of kind 0 (field 0), its words in a Text act (field 9), its tasks in field 2; it MAY carry field 3 (act types it defines), 4 (dependencies), 6 (verification rules), 14 (needs), 15 (declaration kinds). The form's part 1 (name and fingerprint) becomes: the act id of its specification, which is its MOR name; the text's own fingerprint is no longer the name.
- **A Module's form.** A Module is a specification of kind 1 with field 5, the cMIP it implements; a rail Module carries 11 and 13 (Money reads them there). The Dubs' Modules (lightning, onchain, timestamp, airgap) take a short form of their own: what it implements, its rule's binary and machine (field 6), and for a rail its kind and what its proof binds.
- **A kind a cMIP defines** (task 23) and **a power's sort** are named the MIR's way: a Statement's `kind` is a word or a socket; a power's sort is a kind, or a pair of a layer's specification and an act type.
- **The companion.** Beside each cMIP, a short text in plain words for those who wish to browse (his word of 27 December: "some commentary for those who wish to browse"), shown in Ummia beside the specification. Not part of the cMIP's text; it is the fourth overarching document's material (`2026-12-28-four-documents-outlines.md`).

## 3. What waits for the pin

The rewrite under his read (`docs/mir/next/MIR.md`) is in scribe passes; its numbering of sections, and possibly of fields, may differ from the final draft's cited here. Every "§" and rule number above is re-read at the pin; the task numbers and the answer words are the part least likely to move.
