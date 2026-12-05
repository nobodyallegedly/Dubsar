# The sub-act by fire: DubPay's Money cases, the sketches

*DubPay, session P1, 1 December 2026. Author: Nobody, allegedly. **A sketch, never a cMIP**, every case of it; nothing here is built on the form, and the sub-act is an idea under test, not a rule. Written in DubLaw's notation (branch `claude/dublaw-sa-s-cases-bsd5pd` at `d613f31`, `reports/dublaw/investigations/sub-acts/S/notation.md`): its fields and words as written; anything else marked **NEW** and listed once in `section.md`. Ground: `section.md`, "What was read". Marks: TRACED (to a rule or line, named), COUNTED (by a command given, rerunnable), INFERRED (DubPay's reading). Used is not checked. Licence: CC BY 4.0.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) And: "If agreements it’s always a cMIP". Built on drafts (Agreements draft 26, Money draft 15, the header draft 2), not a frozen core. Test identities only; regtest or signet only; nothing signed, posted or paid.

**Names used.** Ana sells, Ben takes, Svc is a split's service, Lea a referrer, Dee a distributor: test identities. Act labels (T, A, S, R, E) are labels, not act ids. Rail words are Money draft 15's: a **request rail** (kind 0, "the payee asks before it is paid") and a **push rail** (kind 1, "the payer pays with no request").

**The notation, in one line** (DubLaw's, TRACED to `notation.md`): Terms carry `sub_acts`, each entry `socket` (a cMIP and its parameters), `target` (layer, act type) and `opens` (`self`, or `assent` with a role's position); the sub-act's name is `tagged_hash("MOR/sub-act", [opener, entry])`; its full text is a block of its own in the header of the Text act the Terms' `body` names, with `signer: none: carried by …` and an `opened by` line; a verifier answers it **shown**, **unchecked** or **not shown**; one hop rests on (a) only an act whose signature verifies over its act id opens, (b) a computed act carrying `sub_acts` is refused, (c) the cMIP reads only the opener and what it and the Terms name.

---

## M1. The Money side of cases 1 and 2: the invoice, the receipt, the end

*DubLaw writes the Agreements side (its `cases/1-open-offer-push-rail.md`, `cases/2-open-offer-request-rail.md`, at `eb3bdfd`, read for reference). This sketch takes DubLaw's X, T and A as given and writes the Money acts.*

**In plain words.** Ben's one signature on his assent makes Ana's "pay this" appear, computed. Ben pays and brings the payment in. If Ana's Terms also hold a second recipe, Ben's receipt closes the invoice too, and Ana signs nothing for this taker.

### The acts, in order

| # | Act | Signer | Fields |
|---|---|---|---|
| 1 | T, Terms | Ana | as DubLaw's case 1; `amount` [unit, 10]; `sub_acts` entry 0: `socket` [invoice-from-assent, params: none], `target` Money, Invoice, `opens` assent, role 1; **entry 1 (for the end):** `socket` [end-from-receipt, params: none], `target` Money, Invoice end, `opens` **NEW value: a receipt whose `answers` holds the name of entry 0's sub-act** |
| 2 | A, Ben's assent | Ben | `terms` T; `kind` assent; `role` 1 |
| 3 | S, the invoice | **none**: carried | `payee` Ana (T's signer); `amount` [unit, 10], read from T's `amount`; `serves` A; `to` absent; `text` absent (`serves` present); `for`, `under` absent |
| 4 | Q, the rail's request (request rail only) | Ana's node, outside MOR | the rail's own request; on Lightning its description hash the payment commitment over `payee` Ana, `amount` 10, the invoice answered (S's name), the entry paid (Money draft 15, open technical parameters, TRACED) |
| 5 | R, the receipt | Ben (payer) | `rail` the Module paid; `proof`; `amount`; `paid` Ana's pointer entry (rules 3, 5); `answers` S's name, **NEW mark**: a sub-act name, not an act id |
| 6 | E, the invoice end | **none**: carried (by entry 1) | `closes` S's name (NEW mark); `settled by` R |

