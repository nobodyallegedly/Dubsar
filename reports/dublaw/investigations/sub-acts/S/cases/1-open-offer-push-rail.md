# Case 1: the open offer on a push rail (should work)

*DubLaw, session S, 1 December 2026. Author: Nobody, allegedly. A sketch in the notation (`../notation.md`, commit d613f31), never a cMIP, never a rule. Ground as the notation names it. TRACED, INFERRED.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on drafts, not a frozen core. Test identities only.

**In plain words.** Ana offers a thing to anyone at 10. Ben agrees. His agreement alone makes Ana's "pay this" appear, computed, signed by nobody new. Ben pays on a push rail. Nobody but Ben is online.

## The acts, and who signs each

| Act | Signer | Fields (draft 26, Money draft 15; NEW per the notation) |
|---|---|---|
| X, the words | Ana | Text act; its header holds block 1 (Terms) and block 2 (the sub-act) |
| T, Terms | Ana | `parties` [Ana as signer; a role, its spot the buyer's spot cMIP]; `authors` [0]; `body` [X, K1 socket]; `amount` [unit, 10]; `previous` []; NEW `sub_acts` [ { `socket` [invoice-from-assent (working name), params: none], `target` Money, Invoice, `opens` assent, role 1 } ] |
| A, Ben's assent | Ben | `terms` T; `kind` assent; `role` 1; `previous` [] |
| S, the invoice | **none**: carried | computed: `payee` Ana; `amount` read from T's `amount`; `serves` A. `to`: DubPay's |
| R, the receipt | Ben (payer, rule 11) | `answers` S (NEW mark, notation §3); `rail`, `proof`, `amount`, `paid`: DubPay's |
| E, the invoice end | see "What breaks" | `closes` S; `settled by` R: DubPay's |

**The name.** S = `tagged_hash("MOR/sub-act", [id(A), 0])`. Ben's client knows it before Ben signs: an act id is over the outside, "the signature is not part of it" (encoding 3, E5's table, TRACED). So the exact invoice, with its name, can be shown to Ben before he signs A.

**The header line shown before signing** (block 2, written by Ana's tool into X):

```
act 2
signer: none: carried by act 1 and each assent filling party 2
kind: Money, Invoice
text: through to come, by serves
chain: serves to come
receiver: mid1…
amount: 10 <unit>
opened by: act 1, entry 1, each assent filling party 2, under mspec1…
```

(`signer`'s value is the NEW form, `opened by` the NEW line; `receiver` is Ana's `mid`), with the D group of T for the cMIP (D1 `in sub_acts, entry 1`). M3, `your signature`, is shown by Ben's client after: `you agreed to this`, since `serves` names Ben's own assent (header draft 2, M3, TRACED).

## What a verifier answers

Holding A, T and the cMIP: S **shown**, under the cMIP named, with its name. Without the cMIP: **unchecked**, the name still known. A not counting (invalid, a tip of a fork, not at T's keepers): S **not shown** (notation §5). Whether S is settled: Money's (rule 15), DubPay's.

## One signature, both acts?

**Yes, honestly, on two conditions** (INFERRED). Ana's signature on T covers the recipe and the price; Ben's on A covers T's bytes, "a socket's parameters" among them (5.13.2, TRACED), so Ben signs the recipe too. Neither signs S's bytes; each signs a function and its inputs, and S follows. Honest where (1) the cMIP gives the same output for the same inputs (notation §6, c), and (2) each saw S before signing: Ana its template, Ben the computed act (above).

**Whose signature S carries, for Money.** Rule 7: "An invoice is signed by its `payee` … An invoice signed by anyone else is invalid" (TRACED). The carried signer must be Ana, the recipe's signer, not Ben, the opener: "pay this" is the payee's word. So a recipe naming as `payee` anyone but the Terms' signer (or the agreement's root, rule 4) must fail; else Ana opens invoices payable to Carol, unsigned by Carol. NEW, Money's: which carried signature counts as an invoice's signer.

## One hop, by the bytes alone?

**Yes.** S is a Money act; Money's tables give no `sub_acts`, so a computed invoice carrying one is "not a Money act" (TRACED). S has no signature, so it opens nothing (notation §6, a).

## What breaks

1. **Closing S needs Ana online** (Money rule 14: "signed by the invoice's signer"). S has none; read as Ana by carry, Ana must sign E for each taker, breaking "nobody else online". Unless E is itself a sub-act opened by Ben's receipt: a Money act as opener, which the notation's `opens` does not give (NEW value, `receipt answering entry 1`): DubPay's case 4, and the layer question (`layer-question.md`).
2. **A sub-act built on a fork.** Draft 26's "built on a tip" reads namings in `terms`, `under`, `relies_on` (5.12.3); S names A by its name, in no field. NEW: 5.12.3 must reach sub-acts.
3. **It opens on bytes, not on a filling.** `opens` reads A's `role`; whether A fills the spot is K5's. An assent the spot refuses still opens S (case 8).
4. **The cMIP's inputs.** Draft 26 gives every cMIP "the acts held" (§6, TRACED); for S that would let two holders compute two invoices. The notation withholds it (§6, c): NEW.

## The cost, by his measure

| | Per taker |
|---|---|
| Acts and signers, Ben | A (Agreements); R (Money) |
| Acts and signers, Ana | none (T and X once) |
| Computed, no signer | S; E too, if case 4 holds |
| Said twice | nothing: the price once, in T's `amount` (5.9.2, "held once") |
| Online | Ben only; Ana's pointer and vault standing beforehand (rule 3); Ana once per taker for E, unless case 4 |
| Rail | push: the payer pays, no request (Money, "Rail Module", kind 1) |
