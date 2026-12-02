# stand-in: B's dissolution read into V's K1 part, waits for K1's row (the MOR lead's answer 1 of 2 December, not yet pinned)

> **Not to be used bare.** Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP"
>
> **A stand-in, not a rule.** Kept apart in its own file so it can be swapped when what it waits for lands; never folded into `party-agreement-payouts-draft-2.md`, which cites it. DubPay's session W6-C, 2 December 2026: a proposal, DubPay's. CC BY 4.0. Built on Agreements draft 26 (bbcdb0a0) and Money draft 15, third pass (31cdcbf0), drafts, not a frozen core. **PA-R19 rests on it: the breaking point.**

**The rule it waits for.** Draft 26, §6, K1's row, "Accepts": "the Text act `body` names, by its act id (5.2.2); for its parts about fillings, K5's answers". Nothing lets the body's cMIP ask whether another agreement, B, is dissolved (5.5.3). PA-R19 needs it: once B's dissolution stands, no act made for B counts (5.1.2, "not dissolved"; 5.6.4), so a due owed to B can never be met and V can never be dissolved. TRACED.

**The same gap on K4's side is DubLaw's**, and the question is DubLaw's, cited here and never asked again: `reports/dublaw/wave-5/BV/stand-ins/dissolved-answer.md` at `3f7d82c` ("may K4 ask, from the acts held, whether another agreement is dissolved?", DubLaw's question 1), on which NE-3 of `ending-not-while-engaged-draft-1.md` rests. The MOR lead's answer (MOR main `7ae27b9c`, `docs/lead/notes/2026-12-02-answers-dubsar-wave-5.md`, DubLaw 1): "Yes, as leaned: one phrase in K4's row … The same phrase goes into K1's row, for answer F26 below"; and on F26: "A stated cost, with one ingredient to carry it: K1, like K4, may ask whether an agreement is dissolved (answer 1), so the receiving agreement's words can say what an obligation toward a dissolved agreement becomes." Rides in Agreements' pass after P19; **not in the pinned text**.

**What stands in.** The verifier's own 5.5.3 answer for B, given to this part as an input (`given.dissolved[B]`), in 5.5.3's words: **dissolved**, **not dissolved**, **not shown**, **unchecked**; absent, **not dissolved**, as shown (5.5.3, **Answers of absence**). With it, each act made for B is placed against B's dissolution by the verifier's answer (`after_dissolution`, `before_dissolution`, `order_not_shown`: 5.6.4, 5.13.3), given, never computed. The checker reads these and computes no ending.

| Given | What PA-R19 and PA-R18 answer |
|---|---|
| **dissolved**, the due not met by an act shown before | **not met**, "the receiver agreement is dissolved: this due can no longer be met"; `pay` **not valid**; an act for B shown after, **not valid** (PA-R19) |
| **dissolved**, the due met by an act shown before | **met**, its ground that act (PA-R16; PA-66, PA-W05) |
| **not dissolved**, **not shown** | the rules run as shown |
| **unchecked** | **unchecked** (PA-R18); 5.5.3's verifier answers not shown for V's dissolution |

**What the receiving agreement's words could then say**, once K1 may ask it (the MOR lead's F26 answer): what an obligation toward a dissolved B becomes. The spec writes no such rule for V ("not worked around"), and this draft writes none: a due owed to a dissolved B stays not met. **How many cases rest on it:** COUNTED by the checker, printed as "by file".

**To swap**: when K1's row carries the phrase, PA-R19 cites it and this file goes; what V's words then say of an obligation toward a dissolved B is a question for DubPay's next draft, not this one.
