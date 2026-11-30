# DubPay W5-D: the conversion cMIP, draft 1: report

*DubPay W5-D, 30 November 2026; nothing decided. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP". Marks: TRACED, COUNTED, INFERRED. Used is not checked. Text and report CC BY 4.0; checker MIT or Apache 2.0.*

## What I wrote

- `conversion-cmip.md`: "Conversion by stated rate, draft 1", task 7 of Money draft 15, in the thirteen parts of `docs/dubs/cmip-form.md`. A service signs a **rate statement** (Terms carrying this cMIP: from, to, rate as a fraction, fee, range). For each conversion it signs an **order** (Terms naming the rate and the onward invoice, its `amount` the price) and its own **invoice** serving the order. The payer's payment answers that invoice; the service's onward payment answers the onward invoice. Each hop is one invoice and one receipt answering it; the order is the knot between them. Rules C1 to C12; the price rounds up twice, with two worked examples; the inheritance from draft 14 rules 24 to 28 and fields 6, 7 and claim 10, row by row; what the payer proves from bytes against what is the service's word; disclosure against rule 12.
- `vectors.json`: 38 cases (COUNTED).
- `stand-ins/S-C1` to `S-C8`: declaration form; task 7's socket; the payer's spot; parameter keys; no clock; rail answer by hand; rule 5 by hand; the forward in the order.
- `tools/dubpay/wave-5/conversion/check.mjs`: the checker, no dependency, modelled on routing's `check-draft-2.mjs`.

## What I read, at which commits

- Dubsar main at e8e97ad: `PINS.md`, `CLAUDE.md`, `docs/dubs/common.md`, `cmip-form.md`, `dubpay.md`, `README.md`; the routing cMIP draft 2 and its checker; DubPay's plan, draft PR 18, `reports/dubpay/plans/money-15-cmips.md` (row "Conversion").
- MOR at d0f77ae1: `MIR-money-draft-15.md` (SHA-256 `1994a93f…`, matches `PINS.md`, COUNTED by `sha256sum`), its companion (sections 1, 2, 3 in part) and `report.md`.
- MOR at 6b058a9a: Agreements draft 26 (SHA-256 `58ad8a2f…`, matches, COUNTED): §0, §3.1, §3.6, §4.2, §4.3, §5.6, §5.9, §6.
- MOR main at b2f917e2: `spec/MIR-money-draft-14.md`, rules 24 to 28 whole, the receipt and claim formats, Tasks, Reasoning, freeze scenarios "Routes across rails"; `docs/lead/principles.md`; `docs/lead/what-stands-now.md`.
- MOR pull request 433 at 96bd525e: the header, draft 1 (M1, M2, A6, C5, D1, D3, D4, "No line").
- MOR branch `claude/freeze-suite-v38-rewrite-n7xipv` at c894ab4c: `spec/03-MOR-freeze-test-suite-v38.md`, every line naming routes, hops, forwards or conversion.

## The vectors, the mutants and the checker's result

Command, from the repository's root:

```
node tools/dubpay/wave-5/conversion/check.mjs
```

Result (COUNTED): **38 cases: 38 match, 0 mismatch; 35 mutants over 12 rules; every mutant changes at least one case's answer**; exit 0. A match is the expected answer *and* a mutant of the case's named rule changing it. Every rule decides at least two cases (table in the text, part 11). The expected answers were written by hand before the first run; all 38 agreed on it, which proves nothing more.

Flips, done myself on copies in the scratchpad (COUNTED):

- **An answer:** C01's price changed from 2,998 to 2,997 sat: `MISMATCH C01`, expected 2,997, got 2,998; exit 1.
- **A named rule:** C24's rule changed from C7 to C8: `MISMATCH C24 [named C8: DID NOT decide it]` (the rules that decided it: C3, C7); exit 1.

The checker's first lines say it checks the text against its vectors and verifies nothing of the core. It trusts every act listed, and takes the rail Module's answer and Money rule 5's result from the case (S-C6, S-C7). Used is not checked: 38 matches show that the text and the code agree, not that the conversion is right.

## The freeze-suite steps (v38) touching routes or conversion

Verdicts INFERRED by reading; the cases cited are COUNTED. v38 is written on draft 14.

