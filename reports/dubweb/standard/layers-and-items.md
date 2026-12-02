# The shared standard: layer dots, the item, the list screen (spec, draft 2)

*DubWeb's proposal, 2 December 2026, for the Dubsar apps' shared standard. Author: Nobody, allegedly. A spec, not a build. Draft 2: draft 1 (`layers-and-items-draft-1.md`, commit `4e60b31`) after its one stranger's read (`read.md`, branch `claude/dubweb-standard-read`, `cfdf0e7`, Dubsar PR 52), every point answered in writing in `answers-to-read.md`. Built on drafts, not a frozen core. Ground: `PINS.md` (Agreements draft 26 `d631e713`; the header draft 2 `54e5566a`; Money draft 15 `50dc49b6`), each file's SHA-256 checked. **Rechecked the same day against Money draft 15's third pass** (`31cdcbf0`, SHA-256 `36779977…`, `PINS.md` at Dubsar main `9770d9e`): every Money field named in §2.6 and §3.2 is in its tables under the same name and meaning (`payee`, `amount`, `to`, `serves`, `text`, `for`, `rail`, `rails`, `paid`, `answers`, `refund route`, `closes`, `settled by`, `previous`), and §3.3's words are its own ("closed", "settled", "not settled", "fork", "as shown"); one line added, a vault entry's unit. **And against Agreements draft 26 after its pass of 2 December** (`bbcdb0a0`, SHA-256 `8f542923…`, `PINS.md` at Dubsar main `3a924d7`): `under` is gone from its tables and `for` holds "the root of the agreement the act is made for … never a signer", as this spec already read them; every other field of §2.6 and §3.2 stands by name and meaning; three lines changed: a power's sort that names another layer's act type (it names a Text act), `authors`, and order given as a cMIP's output (§3.5). In this spec's own tables `for` names an agreement only and `under` is not read (MOR's ledger, "Only agreements are acted for; one field, `for`"); the header is implemented exactly as pinned, its A2 and the word "under" in C3 and A1 included, until `PINS.md` moves. Nothing here is built on the sub-act. DubWeb's wording unless quoted; every default marked "DubWeb's lean" is his to change (§8).*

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

**2.6 Which layers one act involves:** the act's own layer, and the layer of each thing one of its fields names by fingerprint. Both come from one data file, `layers.json`, and from nothing else: a field of an act that the file does not list stops the build's tests, so a new field in a later draft is caught, never guessed.

*The act's own layer* is read from inside field 0 (`spec`) and field 1 (`type`) through the file's first table, which follows the layer the texts give the type, not the layer of the encoding: a specification (today a bake under Development's media spec) is Development; an encryption key (Envelopes type 4, "read as Identity's") is Identity.

*What each field lights:*

| Field | Lights |
|---|---|
| `text`; the Text act in Terms' `body`; the unit in `amount` (Terms, invoice, receipt); the unit of a vault entry; in an entry of `powers` whose sort names another layer's act type, that layer's specification, "by its Text act id" | Text |
| `serves`; `terms`; `closing_pointer`; `continues`; the entries of `resolves` that are tips; `payee` or `for` naming an agreement; a party named as an agreement | Agreements |
| `answers`; `closes`; `settled by`; `settlement`; a receipt's `paid` naming a payee pointer | Money |
| `envelope`; `envelope_at`; a key delivery's field 0 or field 2 naming a bake | Envelopes |
| the socket in `body`; `completion`; each entry of `powers`; `condition`; the spot of each role in `parties`; the keepers' socket; a Statement's `kind` naming a cMIP; `spec` naming a cMIP; a bake's media module; a refund route's rail Module; a receipt's `rail`; each `rail` of a payee pointer's `rails`; a specification's predecessor; the rail Module or cMIP a vault, routing or custody declaration names | Development |
| a vault, routing or custody declaration named by fingerprint | Identity |
| `previous`; `prev` | nothing more: the act's own layer |
| `signer`; `to`; `authors` (positions among the parties); a party named as a signer; a `payee` naming an identity; a keeper; a clock | nothing: an identifier, not an act |
| `relies_on`; `refs`; a Statement's `content` where it is a fingerprint; the entries of `resolves` beyond the tips; a key delivery's field 0 naming no bake; a receipt's `paid` naming no payee pointer (how it names a vault entry is the encoding's, open at the pin) | **unfixed:** the named act's own layer where the app holds it; nothing where it does not |

**The signer never lights Identity:** every act has one, and a dot that is always lit says nothing.

**2.7 For an item,** the union of §2.6 over every act on its list screen. Every act named by an unfixed field is on the list screen (§3.2, group 3), held or as a gap row, so the union reaches it.

## 3. The item

