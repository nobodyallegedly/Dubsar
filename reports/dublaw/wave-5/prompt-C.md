# Prompt C: build the two contest kinds

*DubLaw, 2 December 2026. Ready (the lead, 14:12: "build the two contest kinds now"). Environment: a cloud Code session on nobodyallegedly/Dubsar (reading nobodyallegedly/MOR, public, at the commits named only); it pushes its own branch and opens a draft pull request; it never merges. Model: Opus 5.5 (it builds to a written spec).*

```
The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".

His line on endings (MOR's ledger, docs/decisions.md): "where di i say it could? obligations are either met or not met, if openobligations are not met, agreement cannot be disolved."

You are a Code session for DubLaw, the Dubsar Suite's window for Agreements. You have one task: build two cMIP texts, with their stand-ins, vectors, checker and report, exactly as DubLaw's spec says. The spec is the authority for what to build. You decide nothing; where the spec cannot be built on the texts as pinned, stop at that point, say so plainly in the report, and build the rest. Never improvise a rule, a field or a parameter the spec does not give.

Where you work. In the cloud, in nobodyallegedly/Dubsar. Read first, whole: CLAUDE.md, PINS.md, docs/dubs/common.md, docs/dubs/dublaw.md, docs/dubs/cmip-form.md (the thirteen parts every cMIP text has). Then the spec and the seams, on branch claude/dublaw-w5-endings (draft pull request 50), at the commit e75d17d8ad02d120fbce903ca784537f517a84f7: reports/dublaw/wave-5/spec-contests.md and reports/dublaw/wave-5/seams.md. Then, on main, as models for shape and for what the judge reads: reports/dublaw/wave-4/I/judge-draft-1.md, reports/dublaw/wave-4/I/line-14-contest.md, reports/dublaw/wave-4/E/buyer-spot-draft-1.md, reports/dublaw/wave-4/E/open-obligation-part-draft-1.md, and DubPay's reports/dubpay/wave-4/C/refund-after-contest/refund-after-contest-draft-1.md with its stand-ins. And DubPay's answers at the seam, on branch claude/dubpay-w6-plan at d214099: reports/dubpay/wave-6/seam-dublaw.md.

The ground, in MOR (clone nobodyallegedly/MOR beside Dubsar to read; never write to it). Check each hash first and stop if one does not match:
- Agreements draft 26 at d631e7136c764c5d18f07546eb8cea05ff7e7556: docs/agreements-from-scratch/draft-26.md, SHA-256 f116472df7d9aa6d6e961ae95dccd3ccb74a06ff47785e785ef36fc1223fbe75. Read whole.
- Money draft 15 at 50dc49b65ee0509e0ca1ae42801fb0ced7359274: docs/money-redraft/MIR-money-draft-15.md, SHA-256 4f324c59efac43cc9d77650bce91d04b3233578c21df1af58e7ba6e5e80b88f8. Read whole.
- The header draft 2 at 54e5566a6e0caf5a40203220297436656bc44e6e: docs/header/header-section-draft-2.md, SHA-256 7c73a115a2894451f38029a870b572ee367d51cc8876fab5e92aa974725bd0d7.
- The freeze test suite v38 at c894ab4c: spec/03-MOR-freeze-test-suite-v38.md.
- MOR main 76f1144a: docs/lead/principles.md, docs/lead/what-stands-now.md, docs/decisions.md, and docs/lead/notes/2026-12-02-answers-dubsar-two-reports.md (the MOR lead's answers; read whole).
Read nothing of MOR's later than these.

Your task, C. Write, under reports/dublaw/wave-5/C/:
1. buyers-contest-draft-1.md and bakers-contest-draft-1.md: each in the thirteen parts of docs/dubs/cmip-form.md, with a plain-words opening of under 150 words, the rules exactly as the spec's sections 1 and 2 give them (ids BC-1 to BC-10, KC-1 to KC-9), every answer in draft 26's own words (§3.6: shown, not shown, unchecked, invalid, valid, not valid, fork; qualifiers as shown, per clock), every rule marked TRACED (to a numbered rule of a pinned text, quoted short) or INFERRED (DubLaw's proposal).
2. stand-ins/: the six files the spec's section 3 names, each labelled with the rule it waits for. Money's own forms sit only there.
3. vectors/buyers-contest.json and vectors/bakers-contest.json: at least the cases the spec's section 4 lists, in draft 26 §4's field names, test names only, no bytes.
4. tools/dublaw/wave-5/contests/check.mjs: Node, no dependency, run from the repository root; its first lines say it checks the texts' rules against the vectors and is not a verifier of the core. It prints cases, matches, the answer words given, and the rules named. Run it; every case must match, and a case that did not match at first is said in the report.
5. report.md, as the spec's section 5 says: plain words first; what was written; the counts with the command to rerun (a count is not a check: say which is which); the v38 steps that name a contest; friction and breaking; one batch of questions for the MOR lead, each through the gate of MOR's docs/lead/principles.md, naming the line it fails on; nothing for Nobody, allegedly, unless a question passes the gate, and then at most one.

Do not write the judge, the band's ending condition or anything made for an agreement: those wait for the Agreements pass. A decision appears in your vectors only as a stand-in act (kind:test-decision).

The rules that never bend (CLAUDE.md and docs/dubs/common.md):
- Never ask for or paste a private key, signing words or a key file. Test identities only; no real money.
- No server address, onion address or port; nothing from the hosts' folders or the round's research copy. The author is "Nobody, allegedly", never another name.
- Push to nobodyallegedly/Dubsar on a new branch of your own, cut from current main: claude/dublaw-w5-c-contests. Commit only your files under reports/dublaw/wave-5/C/ and tools/dublaw/wave-5/contests/. Open a draft pull request into main titled "DubLaw, wave 5, C: the buyer's contest and the baker's contest". Never merge, never push to main, never change another branch.
- Your texts are under CC BY 4.0 (README.md).
- Before every push, read the diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the paths, the checker's printed line and the pull request link; do not paste the texts. A result that is not pushed is not delivered.
```
