# DubLaw, wave 1, session C4: the two contests on the rewrite (draft 4), report

*For DubLaw. Session C4, 29 December 2026. Author: Nobody, allegedly. CC BY 4.0. Built on the MIR's rewrite (MOR `1fd7fd55`, `docs/mir/next/MIR.md`, sha256 `1e88782223d10abd959672de3a66c630c82c47b8a02e897257577105aaa6f2dd`), a draft, not a frozen core. Marks: TRACED (the rewrite's rule, quoted short), COUNTED (from code rerun here), INFERRED (this session's choice). A count says applied, never works: the checker checks the texts against their vectors and is no verifier of the core.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) "If agreements it’s always a cMIP". The wish (10 December 2026): "We’re working towards a final draft."

## 1. The ground, checked

| What | Where | Checked |
|---|---|---|
| The rewrite | MOR `docs/mir/next/MIR.md` at `1fd7fd55` | sha256 computed here: `1e88782223d10abd959672de3a66c630c82c47b8a02e897257577105aaa6f2dd`, equal to the brief's; the same bytes at MOR main `fa932fe7a1e4703d4b9af81f1cf0437c7c6e56d8`, the latest main when read. Not pinned: every text says "a draft, not a frozen core". MOR's repository was read, never edited. |
| MOR's lead documents | `docs/lead/principles.md`, `what-stands-now.md`, `removed-from-the-core.md`, `docs/decisions.md`, `docs/lead/notes/2026-12-12-answers-reactions.md` | read at `fa932fe7`, cited by commit |
| Dubsar main | `7178501` | the branch `claude/dublaw-w1-c4-contests` starts there; `docs/dubs/common.md`, `docs/dubs/cmip-form.md`, `PINS.md`, `docs/plan.md` read whole |
| Draft 3 | `reports/dublaw/wave-5/C3/` and `tools/dublaw/wave-5/contests-3/check.mjs` on `claude/dublaw-w5-c3-contests` at `d621458` | read whole; checker run as it was before anything changed (§2) |
| Spec C3 and on-C3 | `reports/dublaw/wave-5/spec-contests-draft-3.md`, `on-C3.md` on `claude/dublaw-w5-endings` at `26074df` | items 23 and 24, left out of C3, are in (§3) |
| The stranger's read of draft 2 and DubLaw's answers | `reports/dublaw/wave-5/C2/stranger/read.md` at `0e17305`; `answers-to-the-read-C2.md` at `26074df` | its four probes are the checker's own cases, as in draft 3 |
| DubLaw's read of the rewrite; the lead's | `reports/dublaw/mir-next-read-2026-12-29.md` (§2.1, §3.2, §4, §5 F1, F2, Q1); `reports/lead/notes/2026-12-29-mir-next-read.md` (§3) | F1, F2 and Q1 sent to the MOR lead 29 December, unanswered as this is written |

Session B (`reports/dublaw/wave-1/B/`) was not read and nothing was written there. Nothing outside `reports/dublaw/wave-1/C4/` and `tools/dublaw/wave-1/contests/` was touched: not `wave-5/C3`, not `reports/dublaw/stand-ins.md`, not the form, not `PINS.md`, not `docs/`.

## 2. The counts, before and after (COUNTED)

**Before**, draft 3's checker at `d621458`, run as it was from that worktree's root (`node tools/dublaw/wave-5/contests-3/check.mjs`), exit 0:

```
buyers-contest-draft-3.md: 45 cases, 45 match (65 questions, 65 match)
bakers-contest-draft-3.md: 26 cases, 26 match (36 questions, 36 match)
the obligation part (stand-in): 13 cases, 13 match (13 questions, 13 match)
ALL: 84 cases, 84 match; answer words given: fork, invalid, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; probes: 4, match: 4; planted wrong expectations: 2, caught: 2
```

**After**, this session's checker on this branch, from the repository root (`node tools/dublaw/wave-1/contests/check.mjs`), exit 0:

```
buyers-contest-draft-4.md: 82 cases, 82 match (126 questions, 126 match); words given: disputed, fork, invalid, met, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; rules named: 5.1.2, 5.1.4, 5.11.5, 5.3.1, 5.5.3, 5.6.1, 5.6.2, 5.7.7, 5.9.4, 5.9.5, Agreements, §3, Agreements, §5, BC-1, BC-10, BC-11, BC-2, BC-3, BC-4, BC-5, BC-6, BC-7, BC-8, BC-9, Development, rule 8, the frame, §4; answers resting on a stand-in's lean: F1: 2
bakers-contest-draft-4.md: 29 cases, 29 match (39 questions, 39 match); words given: fork, not shown, not valid, shown, unchecked, valid; rules named: 5.3.1, 5.6.2, KC-1, KC-2, KC-3, KC-4, KC-5, KC-6, KC-7, KC-8, KC-9, the frame, §4; answers resting on a stand-in's lean: Q1: 1
ALL: 111 cases, 111 match; answer words given: disputed, fork, invalid, met, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; probes: 4, match: 4; planted wrong expectations: 2, caught: 2
```

The 84 are carried: 45 of the buyer's kind and the 13 of its obligation part now in one file, `vectors/buyers-contest.json` (82 cases with the 24 added), and 26 of the baker's in `vectors/bakers-contest.json` (29 with the 3 added). Of the 84, 46 keep answer, qualifier and rule; 38 change in at least one of the three (§4 lists each). None is dropped; six are renamed for the rewrite's words (`b-no-clock` → `b-no-record`, `b-window-without-clock` → `b-window-without-record`, `b-window-without-clock-cmip-not-held` → `b-window-without-record-cmip-not-held`, `k-work-not-envelope` → `k-work-not-bake`, `k-terms-no-envelope` → `k-terms-no-bake`, the obligation part's `b-for-agreement-power` → `b-obligation-for-agreement-power`, so that no two cases share an id). Every answer word given is of the frame's list (§5), COUNTED above; "not an Agreements act" is the frame's "not an act of that layer", said with the layer's name.

## 3. What changed from draft 3, rule by rule

