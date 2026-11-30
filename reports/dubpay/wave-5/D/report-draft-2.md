# DubPay W5-D2: the conversion cMIP, draft 2: report

*DubPay W5-D2, 30 November 2026; nothing decided. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Marks: TRACED, COUNTED, INFERRED. Used is not checked. Texts CC BY 4.0; checker MIT or Apache 2.0.*

## What changed, and why

`answers.md` answers the stranger's fifteen findings (a35f6b4): all accepted, two in part. Draft 1 is unchanged.

- **The break (1).** "Forwarded" is now **onward paid**, "who paid: not shown": draft 15's receipt keeps no payer, so draft 14's "paid by the previous hop's payee" cannot be read. New **C13**: two orders naming one onward invoice are answered **shown**, naming both.
- **The socket (2, 15).** This cMIP is K1's socket's own cMIP, not one in K1's parameters: answer 2 is untouched; no exception is used.
- **K1 (3).** Its question is answered (words for people, parameters for machines); K1 answering a Money check is stand-in S-C2 and friction F12.
- **4 to 14.** Missing acts: **unchecked**; **unknown** named; refund route shown as its signer named it; failures name the order; C12 client conformance; C4 covers another unit; part 9, pins, F9 fixed; F11 to F13 added.
- **The checker (8)** is strict; mutants were made local; C3 gained "fee on the price" (case C39); C12's rows each got a case.

Files: `conversion-draft-2.md`, `vectors-draft-2.json` (53 cases), `stand-ins-draft-2/`, `answers.md`, `check-draft-2.mjs`.

## The checker, and the flips

`node tools/dubpay/wave-5/conversion/check-draft-2.mjs` (COUNTED): **53 cases, 53 match; 44 mutants over 13 rules, none untold; every rule named**; exit 0. A case matches only where its named rule moves it and no other rule does. The one exception is a case that declares the other rule, with the text's table "Cases two rules decide together" giving the reason: C35 and C36 (C10 with C11), C43 (C10 with C3). It prints each case's deciding rule and mutants.

Flips, each on a scratch copy, run as `node tools/dubpay/wave-5/conversion/check-draft-2.mjs <copy.json> reports/dubpay/wave-5/D/conversion-draft-2.md` (COUNTED):

- **Answer:** C01's price 2,998 → 2,997: `MISMATCH C01`, exit 1.
- **Named rule:** C25's C5 → C6: `MISMATCH C25 NOT decided by C6`, "other rules that move it: C5", exit 1.
- **The stranger's third flip** (C25 → C11, C10 → C3), which passed on draft 1: both MISMATCH, exit 1.
- **C43's rules swapped** fails (its row names C10 first); **its row deleted** fails. Exit 1 each.

Draft 1's checker, rerun: C11 moved 22 cases, C3 24 (COUNTED). Used is not checked: text and code agree; that does not show conversion is right.

## What I did not accept

Nothing whole. In part:

- **3.** "Where words and parameters differ, the parameters decide" is in the text, with no case: no machine reads the words (Agreements §3.1). Valid / not valid of an order stays, labelled. Without it, an order asking more than its rate would read as paid on.
- **8.** The stranger's fix was to say that a case is decided when *a* mutant of its rule moves it. Draft 2 asks more: only that rule's mutants move it, or the text says why two rules do. C12's cases check a table against itself, and the text says so.

## Questions for the MOR lead, in one batch

Merged. None goes to Nobody, allegedly. His lines leave the use of the core to the lead: "ingrdients for cMIPs that is it"; "Whatever the verifier can do alone is always best" (MOR `docs/lead/principles.md` at 9ceb53b3).

1. **Task 7's socket; K1 answering a Money check** (draft 1's 1 and 4; the stranger's 3). *Lean:* Money's table names the body socket of the service's own Terms, as for the split (PR 513). Such a cMIP answers in Agreements' words, and §3.6 or Money says so.
2. **"Paid by the previous hop's payee"** (the stranger's 2; draft 1's 2): was it meant to go? *Lean:* if so, the companion says so; a conversion shows "onward paid", with one order per onward invoice; the order is the knot.
3. **Rule 16's payer** (the stranger's 1): how does a verifier know the payer brought a receipt in? *Lean:* "shown as its signer's", as C11.
4. **Field 13's "previous hop (2)"** (draft 1's 3). *Lean:* drop it.
5. **v38's route steps** (draft 1's 5). *Lean:* rewrite them on orders; retire the buyer and the batch.

*For the Dubsar Suite lead:* draft 2 no longer rests on exception (b), so the stranger's question about it falls away for this cMIP.

## Not done

No app; no change to the core, draft 1 or the stranger's files; nothing signed, posted or paid. Draft 2 is not final until a stranger reads it.
