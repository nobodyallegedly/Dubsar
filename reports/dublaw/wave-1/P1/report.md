# DubLaw, wave 1, session P1: the buyer's spot, draft 2, report

*For DubLaw. Session P1, 2 January 2027. Author: Nobody, allegedly. CC BY 4.0. Built on the MIR's rewrite (MOR main `dcde58a7`, `docs/mir/next/MIR.md`, sha256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`), a draft, not a frozen core, with task 18's row at `21b5e29a`. Marks: TRACED (to a rule of the rewrite), COUNTED (by code rerun here; the two scripts that are no part of the repository's tools are printed in section 12), INFERRED (a choice). A count says applied, never works: the checker checks the text against its cases, and is no verifier of the core.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) "If agreements it’s always a cMIP". The wish (10 December 2026): "We’re working towards a final draft."

**In plain words.** The buyer's spot says how someone takes an open place in an agreement: a buyer in a sale or, now, whoever pays an order. It is moved from the old core to the pinned rewrite. All 46 old cases came with it: 16 answer as before; 20 give the same word under a new rule number or a changed qualifier; 10 give another word, each because the rewrite says so. 110 cases are new.

The move showed two things that break. Neither is mended in the text, since this session adds no rule of its own:

1. **Nothing checks whose invoice it is** (N1). A buyer can write herself an invoice, pay herself, and hold the place with the seller paid nothing. On an order that holds one payer, a stranger can do so first and shut out the one who really paid.
2. **The buyer's contest does not see a payment made in this spot's order** (N2). A buyer who paid as this spot asks is told that she may not contest. DubLaw's answer 4 to the contests' fourth touch, once placed, closes the last way round.

Each has a mend of one sentence, tried in a scratch copy (sections 8 and 12), and each is DubLaw's to decide. As it stands the spot can be written into an order, with the first opening still in it, and it does not yet serve the buyer's contest.

## 1. The ground, checked

| What | Checked |
|---|---|
| The pin | `dcde58a7` (pull request 836): sha256 computed here, equal to the prompt's; 1,946 lines. MOR's repository was read, never changed. |
| The one later line | `21b5e29a`: one line differs from the pin, 1593, task 18's row: the payer is the one the invoice names in `payer`. |
| MOR main now | `af277a72` (2 January 2027, 12:52 +0100): 18 lines changed and one added since the pin. **Nothing here rests on it**; section 10 says what it will bring. |
| Dubsar main | `504c8ae`; the branch starts there. |
| Draft 1 and its checker | 46 of 46, exit 0, before anything and again at the end. Nothing in `reports/dublaw/wave-4/E/` or `tools/dublaw/launch-set/` changed. |
| The two contests | **Not on main**, where the prompt has them: read on their draft pull request 97, at `0461b4b` (2 January), with DubLaw's answers to the fourth touch. |
| DubPay's texts | The anchoring cMIP, draft 1; the payment cMIP, draft 1; conversion, draft 3, with `S-C3-payer-spot.md`. All on main, all drafts. |
| The form | `docs/dubs/cmip-form.md` and `docs/dubs/common.md`; the settlement kind (S1) for the newest layout accepted. |

## 2. The counts (COUNTED)

`node tools/dublaw/wave-1/payer-spot/check.mjs`, from the repository root, exit 0:

```
buyer-spot-draft-2.md: 156 cases (46 carried from draft 1, 110 new), 156 match (201 questions, 201 match)
answer words given: fork, invalid, not shown, not valid, shown, unchecked, valid
rules named: 5.1.1, 5.1.4, 5.10.1, 5.11.1, 5.11.2, 5.11.4, 5.12.2, 5.13.1, 5.3.1, 5.4.2(e), 5.6.1, 5.6.2, 5.7.4, 5.9.4, 5.9.5, BS-10, BS-12, BS-2, BS-3, BS-4, BS-5, BS-6, BS-7, BS-8, BS-9, Development, rule 8, the frame, §4
probes: 15, hold: 15; planted wrong expectations: 2, caught: 2
ALL PASS
```

`node tools/dublaw/launch-set/buyer-spot/check.mjs`, exit 0: `46 of 46 cases match.`

**Two wrong expectations planted in a copy** (*not valid* for *invalid* in `bs-until-no-record`; `unknown party` for `known party` in `bs-known-party`), the checker run on the copy, exit 1:

```
DIFFER  bs-until-no-record [filling buyer-a.test, T1, party 2]: invalid, 5.9.4
        expected: not valid (), 5.9.4
DIFFER  bs-known-party [filling partner.test, T1, party 3]: valid (as shown), BS-8 … "class":"known party"
        expected: valid (as shown), BS-8 … "class":"unknown party"
NOT ALL PASS
```

**Every quotation of the core, looked for word for word at the pin**, and in the rule cited beside it, by the first script of section 12:

```
reports/dublaw/wave-1/P1/buyer-spot-draft-2.md: 66 quoted strings, 54 word for word in the core; 28 with a rule beside them, 28 in that rule
reports/dublaw/wave-1/P1/stand-ins.md: 8 quoted strings, 5 word for word in the core; 5 with a rule beside them, 5 in that rule
reports/dublaw/wave-1/P1/report.md: 13 quoted strings, 7 word for word in the core; 4 with a rule beside them, 4 in that rule
reports/dublaw/wave-1/P1/vectors/buyer-spot.json: 15 quoted strings, 14 word for word in the core; 5 with a rule beside them, 5 in that rule
tools/dublaw/wave-1/payer-spot/check.mjs: 7 quoted strings, 6 word for word in the core; 3 with a rule beside them, 3 in that rule
```

The strings that are not the core's are his words, checked against MOR's `docs/decisions.md` and `decided-edits.md` and this repository's `docs/decisions.md`; the anchoring cMIP's and the contests', checked against their texts; the client's two paragraphs; headings; and, in this report alone, words of MOR's main of today (section 10).

## 3. The twelve moves, with their lines

Lines are those of `buyer-spot-draft-2.md` and of `check.mjs`. The number after a group is its cases.

| Move | The text | The checker | Cases |
|---|---|---|---|
| 1. Rule numbers, tasks, quotations to the pin | the whole text | | the count above |
| 2. The counter signature, gone | 114 to 115; F4, 183 | | `bs-walk-back` |
| 3. The clock, gone; the record in its place | 37, 58, 103, 105, 110 | 92 to 118, 265 | the date (8); the count (13); `bs-one-no-record`, `bs-count-no-record` |
| 4. The payment, read from Money's own acts | 79 to 97 | 154 to 209, 288 | the payment (33); with no invoice (6) |
| 5. The holder's own act is the assent | 52, 73 to 77 | 227 | the assent and the role (7) |
| 6. An agreement fills the spot | 38, 75 to 76 | 121 to 152 | an agreement fills the spot (13) |
| 7. A signer who also fills it, counted once | 99, 108, 122 to 138 | 307 | the known parties (5) |
| 8. Which spot, by `role` | 71; F1, 183 | 277 | `bs-two-roles-told-apart`, `bs-no-role`, `bs-role-names-no-role` |
| 9. The ending | 101; F2 and F3, 183 | 211 to 223 | the ending (9) |
| 10. The contest's standing, cited from BC-2 and KC-2 | 120 | 380 to 398 | a contest, and the default ending (10) |
| 11. One holder, one filling, and on which proof | 106 | 276 to 354 | two assents of one holder (10) |
| 12. The form, the header lines, what is settled and what is open | 3 to 17, 154 to 161, 181 to 197 | | `stand-ins.md`, seven sections |

Beside the moves: the order's own cases (4), what the core answers beneath (13), whether the spot still takes (10), what it needs (6), the completion (4), what does not reach a filling (5).

**The cases the prompt asked for, by name:** `bs-agreement-power` and `bs-agreement-power-not-valid`; `bs-until-no-record`; `bs-invoice-rule-4`; `bs-two-assents-later-named`; `bs-known-party`; `bs-no-invoice-allowed`.

**The answer the prompt left open**, for a receipt answering an invoice invalid by rule 4: **not shown** (BS-3, line 89; `bs-invoice-rule-4`), by the contests' BC-11 and task 18's row. The fault is the invoice's, and nothing held says she did not pay. BC-4 answers *not valid* of the same receipt, but of another question: whether the contest names what it contests.

## 4. The carried cases whose expectation changed

**The word changed: 10.**

| Case | Draft 1 | Now | Why |
|---|---|---|---|
| `bs-no-assent` | not valid, BS-2 | not shown, BS-2 | the acts held "do not establish what is asked" (the frame, §5), and none of them is at fault |
| `bs-two-roles-same-cmip`, now `bs-two-roles-told-apart` | not valid, BS-1 | valid, BS-8, for the role named; not shown, BS-2, for the other | `role` says which spot (5.11.2) |
| `bs-not-complete` | not valid, BS-4 | not shown, 5.3.1 | "Until Terms are complete, a verifier MUST answer not shown" (5.3.1) |
| `bs-until-not-anchored` | not valid, BS-6 | not shown, 5.9.5, as anchored | not yet anchored is not late (5.9.5; the anchoring cMIP, rule 17) |
| `bs-count-not-anchored` | not valid, BS-7 | not shown, 5.9.5, as anchored | the same |
| `bs-count-tie` | not valid, BS-7 | not shown, BS-7, as anchored, for both | "Where neither knots nor the record show an order, the answer is not shown" (5.8.3) |
| `bs-takes-new-open` | valid, BS-9 | shown, BS-9: it takes | *valid* is said of an act or a proof; what is worked out from the acts held is *shown* (`docs/dubs/common.md`) |
| `bs-takes-new-ended`, `bs-takes-new-date`, `bs-takes-new-count` | not valid, BS-9 | shown, BS-9: it takes none | the same |

**The same word; the rule or the qualifier changed: 20.**

| Cases | Draft 1 | Now |
|---|---|---|
| `bs-until-ok`, `bs-count-within` | as shown, per clock | as anchored |
| `bs-until-late`, `bs-count-reached` | per clock | as anchored |
| `bs-until-no-clock`, now `bs-until-no-record` | 5.8.6 | 5.9.4 |
| `bs-until-clock-unheld`, now `bs-until-record-unread` | 5.8.5 | 5.9.5 |
| `bs-provisional`, now `bs-terms-not-anchored` | 5.8.5 | 5.9.5, as anchored |
| `bs-for-under`, now `bs-for-signer` | BS-2, as shown | the frame, §4: an act made for a person counts for no one |
| `bs-disputed`, now `bs-relied-on-set-aside` | BS-8, as shown, disputed | BS-10, as shown, relied on, set aside: "it is not disputed" (5.7.6) |
| `bs-role-not-fp` | 5.2.1 | 5.1.1 |
| `bs-invalid-previous` | 5.7.1 | 5.6.1 |
| `bs-fork` | 5.7.2 | 5.6.2 |
| `bs-keeper-unreachable` | 5.10.6 | 5.11.4 |
| `bs-cmip-not-held` | 5.10.2 | 5.11.1 |
| `bs-contest-holder`, `bs-contest-partner`, `bs-contest-no-cmip` | 5.14.1 | 5.13.1 |
| `bs-contest-stranger` | 5.14.1 | 5.13.1, as shown |
| `bs-ending-holder-no-say` | 5.5.2(e), by default, as shown | 5.4.2(e), the default said beside |
| `bs-ending-partner-needed` | 5.5.2(e), by default | 5.4.2(e), as shown, the default said beside |

**Nothing changed: 16**, the seven `bs-price-` cases among them, though their acts are now an invoice, a receipt and an assent in place of a stand-in's answer. `bs-counter-signature` is now `bs-walk-back`: the field is gone, so she signs a later Statement instead, and it changes nothing.

## 5. The choices (INFERRED)

**Given by the prompt, placed as given:** `admits`, and its default `signers` (line 38; N4); the proof a filling rests on, the one a later act names, else the first (line 106); a dated or counted spot under Terms that name no record, invalid (line 58).

**Taken here, where the rewrite leaves it open:**

- *Valid* and *not valid* are said of a holder's proof; whether the spot takes, and what it holds, are *shown* (54).
- How several faults weigh: one that stands whatever else comes, then unchecked, then not shown (67).
- "The payee" a receipt must have paid is the one its invoice names (85). Without it, a buyer who answered the seller's own invoice by paying herself held the place: this session's own draft had that gap, and `bs-paid-elsewhere` holds it shut.
- A payment with no invoice counts only to the payee the words name (93).
- One payment is the proof of one filling (95; N8).
- Her place in the count is her first proof's, whatever proof the filling later rests on (106; N9).
- The ending condition met closes the spot, though an obligation still holds the dissolution back (101; N6). Draft 1's rule, kept.
- No way out for a holder (115; N11).
- A pointer disowned after she paid, and another signer's open fork, leave the filling standing and are named beside it (112, 116; N3).
- BS-12 is a MUST, as 5.11.5 is; "such later act" is read as her assent to Terms that name these, or an act of her proof (118).
- The words the header translates this cMIP's parameters into (158).

## 6. Where the ground read otherwise than the prompt

- **The contests are not on main** (section 1). Their newest touch was read, not the third.
- **An invoice that serves an act within the Terms** passes too, not only one that serves the Terms: Money's rule 13 says so (line 81). TRACED.
- **"Else the first anchored"** has no meaning where the Terms name no record: there it is the first in the holder's line (106).
- **DubPay's S-C3 says the swap changes a name and no rule.** It changes two things more in an order: the socket's parameters, which may not be `null`, and a record, which `holds: one` needs (section 8).

## 7. Questions for DubLaw

None is a question for him: each is the leads' to answer. Each is an entry of the text's part 13, with its ground there; the leans are INFERRED.

| | The question | Lean |
|---|---|---|
| **N1, breaking** | Whose invoice may prove a payment? | The payee MUST be a party the Terms name, the agreement they are made for, or their own root |
| **N2, breaking** | Is a receipt the payment for her assent where the assent names the receipt, and the invoice serves the Terms? | Yes: one clause in the buyer's contest's BC-4 and BC-11, best in the fifth touch, which places answer 4 |
| N3 | She paid a pointer its owner later disowns: is her filling disputed (5.7.7), or untouched (5.11.4)? | Untouched, the dispute named beside it |
| N4 | Whom does a spot admit when it says nothing? | Both, a person and an agreement; the text has `signers`, as given |
| N5 | She paid before the date and assented after it. | Late, as the core reads a payment; her client tells her before she pays. Section 10 has a later way |
| N6 | The ending condition is met and the agreement is not yet dissolved: may newcomers still come in? | No |
| N7 | An invoice names no payer: can it fill a spot? | No; then DubPay's C6 needs a MUST where it has a SHOULD |
| N8 | One public payment, claimed for two places. | Neither shown, where no invoice names the payer |
| N9 | She assents twice: which place is hers in the count? | The first |
| N10 | Task 22's row does not list what a priced, dated or counted spot needs. | A finding, low |
| N11 | May a holder leave? | No, by no act; Terms that want it write it in their words |

## 8. Seams

**For DubPay, one line.** An order's role socket writes `[this cMIP's fingerprint, {holds: one, admits: signers}]` (or `agreements`, or `both`), never `null`; the order names a record in `anchoring`; and its hop's invoice serves the order and names the payer in `payer`.

**For the buyer's contest (N2), tried on its own checker at `0461b4b`.** May she contest? (COUNTED, by the second script of section 12; it prints the other three answers too.)

| Her purchase | As it stands | Answer 4 placed | The clause added | And the payee paid |
|---|---|---|---|---|
| as the contest's own cases draw it | shown | shown | shown | shown |
| **as this spot reads it** | **not shown** | **not shown** | shown | shown |
| two assents, the first contested | shown | **not shown** | shown | shown |
| two assents, the second contested | not shown | not shown | shown | shown |
| her own invoice, for 1, paid to herself | shown | shown | shown | shown |
| the seller's invoice, paid to herself | shown | shown | shown | not shown |

The clause gives the same with answer 4 and without it. In every column their own 132 cases still match.

The last two rows are the contest's own opening, N1's twin: BC-11 reads the invoice's amount, and neither whose invoice it is nor whom the receipt paid. The last column closes the last row; the one above it needs N1's sentence there too. Also, low: BC-4 quotes that Agreements decides whether an invoice made for an agreement counts, and gives no answer where it does not.

## 9. Findings for the MOR lead, through the Dubsar Suite lead, if DubLaw agrees

1. **5.7.7 (and 5.7.1) against 5.11.4** (N3). 5.7.7 makes disputed "everything that rests on it", and a filling rests on its payment; 5.11.4 says that nothing that follows reaches a filling. One clause in 5.7.7, and in 5.7.1, would say which governs.
2. **Task 22's row** (N10), low. It accepts neither Money's answers nor the record's points, which a priced, a dated or a counted spot needs.
3. **Money, §8, the comparison**, low. It knows a party named as a signer and the agreement's own pointer. A payee that the Terms name as an agreement reads `neither`, as a stranger does.

The three stand on MOR's main of today as they do at the pin: none of the lines they name has changed.

## 10. The day the pin moves

Of what changed on MOR's main since the pin (`af277a72`), this touches the text:

- **Money, §2 and rule 15.** A receipt settles an invoice only where it "paid the invoice's payee". The reading of line 85 would be TRACED.
- **Money, rule 5.** "This part orders no payment against an act of the chain". BS-3's *not shown* for a later pointer would go, with one stand-in word and `bs-entry-not-shown`.
- **Money, rules 4 and 5.** A payment to a tip that a resolve set aside, or that none has continued, is read as one to a disowned pointer: N3 widens to it.
- **Money, rule 9 and task 6.** The rail Module's answer names the payment, and its place on the rail's record. *One payment, one count* (line 95) would read that name, where the cases now take one rail and one proof for one payment. And N5 gains a way: where the record the Terms name is the rail's own, a later draft could read the date from the payment itself. Between two records nothing orders them (5.9.5).
- **5.7.2.** "two anchored acts the record orders are no fork": two assents of one signer at one point, which nothing orders, may then be one. One clause in part 7, *Beneath*, and one branch of the checker.

## 11. What was not checked, and what comes next

- **One hand wrote the text, the cases and the checker.** That they agree shows no more than that. A stranger's read is the next check, as for the contests and the endings.
- **Nothing ran on real bytes, a real record or a real rail.** Every other task's answer is given by hand (`stand-ins.md`).
- **Not modelled:** the end of an agreement that holds the place; an act held at some keepers and not at others; an agreement that fills the spot while its own Terms name another record (`stand-ins.md`, section 5).
- **The endings' texts are not on main**: of them, only the guard on `role` was taken, from the prompt.

For DubLaw: rerun section 2 and the scripts of section 12; decide N1 and N2, which touch two texts at once; then the stranger's read. The two scripts need one fetch each, and change nothing in the repository.

## 12. The two scripts, so that every count can be rerun

**The quotations.** `git show dcde58a7:docs/mir/next/MIR.md > MIR.md` in a copy of MOR's repository, then `node quotes.mjs MIR.md` here:

```js
// node quotes.mjs <a copy of MOR's docs/mir/next/MIR.md at dcde58a7>, from the repository root.
import { readFileSync } from 'node:fs';
const fold = (s) => s.replace(/\s+/g, ' '); const core = readFileSync(process.argv[2], 'utf8').split('\n'); const whole = fold(core.join('\n'));
const at = { Money: [1002, 1260], Development: [1696, 1946], '3': [70, 178], '4': [179, 190], '5': [191, 224], '6': [226, 262] }; // lines of the pin
const lines = (k) => core.slice(at[k][0] - 1, at[k][1]);
const cited = (c) => { let m; // the text of the rule or section a citation names, or null
  if ((m = /^(5\.\d+\.\d+)/.exec(c))) return core.filter((l) => l.startsWith(`${m[1]}. `)).join(' ');
  if ((m = /^(Money|Development), rules? (\d+)/.exec(c))) return lines(m[1]).filter((l) => l.startsWith(`Rule ${m[2]}. `)).join(' ');
  if ((m = /^the frame, §([3-6])/.exec(c))) return lines(m[1]).join(' ');
  if ((m = /^(Money|Development), §/.exec(c))) return lines(m[1]).join(' ');
  return null; };
