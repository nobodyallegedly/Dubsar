# S-C2. stand-in: where this cMIP is named, waits for Money (task 7's socket)

*Stand-in of "Conversion by stated rate, draft 1" (`../conversion-cmip.md`), DubPay W5-D, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: this cMIP named in the body socket of the service's Terms (task K1), with its parameters; an exception to the MOR lead's answer 2, payment-side only, until Money's socket is written.

**What it stands for:** Money draft 15's task table gives task 7 its question, what it accepts and what it produces, and no field: no Money act names the conversion cMIP (TRACED: the routing declaration names task 16's cMIP; rule 6 names task 6's through the rail Module; nothing names task 7's). The companion says routes went to "an agreement a conversion service offers, under the conversion cMIP (task 7, kept)" (TRACED, section 2.1).

**How it is run here:** the rate statement and each order are Terms signed by the service; their `body` socket names this cMIP by fingerprint, with its parameters (rate statement: C2; order: C5). A verifier finds this cMIP from the invoice's `serves`, which names the order (C1).

**Rests on:** DubPay's file, section 3 (the one exception), and DubPay's plan (draft PR 18), which says the exception ends for the payment-side cMIPs that Money names; task 7 has no such name yet. Part 13, F1.

**On the swap:** where Money names a socket for task 7 (a field of the invoice, or of the service's own declaration), the same parameters move there; C1 reads that field instead of the body socket.
