# DubLaw, wave 5, BV: the band and the venue, the report

*DubLaw's building session BV, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0 (`README.md`). Built to `reports/dublaw/wave-5/spec-band-venue.md` (branch `claude/dublaw-w5-endings`, commit `c02ab7878d6c4761086527c7826f2448c27fe818`). Marks: TRACED, COUNTED, INFERRED.*

The current wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Everything here is a draft built on a draft; one rule rests on a stand-in.

## In plain words

A band is an agreement; a venue makes a deal with it. We wrote two small rule texts and one page. The first text is a note the band writes in its own agreement: "we are engaged under that deal". The second is the band's ending rule: enough members can end the band, but not while a deal it noted is still alive. The page puts the band and the deal together and answers DubPay's questions about it.

One part cannot be built on the core as it stands. A band's ending rule may ask whether another agreement's ending rule is met, not whether that agreement is truly over (dissolved). The difference matters here: the venue can end the deal alone while it still owes the band. We built that part on a stand-in and ask the MOR lead one question about it. Nothing here needs Nobody, allegedly, to decide.

## The ground, checked

In MOR (cloned beside this repository, read only), each SHA-256 computed with `git -C MOR show <commit>:<path> | sha256sum`, every one matching `PINS.md` (Dubsar main `3a924d7`):

| Text | Commit | SHA-256 |
|---|---|---|
| Agreements, draft 26 (`docs/agreements-from-scratch/draft-26.md`), with its companion and encoding 3 | `bbcdb0a0` | `8f54292397f8d93c811a17e4a6c83e2faac96cc76a9544d18c03a59cbe157d7a` |
| Money, draft 15, third pass (`docs/money-redraft/MIR-money-draft-15.md`) | `31cdcbf0` | `36779977bb6a741fd99b8ce068256df5dfab044733fb21af6d105f194605170d` |
| The header, draft 2 (`docs/header/header-section-draft-2.md`) | `54e5566a` | `7c73a115a2894451f38029a870b572ee367d51cc8876fab5e92aa974725bd0d7` |
| The freeze test suite, v38 (`spec/03-MOR-freeze-test-suite-v38.md`) | `c894ab4c` | `18d5f16bb4e44bbcf82f0219a41f86afbf0a6703dcd37539cccd11e99123517d` |
| `docs/decisions.md`, `docs/lead/principles.md`, `docs/lead/what-stands-now.md`, `docs/lead/notes/2026-12-02-answers-dubsar-two-reports.md` | main `a6ef4e61` | |

Nothing of MOR later than these was read. In Dubsar: `CLAUDE.md`, `PINS.md`, `docs/dubs/common.md`, `docs/dubs/dublaw.md`, `docs/dubs/cmip-form.md` (main); `ground-p18.md`, `seams.md`, `spec-band-venue.md` (`c02ab78`); `reports/dublaw/wave-4/B/` whole, `reports/dubpay/wave-4/D/party-agreement-payouts/party-agreement-payouts-draft-1.md`, `reports/dublaw/wave-4/I/judge-draft-1.md` (main); DubPay's `reports/dubpay/wave-6/plan.md` (`77a2c53`).

## What was written

Under `reports/dublaw/wave-5/BV/`:

