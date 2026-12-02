# Stand-in: the refund's obligation part (RC-18), a part of the body's K1 cMIP, waits for Development's parts

*DubPay, wave 6, session B, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A stand-in, not part of the cMIP's text (`../refund-after-contest-draft-2.md`); swapped when what it waits for is written. Built on Agreements draft 26 (MOR `bbcdb0a0`) and Money draft 15, third pass (MOR `31cdcbf0`), drafts, not a frozen core. Beside DubLaw's `reports/dublaw/wave-5/C/stand-ins/obligation-part.md` (branch `claude/dublaw-w5-c-contests-2jm5zy` at `d15e688`), which reads the contest before a decision and cites this part for the states after one; this file is that part.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly)

**Label:** stand-in: the obligation part the refund cMIP gives (RC-18), carried by the Terms' body (K1), beside DubLaw's part (BC-9). **The rules it waits for:** draft 26, §7, fourth line, "How a cMIP names a part (§6, K1). The form in which a K1 cMIP names a part it gives, and another cMIP the part it reads: Development's"; §6, "never two cMIPs in one socket" (DubLaw's seams E1: each Dub writes its part as a part; which parts one body carries stays a stand-in); and DubLaw's contests' draft 2, for the window from the assent's anchoring (friction F4). TRACED (the rules waited for); the part, INFERRED, agreed at the seam (DubLaw's seams F and G; DubPay's B7).

**His line it rests on** (MOR's ledger, "Obligations end, agreements dissolve", 29 November, read whole): "where di i say it could? obligations are either met or not met, if openobligations are not met, agreement cannot be disolved." Draft 26 writes it as 5.5.3: "If open obligations are not met, the agreement cannot be dissolved, whatever its ending condition says: where K1 answers not met, a verifier answers **not dissolved**, with the reason 'an open obligation is not met'."

## The table, DubPay's, from `reports/dubpay/wave-6/seam-dublaw.md` B7, word for word

| State of the contest | The obligation | Ground |
|---|---|---|
| Undecided, inside the window | **not met** | the contest, no decision named |
| Decided against the contest | **met** | the judge's decision |
| Decided for it, in whole or part | **not met** until a receipt to the refund route moves at least the amount decided, or the one owed signs a release | that receipt, or the release |
| Undecided, past `decide_by` | as `on_silence` says, per clock | the clock point |

Two cautions:
- **Only a contest with standing holds the agreement open:** one signed by a known party, or by one whose filling K5 answers valid ("Who may contest"). A contest by anyone else is not an obligation.
- **The window needs a clock.** Terms that name none have no window: an undecided contest then stays not met until a decision or the contest signer's own release. A client should say so before anyone signs such Terms.

## What it reads, for one buyer's contest, in the words of draft 2's rules

The Terms carry the refund power (RC-1 to RC-3); without it this part is not given, and DubLaw's BC-9 alone reads the contest.

1. **Standing and form** (RC-6, reading DubLaw's BC-1 to BC-5): standing **unchecked**, the obligation is **unchecked**; no standing, **not shown** as an obligation (5.14.1); not valid as a contest of its kind, or not shown to be the payment for the assent (BC-4), no obligation is read from it (**not shown**).
2. **Decided against the contest** (RC-7: a valid decision whose outcome is not for it): **met**, ground the decision. *A stated cost* (the text's F8): the holder's payout to `release_to` is not this part's obligation.
3. **Decided for it, in whole or part** (RC-7, RC-14): **not met**, **as shown**, until RC-15 shows the amount owed paid by R1 (a settled invoice of the one owed), R2 (a receipt to the refund route, or the entry the payer's routing cMIP gives for it) or R3 (a receipt to their payee pointer), or RC-17's waiver by the contest's signer; then **met**, ground that invoice, receipt or waiver. Where RC-15 answers **unchecked** (the entry reached not stated, Money rule 9 as pinned), the obligation is **unchecked**, and the dissolution with it.
4. **Undecided, past `decide_by`** (RC-7): as `on_silence` says, **per clock**: `release`, **met**, ground the clock point; `refund`, as row 3, until paid or waived.
5. **Undecided, inside the window**: DubLaw's BC-9, cited and not rewritten here: a contest with standing, anchored to the Terms' clock within `contest_window` of the assent the contest names (the spec's wording; DubLaw's built part says "of the receipt"; the assent's anchoring is DubLaw's coming draft 2: friction F4), is **not met**, **as shown**, **per clock**; outside it, or not anchored, **not shown** as an obligation, per clock. Terms that name no clock: **not met**, **as shown**, until a decision or the waiver (the second caution). A waiver before any decision: **met**, ground the waiver; a decision made after it opens nothing owed (DubLaw's next judge draft, cited as coming: friction F5).
6. **The judge's cMIP not held**: whether the contest is decided is **unchecked**, and so is the obligation.
7. **The baker's contest opens no obligation** (KC-9; RC-12): **not shown**, naming KC-9.

"Met" and "not met" are 5.5.3's words for K1's output; the verifier's own answer that follows is **not dissolved**, with the reason "an open obligation is not met", or, where every obligation is met and the ending condition answers valid, **dissolved**. No ending, closing pointer or new agreement discharges a refund owed: 5.5.3 and 5.10.6 hold the agreement open, and draft 1's RC-13 is no longer needed. With no holder apart from the payee, the refund is the payee's own obligation, read the same way (`owed-no-holder`).

**In the vectors** (`../vectors-draft-2.json`, the question `obligation`): `ob-decided-against`, `ob-decided-for-unpaid`, `ob-decided-for-paid`, `ob-decided-for-waived`, `ob-silence-refund`, `ob-silence-release`, `ob-undecided-inside`, `ob-undecided-outside`, `ob-undecided-not-anchored`, `ob-no-clock`, `ob-no-standing`, `ob-standing-unchecked`, `ob-baker-none`, `ob-judge-not-held`, `ob-decision-after-waiver`; and, for 5.6.4 read against the dissolution, `release-after-ending` and `release-after-dissolution`. The checker applies rows 1 to 7 as code (`obligation()`), and 5.5.3 as the shortcut "dissolved only where K4 answers valid (given by hand) and this part answers met or none".
