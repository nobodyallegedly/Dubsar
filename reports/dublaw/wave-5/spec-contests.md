# Spec C: the buyer's contest and the baker's contest, two K7 kinds

*DubLaw, 2 December 2026, in its own window (Fable 5.2). Author: Nobody, allegedly. CC BY 4.0. A spec for a building session (Opus 5.5): build exactly this; where it cannot be built as written, stop and say so, never improvise. Every choice is DubLaw's proposal, marked INFERRED in the texts unless a rule is named. The lead settled (2 December, 14:12): build the two contest kinds now. DubPay answered `seams.md` B5 to B7 (Dubsar PR 49, `reports/dubpay/wave-6/seam-dublaw.md`, `d214099`; read it whole): agreed, and taken into BC-3, BC-4 and BC-9 below. Money's own forms still sit in the stand-in files named.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

**Ground.** Agreements draft 26 at MOR `d631e7136c764c5d18f07546eb8cea05ff7e7556` (SHA-256 `f116472d…fbe75`, as PINS.md); Money draft 15 at `50dc49b6…` (`4f324c59…88f8`); the header draft 2 at `54e5566a…`. Form: `docs/dubs/cmip-form.md`, thirteen parts. Models to follow for shape: `reports/dublaw/wave-4/I/judge-draft-1.md`, `reports/dublaw/wave-4/E/buyer-spot-draft-1.md`.

**What the pin already settles** (TRACED, §4.3): "A Statement of a K7 kind whose cMIP declares it a contest is read under 5.14.1's standing". So each kind below is a K7 cMIP that declares itself a contest. Finding C1 of `wave-4/I/line-14-contest.md` is answered; say so.

**The MOR lead's answers of 2 December** (MOR main `76f1144a`, `docs/lead/notes/2026-12-02-answers-dubsar-two-reports.md`, read whole; the lead's, to check). Three bear on these texts, each to be cited where it applies:
- "DubLaw A's 4": whoever pays a dissolved offer holds no filling and their contest does not count: a stated cost. A vector case, answered by BC-2 (**not shown** as an act of the agreement), and a line under "Friction and breaking" naming it a stated cost, not a finding.
- 2.10, the seam inside 5.6.4: to be read "against the dissolution" (5.5.3) in Agreements' next pass. BC-8 and KC-8 cite 5.6.4 as pinned and note the coming reading in one line, labelled as coming.
- Its finding 11: `serves` is anyone's to write; the header says "serves your assent", never "you agreed". BC-4 reads `serves` on an invoice signed by its payee (Money rule 7); part 9 (header lines) uses "serves your assent".
- The guards' reasoning, kept by the MOR lead "for any cMIP whose answer feeds another's": inputs are signed acts named by fingerprint, never "the acts held". BC-3 and KC-3 are that rule here; say so.

## 1. The buyer's contest (`buyers-contest-draft-1.md`)

**Task** K7. **Socket** a Statement's `kind`. No parameters of its own (K7 accepts the fingerprint and `content` only); the Terms' settings reach it through the cMIPs that read it.

**`content`** (inline map, closed): `ground`: one of `not_delivered`, `not_as_agreed`, `other`; `asks`: `refund` or `{amount}` in Money's amount form (stand-in); `words`: optional, the fingerprint of a Text act. Nothing else.

