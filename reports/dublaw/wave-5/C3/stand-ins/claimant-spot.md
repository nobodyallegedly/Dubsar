# Stand-in: a spot for claimants, waits for a K5 cMIP

*DubLaw, wave 5, session C3, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A stand-in, not part of either cMIP's text; swapped when what it waits for is written. Draft 3 of the stand-in: draft 2's (`reports/dublaw/wave-5/C2/stand-ins/`, Dubsar `f942163`), changed only as DubLaw's spec C3 lists (`reports/dublaw/wave-5/spec-contests-draft-3.md`, Dubsar `0584500`). Built on Agreements draft 26 (MOR `bbcdb0a0`, P18: `for` alone, no `under`) and Money draft 15, third pass (MOR `31cdcbf0`), drafts, not a frozen core; the header draft 2 at MOR `833b5755`.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly)

**Label:** stand-in: claimant spot. **The rule it waits for:** a K5 cMIP (draft 26, §6, K5: "Who fills this spot, by which proof, and on whose word; and does it still take new identities?") written for holders of rights in a work who want standing in Terms that sell another envelope of it. None is written. TRACED (that none is); the rest INFERRED.

**What it stands for.** Terms that want to hear a rights holder name, among their `parties`, a role whose spot cMIP is `stand-in:claimant-spot`. The vectors give its answer by hand: `env.k5["stand-in:claimant-spot"][signer]`, an object whose `answer` is `valid`, `not valid` or `unchecked`, and which, for `valid`, names the filling's `proof` (the acts it rests on, an act of its holder's own among them) and the `terms` that proof names, as 5.10.7 asks a verifier to name them (spec C3, item 9); `env.cmips_held` says whether the verifier holds it (not held: **unchecked**, 5.14.1).

**What it does not stand for.** Who the rights holder is, what proof the spot asks, whom it trusts: all that cMIP's, not written. A filling gives no power (5.10.7) and no say in the ending (5.10.6); a claimant who fills it is an unknown party, and what the Terms owe a claimant is their words' (K1).

**Why it matters:** without such a spot, KC-5 holds: a rights holder who is no known party and holds no filling is **not shown** as an act of the agreement. That is breaking for the baker's case (the baker's text, part 13; DubPay's F1 in `reports/dubpay/wave-4/C/refund-after-contest/refund-after-contest-draft-1.md`, Dubsar main `1dde7a9`, found the same).

A filling's standing is KC-2's; KC-5 is named only for the wall (spec C3, item 14).

**In the vectors:** `k-claimant-filling`, `k-claimant-cmip-lacking`.
