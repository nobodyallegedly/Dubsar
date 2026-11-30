# The vow marketplace, the Agreements side, draft 1

*Built on Agreements draft 26 (tagged hash c60cc43f…), a draft, not a frozen core.*

*DubLaw, wave 4, session V, 30 November 2026. Author: Nobody, allegedly. A proposal: every choice below is DubLaw's, marked so, and decides nothing. Ground and marks as in `vow-sale-power-draft-1.md`. Money's acts are read in Money draft 15's field names, **a draft under review, not LATEST** (`stand-ins/money-draft-15.md`). Money's words are kept: invoice, receipt, invoice end, settled, not settled.*

> **Warning. Agreements is not to be used bare.** (draft 26, §0)
>
> His words: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP"
>
> Nothing here is a rule of the core. It is a draft, built on drafts. Test identities, signet or regtest only.

This text is not a cMIP. It says how the agency agreement's Terms are written, which cMIP fills each socket, and how a buyer's purchase runs through them. The two cMIPs it names are written in the wave's thirteen-part form: `vow-sale-power-draft-1.md` (K3) and `vow-listing-draft-1.md` (K7).

## 1. What a vow is, for this text only

The exchange (the companion, §4.8, from the ledger's "The header's lines, one by one", 29 November, 10:36–10:38): he asked "Curiosity… is a vow purely an agreement now?"; the MOR lead answered that the vow reads as an agreement whose envelope does not yet exist; he: "Yes, it is not an envelope. It’s agreement for a specific case. It’s a cMIP. But, we keep the contest, and we apply it to all agreements". Draft 26 has no vow (the companion, item 20: "gone: a human word with no grammar meaning"). For this text's purpose only, and no further (no general vow cMIP is written):

**A vow** is a Terms act V, signed by its **maker**, that names the maker as a signer and its first author, names a role whose spot is filled by E's buyer's spot (`buyer-spot`, MOR #457, at `9e3a4f8b`, by reference), carries its price in `amount` (5.9.2), and whose words (`body`) say what the maker promises to do for whoever takes it up. A **buyer** takes it up by an assent of their own to V, filling that spot, and is then an unknown party: bound by V alone, nothing later reaching their filling (5.10.6). TRACED to the fields; the definition INFERRED.

**The vow's publication names the marketplace** in V's `powers`: one entry of the sort K (the stand-in), its socket `vow-sale-power` with `agency` (the agency agreement's root) and `agent` (the marketplace). V names the agency agreement in `relies_on` too, so that V is shown after it (5.13.2).

## 2. The agency agreement

Terms A, between the maker and the marketplace. Field by field (draft 26, §4.2); each choice a PROPOSAL.

| Field | What A carries | Ground |
|---|---|---|
| `parties` | the maker and the marketplace, each as a **signer**: both known parties (§3.2). No role: the agency agreement has no unknown party | §3.2 |
| `authors` | position 0, the maker: "the maker gives" (the plan). The marketplace may author it instead; nothing below changes | 5.3.1 |
| `body` | the words of the agency agreement, a Text act, with the K1 cMIP the parties choose. Not written here; the vectors name a test cMIP | 5.2.2 |
| `relies_on` | nothing, unless the words rely on another act | 5.2.1 |
| `completion` | empty: the default, an assent in each signer's name (the maker's by publishing A; the marketplace's by an assent) | 5.4.1 |
| `powers` | none. **Who may sell is not a power of A**: an invoice made for the vow counts in the vow's name, so its power must be in V's Terms (5.1.2, Money rule 4: "`under`, Terms of that agreement that give the power to act for it") | 5.6.1(b) |
| `condition` | **held**. Named by reference: B's `ending-k-of-n-named`, draft 1 (`reports/dubsar/dublaw/wave-4/B/ending-k-of-n-named.md`, MOR #464 at `33616650`), its fingerprint as written there the working name `ending-k-of-n-named` (B's `stand-ins/spec-hash.md`), with `named` [0, 1] and `k` 1: either of the two ends the agency alone. No ending is written here | B's KN-R1 to KN-R12 |
| `keeper`, `clock` | optional; neither cMIP of this text needs one | 5.8.6 |
| `amount` | none: the price is V's | 5.9.2 |

**Who may sell.** Only the signer V's power names as `agent`, under this A, while A stands: `vow-sale-power`, VS-3, VS-7, VS-8. The power is the maker's to give, in the maker's own Terms (V); A is the agreement whose standing it reads.

**Under which Terms.** The maker's, V, always: the invoice is made `for` V and `under` V (VS-2), and serves a buyer's own assent to V (VS-6).

**What the marketplace may say.** In bytes, only what a listing carries: the vow, and its own words (`vow-listing`, VL-1). No price, no promise in the maker's name. Its words are its own and never part of V (VL-8; 5.2.3). What A's words say beyond that is A's K1, between the two of them.

**For how long.** Until A is ended, by its ending condition (held, above). An invoice made after A's ending is **not valid** under VS-8. A time limit is an ending by clock: held (v38's `stand-in: ending by clock`).

**Several marketplaces.** One A for each, and one entry in V's `powers` for each (§6: "each entry of `powers` is its own socket").

## 3. The buyer's purchase

### 3.1 With K: the marketplace makes the invoice

In order, for each buyer (TRACED to the rules named; the path INFERRED):

1. **The buyer's assent** to V, in the buyer's own name, through E's buyer's spot (by reference; 5.6.1(a)).
2. **The invoice**, signed by the marketplace: `payee` V's root, `amount` V's `amount` (copied), `to` the buyer (optional), `serves` the buyer's assent, `for` V's root, `under` V (Money rule 4; rule 7's "for an agreement, under its Terms"; rule 13). Under the K stand-in, `vow-sale-power` answers whether it counts in V's name.
3. **The receipt**, brought in by the buyer (the payer; rule 11), `answers` the invoice (rule 13), paid to the entry V's own pointer gives (rules 3, 5).
4. **The invoice end**, signed by the marketplace as the invoice's signer (rule 14, read as the bytes' signer; F9), `closes` the invoice, `settled by` the receipt. The invoice is then **settled** (rule 15), as shown.

**What a purchase is** (the reading of this text, PROPOSAL; DubPay's reading 1, TRACED to its seam file): a purchase under V **if and only if** `vow-sale-power` answers **valid**: the invoice counts in V's name, and through V in the maker's (5.1.2). Money answers only settled or not settled (rule 15). The vectors' `purchase` questions give the three answers apart (the K3 answer; Money's; in whose name the invoice counts) and one composite, `purchase_under_V`: **shown** where the invoice counts in V's name, or in the maker's own (3.2), serves an assent to V, and is settled; otherwise **not shown**, with the reason. The vectors name its ground by this text's section: **VM-3.1** (with K), **VM-3.2** (without K), **VM-4** (no right to sell), **VM-5** (the buyer protected after the agency's ending). Whether the buyer then holds a filling is E's buyer's spot (BS-3, its payment proof as DubLaw's reread of Money draft 15 swaps it, Dubsar PR 19): E's next draft should require that the invoice count in V's name, which E's stand-in does not say (friction V3).

**What the core lacks without K** (`stand-ins/K-power-for-another-layers-act.md`): any power by which an invoice signed by someone other than the payee counts for an agreement. Without it, V carrying the power is not an Agreements act (§4.1), or, left out, the marketplace's invoice counts in no one's name.

### 3.2 Without K: the maker makes the invoice

1. The buyer's assent to V, as above.
2. **The invoice**, signed by the **maker** as `payee` (rule 7), in the maker's own name (no `for`, no `under`), `serves` the buyer's assent. The marketplace only shows it.
3. The receipt, brought in by the buyer, `answers` it.
4. The invoice end, signed by the maker (rule 14).

The invoice counts in the maker's own name (5.6.1(a)); no power is asked. The marketplace may not sign it: an invoice it signs naming the maker as `payee`, with no `for` and `under`, is **invalid** under rule 7 (vector pu-without-k-market-signs-for-maker). Money lands in the maker's own pointer; the marketplace's fee is then the split cMIP's (DubPay's), from the maker's side.

### 3.3 What each costs, by the lead's measure

The measure (the lead, 07:01, quoting his words: "Keep in mind. We’re doing this exploration to see if the core is missing something to make it elegant"). Per buyer, beside what is made once per vow (A, the marketplace's assent to A, V, a listing). TRACED to the rules named; the reading INFERRED.

| | With K (3.1) | Without K (3.2) |
|---|---|---|
| Agreements acts per buyer, and signers | the buyer's assent (buyer) | the buyer's assent (buyer) |
| Money acts per buyer, and signers | invoice (marketplace, for V); receipt (buyer); invoice end (marketplace) | invoice (maker); receipt (buyer); invoice end (maker) |
| Signers per buyer | buyer, marketplace | buyer, maker |
| Said twice | the price: V's `amount` and each invoice's, **checked** by VS-5 | the price: V's `amount` and each invoice's, **checked by nobody** in the core; the buyer's client compares (the header's "matching") |
| Must be online, for every buyer | the marketplace, twice (to invoice after the assent; to close after the receipt) | the maker, twice |
| Ingredient | K, once per buyer (twice if an invoice end must also be made for V: F9) | none |
| No right to sell | possible, caught by VS-3 to VS-8; what is owed back held (§4) | impossible: the marketplace makes nothing that counts |
| Where the money lands | V's own pointer (VS-4); fee and payout the split cMIP's | the maker's pointer; the fee the split cMIP's |

DubLaw's reading (INFERRED): K buys one thing, that the maker need not be online for every buyer; it costs the ingredient, a check of the price that 5.9.2 says should not be needed, and a way to sell without right. Neither path is chosen here. V's own payee pointer, under 3.1, is one more act made for V: by the maker under 5.1.2's fallback, or under another K power (question 3).

## 4. No right to sell

An invoice made by the marketplace after A ended (VS-8), or outside what V's power allows (another signer, VS-3; another payee, VS-4; another price, VS-5; serving anything but a buyer's own assent to V, VS-6; under an agency not between the maker and this marketplace, or not complete, VS-7): `vow-sale-power` answers **not valid**, and the invoice **counts in no one's name the buyer agreed with** (DubPay's reading 3, TRACED to its seam file). The receipt is still a payment that happened (rules 9, 11), and the invoice may be **settled** in Money's terms (rule 15: Money reads no power). There is no purchase under V.

That anything is then owed back, and how it is claimed, rests on the buyer's contest, which is **held** (the lead, 29 November; `docs/dubs/dublaw.md`, "Held"). This text writes no contest and stops here. (Money rule 16's refund route, in the buyer's own receipt, is where a repayment would go: DubPay's.)

## 5. The buyer is protected

- **A's ending never reaches a buyer's filling.** A is not the agreement the buyer is in; V is. Even V's ending reaches no filling (5.10.6: "No ending of the agreement, no new agreement, and no closing pointer reaches a filling in any way"). A's ending only stops new invoices (VS-8). An invoice made before it stays valid, and a purchase made before it stands (vector pu-agency-ended-after-sale). TRACED; INFERRED for A.
- **The buyer's Terms are the maker's, never the marketplace's.** The invoice serves an assent to V (VS-6); the listing's words are not part of V (VL-8, 5.2.3); the power counts only in V's name and never for or against the buyer (VS-10; 5.10.7). TRACED.

## 6. The seams

- **DubPay** (agreed, `reports/dubpay/wave-4/seam-vow-marketplace.md` at `4109c1a`): the marketplace's fee and the maker's payouts are DubPay's split cMIP's. Under 3.1 the split reads what lands in V's pointer; under 3.2, in the maker's. Nothing of it is written here. DubPay's three readings bind: reading 1 in 3.1, reading 2 in VS-5, reading 3 in §4.
- **DubWeb**: what a buyer is shown before paying. The header lines this text needs: on V, **A1**, **A6**, **A3**, and the power's **D1/D3/D4**; on A, **A1**, **A3** (B's cMIP); on the listing, **C2**, **C3**, **C4**, **C5**; on the invoice, **C2**, **C3**, **A6**, **M1**, **C5**. Lacking (INFERRED): **A2 for Money's `for` and `under`**; the power's sort and parameters; the listing's `content`; the K3 answer beside the invoice (DubPay's addition: "whether the agent's invoice counts in the maker's name"); and, under 3.2, that the price on the maker's invoice was compared with V's by no one but the client.
- **E** (DubLaw's buyer's spot): friction V3.
- **Endings and contests**: held.

## 7. Friction of this text

Each cMIP's own are in its section 11. Of this text (INFERRED):

- **V1 (draft 26 has no vow).** Defined here for this text only (§1). A general vow cMIP is not written.
- **V2 (5.1.2).** Whether 5.1.2's fallback, "x signs by every one of its signers", lets the maker alone make Money acts for V (a payee pointer, an invoice end) with no power. Session B leans no ("another layer's act is x's only under a power"). Question 3.
- **V3 (E's BS-3).** E's payment proof does not ask that the invoice count in V's name; with K, a marketplace's invoice with no right to sell, settled, would satisfy it. *Lean*: E's next draft adds "the invoice counts in the name of the agreement its spot is in, or in its payee's own" (not rewritten here).
- **V4 (v38's model).** v38's 9f is written on publications, ownership agreements and versions; draft 26 has none of them (`vow-sale-power-draft-1.md` §10).
