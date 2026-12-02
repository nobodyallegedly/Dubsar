# The shared standard: layer dots, the item, the list screen (spec, draft 1)

**Replaced by `layers-and-items.md` (draft 2, 2 December 2026), after the stranger's read; see `answers-to-read.md`. Kept as it was read.**

*DubWeb's proposal, 2 December 2026, for the Dubsar apps' shared standard, as the Dubsar Suite lead asked (14:06). Author: Nobody, allegedly. A spec, not a build: written so a session can build it without choosing anything; where a choice is his, it is listed in §6 and a default is given. Not final: it has had no stranger's read. Built on drafts, not a frozen core. Ground: `PINS.md` at Dubsar main `1d0cc6a` (Agreements draft 26 `d631e713`; the header draft 2 `54e5566a`; Money draft 15 `50dc49b6`), each file's SHA-256 checked against `PINS.md`. Money's third pass and Agreements' next pass are coming: `under` is read here as gone (`for` alone, MOR PR 536); §5 says what to recheck when they land. Nothing here is built on the sub-act. DubWeb's wording unless quoted.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

His words (Dubsar `docs/decisions.md`, 1 December 2026):
- "Idea for the Dubsar apps: color coded dots that show the layers involved."
- "Also, MOR has separate acts, but when they interact with each other via agreements the apps could show it as one unique item that evolves"
- "Of course, if the user wants to see the actual acts it can access them via a list screen"

## 1. In plain words

Three things, one for each sentence of his. **Dots:** six fixed places, one per layer, each lit where that layer has a part in what is on screen. **The item:** the acts of one agreement, and the Money acts that stand on it, gathered by the app into one thing whose state the app works out again each time an act arrives. **The list screen:** behind every item, the acts it was gathered from, each one openable. The acts stay separate and none is ever changed; the item is the app's reading, and says so.

Two rules hold all three together. A dot never says whether anything is good: that stays in the three words (checked, unchecked, refused), beside it. And nothing is shown gathered that cannot be shown apart.

## 2. The layer dots

**2.1 Six places, fixed order:** Identity, Text, Envelopes, Money, Agreements, Development; initials `I T E M A D`. The order never changes and no place is ever left out.

**2.2 Two states only.** *Involved* or *not involved*. No third state, no size, no blink, no status. A dot is never the only place a fact is shown.

**2.3 The text form** is the reference; every app can print it, and tests compare it byte for byte:

```
layers: · T · M A ·
```

An involved layer is its initial; a layer not involved is `·` (U+00B7), or `-` where the output is ASCII only. One space between places.

**2.4 The drawn form.** Involved: a filled disc in the layer's colour role, its initial inside. Not involved: a small centred point, no letter. The accessible name is the sentence, never the glyphs: "Layers involved: Text, Money, Agreements". With `NO_COLOR` or `--no-color`, the text form.

**2.5 Colour roles:** `layer-identity`, `layer-text`, `layer-envelopes`, `layer-money`, `layer-agreements`, `layer-development`. Each must: differ from the standard's status roles (`checked`, `unchecked`, `refused`, `notice`); give its initial a contrast of 4.5 to 1 or more on the fill; hold in a light and a dark theme. Default values, DubWeb's lean, from the Okabe-Ito set (chosen to stay apart for colour-blind readers), to be checked by a script before use:

| Layer | Fill | Initial |
|---|---|---|
| Identity | `#0072B2` | white |
| Text | `#4D4D4D` | white |
| Envelopes | `#E69F00` | black |
| Money | `#009E73` | black |
| Agreements | `#CC79A7` | black |
| Development | `#56B4E9` | black |

That set's `#D55E00` and `#F0E442` are left free for `refused` and `notice`.

**2.6 Which layers one act involves.** Worked out from that act's bytes alone, so every app gives the same answer for the same act. The set is: the act's own layer (inside field 0), and the layer of each thing one of its fields names, by this table, which follows the header draft 2's lines:

