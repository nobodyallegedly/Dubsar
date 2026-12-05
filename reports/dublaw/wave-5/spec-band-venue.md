# Spec BV: the band and the venue

*DubLaw, 2 December 2026 (Fable 5.2). Author: Nobody, allegedly. CC BY 4.0. A spec for a building session (Opus 5.5): build exactly this; where it cannot be built on the texts as pinned, stop at that point, say so, and build the rest. Never improvise a rule, a field or a parameter. Every choice is DubLaw's proposal, INFERRED in the texts unless a rule is named.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

**Ground:** `ground-p18.md`, beside this file. Form: `docs/dubs/cmip-form.md`. Read as models and neighbours: `reports/dublaw/wave-4/B/ending-k-of-n-named.md` (rules KN-R1 to KN-R12; written before P18, so its `under` is read as gone), `reports/dubpay/wave-4/D/party-agreement-payouts/party-agreement-payouts-draft-1.md` (its section 11's five questions), `seams.md` beside this file (sections C and E), DubPay's plan (PR 49, `reports/dubpay/wave-6/plan.md` at `77a2c53`), and the companion's scenario 8.42, which is this case.

**The case, in plain words.** A band is an agreement B (its members the signers). A venue W makes a deal V with the band: V names W as a signer and B, by its root, as a party. Two things can go wrong at the end. (1) The band dissolves and can sign nothing more, so by default the venue can never dissolve V. (2) The band dissolves while the venue still owes it: acts for B then count for nothing, and V's line to the band can never be met (DubPay's finding; 5.5.3 reads only obligations "under it").

**The answers.** (1) is the venue's: V's ending condition names the venue alone (`ending-k-of-n-named`, k 1); the band is protected by 5.5.3, not by a signature, since V is not dissolved while a sum owed to the band is not met. (2) is the band's: B's ending condition answers **not valid** while an engagement B recorded is not dissolved. Three texts.

## 1. `engagement-draft-1.md`: a K7 kind

