# DubPay W5-A: the routing cMIP, draft 1: report

*DubPay's session W5-A, 30 November 2026, for DubPay. A record of work and a proposal, the session's; nothing here is decided. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Marks: TRACED, COUNTED, INFERRED. Used is not checked. Text and report: CC BY 4.0; the checker: MIT or Apache 2.0.*

## What I wrote

| File | What |
| --- | --- |
| `reports/dubpay/wave-5/A/routing-cmip.md` | "Routing by unit limits, draft 1": the cMIP for task 16, in the wave's thirteen parts; rules R1 to R12 |
| `reports/dubpay/wave-5/A/vectors.json` | 28 cases, acts in draft 15's field names, no bytes |
| `reports/dubpay/wave-5/A/stand-ins/S-R1` to `S-R6` | six stand-ins, one file each, labelled with what each waits for |
| `reports/dubpay/wave-5/A/report.md` | this report |
| `tools/dubpay/wave-5/routing/check.mjs` | the checker: Node, no dependency; says in its first lines it checks the text against its vectors and verifies nothing of the core |

In plain words: the owner sets, with the chain key, a size per unit; a payment no larger goes to the flow, anything else to the vault; where no entry fits, nothing is paid and the owner gets an ordinary message. Draft 14's rule 3, moved into a cMIP, as his words on the two pots ask: "Yes, let’s keep the pots, with their two keys. What goes where is decided by the user. So, that part needs to become grammar for the cMIP that will rule it."

## What I read, at which commits

- **Dubsar** main at 82d2a9c: `PINS.md`, `CLAUDE.md`, `docs/dubs/common.md`, `docs/dubs/dubpay.md`, `README.md`. DubPay's plan, PR 18 at 89da87a3 (`reports/dubpay/plans/money-15-cmips.md`). DubPay's wave-four report, PR 1 at 4109c1ad, section 12.
- **MOR**, at the commits `PINS.md` names: Money draft 15, `docs/money-redraft/` at d0f77ae1 (MIR, companion, report). SHA-256 of the MIR: `1994a93f…4452`, matches `PINS.md` (COUNTED, `sha256sum`). Agreements draft 26 at 6b058a9a: `58ad8a2f…eff3`, matches (COUNTED). The header, draft 1, at 96bd525e.
- **MOR main at 7eb7bfa** (latest on 30 November): Money draft 14 (`spec/MIR-money-draft-14.md`, rules 3, 4, 5, 6, 17, the vault format, reasoning); Development draft 12's task table (ends at 15) and fields; Identity draft 16 rule 31; `docs/lead/principles.md`, `docs/lead/what-stands-now.md`; `docs/decisions.md`, "The header's lines, one by one" (his words on the pots, checked against the companion's quotation: same).
- **MOR branches:** freeze suite v38 at c894ab4c; DubPay's stand-ins, PR 456 at 6b55efce (S10); catalogue v2 at e5a019b8 (M1's owner "who cannot be paid", M10's held money: read; neither changes a rule here).

## The vectors and the checker

COUNTED, on a fresh checkout, from the repository root:

```
node tools/dubpay/wave-5/routing/check.mjs
```

Result: `28 cases: 28 match, 0 mismatch`, exit 0. Every rule R1 to R12 has at least one case; every answer word (valid, as shown, shown, fork) has one; eight cases must fail or find no entry (C04, C06, C12, C13, C20, C23, C24, C27).

**The flip.** I changed C06's expected answer (a unit nobody may be paid in: no entry on any rail) to "the flow, P1, rail 1", in a scratch copy, and ran the checker on it:

```
node tools/dubpay/wave-5/routing/check.mjs <scratch copy>
```

Result: `MISMATCH C06`, `28 cases: 27 match, 1 mismatch`, exit 1. COUNTED.

Used is not checked: 28 matches show the text and the code agree, not that the routing is right; I wrote both.

## Suite steps

The suite v38 is written on Money draft 14. Fifteen steps or lines touch where a payment lands (counted from the table in part 12 of the text, by `awk` over its rows; the verdicts are INFERRED):

