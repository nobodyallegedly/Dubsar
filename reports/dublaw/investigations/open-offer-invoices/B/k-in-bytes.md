# K in bytes: DubPay I2b's ingredient against Agreements draft 26

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on Agreements draft 26, a draft, not a frozen core. Every change below is **a proposal, DubLaw's, never a text of the core**; every block a sketch, never a cMIP. Money's acts: invoice, receipt, invoice end, "Money's, to check with the redraft".

*DubLaw, session B, 30 November 2026. Author: Nobody, allegedly. Read: draft 26 at MOR `6b058a9a` (SHA-256 `58ad8a2f…8eff3`, checked), encoding 3; MOR main `8fc5342a` (principles, what stands now, the ground note, MICS v37's admission test); DubPay I2b `f63b925a`, I2 `bce92cb`; DubLaw A `8f9deca7`, its notes `7118a2a`. TRACED: to a rule; INFERRED: DubLaw's. Rails, who is online for a payment, and what a taker is shown are DubPay's and DubWeb's. Point 5 is `side-by-side.md`.*

## 1. K, rule by rule

| Rule as it stands | Smallest change (proposal) | What it does to rules that read it |
|---|---|---|
| **§4.2 `powers`**: "The sort is a kind of Statement … or a K7 fingerprint" | The sort may also be an act type of another layer: its specification's Text act id, and the type. NEW | **§4.1** makes "a power's sort that is neither one of its words nor a fingerprint" not an Agreements act: it must name the pair as a kind. **Encoding 3, E14** (`sort: 0 / 1 / 2 / 3 / 4 / hash`) needs a pair form, never a bare hash: "A verifier cannot tell two kinds of fingerprint apart by their bytes" (E5). TRACED |
| **§3.2 Power**: "a Statement of a given kind" | "an act of a given kind or type" | Definition only; §3.1 **Signature of an agreement** already says "an act". TRACED |
| **§4's opening** (and §3.6): an act that "lacks a field marked required … is not an Agreements act … never reaches the grammar rules" | One sentence: an act of another layer, of a type a power names, is read under 5.1.2 and §5.6 for its `for` and `under` only | Without it a Money invoice (no `terms`, `kind`, `previous`) gets no answer, and K does nothing. I2b did not name this. TRACED |
| **5.1.2**: "a power for acts of that kind" | "of that kind, or of that type" | Its fallback, x signing "by every one of its signers", matches one signing on Statement fields (E24). Smallest: another layer's act is x's **only under a power**. INFERRED |
| **5.6.1(b)**: "a power for acts of this kind" | "or of this type" | Nothing else. The act counts in the known parties' names, through Terms complete and not ended; T with seller and role is complete on publishing (5.4.1). TRACED |
| **§6, K3**: "of the kind this power's sort names"; Accepts "(a Statement of that kind)" | "kind or type"; "(… or an act of that type)"; and, as K2 has it, "it may ask whether an assent in a given name counts" | Without the last clause a K3 cMIP cannot refuse an invoice serving a forked or cancelled assent but by recomputing the grammar (§6). INFERRED |
| **5.8.2**: the keeper's where "is for the agreement's own acts: the Terms act and the Statements" | One sentence: an act made for x under a power counts where it is at x's stated where | Without it, an invoice for x counts wherever held. INFERRED; open |

**Unchanged, and why.** 5.6.3 reads `for` and `under` by name; on Money's act they are the MICS's common fields, the ground note's plan, not yet written. 5.12.3's "built on a tip" lists `terms`, `under`, `relies_on`: Money's `serves` NEW is not among them, so an invoice serving a stopped assent is not stopped (K3's clause does it). 5.13.1 to 5.13.4 already read knots "whatever layer either act belongs to". 5.6.4, 5.7, 5.9, 5.10, 5.14: below. TRACED.

**Admission test** ("Something belongs in the core only if it is part of the shared language every act is written in, or a guarantee no module may be able to break"): K passes on the **second half**. §6 keeps beneath every cMIP "who signed (§5.1, §5.4, §5.6, §5.7)"; no cMIP can make another layer's act count in x's name where 5.1.2 says no. The common fields pass on the first half, already planned. INFERRED.

## 2. K-line

Draft 26 as written already answers **in no line**: an agreement's acts are "one Terms act, and every Statement made within it … and no others are" (§3.1), and 5.7.1 binds "Every act within an agreement", forbidding `previous` to name "a payment; any record that is no Terms act and no Statement". TRACED.

**In a line** needs §3.1 widened, 5.7.1's list narrowed, and a `previous` NEW on Money's invoice, a third common field. Then a holder signing for many takers at once (a service, or the node) names one `previous` twice: a fork (5.7.2). Both tips stop, and every later act of that holder's line in T with them (5.12.3: "no act that follows a tip in the line"): every later taker's invoice and end, until a resolve (5.12.4, 5.12.5). Assents stand: the knot runs from the invoice. Receipts stand (Money's field is not in 5.12.3's list), but the invoice they answer does not count. A taker signing their own invoice forks only their own line. The gain: with the seller as holder, the seller's ending follows every invoice in the line, and 5.6.4 answers "counts". The line catches parallelism, not duplication: two invoices for one assent fork only if they name the same `previous`. INFERRED.

