# Sub-acts: DubWeb's reaction

*DubWeb, 30 November 2026, 20:50. A reaction, not a test: no session ran, and DubPay's report (I3, I5) is not changed by it. Read: MOR main, `docs/lead/notes/2026-11-30-exploration-sub-acts.md` (PR 526), an exploration, nothing decided. His words: "Yes, I think we got to something interesting. Worth sharing with the Dubsar team just to see reaction and then sleep on it". Asked of DubWeb: what the taker sees before assenting (the header line), and principle 10. Everything below is DubWeb's reading.*

## In plain words

From the taker's side, the sub-act gives the best screen of any candidate DubWeb tested. The taker signs one act, sees the exact invoice before signing, and waits for nobody. It solves nothing for principle 10 that "creates" did not: the invoice is named from the taker's assent, so whatever answers it leads back to the taker. A taker can still pay unnamed only by skipping MOR, and then they do not take.

## What the taker sees before assenting

1. **The invoice before it exists.** The sub-act's name needs the assent's fingerprint, which exists only once the assent is signed. But everything else it computes (amount, payee, entry) comes from the Terms and the assent's content. So the taker's client can run the computing cMIP on the unsigned assent and show the exact invoice it will open. That is more than "assenting opens a sub-act": it is the sub-act, previewed. Under "creates", the taker saw their invoice only after someone made it (a median of 943 seconds in the round, A, COUNTED there).
2. **The header line, as DubWeb would show it**, word first (principle 2): "Assenting opens an invoice: 10 to Ana [fingerprint, checked], computed by cMIP X, into Money. X: checked / unchecked (not held here) / refused (why)." The line names the cMIP and its result, never a verdict of its own (principle 1); by his test, "what is needed in order to decide must have the human translation of the bytes".
3. **A chain of two cMIPs shows as two.** "Valid under Y, given what X answered": the client shows both, and the line is "unchecked" if it holds either one but not both. A silent pass on half a chain would be the round's error again.
4. **The price, said once.** The sub-act computes the amount from the Terms rather than copying it, so draft 26's "held once" holds literally, with no copy for a cMIP to match (DubLaw's a′ is not needed for this shape). The taker sees one price, from one place.
5. **Lightest by his measure, on the taker's side.** One act signed (the assent); signers to check: the Terms' and the payee's identity; nobody online to issue anything. Whether the payee's node must still be online on a request rail is DubPay's to say.

## Principle 10

6. **The taker is in the sub-act's name.** Its name is the fingerprint of the Terms, the assent and the cMIP, so a receipt answering it, and an invoice end closing it, lead to the taker's assent: the same tension B found under "creates" (C 7.3; Money draft 15's rule 12, "a payee adds none"). The payee's receipt names no payer, but anyone holding the acts can compute whose assent it answers. Not worse than "creates"; not better.
7. **So the header line should say it too:** before assenting, "your assent names you; the receipt that closes your payment will point to it; who sees it is whoever you and the payee share it with" (draft 15: private by default). That is principle 4 (where something of yours leaves) and principle 10 together.
8. **Paying unnamed** stays possible by his word ("skip MOR, straight to wathever payment rail"), but without assenting, so without taking. A fresh identity for one purchase hides the link to the taker's other names; whether it is allowed is Identity's stand-in.

## Open, beside the report

- Whether a sub-act's invoice is an invoice in his labels, and whether "sub-act" is a word of the MICS: the MOR lead's, with him.
- Who signs an invoice end for a sub-act, and request rails: DubPay's.
- Whether it removes K for open offers: DubLaw's.
- For DubWeb, if the idea is kept: the header line's exact words, tested on honest and dishonest Terms (principle 3) before any client shows it.
