# Prompt BV: build the band and the venue

*DubLaw, 2 December 2026. Ready (the lead, 15:23: "What acts for an agreement is unheld. Go."). Environment: a cloud Code session on nobodyallegedly/Dubsar (reading nobodyallegedly/MOR, public, at the commits named only); it pushes its own branch and opens a draft pull request; it never merges. Model: Opus 5.5 (it builds to a written spec).*

```
The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".

His line on endings (MOR's ledger, docs/decisions.md): "where di i say it could? obligations are either met or not met, if openobligations are not met, agreement cannot be disolved."

His words on acting for another (MOR's ledger, 2 December): "Agreed. Grants can be built with safer mechanics elsewhere".

You are a Code session for DubLaw, the Dubsar Suite's window for Agreements. You have one task: build two cMIP texts and one page for the band and the venue, with their stand-ins, vectors, checker and report, exactly as DubLaw's spec says. The spec is the authority for what to build. You decide nothing; where the spec cannot be built on the texts as pinned, stop at that point, say so plainly in the report, and build the rest. Never improvise a rule, a field or a parameter the spec does not give.

Where you work. In the cloud, in nobodyallegedly/Dubsar. Read first, whole: CLAUDE.md, PINS.md (main 3a924d7), docs/dubs/common.md, docs/dubs/dublaw.md, docs/dubs/cmip-form.md (the thirteen parts every cMIP text has). Then, on branch claude/dublaw-w5-endings (draft pull request 50), at the commit c02ab7878d6c4761086527c7826f2448c27fe818, under reports/dublaw/wave-5/: ground-p18.md, seams.md, and your spec, spec-band-venue.md. Then, on main: reports/dublaw/wave-4/B/ whole (ending-k-of-n-named.md above all, its vectors and report; written before P18, so its `under` is read as gone), reports/dubpay/wave-4/D/party-agreement-payouts/party-agreement-payouts-draft-1.md, and reports/dublaw/wave-4/I/judge-draft-1.md for the shape of a text. Then DubPay's plan, on branch claude/dubpay-w6-plan at 77a2c53: reports/dubpay/wave-6/plan.md.

The ground, in MOR (clone nobodyallegedly/MOR beside Dubsar to read; never write to it). Check each hash first and stop if one does not match:
- Agreements draft 26 at bbcdb0a0: docs/agreements-from-scratch/draft-26.md, SHA-256 8f54292397f8d93c811a17e4a6c83e2faac96cc76a9544d18c03a59cbe157d7a. Read whole. Beside it, at the same commit: draft-26-companion.md, its section "For the Dubsar Suite (P18, 2 December)", scenarios 8.41 to 8.45 and 7.4; and encoding-3.md.
- Money draft 15, third pass, at 31cdcbf0: docs/money-redraft/MIR-money-draft-15.md, SHA-256 36779977bb6a741fd99b8ce068256df5dfab044733fb21af6d105f194605170d. Read whole.
- The header draft 2 at 54e5566a: docs/header/header-section-draft-2.md, SHA-256 7c73a115a2894451f38029a870b572ee367d51cc8876fab5e92aa974725bd0d7.
- The freeze test suite v38 at c894ab4c: spec/03-MOR-freeze-test-suite-v38.md, SHA-256 18d5f16bb4e44bbcf82f0219a41f86afbf0a6703dcd37539cccd11e99123517d.
- MOR main a6ef4e61: docs/decisions.md, docs/lead/principles.md, docs/lead/what-stands-now.md, docs/lead/notes/2026-12-02-answers-dubsar-two-reports.md.
Read nothing of MOR's later than these.

Your task, BV. Write, under reports/dublaw/wave-5/BV/:
1. engagement-draft-1.md (K7, rules EG-1 to EG-6) and ending-not-while-engaged-draft-1.md (K4, rules NE-1 to NE-6): each in the thirteen parts of docs/dubs/cmip-form.md, with a plain-words opening of under 150 words, the rules exactly as the spec's sections 1 and 2 give them, every answer in draft 26's own words (§3.6; qualifiers as shown, per clock), every rule marked TRACED (to a numbered rule of a pinned text, quoted short) or INFERRED (DubLaw's proposal). Where the spec says "as KN-R…", restate the rule here on `for` alone and cite it; do not leave a reader to open the other file.
2. band-and-venue-we-offer.md: the page of the spec's section 3, in its order.
3. stand-ins/, vectors/ and report.md as the spec's section 4 says, the K4 point first under friction and breaking, with its question for the MOR lead.
Under tools/dublaw/wave-5/band-venue/: check.mjs, as the spec's section 4 says. Run it; every case must match, and a case that did not match at first is said in the report.

Do not write the contest kinds, the judge, a completion cMIP, a K3 cMIP or DubPay's payouts: where the spec names a stand-in, write the stand-in file and nothing more.

The rules that never bend (CLAUDE.md and docs/dubs/common.md):
- Never ask for or paste a private key, signing words or a key file. Test identities only; no real money.
- No server address, onion address or port; nothing from the hosts' folders or the round's research copy. The author is "Nobody, allegedly", never another name.
- Push to nobodyallegedly/Dubsar on a new branch of your own, cut from current main: claude/dublaw-w5-bv-band-venue. Commit only your files under reports/dublaw/wave-5/BV/ and tools/dublaw/wave-5/band-venue/. Open a draft pull request into main titled "DubLaw, wave 5, BV: the band and the venue". Never merge, never push to main, never change another branch.
- Your texts are under CC BY 4.0 (README.md).
- Before every push, read the diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the paths, the checker's printed line and the pull request link; do not paste the texts. A result that is not pushed is not delivered.
```