- **Pass, 8:** the wallet checks the vault; per-unit limits, smallest, unit switch, flow off, dead vault rail; undeliverable and the inbox message; a receipt counts only on a named rail; 1.5c (the thief's flow in an uncovered unit); 2.4e (two Modules for one rail); 2.6b (a node claims the refund); 5.2 (the journalist's limits).
- **Pass per payment, fail as a sum, 2:** the refund rail's bound in the core list and in 3.7w. Draft 14 counted it "over every payment to it"; draft 15 does no sums (F3).
- **Half fits, 1:** good faith: the entry, yes; the protection is the custody cMIP's.
- **Fits, not this cMIP's answer, 1:** 2.4j (which receipt decides is Money rule 11's).
- **Does not fit, 3:** the thief and older obligations (custody's walk); 3.7r (a pointer bypassing a split service: a split or control cMIP); 3.7ai (a collective's reserve to "its vault": an agreement has no vault under draft 15's rule 4).

## Friction

In part 13 of the text, each with the rule and a lean, all INFERRED. The ones that bear most:

- **F1.** Rule 5's third condition wants "the entry" rule 3 gives. Draft 14 let the vault take a payment of any size. R6 keeps that by falling back to the vault on a rail the flow lacks. Another reader might give two entries.
- **F2.** A refund route is no entry task 16 produces, yet rule 16 applies the third condition to it. R10 bounds it here, as the report's lean 7 has it.
- **F3.** The refund bound: per payment here; draft 14's was a sum.
- **F4.** "Carries" a unit has no field on a pointer's rail.
- **F5.** "As the chain stood for that payment" has no clock in Money.
- **F6.** The header has no line for where a payment lands, nor a D group for `routing`.
- **F7.** A routing declared with no vault can leave nowhere to pay. Rule 2's "one pot, the flow" may mislead a reader there.
- **F8, F9.** Other honest choices: routing by `serves`, an open default; which amount is compared (R4: the invoice's).

## Stand-ins

| Stand-in | Waits for |
| --- | --- |
| S-R1, the declaration form (no clock, no keeper, no address source of its own) | Development's declaration form |
| S-R2, the parameters' keys; the routing declaration's kind; the vault entry without its limit | the encoding |
| S-R3, which units a rail Module carries | Development (a rail Module's specification), or Money |
| S-R4, the chain as it stood for a payment | the custody cMIP |
| S-R5, what `paid` names for a payment to a refund route | Money's next draft |
| S-R6, an agreement as payee, by `for` | the MICS's common fields |

The cMIP replaces DubPay's S10 (MOR PR 456), as S10's "On the swap" says.

## Questions for the MOR lead, one batch

Each with this session's lean.

1. **Rule 5, "the entry".** May a routing cMIP's answer admit the vault for any payment it carries, beside the one entry it gives? *Lean:* yes. Either rule 5 reads "an entry rule 3 admits", or each routing cMIP gives one entry with a fallback, as R6 does.
2. **Rule 16 and task 16.** Draft 15's report, choice 7: does the third condition apply to a refund route? Is its bound the routing cMIP's, so that task 16's row adds "or the refund route"? *Lean:* yes to both.
3. **`paid` for a refund route** (S-R5). *Lean:* `paid` may name the receipt whose refund route was paid.
4. **Units a rail carries** (S-R3, rule 17's "carries"). *Lean:* a rail Module's specification states its units, by Text act id; for Development.
5. **The amount compared** (R4). Should task 16's row say that the invoice's amount is compared where a payment answers one? *Lean:* yes. Rule 15's one-receipt settling then closes splitting under a limit.
6. **The header.** Add a Money line for where a payment lands (flow or vault, the entry), and `routing` to the D group's fields? *Lean:* yes, through the header's next draft.
7. **The suite.** v38's refund bound "over every payment" is a sum. Does the suite's next version read it per payment? *Lean:* per payment; a sum, where wanted, is the agreement's.

**For Nobody, allegedly: none.** His principles answer each before him: "In agreements, everything is a cMIP. Never to be used bare" (1, 2, 5: the routing is a cMIP's choice); "Are you creating rules for exceptions that are covered by logic?" (3, 4, 7); "Yes, it is the purpose I think. It’s “I need to know this to decide” so “what is needed in order to decide must have the human translation of the bytes”" (6).

## Before the push

I read the diff for a private key, signing words, a key file, an address, an onion address, a port and a personal name: none. The vectors' "addresses" are test words such as `ana-node-test`, no address of any service. Identities are made-up test names; units are signet or test units. No core text was changed.
