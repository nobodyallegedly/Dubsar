# Money's side of each candidate: what it costs, rail by rail

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on Agreements draft 26, a draft, not a frozen core. Nothing here is built on Money's form, which is being redrafted; Money's statements appear only in the ground note's labels, marked (M), "Money's, to check with the redraft". **Every candidate here is a sketch, never a cMIP** (`candidates.md`).

*DubPay, session I2, 30 November 2026. Author: Nobody, allegedly. A proposal, DubPay's. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"*

**Marks.** TRACED: to a rule, a field or a source, cited. INFERRED: DubPay's reading. "Awaits I1": a claim about the round that needs DubPay's I1 count, which is not pushed (no branch `claude/dubpay-oo-i1-patterns` on Dubsar at the time of writing).

**The split** (Dubsar PRs 8 and 9, settled): what a rail's proof costs the payer's privacy is DubPay's, here; what a client shows the taker, and principle 10 there ("the person who paid is never shown"), is DubWeb's. Who may sign for the agreement, and what an assent binds, is DubLaw's.

**The rails' words** (the order's): a *push rail* is one where the payee must make each request (Lightning's BOLT 11); a *pull rail* is one where the payer can pay from a standing instruction (an on-chain address per payer, a Cashu payment request).

---

## The rails, read at source

| Rail | Source, exact version | What it settles for this question |
|---|---|---|
| BOLT 11 | `lightning/bolts` at `19146282`, `11-payment-encoding.md` | The invoice is signed by the payee's node (`signature`, `n`); `p` is the payment hash, "Preimage of this provides proof of payment"; `d` or `h` commits to the purpose (`h`: "256-bit description of purpose of payment (SHA256)"); `x` expiry, default one hour. TRACED. |
| BOLT 12 | same commit, `12-offer-encoding.md` | Of BOLT 11: "Invoices must be given per user and are actively dangerous if two payment attempts are made for the same user". The flow: "A merchant publishes an *offer* … Every user requests a unique *invoice* … The merchant replies with the *invoice*". The offer carries no signature ("A signature is unnecessary"); the invoice request "MUST copy all fields from the offer", the invoice "MUST copy all non-signature fields from the invoice request". The request's payer key is "a transient public key". Of BOLT 11's proof: it "can only demonstrate that an invoice was paid … not who paid it"; BOLT 12's *payer proof* lets the requester prove it paid, revealing invoice fields selectively. Offers may be reached by blinded paths. TRACED. |
| LNURL-pay | `lnurl/luds` at `913c49e5`, `06.md`, `18.md`, `21.md` | LUD-06: a static link returns `callback`, `minSendable`, `maxSendable`, `metadata`; the wallet calls back with an amount and gets a BOLT 11 invoice; it "Verifies that amount in provided invoice equals the amount previously specified by user". At this commit LUD-06 asks nothing that binds the invoice to `metadata` (no description hash in its text). LUD-18: the service may ask for `payerData` (name, pubkey, identifier, email, auth). LUD-21: `verify`, a URL at the service that answers `settled` with the preimage. TRACED. |
| On-chain, per payer, from one key | `bitcoin/bips` at `9f3d3bc6`, `bip-0032.mediawiki`, `bip-0044.mediawiki` | `CKDpub` derives non-hardened child public keys from an extended public key; "knowing an extended public key allows reconstruction of all descendant non-hardened public keys"; sharing account public keys lets an auditor "see all transactions from and to the wallet". BIP 44: an address gap limit of 20. TRACED. |
| Silent payments | same commit, `bip-0352.mediawiki` | "No sender-receiver interaction required"; "Each silent payment goes to a unique address"; the cost: wallets must "scan the blockchain in order to detect payments"; labels are for the receiver "to determine the source of an incoming payment", computed with the receiver's scan key, and "each published … pair is owned by the same entity". No text on proving a payment to a third party. TRACED. |
| Cashu payment requests | `cashubtc/nuts` at `8f83a974`, `18.md` | Fields `i` (payment id), `a`, `u`, `s` ("Whether the payment request is for single use"), `m`, `d`, `t`, `nut10` (a locking condition, "so that they can receive payments offline"); no signature field; the payload carries `id`, `memo`, `mint`, `unit`, `proofs`. The flow ends "Receiver receives the token and finalises the transaction". TRACED. NUT-10, NUT-11 (locks) and NUT-07 (whether a token is spent) were not read at source: **unchecked**. |

---

## What each rail's proof costs the payer's privacy (common to every candidate)

The ground note's reading (the MOR lead's, to check): a receipt carries what proves the money arrived, as the rail Module defines it, "and nothing more of the payer"; where a rail's proof cannot be checked without what identifies the payer, "that is the rail's stated cost" (TRACED). The rows below are that stated cost, rail by rail. The taker's assent is a signed act in every candidate, so the taker's MOR identity is in it whatever the rail (5.10.2, TRACED); what the rail adds is the link from that identity to money.

