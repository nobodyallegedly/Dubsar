# S-C3. fallen: the custody declaration, kind 3, and task 17's row, given by Money, §3 and §5

*Stand-in of "Custody by the rail's order, draft 3" (`../custody-draft-3.md`, part 3), DubPay, wave 1 J, 31 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** fallen. It waited for Money's next pass to write the custody declaration into the chain key's slot and a row into the task table, and for the encoding to give the kind and the keys. The pin gives all of it.

**What the pin gives (TRACED):** "Three declarations. The vault, the routing declaration and the custody declaration are not acts of this part: each is a declaration (Identity, §3, `declaration`) carried by a genesis or a rotation, under this part's fingerprint `MONEY` and the kind the table gives, so each is made and changed by the chain key alone (Identity, rule 14)" (Money, §3); kind 3, "custody declaration", `custody = [ cmip: hash, params: any ]`; a value outside its form "is read as none"; "Kind 1 is not written, and never reused". Task 17's row, Money, §5, quoted whole in part 3. The MOR lead's words of 30 November that this file recorded, "the custody cMIP, named in the chain key's slot", are what the pin now says in its own words.

**What is left:** nothing. The one thing the pin says less than this cMIP would like, when task 17 is asked, is the MOR lead's list, item B5, and C1(e) reads it as asked where a rotation after the chain act `paid` names is held.

## Kept for the record: this file as draft 2 had it

*Unchanged but for its headings' level. The drafts and the rule numbers it names are those of its day (Money draft 15, draft 14, Identity draft 16), not the pin's.*

### S-C3. stand-in: the custody declaration and its row, waits for Money's next pass and the encoding

*Stand-in of "Custody by the owner's clock, draft 1" (`../custody-cmip.md`), DubPay W5-C, 30 November 2026. Built on Money draft 15 (MOR d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: the custody declaration in the chain key's slot, and custody's row in the task table, waits for Money's next pass (the row and the field) and the encoding (the kind and keys).

**What it stands for:** draft 15's companion (section 2.1) sends rule 29 and the clock declaration to "the custody cMIP, named in the chain key's slot"; draft 15's tables give a routing declaration and a vault in that slot, and no field that names a custody cMIP. This file supplies, as DubPay's proposal:

- **The socket.** A custody declaration in the identity's declarations slot (Identity rule 31), changed only with the chain key, in genesis or a rotation that counts, as the routing declaration is (Money rule 2), with one field, `custody`: the cMIP filling the custody task, by fingerprint, and its parameters, which only that cMIP reads. A null value removes it. Its kind is the encoding's; draft 14's clock was kind 1, and whether kind 1 is retired, never reused, is the encoding's (draft 15's report, "What waits on the codemeister").
- **The row** (DubPay's wording, for Money's next pass to write or replace):

| # | Task | Its one question | Accepts | Produces |
| --- | --- | --- | --- | --- |
| next free (S-C2) | Custody | As the payee's chain stood for this payment, did the entry it paid stand? | the custody declaration's parameters; the payee's chain, its rotations and what they keep; the receipts of the payment and their anchors; the invoice it answers | the chain that stood for the payment (as it stands, or before or after a lock change), and whether the entry its receipt's `paid` names stood in it; with no cMIP declared, Money's default (S-C7) |

**How it is run here:** each vector puts `custody` in the genesis or a rotation's `decl`, as `{ cmip, params }`.

**On the swap:** the field's name and kind come from Money and the encoding; no rule changes.
