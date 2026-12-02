# Stand-in: declaration form, waits for Development

*DubLaw, wave 5, session C3, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A stand-in, not part of either cMIP's text; swapped when what it waits for is written. Draft 3 of the stand-in: draft 2's (`reports/dublaw/wave-5/C2/stand-ins/`, Dubsar `f942163`), changed only as DubLaw's spec C3 lists (`reports/dublaw/wave-5/spec-contests-draft-3.md`, Dubsar `0584500`). Built on Agreements draft 26 (MOR `bbcdb0a0`, P18: `for` alone, no `under`) and Money draft 15, third pass (MOR `31cdcbf0`), drafts, not a frozen core; the header draft 2 at MOR `833b5755`.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly)

**Label:** stand-in: declaration form, waits for Development. **The rule it waits for:** draft 26, §7, third line, "How a cMIP declares what it needs (5.8.4, §6). The form in which a cMIP's own published text states that it needs a clock or a keeper: Development's." TRACED. Until then each need is stated in plain words, and nothing more.

## The buyer's contest, draft 3 (K7)

- **A clock:** none, for the kind itself. The kind answers BC-1 to BC-8 and BC-10 from fields and acts alone.
- **No keeper.** Where the Terms name keepers, they are the verifier's, beneath (5.8.2).
- **For BC-9's part** (the body's K1 cMIP that carries it, `obligation-part.md`): a clock, where `contest_window` is set. Terms that set it and state no clock are **invalid** under 5.8.4 (§4.4, case 7), where the verifier holds the body's cMIP and reads this declaration; **unchecked** where it does not hold it (5.8.4: "where the verifier lacks the cMIP, this rule is **unchecked** for it"). Not 5.8.6, which is for "a condition in time" in `condition` (spec C3, item 2). With no `contest_window`, no clock is needed, and an undecided contest with standing stays not met until a decision or the signer's own release.
- **For BC-9's window:** the anchorings of the contest and of the assent it names in `relies_on`, to the Terms' clock (5.8.5); no Money act's anchoring.
- **Beyond §6's K7 row** ("the `kind` fingerprint, the Statement's `content`"): the acts its `settlement` and `relies_on` name (the receipt, the invoice it answers, the assent), and, for whoever reads it, the spot's K5 answer for the one in whose name it is made (5.14.1), or, where it carries `for`, the Terms of the agreement its `for` names and the K3 answer of that agreement's power for this kind (5.1.2). A declaration naming acts beyond `content` has no form anywhere (friction, part 13 of the text).

## The baker's contest, draft 3 (K7)

- **No clock. No keeper.**
- **Beyond §6's K7 row:** the act its `relies_on` names (the signer's own Text or Envelopes act, `claim-act.md`), and the K5 answer of a claimants' spot (`claimant-spot.md`), or, where it carries `for`, the K3 answer of that agreement's power for this kind (5.1.2).

**In the vectors** (`obligation-part.json`), this declaration is written by hand in `env.declares`, by cMIP: `{"fp:k1-words-test": {"clock_where_param": "contest_window"}}`, read: this cMIP declares it needs a clock where its parameter `contest_window` is set. It is no form of Development's, only what the vectors hold in its place.

## What the form must allow (INFERRED, for Development)

1. A need conditional on a parameter of another cMIP (a clock only where the body sets `contest_window`).
2. A need for acts named in fields, beyond what K7's row lists.
3. A need for another cMIP's answer (a K5 spot's, a party agreement's K3 power's) about the one in whose name the act is made.
