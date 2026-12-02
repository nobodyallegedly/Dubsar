# Stand-in: test identities, test fingerprints, the clock and anchorings

*DubLaw, wave 5, session C, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A stand-in, not part of either cMIP's text; swapped when what it waits for is written. Built on Agreements draft 26 (MOR `d631e713`) and Money draft 15 (MOR `50dc49b6`), drafts, not a frozen core.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly)

**Label:** stand-in: test names in place of identities, fingerprints, a clock and its anchorings. **The rules it waits for:** for acts and fingerprints, the encoding (draft 26 §4.1: "How each kind is written as bytes is the encoding's"); for the clock and anchoring, draft 26 §7's first two lines, "How Terms name their clock" and "How an act is anchored to a clock". TRACED.

- **Identities** are made-up names ending `.test` (`lena.test`, `tom.test`, `buyer.test`, `sam.test`, `aunt.test`, `mallory.test`, `judge1.test`, `baker.test`, `copier.test`, `other-buyer.test`). None is a real person or key.
- **Act ids** are short test names (`T1`, `A1`, `I1`, `R1`, `C1`, `B1`, `W1`, ...). A fingerprint in a field is one of these names. A fingerprint's form is "a non-empty name"; where a field must hold a fingerprint and holds a number or `false`, the vectors read it as out of form.
- **cMIPs** are `fp:*` names (`fp:buyer-spot-draft-1`, `fp:judge-draft-1`, `fp:k1-words-test`), or `stand-in:*` for a cMIP not written (`stand-in:claimant-spot`); kinds are `kind:test-*` (`kinds.md`); a unit is `fp:unit-test-sat`; a rail Module `fp:rail-test`; a proof `proof:test-*`; a payee pointer's entry `pointer:<name>/rail-0`.
- **The clock** is `clock:test-blocks`; its points are plain numbers. **An act's anchoring** to it is given by hand in `env.anchor`, by act id: the vectors hold no anchoring act. An act absent from `env.anchor` is not anchored.
- **A Money receipt's anchoring** to the Terms' clock is given the same way, though 5.8.5 anchors "an act that names a clock", and a receipt names none (friction F5 of the buyer's text).
- **The dissolution** is given by hand in `env.dissolved.by`: the acts that met the ending condition, standing for the K4 and K1 answers that 5.5.3 joins. Nothing here computes an ending condition.