| Step | Result |
| --- | --- |
| Core: route across rails, a failed hop named | pass (C34 to C36) |
| Core: a silent next payee, the paying hop's claim naming the previous receipt | pass in shape (the service's own receipt, C34); "naming the previous receipt" does not fit |
| Core: claims of one payment once; a batch carrying forwards in parts | fail as written (C14) |
| Core: receipt and claim naming different previous receipts | does not fit |
| Core: the claim disclosed to the final creditor | fail as written, by design (C37) |
| Core: field 13's "previous hop" | does not fit (F3) |
| Core: discharge by one or several routes | does not fit draft 15 |
| 2.4: the route as one chain; delivery proven by the conversion cMIP's checker | pass for the route (C34) |
| 2.4b: the service fails to forward, the hop named | pass (C18); "open obligation" is the agreement's |
| 2.4g: the service's own receipt; a forward paid 4,900 then 100 | half: pass, then fail as written (C14) |
| 2.4l: the buyer through a route; refund hop by hop | does not fit |
| Scenario 2, passes if: route and failure legible | pass |
| 3.7n: one cMIP named for conversion and splitting | does not fit until task 7 has a socket |

## The friction

Ten items in the text's part 13 (F1 to F10). The heaviest:

1. **Task 7 has no socket** in draft 15: nothing names the conversion cMIP. I used the service's Terms (K1's body socket), under the payment-side exception, labelled (S-C2).
2. **The forward has no field.** The companion sends draft 14's receipt fields 6 and 7 and claim field 10 to "the conversion cMIP", but a cMIP cannot add a Money field. The only way above Money is the invoice's `serves`, which takes "Terms, or an assent". So the order is Terms, and names the onward invoice (S-C8).
3. **Field 13 still lists "previous hop (2)"**, which no rule of draft 15 reads.
4. **Answer words:** checks under a Terms socket answer valid / not valid (Agreements §3.6); Money has no "not valid".
5. **No clock:** "not forwarded" is always "as shown"; draft 14's deadline waits for the custody cMIP (S-C5).
6. **The onward invoice can name the payer to the service** (`to`, `serves`): a client warning, not a rule change.

What I chose without a rule to rest on (INFERRED, each in the text): the price is exact, neither more nor less (C5); both roundings go up, against the payer, by less than one smallest part each, so the forward is never short (C3); "forwarded" means one receipt meeting the onward invoice, whoever brought it in, not "settled", which needs the payee's invoice end (C8, F4); disclosure goes to the payer, not to the final payee (C12).

## The stand-ins

S-C1 declaration form (Development); S-C2 task 7's socket (Money); S-C3 the payer's spot (a K5 cMIP, DubLaw); S-C4 parameter keys (the encoding); S-C5 no clock (custody cMIP or a clock); S-C6 rail answer by hand (payment cMIP); S-C7 Money rule 5 by hand (routing cMIP); S-C8 the forward in the order (MOR lead). Each in its own file, none folded into the text.

## Questions for the MOR lead, in one batch

None goes to Nobody, allegedly: each is a question of the text's form, which his lines leave to the lead ("ingrdients for cMIPs that is it"; "Whatever the verifier can do alone is always best").

1. **Task 7's socket.** Where is the conversion cMIP named: a field of the service's invoice, a declaration in the service's slot, or the service's Terms as here? *Lean:* the Terms, said so in Money's task table.
2. **The knot for routes.** Is an order, as Terms signed by the service alone, naming the onward invoice in `relies_on` and its parameters, the knot the companion means by "each hop an invoice and a receipt answering it"? Or does Money want `serves` to name something else? *Lean:* yes, as written; the companion's 2.3 rows to say "the order's Terms".
3. **Field 13's "previous hop (2)".** Keep, for a payment cMIP's commitment that no Money rule reads, or drop? *Lean:* drop from the rail Module's definition.
4. **Answer words in a Money cMIP** whose checks run under a Terms socket: Agreements' valid / not valid, as here? *Lean:* yes, and Money to say so.
5. **v38's route steps** (Core's batch and parts, 2.4g's 4,900 then 100, 2.4l's buyer through a route): retire them in the next suite, or rewrite them on orders? *Lean:* rewrite on orders; retire the buyer and the batch.

## Not done

No app, no code but the checker, no change to any core text. Nothing signed, posted or paid; test names and signet or test units only; no address, port or key. The stranger's read, which `common.md`'s "Final" asks before this is called final, is not done here.