**Rules.**
- **BC-1** (MUST) `content` is as above; otherwise the Statement is **not valid** as a contest of this kind, "content out of form". It is still shown as its signer's act.
- **BC-2** (MUST) It declares itself a contest: it counts as an act of the agreement only by 5.14.1's standing (a known party, or the holder of a filling the spot's cMIP answers **valid**; without that cMIP, **unchecked**; anyone else, **not shown** as an act of the agreement, naming 5.14.1).
- **BC-3** (MUST) Its `settlement` field (draft 26 §4.3, 5.9.1) holds the act id of one Money receipt, and its `relies_on` names exactly one act: an assent signed by the contest's signer within the same Terms. Otherwise **not valid**, "what is contested is not named". (The Money act is a **receipt** everywhere; `settlement` is only draft 26's field name: DubPay's B6.)
- **BC-4** (MUST) The receipt is the payment **for** that assent where it `answers` an invoice that `serves` the assent (Money rule 13) and the invoice is valid by Money rule 7. It is never proof that the signer paid: a receipt carries "nothing more of the payer" (rule 12) and anyone may pay an invoice. That is enough for the matter; standing stays BC-2's (K5 answers, since `serves` is a name any signer may write). The receipt or invoice not held: **unchecked**. Held, and the invoice serves another assent or the Terms only: **not shown**, "the receipt is not shown to be the payment for this assent". To whom a refund is owed is Money's (rule 16, the refund route of a receipt the payer brought in) and DubPay's cMIP's, never this kind's.
- **BC-5** (MUST) The matter it states is the triple (receipt, `ground`, `asks`). Two contests by one signer naming the same receipt are the same matter; the later is shown, and adds nothing.
- **BC-6** (MUST) Whom it reaches: the known parties of the Terms, and the judge where the Terms give a power whose sort is a decision kind. Never another filling's holder (5.10.6).
- **BC-7** (MUST NOT) Decide anything, move or hold anything, or change any answer of the grammar (5.14.1). `asks` above what the receipt shows moved is shown as asked; the judge's and Money's rules bound it.
- **BC-8** (MUST) After the agreement is dissolved it is still shown and counts by standing (5.14.1); a decision under a power of the dissolved Terms does not count (5.6.4). State this as the reason the Terms' body SHOULD read an undecided contest as an obligation not met (BC-9).
- **BC-9** (SHOULD, for the body's cMIP; a proposal at the seam) A counting contest of this kind, anchored within the Terms' `contest_window` of the receipt and not decided, is an open obligation **not met**: the agreement is **not dissolved** (5.5.3). Only a contest with standing (BC-2) is one. A window needs a clock (5.8.6): Terms that name none have no window, and an undecided contest then stays not met until a decision or the contest signer's own release; say that a client should show this before anyone signs such Terms. The states after a decision (met, or not met until the refund or a release) are DubPay's part, cited from `seam-dublaw.md` B7, not written here. Keep the part's form in a stand-in file, `stand-ins/obligation-part.md`.
- **BC-10** (MUST) **Which cMIPs may read it** (K7's "how cMIPs may read it"): a judge (K3, a decision kind), a release kind (DubPay's), an ending condition (K4), the body's obligation part (K1). Each reads the matter, never `words`.

## 2. The baker's contest (`bakers-contest-draft-1.md`)

**Task** K7, a contest, as above. For a holder of rights in a work contesting Terms that sell another envelope of the same work.

**`content`** (closed): `work`: the fingerprint of the act the contested Terms' body names as the work; `asks`: `stop` or `share`; `words`: optional Text fingerprint.

**Rules.**
- **KC-1** form, as BC-1. **KC-2** standing, as BC-2, word for word.
- **KC-3** (MUST) `relies_on` names exactly one act: the signer's own act on which the claim rests (a Text or Envelopes act signed by the contest's signer). Not signed by them: **not valid**. Not held: **unchecked**.
- **KC-4** (MUST) That the signer made the work is shown by no act: every answer about the claim is "its signer's word" (5.14.1). The kind answers only that the claim is **shown**, named, never that it is right.
- **KC-5** (MUST) Standing is the wall: a rights holder who is no known party and holds no filling is **not shown** as an act of the agreement. Terms that want to hear one name a spot for claimants; that spot's cMIP is not written: `stand-ins/claimant-spot.md`, waiting for a K5 cMIP. Record it under "Friction and breaking" as breaking for the baker's case (DubPay's F1 found the same).
- **KC-6** whom it reaches, **KC-7** what it never does, **KC-8** after the dissolution, **KC-9** which cMIPs may read it: as BC-6, BC-7, BC-8, BC-10. It opens no obligation: no BC-9.

## 3. Stand-ins, each a file under `stand-ins/`

`declaration-form.md` (Development); `kinds.md` (`kind:test-buyers-contest`, `kind:test-bakers-contest`, `kind:test-decision`); `money-draft-15.md` (the receipt, the invoice, `answers`, `serves`, the amount form, citing DubPay's stand-ins by section where one exists); `obligation-part.md`; `claimant-spot.md`; `test-identities.md`. No bytes: test names only.

## 4. Vectors and checker

`vectors/buyers-contest.json`, `vectors/bakers-contest.json`; cases in draft 26 §4's field names, each with the expected answer word, qualifier and rule. At least, for the buyer: a counting contest by a valid filling (valid matter, **shown**); by a known party; spot cMIP lacking (**unchecked**); by a stranger (**not shown**, 5.14.1); each `content` fault (BC-1); `settlement` empty, `relies_on` empty, naming two acts, naming another's assent (BC-3); receipt not held (**unchecked**); invoice serving another assent, and serving the Terms only (BC-4); a second contest on the same receipt (BC-5); a contest after the dissolution, with a decision made after it (5.6.4: the decision **not shown** as counting); a contest inside and outside `contest_window`, one by a signer with no standing, and one under Terms that name no clock (BC-9); a fork in the signer's line (5.7.2: **fork**). For the baker: counting as a known party; as a claimant filling (on the stand-in); a rights holder with no standing; `relies_on` naming another's act; the claim act not held; each `content` fault. Every rule named by at least one case; all seven answer words used across the two files where the rules give them, and say which are not reached.

`tools/dublaw/wave-5/contests/check.mjs`: Node, no dependency; its first lines say it checks text against vectors and is not a verifier of the core. It prints cases, matches, words given, rules named.

## 5. The report (`report.md`)

Plain words first; then what was written; the counts with the command to rerun; the suite steps of v38 (at `c894ab4c`) that name a contest, each pass / fits in part / does not fit; friction and breaking; questions for the MOR lead in one batch, each through the gate (MOR `docs/lead/principles.md`), none for him unless it passes.