| The act names, in | Lights |
|---|---|
| the field of its own route to a text, where direct (`text`; Terms' `body`) | Text |
| `serves`; `terms`; `relies_on`; `closing_pointer`; `resolves`; `continues`; a `payee` or a `for` that names an agreement | Agreements |
| `answers`; `closes`; `settled by`; `settlement`; a receipt's `paid` naming a payee pointer | Money |
| `envelope`; `envelope_at`; a key delivery's field 0 naming a bake | Envelopes |
| any cMIP or Module, by its fingerprint (a socket, `spec`, a K7 `kind`, a bake's media module, a refund route's rail Module); a specification's predecessor | Development |
| an act or declaration of Identity, by fingerprint (a vault, routing or custody declaration) | Identity |

**The signer never lights Identity,** nor does a `payee` or `for` that names an identity: every act has a signer, and a dot that is always lit says nothing. Identity is lit where an act of Identity is itself part of what is shown. A field whose layer the bytes do not fix (a key delivery's field 0 naming an act that is no bake; `refs`; a clock; a keeper) lights the named act's own layer where the app holds that act, and nothing where it does not: the list screen then carries a gap row for it (§4.3).

**2.7 For an item,** the union of §2.6 over every act on its list screen.

## 3. The item

**3.1 What it is.** One item per agreement, named by its root. Draft 26: an agreement is "one Terms act, and every Statement made within it"; "Its identifier is the fingerprint of its Terms act (the **root**)"; "An agreement has one Terms act and no versions". The item is the app's gathering of the acts it holds around that root. Scope, by his words ("via agreements"): acts tied to no agreement (an invoice with no `serves`, a receipt answering none) are shown as acts, with their dots, and form no item.

**3.2 Its acts, in three groups,** each worked out from bytes:

- **The agreement's acts** (draft 26's own set): the Terms act R; every Statement whose `terms` names R.
- **Acts standing on it:** every invoice whose `serves` names R or one of its Statements; every receipt whose `answers` names such an invoice; every invoice end whose `closes` names such an invoice; every act whose `for` names R; every Terms act elsewhere whose `closing_pointer` or `relies_on` names R (shown as another agreement's act, naming this one).
- **Acts it names:** the Text act its route reaches; the bake `envelope` names; each cMIP and Module named; each payee pointer and Identity declaration named; each agreement R names (a party, `relies_on`, `closing_pointer`), shown as a link to that agreement's own item, never folded in.

Nothing else is in the item. An act named and not held is a **gap** (§4.3), not left out.

**3.3 Its summary.** Counts and the verifier's answers only, in the words of the MIR that gives each, marked as the verifier's; never a word of the app's for what the acts amount to (no "sale", "paid", "done"). In this order, a row left out where its count is 0:

```
[notice] ⚠ Agreements is not to be used bare. … (agreements-not-bare)
layers: · T · M A D
Terms: <mact>, signer <mid>; <complete | not complete> (the verifier's)
parties: <n>; spots: <s>, assents naming them: <a>
statements: assent <a>, counter_signature <c>, contest <k>, resolve <r>
invoices: <i>; ended <e>: settled <s>, not settled <u>; forks <f>
receipts: <r>; answering no invoice held: <x>
ending: <dissolved | not dissolved>[, <reason>] (the verifier's)
acts: <n> held: <c> checked, <u> unchecked, <r> refused; <g> named, not held
assembled by <app> <version>, as far as I can see: <k> keepers read (<names>)
```

The first line is the big warning's short form (`reports/dubweb/wave-4/warning-screen/standard-entry.md`), always first. The last two lines are never left out: the item says it is assembled, by which app, from how many acts, and from where. The item has no status word of its own: a word belongs to an act.

**3.4 "Evolves."** The summary is computed afresh from the acts held, each time one arrives; nothing is stored as the item's state except what the app last showed this reader, used only to say "new since you last looked: <n> acts". Two apps holding different acts may show different summaries of one agreement; each says what it read.

**3.5 Order.** An act is shown after another only on proof: it names the other by fingerprint; or both stand in one signer's own line; or a keeper's record or an anchor orders them (principle 7). Acts with no proven order between them are shown side by side, labelled "order not proven". Never a feed's numbering, never a clock of the app's.

**3.6 Who is never shown.** A receipt on the item shows what its bytes hold and nothing more of the payer (Money draft 15, rule 12). An item shown to anyone but its own reader (an open book) shows counts and totals, never a row per receipt (principle 10).

## 4. The list screen

**4.1** Every item opens onto its list screen, in one step; and every row of the summary opens onto the list filtered to the acts it counted.

**4.2 One row per act held,** in §3.5's order, grouped as §3.2:

```
<n>  <layers of this act>  <kind, as the header's C3>  <mact>  signer <mid>, <checked | unchecked: why>  <word>: <reason>  tied by <field> to <row n>
```

The word is the three words, word first, with its reason. Each row opens the act's own screen: its header lines compared with its text (the header's matching), its bytes on request.

**4.3 Gap rows.** One row per act named and not held: `<n>  named by row <m>, in <field>: <fingerprint>; not held, as far as I can see`. A gap is never silent and never a word of blame.

**4.4 Nothing hidden by default.** Acts set aside by a resolve, tips of a fork, invoice ends that fork one invoice, refused acts and other agreements' closing pointers naming this one are all rows, labelled with the verifier's answer. Filters narrow the list only when the reader asks, and the line "showing <m> of <n>" stays on screen while one is on.

## 5. What a build must deliver, and recheck

A library every Dubsar app uses, with no screen of its own: `layersOf(act)`, `itemOf(root, actsHeld, keepersRead)`, `summaryText(item)`, `listRows(item)`; pure functions, the same bytes out for the same bytes in; the table of §2.6 as a data file, not code. With it, a fixed test set (the release gate, items 4 and 9), each case a set of acts and the exact text expected: Terms alone; Terms with an empty ending socket; an open offer with three assents, one invoice each, two receipts, one invoice end; a receipt answering no invoice held (a gap); a fork of two invoice ends; a contest and its resolve; a closing pointer from other Terms; an invoice with no `serves` (no item); a bake with no route to a text (Text not lit); an act of Identity alone; a receipt naming a vault declaration (Identity lit); two acts with no proven order. And a script that checks §2.5's contrast and distinctness against the status roles.

**Recheck when the passes land:** every field name in §2.6 and §3.2 against Money's third pass and Agreements' next pass (`for` alone; a power naming another layer's act); the header's line names against its next draft.

## 6. His to choose, each with the default used here

1. The colours: the six layers' (§2.5) and the statuses' (§7); default, the two tables, with checked uncoloured.
2. Whether a signer lights Identity (§2.6): default, no.
3. Whether a payment tied to no agreement forms an item (§3.1): default, no.

## 7. What the standard still lacks

*Corrected on 2 December, after DubWeb looked for the files:* the standard's earlier parts were never written as files. DubWeb's wave-1 constitution draft 1 (§2, "One standard, five apps") only lists them: the glossary, the message catalogue, the token file (each status's word, text mark, symbol and colour role), the command, help and error shapes, the exit codes, the version line, the release checklist. Its ground, `one-feel.md`, is in this repository (`reports/dubweb/before-wave-4/research/`). The only entry written is the big warning's (`reports/dubweb/wave-4/warning-screen/standard-entry.md`), which names the roles `notice` and `refused`.

So §2.5's check against the status roles needs the **token file**, given here as its first draft, DubWeb's lean:

| Token | Text mark, first on the line | Symbol (never without the word) | Colour role | Default |
|---|---|---|---|---|
| checked | `[checked]` | ✓ U+2713 | `checked` | none: the text's own ink |
| unchecked | `[unchecked]` | ? U+003F | `unchecked` | none: the text's own ink, dimmed |
| refused | `[refused]` | ✗ U+2717 | `refused` | `#D55E00` |
| notice | `[notice]` | ⚠ U+26A0 | `notice` | `#F0E442`, black text |

Each of the three words is followed by what it names or why (principle 2). **Checked takes no colour:** a green tick reads as "this is good", which is a verdict the app does not give (principle 1); checked says only what the app could check. That also keeps every status role apart from the six layer colours. The other parts the constitution draft listed (glossary, message catalogue, command and error shapes, exit codes, version line, release checklist) are still to specify, each as its own entry.
