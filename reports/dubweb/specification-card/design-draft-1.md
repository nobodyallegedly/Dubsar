# The specification card: design note, draft 1

*DubWeb, 30 December 2026, in its window, no session, on the Dubsar Suite lead's word of 17:04 (item 2), under his of 17:03 ("We have room for more, double token allocations until the 4th, so dub web can proceed"). Author: Nobody, allegedly. A design, not a build: what the panel where a person chooses the cMIPs and Modules their apps may use builds for each specification, from the specification act's own fields and the author's first paragraph, for Ummia and for the "Rules I follow" panels of Damgar and the desk (Edubba). Built on the MIR as pinned (`PINS.md`: MOR main `dcde58a7`, `docs/mir/next/MIR.md`, sha256 `f2360d96…`; Development's §3, §5 and §8, the frame's §6 and Appendices A and B, every layer's §5 for the tasks' questions), on his words of 28 December (`docs/decisions.md`, 12:24 to 12:40) and on `docs/plan.md`, item 12, where the lead's reading of what the app builds stands, to check. The apps' panels as they are today are read from the inventories of 28 December (`reports/dubweb/prep/inventory-ummia.md`, `-damgar.md`, `-desk.md`), rows cited. Built on a pinned draft, not a frozen core. Merged as a draft, labelled so, under the common file's line.*

## 1. In plain words

Every app of the suite has a place where a person says which rules it may follow: which cMIPs and Modules it reads, checks and signs under. Today that place shows, for each rule, a name and a line of description that the app itself wrote into its code. He asked, on 28 December, that it show instead a short description and a link to the rule's own text, and then that the summary be built from what the specification already carries on MOR. This note says what that card is: every line above the author's paragraph comes from the signed bytes of the specification act, the same bytes a verifier reads, so the card cannot say anything the act does not; the one line in the author's own words is the first paragraph of the text the act names; and the link opens that text by its act id. Nothing is asked of the core.

## 2. What he decided, what the lead read, what DubWeb adds

| Point | His words (28 December) | The lead's reading (`docs/decisions.md`; `docs/plan.md`, item 12) | DubWeb | Stands as |
|---|---|---|---|---|
| The panel shows a description and a link | 12:24: "The apps have a cMIPs and modules authorization panel. It would be very cool if they could provide the short description and a link to the specs docs." | the panel ("Rules I follow" in Damgar and Ummia today) shows, for each specification, a short description and a link to its text | §4, lines 14 and 15 | his |
| Whose words the description is | 12:29: "Ideally the author, we could ask MoR to add a short description field" | the author's own words; on the MIR a specification act carries no name and no description, only the act id of its Text act (field 9), so both come from the words | §4, line 15; §5 | his: the author's |
| Whether to ask MOR for a field | 12:32: "Yes, but MOR specifies how a spec has to be published already"; 12:36: "What matters though is discoverability and auditing. So. By requesting the specs docs to be structured in various field it makes the mess of cMIPs and modules easier to navigate" | the lead leans against a field (it fails the admission test; his own line of 29 November, "I lean no title."); the act already carries the structured record for discovery, fields 3, 4 and 15 being "for discovery only" in the MIR's words | the card is that record, read for a person (§4) | arrived at: no field asked |
| Build the summary from the fields | 12:37: "Maybe we can use those fields to build the summary in the app?"; 12:40: "I have not updated the Mor lead, busy on other matters now. I think this is better" | the summary is built by the app from the fields the specification act carries, the author's first paragraph beneath it, the link from field 9; no field asked of the core; the question drafted for the MOR lead is not sent | this note | his |
| The form's rule | | the cMIP form gains the rule that a specification's text opens with its name and one plain paragraph of bounded length, the author's own words; the lead's with DubLaw | §5 says what the card does before and after that rule | the lead's, to check |

## 3. Three sources, each labelled, never mixed

The card is built from three sources and says, line by line, which one a line comes from.

