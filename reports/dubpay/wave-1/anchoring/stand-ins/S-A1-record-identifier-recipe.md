# S-A1. stand-in: the record identifier's recipe, waits for the MOR lead at the pin

*Stand-in of "The anchoring cMIP, draft 1" (`../anchoring-cmip-draft-1.md`, rule 1), DubPay wave 1 A, 29 December 2026. Built on the MIR's rewrite at MOR main `f9875d9f` (`b863dcd4…`), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: the record identifier's recipe, waits for the MOR lead at the pin (Agreements, §6, "How Terms name their record"; §3, Kinds of value; task 11).

**What the core fixes (TRACED):** "A record's identifier is 32 bytes, at field 9: it names the record by its Module and that Module's parameters; how the 32 bytes name them is the anchoring task's (task 11; §6)." Every tagged hash of the core is SHA-256(SHA-256(tag) ‖ SHA-256(tag) ‖ x), its tag beginning `MOR/` (the frame, §3; Development, rule 22); the encoding is deterministic CBOR (the frame, §3, Encoding).

**What the lead's cut fixes (to check):** the identifier is the fingerprint, under a tag of this cMIP's, of the pair `[ Module, parameters ]`, the Module by its specification act's act id, the parameters as the Module's words shape them.

**What waits, with the readings this session sees (INFERRED):**

1. **The tag's text.** Lean: `MOR/cmip/anchoring/record`, under the `MOR/` prefix every tag of the document carries, with `cmip` marking it as a cMIP's and not the core's. Other readings: a tag that carries this cMIP's own act id in its text, so that two anchoring cMIPs can never compute one identifier for one pair (but the act id is not known until the specification act is signed, S-A4, and a successor draft of this cMIP would then rename every record); or a tag with no `MOR/` prefix, which Development's rule 22 seems to forbid only of the document's own tags.
2. **The bytes hashed.** Lean: the deterministic CBOR encoding of `record = [ module: hash, params: any ]`, exactly two items, `params` written `null` where the Module takes none. Other reading: the Module's act id and the parameters hashed as two separate items concatenated, which the core does nowhere else.
3. **Whether the core should hold the pair as a field.** The 32 bytes cannot be reversed; draft 1 lets the carrier carry the pair (rule 2). The MOR lead may prefer a field of Terms for the pair, or a form of `relies_on` entry; either is the core's to add, not this cMIP's.

**Rests on:** Agreements, §3, Kinds of value and §6; the frame, §3 (Encoding; the tagged hash); Development, rules 1, 9 and 22; the brief's §3, item 1 and §5 ("the record identifier's recipe (to the MOR lead at the pin)").

**On the swap:** when the MOR lead fixes the tag and the bytes, rule 1's CDDL comment is completed with them and the vectors gain their first bytes; no other rule of the cMIP changes. Until then every record identifier in the vectors is a test name standing for the 32 bytes.