| Rail | What the proof shows a third party | What it costs the payer |
|---|---|---|
| BOLT 11 | the payee-signed invoice and the preimage: that the invoice was paid, not by whom (BOLT 12's text, TRACED) | nothing of the payer's coins or node; but whoever holds the preimage can claim to have paid, so a receipt that relies on the preimage alone does not tie the payment to *this* taker unless a MOR act of the taker's names the invoice (INFERRED) |
| BOLT 12 | the payer proof: the invoice's signature, the preimage, the requester's transient key, chosen fields | the transient key is unlinkable across payments by design (TRACED); fields not revealed stay hidden (TRACED). The lowest cost of the rails read (INFERRED) |
| LNURL-pay | the BOLT 11 invoice and preimage, as BOLT 11; LUD-21's `settled` is the service's word, not bytes | the service learns the request; with LUD-18 it may ask for name, key or email (TRACED). A cost to the payer outside MOR, at the service's discretion (INFERRED) |
| On-chain, per-payer address | the transaction, its inputs and outputs | the payer's coins: inputs show where the money came from (the ground note, TRACED). If the payee's extended public key is in T, anyone can derive every address and see every payment to the offer (BIP 32, TRACED; applied here, INFERRED) |
| Silent payments | the transaction; that the output pays the published address needs the shared secret, which BIP 352 does not define how to reveal | outsiders cannot link the output to the address (TRACED); proving it to a third party reveals at least what the shared secret depends on, the payer's inputs (INFERRED; unchecked at source) |
| Cashu NUT-18 | the tokens; whether they were redeemed is the mint's answer (NUT-07, unchecked) | the mint does not see who paid by design (Cashu's blind signatures: unchecked, not read at source); the proof is a bearer token, so once shown to a third party it can be spent by them until redeemed (INFERRED) |

---

## Candidate 1: the agreement as a party

| Question | Answer |
|---|---|
| **Who must be online, and when** | The power holder, before every payment, to sign the invoice (M) for that taker (TRACED: the invoice is act 3, before the assent names it). On a push rail the same holder must also make the rail's request. Made ahead in batches, the holder is spared but the invoice names no taker (DubLaw, TRACED there; the round's batches, awaits I1). |
| **Who signs what** | Seller: T, once. Holder: one invoice (M) per taker, and its invoice end (M). Taker: the assent. Receipt (M): the receiver, or the taker with the proof (Money's, to check). |
| **What a taker can check before paying, from bytes** | T, by its act id; the invoice's signer, and that the power's K3 cMIP answers valid for them (5.1.2, TRACED; without the cMIP, unchecked); the invoice's `for` and `under` naming T (5.1.2, TRACED); that the invoice's `amount` NEW equals T's `amount` (the client's match, since 5.9.2's "the payment matches the Terms" points at a Money rule the ground note says does not exist, TRACED); that the holder's line is not forked (5.7.2, 5.12.3, TRACED). Not checkable: that this invoice was made for this taker and no other (INFERRED). |
| **Push rail** | Fits the rail's shape: the holder is the payee's node or speaks for it, and can put the BOLT 11 invoice in `rail_request` NEW, and the MOR invoice's act id in BOLT 11's `h`, a knot each way (INFERRED). Breaks on scale: one holder line, two invoices at once is a fork that stops both, with every assent naming one (5.7.2, 5.12.3; DubLaw, TRACED). **LNURL-pay** is exactly "a service given that power", but at this commit its BOLT 11 is not bound to the offer's `metadata`, so only the MOR invoice binds them (TRACED, INFERRED). **BOLT 12** mends the online-human problem (the node answers each request on its own) and binds each invoice to the offer's bytes (TRACED), at the cost of a node always online, which Lightning asks of any payee anyway (INFERRED). |
| **Pull rail** | Breaks the rail's gift: the payer could pay a standing instruction, yet the holder must still sign a MOR invoice per taker before payment (INFERRED). A per-payer on-chain address must be handed out (interaction, BIP 352's motivation, TRACED); a Cashu request with `s` single-use is the same per-taker issuance (TRACED). Mended only by leaving candidate 1 for 3 or 5. |
| **What a third party can verify afterwards** | The chain receipt → invoice → T, and the assent → invoice, all knots (5.13.1, TRACED); the holder's power (K3); the rail's proof (the Module's). Not: which taker a batch invoice was for, where two relied on it (INFERRED). |
| **What the rail's proof costs the payer** | As the common table; candidate 1 adds one thing: an invoice made "for one taker" must name the taker or their request to be theirs, which puts the taker's identity in the seller's act as well as in their own assent (INFERRED; what the client shows is DubWeb's). |

