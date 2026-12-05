# Stand-in: Money draft 15's amount form, for a decision's `amount`

*DubLaw, wave 5, session J2, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A stand-in, not part of the cMIP's text; swapped when what it waits for is written. Built on Money draft 15, third pass, at MOR `31cdcbf0`, and Agreements draft 26 at `bbcdb0a0`, drafts, not a frozen core.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly)

**Label:** stand-in: an amount in Money's form, written as JSON. **The rules it waits for:** Money draft 15, "Open technical parameters", first line: "The keys of the three statements and of the payee pointer (the data each act carries): the encoding's"; and Money draft 15 becoming LATEST ("draft 14 stays LATEST until they take this one in"). Draft 26 still names Money draft 14 (§2). TRACED.

**What it stands for.** Money draft 15, "The data each act carries": `amount = [ unit: hash, value: uint ]`, "unit: the act id of the unit's Text act; value in its smallest part"; and its definitions: "**Amount.** A value in a unit: the unit's act id, and the value in its smallest part." The judge's vectors write it as `{"unit": <fingerprint>, "value": <integer, 0 or more>}`, as DubLaw's C does (`reports/dublaw/wave-5/C/stand-ins/money-draft-15.md`, "The amount form", Dubsar `d15e688`); the unit is the test name `fp:unit-test-sat`.

**Where it is used.** J-12 only: a decision's `amount`, where its content carries one, is in this form or the content is out of form (J-5). Nothing else of Money is read by the judge: what the receipt moved (Money rule 9, "The answer states the amount the payment moved, read from the proof") is DubPay's refund cMIP's to compare with the decision's amount (its spec, item 4), never the judge's; the buyer's kind reads the receipt (BC-3, BC-4), not the judge.

**DubPay's earlier stand-in**, by section: `reports/dubpay/wave-4/A/stand-ins-money.md`, S1, `stand-in: price in Money's amount form`, replaced by draft 15's own form, as C's stand-in records.
