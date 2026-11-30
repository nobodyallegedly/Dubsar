# The two shapes his answer leaves: the sort, and the sketches

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) And: "If agreements it’s always a cMIP". Built on Agreements draft 26, a draft, not a frozen core. **Every block below is a sketch, never a cMIP**: no bytes, no vectors, nothing anyone may build on. Nothing here is built on Money's form, which is being redrafted.

*DubPay, session I2b, 30 November 2026. Author: Nobody, allegedly. A record of work and a proposal, DubPay's; it decides nothing. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". Above the whole investigation, his words (via the Dubsar Suite lead, 30 November, 07:01): "Keep in mind. We’re doing this exploration to see if the core is missing something to make it elegant"*

**His answer**, to DubLaw's question "Are an open offer's Terms, with their price, already the invoice?" (via the lead, 30 November, 07:00), whole: "From a money layer point of view, no it is not the invoice. It is a condition that points to or creates one I believe"

**Marks.** TRACED: to a rule, a field, a line of his or a source, cited. COUNTED: by a script that can be rerun (here only I1's, cited by name, never recounted). INFERRED: DubPay's reading.

**The naming rule.** Agreements' side: draft 26's §4 field names. Money's side: only **invoice (M)**, **receipt (M)**, **invoice end (M)**, where (M) = "Money's, to check with the redraft". Every other field is **NEW**; a draft 26 name used on a Money act is draft 26's name in a NEW place, marked NEW. I2's NEW names are reused unchanged (`invoice`, `receipt`, `proof`, `module`, `amount`, `payee`, `rail_request`, `instance`, `derive`; I2 `new-fields.md`); one is added here, `serves` NEW, for the ground note's "the act it serves (Terms, an assent, or nothing)". A name in angle brackets is a stand-in for a cMIP no one has written, kept in no text but this sketch.

**Who is who.** *Seller*: the known party who signs T. *Taker*: an unknown party who fills the spot. *Node*: the payee's rail endpoint (on Lightning, the node that must make each request). *Service*: whoever else T gives a power to. *T*: the offer's Terms, DubLaw's, unchanged (Dubsar PR 11, `A/sketches.md`). *S*: a standing invoice (M).

---

## 1. The lines everything is sorted by

| Line | Source | Mark |
|---|---|---|
| H1 "no it is not the invoice. It is a condition that points to or creates one" | his answer, above | TRACED |
| H2 "MOR still asks: pay this even to the push rails" | MOR ledger, "Invoices and receipts" (main `1499aac8`) | TRACED |
| H3 "Receipt is not always matching an invoice, so the case where it does we need the Ended act to close the invoice" | same entry | TRACED |
| H4 "invoices can then be marked as settled or not" | same entry | TRACED |
| G1 the invoice is "signed by the one asking to be paid, or for an agreement under its Terms" | the MOR lead's reading, ground note, "The form" (main `1499aac8`), to check | TRACED to the lead |
| G2 the invoice end "closes one invoice, whole" | same | TRACED to the lead |
| G3 "The price tag (type 5) … " goes | ground note, "What goes" | TRACED to the lead |
| G4 Money "reads nothing above it" | ground note, "Where Money meets Agreements" | TRACED to the lead |
| D1 a power's sort "is a kind of Statement" | draft 26 §4.2 `powers` | TRACED |
| D2 "An act that names another … came after it" | draft 26 5.13.4; a fingerprint cannot name an act not yet made | TRACED; the consequence INFERRED |

---

## 2. The sort

Every candidate of I2 (`I2/candidates.md`, `bce92cb`) and of DubLaw's A (`A/section.md`, `8f9deca`), and DubLaw's note after his answer (`A-after-his-answer.md`, `dba48ad`), under H1.

| Candidate | Sorted | Rests on (his answer) | Rests on (I2 or A) | Mark |
|---|---|---|---|---|
| I2 3a: T's `amount` is the open invoice, no Money act before payment | **set aside** | H1 "no it is not the invoice" | I2 `candidates.md`, candidate 3, "3a"; I2 `report.md`, lean (A) "the open invoice is the Terms' price as Money sees it" | TRACED |
| A's answer, "the Terms are the invoice; the agreement answers the assent" | **set aside** (DubLaw withdrew it) | H1 | A `section.md`, "The answer"; `A-after-his-answer.md`, "Set aside" | TRACED |
| I2 3b: one open invoice (M), signed once by the seller, named in T's `relies_on`; T carries no `amount` | **points to** | H1 "points to" | I2 `candidates.md`, candidate 3, "3b" | TRACED |
| I2 3-i / 3-ii: Money's acts name the taker's instance (by the assent, or by `instance` NEW) | **points to**, as the closing of each payment (`ingredients.md`, I-A, I-B) | H1 "points to"; H3 | I2 `candidates.md`, "The instance, and what Money names"; I2 `report.md` (A), (B) | TRACED; the placing INFERRED |
| I2 5: the request derived from the assent (a rail Module's `derive` NEW) | **points to**, its per-taker part made by the rail, no MOR act per taker before payment (sketch P-rail, pull). **Not yet tested by DubLaw or DubWeb.** | H1 "points to" | I2 `candidates.md`, candidate 5 | TRACED; the placing INFERRED |
| I2 1b, A's candidate 1 as a Money act: a power holder signs an invoice (M) for the agreement, under T | **creates**, way (i) | H1 "creates"; G1 "or for an agreement under its Terms" | I2 candidate 1, "1b"; A `section.md`, "The ingredient"; `A-after-his-answer.md`, "What holds" | TRACED |
| I2 1a, A's candidate 1 as written: a K7 Statement within T carrying the invoice in `content` | **set aside as the invoice**: a Statement is no Money act, and knots are never read in content (5.13.1); it survives only as the wrapper of a rail request (A's fourth) | H1, the lead's reading "the invoice is Money's own act" | A `section.md`, candidate 1; I2 candidate 1, "1a" | TRACED; INFERRED that it is set aside |
| A's fourth, I2's 4: a service answers the taker's assent | **creates**, way (i), the invoice made after and serving the assent (DubLaw's own placing) | H1 "creates" | `A-after-his-answer.md`, "The fourth candidate is 'creates' too" | TRACED |
| I2 2, A's candidate 2: the taker's own invoice, in the taker's own name | **set aside** in the taker's own name: the taker is not "the one asking to be paid" (G1). **Moved to creates, way (ii)**, signed for the agreement under a power of T (DubLaw's ingredient b) | H1 "creates" | A `section.md`, candidate 2; `A-after-his-answer.md`, last paragraph | TRACED to G1 (the lead's); INFERRED |
| The round's batches: invoices made ahead, before any taker is known | **creates**, made ahead (sketch C-ahead) | H1 "creates" | A `section.md`, candidate 1, "Open spot"; I1 `report.md`, rule 6 | TRACED |
| BOLT 12's invoice request and invoice, as I2 read them | **creates**, way (iii), the rail's; on Money's side it falls back to points to (sketch C-iii) | H1; H2 | I2 `costs.md`, "The rails, read at source", BOLT 12 | TRACED; the fall-back INFERRED |

