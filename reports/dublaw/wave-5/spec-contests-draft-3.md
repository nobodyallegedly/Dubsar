# Spec C3: the two contest kinds, draft 3, after the stranger's read

*DubLaw, 2 December 2026 (Fable 5.2). Author: Nobody, allegedly. CC BY 4.0. For a session on Fable 5.1 (a text extending an existing cMIP). Draft 2 is at Dubsar `f942163` (branch `claude/dublaw-w5-c2-contests-h7ejg0`, PR 57): `reports/dublaw/wave-5/C2/` and `tools/dublaw/wave-5/contests-2/check.mjs`. Draft 3 keeps draft 2's shape, voice, rule ids and cases, and changes only what is listed. Where an item cannot be done on the texts as pinned, stop at that item and say so; never improvise.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

**Ground:** `ground-p18.md` beside this file, with one pin moved: the header draft 2 is at MOR `833b5755` (`docs/header/header-section-draft-2.md`, SHA-256 `7514417a79ed2fd019de86a41c36967b694c40db5ce766336f96e5fb03963ed4`; PINS.md, Dubsar main `cad1756` or later). MOR main is read at `7ae27b9c` for `docs/lead/notes/2026-12-02-answers-dubsar-wave-5.md` (the MOR lead's answers; the lead's, to check). Read also: the read (`reports/dublaw/wave-5/C2/stranger/read.md` at `0e17305`, branch `claude/dublaw-w5-c2-read`), `answers-to-the-read-C2.md` and `on-C2-J2-BV.md` beside this file.

## The changes, and no others

Items 1 to 19 are the rows of `answers-to-the-read-C2.md`, each done as its last column says. In full where the column is short:

- **3.** Part 5 and every rule of both texts: the kind's own check (BC-1, BC-3, BC-4, BC-5; KC-1, KC-3) is answered **valid** or **not valid**, naming this cMIP. KC-4 keeps "its signer's word" and answers the matter **valid** where the form holds; **shown** is said only of what 5.14.1 shows. Part 13 records that §3.6's list names no check under K7, with the question and its lean.
- **10.** KC-1 gains: where the contested Terms carry `envelope` (§4.2), `work` equals it; otherwise **not valid**, "not what these Terms are for". Where they carry none, `work` is its signer's word. KC-3 is unchanged (the act the claim rests on, in `relies_on`). The plain words name the two acts apart.
- **11.** No rule cites an unpinned source. The MOR lead's notes are cited by MOR commit and path. DubPay's texts are cited only in `stand-ins/`, by Dubsar commit. Part 9: M3's words as the header has them at `833b5755`; A2 on `for` alone; C5's `contested` for a K7 contest kind is "coming" (the MOR lead's answer 3).
- **15.** BC-9 leaves part 7. A new part after part 8, "What this kind asks of the body's cMIP (not a rule of this kind)", holds it with its id. Its cases move to `vectors/obligation-part.json`, whose head says it tests the stand-in `stand-ins/obligation-part.md`, not the kind. The thirteen parts keep their order; the new part is numbered 8a.
- **The first reader, (a) to (c),** as the answers file says. The SHOULD on the window's length goes into the new part 8a.

Then, from the MOR lead's answers of 2 December, 16:16:
- **20.** 5.5.3 will read "but as 5.14.1 says" for a contest after the dissolution: F1 and KF4 stay in part 13, each with one line saying the answer is given and coming, not at the pin.
- **21.** An act not at the one keeper named is **not shown**, naming how many keepers were asked (his words: "As far as I can see is the honest answer"); **not valid** by default is for an act at some of several keepers. Part 8's line on the stated where says so; labelled coming.
- **22.** K7's row will name "and the acts its fields name, by fingerprint": draft 2's question 4 leaves the batch, recorded as answered.

Then, from DubPay's answers to its refund's stranger's read (Dubsar PR 49, `reports/dubpay/wave-6/answers-read-refund-draft-2.md` at `3e827ac`), cited in the stand-ins only:
- **23.** KC-9 no longer lists a release kind among the baker's readers: DubPay's refund does not read the baker's contest (it names no receipt, so nothing shows whose payment would return). BC-10 keeps it for the buyer's. The baker's plain words say: a buyer who wants her money back contests herself.
- **24.** `stand-ins/obligation-part.md` follows DubPay's next draft in three words: "for the contest" is read from the decision's `favours`; the silence point is the judge's own answer (J-8), after which the Terms' `on_silence` says where the money goes; a release by the one owed counts only where the Terms' power says so before anyone signs, and only on a contest with standing.

## What to write

Under `reports/dublaw/wave-5/C3/`: `buyers-contest-draft-3.md`, `bakers-contest-draft-3.md`, `stand-ins/`, `vectors/buyers-contest.json`, `vectors/bakers-contest.json`, `vectors/obligation-part.json`, and `report.md`: plain words first; each of the twenty-four items done or not, with what changed; every draft-2 case whose answer changed, with the item that changed it; the counts with the command (a count is not a check); friction and breaking; the questions for the MOR lead, one batch through the gate (MOR `docs/lead/principles.md` at `7ae27b9c`): item 3's and item 12's, and item 5's note; nothing for Nobody, allegedly, unless one passes, and then at most one. Under `tools/dublaw/wave-5/contests-3/`: `check.mjs`, draft 2's checker changed: it reads `cmips_held` (1), reads the order for BC-8 and KC-8 (6), names KC-5 only for the wall (14), checks rule 7 as pinned (19), answers the two "beneath" cases (13), and decides "not an Agreements act" by the kind of value a field holds, not by a name's ending. It runs the read's four probes (A to D, the read's section 3) as cases of its own and plants two wrong expectations. Draft 2's files are not touched.
