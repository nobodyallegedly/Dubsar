# DubLaw, wave 5, C: the buyer's contest and the baker's contest — the session's report

*DubLaw, wave 5, session C, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. Built to DubLaw's spec C at `e75d17d` (branch `claude/dublaw-w5-endings`), with DubPay's answers B5 to B7 at `d214099` (branch `claude/dubpay-w6-plan`). Marks: TRACED, COUNTED, INFERRED.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) And: "If agreements it’s always a cMIP".

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

## 1. In plain words

Two new kinds of statement, both contests. In the first, a buyer says she paid and did not get what was agreed; she names her own assent and the receipt of the payment for it. In the second, a baker says someone else's Terms sell his work; he names his own act the claim rests on. Neither decides or moves anything. Each counts only for a known party, or for someone whose filling the spot's cMIP answers valid. A receipt shows the payment was for the buyer's assent, never that she paid. While a buyer's contest with standing is undecided, the Terms' body should read it as an obligation not met, so the agreement cannot be dissolved. A baker with no place in the Terms is shown as signing his contest, and nothing more: that is the main break found.

## 2. The ground, checked

Every hash was checked before reading; all matched (TRACED, by `sha256sum` over `git show <commit>:<path>` in a clone of MOR):

| Text | Commit | SHA-256 |
|---|---|---|
| Agreements draft 26 | `d631e7136c764c5d18f07546eb8cea05ff7e7556` | `f116472df7d9aa6d6e961ae95dccd3ccb74a06ff47785e785ef36fc1223fbe75` |
| Money draft 15 | `50dc49b65ee0509e0ca1ae42801fb0ced7359274` | `4f324c59efac43cc9d77650bce91d04b3233578c21df1af58e7ba6e5e80b88f8` |
| The header, draft 2 | `54e5566a6e0caf5a40203220297436656bc44e6e` | `7c73a115a2894451f38029a870b572ee367d51cc8876fab5e92aa974725bd0d7` |
| The freeze test suite v38 | `c894ab4cbad2371fccea2e992ad7b854f4d5795a` | `18d5f16bb4e44bbcf82f0219a41f86afbf0a6703dcd37539cccd11e99123517d` (as `PINS.md`) |
| MOR main | `76f1144aa08048beeb44f847fb5929ca79d3d1af` | `docs/lead/principles.md`, `what-stands-now.md`, `docs/decisions.md`, `notes/2026-12-02-answers-dubsar-two-reports.md` |

Nothing of MOR later than these was read. Nothing was written to MOR.

**The spec moved during the session.** The session was started on spec C at `97c3c7f`; before anything was written, it was told that the spec had moved to `e75d17d` after DubPay's answers (BC-3: the receipt in `settlement`, `relies_on` naming only the assent; BC-4: the payment *for* the assent, never proof the signer paid, the refund Money's; BC-9: only a contest with standing, and a window needs a clock; section 4's vector list with them). Everything here is built on `e75d17d`. Nothing had been written on the old wording.

## 3. What was written

Under `reports/dublaw/wave-5/C/`:
- `buyers-contest-draft-1.md`: the buyer's contest, K7, rules BC-1 to BC-10, in the thirteen parts of `docs/dubs/cmip-form.md`.
- `bakers-contest-draft-1.md`: the baker's contest, K7, rules KC-1 to KC-9, the same form.
- `stand-ins/`: `declaration-form.md` (waits for Development, draft 26 §7), `kinds.md` (the three test kinds, waiting for Development's naming), `money-draft-15.md` (Money's acts in field names, waiting for Money's keys; also where DubPay's B5 and B6 sit), `obligation-part.md` (BC-9's part of the body, waiting for draft 26 §7's "How a cMIP names a part"; DubPay's B7 cited there), `claimant-spot.md` (waits for a K5 cMIP), `test-identities.md` (names, the clock and anchorings, waiting for the encoding and §7's first two lines).
- `vectors/buyers-contest.json`, `vectors/bakers-contest.json`: in draft 26 §4's and Money draft 15's field names; test names only; no bytes.

Under `tools/dublaw/wave-5/contests/`: `check.mjs`, plain Node, no dependency; its first lines say it checks the texts' rules against the vectors and is not a verifier of the core.

No judge, no ending condition for the band, nothing made for an agreement: a decision appears only as a stand-in act, `kind:test-decision`.

## 4. The counts, and what they are

Rerun from the repository root:

```
node tools/dublaw/wave-5/contests/check.mjs
```

It printed (COUNTED):

