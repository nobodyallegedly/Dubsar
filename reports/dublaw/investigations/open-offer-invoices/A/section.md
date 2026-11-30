# DubLaw's section: the candidates against Agreements draft 26

*DubLaw, session A, 30 November 2026. Author: Nobody, allegedly. A proposal, DubLaw's; it decides nothing. Ground: MOR's draft 26 at `6b058a9a` (SHA-256 checked), its encoding 3 and companion; MOR main at `94dd2f2d`. Built on a draft, not a frozen core. "This version of agreements is not to be used bare. Big warning needs to be placed on it." What invoices, receipts and invoice ends carry: Money's, to check with the redraft. TRACED: to a rule; INFERRED: DubLaw's.*

## The answer

Draft 26 supports candidate 3 as written, with nothing added, and DubLaw offers a fourth built on it, for DubPay and DubWeb to test too: **the Terms are the invoice; the agreement answers the assent.** An open offer's Terms already are a "pay this" signed once by the seller (`amount`, 5.9.2; §4.3); K5 makes one filling per taker (5.10.2), the instance; the assent agrees to the Terms' bytes, price included. Where a rail needs the payee to issue each request, an act made for the agreement answers the taker's assent and names it. Candidate 1 is supported only as a Statement made within the offer, which puts every invoice in one signer's line, where one fork stops takers' assents that named an invoice (5.7.2, 5.12.3). As a Money act signed for the agreement (the ground note's answer 6), it lacks one ingredient: draft 26's powers judge Statements only. Candidate 2 cannot be one act (an assent's `content` is empty, §4.3) and as two holds the amount twice (5.9.2). The core misses nothing for 3 or the fourth; it is K5's and K1's. TRACED, the reading INFERRED; a proposal.

## Candidate 1: the agreement as a party

1. **Who signs.** The seller, or a service, under an entry of `powers` in the offer's Terms T whose sort is a K7 kind (an invoice made for the agreement), its K3 cMIP saying who may sign. The act carries `for` = T's root, `under` = T, which 5.1.2 allows ("its `under` MUST name Terms of that agreement"); T is complete by default on publishing when the role is its only other party, since a role is not counted (5.4.1). It counts in the agreement's name, never its signer's (5.6.3); only known parties give powers (5.6.1(b)). TRACED.
2. **The filling.** Beside it. The filling has exactly what T gives (5.10.7); an invoice follows T, and "nothing that follows reaches a filling" (5.10.6): it may repeat T's price, never change it. TRACED.
3. **The assent.** Agrees to T's bytes only (§4.3; 5.2.3). Named in `relies_on`, the invoice is relied on (5.13.2): shown, not agreed to. TRACED.
4. **Binds nobody alone.** Met: the invoice counts in the agreement's name and adds nothing T did not say. TRACED.
5. **Where it breaks.** *Open spot:* an invoice made before a taker is known names no one; two takers can rely on one (INFERRED; the round's batches look so, used is not checked, DubPay's to count). *Many at once:* every invoice stands in its signer's one line in T (5.7.1); two in parallel naming the same `previous` are a fork (5.7.2); both tips stop, with every taker's assent that names one (5.12.3, §3.3 **Built on a tip**), until resolved; 5.12.6 then keeps them, disputed. A known party's fork stops unknown parties' assents, against the spirit of 5.10.6 (INFERRED; a finding, `report.md`). A `resolves` power to a second signer lets it be resolved without the service (5.12.5). *Taker's fork:* theirs; the invoice is untouched. *Ended:* an invoice made after the ending does not count (5.6.4); one made before stays payable while no new filling counts (5.5.3): paid for nothing (INFERRED). An open invoice to an open spot holds no dissolution: only a filling does (5.5.3). *Holder gone:* no new invoices; a second power covers it (§4.2); rails, DubPay's. *Receipt with no invoice:* if it names T (5.13.2), K5 may still fill on it.
6. **What the core would add.** As a Statement: nothing; K7, K3, K5 cMIPs. As a Money act: the ingredient below. Proposal.

## Candidate 2: the taker's assent is the invoice

