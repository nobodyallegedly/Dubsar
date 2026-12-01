# The sub-act by fire: DubPay's section, the Money cases

*DubPay, session P1, 1 December 2026, for DubLaw's report, to be quoted whole. Author: Nobody, allegedly. Under the lead's order and the three Dubs' seams. DubPay's wording unless quoted. The sketches are in `cases.md` beside this file, each **a sketch, never a cMIP**. Marks: TRACED, COUNTED, INFERRED. Used is not checked. Licence: CC BY 4.0.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) And: "If agreements it’s always a cMIP". Built on drafts, not a frozen core. The sub-act is an idea under test, not a rule: nothing here is built on the form. Test identities only; regtest or signet only.

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

His words on the sub-act (MOR's ledger, "Sub-acts: "also sign this", one hop", main `3b0a1b83`, read whole): "Yes, sub-act socket really means “also sign this”"; "So, sub-acts is not be used bare. It plugs into a cMIP on the target layer. Its purpose is to sign multiple acts with a single signature."; "That is what I also thought. One hop, never more."

## In plain words

On the Money side a sub-act works where the bill is fully decided by what was signed, and the one asking to be paid signed the recipe. The open offer then works on both rails with only the taker signing per sale. A split's payouts work only for payees who signed the agreement's recipe, never on the service's signature. A payee closing their own bill with their own receipt saves one signature at the same moment. What binds is the computed bill, not what the screen showed.

## What was read, at which commits

Each SHA-256 by `git show <commit>:<path> | sha256sum`; the four pinned files match `PINS.md` in full.

| What | Where | Commit | SHA-256 |
|---|---|---|---|
| Money, draft 15 | MOR PR 509, `docs/money-redraft/MIR-money-draft-15.md` | `50dc49b6` | `4f324c59…b80b88f8`, **matches** |
| Agreements, draft 26 | MOR PR 292, `docs/agreements-from-scratch/draft-26.md` (5.1.2, 5.6.1, 5.9.2, 5.13.2, §6) | `d631e713` | `f116472d…1223fbe75`, **matches** |
| Encoding 3 (E1, E5, E7) | same branch, `encoding-3.md` | `d631e713` | `830bd80d…` (not in `PINS.md`) |
| The header, draft 2 (C2, M1, M3, A6, matching) | MOR PR 433, `docs/header/header-section-draft-2.md` | `54e5566a` | `7c73a115…725bd0d7`, **matches** |
| Principles; what stands now | MOR main, `docs/lead/` | `3b0a1b83` | `9f580f90…`; `923fc936…` |
| The ledger entry (PR 529), read whole; the lead's note `2026-11-30-exploration-sub-acts.md` | MOR main | `3b0a1b83` | `ef761787…`; `7e88778d…` |
| The order; `PINS.md`; `docs/dubs/common.md`, `cmip-form.md`, `dubpay.md` | Dubsar main | `da8c6fd` | `29d1ac12…`; `93c407f1…`; `21862fbe…`, `6a13e0aa…`, `57638565…` |
| Split, draft 3, and `vectors-draft-3.json` | Dubsar main (last changed `149ea69`) | `da8c6fd` | `30839f72…`; `119abd8f…` |
| DubLaw's seams (PR 38); DubWeb's seams (PR 37) | Dubsar | `196ec83`; `febac4b` | `a5172f2d…`; `b3a28a25…` |
| DubLaw's notation | `claude/dublaw-sa-s-cases-bsd5pd` | `d613f31` (unchanged at `eb3bdfd`) | `e3382de3…` |
| DubLaw's cases 1, 2, 6, 7, second hop, layer question, report (for reference) | same branch | `eb3bdfd` | — |
| DubPay's open-offer report, draft 2 | `claude/dubpay-oo-i3-report-q49oim` | `064ee13` | `859ca10f…` |

**The wall.** MOR read only at the pinned commits. On sub-acts, only the ledger entry and the lead's note. Nothing later and nothing of Fable's attack was met.

**Ground moved under the split cMIP.** Split, draft 3 stands on Money draft 15 at `d0f77ae1` and draft 26 at `6b058a9a`. Since: Money's `text` on invoice and receipt, rule 13's "one invoice at most", rule 14's fork, task 17; K1's "met or not met". None changes what follows (INFERRED).

## The cases (sketches in `cases.md`)

### M1. The Money side of cases 1 and 2: works, on four NEW lines

- **The acts.** T (Ana) holds two recipes. Entry 0 makes the invoice S from each assent. Entry 1 makes the end E from each receipt answering S. A (Ben) opens S; R (Ben) answers S and opens E. On a request rail, Q (Ana's node, outside MOR) is the rail's request, bound to S's name by the payment commitment (Money draft 15, open technical parameters).
- **Payee.** Ana, T's signer. S has `serves` A, `amount` read from T's, and `to`, `text`, `for` and `under` all absent.
- **Names.** S = `tagged_hash("MOR/sub-act", [id(A), 0])`; E = `tagged_hash("MOR/sub-act", [id(R), 1])`.
- **One signature, both acts?** Yes, honestly: Ben's on A covers "a socket's parameters" (5.13.2), so it covers the recipe, the price and Ana as payee. Two conditions: the cMIP is fixed, and Ben's client computes S before he signs. S's name is known before A is signed (E5: "the signature is not part of it").
- **What the receipt names.** R names S's name in `answers`, which needs a NEW mark: Money's tables say "by act id".
- **The verifier sees** T (the recipe, signed), A (the opener, signed) and S (computed, unsigned). It answers S **shown**, **unchecked** without the cMIP, or **not shown** where A does not count.
- **One hop by the bytes.** Yes. S cannot open E: it is unsigned (guard (a)), and as a Money act it cannot carry a recipe ("not a Money act", closed maps). E opens nothing (a). One receipt opening two sub-acts is one hop twice; fan-out is not bounded by the bytes.

### M3. Case 3, a split's payouts: fails by rule 7, works only for payees who signed T

- **The shape.** The split Sp (signed by Svc) opens one payout invoice P_i per line. That needs two NEW things: an `opens` value for a Statement of the split's kind, and an index in the name, since one opener and one entry make many acts.
- **Who signs the act above:** Svc.
- **Can a payout invoice be a sub-act?** By rule 7's words, no: "An invoice signed by anyone else is invalid", and the one signature that opens P_i is the service's. The split cMIP says the same today (S12: "the service never signs a payee's invoice").
- **Under M1's NEW clause** (the payee signed the recipe), yes, but only for payees who signed T. In the split's vectors, 41 lines: 13 to T's signer, 25 to another party T names, 3 to role holders no party names (COUNTED, command in `cases.md`). That they assented to T is INFERRED. A payee agreement G: refused, or **unchecked** by K3 on a Money act (the split cMIP's F3).
- **What goes.** Parts and gathering (S13) are choices: "A choice … still needs its own signature" (the lead's, to check). They go.
- **What breaks.** Guard (c) bars "the acts held", so the recipe reads Sp's lines as stated. A split that is **not valid** or **unchecked** would still open invoices. In the split cMIP, 70 of 105 cases rest on K3 for a Money act (COUNTED, `check-draft-3.mjs`, rerun at `da8c6fd`).
- **One hop.** P_i opens nothing (a). The workflow "receipt → split → payouts" is refused: a computed Sp is unsigned (a), and S2 asks for Svc's signature. What the payees see is DubWeb's.

### M4. Case 4, a payee's receipt closing its invoice: a sub-act only in name

- **The shape.** The recipe sits in T (a receipt, signed by the invoice's signer, opens E).
- **Is it a sub-act?** Only because E carries no signature of its own. His correction is exactly the line: "Wait… no, I was wrong. The second act does not inherit the signature, which is the purpose of the sub act".
- **Against rules 11 and 13 to 15.**
  - Rule 11 lets the payer bring the receipt in, so `opens` must name the bringer.
  - Rule 13 gives one E per R.
  - Rule 14: E closes "whatever receipt it names", so a short R closes I, not settled, and Ana's block must say so before she signs R.
  - Rule 15 settles only on a valid R that meets I.
- **What it saves.** One signature by the same person at the same moment.
- **Bare Money.** Outside an agreement no Terms carry a recipe, so it can only be the chain.
- **Its worth** is in M1, where the receipt is the payer's.

### M7. Case 7's Money instance: the computed binds, not the shown

- **What binds.** Ben was shown "10 to Ana". The verifier computes S from the recipe, and the header is "the client's, never the verifier's" (header draft 2).
- **Computed 12.** Ben pays 10, and S is **not settled** (rule 15). His payment stands; whether he owes more is the agreement's (rule 8).
- **Computed Carol, who signed nothing.** S is **invalid** under rule 7 with the NEW clause, so the bytes refuse it.
- **Computed Carol, a co-author of T.** S passes. A wallet that pays by the header pays Ana's pointer, and R **counts for nothing** (rule 5).
- **What binds it.** A client computing S before signing; rule 7's clause; on a request rail, Q. A Money rule tying the amount to T's would forbid every other price (5.9.2); not proposed.

## By his measure (per taker or per payee)

| Case | Signed acts / signers per party | Computed | Said twice | Online, push rail | Online, request rail |
|---|---|---|---|---|---|
| **M1, sub-acts** | Ben: A, R / 1; Ana: none (T once) | S, E | nothing in MOR | Ben | Ben; Ana's node (Q) |
| Open offer, N1: Ana's key on her node (open-offer report §1.1) | Ben: A, R; node as Ana: S, E | none | the price, T and S | Ben; Ana's node, for MOR only | Ben; Ana's node |
| Open offer, C-(i+ii), with K (same report §2) | 4 acts; push: Ben signs all, under K; request: Ben and Ana's node | none | the price, held by a′ | Ben | Ben; Ana's node |
| **M3, sub-acts** | Svc: Sp, R_i; payee: none (with M1's entry 1) | P_i, E_i | nothing | Svc | Svc; payee's node |
| M3 today (split, draft 3) | Svc: Sp, R_i; payee: P_i, E_i | none | the due, Sp and P_i | Svc; payee before and after | Svc; payee's node; payee to close |
| **M4, sub-act** | payee: R | E | nothing | payee, once | payee, once |
| M4 today (chain) | payee: R, E | none | nothing | payee, once | payee, once |

Rows not in bold: cited, not re-measured (TRACED); bold rows counted by hand in `cases.md`.

## Every NEW field, once (for DubLaw)

1. `opens`: **a Statement of a named kind**, made within the Terms (M3's split).
2. `opens`: **a receipt answering a named sub-act, or an invoice under the Terms, with who brought it** (M1 entry 1, M4). DubLaw's report proposes "a named signed act"; the notation at `d613f31` has only `self` and `assent`.
3. The name with an **index**: `tagged_hash("MOR/sub-act", [opener, entry, i])` for a recipe that gives many acts (M3).
4. **Money, rule 7:** a computed invoice counts as signed by its payee where the payee signed the recipe that computes it; never the opener's signer alone.
5. **Money, rule 14:** a computed invoice end counts as signed by the invoice's signer where that signer signed the recipe.
6. **Money, `answers` and `closes`:** may hold a sub-act's name, marked (DubLaw's notation names the mark; the tables still say "by act id").
7. **The recipe's inputs:** the rail Module's answer on its opener (rule 9), beyond guard (c), so that E is computed only from a valid receipt that meets the invoice.
8. **A sub-act's visibility:** as its opener's (Money: "visible to whom their signer gives them"; a sub-act has no signer).
9. **A sub-act answered no better than its opener** under the cMIP that reads the opener (a split not valid or unchecked).
10. **Header:** `to come, by line`, `one per line`; `opened by` for a receipt opener.

## What breaks, with the rule's number

1. **Money rule 7.** A computed invoice has no signature. As written, every sub-act invoice is invalid (M1, M3, M7). NEW 4.
2. **Money rule 14.** A computed end closes nothing, so without NEW 5 the seller is online to close every invoice (M1).
3. **Money's tables, `answers` and `closes`, "by act id".** A name is "another kind of value than its own", which makes the act "not a Money act". NEW 6.
4. **Money rules 12, 14 and 15 together.** A token receipt, which anyone can bring in on a push rail (rule 12's stated cost), opens E and closes S not settled for good, since a second end is a fork (rule 14). NEW 7.
5. **Split S12 and S13.** The service's signature cannot ask for a payee (rule 7). Parts and gathering are choices and cannot be computed.
6. **Guard (c) against a split resting on acts held.** A recipe cannot check its opener's validity. NEW 9.
7. **Money rule 4 and draft 26's K3.** A payee that is an agreement cannot be a computed payee: **unchecked** (the split cMIP's F3).
8. **Money rule 5 with case 7.** A wallet paying by the header pays a pointer that is not the computed payee's, and the receipt counts for nothing.
9. **Envelopes privacy (rules 9 and 11, through Money).** A sub-act has no signer to give it. NEW 8.

## Questions for the MOR lead, one batch

Each passed MOR's `docs/lead/principles.md` first; each fails on the line named.

1. **Rules 7 and 14:** may a computed invoice, and its end, count as signed by a party who signed the recipe (NEW 4, 5)? Not answered by "Agreed. Whatever the verifier can do alone is always best": the verifier can check the recipe's signer alone, but the line does not say whose signature rule 7 means. *Lean:* yes, the payee or the invoice's signer as recipe signer; never the opener's signer alone.
2. **`answers` and `closes`:** a marked sub-act name, or a new field (NEW 6)? "Are you creating rules for exceptions that are covered by logic?" does not decide between them. *Lean:* the mark, as DubLaw's notation has it.
3. **The rail's answer as a recipe input (NEW 7),** or E only from a receipt brought in by the payee? Guard (c) is DubLaw's, not the core's. *Lean:* the rail's answer, E **not shown** while **pending**.
4. **A sub-act no better than its opener (NEW 9).** "Protect the unknown parties" covers fillings, not payouts. *Lean:* yes.
5. **A sub-act's visibility (NEW 8).** The principles say nothing of privacy. *Lean:* as its opener's.

**For Nobody, allegedly: none.** Each question is the MOR lead's under the gate. His own layer question is DubLaw's to put.

*Nothing signed, posted or paid; no core text or other Dub's file changed.*