```
buyers-contest-draft-1.md: 43 cases, 43 match (57 questions, 57 match); words given: fork, invalid, not met, not shown, not valid, shown, unchecked, valid; rules named: 5.6.4, 5.7.1, 5.7.2, 5.8.6, BC-1, BC-10, BC-2, BC-3, BC-4, BC-5, BC-6, BC-7, BC-8, BC-9, §6 (K7)
bakers-contest-draft-1.md: 20 cases, 20 match (28 questions, 28 match); words given: fork, not shown, not valid, shown, unchecked; rules named: 5.7.2, KC-1, KC-2, KC-3, KC-4, KC-5, KC-6, KC-7, KC-8, KC-9
ALL: 63 cases, 63 match; answer words given: fork, invalid, not met, not shown, not valid, shown, unchecked, valid
```

- **What is a count and what is a check.** "63 of 63 match" is a count: it says the two texts' rules, written as code, give the answers their vectors expect. It is not a check of the core, and not of whether the rules are right. The checker is not a verifier; it reads JSON, never bytes, and takes the dissolution, the spot's answers and anchorings from the vectors by hand (`stand-ins/test-identities.md`).
- **Did any case not match at first?** No case differed at the first run (62 cases, 62 match, before the case and the question below were added). So that a pass means something, a wrong expectation was planted in a copy of the baker's file (an `unchecked` changed to `valid`): the checker printed `DIFFER` and exited non-zero. The copy was not kept.
- **Added after the first run.** BC-7 and KC-7 were named by no case; one case and one question were added (`k-decides-nothing` asks KC-7; `b-asks-above` gained a "decides" question for BC-7), and the asks-above answer was moved from BC-5 to BC-7. The "decides" question is answered by a constant in the code ("the contest decides nothing …"): a MUST NOT written as code says only that the text says it; it checks nothing.
- **Every rule named.** BC-1 to BC-10 and KC-1 to KC-9 are each named by at least one case (COUNTED, the "rules named" lists).
- **All seven answer words** of §3.6 are given across the two files: shown, not shown, unchecked, invalid, valid, not valid, fork (COUNTED). The baker's file does not reach **valid** (KC-4 answers only **shown** for a claim) or **invalid** (beneath only). "Not met" is 5.5.3's word for K1's output, given by the obligation part's stand-in; the verifier's own answer it leads to is **not dissolved** (5.5.3), which the checker states in its reason and does not compute.

## 5. The v38 steps that name a contest

`grep -c -i contest` over v38 at `c894ab4c` finds 22 lines (COUNTED). Each, with this session's reading (INFERRED):

| Where in v38 | What it is | With these kinds |
|---|---|---|
| Core components, Identity (four lines), Money (one line, the price tag), scenario 5's steps 6, 7b, 7d, 7f and its "Passes if", scenario 3's 9aa | Identity's and Money's contested rotations, positions, receipts, chains | not an Agreements contest; not walked |
| Core components, Envelopes: vows, "the buyer's contest, naming the sale" | a vow's sale contested | **does not fit**: vows are held |
| Core components, Agreements: "the contest (§5.11)" | §5.11's contest | **does not fit**: §5.11 left the core |
| Core components, Agreements: "A buyer's contest of their purchase" | shown, changing nothing; anyone else shows nothing | **fits in part**: shown and changing nothing pass (BC-2, BC-7); "anyone else" is shown as its signer's act and **not shown** as an act of the agreement (5.14.1); "their payer's claim" is Money draft 14's: here a receipt in `settlement` (BC-3) |
| Core components, Agreements: abandonment, "contest by a contest act" | withdrawn in v38 | not walked |
| Core components, Agreements: negotiation record, "standing to contest; a contest changes nothing" | standing; changing nothing | **fits in part**: BC-2 and BC-7 pass; the record is no contest kind |
| 1.9, and scenario 1's "Passes if" | the absent party contests an abandonment declaration | **does not fit**: not a buyer's or baker's contest; the abandonment clause is held |
| 2.1 | the musician's contest of a co-writer's publication | **passes** under the baker's kind: no standing, shown as her act, nothing prevented (KC-5, KC-7) |
| 2.4l | a buyer through a route; the conversion service's contest shows nothing | **fits in part**: the service has no standing (BC-2); the route is Money draft 14's |
| 3.9c | a claim "openly contested" beside a release | **does not fit**: no contest act |
| 9.6 | a purchase contested after an ending, "changing nothing" | **passes** (BC-8, BC-7); BC-9 adds that a contest with standing made before the ending, inside its window, would have kept the agreement from dissolving |

