# The buyer's contest, draft 1

*Part 1, the title; part 2, the warning, below; parts 3 to 13 as `docs/dubs/cmip-form.md` numbers them.*

*Built on Agreements draft 26 (MOR `d631e7136c764c5d18f07546eb8cea05ff7e7556`, `docs/agreements-from-scratch/draft-26.md`, SHA-256 `f116472df7d9aa6d6e961ae95dccd3ccb74a06ff47785e785ef36fc1223fbe75`, checked), a draft, not a frozen core; with Money draft 15 (MOR `50dc49b6`, SHA-256 `4f324c59…88f8`, checked), also a draft.*

*DubLaw, wave 5, session C, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A proposal: nothing in it is chosen. Built to DubLaw's spec C (`reports/dublaw/wave-5/spec-contests.md` on `claude/dublaw-w5-endings` at `e75d17d`), which takes DubPay's answers B5 to B7 (`reports/dubpay/wave-6/seam-dublaw.md` on `claude/dubpay-w6-plan` at `d214099`). Also read: the header draft 2 (MOR `54e5566a`, SHA-256 `7c73a115…d0d7`, checked), the freeze test suite v38 (MOR `c894ab4c`, SHA-256 `18d5f16b…517d`, checked), MOR main `76f1144a` (`docs/lead/principles.md`, `docs/lead/what-stands-now.md`, `docs/decisions.md`, `docs/lead/notes/2026-12-02-answers-dubsar-two-reports.md`). Marks: TRACED (to a numbered rule of a pinned text, quoted short), COUNTED (by the checker, rerunnable), INFERRED (DubLaw's proposal).*

> **Warning. Agreements is not to be used bare.** (draft 26, §0)
>
> His words (`docs/decisions.md`): "This version of agreements is not to be used bare. Big warning needs to be placed on it." and "If agreements it’s always a cMIP"
>
> This kind is a draft, built on a draft. Do not rest a refund, a release or anything of value on it.

**In plain words.** A buyer paid and says she did not get what was agreed. She signs a contest: a statement within the agreement, naming her own assent to its Terms and the receipt of the payment for that assent, and saying why (`not_delivered`, `not_as_agreed`, `other`) and what she asks (a refund, or an amount). The contest decides nothing and moves nothing. It counts only if she is a known party, or holds a filling the spot's cMIP answers valid. A receipt shows the payment was for her assent, never that she paid it; who is owed a refund is Money's. While her contest is undecided, the Terms' body should read it as an obligation not met, so the agreement cannot be dissolved.

## 3. The task it plugs into

- **Task:** K7, Kind (draft 26, §6). **Socket:** a Statement's `kind`, where it is a fingerprint (§4.3). TRACED.
- **Its one question** (§6, quoted): "What does a Statement of this kind state, and which cMIPs read it?"
- **It declares itself a contest.** §4.3, `kind`, quoted: "A Statement of a K7 kind whose cMIP declares it a contest is read under 5.14.1's standing". So this kind is a contest, and 5.14.1 reads it. TRACED. This answers finding C1 of DubLaw's `reports/dublaw/wave-4/I/line-14-contest.md` ("no task reads what a contest of kind `contest` says"): at the pin, a K7 kind that declares itself a contest is the way, and this text is one.
- One cMIP, one task, one socket. What BC-9 proposes for the body is a part of a K1 cMIP, not this kind's; it sits in `stand-ins/obligation-part.md`.

## 4. Parameters

None of its own. K7 accepts "the `kind` fingerprint, the Statement's `content`" (§6), and no parameter. TRACED. The Terms' settings (a judge, `contest_window`) reach it through the cMIPs that read it (BC-10). INFERRED.

**`content`** (inline, a closed map; INFERRED, from the spec):

| Key | Type | Meaning |
|---|---|---|
| `ground` | one of the words `not_delivered`, `not_as_agreed`, `other` | why the buyer contests |
| `asks` | the word `refund`, or `{amount}`: an amount in Money's form, `[unit, value]` (Money draft 15, "The data each act carries"; `stand-ins/money-draft-15.md`) | what she asks |
| `words` | optional; the fingerprint of a Text act | her account in words; no cMIP reads it (BC-10) |

Nothing else.

## 5. Accepts and produces

- **Accepts** (§6's K7 row, TRACED): "the `kind` fingerprint, the Statement's `content`"; and, as every cMIP, "its own parameters, the acts held, and the answers of the clock" (§6's opening). **Needs more, named:** the acts its fields name: the receipt in `settlement`, the invoice that receipt `answers`, the assent in `relies_on`. They are named by fingerprint in fields (§6's K7 row: "Acts it relies on are named in a field (§5.13), never in `content` alone"), never "the acts held": the MOR lead's guards' reasoning, kept "for any cMIP whose answer feeds another's" (note of 2 December, §3). BC-3 is that rule here. TRACED.
- **Produces** (§6's K7 row): "the meaning of `content`, and how cMIPs may read it; among them … whether it is a contest (5.14.1)". Here: that it is a contest; the **matter** (BC-5); whom it reaches (BC-6); which cMIPs may read it (BC-10). Its check under this cMIP is answered **valid** or **not valid**, naming this cMIP, or **not shown** or **unchecked** where BC-4 or §3.6 say so. INFERRED, from the spec.

## 6. What it declares it needs

In plain words; the form is Development's and not written: `stand-ins/declaration-form.md`, labelled "stand-in: declaration form, waits for Development". **No clock** for the kind; **no keeper**. The body's part (BC-9) needs a clock where `contest_window` is set (5.8.6). Beyond §6's K7 row: the acts its fields name, and, for the cMIPs that read it, the spot's K5 answer for its signer.

## 7. The rules a verifier applies under it

**Beneath** (the grammar's, applied first, not this cMIP's; TRACED): an act whose `previous` names, among the acts held, anything not its signer's within this agreement is **invalid** (5.7.1); two acts of the signer within the agreement naming the same `previous` are a **fork** (5.7.2), and neither counts; the kind's cMIP not held: **unchecked** (§6: "where the verifier lacks that cMIP, the answer is unchecked"); an act not at the stated where is no act of the agreement (5.8.2).

**Order** (INFERRED, as §4.4 orders faults): BC-1, then BC-3, then BC-4, then BC-5; the first fault found is the answer. Standing (BC-2) is a separate question: a contest out of form is still shown, and still counts by standing.

Each answer names "the buyer's contest, draft 1" (in the vectors, `kind:test-buyers-contest`).

- **BC-1** (MUST) `content` is as part 4 gives it; otherwise the Statement is **not valid** as a contest of this kind, "content out of form". It is still shown as its signer's act. INFERRED (the spec), TRACED beneath to 5.14.1: "It is its signer's word".
- **BC-2** (MUST) It declares itself a contest: it counts as an act of the agreement only by 5.14.1's standing: a known party, or the holder of a filling the spot's cMIP answers **valid**; without that cMIP, **unchecked**; anyone else, **not shown** as an act of the agreement, naming 5.14.1. TRACED: 5.14.1, "only where the one in whose name it is made … is a known party of the agreement (§3.2), or holds a filling of one of its spots that the spot's cMIP answers valid"; "a verifier answers not shown for it as an act of the agreement, naming 5.14.1".
- **BC-3** (MUST) Its `settlement` field (draft 26 §4.3, 5.9.1) holds the act id of one Money receipt, and its `relies_on` names exactly one act: an assent signed by the contest's signer within the same Terms. Otherwise **not valid**, "what is contested is not named". The Money act is a **receipt** everywhere; `settlement` is only draft 26's field name (DubPay's B6). TRACED: §4.3, `settlement`: "fingerprint of a settlement this act is tied to"; 5.9.1, "This field is where Money's proof plugs into Agreements". The rest INFERRED (the spec). An act its fields name that is not held: **unchecked** (§3.6: "an act named in a field that it does not hold"), for the assent here, for the receipt under BC-4. A `settlement` naming a held act that is not a receipt: **not valid**, as above (INFERRED).
- **BC-4** (MUST) The receipt is the payment **for** that assent where it `answers` an invoice that `serves` the assent (Money rule 13) and the invoice is valid by Money rule 7. It is never proof that the signer paid: a receipt carries "nothing more of the payer" (rule 12), and anyone may pay an invoice. That is enough for the matter; standing stays BC-2's (K5 answers, since `serves` is a name any signer may write: the MOR lead's finding 11). The receipt or invoice not held: **unchecked**. Held, and the invoice serves another assent or the Terms only: **not shown**, "the receipt is not shown to be the payment for this assent". To whom a refund is owed is Money's (rule 16, the refund route of a receipt the payer brought in) and DubPay's cMIP's, never this kind's. TRACED: Money rule 13, "the receipt names the invoice, the invoice names the Terms or assent"; rule 12, "nothing more of the payer"; rule 7, "An invoice signed by anyone else is invalid"; rule 16. Two readings DubLaw adds, INFERRED: a receipt that answers no invoice ("shown, answering nothing", rule 13), and an invoice invalid by rule 7, are each answered **not shown** with the same reason.
- **BC-5** (MUST) The matter it states is the triple (receipt, `ground`, `asks`). Two contests by one signer naming the same receipt are the same matter; the later is shown, and adds nothing. A contest that passes BC-1, BC-3 and BC-4 is **valid**, naming this cMIP, with its matter; the later of two on one receipt (shown after the earlier, 5.13.4) is **shown**, **as shown**, "the same matter as" the earlier, "adds nothing". INFERRED (the spec); the order TRACED to 5.13.4: "A verifier MAY give that order as shown".
- **BC-6** (MUST) Whom it reaches: the known parties of the Terms, and the judge where the Terms give a power whose sort is a decision kind. Never another filling's holder. TRACED: 5.10.6, "No new agreement, no closing pointer, and no act that would dissolve the agreement reaches a filling in any way"; 5.14.1, "whom it reaches, are a cMIP's". The list, INFERRED.
- **BC-7** (MUST NOT) Decide anything, move or hold anything, or change any answer of the grammar. `asks` above what the receipt shows moved is shown as asked; the judge's and Money's rules bound it. TRACED: 5.14.1, "It changes no answer of these grammar rules, but as any act of its signer's line does".
- **BC-8** (MUST) After the agreement is dissolved it is still shown and counts by standing (5.14.1); a decision under a power of the dissolved Terms does not count (5.6.4). This is why the Terms' body SHOULD read an undecided contest as an obligation not met (BC-9): while one is open, the agreement is not dissolved, and the judge's power still counts. TRACED: 5.14.1, "whether the agreement is dissolved or not, and it is shown either way"; 5.6.4, "it counts if it was made before the agreement was dissolved, and not if it was made after". *Coming, labelled as coming:* the MOR lead takes 5.6.4's seam as found, to be read "against the dissolution" (5.5.3) in Agreements' next pass (note of 2 December, 2.10); this text cites 5.6.4 as pinned.
- **BC-9** (SHOULD, for the body's cMIP; a proposal at the seam) A counting contest of this kind, anchored within the Terms' `contest_window` of the receipt and not decided, is an open obligation **not met**: the agreement is **not dissolved** (5.5.3). Only a contest with standing (BC-2) is one. A window needs a clock (5.8.6): Terms that name none have no window, and an undecided contest then stays not met until a decision or the contest signer's own release; a client SHOULD show this before anyone signs such Terms. The states after a decision (met, or not met until the refund or a release) are DubPay's part, cited from `seam-dublaw.md` B7, not written here. The part's form: `stand-ins/obligation-part.md`. TRACED: 5.5.3, "If open obligations are not met, the agreement cannot be dissolved"; 5.8.6, "A condition in time that names no clock the Terms state … the Terms are invalid". The rest INFERRED (DubLaw's, agreed by DubPay).
- **BC-10** (MUST) **Which cMIPs may read it** (K7's "how cMIPs may read it"): a judge (K3, a decision kind), a release kind (DubPay's), an ending condition (K4), the body's obligation part (K1). Each reads the matter, never `words`. TRACED: §6's K7 row, "how cMIPs may read it". The list, INFERRED.

## 8. What it never does

The guarantees §6 keeps beneath every cMIP (TRACED: "who signed …, what names what …, a fork …, the stated where …, an anchoring …, dissolved or not dissolved, and met or not met (5.5.3), and the unknown party's protection (5.10.6)"), and how this kind leaves each whole (INFERRED):

- **Who signed:** it counts only in the name 5.14.1 gives it; it reads the assent's signer, never the receipt's, as the contest's party (BC-4).
- **What names what:** it reads the receipt in `settlement` and the assent in `relies_on`, and the chain receipt → invoice → assent in Money's fields; never `content` as a naming.
- **A fork:** a fork in the signer's line is answered **fork** beneath, and the kind is not asked.
- **The stated where:** a contest not at the where is no act of the agreement (5.8.2).
- **An anchoring:** BC-9's window reads only anchorings to the Terms' clock (5.8.5), **per clock**.
- **Dissolved or not, met or not met:** it decides neither; its BC-9 proposal is a K1 part's reading, and 5.5.3 joins it.
- **The unknown party's protection:** it reaches no filling's holder (BC-6), and asks nothing of one.

## 9. The header lines a client shows

By header draft 2's line ids (TRACED):
- **On the Terms:** A1 (`parties`, the spot), A3 (`ending`), A4 (`clock`), A6 (`amount`), A7; the body's D1/D3/D4/D5 group (D5 shows `contest_window` as the K1 cMIP's own translation gives it); a decision power's D group (D1 `in powers, entry n, sort` and the decision kind's cMIP).
- **On the contest:** C2 (who signed), C3 (`Agreements, Statement`, then `under` and this kind's cMIP), C4 (through `terms`), C5 (`terms`; `relies_on` written `relied on`, the assent; `settlement`, the receipt); A2 where it carries `for`.
- **On the receipt and the invoice:** C3 (`Money, Receipt`, `Money, Invoice`), A6 (`amount`), M1 (`receiver`), M2 (`refund route`, where present), M3 on the invoice: **"serves your assent"**, never "you agreed" (the MOR lead's finding 11, for the header's next pass; header draft 2's M3 still reads `you agreed to this`).

**Lines a person needs that the header lacks** (INFERRED): that this kind is a contest: C5 writes a `terms` entry as `contested` only "on a Statement of kind `contest`", and C3 shows a K7 kind only as `under` and its cMIP (friction F7); the contest's `ground` and `asks` (its `content`; no line shows content); whether the contest keeps the agreement open (BC-9's answer, the verifier's, shown beside the A3 line, never in a header).

## 10. Stand-ins

Each in its own file under `stand-ins/`, labelled with the rule it waits for:
- `declaration-form.md`: Development's form (draft 26, §7, third line).
- `kinds.md`: the kinds' fingerprints (Development's naming; §3.1, **cMIP**).
- `money-draft-15.md`: the receipt, the invoice, `answers`, `serves`, the amount form (Money draft 15's keys, the encoding's; Money draft 15 not yet LATEST).
- `obligation-part.md`: BC-9's part, carried by the body (draft 26, §7, fourth line, "How a cMIP names a part").
- `test-identities.md`: names, the clock and anchorings (§4.1's encoding; §7's first two lines).

## 11. Vectors

`vectors/buyers-contest.json`: 43 cases, 57 questions (COUNTED by the checker). Run from the repository root: `node tools/dublaw/wave-5/contests/check.mjs`. Every rule BC-1 to BC-10 is named by at least one case; the answer words given are **shown**, **not shown**, **unchecked**, **invalid**, **valid**, **not valid**, **fork**, and 5.5.3's **not met** for the K1 part (COUNTED). No bytes: acts are in draft 26 §4's and Money draft 15's field names; their keys are the encoding's. Identities are test names. A count of cases is not a check of the core: it says the text and its vectors agree, nothing more.

## 12. Suite steps

v38 at `c894ab4c` names **no stand-in for a contest** (its "Stand-ins" list has fourteen; none is one; COUNTED by reading the list, TRACED). The steps that name a buyer's contest, with this kind in the socket (INFERRED, vectors named):

- **Core components, Agreements: "A buyer's contest of their purchase"** ("shown beside the purchase, changing no payment, refund, delivery or verdict; the same contest signed by anyone else shows nothing"): **fits in part.** Shown and changing nothing: passes (BC-7, BC-2; `b-filling-counts`, `b-asks-above`). "Anyone else … shows nothing": under 5.14.1 it is shown as its signer's act and **not shown** as an act of the agreement (`b-stranger`). "Their payer's claim of the payment" is Money draft 14's; here, a receipt in `settlement` (BC-3).
- **2.4l** (a buyer through a route; "the conversion service's contest naming its own claim of the last hop shows nothing"): **fits in part**: the service holds no standing (BC-2); the route's receipts and claims are Money draft 14's, and which receipt is the payment for the buyer's assent is BC-4's chain under draft 15.
- **9.6** ("A purchase the buyer contests, by a contest naming their claim, is shown beside it, changing nothing", after an ending): **passes** (BC-8, BC-7; `b-after-dissolution`). Under BC-9, a contest made *before* the ending with standing, inside the window, would have kept the agreement from dissolving: a reading v38 does not have.
- **Core components, Envelopes: vows, "contested (the buyer's contest, naming the sale …)"**: **does not fit**: a vow and its sales are held (DubLaw's file, "Held").
- **Core components, Agreements: "the contest (§5.11)"**: **does not fit**: §5.11 left the core (draft 26, "Numbering").
- **Core components, Agreements: the negotiation record, "standing to contest; a contest changes nothing"**: **fits in part**: standing (BC-2) and "changes nothing" (BC-7) pass; the negotiation record is no contest kind of this text.

## 13. Friction and breaking

Each with its rule and DubLaw's lean, INFERRED.

- **F1 (5.5.3, 5.14.1): two readers differ.** 5.5.3: "Nothing made within an agreement after it is dissolved counts under it." 5.14.1: a contest "is shown either way" and counts by standing. BC-8 follows 5.14.1, as the spec says; another reader would let 5.5.3 cut a contest made after the dissolution. *Lean:* 5.14.1, the particular rule, governs contests; one clause in 5.5.3 ("but as 5.14.1 says") would settle it. For the MOR lead.
- **F2 (5.6.4): BC-8's cost.** A decision made after the dissolution does not count, so a contest made after it can be shown and never decided under those Terms. BC-9 is the answer at the seam: an undecided contest with standing keeps the agreement from dissolving. 5.6.4's coming reading (the note's 2.10) does not change this.
- **F3 (DubLaw A's 4): a stated cost, not a finding.** Whoever pays a dissolved offer holds no filling, and their contest does not count (BC-2): the MOR lead's answer of 2 December, "a stated cost, for the companion; the header's 'dissolved' is what a payer sees before paying".
- **F4 (BC-9, 5.5.3): an open end, a cost.** With no clock there is no window: an undecided contest with standing keeps the agreement open until a decision or the signer's release. Stated, with a client's warning before signing (BC-9). His line covers it: "if openobligations are not met, agreement cannot be disolved".
- **F5 (5.8.5): breaking for BC-9's window.** The window runs "of the receipt", but 5.8.5 anchors "an act that names a clock", and a Money receipt names none: draft 26 gives no anchoring of a Money act to the Terms' clock. The vectors give it by hand (`stand-ins/test-identities.md`). *Lean:* Agreements' next pass says how an act answering an agreement (a receipt through its invoice) is anchored to its clock, or the window runs from the assent's anchoring; the core's word.
- **F6 (BC-4, Money rules 5, 9, 11): two readers differ.** BC-4 asks the chain receipt → invoice → assent and rule 7, not whether the receipt is valid (its rail's answer, rule 5's pot). A receipt whose proof fails still names a matter. *Lean:* as written: the contest names what is contested; whether money moved is the judge's and DubPay's to read.
- **F7 (header C3, C5): misleads.** C5 writes `contested` only for a Statement of kind `contest`; a K7 contest kind's `terms` entry reads as a plain naming, and its `relies_on` entry as `relied on`. A reader cannot see from the header that this act is a contest. *Lean:* C5 writes `contested` for any Statement whose K7 kind declares a contest (§4.3).
- **F8 (§4.3, "An author's first act").** An author's assent is the Terms act itself. An author who contests names the Terms in `relies_on`, and an invoice serving the Terms then serves "the assent" and "the Terms" at once. The checker reads the Terms act as that author's assent (§3.1, **Assent**); no vector walks it. *Lean:* as written; a seller rarely contests her own sale.
- **F9 (BC-5): a seam inside the spec.** BC-5 calls the matter the triple, then makes any two contests on one receipt the same matter, whatever their `ground` or `asks`. Built on the second sentence (`b-same-receipt-other-ground`). *Lean:* the second; a buyer who wants another ask contests by a new act only where a decision allows it.
- **F10 (BC-4's two added readings).** "Answers no invoice" and "invoice invalid by rule 7" have no answer word in the spec; given **not shown**, with BC-4's reason (part 7). Another reader might answer **not valid**.

## Licence

CC BY 4.0 (`README.md`). Author: Nobody, allegedly.
