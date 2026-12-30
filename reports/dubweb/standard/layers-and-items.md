# The shared standard: layer dots, the item, the list screen (spec, draft 6)

*DubWeb's proposal, 2 December 2026, for the Dubsar apps' shared standard. Author: Nobody, allegedly. A spec, not a build. **Draft 6, 30 December 2026:** draft 5 with the anchoring cMIP's draft 1 taken in (DubPay's `reports/dubpay/wave-1/anchoring/anchoring-cmip-draft-1.md`, merged as a draft, with the two clock Modules under it, `modules/module-bitcoin-clock-draft-5.md` and `modules/module-clock-timestamp-draft-4.md`): the carrier Statement, the answers "anchored at <point> on <record>", "not yet anchored" and "unchecked", the qualifiers as anchored and per anchoring, a `record` row, the record line A4 on an act's screen, and how a point and a trusted party are written. And with the pin: the rewrite is pinned (`PINS.md`: MOR main `dcde58a7`, `docs/mir/next/MIR.md`, sha256 `f2360d96…`, 1,946 lines); draft 5 was written on `1fd7fd55`, and this draft re-read it against the pin, every sentence it quotes from the rewrite found again there; §11 says what moved between the two commits that touches this spec, and what this draft does about each. The field tables of §2.6 and §3.2 still stand on the pins of 2 December, to be rewritten on the pin with Build 3's prompt, on the lead's word. A touch-up follows the cMIP's draft 2; no stranger's read before that set. **Draft 5, 29 December 2026:** draft 4 with the words of the MIR's rewrite applied, as DubWeb's read of 29 December lists them (`reports/dubweb/mir-next-read-2026-12-29.md`, §5), and nothing else: §10 says what changed. The rewrite was then read, not pinned (MOR main `1fd7fd55`, sha256 `1e887822…`). The word for `disputed` is his (§9). Draft 4 was draft 3 with §8. Draft 3: draft 2 (commit `5e4485e`) after its second read (`read-2.md`, branch `claude/dubweb-standard-read-2`, `933f285`), its seventeen points answered in `answers-to-read-2.md`; no third read, by the Dubsar Suite lead's word. Draft 2 was draft 1 (`layers-and-items-draft-1.md`, commit `4e60b31`) after its one stranger's read (`read.md`, branch `claude/dubweb-standard-read`, `cfdf0e7`, Dubsar PR 52), every point answered in writing in `answers-to-read.md`. Built on drafts, not a frozen core. Ground: `PINS.md` (Agreements draft 26 `d631e713`; the header draft 2 `54e5566a`; Money draft 15 `50dc49b6`), each file's SHA-256 checked. **Rechecked the same day against Money draft 15's third pass** (`31cdcbf0`, SHA-256 `36779977…`, `PINS.md` at Dubsar main `9770d9e`): every Money field named in §2.6 and §3.2 is in its tables under the same name and meaning (`payee`, `amount`, `to`, `serves`, `text`, `for`, `rail`, `rails`, `paid`, `answers`, `refund route`, `closes`, `settled by`, `previous`), and §3.3's words are its own ("closed", "settled", "not settled", "fork", "as shown"); one line added, a vault entry's unit. **And against Agreements draft 26 after its pass of 2 December** (`bbcdb0a0`, SHA-256 `8f542923…`, `PINS.md` at Dubsar main `3a924d7`): `under` is gone from its tables and `for` holds "the root of the agreement the act is made for … never a signer", as this spec already read them; every other field of §2.6 and §3.2 stands by name and meaning; three lines changed: a power's sort that names another layer's act type (it names a Text act), `authors`, and order given as a cMIP's output (§3.5). In this spec's own tables `for` names an agreement only and `under` is not read (MOR's ledger, "Only agreements are acted for; one field, `for`"); the header is implemented exactly as pinned (since 2 December, 16:20: `833b5755`, A2 on `for` alone; the word "under" stays in C3, A1, A3 and A7, for cMIPs). Nothing here is built on the sub-act. DubWeb's wording unless quoted; every default marked "DubWeb's lean" is his to change (§9).*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

His words (Dubsar `docs/decisions.md`, 1 December 2026):
- "Idea for the Dubsar apps: color coded dots that show the layers involved."
- "Also, MOR has separate acts, but when they interact with each other via agreements the apps could show it as one unique item that evolves"
- "Of course, if the user wants to see the actual acts it can access them via a list screen"

## 1. In plain words

**Dots:** six fixed places, one per layer, each lit where that layer has a part in what is on screen. **The item:** the acts of one agreement, and the acts that stand on it or that it names, gathered by the app into one thing whose summary the app works out again each time an act arrives. **The list screen:** behind every item, the acts it was gathered from, each one openable. The acts stay separate and none is ever changed; the item is the app's reading, and says so.

Two rules hold the three together. A dot never says whether anything is good: that stays in the three words, beside it. And nothing is shown gathered that cannot be shown apart.

## 2. The layer dots

**2.1 Six places, fixed order:** Identity, Text, Envelopes, Money, Agreements, Development; initials `I T E M A D`. No place is ever left out.

**2.2 Two states only:** involved, or not. No third state, no status. A dot is never the only place a fact is shown.

**2.3 The text form** is the reference, and tests compare it byte for byte:

```
layers: · T · M A ·
```

An involved layer is its initial; a layer not involved is `·` (U+00B7). With the flag `--ascii`, and only then, `-`. One space between places. The test set holds both forms.

**2.4 The drawn form.** Involved: a filled disc in the layer's colour, its initial inside, with a one-pixel outline in the text's own ink, so the disc's edge never depends on the fill against the background. Not involved: a small centred point, no letter. The accessible name is the sentence: "Layers involved: Text, Money, Agreements". With `NO_COLOR` or `--no-color`, the text form.

**2.5 Colours.** Roles: `layer-identity`, `layer-text`, `layer-envelopes`, `layer-money`, `layer-agreements`, `layer-development`; and the status roles of §7. A status colour never colours a word's letters: it fills the chip behind the symbol. Three constraints, each checked by a script (the numbers are DubWeb's lean):

