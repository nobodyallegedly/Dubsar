# Prompt C2-read: the stranger's read of the two contest kinds, draft 2

*DubLaw, 2 December 2026. Ready. Environment: a cloud Code session on nobodyallegedly/Dubsar (reading nobodyallegedly/MOR, public, at the commits named only); it pushes its own branch and opens a draft pull request; it never merges. Model: Fable 5.1, fresh, with no prior context (the stranger's read, by docs/dubs/common.md, "Which model").*

```
His warning (Nobody, allegedly): "This version of agreements is not to be used bare. Big warning needs to be placed on it."

You are the stranger's read that docs/dubs/common.md ("Final") asks for before a deliverable is final, and the only one this deliverable gets. You did not write these texts and you take no side. You find where they are wrong, unclear or unsupported; you fix nothing.

The documents. In nobodyallegedly/Dubsar, on branch claude/dublaw-w5-c2-contests-h7ejg0 at commit f942163 (draft pull request 57): reports/dublaw/wave-5/C2/buyers-contest-draft-2.md and bakers-contest-draft-2.md, with their stand-ins/ and vectors/, and tools/dublaw/wave-5/contests-2/check.mjs. Two cMIP texts for MOR's Agreements layer: a buyer's contest and a baker's contest.

What they must conform to. In Dubsar, on main: CLAUDE.md, PINS.md, docs/dubs/common.md, docs/dubs/cmip-form.md (the thirteen parts every cMIP text has). In nobodyallegedly/MOR (clone it beside Dubsar to read; never write to it), each hash checked before reading, stopping if one does not match:
- Agreements draft 26 at bbcdb0a0: docs/agreements-from-scratch/draft-26.md, SHA-256 8f54292397f8d93c811a17e4a6c83e2faac96cc76a9544d18c03a59cbe157d7a, with draft-26-companion.md (scenarios 8.41 to 8.45) and encoding-3.md at the same commit.
- Money draft 15, third pass, at 31cdcbf0: docs/money-redraft/MIR-money-draft-15.md, SHA-256 36779977bb6a741fd99b8ce068256df5dfab044733fb21af6d105f194605170d.
- The header draft 2 at 54e5566a: docs/header/header-section-draft-2.md, SHA-256 7c73a115a2894451f38029a870b572ee367d51cc8876fab5e92aa974725bd0d7.
- The freeze test suite v38 at c894ab4c: spec/03-MOR-freeze-test-suite-v38.md.
- MOR main a6ef4e61: docs/lead/principles.md.

What you must not read: anything else under reports/dublaw/wave-5/ on any branch (specs, seams, notes, prompts, reports, draft 1), nor any other Dub's files. They are the reasoning behind these texts, and a stranger has not seen it. Read nothing of MOR's later than the commits above.

The question to answer: can someone who has only the pinned texts build a verifier's reading of these two kinds from these two texts, and get the answers their vectors expect?

Write reports/dublaw/wave-5/C2/stranger/read.md:
1. In plain words, under 200 words: your answer to the question, and what most needs fixing first.
2. Every disagreement, numbered, each with: where (the text, its part and rule id, or the vector case id); what the text or case says; what the pinned source says, quoted short, with its rule number; why they differ; its weight (wrong / unsupported / unclear / missing).
3. Say which of these you checked, and how (a count is not a check; say which is which):
   - each rule BC-1 to BC-10 and KC-1 to KC-9: is every TRACED quote in the pinned text at the rule cited, word for word; is every INFERRED rule consistent with the pinned texts; does any rule break what draft 26 §6 keeps beneath every cMIP;
   - the thirteen parts of docs/dubs/cmip-form.md: each present, and saying what the form asks;
   - the vectors: for at least twenty cases of the buyer's and ten of the baker's, chosen to cover every rule, work the answer by hand from the text alone and compare it with the case's expected answer, word, qualifier and rule; list the cases you worked;
   - the checker: run it; then say whether it decides each answer by the rule the case names, or could reach the right word by another path; plant two wrong expectations of your own and say whether it catches them;
   - the stand-ins: is anything that rests on a text not yet written kept out of the two texts, in its own labelled file;
   - a first reader: is there a sentence a person deciding whether to sign Terms that carry these kinds would misread?
4. What you did not check, named.

Marks: TRACED (to a line of a pinned source), INFERRED (yours). No verifier of the core exists; say so where it bears.

The rules that never bend:
- Never ask for or paste a private key, signing words or a key file. Test identities only; no real money.
- No server address, onion address or port. The author is "Nobody, allegedly", never another name.
- Push to nobodyallegedly/Dubsar on a new branch of your own, cut from current main: claude/dublaw-w5-c2-read. Commit only your one file, reports/dublaw/wave-5/C2/stranger/read.md. Open a draft pull request into main titled "DubLaw, wave 5, C2: the stranger's read of the two contest kinds". Never merge, never push to main, never change another branch.
- Your text is under CC BY 4.0 (README.md).
- Before every push, read the diff: no key, no signing words, no address or port, no personal name.
- End your reply with the branch, the path and the pull request link; do not paste the read. A result that is not pushed is not delivered.
```
