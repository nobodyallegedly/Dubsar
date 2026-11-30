# The power to sell a vow, draft 1

*Built on Agreements draft 26 (tagged hash c60cc43f…), a draft, not a frozen core.*

*DubLaw, wave 4, session V, 30 November 2026. Author: Nobody, allegedly. A proposal: every choice below is DubLaw's, marked so, and decides nothing. Read: draft 26 at MOR `6b058a9a` (PR 292; SHA-256 of the file `58ad8a2f…8eff3`, checked), with encoding 3 and the companion at the same commit; Money draft 15 at MOR `d0f77ae1` (PR 509; SHA-256 of the file `1994a93f…4452`, checked), **a draft under review, not LATEST**, with its report; header draft 1 at `96bd525e` (PR 433); the freeze test suite v38 at `c894ab4c` (PR 373); MOR main at `7eb7bfa5` for `docs/lead/principles.md` and `docs/lead/what-stands-now.md`. Marks: TRACED (to a rule, a line, a step or an act), COUNTED (by the checker, rerunnable), INFERRED (DubLaw's).*

> **Warning. Agreements is not to be used bare.** (draft 26, §0)
>
> His words: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP"
>
> This cMIP lets someone other than the vow's maker make invoices that count in the vow's name. It rests on an ingredient the core does not have (`stand-ins/K-power-for-another-layers-act.md`). It is a draft, built on drafts. Do not sign under it with anything of value; test identities and signet or regtest only.

What a vow is, the agency agreement, and the buyer's purchase are in `vow-marketplace-draft-1.md`. This text is one cMIP of it: the power, in the vow's own Terms, by which the marketplace sells.

## 1. The task it plugs into

- **Task**: K3, Power (draft 26, §6). TRACED.
- **Socket**: one entry of `powers` in the vow's Terms (V), its socket (§4.2, `powers`: "The socket of each entry is a task of its own (K3)"). TRACED.
- **Its one question** (§6, quoted): "Does this act, of the kind this power's sort names, count in the parties' names: was it made by those who may?"
- **The sort is not draft 26's.** The act asked about is Money's invoice (draft 15, "Invoice"), made for V (Money rule 4). Draft 26's sorts are Statement kinds only (§4.2, `powers`; §6, K3: "a Statement of that kind"). The sort this power needs, a power for another layer's act, is ingredient K: `stand-ins/K-power-for-another-layers-act.md`, labelled "stand-in: K, a power for another layer's act, waits for Agreements' form pass (MOR)". **This is a finding, not a workaround** (section 13, F1).
- One cMIP, one task, one socket. Three things the plan names are answered in this one rule set, since they are one question about one invoice: who may sell (VS-3, VS-7, VS-8), the price (VS-5) and no right to sell (every not valid). What the marketplace may say of the vow is another task (K7, `vow-listing-draft-1.md`).

**In plain words.** The maker writes, into the vow's own Terms, "this marketplace may ask buyers to pay for this vow, for as long as our agency agreement lasts, at my price and no other". When the marketplace makes an invoice for the vow, this cMIP checks it: right marketplace, right price, a real buyer's agreement to the maker's Terms, the agency still standing. If all hold, the invoice counts as the vow's own. If not, it counts for nobody the buyer agreed with.

## 2. Parameters

The entry is `(sort, [this cMIP's fingerprint, params])`; only this cMIP reads `params` (§4). Each a proposal (INFERRED).