A Statement made within B (its `terms` B's Terms), by which B records that it has entered a deal.

- **Task** K7; **socket** a Statement's `kind`. No `content` (the kind requires none; a `content` present is out of form).
- **EG-1** (MUST) `relies_on` names exactly one act: a Terms act that names B, by its root, among its parties. Otherwise **not valid**, "no deal named". That Terms act not held: **unchecked**.
- **EG-2** (MUST) It counts only as B's signature (5.1.2): `for` names B's root, and B's Terms give a power whose sort is this kind and whose cMIP answers valid, or every signer of B signed the same act. Made in a signer's own name, with no `for`: shown as that signer's act, **not valid** as an engagement.
- **EG-3** (MUST) It states one thing: B is engaged under the Terms it names, from this act on, until that agreement is dissolved. It declares that it is no contest, would not dissolve B, and gives no power (K7's three questions, §6).
- **EG-4** (MUST) Readers: an ending condition (K4), a completion (K2), clients. Each reads the Terms it names, by fingerprint, never anything else.
- **EG-5** (MUST NOT) Open, meet or move any obligation; say anything of the deal's own state.
- **EG-6** (MUST) It counts only at the where B's Terms state (5.8.2), and not if made after B is dissolved (5.5.3).

## 2. `ending-not-while-engaged-draft-1.md`: a K4 ending condition, for the band's Terms

- **Task** K4; **socket** `condition`.
- **Parameters:** `k` and `named`, exactly as `ending-k-of-n-named` gives them (cite its §2); `engagement`, the K7 fingerprint of the engagement kind.
- **NE-1** (MUST) Parameters out of form: as KN-R3, cited; an `engagement` that is no fingerprint likewise.
- **NE-2** (MUST) The signatures: at least `k` of the parties `named` have a signature counted on one ending, read exactly as KN-R1, KN-R2 and KN-R4 to KN-R6 read it, restated here on `for` alone (no `under`). Not met and an act not held could still meet it: **not shown**, as KN-R9.
- **NE-3** (MUST) The engagements: for every Statement of the `engagement` kind held that counts (EG-1, EG-2, EG-6), the agreement it names is **dissolved** (5.5.3). One that is not dissolved: **not valid**, the ground that engagement act, "an engagement is open". One whose dissolution is **not shown**: **not valid**, the same ground, "not shown as dissolved". One whose Terms, or whose answer, the verifier lacks: **unchecked**.
- **NE-4** (MUST) Valid: NE-2 met and NE-3 met for every engagement held: **valid**, naming this cMIP, **as shown**: "no open engagement is held" is an answer of absence, never a proof that none exists (5.5.3, "Answers of absence").
- **NE-5** (MUST) Two endings: as KN-R8, with 5.5.5's sentence now pinned: two attempts ordered both ways by their signers' own lines are a **fork**, unless a clock orders them.
- **NE-6** (MUST NOT) Reach a filling (KN-R12, cited); count an engagement made in a signer's own name; read the deal's obligations itself.
- **The breaking point, to build on a stand-in and report as breaking.** K4's row lets a condition ask only "whether another agreement's ending condition is met", not whether that agreement is **dissolved**. A venue that alone meets V's condition while it still owes the band would then free the band to dissolve while owed. NE-3 needs the deal's dissolution (5.5.3: condition valid and no open obligation not met). Build NE-3 on `stand-ins/dissolved-answer.md`: the verifier's own 5.5.3 answer for the named agreement, given to the condition. Write the question for the MOR lead: may K4 ask, from the acts held, whether another agreement is dissolved? *DubLaw's lean:* yes; one phrase in K4's row. Gate: his line "if openobligations are not met, agreement cannot be disolved" says what dissolved means, not what a condition may ask.

## 3. `band-and-venue-we-offer.md`: a page, not a cMIP

How the two agreements are put together from texts that exist, each named by its file, with what is still a stand-in. In this order:
- **B, the band's Terms:** the members as signers; `condition`: `ending-not-while-engaged`; `powers`: one of sort `assent` and one whose sort is the engagement kind, each with a K3 cMIP that says who may sign for the band (a manager who is no party, as scenario 8.42, or none: then every member signs, 5.1.2). The K3 cMIP is a stand-in (`stand-ins/who-may-sign.md`).
- **V, the deal:** W a signer and author; B a party, by its root; `completion`: a cMIP asking W's assent and B's, B's assent naming in `relies_on` an engagement that names V (a stand-in, `stand-ins/completion-with-engagement.md`: by default a party named as an agreement is not counted, scenario 8.42); `condition`: `ending-k-of-n-named`, `named` the venue alone, `k` 1; `body`: DubPay's payouts to a party that is an agreement and its obligations part, cited, not written.
- **The order of signing**, act by act, with `for` on each act made for B and none elsewhere.
- **What each side reads before signing** (the header's lines by id, and what the header lacks): the venue, that the band's condition holds the band open while V is; the band, that the venue alone can meet V's condition and that 5.5.3 keeps V open while the band is owed.
- **The four points** of DubPay's text (B signed; a payment due; the band dissolves; the venue unable to end by default), each answered with the rule that answers it.
- **DubPay's five questions** (its section 11), each answered as `seams.md` section C answers it, corrected where NE-3 changes it.
- **What it does not give:** a band that records no engagement is held by nothing; the completion stand-in is what makes the record a condition of the deal.

## 4. Stand-ins, vectors, checker, report

`stand-ins/`: `declaration-form.md`, `kinds.md` (`kind:test-engagement`), `dissolved-answer.md`, `who-may-sign.md`, `completion-with-engagement.md`, `test-identities.md`. No bytes; test names only.

`vectors/engagement.json`, `vectors/ending-not-while-engaged.json`, in draft 26 §4's field names. At least: every fault of EG-1 and EG-2 (two acts named; a Terms act not naming B; not held; no `for`; `for` a signer's identifier, **not an Agreements act**; `under` present, the same; a power lacking and one member missing; a manager under the power); an engagement after B is dissolved; not at the where. For the condition: no engagement held (**valid**, as shown); one open (**not valid**); one whose deal is dissolved (**valid**); one whose deal's condition is met and an obligation is not met (**not valid**, on the stand-in); the deal's Terms not held (**unchecked**); two engagements, one open; an engagement in a member's own name (ignored); `k` not reached (**not shown**); parameters out of form; two endings ordered both ways by their signers' lines (**fork**), the same with a clock (ordered, no fork), and at one point of the clock (the clock's to order); the companion scenario walked whole: the venue ends V while the fee is held (**not dissolved**), the fee is released (**dissolved**), then the band's condition answers **valid**. Every rule named by a case.

`tools/dublaw/wave-5/band-venue/check.mjs`: Node, no dependency; first lines say it checks the texts' rules against the vectors and is not a verifier of the core; prints cases, matches, words given, rules named; runs at least one planted wrong expectation and shows it is caught.

`report.md`: plain words first; what was written; counts with the command (a count is not a check); v38's steps that name the band, the venue or an ownership agreement as a party, each pass / fits in part / does not fit; friction and breaking, the K4 point first; one batch of questions for the MOR lead through the gate (MOR `docs/lead/principles.md` at `a6ef4e61`); nothing for Nobody, allegedly, unless one passes, and then at most one.
