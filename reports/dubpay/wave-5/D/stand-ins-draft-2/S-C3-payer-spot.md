# S-C3. stand-in: the payer's place in an order, waits for a spot cMIP (K5)

*Stand-in of "Conversion by stated rate, draft 2" (`../conversion-draft-2.md`), DubPay W5-D2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0. Draft 1's file is unchanged; this one adds how far the open spot reaches (`../answers.md`, finding 13).*

**Label:** stand-in: the payer's spot in an order's `parties`, a role filled by no one unless the payer chooses; waits for a K5 cMIP (DubLaw's area).

**What it stands for:** Agreements draft 26 asks Terms for `parties` and `authors` (§4.2). An order is made for one payer, yet Money rule 12 keeps the payer unnamed unless the payer adds the link by an act of its own. So the order names the service and a role for the payer, which no one need fill.

**How it is run here:** the vectors write the role with a note and no cMIP. This cMIP reads neither the role nor whether the order is complete (task K2): it reads the order as the service's signed statement (C5). Draft 26 5.4.1's default completes Terms on "an assent to them in the name of every party they name as a signer, the Terms act itself being its signer's"; a role is not named as a signer, so the order is complete by default on the service's own act (TRACED).

**How far the open spot reaches** (INFERRED): anyone may try to fill an open spot (§5.10), and an agreement with an open obligation to an unknown party does not dissolve (MOR `docs/lead/what-stands-now.md` at 9ceb53b3: "not dissolved while an open obligation is not met; new obligations open through unknown-party spots until the spot's conditions apply"). With no K5 cMIP bounding it, the order's payer spot takes anyone, and the order may never dissolve. Part 13, F9.

**On the swap:** a K5 cMIP for "the signer of a receipt answering this order's hop invoice", whose filling, if any, is that signer's own assent; or the order states that its spot takes no filling. No rule of this cMIP changes.