| Parameter | Type (draft 26's kinds, §4.1) | Meaning |
|---|---|---|
| `agency` | a fingerprint: the root of an agreement (§3.1, **Agreement**) | the agency agreement between V's maker and the marketplace, whose standing is the marketplace's right to sell |
| `agent` | an identifier of a signer (§4.1) | the marketplace: the one signer whose invoices this power may count |

`params` is a map of exactly these two keys. Anything else is out of form (VS-1).

**The price has no parameter.** Its one rule (VS-5): the invoice's `amount` is V's own `amount` (5.9.2), the same unit by its Text act id and the same value, copied and checked (DubPay's reading 2, "copy and check"; DubLaw's session B, `k-in-bytes.md` §4, a′'s third line). A marketplace cannot raise, lower or set a price the maker did not write (INFERRED, a proposal). How long the right lasts has no parameter either: as long as the agency agreement is not ended (VS-8), by its own ending condition (`vow-marketplace-draft-1.md`, §2, held).

Several marketplaces: V carries one entry per agency, each its own socket (§6: "each entry of `powers` is its own socket"); an invoice counts where any one of them answers valid (§4.2, `powers`; 5.6.1(b)). TRACED.

## 3. Accepts and produces

**Accepts** (§6's K3 row, TRACED): "the Terms that give the power; the act asked about (a Statement of that kind)". Here the act asked about is an invoice, under the stand-in. With every cMIP, its own parameters, the acts held and the clock's answers (§6, opening).

**Needs more, named** (INFERRED; section 4 declares it; friction F4):
1. **The agency agreement's Terms and their completion**: the acts held give them; completion is K2's output for those Terms, or 5.4.1's default.
2. **Whether the agency agreement is ended, and by which acts**: its K4 answer (here B's `ending-k-of-n-named`), taken as given, never computed (§3.1, **Task**: "These grammar rules take a task's output and use it where they need it").
3. **The act the invoice serves**: Money's `serves` (rule 13), an act among those held.

**Produces** (§6's K3 row, TRACED): "yes or no", said **valid** or **not valid** naming this cMIP (§3.6, *A task's output*), with its ground: the agent, the agency, the invoice; and **unchecked** where an act or an answer it needs is lacking.

## 4. What it declares it needs

As 5.8.6 asks, in plain words; the form is Development's and not written (§7): `stand-ins/declaration-form.md`, labelled "stand-in: declaration form, waits for Development". **No clock. No keeper.** It reads another task's output (the agency agreement's K4 answer and its completion): a declaration naming another task's output has no form anywhere (E's F2, repeated here as F4).

## 5. The rules a verifier applies under it

**Beneath** (the grammar's, applied first, not this cMIP's; read with the K stand-in): the invoice counts in V's name only where V carries its maker's own assent (V is the maker's Terms act, §4.3), V is complete (5.4.1: by default, its one party named as a signer, the maker, assented by publishing it) and **not ended when the invoice was made** (5.6.1(b), 5.6.4): an invoice shown after acts enough for V's ending does not count; one with no order shown against V's ending is **not shown** as counting through V, naming 5.6.4. Where V names keepers, the invoice's where is open (session B's question 4). Where the verifier lacks this cMIP, the answer is **unchecked** (§3.6).

Under this cMIP, every answer names "the power to sell a vow, draft 1" (`vow-sale-power`, a working name: `stand-ins/working-names.md`). A verifier names the first fault it finds, in this order.

- **VS-1** (MUST) `params` is a map of exactly `agency` (a fingerprint) and `agent` (a signer's identifier). Otherwise **not valid**, ground "parameters out of form", for every act asked.
- **VS-2** (MUST) The act asked about is an invoice (Money draft 15, "Invoice") whose `for` names V's root and whose `under` names V, the Terms that carry this power (Money rule 4; draft 26, 5.1.2). Another act, or another `for` or `under`: **not valid**, ground "not an invoice made for this vow under its Terms".
- **VS-3** (MUST) Its signer is `agent`. Otherwise **not valid**, ground "not the marketplace this power names". *No right to sell.*
- **VS-4** (MUST) Its `payee` is V's root (Money draft 15, "Invoice", `payee`: "for an invoice made for an agreement (rule 4), that agreement's root"). Otherwise **not valid**, ground "the payee is not the vow" (INFERRED: Money's table reads "or"; this cMIP allows only the root, so the money lands where V's own pointer says, and the fee and payouts are the split cMIP's, DubPay's).
- **VS-5** (MUST) **The price: copy and check.** V carries `amount`, and the invoice's `amount` names the same unit (the same Text act id, Money's **Unit**) and the same value. V with no `amount`: **not valid**, ground "the maker wrote no price to copy". Another unit or another value, higher or lower: **not valid**, ground "not the maker's price". *Outside what the agency allows.*
- **VS-6** (MUST) The invoice's `serves` names an act of **assent to V**: a Statement of kind `assent` whose `terms` names V, in its signer's own name (no `for`, no `under`, 5.6.3); and the invoice's `to`, where present, names that assent's signer. No `serves`, or one naming anything else (an assent to the agency agreement, to the marketplace's own Terms, or made for someone under a power): **not valid**, ground "an invoice for the vow serves a buyer's own assent to the maker's Terms". `serves` naming an act not held: **unchecked** (5.13.3). *The buyer's Terms are the maker's, never the marketplace's.*
- **VS-7** (MUST) The agency agreement `agency` is held; its Terms name V's signer (the maker) and `agent` among their parties as signers (§3.2); and they are complete: K2's check, or 5.4.1's default, answers valid. Not held: **unchecked**, ground "the agency agreement is not held". Not naming both: **not valid**, ground "the agency agreement is not between the maker and this marketplace". Not shown complete: **not valid**, **as shown**, ground "the agency agreement is not complete" (INFERRED: the missing assent may exist; a later verifier holding it may answer valid).
- **VS-8** (MUST) **The agency agreement was not ended when the invoice was made**, read as 5.6.4 reads an ending, from knots (§5.13), **as shown**. Where its K4 answers **valid** and the invoice is shown after the acts its answer names: **not valid**, ground "no right to sell: the agency agreement had ended". Where those acts are shown after the invoice, or its K4 does not answer valid: this rule holds. Where nothing orders them: this rule holds, **as shown**, with the note "not shown before or after the agency agreement's ending" (PROPOSAL, INFERRED: the buyer assented to the maker's own Terms, and the maker may knot or anchor the ending; friction F5). Where its K4 is **unchecked** and the invoice is not shown before the acts that would end it: **unchecked**, ground "the agency agreement's ending is unchecked".
- **VS-9** (MUST) Where VS-1 to VS-8 hold: **valid**, naming this cMIP, **as shown** (naming the keepers it rests on, or "the acts held"), with the agent, the agency and the invoice. The invoice then counts in V's name (5.6.1(b)), through V in its maker's (5.1.2), and never in the marketplace's own (5.6.3).
- **VS-10** (MUST NOT) Use this power for, or against, a buyer: it is given by V's known party and counts only in that name (5.6.1(b), 5.10.7); an invoice it counts is no act in the buyer's name, and changes nothing a filling has (5.10.6). It never changes V's Terms (5.5.1), and is never asked whether V or the agency agreement is ended (that is K4's).
- **VS-11** (SHOULD) Report the invoice with the power it was made under (V, the entry's position), the agent and the agency agreement, as 5.12.5 asks for a resolve (INFERRED by analogy).

**Answer words it gives** (§3.6): **valid**, **not valid**, **unchecked**; the qualifier **as shown**. Never **invalid** (no case of §4.4 is its), **fork** (the grammar's), **per clock** (it reads no clock) or **disputed** (the grammar's, 5.12.6). COUNTED: each is given by at least one vector. The vectors also give **not shown** under 5.6.4, beneath, marked so.

## 6. What it never does

The six guarantees §6 keeps beneath every cMIP (TRACED), and how this one leaves each whole (INFERRED):

- **Who signed** (§5.1, §5.4, §5.6, §5.7): it counts the invoice only in the name 5.6.1(b) gives, V's, never its signer's own (5.6.3); it never makes the buyer's assent a power, and never counts anything in the buyer's name.
- **What names what** (§5.13): it reads the buyer's assent only through the invoice's `serves`, the agency agreement only by its root, and order only from knots; a missing act stays **unchecked**.
- **A fork** (§5.12): a fork in the buyer's line, or in the maker's, is answered by the verifier before this cMIP is asked; it chooses no tip. (An invoice serving a stopped assent is not itself stopped: 5.12.3 lists `terms`, `under`, `relies_on`, not Money's `serves`. Session B's question 3 asks for K3 to ask whether an assent counts; until then this cMIP does not.)
- **The stated where** (§5.8): an act not at its where is not among the acts it is given; where an invoice made for V must be is open (session B's question 4).
- **An anchoring** (§5.8): it reads no clock.
- **The unknown party's protection** (§5.10, 5.5.3): the agency agreement's ending, and V's, never reach a buyer's filling (5.10.6); VS-8 only stops new invoices.

## 7. The header lines a client shows for it

By header draft 1's line ids (TRACED to its template): on V, **A1** (`parties`: the maker, `signer`; the buyer's role, `spot`), **A6** (`amount`), and this power's **D1** (`mspec … in powers`), **D3** (`Agreements K3`), **D4** (its fee, where its specification states one). On the invoice, read through Money draft 15's report, "For the header": **C2** (the marketplace), **C3** (`Money`, the invoice), **A6** (its `amount`), **M1** (`payee`: V's root), **C5** (`serves`: the buyer's assent).

**Lines a person needs to decide, which the header lacks** (INFERRED; friction F7):
- **A2 for Money's acts.** A2 reads "Agreements, Statement, `for` and `under`". An invoice's `for` and `under` (Money rule 4) have no line until the MICS makes them common fields (Money's report, "For the MICS", 1). The buyer cannot read "made for the vow, under its Terms" from the header.
- **The power's sort and parameters.** D1 shows the field, not the sort (Money's invoice) nor `agent` and `agency` (DubLaw's batch, question 23, already sent, asks for "a power's sort and positions").
- **The check's answer.** Whether this invoice counts in the vow's name is the verifier's, "shown by the client beside the line and never written in a header" (A2's own words). DubPay's seam: the buyer's client shows it before paying; DubWeb's screen.
- **That the price was copied.** A6 shows V's `amount` and the invoice's `amount` on two acts; nothing says they were checked against each other. The header's "Client conformance: matching" lets the client compare; VS-5 is what makes it a check.

## 8. Stand-ins

Each in its own file, labelled with the rule it waits for:
- `stand-ins/K-power-for-another-layers-act.md`: **stand-in: K, a power for another layer's act, waits for Agreements' form pass (MOR)** (draft 26, §4.2 `powers`, §4.1, 5.1.2, 5.6.1(b), §6 K3).
- `stand-ins/money-draft-15.md`: Money's invoice, receipt and invoice end, read in draft 15's field names, **waits for the MOR lead to take draft 15 in** (Money draft 15, rules 4, 7, 13, 14, 15; draft 14 is LATEST).
- `stand-ins/declaration-form.md`: **stand-in: declaration form, waits for Development** (5.8.6, §7).
- `stand-ins/working-names.md`: the cMIPs' names, **waits for Development** (5.2.1; a cMIP's spec hash).

## 9. Vectors

`vectors/vow-sale-power.json`: cases of acts in draft 26's field names (§4) and Money draft 15's ("Invoice", "Receipt", "Invoice end"), each with its question and expected answer, the rule named. Questions `k3`, `k3-buyer` (VS-10) and `k3-report` (VS-11) ask this cMIP; questions `purchase` ask the reading of `vow-marketplace-draft-1.md`, §3 to §5, built on it: the K3 answer, Money's (rules 7, 14, 15, read as `stand-ins/money-draft-15.md` says), in whose name the invoice counts, and the composite. No bytes: encoding 3's keys for the keepers' cMIP, the closing pointer and the price are open (its open items 14, 15, 21), and draft 15 has no encoding yet. Run: `node reports/dublaw/wave-4/V/checkers/vow-sale-power/check.mjs`. Counts in `report.md` (COUNTED).

## 10. Suite steps

v38 names `stand-in: vow marketplace` in its stand-ins list ("how a marketplace sells others' vows, where a publication names it (1)") and in one step, **9f**, "A worker's vow" (searched: "vow marketplace", "marketplace", "vow"; TRACED). With this cMIP in V's socket (INFERRED, each walked in the vectors where marked):

- **"A platform's publication sells her vow"**: **passes**, where her vow's Terms carry this power naming the platform and an agency agreement she signed: the platform's invoice counts in her vow's name (vs-ok, pu-with-k-settled).
- **"A publication by the platform alone selling her vow … pays her nothing (the stated cost)"**: **passes, by another road**: the platform's own Terms are its own; an invoice it makes for her vow without her power counts in no name the buyer agreed with (VS-3: vs-wrong-signer, pu-no-right-not-agent). What a buyer assented to under the platform's own Terms is the platform's.
- **"Her client flags a publication selling her vow that pays her nothing, "No owner""**: client conformance; the listing's check (`vow-listing-draft-1.md`, VL-4) gives the client the ground. DubWeb's screen.
- **The platform's share, 100,000 then 150,000, off the top; her owners' line**: **does not fit**: the fee and payouts are DubPay's split cMIP's (`stand-in: waterfall split`), not this cMIP's.
- **The ownership agreement, the stake, "a new publication pointing to it … closes it"**: **does not fit**: `stand-in: stake and transfer`'s, and the publication with versions is draft 24's model (5.5.1: no versions).
- **"A collective member's vow … for the collective"**: **does not fit**: who signs for a collective is 5.1.2's and the collective's cMIPs'.

The step's "Runs on" reads "`stand-in: vow marketplace` … where a marketplace names it"; under this text it is the vow that names the marketplace (in V's `powers`), not a publication of the marketplace's (friction F8).

## 11. Friction and breaking

Each with its rule and DubLaw's lean, INFERRED. `report.md` gathers them.

- **F1 (§4.2 `powers`, §4.1, §6 K3) — breaking.** A power's sort is a Statement kind or a K7 fingerprint; an invoice is neither. Written as draft 26 stands, a power whose sort names Money's invoice is "neither one of its words nor a fingerprint", so V would **not be an Agreements act** (§4.1, §4.4 case 1); and no power could count the marketplace's invoice in V's name (5.6.1(b): "those Terms give a power for acts of this kind"). Without K the core lacks any way for anyone but the payee to make an invoice that counts for an agreement, other than 5.1.2's fallback by every signer, which session B reads as not reaching another layer's act. *Lean*: K, as session B writes it (`k-in-bytes.md` §1); nothing new asked.
- **F2 (Money rule 7, rule 4).** "An invoice signed by anyone else is invalid", but rule 4 lets an invoice be signed "by whoever acts for it under those Terms", and "Money reads no power". An invoice the marketplace makes for V with no right to sell: is it Money-**invalid** (rule 7), or **shown**, settled or not, and counting in no name (DubPay's reading 3)? Two honest readers differ. *Lean*: DubPay's reading 3; rule 7's "invalid" only for a signer who claims no `for` and `under` and is not the payee (vector pu-without-k-market-signs-for-maker). Question 1.
- **F3 (5.9.2, Money rule 15).** "It is held once: the payment matches the Terms." With K, the price is said twice (V's `amount`, the invoice's) and VS-5 checks the copy; Money's report ("For Agreements", 1) says 5.9.2 points at a Money rule that cannot exist. *Lean*: the match is this cMIP's to state, as here, until the form pass writes 5.9.2 anew.
- **F4 (§6 K3's "Accepts", 5.8.6).** VS-7 and VS-8 need another agreement's completion and K4 answer; §6 gives K3 "the Terms that give the power; the act asked about". "The acts held" cover the acts, not another task's output. *Lean*: the same as E's F2: a declared input; question 2.
- **F5 (5.6.4, 5.13.4).** An invoice with no order against the agency agreement's ending: valid (VS-8, the buyer's side) or not. 5.6.4 answers **not shown** for V's own ending in the same case; this cMIP answers otherwise for the agency's. Two honest readers differ. *Lean*: valid, as shown, with the note; the maker knots its ending (a closing pointer whose `relies_on` names the last invoice) or names a clock.
- **F6 (5.6.4's answer word).** "It does not count where it is shown after such acts": §3.6 gives no word for "does not count". The vectors answer **not shown**, naming 5.6.4, beneath. *Lean*: as written; the companion could say so.
- **F7 (header).** Section 7's four lines.
- **F8 (v38 9f).** v38 has the marketplace's publication name the stand-in; draft 26 lets only the vow's own Terms give a power over the vow's invoices (5.6.1(b)). *Lean*: the step reread at v39 with "the vow names the marketplace".
- **F9 (Money rule 14).** Who closes the marketplace's invoice: "the invoice's signer", read as the bytes' signer (the marketplace), so K is used once per buyer; or only an invoice end made for V under its Terms, so K is used twice (DubLaw's I2-recheck, point 4). Session B lists it "Not decided", Money's. *Lean*: the bytes' signer (vectors pu-with-k-settled, pu-ie-by-maker); not asked again.
- **F10 (5.12.3, Money's `serves`).** Two invoices serving one assent are both valid here, and nothing stops a buyer paying both. Session B's "Two invoices for one assent" covers it. *Lean*: the buyer's client shows both (DubWeb's); no rule here.

## 12. What changed

A new text. It replaces none.
