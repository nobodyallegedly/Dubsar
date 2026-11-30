# stand-in: K3 on Money acts, waits for F3 (the MOR lead)

> **Not to be used bare.** Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP"
>
> **A stand-in, not a rule.** Kept apart in its own file so it can be swapped when what it waits for lands; never folded into `split-draft-3.md`, which cites it. DubPay's session W5-B3, 30 November 2026: a proposal, DubPay's. CC BY 4.0. Built on Money draft 15 (d0f77ae1) and Agreements draft 26 (6b058a9a), drafts, not a frozen core.

**Waits for:** the MOR lead's answer to F3. Money draft 15, rule 4: whether a Money act made for an agreement counts in its name "is Agreements' to answer, under the cMIP in that power's socket (Agreements, §5.6; task K3)". Agreements draft 26 gives a power only for "a Statement of a given kind" (§3.2), and K3 accepts "the act asked about (a Statement of that kind)" (§6). A payee pointer, an invoice, a receipt and an invoice end are no Statement and have no `kind`, so no power can be written for them, and K3 cannot be asked. 5.1.2's other route ("x signs by every one of its signers") names Statement fields in its test of one signing, and rule 4 names K3 only: it does not reach them either (the stranger's read, findings §4). *TRACED.*

**What stands in its place.** Where a case needs K3's answer on a Money act, the vectors give it, written `{ answer, "stand-in": "k3-on-money-acts.md" }` in `given.k3`, and the case lists this file in its `stand-in`. The checker records every read and fails a case whose list differs. Draft 2's checker read an absent K3 answer as **valid**; draft 3's reads it as not held: **unchecked**, never a yes (draft 26, §3.6).

**What Split, draft 3, reads of it:** S3 (the receipt landed at a pointer made for the agreement, "counted in its name by K3"); S12 (an invoice made for an agreement payee); the invoice end of such an invoice (Money rule 14, read in S14). Never S15: who paid is not read.

**What a verifier answers meanwhile** (the text, S3 and S12): K3's answer on a Money act cannot be had, so a verifier without this stand-in answers **unchecked**, naming the rule and K3, for every split dividing a receipt at an agreement's pointer, and for every payout to an agreement payee. This stand-in lets the vectors show what the rules do once K3 can be asked; it does not say K3 would answer valid.

**How many cases rest on it:** COUNTED by the checker, printed as "by file".