---

## 3. What T carries, in each shape

T as DubLaw sketched it (A `sketches.md`), field by field unchanged, with only these differences:

```
Points to (SKETCH, never a cMIP)
  amount      none                          (the price is S's; 5.9.2's "held once" kept)
  relies_on   [ S, the rail Module, … ]     (S was made before T: D2)

Creates (SKETCH, never a cMIP)
  amount      the price                     (draft 26 §4.2; no key yet: encoding 3, open item 21)
  relies_on   [ the payee pointer, the rail Module, … ]
  powers      [ (sort: <Money invoice act type> NEW, socket: <K3 who may sign it for the agreement>),
                (sort: <Money invoice end act type> NEW, socket: <K3 who may end it for the agreement>) ]
              (both sorts need DubLaw's ingredient: D1 allows only Statement kinds)
```

---

## 4. Points to: the Terms name a standing invoice that many takers pay

**In plain words.** The seller signs one bill, S, before the offer. The offer says: "the price is S". Every taker agrees to the offer and pays S. The question is what closes each taker's payment, since S is one bill and the payments are many.

```
S, invoice (M)                              (SKETCH, never a cMIP)
  signer      seller, once, in their own name (G1: the one asking to be paid)
  amount NEW  the price
  payee NEW   the payee pointer
  serves NEW  nothing, or another act made before it; never T (D2: T names S, so S came first)
```

S cannot name T: T names S, and an act cannot name one not yet made (D2, INFERRED from 5.13.4). So S cannot be "for the agreement, under its Terms" (G1's second form): its only signer is the seller in their own name, and only its signer can end it (G2's signers: "the invoice's signer, or for the agreement under its Terms"). TRACED to G1, G2 and D2; the consequence INFERRED.

