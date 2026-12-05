# The candidates, as sketches

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly, as MOR's ledger records it.) And: "If agreements it’s always a cMIP".
>
> **Every block below is a sketch, never a cMIP.** No bytes, no vectors, no rule anyone may build on. Built on Agreements draft 26, a draft, not a frozen core. Money's form is being redrafted: nothing here is built on it.

*DubPay, session I2, 30 November 2026. Author: Nobody, allegedly. A record of work and a proposal, DubPay's; it decides nothing. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"*

**Ground.** Agreements draft 26, MOR commit `6b058a9a` (SHA-256 of `docs/agreements-from-scratch/draft-26.md` checked: `58ad8a2f…8eff3`, as `PINS.md` gives it). MOR main at `94dd2f2d` for `docs/lead/notes/2026-11-29-ground-for-the-money-redraft.md` (decision 11, "Invoices and receipts"), `docs/lead/what-stands-now.md`, `docs/lead/principles.md` and the ledger entry "Invoices and receipts". DubLaw's sketches of its own side, Dubsar draft PR 11 (`claude/dublaw-oi-a-candidates`, `8f9deca7`), read whole; where a field below is DubLaw's, it is taken unchanged.

**The naming rule** (agreed with DubLaw, Dubsar PR 9). Agreements' side: draft 26's §4 field names. Money's side: only the ground note's labels, **invoice**, **receipt**, **invoice end**, each marked **(M)** = "Money's, to check with the redraft". Any other field is marked **NEW**, and is listed once in `new-fields.md`. A name in angle brackets is a stand-in for a cMIP or Module no one has written, kept in no text but this sketch.

**Who is who.** The *seller*: the known party who signs the offer's Terms. The *taker*: an unknown party, who fills the spot. A *service*: whoever the seller gives a power to. *T*: the offer's Terms.

**Marks.** TRACED: to a rule, a field or a source, cited. INFERRED: DubPay's reading.

---

## What every candidate shares

The offer's Terms, T, as DubLaw sketched it (Dubsar PR 11, `A/sketches.md`), unchanged:

```
Terms T                                   (SKETCH, never a cMIP)
  parties     [ seller (signer), role (spot socket: <K5 spot cMIP>, its parameters) ]
  authors     [ position of seller ]
  body        [ act id of the Text act of the words, <K1 words cMIP> ]
  amount      the price, in Money's form            (draft 26 §4.2; no key yet: encoding 3, open item 21)
  relies_on   [ fingerprints of anything else used ] (the payee's standing pointer, the rail Module: see each candidate)
  condition   <K4 ending cMIP> or empty
  clock       optional
  keeper      optional, with <K9 cMIP>
  previous    none
```

T counts as the seller's assent (draft 26 §4.3, "An author's first act", TRACED). Each taker's filling is K5's: one per taker, its proof the acts K5 reads (5.10.2, TRACED). What the filling gives is T's and nothing later (5.10.6, 5.10.7, TRACED).

The three Money statements, as the ground note gives them (decision 11, TRACED): the **invoice (M)** says "pay this"; the **receipt (M)** says a transaction happened, answering an invoice or standing alone; the **invoice end (M)** closes an invoice, "pointing at the receipt that settled it, or ending it without a transaction". Who signs a receipt is open: the receiver, or the payer bringing the rail's proof (the ground note, DubPay's item 3, read in the new labels: the lead's, to check). Every table below gives both where it matters.

---

## Candidate 1: the agreement as a party (the MOR lead's)

**In plain words.** The offer is treated as someone who can send invoices. Whoever the seller gave the power to (the seller, or a service) signs, for each taker, an invoice in the offer's name. The taker agrees and pays that invoice.

