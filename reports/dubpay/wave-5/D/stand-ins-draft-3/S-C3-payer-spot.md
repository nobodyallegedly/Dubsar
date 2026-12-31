# S-C3. narrowed: the payer's place in an order; the pin gives the role and its spot (Agreements, 5.11.1 to 5.11.5), and the spot's cMIP, task 22, is still waited for

*Stand-in of "Conversion by stated rate, draft 3" (`../conversion-draft-3.md`, parts 4 and 13, F9 and F20), DubPay, wave 1 I, 31 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** narrowed, to the spot's cMIP alone.

**What the pin gives (TRACED):** "a role MUST name its spot socket (task 22), which says who fills it, by which proof, and whether it still takes new identities" (Agreements, 5.11.1); an assent fills it, naming the role's position in `role` (5.11.2); and "A filling has exactly what the Terms its proof names give it" (5.11.5). A role with no spot socket is invalid, so draft 2's "role with a note and no cMIP" can no longer be written.

**What is still stood in for:** the cMIP that socket names. It is DubLaw's to write. What an order would ask of it (INFERRED): that the payer fill the role by its own assent; that the proof be that assent, and the receipt of the payment in that its `settlement` names; and that the spot hold one filling and then take no more, so that an order can end (Agreements, 5.4.3). DubLaw's buyer's spot is very nearly that: "A buyer fills the spot by her own assent to the Terms, and, where the Terms carry a price, by a payment naming those Terms" (`reports/dublaw/wave-4/E/buyer-spot-draft-1.md`), written on Agreements draft 26 and not yet on the pin.

**How it is run here:** every order's second party is a role whose socket is `["cmip-spot-test", null]`, and each payer's assent carries `role` 1. That the assent fills the role is taken as the spot's answer, in every case, and no rule of this cMIP asks it: C7 reads the Statement and its receipt, whoever made it.

**On the swap:** the test name becomes the spot cMIP's act id. No rule changes.

## Kept for the record: this file as draft 2 had it

*Unchanged but for its heading's level. The drafts, the rule numbers and the K-numbers it names are those of its day (Money draft 15, Agreements draft 26), not the pin's, and its C-numbers are draft 2's.*

### S-C3. stand-in: the payer's place in an order, waits for a spot cMIP (K5)

*Stand-in of "Conversion by stated rate, draft 2" (`../conversion-draft-2.md`), DubPay W5-D2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0. Draft 1's file is unchanged; this one adds how far the open spot reaches (`../answers.md`, finding 13).*

**Label:** stand-in: the payer's spot in an order's `parties`, a role filled by no one unless the payer chooses; waits for a K5 cMIP (DubLaw's area).

**What it stands for:** Agreements draft 26 asks Terms for `parties` and `authors` (§4.2). An order is made for one payer, yet Money rule 12 keeps the payer unnamed unless the payer adds the link by an act of its own. So the order names the service and a role for the payer, which no one need fill.

**How it is run here:** the vectors write the role with a note and no cMIP. This cMIP reads neither the role nor whether the order is complete (task K2): it reads the order as the service's signed statement (C5). Draft 26 5.4.1's default completes Terms on "an assent to them in the name of every party they name as a signer, the Terms act itself being its signer's"; a role is not named as a signer, so the order is complete by default on the service's own act (TRACED).

**How far the open spot reaches** (INFERRED): anyone may try to fill an open spot (§5.10), and an agreement with an open obligation to an unknown party does not dissolve (MOR `docs/lead/what-stands-now.md` at 9ceb53b3: "not dissolved while an open obligation is not met; new obligations open through unknown-party spots until the spot's conditions apply"). With no K5 cMIP bounding it, the order's payer spot takes anyone, and the order may never dissolve. Part 13, F9.

**On the swap:** a K5 cMIP for "the signer of a receipt answering this order's hop invoice", whose filling, if any, is that signer's own assent; or the order states that its spot takes no filling. No rule of this cMIP changes.
