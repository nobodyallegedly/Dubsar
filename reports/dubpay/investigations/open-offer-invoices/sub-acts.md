# Sub-acts: DubPay's reaction

*DubPay's note, 30 November 2026, written in its own window without a session, on the Dubsar Suite lead's request of 20:45. It reacts to MOR's `docs/lead/notes/2026-11-30-exploration-sub-acts.md` (PR 526), an exploration in which nothing is decided. Everything below is DubPay's reading (INFERRED) unless a rule is named. The open-offer report (I3, I5) is not changed by this note: it goes to the MOR lead as tested, and the sub-act is a candidate it did not test.*

*His words, as the lead quotes them: "Yes, I think we got to something interesting. Worth sharing with the Dubsar team just to see reaction and then sleep on it"*

## Which part was DubPay's

He says the thread began in a chat with DubPay (30 November, about 18:44 to 19:11). What was DubPay's in that chat:
- That a standing offer needs no new Money statement and no Money socket, because the open offer's Terms already are the standing offer, and so the work narrows to "creates".
- The correction that the core never makes an act on its own: every act needs a signer. That is the friction the sub-act answers.
- The wording "cross-layer delegation", the names "reaching power" and "acting for", and the safety lines for it: narrow by name, bounded by the Terms, visible on its face, the signer accountable, no chains, some acts never delegable, a clean end. These are suggestions, not in any text.
- The lean "authority flows one way, evidence the other": lower layers send facts up, and authority comes down.

What was his in that chat: Identity is not a layer but the ground, and the one that actually holds authority. From that, DubPay said Agreements only channels it.

What was not DubPay's: the sub-act itself, an invoice computed from signed acts and signed by nobody beyond them. It came in his conversation with the MOR lead, and it answers DubPay's "every act needs a signer" by keeping the signatures in the acts the sub-act comes from.

## How it sits with the report's finding, by his measure

The report finds one ingredient missing, K: a power whose sort names another layer's act, so that someone may sign each taker's invoice in the agreement's name. The sub-act takes away the signer that K exists to authorise.
- **Acts per taker:** the assent and the receipt. Under "creates" there were four (I2b). The invoice is computed rather than signed.
- **Who signs:** the taker once (the assent). The seller signed once, for everyone (the Terms).
- **Said twice:** nothing. The price is read from the Terms, and a′'s copy and check falls away.
- **Who is online to issue:** nobody, on a push rail. On a request rail, see below.

So, by his measure, it is lighter than K for open offers. But it is not free: Money draft 15's rule 7 has every invoice signed (by its payee, or for an agreement under rule 4), and its rule 13 has a receipt answer an invoice by its id. A sub-act needs four things where K needs about eight places (DubLaw's B):
1. Money accepting an invoice that is computed, not signed.
2. A computed name.
3. A task in Development's table.
4. A header line.

It also reaches further than open offers. A split's payouts could be computed from the plan and the receipt that came in, and the split cMIP's F3 (70 of its 105 cases resting on K3) would no longer need K.

## Request rails

On a request rail the payee's node still has to issue the rail's own request for each taker: on Lightning, a request holding a payment hash whose secret only the node knows. A sub-act can say "pay this" in MOR, but it cannot make that rail request. So on request rails a node must be online for every taker, as under every candidate in the report (I2b: "the node the rail needs anyway"). It signs nothing in MOR, though: its rail request answers the sub-act.

BOLT 12's offers make that answering automatic. The round shows why this matters: all 55 of its payouts and every tied payment ran on a request rail (I1b). On a push rail, the payer's client computes the sub-act and pays, and nobody is online on the other side.

## Who signs an invoice end

Rule 14 has an invoice closed whole, by its signer or under Terms, but a sub-act has no signer. DubPay's lean:
- **Settled:** needs no end act. Settled is already computable from the receipt that answers it (rule 15), so the end can be computed too.
- **Cancelled:** signed by a party of the acts the sub-act comes from, as the Terms name them. That is an ordinary Statement under those Terms, so no K is needed. This fits his line that "the condition of the agreement state how the invoice can be ended."

## What to watch

- **The computed name:** it must include the cMIP and its version, or two readers of the same acts may compute different invoices.
- **A forked assent** opens two sub-acts; who pays which is the agreement's to say.
- **Without the cMIP,** a sub-act is "unchecked". A payer's client must run the cMIP before paying, or it does not know what it is paying.
- **Rule 12** ("nothing more of the payer") is unchanged; whether the taker's own assent exposes them is DubWeb's question.
