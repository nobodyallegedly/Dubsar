# Where DubPay uses `under` (for its next report)

*DubPay, 1 December 2026, under the Dubsar Suite lead's note of 10:01. MOR's ledger, PR 536, "Only agreements are acted for; one field, `for`": `under` goes from the next drafts, and a mandate is an agreement of its own. Nothing is rewritten now. The counts come from `git grep` over DubPay's files (COUNTED, command below); each needs a reread, not a word swap.*

| Where | Files | Uses | What changes when `under` goes (DubPay's reading, INFERRED) |
|---|---|---|---|
| **Split cMIP** (on main) | wave-5/B: split drafts 1 to 3 (7 each); vectors drafts 1 to 3 (83, 84, 103 as a JSON key); stand-ins for-and-under.md, encoding-keys.md, receipt-anchoring.md | most | every payout invoice made for an agreement carries `for` alone; the power that lets Svc act is read from the agreement's own Terms by K3, not named in the act; F3 (K3 asked of a Money act) stays; stand-in for-and-under.md becomes `for` only |
| **Routing cMIP** (on main) | wave-5/A: vectors and vectors-draft-2 (1 each); stand-in S-R6-agreement-payee.md (2) | 3 | an agreement's pointer, made `for` it; one case and the stand-in reread |
| **Custody cMIP** (draft 2) | wave-5/C: vectors and vectors-draft-2 (1 each) | 2 | one case reread |
| **Open-offer report** (drafts 1 and 2, and I2, I2b) | report.md and report-draft-2.md (20 each); I2 candidates.md, costs.md, new-fields.md; I2b ingredients.md, shapes.md, report.md | about 55 | "creates" (rule 4's invoice for an agreement) reads `for` only; K's question (does the act count in the agreement's name) is unchanged; draft 2 stays as sent, with a note |
| **Sub-act Money cases** (P1, PR 41) | section.md, cases.md | a few | the computed invoice's absent `for`/`under` reads as absent `for` |

**The command:** `git grep -c` for `` `under` `` and `"under"` over `reports/dubpay` and `tools/dubpay`, on main and on DubPay's open branches, 1 December, 10:05.