- `engagement-draft-1.md`: a K7 kind, rules EG-1 to EG-6, in the thirteen parts of `docs/dubs/cmip-form.md`.
- `ending-not-while-engaged-draft-1.md`: a K4 ending condition for the band's Terms, rules NE-1 to NE-6, the same form; NE-2 restates `ending-k-of-n-named`'s KN-R1, R2, R4 to R6 and R9 on `for` alone.
- `band-and-venue-we-offer.md`: the page of the spec's section 3, in its order.
- `stand-ins/`: `declaration-form.md`, `kinds.md` (`kind:test-engagement`), `dissolved-answer.md` (NE-3's ground), `who-may-sign.md` (the band's K3), `completion-with-engagement.md` (the deal's K2), `test-identities.md`. Each labelled with what it waits for; none folded into a text.
- `vectors/engagement.json`, `vectors/ending-not-while-engaged.json`, in draft 26 §4's field names, no bytes.
- This report.

Under `tools/dublaw/wave-5/band-venue/`: `check.mjs`, plain Node, no dependency; its first lines say it checks the texts' rules against the vectors and is not a verifier of the core.

Not written, as the prompt says: the contest kinds, the judge, a completion cMIP, a K3 cMIP, DubPay's payouts. Where the spec names a stand-in, the stand-in file is all there is.

## Counts (a count is not a check)

All COUNTED by `node tools/dublaw/wave-5/band-venue/check.mjs`, run from the repository root. Its last line:

```
BV checker: 40 of 40 cases match; planted 2 of 2 caught. Text against vectors only; not a verifier of the core.
```

- **`engagement.json`: 19 cases, 19 match.** Words given: valid 4, not valid 9, not shown 2, unchecked 2, not an Agreements act 2. Rules named by cases: EG-1 6, EG-2 11, EG-3 2, EG-4 1, EG-5 2, EG-6 4.
- **`ending-not-while-engaged.json`: 21 cases, 21 match** (16 on the band's condition, 5 walking the companion's scenario 8.42 whole). Words given: valid 8 (7 on the band's condition, 1 on the deal's under `ending-k-of-n-named`), not valid 7, not shown 2, unchecked 1, fork 1, and on the stand-in not dissolved 1, dissolved 1. Rules named by cases: NE-1 4, NE-2 3, NE-3 10, NE-4 6, NE-5 3, NE-6 2, KN-R7 1.
- **Planted wrong expectations: 2 of 2 caught** (EG-04 with "valid" planted for "not valid"; NE-02 likewise). A case matches only where the rules it names were applied.
- **Not exercised: 0 cases** hold a forked line or a counter signature (the checker's "not exercised" line): KN-R6 (c) and (d) are restated in NE-2, not coded, not tested.
- **First run:** every case matched on the first run; no expectation was changed after a run.

These counts say the texts and their vectors agree. They do not say the texts are right, and nothing has been used.

## v38's steps that name the band, the venue or an ownership agreement as a party

Found by: `git -C MOR show c894ab4c:spec/03-MOR-freeze-test-suite-v38.md | awk '/^## Scenarios/{s=1} /^## Freeze procedure/{s=0} s && /^[0-9]+[a-z]*\. /' | grep -c -i -E '\bband\b|\bvenue\b|as its owners'`: **4** of v38's 219 numbered scenario steps (COUNTED). Each run with these texts in their sockets (INFERRED):

| Step | Which party | With these texts | Result |
|---|---|---|---|
| 3.9al, a band that changes its singer | the band, an agreement, a party of the venue's deal and the merchandiser's | the old band records an engagement under each; its condition `ending-not-while-engaged`; the new band's pointer to it answers **not valid** while either deal is not dissolved; the venue renews (its deal ended and dissolved), the merchandiser exits (its deal runs on with the old band) | **fits in part**. The old band "runs on while that deal has standing obligations", as v38 asks, by NE-3; but v38 says "The pointer closes the old band's agreement", which NE-3 holds off until the merchandiser's deal is dissolved; v38's band condition is `cmip-collective-control`'s tiers, which `named` and `k` cannot express (one socket, one cMIP); and the step cites "draft 26's 5.5.6", no longer in draft 26 (DubPay's F8 already) |
| 3.9am, a collective cut in three | "we are", the party the venue's deal names | the engagement is made within "we are"; a change to "we use" asks nothing of the venue and touches no engagement; a new "we are" pointing to the old is **not valid** while the venue's deal is not dissolved | **fits in part**: the cut and these texts agree; the tiers as 3.9al |
| 3.9aj, a publication over an ended owner | a collective's ownership agreement, named as owners of a distributor's publication | an owner that recorded an engagement naming the publication cannot be dissolved while the publication is not dissolved | **fits in part**: the step's premise cannot arise for such an owner; for one that recorded none, it runs as v38 writes it |
| 7.1, a subscription service | each group's ownership agreement, named as owners of a publication | nothing asks an ending or a deal's record | **does not fit**: nothing in the step plugs into either socket |

v38 names no stand-in that either text fills.

## Friction and breaking

INFERRED unless a rule is named. The K4 point first.

1. **K4 cannot ask whether another agreement is dissolved. Breaking; built on a stand-in.** Draft 26, §6, K4's row: a condition "may ask, from the acts held, whether another agreement's ending condition is met"; 5.5.2(a) lists what a condition is given, with no other agreement's dissolution. The deal's condition names the venue alone: the venue can meet it while it still owes the band. A band condition that could ask only that would free the band to dissolve while owed; acts for the band would then count for nothing (5.1.2, "not dissolved"), and the band could not sign the release that pays it (DubPay's finding, `party-agreement-payouts-draft-1.md` §5 point 3; DubPay's plan, "Session C"). NE-3 needs the deal's dissolution (5.5.3: "dissolved once its ending condition answers valid and no open obligation under it is not met"). Built on `stand-ins/dissolved-answer.md`: the verifier's own 5.5.3 answer for the named agreement, given to the condition. **Question 1 for the MOR lead**, below.
2. **One signing lets `relies_on` differ** (5.1.2: "their `previous` and `relies_on` may differ"). An engagement names its deal in `relies_on` (EG-1; K7's row: "Acts it relies on are named in a field"). Where the band's members sign it one act each, two members naming two deals are one signing by 5.1.2, and no text says which deal the band is engaged under. **Breaking** for an engagement signed by every member. No vector written. **Question 2 for the MOR lead**, below.
3. **A `content` present on an engagement: stopped.** The spec calls it out of form and gives no answer word; no pinned text gives one (draft 26's §4.1 table names no such fault; encoding 3, E20, accepts any `content` for a K7 kind). No rule word, no vector (`engagement-draft-1.md`, F1). For DubLaw's spec.
4. **NE-2 not met and NE-3 not valid at once: stopped.** No rule says which answer stands; the checker answers "no answer" and names both; no vector (`ending-not-while-engaged-draft-1.md`, F2). For DubLaw's spec; DubLaw's lean there: **not valid**.
5. **KN-R10 not carried: stopped.** A pointer that can never meet the condition gets no answer from NE-2; no vector; the checker gives **not shown**, which the text does not strictly give (F3). For DubLaw's draft 2.
6. **The band waits on the venue.** V ends only by the venue's act; until V is dissolved, NE-3 holds B open. Leaving an agreement follows the agreement (`docs/dubs/common.md`, "The way out"): the band signed it. *Lean*: offer the deal also with an ending on a clock (F1). For DubLaw.
7. **An engagement whose count is not shown** (a member's act lacking): NE-3 reads it as not counting; another honest reader holds the band open on it (F4 in both texts).
8. **Two endings on a clock: where each stands.** NE-5 places an ending at the later of its acts (5.5.3, **Where a dissolution stands**); another reader places it at the pointer's Terms act (F6). For the companion to say.
9. **The header's A2 still names `under`** (header draft 2 at `54e5566a`, A2: "`for` and `under`"). No act of draft 26 may carry `under` since P18 (§1; §4.1); an act that does is not an Agreements act (vector EG-06). **A finding for the header's next pass**, sent through the Dubsar Suite lead.
10. **The header shows no engagement**, and D5 shows parameters only as the cMIP's own specification translates them (Development's form, not written). Nothing on V's or B's header says which deals hold B open (H1, H2).
11. **Already known, not new here:** encoding 3's E11 (`[0, signer]`) and key 5 (`under`), and E20's "`for` and `under` are written together", rest on no rule of draft 26 since P18; the encoding's own P18 notes give them to the codemeister. No case here is written in bytes.

## Questions for the MOR lead (one batch, through the Dubsar Suite lead)

Each passed through the gate: MOR's `docs/lead/principles.md` at `a6ef4e61`.

1. **May K4 ask, from the acts held, whether another agreement is dissolved?** (Draft 26, §6, K4's row; 5.5.2(a); 5.5.3.) Why: friction 1. *DubLaw's lean*: yes; one phrase in K4's row: "whether another agreement's ending condition is met, or whether it is dissolved (5.5.3)". *Gate*: his line "if openobligations are not met, agreement cannot be disolved" says what dissolved means, not what a condition may ask. His lines "Agreed. Whatever the verifier can do alone is always best." and "simple rulebook becomes complicated if cMIP ends up in it. it's all so simple... ingrdients for cMIPs that is it" point the way (the verifier computes 5.5.3 from acts alone; the answer is one more ingredient a cMIP may read), so it is the lead's to settle, not his. The ledger's "An agreement that acts as a party ends only with those it owes" (28 November) speaks of a party the agreement owes; here the band is the one owed, so it does not settle this.
2. **Where an agreement signs by every one of its signers, may the acts differ in `relies_on` for a kind whose meaning rests on the act it names?** (5.1.2, **Which acts are one signing**; §6, K7's row.) Why: friction 2. *DubLaw's lean*: a K7 cMIP may require that the fields its meaning reads be the same across one signing, as part of what its kind states; or 5.1.2 names `relies_on` among the fields that must match where the kind says so. *Gate*: none of his lines speaks to which fields one signing compares; "ingrdients for cMIPs that is it" leans to the cMIP's side, so it is the lead's.

**For Nobody, allegedly: nothing.** Neither question fails every line of his principles; both stay with the MOR lead.

## Where it is

Branch `claude/dublaw-w5-bv-band-venue-puz41q`, cut from Dubsar main `3a924d7`, as a draft pull request into main, never merged by this session. Files only under `reports/dublaw/wave-5/BV/` and `tools/dublaw/wave-5/band-venue/`. Before the push, the diff was read for a key, signing words, an address or port, and a personal name: none.