const strings = (x) => (typeof x === 'string' ? [x] : x && typeof x === 'object' ? Object.values(x).flatMap(strings) : []);
const P = 'reports/dublaw/wave-1/P1/';
for (const f of [`${P}buyer-spot-draft-2.md`, `${P}stand-ins.md`, `${P}report.md`, `${P}vectors/buyer-spot.json`, 'tools/dublaw/wave-1/payer-spot/check.mjs']) {
  let t = readFileSync(f, 'utf8'); if (f.endsWith('.json')) t = strings(JSON.parse(t)).join('\n'); if (f.endsWith('report.md')) t = t.replace(/^```[^]*?^```$/gm, '');
  const q = [...t.matchAll(/"([^"\n]+)"(?:[^"\n]{0,6}\(([^)\n]+)\))?/g)]; const out = q.filter((m) => !whole.includes(fold(m[1])));
  const beside = q.filter((m) => m[2] && cited(m[2]) !== null); const wrong = beside.filter((m) => !fold(cited(m[2])).includes(fold(m[1])));
  console.log(`${f}: ${q.length} quoted strings, ${q.length - out.length} word for word in the core; ${beside.length} with a rule beside them, ${beside.length - wrong.length} in that rule`);
  for (const m of out) console.log('   not the core\'s:', m[1].slice(0, 100)); for (const m of wrong) console.log('   NOT IN THE RULE CITED:', m[2], m[1].slice(0, 100));
}
```

**N1's mend and N2's seam.** `git fetch origin claude/dublaw-w1-c4-contests`, then `node seam.mjs`:

```js
// node seam.mjs, from the repository root, after: git fetch origin claude/dublaw-w1-c4-contests. It writes to a temporary folder only.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
const dir = mkdtempSync(`${tmpdir()}/seam-`); const big = { encoding: 'utf8', maxBuffer: 1 << 26 };
const show = (path) => execFileSync('git', ['show', `0461b4b:${path}`], big);
const put = (name, text) => { writeFileSync(`${dir}/${name}`, text); return `${dir}/${name}`; };
const swap = (text, ...pairs) => pairs.reduce((t, [a, b]) => { if (t.split(a).length !== 2) throw new Error(a); return t.replace(a, () => b); }, text);
const run = (code, ...files) => { const r = spawnSync('node', [put('check.mjs', code), ...files], big); return { lines: r.stdout.split('\n'), exit: r.status }; };

