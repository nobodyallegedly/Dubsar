# Stand-in: the receipt, the invoice, `answers`, `serves` and the amount form, waits for Money's acts in bytes

*DubLaw, wave 5, session C, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A stand-in, not part of either cMIP's text; swapped when what it waits for is written. Built on Agreements draft 26 (MOR `d631e713`) and Money draft 15 (MOR `50dc49b6`), drafts, not a frozen core.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly)

**Label:** stand-in: Money draft 15's acts, written in its field names as JSON. **The rules it waits for:** Money draft 15, "Open technical parameters", first line: "The keys of the three statements and of the payee pointer (the data each act carries): the encoding's"; and Money draft 15 becoming LATEST ("draft 14 stays LATEST until they take this one in"). Draft 26 still names Money draft 14 (§2) and its "settlement" (§3.1, 5.9.1). TRACED.

**What it stands for, and how the vectors write it.**

- **Receipt** (Money draft 15, "Receipt"): `rail`, `proof`, `amount`, `paid`, `answers`, or `text` where `answers` is absent. Its act id is what a buyer's contest holds in draft 26's `settlement` field (5.9.1). The Money act is a **receipt** everywhere; `settlement` is only draft 26's field name (DubPay's B6, `reports/dubpay/wave-6/seam-dublaw.md` at `d214099`).
- **Invoice** (Money draft 15, "Invoice"): `payee`, `amount`, `to`, `serves` (Terms, or an assent, by act id), `text`, `for` and `under`. Valid by rule 7 where signed by its `payee`, or made for an agreement under its Terms (rule 4): the vectors test the first, and read `for` with `under` as the second without asking Agreements whether it counts (Money rule 4 leaves that to Agreements).
- **`answers`, `serves`** (rule 13): "the receipt names the invoice, the invoice names the Terms or assent". BC-4 reads exactly that chain and nothing of the payer (rule 12). That the payment is **for** the assent is all it shows, never that the contest's signer paid (DubPay's B5).
- **The amount form** (Money draft 15, `amount = [ unit: hash, value: uint ]`): written `{"unit": <fingerprint>, "value": <integer, 0 or more>}`. A buyer's `asks` of `{amount}` holds one.
- **What the receipt shows moved** (BC-7's comparison): Money rule 9 says the rail Module's answer states it; here the receipt's `amount` field stands for that answer, as DubPay's `reports/dubpay/wave-5/D/stand-ins-draft-2/S-C6-rail-answer-in-vectors.md` does for its own vectors. Whether the receipt is valid (rules 5, 9, 11) is not asked by these kinds (friction F6 of the buyer's text).
- **To whom a refund is owed**: Money's (rule 16, the refund route of a receipt the payer brought in) and DubPay's cMIP's, never these kinds' (BC-4; DubPay's B5).

**DubPay's earlier stand-ins**, by section, where they still apply: `reports/dubpay/wave-4/A/stand-ins-money.md` S1, `stand-in: price in Money's amount form` (replaced here by draft 15's own form), and S4, `stand-in: settlement as a receipt or claim` (replaced here: under draft 15 it is a receipt).
