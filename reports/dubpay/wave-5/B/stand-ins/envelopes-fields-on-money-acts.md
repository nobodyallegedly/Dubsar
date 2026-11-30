# stand-in: `refs` and `prev` on Money acts, waits for the MOR lead (M8)

> **Not to be used bare.** Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP"
>
> **A stand-in, not a rule.** Kept apart in its own file so it can be swapped when what it waits for lands; never folded into `split-draft-3.md`, which cites it. DubPay's session W5-B3, 30 November 2026: a proposal, DubPay's. CC BY 4.0. Built on Money draft 15 (d0f77ae1) and Agreements draft 26 (6b058a9a), drafts, not a frozen core.

**Waits for:** whether Envelopes' fields count as fields of a Money act. Money draft 15: "All acts are Envelopes acts", and its dependencies name Envelopes' "`objects` and `refs`; chains and forks (Envelopes rules 14 and 15)"; but also: "An act of Money that has a field these tables do not give, lacks a required field, or holds in a field another kind of value than its own, is not a Money act", and the invoice's table has no `refs` and no `prev`. Draft 26, 5.13.1, reads "the layer below's `prev` and `refs`" as knots. *TRACED.*

**What stands in its place.** A payout invoice names the split or splits it pays in `refs` (S12), and a payee's invoices, receipts and invoice ends name the one before in their signer's line in `prev` (S13's order of parts). The run records this file wherever it reads either on a Money act.

**What a verifier answers meanwhile:** if `refs` is a field the tables do not give, every payout invoice is "not a Money act", and no line can be paid under this cMIP; if `prev` is, the order of parts cannot be shown and two parts that cannot both stand are a fork (S13). *DubPay's lean:* Envelopes' fields are every act's, read beneath every layer, and Money's sentence is about Money's own fields.
