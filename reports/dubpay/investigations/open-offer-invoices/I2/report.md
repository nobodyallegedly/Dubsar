# DubPay I2: the candidates, Money's side and the rails

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) And: "If agreements it’s always a cMIP". Built on Agreements draft 26, a draft, not a frozen core. Every candidate is **a sketch, never a cMIP**. Nothing is built on Money's form, which is being redrafted.

*DubPay, session I2, 30 November 2026. Author: Nobody, allegedly. For DubPay; DubLaw and DubWeb test these sketches. A proposal, DubPay's; it decides nothing. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"*

Marks: TRACED (to a rule, a field or a source), COUNTED (by a command given), INFERRED (DubPay's).

## In plain words

An open offer is a price everyone can see. The simplest answer the texts allow to "how does each taker get their own bill": the offer is the bill, signed once; each taker's agreement is their copy; the payment and its closing point at that agreement. Where the rail needs the seller to make each bill (Lightning), the rail's standing-offer form (BOLT 12) already does it. What is missing is not in Agreements: it is one sentence in Money's redraft, saying what a receipt and an invoice end point at when the bill is a copy of an open offer.

## What was read

- **Dubsar**, main at `23b9078b`: `PINS.md`, `docs/dubs/common.md`, `docs/dubs/dubpay.md`, `docs/decisions.md`. The lead's order, `claude/lead-open-offer-invoices` at `26cfcee7`. DubLaw's seams (PR 9, `8bc865f5`) and DubWeb's (PR 8, `f2a92c81`). DubLaw's session A (PR 11, `8f9deca7`), which pushed before this session and sketched its own side: read whole; its Agreements fields are reused unchanged.
- **MOR**: draft 26 at `6b058a9a`, SHA-256 `58ad8a2f…8eff3`, matching `PINS.md` (rerun: `git show 6b058a9a:docs/agreements-from-scratch/draft-26.md | sha256sum`). At main `94dd2f2d`: `docs/lead/principles.md`, `docs/lead/what-stands-now.md`, `docs/lead/notes/2026-11-29-ground-for-the-money-redraft.md` (decision 11), the ledger's "Invoices and receipts". DubPay's stand-ins (PR 456, `6b55efce`) and payment by rail (PR 471, `04daad21`), read, not restated.
- **Outside, at source**: BOLT 11 and BOLT 12 (`lightning/bolts` `19146282`); LUD-06, 18, 21 (`lnurl/luds` `913c49e5`); NUT-18 (`cashubtc/nuts` `8f83a974`); BIP 32, 44, 352 (`bitcoin/bips` `9f3d3bc6`). **Unchecked**: Cashu NUT-07, NUT-10, NUT-11 and its blind signatures; any third-party proof for silent payments (BIP 352 defines none).
- **I1** (`claude/dubpay-oo-i1-patterns`): not pushed. Every claim about the round's manual invoices, batches and answerers **awaits I1**.

## The candidates, one line each (`candidates.md`)

1. **The agreement as a party** (the MOR lead's): a power holder signs an invoice (M) per taker for T's root, under T; as a Statement (1a) or as Money's act (1b).
2. **The taker's assent is the invoice** (the MOR lead's): two acts, since an assent's `content` is empty (§4.3); the taker signs "pay this" and an assent.
3. **The Terms declare the invoice** (the MOR lead's): T with `amount`, signed once (3a), or T naming one open invoice (M) (3b); each assent is an instance.
4. **The Terms are the invoice; the agreement answers the assent** (DubLaw's, PR 11): 3, plus a service's request Statement naming the assent, on push rails only.
5. **The request derived from the assent** (DubPay I2's, **new**): T names a rail Module whose rule computes each taker's destination from the payee's standing key and the assent's act id; nobody signs per taker before payment. **Not yet tested by DubLaw or DubWeb.**

## The cost tables' headlines (`costs.md`)

- **Before payment**, 3, 4 on pull rails, and 5 ask nothing of the seller; 1 asks a signed act per taker on every rail, and one holder line forks under load (5.7.2, 5.12.3). TRACED.
- **On a push rail** someone on the payee's side is online per taker in every candidate, because Lightning asks it (BOLT 11). Only 1 and 4 make that someone sign a MOR act; in 3 the tie to the taker rides on the rail (the assent's id in BOLT 11's `h`). INFERRED.
- **On a pull rail**, 1 throws away the rail's standing instruction; 3 cannot tell two equal payments to one destination apart; 5 mends it, at a privacy price on BIP 32 (a public extended key shows every payment) and unchecked on Cashu. TRACED for the rails, INFERRED for the fit.
- **Privacy** is mostly the rail's: BOLT 12's payer proof costs least, on-chain most (inputs show); the candidate decides only whether the seller's acts also name the taker (1 can; 3, 4, 5 do not). INFERRED, the rails TRACED.

## The finding: is the core missing an ingredient?

**On Agreements' side: nothing is missing for 3, 4 and 5.** T with `amount` is a "pay this" signed once (5.9.2, §4.3); each filling is an instance (5.10.2); what a filling has is T's alone (5.10.7). Agreed with DubLaw (PR 11, TRACED there). Candidate 1b needs DubLaw's power sort for another layer's act; 3, 4 and 5 do not.

**On Money's side: one rule, for the redraft, named in bytes.** TRACED to his words: "every invoice closes with an invoice end, pointing at the receipt that settled it" (ground note, decision 11), and "Some roam in the open designed for unknown parties to agree with if they chose" (ledger). An open "pay this" is settled once per taker, so an invoice end that names only the open invoice closes it for everyone. The redraft must say what an instance is named by. Two shapes:

- **(A), DubPay's lean (INFERRED):** no new field. The field by which a receipt and an invoice end name the invoice they answer (`invoice`, NEW only because Money's form is not written) may name **an assent to Terms that carry `amount`**; that assent, read with its Terms, is the instance's "pay this". So the open invoice is the Terms' price as Money sees it, not a price tag returning, which would hold the amount twice (5.9.2).
- **(B):** a field, `instance`, on the receipt and the invoice end, holding the assent's act id beside `invoice`.

It serves candidates 3, 4 and 5. Candidates 1 and 2 need neither: they make an invoice (M) per taker.

**To his question, "how does the agreement trigger the invoice when requested by the agreement"**: in 3 and 5 it need not; the assent is the request and names the instance. Where a rail needs a payee-made request, a service answers the assent (4), or the rail does it itself (BOLT 12). INFERRED.

**Open, and not DubPay's to decide**: who signs the invoice end of an instance: the seller once per taker, a service under T's power, or none, the end computed from a receipt that meets the instance by T's own cMIPs. His words point both ways: "the condition of the agreement state how the invoice can be ended", and "we need the Ended act to close the invoice" (ledger, TRACED). A question for the MOR lead, below.

## What the outside rails already solved

- **BOLT 12** solved candidate 3's push-rail gap: a standing, unsigned offer; each payer requests its own invoice, which copies the offer's fields; a payer proof with a transient key proves who paid, revealing chosen fields only. TRACED.
- **LNURL-pay** is candidate 1's service in practice, but at this commit binds its invoice to nothing in the offer; `verify` is the service's word. TRACED.
- **Silent payments** and **NUT-18** solved standing instructions for pull rails (no interaction; a standing request, a lock for an offline payee), but neither ties a payment to one taker. TRACED; NUT-18's lock unchecked.

Nothing was signed, posted or paid; no rail was run.

## Questions for the MOR lead (one batch)

1. **The instance on Money's side.** For the redraft: is an instance of an open offer named by the taker's assent (A), or by a field beside the invoice (B)? The gate answers it ("simple rulebook becomes complicated if cMIP ends up in it… ingrdients for cMIPs that is it"). DubPay's lean: A.
2. **The invoice end of an instance.** Per taker, by whom; or computed by T's cMIPs from a receipt that meets it? The gate answers it ("Whatever the verifier can do alone is always best"; "Are you creating rules for exceptions that are covered by logic?"). DubPay's lean: computed where the receipt's proof is checkable from bytes; an invoice end act only for an end without a transaction.
3. **Who signs a receipt.** The receiver only, or also the payer with a checkable proof (the ground note's item 3, in new labels)? It decides whether the seller is online after payment in 3, 4 and 5. The gate answers it ("Whatever the verifier can do alone is always best"). DubPay's lean: either, the proof deciding.
4. **5.9.2's "the payment matches the Terms (Money, §2)"**: the ground note already says it points at no Money rule. Candidates 1 and 2 make it worse, holding the amount twice. Confirm the match is Agreements' to state, read by K5? The gate answers it. DubPay's lean: yes.

**For Nobody, allegedly: none.** Each question above is answered by a line of `docs/lead/principles.md`.