1. **Who signs.** The taker alone, in their own name (5.6.1(a)); no power. TRACED.
2. **The filling.** One act is impossible: an assent is kind `assent` with `content` empty (§4.3; encoding 3, E20, rejects content there), and an invoice is Money's act. A K7 kind in place of the assent loses the protection, which rests on "the assent its proof holds" (5.4.3, 5.10.6) (INFERRED). As two acts (the assent, and an invoice the taker signs, knotted by `relies_on` or `settlement`), the invoice can sit in the proof; the filling still has only T. Whether the one who pays may sign an invoice: Money's, to check with the redraft.
3. **The assent.** T's bytes; the invoice is the taker's own word, shown. TRACED.
4. **Binds nobody alone.** Met trivially: what binds is the assent (5.4.3); the seller never signed the invoice (5.6.1). TRACED.
5. **Where it breaks.** The amount is held twice, in T's `amount` and the invoice: 5.9.2, "It is held once". A different amount is a mismatch, the client's (DubWeb's). Many takers: no shared line. Taker's fork: both their acts stop (5.12.3). Ended: a later assent counts for nothing (5.5.3). TRACED.
6. **What the core would add.** Nothing on the Agreements side.

## Candidate 3: the Terms declare the invoice

1. **Who signs.** The seller once (T, with `amount` and the role); each taker an assent. No power, no act for the agreement. Anything the declaration needs beyond the price (the payee pointer, answer 6; a rail) is named by fingerprint in `relies_on`, and so is part of T (5.2.1, 5.2.3). `amount` has no key yet (encoding 3, open item 21). TRACED.
2. **The filling.** The instance is the filling: T, the role's position, the proof (5.10.2, K5). The invoice is inside what it gives (5.10.7). TRACED.
3. **The assent.** T's bytes, `amount` and every fingerprint named: the invoice is agreed to, here alone. TRACED.
4. **Binds nobody alone.** Met: the declaration binds no one until a taker assents (5.4.3). TRACED.
5. **Where it breaks.** *Many:* each taker in a line of their own (5.7.1): no fork from numbers. *Taker's fork:* two assents naming none are a fork; their filling stops until they resolve it themselves (5.7.2, 5.12.4); a second purchase chains on `previous`, or is K5's. *Ended:* an assent after it counts for nothing (5.5.3); whoever paid then holds no filling, and their contest does not count (5.14.1): a stated cost. *Dissolution:* if K5 fills on the assent alone, an unpaid filling may hold T undissolved as long as K1 says it applies (5.5.3); K1 bounds it on T's clock, or K5 fills only on assent and receipt (INFERRED). *Holder:* none needed here. *Receipt with no assent:* no filling; the payer may assent later, naming it in `settlement` (5.9.1), while T is not ended. What an invoice end points at for an instance (lean: the taker's assent's act id): Money's, to check with the redraft.
6. **What the core would add.** Nothing; it is K5's (the proof: assent, receipt, by `settlement`) and K1's (when the obligation is met, on T's clock). Proposal.

## A fourth: the Terms are the invoice; the agreement answers the assent

Candidate 3 for the obligation; candidate 1 only where a rail's payee must issue each request (DubPay's).

1. **Who signs.** The seller T; the taker an assent; then a service, under a power of T, a K7 Statement for T's root, naming the assent in `relies_on`. TRACED.
2. **The filling.** K5 fills on assent and receipt; the request is beside it, the price inside. TRACED.
3. **The assent.** T's bytes, price included. TRACED.
4. **Binds nobody alone.** Met, as in 3.
5. **Where it breaks.** The knot runs from the request to the assent, so a fork in the service's line stops requests, never assents (5.12.3 reads naming one way); a fork in the taker's line stops only their own. Holder offline: the assent stands, unpaid, holding nothing if K5 fills on receipt. Ended between assent and request: the request does not count (5.6.4); K1 says what the assent then holds. INFERRED. To "how does the agreement trigger the invoice when requested", DubLaw's reading: the request is the assent.
6. **What the core would add.** Nothing; K5, K7, K3, K1.

## The ingredient

Only for candidate 1 with the invoice as Money's act made for the agreement (answer 6): **a power sort for an act of another layer.** In bytes: §4.2 `powers`, the sort may also name an act type by its specification and type (NEW), with K3's "Accepts" (§6) reading "a Statement of that kind, or an act of that type", and 5.1.2 and 5.6.1(b) reading so; `for` and `under` as the MICS's common fields, already the lead's plan. Without it, such an invoice cannot be the agreement's signature under draft 26 as written. Not needed for candidate 3 or the fourth. A proposal, DubLaw's.