// 1. The mend of N1 in this text's own checker: whose invoice it may be.
const line = '    payee = I.payee; payer = I.payer;';
const mended = swap(readFileSync('tools/dublaw/wave-1/payer-spot/check.mjs', 'utf8'), [line, `    if (!(T.parties.some((p) => p.signer === I.payee || p.agreement === I.payee) || I.payee === T.for || I.payee === T.id)) no('the payee is no party of T');\n${line}`]);
const own = run(mended, 'reports/dublaw/wave-1/P1/vectors/buyer-spot.json');
console.log('N1, the mend, on these vectors:', own.lines.find((l) => l.startsWith('buyer-spot-draft-2.md')));
for (const l of own.lines.filter((x) => x.startsWith('DIFFER'))) console.log('  ', l.split(', BS')[0]);

// 2. The seam (N2), on the contests' checker. Six purchases, each made from their own first case.
const C4 = 'reports/dublaw/wave-1/C4/vectors/'; const V = JSON.parse(show(`${C4}buyers-contest.json`));
const theirs = [put('b.json', JSON.stringify(V)), put('k.json', show(`${C4}bakers-contest.json`))];
const one = (id, change, proof = ['A1', 'R1']) => {
  const c = structuredClone(V.cases.find((x) => x.id === 'b-filling-counts')); change(Object.fromEntries(c.acts.map((a) => [a.id, a])), c.acts);
  c.env.anchor.A2 = 30; c.env.spot = { 'fp:buyer-spot-draft-1': { 'buyer.test': { answer: 'valid', proof, terms: 'T1' } } };
  return { ...c, id, expect: ['counts', 'matter', 'paid', 'obligation'].map((question) => ({ question, act: 'C1', answer: '?', rule: '?', qualifiers: [] })) };
};
const twice = (named) => (a, acts) => { acts.splice(-1, 0, { ...a.A1, id: 'A2', previous: ['A1'], settlement: 'R1' }); a.C1.previous = ['A2']; a.C1.relies_on = [named]; };
const herself = 'pointer:buyer.test/rail-0';
const six = [
  one('as the contest draws it', () => {}, ['A1']),
  one('as this spot reads a purchase', (a) => { a.A1.settlement = 'R1'; a.I1.serves = 'T1'; a.I1.payer = 'buyer.test'; }),
  one('two assents, the first contested', twice('A1'), ['A2', 'R1']),
  one('two assents, the second contested', twice('A2'), ['A2', 'R1']),
  one('her own invoice for 1, paid to herself', (a) => { a.I1.signer = a.I1.payee = 'buyer.test'; a.I1.amount.value = a.R1.amount.value = 1; a.R1.paid = herself; }, ['A1']),
  one('the seller\'s invoice, paid to herself', (a) => { a.R1.paid = herself; }, ['A1']),
];
const mine = put('six.json', JSON.stringify({ ...V, cases: six }));

