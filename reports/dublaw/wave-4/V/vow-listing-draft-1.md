# The vow listing, draft 1

*Built on Agreements draft 26 (tagged hash c60cc43f…), a draft, not a frozen core.*

*DubLaw, wave 4, session V, 30 November 2026. Author: Nobody, allegedly. A proposal: every choice below is DubLaw's, marked so, and decides nothing. Ground and marks as in `vow-sale-power-draft-1.md`.*

> **Warning. Agreements is not to be used bare.** (draft 26, §0)
>
> His words: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP"
>
> A listing is a marketplace's word about someone else's vow. It is never the vow, and never the Terms a buyer agrees to. It is a draft, built on a draft.

## 1. The task it plugs into

- **Task**: K7, Kind (draft 26, §6). TRACED.
- **Socket**: a Statement's `kind`, where it is a fingerprint (§4.3, `kind`). TRACED.
- **Its one question** (§6, quoted): "What does a Statement of this kind state, and which cMIPs read it?"
- One cMIP, one task, one socket. Whether the marketplace may sell is not this cMIP's: it is the K3 power in the vow's Terms (`vow-sale-power-draft-1.md`), which this cMIP reads and never replaces.

**In plain words.** The marketplace says, inside its agency agreement with the maker: "I offer this vow." That is all it may say in bytes: which vow, and where its own words about it are. It may not state a price (the price is the maker's, in the vow's Terms), and its words are never part of the vow. A client can then check that the maker's vow really names this marketplace and this agency agreement.

## 2. Parameters

None. A K7 kind is named by fingerprint alone in `kind` (§4.3). What a Statement of this kind carries is its `content` (below).

**Content** (§4.3, `content`: "what is stated, by fingerprint or inline as the kind says"; encoding 3, E20, kept: "any value, by fingerprint or inline"). PROPOSAL, INFERRED:

