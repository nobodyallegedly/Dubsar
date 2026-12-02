# Principle 10 against Money draft 15

*DubWeb, 30 November 2026. A reread, as the Dubsar Suite lead asked (13:45): principle 10 against the receipt's rules (who brings it in; the refund route) and the header's Money lines. Read: MOR PR 509, `docs/money-redraft/MIR-money-draft-15.md` at d0f77ae1, SHA-256 `1994a93f66961900f325705f6364aa5c5e2b25b1207d7a6e85b6948e811c4452`, and its `report.md` ("For the Dubsar Suite", "For the header"). A draft under review, not LATEST; nothing here is built on it. DubWeb's reading, to check.*

Principle 10 (`docs/dubs/dubweb.md`): "Open books are checked by a stranger and never name a giver ("The person who paid is never shown", 537b6390…). Where a payment hash may appear is one seam act of the three Dubs, after the Money review."

## In plain words

Principle 10 holds against draft 15, and nothing in DubWeb's file changes. Draft 15 writes the receipt the way DubWeb asked: it carries what proves the money arrived and nothing more of the payer, and only the payer can link the payer's identity. Three costs remain that the core cannot remove; an app must say each one to the payer before paying, not after.

## What holds

- **Rule 12:** a receipt carries the rail's proof "and nothing more of the payer"; a link to the payer's identity is the payer's own act; a payee adds none.
- **Rule 11:** a receipt is signed by whoever brings it in, the payee or the payer; a payee's receipt names the payee, not the payer.
- **Privacy by default:** invoices, receipts and invoice ends are private by default (§ data, Envelopes rules 9 and 11); public views of a receiver's receipts SHOULD aggregate (line on a receiver's identity). Open books built on aggregates name no giver.
- **Routing (rule 3, task 16):** the payer's client works out where to pay from the payee's bytes alone; nothing of the payer goes in.
- **The header's Money lines** (report, "For the header"): M1 reads the payee's fields only; draft 15 has no field for the payer. Nothing for a header line to show of a giver.
- **An unnamed giving** (his words, 29 November: "skip MOR, straight to wathever payment rail. Only use MOr to fetch the info for the payment"): still open. A payee that brings in a receipt of it names only itself.

## Three costs, for the app to say before paying

1. **A third party's receipt.** Rule 12's stated cost: "anyone holding a push rail's public proof can bring it in as a receipt". It names nobody, but where the rail's proof identifies the payer (an on-chain transaction's inputs), anyone can tie those inputs to the payee inside MOR, without the payer or the payee doing anything. The payer cannot prevent it after paying; the app can only say it before.
2. **The refund route.** Rule 16 counts a refund route only in a receipt the payer brings in, signed by the payer, and the route is a rail destination of the payer's. A giver who stays unnamed has no refund route that counts. To be refundable is to be named, to the receipt's readers. The app says so before paying, where a refund may matter.
3. **Where the rail's proof needs the payer** (rule 12: "the rail's stated cost, said in its Module's specification"). Each rail Module's specification will say it; DubWeb reads each one against principle 10 after the move (the lead's settlement, 30 November), and the app shows that cost by rail.

All three go to principle 4's split: DubPay says when the app stops before paying, DubWeb how. None needs a change to principle 10's words.

## The payment hash seam

Principle 10's last sentence waits for "the Money review". Draft 15 makes the payment hash the rail's answer to which payment a proof shows (rule 11, "one payment, one count"). Where it may appear in an open book is the three Dubs' seam act, proposed once draft 15 is LATEST, not before.

## For the header study

M2, the refund route, now reads only a payer's receipt. DubWeb's reading: a client showing M2 shows it as the payer's own disclosure, never as something the payee said. Draft 15 has no "pipeline's side" refund field, as its report says.
