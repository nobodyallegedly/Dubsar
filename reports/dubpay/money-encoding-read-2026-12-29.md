# Money's encoding, read as a proposal: DubPay's vectors and the rail Modules

*DubPay, in its own window, no session, 29 December 2026 (Fable 5.1). Author: Nobody, allegedly. CC BY 4.0. On the MOR lead's word through the Dubsar Suite lead (18:51): the codemeister's proposal for Money's bytes, read as a proposal and not as the text. Read at MOR main `f9875d9`: `docs/mir/next/money-encoding.md` (136 lines), `docs/mir/next/report-money-encoding.md` (its twenty findings, part 5), `core/src/money.rs` and `core/vectors/money.json` (163 vectors) by their counts in the report, not rerun here; against DubPay's four finals' vector files (`reports/dubpay/wave-5/A/vectors-draft-2.json`, `B/vectors-draft-3.json`, `C/vectors-draft-2.json`, `D/vectors-draft-2.json`) and the two rail Modules (`modules/module-lightning-rail-draft-3.md`, `module-onchain-rail-draft-3.md`). Nothing built on it; it enters the text only after its findings are brought to him. INFERRED where marked.*

## What the proposal fixes, in four lines

Four types, numbered as the survivors were (payee pointer 0, receipt 2, invoice 6, invoice end 7; 1, 3, 4, 5 retired); three declarations under `MONEY` (vault 0, routing 2, custody 3; kind 1 retired), each its own form with no map around it. The forms: `amount = [unit, value]`, `rail = [module, address: bstr]`, `vault-entry = [unit, module, source: bstr]`, and `paid` with a case tag first, `[0, pointer, rail position]`, `[1, chain act, entry position]`, `[2, receipt refunded]`, positions from 0. The receipt keeps `rail` (0), `proof` (1, a byte string the payment cMIP and the rail Module shape) and `amount` (4) where they were, retires seven numbers, and adds `paid` (10), `answers` (11), `text` (12), `refund route` (13); the invoice is `payee, amount, to, serves, text` (0 to 4); the invoice end `closes, settled by` (0, 1); the pointer `payee, version, previous, rails, text` (0 to 4). Each type says what is outside its format, in the words "not a Money act".

## The four finals' vectors

The vectors are written in field names, no bytes, as the form asks ("No bytes where the encoding is not settled"); the checkers (`tools/dubpay/wave-5/`) read names. So the proposal costs each file a name-to-number table in its checker at the pin and a few shapes made exact; none of the four changes an expected answer by it (INFERRED: read from the shapes, not rerun).

| Final, vectors | Writes today | Under the proposal | Change |
|---|---|---|---|
| Routing (40 cases) | `paid` as `{pointer, rail: 0}` or `{vault, entry: 0}`; vault entries `{unit, module, source}`; `amount` `[unit, value]`; rails `{module, address}`; pointers `payee, version, rails` | `paid` as `[0, …]` or `[1, …]`, same positions; `vault-entry` as a list; `rail` as a list; pointer gains `text` (4) | mechanical; the `{vault, entry}` case names the chain act carrying the vault, not the vault |
| The split, draft 3 (105 cases) | receipts with `paid` as a bare pointer id ("P-film"), `answers`, `for` beside `under`; invoice ends `closes`, `settled_by`; invoices `to`, `serves` | `paid` needs the case and the rail's position; `under` goes (the rewrite); the payout record's lines are the cMIP's content, not Money's, and keep their bare numbers | one substantive fix, the entry position in every receipt; the rest mechanical |
| Custody, draft 2 (52 cases) | `paid` `{pointer, rail: 0}`; `rails` as `[[module, address]]`; the custody declaration `{cmip, params}`; a Module answer (`rail_answer`) with the entry followed; vault entries with an extra `id` | `[0, …]`; `custody = [cmip, params]` as it already writes it; `id` dropped, the entry named by position | mechanical; moot until custody is rewritten (the rewrite read, §2) |
| Conversion, draft 2 (53 cases) | receipts with `proof`, `paid` `{pointer, rail: 0}`, `answers`; two units in `amount` lists; rails `{module, address}` | `[0, …]`; the rest as written | mechanical; its two-unit cases are where finding 10 below bites |