| Key | Type (draft 26's kinds, §4.1) | Meaning |
|---|---|---|
| `vow` | a fingerprint: the root of the vow's agreement, V | the vow listed |
| `words` | an act id of a Text act; optional | the marketplace's own words about the vow: its description, pictures, terms of its own service. The marketplace's word, never V's |

Exactly these keys. Anything else (a price, a delivery date, a discount) is **out of form** (VL-1): the marketplace states those, if at all, in `words`, as its own word.

## 3. Accepts and produces

**Accepts** (§6's K7 row, TRACED): "the `kind` fingerprint, the Statement's `content`"; with every cMIP, the acts held and the clock's answers.

**Needs more, named** (INFERRED): the agency agreement's K4 answer, taken as given (VL-5), as `vow-sale-power` needs it.

**Produces** (§6's K7 row, TRACED): "the meaning of `content`, and how cMIPs may read it; among them, whether a Statement of this kind ends the agreement it is made within (5.5.2), or gives a power (5.6.1(b))". Here: the meaning (VL-6); **it ends nothing and gives no power** (VL-7). And, for a client, one reading of the acts held: whether the vow it names gives its signer the power to sell under the agreement it is made within: **shown**, **not shown** with its reason, or **unchecked** (§3.6).

## 4. What it declares it needs

`stand-ins/declaration-form.md` ("stand-in: declaration form, waits for Development"): **no clock, no keeper.**

## 5. The rules a verifier applies under it

**Beneath** (the grammar's): the listing is a Statement within the agency agreement A (its `terms` names A); its `previous` names its signer's previous act in A (5.7.1; a `previous` naming another signer's act is **invalid**); it counts in its signer's own name (5.6.1(a)); "nothing made within it after its ending counts under it" (5.5.3); a fork in the signer's line is answered **fork** (5.7.2); without this cMIP, the meaning is **unchecked** (§3.6).

Under this cMIP, every answer names "the vow listing, draft 1" (`vow-listing`, a working name: `stand-ins/working-names.md`). A verifier names the first fault it finds, in this order.

- **VL-1** (MUST) `content` holds `vow`, a fingerprint, and at most `words`, an act id, and nothing else. Otherwise **not shown** as a listing, ground "content out of form" (a price, among others, is not the marketplace's to state in bytes).
- **VL-2** (MUST) The listing carries no `for` and no `under`: it is its signer's own word (5.6.3). Made for another: **not shown** as a listing, ground "a listing is its signer's own word".
- **VL-3** (MUST) The act `vow` names is held and is a Terms act. Not held: **unchecked** (5.13.3). Held and not Terms: **not shown**, ground "what it names is no vow".
- **VL-4** (MUST) Those Terms carry, in `powers`, an entry whose socket names `vow-sale-power` with `agency` naming the agreement this listing is made within (its `terms`) and `agent` naming its signer. None: **not shown**, ground "the vow gives this marketplace no power to sell under this agency agreement".
- **VL-5** (MUST) The agency agreement was not ended when the listing was made: where its K4 answers **valid** and the listing is shown after the acts its answer names, **not shown**, ground "made after the agency agreement ended" (5.5.3). Unordered: this rule holds, **as shown**, with the note "not shown before or after the ending" (as VS-8). K4 **unchecked** and the listing not shown before: **unchecked**.
- **VL-6** (MUST) Where VL-1 to VL-5 hold: **shown**, naming this cMIP, **as shown**: "the listing states vow V, whose Terms give its signer the power to sell under this agency agreement". Its meaning: its signer offers V for sale; the Terms a buyer agrees to are V's, by an assent to V (VS-6); `words`, where present, are its signer's own word.
- **VL-7** (MUST) A Statement of this kind **ends nothing** (5.5.2: it is no kind that ends an agreement) and **gives no power** (5.6.1(b)). Asked by a K4 or K3 cMIP, it answers no to both.
- **VL-8** (MUST NOT) Read `words`, or anything the listing states, as part of V (5.2.3: "Anything a Terms act refers to in another way is not part of those Terms"), or as changing what a buyer's filling has (5.10.7).

**Answer words it gives** (§3.6): **shown**, **not shown**, **unchecked**; the qualifier **as shown**. COUNTED: each is given by at least one vector. It never gives valid or not valid: a K7 is "none: definition only" (§6), and *A task's output* (§3.6) does not list it.

## 6. What it never does

- **Who signed**: a listing counts in its signer's name only; it binds the maker in nothing, and no buyer.
- **What names what**: it reads V by `content.vow`, a fingerprint inside `content`, and never as a knot (5.13.1: "A verifier reads knots in fields, never in an act's content"); its order against the ending comes from knots in fields only.
- **A fork**: the grammar's, before it.
- **The stated where**: a listing not at A's where is no act of A (5.8.2).
- **An anchoring**: it reads no clock.
- **The unknown party's protection**: it never touches a filling; the buyer's Terms are V's (VL-8).

## 7. The header lines a client shows for it

On the listing (TRACED to header draft 1): **C2** (the marketplace), **C3** (`Agreements, Statement`, `under` this cMIP), **C4** (through `terms`, A's words), **C5** (`terms`, `previous`); its **D1/D3/D4** group (D3: `Agreements K7`).

**Lacking** (INFERRED): no line shows `content`, so neither the vow listed nor the marketplace's words; the person sees "a Statement of kind vow-listing" and not "this marketplace offers this vow". And no line says whether VL-4 holds: the client's, beside the line, as A2 is.

## 8. Stand-ins

`stand-ins/declaration-form.md`, `stand-ins/working-names.md` (Development). Nothing rests on Money.

## 9. Vectors

`vectors/vow-listing.json`. No bytes, as `vow-sale-power-draft-1.md` §9 says. Run: `node reports/dublaw/wave-4/V/checkers/vow-listing/check.mjs`.

## 10. Suite steps

v38's one step naming `stand-in: vow marketplace` is 9f (`vow-sale-power-draft-1.md` §10). Its line "her client flags a publication selling her vow that pays her nothing, "No owner", before she signs anything about it *(conformance)*" runs on this cMIP: a listing for her vow with no power behind it is **not shown** (VL-4, vector vl-no-power-for-agency), the ground a client flags. **Passes** as conformance, the flag DubWeb's.

## 11. Friction and breaking

INFERRED, each with its rule and lean.

- **L1 (§6 K7, §3.6).** A K7 cMIP has no answer words of its own: §3.6's *A task's output* lists K1 to K5 and K9, not K7. VL-4's reading uses shown and not shown, the grammar's words. *Lean*: as written; a K7 cMIP's reading of the acts is shown or not shown.
- **L2 (5.13.1).** The vow a listing names sits in `content`, which is no knot: the listing is not "shown after" V by its content. *Lean*: as written; a listing that wants the order names V in `relies_on` too (5.13.2), and the vectors do so.
- **L3 (header).** `content` takes no line (section 7).

## 12. What changed

A new text. It replaces none.