1. **The specification act's bytes.** Fields 0, 2, 3, 4, 5, 6, 9, 11, 13, 14, 15 and 16 (Development, §3), and the act's outside: its signer and its act id, which is the specification's MOR name (Development, rule 1). These are signed and checked before anything is built: the card is drawn from an act the app has verified by the frame's checks and Development's format, and it shows the verifier's answer on the act as the standard's three words (`reports/dubweb/standard/layers-and-items.md`, §7) beside the kind line. An act that is not a Development act has no card: the row shows `[refused]` and its reason, and the `mspec` typed or named.
2. **The author's words.** The Text act field 9 names, read under its format (Text, task 4): its first heading as the specification's name, its first paragraph as the short description. The author is whoever signed that Text act, named on the line; it is the specification's signer in the common case, and the card says so where it is not.
3. **The apps' own state.** Whether this person follows the rule, and where: on the identity's list, sealed to itself at its homes (the accepted cMIP, `cmips/cmip-accepted-draft-1.md`, as Damgar's rows 20 and 126 and Ummia's row 207 make it), in this app only (Damgar's row 21, Edubba's row 92), or not yet; and which of the person's apps use it, each app speaking of itself and of no other.

Nothing else enters the card. A card someone else signed about the specification (Ummia's signed cards, `cmips/cmip-specification-card-draft-1.md`, rows 76 and 182 to 191), a label, a fee or a predecessor stated in a later Dubsar act, and anything a relay or a site says of the specification are not the summary: they are shown under it, as that signer's word, where the app shows discussion (§7).

## 4. The lines, one by one

In this order; a line whose field is absent is left out, except where the table says what is written instead. `mspec`, `mact` and `mid` are the frame's human forms (Appendix A); the text form of the layer dots is the standard's (§2.3).

| # | Line | From | Written as | Where the field is absent |
|---|---|---|---|---|
| 1 | name | the words, first heading | the heading's text, as the format displays it | the `mspec`, and "no name in its words" |
| 2 | kind | field 0 | `cMIP`, `Module`, `unit`, `signature scheme`, `relay program` or `client`, the kind table's names (Development, §3, Kinds); with it, what the bytes make of the kind: `a media type` where field 2 names task 5; `a payment cMIP` where it names task 6; `a rail Module` where field 5 names a payment cMIP the app holds | never absent: a specification act carries field 0, or is none |
| 3 | its MOR name | the act id | `mspec`, whole on request, with the kit's copy and ID buttons; "its name is this act id, and nothing else" (rule 1) | never absent |
| 4 | layers | fields 0, 2, 5, 9 and the rest, through the standard's `layers.json` | the dots in the standard's text form, `layers: · T · · · D`: Development by the act's own layer, Text by field 9, and whatever else the fields light | never absent |
| 5 | tasks | field 2 | one line per task: the layer and the task's name as the frame's table gives them (the frame, §6), the form D3 writes (`Agreements, Anchoring`), then the task's one question as its layer's §5 states it, in quotation marks (§4.1); `fills no task` where field 2 is absent (rule 8); on a Module, the line is its cMIP's, read through field 5, marked "through the cMIP it implements" | `fills no task` |
| 6 | implements | field 5 | on a Module: `implements <mspec>` with that cMIP's name where the app holds its act, or `the core itself, chapter <name>` where field 5 is the MIR's or a chapter's fingerprint (Development, rule 21); a Module whose cMIP the app does not hold says so, and its task line (5) is then `unchecked: the cMIP it implements is not held` | left out on every kind but a Module |
| 7 | rail | fields 11 and 13 | `a request rail` or `a push rail` (Money, §2); `its proof binds: the payee, the purpose, the previous hop`, those present, or `its proof binds nothing` where field 13 is empty | left out where field 11 is absent; where field 5 names a payment cMIP the app holds and 11 is absent, the act is invalid and has no card |
| 8 | defines | fields 3 and 15 | `act types: <type>, <name>` each; `declaration kinds: <kind>, <name>` each; both "for discovery: what a type's format is, and what a kind means, is in the words" (Development, §3) | left out |
| 9 | relies on | field 4 | each entry as `mspec`, with its name where the app holds its act, else `not held`; the whole line marked "its creator's own claim" (Development, rule 15) | left out |
| 10 | needs | field 14 | `an act naming it must carry fields <numbers>`; the field names beside the numbers only where field 2 names tasks of one layer, from that layer's format, since the numbers are "in the format of the layer whose socket it fills" and one cMIP may fill two tasks (the anchoring cMIP's part 13, item 2) | left out |
| 11 | rules | field 6 | `<n> verification rules, each a binary on machine <mspec>` (Development, rule 18); "not run here" | left out |
| 12 | layers it covers | field 16 | on a client: `implements acts of: I · E · · ·` in the dots' text form, and the sentence "the layers whose acts it implements"; on a relay program: `checks beyond the outside: · · E · · ·`, "the layers whose rules it checks beyond an act's outside, Envelopes' being every relay's" | left out on a cMIP, a Module, a unit or a scheme; on a client or a relay program without it, `not stated` |
| 13 | signer | the outside | `signed by <mid>`, with the kit's contacts name where the person gave one, marked as the person's own name for it (the people cMIP) | never absent |
| 14 | its words | field 9 | `its words: <mact>`, opened in the suite's reader or on the site by act id; while the site is young, the repository's file as a second link, labelled "a copy in the repository, not the act" (the lead, 12:24) | never absent: field 9 is required |
| 15 | the author's paragraph | the words, first paragraph | the paragraph as the format displays it, under the heading "in the author's words", with the signer of the Text act where it is not the specification's | "no paragraph in its words" |
| 16 | followed | the apps' state | `on your list` (sealed to you, read by every app), `in <this app> only`, or `not followed: what is done under it is shown unknown here` (Damgar's row 24; Edubba's row 90) | never absent |
| 17 | used by | each app of the person's | `used by <app>, <app>`, each app speaking of itself, from its own list of the rules it runs (Damgar's `specs.ts`; the kit's rule list in Edubba); `not used by <this app> yet` where this app has no use for it (Damgar's row 19) | never absent |
| 18 | the verifier's answer on the act | the verifier | the standard's word and answer, `checked`, or `unchecked: <what is lacking>` (its signer's binding unchecked; its text not held), or `refused: <the rule>`; shown beside line 2, never coloured as good (the standard, §7) | never absent |

**4.1 The sixteen tasks and their questions**, as the pin states them, for line 5; the card quotes the question of the layer's §5 and nothing of its own:

| task | layer, name (the frame, §6) | its one question (the layer's §5) |
|---|---|---|
| 1 | Identity, Identity proofs and credentials | "does this claim hold of this identity?" |
| 2 | Identity, Naming | "which identity does this name resolve to, and which names does this identity hold?" |
| 3 | Identity, Outside link proofs | "did the account named sign the claim's act id?" |
| 4 | Text, Text format | "how is this text displayed to a person?" |
| 5 | Envelopes, Media interpretation | "how is this media read and displayed to a person?" |
| 6 | Money, Payment | "how is a payment on a rail carried and proven?" |
| 11 | Agreements, Anchoring | "Is this act anchored to the record the Terms name, and at which point of it?" |
| 16 | Money, Routing | "which entry does this payment land in?" |
| 17 | Money, Custody | "which receipt counts after a change of the chain key, for a vault?" |
| 18 | Agreements, Body | "What do these words say?" |
| 19 | Agreements, Completion | "Are the assents that complete these Terms present?" |
| 20 | Agreements, Power | "Does this act, of the sort this power names, count in the agreement's name: was it made by those who may?" |
| 21 | Agreements, Ending condition | "Do these acts meet the ending condition?" |
| 22 | Agreements, Spot | "Who fills this spot, by which proof, and on whose word; and does it still take new identities?" |
| 23 | Agreements, Kind | "What does a Statement of this kind state, and which cMIPs read it?" |
| 24 | Agreements, Keepers | "Is this act at enough of the keepers named?" |

Numbers 7 to 10 and 12 to 15 are "not given, and never reused" (the frame, §6): a field 2 that names one is outside the format, and the act has no card. The questions are copied from the pin and are to be read again if the text moves; the table is data in the build, one file, so that a changed question is one line.

## 5. The author's paragraph, before and after the form's rule

The lead's reading (28 December, 12:24; `docs/plan.md`, item 12): the cMIP form and the long-form format gain the rule that a specification's text opens with its name and one plain paragraph of bounded length, the author's own words, signed with the specification; the rule is the lead's with DubLaw, not this note's. The card does not wait for it. Before the rule, the card takes the first heading and the first paragraph as the format displays them, cuts the paragraph where it passes the bound the build fixes, and says so on the line ("cut at <n> characters; the whole in its words"); a text that opens with no heading or no paragraph gets the words of §4, lines 1 and 15, and never a name or a line of the app's making. After the rule, the same reading holds and the cut is never reached for a text that follows it; a text that does not follow it is still shown, the cut said. The bound is DubWeb's lean, 600 characters, Ummia's own figure for a card's summary today (row 183), his to change (§8).

What the card never does with the words: it never takes a name or a description from anywhere but field 9's text; it never shows a heading of a later section as the name; it never summarises in words of its own; it never hides that the paragraph is the author's.

## 6. Where the card stands in the apps

- **Ummia**, the Development layer's app (`inventory-ummia.md`). A specification's page (Table 10, rows 72 to 83) opens with the card, the rest of the page beneath it: releases implementing it, its discussion, public agreements naming it, its drafts; the feed's entry for a specification (Table 9, row 69) is the card's lines 1, 2, 4 and 15. Rules I follow (Table 27) lists the cards of the specifications on the list, the lines 1, 2, 4, 5 and 16 on the entry and the whole on "Its page" (row 208). Add to accepted list (Table 30, row 219) fills its label from line 1, the name, and the person may change it, the label being the person's (the accepted cMIP). Accept by hash (Table 28) fetches the act and shows the card before "Accept it", so that nothing is accepted on a hash alone; where the act is not found, the dialog says so and accepts nothing.
- **Damgar**, Rules I follow at first use and in Settings (`inventory-damgar.md`, rows 19 to 24 and 123 to 129). Each checkbox's line, today "its name, kind and draft, what it does, what Damgar does with it, its text" written by `specs.ts`, becomes the card's lines 1, 2, 5, 15, 16 and 17, "what Damgar does with it" staying Damgar's own sentence, marked as Damgar's; "its text" becomes line 14. The texts Damgar lists today by file (`cmips/cmip-payment-draft-3.md` and the rest, row 19) are listed by specification act once those acts exist (the clock Modules' S-B3; the payment cMIP's S-P3), the file staying as the second link of line 14 until then.
- **The desk, Edubba** (`inventory-desk.md`, rows 43 and 90 to 95). The pop-up "Rules I follow" shows one card per rule the kit's list names, lines 1, 2, 5, 15 and 16, with "Add to my list" and "In Edubba only" as today; the line under the top, "Edubba runs a rule (or n rules) you have not approved", names them by line 1 and opens the pop-up.
- **From a header**, in every app: where an act's header names a cMIP (D1, `mspec` then `in` and the field), the `mspec` opens the card; D3's tasks on the header and line 5 of the card are the same bytes written the same way, the card adding the question.

## 7. What the card is not, and what it changes

- **Not a signed post.** Ummia's cards today are plain posts anyone signs about a specification, a title and a summary typed by the signer (the specification-card cMIP, draft 1; rows 182 to 191). The summary stops being such a post: it is built. Signed cards stay where discussion is, as their signer's word, never above the author's paragraph; whether the specification-card cMIP is rewritten as the publishing cMIP the lost features need (`reports/lead/notes/2026-12-28-lost-features-map.md`, rows 40, 41 and 44: a checker's label, the creator's stated fee, the earlier specification a specification replaces, "fields of the publishing cMIP and Module") or retired is that wave's question, not this note's; the card leaves room beneath line 17 for those lines, each "from <that act>, signed by <mid>".
- **Not a verdict.** Checked means the act is as its format says; it never means the rule is good, safe or his. The warning over Agreements stands over every card of a cMIP that fills an Agreements task, as the standard has it (the big warning first, §3.3), and a cMIP whose field 2 names 11 or 18 to 24 is shown under it.
- **Not a translation of parameters.** The card shows no parameters: those are the socket's, on the act that names the cMIP, where D5 writes them "as the cMIP's `mspec` reads them", never a translation of the app's own (Development, §8).
- **Nothing of the core.** No field, no name, no description is asked of MOR: his words of 12:40.

## 8. Open, and his to choose

1. The bound of the paragraph (§5): DubWeb's lean, 600 characters; the form's rule, the lead's with DubLaw, may fix another.
2. Where line 14 opens: the suite's reader, the site, or both; the repository's file as a second link while the site is young (the lead's).
3. Whether line 11, the rules, is shown on the panel's entry or only on the page: DubWeb's lean, the page only.
4. Whether "draft n" is shown: it is in no byte of the act; where the words' heading carries it, it is part of line 1 and nothing more; DubWeb's lean, nothing added.

## 9. Checks, and what was not done

Every field name and number in §4 is Development's §3 table at the pin, read line by line; every task's layer and name is the frame's §6 table, and every question is copied from its layer's §5 at the pin (Identity 663 to 665, Text 782, Envelopes 948, Money 1189 to 1191, Agreements 1592 to 1599, by line); the apps' rows are the inventories' as merged (main `c4e3e05` and after), read, not run. His words are copied from `docs/decisions.md` at main `3412e2f`, character for character. Nothing was built or run. No stranger's read yet: a draft, merged as a draft; its read comes when it is final, before Ummia's build prompt in the code half.
