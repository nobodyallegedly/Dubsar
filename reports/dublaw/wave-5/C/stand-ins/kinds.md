# Stand-in: the three kinds, waits for K7 cMIPs published by fingerprint

*DubLaw, wave 5, session C, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A stand-in, not part of either cMIP's text; swapped when what it waits for is written. Built on Agreements draft 26 (MOR `d631e713`) and Money draft 15 (MOR `50dc49b6`), drafts, not a frozen core.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly)

**Label:** stand-in: test names for K7 kinds. **The rule it waits for:** Development's naming of a cMIP by its spec hash (draft 26, §2, Development; §3.1, **cMIP**: "a document, named by fingerprint"), and a K7 cMIP for the decision. Until the two texts are published as Development acts, their fingerprints are these test names. TRACED (that none is published); the rest INFERRED.

- `kind:test-buyers-contest`: stands for the fingerprint of `buyers-contest-draft-1.md`. A Statement whose `kind` holds it is a buyer's contest; the cMIP declares it a contest (§4.3: "A Statement of a K7 kind whose cMIP declares it a contest is read under 5.14.1's standing").
- `kind:test-bakers-contest`: stands for the fingerprint of `bakers-contest-draft-1.md`, likewise.
- `kind:test-decision`: a judge's decision, as DubLaw's `wave-4/I/stand-ins/kinds.md` gives it (made `for` the agreement's root `under` its Terms; `relies_on` names the contest it decides; `content`: `outcome`, `favours`, `grounds`). Here it is only an act the vectors hold: these texts write no judge, and read a decision only to say that BC-9 does not reach it and that 5.6.4 places it. In this wave's vectors its `relies_on` may name, beside the contest, another act it relied on (5.13.2), so that its order against a dissolution can be shown by knots (case `b-decision-after-dissolution`).

The vectors' `env.kinds_held` says which of these the verifier holds; a kind not held is **unchecked** (§6: "where the verifier lacks that cMIP, the answer is unchecked").
