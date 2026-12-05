# DubLaw wave 4, session V: the vow marketplace, the Agreements side

*DubLaw, session V, 30 November 2026. Author: Nobody, allegedly. A record of work and a proposal; it decides nothing. Marks: TRACED, COUNTED, INFERRED.*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) "If agreements it’s always a cMIP". Built on Agreements draft 26 (tagged hash c60cc43f…), a draft, not a frozen core.

**Ground read.** MOR: draft 26 at `6b058a9a` (SHA-256 `58ad8a2f…8eff3`, checked), encoding 3 and the companion; Money draft 15 at `d0f77ae1` (PR 509; SHA-256 `1994a93f…4452`, checked), **under review, not LATEST**, with its report; header draft 1 at `96bd525e`; v38 at `c894ab4c`; principles and what stands now at main `7eb7bfa5`; E (#457, `9e3a4f8b`), B (#464, `33616650`), I (#478, `6b2b52c0`). Dubsar: DubLaw's reread (PR 19), DubPay's seam (`4109c1a`), the open-offer investigation (PR 9, with session B's `k-in-bytes.md`).

## What I wrote, file by file

Under `reports/dublaw/wave-4/V/`:

- `vow-marketplace-draft-1.md`: not a cMIP. What a vow is, for this text only (§1); the agency agreement, field by field (§2), its ending held and named by reference: B's `ending-k-of-n-named` (`named` [0, 1], `k` 1), its fingerprint as B writes it, the working name; the buyer's purchase with K and without K, and their costs by the lead's measure (§3); no right to sell, stopping at the held contest (§4); the buyer protected (§5); the seams (§6).
- `vow-sale-power-draft-1.md`: K3, a power in the vow's own Terms. Parameters `agency`, `agent`. Rules VS-1 to VS-11: who may sell (VS-3, VS-7, VS-8), the price copied and checked against V's `amount` (VS-5), the buyer's Terms always the maker's (VS-6). Every fault is "no right to sell": **not valid**, and the invoice counts in no name the buyer agreed with.
- `vow-listing-draft-1.md`: K7, what the marketplace may state in bytes: the vow and its own words, never a price. Rules VL-1 to VL-8.
- `stand-ins/`: four files, below.
- `vectors/vow-sale-power.json`, `vectors/vow-listing.json`; `checkers/vow-sale-power/check.mjs`, `checkers/vow-listing/check.mjs`.

**The two paths** (INFERRED, §3.3). With K: per buyer, one Agreements act (the buyer's assent) and three Money acts; signers buyer and marketplace; the marketplace online twice per buyer; the price said twice and checked by VS-5; a sale without right possible, caught. Without K: the same counts, signers buyer and maker; the **maker** online twice per buyer; the price said twice and checked by no cMIP; no sale without right possible. K buys only that the maker may stay offline.

## Vectors and checkers (COUNTED)

`node reports/dublaw/wave-4/V/checkers/vow-sale-power/check.mjs`: **44 of 44 match** (30 K3 cases, 2 for VS-10 and VS-11, 12 purchases). `node reports/dublaw/wave-4/V/checkers/vow-listing/check.mjs`: **16 of 16 match**. Every rule of both cMIPs is named by at least one expected answer; answer words given: valid, not valid, unchecked, as shown (K3); shown, not shown, unchecked, as shown (K7); not shown under 5.6.4 beneath. **Used is not checked**: these counts say the texts and their vectors agree, not that the cMIPs are right; no reader who has not seen this reasoning has read them yet.

## Friction and breaking (INFERRED, each with its lean)

1. **K is not in the core — breaking** (§4.2 `powers`, §4.1, §6 K3). A sort naming Money's invoice makes V not an Agreements act; left out, no power counts the marketplace's invoice. *Lean*: K as session B writes it.
2. **Money rule 7 against rule 4** (VS F2). Is an invoice made for V without right Money-invalid, or shown, settled, counting for no one (DubPay's reading 3)? *Lean*: the latter. Question 1.
3. **5.9.2 "held once"** (VS F3): with K the price is said twice; VS-5 states the match. *Lean*: as here until the form pass.
4. **K3 reading another agreement's K4 and completion** (VS F4; 5.8.6, §6). *Lean*: a declared input. Question 2.
5. **An invoice unordered against the agency's ending** (VS F5): valid, as shown, here; 5.6.4 says not shown for V's own ending. Two readers differ. *Lean*: valid, with a note.
6. **5.6.4 has no answer word for "does not count"** (VS F6). The vectors say not shown.
7. **The header** (VS §7, VL §7): no A2 for Money's `for`/`under`; no line for a power's sort or parameters, nor for a listing's `content`; the K3 answer is the client's, beside the line.
8. **v38 9f** is written on publications and versions; under draft 26 the vow names the marketplace, not the reverse (VS F8).
9. **Who closes the marketplace's invoice** (rule 14, VS F9): the bytes' signer here, so K once per buyer. Session B lists it, Money's; not asked again.
10. **E's payment proof** (V3): does not ask that the invoice count in V's name; with K, a settled invoice without right would fill the spot. *Lean*: E's next draft adds it.
11. **5.1.2's fallback for Money acts** (V2): may the maker alone make V's payee pointer with no power? Question 3.
12. **A K7 has no answer words of its own** (VL L1); a listing's vow, in `content`, is no knot (VL L2).

## Stand-ins

- `K-power-for-another-layers-act.md`: "stand-in: K, a power for another layer's act, waits for Agreements' form pass (MOR)" (§4.2, §4.1, 5.1.2, 5.6.1(b), §6 K3).
- `money-draft-15.md`: Money's acts in draft 15's fields, waits for the MOR lead to take draft 15 in (Money rules 4, 5, 7, 9, 11, 13, 14, 15); the rail's answer given, never computed.
- `declaration-form.md`: "stand-in: declaration form, waits for Development" (5.8.6, §7).
- `working-names.md`: the cMIPs' names, waits for Development (5.2.1).
- By reference, not written: E's `payment-proof` (E's, as DubLaw's reread swaps it), B's `spec-hash`.

## Seams named, nothing written

DubPay's split cMIP: the fee and payouts. DubWeb: what a buyer sees before paying (vow-marketplace §6). Endings, contests: held.

## Questions for the MOR lead, one batch

None repeats what-stands-now, DubLaw A's four, session B's four or its "Not decided".

1. **Money rule 7 and an invoice made for an agreement without right.** "Invalid", or shown and counting for no one? Gate: "Agreed. Whatever the verifier can do alone is always best" (a Money-only client cannot read the power, so rule 7 cannot ask it). *Lean*: shown; rule 7's "invalid" only where no `for` and `under` are claimed. For Money's scribe.
2. **May a K3 cMIP's answer rest on another agreement's K4 and completion** (the agency agreement's), taken as given? Gate: "ingrdients for cMIPs that is it". *Lean*: yes, declared in the cMIP's text, Development's form to say how.
3. **Does 5.1.2's fallback ("x signs by every one of its signers") reach another layer's act**, so the maker alone makes a payee pointer for V? Gate: "simple rulebook becomes complicated if cMIP ends up in it" and "Are you creating rules for exceptions that are covered by logic?" *Lean*: no, with session B: another layer's act is x's only under a power; V then carries a second K power, for its pointer, given to its maker.

**For Nobody, allegedly: none.** Each is answered by the line its gate names.

Texts under CC BY 4.0; checkers under MIT or Apache 2.0 (README.md).
