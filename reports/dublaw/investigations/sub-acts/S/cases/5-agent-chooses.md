# Case 5: an agent choosing what to sell (should fail)

*DubLaw, session S, 1 December 2026. Author: Nobody, allegedly. A sketch in the notation (`../notation.md`, commit d613f31), never a cMIP, never a rule. The vow marketplace as DubLaw's V wrote it (Dubsar draft pull request 23, `reports/dublaw/wave-4/V/`); its contest stays held, and nothing here touches it. TRACED, INFERRED.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on drafts, not a frozen core. Test identities only.

**In plain words.** A maker offers a vow; a marketplace sells it for her. Where the marketplace only passes buyers through at the maker's price, its "pay this" can be computed: that is case 1. Where it chooses (which buyer, whether, at what price within a range), the maker signed a range, not an act. "Also sign this" then signs something nobody has seen.

## The acts, and who signs each

| Act | Signer | Fields |
|---|---|---|
| A-g, the agency agreement | maker, marketplace | as V §2 (TRACED to V) |
| V, the vow's Terms | maker | as V §1, with NEW `sub_acts` [ { `socket` [invoice-for-sale (working name), params], `target` Money, Invoice, `opens` … } ] in place of V's power (VS) |
| L, a listing | marketplace | a K7 Statement within A-g (VL) |
| B, the buyer's assent | buyer | `terms` V; `kind` assent; `role` the buyer's spot |
| S, the invoice | none: carried | computed |

## Where the choice breaks "also sign this"

Three ways to write `opens`, and each breaks at one point (INFERRED; the rules TRACED):

1. **`opens` the buyer's assent, no choice left** (any buyer, V's price, while A-g stands). This works, and it is case 1: S = `tagged_hash("MOR/sub-act", [id(B), 0])`, `payee` the maker. The marketplace adds only L. No power is needed (V's K stand-in falls away). Nothing here is the agent's choice.
2. **`opens` an act of the marketplace's** (a "sale" naming B). The notation refuses it by the bytes: `opens` gives only `self` or an assent filling a role **of these Terms**; L and any sale act are made within A-g, not V (§3.1, "Agreement", TRACED). Widened to allow it, the marketplace's act would be signed by its own signature: a fresh signature, so this is chaining, not a sub-act (his words: "The second act does not inherit the signature, which is the purpose of the sub act"). And S's `payee` is the maker, whose word "pay this" is (Money rule 7, TRACED): the maker signed V before the marketplace chose, so the maker signed "whatever the marketplace picks". That is a power (K3: "was it made by those who may?"), not "also sign this".
3. **`opens` the marketplace's assent to V, filling a seller role, its choice carried in what it names.** An assent's `content` is empty (§4.3, TRACED), so the choice cannot ride in it; but its `relies_on` may name the buyer it picks, and the notation gives the cMIP "the acts it and the Terms name" (§6, c). So a choice **can** be smuggled through a naming. The bytes cannot tell a choice from data.

**The exact point** (INFERRED): a choice breaks "also sign this" wherever the computed act depends on bytes that did not exist, and were not fixed, when the recipe's signer signed. The test that fails is not the bytes' but his: "what is needed in order to decide must have the human translation of the bytes" (principles, TRACED). The maker's header can show S only with `to come` for **whether** and **which**, not only for who signs: the maker decided nothing that S then says.

## The header line shown before signing

V's text holds block 2 with `chain: serves to come` and `opened by: …` naming the marketplace's act: a line whose value is a choice, `to come`. Header draft 2 writes `to come` for "A value the tool cannot know from bytes when it writes the text", its example "the signer of an act made for an agreement, where the agreement's power decides who signs" (the least form, item 5, TRACED). A choice is such a value too, so the line is allowed; but where `to come` stands for **what** is decided, not who signs or which taker, the header shows the maker nothing to decide on (INFERRED). That is where the header shows the break.

## What a verifier answers

Way 1: as case 1. Way 2: the notation's `opens` is out of form: no sub-act (NEW refusal). Way 3: S **shown** under the cMIP, carried by the maker's recipe and the marketplace's assent: the verifier cannot see that a choice was made.

## One signature, both acts?

Way 1, yes. Ways 2 and 3, **no**: the maker's signature covers a range of acts she never saw.

## One hop, by the bytes alone?

Yes in all three: S is a Money act and carries no socket. The failure is not a hop; it is a choice.

## What breaks

The line "A choice (a cancellation; an agent deciding what to sell) still needs its own signature" (the ledger, Arrived at, the lead's, to check) is **not enforced by the bytes**: only by `opens` (which acts may open) and by the cMIP's reading. A cMIP that reads the opener's `relies_on` to pick a buyer turns a sub-act into a power. Lean (INFERRED): the target-layer cMIP's declared inputs must not include what an opener names beyond its Terms; or `opens` reads assents of the buyer's role only.

## The cost, by his measure

| | Way 1 (no choice) | With a choice (as V wrote it, with K) |
|---|---|---|
| Acts per buyer | B (buyer); R (buyer) | B (buyer); invoice, invoice end (marketplace); R (buyer): V §3.3 |
| Signers per buyer | buyer | buyer, marketplace |
| Said twice | nothing | the price, checked by VS-5 |
| Online | the buyer; the maker once per buyer for E, unless case 4 | the marketplace, twice per buyer |
