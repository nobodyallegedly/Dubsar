# S-B3. stand-in: the two Modules' own act ids, wait for their specification acts

*Stand-in of "Module: Bitcoin clock, draft 6" and "Module: Timestamp clock, draft 5" (`modules/module-bitcoin-clock-draft-6.md`, `modules/module-clock-timestamp-draft-5.md`, part 1 of each), DubPay wave 1 B, 30 December 2026, brought to drafts 5 and 4 by wave 1 C and to these drafts by wave 1 G the same day. Built on the anchoring cMIP's draft 1 (claude/dubpay-w1-a-anchoring-cmip, ecedcf2), on the MIR's rewrite at MOR main `dcde58a7` (`f2360d96…`): a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: the two Modules' own act ids, their MOR names, wait for each Module's specification act to be signed (Development, rule 1, "Named by its act"), after the cMIP's own (the cMIP's stand-in S-A4), which each names in field 5.

**What the core fixes (TRACED):** "A specification published on MOR is named by the act id of its specification act, and by nothing else: not by the hash of its words" (Development, rule 1). "A change to a specification is a new specification act, with a new name, under which nothing published before is read" (Development, rule 4). A Module's field 5 names the cMIP by its act id (Development, §3, field 5; rule 9). The record identifier is the fingerprint of `[ module: hash, params: any ]`, the Module by the act id of its specification act (the cMIP, rule 1); every answer of a Module is given with its fingerprint (the cMIP, rule 11).

**What waits:** the two specification acts, signed by a test identity on signet or regtest after the texts are final and the pin exists, and after the cMIP's specification act, since field 5 of each names its act id: the cMIP is signed first, the Modules after. Until then the Modules have no MOR names, and the vectors write **`mod-bitcoin-clock-draft-6`** and **`mod-timestamp-clock-draft-5`** as test names standing for them; every place in the two texts that says "this Module's act id" means that future act id.

**Readings this session sees (INFERRED):** each draft that is signed is a new specification with a new name (Development, rule 4), and a record identifier changes with the Module's act id, since the identifier names the Module and its parameters (the cMIP, rule 1): Terms written on one draft of a Module name a record that Terms on the next draft do not, and nothing moves between them but by new Terms (Development, rule 5). The cMIP's own name changes nothing of a record identifier (S-A4), but a Module whose field 5 names a new cMIP draft is a new Module all the same.

**Rests on:** Development, rules 1, 4, 5 and 9; the cMIP, rules 1 and 11; the cMIP's stand-in S-A4.

**On the swap:** when the two acts are signed, their act ids replace the test names in the vectors and in `modules/README.md`; no rule of either Module changes.