1. The initial or symbol on its fill: contrast 4.5 to 1 or more (WCAG's relative-luminance formula).
2. Any two of the eight fills (six layers, `refused`, `notice`): a CIEDE2000 difference of 15 or more.
3. The same pairs under each of three simulations of colour-blindness (protanopia, deuteranopia, tritanopia; Machado, Oliveira and Fernandes, 2009, severity 1.0): 10 or more.

The script's conventions, fixed here: a hex value is sRGB; it goes to CIELAB by the standard sRGB matrix and the D65 white; CIEDE2000's three weights are 1; a simulation's matrix is applied to linear RGB, the result clipped to 0 to 1, and the difference between two simulated fills is the same CIEDE2000. On the second read's one run under these conventions the eight defaults pass all three (the smallest margin: 10.87 against 10, envelopes and agreements under tritanopia): a count, not a check.

Where a default fails a constraint the build stops and reports it; it never picks another colour. Defaults (the Okabe-Ito set):

| Role | Fill | On it |
|---|---|---|
| `layer-identity` | `#0072B2` | white |
| `layer-text` | `#4D4D4D` | white |
| `layer-envelopes` | `#E69F00` | black |
| `layer-money` | `#009E73` | black |
| `layer-agreements` | `#CC79A7` | black |
| `layer-development` | `#56B4E9` | black |
| `refused` | `#D55E00` | black |
| `notice` | `#F0E442` | black |

**2.6 Which layers one act involves:** the act's own layer, and the layer of each thing one of its fields names. Both come from one data file, `layers.json`, and from the act's bytes; from nothing else, the verifier's answers included. The file lists **every** field the pinned drafts' tables give an act, each on one row below; an act with a field the file does not list stops the build's tests, so a new field in a later draft is caught, never guessed.

*The act's own layer,* by the file's first table, keyed on inside field 0 (`spec`), field 1 (`type`) and, for a bake, its media module: a bake whose media module is Development's media spec is a specification, so Development; any other bake, Envelopes; an encryption key (Envelopes type 4, "read as Identity's"), Identity; otherwise the layer whose MIR gives the type. An act whose `spec` names an act type a cMIP or a Module defines (Development, rule 16 at the pin: "A cMIP or a Module MAY define act types of its own") has no own layer among the six: it lights Development by the row below, and whatever its other fields light.

*What each field lights,* one row per field:

| Field | Lights |
|---|---|
| `text`; the Text act in Terms' `body`; the unit in `amount` (Terms, invoice, receipt); the unit of a vault entry; in an entry of `powers` whose sort names another layer's act type, that layer's specification, "by its Text act id" | Text |
| `serves`; `terms`; `closing_pointer`; `continues`; `for`; a party named as an agreement; `payee`, where the same act carries `for` holding the same bytes (Money: "the same root `payee` names") | Agreements |
| `answers`; `closes`; `settled by`; `settlement` | Money |
| `envelope`; `envelope_at` (on draft 26's word, "the act of that envelope's chain": Envelopes' draft at the pin gives no transfer type); a key delivery's field 2 | Envelopes |
| the socket in `body`; `completion`; the socket of each entry of `powers`; `condition`; the spot of each role in `parties`; the keepers' socket; a Statement's `kind` naming a cMIP; `spec` naming a cMIP; a bake's media module; a refund route's rail Module; a receipt's `rail`; each `rail` of a payee pointer's `rails`; a specification's predecessor; the rail Module or cMIP a vault, routing or custody declaration names; the Module a carrier's `content` names, by its specification's act id (the anchoring cMIP, rule 3) | Development |
| `previous`; `prev` | nothing more: the act's own layer |
| `signer`; `to`; `authors`; a party named as a signer; `payee` with no matching `for`; a keeper; the record an anchoring names (Terms' field 9, 32 bytes, A4's `mrec`) | nothing: an identifier, not an act |
| `version`; `proof`; `role`; a `kind` that is one of the four words; `content` held inline; a rail's `address`; a vault entry's `source`; an amount's value; a bake's work hash (field 1), its fields 3 and 5; a `hint` | nothing: it names no act |
| `relies_on`; `refs`; `resolves` (every entry: which are tips is the verifier's answer, not the bytes'); `content` where it is a fingerprint; the act a carrier's `content` names (`act`, by act id; the anchoring cMIP, rule 3); a key delivery's field 0; a receipt's `paid`; `objects` and `acks`, where an act's encoding allows them | **unfixed:** the named act's own layer where the app holds it; nothing where it does not |

**Identity** is lit by no fixed row: no field of the pinned drafts names an act of Identity but `paid`, which may name a vault declaration and is unfixed until the encoding gives its form. It is lit where an act of Identity is itself on screen, or is held and named by an unfixed field. **The signer never lights it:** every act has one, and a dot that is always lit says nothing.

**2.7 For an item,** the union of §2.6 over every act on its list screen. Every act named by an unfixed field is on the list screen (§3.2, group 3), held or as a gap row, so the union reaches it.

## 3. The item

**3.1 What it is.** One item per agreement, named by its root R. Draft 26: an agreement is "one Terms act, and every Statement made within it"; "Its identifier is the fingerprint of its Terms act (the **root**)". Scope, by his words ("via agreements"): acts tied to no agreement (an invoice with no `serves`, a receipt answering none and named by none) are shown as acts, with their dots, and form no item.

**3.2 Its acts, in three groups,** from bytes:

1. **The agreement's acts** (draft 26's own set): the Terms act R; every Statement whose `terms` names R. A carrier is among them by its bytes, a Statement whose `kind` is the anchoring cMIP's socket, its kind named `anchoring` (the cMIP, rules 3 and 7), and it counts for nothing under the Terms: Agreements' rules never count it (5.9.5, "is read by the anchoring task (task 11) and is not an act this rule counts"), so the item counts it apart (§3.3) and shows it with its own kind (§8.2).
2. **Acts standing on it:** every invoice whose `serves` names an act of group 1; every receipt whose `answers` names such an invoice; every invoice end whose `closes` names such an invoice; every act whose `for` names R (an act of another layer made for the agreement is "that layer's act, not one of the agreement's", draft 26, so it is here and never in group 1); every Terms act or Statement of another agreement whose `closing_pointer` or `relies_on` names an act of group 1 (shown as another agreement's act, naming this one).
3. **Acts it names:** every act or specification named by fingerprint, in any field of §2.6's table but `previous` and `prev`, by an act of group 1 or 2, and not itself in group 1 or 2 (draft 26, 5.13.1: an act "is read against the acts it names, in any field that holds a fingerprint"). A receipt named only by a Statement's `settlement` is here. An agreement named (a party, `relies_on`, `closing_pointer`) is shown as a link to its own item, never folded in.

Nothing else is in the item. An act of these groups that is named and not held is a **gap row** (§4.3). Identifiers (a keeper, the record an anchoring names, an identity) are shown in the lines of the act that names them, never as rows; the record also heads the `record` row of the summary (§3.3) and A4 of the Terms' screen (§11.3).

**3.3 Its summary.** Counts, and the verifier's answers in the words of the MIR that gives each, marked as the verifier's; never a word of the app's for what the acts amount to. In this order; a row is left out where its count is 0:

```
<the big warning, as its entry rules: full form until "I have read this", then the short form, its counts those of the Terms act R>
layers: · T · M A D
Terms: <mact>, signer <mid>; completion: <valid | not valid | not shown | unchecked>, <under <mspec> | by default>[: <reason>] (Agreements', as shown)
record: <mrec>, <the Module's mspec>[, <its parameters, as the Module's words write them>]: Terms <anchored at <point>, as anchored | not yet anchored[: <what might show it>] | unchecked: <what is lacking>>; acts under them: <y> anchored, <z> not yet anchored, <u> unchecked; reach <point> (the anchoring cMIP's; stated by <the Module>[, trusting <party> | own node])
parties: <n>; spots: <s>, assents naming them: <a>
statements: assent <a>, contest <k>, resolve <r>, anchoring <c>[, under <mspec>: <n>]…
invoices: <i>: settled <s>, not settled <u> (Money's, as shown); of the not settled: with an invoice end <c>, with none <o>; forks <f>[; of the not settled, <q> this app could not check: <what is lacking>]
receipts: <r>; answering no invoice held: <x>
ending: <dissolved | not dissolved | not shown | unchecked>[: <reason>] (Agreements', <as shown | as anchored>[; per anchoring: <the other anchoring, and its answer>])
acts: <n> held: <c> checked, <u> unchecked, <r> refused[; <d> disputed]; <g> named, not held
assembled by <app> <version>, as far as I can see: <k> keepers read (<name>[ at <position>]; …)
```

- **Always shown:** the warning, `layers`, `Terms`, `ending`, `acts`, `assembled`; and `record`, wherever the Terms name a record (field 9), since nothing counts under unanchored Terms. The other four rows are left out where their first count is 0.
- The `record` row gives the Terms' own anchoring first, in the anchoring cMIP's words (rules 16 to 18): "anchored at <point> on <record>", as anchored; "not yet anchored", not shown, with what might show it (a carrier not held, the depth lacking); or "unchecked", with what is lacking (the Module not held, its source unreadable, the carrier not opened). Then the counts of the agreement's acts under the record, carriers excepted, and the record's **reach**, the latest point the Module has read (the cMIP, rules 11 and 15), so that a deadline passed with no act is read as an answer of absence, naming the reach, and never as "nothing came after". Every answer on the row names the Module as the one that stated the entry and, through it, the trusted party where there is one (the cMIP, rule 12; the frame, §5): the timestamp clock's server, by its identity hash, named in the record's own parameters (`module-clock-timestamp-draft-4.md`, rules T2 and T5); the Bitcoin clock's header source as the client names it, by identity hash or in the client's own words, never an address, or "own node" where the reader runs its own (`module-bitcoin-clock-draft-5.md`, rule B5; its stand-in S-B1, waiting for the cMIP's draft 2). A **point** is written in the form the Module's words give it: for the Bitcoin clock a height with its block hash (rule B1), for the timestamp clock a time in whole seconds (rule T1); the app passes the strings in, and the library reads nothing into them. `<mrec>` is A4's form of the 32 bytes (§11.3). An act that was anchored and that the record no longer carries is "unanchored" from then (5.9.5 at the pin) and is counted among the not yet anchored, its row saying why (§8.2).
- `anchoring <c>` counts the carriers, which complete nothing, dissolve nothing, fill no spot and are no attempt (the cMIP, rule 5); a carrier is never counted as an assent, a contest or a resolve, nor under another cMIP's count, whoever signed it.
- The Terms row gives the verifier's answer on completion (draft 26, 5.4.1, §3.6): valid or not valid, naming the K2 cMIP, or the default "by default"; not shown, where an assent may be missing; unchecked, where the cMIP is lacking. Never a no for a missing act.
- The invoices row counts as Money counts: every invoice is settled or not settled, "nothing between"; an invoice with no end, or whose receipt's proof is pending or unknown, is not settled. The last part is the app's own note, never Money's word: how many of the not settled it could not check, and why (a rail Module not held; an answer pending or unknown).
- The ending row is qualified "as anchored" where the Terms name a record and the task answers under it (5.4.2(c) at the pin: not dissolved "as shown, or as anchored where the Terms name a record"), "as shown" otherwise; "per anchoring" is added where Agreements says the answer would differ under another record, naming it and the act's point on it (the cMIP, rule 20).
- `disputed` counts the acts the verifier answers disputed (an answer of Agreements only); each such act keeps its word by §7, and the count is shown so that a reader sees that something stands unsettled.
- A Statement of a K7 kind is counted under its cMIP, one part per cMIP. A keeper's position is shown where its service gives one (principle 6).
- The item has no status word of its own: a word belongs to an act.

**3.4 "Evolves."** The summary is computed afresh from the acts held each time one arrives. Nothing is stored as the item's state except what the app last showed this reader, used only to say "new since you last looked: <n> acts".

**3.5 Order.** Three sources, never mixed:

- **Proof, from the acts alone:** an act that names another, directly or through acts that name it, came after it (draft 26, 5.13.4). The list is built on this.
- **The record the Terms name: the verifier's, "as anchored".** Task 11 is Agreements', asked through the Terms' `anchoring`, which names the record, "by its identifier, which names the Module that reads it and that Module's parameters" (the frame, §6); the record is one "the core neither defines nor reads, a chain, a log or a service read through its Module" (the frame, §3 at the pin). An act is anchored once entered in the record, as the task answers, and one that names an anchoring without that answer merely claims one. Shown on the row in the anchoring cMIP's words: "anchored at <point> on <record>, as anchored" (rule 16); "not yet anchored" (rule 17), with what might show it; "unanchored: the record no longer carries it" (5.9.5 at the pin: the act "is unanchored from then, and every answer that rested on its anchoring is read again", which §3.4's recomputation does); or "claims an anchoring". It moves no row. One case orders: acts anchored to the Terms' record are ordered by their points through the Module, two at one point as the Module's words order them, and where the Module cannot, by knots alone, else not shown (the cMIP, rule 19; 5.4.5); two dissolutions so ordered stand in that order, each row saying "first, as anchored" or "second, as anchored", never in an order of the app's. Across two records never: the answer is "per anchoring", each record named, and no point of one is set against a point of the other (rule 20; 5.9.5).
- **Evidence, labelled as this reader's:** any other anchoring, and a keeper's ordered record (5.13.3). A label on the row; it never moves a row, unless the reader asks to sort by it, and then "sorted by <source>, this reader's evidence" stays on screen.

Where a cMIP's output gives an order (5.13.3: "or a cMIP's output where it is one"), it is that cMIP's answer: shown on the row under the cMIP's name, by §7's words, and it moves no row.

The library reads no keeper and no record itself: the app passes the task's answers and the readers' evidence in, each with its source's name, and says which is the Terms' anchoring.

**3.6 Open books.** An open book is a view published for people who do not hold the acts. It shows §3.3's rows as counts only, has no list screen, and shows no receipt, no signer of a receipt and no payer (principle 10; Money, rule 11 at the pin: a receipt "is signed by whoever brings the proof in, the payee or the payer"). A sum it shows is the app's own, labelled "summed by <app>", one sum per unit, never across units (Money, rule 15 at the pin: "An amount in one unit meets no amount in another"; no sum is ever Money's answer). How a stranger checks an open book without the acts is the three Dubs' seam act on the payment hash, not this spec.

## 4. The list screen

**4.1** Every item opens onto its list screen in one step, for the reader whose app holds the acts; each row of the summary opens the list filtered to the acts it counted. The big warning stands first on the list screen, and on the screen of each Agreements act, as its entry rules ("first, before any line of the act").

**4.2 Three sections,** §3.2's groups in their order; inside each, rows in an order that respects §3.5's proof, acts with no proven order between them sorted by act id (which says nothing, and the rows are labelled so). Rows are numbered once through the whole list.

```
<n>  <layers of this act>  <kind, as the header's C3>  <mact>  signer <mid>, <checked | unchecked: why>  <word>: <the verifier's answer, or the reason>  tied by <field> to <row n>[  order not proven][  text: <none: no route | no header in its text>][  <evidence label>]
```

The word is one of the three, by §7's table. Each row opens the act's own screen: its header lines compared with its text by the header draft 2's matching as pinned, its bytes on request. An act with no route to a text, or whose text carries no header, says so on its row and on its screen (principle 12).

**4.3 Gap rows,** for acts only: `<n>  named by row <m>, in <field>: <fingerprint>; not held, as far as I can see`.

**4.4 Nothing hidden by default.** Rows too, each labelled with the verifier's answer: acts set aside by a resolve; tips of a fork; invoice ends that fork one invoice; refused acts; other agreements' closing pointers; an act the keepers answered they do not hold, under Terms that name keepers and no record ("checked: not valid under <the K9 cMIP | by default>: not at <keepers>", so no act of the agreement, 5.8.2, 5.8.3); under Terms that name a record the keepers condition nothing (5.9.2 and 5.9.5 at the pin: "an anchored act counts from any copy whose act id the record commits to"), so "not at <keepers>" is then a label on the row, this reader's evidence, never its word; an act whose keeper cannot be reached ("unchecked"); an act held here and at no keeper read ("held here only"). A filter narrows the list only when the reader asks, and "showing <m> of <n>" stays on screen.

## 5. What a build delivers

A library with no screen of its own: `layersOf(act)`, `itemOf(root, actsHeld, keepersRead, evidence)`, `summaryText(item)`, `listRows(item)`, `openBook(item)`; pure functions, the same bytes out for the same bytes in; `layers.json` and the token file as data. A fixed test set, each case a set of acts and the exact text expected, in both `·` and `--ascii` forms:

Terms alone; Terms with an empty ending socket; an open offer with three assents, an invoice each, two receipts, one invoice end; a receipt answering no invoice held; a fork of two invoice ends; a contest and its resolve; a closing pointer from other Terms; an invoice with no `serves` (no item); a bake with no route to a text; an act of Identity alone; a receipt whose `paid` names a vault declaration, held and not held; two acts with no proven order; a Statement of a K7 kind; a missing assent (not shown as complete); a rail Module not held (unchecked); a receipt named only by `settlement`; `relies_on` naming a bake; an open book over a payer-signed receipt (no row, no signer); **an empty page** (a root asked for, no act held: "nothing held, as far as I can see", never "no agreement"); **an act signed and never sent** ("held here only"); an invoice made for an agreement with Money's answer shown and Agreements' lacking (unchecked, both answers on the row); a field `layers.json` does not list, and an answer §7's table does not hold (the tests stop); a specification beside an ordinary bake; an act whose `spec` names a cMIP; a `payee` with and without a matching `for`; a K2 cMIP answering not valid; Terms that name a record, with two dissolutions the record orders; an act the keepers answer they do not hold, under Terms that name keepers and no record, and the same under Terms that name a record (a label, not a word); an act answered disputed, with both names in its reason; a carrier anchoring an act, and a carrier from which no anchoring can be read; Terms not yet anchored, everything under them not shown; an act not yet anchored under anchored Terms; an act unanchored after its record's rewrite; two agreements on two records, per anchoring; a deadline passed by the reach with no act anchored; a record whose Module is not held (unchecked, on the `record` row and every row under it); a carrier signed by a stranger to the agreement, counted apart.

And the colour script of §2.5.

**Recheck when `PINS.md` moves again:** `layers.json` and §3.2 (both passes of 2 December are done, above); the header's lines against its next draft.

## 6. What this spec does not fix

A keeper's ordered record is "a service, not the core" (MOR, what stands now): no pinned text gives its form, so §3.5 takes it as evidence passed in. How a receipt's `paid` names a vault entry is the encoding's, open at the pin: until it is fixed, `paid` is unfixed. Envelopes at the pin gives no transfer type for `envelope_at` to name.

## 7. The token file, and the three words

| Token | Text mark, first on the line | Symbol (never without the word) | Colour |
|---|---|---|---|
| checked | `[checked]` | ✓ U+2713 | none |
| unchecked | `[unchecked]` | ? U+003F | none; dimmed |
| refused | `[refused]` | ✗ U+2717 | `refused` |
| notice | `[notice]` | ⚠ U+26A0 | `notice` |

**Checked takes no colour** (DubWeb's lean): a green tick reads as "this is good", a verdict the app does not give.

**Which word.** The table governs. The word is taken from the verifier's answer alone, never from a qualifier; where an act has two answers (an act made for an agreement: Money's, and Agreements', the header at `833b5755`: "two answers, each marked as its layer's, never one"), both follow the word, each under its layer's name, and the word is the lesser of their two words, refused before unchecked before checked (amended 2 December, after the header's third pass; made every layer's by draft 5: "where two layers answer of one act, each answers in its own right, and a client displays each answer marked as its layer's", the rewrite, the frame, §5, so Identity's answer on an everyday act stands beside its own layer's wherever it is other than valid); the answer follows the word, in the MIR's words, then its qualifier ("as shown", "as anchored", "per anchoring", "relied on, set aside"), then what it rests on: "under <mspec>", or "by default" with the default in the draft's words. The line between checked and unchecked is draft 26's own (§3.6): could something the app does not hold, or that has not happened yet, change the answer?

| The verifier's answer, or the header's | Word | Why |
|---|---|---|
| valid; not valid (a K9 "not at the keepers" included); shown; shown, as anchored ("anchored at <point> on <record>", the anchoring cMIP's rule 16); settled; not settled; dissolved; not dissolved; met; not met; a tip set aside by a resolve; Money's "counts for nothing"; a header line matching | `[checked]` | the answer is given and needs nothing more |
| unchecked; not shown; not shown, as anchored ("not yet anchored", with what might show it, the cMIP's rule 17; "unanchored", 5.9.5 at the pin); the anchoring cMIP's unchecked (its Module not held or not adopted, answering cannot tell, the carrier not opened, rule 18); fork (any layer's), each tip of it and every act built on a tip; **disputed** (DubWeb's lean, his to confirm, §9: both names in the reason, who disowned with the rotation and who relied with the act); a receipt whose rail Module answers pending or unknown (the core's word is unchecked, the Module's word named beside it); left unread; a keeper not reached; a header line "not in the header", "displayed, not compared" or "shown: not a line to compare" | `[unchecked]` | something is lacking or still open; the reason says what, and where to read it |
| invalid (Terms "whose socket carries parameters its cMIP does not take", 5.9.4 at the pin, among them); "not an act" (said with no layer's name); "not an Agreements act", "not a Money act" and the same of every layer and of a cMIP's or a Module's type, one wording; a header line not matching | `[refused]` | the rule and its reason; for a line, both values |

Every answer appears once. An answer the table does not hold stops the build's tests, as an unlisted field does.

A carrier's own row takes the word of a Statement shown, `[checked]`: what it states is an answer about the act its `content` names, and that answer stands on the named act's row. Where the cMIP reads no anchoring from a carrier, its `content` absent or not in the form (the cMIP, rule 3: "shown, as a Statement of the agreement, and no anchoring is read from it"), the carrier's row carries `[notice] no anchoring read: <reason>`, and the act's row stays "not yet anchored", the carrier named as what might show it. A carrier is never `[refused]` for it: the cMIP makes no act invalid.

A receipt's `amount` that differs from the Terms' is **not** refused: whether the invoice is settled is Money's answer (DubWeb's finding 1 on the header draft 2, with the MOR lead).

The standard's other parts (glossary, message catalogue, command and error shapes, exit codes, version line, release checklist) are still to specify, each as its own entry.

## 8. After the build: the gaps answered (draft 4)

*Added 2 December 2026. The build (`reports/dubweb/standard/build/`, branch `claude/dubweb-standard-build-bmkjc1`, `4408f30`, Dubsar PR 65) chose nothing and listed 22 gaps and 14 readings (`build/gaps.md`). Each is answered here. Where this section and an earlier one differ, this section governs.*

**8.1 What comes in** (replacing §5's signatures): `layersOf(act, actsHeld?)`; `itemOf(root, actsHeld, answers, keepersRead, evidence)`; `summaryText(item, app, reader)`; `listRows(item)`; `openBook(item, app)`. `app` is the app's name and version. `reader` says whether this reader has pressed "I have read this". `answers` also carries, for the Terms act R, one answer per socket, as the warning's entry lists them. Each keeper in `keepersRead` comes with the ids of the acts it holds.

**8.2 The list row,** whole:

```
<n>  <layers, in §2.3's text form>  <kind>  <mact>  signer <mid>, <checked | unchecked: why>  <word>: <answers>[  tied by <field> to row <m>][  order not proven][  text: none: no route | no header in its text][  anchored at <point> on <record>, as anchored | not yet anchored[: <what might show it>] | unanchored: the record no longer carries it | claims an anchoring][  stated by <the Module>[, trusting <party> | own node]][  first, as anchored | second, as anchored][  held here only][  this reader's evidence, <source>: <what it says>]
```

- `<kind>`: for an act that carries header lines, its C3. For an act of Identity or Text, the same form, written by the app from the act's inside field 0: the layer's name, `, `, and the type's name as its MIR names it (both from `layers.json`'s first table). For an act whose `spec` names an act type a cMIP or a Module defines (Development, rule 16 at the pin), that specification's `mspec`, `, ` and the type by the name its own specification gives it, or `type ` and its number where it gives none, or where the app does not hold that specification (the MOR lead's answer of 2 December, 17:48, for the header's next pass; the last clause is DubWeb's, to check against that pass). The kind of an act of Identity or Text, above, is by the same answer the wording the header will state. A carrier's kind is `Agreements, Statement, <the anchoring cMIP's mspec> anchoring` (the cMIP, rule 7; Agreements, §8).
- `<answers>`: one answer is `<the answer>[ under <mspec> | by default][, <qualifier>][: <reason>]`. Where the answer is the word itself, it is not said twice: `unchecked: rail Module not held`. Two answers (§7): `Money's: <answer>; Agreements': <answer>`.
- `tied by` is left out on the root's row, which is tied to nothing.
- `<record>` is A4's `mrec` (§11.3); `<point>` is in the form the Module's words give it (a height with its block hash; a time in whole seconds); `<the Module>` is its `mspec`; `<party>` an identity hash or the client's own words, never an address, as the Bitcoin clock's stand-in S-B1 reads it; an evidence label's two parts likewise: all strings the app passes in; the library prints them and reads nothing into them. Two dissolutions the Terms' record orders stand in that order where naming proves none between them. On a carrier's row, `tied by content to row <m>` names the act it anchors.
- `held here only` is the app's note, not an answer: on a row whose act no keeper read holds. The word still comes from the verifier's answer.
- The word stands bare before its colon on a row, as in §4.4; the text mark `[checked]` is for a line that begins with it.

**8.3 Other rows of the list.** A gap row: `<n>  named by row <m>, in <field>: <the fingerprint, in the form its field's row gives in layers.json: mact for an act, mspec for a cMIP or Module>; not held, as far as I can see`. An agreement named (a party; an entry of `closing_pointer`; an entry of `relies_on` that names held Terms): `<n>  layers: · · · · A ·  agreement <mact>: its own item  named by row <m>, in <field>`; it is counted neither as held nor as named and not held.

**8.4 The summary.** A row is left out only where every count on it is 0 (not its first count alone). `<k> keepers read` is `1 keeper read` for one, and `0 keepers read` with no brackets for none. Several K7 cMIPs stand in the order of their fingerprints' bytes. Several things lacking: each distinct reason once, in the list's order, joined by `; `. The warning's short form, after "I have read this", takes its counts from R's socket answers.

**8.5 The empty page** (a root asked for, no act held), whole:

```
layers: · · · · · ·
nothing held for <mact>, as far as I can see
acts: 0 held; 0 named, not held
assembled by <app> <version>, as far as I can see: <k> keepers read (…)
```

No warning: nothing of Agreements is shown. The list has no rows.

**8.6 The open book,** whole: the warning's full form; `layers`; the `Terms` row; `parties`; `statements`; `invoices`; `receipts: <r>`; for each unit, `received: <value> <unit's mact>, in <r> receipts, summed by <app> <version>`; `ending`; `assembled`. No `acts` row, no list, nothing else.

**8.7 `layers.json`.** Added rows: a power's sort that is one of the words, nothing; a power's sort that is a K7 fingerprint, Development; a specification's fields 2 and 7 and a bake's field 9, nothing. The rule that an unlisted field stops the tests holds for acts of Agreements and Money, whose drafts are pinned; on acts of the other layers an unlisted field lights nothing and stops nothing, until their drafts are pinned.

**8.8 The colour script** computes the sRGB matrix from the primaries and the D65 white (IEC 61966-2-1) and types none; two scripts agree where no number differs by more than 0.01.

**8.9 The build's readings,** confirmed as it made them: 1, 2, 3, 5, 6, 7, 9, 10, 11, 12, 14. Corrected: 4 (the word is not said twice, §8.2); 8 (§8.4's first sentence); 13 (the singular, §8.4).

**8.10 Still not built, by design:** the drawn dots and an act's own screen belong to each app; "new since you last looked" needs what the app stored.

**8.11 Rechecked against the day's last pins** (`PINS.md` at Dubsar main `c32283c`: Agreements draft 26 at `d6bc1337`, Money draft 15 at `dd767d96`, each SHA-256 checked): the field tables of both give the same fields under the same names as at `bbcdb0a0` and `31cdcbf0`; nothing in §2.6 or §3.2 changes. "Met" and "not met", coming as answer words, are already in §7's table.

**8.12 To add after the next pin, not before:** a summary row for obligations, met or not met, as the body's cMIP (K1) answers. By the MOR lead's answer to DubPay (2 December), an obligation may be answered met on a valid receipt with no invoice end, while Money still answers its invoice not settled: the two rows will then stand side by side, each its layer's, and a reader must not take "not settled" for "not met". The words come in Agreements' next pass.

**8.13 The second build's nine** (`build/gaps.md` at `e65e4bd`, gaps 23 to 31), answered:

- *23, an answer that is the word itself.* After the word's colon come the parts that remain, in §8.2's order, the first one's leading separator dropped: `unchecked: under <mspec>, as shown: <reason>`. An answer of `unchecked` or `refused` that comes in with no reason is an error of the input, not a gap: the library throws, naming the act (principle 2: each with its reason).
- *24, several labels.* Each has its own part on the row, two spaces apart: the Terms' anchoring first, then this reader's evidence, each group in the order the app passed them.
- *25, the record's order.* It moves rows only among acts of one section between which naming proves no order: those acts stand in the order the record gives through its Module, however many, two at one point as the Module's words order them and, where it cannot, by knots alone, else unordered (the cMIP, rule 19), each labelled `first, as anchored`, `second, as anchored`, and so on by number words. It never crosses a section and never puts an act before one it names: there, naming and the section stand, and the label alone is shown.
- *26, "no header in its text".* The app, which reads the text, passes for each act whether its text carries a header; the library prints the part where it says none, and nothing where it says nothing.
- *27, and every like case.* Wherever several things of one kind stand on one line or in one list and no order is given, they stand in the order of their fingerprints' bytes.
- *28, a root not held while acts naming it are.* The summary, whole: the warning; `layers`; `Terms: <mact>: not held, as far as I can see`; the rows whose counts are not 0; `ending: unchecked: the Terms are not held`; `acts`; `assembled`. The list's first row is a gap row for R, named by the first held act that names it.
- *29, nothing given as lacking.* For Money's `pending` and `unknown`, what is lacking is the answer itself: `the rail's answer is pending`, `the rail's answer is unknown`. For `unchecked` with no reason, the input error of 23.
- *30, the kind of a Text act, or of an act of Identity that is no declaration.* No pinned draft names their types. Stand-ins, labelled in `layers.json`, until those MIRs are pinned: `Text, text`; `Identity, type <n>`.
- *31, an open book where no act is held.* The empty page of §8.5, as it stands.

## 9. His to choose, each with the default used here

1. The colours (§2.5, §7): default, the table, with checked uncoloured.
2. Whether a signer lights Identity (§2.6): default, no.
3. Whether a payment tied to no agreement forms an item (§3.1): default, no.
4. The word for `disputed` (§7): default, `[unchecked]`, with both names in the reason; the lead's message of 29 December leaves it to him.
5. Whether the `record` row and the answer beside A4 write the Module's parameters in full, a stamp server's identity hash among them (§3.3, §11.3): default, in full, so that the trusted party is one step from every answer (the anchoring cMIP, rule 12).

## 10. Draft 5: the rewrite's words

*Added 29 December 2026, in DubWeb's window, from its read of the MIR's rewrite (`reports/dubweb/mir-next-read-2026-12-29.md`, §5). Each change is a word of the verifier's or a qualifier; no field table changes before the pin. Where this section and an earlier one differ, this section governs, after §8.*

1. **The clock is gone; anchoring is Agreements' task 11,** asked through the Terms' `anchoring`, which names a record (the rewrite, the frame, §3 and §6; Agreements, 5.9.5). "per clock" leaves §3.3, §3.5, §4, §5, §7, §8.2 and §8.13; "as anchored" and "per anchoring" enter, as the rewrite's frame, §5 defines them. The record is an identifier, lighting no layer (§2.6); the Module that reads it lights Development through the anchoring cMIP, as every socket does.
2. **The counter signature is retired** (his word of 28 December; the lead's concordance, §2 of `reports/lead/notes/2026-12-29-mir-next-read.md`): the `statements` row of §3.3 loses it, and no assent is ever shown as cancelled (§7's checked row).
3. **`disputed`** is an answer of Agreements only, of an act another party relied on that its signer's rotation left out or disowned, and of what rests on it; it "never names one as the one at fault" and "stays disputed until it is settled" (the frame, §5). It takes `[unchecked]` with both names in the reason, DubWeb's lean, his to confirm (§9, default 4); the `acts` row counts it.
4. **Every layer's answer, marked as its layer's** (the frame, §5): the rule of §7 written for Money's and Agreements' two answers holds for every layer's; Identity's answer on an everyday act (the rewrite's rule 7: unchecked naming the receipts lacking; not valid naming the rotation or the end) stands on the row beside the act's own layer's wherever it is other than valid. The signer's dot stays unlit (§2.6): the answer is shown in words, never as a colour.
5. **"closed" leaves the answers**: an invoice end is shown, an invoice is settled or not settled and nothing between (the rewrite's Money, §7); §3.3's `invoices` row counts invoice ends as ends.
6. **The header's wordings** are Appendix B's: an act with no block has its common lines "displayed, not compared"; a line no rule compares is "shown: not a line to compare"; a line held as `to come` is "not in the header"; all three `[unchecked]`. "not an act" with no layer's name is `[refused]`, as "not an act of that layer" is, in the one wording the frame asks for. The kind line of §8.2 is the rewrite's: for a cMIP's act type, the cMIP's `mspec` and the type's name, "or `type` and its number where the cMIP gives no name"; an app that does not hold the cMIP writes `type <n>` for the same reason, the name being unknown to it.
7. **The reasons**: where the verifier stops before following every act, the reason says how far it followed; where it answers not shown, what is not shown and why, and which act not held might show it (the frame, §5).
8. **What waited for the pin, not draft 5** (the pin came on 30 December; these now wait for Build 3's prompt, on the lead's word, §11.5): the field tables of §2.6 and §3.2 (the rewrite retires `envelope`, `envelope_at`, `acks`, `continues`, a specification's predecessor and the grant, and renames fields; the pre-marking of the inventories at the pin's step 7 walks them); the K-names of the sockets (K1 to K9 become the tasks' numbers of the frame's §6, 18 to 24); the header draft 2 of 2 December, which is now Appendix B with the layers' §8 lines, re-read line by line; the stand-ins of §8.13, item 30, which end: the kind line of a Text act is `Text, Text act`, of an act of Identity `Identity, ` and its type's name, of Envelopes' `Envelopes, Bake | Key delivery | Encryption key`, of Development's `Development, Specification, ` and its kind's name (the rewrite, each part's §8), to go into `layers.json` at the pin; Build 3's prompt, rewritten on the pin's sha; and §8.12's obligations row.

## 11. Draft 6: the anchoring cMIP, and the pin

*Added 30 December 2026, in DubWeb's window, on the Dubsar Suite lead's word of 17:04, under his of 17:03 ("We have room for more, double token allocations until the 4th, so dub web can proceed"). Where this section and an earlier one differ, this section governs, after §10. Built on drafts: the cMIP's draft 1 is a draft on the rewrite, and the rewrite is pinned, not frozen.*

**11.1 The carrier, and the words.** The anchoring cMIP, draft 1, gives the proof of an anchoring an act of its own: a Statement within the Terms, its `kind` the cMIP's socket, named `anchoring`, its `content` the record (the Module by act id and its parameters), the anchored act by act id, the point and the Module's proof bytes (rule 3); signed by whoever anchors, counting for nothing under the Terms (rule 5). This draft takes it into the item as §3.2 says (group 1, counted apart), into the summary (`anchoring <c>` on the `statements` row), onto the list (its own kind line, §8.2; its own word, §7) and into the tests (§5). The cMIP's answers are the frame's words with two qualifiers, and this spec's three words take them so: **shown, as anchored**, stated "anchored at <point> on <record>" (rule 16), `[checked]`; **not shown, as anchored**, "not yet anchored" with what might show it (rule 17), and "unanchored" where the record no longer carries the act (5.9.5 at the pin), `[unchecked]`; **unchecked**, with what is lacking (rule 18), `[unchecked]`; **per anchoring** where two records are named (rule 20), a qualifier on the answer, never a word of its own. The Module's own words, entered, not entered, pending, cannot tell, are never shown as the verifier's: the cMIP reads them into its answers (rule 21), and the row names the Module as the one that stated the entry.

**11.2 The `record` row** (§3.3) is new: the Terms' own anchoring first, since under unanchored Terms nothing counts and every answer is not shown, "not yet anchored" (5.9.5); then the counts of the acts under the record; then the reach, for deadlines. Its one rule of display, from the cMIP's rule 12 and the frame's §5: the Module named on every answer, and the trusted party through it, one step away. How a point and a party are written is the clock Modules' (draft 5 of the Bitcoin clock, draft 4 of the timestamp clock): a height with its block hash, or a time in whole seconds; "own node", or the header source the client names, or the stamp server by identity hash. Where the cMIP's draft 2 changes how a party the reader chooses is named (the Bitcoin clock's S-B1), §3.3's bullet and §8.2's `<party>` take its words, and nothing else moves.

**11.3 A4 on the act's screen.** Each row opens the act's own screen, its header lines compared with its text (§4.2; the frame, Appendix B). On a Terms act, A4 is the record line: `anchoring: <mrec>`, the 32 bytes of field 9 in Appendix A's human form under the cMIP's label `mrec` (the cMIP, part 9, INFERRED there, so DubWeb's to re-read at the cMIP's draft 2), or `none` where field 9 is absent; a pointer line, compared with the Terms' bytes as Appendix B compares a pointer, matching or not matching (`[checked]`, `[refused]`). Beside it, never as a line (Agreements, §8: "an answer of the verifier, never a line"), the verifier's answer on the Terms' own anchoring in §11.1's words, with the Module and the party; and, where a carrier for the Terms is held, the Module's `mspec` and its parameters as the Module's words translate them, marked "from the carrier", since the 32 bytes cannot be reversed (the cMIP, rule 2). The Module is displayed by A4 alone, "with no D group" (Development, §8). On any other act of the agreement, the same answer stands beside its chain line, as §8.2's label has it.

**11.4 The pin, re-read: what moved between `1fd7fd55` and `dcde58a7` that touches this spec.** DubWeb's diff of the two commits, read hunk by hunk (Identity 3, frame 2, Money 32, Agreements 18, Development 6; nothing in Text or Envelopes); every sentence draft 5 quotes from the rewrite was found again at the pin.

1. **Anchoring's definition** (the frame, §3): the record is one "the core neither defines nor reads, a chain, a log or a service read through its Module". §3.5 says so.
2. **5.9.5: unanchored, and the record governs.** "An act is anchored as the task answers from the record as the verifier now holds it: where that record no longer carries the act, the act is unanchored from then, and every answer that rested on its anchoring is read again"; and "Where Terms name both keepers and a record, the record governs: an anchored act counts from any copy whose act id the record commits to … and the keepers condition nothing". §3.3, §3.5, §4.4, §7 and §8.2 take both.
3. **The keepers condition nothing where a record is named** (5.9.2; task 24's row, "asked only under Terms that name keepers and no record"; the stated costs now say "and no record"). §4.4's "not at <keepers>" is a word only under Terms that name keepers and no record.
4. **5.4.2(c)**: not dissolved "as shown, or as anchored where the Terms name a record". §3.3's `ending` row.
5. **The invalid row** (5.9.4): Terms "whose socket carries parameters its cMIP does not take". §7's refused row.
6. **Development, rule 16**: "A cMIP or a Module MAY define act types of its own". §2.6, §7 and §8.2 say "a cMIP or a Module".
7. **Money's words at the pin**: rule 15 ("A receipt never settles an invoice alone", "An amount in one unit meets no amount in another") and rule 11 ("signed by whoever brings the proof in, the payee or the payer") replace draft 15's phrases this spec quoted in §3.6; Money's answers table gives settled and not settled, fork, unchecked for "the Module's pending or unknown", as §7 already reads them. Money's bytes change no word of this spec.
8. **Not this spec's**: Identity's one new row (a chain act carrying one pair of specification and kind twice is not an Identity act: `[refused]` by §7's row as it stands); 5.3.2, 5.4.4, 5.5.1 and the fillings' tie (5.11), whose words reach this spec only through the obligations row (§8.12, still to add: "once there has been at least one obligation to or from a filling and every one of them is met"); Development's field 16 (the relay program's, `relay/statement/`).

**11.5 What still waits.** The field tables of §2.6 and §3.2 and `layers.json`, the K-names of the sockets (K1 to K9 become tasks 18 to 24), Appendix B re-read line by line, §8.13's item 30, Build 3's prompt on the pin's sha, and §8.12's obligations row: all on the lead's word, with Build 3 (§10, item 8). From the cMIP's draft 2: the label `mrec` (§11.3), the party's naming (§11.2), rule 15's base of a span (DubLaw's lean, `reports/dublaw/wave-1/anchoring-draft-1-read-2026-12-30.md`, §2, which changes no word here), and the carrier's lodging at the keepers (the brief's §6: read wherever held, SHOULD be lodged at the keepers; this spec reads a carrier wherever held, §3.2). After that set, one stranger's read.

