# S-R4. narrowed: which routing declaration stood for a payment already made, waits for Money (rule 5)

*Stand-in of "Routing by unit limits", re-read for draft 3 (`../routing-draft-3.md`, R1 and R11), DubPay, wave 1 H, 30 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** narrowed. It was the whole of "as the chain stood", waiting for the custody cMIP and its clock. Money now says the most of it, and with no clock.

**What the pin gives (TRACED):** a receipt's pointer or vault is "the payee's own" and counts "by rules 1 and 2 as the chain stood for that payment" (Money, rule 5(b)). "Where the acts held do not order the payment against a later payee pointer, or a rotation that changed the vault or left the pointer out, (b) is not shown, the order named as the reason; the rail's proof is what would show it: the rail Module's answer under task 6 (rule 9), and no anchoring (the frame, §3, Order)." Which receipt counts after a change of the chain key, for a vault, "is task 17's answer, through the custody declaration" (Money, rule 5).

**What is left open:** a rotation that changed the *routing declaration* and neither the pointer nor the vault: a limit raised or lowered, another cMIP named, the declaration removed. Money's rule 5 names the order against a pointer and against a vault, for its second condition. Its third, "the entry is the one rule 3 gives for that payment", reads the routing declaration too, and Money's rule 5 does not say which one, where nothing held orders the payment against the rotation. Money's table of answers has wider words, "the order of a payment against a later pointer or a rotation, where the acts held do not give it", not shown (Money, §7), and does not say what the rotation changed.

**How it is run here (INFERRED):** R11. Where the two declarations give the same entry, the order changes nothing (C71). Where they give two, the condition is not shown, naming the chain act, by the table's wider words (C70, which carries `reading`).

**The other reading:** the declaration in effect now is read. A payment made in good order would then stop counting when its payee lowers a limit, at the payee's own hand.

**On the swap:** where Money's rule 5 names the routing declaration beside the vault, R11's paragraph on a routing changed since is traced and this file falls; where it says the declaration in effect now, C70 becomes not valid. A finding for the MOR lead (`../report-draft-3.md`).

## Kept for the record: this file as draft 2 had it

*Unchanged but for its heading's level. The drafts and the rule numbers it names are those of its day (Money draft 15, Development draft 12), not the pin's.*

### S-R4. stand-in: the chain as it stood for that payment, waits for the custody cMIP

*Stand-in of "Routing by unit limits, draft 1" (`../routing-cmip.md`), DubPay W5-A, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: chain state for a payment, waits for the custody cMIP (Money draft 15's report, "For the Dubsar Suite" 5: rule 29's good faith, rule 17's walk, named in the chain key's slot).

**What it stands for:** Money rule 5 counts a receipt against the pointer and vault "as the chain stood for that payment", and rule 3's client conformance reads them "as their chain stands". With no clock in Money, which pointer, vault and routing declaration stood for a payment is not said by draft 15. Draft 14 said it by rule 29 (the clock), which went to the custody cMIP.

**How it is run here:** each vector lists the acts that stood for the payment; the checker takes them as given.

**On the swap:** R1 and R11 read the chain state the custody cMIP gives; no rule changes.
