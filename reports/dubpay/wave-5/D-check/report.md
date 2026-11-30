# DubPay W5-D-check: a stranger's read of the conversion cMIP: report

*DubPay session W5-D-check, 30 November 2026; a record of work, nothing decided. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Marks: TRACED, COUNTED, INFERRED. Used is not checked. Licence: CC BY 4.0.*

## What I read, at which commits

- **The text:** Dubsar 4dc6f97: `conversion-cmip.md`, `vectors.json`, `stand-ins/` (8 files), the checker. I read `report.md` only after writing `findings.md`.
- **MOR:** Money draft 15 and its companion at d0f77ae1; Agreements draft 26 at 6b058a9a. Both SHA-256s equal `PINS.md` (COUNTED, `sha256sum`). Also: the header draft 1 at 96bd525e; Money draft 14 (the same bytes at b2f917e, 13f924bb and 16e8a6b); `docs/lead/principles.md` and `what-stands-now.md` at 16e8a6b (latest main); `docs/lead/notes/inbound/2026-11-29/dubpay-report.md` at 16e8a6b, sections 9 and 10, for answer 2 and exception (b).
- **Dubsar main** at b9a7f6f: `common.md`, `cmip-form.md`, `dubpay.md`; DubPay's plan, PR 18 at 89da87a.

## The checker, and my flips

Fresh copy (`git archive 4dc6f97`), Node 22: **38 cases, 38 match; 35 mutants, none untold; exit 0** (COUNTED). Each flip ran on a copy, with its path passed as the argument (COUNTED):

- **An answer:** C01's price 2,998 → 2,997: `MISMATCH C01`, exit 1.
- **A named rule:** C25's rule C5 → C6: `MISMATCH C25 [named C6: DID NOT decide it]`, exit 1.
- **A third, to test the test:** C25 → C11 and C10 → C3, rules that also move those answers: **38 match, exit 0**. The checker accepts any rule a mutant of which moves the answer. C11 moves 22 cases and C3 24 (finding 8).

Text and code agree; that does not show conversion is right.

## My findings: 15 (COUNTED from `findings.md`)

- **Breaks, 1:** two orders naming one onward invoice are both "forwarded" on one receipt. An invoice paid by anyone counts too. This drops draft 14 rule 24's "paid by the previous hop's payee", which the text says it carries (finding 1).
- **Misleads, 9:** the socket's label (2); K1's own question unanswered (3); an act not held becomes a "no" (4); "unknown" not named (5); "not the service" read as "the payer" (6); failures do not name the order (7); the checker's "decides", and C01 and C09 passing under a fee-on-price reading (8); C12 is a client duty (9); part 13 misses three frictions (14).
- **Wording, 5:** findings 10, 11, 12, 13, 15.

By hand, both roundings: C01, C34's two hops, C02, C07, C09, C25 and C28 agree with the text.

## Where I differ from the session's report

1. **The socket.** The session places the cMIP "under the payment-side exception". Exception (b) covers cMIPs *in K1's parameters*. This one *is* K1's socket's cMIP, and DubPay's own plan says the exception has ended. Rule 6 ends it for the payment cMIP and says nothing of task 7 (finding 2).
2. **"Forwarded, whoever brought it in."** The session lists this as a choice made without a rule. I read it as a break against draft 14 rule 24 (finding 1).
3. **Its named-rule flip** (C24 → C8) fails. A rename to another deciding rule passes (finding 8).
4. **Suite step 2.4b.** Part 12 says C18 "names the hop, service and order"; C18 names no order (finding 7).

On F1 to F8 and F10 I agree: each is real at the place named.

## Questions for the MOR lead, in one batch

None goes to Nobody, allegedly. Each is about how a cMIP uses the core, which his lines leave to the lead: "ingrdients for cMIPs that is it"; "Whatever the verifier can do alone is always best".

1. **Rule 16's payer.** Draft 15 keeps no payer in a receipt (rule 12). How does a verifier know that "the payer brings in" a receipt naming a refund route? *Lean:* rule 16 says how, or says "its signer, as shown".
2. **"Paid by the previous hop's payee".** Draft 14 rule 24 had it; the companion (2.1) keeps only "each hop an invoice and a receipt answering it". Was it meant to go? *Lean:* if so, say so; a forward is then shown only as "the onward invoice was paid".
3. **K1 asked a Money question.** May a Money task's cMIP answer valid / not valid in K1's own socket, when §3.6 lists K1's only check as a filling's? *Lean:* only as task 7's stand-in, until Money gives task 7 a socket.

**For the Dubsar Suite lead:** DubPay's plan (PR 18) says exception (b) has ended; S-C2 still cites it. Which stands?

## Not done

Nothing changed in the text, vectors, checker or core; nothing signed, posted or paid.