**Names.** S = `tagged_hash("MOR/sub-act", [id(A), 0])`. E = `tagged_hash("MOR/sub-act", [id(R), 1])`. Both computable before the opener is signed: an act id is over the outside, "the signature is not part of it" (encoding 3, E5's table, TRACED).

**Who signs each.** Ana: T, once for every taker. Ben: A and R. S and E: nobody; S is carried by Ana's signature on T and Ben's on A; E by Ana's on T and Ben's on R.

**The one signature and what it covers.** Ben's on A covers A's act id, and through `terms` the bytes of T, "a socket's parameters" among them (draft 26, 5.13.2, TRACED): the recipe, the price, Ana as T's signer. It covers no byte of S; it covers the function and its inputs, and S follows (INFERRED). Ana's on T covers both recipes, so Ana has said, once, "an assent to me opens my invoice of 10" and "a receipt answering it closes it".

**The header line shown before signing** (block of S, in X, DubLaw's form; Money lines M1 and A6 by the header draft 2's template, TRACED):

```
act 2
signer: none: carried by act 1 and each assent filling party 2
kind: Money, Invoice
chain: serves to come
receiver: <Ana's mid>
amount: 10 <unit's mact>
opened by: act 1, entry 1, each assent filling party 2, under <mspec of invoice-from-assent>
```

and a block for E:

```
act 3
signer: none: carried by act 1 and each receipt answering act 2
kind: Money, Invoice end
chain: closes act 2; settled by to come
opened by: act 1, entry 2, each receipt answering act 2, under <mspec of end-from-receipt>
```

(The second block's `opened by` value is NEW, as entry 1's `opens` is.) M3, shown to Ben by his client after, from the bytes: `you agreed to this`, since `serves` names Ben's own assent (header draft 2, M3, TRACED).

**What a verifier answers.** Holding T, A and the cMIP: S **shown**, under invoice-from-assent, with its name; Money then reads it as an invoice of 10 to Ana serving A. Without the cMIP: S **unchecked**, the name still known. A not counting: S **not shown** (notation §5). R: by the rail Module's rule, **valid**, **invalid**, **pending** or **unknown** (rule 9). E: **shown** under end-from-receipt where R is held; S then **settled** where R is valid, answers S and moved at least 10 (rule 15), else **not settled**, *as shown*.

### By rail

- **Push rail.** Online: Ben only. Ben's wallet pays the entry Ana's chain gives (rule 3: her pointer, vault and routing declaration standing beforehand); Ben brings R in; E follows. Ana signs nothing per taker (INFERRED).
- **Request rail.** Ana's node must make Q for each taker: "a secret cannot be computed from public bytes" (the lead's note, TRACED to the note; applied here, INFERRED). The node needs only id(A) and T to compute S's name (notation §3: the name, without the cMIP), so it can bind Q to S. Ben brings R in (on Lightning the proof is the preimage, which Ben holds after paying; INFERRED); E follows. Online: Ben and Ana's node, a machine making the rail's request with the rail's key, signing no MOR act.

### Who is payee, and rule 7

