# stand-in: the split's task, waits for the MOR lead

**answered: K1 (the MOR lead, 30 November)**

*Marked in DubPay's session W5-B2, 30 November 2026; nothing below is deleted. The MOR lead's answer (MOR PR 513, `docs/lead/notes/2026-11-30-answers-mo1.md`, on MOR main at 36fb8c6), quoted: "**Split:** no new task. Draft 26 holds the split in the words (5.9.2: "Anything more (a split, a price per unit, payouts) is in the words and the cMIPs"), so the split cMIP plugs into K1, the words' task; Money keeps only the knot (rule 13). K8 is not reused." Split, draft 2 (`split-draft-2.md`) reads the plan from K1's socket, the Terms' `body`; `split_socket` below is draft 1's alone. What follows is kept as it stood.*

> **Not to be used bare.** Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP"
>
> **A stand-in, not a rule.** Kept apart in its own file so it can be swapped when what it waits for lands; never folded into `split-draft-1.md`, which cites it. DubPay's session W5-B, 30 November 2026: a proposal, DubPay's. CC BY 4.0. Built on Money draft 15 (d0f77ae1) and Agreements draft 26 (6b058a9a), drafts, not a frozen core.

**Waits for:** the MOR lead's answer to which task the split plugs into. Money draft 15's task table has tasks 6, 7 and 16 ("Tasks handed to cMIPs"); draft 26's has K1 to K5, K7 and K9 (§6). Neither has the split. The answer changes the core's task table, so it is not DubPay's.

**Until then, the task is named "pending, MOR lead". No number is invented.**

**What stands in its place, in the vectors:** the receiving agreement's Terms carry a field `split_socket`, holding this cMIP (`cmip-split-d1`, a test label) and its parameters. Draft 26 gives Terms no such field, so Terms carrying it are "not an Agreements act" as draft 26 stands (§4; finding F2 of the text). It is a placeholder for where the plan would sit, nothing more.

**DubPay's lean, labelled as the lean** (DubPay's plan, Dubsar PR 18, question 2): an Agreements K-task, since the split divides what an agreement received; Money keeps only the knot (Money draft 15, rule 13). Its socket a field of the receiving agreement's Terms; its one question: *"How is what this agreement received divided among those it owes, and does a split made for it match the plan?"*

**The other placement an honest reader would choose:** the plan in the parameters of a K3 power whose sort is the split's K7 kind. It needs no new field, but K3's question is "was it made by those who may", and K3 "never answers about the Terms themselves" (§6).

**On the swap.** When the MOR lead answers, `split_socket` becomes the field or socket named; S1 and §3 of the text change; the division (S5 to S10) and the payouts (S12 to S17) do not.
