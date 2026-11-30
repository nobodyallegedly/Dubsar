# DubPay W5-B: the split cMIP, draft 1: report

*DubPay's session W5-B, 30 November 2026, for DubPay. A record of work and a proposal, DubPay's; nothing here is decided. CC BY 4.0. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Marks: TRACED, COUNTED, INFERRED. Used is not checked.*

## What I wrote, file by file

- `split-draft-1.md`: the cMIP in DubLaw's thirteen parts, plus §14 on what wave four gave. 19 rules: the split and what came in (S1 to S4), the division (S5 to S11), the payouts (S12 to S17), endings held and what is beneath (S18, S19). Its task is "pending, MOR lead".
- `vectors.json`: 81 cases in 7 fixtures (a film, receiver-borne fees, small lines and gathering, a collective of three, the vow marketplace, a payee that is an agreement, a play-count month), plus the 40 suite steps with their verdicts.
- `stand-ins/`: six files, each labelled with what it waits for: `task.md` (the MOR lead), `declaration-form.md` (Development), `use-record.md` (Development), `encoding-keys.md` (the encoding), `for-and-under.md` (the MICS's common fields), `stake-as-given.md` (DubLaw's stake and transfer, held).
- `tools/dubpay/wave-5/split/check.mjs`: the checker, MIT or Apache 2.0, no dependency. Its first lines say it checks the text against its vectors and is no verifier of the core.

## What I read, at which commits

- Dubsar main at 82d2a9c: `PINS.md`, `CLAUDE.md`, `README.md`, `docs/decisions.md`, `docs/dubs/common.md`, `docs/dubs/dubpay.md`. Dubsar PR 18 at 89da87a (the plan); Dubsar PR 1 at 4109c1a (report §12, `seam-vow-marketplace.md`).
- MOR, Money draft 15 at d0f77ae (PR 509): the MIR, its companion (§2, scenario 3.6) and report. SHA-256 of the MIR `1994a93f…4452`, **matches** `PINS.md` (TRACED, by `sha256sum`).
- MOR, Agreements draft 26 at 6b058a9 (PR 292): §3.2, §3.6, §4, 5.1.2, 5.6, 5.8.6, 5.9, 5.13, §6. SHA-256 `58ad8a2f…eff3`, **matches**.
- MOR, the header, draft 1 at 96bd525 (PR 433).
- MOR main at 7eb7bfa (30 November): `spec/MIR-money-draft-14.md` (rules 12, 21; receipt field 8; "Batch"), `docs/lead/principles.md`, `docs/lead/what-stands-now.md`.
- MOR, suite v38, `claude/freeze-suite-v38-rewrite-n7xipv` at c894ab4.
- MOR, W4-B at 9b07366 (PR 469), W4-D at f2286ac (PR 466), W4-E at 27954b6 (PR 468).

## What of W4-B, D and E I reused, and what draft 15 changed