The step list is a reading of 22 lines, not a run of the suite: v38 names no stand-in for a contest, so no step runs with these kinds in a socket (TRACED: v38's "Stand-ins" list).

## 6. Friction and breaking

Gathered from the two texts' part 13; each INFERRED, with its lean there.

- **Breaking, the baker's case (KF1; 5.14.1).** A rights holder with no place in the contested Terms is **not shown** as an act of the agreement. His "Who may contest" settles the principle ("a nobody cannot"); what is missing is a K5 cMIP for a claimants' spot, which DubLaw can write (`stand-ins/claimant-spot.md`). Not a question for the core.
- **Breaking, BC-9's window (F5; 5.8.5).** The window runs "of the receipt", but draft 26 anchors only "an act that names a clock", and a Money receipt names none. The vectors give the receipt's anchoring by hand. For the MOR lead (question 2).
- **Two readers differ (F1, KF4; 5.5.3 against 5.14.1).** "Nothing made within an agreement after it is dissolved counts under it" against a contest that "is shown either way" and counts by standing. Built on 5.14.1, as the spec says. For the MOR lead (question 1).
- **The header misleads (F7, KF5; C3, C5).** C5 writes `contested` only for kind `contest`; a K7 contest kind is shown as a plain Statement under a cMIP. For the MOR lead (question 3). The invoice's M3 line is to read "serves your assent" (the MOR lead's finding 11, taken for the header's next pass); header draft 2 still reads "you agreed to this".
- **Stated costs, not findings.** Whoever pays a dissolved offer holds no filling and their contest does not count (F3: the MOR lead's answer to DubLaw A's 4). Terms with no clock have no window, and an undecided contest with standing keeps the agreement open with no end in time (F4); a client warns before signing. His line covers the second: "if openobligations are not met, agreement cannot be disolved".
- **Readings a building session had to make, each said in the texts.** The order of BC-1, BC-3, BC-4, BC-5 within one answer (as §4.4 orders faults); **not shown** for a receipt that answers no invoice and for an invoice invalid by Money rule 7 (F10); BC-5's two sentences, built on the second (F9); an author's assent being the Terms act itself (F8); BC-4 not asking whether the receipt is valid (F6); `work` with no rule for a mismatch (KF2); "a Text or Envelopes act" naming a layer, not an act type (KF3). None adds a rule, field or parameter; each is where the spec is silent and the code had to answer something.
- **Where the spec could not be built as written:** nowhere wholly. The one place the pin gives nothing to build on is the receipt's anchoring (F5), which the vectors take from a stand-in.

## 7. Questions for the MOR lead, one batch

Each through the gate of MOR's `docs/lead/principles.md` (at `76f1144a`): a question reaches Nobody, allegedly, only if those lines cannot answer it. None of these is his: each is about the wording of a text, which the principles leave to the MOR lead.

1. **5.5.3 and 5.14.1, a contest made after the dissolution.** Does 5.5.3's "Nothing made within an agreement after it is dissolved counts under it" reach a contest, which 5.14.1 shows "either way" and counts by standing? *DubLaw's lean:* no; one clause in 5.5.3, "but as 5.14.1 says". *The gate:* no line of the principles speaks to a contest after a dissolution; "Protect the unknown parties" leans the same way, and does not decide the wording. For the MOR lead.
2. **A Money act's anchoring to the Terms' clock (5.8.5).** A window measured from a receipt needs the receipt's place on the Terms' clock; 5.8.5 anchors only "an act that names a clock". How is a Money act answering an agreement (a receipt, through its invoice and the assent it serves) placed on that agreement's clock? *DubLaw's lean:* through the act it serves, or the window runs from the assent's anchoring; for Agreements' next pass, with Money. *The gate:* "Nothing is ever updated, it’s new acts" and "Whatever the verifier can do alone is always best" bound the answer, and do not give it. For the MOR lead.
3. **The header's C5 for a K7 contest kind.** C5 writes a `terms` entry as `contested` "on a Statement of kind `contest`". §4.3 now reads a K7 kind that declares itself a contest under 5.14.1. Should C5 write `contested` for such a Statement too? *DubLaw's lean:* yes. *The gate:* "what is needed in order to decide must have the human translation of the bytes" says a line is needed; which line, and its words, are the header's. For the MOR lead.
4. **K7's "Accepts".** §6's K7 row lists "the `kind` fingerprint, the Statement's `content`"; these kinds read the acts their `settlement` and `relies_on` name (by fingerprint, as the guards' reasoning asks). §6's opening gives every cMIP "the acts held"; is that the ground, or should the row say "and the acts its fields name"? *DubLaw's lean:* the row names them, so that the guard reads in the core. *The gate:* no principle speaks to a task's row. For the MOR lead.

**Nothing for Nobody, allegedly.** No question here passes the gate.

## 8. For the Dubsar Suite lead

- **Branch.** The prompt named `claude/dublaw-w5-c-contests`; this session's environment assigns `claude/dublaw-w5-c-contests-2jm5zy`, cut from current main, and the work is pushed there. Nothing else is touched.
- **To DubPay** (a note, not a question): BC-4 gives no answer about who is owed a refund, and cites DubPay's B5; `stand-ins/obligation-part.md` cites DubPay's B7 table for the states after a decision and writes none of them.
- **Final?** Not yet: by `docs/dubs/common.md`, one stranger's read (Fable 5.1, fresh) of each text against its vectors comes before either is put forward as final.
