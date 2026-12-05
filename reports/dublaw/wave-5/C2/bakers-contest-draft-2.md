# The baker's contest, draft 2

*Part 1, the title; part 2, the warning, below; parts 3 to 13 as `docs/dubs/cmip-form.md` numbers them.*

*Built on Agreements draft 26 (MOR `bbcdb0a0a56cb64377d2f5e87c42fd4c81dbcede`, `docs/agreements-from-scratch/draft-26.md`, SHA-256 `8f54292397f8d93c811a17e4a6c83e2faac96cc76a9544d18c03a59cbe157d7a`, checked; P18: `for` alone, no `under`), a draft, not a frozen core; nothing here rests on Money (Money draft 15, third pass, MOR `31cdcbf06c0416df3712f14ae39ce3a7e4a490c3`, SHA-256 `36779977bb6a741fd99b8ce068256df5dfab044733fb21af6d105f194605170d`, checked, is named only so that both texts name one ground).*

*DubLaw, wave 5, session C2, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A proposal: nothing in it is chosen. **Draft 2 replaces draft 1** (`reports/dublaw/wave-5/C/bakers-contest-draft-1.md`, Dubsar `d15e688`): it keeps draft 1's shape, voice, rule ids and cases, and changes only the thirteen items of DubLaw's spec C2 (`reports/dublaw/wave-5/spec-contests-draft-2.md` on `claude/dublaw-w5-endings` at `c02ab787`); what changed, and why, is listed item by item in `report.md` beside this text. Same ground, reads and marks as `buyers-contest-draft-2.md`: TRACED (to a numbered rule of a pinned text, quoted short), COUNTED (by the checker, rerunnable), INFERRED (DubLaw's proposal).*

> **Warning. Agreements is not to be used bare.** (draft 26, §0)
>
> His words (`docs/decisions.md`): "This version of agreements is not to be used bare. Big warning needs to be placed on it." and "If agreements it’s always a cMIP"
>
> This kind is a draft, built on a draft. It says a claim was made, never that it is right.

**In plain words.** A baker holds rights in a work. Someone else's Terms sell another envelope of the same work. The baker signs a contest within those Terms: it names his own act the claim rests on, the act he says is the work, and what he asks (`stop`, or a `share`). It decides nothing and moves nothing. No act can show that he made the work, or that the work he names is the one those Terms sell: the kind says only that the claim is shown, and the rest is his word. And it counts only if he is a known party of those Terms, or fills a spot they give to claimants; a band that is itself a party contests by its own signature, its `for` naming its root. A rights holder with neither is shown as signing it, and nothing more. It opens no obligation.

## 3. The task it plugs into

- **Task:** K7, Kind (draft 26, §6). **Socket:** a Statement's `kind`, where it is a fingerprint (§4.3). TRACED.
- **Its one question** (§6, quoted): "What does a Statement of this kind state, and which cMIPs read it?"
- **It declares itself a contest** (§4.3: "A Statement of a K7 kind whose cMIP declares it a contest is read under 5.14.1's standing"). TRACED. As for the buyer's kind, this answers finding C1 of `reports/dublaw/wave-4/I/line-14-contest.md`.
- One cMIP, one task, one socket. For a holder of rights in a work contesting Terms that sell another envelope of the same work.

## 4. Parameters

None of its own (K7 accepts the fingerprint and `content` only, §6). TRACED.

**`content`** (inline, a closed map; INFERRED, from the spec):

| Key | Type | Meaning |
|---|---|---|
| `work` | a fingerprint | the act its signer says is the work: the baker's statement, which nothing checks against the contested Terms (KC-4) |
| `asks` | one of the words `stop`, `share` | what the baker asks |
| `words` | optional; the fingerprint of a Text act | his account in words; no cMIP reads it (KC-9) |

Nothing else.

## 5. Accepts and produces

- **Accepts** (§6's K7 row, TRACED): "the `kind` fingerprint, the Statement's `content`", with the acts held (§6's opening). **Needs more, named:** the one act its `relies_on` names (KC-3), by fingerprint, never "the acts held" (the MOR lead's guards' reasoning, note of 2 December, §3; KC-3 is that rule here); where it carries `for`, the Terms of the agreement its `for` names; and, for whoever reads it, the K5 answer of a claimants' spot (`stand-ins/claimant-spot.md`).
- **Produces:** that it is a contest; that the claim is **shown**, naming the act it rests on (KC-4); whom it reaches (KC-6); which cMIPs may read it (KC-9). INFERRED.

## 6. What it declares it needs

In plain words; the form is Development's: `stand-ins/declaration-form.md`, "stand-in: declaration form, waits for Development". **No clock. No keeper.** Beyond §6's K7 row: the act `relies_on` names; for its readers, a claimants' spot's K5 answer, or, where it carries `for`, the K3 answer of that agreement's power for this kind (5.1.2).

## 7. The rules a verifier applies under it

**Beneath** (the grammar's, first; TRACED): a `for` holding a signer's identifier is **not an Agreements act** (§4.1; §4.3, `for`: "never a signer"; the companion's scenario 8.43), given no answer; **invalid** under 5.7.1; **fork** under 5.7.2; the kind's cMIP not held, **unchecked** (§6); not at the stated where, no act of the agreement (5.8.2). **Order** (INFERRED, as §4.4): KC-1, then KC-3, then KC-4; standing (KC-2, KC-5) is a separate question.

Each answer names "the baker's contest, draft 2" (in the vectors, `kind:test-bakers-contest`).

- **KC-1** (MUST) `content` is as part 4 gives it; otherwise the Statement is **not valid** as a contest of this kind, "content out of form". It is still shown as its signer's act. INFERRED (the spec, "form, as BC-1").
- **KC-2** (MUST) It declares itself a contest: it counts as an act of the agreement only by 5.14.1's standing: the one in whose name it is made, "its signer or the agreement its `for` names (5.6.1(b))", is a known party, or holds a filling the spot's cMIP answers **valid**; without that cMIP, **unchecked**; anyone else, **not shown** as an act of the agreement, naming 5.14.1. A known party that is an agreement (a band, say) contests by its own signature (5.1.2: a power of this kind in its own Terms whose K3 cMIP answers valid, or, with no such power, every one of its signers), the contest's `for` naming its root; it counts in that agreement's name, "never in its signer's own name, and never in the name of a person" (5.6.3). TRACED: 5.14.1, word for word as BC-2; 5.1.2; 5.6.3.
- **KC-3** (MUST) `relies_on` names exactly one act: the signer's own act on which the claim rests (a Text or Envelopes act signed by the contest's signer). Not signed by them: **not valid**. Not held: **unchecked**. INFERRED (the spec); TRACED for "not held" to §3.6 ("an act named in a field that it does not hold"). Naming two acts, or one held act of another layer (an assent, say), is **not valid** under the same rule (INFERRED: "exactly one", "a Text or Envelopes act"). Which act types of those two layers a claim may rest on is Envelopes' and Text's, not written: `stand-ins/claim-act.md`, waiting for Envelopes (KF3).
- **KC-4** (MUST) That the signer made the work is shown by no act: every answer about the claim is "its signer's word" (5.14.1). So is `work`: it names the act its signer says is the work, and nothing checks it against the contested Terms, their `envelope` or their body; that the two are the same work is its signer's word. The kind answers only that the claim is **shown**, named, never that it is right. TRACED: 5.14.1, "It is its signer's word".
- **KC-5** (MUST) Standing is the wall: a rights holder who is no known party and holds no filling is **not shown** as an act of the agreement. Terms that want to hear one name a spot for claimants; that spot's cMIP is not written: `stand-ins/claimant-spot.md`, waiting for a K5 cMIP. TRACED: 5.14.1; his "Who may contest" (MOR ledger, 29 November), quoted by DubPay's F1: "So, that means that an unknown party that has signed and fulfilled its end can, a partner can, but a nobody cannot."
- **KC-6** (MUST) Whom it reaches, as BC-6: the known parties of the Terms, and the judge where the Terms give a power whose sort is a decision kind; never another filling's holder (5.10.6). TRACED to 5.10.6; the list INFERRED.
- **KC-7** (MUST NOT), as BC-7: decide anything, move or hold anything, or change any answer of the grammar. `asks: stop` stops nothing; `asks: share` moves nothing. TRACED: 5.14.1, "It changes no answer of these grammar rules".
- **KC-8** (MUST), as BC-8: after the agreement is dissolved it is still shown and counts by standing (5.14.1); a decision under a power of the dissolved Terms does not count (5.6.4: "the act counts where acts enough for the agreement to be dissolved (5.5.3) are shown after it; it does not count where it is shown after such acts").
- **KC-9** (MUST), as BC-10: **which cMIPs may read it**: a judge (K3, a decision kind), a release kind (DubPay's), an ending condition (K4), the body's obligation part (K1). Each reads the matter, never `words`. **It opens no obligation**: there is no BC-9 for this kind; the body's part reads none from it.

## 8. What it never does

The guarantees §6 keeps beneath every cMIP (TRACED), and how this kind leaves each whole (INFERRED):
- **Who signed:** it counts only in the name 5.14.1 gives it, its signer's or the agreement's its `for` names, never a person's through `for` (5.6.3); it reads the claim act's signer and never takes the claim for a proof of authorship (KC-4).
- **What names what:** the claim act is named in `relies_on`, a field; `work` in `content` is read as the baker's statement, not a knot (§6's K7 row: "never in `content` alone").
- **A fork:** answered beneath.
- **The stated where:** a contest counts for the agreement only at the where its Terms state (5.8.2), as any act of it.
- **An anchoring:** it reads no time and no keeper of its own.
- **Dissolved or not, met or not met:** it opens no obligation and decides neither.
- **The unknown party's protection:** it reaches no filling's holder: not the buyers of the copier's envelope (KC-6).

## 9. The header lines a client shows

By header draft 2's line ids (TRACED): on the contested Terms, A1 (a party that is an agreement, `agreement` and its root), A3, A5 (`envelope`, the bake they are for), C5 (`envelope_at`); a claimants' spot through A1 and its D group. On the contest: C2, C3 (`Agreements, Statement`, `under` and this kind's cMIP: the header's own word for a K7 kind, not draft 26's field), C4, C5 (`terms`; `relies_on` written `relied on`, the claim act); A2 where it carries `for`, the agreement's root. This kind carries no `settlement`: it names no receipt, so no C5 entry of it is one, where the buyer's contest and DubPay's release each hold a receipt there (the buyer's text, part 9).

**Lacking** (INFERRED): that this is a contest (C5 writes `contested` only for kind `contest`: the buyer's text, F7); `work` and `asks` (content takes no line); that the claim is the signer's word only, and that `work` is his naming and not the Terms': a client SHOULD say so beside it.

## 10. Stand-ins

Under `stand-ins/`, each labelled with the rule it waits for: `declaration-form.md`; `kinds.md`; `claimant-spot.md` (a K5 cMIP for claimants); `claim-act.md` (the act types a claim may rest on, Envelopes' and Text's); `test-identities.md`. Nothing here rests on Money.

## 11. Vectors

`vectors/bakers-contest.json`: 22 cases, 31 questions (COUNTED). Run from the repository root: `node tools/dublaw/wave-5/contests-2/check.mjs`. Every rule KC-1 to KC-9 is named by at least one case. Answer words given: **shown**, **not shown**, **unchecked**, **not valid**, **fork** (COUNTED); one case is answered **not an Agreements act** (§3.6's own name for a form at fault, §4.1). Not reached by this kind's rules: **valid** (KC-4 answers only **shown** for a claim) and **invalid** (beneath only; walked in the buyer's file). For a contest made for a party agreement, only standing (KC-2) is asked: what act a claim made for an agreement rests on (KC-3) is not specified, and no case asks it. No bytes; test names only. A count is not a check of the core.

## 12. Suite steps

v38 at `c894ab4c` names no stand-in for a contest. The steps that name a rights holder's contest (INFERRED, vectors named):
- **2.1** (a musician's contest of the co-writer's own publication: "the musician's contest is visible; nothing is prevented"): **passes**: she is no party of those Terms and holds no filling, so the contest is shown as her act and **not shown** as an act of the agreement (KC-5, `k-no-standing`); it stops nothing (KC-7, `k-decides-nothing`).
- **3.9c** (a release: "a claim on the work by another identity, not named, is shown beside it, openly contested"): **does not fit**: no contest act is written there, only a claim shown beside a release.
- **1.9**, and scenario 1's "Passes if" ("The absent party contests it with a contest act, visible to all"): **does not fit**: a contest of an abandonment declaration, not of a sale of a work; the abandonment clause is held.

## 13. Friction and breaking

Each with its rule and DubLaw's lean, INFERRED.

- **KF1 (5.14.1) — breaking for the baker's case.** In the copier's Terms the baker is no known party and holds no filling: his contest counts for nothing, unless those Terms give claimants a spot, and no K5 cMIP for one is written (`stand-ins/claimant-spot.md`). DubPay's F1 (`reports/dubpay/wave-4/C/refund-after-contest/refund-after-contest-draft-1.md`) found the same. His "Who may contest" answers the principle ("a nobody cannot"); what is left is a cMIP to write, a claimants' spot, not a question for the core.
- **KF3 (KC-3, Envelopes draft 12, not read here).** "A Text or Envelopes act" names two layers, not an act type; which Envelopes acts a claim may rest on is Envelopes', and its rewrite is pending (`stand-ins/claim-act.md`). The vectors label an act `type: Envelopes` and nothing more.
- **KF4 (5.5.3, 5.14.1).** As the buyer's F1: a contest made after the dissolution is read under 5.14.1 here (KC-8).
- **KF5 (header C3, C5, A2).** As the buyer's F7, the header's `under` included.
- **KF6 (Envelopes, the baker's rights).** Whether the signer holds the baker's rights at the act he names is Envelopes' (draft 26, §2: "where the rules for the baker's rights are written"; DubPay's `stand-ins/baker-holder.md`). This kind does not ask it, and says so: the claim is his word (KC-4).
- **KF7 (KC-3, a contest made for an agreement): not specified.** KC-3 asks for "the signer's own act"; where a band contests by its own signature (KC-2, `for`), the spec does not say whose act the claim rests on: the signer's, a member's, or one made for the band. Not built: the vectors ask only standing of such a contest (`k-for-agreement-power`). *Lean:* an act made for the band, or a member's; for the spec's next draft.
- **Left since draft 1, answered in the text:** KF2 (`work`, §4.2 `envelope`): `work` names the act its signer says is the work, and nothing checks it against the contested Terms (part 4, KC-4).

## Licence

CC BY 4.0 (`README.md`). Author: Nobody, allegedly.
