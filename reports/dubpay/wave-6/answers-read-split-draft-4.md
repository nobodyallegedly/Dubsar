# DubPay's answers to the stranger's read of the split cMIP, draft 4

*DubPay, in its own window (Fable 5.2), 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. The read: Dubsar PR 62, `claude/dubpay-w6-a-read` at 8da0718, `reports/dubpay/wave-5/B/read-draft-4.md`, of `split-draft-4.md` at 630632d. Its verdict, "No", is accepted: draft 4 is not final. Each finding is answered here once; the mends are the spec of draft 5 (`plan.md`, "The split, draft 5"). A proposal; nothing here is decided. The MOR lead's answers cited are in MOR main 7ae27b9c, `docs/lead/notes/2026-12-02-answers-dubsar-wave-5.md`, "to check", and not yet pinned.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly)

| Finding | Answer | The mend, in draft 5 |
|---|---|---|
| **R1** (blocking): the ground of a met line is the receipt, but only the invoice end settles (rule 15); an invoice end after a dissolution is not named in S19 | **Accepted.** The read is right that two verifiers differ | O2's ground is the invoice end that closes the last part, never the receipt. S19 names the invoice end among what is not read after the dissolution stands. A case: an invoice end shown after the dissolving acts |
| **R2** (blocking): an undivided receipt under `play_count` is owed and is no obligation | **Accepted**; the MOR lead answered F28 "as DubPay leans" | O1(b) loses "under `waterfall`": each valid receipt at the agreement's pointer that no valid split names is an obligation, in either division |
| **R3** (blocking): a line answered fork by two invoice ends has no answer | **Accepted** | O3: "a line answered fork (S13, S19)" is not met, with the reason. c43 gains its obligation question |
| **R4** (blocking): S3 and S12 answer unchecked where 5.1.2, as pinned, gives the fallback (every signer) | **Accepted that draft 4 is wrong; not mended as the read leans.** The MOR lead's answer to F24: an act of another layer is the agreement's only under a power; the fallback is for Statements; without a power the answer is **not valid**, "these Terms give no power for an act of this type" (riding in P19) | S3 and S12 answer **not valid** with that reason, on the pin that carries it. Until that pin, 5.1.2 as pinned stands and the read's mend is the right one: so draft 5 runs once P19 is pinned, and says which it read |
| **R5**: S12 drops two of 5.6.1(b)'s conditions; S3 checks neither 5.4.1, 5.8.2 nor 5.6.4 | **Accepted** | S12 names all of 5.6.1(b)'s conditions; S3 reads the pointer as S12 reads the invoice (complete, not dissolved, at the where). Cases for each |
| **R6**: an invoice end made for the agreement by another signer than the invoice's (rule 14) is never asked of K3 | **Accepted** | S14 asks K3 for the sort naming Money's invoice end; S19's sentence is narrowed to an end not made for the agreement |
| **R7**: S19 reads 5.5.3 onto a payee's own invoice and receipt, which count in no agreement's name | **Accepted**: uncarried | S19 reads only acts made within or for the agreement. A payee's own invoice after the dissolution is refused by S13 (nothing is left due), not by S19 |
| **R9**: a gathered invoice "MUST equal the payee's dues": whole, or what is left? | **Accepted** | "less the parts shown before it", with the read's case |
| **R10**: no Agreements act names a payout's receipt, so 5.5.3's "the later of" mostly stands nowhere | **Answered by the MOR lead** (F21, F25): a payment takes its place on the agreement's clock through the Statement that names the receipt in `settlement`, anchored | Draft 5 gives that Statement: a **payout record** (below). Without one a line is still met; where the dissolution stands is then **unchecked** of its order, as the MOR lead's answer has it |
| **R11**: two powers of one sort | **Accepted** | "any one of them" (§4.2), in S3 and S12 |
| O6's third word | **Accepted** | O6 says unchecked is §3.6's word for what is not held, never a third answer of K1's |
| §1: "line" used for a share and for a signer's chain; a play-count split's month; | **Accepted** | "share" for a split's line throughout part 3 on; the month a split states is said in part 4, not only in a stand-in |
| §4: two cases missing | **Accepted** | a later part overshooting while the line is still owed; an invoice end after a dissolution |

## The payout record (DubPay's, INFERRED; for draft 5)

A Statement of the split's kind, made for the agreement under the split's power, whose `settlement` names the receipt that an invoice end says settled a share's last part, and whose `relies_on` names the split. It states nothing new: it brings a payout onto the agreement's clock, as the split Statement brings the incoming payment. With it, O5 (lapse) can be made exact: a share with no payout record anchored before its lapse point lapses; a payout record anchored after it is not valid for that share. O5 is written in draft 5 **only if** the pin at run time carries the MOR lead's sentence; otherwise it stays out and F25 stays.

## For the MOR lead, through the lead

Nothing new: R4 and R10 are answered by its note of 16:16. One thing to confirm when the pass is written: that a Statement naming a payout's receipt in `settlement` is what its F21 answer means for a payment *out*, as for a payment in.
