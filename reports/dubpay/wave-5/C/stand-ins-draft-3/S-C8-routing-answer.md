# S-C8. narrowed: routing's draft 3 answers task 16; its answer for Money's rule 5(c) is still given by hand where a case turns on it

*Stand-in of "Custody by the rail's order, draft 3" (`../custody-draft-3.md`, C1(c)), DubPay, wave 1 J, 31 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** narrowed. It waited for the routing cMIP's text and vectors; routing's draft 3 is on the pin (`reports/dubpay/wave-5/A/routing-draft-3.md`), and its R11 answers Money's rule 5(c) for a receipt.

**What is no longer by hand:** which cMIP fills task 16, and by what rule it answers for a receipt (routing's draft 3, R11).

**What is still stood in for:** the run of routing's rule on a case's bytes. One case turns on it (K76): its `routing_by_hand` gives the entry routing's draft 3, R11, gives for the payment, and the checker compares it with `paid` under C1(c), Money's rule 5(c), before this cMIP is asked.

**On the swap:** the checker calls routing's (`tools/dubpay/wave-5/routing/check-draft-3.mjs`) on the payee's acts, as conversion's S-C7 plans the same swap. No rule changes.

## Kept for the record: this file as draft 2 had it

*Unchanged but for its headings' level. The drafts and the rule numbers it names are those of its day (Money draft 15, draft 14, Identity draft 16), not the pin's.*

### S-C8. stand-in: a routing declaration's answer for a payment, given by hand, waits for the routing cMIP's text and its vectors

*Stand-in of "Custody by the owner's clock, draft 2" (`../custody-draft-2.md`), DubPay W5-C2, 30 November 2026. Built on Money draft 15 (MOR d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: which entry a routing declaration gives for a payment, run on the bytes that payer saw, given by hand, waits for the routing cMIP named in the chain (task 16; DubPay's routing draft, `reports/dubpay/wave-5/A/`) and a verifier that runs it.

**Why it is new** (finding B1 of the stranger's read): draft 1 counted every replacement of the routing declaration a payment followed as a lock change. Draft 14 rule 29 counts a lock change only where the payment "no longer follows the chain as uploaded after it". Draft 2 asks whether the routing declaration standing after the rotation, run on the bytes the payer saw (Money rule 3: "read from the bytes the payer sees"), gives another entry. That needs the routing cMIP's answer, which this cMIP does not compute.

**What it stands for:** each routing declaration in the vectors (`kind: "routing"`) carries `gives`: by payment, the entry the routing cMIP gives for it, `"flow"` where it gives the flow, a vault entry's id otherwise; absent where it cannot be run (the cMIP is unknown, or the bytes it reads are not held). A rotation that replaces it carries `decl.routing`: the declaration put in its place, or null where it removes it, in which case rule 3 gives the flow. "The flow" is the same entry as a payment to a pointer of the owner's chain; whether that pointer itself stood is C3's and C4's, and a pointer the rotation voids is a lock change of its own.

**How the checker reads it:** a lock change where the new answer differs from the entry the receipt's `paid` names; no lock change where it is the same; and, where it cannot be run, "cannot tell" (C10) if that rotation is the one that would decide.

**On the swap:** C5 and C10 run the routing cMIP on the bytes the payer saw; no rule changes.