---

## Candidate 2: the taker's assent is the invoice

| Question | Answer |
|---|---|
| **Who must be online, and when** | On a pull rail, no one but the taker. On a push rail, the payee, to make the rail request, which no MOR act carries (INFERRED). |
| **Who signs what** | Seller: T. Taker: an invoice (M) to themselves as payer, an assent, and the invoice end (M) (INFERRED). Receipt (M): as in 1. Whether a payer may sign an invoice (M): Money's, to check (DubLaw, TRACED there). |
| **What a taker can check before paying** | T and its `amount`; their own invoice, which they wrote. Nothing signed by the seller for this payment exists to check (TRACED from the table in `candidates.md`). |
| **Push rail** | Breaks: the taker cannot make a BOLT 11 invoice for the payee (only the payee's node signs one, BOLT 11 `signature`, TRACED). The taker's invoice and the payee's rail invoice are two "pay this" for one payment, the amount three times (T, the taker's invoice, the rail's) (INFERRED). BOLT 12's invoice request is the payer's own signed ask (TRACED), the nearest rail form of candidate 2, but it is the rail's act, not MOR's. LNURL-pay does not mend it. |
| **Pull rail** | Works without the seller: the taker pays a standing destination (silent payments; a Cashu request with `s` false). But with one standing destination, payments are told apart only by what the taker says (Cashu's `memo` or `id`, free text; TRACED as fields, INFERRED as to their weight). |
| **What a third party can verify afterwards** | That the taker said "pay this", agreed, and that a receipt answers the taker's invoice. Not that the seller asked for this payment: the seller signed nothing after T (INFERRED). |
| **What the rail's proof costs the payer** | As the common table; the taker signs one more act (the invoice), which carries the amount next to their identity (INFERRED). |

---

## Candidate 3: the Terms declare the invoice

| Question | Answer |
|---|---|
| **Who must be online, and when** | Before payment, no one but the taker (TRACED: T is signed once; the assent is the taker's). After payment, whoever signs the invoice end (M), if one is needed per instance: open (see `candidates.md`, "Who signs the invoice end"). On a push rail, the payee's node, as for any Lightning payment (INFERRED). |
| **Who signs what** | Seller: T, once (and, in 3b, one open invoice (M)). Taker: the assent. Receipt (M): receiver or taker. Invoice end (M): seller, service, or none. |
| **What a taker can check before paying** | T and its price, signed once by the seller; the payee pointer and rail Module T names in `relies_on` (5.2.1, TRACED); that the assent agrees to those bytes and nothing later (5.10.6, TRACED). On a push rail, that the rail's request is signed by a key the pointer declares: checkable only if the pointer declares the node key (Money's, to check). |
| **Push rail** | Breaks in one place: the rail request per taker is made by the payee's node, outside MOR, and no MOR act ties it to the taker's assent (INFERRED). The tie can ride on the rail: the node puts the assent's act id in BOLT 11's `h` (INFERRED). **BOLT 12** fits candidate 3 almost exactly: T names a standing offer, each taker's wallet requests its own invoice, and the invoice copies the offer's fields, so a third party can check the invoice came from that offer (TRACED as to the rail; the fit, INFERRED). **LNURL-pay** fits less: the binding of its BOLT 11 to the offer is the service's word (TRACED). |
| **Pull rail** | Works with the seller offline, but cannot tell two takers' equal payments to one standing destination apart, except by what the taker adds (INFERRED). A per-payer address needs interaction or a shared extended public key, which exposes every payment to the offer (BIP 32, TRACED). Mended by candidate 5. |
| **What a third party can verify afterwards** | The chain receipt → assent → T (3-i), or receipt → T plus `instance` NEW (3-ii); the rail's proof; that the amount meets T's. With neither shape, a receipt naming T could be any taker's (INFERRED). |
| **What the rail's proof costs the payer** | As the common table, and no more: the seller signs nothing that names the taker (TRACED from the acts). |

---

## Candidate 4: the Terms are the invoice; the agreement answers the assent (DubLaw's)

| Question | Answer |
|---|---|
| **Who must be online, and when** | On a push rail, the service, after each assent and before payment, to sign the request (TRACED from the acts). On a pull rail, no one: candidate 4 is candidate 3 there. |
| **Who signs what** | Seller: T. Taker: the assent. Service: one request Statement per taker, under a power of T. Receipt (M), invoice end (M): as in 3. |
| **What a taker can check before paying** | All of candidate 3, and: that the request is signed under T's power (K3, 5.6.1(b), TRACED; unchecked without the cMIP) and names their own assent (`relies_on`); so the rail request inside it is bound to them (INFERRED). |
| **Push rail** | Mends candidate 3's gap: the service's act binds the BOLT 11 invoice to the assent, in bytes (INFERRED). A fork in the service's line stops requests, never assents (DubLaw, TRACED there). With **LNURL-pay** it supplies what LUD-06 lacks at this commit, the binding of the invoice to the offer (INFERRED). With **BOLT 12** the request act adds little: the rail's own invoice is already bound to the offer and to the requester's key (TRACED), so candidate 4 there collapses into 3 (INFERRED). |
| **Pull rail** | No request act is needed (DubLaw: "only where a rail needs a payee-issued request", TRACED there). |
| **What a third party can verify afterwards** | Receipt → assent → T; request → assent; the rail request inside the request; the power. The strongest chain of the five on a push rail (INFERRED). |
| **What the rail's proof costs the payer** | As the common table; the service's request names the assent, which the taker had already made public (INFERRED). |

---

## Candidate 5: the request derived from the assent (DubPay I2's, new; not yet tested by DubLaw or DubWeb)

| Question | Answer |
|---|---|
| **Who must be online, and when** | On a pull rail, no one but the taker at payment; the payee later, to find payments by deriving from the assents held at the keeper (INFERRED; BIP 352's "scan" cost, TRACED, is the rail's version of it). On a push rail, candidate 5 does not apply: Lightning's payee must be online and make the request (BOLT 11, TRACED); it falls back to 4. |
| **Who signs what** | Seller: T, once. Taker: the assent. Receipt (M): the taker with the proof, or the receiver. Invoice end (M): as in 3. Nobody signs per taker before payment (TRACED from the acts). |
| **What a taker can check before paying** | All of candidate 3, and the destination itself: the Module's rule, applied to T's standing key and the assent's act id, gives the one place to pay, and the taker computes it from bytes alone (INFERRED). |
| **Push rail** | Breaks: not applicable to BOLT 11 (the payment hash is the payee's secret, TRACED). BOLT 12 already does the derivation's work inside the rail, by a request the node answers (TRACED); LNURL-pay does not. |
| **Pull rail** | **On-chain, BIP 32**: the index derived from the assent's act id gives a per-taker address the payee need not hand out; but the extended key is then public in T, so every payment to the offer is visible to anyone (BIP 32, TRACED), and a 31-bit index can collide between takers (INFERRED); the gap limit of BIP 44 does not bind, since the payee derives from assents held, not by counting (INFERRED). **Silent payments**: a unique output without interaction (TRACED), but its tweak comes from the payer's inputs, not the assent, and labels need the receiver's scan key (TRACED), so the taker cannot derive a per-assent label; the tie to the assent then rests on the receipt naming both (INFERRED). **Cashu**: a lock key derived from the payee's key and the assent's act id, in `nut10`, would let the payee receive offline and bind the tokens to the instance (INFERRED; NUT-10 and NUT-11 unchecked). |
| **What a third party can verify afterwards** | That the payment went to the destination derived from this assent under T's rule, by recomputing it: no one's word needed (INFERRED); where the rail is BIP 32, also that it was not another taker's address. |
| **What the rail's proof costs the payer** | On BIP 32, the highest of the five: the assent is public and the address follows from it, so anyone links the taker's MOR identity to their coins (INFERRED). On Cashu, low, if the lock derivation holds (unchecked). So candidate 5 is a choice per rail, stated in the Module, never a default (INFERRED). |

---

## The headlines

1. Before payment, candidates 3, 4 (on pull rails) and 5 ask nothing of the seller; 1 asks a signed act per taker on every rail; 2 asks nothing of the seller but leaves the seller's ask unsigned. TRACED from the acts.
2. On a push rail, someone on the payee's side is online per taker in every candidate, because the rail asks it (BOLT 11, TRACED). The question is only whether that someone also signs a MOR act: in 1 and 4 yes, in 3 no (and the tie to the taker is then the rail's, by `h`, INFERRED).
3. BOLT 12 already solved, inside Lightning, the shape candidate 3 needs: a standing offer, a per-payer invoice bound to the offer's bytes, a payer proof that hides the payer (TRACED).
4. After payment, every candidate meets the same open point: an invoice end (M) for an instance, and who signs it. That point is Money's, not Agreements' (INFERRED; `report.md`).
5. Whatever the candidate, the rail decides most of what the payer's privacy pays; the candidate decides only whether the seller's acts name the taker too (1 can; 3, 4, 5 do not). INFERRED.
