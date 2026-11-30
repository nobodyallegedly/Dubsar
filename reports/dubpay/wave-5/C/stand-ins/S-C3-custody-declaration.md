# S-C3. stand-in: the custody declaration and its row, waits for Money's next pass and the encoding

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