**Two forms** (DubLaw's section, Dubsar PR 11, TRACED there): **1a**, the invoice is a Statement made within T, of a K7 kind, signed under a power of T; **1b**, the invoice is Money's own act, carrying `for` and `under` (the ground note's answer 6). DubLaw finds 1b lacks a power sort for another layer's act (§4.2 `powers`; K3 accepts a Statement, §6), TRACED there.

T adds (DubLaw's):

```
  powers      [ (sort: <K7 invoice-for-the-agreement kind>, socket: <K3 who may issue>) ]
```

**The acts, in order**

| # | Act | Signed by | Carries | Names |
|---|---|---|---|---|
| 1 | T | seller | as above, with `powers` | its Text act (`body`), its cMIPs, the payee pointer (`relies_on`) |
| 2 | the taker's ask, if any | taker, or none | nothing MOR reads: a rail request, a web call, a message | nothing; it is no act in 1 (INFERRED) |
| 3 | **invoice (M)**, as 1a: a Statement, `kind` = <K7 invoice kind>, `content` = the invoice (M) by fingerprint or inline; as 1b: Money's act | the power holder | `for` = root of T; `under` = T; `previous` = the holder's previous act in T; `amount` NEW (on the invoice (M)); `payee` NEW; `rail_request` NEW (the rail's own request, where the rail is a push rail) | T (`terms`/`under`), the holder's line (`previous`) |
| 4 | assent | taker | `terms` = T; `kind` = `assent`; `previous` = none; `relies_on` = [ act 3 ] | T; the invoice (act 3) |
| 5 | payment on the rail | taker | the rail's | the rail request in act 3, if any |
| 6 | **receipt (M)** | receiver, or taker with the rail's proof | `invoice` NEW = act 3; `proof` NEW; `module` NEW | act 3 |
| 7 | **invoice end (M)** | the power holder (as the invoice's issuer, INFERRED) | `invoice` NEW = act 3; `receipt` NEW = act 6 | acts 3 and 6 |

**Which names which.** The assent names the invoice; the invoice names T; the receipt names the invoice; the invoice end names both. Nothing names the taker's ask (act 2): the invoice cannot show which taker it was made for unless it names the taker, which only a signed act of the taker's could carry (INFERRED). Made ahead (a batch), an invoice names no taker at all, and two takers can rely on one (DubLaw, TRACED there; the round's batches: awaits I1).

**Where it bends.** The price stands in T's `amount` and again in the invoice's `amount` NEW: against 5.9.2, "It is held once" (TRACED). If the invoice carries no `amount` and the client reads T's, the invoice says "pay this" without saying how much, and the match moves to the client (INFERRED).

---

## Candidate 2: the taker's assent is the invoice (the MOR lead's)

**In plain words.** The taker writes their own "pay this", addressed to the seller, as part of agreeing.

DubLaw finds it cannot be one act (an assent's `content` is empty, §4.3; encoding 3, E20), TRACED there. As two acts:

| # | Act | Signed by | Carries | Names |
|---|---|---|---|---|
| 1 | T | seller | as above | as above |
| 2 | **invoice (M)** | taker | `terms` NEW = T; `amount` NEW; `payee` NEW | T |
| 3 | assent | taker | `terms` = T; `kind` = `assent`; `previous` = none; `relies_on` = [ act 2 ] | T; act 2 |
| 4 | payment on the rail | taker | the rail's | on a push rail, a rail request the payee made (no MOR act names it) |
| 5 | **receipt (M)** | receiver, or taker with proof | `invoice` NEW = act 2; `proof` NEW; `module` NEW | act 2 |
| 6 | **invoice end (M)** | the invoice's issuer: here the taker (INFERRED) | `invoice` NEW = act 2; `receipt` NEW = act 5 | acts 2 and 5 |

**Where it bends.** Whether a payer may sign an invoice (M) is Money's, to check (DubLaw, TRACED there). The amount is held twice (5.9.2, TRACED). The one who asks to be paid is not the one paid: the taker closes their own invoice (act 6), so "settled" is the taker's word unless the receipt's proof decides it (INFERRED).

---

## Candidate 3: the Terms declare the invoice (the MOR lead's)

**In plain words.** The seller signs one "pay this" for everyone, once: the offer itself, with its price. Each taker who agrees makes their own copy of it, their instance.

**Two forms**, both tested, since the MOR lead's open question ("whether an open invoice is the price tag returning or the Terms' price as Money sees it", ledger, "Invoices and receipts", TRACED) turns on it:
- **3a**, no Money act before payment: T's `amount` is the open invoice, as Money sees it.
- **3b**, one open **invoice (M)**, signed once by the seller, named in T's `relies_on`, and T carries no `amount` (so the price is held once, 5.9.2).

| # | Act | Signed by | Carries | Names |
|---|---|---|---|---|
| 0 (3b only) | open **invoice (M)** | seller, once | `amount` NEW; `payee` NEW; no taker | nothing above Money |
| 1 | T | seller, once | 3a: `amount`; 3b: no `amount`, `relies_on` = [ act 0 ] | its Text act; the payee pointer (3a) or act 0 (3b) |
| 2 | assent | taker | `terms` = T; `kind` = `assent`; `previous` = none (or the taker's previous act in T, for a second purchase); `settlement` = act 4 where the taker paid first | T; act 4 if paid first |
| 3 | payment on the rail | taker | the rail's | on a push rail, a rail request the payee made (no MOR act names it) |
| 4 | **receipt (M)** | receiver, or taker with proof | `invoice` NEW = the instance (see below); `proof` NEW; `module` NEW | the instance |
| 5 | **invoice end (M)** | see below | `invoice` NEW = the instance; `receipt` NEW = act 4 | the instance; act 4 |

**The instance, and what Money names.** The instance is the filling (5.10.2, TRACED). Money's acts must name *this taker's* instance, not the open offer: an invoice end naming T (3a) or act 0 (3b) alone would close the open invoice for every taker. Two shapes, both sketched:
- **3-i**, by rule, no new field: the receipt's and the invoice end's `invoice` NEW names **the taker's assent** (act 2), read with the Terms it names as the instance's "pay this". DubLaw's lean is the same for the invoice end (TRACED there). DubPay's lean (INFERRED).
- **3-ii**, by field: `invoice` NEW names T or act 0, and `instance` NEW names the assent.

**Who signs the invoice end.** The seller, once per taker, after payment; or a service under a power of T (candidate 1's machinery, after the fact); or none, if T's words say an instance is ended by a receipt that meets it, read by K1 and K5. His words leave this open: "Whatever I end up being bound to by agreement, the condition of the agreement state how the invoice can be ended" against "we need the Ended act to close the invoice" (ledger, TRACED). A question for the MOR lead (`report.md`).

---

## Candidate 4: the Terms are the invoice; the agreement answers the assent (DubLaw's)

*DubLaw's, named in its section (Dubsar PR 11) before this session; sketched here on Money's side only. Its Agreements fields are DubLaw's, unchanged. Already announced, so not new in this reply.*

**In plain words.** Candidate 3, plus one act only where the rail needs the payee to make each request: a service, under a power of T, answers the taker's assent with the rail's request.

T as in 3a, adding (DubLaw's):

```
  powers      [ (sort: <K7 request-for-the-agreement kind>, socket: <K3 who may issue>) ]
```

| # | Act | Signed by | Carries | Names |
|---|---|---|---|---|
| 1 | T | seller | as 3a, with `powers` | as 3a |
| 2 | assent | taker | as in 3 | T |
| 3 | request: a Statement, `kind` = <K7 request kind> | service, under the power | `content` = the rail's request (a BOLT 11 invoice, for instance) by fingerprint or inline; `for` = root of T; `under` = T; `previous` = the service's previous act in T; `relies_on` = [ act 2 ] | T; the assent |
| 4 | payment on the rail | taker | the rail's | the rail request in act 3 |
| 5 | **receipt (M)** | receiver, or taker with proof | `invoice` NEW = the assent (3-i); `proof` NEW; `module` NEW | the assent |
| 6 | **invoice end (M)** | as in 3 | `invoice` NEW = the assent; `receipt` NEW = act 5 | the assent; act 5 |

**On Money's side.** Act 3 is no **invoice (M)**: it is an Agreements Statement carrying a rail artefact. The "pay this" is still T (3a); act 3 only says *where* this taker pays. So Money's acts name the assent, as in 3-i (INFERRED).

---

## Candidate 5: the request derived from the assent (DubPay I2's, new)

*New in this session. Named first in the reply, for DubPay to send through Nobody, allegedly, to DubLaw and DubWeb before they test it. Not tested by them yet.*

**In plain words.** The seller publishes, once, a rule for working out where each taker pays: the payee's standing key and a rail Module that turns the taker's assent into a payment destination for that taker alone. Nobody signs anything for a taker before payment, and the seller need not be online when a taker pays. Anyone holding T and the assent can work out the same destination, and check that the payment went there.

T as in 3a, its `relies_on` naming the rail Module and the payee's standing key:

```
  relies_on   [ <rail Module, with derive NEW in its parameters: "the destination of an instance
                 is computed from the payee's standing key and the act id of the taker's assent">,
                the payee's standing pointer ]
```

| # | Act | Signed by | Carries | Names |
|---|---|---|---|---|
| 1 | T | seller, once | as 3a; `relies_on` as above | the Module; the pointer |
| 2 | assent | taker | as in 3 | T |
| 3 | payment on the rail, to the destination derived from act 2's act id | taker | the rail's | nothing MOR reads; the derivation ties it to act 2 |
| 4 | **receipt (M)** | taker with proof, or receiver | `invoice` NEW = the assent (3-i); `proof` NEW; `module` NEW | the assent |
| 5 | **invoice end (M)** | as in 3 | `invoice` NEW = the assent; `receipt` NEW = act 4 | the assent; act 4 |

**What it rests on.** The derivation is the rail Module's rule, never the core's: Agreements does not define how value is held (§1, TRACED) and a Module named in `relies_on` is part of T (5.2.1, 5.2.3, TRACED). Where it works and where it does not is rail by rail (`costs.md`): it fits rails where the payer can address a payee who is offline (an on-chain key, a Cashu lock), and not Lightning, where the payee must be online to receive and must make the request (BOLT 11, TRACED in `costs.md`). On a push rail, candidate 5 falls back to candidate 4.

**How it differs from 3 and 4.** Candidate 3 leaves open how a payment is told apart from another taker's on a rail with one standing destination; candidate 4 answers with a signed act per taker; candidate 5 answers with arithmetic anyone can redo (INFERRED).

---

## Summary of the acts

| Candidate | Signed per taker before payment | Signed per taker after payment | Money's "pay this" |
|---|---|---|---|
| 1 | the holder's invoice; the taker's assent | receipt; invoice end | one invoice (M) per taker |
| 2 | the taker's invoice and assent | receipt; invoice end (the taker's) | the taker's invoice (M) |
| 3 | the taker's assent | receipt; invoice end, or none (open) | T (3a) or one open invoice (M) (3b) |
| 4 | the taker's assent; the service's request (push rails only) | receipt; invoice end, or none | T |
| 5 | the taker's assent | receipt; invoice end, or none | T, with a derivation rule |

A summary of the sketches above, INFERRED; no count is made here.
