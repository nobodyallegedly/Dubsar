# The baker's contest, draft 3

*Part 1, the title; part 2, the warning, below; parts 3 to 13 as `docs/dubs/cmip-form.md` numbers them, and part 8a, after part 8 (spec C3, item 15).*

*Built on Agreements draft 26 (MOR `bbcdb0a0a56cb64377d2f5e87c42fd4c81dbcede`, `docs/agreements-from-scratch/draft-26.md`, SHA-256 `8f54292397f8d93c811a17e4a6c83e2faac96cc76a9544d18c03a59cbe157d7a`, checked; P18: `for` alone, no `under`), a draft, not a frozen core; nothing here rests on Money (Money draft 15, third pass, MOR `31cdcbf06c0416df3712f14ae39ce3a7e4a490c3`, SHA-256 `36779977bb6a741fd99b8ce068256df5dfab044733fb21af6d105f194605170d`, checked, is named only so that both texts name one ground).*

*DubLaw, wave 5, session C3, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A proposal: nothing in it is chosen. **Draft 3 replaces draft 2** (`reports/dublaw/wave-5/C2/bakers-contest-draft-2.md`, Dubsar `f942163`): it keeps draft 2's shape, voice, rule ids and cases, and changes only the twenty-two items of DubLaw's spec C3 (`reports/dublaw/wave-5/spec-contests-draft-3.md` on `claude/dublaw-w5-endings` at Dubsar `0584500`); what changed, and why, is listed item by item in `report.md` beside this text. Same ground, reads and marks as `buyers-contest-draft-3.md`, the header at MOR `833b5755` among them: TRACED (to a numbered rule of a pinned text, quoted short), COUNTED (by the checker, rerunnable), INFERRED (DubLaw's proposal).*

> **Warning. Agreements is not to be used bare.** (draft 26, §0)
>
> His words (`docs/decisions.md`): "This version of agreements is not to be used bare. Big warning needs to be placed on it." and "If agreements it’s always a cMIP"
>
> This kind is a draft, built on a draft. It says a claim was made, never that it is right.

**In plain words.** A baker holds rights in a work. Someone else's Terms sell another envelope of the same work. The baker signs a contest within those Terms. It names two acts, said apart: in `work`, what the contested Terms are for (where those Terms carry an `envelope`, `work` must be that envelope, or the contest is not about what these Terms sell); and in `relies_on`, his own act the claim rests on (a bake, or his words). It says what he asks (`stop`, or a `share`). It decides nothing and moves nothing. No act can show that he made the work, or that he holds rights in it: the kind says only that the claim is in form and named, and the rest is his word. And it counts only if he is a known party of those Terms, or fills a spot they give to claimants. A band that is itself a party contests by its own signature, its `for` naming its root: by a power its own Terms give, or by every member signing the same contest; **one member cannot contest in the band's name alone**. A rights holder with neither standing is shown as signing it, and nothing more. It opens no obligation.

## 3. The task it plugs into

- **Task:** K7, Kind (draft 26, §6). **Socket:** a Statement's `kind`, where it is a fingerprint (§4.3). TRACED.
- **Its one question** (§6, quoted): "What does a Statement of this kind state, and which cMIPs read it?"
- **It declares itself a contest** (§4.3: "A Statement of a K7 kind whose cMIP declares it a contest is read under 5.14.1's standing"). TRACED. As for the buyer's kind, this answers finding C1 of `reports/dublaw/wave-4/I/line-14-contest.md` (Dubsar main `1dde7a9`).
- One cMIP, one task, one socket. For a holder of rights in a work contesting Terms that sell another envelope of the same work.

## 4. Parameters

None of its own (K7 accepts the fingerprint and `content` only, §6). TRACED.

**`content`** (inline, a closed map; INFERRED, from the spec):

| Key | Type | Meaning |
|---|---|---|
| `work` | a fingerprint | what the contested Terms are for: where they carry `envelope` (§4.2: "fingerprint of the envelope of the baked work these Terms are for"), that envelope; where they carry none, its signer's word (KC-1) |
| `asks` | one of the words `stop`, `share` | what the baker asks |
| `words` | optional; the fingerprint of a Text act | his account in words; no cMIP reads it (KC-9) |

Nothing else. The act the claim rests on is not in `content`: it is in `relies_on` (KC-3).

## 5. Accepts and produces

- **Accepts** (§6's K7 row, TRACED): "the `kind` fingerprint, the Statement's `content`", with the acts held (§6's opening). **Needs more, named:** the one act its `relies_on` names (KC-3), by fingerprint, never "the acts held" (the MOR lead's guards' reasoning, MOR `7ae27b9c`, `docs/lead/notes/2026-12-02-answers-dubsar-two-reports.md`, §3; KC-3 is that rule here); the contested Terms, for their `envelope` (KC-1); where it carries `for`, the Terms of the agreement its `for` names; and, for whoever reads it, the K5 answer of a claimants' spot (`stand-ins/claimant-spot.md`). *Coming, not at the pin:* K7's row will name "and the acts its fields name, by fingerprint" (the MOR lead's answer 4, MOR `7ae27b9c`, `docs/lead/notes/2026-12-02-answers-dubsar-wave-5.md`).
- **Produces:** that it is a contest; **the kind's own check** (KC-1, KC-3, KC-4), answered **valid** or **not valid**, naming this cMIP (§3.6, **Valid**, **not valid**), or **unchecked** where the act `relies_on` names is not held; whom it reaches (KC-6); which cMIPs may read it (KC-9). **Shown** is said only of what 5.14.1 shows: that the contest is its signer's act, and whether it counts. That a check is made under K7 at all is DubLaw's reading (the buyer's text, part 13, F11). INFERRED.

## 6. What it declares it needs

In plain words; the form is Development's: `stand-ins/declaration-form.md`, "stand-in: declaration form, waits for Development". **No clock. No keeper.** Beyond §6's K7 row: the act `relies_on` names; for its readers, a claimants' spot's K5 answer, or, where it carries `for`, the K3 answer of that agreement's power for this kind (5.1.2).

## 7. The rules a verifier applies under it

**Beneath** (the grammar's, first; TRACED): a contest carrying `role` is **not an Agreements act** (§4.1's table: "`role` on a Statement of another kind than `assent`"); a `for` holding a signer's identifier is **not an Agreements act** (§4.1; §4.3, `for`: "never a signer"; the companion's scenario 8.43; encoding 3, E11), given no answer; **invalid** under 5.7.1; **fork** under 5.7.2; the Terms its `terms` names not held, **unchecked** (5.2.4); the kind's cMIP not held, **unchecked** (§6); not at the stated where, no act of the agreement (5.8.2). **Order** (INFERRED, as §4.4): KC-1, then KC-3, then KC-4; standing (KC-2, KC-5) is a separate question.

