# DubPay W5-A2: the routing cMIP, draft 2: report

*DubPay W5-A2, 30 November 2026; nothing decided. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Marks: TRACED, COUNTED, INFERRED. Used is not checked. Texts CC BY 4.0; checker MIT or Apache 2.0.*

## What I wrote

`answers.md`, `routing-draft-2.md`, `vectors-draft-2.json`, stand-ins `S-R7` to `S-R10`, this report; the checker `tools/dubpay/wave-5/routing/check-draft-2.mjs`. Draft 1's and the stranger's files unchanged. Ground: Money draft 15 (d0f77ae1), Agreements draft 26 (6b058a9a), SHA-256 matching `PINS.md` (COUNTED); MOR main 5fd9e25.

## What changed, and why

- **B1.** R4 compares the larger of the invoice's amount and the amount paid, in the unit paid. Either alone opens a door to the flow (an overpayment; a large invoice paid small); the larger closes both.
- **B2.** A verifier reads the amount the rail Module's answer states (Money rules 9, 11), never the receipt's `amount` field.
- **B3.** R9 reads Money rule 1 whole: a rotation that keeps one side ends the fork.
- **M2, M3, M5.** R10 says how it tells the payer and what it cannot; covers another rail; with no routing cMIP, "not asked".
- **M4.** A bake stays routed on the uploader's chain, labelled DubPay's reading (S-R9).
- **M1, W1 to W5.** Part 8, warning first, rule 17, vault order (S-R8), another unit, the way out.
- **M6, M7.** Every case decides its named rule; C29 to C40 new; five weak cases moved; C25 kept, explained.
- **Part 13.** F10 to F16 added; F8 relabelled "not friction".

## The checker (COUNTED)

In plain words: each case runs as the text says, then with each rule removed or changed (29 "mutants"). A case passes only if its answer is expected and breaking its named rule changes it.

```
node tools/dubpay/wave-5/routing/check-draft-2.mjs [scratch-copy.json]
```

`40 cases: 40 match, 0 mismatch`, exit 0; `29 mutants over 12 rules`, each caught by some case. Draft 1's checker: 28 of 28.

**Flips** (scratch copies as the argument):

1. C29's expected answer set to the flow: `MISMATCH C29`, 39 match, exit 1.
2. C02's named rule set from R5 to R7: `MISMATCH C02 [named R7: DID NOT decide it]`, 39 match, exit 1.

The stranger's flips on C11, C03 and C18 now fail too.

## Not accepted, and why

Nothing whole. In part:

- **M3.** On a push rail naming no payer, the gap is Money's (rules 11, 12, 16); bounded and shown here.
- **M4.** The bake keeps the uploader's routing meanwhile: rule 2's "pointer" alone admits any size to the flow.
- **M8.** Copying the form here is the Dubsar Suite lead's.

## Questions for the MOR lead, one batch

Draft 1's seven (d) and the stranger's five (s), merged into nine; DubPay's lean after each.

1. **Task 16's row, rule 5's "the entry"** (d1, s5): "one entry, or none" (rule 17)? The vault within the limit (C40)? *Lean:* yes; "an entry rule 3 admits".
2. **The refund route** (d2, s1). Commit 3c32202 on PR 509, not pinned, writes "the third does not apply to it, and any bound on it is the routing cMIP's (task 16)". Confirm; whose routing cMIP? *Lean:* the payer's.
3. **Telling the payer** (s2). *Lean:* the signer who is not the payee; on push rails, shown and bounded.
4. **`paid` for a refund route** (d3). *Lean:* names the receipt whose route was paid.
5. **The amount compared** (d5, s4). *Lean:* the row says the larger, by the rail Module's answer; the receipt's `amount` is its signer's word.
6. **A bare bake** (s3). *Lean:* "the uploader's pots".
7. **Units a rail carries** (d4). *Lean:* in the rail Module's specification.
8. **The header** (d6). *Lean:* "lands in", a D group for `routing`, who signed a refund route's receipt.
9. **The suite** (d7). *Lean:* the refund bound per payment.

Codemeister, through the lead: the vault's order. Dubsar Suite lead: the thirteen-part form into this repository (M8).

**For Nobody, allegedly: none.** MOR's `docs/lead/principles.md` (5fd9e25) answers each one's direction: "Agreed. Whatever the verifier can do alone is always best" (3, 5); "In agreements, everything is a cMIP. Never to be used bare" (1, 2, 6); "Are you creating rules for exceptions that are covered by logic?" (4, 7, 9); "Yes, it is the purpose I think. It’s “I need to know this to decide” so “what is needed in order to decide must have the human translation of the bytes”" (8).

## Before the push

Diff read for a key, signing words, a key file, an address, an onion address, a port, a personal name: none. Test words, test units only. No core text changed.
