# stand-in: `for`, for draft 4, waits for the MICS's common fields

> **Not to be used bare.** Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP"
>
> **A stand-in, not a rule.** Kept apart in its own file so it can be swapped when what it waits for lands; never folded into `split-draft-4.md`, which cites it. DubPay's session W6-A, 2 December 2026: a proposal, DubPay's. CC BY 4.0. Built on Money draft 15, third pass (31cdcbf0) and Agreements draft 26 (bbcdb0a0), drafts, not a frozen core.

**Waits for:** the MICS's fields common to every layer. Money draft 15, third pass, "Open technical parameters": "`for` and `text`: written here as Money's fields until the MICS gives them as fields common to every layer; their form then the MICS's". Draft 1's file (`stand-ins/for-and-under.md`) stays as it is for drafts 1 to 3; this one replaces it for draft 4, since `under` is no longer given (draft 26, §1: "an act made for an agreement carries `for` alone, and the power is read from that agreement's own Terms"; Money rule 4: "it then carries `for`, the agreement's root, and nothing more of the agreement").

**What stands in its place.** In the vectors, an invoice, a receipt, an invoice end or a payee pointer made for an agreement carries `for` (the agreement's root), as Money's rule 4 writes it; a split, and a release made for a holder that is an agreement, carry it as draft 26's Statement does (§4.3). No act carries `under`, and the checker fails the run where one does. `for` never names a person (§4.3; the companion's 8.43).

**What Split, draft 4, reads of it:** S2 (the split, for the receiving agreement), S3 (its pointer), S12 (a payee that is an agreement), S15 (a receipt the service brings in for the agreement), O4 (a release made for a holder that is an agreement). In every case whether the act counts in the agreement's name is Agreements' (§5.6, K3), under a power of that agreement's own Terms (`stand-ins/power-for-money-acts.md` for a Money act's type), read from `given.k3`, never computed.