**In no line** nothing changes. An act made for x is ordered by its knots: invoice → assent (`serves`), receipt → invoice, end → invoice, receipt (5.13.3). Two invoices serving one assent have two act ids, each its own K3 check, both shown naming one assent: a verifier alone tells them apart and checks both; no grammar fork (5.12.2 sees three kinds). The cost is 5.6.4 (§6). INFERRED.

**DubLaw's lean: in no line**, with I2b, on §3.1 and 5.7.1 as they stand, and "Whatever the verifier can do alone is always best".

## 3. Who may hold the power

5.6.1(b) and 5.6.3 say who **gives** a power: "given by their known parties, and counts only in their names". Who **holds** it is the K3 cMIP's answer ("says who may sign it", 5.12.5); draft 26 asks no holder to be a party. TRACED.

So C-(i+ii) needs nothing beyond K. The K3 parameters name two holders: (A) the signer of the assent the invoice's `serves` names, its `terms` T; (B) the payee's node, by identifier. The holder is the assent's signer, **never "the holder of a filling"**: where K5 fills on assent and receipt, the receipt follows the invoice, and the rule would wait for itself. INFERRED.

Nothing breaks. The invoice's `for` is T's root: it counts in x's name, so the seller's, never the taker's (5.6.3). 5.10.6's "no power the Terms carry is used for its holder" speaks of acts made in the filling holder's name; this is not one, and changes nothing the filling has (5.10.7). Holding a power names no one in `parties`: the taker stays unknown (§3.2). TRACED. But what the taker signs for x counts in the seller's name: the price check of §4 is needed where the holder is the payer. INFERRED.

## 4. a′, a K3 cMIP's parameters and rule (SKETCH, never a cMIP)

```
power in T    (sort: <Money's invoice type> NEW, socket: <K3 invoice for T>)
parameters    holders: [ served-assent signer | node: <identifier> ]
rule          valid where, among the acts held:
              1. the act is of the sort's type, its `for` T's root, its `under` T
              2. its signer signed the assent its `serves` NEW names, an assent to T
                 that counts (K3's asked clause); or is the node
              3. its amount NEW equals T's `amount`: same value, same unit by Text act id
```

It reads T's `amount` (Agreements', in Money's form, 5.9.2) and the invoice's amount, `serves` and signer (Money's, to check). A K3 cMIP may read another layer's fields: every cMIP is given "the acts held" (§6); "a verifier reads the fields of every layer of the core" (5.13.1); a K5 filling on payment already reads Money's receipt (5.9.1). The reading runs upward, which "Money reads nothing above it" leaves open, and it is where "the match is Agreements' to state, in Money's form" (the ground note) is stated. TRACED; INFERRED. A line "no other invoice serves the same assent" would, once both are held, pass neither: a fork no rule resolves. Left out. INFERRED.

## 6. What breaks

- **The holder's power ends with the agreement.** An invoice made after the ending does not count (5.6.4). In no line, a taker's or node's invoice is ordered against the seller's ending only by knots or a clock: once T ends, every invoice nothing orders is "not shown" as counting, and an end made for x after it does not count. Open invoices can then be ended only by "the invoice's signer" (the ground note), if Money reads that as the bytes' signer (Money's, to check). Fillings stand (5.10.6). In cMIPs: T states a clock and acts are anchored (5.8.5), or K4 ends only after K5 stops taking new identities and a period passes. INFERRED.
- **A taker's fork.** Two assents naming no `previous` both stop, the filling with them (5.7.2, 5.12.3); an invoice serving one still counts in x's name unless K3 asks. INFERRED.
- **Two invoices for one assent.** No fork; each settled or not, ended whole; the unpaid one ended without a transaction under T's second power (Money's, to check). INFERRED.
- **An invoice made for an ended agreement** counts for nothing (5.6.4); its payer holds no filling, a late assent counting for nothing (5.5.3); an open invoice holds no dissolution, only a filling does (5.5.3). TRACED.
- **A power given by a party who later leaves.** A known party leaves only by the ending (5.5.1, 5.5.2(e)); "No succession of a party" (what stands now); a counter signature cancels before completion only (5.4.5). The power lasts while T is complete and not ended: the first bullet. TRACED.
- **I2b's 5.13.4 finding.** Confirmed for T: no act carries the fingerprint of one not yet made (§3.1, 5.13.4), so a standing invoice S cannot be made for T, nor ended under T's powers. Corrected: "only its seller" is "only its signer, or, with K, an earlier agreement it was made for" (as the seller's own payee agreement, the ground note's item 7), under that agreement's power. Each end still "closes one invoice, whole": points to's per-taker closing cost stands. TRACED; INFERRED.