| # | Act | Signed by | Carries | Names |
|---|---|---|---|---|
| 0 | S, invoice (M) | seller, once | as above | the pointer |
| 1 | T | seller, once | no `amount`; `relies_on` = [ S, … ] | S |
| 2 | assent | taker | `terms` = T; `kind` = `assent`; `previous` = none | T (and through it S) |
| 3 | payment on the rail | taker | the rail's; on a push rail, to a request the node made per taker (no MOR act) | nothing MOR reads |
| 4 | receipt (M) | taker with the rail's proof, or receiver | `invoice` NEW = S; `proof` NEW; `module` NEW | S |
| 5 | invoice end (M), one of P1, P2, P3 below | seller (S's signer) | `invoice` NEW, `receipt` NEW = act 4 | S, act 4 |

**What closes each taker's payment.** Three ways, sketched:

- **P1, an invoice end per payment, naming S.** The first closes S "whole" (G2); every later payment answers a closed invoice. Breaks at the second taker. TRACED to G2; INFERRED.
- **P2, an invoice end per taker, naming the taker's instance.** Needs I2's ingredient: (I-A) `invoice` NEW on acts 4 and 5 may name the assent (act 2), read with S through T; or (I-B) `instance` NEW = act 2, beside `invoice` NEW = S. Act 5 is then the seller's, once per taker, after payment (only S's signer can end it). TRACED to G2 and D2; INFERRED.
- **P3, none.** Receipts answer S; no end is ever written; each taker's payment is read by K5 from the assent and the receipt (`settlement`, 5.9.1). S is never settled, against H3 and H4. TRACED to H3, H4; INFERRED.

**What a taker can check before paying, from bytes:** T, S (its signer, amount, pointer) and that T names S (`relies_on`, 5.13.2: relied on, and agreed to as part of T's bytes, 5.2.3); not that the rail's per-taker request is S's, unless the rail binds it (BOLT 12 copies the offer's fields, I2 `costs.md`) or the node puts the assent's act id in BOLT 11's `h` (INFERRED). TRACED where cited.

**What a third party can check after:** receipt → S, and T → S. Under P2, also receipt and end → the assent → T: whose payment it was. Under P1 and P3, not: two receipts naming S are told apart only by what else they carry (I2 `costs.md`, candidate 3, "Pull rail"). INFERRED.

