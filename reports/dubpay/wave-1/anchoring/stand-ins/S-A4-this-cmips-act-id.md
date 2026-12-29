# S-A4. stand-in: this cMIP's own act id, waits for its specification act

*Stand-in of "The anchoring cMIP, draft 1" (`../anchoring-cmip-draft-1.md`, parts 1 and 7), DubPay wave 1 A, 29 December 2026. Built on the MIR's rewrite at MOR main `f9875d9f` (`b863dcd4…`), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: this cMIP's own act id, waits for its specification act to be signed (Development, rule 1, "Named by its act").

**What the core fixes (TRACED):** "A specification published on MOR is named by the act id of its specification act, and by nothing else: not by the hash of its words" (Development, rule 1). Every answer of a verifier that rests on a cMIP names that cMIP by fingerprint (the frame, §5, rules on every answer); the carrier's kind socket names it (rule 3); every Module under it names it in field 5 (rule 10).

**What waits:** the specification act itself, signed by a test identity on signet or regtest, after the text is final and the pin exists. Until then the cMIP has no MOR name: the vectors write `cmip-anchoring-draft-1` as a test name standing for the act id, and every place in the text that says "this cMIP's fingerprint" or "`<this cMIP's act id>`" means that future act id. The form's part 1 says "with its tagged hash"; the concordance (§2, "The specification act") replaces that with the act id of the specification, which this file holds open.

**Readings this session sees (INFERRED):** the specification act is published once per draft that is signed, and a new draft is a new specification with a new name (Development, rule 4); nothing published before is read under the new one. A record identifier (S-A1) does not change with this cMIP's name, since it names the Module and the parameters, not the cMIP; a Module's field 5 does.

**Rests on:** Development, rules 1, 4 and 11; the frame, §5 and §6; the concordance of 28 December 2026, §2.

**On the swap:** when the specification act is signed, its act id replaces the test name in the vectors and in rule 3's socket; no rule of the cMIP changes.
