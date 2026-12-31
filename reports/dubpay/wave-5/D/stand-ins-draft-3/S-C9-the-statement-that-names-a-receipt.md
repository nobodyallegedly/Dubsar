# S-C9. standing, new in draft 3: the kind of the Statement by which the service names a receipt; it waits for a kind's cMIP (Agreements, task 23)

*Stand-in of "Conversion by stated rate, draft 3" (`../conversion-draft-3.md`, C7, C8 and part 13, F16), DubPay, wave 1 I, 31 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** standing.

**Label:** stand-in: the kind of a Statement, made within an order, that names in `settlement` the receipt of a payment and says no more.

**What is lacking.** A receipt counts under an order only through a Statement that names it (Agreements, 5.10.1; C7). The payer has one to hand: its assent to the order, which fills its role and may name the receipt of its payment. The service has none. Its order is its assent, "and the signer signs no second assent" (Agreements, 5.2.1); a contest and a resolve say other things; and no fourth word exists: any other kind is a cMIP's, "a socket (task 23) whose cMIP the bytes require as a hash" (Agreements, §3). So the Statement that names the onward receipt, without which the service's obligation is never met, needs a kind that some cMIP defines. TRACED for the pieces, INFERRED for the gap.

**The nearest things written**, both on Agreements draft 26 and neither on the pin:

- DubLaw's leg report: "A side of a leg says, in a signed Statement within the Terms, what it received, and, for the doer, what it passed on, kept and still owes" (`reports/dublaw/wave-4/H/leg-report-draft-1.md`). It is this and more: an order has no legs, and "kept" is what this cMIP states in the rate and asks of no one.
- DubLaw's list of kinds that are still test names, a delivery and a release among them (`reports/dublaw/stand-ins.md`).

**What this cMIP would ask of the kind (INFERRED):** that a Statement of it may carry `settlement`, naming one receipt; that it need say nothing in `content`; and that who may make it not be narrowed to the parties, since the final payee, who is none, holds the best proof of the onward payment (case C106).

**How it is run here:** `["cmip-kind-payment-named-test", null]` in the Statement's `kind`, in every case where the service, or Ben, names a receipt. The checker reads the Statement's `terms` and `settlement`, and never its kind.

**On the swap:** the test name becomes the kind's act id. No rule changes, unless the kind says who may make it: then C7 names that too.
