# The second hop (should fail, by the bytes)

*DubLaw, session S, 1 December 2026. Author: Nobody, allegedly. Sketches in the notation (`../notation.md`, commit d613f31), never a rule. TRACED, INFERRED.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on drafts, not a frozen core. Test identities only.

His words: "One hop, never more. How can that be ensured?"; "True, the verifier sees the unsigned act, the socket and the signature. It knows it's a hop."

**In plain words.** Six tries to make one signature reach two steps away. Each is stopped by the bytes, or turns out to be no hop at all. Two stop only because the notation adds a rule the drafts do not have yet.

The notation's three guards (§6): (a) an opener's signature verifies over its act id; a sub-act has neither; (b) a computed act carrying `sub_acts` is refused; (c) the cMIP reads only the opener and what it and the Terms name, never "the acts held", never a sub-act.

## Attempt 1: a sub-act carrying a socket

T's entry computes, as its `target`, Agreements Terms T2 that carry `sub_acts` of their own.

- **Fails, by the bytes, three times over.** (b) refuses it. A computed Terms act has no signer, and draft 26 makes Terms invalid "whose signer is not one of the parties they name as signers" (5.3.1, TRACED). And with sockets carried only by Agreements and a `target` on another layer, closed maps refuse it before any rule: a Money act with a field Money does not give "is not a Money act" (TRACED).
- What a verifier sees: the opener (signed), T's socket, a computed act refused, with the rule.

## Attempt 2: a computed act that would itself open one

T's entry computes an **assent** of Ben's to T2 (target Agreements, Statement, kind assent, `role` 1); T2's `sub_acts` opens on every assent filling role 1. Sign once, get Ben's assent to T2, then T2's invoice.

- **Fails, by the bytes**: the computed assent has no signature and no act id (a). T2's entry does not open.
- **But two things break** (INFERRED). First, draft 26 counts an act in a signer's name only if "they signed it in their own name", or under a power, or as an ending (5.6.1, TRACED): a computed assent counts in nobody's name. An Agreements `target` needs a new clause in 5.6.1; Agreements into Money needs none. Second, if such a clause is written, T2's author meets assents that never open T2's invoice: T2's K5 must refuse computed assents, or T2 gives fillings unpaid.
- So the hop fails, and Agreements as a **target** is the harder half of his layer question (`layer-question.md`).

## Attempt 3: two signed acts, each opening a sub-act that names the other

A1 (Ben's assent to T1) opens S1, whose output names S2; A2 (Ben's assent to T2) opens S2, whose output names S1.

- Names are computed from openers, not contents (notation §3), so no hash loop is needed. S2 can name S1 where A2 names A1 (in `relies_on`): S2's cMIP reads A2 and computes `tagged_hash("MOR/sub-act", [id(A1), e])`. S1 can name S2 only if its cMIP learns A2's id; by (c) it reads only A1 and what A1 names, and A1 cannot name A2 if A2 names A1 (an act names only what exists; act ids are hashes, TRACED to E5). **Fails by the bytes**, in one direction at most.
- Without (c), with "the acts held" (draft 26 §6), S1 could name S2 from what a verifier holds: S1 would then differ between holders. Still no hop (a naming is a knot, 5.13.1, not an opening), but no longer one act for everyone. (c) is load-bearing.

## Attempt 4: a signed act that names a sub-act, and opens another

Ben's receipt R `answers` S (case 1); T's second entry opens on "a receipt answering entry 1" and computes the invoice end E. Ana's one signature on T then carries S and E: sign one, get two per taker, at two moments.

- **No second hop, by the bytes**: R is signed by Ben (a), so E is one hop from R; that R names S is a knot. Allowed, if `opens` takes a Money act (NEW; DubPay's case 4).
- But a reader sees two computed acts under one signature. Whether that reads as a hop or as a chain on screen is DubWeb's.

## Attempt 5: re-signing a sub-act

Carol copies S's computed bytes into an act of her own and signs it.

- **No hop**: Carol's act carries her own signature; it is chaining ("Isn't that just acts chaining?", his words). As an invoice it is invalid: signed by someone other than its `payee` (Money rule 7, TRACED).

## Attempt 6: an opener on the Terms' own line

T opens S by `self`; S names T. Could a later Terms act T' by Ana open from S? Only through `opens`, which names T' itself or an assent to it: S is neither, and has no signature (a). **Fails by the bytes.**

## What holds, and on what

| Attempt | Stopped by | In the drafts today? |
|---|---|---|
| 1 | (b); 5.3.1; closed maps | 5.3.1 and closed maps yes; (b) NEW |
| 2 | (a) | E1 yes; "only a signed act opens" NEW |
| 3 | (c), hash order | hash order yes; (c) NEW, against §6's "the acts held" |
| 4 | no hop | `opens` on a Money act NEW |
| 5 | no hop; rule 7 | yes |
| 6 | (a) | NEW, as 2 |

One hop holds by the bytes alone where (a), (b) and (c) are written. Of the three, (a) is the MOR lead's wording that he agreed ("only an act with its own signature may open a sub-act"); (b) and (c) are DubLaw's additions (INFERRED).
