# The sub-act: a notation, sketched

*DubLaw, session S, 1 December 2026. Author: Nobody, allegedly. **A sketch, never a rule**; every choice is DubLaw's proposal. Ground, hashes checked: draft 26 and encoding 3 at MOR `d631e713`, Money draft 15 at `50dc49b6`, header draft 2 at `54e5566a`, main `3b0a1b83`. TRACED, INFERRED; NEW: lacking in the drafts.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on drafts, not a frozen core.

**In plain words.** A signed act says "also sign this": it names a recipe (a cMIP on another layer). Whoever holds both computes the same second act, with the same name. The second act has no signature of its own, so it can never ask for a third.

## 1. Which acts may carry a socket

Only an act with its own signature, signed over its act id (E1, TRACED). Three choices, not made here:

- **Agreements acts only** (his question). Closed maps then guard one hop too: a computed Money act carrying the field is "not a Money act" (Money draft 15, TRACED). Lost: Money's own sub-acts (DubPay's case 4) and Agreements into Agreements, unless refused.
- **Agreements and Money.** Gains case 4; one hop then rests on §6 (b), not on closed maps.
- **Any layer.** Text and Envelopes compute little from public bytes (the lead's note); the rule then sits in the MICS, by its admission test ("part of the shared language every act is written in").

Within Agreements, the socket sits in **Terms** (INFERRED): its author signs it, and every assent agrees to "what the Terms' own bytes hold (the words, a socket's parameters)" (5.13.2, TRACED), so seller and taker both sign the recipe. On a Statement (NEW in §4.3) the taker would write the recipe alone.

## 2. The socket's fields

In Terms, a NEW field **`sub_acts`**: a list, one socket per entry (as `powers`, §6: "each entry … is its own socket"). Each entry:

| Field | Holds |
|---|---|
| `socket` | draft 26's socket (E7: `[cmip, params]`): the cMIP on the target layer, by fingerprint (5.2.1), and its parameters, which only it reads |
| `target` | NEW: the layer and act type computed (Money, Invoice) |
| `opens` | NEW: which signed act opens it: `self` (this Terms act), or `assent`, with the position of a role in `parties` (each assent that names it in `role`, 5.10.2) |

The price stays in `amount`, held once (5.9.2); the cMIP reads it there. The field needs a new specification hash (E2, E4).

## 3. The name

**name** = `tagged_hash("MOR/sub-act", [opener, entry])`, NEW label: `opener` the opening act's id (for `self`, the root), `entry` its position in `sub_acts`. The opener's `terms` fixes cMIP and parameters, so anyone holding opener and Terms computes the name, **without** the cMIP. A receipt answers it, an invoice end closes it (DubPay's; `answers` and `closes` hold act ids and "A verifier cannot tell two kinds of fingerprint apart", E5: a NEW mark says it is a sub-act name).

## 4. Where its full text sits

In the header of the Text act the Terms' `body` names. The Terms' block carries a D group for the cMIP (D1 `in sub_acts, entry 1`, D3 to D5). The sub-act takes a **block of its own**, prepared with the text, in the template's lines (an invoice: C3, C4, C5, M1, A6), unknowns written `to come`. It lacks:

- C2 `signer` has no value for an act with no signer: NEW form, `none: carried by` and the opener;
- NEW line, **`opened by`**: `act 1, entry 1, each assent filling party 2`, under the cMIP's `mspec`.

## 5. What a verifier sees and answers

It holds the opener (signed), the Terms (socket) and, if it can, the cMIP. Asked of a sub-act:

- the opener does not count (invalid, a tip of a fork, not at the stated where): **not shown**, naming the rule (5.12.3, 5.8.2);
- the cMIP lacking: **unchecked** (§3.6), the name still known;
- otherwise: the computed act, **shown** under the cMIP named; what it then counts for is the target layer's (DubPay's).

## 6. One hop, by the bytes alone

- (a) An opener's signature verifies over its act id (E1). A sub-act has none, and no act id: it opens nothing.
- (b) A computed act carrying `sub_acts` is no sub-act: refused, whatever it computes.
- (c) The cMIP is given only the opener and the acts it and the Terms name by fingerprint; never "the acts held" (§6's default), and never a sub-act: same inputs, same act, for anyone, and no loops.
