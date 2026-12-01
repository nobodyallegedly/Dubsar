# DubLaw, sub-acts by fire, S: report

*DubLaw, session S, 1 December 2026. Author: Nobody, allegedly. Proposals only. Ground, hashes checked and matching: draft 26 and encoding 3 at MOR `d631e713`, Money draft 15 at `50dc49b6`, header draft 2 at `54e5566a`, main `3b0a1b83`. TRACED, INFERRED.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on drafts, not a frozen core.

The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

**The wall.** MOR read only at those commits; nothing later on sub-acts, nothing of Fable's attack, met.

**In plain words.** It works where the second act is fixed by what was signed (an open offer's invoice); fails where someone must still choose. One hop holds by the bytes, given three short rules. What is shown is signed, but nothing in the bytes makes it agree with what is computed.

## The cases (`cases/`)

| Case | Result | Why |
|---|---|---|
| 1, push rail | works | recipe in Ana's Terms, agreed by Ben's assent (5.13.2); price once (5.9.2); only Ben online, until closing (Money rule 14) |
| 2, request rail | in part | no MOR signer; Ana's node makes the rail's request |
| 5, agent | fails | the maker signs a range, not an act; a choice can hide in what an opener names |
| 6, cancel | fails by recipe | nothing signed fixes *that* or *when*; works only from Ana's signed cancel |
| Second hop, six tries | each fails or is no hop | below |
| 7, shown vs signed | not bound | both signed, never bound together; a computing client compares |
| 8, past the close | works, a cost | opens on bytes, fills by K5 |
| 9, taker's fork | fails safe, with one line | "built on a tip" (5.12.3) misses computed acts |

The invoice carries the payee's signature, from the recipe (Money rule 7), not the taker's.

## The one-hop finding

One hop holds by the bytes given (a) only an act whose signature verifies over its act id opens a sub-act (the MOR lead's wording, agreed by him); (b) a computed act carrying a socket is refused; (c) the recipe's cMIP reads only the opener and what it and the Terms name, never "the acts held". (a) stops tries 2 and 6; closed maps and 5.3.1 stop try 1 without (b) when the target is another layer; (c) stops try 3 and keeps each sub-act the same for everyone. "A choice still needs its own signature" is not enforced by the bytes (case 5).

## His layer question (`cases/layer-question.md`)

Three questions: which act holds the recipe, which sets it off, which layer receives it. Recipe only in Terms: safer, little lost. Openers only Agreements acts: the seller must close every invoice. Agreements as a target: riskier (5.6.1 counts no computed act).

## What the core would need, in bytes, if the idea holds

- **Agreements** (new spec hash, E2): Terms key NEW `sub_acts` = `[+ {socket (E7), target, opens}]`; `opens`: this act, an assent naming a role, or a named signed act (a K7 Statement, a Money receipt); rules (a), (c); "built on a tip" reaching computed acts; for `opens: self`, optionally the output's fingerprint.
- **Encoding**: label `MOR/sub-act` over `[opener act id, entry position]`.
- **Money** (DubPay's): a carried signer for rules 7 and 14; `answers`, `closes` holding a marked sub-act name.
- **Header**: C2 `none: carried by`; NEW line `opened by`; D1 `in sub_acts, entry n`.
- **MICS**: a line on computed acts.

## Questions for the MOR lead, one batch

1. May a computed invoice meet Money rule 7 by its recipe's signer, where `payee` is that signer or the agreement's root? Gate: "Agreed. Whatever the verifier can do alone is always best" (it compares alone). *Lean*: yes.
2. Is a sub-act an act under the MICS's "One signer per act"? Gate: "ingrdients for cMIPs that is it" does not say. *Lean*: no, a computed thing.
3. Guard (c), against §6's "the acts held". Gate: "Are you creating rules for exceptions that are covered by logic?": logic does not cover try 3. *Lean*: write (c); drop (b) if targets stay off the carrier's layer.
4. May a Money receipt open a recipe in Terms? Gate: as 1. *Lean*: yes.

**For him, one**: "Should the recipe sit only in agreements, while anything signed may set it off?" It fails on "ingrdients for cMIPs that is it", which says what the core is for, not where a recipe sits; it is his own open question. *DubLaw's lean*: yes.

CC BY 4.0 (README.md).
