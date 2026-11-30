# S-C4 (draft 2). stand-in: what a rotation voids, what acknowledges it, and what a payment followed, given by hand, waits for the encoding

*Stand-in of "Custody by the owner's clock, draft 2" (`../custody-draft-2.md`), DubPay W5-C2, 30 November 2026. Built on Money draft 15 (MOR d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: a rotation's voided acts, the acknowledgements that would keep them visible as disputed, and a payment's followed acts, given by hand in the vectors, waits for the encoding (Identity's rotation format and its kept ancestry) and the core library.

**Replaces, for draft 2,** draft 1's S-C4 (`S-C4-kept-and-followed.md`, left unchanged). Draft 1's file said: "Acts that Identity rule 34 keeps as disputed (relied on) are not modelled; the vectors hold none." The stranger's read (finding B3) showed that this hid a gap of the rule text in a stand-in. Draft 2 states the rule in its own text (definitions, C3, C5, C7 (a)) and models the acknowledgement here.

**What it stands for:**

- **Voided.** Which of the owner's acts a rotation leaves out or disowns is Identity's (rules 33 and 34), read from the rotation's kept ancestry. The checker computes none of it: each rotation lists in `voids` the acts it leaves out, disowns, removes or replaces (a pointer, an invoice, a receipt in the owner's name, a vault entry, a routing declaration).
- **Acknowledged.** An act acknowledges another identity's act by naming it in `acks` (Envelopes rule 17, TRACED at MOR main). Identity rule 34 then keeps a left-out act "valid and shown as disputed". The vectors write `acks` on an act of another test identity (`cy`). Under draft 2's rules an acknowledgement rescues nothing for this cMIP's question: the left-out act holds no pointer and signs no receipt (draft 14 rule 29's clause, carried). The checker reads `acks` only so that a mutant which lets it rescue (C3:walk-acked, C5:ack-rescues, C7:acked-receipt-saves, C13:cite-acked) changes an answer. A receipt's `paid` is no acknowledgement (Envelopes rule 17: only `acks` acknowledges).
- **Followed.** Which acts a payment followed is read from its receipt's `paid` (the pointer or vault entry) and, where the payer applied a routing cMIP, the routing declaration standing then (Money rule 3). Each receipt lists them in `followed`.

**On the swap:** rules C3 to C9 read the same facts from the bytes; no rule changes.
