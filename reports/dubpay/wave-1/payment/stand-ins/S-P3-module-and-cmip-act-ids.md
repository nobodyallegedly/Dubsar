# S-P3. stand-in: the rail Modules' act ids and this cMIP's own, wait for their specification acts

*Stand-in of "The payment cMIP, draft 1" (`../payment-cmip-draft-1.md`, parts 1 and 3, rules 2 and 4(o)), DubPay wave 1 D, 30 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: the rail Modules' act ids and this cMIP's own, wait for their specification acts to be signed (Development, rule 1, "Named by its act"; Money, rule 6; the anchoring cMIP's S-A4, which this file follows).

**What the core fixes (TRACED):** "A specification published on MOR is named by the act id of its specification act, and by nothing else: not by the hash of its words, not by a word in them, not by where it is found" (Development, rule 1). A receipt names its rail Module by fingerprint in field 0, and the Module names its payment cMIP by act id in field 5: "a verifier MUST ask it through the rail Module that field names, under the payment cMIP that rail Module's specification names in its field 5" (Money, rule 6). "Where the verifier does not hold that act, whether the Module is a rail Module is unchecked, and so is every answer that rests on it" (Development, §3, Kinds). Every answer that rests on a cMIP names it by fingerprint (the frame, §5).

**What waits:** three specification acts, none of which exists: this cMIP's (kind 0, field 2 `[6]`, no field 14), the Lightning rail Module's (kind 1, field 5 this cMIP, field 11 `0`, field 13 `[0, 1]`) and the on-chain rail Module's (kind 1, the same fields), each signed by a test identity on signet or regtest after the texts are final and the pin exists. Until then the vectors write test names: `cmip-payment-draft-1` for this cMIP, `mod-ln-regtest` and `mod-onchain-signet` for the two Modules, and further test names for the Modules a case needs that no text will ever write (`mod-push-regtest`, `mod-card-trusted`, `mod-ln-no-purpose`, `mod-key-not-rail` and the rest), each described in the vectors' `modules` table by its fields alone. Every place in the text that says "this cMIP's act id" or "by act id" means the future act id.

**Readings this session sees (INFERRED):**

1. **One act per draft.** A new draft of this cMIP is a new specification act with a new name (Development, rule 4), and every rail Module that names the old one in field 5 keeps working under the old one until its own new act names the new (Development, rule 5, "Data formats outlive Modules"); nothing published before is read under the new. A Module's field 5 is the one hinge.
2. **Fingerprint and act id.** The frame names a specification "by its fingerprint, which is its MOR name" (the frame, §6) and Development names it by "the act id of its specification act"; this text reads the two as one value, the act id of the specification act, as the anchoring cMIP's S-A4 and the concordance of 28 December do (§2, "The specification act").
3. **The Modules' field 6** is S-A2's, named in rule 4(o), not this file's.

**Rests on:** Development, rules 1, 4, 5, 9, 10 and 11; Money, rule 6; the frame, §5 and §6; the cMIP's rules 2 and 4(o); the anchoring cMIP's S-A4 (`../../anchoring/stand-ins/S-A4-this-cmips-act-id.md`).

**On the swap:** when the three acts are signed, their act ids replace the test names in the vectors and in the Modules' words; no rule of the cMIP changes.