Each answer names "the baker's contest, draft 3" (in the vectors, `kind:test-bakers-contest`).

- **KC-1** (MUST) `content` is as part 4 gives it; otherwise the Statement is **not valid** as a contest of this kind, naming this cMIP, "content out of form". **`work` and the Terms' `envelope`:** where the contested Terms carry `envelope` (§4.2), `work` equals it; otherwise **not valid**, "not what these Terms are for": a verifier checks it alone, from the two acts. Where they carry none, `work` is its signer's word, checked against nothing. It is still shown as its signer's act. INFERRED (the spec); TRACED for what `envelope` holds: §4.2, "fingerprint of the envelope of the baked work these Terms are for".
- **KC-2** (MUST) It declares itself a contest: it counts as an act of the agreement only by 5.14.1's standing: the one in whose name it is made, "its signer or the agreement its `for` names (5.6.1(b))", is a known party, or holds a filling the spot's cMIP answers **valid**, the answer naming that filling's proof and the Terms its proof names (5.10.7); without that cMIP, **unchecked**. **A filling's standing is KC-2's**, a claimants' spot's included; KC-5 is only the wall. A known party that is an agreement (a band, say) contests by its own signature (5.1.2: a power of this kind in its own Terms whose K3 cMIP answers valid, or, with no such power, every one of its signers, each signing the same act, "for Statements", as the MOR lead's answer F24 reads the fallback, MOR `7ae27b9c`, `docs/lead/notes/2026-12-02-answers-dubsar-wave-5.md`), the contest's `for` naming its root; it counts in that agreement's name, "never in its signer's own name, and never in the name of a person" (5.6.3). **A member cannot contest in the band's name alone:** without the power, or without every member's matching act, the contest is **not shown** as the band's act (5.1.2). TRACED: 5.14.1, word for word as BC-2; 5.1.2; 5.6.3; 5.10.7.
- **KC-3** (MUST) `relies_on` names exactly one act: the signer's own act on which the claim rests (a Text or Envelopes act signed by the contest's signer). It is another act than `work`: `work` names what the Terms are for (KC-1), `relies_on` what the claim rests on. Not signed by them: **not valid**, naming this cMIP. Not held: **unchecked**. INFERRED (the spec); TRACED for "not held" to §3.6 ("an act named in a field that it does not hold"). Naming two acts, or one held act of another layer (an assent, say), is **not valid** under the same rule (INFERRED: "exactly one", "a Text or Envelopes act"). Which act types of those two layers a claim may rest on is Envelopes' and Text's, not written: `stand-ins/claim-act.md`, waiting for Envelopes (KF3).
- **KC-4** (MUST) That the signer made the work, or holds rights in it, is shown by no act: every answer about the claim is "its signer's word" (5.14.1). The kind's check answers the matter **valid**, naming this cMIP, where the form holds (KC-1) and the claim is named (KC-3): the claim is in form, never that it is right. **Shown** is said only of what 5.14.1 shows (the contest as its signer's act; whether it counts). TRACED: 5.14.1, "It is its signer's word". The word **valid** for a K7 check: INFERRED (part 5).
- **KC-5** (MUST) **The wall.** A rights holder who is no known party and holds no filling is **not shown** as an act of the agreement, naming 5.14.1. Terms that want to hear one name a spot for claimants; that spot's cMIP is not written: `stand-ins/claimant-spot.md`, waiting for a K5 cMIP. KC-5 is named for the wall only; a claimant who fills such a spot stands by KC-2. TRACED: 5.14.1; his "Who may contest", as the companion's 4.8 quotes it (MOR `bbcdb0a0`): "So, that means that an unknown party that has signed and fulfilled its end can, a partner can, but a nobody cannot."
- **KC-6** (MUST) Whom it reaches, as BC-6: the known parties of the Terms, and the judge where the Terms give a power whose sort is a decision kind; never another filling's holder. INFERRED: the list is DubLaw's (5.14.1: "whom it reaches, are a cMIP's", TRACED); the lean on fillings follows 5.10.6's heading, "Nothing that follows reaches a filling", which leans and does not carry the rule.
- **KC-7** (MUST NOT), as BC-7: decide anything, move or hold anything, or change any answer of the grammar. `asks: stop` stops nothing; `asks: share` moves nothing. TRACED: 5.14.1, "It changes no answer of these grammar rules".
- **KC-8** (MUST), as BC-8: a contest shown after the acts that dissolved the agreement (5.13.4, **After the ending, from naming**) is still shown and counts by standing (5.14.1); KC-8 is named only then, and a contest not shown after them counts by KC-2 alone. A decision under a power of the dissolved Terms shown after those acts does not count (5.6.4: "the act counts where acts enough for the agreement to be dissolved (5.5.3) are shown after it; it does not count where it is shown after such acts"). *Against 5.5.3:* KF4, answered and coming.
- **KC-9** (MUST), as BC-10: **which cMIPs may read it**: a judge (K3, a decision kind), a release kind (DubPay's), an ending condition (K4), the body's obligation part (K1). Each reads the matter, never `words`. **It opens no obligation**: there is no BC-9 for this kind; the body's part reads none from it.

## 8. What it never does

The guarantees §6 keeps beneath every cMIP (TRACED), and how this kind leaves each whole (INFERRED):
- **Who signed:** it counts only in the name 5.14.1 gives it, its signer's or the agreement's its `for` names, never a person's through `for` (5.6.3); it reads the claim act's signer and never takes the claim for a proof of authorship (KC-4).
- **What names what:** the claim act is named in `relies_on`, a field; `work` in `content` is compared with the Terms' `envelope`, a field of theirs (KC-1), and read as no knot (§6's K7 row: "never in `content` alone").
- **A fork:** answered beneath.
- **The stated where:** a contest counts for the agreement only at the where its Terms state (5.8.2), as any act of it. *Coming, not at the pin*, as the buyer's text, part 8, says: an act not at the one keeper named is **not shown**, naming how many keepers were asked (his words: "As far as I can see is the honest answer"); **not valid** by default is for an act at some of several keepers.
- **An anchoring:** it reads no time and no keeper of its own.
- **Dissolved or not, met or not met:** it opens no obligation and decides neither.
- **The unknown party's protection:** it reaches no filling's holder: not the buyers of the copier's envelope (KC-6).

