# I1b: the round's payouts, by the payer's role

*DubPay, I1b, 30 November 2026. Author: Nobody, allegedly. Only quotes are his. His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Above this investigation: "Keep in mind. We’re doing this exploration to see if the core is missing something to make it elegant".*

COUNTED (by `payer-roles.mjs`), TRACED (to columns), INFERRED. **Used is not checked.**

## Read, at which commits

- **Dubsar:** main `e8e97ad`; I1 `57e48f3`; DubWeb's read, PR 28, `e97e9ad`, whole; DubWeb A's counts `954d941`.
- **MOR:** draft 26 `6b058a9a` (`authors`; no `receiver`: key 10 is encoding 3's open item 19); Money draft 15 `d0f77ae1`, SHA-256 `1994a93f…` as pinned ("request rail", "push rail").
- **Round, read only:** `_research/feeds/`, `windows/*/acts/`, the kit.

## I1 rerun: the same

Twice, in a clean copy of `57e48f3`, `list.json`, `list.csv` and `counts.json` came out byte-identical (COUNTED).

## The role rules

Tied Terms are the invoice's `terms`, or the candidates' union for "one of N". Roles come from encoding 2's keys 2, 3 and 10: `receiver`, `author`, `other party` (signer parties), `taker` (named in no tied Terms act), `unknown` (none held). Where two fit, receiver wins, then author. **Payout:** done and tied, the payer receiver or author, paying another identity. Two runs give the same bytes; 17,168 acts, as I1.

## Counts, payouts apart (COUNTED)

```bash
git fetch origin claude/dubpay-oo-i1-patterns claude/dubweb-oi-A-count
```

```bash
node reports/dubpay/investigations/open-offer-invoices/I1b/payer-roles.mjs
```

**Payments.** 438 orders; 395 done on Lightning; 197 tied. Payers: taker 136, receiver 52, other party 6, author 3. **Payouts: 55.**

| A's pattern | Payments | Tied | Payouts | Taker | Other party |
|---|---|---|---|---|---|
| manual | 197 | 131 | 20 | 107 | 4 |
| batch | 7 | 4 | 0 | 4 | 0 |
| answerer | 1 | 0 | 0 | 0 | 0 |
| other | 152 | 27 | 24 | 1 | 2 |
| several | 38 | 35 | 11 | 24 | 0 |
| no invoice | 43 | 0 | 0 | 0 | 0 |

**Invoices, by I1's rule.** Paid manual: 14 of 200 by a matched payout, 6 more candidates. Paid "ahead": 29 of 45 candidates. Unseen: 1, plus 2 candidates. Batch, rent, one for anyone: none.

**Failures.**
- **DubWeb A's "paid a payee other than the receiver": 42 of 42 are payouts**, the 15 tied by field or memo (manual `…bb68`, `…d73a`, `…b9c8`, `…3cea`; other 11, ids in `counts.json`) and the 27 by words only.
- **Its "paid twice":** 4 of 4 are payouts (`…29f6`, `…8bc6`, `…d3ff`, `…0638`).
- **"Payee signed none of the carriers":** 3 of 3 are payouts (`…d0af`, `…36b6`, `…ece2`).
- **The rest:** "nothing shown" 0 of 143; "signer not checked" 8 of 35; "one of N" 40 of 273.
- **I1's invoice failures:** payouts reach only "tied to more than one Terms" (manual 6 of 10, other 15 of 17, as candidates) and "posted again" (manual 1 of 4, other 5 of 13). None expired, canceled, batch or answerer; none of the 15 unmatched orders or 28 sends.

## The payouts (COUNTED)

- **How many.** 55, 6 payers to 18 payees; 15 matched (32,738 sats), 40 one of N.
- **By whom to whom:** receiver and author → other party 25, → author 12, → no party 7, → receiver 5; receiver → no party 3; author → receiver 2, → no party 1.
- **How the invoice was made:** other 24 (in 20, every candidate is "ahead for one known taker"), manual 20, several 11.
- **Rail word:** request rail, 55 of 55.
- **Tie:** field 38, words 9, memo 3, mixed 5. **Role:** in 5, the candidates differ.

## What they show for an open offer (the 15 matched)

- **Who had to be online.** Both, in turn: the payee asked first (request rail, TRACED `rail`); the payer paid a median of 1,739 s later, 175 to 15,345 s (TRACED: the two `made`). INFERRED: paying out shares waits on every payee asking.
- **What the payee could check.** Its invoice was public before payment in 14, in its own act in 13 (TRACED `carried_in`, `first_carried`). That this was its share under these Terms, only where an act said so: a report or Statement closes 6, all signed by the payer (TRACED `closing_acts`).
- **What a third party cannot tell.** That it was a payout: the payer signs a public act naming the invoice in 8; in 7 only the postman's log knows it (TRACED `named_in`). I1 read the payer as the taker in 13 (TRACED `takers_named`). INFERRED: an invoice does not say which way the money goes.

## What changes in I1's reading

Manual counted 14 to 20 payouts as sales; its "known taker" was the receiver in 13. "Ahead for one known taker" is mostly the split paying out, and its "no payer known" means no match known. The second direction is in the round: 55 of 197 tied payments, 28%, all on request rails.

## Questions for the MOR lead (one batch)

1. **The direction in bytes.** "Receiver" rests on encoding 2's key 10, which draft 26 dropped ("`receiver` and Control move to Money"). Under draft 26 and Money draft 15, what shows the agreement paying?

   *Lean:* draft 15's rule 4, `for` and `under` on the receipt or invoice end; no new field; counting it waits on Agreements (K3).
2. **The rail.** Should payouts go on a push rail, the payer working out the entry "from the payee's pointer" (draft 15, routing), so no payee must be online?

   *Lean:* yes. It is Money's, and nothing for the core.
3. **The taker, for A2.** Count takers only as `payer_role = taker`, payouts and `other party` (6) apart?

   *Lean:* yes. It is a seam for the Dubsar Suite lead.

None for Nobody, allegedly: what-stands-now's Money lines answer the frame of each.
