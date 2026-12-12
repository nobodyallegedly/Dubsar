# I1b: the list with the payer's role

*DubPay, 30 November 2026. Author: Nobody, allegedly.*

`list-payer-roles.csv` is I1's `list.csv` at `57e48f3`, unchanged: the same rows, the same order and the same cells. Five columns are added at the end, as I1's README asks.

It is made by `payer-roles.mjs`, beside this file:

```bash
git fetch origin claude/dubpay-oo-i1-patterns claude/dubweb-oi-A-count
```

```bash
node reports/dubpay/investigations/open-offer-invoices/I1b/payer-roles.mjs
```

The script reads I1's list and counts and DubWeb A's counts from git objects. It also reads the round's acts (`_research/feeds/`, `_research/windows/*/acts/`) with the round's kit. It writes this list and `counts.json`, and two runs give the same bytes. Like I1's list, it holds ids, roles and classes only, never an act's or a memo's text.

Used is not checked. A role is what the Terms' bytes say of an identity; it never says the identity acted in that role, or that a rule works.

## The added columns

| Column | On a payment row | On an invoice row |
|---|---|---|
| `payer_role` | The payer's place in the Terms the payment is tied to, by the rule below: `receiver`, `author`, `other party`, `taker` or `unknown`. Empty where the payment is tied to no Terms. | The `payer_role` of the one payment I1 matched to it. Empty where I1 has no single match. |
| `payer_also` | Any other place the payer holds in the same Terms that the order put second, such as `author` beside `receiver`. | As on its payment. |
| `payee_role` | The payee's place, by the same rule. A payee named in no Terms act of the tie is `no party`, never a taker. | As on its payment. |
| `role_basis` | What the role was read from, one of: `its invoice's Terms`; `one of N: every tied candidate gives this role`; `one of N: the candidates give different roles; the first in the order wins`; `no Terms act of the tie held`; `no Terms tied`. | As on its payment. |
| `payout` | `payout`, or empty. | As on its payment. |

## The rules

- **Tied Terms.** These are the `terms` of the payment's invoice, or, where I1 left the payment "one of N", the union of every candidate's `terms`. Each tie leads to every Terms act of its agreement's root: draft 25, which the round ran, had versions.
- **Roles.** They are read from encoding 2's keys, which the round wrote:
  - parties: key 2, entries `[0, id]`;
  - authors: key 3, positions;
  - receiver: key 10, `[0, position]`. A receiver written `[2, root]` names an agreement, never this identity.

  The five roles:
  - `receiver`: a signer party whose position key 10 names.
  - `author`: a signer party whose position key 3 lists.
  - `other party`: a signer party that is neither of these.
  - `taker`: named as a signer in no Terms act of the tie. A role (a spot) never counts here: a filling is no party.
  - `unknown`: the payment is tied, but no Terms act of the tie is held.
- **What wins where two fit.** First `receiver`, then `author`, then `other party`. The same order decides among several Terms or candidates, and `role_basis` says when they differ.
- **Payout.** A payment that is done, tied to Terms, and whose payer is `receiver` or `author`, paying another identity.

## How DubWeb's A2 counts from it

Filter on `row_kind = payment` and `payout = payout` for the payouts. Takers' payments are `payer_role = taker`. Keep `other party` apart: these are payers named in the Terms but neither receiver nor author, 6 in all, and not payouts by the rule.

A's pattern for a payment is the pattern of I1's invoice. Where I1 left the payment "one of N", it is the pattern every candidate shares, else `several`. `counts.json` gives the counts by that pattern, `payments.by_pattern`.