Rule 7: "An invoice is signed by its `payee`, the one asking to be paid; or, for an agreement, under its Terms (rule 4). An invoice signed by anyone else is invalid" (TRACED). S has no signature. **By rule 7's words, S is no valid invoice.** It is one only under a NEW Money clause: *a computed invoice counts as signed by its payee where the payee signed the recipe that computes it* (T's signer here). Read so:
- `payee` Ana: passes (she signed T).
- `payee` the agreement's root (rule 4): needs `for` and `under`, and whether it counts "is Agreements' to answer … task K3"; K3 accepts "a Statement of that kind" only (draft 26 §6, TRACED). **Unchecked**, as the split cMIP's F3.
- `payee` Carol, who signed neither T nor A: refused.
- `payee` Ben (the opener's signer, asking to be paid by his own assent): passes only if the clause names the opener's signer too. DubPay's lean: it names **the recipe's signers only**, never the opener alone (case M3 shows why).

### Rule 14 and the end

Rule 14: "An invoice end is signed by the invoice's signer … An invoice end signed by anyone else closes nothing" (TRACED). Without entry 1, Ana signs E for each taker, online again, and "nobody else online" holds only until payment (DubLaw's case 1, "What breaks" 1). With entry 1, E closes S only under a NEW clause beside rule 7's: *a computed invoice end counts as signed by the invoice's signer where that signer signed the recipe that computes it*. Then that signer is Ana, by T.

### What breaks (Money's side)

1. **Rule 7 and rule 14, as written** (above). NEW clause needed for both.
2. **`answers` and `closes` hold "by act id"** (Money draft 15's tables, TRACED); a sub-act has no act id (notation §6, a). By bytes the 32 bytes pass ("A verifier cannot tell two kinds of fingerprint apart by their bytes: the field says which it is", E5, TRACED); by the field's meaning a name is "another kind of value than its own", and such an act "is not a Money act" (TRACED). NEW: a marked name.
3. **A token receipt closes S, not settled.** If end-from-receipt computes E from any receipt answering S, then anyone holding a push rail's public proof can bring it in ("anyone holding a push rail's public proof can bring it in as a receipt", rule 12's stated cost, TRACED): a payment of 1 to Ana's entry, answering S, opens E; S is closed, not settled (rule 14: "closes its invoice whatever receipt it names"); Ben's later full payment cannot settle it, since a second end is a fork (rule 14, TRACED). The recipe must compute E only where R is valid and meets S (rule 15's three checks), which needs the rail Module's answer on R (rule 9): an input guard (c) does not give (NEW). Until that answer is valid, E is **not shown**, with the reason **pending** (INFERRED).
4. **Who sees S.** Money's acts are "private by default, visible to whom their signer gives them" (TRACED); S has no signer. It is as visible as A and T, which compute it (INFERRED; NEW, Money's: a sub-act's visibility is its opener's). `to` left absent: Ben is already named through `serves`, and rule 12 leaves a link to the payer "the payer's to add" (DubWeb's to weigh, principle 10).

### A second hop, tried

- **S opening its own end** (entry 1 with `opens` "the invoice of entry 0"): S has no signature and no act id: it opens nothing (a). **Refused by the bytes.** This is why E must be opened by R.
- **S carrying `sub_acts`** (a computed invoice holding a recipe for its end): Money's tables give no such field, so it "is not a Money act" (TRACED). **Refused by the bytes**, by closed maps, before (b).
- **E opening a next instalment's invoice**: E is unsigned (a). **Refused.** R opening both E and a next invoice, by two entries: **allowed**; it is one hop from a signed act, twice. Fan-out from one opener is not bounded by the bytes (INFERRED).
- **Q as an opener**: Q is the rail's, not a MOR act; nothing in MOR opens on it.

### The cost, by his measure (per taker)

| | Push rail | Request rail |
|---|---|---|
| Acts signed / signers, Ben | A, R / 1 | A, R / 1 |
| Acts signed, Ana | none (T once) | none in MOR; Q by her node, outside MOR |
| Computed | S, E | S, E |
| Said twice | nothing in MOR (the price in T's `amount` only, 5.9.2) | the amount again in Q, the rail's; the commitment ties them |
| Online | Ben | Ben and Ana's node |
| Without entry 1 | Ana online to close each | the same |

---

## M3. Case 3: a split's payouts, opened by the split

**In plain words.** An agreement receives money; its service signs a split saying who gets what. Today each person owed signs their own bill to be paid. The sub-act would have the service's one signature on the split make every one of those bills appear. Money's rule says a bill is the word of the one asking to be paid, so the service cannot ask for them; the idea works only for payees who signed the agreement's own recipe, and only with a new clause in Money.

### Today: the split cMIP's own answer (split, draft 3, on Dubsar main, TRACED)

- The split is a Statement within the receiving Terms, its `kind` a socket naming the split cMIP (K7), `for` the agreement's root, `under` its Terms, signed by `service` (S2).
- "**S12. Each payout is an invoice of its own.** A payout is paid against an invoice that: is signed by its `payee` (Money rule 7) … *Who signs:* the payee asks to be paid; the service never signs a payee's invoice (rule 7), so a share whose holder signs nothing stays owed (S14)."
- Parts and gathering are the payee's choice (S13); a line stays owed in its holder's name (S14).

### The sketch

| # | Act | Signer | Fields |
|---|---|---|---|
| 1 | T, the receiving Terms | Ana (and the known parties' assents) | `body` [the words, socket: split cMIP, params: the plan]; **`sub_acts` entry 0**: `socket` [payouts-from-split, params: none], `target` Money, Invoice, `opens` **NEW value: a Statement of kind split cMIP, made within T** |
| 2 | R0, the receipt that came in | Svc, for T, under T | as today (S3) |
| 3 | Sp, the split | Svc, for T, under T | as today (S2): `settlement` R0; `content` its lines, in S5's order |
| 4 | P_i, one payout invoice per line i | **none**: carried | `payee` the line's `to`; `amount` the line's due (S13, less any `fee_borne`, S16); `serves` T; `refs` Sp |
| 5 | R_i, a payout's receipt | Svc, for T, under T (payer), or the payee | as today (S15); `answers` P_i's name (NEW mark) |
| 6 | E_i, its end | the payee, as today; or computed, as M1's entry 1 | `closes` P_i's name; `settled by` R_i |

**The name.** One opener, one entry, many acts: `tagged_hash("MOR/sub-act", [id(Sp), 0])` names only one. **NEW:** an index, `tagged_hash("MOR/sub-act", [id(Sp), 0, i])`, i the line's position in Sp's `content` (S5's order).

**The header line shown before signing** (block of P_i, in T's words' header, written before any split exists, so a template):

```
act 2
signer: none: carried by act 1 and each split under party <Svc's position>
kind: Money, Invoice
chain: serves act 1
receiver: to come, by line
amount: to come, by line
opened by: act 1, entry 1, each split by party <Svc's position>, one per line, under <mspec of payouts-from-split>
```

(`receiver` and `amount` `to come`: the notation's "unknowns written `to come`"; "by line" and "one per line" NEW.) What each payee sees, and when: DubWeb's.

**The one signature and what it covers.** Svc's on Sp covers Sp: its lines, its `settlement`. Through Sp's `terms`, T's recipe was signed by Ana and agreed to by every assent to T (5.13.2). So the one signature that opens every P_i is the service's.

### Can P_i be a sub-act under rule 7?

**By rule 7's words: no.** P_i says "pay Lea"; the only signature that opens it is Svc's, and "An invoice signed by anyone else is invalid" (TRACED). S12's own line agrees: "the service never signs a payee's invoice".

**Under the NEW clause of M1** (*the payee signed the recipe*): yes for a payee who signed T (its author, a known party whose assent completes T, or a filler whose assent fills a spot of T, each agreeing to "a socket's parameters", 5.13.2); no for anyone else. In the split cMIP's vectors, **41 lines in 13 splits across 7 fixtures: 13 to the Terms' signer, 25 to another party the Terms name (one of them an agreement's root), 3 to identities no party of the Terms names (role holders, by K5)** (COUNTED: `jq -r '.fixtures[] | (.acts | map({key:.id, value:.}) | from_entries) as $a | .acts[] | select(.type=="statement" and (.kind|tostring|startswith("cmip-split"))) | $a[.terms] as $t | .content.lines[] | if .to==$t.signer then "terms-signer" elif ([.to]|inside($t.parties)) then "named-party" else "no-party" end' reports/dubpay/wave-5/B/vectors-draft-3.json | sort | uniq -c`, on main `da8c6fd`). That the 25 named parties assented to T, and the 3 role holders to T, is INFERRED: the vectors carry no assent acts for them. A payee that is an agreement (G) needs rule 4's `for` G and `under` G's Terms, signed under G's Terms: no signature of G's opens P_i, so **refused**, or at best K3 on a Money act, **unchecked** (F3). A `top` line's `to` that T never names: **refused**.

**What it does to S13 and S14.** A part, and a gathering of several splits into one invoice, are the payee's choices: "A choice … still needs its own signature" (the ledger's Arrived at, the lead's, to check, TRACED). Computed payouts are whole dues, one per line per split; parts and gathering go. A line below `hold_below` would be invoiced too, unless the recipe skips it (INFERRED).

### What a verifier answers

Holding Sp, T and the cMIP: each P_i **shown**, under payouts-from-split. But Sp's own answer under the split cMIP rests on acts held: K3 on a Money act for 70 of the split cMIP's 105 cases, and on some stand-in for 72 (COUNTED: `node tools/dubpay/wave-5/split/check-draft-3.mjs`, rerun on main `da8c6fd`: "Cases resting on a stand-in: 72; by file: … k3-on-money-acts.md 70"). Guard (c) forbids the recipe "the acts held", so the recipe reads Sp's lines as stated and cannot check them. **A split that is not valid, or unchecked, still opens invoices** unless a NEW rule says *a sub-act is answered no better than its opener under the cMIP that reads the opener* (not valid → **not shown**; unchecked → **unchecked**). Notation §5's "the opener does not count" names only invalid, a tip of a fork, and not at the stated where (TRACED to `notation.md`).

### A second hop, tried

- **P_i opening its end**: unsigned (a). **Refused.**
- **P_i carrying `sub_acts`**: not a Money act (closed maps). **Refused.**
- **The workflow** (a receipt landing at the agreement's pointer opens Sp, which opens the P_i): Sp would be a computed Statement: no signature, so it opens nothing (a); and the split cMIP asks Sp "signed by `service`" (S2), and draft 26 counts an act in a signer's name only where "they signed it" (5.6.1, as DubLaw's attempt 2 reads it). **Refused, twice by the bytes.** Its cost: Svc signs each split.
- **G's own Terms opening on P_i** (a payee agreement's recipe triggered by an invoice to it): P_i unsigned (a). **Refused.** Opening on R_i, signed: **allowed**, one hop from R_i.

### The cost, by his measure (per payee, per split)

| | Today (split, draft 3) | Sub-act (payee signed T, NEW clause) |
|---|---|---|
| Acts signed, payee | P_i; E_i | none, if E_i computed (M1's entry 1); else E_i |
| Acts signed, Svc | Sp once; R_i where it brings it | Sp once; R_i |
| Computed | none | P_i; E_i if entry 1 |
| Said twice | the due: in Sp's line and P_i's `amount`, matched by S13 and S14 | nothing |
| Online, push rail | payee before (to sign P_i) and after (to close) | Svc only |
| Online, request rail | payee's node (the rail's request) and the payee to close | payee's node still (the rail's request); not the payee's MOR key |
| Lost | — | parts, gathering, a payee's own timing (S13) |

---

## M4. Case 4: a payee's receipt that also signs the end of the invoice it meets

**In plain words.** The payee brings in the payment and, by the same signature, closes the bill. Today that is two acts signed by the same person at the same moment. As a sub-act, the second act carries no signature of its own. That is the line he drew: "The second act does not inherit the signature, which is the purpose of the sub act".

### The sketch (inside an agreement)

| # | Act | Signer | Fields |
|---|---|---|---|
| 1 | T | Ana | `sub_acts` entry 0: `socket` [end-from-receipt, params: none], `target` Money, Invoice end, `opens` NEW value: **a receipt answering an invoice that serves T or an assent to T, signed by that invoice's signer** |
| 2 | I, an invoice | Ana | `payee` Ana; `amount`; `serves` T or an assent (as today, rule 7) |
| 3 | R, the receipt | Ana (payee, rule 11) | `answers` I; `paid`; `proof`; `amount` |
| 4 | E, the end | **none**: carried by Ana's on R (and on T) | `closes` I; `settled by` R |

E = `tagged_hash("MOR/sub-act", [id(R), 0])`. Header block in X: as M1's E block, `opened by: act 1, entry 1, each receipt answering an invoice under act 1, brought in by that invoice's signer`.

**Sub-act or chaining?** Chaining: R signed, E signed: two signatures, two acts. The sub-act: R signed, E computed and carried. So it is a sub-act **only because E has no signature of its own**; in everything else it is the chain he asked about ("Isn't that just acts chaining?"). Rule 14 is met, under M1's NEW clause, since the invoice's signer (Ana) signed the recipe and the opener.

**Read against rules 11 and 13 to 15** (TRACED): rule 11 lets either payer or payee bring the receipt in, so `opens` must name the bringer, or the payer's receipt closes Ana's invoice (M1's break 3); rule 13: one receipt, one invoice, so one E per R; rule 14: E "closes one invoice, whole", "whatever receipt it names", so a short R brought in by Ana closes I, **not settled**: Ana's signature on R is then her choice to close, and her header block must say so before she signs; rule 15: settled only where R is valid, answers I, and meets its amount.

**Bare Money, outside any agreement.** I serves nothing (`text` instead): no Terms carry the recipe. With carriers "Agreements acts only" (notation §1), there is no sub-act here; only the chain. Putting the recipe on I or R would make it "not a Money act" (closed maps, TRACED), unless Money gains a carrier field (and then guard (b) carries one hop, not closed maps: notation §1).

### What it saves, by his measure

| | Chain (today) | Sub-act |
|---|---|---|
| Acts signed, Ana | R, E | R |
| Computed | none | E |
| Said twice | nothing | nothing |
| Online | Ana, once (both signed at once) | Ana, once |
| Push and request rails | alike | alike |

One signature, by the same signer, at the same moment: little. **Its worth is in M1**, where the receipt is the payer's and the payee is not online: there the recipe's signer (Ana, in T) and the opener's signer (Ben) differ, and the sub-act removes a whole act of the payee's, at a later moment.

### A second hop, tried

- **E opening another act**: unsigned (a). **Refused.**
- **I as the opener of E** (the invoice closing itself on a receipt): I is signed, so it may open; but what decides E is R, which comes later and is not named by I. Under (c) the cMIP reads only I and what I and T name, so it cannot see R. **No E can be computed**: not a hop refused, a recipe that cannot run (INFERRED).

---

## M7. Case 7's Money instance: shown 10 to Ana, computed otherwise

*DubLaw writes case 7's Agreements side (`cases/7-shown-not-signed.md`, at `eb3bdfd`, read for reference). This is the Money side.*

**In plain words.** Ben's screen showed "pay Ana 10". The recipe computes 12, or computes Carol. The signature binds the recipe, not the screen. Money then judges Ben's payment against the computed bill, and Ben can lose.

### The acts

As M1, with one change: X's block for S shows `receiver: <Ana's mid>`, `amount: 10`; T's entry 0 names a cMIP, or parameters, that compute (a) `amount` 12, or (b) `payee` Carol.

### What the one signature binds, by the bytes alone

Ben's signature on A binds T's bytes (the recipe) and, through T's `body`, X's header (DubLaw's case 7, TRACED there). Nothing binds the one to the other: "The header is the client's, never the verifier's" (header draft 2, TRACED). **The verifier computes S: what was computed binds.** Then Money:

- **(a) amount 12, Ben pays 10:** R moved 10 < 12: S **not settled** (rule 15, TRACED). Ben paid; the invoice stands unpaid. Whether Ben owes anything is not Money's: "An invoice alone binds nobody" (rule 8, TRACED); it is the agreement's. Shown 12, computed 10: Ben pays 12, S settled; "What a receipt moved beyond its invoice's amount answers nothing" (rule 15).
- **(b) payee Carol, who signed neither T nor A:** S is **invalid** under rule 7, read with M1's NEW clause (Carol signed no recipe). **Refused by the bytes.** Carol a co-author of T: S passes rule 7; Ben's wallet, paying by the header, pays Ana's pointer; R's `paid` names Ana's pointer, which is not "the payee's own" (rule 5, TRACED): **R counts for nothing**, whatever its proof shows.

### What could bind it, Money's side

1. **The client computes S before Ben signs** (DubLaw's way 2): client conformance, not bytes. Header matching then shows A6 or M1 `not matching` (header draft 2, "Client conformance: matching", TRACED).
2. **Rule 7 with the NEW clause** binds the payee to a recipe signer: (b) refused for strangers by the bytes; not for co-authors.
3. **The amount checked against T's `amount`** ("held once", 5.9.2): as a check by the recipe's cMIP (the open-offer report's a′, a cMIP's), it binds only an honest cMIP; as a Money rule ("a computed invoice serving an assent asks the amount of the Terms it is made under"), it would bind by the bytes, and forbid every recipe that computes another price (a discount, a price per unit, 5.9.2's "Anything more"). Not proposed (INFERRED).
4. **The request rail gives a second look:** Ana's node's Q carries the amount and the commitment over S's name; Ben's wallet sees 12 before paying. On a push rail, nothing (INFERRED).

### A second hop, tried

None new: the case is about what binds, not hops. A recipe whose output names a second recipe's output (S naming another sub-act) is a naming, not an opening (DubLaw's attempt 3).

---

*Nothing was signed, posted or paid; no rail was run; no core text and no other Dub's file was changed.*