## 8a. What this kind asks of the body's cMIP (not a rule of this kind)

Nothing. The baker's kind opens no obligation (KC-9): it asks no part of the body's K1 cMIP. The part a contest may ask of the body is the buyer's kind's (`buyers-contest-draft-3.md`, part 8a, BC-9).

## 9. The header lines a client shows

By header draft 2's line ids, at MOR `833b5755` (TRACED): on the contested Terms, A1 (a party that is an agreement, `agreement` and its root), A3, A5 (`envelope`, the bake they are for), C5 (`envelope_at`); a claimants' spot through A1 and its D group. On the contest: C2, C3 (`Agreements, Statement`, then "`under` and the cMIP of a K7 kind": the header's own word before a cMIP, not draft 26's field), C4, C5 (`terms`; `relies_on` written `relied on`, the claim act); A2 where it carries `for`: "`agreement` and its root, `mact`", "never a person". This kind carries no `settlement`: it names no receipt, so no C5 entry of it is one.

**Lacking** (INFERRED): that this is a contest (at `833b5755`, C5 writes `contested` only for kind `contest`; *coming*: for a K7 contest kind too, in the header's next pass, the MOR lead's answer 3; the buyer's text, F7); `work` and `asks` (content takes no line), and that `work` is checked against the Terms' A5 line where they carry one; that the claim is the signer's word only: a client SHOULD say so beside it.

## 10. Stand-ins

Under `stand-ins/`, each labelled with the rule it waits for: `declaration-form.md`; `kinds.md`; `claimant-spot.md` (a K5 cMIP for claimants); `claim-act.md` (the act types a claim may rest on, Envelopes' and Text's); `test-identities.md` (names, the kinds of value, the clock, a filling's K5 answer with its proof). Nothing here rests on Money.

## 11. Vectors

`vectors/bakers-contest.json`: 26 cases, 36 questions (COUNTED). Run from the repository root: `node tools/dublaw/wave-5/contests-3/check.mjs`. Every rule KC-1 to KC-9 is named by at least one case. Answer words given: **shown**, **not shown**, **unchecked**, **valid**, **not valid**, **fork** (COUNTED); one case is answered **not an Agreements act** (§3.6's own name for a form at fault, §4.1). Not reached by this kind's rules: **invalid** (beneath only; walked in the buyer's file). For a contest made for a party agreement, only standing (KC-2) is asked: what act a claim made for an agreement rests on (KC-3) is not specified, and no case asks it (KF7). No bytes; test names only; a value is an identifier only where the file's `identifiers` lists it. A count is not a check of the core.

## 12. Suite steps

v38 at `c894ab4c` names no stand-in for a contest. The steps that name a rights holder's contest (INFERRED, vectors named):
- **2.1** (a musician's contest of the co-writer's own publication: "the musician's contest is visible; nothing is prevented"): **passes**: she is no party of those Terms and holds no filling, so the contest is shown as her act and **not shown** as an act of the agreement (KC-5, `k-no-standing`); it stops nothing (KC-7, `k-decides-nothing`).
- **3.9c** (a release: "a claim on the work by another identity, not named, is shown beside it, openly contested"): **does not fit**: no contest act is written there, only a claim shown beside a release.
- **1.9**, and scenario 1's "Passes if" ("The absent party contests it with a contest act, visible to all"): **does not fit**: a contest of an abandonment declaration, not of a sale of a work; the abandonment clause is held.

## 13. Friction and breaking

Each with its rule and DubLaw's lean, INFERRED.

- **KF1 (5.14.1) — breaking for the baker's case.** In the copier's Terms the baker is no known party and holds no filling: his contest counts for nothing, unless those Terms give claimants a spot, and no K5 cMIP for one is written (`stand-ins/claimant-spot.md`). His "Who may contest" answers the principle ("a nobody cannot"); what is left is a cMIP to write, a claimants' spot, not a question for the core.
- **KF3 (KC-3, Envelopes draft 12, not read here).** "A Text or Envelopes act" names two layers, not an act type; which Envelopes acts a claim may rest on is Envelopes', and its rewrite is pending (`stand-ins/claim-act.md`). The vectors label an act `type: Envelopes` and nothing more.
- **KF4 (5.5.3, 5.14.1).** As the buyer's F1: a contest made after the dissolution is read under 5.14.1 here (KC-8). **Answered, coming, not at the pin:** 5.5.3 will read "but as 5.14.1 says" (the MOR lead's answer 2, MOR `7ae27b9c`, `docs/lead/notes/2026-12-02-answers-dubsar-wave-5.md`); this entry leaves when the pin moves.
- **KF5 (header C5).** As the buyer's F7: C5's `contested` for a K7 contest kind is coming; A2 and C3 already follow P18 at `833b5755`.
- **KF6 (Envelopes, the baker's rights).** Whether the signer holds the baker's rights at the act he names is Envelopes' (draft 26, §2: "where the rules for the baker's rights are written"). This kind does not ask it, and says so: the claim is his word (KC-4).
- **KF7 (KC-3, a contest made for an agreement): not specified.** KC-3 asks for "the signer's own act"; where a band contests by its own signature (KC-2, `for`), the spec does not say whose act the claim rests on: the signer's, a member's, or one made for the band. Not built: the vectors ask only standing of such a contest (`k-for-agreement-power`, `k-for-member-alone`). *Lean:* an act made for the band, or a member's; for the spec's next draft.
- **KF8 (KC-1, item 10 of spec C3): a choice reversed.** Draft 2 read `work` as the baker's word, checked against nothing. Draft 3 checks it against the contested Terms' `envelope` where they carry one, since a verifier can do that alone ("Agreed. Whatever the verifier can do alone is always best", his principles at MOR `7ae27b9c`): a baker who names another envelope than the one these Terms sell is **not valid**, "not what these Terms are for". Cost: Terms that sell the same work under another envelope of its chain than the baker would name (a transfer named in `envelope_at`) are read by `envelope` alone; what follows from the chain is Envelopes' (§4.2, `envelope_at`).
- **Left since draft 1, answered in the text:** KF2 (`work`, §4.2 `envelope`): now KC-1, item 10 (KF8).

## Licence

CC BY 4.0 (`README.md`). Author: Nobody, allegedly.