// The changes tried, each in a copy. Answer 4 is DubLaw's (2 January 2027); the clause and the payee are this report's.
const answer4 = ['const own = ownObligation(who, T, ctx, C);\n      const filling', 'const own = ownObligation(who, T, ctx, { ...C, relies_on: k.proof || [] });\n      const filling'];
const clause = [
  ["  if (I.serves !== A.id) return ans('not valid', 'BC-4'", "  if (I.serves !== A.id && !(A.settlement === R.id && (I.serves === T.id || acts[I.serves]?.terms === T.id))) return ans('not valid', 'BC-4'"],
  ["(a) => a.type === 'Invoice' && a.serves === A.id);", "(a) => a.type === 'Invoice' && (a.serves === A.id || a.serves === T.id || ctx.acts[a.serves]?.terms === T.id));"],
  ["a.type === 'Receipt' && invoices.some((i) => i.id === a.answers));", "a.type === 'Receipt' && invoices.some((i) => i.id === a.answers && (i.serves === A.id || a.id === A.settlement)));"]];
const payee = ["  if (!rule4(I)) return ans('not shown', 'BC-11'", "  if ((/^pointer:(.+)\\/rail-\\d+$/.exec(R.paid) || [])[1] !== I.payee) return ans('not met', 'BC-11', qualOf(T), 'not paid to the payee of its invoice');\n  if (!rule4(I)) return ans('not shown', 'BC-11'"];
const checker = show('tools/dublaw/wave-1/contests/check.mjs');
for (const [name, ...changes] of [['as it stands'], ['with answer 4', answer4], ['with the clause', ...clause], ['with answer 4 and the clause', answer4, ...clause], ['with answer 4, the clause and the payee paid', answer4, ...clause, payee]]) {
  const code = swap(checker, ...changes); const all = run(code, ...theirs); const r = run(code, mine);
  console.log(`\n${name}: their own ${/\d+ cases, \d+ match/.exec(all.lines.find((l) => l.startsWith('ALL')))[0]}, exit ${all.exit}`);
  for (const c of six) console.log(`   ${c.id.padEnd(40)}`, r.lines.filter((l) => l.includes(`${c.id} [`)).map((l) => l.split(']: ')[1].split(/[,(]/)[0].trim()).join(' | '));
}
```