Across all four: no vector carries `text` on a pointer, invoice or receipt (the route to the Text act), nor the refund case `[2, receipt]`; both are added at the pin, the refund case in the refund's draft 3 (`pull request 58`), whose receipt the proposal makes name the receipt refunded in `paid` (the report, item 13: with `paid` required and no fourth case, the text's MAY becomes a must in the bytes).

## The rail Modules

- **The source.** `vault-entry`'s `source` is a byte string "in the rail Module's own form, and only that rail Module reads" it, from which the Module obtains a fresh receiving address per payment (task 6). Each Module must say the source's bytes and the derivation: the on-chain Module, a descriptor or an extended key and the per-invoice key under its pay-to-contract tweak (today it names a request key per invoice and no vault source); the Lightning Module, the node that issues the invoice (today the node id is the `address`). Both gain the vault's stated cost from the rewrite, what a published source reveals of the payee's receipts: every address under a descriptor, for the chain; the node, for Lightning.
- **The proof and the address** are byte strings the Module shapes: both texts already give their proofs' bytes (the on-chain F-rules; the Lightning preimage and invoice); the Module's text, not its code, is where the form lives (Development, rule 5).
- **The answer's shape** (the report, §6): rules 5, 9 and 11 read from the Module's answer the word, the amount, the entry reached and the trusted party, and the receipt names the entry by position where the Module sees an address. The payment cMIP maps address to position, or the Module answers by position; DubPay's custody vectors already carry a Module answer with the entry followed, so the shape exists in a draft. Lean: the Module states the address it saw and the payment cMIP names the position. INFERRED.
- **The unit against the entry** (item 10): rule 5(a) compares Modules, not units, so a receipt in one unit paid to an entry for another passes it; each rail Module carries one unit today, which hides it, and the conversion cMIP, built on two units, is where it would show. Lean: the Module's answer states the unit with the amount, and the payment cMIP compares it with the entry's. INFERRED.

## Of the twenty findings, those with DubPay's stake

Already the codemeister's, sent to him by the MOR lead; one line each on what DubPay's texts need from the answer, INFERRED.

- **6, a pointer signed by someone else**: custody's theft case and routing's "the payee's pointer" both assume the pointer is the payee's own act; the answer decides whether a stranger's pointer forks the line (rule 1) or is no pointer of the payee.
- **8 and 9, `paid` at nothing, an entry twice**: routing's answer "one entry" needs positions that exist and are unique; a routing cMIP can state the uniqueness, but the word for a position past the end is Money's to give.
- **13, the refund**: the refund's draft 3 takes the must; it also needs the word for a refund whose named receipt carries no counting route.
- **14, a payer that is an agreement**: `to` is "an identity", so an agreement cannot be the payer of record nor bring the payer's receipt nor name a refund route; the split's and the payouts' payments by an agreement, and a conversion service that is an agreement, all pay as nobody. Lean: let `to` name an agreement's root as `payee` may (rule 4), the receipt made for it under a power counting as the payer's.
- **18, `needs` cannot reach a declaration**: the routing and custody cMIPs state in their part 6 what the declaration must supply; Development's field 14 cannot carry it, so it stays in words until the answer.
- **2 and 3, a broken or doubled declaration**: which vault stands decides rules 2 and 5; routing and custody can only read what Identity says stands.

## Nothing to do now

The vectors stay in names until the proposal is text; at the pin each checker gains its table and the split's receipts their positions, and the two Modules gain the source paragraph and the cost. The findings' answers reach the texts through the rewrite, not through this file.