Every rule id of draft 3 is kept; none is struck or moved, since every rule found a place on the rewrite; two are added for the body part (BC-9 and BC-11 moved to part 8a, where they are MUSTs of the body's cMIP and not rules of the kind). The concordance from draft 26 (COUNTED by reading both): 5.14.1 → 5.13.1; 5.10.7 → 5.11.5; 5.2.4 → 5.1.4; 5.6.4 → 5.5.3; 5.5.3 → 5.4.3; 5.13.4 → 5.8.4; 5.1.2 → 5.12.2; 5.6.3 → 5.5.2; 5.10.6 → 5.11.4; 5.8.4 → 5.9.4; 5.8.5 → 5.9.5; 5.9.1 → 5.10.1; 5.7.1 → 5.6.1; 5.7.2 → 5.6.2 and 5.7.2; 5.12.x → 5.7.x; §4.1 → §3 "Not an Agreements act"; §3.6 → the frame's §5; K7 → task 23 (K1 → 18, K3 → 20, K4 → 21, K5 → 22); `envelope` → `bake`, `envelope_at` → `bake_at`; `clock` → `anchoring`; "per clock" → "as anchored".

**The buyer's contest** (`buyers-contest-draft-4.md`):
- **Part 3.** Task 23's row quoted; the specification act's fields written in plain words (field 2 `[23]`; 3 none; 14 none): the stand-in `declaration-form.md` goes.
- **Part 7, beneath.** `role` on a contest: not an Agreements act (§3). `for` naming an act that begins no agreement, an identity's genesis among them: **not valid** (the frame, §4); draft 3's "not an Agreements act" for an identifier in `for` is **struck** (`b-for-signer-identifier`). `for` naming an act not held: unchecked (5.12.2). Terms not complete: not shown with that reason for every question (5.3.1). Terms, or the act, not anchored where the Terms name a record: not shown, as anchored, "not yet anchored" (5.9.5). A kind's cMIP held that declares no task 23: invalid (Development, rule 8), new.
- **BC-1.** `ground` gains `disputed_pointer` (5.7.7). Nothing else.
- **BC-2.** Rewritten on 5.13.1, quoted whole. Known party unchanged. A filling's holder: the spot's cMIP's filling, with its proof and the Terms it names (5.11.5), **and** her own obligations answered met by the body's cMIP, **and** her tie not at an end (5.11.5). Her own obligation disputed (5.7.7): F1's stand-in. The party that is an agreement: 5.12.2, a power of the kind's sort, else one signing by every signer, "the same bytes at fields 1, 2, 3, 9, 10, 11 and 12 and the same `for`" (`b-one-signing-content-differs`, `b-for-agreement-power-not-valid`). Anyone else: not shown as an act of the agreement, as shown; the contest shown.
- **BC-3.** Unchanged in substance; 5.10.1 (a settlement is a knot; a held non-receipt in `settlement` is not valid) cited.
- **BC-4.** The chain receipt → invoice → assent by Money's rule 13 and rule 7 (quoted), unchanged. **Changed:** "never that she paid it" goes: the payer is the identity the invoice names in `to` (Money, §2, rule 12); where the invoice names none, the payment has no payer in MOR, and no refund route counts (rule 16): the matter is stated with the payer or with "none in MOR" (`b-payer-named`, `b-payer-none`, `b-paid-by-another` redone with Aunt in `to`). **New:** where Money answers the purpose not shown (rule 11), the receipt is not shown to be the payment for this assent, as shown (`b-purpose-not-shown`); for the ground `disputed_pointer`, the matter is valid naming both sides and neither at fault where a held rotation of the payee disowns the pointer paid (Identity, rule 17; 5.7.7), not shown where none does (`b-disputed-pointer`, `b-disputed-ground-no-rotation`). BC-11's rule is also stated here, as DubLaw's read asks.
- **BC-5.** One matter per signer and receipt; the first contest that passes BC-1, BC-3, BC-4 states it; a later one is shown "the same matter", ordered by naming (5.8.4) without qualifier. Unchanged.
- **BC-6.** Reaches the known parties and the judge, never another filling's holder (5.11.4 quoted); **new:** for `disputed_pointer`, the two names 5.7.7 requires, who disowned with the rotation and who relied with the act.
- **BC-7.** Unchanged (decides nothing; the judge, where the Terms name one, takes the matter without one side at fault, the frame's §5).
- **BC-8.** After the dissolution: 5.13.1 and 5.4.4 ("a contest excepted"), 5.5.3 for a decision (before: counts where the power's cMIP answers valid; after: not valid; no order: not shown; not anchored: not shown, as anchored), 5.8.4 for the order from naming, the record where the Terms name one. **Changed in word:** a filling's holder whose every obligation was met before the dissolution cannot contest after it: her tie is at an end (5.4.3, 5.11.5), so `b-after-dissolution` goes from shown (BC-8) to **not shown (5.11.5)**; a known party keeps standing after the dissolution (`b-known-party-after-dissolution`, new), which is what BC-8 now shows.
- **BC-10.** The readers: a judge, a release kind, an ending condition, the body's part. Unchanged.
- **BC-9 and BC-11** (part 8a, MUSTs of the body's cMIP): §5 below. `b-decided` changes from unchecked to **not met** since item 24 is in ("for the contest" read from `favours`).
- **Part 9.** The header lines rewritten on Agreements §8: kind line "`Agreements, Statement, ` the `mspec` of the kind's cMIP and the kind's name" (`the buyer's contest`); chain line `terms`, `relies_on`, `settlement`; A2 beside `for`; Money's M1 to M4 for the receipt and the invoice; no line for the payer ("an invoice's `to` takes none", M4); nothing of a verdict in any header. The report block is gone. The `contested` word of draft 3's lean does not exist in §8 (F7's lean kept: the client shows the contest beside the purchase from the chain line).
- **Part 13.** Answered since draft 3: F1/KF4 (5.4.4 "a contest excepted"), F11 (valid under the cMIPs a socket names, the frame's §5), F12 (5.5.3 "not valid"), F13 (5.13.1 cites 5.5.1, which routes to 5.12.2). Struck: `under`; the counter signature (checked: part 7 of each text names no kind 1 and no case holds one; nothing rested on it); the report block; the clock; the identifier-in-`for` reading. New friction: F18 (a filling's holder after the dissolution), F19 (purpose not shown), F20 (one signing's bytes), F21 (Development rule 8).

**The baker's contest** (`bakers-contest-draft-4.md`):
- **KC-1.** `work` is the act id of a bake (Envelopes, type 0) and equals the Terms' `bake` (field 11) where present; `bake_at` is not read (KF9). Key name kept (KF10).
- **KC-2.** 5.13.1 word for word as BC-2; the band through 5.12.2's one signing by bytes (`k-one-signing-content-differs`); a member alone not shown, as shown; a claimant with no obligation of its own labelled Q1 (`k-claimant-filling`); with a record, as anchored.
- **KC-3.** Unchanged (one Text or Envelopes act of the signer); the stand-in section "The act a claim rests on".
- **KC-4.** Unchanged; 5.8.4's "a bake makes no claim to the work … this part never picks between bakes" cited in place of draft 26's Envelopes line.
- **KC-5.** The wall: 5.13.1 quoted; his "Who may contest" line quoted; the claimants' spot stand-in.
- **KC-6, KC-7.** Unchanged.
- **KC-8.** As BC-8 for a known party: shown after the dissolution (5.4.4), as anchored with a record (`k-known-party-after-dissolution-record`, new); a decision after: 5.5.3.
- **KC-9.** **Changed:** no release kind among the readers (spec C3, item 23: "DubPay's refund does not read the baker's contest (it names no receipt …)"); the plain words say that a buyer who wants her money back contests herself. Opens no obligation (part 8a: "Nothing").
- **Part 9.** Kind line `the baker's contest`; chain line `terms`, `relies_on`; A5 for the Terms' `bake`, with `bake_at` on the chain line; lacking: a line that `bake_at` is a trace and not a claim (KF9).
- **Part 13.** KF9 and KF10 new; KF11 is Q1; `envelope`/`envelope_at` → `bake`/`bake_at` struck.

## 4. The carried cases whose expectation changed (COUNTED by diffing draft 3's files against draft 4's)

Where only the qualifier changes, the Terms now name a record (`anchoring: "record:test-chain"` in place of `clock`), and 5.9.5 puts "as anchored" in place of "as shown" or of no qualifier on an answer that counts an act under them: `b-filling-counts`, `b-known-party`, `b-content-*` (six cases: the standing of a holder whose content is out of form), `b-paid-by-another`, `b-for-agreement-power`, `b-before-dissolution`, `b-for-agreement-every-signer` (counts: shown → shown, as anchored); the window cases `b-window-inside`, `b-window-outside`, `b-window-edge-start`, `b-window-edge-end`, `b-window-edge-after`, `b-obligation-for-agreement-power` ("per clock" → "as anchored"); `b-decision-after-dissolution` (not valid, as shown → as anchored; 5.6.4 → 5.5.3). Where a rule number changes only: `b-decision-no-order`, `b-invalid-previous` (5.7.1 → 5.6.1), `b-kind-not-held` and `b-decision-cmip-not-held` (§6 → Agreements, §5), `b-terms-not-held` (5.2.4 → 5.1.4), `b-role-on-contest` (§4.1 → Agreements, §3), `b-window-without-record` and its `-cmip-not-held` twin (5.8.4 → 5.9.4), `b-body-cmip-not-held` (5.5.3 → 5.1.2, and a `counts` question added: unchecked). Where the answer's word changes:

| Case | Draft 3 | Draft 4 | Why |
|---|---|---|---|
| `b-after-dissolution` | counts: shown, BC-8 | counts: **not shown**, as anchored, 5.11.5 | her every obligation was met before the dissolution: the tie is at an end (5.4.3, 5.11.5); F18 |
| `b-for-signer-identifier`, `k-for-signer-identifier` | not an Agreements act, §4.1 | **not valid**, the frame, §4 | `for` names an act that begins no agreement: "a person's acts are signed by that person's own keys" |
| `b-decided` | obligation: unchecked, BC-9 | obligation: **not met**, as anchored, BC-9 | spec C3's item 24: "for the contest" is read from the decision's `favours` |
| `b-not-anchored` | obligation: not shown, per clock, BC-9 | obligation and counts: not shown, as anchored, **5.9.5** | "not yet anchored" is the core's answer, not the part's |
| `b-stranger`, `k-no-standing`, `b-window-no-standing` | not shown, no qualifier | not shown, **as shown** | the frame's §5: every answer of absence carries it (INFERRED that the wall is one) |
| `b-fork`, `k-fork` | fork, as shown, 5.7.2 | fork, **no qualifier**, 5.6.2 | a fork rests on two held acts and is no answer of absence (INFERRED) |

## 5. The two rules of DubLaw's read §4, as written (part 8a of the buyer's text; MUSTs of every DubLaw body part)

**BC-9.** "The body's part MUST read a contest of this kind by a known party, or by the holder of a filling the spot's cMIP names (task 22), that names in `settlement` the receipt of the payment for the assent it names (BC-3, BC-4), and that is not decided, as an obligation to that party or holder **not met**, with the contest as its ground: it reads the contest as an act held, before the core's standing (5.13.1) is asked, so that no loop runs through 5.13.1 and the holder's standing does not end under 5.11.5 the moment the delivery is answered met." Then: the tie's end (a contest after the point at which the body answered the last obligation to and from the holder met opens nothing, "and the warning screen says so before anyone signs such Terms"); the window on the record from the assent's anchoring, both edges included, as anchored; a window needs a record (5.9.4: Terms invalid; unchecked where the declaration is not held); no record and no window: not met, as shown, until a decision or a release; decided, per item 24 (`favours`; against: met; for: not met until the refund's receipt or the release of the one owed; past the judge's silence point: unchecked, naming the judge's cMIP; a release counts only under the Terms' power of its sort and only on a contest with standing); the body's cMIP not held: unchecked (5.1.2). Cases: `b-window-*`, `b-no-record`, `b-not-anchored`, `b-decided`, `b-decided-against`, `b-released-no-power`, `b-released-with-power`, `b-contest-before-tie-end`, `b-tie-at-end`, `b-terms-not-anchored`, `b-obligation-for-agreement-power`, `b-body-cmip-not-held`.

**BC-11.** "The body's part MUST answer the payer's obligation met from a valid receipt (Money, rules 5, 9 and 11) that answers an invoice serving the assent (rule 13) and meets the invoice's amount in its unit, with no invoice end: task 18's row allows it …, and a part that waited would hand the buyer's standing … to the payee, whose silence keeps her obligation not met." Proof pending or unknown: unchecked; invalid, short or no receipt: not met, as shown; purpose not shown: not shown, as shown; pointer disowned: disputed (5.7.7). Cases: `b-paid-met`, `b-paid-not-anchored`, `b-payer-named`, `b-payer-none`, `b-purpose-not-shown`, `b-own-not-met`, `b-own-unchecked`, `b-before-paying`, `b-disputed-pointer`, `b-disputed-pointer-other-ground`, `b-disputed-ground-no-rotation`.

The MUSTs are INFERRED (DubLaw's read §4); what they rest on is TRACED: task 18's row ("met MAY be answered from a valid receipt that meets the amount, with no invoice end, and a cMIP that waits for the invoice end states that cost; the payer is the identity the invoice names in `to`"), 5.13.1, 5.11.5, 5.4.3, 5.9.4, 5.9.5, 5.10.1, 5.7.7, Money's rules 9, 11, 13, 15.

## 6. The two stand-ins the brief names, and what rests on each (`stand-ins.md`)

**F1, the standing of a disputed payer** (carrying Q1). Rests on it: `b-disputed-pointer` and `b-disputed-pointer-other-ground` (counts: shown, labelled F1), `k-claimant-filling` (counts: shown, labelled Q1). The checker gives standing where the holder's own obligation is not answered **not met** (met, disputed, none) and labels disputed and none; the texts say that the MOR lead's answer may change it. If the answer is the letter of 5.13.1 as written, the three become not shown, and a claimants' spot would have to give the claimant an obligation to answer met. The baker alone could then contest a disputed payment.

**The anchoring.** Rests on it: every answer "as anchored" (COUNTED above: the buyer's file's counts, obligation, paid and decision questions under Terms naming a record; the baker's `k-known-party-after-dissolution-record`), the window's measure, 5.5.3's order against the dissolution, the tie's end's order, and the completion's anchoring (5.3.1 with 5.9.5). `env.anchor` gives the anchoring task's answers by hand (a plain number per act id); the brief will replace it with a record named in the Terms' `anchoring`, the proof a Statement of a kind the anchoring cMIP (DubPay's) defines, every answer as anchored.

The other sections: the payment's proof narrowed to the rail Module's word, rule 5's entry and rule 11's purpose, by hand (`env.money`); the obligation part the kinds ask for (`env.body`, and BC-11 computed); a spot for claimants (`env.spot`); the act a claim rests on; the kinds' fingerprints (test names; a real socket holding one is invalid, 5.1.1); the spec hash (`env.spec`, Development rule 8); the test identities (the whole model of the vectors); what of Money still has no form here (six items). Draft 3's `money-draft-15.md` is gone: the rewrite's Money part is cited by rule.

## 7. Every INFERRED choice

1. **`for` naming an identity** in the file's `identifiers` list is read as naming a genesis act held through its chain, "not one that begins an agreement": not valid (the frame, §4), never by the form of the name; `for` naming an act not held: unchecked (5.12.2).
2. **Tom's assent `A0`** is added to every buyer's case where Tom is a known party named as a signer and had no assent, so that the Terms are complete by 5.3.1's default; it is anchored at 15. Draft 3 did not ask the completion. In carried cases under Terms naming a record where the case gave no anchors of its own, every Statement of `T1` is anchored, in list order, one point after the last anchored act (so that 5.9.5 does not make them not shown for want of a point draft 3 never had).
3. **The completion needs anchored assents** where the Terms name a record: an unanchored assent does not yet count under them (5.9.5), so the Terms are not shown complete, as anchored (`b-terms-not-complete`).
4. **The qualifiers.** Shown standing, met and not met under Terms naming a record: as anchored; the wall, no standing, not a valid contest, no receipt: as shown (an answer of absence); fork: none; unchecked and invalid: none; disputed: none. The decision's not valid after the dissolution: as anchored with a record, as shown without.
5. **The tie's end** is after the point at which the last obligation to and from the filling was met (the body's ground `met_by`, placed by the record or by knots); at least one obligation existed; where no order is shown, the tie is read as open (the protective reading, since BC-9 reads an undecided contest as an act held). Q1's lean: a filling with no obligation never reaches the tie's end.
6. **The window's edges** are both included, kept from draft 3; its length is a difference of two points of the record; how a point is written is the anchoring cMIP's.
7. **The need of a record** where `contest_window` is set is a parameter-dependent need of the body's cMIP (not in field 14), carried as the checker's rule for the test name `fp:k1-words-test` (no `env.declares`): Terms invalid (5.9.4) where the cMIP is held, unchecked where not.
8. **`work`** in the baker's content is the act id of a bake (Envelopes, type 0), equal to the Terms' `bake`, keeping draft 3's key name; the brief's "work hash" is read as that act, since Terms name a bake and not a work (KF10 asks DubLaw).
9. **Decided** (item 24): `favours` is the position of the favoured party in the Terms' `parties` (counted from 0 in the JSON; a header shows it counted from 1); against the contest: met, ground the decision; for it: not met until a receipt the refund's cMIP reads or the release of the one owed; the silence point: unchecked, naming the judge's cMIP. The checker reads `favours` and a release kind `kind:test-release` whose power is `fp:release-test-power`; the refund's receipt is not modelled.
10. **"Before anyone signs"** (item 24, the release's power) is read as "the Terms carry a power of the release's sort": nothing in the acts can show when a power was agreed, the Terms being one act.
11. **One signing** (5.12.2) is matched by the JSON of the fields the rule names (the Statement's `terms`, `kind`, `content`, `settlement`, `resolves`, `continues`, `role` and its `for`, for fields 1, 2, 3, 9, 10, 11, 12), no bytes existing here.
12. **A decision under no dissolution**: unchecked (the judge's cMIP's answer under task 20 is not written); under a dissolution: 5.5.3's three outcomes and 5.9.5's fourth.
13. **BC-5's "same matter"** is read against the first earlier contest of the signer on the receipt that passes BC-1, BC-3 and BC-4 (a malformed first states no matter, probe A).
14. **The readers** (BC-10, KC-9) are constants of the texts, not computed.
15. **A party agreement's dissolution** is not modelled: P1 is read as not dissolved; its completion is read by 5.3.1's default from the acts held.
16. **The payer** is reported with the matter (`payer`: the invoice's `to`, or "none in MOR"); the texts say a header has no line for it (M4).
17. **The probes and the planted expectations** are kept from draft 3; probe B now uses a record (the contest before the act at which the dissolution stands).
18. **The baker's `k-claimant-filling`** gives the claimant's own obligation `none` by hand (`env.body … own`), the one place `own` is used.
19. **The decision kind's cMIP in a power's socket** is `fp:judge-draft-1` (draft 3's name), its sort `kind:test-decision`; the checker reads a decision as held where a Statement of that kind names the contest in `relies_on`.

## 8. Where this session reads the rewrite otherwise than DubLaw's reading, rule quoted

None in substance. Three refinements, for DubLaw to confirm:
- DubLaw's read §4 (i) says a contest after the last obligation to her is met "counts for nothing". The texts and vectors say **not shown**, as an act of the agreement, naming 5.11.5 ("its holder's standing to contest ends with it (rule 5.13.1)"), since "counts for nothing" is not a word of the frame's §5 and 5.13.1's own word for a contest without standing is not shown; and they add Q1's lean: the tie ends only where there was at least one obligation.
- DubLaw's reading of BC-8 says the dissolution excepts a contest (5.4.4) and the brief's case list says "a filling's holder cannot contest after dissolution". The texts hold both: the known party keeps standing after the dissolution (`b-known-party-after-dissolution`), while a filling's holder's standing ends with the tie, not with the dissolution: 5.4.3 ("a filling whose obligations are met is owed nothing, and is no party to the dissolving") and 5.11.5. Where a dissolution stands, every obligation is met, so every filling's tie is at an end unless a contest of its holder's was held before (BC-9). `b-after-dissolution` records the word change (F18).
- The reading says the payer's rule "also stated in BC-4": done, with one narrowing. BC-4 reads the payer from `to` and never asks the receipt's proof (F6, kept): the matter stands on a receipt whose proof the rail Module rejects, while BC-11 answers her obligation not met from it. The two answers are of two readers and are displayed each as its own (the frame, §5, "Where two layers answer of one act").

## 9. Findings for the MOR lead

None new; the MIR was not changed anywhere. The two already sent stand, with what rests on them here: **F1** (5.13.1 against 5.7.7: three answers rest on its stand-in, §6) and **Q1** (a filling with nothing to answer met: one answer, `k-claimant-filling`, and the tie's end reading in BC-9). Two observations that are **not** findings, for the record: 5.8.4's "holds from the baker" trace (`bake_at`) may be misread beside a baker's contest as a claim to the work; the texts answer it with a client's line (KF9), since 5.8.4 already says "a bake makes no claim to the work (Envelopes, §6), and this part confers none". And task 18's row with Money's rule 11: on a rail whose proof binds no purpose, an invoice naming no `to` leaves the payment's purpose not shown and the body answers met from no such receipt (F19), a cost his words of 12 December accept ("Agreed. It need a Mor identity tied to it").

## 10. Questions for DubLaw, with this session's lean

1. **The wall's qualifier.** Draft 3 gave "not shown" for a stranger's contest with no qualifier; draft 4 gives "as shown" (the frame: "Every answer of absence … carries it"). Lean: keep "as shown"; a filling's proof not held could show standing.
2. **A fork's qualifier.** Draft 3: "as shown"; draft 4: none. Lean: none; the fork rests on two held acts, and 5.6.2 names it so.
3. **`work` as a bake's act id** (KF10). Lean: keep it, since Terms carry `bake` and not a work hash; rename the key `bake` only if DubLaw wants the field to say what it holds.
4. **The act a claim rests on** (KF3): a bake or a Text act of the signer's; never a key delivery or an encryption key. Lean: as written; the stand-in section says so.
5. **A claim for a band** (KF7): one signing by every member, or a power of the baker's kind's sort. Lean: as written (5.12.2); no vector of a band's own bake exists yet.
6. **Item 24's silence point**: the texts answer unchecked naming the judge's cMIP (J2, on its branch). Lean: keep until J2 is on the rewrite, then cite its rule.
7. **`disputed_pointer`'s two names in BC-6**: the frame requires them of a disputed answer; BC-6 lists whom the contest reaches. Lean: keep them in BC-6, so that a client shows the one who disowned beside the one who relied, neither at fault.
8. **`b-decided`'s word** (unchecked → not met) rests on item 24 and on reading `favours` as a position in `parties`. Lean: confirm against DubPay's refund draft before the text is put forward as final.

## 11. Commands and output

From the C3 worktree at `d621458` (before any change):

```
$ node tools/dublaw/wave-5/contests-3/check.mjs | tail -4
buyers-contest-draft-3.md: 45 cases, 45 match (65 questions, 65 match)
bakers-contest-draft-3.md: 26 cases, 26 match (36 questions, 36 match)
the obligation part (stand-in): 13 cases, 13 match (13 questions, 13 match)
ALL: 84 cases, 84 match; answer words given: fork, invalid, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; probes: 4, match: 4; planted wrong expectations: 2, caught: 2
$ echo $?
0
```

From this repository's root on `claude/dublaw-w1-c4-contests`:

```
$ sha256sum <MOR>/docs/mir/next/MIR.md      (MOR at fa932fe7; the same at 1fd7fd55 by git show)
1e88782223d10abd959672de3a66c630c82c47b8a02e897257577105aaa6f2dd
$ node tools/dublaw/wave-1/contests/check.mjs | tail -3
buyers-contest-draft-4.md: 82 cases, 82 match (126 questions, 126 match); ...; answers resting on a stand-in's lean: F1: 2
bakers-contest-draft-4.md: 29 cases, 29 match (39 questions, 39 match); ...; answers resting on a stand-in's lean: Q1: 1
ALL: 111 cases, 111 match; answer words given: disputed, fork, invalid, met, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; probes: 4, match: 4; planted wrong expectations: 2, caught: 2
$ echo $?
0
```

The vectors were produced from draft 3's files by a scratch script of this session that is not committed ("You build no code beyond the checker"); the files are the deliverable, and every case's `says` was written or rewritten by hand where its expectation changed (§4). The full checker output, one line per question with the ground given, is what `node tools/dublaw/wave-1/contests/check.mjs` prints; exit 0 only where every case, probe and planted expectation comes out as expected.

## 12. What DubLaw checks next (from the brief)

Rerun the checker; open every file; read the diff and the two texts against the rewrite; the lead reads after; one stranger's read when the texts are put forward as final (`docs/dubs/common.md`). The MOR lead's answers to F1 and Q1 may change the three labelled answers: that is why they are stand-ins.

---

## DubLaw's check, 29 December 2026, 19:20

*DubLaw's, in its window; the session's report above is its record and is not edited.*

- **Rerun** from a fresh checkout of the branch at `8d7a839`: 111 of 111 (82 and 29), 4 probes, 2 planted expectations caught, exit 0; draft 3's checker on its branch at `d621458`: 84 of 84, exit 0. Every file opened; the diff read (7 files, 18,516 lines); no key, address, port or personal name in it.
- **The texts read against the rewrite**: the rules quoted are the rewrite's, by number and at the lines the session cites, which hold at `f9875d9f` too (ten lines edited in place that evening, 1,902 lines before and after). One slip corrected: v38's commit in §12 of the buyer's text, `c894ac4b` for `c894ab4c`.
- **F1 and Q1 struck.** His word of 29 December settled both as the vectors had taken them (MOR's `decided-edits.md`, the L2 and LQ entries): 5.13.1 bars a filling's holder only by an obligation the body's cMIP answers not met; 5.11.5's tie ends only once there has been at least one obligation. DubLaw placed the new wordings in BC-2, KC-2 and BC-11 and in the plain words, struck the stand-in section (kept as a record), removed the `stand_in` labels from the three cases and the checker's lean, and reran: 111 of 111, exit 0. The anchoring stand-in stays, DubPay's cMIP being unwritten; its carrier is the text's since his word of 18:15 (5.9.5's new sentence), said in the section.
- **The session's questions, DubLaw's answers** (§10): 1, keep "as shown" on the wall. 2, none on a fork. 3, keep `work` as the bake's act id; no rename. 4, as written. 5, as written. 6, keep until J2 is on the rewrite. 7, keep the two names in BC-6. 8, confirm against DubPay's refund draft before final. The three refinements of §8 are right, and DubLaw's read is to be read with them (not shown, as an act of the agreement, is the word; a filling's holder's standing ends with the tie, not with the dissolution).
- **For the MOR lead**: nothing new; the two observations of §9 go to the lead as observations.
- **Not final.** No stranger's read yet; the lead reads first.

---

## The answers pass, 30 December 2026

*One session of DubLaw's, on this branch from `248d7bb`. It places the answers that `answers-to-the-read.md` marks "Fixed by the pass" and adds no rule of its own; where an answer left a choice, the choice is named below. The parts above are records and are not edited. Marks as above.*

**In plain words.** The stranger's read listed seventeen places to mend: a text, its vectors and the checker not saying the same thing, a sentence missing, a citation or a count off. DubLaw had mended one (D2) and answered the rest; this pass wrote those sixteen answers in, and three sentences more. Three cases are new, two old cases are asked one question more, and five expected answers changed: one in its word, two in the rule they name, two in their qualifier. Nine things came up that the answers did not foresee; they stand below as questions, and nothing was changed for them. The first matters most: in the vectors the judge and the band's manager sign for agreements they are no party of, and the rewrite says that such an act is not valid.

### The ground, and the counts (COUNTED)

The core: MOR main `f9875d9f`, `docs/mir/next/MIR.md`, sha256 `b863dcd44e0caad240139f3459d5739c9e9fd5dcc69c0e406f1e174a38371a82`, computed by this session and equal to the brief's. Nothing in MOR's repository was changed.

| `check.mjs`, from the repository root | Cases | Questions | Match | Exit |
|---|---|---|---|---|
| before any change (`248d7bb`) | 111 (82 and 29) | 165 (126 and 39) | all | 0 |
| after the pass | 114 (84 and 30) | 170 (130 and 40) | all | 0 |

- The four probes match and the two built-in plants are caught, before and after.
- **Two more wrong expectations, planted in a copy:** `b-decided-power-not-valid`, its obligation `met` for `not met`; `k-claimant-filling-after-dissolution`, its rule `KC-2` for `KC-8`. Both print DIFFER: 112 of 114, exit 1.
- **Nothing else moved:** the edited checker on the vectors as they stood at `248d7bb` matches 104 of 111, and the seven that differ are the seven the answers reach (`b-purpose-not-shown`; `b-decided`, `b-decided-against`; `b-asks-above`; `b-receipt-not-held`; `b-own-not-met`, `b-before-paying`).
- **Each fix undone alone, in a copy** (D12 and D13, which the checker already read so, by making it read the other way): the case or cases placed for it differ and no other does, save that D13's also moves `k-claimant-filling`, the same reading before the dissolution.

A count says the text and its vectors agree, nothing more.

### Each item, with the files and lines

Lines are those of the files in this pass's commit; a case is given by its first line. *Buyer's* and *baker's* are the two texts; *vectors B* and *vectors K* their files; *checker* is `tools/dublaw/wave-1/contests/check.mjs`.

| Item | What was placed | Where |
|---|---|---|
| D1 | An own obligation answered not shown no longer bars standing. `b-purpose-not-shown`, `counts`: shown, BC-2, as anchored, the filling named, the obligation's own answer (not shown, BC-11) beside it | checker: the line after 223 gone (it was 221); vectors B 7897 |
| D2 | Done by DubLaw before this pass; not touched | |
| D3 | The checker reads the power's answer on a decision from `env.power`, and `favours` only where that counting is valid; unchecked gives unchecked; otherwise the decision decides nothing and the note names it. Valid: `b-decided` (not met) and `b-decided-against` (met), words unchanged. Unchecked: `b-decided-power-unchecked`, new. Not valid: `b-decided-power-not-valid`, new, not met as before the decision | checker 335 to 357 (`decision()`), 411 to 431 (`obligation()`); vectors B 12982, 10415, 10588, 10759 |
| D4 | BC-9's sentence on a contest after the dissolution; `b-known-party-after-dissolution` gains `obligation`: not shown, BC-9, as anchored, "after the dissolution: no obligation opens" | buyer's 97; checker 410; vectors B 9383 |
| D5 | `b-asks-above`, `matter`: BC-5, its note kept; the checker's literal gone | checker 283, 299; vectors B 4534, and 47 (the `questions` legend) |
| D6 | "as shown, or as anchored where the Terms name a record", on Terms not complete | buyer's 54; baker's 54 |
| D7 | `b-receipt-not-held`: BC-3; BC-4 keeps only the invoice | buyer's 69; checker 268; vectors B 2872 |
| D8 | BC-11's not met: as anchored where the Terms name a record, as shown where they name none | buyer's 100; checker 168 to 187 (six answers); vectors B 8705 (`b-own-not-met`), 8570 (`b-before-paying`) |
| D9 | "the signer's assent is the Terms act itself; a co-author's is its own Statement" | buyer's 68 (BC-3), 136 (F8) |
| D10 | KC-1 cites the ledger's entry by heading and date | baker's 58 |
| D11 | Agreements, §6, quoted as it reads | `stand-ins.md` 13 |
| D12 | Which questions the anchoring stops and which it does not, INFERRED; `b-not-anchored` gains `matter`: valid, BC-5, as shown | buyer's 54; baker's 54; vectors B 12817 |
| D13 | KC-8's sentence on a filling which never had an obligation; `k-claimant-filling-after-dissolution`, new: shown, KC-8 | baker's 65; vectors K 3376; `stand-ins.md` 58, 98 (the case named where cases are listed) |
| D14 | BC-2: "with no contest of the holder's that the body part reads as an obligation (BC-9)" | buyer's 63 |
| D15 | The copy of BC-9 and BC-11 goes; the section keeps what waits and points to part 8a, which says it governs | `stand-ins.md` 3, 40 to 44; buyer's 95; checker 382 (a comment) |
| D16 | Part 11's counts, the added cases named: the buyer's 58 carried, 24 added by draft 4, 2 by this pass, 84; the baker's 26, 3, 1, 30. Checked by code against draft 3's files | buyer's 117; baker's 97; vectors B 49 and K 49 (`answers_pass`) |
| D17 | The header's citations of `docs/lead/` at `fa932fe7` gone; the payer cited to Money §2 and rule 12 | buyer's 7 |
| The read's 3.9 | The vectors' `filling` is the spot's answer echoed; "holds from the baker" is no answer to the claim; valid is never a verdict | buyer's 117, 19; baker's 97, 115 (KF9), 19 |

Under each title, line 3: "Answers to the stranger's read placed, 30 December 2026 (answers-to-the-read.md)". The checker's header says the same at 17 and 18. No quotation of the core in the two texts and `stand-ins.md` was altered; two were added (5.11.5 in KC-8; §6 in the anchoring's label), both found word for word at `f9875d9f`.

### Where an answer left a choice, and which was taken

1. **D3, where the power's answer is read:** in `decision()` itself, so that the question `decision` and the obligation read one answer. The rule named stays 5.5.3, as it was. Both new cases stand on `b-decided-against`, whose `favours` would give met if it were read.
2. **D3, "where not valid":** a decision whose counting is *not shown* (not anchored, or no order shown against the dissolution) decides nothing either. Before this pass such a decision was read as deciding, save one not anchored under a dissolved agreement. BC-9's words did not need changing: they already say "a decision counting under the Terms' power".
3. **D3 and D4, the reason:** held in the case's `note`, which the checker compares, as it already did for a release that counts for nothing.
4. **D4, the qualifier:** as anchored where the Terms name a record, as shown where they name none, as the tie's end has it. "After" is read by the same test as BC-8.
5. **D5:** the note "shown as asked (BC-7)" stays, since BC-7 is the rule that says so; `decides` still names BC-7.
6. **D6 and D12 are in both texts:** each has a "Beneath" paragraph, and the checker answers both kinds alike.
7. **D8 reaches `b-before-paying`,** which the answers do not name: the same rule under the same record. BC-11's *not shown* stays as shown, as its words say.
8. **D10's date:** the answers say the entry of 2 December; the ledger has the words under "The header's lines, one by one", 29 November (`docs/decisions.md` at `f9875d9f`, lines 656 and 667). Cited as the ledger has it.
9. **D11:** quoted, rather than the marks dropped.
10. **D13's case names no record,** as `k-claimant-filling` names none, so its answer carries no qualifier. The dissolving Terms have the copier alone as party: the only known party of T1 (5.4.2(e)), a filling's holder having no say (5.11.4).
11. **D15:** one thing only the copy said is kept in the section, as how the vectors hold a decision: `favours` is a position among the Terms' `parties`, counted from 0.
12. **D17:** the header's four ledger entries are cited at `f9875d9f`, where each stands under the same heading and date.

### Questions for DubLaw: found in the pass, nothing changed for them

1. **Who may sign for an agreement (5.5.1(b)).**
   - *The rewrite* (line 1451, the same at `1fd7fd55` and `f9875d9f`): an act carrying `for` counts "where that agreement's Terms carry the signer's own assent, counted in the signer's name as a known party of them (rule 5.3.2)", and "Where the signer is no known party of the agreement, the act is not valid." Its table of answers says it again (line 1582).
   - *The vectors:* `judge1.test` signs `D1` for `T1` and `g.test` signs for `P1`; each is named only in a power's parameters, never among the parties.
   - *What it reaches* (COUNTED): 19 of the 114 cases hold such an act, 9 the judge's and 10 the manager's. With the condition put in a copy of the checker, 10 cases differ, 8 of them in the answer's word: `b-decided-against` is not met, for met; `b-for-agreement-power` and `k-for-agreement-power` are not valid, for shown. So the *valid* that D3 gives by hand is the power's answer alone; the checker's comment says that the rest is not modelled.
   - *What has been said of it:* neither the stranger's read, the answers nor DubLaw's read of 29 December names the condition. DubLaw's judge, draft 2 (`claude/dublaw-w5-j2-judge`), says the contrary on the older companion's words: "The judge need not be a party." MOR's two comparisons differ: the first says the condition is dropped, "so a delegate need not be a party" (`docs/mir/next/compare-agreements.md`, line 32), the second shows it there (`compare-agreements-2.md`, line 30).
   - *Lean:* ask the MOR lead, through the Dubsar Suite lead, whether the condition is meant. If it is, the judge and the manager become known parties of the test Terms, each with an assent, and the judge's text follows; the cost is that a known party has a say in the default ending (5.4.2(e)) and standing to contest (5.13.1).
2. **A contest outside the window, decided.** BC-9 says a contest anchored outside `contest_window` is not shown as an obligation. The checker reads a decision, and a release, before the window: with a decision for it, such a contest answers *not met* (COUNTED in a scratch case, the same before this pass). No case walks it. *Lean:* the window first, and a case.
3. **`b-own-not-met`, `counts`:** not shown, *as shown*, now rests on a not met given *as anchored*. By the frame's §5 the standing's qualifier would follow. *Lean:* yes, in BC-2 and the checker alike.
4. **BC-8 and F18 against D13.** BC-8 says of contesting after the dissolution "A filling's holder cannot", and F18 that "only a known party contests after the ending"; a filling which never had an obligation can. BC-2 says that this kind meets such a filling "only where the Terms carry no price". *Lean:* a clause in each, pointing to KC-8.
5. **The buyer's plain words** keep "with no contest of hers held before", the looseness D14 mended in BC-2. *Lean:* the same mend, in plain words.
6. **The buyer's part 12** cites `removed-from-the-core.md` twice (lines 124 and 125); its folder and commit stood only in the header line D17 removed. *Lean:* name them there, or cite the ledger.
7. **The pin named in the vectors and the checker** (`built_on`; the checker's line 10) is `1fd7fd55` alone, while cases rest on 5.13.1, 5.11.5 and 5.9.5 as they read at `f9875d9f`. *Lean:* name both, as the texts do.
8. **Words left from before 29 December,** on which no answer rests: `b-own-not-met`'s `says` ("not answered met") and the checker's ground at line 223 ("does not answer the holder's own obligations met") speak as the old 5.13.1 did; `b-disputed-pointer-other-ground`'s `says` calls her standing "F1's stand-in", which is struck. *Lean:* mend at the next touch.
9. **A release, in part 8a,** counts "only where the Terms' power says so before anyone signs"; the copy D15 removed was closer, "the Terms' power of the release's sort answers valid", which is what the checker and `b-released-with-power` hold. *Lean:* take those words into part 8a.

### Commands and output

```
$ sha256sum <MOR>/docs/mir/next/MIR.md      (MOR at f9875d9f)
b863dcd44e0caad240139f3459d5739c9e9fd5dcc69c0e406f1e174a38371a82
$ node tools/dublaw/wave-1/contests/check.mjs | tail -3      (at 248d7bb, before any change)
buyers-contest-draft-4.md: 82 cases, 82 match (126 questions, 126 match); ...
bakers-contest-draft-4.md: 29 cases, 29 match (39 questions, 39 match); ...
ALL: 111 cases, 111 match; answer words given: disputed, fork, invalid, met, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; probes: 4, match: 4; planted wrong expectations: 2, caught: 2
$ node tools/dublaw/wave-1/contests/check.mjs | tail -3; echo $?      (after the pass)
buyers-contest-draft-4.md: 84 cases, 84 match (130 questions, 130 match); ...
bakers-contest-draft-4.md: 30 cases, 30 match (40 questions, 40 match); ...
ALL: 114 cases, 114 match; answer words given: disputed, fork, invalid, met, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; probes: 4, match: 4; planted wrong expectations: 2, caught: 2
0
```

The vectors were edited by a scratch script and written back in the form they were stored in, so that the diff shows only the cases above; neither the script nor the planted copies are committed.

## The scoping pass, 30 December 2026

*One session of DubLaw's, on this branch from `6a22bdb`. It places his word of 30 December on keepers and records, and DubLaw's answers to the nine questions of the answers pass (`answers-to-the-read.md`, its last section). It adds no rule of its own; where an answer left a choice, the one it leans to was taken and is named below. The parts above are records and are not edited. Marks as above.*

**In plain words.** A keeper is a relay an agreement names, where its acts are kept and fetched. His word of 30 December says when it matters. Where the agreement names a record, the record alone decides what counts: a contest written in it counts wherever the copy was found. Only where the agreement names keepers and no record must a contest be at the keepers. Both texts now say so, and a new case walks it. The second change is about time: the window for a contest is read before any judge's decision, so a contest made too late, though still shown, opens no obligation, and a decision on it decides nothing. A named party who also buys is counted once, as a named party. Three cases are new, and one old answer changed, in its qualifier and not in its word. The last pass's first question, who may sign for an agreement, was closed by his "Yes pls": the judge and the band's manager stand as they were, and both texts cite the rule. Four things came up that the answers did not foresee; they stand below as questions, and nothing was changed for them.

### The ground, and the counts (COUNTED)

The core: MOR main `dcde58a7`, `docs/mir/next/MIR.md`, sha256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, 1,946 lines, computed by this session and equal to the brief's. Nothing in MOR's repository was changed.

What moved since `f9875d9f`, by `diff`, part by part: the frame 2 lines, Agreements 15, Development 4, and Money throughout, as the brief says (Money: 61 lines gone, 104 in their place); and **two lines of Identity, which the brief does not name** (373 and 680 at `dcde58a7`: a chain act that carries one pair of specification and kind twice is not an Identity act). Neither text cites them, and no answer rests on them.

| `check.mjs`, from the repository root | Cases | Questions | Match | Exit |
|---|---|---|---|---|
| before any change (`6a22bdb`) | 114 (84 and 30) | 170 (130 and 40) | all | 0 |
| after the pass | 117 (87 and 30) | 173 (133 and 40) | all | 0 |

- The four probes match and the two built-in plants are caught, before and after.
- **Two more wrong expectations, planted in a copy:** `b-keepers-and-record`, *not shown* for *shown*; `b-decided-outside-window`, *not met* for *not shown*. Both print DIFFER: 115 of 117, exit 1.
- **The old order, in a copy:** with the decision read before the window, `b-decided-outside-window` differs and no other does: 116 of 117, exit 1.
- **Nothing else moved:** of the 170 questions asked before, 169 have the same answer, qualifier and rule. The one that moved is `b-own-not-met`'s `counts`, as anchored for as shown (item 3).
- **This checker on the vectors as they stood at `6a22bdb`** matches 110 of 114. The four that differ are `b-own-not-met` and the three cases whose invoice named its payer in `to`.
- **Each change undone alone, in a copy:** the qualifier moves `b-own-not-met`; the keepers read as a gate beside a record, `b-keepers-and-record`; the filling read before the known party, `b-known-party-holds-filling`; the payer read from `to`, the three cases that name one. No other case differs.
- **Money:** no expectation changed for a Money rule. No vector holds a receipt with neither `answers` nor `text`, or an invoice with neither `serves` nor `text`, and none gives rule 5 any word but `counts`.
- **The quotations:** the two texts and `stand-ins.md` hold 313 quoted passages. 210 stand word for word at `dcde58a7` and none only at `f9875d9f`; 52 stand in MOR's ledger, its `decided-edits.md`, the anchoring cMIP's draft 1 or task 18's row at `21b5e29a`. The other 51 were read one by one: the texts' own names and words, draft 3's, the suite's, and his words of 29 December in Dubsar's `docs/decisions.md`.

A count says the text and its vectors agree, nothing more.

### Each item, with the files and lines

Lines are those of the files in this pass's commit; a case is given by its first line. *Buyer's* and *baker's* are the two texts; *vectors B* and *vectors K* their files; *checker* is `tools/dublaw/wave-1/contests/check.mjs`.

**Part one, his word of 30 December**

| Item | What was placed | Where |
|---|---|---|
| 1, the stated where | At the keepers where the Terms name keepers and no record (5.9.2); where they name a record, once anchored to it, from any copy whose act id the record commits to, the keepers conditioning nothing (5.9.5). Quoted as they read at `dcde58a7` | buyer's 95, and 54, 58, 150; baker's 83, and 54, 58 |
| 1, "how many keepers and which" | Neither text says it (COUNTED: 0), so there was nothing to scope | |
| 2, keepers and a record | `b-keepers-and-record`, new: shown, BC-2, as anchored. `env.at_no_keeper`, in that case only. The checker reads it for the trace of `counts` and for nothing else: one of its lines holds the word "keeper", none before (COUNTED) | vectors B 12207, 45; checker 209, 471; `stand-ins.md` 94, 98 |
| 3, B2 | A known party who also holds a filling is counted once, as a known party (5.3.2). No case held such a signer (COUNTED): `b-known-party-holds-filling`, new: shown, BC-2, as anchored, no filling named | buyer's 66; baker's 63; vectors B 12367; checker 207, 219 (a trace) |
| 3, C2 | 5.9.4's sentence for the Terms' sockets; the frame's §6 for a Statement's own `kind` socket, which both kinds answer with `null` | buyer's 54; baker's 54 |
| 3, C4 | Neither text says that an act or an attempt is "not put" (COUNTED: 0), so there was nothing to cite | |
| 3, K4 | An answer as anchored is read again where the record no longer carries the act (5.9.5, quoted); no case | buyer's 71; baker's 63 |
| 3, Money | `payer` for `to`; the payer an identity, or an agreement by its root (§2, rules 11 and 12; task 18's row at `21b5e29a`); a receipt with neither `answers` nor `text` not valid (§3); `paid`'s three cases (§3); a receipt whose `amount` is not the proof's not valid (rule 9) | buyer's 73, 104, and wherever the field was named, 9, 23, 85, 111, 113, 121, 126, 146; vectors B 3722, 7583, 9387 (the invoices), 7748, 7901 (words), and the legend; checker 13, 194, 262, 281, 288, 305 |
| 3, W5 and W8 (in `stand-ins.md`, "The payment's proof, narrowed" and "What of Money still has no form here") | What Money's text now gives, struck and cited by rule: `paid`'s forms and the route to a text (§3), the word where a condition of rule 5 fails, rule 9's amount, rule 4's invoice, how a refund is placed (rule 16). What stays by hand is named | `stand-ins.md` 30 to 36; 96; 104, 107, 109 |
| 4, the built-on line | `dcde58a7` with its sha256 and the places that moved; `f9875d9f` in the history line only | buyer's 9, 11; baker's 9, 11; `stand-ins.md` 3; vectors B and K 7; checker 10 |

**Part two, DubLaw's answers**

| Item | What was placed | Where |
|---|---|---|
| 1 | 5.5.1(b), "who may act under a power being that power's cMIP's answer (task 20)", TRACED, wherever a decision or the manager's act counts under a power. F22 and KF12, new: raised and settled, the ledger's entry cited by heading and date | buyer's 70, 77, 101, 149; baker's 63, 69, 122; checker 127, 342; `stand-ins.md` 117 |
| 2 | The window first. `b-decided-outside-window`, new: not shown, BC-9, as anchored, the decision named beside the answer as deciding nothing | buyer's 101; vectors B 10937; checker 419 to 425 |
| 3 | The standing takes the qualifier of the not met it rests on (the frame, §5): `b-own-not-met`, `counts`, as anchored | buyer's 67; vectors B 8709; checker 230 |
| 4 | The exception, in the answer's words | buyer's 77 (BC-8), 145 (F18), 67 (BC-2) |
| 5 | "with no contest of hers that the body part reads as an obligation (BC-9)" | buyer's 23 |
| 6 | Both words cited to the ledger, by heading and date | buyer's 128, 129 |
| 7 | Done in part one, item 4 | |
| 8 | The three old wordings | vectors B 8709, 8257; checker 230 |
| 9 | "only where the Terms' power of the release's sort answers valid" | buyer's 101 |
| D16 | Part 11's counts: the buyer's 87, being 58, 24, 2 and 3; the baker's 30, unchanged. By code against the files at `06057ca` and draft 3's: the names added are those three, none is gone, none stands twice | buyer's 121; baker's 101; vectors B and K 51 (`scoping_pass`) |
| The anchoring | `stand-ins.md` points to the anchoring cMIP's draft 1 (pull request 103) and quotes its rule 14; the plain numbers are the points of a whole-number Module with no margin, said in the vectors' first lines | `stand-ins.md` 13, 18, 22, 24; vectors B and K 8 (`points`) |

Under each title, line 5: "Scoping pass, 30 December 2026: his word of 30 December and the answers pass's questions placed (answers-to-the-read.md)". The checker's header says the same at 18 and 19.

### Where an answer left a choice, and which was taken

1. **The built-on line's place.** The brief says under the warning box; it stays under the title and above the box, where `docs/dubs/cmip-form.md` puts it and where it stood. The history is a line of its own beneath it, so that `1fd7fd55` and `f9875d9f` stand nowhere else in the two texts.
2. **`21b5e29a`** is cited in BC-4 and named in the built-on line. Every other word of Money is cited at `dcde58a7`.
3. **Names in the vectors.** `to` becomes `payer` on the three invoices that carry it. Receipts keep `rail`, the legend saying that it stands for Money's `rail module`: renaming it would touch all 89 receipts for no answer.
4. **B2's case names no filling** with the standing, the party being counted as a party. The checker answered so before; its trace now says why.
5. **K4 stands once in each text,** beside the words it qualifies: BC-2's and KC-2's traced lines.
6. **Item 2, the reason** is held in the case's `note`, which the checker compares, as the answers pass did for a decision that does not count under its power.
7. **Item 2, what else is read after the window:** a release, and a contest whose assent is not yet anchored where a window is set. Both follow from the answer's own reason, that what is no obligation has nothing to be decided. No case walks either (question 4).
8. **Item 3 is written in BC-2 alone.** The answer names BC-2 and the checker, and KC-2 reads "word for word as BC-2".
9. **Item 6.** The ledger has both words, so `removed-from-the-core.md` is cited no more: conversion under "MOR stops at what it can compute: a payment to a disowned pointer is an unsettled dispute; conversion is an agreement above Money", 11 December; the vow under "The header's lines, one by one", 29 November.
10. **Item 9.** The words of `b-released-no-power` quote spec C3's item 24 and stay.
11. **W9's section,** struck by DubLaw, is touched in its last sentence only: the commit (`dcde58a7` for `cade276d`), and the places that now cite the rule.

### Questions for DubLaw: found in the pass, nothing changed for them

1. **A filling under a price, never invoiced: no obligation, or one not met?**
   - Item 4 makes BC-2 say that such a filling "never had an obligation either". BC-11 says that where "no such receipt is held" the payer's obligation is **not met**, invoice held or not.
   - *In a scratch case* (a price, the spot's cMIP naming her filling by hand, no invoice, no receipt; COUNTED): `paid` not met, BC-11, and so `counts` not shown, BC-2. She is barred, where BC-2's new words say that she never had an obligation. With the buyer's spot of wave four there is no filling before the payment, so only another spot's cMIP reaches it.
   - *Lean:* a clause in BC-11, that where no invoice serving the assent is held the part reads no obligation of the payer's. In a copy of the checker this moves one answer, `b-before-paying`'s `paid` (COUNTED).
2. **An invoice made for an agreement that is not its payee.** Money's rule 4 at `dcde58a7`, new on 30 December, makes invalid an invoice "that carries `for` and whose `payee` is not the root `for` names". BC-4 names rule 7 alone, and so does the checker, which passes any invoice signed by its payee, whatever its `for` names (a scratch case: `matter` valid, `paid` met; COUNTED). No vector holds one. *Lean:* rule 4 beside rule 7 in BC-4 and in the checker, with a case.
3. **The plain words on a late contest.** The buyer's "In plain words" says where the window starts, and not that a contest anchored after it opens no obligation. Part 8a asks a client to show that much (line 102). Neither says what BC-9 now says, that a judge's decision for her does not change it. *Lean:* one sentence in the plain words, and the same clause in what line 102 asks a client to show.
4. **What else the window's order reaches, with no case.** Each run as a scratch case (COUNTED):
   - (a) a release on a contest outside the window: met before this pass, now not shown, BC-9;
   - (b) an assent not yet anchored, a window set, a decision held: the decision's answer before, now not shown, 5.9.5;
   - (c) the same with a record and no window: still the decision's answer, not met, as anchored, although nothing counts under such Terms before it is anchored (5.9.5).
   - *Lean:* (a) and (b) stand, each with a case; (c) reads not shown, 5.9.5, as (b) does, with a case.

### Commands and output

```
$ sha256sum <MOR>/docs/mir/next/MIR.md      (MOR at dcde58a7)
f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d
$ node tools/dublaw/wave-1/contests/check.mjs > run.txt; echo $?; tail -3 run.txt      (at 6a22bdb, before any change)
0
buyers-contest-draft-4.md: 84 cases, 84 match (130 questions, 130 match); ...
bakers-contest-draft-4.md: 30 cases, 30 match (40 questions, 40 match); ...
ALL: 114 cases, 114 match; answer words given: disputed, fork, invalid, met, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; probes: 4, match: 4; planted wrong expectations: 2, caught: 2
$ node tools/dublaw/wave-1/contests/check.mjs > run.txt; echo $?; tail -3 run.txt      (after the pass)
0
buyers-contest-draft-4.md: 87 cases, 87 match (133 questions, 133 match); ...
bakers-contest-draft-4.md: 30 cases, 30 match (40 questions, 40 match); ...
ALL: 117 cases, 117 match; answer words given: disputed, fork, invalid, met, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; probes: 4, match: 4; planted wrong expectations: 2, caught: 2
$ node check-old-order.mjs <the two vector files> > run.txt; echo $?; grep -E '^(DIFFER|ALL)' run.txt      (a copy, the decision read before the window)
1
DIFFER  b-decided-outside-window [obligation C1]: not met (as anchored), BC-9: decided for the contest by D1 (favours party 3): not met until a receipt the refund's cMIP reads shows the amount paid, or the release of the one owed; ground the decision
ALL: 117 cases, 116 match; ...
```

The vectors were edited by a scratch script and written back in the form they were stored in, so that the diff shows only the changes above; neither the scripts nor the copies are committed.

## The last touch, 30 December 2026

*One session of DubLaw's, on this branch from `604d18f`. It places DubLaw's answers to the scoping pass's four questions (`answers-to-the-read.md`, "The scoping pass's questions, answered"). It adds no rule of its own; where an answer left a choice, the one taken is named below. The parts above are records and are not edited. Marks as above.*

**In plain words.** Four things. First, the price: where an agreement has one, a buyer owes it from the moment she fills her place, whether or not anyone sent her an invoice. Until she pays, her contest is shown but does not count. The clause that said otherwise is out. Second, an invoice made out in one agreement's name but payable to anyone else is invalid, and a payment that answers it leaves open whether she has paid. Third, the plain words now say what the rule already said: a contest made too late opens no obligation, and a decision for her does not change that. Fourth, where the agreement names a record, nothing counts before it is anchored there: while her assent is not anchored, a judge's decision changes nothing. Five cases are new, and no old answer changed. Six things came up beside the four. They are questions below, and nothing was changed for them.

### The ground, and the counts (COUNTED)

The core: MOR main `dcde58a7`, `docs/mir/next/MIR.md`, sha256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, 1,946 lines, computed by this session and equal to the brief's. Task 18's row was read at `21b5e29a`; it is the only line that differs between the two. Nothing in MOR's repository was changed.

| `check.mjs`, from the repository root | Cases | Questions | Match | Exit |
|---|---|---|---|---|
| before any change (`604d18f`) | 117 (87 and 30) | 173 (133 and 40) | all | 0 |
| after the touch | 122 (92 and 30) | 180 (140 and 40) | all | 0 |

- The four probes match and the two built-in plants are caught, before and after.
- **Nothing else moved:** the 173 questions asked before have the same answer, qualifier, rule and note.
- **Two wrong expectations, planted in a copy:** `b-never-invoiced`'s `counts`, *shown* for *not shown*; `b-invoice-rule-4`'s `paid`, *not met* for *not shown*. Both print DIFFER: 120 of 122, exit 1.
- **The struck clause's reading, restored in a copy** (a filling under a price, no invoice held, no obligation): `b-never-invoiced` differs and no other case does: 121 of 122, exit 1.
- **Each change undone alone, in a copy:** rule 4 taken out of BC-4, or out of the payer's obligation, moves `b-invoice-rule-4`; the anchoring read before a decision only where a window is set moves `b-decided-assent-not-anchored-no-window`. No other case differs.
- **The order of reading, in copies:** the window read after the decision and the release moves `b-decided-outside-window` and `b-released-outside-window`; the anchoring read after them, the two cases whose assent is not anchored. No other case differs.
- **Against `604d18f`:** this checker matches 117 of 117 of its vectors. Its checker matches 120 of these 122; the two that differ are `b-invoice-rule-4` and `b-decided-assent-not-anchored-no-window`. The other three new cases hold what the checker answered already.
- **The vectors' form:** with the five cases, the note and the two rule numbers taken out again, the file equals `604d18f`'s byte for byte. The diff is one line changed and 852 added.
- **The quotations:** the buyer's text gains one, Money's rule 4, word for word at `dcde58a7`; the baker's gains none.

A count says applied, never works.

### Each item, with the files and lines

Lines are those of the files in this touch's commit; a case is given by its first line. *Buyer's* and *baker's* are the two texts; *vectors B* is `vectors/buyers-contest.json`; *checker* is `tools/dublaw/wave-1/contests/check.mjs`.

| Item | What was placed | Where |
|---|---|---|
| 1, the clause | Struck from BC-2. Neither text says it anywhere else (COUNTED: 0). BC-11 and KC-8 are as they were | buyer's 67 |
| 1, why the price is owed | The price is a statement of the Terms (5.10.2), the body's cMIP reads it as owed, and an invoice asks what it asks (Money, rule 8) and is not the source of the obligation | buyer's 67, and 71 for its marks |
| 1, the case | `b-never-invoiced`: `paid` not met, BC-11; `counts` not shown, BC-2; both as anchored. `b-before-paying` keeps its answers | vectors B 12528 |
| 2, rule 4 | Quoted beside rule 7 in BC-4. The matter is not valid; the purpose is not shown, and met is not shown from the receipt, by task 18's row, quoted there. The checker reads rule 4 in both places | buyer's 73, 49, 138; checker 168 to 170, 190, 285 |
| 2, the case | `b-invoice-rule-4`: `matter` not valid, BC-4, with the note "the invoice I1 is invalid by Money's rule 4"; `paid` not shown, BC-11, as shown | vectors B 12664 |
| 3 | One sentence in the plain words, and the same clause in what a client shows | buyer's 23, 102 |
| 4 (a) | `b-released-outside-window`: not shown, BC-9, as anchored | buyer's 101; vectors B 12855 |
| 4 (b) | `b-decided-assent-not-anchored`: not shown, 5.9.5, as anchored | buyer's 101; vectors B 13037 |
| 4 (c) | `b-decided-assent-not-anchored-no-window`: the same. The sentence in BC-9. The checker reads the anchoring before a decision, a window set or none; the window still comes before the decision | buyer's 101; vectors B 13209; checker 426 to 429 |
| D16 | Part 11's counts: the buyer's 92, being 58, 24, 2, 3 and 5; the baker's 30, unchanged. By code, against draft 3's files and each pass's commit, draft 4's renames counted as carried: the names added are those five, none is gone, none stands twice | buyer's 121; baker's 101; vectors B 7, 52 |
| Line 5 | "Last touch, 30 December 2026: the scoping pass's questions placed (answers-to-the-read.md)" | buyer's 5; baker's 5; checker 5, 19 to 21 |

The baker's vectors, `stand-ins.md` and `answers-to-the-read.md` are untouched.

### Where an answer left a choice, and which was taken

1. **`matter` "invalid for the invoice"** is *not valid*, BC-4, as for rule 7: the invoice is the invalid act, not her contest. The case's `note`, which the checker compares, names the invoice and the rule.
2. **Rule 4 is read before rule 7.** An invoice made for one agreement and naming another's root in `payee` breaks both rules; read after rule 7, `paid` would be not met. The scoping pass's own scratch case, which rule 7 passes (signed by its payee, `for` naming an agreement), now answers the same, not valid and not shown, where it answered valid and met (COUNTED). It is not among the five, so no vector holds it.
3. **Why the price is owed** was said in neither text. It is said once, in BC-2, where the clause stood.
4. **Rule 4 was added wherever the text lists what BC-4 reads:** part 5 (49) and F6 (138). Otherwise those two places would leave out what BC-4 now says.
5. **The struck clause's reading** was restored as its words stood, of a *filling*. Read of any assent with no invoice, as the scoping pass leaned, it moves `b-before-paying`'s `paid` too: 120 of 122.
6. **The spot's answer in (b) and (c)** names her by hand, as in `b-decided`, so that the question reaches the anchoring (question 4).
7. **The five cases stand together,** after the scoping pass's, so that the change shows as added lines and nothing else.
8. **Marks.** Two readings are DubLaw's, INFERRED, and marked so in the text: that the price is owed from the filling, invoiced or not; and that a receipt answering an invoice invalid by rule 4 has its purpose not shown.

### Questions for DubLaw: found in the touch, nothing changed for them

Every answer given here was run as a scratch case (COUNTED). The first three weigh most: in each the checker answers what the texts do not say, or say otherwise.

1. **An invoice invalid by rule 7: is her own obligation not met, or not shown?** For the matter the two rules now read alike, not valid. For her own obligation they do not. By rule 4 it is not shown, so her contest counts, since 5.13.1 bars only on *not met*. By rule 7 alone the checker answers not met, as it did before, so her contest does not count (`b-invoice-rule-7`, asked `paid` and `counts`). She holds a receipt in both. BC-11 names neither rule, Money says nothing of a receipt that answers an invalid invoice, and no vector asks. *Lean:* not shown for both, said in BC-11, with a case.
2. **A release not yet anchored.** BC-9 now says that nothing counts under Terms that name a record before it is anchored. The checker holds a decision to that, and not a release: `b-released-with-power`, with the release not anchored, still answers met, as anchored, as it did before. *Lean:* the release read as the decision is, the obligation staying not met until it is anchored: the checker and a case, no word of the text.
3. **Terms with no price.** BC-2 says that a filling with no obligation of its own has standing, and that this kind meets it only where the Terms carry no price. No case contests under such Terms (COUNTED: 0 of 92). `b-never-invoiced` with the price taken out still answers `paid` not met and `counts` not shown, against those words: the checker looks for a receipt, never at the price. With her own obligation given by hand as none, as the baker's `k-claimant-filling` gives it, `counts` is shown. *Lean:* that case, by hand, since what the words give a filling is the body's cMIP's to say.
4. **What else rests on her assent's anchoring.** Asked `counts` and `paid` as well, (b) and (c) answer shown and met, both as anchored, though the assent these rest on is not anchored. `counts` follows the spot's answer, given by hand; where the spot names no filling before the assent is anchored, `counts` is not shown, BC-2, and `obligation` not shown, BC-9, both as shown. *Lean:* `paid` not shown, 5.9.5, until the assent is anchored; `counts` left to the spot's cMIP.
5. **A record and no window, everything anchored.** (c) is the only case with a record and no window. Undecided and anchored, such a contest answers not met, as anchored, by BC-9's general words, and no case holds it. *Lean:* a case.
6. **`stand-ins.md`, line 36,** says that the kind reads "the knots, rule 7, the payer from `payer`". It now reads rule 4 too. The file is not among those this touch changes. *Lean:* "rules 4 and 7" there.

### Commands and output

```
$ git show dcde58a7:docs/mir/next/MIR.md | sha256sum      (in MOR's repository, read only)
f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d  -
$ node tools/dublaw/wave-1/contests/check.mjs > run.txt; echo $?; tail -3 run.txt      (at 604d18f, before any change)
0
buyers-contest-draft-4.md: 87 cases, 87 match (133 questions, 133 match); ...
bakers-contest-draft-4.md: 30 cases, 30 match (40 questions, 40 match); ...
ALL: 117 cases, 117 match; answer words given: disputed, fork, invalid, met, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; probes: 4, match: 4; planted wrong expectations: 2, caught: 2
$ node tools/dublaw/wave-1/contests/check.mjs > run.txt; echo $?; tail -3 run.txt      (after the touch)
0
buyers-contest-draft-4.md: 92 cases, 92 match (140 questions, 140 match); ...
bakers-contest-draft-4.md: 30 cases, 30 match (40 questions, 40 match); ...
ALL: 122 cases, 122 match; answer words given: disputed, fork, invalid, met, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; probes: 4, match: 4; planted wrong expectations: 2, caught: 2
$ node check-clause-restored.mjs <the two vector files> > run.txt; echo $?; grep -E '^(DIFFER|ALL)' run.txt      (a copy, the struck clause's reading restored)
1
DIFFER  b-never-invoiced [counts C1]: shown (as anchored), BC-2: a filling the spot's cMIP (fp:buyer-spot-draft-1) names (5.13.1), ...; the holder's own obligation: none ...
DIFFER  b-never-invoiced [paid C1]: none, BC-11: ...
ALL: 122 cases, 121 match; ...
$ node tools/dublaw/wave-1/contests/check.mjs planted.json <the baker's vectors> > run.txt; echo $?; grep -E '^(DIFFER|ALL)' run.txt      (a copy of the buyer's vectors, two wrong expectations planted)
1
DIFFER  b-never-invoiced [counts C1]: not shown (as anchored), BC-2: ...
DIFFER  b-invoice-rule-4 [paid C1]: not shown (as shown), BC-11: the invoice I1 is invalid by Money's rule 4 ...
ALL: 122 cases, 120 match; ...
```

The texts and the vectors were edited by scratch scripts, each replacement made only where its old words stood exactly once; neither the scripts nor the copies are committed.

## The second touch, 31 December 2026

*One session of DubLaw's, on this branch from `ae1d770`. It places DubLaw's answers to the last touch's six questions (`answers-to-the-read.md`, "The last touch's questions, answered"). It adds no rule of its own; where an answer left a choice, the one taken is named below. The parts above are records and are not edited. Marks as above.*

**In plain words.** Five things; the sixth DubLaw had done already. First, a buyer may pay against an invoice that is itself invalid: signed by someone it does not pay, or made out in one agreement's name and payable to someone else. From such a payment nobody can tell whether she paid what she owed. The answer is now "not shown" for both, and she keeps her right to contest. For the first kind it was "not met", which took that right away. Second, a release, the one owed letting the claim go, counts only once it is anchored in the record the agreement names, as a judge's decision does. Third, where an agreement states no price, the checker no longer treats the buyer as owing one. Fourth, whether she paid is "not shown" until her assent is anchored, since what she owes rests on it. Fifth, an agreement with a record and no deadline for contests had no undecided case of its own; it has one now. No answer the vectors already held has changed. There are 125 cases, not the 126 expected: one of the four named was in the file already. Four things came up beside the six. They are questions below, and nothing was changed for them.

### The ground, and the counts (COUNTED)

The core: MOR main `dcde58a7`, `docs/mir/next/MIR.md`, sha256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, 1,946 lines, computed by this session and equal to the brief's. Task 18's row was read at `21b5e29a`; it is the only line that differs between the two. Nothing in MOR's repository was changed.

| `check.mjs`, from the repository root | Cases | Questions | Match | Exit |
|---|---|---|---|---|
| before any change (`ae1d770`) | 122 (92 and 30) | 180 (140 and 40) | all | 0 |
| after the touch | 125 (95 and 30) | 189 (149 and 40) | all | 0 |

- **125, not the 126 expected.** `b-invoice-rule-7`, the case item 1 names, was in the file already, carried from draft 3 and asked `matter` alone. It is now asked `paid` and `counts` too. So the four cases named are three new and one extended; a second case of that name would have made an id stand twice.
- The four probes match and the two built-in plants are caught, before and after.
- **Nothing else moved:** the 180 questions asked before have the same answer, qualifier, rule and note.
- **Two wrong expectations, planted in a copy:** `b-invoice-rule-7`'s `paid`, *not met* for *not shown*; `b-released-not-anchored`'s `obligation`, *met* for *not met*. Both print DIFFER: 123 of 125, exit 1.
- **Rule 7 read as before, in a copy:** `b-invoice-rule-7` differs, in `paid` and in `counts`, and no other case does: 124 of 125, exit 1.
- **The price unread, in a copy:** `b-no-price` differs and no other case does: 124 of 125, exit 1.
- **Each other change undone alone, in a copy:** the release's anchoring unread moves `b-released-not-anchored`; the assent's, the `paid` of item 4's two cases. No other case differs.
- **Item 5's answer had no case before:** a record and no window, undecided, read as *not shown* in a copy, moves `b-record-no-window` and no other.
- **Against `ae1d770`:** this checker matches 122 of 122 of its vectors. Its checker matches 120 of these 125; the five that differ are `b-invoice-rule-7`, `b-released-not-anchored`, `b-no-price` and item 4's two. `b-record-no-window` holds what the checker answered already.
- **The vectors' form:** with the additions taken out again, the file equals `ae1d770`'s byte for byte. The diff is 3 lines changed, the words of the three cases extended, and 529 added.
- **The quotations:** none added and none changed: 165 passages in the buyer's text, 89 in the baker's.
- **MOR's main has moved on,** to `51cb6b58`. Beside task 18's row, one line of `MIR.md` differs there from `dcde58a7`: 1053, Money's `rail` form. Every passage the two texts and `stand-ins.md` quote from the core still stands there word for word.

A count says applied, never works.

### Each item, with the files and lines

Lines are those of the files in this touch's commit; a case is given by its first line. *Buyer's* and *baker's* are the two texts; *vectors B* is `vectors/buyers-contest.json`; *checker* is `tools/dublaw/wave-1/contests/check.mjs`.

| Item | What was placed | Where |
|---|---|---|
| 1, the words | One clause in BC-11, for rules 4 and 7 alike, with its cost and its marks | buyer's 104 |
| 1, the checker | An invoice invalid by rule 7: the payer's obligation not shown, as shown, where it was not met | checker 196 |
| 1, the case | `b-invoice-rule-7`: `paid` not shown, BC-11, as shown; `counts` shown, BC-2, as anchored; `matter` not valid, BC-4, as it was | vectors B 3579 |
| 2, the words | "a decision or a release included", in BC-9 | buyer's 101; checker 433, 436 |
| 2, the checker | A release's anchoring, read where a decision's is | checker 387 to 397 |
| 2, the case | `b-released-not-anchored`, from `b-released-with-power`: `obligation` not met, BC-9, as anchored, with the note that the release counts for nothing until it is anchored | vectors B 13452 |
| 3, the checker | The Terms' `amount`: where there is none, no obligation is read from the price, and only what is given by hand counts | checker 177 to 183, 465 to 470 |
| 3, the case | `b-no-price`, from `b-never-invoiced`: `counts` shown, BC-2, as anchored. BC-2's words stand | vectors B 13634 |
| 4 | `b-decided-assent-not-anchored` and `b-decided-assent-not-anchored-no-window`: `paid` not shown, 5.9.5, as anchored; `counts` shown, BC-2, as the spot's answer gives it | checker 186; vectors B 13062, 13258 |
| 5 | `b-record-no-window`: `obligation` not met, BC-9, as anchored | vectors B 13763 |
| 6 | Done by DubLaw at `ae1d770`: nothing placed here | `stand-ins.md` 36, as it was |
| D16 | Part 11's counts: the buyer's 95, being 58, 24, 2, 3, 5 and 3; the baker's 30, unchanged. By code, against draft 3's files and each pass's commit, draft 4's renames counted as carried: the names added are those three, none is gone, none stands twice | buyer's 121; baker's 101; vectors B 53 |
| Line 5 | "Second touch, 31 December 2026: the last touch's questions placed (answers-to-the-read.md)" | buyer's 5; baker's 5; checker 5, 21, 22 |

The baker's vectors, `stand-ins.md` and `answers-to-the-read.md` are untouched.

### Where an answer left a choice, and which was taken

1. **`b-invoice-rule-7` is extended, not doubled,** and keeps its `matter`. See the counts.
2. **The assent's anchoring is read in the payer's obligation itself,** so `paid` and her standing rest on one answer. In item 4's two cases `counts` stays shown. Beside them it has one effect (a scratch case, COUNTED). Take a filling the spot names by hand, with no receipt held and its assent not yet anchored: its holder had no standing, because her obligation was answered not met; she now has it until the assent is anchored, because that is answered not shown. The buyer spot of wave four names no filling before a payment (`b-before-paying`), so it does not arise there.
3. **`paid`, asked under Terms with no price,** answers not shown, BC-11, as shown. "None" is an answer of task 18's part and no word of the frame's list (§5), so the checker never answers with it. No vector asks this.
4. **The release's anchoring is read after the question whether its power's cMIP is held,** as a decision's is: where that cMIP is not held the answer stays unchecked, anchored or not.
5. **Marks.** In BC-11, Money's rules 4 and 7 and 5.13.1 join what is TRACED. That a receipt answering an invoice invalid by either rule shows no purpose is INFERRED, DubLaw's, and marked so.
6. **The three new cases stand together,** after the last touch's. Their names are this session's.

### Questions for DubLaw: found in the touch, nothing changed for them

Every answer given here was run as a scratch case (COUNTED). The first weighs most: there the checker answers what the texts do not say.

1. **BC-11 is silent on items 3 and 4.** *The assent not anchored:* `paid` is now not shown, 5.9.5. BC-11 does not say so, and part 7 (buyer's 58) has `paid` wait only for "the Terms and the act asked about", so a reader of item 4's two cases could still answer met, as the checker did before. *No price:* BC-11 answers not met where no receipt is held, with no exception for Terms that carry no price; only BC-2 (67) speaks of them. `stand-ins.md`, 46, says that her own obligation is computed from the receipts held, or given by hand, and does not name the price. *Lean:* a clause for each in BC-11, the assent added in part 7, the price in `stand-ins.md`.
2. **"The judge reads the receipt."** BC-11 now says this as part of item 1's cost. But a contest that names such a receipt is not valid (BC-4), so BC-9 reads no obligation from it, and a decision for her does nothing there: with one held, anchored and valid under its power, `b-invoice-rule-7` and `b-invoice-rule-4` both still answer `obligation` not shown, BC-9. What does follow is that the dissolution is not shown while her own obligation is not (5.4.3). *Lean:* say that in place of the judge.
3. **BC-4 still says it of rule 4 alone** (buyer's 73: "A receipt answering an invoice invalid by rule 4 has its purpose not shown"). BC-11 now says it of both rules, and part 8a governs, so no answer is wrong. The brief named BC-11 only, so BC-4 was left. *Lean:* "by rule 4 or by rule 7" there, naming `b-invoice-rule-7`.
4. **The checker reads the first receipt, release or decision it finds, and no other.** Two receipts for one assent, the first answering an invalid invoice and the second a good one: `paid` not shown, where BC-11's words give met. Two releases, or two decisions against her, the first not anchored and the second anchored and valid: `obligation` not met, where BC-9's words give met. In the other order all three answer met. It read only the first before this touch too, and no case holds two (0 of 125). *Lean:* the checker takes any that counts, with a case for each.

### Commands and output

```
$ git show dcde58a7:docs/mir/next/MIR.md | sha256sum      (in MOR's repository, read only)
f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d  -
$ node tools/dublaw/wave-1/contests/check.mjs > run.txt; echo $?; tail -3 run.txt      (at ae1d770, before any change)
0
buyers-contest-draft-4.md: 92 cases, 92 match (140 questions, 140 match); ...
bakers-contest-draft-4.md: 30 cases, 30 match (40 questions, 40 match); ...
ALL: 122 cases, 122 match; answer words given: disputed, fork, invalid, met, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; probes: 4, match: 4; planted wrong expectations: 2, caught: 2
$ node tools/dublaw/wave-1/contests/check.mjs > run.txt; echo $?; tail -3 run.txt      (after the touch)
0
buyers-contest-draft-4.md: 95 cases, 95 match (149 questions, 149 match); ...
bakers-contest-draft-4.md: 30 cases, 30 match (40 questions, 40 match); ...
ALL: 125 cases, 125 match; answer words given: disputed, fork, invalid, met, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; probes: 4, match: 4; planted wrong expectations: 2, caught: 2
$ node tools/dublaw/wave-1/contests/check.mjs planted.json <the baker's vectors> > run.txt; echo $?; grep -E '^(DIFFER|ALL)' run.txt      (a copy of the buyer's vectors, two wrong expectations planted)
1
DIFFER  b-invoice-rule-7 [paid C1]: not shown (as shown), BC-11: the invoice I1 is invalid by Money's rule 7 ...
DIFFER  b-released-not-anchored [obligation C1]: not met (as anchored), BC-9: ... / a release L1 is held and counts for nothing: it is not yet anchored to the record the Terms name
ALL: 125 cases, 123 match; ...
$ node check-rule7-as-before.mjs <the two vector files> > run.txt; echo $?; grep -E '^(DIFFER|ALL)' run.txt      (a copy, rule 7 read as before)
1
DIFFER  b-invoice-rule-7 [paid C1]: not met (as anchored), BC-11: the invoice I1 is invalid by Money's rule 7
DIFFER  b-invoice-rule-7 [counts C1]: not shown (as anchored), BC-2: ...
ALL: 125 cases, 124 match; ...
$ node check-price-unread.mjs <the two vector files> > run.txt; echo $?; grep -E '^(DIFFER|ALL)' run.txt      (a copy, the price unread)
1
DIFFER  b-no-price [counts C1]: not shown (as anchored), BC-2: ... (no receipt answering an invoice that serves the assent A1 is held): no standing (5.13.1), ...
ALL: 125 cases, 124 match; ...
```

The two texts and the checker were edited by scratch scripts, each replacement made only where its old words stood exactly once; the vectors as objects, written back in the form they are stored in. Neither the scripts nor the copies are committed.

## The third touch, 31 December 2026

*One session of DubLaw's, on this branch from `37668db`. It places DubLaw's answers to the second touch's four questions (`answers-to-the-read.md`, "The second touch's questions, answered"). It adds no rule of its own; where an answer left a choice, the one taken is named below. The parts above are records and are not edited. Marks as above.*

**In plain words.** Four things. First, the buyer's text now says two things the checker did already. Whether the buyer has paid what she owes is "not shown" until her assent is anchored in the record the agreement names; and an agreement that states no price gives her no price to owe. Second, a sentence is taken back. It said that a judge would look at a payment made against an invalid invoice. A judge's decision does nothing there, because a contest that names such a payment is not valid. The text now says what does follow: while nobody can show whether she paid what she owed, nobody can show whether the agreement may end. Third, a sentence that spoke of one kind of invalid invoice now speaks of both. Fourth, where two payments, two releases or two decisions are held, the checker read only the first it came to, and could miss the one that counts. It now takes any that counts, in whatever order they come. Three new cases hold it to that. There are 128 cases, each answered as expected, and no answer the vectors already held has changed. Seven things came up beside the four. They are questions below, and nothing was changed for them.

### The ground, and the counts (COUNTED)

The core: MOR main `dcde58a7`, `docs/mir/next/MIR.md`, sha256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, 1,946 lines, computed by this session and equal to the brief's. Task 18's row was read at `21b5e29a`; it is the only line that differs between the two. Nothing in MOR's repository was changed.

| `check.mjs`, from the repository root | Cases | Questions | Match | Exit |
|---|---|---|---|---|
| before any change (`37668db`) | 125 (95 and 30) | 189 (149 and 40) | all | 0 |
| after the touch | 128 (98 and 30) | 192 (152 and 40) | all | 0 |

- The four probes match and the two built-in plants are caught, before and after.
- **Nothing else moved:** for each of the 189 questions asked before, the checker prints the same line, its ground and its note included.
- **Two wrong expectations, planted in a copy:** `b-two-receipts`'s `paid`, *not shown* for *met*; `b-two-decisions-against`'s `obligation`, *not met* for *met*. Both print DIFFER: 126 of 128, exit 1.
- **The first act found, in a copy:** a checker that reads only the first receipt, release or decision it finds moves the three new cases and no other: 125 of 128, exit 1. Read so for one kind of act alone, it moves that kind's case alone: 127 of 128, for each of the three. The checker at `37668db`, run on these vectors, differs on the same three and no other.
- **The other order answers the same, in each of the three.** With the two acts exchanged in the file, with the file reversed, and in 100 shuffles of all its acts, the checker prints the same line. With the roles exchanged, the first act counting and the second not, the answer, its rule and its qualifier are the same.
- **Every pair, beyond the three** (scratch cases). Two receipts, each in one of 13 states, the contest naming either, with a record and with none: 676 cases. None, one or two decisions (6 states) beside none, one or two releases (5 states), with a record and with none: 2,666 cases. The file's order changes no printed line, and exchanging the two acts changes no answer, rule or qualifier. Wherever a receipt that counts is among the two, *met*: 170 of 170.
- **One act of each kind reads as before:** with one receipt, or with at most one decision and one release, the checker prints the line `37668db`'s prints: 136 of 136 scratch cases.
- **The vectors' form:** with the additions taken out again, the file equals `37668db`'s byte for byte. The diff is 566 lines added and none changed. The baker's vectors are untouched.
- **The quotations:** none added and none changed, in the two texts and in `stand-ins.md`.
- **MOR's main has moved on,** to `c26ecce8`. Six lines of `MIR.md` differ there from `dcde58a7`: 199, 312, 1053, 1593 (task 18's row, as the texts cite it), 1837 and 1942. As this session reads them, none changes a rule these texts rest on. Every passage the texts quote from the core still stands there word for word.

A count says applied, never works.

### Each item, with the files and lines

Lines are those of the files in this touch's commit; a case is given by its first line. *Buyer's* and *baker's* are the two texts; *vectors B* is `vectors/buyers-contest.json`; *checker* is `tools/dublaw/wave-1/contests/check.mjs`.

| Item | What was placed | Where |
|---|---|---|
| 1, BC-11 | Two clauses, each naming the cases that hold it. Under Terms that name a record, the payer's obligation is not shown, as anchored, naming 5.9.5, while the assent it rests on is not anchored. Where the Terms carry no price, none is read from the price, only what the words give. With their marks | buyer's 104 |
| 1, part 7 | The assent's anchoring, added to what `paid` waits for | buyer's 58 |
| 1, the stand-in | The price, named among what her own obligation is computed from | `stand-ins.md` 46 |
| 2 | "and the judge reads the receipt" struck from the cost in BC-11. In its place: while her own obligation is not shown, every answer that rests on it is not shown, the dissolution among them (5.4.3; the frame, §5) | buyer's 104 |
| 3 | "by rule 4 or by rule 7" in BC-4, naming `b-invoice-rule-7` beside `b-invoice-rule-4` | buyer's 73 |
| 4, the checker | Any receipt, release or decision that counts, not the first found | checker 43 to 45; receipts 184 to 220; releases 401 to 416; decisions, and the two together, 447 to 475 |
| 4, two receipts | `b-two-receipts`, from `b-invoice-rule-7`: R1 answers an invoice invalid by rule 7, R2 a good one, both for one assent: `paid` met, BC-11, as anchored | vectors B 13909 |
| 4, two releases | `b-two-releases`, from `b-released-not-anchored`: L1 not anchored, L2 anchored and valid under its power: `obligation` met, BC-9, as anchored | vectors B 14080 |
| 4, two decisions | `b-two-decisions-against`, from `b-decided-against`: D1 not anchored, D2 anchored and valid under its power: `obligation` met, BC-9, as anchored | vectors B 14279 |
| D16 | Part 11's counts: the buyer's 98, being 58, 24, 2, 3, 5, 3 and 3; the baker's 30, unchanged. By code, against draft 3's files and each pass's commit, draft 4's renames counted as carried: the names added are those three, none is gone, none stands twice | buyer's 121; baker's 101; vectors B 54 |
| Line 5 | "Third touch, 31 December 2026: the second touch's questions placed (answers-to-the-read.md)" | buyer's 5; baker's 5; checker 22 to 24 |

Item 1's two clauses have no new case: the checker answered so already, in the cases they name. `answers-to-the-read.md` and the baker's vectors are untouched.

### Where an answer left a choice, and which was taken

1. **Several receipts, and none of them meets her obligation.** A checker that no longer takes the first must still give one answer, and the texts do not say which. It gives the first of these that any receipt gives: unchecked, disputed, not shown (as anchored before as shown), not met. INFERRED: what depends on an unchecked answer is unchecked (the frame, §5); an obligation whose payment landed on a disowned pointer is disputed (5.7.7); and BC-11's "never not met". No vector asks it (question 6).
2. **Two decisions that count and disagree.** The one for the contest is read, so the obligation stays open. INFERRED; no vector asks it (question 6).
3. **The Statement that places a receipt** (5.10.1) is the contest where the contest names that receipt, and otherwise any anchored Statement that names it, where it was the first found. A receipt counts only once it is placed, so this had to follow.
4. **Acts of one kind are read in the order of their act ids,** so that the ground printed does not turn on the file's order either. The note beside the answer names every release or decision that counts for nothing, where it named one.
5. **`b-two-decisions-against` gives no power's answer on D1,** the unanchored one. DubLaw's judge draft (J2, held) answers a decision that is not anchored not valid, and allows one valid decision per matter (J-3, J-7), so "valid" by hand would go against it. In `b-two-releases` the power answers valid on both, as `b-released-not-anchored` has it on L1.
6. **`b-two-receipts` holds two payments, with two proofs:** one payment counts once (Money, rule 11). Its contest names R2, since a contest that names R1 is not valid (BC-4).
7. **Where the two clauses stand in BC-11, and their marks.** They come after the ground and before the receipt's proof, as the checker reads them. The frame's §5, 5.4.3, 5.9.5 and 5.10.2 join what is TRACED; the readings are INFERRED, DubLaw's, and marked so.
8. **Three places the brief does not name, each as the touch before did it:** the baker's 101 says that the third touch adds no case there; the vectors' header has a line for the touch (54); so has the checker's (22 to 24).
9. **The three new cases stand together,** after the second touch's, with one question each. Their names are this session's.

### Questions for DubLaw: found in the touch, nothing changed for them

Every answer given in 1 to 5 was run (COUNTED), and the checker at `37668db` gives the same: none of these began with this touch's reading of the acts. The first two weigh most. 1 is about words placed today; in 2, the checker's answer would let an agreement end over a contest nobody decided.

1. **"Every answer that rests on it is not shown", and her standing** (buyer's 104). BC-2 says of her standing, too, that it rests on that obligation ("the not met it rests on", 67). But `counts` stays *shown* while `paid` is *not shown*: `b-invoice-rule-7` and the two cases of item 1's first clause expect both. The words just before it do say "does not bar her", so a careful reader is not misled; a literal one would answer `counts` not shown. *Lean:* "every answer that needs it met is not shown".
2. **A judge who declines** (buyer's 101; checker 461 to 465). The judge draft lets a judge decline: valid under the power, "deciding nothing", with no `favours` (J2, draft 2, J-5 and J-9; held, and written on Agreements draft 26). The checker takes a decision that counts and does not favour the contest as one against it. So on a decline alone it answers `obligation` *met*. BC-9 says nothing of a decline. *Lean:* a decision that favours no one leaves the contest undecided, *not met*: a clause in BC-9, the checker, and a case.
3. **Two assents of one buyer** (checker 173, 194). Her price is read from the first of her assents the checker finds, not from the one her contest names. Take two assents, the first unpaid, the second paid and named by the contest: `paid` *not met*, `counts` *not shown*. Exchange the two in the file: *met* and *shown*. The answer turns on the file's order, which the frame's §5 does not allow. The buyer spot of wave four has "A second proof of the same signer is one filling" (BS-7), and the texts do not say from which of two assents her price is owed. *Lean:* from the one the contest names in `relies_on` (BC-3), said in BC-11, with a case.
4. **Two powers of one sort** (checker 373, 409). For a decision or a release the checker asks only the first power of its sort. The core: "Of two or more powers of one sort, an act counts where the cMIP of any one of them answers valid" (Agreements, §3, `powers`; 5.12.2). With the first power answering not valid on D1 and the second valid, it answers `obligation` *not met*, where the core's words give *met*. For an agreement's own signature it asks every one already (142 to 153). *Lean:* every one here too, with a case.
5. **A release that counts, beside a decision not yet checked** (checker 469 to 472). The checker answers *unchecked*. But by BC-9 the release gives *met* whichever way the decision falls, and the judge draft says the same: "nothing is owed where the one owed released it" (J-13). *Lean:* *met*, ground the release, with a case.
6. **Where none of several settles it.** The texts do not say which answer stands where several receipts are held and none meets her obligation, or where two decisions count and disagree. The checker now has an order for each (choices 1 and 2). *Lean:* those orders, in a clause each in BC-11 and BC-9; or left to the checker's comments, since no case asks.
7. **Part 7 and `obligation`** (buyer's 58; low). `obligation` waits for the assent's anchoring as well (BC-9, 101; `b-decided-assent-not-anchored`), and part 7 now says it of `paid` alone, which is what the answer named. *Lean:* "`paid` and `obligation`".

### Commands and output

```
$ git show dcde58a7:docs/mir/next/MIR.md | sha256sum      (in MOR's repository, read only)
f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d  -
$ node tools/dublaw/wave-1/contests/check.mjs > run.txt; echo $?; tail -3 run.txt      (at 37668db, before any change)
0
buyers-contest-draft-4.md: 95 cases, 95 match (149 questions, 149 match); ...
bakers-contest-draft-4.md: 30 cases, 30 match (40 questions, 40 match); ...
ALL: 125 cases, 125 match; answer words given: disputed, fork, invalid, met, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; probes: 4, match: 4; planted wrong expectations: 2, caught: 2
$ node tools/dublaw/wave-1/contests/check.mjs > run.txt; echo $?; tail -3 run.txt      (after the touch)
0
buyers-contest-draft-4.md: 98 cases, 98 match (152 questions, 152 match); ...
bakers-contest-draft-4.md: 30 cases, 30 match (40 questions, 40 match); ...
ALL: 128 cases, 128 match; answer words given: disputed, fork, invalid, met, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; probes: 4, match: 4; planted wrong expectations: 2, caught: 2
$ node tools/dublaw/wave-1/contests/check.mjs planted.json <the baker's vectors> > run.txt; echo $?; grep -E '^(DIFFER|ALL)' run.txt      (a copy of the buyer's vectors, two wrong expectations planted)
1
DIFFER  b-two-receipts [paid C1]: met (as anchored), BC-11: a valid receipt R2, answering I2 which serves A1, meets the invoice's amount; ...
DIFFER  b-two-decisions-against [obligation C1]: met (as anchored), BC-9: decided against the contest by D2 (favours party 1, not party 3): met, ground the decision
ALL: 128 cases, 126 match; ...
$ node check-first-found.mjs <the two vector files> > run.txt; echo $?; grep -E '^(DIFFER|ALL)' run.txt      (a copy, only the first receipt, release or decision read)
1
DIFFER  b-two-receipts [paid C1]: not shown (as shown), BC-11: the invoice I1 is invalid by Money's rule 7 ...
DIFFER  b-two-releases [obligation C1]: not met (as anchored), BC-9: ... / a release L1 is held and counts for nothing: it is not yet anchored to the record the Terms name
DIFFER  b-two-decisions-against [obligation C1]: not met (as anchored), BC-9: ... / a decision D1 is held and decides nothing: its counting under its power is not shown
ALL: 128 cases, 125 match; ...
```

The texts and the checker were edited by scratch scripts, each replacement made only where its old words stood exactly once; the vectors as objects, written back in the form they are stored in. Neither the scripts nor the copies are committed.

## The fourth touch, 2 January 2027

*One session of DubLaw's, on this branch from `0f30ab6`. It places DubLaw's answers to the third touch's seven questions (`answers-to-the-read.md`, "The third touch's questions, answered"). It adds no rule of its own; where an answer left a choice, the one taken is named below. The parts above are records and are not edited. Marks as above.*

**In plain words.** Seven things. First, a sentence in the buyer's text said too much: while nobody can show whether she paid, it read as if she could not contest either. It now says that only an answer that needs her payment met has to wait, and that her right to contest does not need that. Second, a judge may decline to decide. Her contest then stays undecided; the checker used to take a decline as a decision against her. Third, where she assented twice, what she owes is read from the assent her contest names, not from the first one the checker finds. Fourth, where an agreement gives two powers of one kind, the checker asks both, not only the first. Fifth, where the one who is owed lets the matter go, it is closed, even while a decision held beside it is not yet checked. Sixth, the text now says which answer stands where several payments are held and none of them settles what she owes, and where two decisions disagree. Seventh, one word missing from a sentence is added. Four new cases hold the second to the fifth. There are 132 cases, each answered as expected, and no answer the vectors already held has changed. Nine things came up beside the seven. They are questions below, and nothing was changed for them. The first two weigh most: an old case expects an answer that the core's own words do not give, and a receipt the verifier merely does not hold is read as a payment not made.

### The ground, and the counts (COUNTED)

The core: MOR main `dcde58a7`, `docs/mir/next/MIR.md`, sha256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, 1,946 lines, computed by this session and equal to the brief's. Task 18's row was read at `21b5e29a`; it is the only line that differs between the two. Nothing in MOR's repository was changed.

| `check.mjs`, from the repository root | Cases | Questions | Match | Exit |
|---|---|---|---|---|
| before any change (`0f30ab6`) | 128 (98 and 30) | 192 (152 and 40) | all | 0 |
| after the touch | 132 (102 and 30) | 197 (157 and 40) | all | 0 |

- The four probes match and the two built-in plants are caught, before and after.
- **Nothing else moved:** for each of the 192 questions asked before, the checker prints the same line, its ground and its note included.
- **Two wrong expectations, planted in a copy:** `b-judge-declines`'s `obligation`, *met* for *not met*; `b-two-assents`'s `counts`, *not shown* for *shown*. Both print DIFFER: 130 of 132, exit 1.
- **Each answer undone alone, in a copy:** a decline read as a decision against the contest moves `b-judge-declines` and no other; the first power alone asked moves `b-two-powers` and no other. Likewise the first assent found moves `b-two-assents` alone, and an unchecked decision read before the release moves `b-released-decision-unchecked` alone. Each: 131 of 132, exit 1. The checker at `0f30ab6`, run on these vectors, differs on the same four and no other: 128 of 132.
- **The other order answers the same, in each of the four.** With the file reversed, in 100 shuffles of each case's acts, and with the two assents, the two powers, or the decision and the release exchanged, 407 runs, the checker prints the same line. With the roles exchanged, the first assent paid and named, or the first power the one that answers valid, the answer, its rule and its qualifier are the same.
- **Every pair, beyond the four** (scratch cases). Two assents, each in one of 12 states, the contest naming either, with a record and with none: 576 cases, and in each the answer is the one the named assent gives when held alone. Two powers of one sort, each in one of 5 states, asked of a decision against, one for, a decline and a release, with a record and with none: 200 cases, and in each the answer is the one 5.12.2's words give. None, one or two decisions (7 states) beside none, one or two releases (4 states), with a record and, less the unanchored state, with none: 1,756 cases. Of the assents, the decisions and the releases, the file's order changes no printed line; exchanging the two powers, decisions or releases changes no answer, rule or qualifier.
- **Every question, put to every contest and decision in the two files,** asked or not: 742 questions, to the checker at `0f30ab6` and to this one. Seven lines differ. Six are in the four new cases. One is in an old case, on a question the file does not ask: `paid` in `b-known-party-holds-filling`, *not met* before and *met* now, because its contest names the second of Tom's two assents, the one he paid under (item 3).
- **The vectors' form:** without the four cases and the header's line, the file equals `0f30ab6`'s byte for byte. The diff is 758 lines added and none changed. The baker's vectors are untouched.
- **The quotations:** one added to the buyer's text (the frame, §5, in BC-11), none to the baker's or to `stand-ins.md`, and none changed. It, the two in the new cases' words and the one in the checker's comment stand word for word at the pin.
- **The answer words** (`docs/dubs/common.md` at `903d41d`; main's file is the same): every use of *valid*, *not valid*, *unchecked* and *not shown* in the two texts outside quotations, 73 and 32, was listed by code and read. No word fails the rule: every answer the texts, the vectors and the checker give is on the frame's list. Two looser turns of phrase are question 8.
- **MOR's main moved during the touch,** to `eaf84ad4` (pull request 867). Twelve lines of `MIR.md` differ there from `dcde58a7`: 199, 312, 1053, 1063, 1143, 1151, 1153, 1179, 1511, 1593, 1837 and 1942; one more is added after 1212. Two of them are in the Agreements part, where the brief counted one at 11:45: task 18's row (1593) and rule 5.7.2 (1511). As this session reads them, none changes an answer of these texts; 5.7.2 is question 1, which stands under both wordings. Every passage the texts quote from the core still stands there word for word.

A count says applied, never works.

### Each item, with the files and lines

Lines are those of the files in this touch's commit; a case is given by its first line. *Buyer's* and *baker's* are the two texts; *vectors B* is `vectors/buyers-contest.json`; *checker* is `tools/dublaw/wave-1/contests/check.mjs`.

| Item | What was placed | Where |
|---|---|---|
| 1 | "every answer that needs it met is not shown" in place of "every answer that rests on it is not shown"; after it, "her standing needs it not answered not met (5.13.1), which is a different thing" | buyer's 104 |
| 2, the text | A clause in BC-9: a decision that favours no one, as where the judge declines, decides nothing, and the contest stays undecided, not met. With its mark | buyer's 101 |
| 2, the checker | A decision that counts and carries no `favours` is no decision against the contest; it is named beside the answer | checker 480 to 485, 500 |
| 2, the case | `b-judge-declines`, from `b-decided-against`: the first of two judges declines, and the power answers valid on it: `obligation` not met, BC-9, as anchored | vectors B 14475 |
| 3, the text | In BC-11: her price is owed under the assent her contest names in `relies_on` (BC-3), whatever other assent of hers is held, and the order they are held in decides nothing (the frame, §5). With its mark | buyer's 104 |
| 3, the checker | The assent the contest names, not the first found | checker 173 to 182, 203 |
| 3, the case | `b-two-assents`: the first unpaid, the second paid and named: `paid` met, BC-11, and `counts` shown, BC-2, both as anchored | vectors B 14652 |
| 4, the checker | Every power of the sort is asked, for a decision and for a release, as for an agreement's own signature (checker 143 to 154) | checker 377 to 394; decisions 401 to 404; releases 436 to 440 |
| 4, the case | `b-two-powers`, from `b-decided-against`: the first power answers not valid on D1, the second valid: `obligation` met, BC-9, as anchored | vectors B 14837 |
| 5, the checker | A release that counts is read before a decision not yet checked | checker 496 to 499 |
| 5, the case | `b-released-decision-unchecked`, from `b-decided-power-unchecked`: a release that counts beside D1: `obligation` met, BC-9, as anchored, the release its ground | vectors B 15026 |
| 6 | The checker's two orders, a clause each: several receipts, none of them meeting her obligation (BC-11); two decisions that count and disagree (BC-9). With their marks. The checker's comments now name the rules; its code is as it was | buyer's 104, 101; checker 194 to 196, 490 |
| 7 | "`paid` and `obligation` until the assent they rest on is anchored too (BC-9, BC-11)" | buyer's 58 |
| D16 | Part 11's counts: the buyer's 102, being 58, 24, 2, 3, 5, 3, 3 and 4; the baker's 30, unchanged. By code, against draft 3's files and each pass's commit, draft 4's renames counted as carried: the names added are those four, none is gone, none stands twice | buyer's 121; baker's 101; vectors B 55 |
| Line 5 | "Fourth touch, 2 January 2027: the third touch's questions placed (answers-to-the-read.md)" | buyer's 5; baker's 5; checker 24 and 25 |

`answers-to-the-read.md`, `stand-ins.md` and the baker's vectors are untouched.

### Where an answer left a choice, and which was taken

1. **The Terms as an assent** (item 3). BC-3 has it that "the signer's assent is the Terms act itself". So where the Terms' signer contests and names the Terms, the checker reads them as the assent the contest names. Before, it answered `paid` *not met* there, for want of an assent; now *met*, from a receipt that answers an invoice serving the Terms (a scratch case; no vector asks).
2. **A contest that names none of her assents** (item 3) is not valid (BC-3), and the texts do not say which assent `paid` is then read from. The first by act id, as before (question 4).
3. **Several powers, none of them answering valid** (item 4). *Unchecked* where the cMIP of any one is not held, or its answer is unchecked or not given; otherwise *not valid*, naming them all. So it was already for an agreement's own signature. Where the cMIP of none of them is held, the anchoring is not asked, as it was not with one.
4. **A decline whose own counting is unchecked** (item 2) leaves the obligation *unchecked*, as any decision does: `favours` is read only where a decision counts (the answer to the read's D3). So an unchecked decision for her gives *unchecked* too, though either way the obligation would be *not met*: kept as D3 has it.
5. **What the cases name.** `b-judge-declines` names a second judge, so that it does not rest on question 7. In `b-two-powers` each power has one judge, and only the second's signed. Both use `g.test`, and the second power's cMIP is `fp:k3-test-power`: names the files already hold. In `b-two-assents` the filling's proof is given by hand, as every filling's is.
6. **Item 5 has no words in the text:** the answer asked for a case. The printed ground names the decision that is still unchecked.
7. **Where the clauses stand, and their marks.** In BC-9 both follow the states after a decision and come before the judge's silence. In BC-11 the assent follows the ground, and the order of several receipts ends the rule, before its marks. All are marked INFERRED, DubLaw's answers of 31 December; the two of item 6 say "(no case)".
8. **Three places the brief does not name, each as the touch before did it:** the baker's 101 says that the fourth touch adds no case there; the vectors' header has a line for the touch (55); so has the checker's (24 and 25).
9. **The four new cases stand together,** after the third touch's. Their names are this session's.

### Questions for DubLaw: found in the touch, nothing changed for them

Every answer given in 1 to 6 was run (COUNTED), and the checker at `0f30ab6` gives the same, save the one that 4 names: the rest did not begin with this touch.

1. **A fork, where the Terms name a record** (buyer's 58; baker's 58; checker 115 to 118; `b-fork`, vectors B 5387). `b-fork` expects *fork*. Its Terms name a record, and its two contests are anchored, at 60 and at 61. The core's 5.7.2, at the pin: "an act not anchored where the Terms name a record is no tip, and two anchored acts are no fork (rule 5.9.5)"; at MOR's main, "two anchored acts the record orders are no fork". By either wording `b-fork` holds no fork, and `counts` would be *shown*, as the checker answers when either contest is held alone. The checker does not ask the record before it answers *fork*, so a second contest that is not anchored, "no tip" by the core, stops the first one too. The other way round, it passes over a second act of the signer whose `for` differs, where 5.6.2 makes no such exception. The texts cite 5.7.2 and do not say its exception, and the read of 29 December lists the case as agreed. *Lean:* the exception said in part 7 of both texts; the checker asks the record first; `b-fork` moved to Terms that name no record, as `k-fork` has them; and a case with both contests anchored.
2. **An act the contest names and the verifier does not hold** (buyer's 87, 101, 104; checker 204, 208, 466). BC-11 answers *not met* where "no such receipt is held". But here her contest names the receipt, and the core says that where the receipt is not held "every answer that rests on it is unchecked" (5.10.1), and keeps *not shown* for what "no act held names" (the frame, §5). In `b-receipt-not-held` (vectors B 2880) the checker answers `paid` *not met*, `counts` *not shown* and `obligation` *not shown*; so too in `b-relies-not-held` and `b-invoice-not-held` (2600, 3012). The file asks the three cases `matter` alone, *unchecked*. So a verifier that only lacks a copy bars her from contesting. *Lean:* all three *unchecked* there, asked in those cases and said in BC-11 and BC-9; *not met* stays where no act held names a receipt.
3. **The tie's end, as BC-9 reads it** (buyer's 101; checker 469). BC-9 ends her tie once "the last obligation to and from the holder" is met. The checker asks only after the one *to* her. With the delivery met and her contest after it, it answers `obligation` *not shown*, "the tie is at an end", though her own obligation is *disputed*, *not met* or *unchecked*. BC-2's reading asks both (232 to 238), so in the first of the three her contest counts and yet opens no obligation. No vector asks. *Lean:* BC-9's reading asks her own obligation as BC-2's does, with a case: her payment on a disowned pointer, *not met*.
4. **Which assent, where the contest does not name the one her filling rests on** (checker 173 to 182). 5.13.1 bars a filling's holder by "own obligations under it", under that filling. Three scratch cases that item 3's answer does not reach. Her contest names none of her assents: the first by act id is read, so `paid` and `counts` turn on how the ids fall. It names one that is not held: another of hers is read, and `paid` is *not met*. It names the paid one, while the filling's proof names the unpaid one: `counts` is *shown*, where the checker at `0f30ab6` gave *not shown*, and 5.13.1's words give her no standing. *Lean:* for her standing, the assent her filling's proof names; for `paid`, the one her contest names, *unchecked* where it is not held.
5. **An act not yet checked, beside one that counts** (buyer's 101; checker 490 to 499). a) A decision against her counts, and one for her is not yet checked: *met*. Were the second to count, item 6's clause would give *not met*. b) A decision for her counts, and a release is not yet checked: *not met*. Were the release to count, *met*; and the same release with no decision beside it gives *unchecked*. "An answer that depends on an unchecked answer is unchecked" (the frame, §5). Of the 1,756 scratch cases, 172 turn on this. *Lean:* *unchecked* in both, unless a release that counts settles it; a) may need nothing where the judge's cMIP allows one decision per matter (DubLaw's judge draft, J2, held: J-7).
6. **A decision under Terms that give no power of its sort** (checker 402). The checker answers *unchecked*, "not implemented", so a stranger's stray decision turns her *not met* into *unchecked*. Of a release it says already that "the Terms give no power of its sort", and the contest stays *not met* (`b-released-no-power`). By 5.12.2, with no power of the sort, such an act counts only as signed by every one of the agreement's signers. *Lean:* as for the release, with a case.
7. **The last judge declines** (buyer's 101). BC-9 now answers a decline *not met*, and the time past the judge's own silence point *unchecked*. In J2 a judge's turn ends at the decline (J-3). So where the last judge declines, no judge is left, and both sentences speak. *Lean:* the sentence on silence, once the judge's cMIP answers that no judge is left; the new one until then.
8. **Words only, low.** Of a fork the buyer's text says "the kind is not asked" (88), close to the *not asked* that the rule on answer words keeps out of a text; the answer given there, *fork*, is on the list. The same rule has *valid*, *not valid* and *not shown* said of an act or a proof, and two places say them of the matter (buyer's 73; baker's 65), meaning the contest under the kind's check. `stand-ins.md` 46 describes `favours` and does not say that a decline carries none; 97 calls `fp:k3-test-power` "a power's cMIP for a party agreement", and `b-two-powers` gives it to the Terms themselves.
9. **For the day the pin moves.** Money's rule 4 at MOR's main reads a receipt paid to one tip of an agreement's forked pointer "as one to a pointer the owner disowned (rule 5)". BC-4's `disputed_pointer` and BC-11's *disputed* name a rotation only. *Lean:* weigh it when the texts are repointed.

### Commands and output

```
$ git show dcde58a7:docs/mir/next/MIR.md | sha256sum      (in MOR's repository, read only)
f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d  -
$ node tools/dublaw/wave-1/contests/check.mjs > run.txt; echo $?; tail -3 run.txt      (at 0f30ab6, before any change)
0
buyers-contest-draft-4.md: 98 cases, 98 match (152 questions, 152 match); ...
bakers-contest-draft-4.md: 30 cases, 30 match (40 questions, 40 match); ...
ALL: 128 cases, 128 match; answer words given: disputed, fork, invalid, met, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; probes: 4, match: 4; planted wrong expectations: 2, caught: 2
$ node tools/dublaw/wave-1/contests/check.mjs > run.txt; echo $?; tail -3 run.txt      (after the touch)
0
buyers-contest-draft-4.md: 102 cases, 102 match (157 questions, 157 match); ...
bakers-contest-draft-4.md: 30 cases, 30 match (40 questions, 40 match); ...
ALL: 132 cases, 132 match; answer words given: disputed, fork, invalid, met, not an Agreements act, not met, not shown, not valid, shown, unchecked, valid; probes: 4, match: 4; planted wrong expectations: 2, caught: 2
$ node tools/dublaw/wave-1/contests/check.mjs planted.json <the baker's vectors> > run.txt; echo $?; grep -E '^(DIFFER|ALL)' run.txt      (a copy of the buyer's vectors, two wrong expectations planted)
1
DIFFER  b-judge-declines [obligation C1]: not met (as anchored), BC-9: undecided, ... / a decision D1 is held and decides nothing: it counts under its power and favours no one
DIFFER  b-two-assents [counts C1]: shown (as anchored), BC-2: a filling the spot's cMIP (fp:buyer-spot-draft-1) names (5.13.1), its proof ["A2"], ...
ALL: 132 cases, 130 match; ...
$ node check-decline-against.mjs <the two vector files> > run.txt; echo $?; grep -E '^(DIFFER|ALL)' run.txt      (a copy, a decline read as a decision against the contest)
1
DIFFER  b-judge-declines [obligation C1]: met (as anchored), BC-9: decided against the contest by D1 ...
ALL: 132 cases, 131 match; ...
$ node check-first-power.mjs <the two vector files> > run.txt; echo $?; grep -E '^(DIFFER|ALL)' run.txt      (a copy, only the first power of the sort asked)
1
DIFFER  b-two-powers [obligation C1]: not met (as anchored), BC-9: undecided, ... / a decision D1 is held and decides nothing: its counting under its power is not valid
ALL: 132 cases, 131 match; ...
$ node check-first-assent.mjs <the two vector files> > run.txt; echo $?; grep -E '^(DIFFER|ALL)' run.txt      (a copy, the first assent found)
1
DIFFER  b-two-assents [paid C1]: not met (as anchored), BC-11: no receipt answering an invoice that serves the assent A1 is held
DIFFER  b-two-assents [counts C1]: not shown (as anchored), BC-2: ...
ALL: 132 cases, 131 match; ...
$ node check-unread-first.mjs <the two vector files> > run.txt; echo $?; grep -E '^(DIFFER|ALL)' run.txt      (a copy, a decision not yet checked read before the release)
1
DIFFER  b-released-decision-unchecked [obligation C1]: unchecked, BC-9: a decision D1 is held, and whether it counts under its power is unchecked ...
ALL: 132 cases, 131 match; ...
```

The texts and the checker were edited by scratch scripts, each replacement made only where its old words stood exactly once; the vectors as objects, written back in the form they are stored in. Neither the scripts nor the copies are committed.
