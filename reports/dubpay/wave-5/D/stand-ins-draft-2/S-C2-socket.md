# S-C2. stand-in: where this cMIP is named, waits for the MOR lead (task 7's socket)

*Stand-in of "Conversion by stated rate, draft 2" (`../conversion-draft-2.md`), DubPay W5-D2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0. Replaces, for draft 2, draft 1's `../stand-ins/S-C2-socket.md` (unchanged), whose label named an exception this cMIP does not use (`../answers.md`, finding 2).*

**Label:** stand-in: this cMIP is the cMIP in the body socket (task K1) of the service's own Terms, the rate statement and each order, with its parameters; and, there, it answers valid / not valid of an order and of the hop's invoice, a Money task's check under K1. Waits for the MOR lead: where Money names task 7's socket.

**What it stands for:** Money draft 15's task table gives task 7 its question, what it accepts and what it produces, and no field: no Money act names the conversion cMIP (TRACED: the routing declaration names task 16's cMIP; rule 6 names task 6's through the rail Module; nothing names task 7's). The companion says routes went to "an agreement a conversion service offers, under the conversion cMIP (task 7, kept)" (TRACED, section 2.1).

**What it is not:** it is not a cMIP named in K1's parameters. The MOR lead's answer 2 ("parameters name no cMIP, only services") and its one exception (b), "payment-side cMIPs in K1's parameters", are about cMIPs named *inside* the parameters of another cMIP's socket (MOR `docs/lead/notes/inbound/2026-11-29/dubpay-report.md`, sections 9 and 10, TRACED). This cMIP *is* the cMIP in the socket. Neither answer 2 nor the exception reaches it; DubPay's plan (Dubsar PR 18), which says the exception ends, does not reach it either.

**How it is run here:** the rate statement and each order are Terms signed by the service; their `body` names their words, a Text act, by act id, and this cMIP by fingerprint in the socket beside them, with its parameters (rate statement: C2; order: C5). A verifier finds this cMIP from the invoice's `serves`, which names the order (C1). K1's own question, "What do these words say?", is answered: the words are for people, the parameters are the part for machines; this cMIP reads only the parameters (conversion-draft-2.md, part 3).

**The nearest ground:** the MOR lead on the split (MOR pull request 513, `docs/lead/notes/2026-11-30-answers-mo1.md`, "Two for the task table", 2): "the split cMIP plugs into K1, the words' task; Money keeps only the knot (rule 13)". That answer is about the split, not task 7 (TRACED).

**What is stood in for:** K1's check in Agreements §3.6 is "whether what a filling gave still applies (K1)"; this cMIP uses it for an order's validity. Part 13, F1 and F12.

**On the swap:** where Money names a socket for task 7, the same parameters move there; C1 reads that field instead of the body socket, and C5 and C6 answer in Money's words, as Money says.