**Ingredient a on this shape** (DubLaw's: an invoice whose amount is read from the Terms it names): **cannot apply.** S cannot name T (D2); the price can still be said once, the other way round: T carries no `amount` and reads S's. No ingredient needed for that: `amount` is optional (draft 26 §4.2, 5.9.2). TRACED; INFERRED.

### P-rail: the per-taker part made by the rail (I2's candidate 5 on pull rails; BOLT 12 on push rails)

Points to, with the rail (not MOR) making each taker's request: on pull rails, I2's candidate 5 (T's rail Module derives each taker's destination from the payee's standing key and the assent's act id, `derive` NEW); on push rails, BOLT 12 (S's `payee` NEW names a standing offer; each taker's wallet requests its own rail invoice, which copies the offer's fields). The MOR acts are those of the table above; act 3 goes to a destination tied to the assent by the rail's own rule. It still needs P2 to close each payment. **Candidate 5 is not yet tested by DubLaw or DubWeb.** TRACED to I2; INFERRED.

---

## 5. Creates: one invoice per taker, made under the Terms' condition

**In plain words.** The offer says: "each taker gets their own bill, made like this". Every taker's bill is a Money act of its own, settled or not, ended whole. The question is who may sign it, and the answer is in T's powers.

```
Invoice (M), one per taker                  (SKETCH, never a cMIP)
  for NEW     root of T                     (draft 26's name, a NEW place: the ground note's MICS common field)
  under NEW   T
  amount NEW  the price                     (absent under ingredient a: read from T)
  payee NEW   none: the agreement's own pointer, by its root (ground note, DubPay's item 7); or T's pointer
  serves NEW  the taker's assent            (the knot runs from the invoice to the assent: a fork in the
                                             signer's line stops no assent, 5.12.3, as DubLaw has it)
  rail_request NEW   on a push rail only: the node's request (a BOLT 11 invoice)
```

The acts, common to ways (i) and (ii):

| # | Act | Signed by | Carries | Names |
|---|---|---|---|---|
| 1 | T | seller, once | `amount`; `powers` as in §3 | its Text act, cMIPs, pointer |
| 2 | assent | taker | `terms` = T; `kind` = `assent`; `previous` = none | T |
| 3 | invoice (M) | way (i): power holder; way (ii): the taker; seller in own name: no power | as above | T (`for`, `under`), act 2 (`serves`) |
| 4 | payment on the rail | taker | the rail's | `rail_request`, if any |
| 5 | receipt (M) | taker with the rail's proof, or receiver | `invoice` NEW = act 3; `proof` NEW; `module` NEW | act 3 |
| 6 | invoice end (M) | act 3's signer, or for the agreement under T's second power | `invoice` NEW = act 3; `receipt` NEW = act 5 | acts 3 and 5 |

### Way (i): by the holder of a power whose sort names another layer's act (DubLaw's ingredient, K3)

The seller or a service, under T's first power, signs act 3 after seeing act 2. On a push rail the holder is the node, which must make the rail's request anyway (BOLT 11, I2 `costs.md`): act 3 carries it in `rail_request` NEW. On a pull rail the holder must still be online per taker before payment, for nothing the rail needs. The seller in their own name needs no power (G1: "the one asking to be paid"): that is the round's manual pattern (I1 `report.md`, "manual"). TRACED where cited; INFERRED.

### Way (ii): by the taker, for the agreement, under the Terms' condition (DubLaw's ingredient b)

The taker signs act 3 right after act 2, for the agreement, under T's first power, whose K3 cMIP answers valid only where the signer's own assent is the act `serves` names and (unless ingredient a) `amount` equals T's. The power is the known parties' gift (5.6.1(b), 5.6.3); no power comes from the filling (5.10.7). The taker may then bring the receipt with the rail's proof (ground note: "either is evidence on equal footing") and sign act 6 under T's second power, whose cMIP answers valid only where act 5's proof is valid by its Module and its amount meets act 3's. On a pull rail nobody but the taker acts per payment. On a push rail the node must still make the rail's request: the taker's act 3 and the node's request are two "pay this" for one payment unless the node signs act 3, which is way (i). TRACED to the rules cited; INFERRED.

### Way (i + ii): one T, the rail picks the signer (DubPay I2b's, **new**)

T's first power names a K3 cMIP that accepts either the taker (whose assent `serves` names) or the payee's node. On a pull rail the taker signs act 3; on a push rail the node does. The same T, the same six acts, on both rails. **New in this session: not yet tested by DubLaw or DubWeb.** INFERRED.

### Way (iii): by the rail itself, no MOR act per taker before payment

BOLT 12, as I2 read it: the offer is standing, each payer requests its own rail invoice, which "MUST copy all fields from the offer" (TRACED, I2 `costs.md`). In MOR: acts 1, 2, 4, 5, and no invoice (M) per taker. Then either the receipt answers no invoice (H3 allows one), and the taker's "pay this" was the rail's, not MOR's, against H2; or the receipt answers a standing S, and this is points to (§4, P-rail), closing by P2. So way (iii) creates on the rail and points to in MOR. TRACED to H2, H3; INFERRED.

### C-ahead: invoices made before any taker is known (the round's batches)

The seller signs n invoices (M) ahead, each `serves` NEW = nothing (no taker yet); a taker's assent names one in `relies_on`. No invoice names its taker; two takers can rely on one (A `section.md`, candidate 1, TRACED there). I1 counted 44 batch invoices, 7 paid, 26 expired (I1 `report.md`, "The counts", COUNTED there; used is not checked).

### Ingredient a on this shape (DubLaw's: the amount read from the Terms)

Act 3 carries no `amount` NEW; the rule reads T's `amount` through `under`. The price is said once (in T). Against it: an invoice (M) alone no longer says how much, and a Money rule would read an Agreements field (G4). The other way, **a′, copy and check** (DubPay I2b's, **new**, see `ingredients.md`): act 3 carries `amount` NEW and the K3 cMIP of T's power answers valid only where it equals T's, as BOLT 12's invoice must copy its offer's fields. Said twice, never apart; no core text changes. INFERRED.

---

## 6. Which names which, in one line each

- **Points to:** T → S; assent → T; receipt → S (P2: and → assent); invoice end → S, receipt (P2: and → assent).
- **Creates:** assent → T; invoice → T, assent; receipt → invoice; invoice end → invoice, receipt.

In creates every knot runs one way, from the later act to the earlier, and each Money act names one invoice that one taker pays. In points to, Money's acts must name two things (S and the assent) to say whose payment it was. INFERRED, from the sketches above.