**3.1 What it is.** One item per agreement, named by its root R. Draft 26: an agreement is "one Terms act, and every Statement made within it"; "Its identifier is the fingerprint of its Terms act (the **root**)". Scope, by his words ("via agreements"): acts tied to no agreement (an invoice with no `serves`, a receipt answering none and named by none) are shown as acts, with their dots, and form no item.

**3.2 Its acts, in three groups,** from bytes:

1. **The agreement's acts** (draft 26's own set): the Terms act R; every Statement whose `terms` names R.
2. **Acts standing on it:** every invoice whose `serves` names an act of group 1; every receipt whose `answers` names such an invoice; every invoice end whose `closes` names such an invoice; every act whose `for` names R (an act of another layer made for the agreement is "that layer's act, not one of the agreement's", draft 26, so it is here and never in group 1); every Terms act or Statement of another agreement whose `closing_pointer` or `relies_on` names an act of group 1 (shown as another agreement's act, naming this one).
3. **Acts it names:** every act or specification named by fingerprint, in any field of §2.6's table but `previous` and `prev`, by an act of group 1 or 2, and not itself in group 1 or 2 (draft 26, 5.13.1: an act "is read against the acts it names, in any field that holds a fingerprint"). A receipt named only by a Statement's `settlement` is here. An agreement named (a party, `relies_on`, `closing_pointer`) is shown as a link to its own item, never folded in.

Nothing else is in the item. An act of these groups that is named and not held is a **gap row** (§4.3). Identifiers (a keeper, a clock, an identity) are shown in the lines of the act that names them, never as rows.

**3.3 Its summary.** Counts, and the verifier's answers in the words of the MIR that gives each, marked as the verifier's; never a word of the app's for what the acts amount to. In this order; a row is left out where its count is 0:

```
<the big warning, as its entry rules: full form until "I have read this", then the short form, its counts those of the Terms act R>
layers: · T · M A D
Terms: <mact>, signer <mid>; <complete | not shown as complete | unchecked>[: <reason>] (Agreements', as shown)
parties: <n>; spots: <s>, assents naming them: <a>
statements: assent <a>, counter_signature <c>, contest <k>, resolve <r>[, under <mspec>: <n>]…
invoices: <i>; closed <e>: settled <s>, not settled <u>, unchecked <q>; forks <f> (Money's, as shown)
receipts: <r>; answering no invoice held: <x>
ending: <dissolved | not dissolved | not shown | unchecked>[: <reason>] (Agreements', as shown)
acts: <n> held: <c> checked, <u> unchecked, <r> refused; <g> named, not held
assembled by <app> <version>, as far as I can see: <k> keepers read (<name>[ at <position>]; …)
```

- The Terms and ending rows give exactly the verifier's answers (draft 26, 5.4.1, 5.5.3, §3.6): where an act may be missing, "not shown", never a no.
- A Statement of a K7 kind is counted under its cMIP, one part per cMIP.
- An invoice whose settling the app cannot answer (a rail Module it lacks) is counted `unchecked`, never `not settled`.
- A keeper's position is shown where the keeper's service gives one (principle 6).
- The last two rows are never left out. The item has no status word of its own: a word belongs to an act.

**3.4 "Evolves."** The summary is computed afresh from the acts held each time one arrives. Nothing is stored as the item's state except what the app last showed this reader, used only to say "new since you last looked: <n> acts".

**3.5 Order.** Two kinds, never mixed:

- **Proof, from the acts alone:** an act that names another, directly or through acts that name it, came after it (draft 26, 5.13.4). This is the only order the list is built on.
- **Evidence, labelled as this reader's:** an act's anchoring to the clock the Terms name places it in time; any other anchoring, or a keeper's ordered record, is "evidence a reader may show, labelled as that reader's" (5.13.3). It is shown as a label on the row and never moves a row, unless the reader asks to sort by it, and then the line "sorted by <source>, this reader's evidence" stays on screen.

Where a cMIP's output gives an order (draft 26, 5.13.3: "or a cMIP's output where it is one"), it is that cMIP's answer: shown on the row under the cMIP's name, by §7's words, and it moves no row either.

The library reads no keeper and no clock itself: the app passes such evidence in, each piece with its source's name.

**3.6 Open books.** An open book is a view published for people who do not hold the acts. It shows §3.3's rows as counts only, has no list screen, and shows no receipt, no signer of a receipt and no payer (principle 10; Money rule 11: a receipt may be signed by "the payer that paid"). A sum it shows is the app's own, labelled "summed by <app>", one sum per unit, never across units ("Money does no sums"). How a stranger checks an open book without the acts is the three Dubs' seam act on the payment hash, not this spec.

## 4. The list screen

**4.1** Every item opens onto its list screen in one step, for the reader whose app holds the acts; each row of the summary opens the list filtered to the acts it counted. The big warning stands first on the list screen, and on the screen of each Agreements act, as its entry rules ("first, before any line of the act").

**4.2 Three sections,** §3.2's groups in their order; inside each, rows in an order that respects §3.5's proof, acts with no proven order between them sorted by act id (which says nothing, and the rows are labelled so). Rows are numbered once through the whole list.

```
<n>  <layers of this act>  <kind, as the header's C3>  <mact>  signer <mid>, <checked | unchecked: why>  <word>: <the verifier's answer, or the reason>  tied by <field> to <row n>[  order not proven][  text: <none: no route | no header in its text>][  <evidence label>]
```

The word is one of the three, by §7's table. Each row opens the act's own screen: its header lines compared with its text by the header draft 2's matching as pinned, its bytes on request. An act with no route to a text, or whose text carries no header, says so on its row and on its screen (principle 12).

**4.3 Gap rows,** for acts only: `<n>  named by row <m>, in <field>: <fingerprint>; not held, as far as I can see`.

**4.4 Nothing hidden by default.** Rows too, each labelled with the verifier's answer: acts set aside by a resolve; tips of a fork; invoice ends that fork one invoice; refused acts; other agreements' closing pointers; an act of the agreement not at the where the Terms state ("unchecked: not at the stated where, as far as I can see"); an act whose keeper cannot be reached ("unchecked"); an act held here and at no keeper read ("held here only"). A filter narrows the list only when the reader asks, and "showing <m> of <n>" stays on screen.

## 5. What a build delivers

A library with no screen of its own: `layersOf(act)`, `itemOf(root, actsHeld, keepersRead, evidence)`, `summaryText(item)`, `listRows(item)`, `openBook(item)`; pure functions, the same bytes out for the same bytes in; `layers.json` and the token file as data. A fixed test set, each case a set of acts and the exact text expected, in both `·` and `--ascii` forms:

Terms alone; Terms with an empty ending socket; an open offer with three assents, an invoice each, two receipts, one invoice end; a receipt answering no invoice held; a fork of two invoice ends; a contest and its resolve; a closing pointer from other Terms; an invoice with no `serves` (no item); a bake with no route to a text; an act of Identity alone; a receipt naming a vault declaration; two acts with no proven order; a Statement of a K7 kind; a missing assent (not shown as complete); a rail Module not held (unchecked); a receipt named only by `settlement`; `relies_on` naming a bake; an open book over a payer-signed receipt (no row, no signer); **an empty page** (a root asked for, no act held: "nothing held, as far as I can see", never "no agreement"); **an act signed and never sent** ("held here only"); a field `layers.json` does not list (the tests stop).

And the colour script of §2.5.

**Recheck when `PINS.md` moves again:** `layers.json` and §3.2 (both passes of 2 December are done, above); the header's lines against its next draft.

## 6. What this spec does not fix

A keeper's ordered record is "a service, not the core" (MOR, what stands now): no pinned text gives its form, so §3.5 takes it as evidence passed in. How a receipt's `paid` names a vault entry is the encoding's, open at the pin.

## 7. The token file, and the three words

| Token | Text mark, first on the line | Symbol (never without the word) | Colour |
|---|---|---|---|
| checked | `[checked]` | ✓ U+2713 | none |
| unchecked | `[unchecked]` | ? U+003F | none; dimmed |
| refused | `[refused]` | ✗ U+2717 | `refused` |
| notice | `[notice]` | ⚠ U+26A0 | `notice` |

**Checked takes no colour** (DubWeb's lean): a green tick reads as "this is good", a verdict the app does not give.

**Which word.** The word says whether the app reached the verifier's answer; the answer itself always follows the word. It extends the big warning's entry (its table for sockets and header lines) to every act:

| The verifier's answer, or the header's | Word | After it |
|---|---|---|
| valid; not valid; shown; as shown; settled; not settled; closed; dissolved; not dissolved; relied on; set aside | `[checked]` | the answer, in the MIR's words, and under which cMIP or Module |
| unchecked; not shown; pending; unknown; a tip of an unresolved fork; a keeper not reached; not at the stated where; a line "not in the header" | `[unchecked]` | what is lacking, and where to read it |
| invalid; "not an Agreements act"; "not a Money act"; a header line not matching | `[refused]` | the rule and its reason; for a line, both values |

A receipt's `amount` that differs from the Terms' is **not** refused: whether the invoice is settled is Money's answer (DubWeb's finding 1 on the header draft 2, with the MOR lead).

The standard's other parts (glossary, message catalogue, command and error shapes, exit codes, version line, release checklist) are still to specify, each as its own entry.

## 8. His to choose, each with the default used here

1. The colours (§2.5, §7): default, the table, with checked uncoloured.
2. Whether a signer lights Identity (§2.6): default, no.
3. Whether a payment tied to no agreement forms an item (§3.1): default, no.