Detailed in the text, §14. In short:
- **W4-B, waterfall:** the order, the integer rule, the unfilled role, the owners' largest remainder, the sum, the match and one split per payment are kept (S4 to S11). One numbering (W8) is dropped: a payout names its split by act id. A payout is no longer a receipt naming the split in `fulfils`: it is the payee's own invoice, naming the split in Envelopes' `refs` (S12). The plan leaves K1's parameters (draft 15's rule 6 ends that exception).
- **W4-B, play-count:** P1 and P3 to P7 kept (S9). "No clock" is now the grammar's **invalid** (5.8.6), the plan being in a socket. The user-centric listener is the incoming invoice's `to`, since a receipt carries "nothing more of the payer" (rule 12).
- **W4-D:** the band's receiver is no longer a member named in its words: under rule 4 the band holds its own pointer and invoices made for it (S12). What happens after it ends stays held (S18).
- **W4-E:** the spot's answer is read, never decided, and each cut is its own result (S7, S14). Draft 14's obligation and rule 17's flow-or-vault test are gone.

## The vectors and the checker

**81 cases, 81 match, 0 mismatch; 30 cases that must fail; all 19 rules named by a case; all 10 answer words given** (valid, not valid, invalid, unchecked, shown, not shown, fork, settled, not settled, as shown). COUNTED:

```
node tools/dubpay/wave-5/split/check.mjs
```

**The flip.** I set c62's expected tie-break the other way (m2 240, m3 241): the checker printed `MISMATCH c62` and exited 1. I set c25's answer to `not settled`: `MISMATCH c25`, 80 of 81, exit 1. Unflipped: exit 0. COUNTED.

**Two remainders to work by hand:** c02 (R 1,001, distributor 150,000, owners 600,000/400,000: 150, 511, 340) and c62 (R 902, fee 100, owners 400,000/300,000/300,000: 321, 241, 240, the tie broken by the stake's order). Both are worked in S6 and S8. Also c04 (two referrers share 51) and c72 (play-count, 34, 33, 33).

A match only says that the text and its vectors agree. It does not say the cMIP works. Money's and Agreements' own answers are given in each case, never computed.

## Suite steps

v38 has 40 steps that name a split: 37 the waterfall split, 3 the play-count split (COUNTED by a line search, the stand-ins list left out). **Pass 11, pass in part 19, does not fit 4, open 6, fail 0** (COUNTED by the checker from `suite_steps`). Each step's verdict and its reason are in `vectors.json`; the table is in the text, §12. Does not fit: 1.9g (field 9), 2.4e (a rail Module's role share), 2.4l (routes, task 7's), 3.9u (backup services). Open, held: 1.4, 3.6, 3.9o, 3.9ad, 7.7d, 9.1 (stake and transfer, endings).

## The friction

Twelve items, in the text §13, each with its rule and DubPay's lean, INFERRED unless marked. The three that matter most:
- **F3, K3 cannot be asked of a Money act** (TRACED). Draft 15's rule 4 sends "whether such an act counts in the agreement's name" to Agreements' K3. But draft 26's power is for "a Statement of a given kind" (§3.2), and K3 accepts "the act asked about (a Statement of that kind)" (§6). An invoice, a receipt, an invoice end or a pointer is not a Statement. This is a finding for the MOR lead, sent through the Dubsar Suite lead. The core is not changed here.
- **F1 and F2, no task and no field:** the split has no task in either table. Terms that carry a socket draft 26 does not give are "not an Agreements act".
- **F4, the knot out:** `serves` takes only Terms or an assent, so a payout invoice names its split in `refs`. The header never shows `refs` (F9).

Others: F5, the overshoot is divided; F6, user-centric reads `to`; F7, a rail fee borne must be stated before the invoice; F8, two invoice ends make a fork; F9, the header's matching shows a payout as "not matching" the price; F10, gathering is a sum, but this cMIP's own, not Money's; F11, "invalid" from a cMIP; F12, endings held.

## Stand-ins

Six, each in its own file and cited by name in the text (§10). None of them is folded into the text.

## Questions for the MOR lead (one batch, each with DubPay's lean)

1. **The split's task.** *Lean:* an Agreements K-task. Money keeps the knot (rule 13).
2. **Where the plan sits** (F2): a socket of its own in the receiving agreement's Terms, or a K3 power's parameters for a K7 split kind? *Lean:* a socket of its own.
3. **K3 asked of a Money act** (F3, a finding): how does a power cover an invoice, a receipt, an invoice end or a pointer made for an agreement? *Lean:* give powers a sort for acts of other layers, written with the MICS's common `for` and `under`.
4. **The knot out** (F4): does Envelopes' `refs` suffice for a payout to name its split, and should C5 show it? *Lean:* yes to both.
5. **The overshoot** (F5): does a split divide what moved, or only the incoming invoice's amount? *Lean:* what moved.
6. **Two invoice ends** (F8; draft 15's question 3): S19 follows the scribe's lean, a fork. *Lean:* as the scribe.

**For Nobody, allegedly: none.** His principles answer what is above: "Are you creating rules for exceptions that are covered by logic?" (5, 6); "ingrdients for cMIPs that is it" and "In agreements, everything is a cMIP. Never to be used bare" (1, 2); "simple rulebook becomes complicated if cMIP ends up in it" (3, 4: the core gives the sockets, the cMIP does the rest). No question fails every line.

## Before calling it final

`docs/dubs/common.md`, "Final": a session that has not seen this reasoning must read the text against its vectors and the acts before it is called final.
