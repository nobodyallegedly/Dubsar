#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// The checker of "Conversion by stated rate, draft 3" (reports/dubpay/wave-5/D/conversion-draft-3.md).
// It checks the text against its vectors and verifies nothing of the core. It applies the text's rules
// C1 to C13 (part 7) as code, the rate's rounding included, to each case of vectors-draft-3.json, and
// compares the answer with the case's expected one, which was written by hand. It checks no signature, no
// chain, no rail proof and no byte; it trusts every act a case lists as held, and an act not listed is not
// held. It reads as the case gives them: the rail Module's answer; Money's rule 5(b) and (c) (stand-in
// S-C7; (a) it reads itself); the anchoring cMIP's answers (stand-in S-C5); and Agreements' answers on
// acts made for an agreement. The cMIP fills task 18 (Body, Agreements'), asked through the `body` socket
// of a service's own Terms. Built on the MIR's rewrite as pinned at MOR main dcde58a7 (docs/mir/next/MIR.md,
// sha256 f2360d96…) and the payment cMIP's draft 1 (main dafd075): a draft on a draft, not a frozen core.
// Plain Node 18 or later, no dependency. DubPay, wave 1 I, 31 December 2026.
//
// Which rule decided a case, strictly, as draft 2's checker had it. Every rule has "mutants": the rule
// removed, or changed into a reading another session could take (MUTANTS below, each in plain words). For
// every case the checker runs the case as the text says, then once under each mutant alone. A rule MOVES
// the case where at least one of its mutants changes the answer. A case matches only where all of these hold:
//   1. its answer is the expected one;
//   2. its named rule ("rule") moves it;
//   3. every other rule that moves it is listed in its "together", and no rule listed there fails to move it;
//   4. where it has a "together", the text's table "Cases two rules decide together" (part 11) has a row for
//      the case naming the named rule first, then exactly those rules, with a reason; and the table has no
//      row for a case that does not declare it.
// Every mutant must move at least one case, and every rule must be named by at least one case; otherwise the
// run fails too. A mutant in WIDE below moves, by its nature, cases of every rule: it is held to moving a
// case of its own rule, and is not held against the others. The run says how many cases it moved.
//
// Run: node tools/dubpay/wave-5/conversion/check-draft-3.mjs [vectors-draft-3.json] [conversion-draft-3.md]
// With --mutant C3:round-down (any name below) the checker takes that reading in the text's place and must
// fail: exit 1, with the cases that tell it apart.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const args = process.argv.slice(2);
const flag = args.indexOf('--mutant');
const IN_PLACE = flag < 0 ? null : args.splice(flag, 2)[1] || '';
const folder = resolve(dirname(fileURLToPath(import.meta.url)), '../../../../reports/dubpay/wave-5/D');
const file = JSON.parse(readFileSync(args[0] || resolve(folder, 'vectors-draft-3.json'), 'utf8'));
const text = readFileSync(args[1] || resolve(folder, 'conversion-draft-3.md'), 'utf8');
const THIS = file.cmip;
const MODULES = file.modules;
const RULES = Array.from({ length: 13 }, (_, i) => `C${i + 1}`);
const problems = [];
const note = (p) => { if (!problems.includes(p)) problems.push(p); };

// The names and their numbers, as the pin gives them (Agreements, §3; Money, §3; Identity, §3; the frame, §6).
// Every act and field of the vectors is checked against this table.
const TYPES = {
  Agreements: { Terms: 0, Statement: 1 },
  Money: { 'Payee pointer': 0, Receipt: 2, Invoice: 6, 'Invoice end': 7 },
  Identity: { Genesis: 0, Rotation: 1 },
};
const KINDS = { assent: 0, contest: 2, resolve: 3 };
const VAULT = 0;
const TASKS = { Payment: 6, Anchoring: 11, Routing: 16, Body: 18, Completion: 19, Power: 20, Spot: 22, Kind: 23 };
// field number: [name, required]
const FIELDS = {
  Terms: { 2: ['parties', true], 3: ['authors', true], 4: ['body', true], 5: ['relies_on', false], 6: ['completion', false], 9: ['anchoring', false], 19: ['previous', true], 22: ['amount', false] },
  Statement: { 1: ['terms', true], 2: ['kind', true], 6: ['previous', true], 9: ['settlement', false], 12: ['role', false] },
  'Payee pointer': { 0: ['payee', true], 1: ['version', true], 2: ['previous', false], 3: ['rails', true], 4: ['text', true] },
  Receipt: { 0: ['rail module', true], 1: ['proof', true], 4: ['amount', true], 10: ['paid', true], 11: ['answers', true], 13: ['refund route', false] },
  Invoice: { 0: ['payee', true], 1: ['amount', true], 2: ['payer', false], 3: ['serves', false], 4: ['text', false] },
  'Invoice end': { 0: ['closes', true], 1: ['settled by', false] },
};

const MUTANTS = {
  'C1:unheld-is-no': 'an act named and not held is answered not valid, not unchecked',
  'C1:other-cmip-read': 'Terms whose words another cMIP reads are read here all the same',
  'C1:wrong-kind-shown': 'an order that names the wrong kind of act is shown, as draft 2 said',
  'C2:same-side-accepted': 'a rate from a unit and rail Module to the same two is accepted',
  'C2:same-unit-refused': 'the same unit on another rail Module is no conversion',
  'C2:range-optional': 'a rate statement may leave its range out',
  'C2:extra-key-ignored': 'a key this cMIP does not know is passed over',
  'C2:fee-unbounded': 'a millionths fee may be more than the whole',
  'C2:shown': 'what falls outside the parameters is shown, as draft 2 said, not invalid',
  'C2:needs-not-asked': 'what an order lacks (its price, an act in `relies_on`, a record for its deadline) is not asked',
  'C3:round-down': 'the base is rounded down',
  'C3:fee-round-down': 'the millionths are rounded down',
  'C3:fee-on-price': 'the millionths are taken on the price, not on the base',
  'C4:ends-outside': 'the range\'s two ends are outside it',
  'C4:minimum-ignored': 'the minimum is not read',
  'C4:maximum-ignored': 'the maximum is not read',
  'C4:unit-ignored': 'an onward amount is priced whatever its unit',
  'C5:maker-not-compared': 'anyone\'s order may name a rate',
  'C5:signer-not-maker': 'the makers are compared by who signed, for an agreement too',
  'C5:unit-not-compared': 'the units of the order and of its rate are not compared',
  'C5:at-least-the-price': 'the service may ask more than the price',
  'C5:at-most-the-price': 'the service may ask less than the price',
  'C5:price-mistake-stands': 'an order that asks a wrong price holds its obligations as written',
  'C6:any-payee': 'an invoice that serves the order may name any payee',
  'C6:any-amount': 'an invoice that serves the order may ask any amount',
  'C6:signer-is-payee': 'the invoice\'s payee must be who signed the order, for an agreement too',
  'C6:power-not-asked': 'whether an invoice made for the service counts in its name is not asked',
  'C6:only-the-one-asked': 'only the invoice the question names can be the hop\'s, though another fits the order',
  'C7:unnamed-counts': 'a receipt that no Statement names counts for the payer all the same',
  'C7:sums': 'payments in are added up',
  'C7:any-rail': 'the payer may pay on any rail Module',
  'C7:amount-not-compared': 'what the payment in moved is not compared with the invoice',
  'C7:excess-refused': 'a payment in of more than the invoice asks meets nothing',
  'C7:settled-in-place-of-met': 'where the payee signed an invoice end, the answer is Money\'s settled',
  'C7:waits-for-the-invoice-end': 'met waits for the payee\'s invoice end, on both sides',
  'C8:unnamed-counts': 'a receipt that no Statement names counts for the service all the same',
  'C8:sums': 'onward payments are added up',
  'C8:any-rail': 'the service may pay on, on any rail Module',
  'C8:one-payment-several-invoices': 'what a payment moved beyond the invoice its receipt answers is set against another invoice of the same payee',
  'C8:amount-not-compared': 'what the onward payment moved is not compared with the invoice',
  'C8:module-amount-read': 'where the receipt and the rail Module state two amounts, the Module\'s is read and the receipt stands, as draft 2 said',
  'C8:rule-5-not-read': 'that the payee\'s routing gives another entry is not read',
  'C8:paid-to-anyone': 'a payment that answers the invoice counts whoever\'s entry it reached',
  'C8:only-the-service-brings-it': 'only a receipt the service itself brought in meets its obligation',
  'C8:only-the-service-names-it': 'only a Statement the service itself made brings a receipt before its obligation',
  'C8:vault-unit-not-compared': 'the unit of the vault entry paid is not compared with the receipt\'s',
  'C8:no-vault': 'a payment to a vault entry never counts',
  'C8:absence-is-not-shown': 'where nothing at all shows the onward payment, the answer is not shown, not not met',
  'C8:service-never-shown': 'that the service paid is never shown, whatever the invoice names',
  'C8:owed-from-signing': 'the service owes the onward payment before it is paid',
  'C8:nothing-before-the-payer': 'what the service paid on counts only once the payer\'s obligation is met',
  'C8:own-word-in-doubt': 'the service\'s obligation is not met even where whether it was paid is not known',
  'C8:own-point-late': 'a payment at the deadline\'s own point is late',
  'C8:late-does-not-meet': 'a late payment meets nothing',
  'C8:never-passed': 'that a deadline passed is never said',
  'C8:reach-at-the-point': 'a record read to the deadline\'s own point has passed it',
  'C8:reach-not-asked': 'where the clock Module gives no reach, the deadline is read as not passed',
  'C8:due-at-once': 'an order with a record and no deadline is read as due at its own point',
  'C9:pending-is-no': 'pending and unknown are read as no payment',
  'C9:unheld-is-no': 'a receipt, an act it names or a specification not held is read as no payment',
  'C9:agreement-unheld-taken': 'an agreement whose Terms are not held is taken at its delegate\'s word',
  'C9:purpose-ignored': 'a receipt stands though what was paid for is not shown',
  'C9:order-ignored': 'a payment not ordered against a later pointer counts',
  'C9:disowned-is-no': 'a payment to a disowned pointer is read as no payment, not as disputed',
  'C9:unanchored-read': 'an order not yet anchored to the record it names is read all the same',
  'C9:unanchored-statement-counts': 'a Statement not yet anchored counts',
  'C9:record-only-with-deadline': 'the record is read only where the order states a deadline',
  'C9:settlement-not-checked': 'a Statement whose `settlement` names no receipt is passed over in silence',
  'C9:doubt-first': 'of one receipt, what is not known is said before what fails for certain',
  'C9:first-word-stands': 'of several Statements, the first one\'s word stands',
  'C9:trusted-party-unnamed': 'the trusted party a rail Module rests on is not named',
  'C10:first-hop-only': 'only the first hop is read',
  'C10:last-named': 'the last hop that fails is named, not the first',
  'C10:other-orders-statements': 'where no Statement of this order names the payment, one made within another order does',
  'C10:unheld-beyond-ignored': 'that the onward invoice serves Terms not held is not said',
  'C11:hop-from-payee': 'the hop where a route stops is counted from the final payee',
  'C11:first-order-named': 'the order the payer holds is named, whichever failed',
  'C11:any-route-counts': 'the refund route in anyone\'s receipt counts',
  'C11:no-route-counts': 'no refund route counts, the payer\'s own neither',
  'C11:signer-alone': 'the payer\'s receipt is told by its signer, for an agreement too',
  'C11:bringer-is-payer': 'where the invoice names no payer, whoever brought the receipt in is the payer',
  'C11:refund-meets': 'a refund of the price meets the service\'s obligation',
  'C12:none-required': 'no act need be shown to anyone',
  'C12:to-the-final-payee': 'the acts of the payment in are shown to the final payee',
  'C13:rule-off': 'one payment may serve two orders',
  'C13:by-invoice-alone': 'two orders that name one invoice share the doubt, whoever\'s Statement names the payment, as draft 2 said',
  'C13:by-receipt': 'two receipts of one payment are two payments',
  'C13:any-order-claims': 'an order that is not valid claims a payment too',
};
const WIDE = {
  'C8:nothing-before-the-payer': 'it moves every case in which the service paid on and the payer\'s obligation is not met, whatever rule stopped that one',
  'C7:waits-for-the-invoice-end': 'no case but C64 holds an invoice end, so it moves every case in which an obligation is met',
};
const NAMES = Object.keys(MUTANTS);

const canon = (v) => JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((y) => [y, x[y]])) : x));
const eq = (a, b) => canon(a) === canon(b);
const uint = (n) => Number.isSafeInteger(n) && n >= 0;
const hash = (h) => typeof h === 'string' && /^[a-z]+-/.test(h);

// ---------- the text's rules ----------

const cmipOf = (terms) => terms.fields[4][1][0];
const params = (terms) => terms.fields[4][1][1];
const maker = (a) => a.for || a.signer;
const up = (a, b) => (a + b - 1n) / b;

// C2, a rate statement's form: null where it is one of this cMIP's
function rateFault(p, is) {
  const keys = Object.keys(p || {}).join();
  if (keys !== '0,1,2,3,4' && !(is('C2:range-optional') && keys === '0,1,2,3')) return 'its keys';
  for (const side of [p[0], p[1]]) if (!Array.isArray(side) || side.length !== 2 || !side.every(hash)) return 'a side';
  const pair = (x) => Array.isArray(x) && x.length === 2 && x.every(uint);
  if (!pair(p[2]) || !p[2][0] || !p[2][1]) return 'its rate';
  if (!pair(p[3]) || (p[3][1] > 1000000 && !is('C2:fee-unbounded'))) return 'its fee';
  if (p[4] && (!pair(p[4]) || p[4][0] > p[4][1])) return 'its range';
  if (eq(p[0], p[1]) && !is('C2:same-side-accepted')) return 'its two sides are one';
  if (p[0][0] === p[1][0] && !eq(p[0], p[1]) && is('C2:same-unit-refused')) return 'its two units are one';
  return null;
}
const orderForm = (p, is = () => false) => (['5,6', '5,6,7'].includes(Object.keys(p || {}).join()) || (is('C2:extra-key-ignored') && /^5,6,/.test(Object.keys(p || {}).join()))) && hash(p[5]) && hash(p[6]) && (p[7] === undefined || uint(p[7]));

// C3 and C4: the price of an onward amount, or why there is none
function priced(p, [unit, value], is) {
  if (unit !== p[1][0] && !is('C4:unit-ignored')) return { none: 'the unit' };
  const [min, max] = p[4] || [0, Number.MAX_SAFE_INTEGER];
  const ends = is('C4:ends-outside');
  if ((ends ? value <= min : value < min) && !is('C4:minimum-ignored')) return { none: 'the range' };
  if ((ends ? value >= max : value > max) && !is('C4:maximum-ignored')) return { none: 'the range' };
  const [num, den] = p[2].map(BigInt), [fixed, ppm] = p[3].map(BigInt), Y = BigInt(value), M = 1000000n;
  const base = is('C3:round-down') ? (Y * den) / num : up(Y * den, num);
  if (is('C3:fee-on-price') && ppm < M) return { price: Number(up((base + fixed) * M, M - ppm)) };
  const share = is('C3:fee-round-down') ? (base * ppm) / M : up(base * ppm, M);
  return { price: Number(base + fixed + share) };
}

function read(c, name) {
  const is = (n) => n === name;
  const acts = new Map(c.acts.map((a) => [a.id, a]));
  const held = (id) => acts.get(id);
  const ofType = (t) => c.acts.filter((a) => a.type === t);

  // Agreements' answer on an act made for an agreement, by hand (5.12.1, 5.12.2)
  const inName = (a) => {
    if (!a.for) return { ok: true };
    const g = (c.agreements_answers || {})[a.for];
    if (!g) { note(`${c.id}: ${a.id} is made for ${a.for}, and the case gives no answer of Agreements`); return { ok: true }; }
    if (g.terms !== 'held') return is('C9:agreement-unheld-taken') ? { ok: true } : { unheld: a.for };
    const w = g.acts[a.id];
    if (w === undefined) note(`${c.id}: Agreements' answer on ${a.id} is not given`);
    return w === 'valid' || w === undefined ? { ok: true } : { no: w };
  };

  // C1, C2, C5 with C4 and C3: whether an order stands, or what stops it
  function orderFault(o) {
    const p = params(o);
    const broken = (answer, breaks, act, rule) => ({ answer, breaks, act, rule });
    const lacking = (act, rule) => ({ answer: 'unchecked', lacking: act, act, rule });
    const invalid = is('C2:shown') ? 'shown' : 'invalid';
    if (!orderForm(p, is)) return broken(invalid, 'the form of its parameters', o.id, 'C2');
    if (!is('C2:needs-not-asked')) {
      if (!o.fields[22]) return broken(invalid, 'a need: `amount`', o.id, 'C2');
      for (const id of [p[5], p[6]]) if (!(o.fields[5] || []).includes(id)) return broken(invalid, `a need: \`relies_on\`, naming ${id}`, o.id, 'C2');
      if (p[7] !== undefined && !o.fields[9]) return broken(invalid, 'a need: `anchoring`', o.id, 'C2');
    }
    const r = held(p[5]), n = held(p[6]);
    for (const a of [o, r]) {
      const own = a ? inName(a) : { ok: true };
      if (own.unheld) return lacking(own.unheld, 'C9');
      if (own.no) return broken('not valid', 'whose act it is', a.id, 'C9');
    }
    for (const [id, a] of [[p[5], r], [p[6], n]]) if (!a) return is('C1:unheld-is-no') ? broken('not valid', 'the acts it names', id, 'C1') : lacking(id, 'C1');
    const wrong = is('C1:wrong-kind-shown') ? 'shown' : 'not valid';
    if (r.type !== 'Terms' || (cmipOf(r) !== THIS && !is('C1:other-cmip-read')) || orderForm(params(r))) return broken(wrong, 'the acts it names', r.id, 'C1');
    if (n.type !== 'Invoice') return broken(wrong, 'the acts it names', n.id, 'C1');
    if (rateFault(params(r), is)) return broken(is('C2:shown') ? 'shown' : 'not valid', 'the rate statement', r.id, 'C2');
    const [aUnit, aValue] = o.fields[22] || [], [yUnit] = n.fields[1], rp = params(r);
    const same = is('C5:signer-not-maker') ? r.signer === o.signer : maker(r) === maker(o) && !r.for === !o.for;
    if (!same && !is('C5:maker-not-compared')) return broken('not valid', 'the maker', o.id, 'C5');
    if ((yUnit !== rp[1][0] || aUnit !== rp[0][0]) && !is('C5:unit-not-compared')) return broken('not valid', 'the unit', o.id, 'C5');
    const out = priced(rp, n.fields[1], is);
    if (out.none) return broken('not valid', out.none, o.id, 'C4');
    if (aValue !== out.price && !(is('C5:at-least-the-price') && aValue > out.price) && !(is('C5:at-most-the-price') && aValue < out.price) && !is('C5:price-mistake-stands')) return broken('not valid', 'the price', o.id, 'C5');
    return null;
  }

  // C6: why an invoice that serves the order is not the hop's; null where it is
  function invoiceFault(i, o) {
    const own = inName(i);
    if (own.no && !is('C6:power-not-asked')) return 'it does not count in the service\'s name (Agreements, 5.12.2)';
    const payee = is('C6:signer-is-payee') ? o.signer : maker(o);
    if (i.fields[0] !== payee && !is('C6:any-payee')) return 'its payee is not the service (C6)';
    if (!eq(i.fields[1], o.fields[22]) && !is('C6:any-amount')) return 'its amount is not the order\'s (C6)';
    return null;
  }

  const settled = (i) => ofType('Invoice end').some((e) => {
    const r = held(e.fields[1]);
    return e.fields[0] === i.id && maker(e) === i.fields[0] && r && r.type === 'Receipt' && r.fields[11] === i.id && r.fields[4][1] >= i.fields[1][1];
  });
  const sideOf = (r, i) => (maker(r) === i.fields[0] ? 'payee' : i.fields[2] && maker(r) === i.fields[2] ? 'payer' : 'neither');

  // C7, C8 and C9: what one receipt is to one invoice. What fails for certain is said first, then what is not known.
  function judge(r, i, module, rule) {
    const nothing = (why) => ({ word: 'nothing', why });
    const spec = MODULES[r.fields[0]], said = (c.module_answers || {})[r.fields[1]];
    const [k, paid, pos] = r.fields[10], a = held(paid);
    const hand = { b: 'holds', c: 'holds', ...((c.rule_5_by_hand || {})[r.id] || {}) };
    const lack = (act) => (is('C9:unheld-is-no') ? nothing(`${act} is not held`) : { word: 'unchecked', act, reason: 'not held' });
    const waits = () => ({ word: 'unchecked', act: r.id, reason: `the rail Module's word is ${said.word}` });
    let entry = null, amount = r.fields[4];
    if (is('C9:doubt-first') && said && ['pending', 'unknown'].includes(said.word)) return waits();
    if (a) {
      const vault = k === 1 && ((a.declarations || []).find((d) => d.kind === VAULT) || {}).value;
      if ((k === 0 && a.type !== 'Payee pointer') || (k === 1 && !vault)) return nothing('its `paid` names an act of another kind (Money, rule 5)');
      const at = k === 0 ? a.fields[3][pos] : vault[pos];
      if (!at) return nothing('its `paid` names a position its list does not have (Money, rule 5)');
      entry = k === 0 ? at : at.slice(1);
      if (entry[0] !== r.fields[0]) return nothing('its rail Module is not the entry\'s (Money, rule 5(a))');
      if (k === 1 && at[0] !== amount[0] && !is('C8:vault-unit-not-compared')) return nothing('the vault entry it names is of another unit (Money, rule 5(a))');
      if (k === 1 && is('C8:no-vault')) return nothing('a vault entry');
      if ((k === 0 ? a.fields[0] : a.identity) !== i.fields[0] && !is('C8:paid-to-anyone')) return nothing(`not paid to an entry of the invoice's payee (${rule})`);
    }
    if (hand.c === 'not valid' && !is('C8:rule-5-not-read')) return nothing('not the entry the payee\'s routing gives (Money, rule 5(c), by hand)');
    if (said) {
      if (said.word === 'invalid') return nothing('the rail Module\'s word is invalid (Money, rule 9)');
      if (said.word !== 'valid' && is('C9:pending-is-no')) return nothing('no payment');
      if (said.amount && !eq(said.amount, amount)) {
        if (!is('C8:module-amount-read')) return nothing('its amount is not the one the rail Module states (Money, rule 9)');
        amount = said.amount;
      }
      if (entry && said.entry && said.entry !== entry[1]) return nothing('the rail Module states another entry as paid (Money, rule 5(a))');
    }
    const own = inName(r), whose = a && k === 0 ? inName(a) : { ok: true };
    if (own.no || whose.no) return nothing('it does not count in the name it is made in (Agreements, 5.12.2)');
    if (r.fields[0] !== module && !is(`${rule}:any-rail`)) return nothing(`on another rail Module than the rate's (${rule})`);
    if (amount[0] !== i.fields[1][0]) return nothing(`in another unit than the invoice's (${rule})`);
    if (amount[1] < i.fields[1][1] && !is(`${rule}:amount-not-compared`)) return { ...nothing(`moved less than the invoice asks (${rule})`), moved: amount[1] };
    if (amount[1] > i.fields[1][1] && rule === 'C7' && is('C7:excess-refused')) return nothing('moved more than the invoice asks');

    if (!spec || !spec.spec_held) return lack(r.fields[0]);
    if (!a) return lack(paid);
    if (own.unheld || whose.unheld) return lack(own.unheld || whose.unheld);
    if (!said) { note(`${c.id}: no answer of the rail Module on ${r.id}`); return lack(r.fields[1]); }
    if (said.word !== 'valid') return waits();
    if (hand.b === 'disowned') return is('C9:disowned-is-no') ? nothing('disowned') : { word: 'disputed', act: paid, reason: 'disowned by its owner\'s rotation', named: [...hand.named, r.id] };
    if (hand.b === 'not shown' && !is('C9:order-ignored')) return { word: 'not shown', act: r.id, reason: 'no order shown against a later pointer (Money, rule 5(b))', named: hand.named };
    const side = sideOf(r, i), bound = spec.fields[13].includes(1);
    if (!bound && side !== 'payer' && !(side === 'payee' && i.fields[2]) && !is('C9:purpose-ignored')) return { word: 'not shown', act: r.id, reason: 'what was paid for is not shown (Money, rule 11)' };
    if (is('C7:waits-for-the-invoice-end') && !settled(i)) return { word: 'not shown', act: r.id, reason: 'no invoice end' };
    return { word: 'met', act: r.id, payment: said.payment, trusted: said.trusted_party };
  }

  // the record the order names, as the anchoring cMIP answers, by hand
  const recordOf = (o) => (o.fields[9] && !(is('C9:record-only-with-deadline') && params(o)[7] === undefined) ? c.anchoring_answers || note(`${c.id}: ${o.id} names a record, and the case gives no answer of the anchoring cMIP`) || { points: {} } : null);

  // C7 and C8: one obligation of an order
  function obligation(of, o, pays) {
    const rule = of === 'payer' ? 'C7' : 'C8', rp = params(held(params(o)[5])), record = recordOf(o), qualifier = record ? 'as anchored' : 'as shown';
    const onward = held(params(o)[6]);
    const serving = ofType('Invoice').filter((i) => i.fields[3] === o.id);
    const faults = Object.fromEntries(serving.map((i) => [i.id, invoiceFault(i, o)]));
    const targets = of === 'service' ? [onward] : serving.filter((i) => !faults[i.id] && !(is('C6:only-the-one-asked') && i.id !== pays));
    const target = (id) => targets.find((i) => i.id === id);
    const fails = {}, notValid = {}, leftOut = [], placed = [], unplaced = [], refunds = [], namedHere = new Set();

    const all = ofType('Statement').filter((s) => s.fields[9]), mine = all.filter((s) => s.fields[1] === o.id);
    const names = (s) => { const r = held(s.fields[9]); return Boolean(r && r.type === 'Receipt' && target(r.fields[11])); };
    const within = is('C10:other-orders-statements') && !mine.some(names) ? [...mine, ...all.filter((s) => !mine.includes(s) && names(s))] : mine;
    const elsewhere = new Set(ofType('Statement').map((s) => s.fields[9]));
    for (const s of within) {
      const r = held(s.fields[9]);
      namedHere.add(s.fields[9]);
      if (inName(s).no) continue;
      if (r && r.type !== 'Receipt') { if (!is('C9:settlement-not-checked')) notValid[s.id] = 'its `settlement` names a held act that is no receipt (Agreements, 5.10.1)'; continue; }
      if (record && record.points[s.id] === undefined && !is('C9:unanchored-statement-counts')) { if (!r || target(r.fields[11])) leftOut.push(s.id); continue; }
      if (!r) { if (!is('C9:unheld-is-no')) unplaced.push({ word: 'unchecked', act: s.fields[9], reason: 'not held' }); continue; }
      if (r.fields[10][0] === 2) { refunds.push({ s, r }); continue; }
      const i = target(r.fields[11]);
      if (i) placed.push({ ...judge(r, i, rp[of === 'payer' ? 0 : 1][1], rule), s: s.id, r, i });
      else if (of === 'payer' && faults[r.fields[11]]) fails[r.fields[11]] = faults[r.fields[11]];
      else if (of === 'payer' && !held(r.fields[11]) && !is('C9:unheld-is-no')) unplaced.push({ word: 'unchecked', act: r.fields[11], reason: 'not held' });
      else if (of === 'service' && held(r.fields[11]) && held(r.fields[11]).fields[3] !== o.id) {
        const j = held(r.fields[11]), spare = r.fields[4][1] - j.fields[1][1];
        if (is('C8:one-payment-several-invoices') && j.fields[0] === onward.fields[0] && r.fields[4][0] === onward.fields[1][0] && spare >= onward.fields[1][1]) placed.push({ word: 'met', act: r.id, s: s.id, r, i: onward });
        else fails[r.id] = 'it answers another invoice (C8)';
      }
    }
    if (is(`${rule}:unnamed-counts`)) for (const r of ofType('Receipt')) if (target(r.fields[11]) && !elsewhere.has(r.id)) placed.push({ ...judge(r, target(r.fields[11]), rp[of === 'payer' ? 0 : 1][1], rule), s: null, r, i: target(r.fields[11]) });
    if (rule === 'C8') for (const f of placed) if (f.word === 'met') {
      if (is('C8:only-the-service-brings-it') && maker(f.r) !== maker(o)) Object.assign(f, { word: 'nothing', why: 'brought in by another' });
      if (is('C8:only-the-service-names-it') && maker(held(f.s)) !== maker(o)) Object.assign(f, { word: 'nothing', why: 'named by another' });
      if (is('C8:late-does-not-meet') && deadline(o, record, f.s)?.answer === 'late') Object.assign(f, { word: 'nothing', why: 'late' });
      if (f.word === 'met') claims(o, onward, f);
    }
    if (is(`${rule}:sums`) && !placed.some((f) => f.word === 'met')) {
      const short = placed.filter((f) => f.moved);
      if (short.length > 1 && short.reduce((n, f) => n + f.moved, 0) >= short[0].i.fields[1][1]) Object.assign(short[0], { word: 'met', act: short[0].r.id });
    }
    for (const f of placed) if (f.word === 'nothing') fails[f.r.id] = f.why;

    const list = [...placed, ...unplaced];
    const pick = is('C9:first-word-stands') ? (list[0] && list[0].word !== 'nothing' ? list[0] : undefined) : ['met', 'unchecked', 'disputed', 'not shown'].map((w) => list.find((f) => f.word === w)).find(Boolean);
    const others = Object.fromEntries(placed.filter((f) => f !== pick && f.word !== 'nothing').map((f) => [f.r.id, f.word]));
    const beside = {};
    const put = (k, v) => { if (v !== undefined && v !== null && !(typeof v === 'object' && !Object.keys(v).length)) beside[k] = v; };
    put('fails', fails); put('others', others);
    const result = { of, pays };
    if (pick && pick.word === 'met') {
      result.pays = pick.i.id;
      Object.assign(result, { answer: is('C7:settled-in-place-of-met') && settled(pick.i) ? 'settled' : 'met', qualifier, on: { statement: pick.s, receipt: pick.r.id, module: pick.r.fields[0] } });
      if (pick.trusted && !is('C9:trusted-party-unnamed')) result.on.trusted_party = pick.trusted;
      put('settled', settled(pick.i) ? 'settled' : 'not settled');
      if (of === 'service') {
        put('service_paid', onward.fields[2] === maker(o) && !is('C8:service-never-shown') ? 'shown' : 'not shown');
        put('other_orders', pick.others);
        put('deadline', deadline(o, record, pick.s));
      }
    } else if (pick) {
      Object.assign(result, { answer: pick.word, because: { act: pick.act, reason: pick.reason, ...(pick.named ? { named: pick.named } : {}), ...pick.more } });
      if (pick.more) delete result.because.act;
    } else {
      Object.assign(result, { answer: 'not met', qualifier });
      put('unnamed', ofType('Receipt').filter((r) => r.fields[10][0] !== 2 && target(r.fields[11]) && !namedHere.has(r.id)).map((r) => r.id));
      put('left_out', leftOut); put('not_valid', notValid);
      if (is('C8:absence-is-not-shown') && of === 'service' && !Object.keys(beside).length && !refunds.length) result.answer = 'not shown';
      if (of === 'service') put('deadline', deadline(o, record, null));
    }
    if (Object.keys(beside).length) result.beside = beside;
    const stop = result.answer === 'met' || result.answer === 'settled' ? null
      : result.answer !== 'not met' ? { act: pick ? pick.act : pays, rule: pick && pick.rule ? pick.rule : 'C9' }
        : { act: pays, rule: of === 'payer' && faults[pays] ? 'C6' : rule };
    return { result, stop, on: pick && pick.word === 'met' ? pick.r : null, answers: pick && pick.word === 'met' ? pick.i : null, refunds };
  }

  // C8: the deadline, beside the word
  function deadline(o, record, statement) {
    let span = params(o)[7];
    if (!record) return undefined;
    if (span === undefined && is('C8:due-at-once') && !statement) span = 0;
    if (span === undefined) return undefined;
    const point = record.points[o.id] + span;
    if (statement) { const p = Math.max(record.points[statement], record.points[o.id]); return { point, answer: p < point || (p === point && !is('C8:own-point-late')) ? 'in time' : 'late' }; }
    if (record.read_to === null) return is('C8:reach-not-asked') ? { point, answer: 'not passed', read_to: null } : { point, answer: 'not shown', module: record.module };
    const passed = record.read_to > point || (record.read_to === point && is('C8:reach-at-the-point'));
    return { point, answer: passed && !is('C8:never-passed') ? 'passed' : 'not passed', read_to: record.read_to };
  }

  // C13: another order held that names the same onward invoice, and whether a Statement within it names the same payment
  function claims(o, onward, f) {
    if (is('C13:rule-off')) return;
    const orders = ofType('Terms').filter((t) => t.id !== o.id && cmipOf(t) === THIS && orderForm(params(t)) && params(t)[6] === onward.id && (is('C13:any-order-claims') || !orderFault(t)));
    const paymentOf = (r) => { const s = (c.module_answers || {})[r.fields[1]]; return is('C13:by-receipt') ? r.id : s && s.payment; };
    const claiming = [];
    for (const t of orders) for (const s of ofType('Statement')) {
      const r = s.fields[1] === t.id && held(s.fields[9]);
      if (r && r.type === 'Receipt' && r.fields[11] === onward.id && paymentOf(r) === paymentOf(f.r)) claiming.push([t.id, s.id]);
    }
    if (claiming.length || (is('C13:by-invoice-alone') && orders.length)) {
      const all = claiming.length ? claiming.map((x) => x[0]) : orders.map((t) => t.id);
      Object.assign(f, { word: 'not shown', act: onward.id, rule: 'C13', more: { reason: 'one payment, two orders', payment: (c.module_answers[f.r.fields[1]] || {}).payment, orders: [o.id, ...new Set(all)], statements: [f.s, ...claiming.map((x) => x[1])] } });
    } else if (orders.length) f.others = orders.map((t) => t.id);
  }

  // one order of the route
  function readOrder(o, pays) {
    const out = { order: o.id, service: maker(o) };
    const fault = orderFault(o);
    if (fault) {
      const { answer, breaks, lacking, act, rule } = fault;
      return { out: { ...out, answer, ...(breaks ? { breaks } : { lacking }), obligations: answer === 'unchecked' ? 'unchecked' : 'none' }, stops: [{ act, rule }], end: true };
    }
    out.answer = 'valid';
    const record = recordOf(o);
    if (record && record.points[o.id] === undefined && !is('C9:unanchored-read')) {
      const none = (of, i) => ({ of, pays: i, answer: 'not shown', qualifier: 'as anchored', because: { act: o.id, reason: 'not yet anchored' } });
      return { out: { ...out, obligations: [none('payer', pays), none('service', params(o)[6])] }, stops: [{ obligation: 'payer', act: o.id, rule: 'C9' }, { obligation: 'service', act: o.id, rule: 'C9' }] };
    }
    const payer = obligation('payer', o, pays), service = obligation('service', o, params(o)[6]);
    const stops = [];
    if (payer.stop) stops.push({ obligation: 'payer', ...payer.stop });
    out.obligations = [payer.result];

    // C11: the refund route, and the refund, beside a service's obligation not met
    if (service.result.answer === 'not met' && payer.on) {
      const beside = service.result.beside || {}, r = payer.on, asked = payer.answers.fields[2];
      if (r.fields[13]) {
        const by = is('C11:signer-alone') ? r.signer : maker(r);
        const counts = !is('C11:no-route-counts') && (is('C11:any-route-counts') || (asked ? by === asked && !!inName(r).ok : is('C11:bringer-is-payer')));
        beside.refund_route = { receipt: r.id, counts };
      }
      for (const back of ofType('Receipt').filter((x) => x.fields[10][0] === 2 && x.fields[10][1] === r.id)) {
        const said = c.module_answers[back.fields[1]], i = held(back.fields[11]);
        const good = said.word === 'valid' && eq(said.amount, back.fields[4]) && r.fields[13] && eq([back.fields[0], said.entry], r.fields[13]) && i && i.fields[0] === asked;
        if (!good) note(`${c.id}: ${back.id} is no refund of ${r.id} as Money's rule 16 has it`);
        beside.refund = { receipt: back.id, of: r.id };
        if (is('C11:refund-meets') && service.refunds.some((x) => x.r === back)) { service.result.answer = 'met'; service.stop = null; }
      }
      if (Object.keys(beside).length) service.result.beside = beside;
    }

    // C8: when it opens, and what it takes from the payer's word
    if (((service.result.answer === 'not met' && !is('C8:owed-from-signing')) || is('C8:nothing-before-the-payer')) && payer.result.answer === 'not met') out.not_yet_owed = 'service';
    else {
      if (service.result.answer === 'not met' && !payer.on && payer.result.answer !== 'not met' && !is('C8:own-word-in-doubt')) {
        service.result = { of: 'service', pays: service.result.pays, answer: payer.result.answer, because: { act: pays, reason: 'whether it is owed rests on the payer\'s obligation' } };
        service.stop = { act: pays, rule: 'C8' };
      }
      out.obligations.push(service.result);
      if (service.stop) stops.push({ obligation: 'service', ...service.stop });
    }
    return { out, stops };
  }

  const ask = {
    price({ rate, onward }) {
      const r = held(rate);
      if (!r) return is('C1:unheld-is-no') ? { answer: 'not valid', price: null, stops_at: { act: rate, rule: 'C1' } } : { answer: 'unchecked', price: null, lacking: rate, stops_at: { act: rate, rule: 'C1' } };
      if (cmipOf(r) !== THIS && !is('C1:other-cmip-read')) return { answer: 'unchecked', price: null, lacking: cmipOf(r), stops_at: { act: rate, rule: 'C1' } };
      if (rateFault(params(r), is)) return { answer: is('C2:shown') ? 'shown' : 'invalid', price: null, stops_at: { act: rate, rule: 'C2' } };
      const out = priced(params(r), onward, is);
      return out.none ? { answer: 'shown', price: null, stops_at: { act: rate, rule: 'C4' } } : { answer: 'shown', price: [params(r)[0][0], out.price] };
    },

    obligations({ invoice }) {
      const asked = held(invoice), first = asked.fields[3], t = held(first);
      const top = (answer, lacking) => ({ orders: [], answer, ...(answer === 'unchecked' ? { lacking } : {}), stops_at: { act: first, rule: 'C1' } });
      if (!t) return top(is('C1:unheld-is-no') ? 'not valid' : 'unchecked', first);
      if (cmipOf(t) !== THIS && !is('C1:other-cmip-read')) return top('unchecked', cmipOf(t));
      // C10: from the payer, each order's onward invoice leading to the next
      const route = [];
      let o = t, pays = invoice, beyond = null;
      while (o) {
        const r = readOrder(o, pays);
        route.push(r);
        if (r.end || is('C10:first-hop-only') || route.length > c.acts.length) break;
        const onward = held(params(o)[6]), next = onward.fields[3];
        pays = onward.id;
        if (next && !held(next)) { if (!is('C10:unheld-beyond-ignored')) beyond = { act: next, answer: 'unchecked', reason: 'not held' }; break; }
        o = next && cmipOf(held(next)) === THIS ? held(next) : null;
      }
      // C11: the hop, the service, the order, the act and the rule
      const hop = (n) => (is('C11:hop-from-payee') ? route.length - 1 - n : n);
      const stops = route.flatMap((r, n) => r.stops.map((s) => { const at = is('C11:first-order-named') ? route[0].out : r.out; return { hop: hop(n), service: at.service, order: at.order, ...s }; }));
      const stop = is('C10:last-named') ? stops.find((s) => s.hop === stops[stops.length - 1].hop) : stops[0];
      return { orders: route.map((r, n) => ({ hop: n, ...r.out })), stops_at: stop || null, ...(beyond ? { beyond } : {}) };
    },

    disclosure({ invoice, role, act }) {
      const hopInvoice = held(invoice), o = held(hopInvoice.fields[3]), onward = params(o)[6];
      const receiptOf = (id) => ofType('Receipt').find((r) => r.fields[11] === id);
      const naming = (id) => (ofType('Statement').find((s) => s.fields[9] === id) || {}).id;
      const later = 'never required; the payer that wants the service held to its obligation gives them to it';
      const table = {
        rate: [params(o)[5], ['payer'], 'before ordering'],
        order: [o.id, ['payer'], 'before paying'],
        'hop invoice': [hopInvoice.id, ['payer'], 'before paying'],
        'onward invoice': [onward, ['service'], 'before the service prices'],
        'onward receipt': [receiptOf(onward).id, ['payer'], 'a receipt the service signed, once signed; one another signed, only where its signer gave it to the service'],
        'onward statement': [naming(receiptOf(onward).id), ['payer'], 'once signed'],
        'hop receipt': [receiptOf(hopInvoice.id).id, [], later],
        'payer statement': [naming(receiptOf(hopInvoice.id).id), [], later],
      };
      if (!table[role] || table[role][0] !== act) note(`${c.id}: ${act} is not the ${role} of this route`);
      let to = table[role][1];
      if (is('C12:none-required')) to = [];
      if (is('C12:to-the-final-payee') && ['hop receipt', 'payer statement'].includes(role)) to = ['final payee'];
      return { must_show_to: to, when: table[role][2], conformance: 'client' };
    },
  };
  if (!ask[c.question.ask]) return { answer: 'no such question' };
  return ask[c.question.ask](c.question);
}

// ---------- the vectors' own form ----------

function faultOf(a, c) {
  const types = TYPES[a.layer];
  if (!types || types[a.type] !== a.type_number) return `${a.type} is not type ${a.type_number} of ${a.layer}`;
  if (a.layer === 'Identity') {
    if (!hash(a.identity) || !uint(a.position)) return 'a chain act without its identity or its place';
    for (const d of a.declarations) if (d.spec !== 'MONEY' || d.kind !== VAULT || d.kind_name !== 'vault' || !d.value.every((v) => v.length === 3 && v.every(hash))) return 'a declaration outside the form of a vault';
    return null;
  }
  const f = a.fields, table = FIELDS[a.type], held = (id) => c.acts.find((x) => x.id === id);
  for (const k of Object.keys(f)) if (!table[k]) return `${a.type} has no field ${k} here`;
  for (const [k, [n, need]] of Object.entries(table)) if (need && f[k] === undefined) return `${a.type} lacks ${n}`;
  const amount = (x) => Array.isArray(x) && x.length === 2 && x[0].startsWith('unit-') && uint(x[1]);
  const railForm = (x) => Array.isArray(x) && x.length === 2 && x[0].startsWith('mod-') && x[1].startsWith('addr-');
  const socket = (x) => Array.isArray(x) && x.length === 2 && x[0].startsWith('cmip-');
  if (a.type === 'Terms') {
    if (!Array.isArray(f[4]) || !hash(f[4][0]) || !socket(f[4][1])) return 'body is not [words, socket]';
    if (!f[2].every((p) => (p[0] === 0 && hash(p[1])) || (p[0] === 1 && socket(p[1][2])))) return 'a party outside its form';
    if (!f[3].every((n) => f[2][n] && f[2][n][0] === 0)) return 'authors names no signer';
    if (!a.for && !f[2].some((p) => p[0] === 0 && p[1] === a.signer)) return 'its signer is no party';
    if (a.for && !f[6]) return 'made for an agreement, with no completion to say whose it is';
    if (f[5] && canon(f[5]) !== canon([...new Set(f[5])].sort())) return 'relies_on is not a set in order';
    if (f[19].length) return 'previous is not []';
    if (f[22] && !amount(f[22])) return 'amount outside its form';
  }
  if (a.type === 'Statement') {
    if (!Object.values(KINDS).includes(f[2]) && !socket(f[2])) return 'a kind outside its form';
    if ((f[12] !== undefined) !== (f[2] === KINDS.assent)) return 'role stands on an assent that fills one, and only there';
    const t = held(f[1]);
    if (t && f[12] !== undefined && (t.fields[2][f[12]] || [])[0] !== 1) return 'role names no role';
    const before = f[6][0] && held(f[6][0]);
    if (before && (before.signer !== a.signer || (before.id !== f[1] && before.fields[1] !== f[1]))) return 'previous is not its signer\'s act within the same agreement';
    if (!f[6].length && t && t.signer === a.signer) return 'previous is [] though its signer made the Terms';
  }
  if (a.type === 'Payee pointer') {
    if (!f[3].length || !f[3].every(railForm)) return 'a rail outside its form';
    if (maker(a) !== f[0]) return 'not its payee\'s own';
    if ((f[1] > 1) !== !!f[2]) return 'version and previous do not agree';
  }
  if (a.type === 'Invoice') {
    if (!amount(f[1]) || maker(a) !== f[0]) return 'its amount, or whose it is';
    if (!f[3] && !f[4]) return 'it reaches no text';
  }
  if (a.type === 'Receipt') {
    const p = f[10];
    if (!amount(f[4]) || !(((p[0] === 0 || p[0] === 1) && p.length === 3 && uint(p[2])) || (p[0] === 2 && p.length === 2))) return 'its amount or its paid outside the form';
    if (f[13] && !railForm(f[13])) return 'its refund route outside the form';
  }
  if (a.type === 'Invoice end') { const i = held(f[0]); if (!i || maker(a) !== i.fields[0]) return 'not signed by the payee of the invoice it closes'; }
  return null;
}

const numbers = { 'Agreements types': TYPES.Agreements, 'Statement kinds of the core': KINDS, 'Money types': TYPES.Money, 'Money declarations, by kind': { vault: VAULT }, 'Identity types used here': TYPES.Identity, 'Tasks used here': TASKS };
if (!eq(file.numbers, numbers)) problems.push('"numbers" of the vectors and of this checker differ');
const fieldNames = Object.fromEntries(Object.entries(FIELDS).map(([t, f]) => [`${t} (type ${(TYPES.Agreements[t] ?? TYPES.Money[t])})`, Object.fromEntries(Object.entries(f).map(([k, [n]]) => [k, n]))]));
if (!eq(file.field_names, fieldNames)) problems.push('"field_names" of the vectors and of this checker differ');

const count = {};
for (const c of file.cases) {
  if (new Set(c.acts.map((a) => a.id)).size !== c.acts.length) note(`${c.id}: an act id stands twice`);
  for (const a of c.acts) {
    count[a.type] = (count[a.type] || 0) + 1;
    const fault = faultOf(a, c);
    if (fault) note(`${c.id}: ${a.id}: ${fault}`);
    if (a.signer && !file.identities[a.signer]) note(`${c.id}: ${a.signer} is no identity of the list`);
    if (a.for && !file.agreements[a.for]) note(`${c.id}: ${a.for} is no agreement of the list`);
    if (a.type === 'Receipt') {
      const said = (c.module_answers || {})[a.fields[1]];
      if (!MODULES[a.fields[0]]) note(`${c.id}: ${a.fields[0]} is no Module of the list`);
      if (said && Object.keys(said).filter((k) => k !== 'reason').join() !== 'word,amount,entry,payment,trusted_party,commitment_carried') note(`${c.id}: the Module's answer on ${a.id} is not in the payment cMIP's shape`);
      if (said && ((MODULES[a.fields[0]].trusted_party || null) !== said.trusted_party)) note(`${c.id}: the trusted party of ${a.fields[0]} and of its answer differ`);
      if (said && !!said.commitment_carried !== MODULES[a.fields[0]].fields[13].includes(1)) note(`${c.id}: ${a.id}: a commitment carried on a rail that binds none, or lacking on one that does`);
    }
  }
  for (const r of [c.rule, ...(c.also || []), ...(c.together || [])]) if (!RULES.includes(r)) note(`${c.id} names ${r}, no rule of the text`);
}

// ---------- the run ----------

if (IN_PLACE !== null && !MUTANTS[IN_PLACE]) { console.error(`no such mutant: ${IN_PLACE}\n  ${NAMES.join('\n  ')}`); process.exit(2); }
const run = (c, name) => { try { return canon(read(c, name)); } catch (e) { return name === IN_PLACE || name === null ? `threw: ${e.message}` : 'threw'; } };

const table = {};
const part = text.split(/^### Cases two rules decide together\s*$/m)[1] || '';
for (const m of part.split(/^#{2,3} /m)[0].matchAll(/^\| case (C\d+) \| ([C\d, ]+) \| (.+) \|$/gm)) table[m[1]] = { rules: m[2].split(',').map((x) => x.trim()), reason: m[3].trim() };

const killed = Object.fromEntries(NAMES.map((n) => [n, 0]));
const casesOf = Object.fromEntries(RULES.map((r) => [r, []]));
const words = {};
let match = 0;
for (const c of file.cases) {
  const asText = run(c, null), base = IN_PLACE === null ? asText : run(c, IN_PLACE);
  const moves = {};
  for (const n of NAMES) if (n !== IN_PLACE && run(c, n) !== asText) { killed[n]++; const [r, m] = n.split(':'); if (!WIDE[n] || r === c.rule) (moves[r] ||= []).push(m); }
  if (casesOf[c.rule]) casesOf[c.rule].push(c.id);
  const why = [];
  if (base !== canon(c.expected)) why.push(`expected ${canon(c.expected)}\n         got      ${base}`);
  if (!moves[c.rule]) why.push(`${c.rule} does not move it`);
  const others = Object.keys(moves).filter((r) => r !== c.rule).sort(), declared = [...(c.together || [])].sort();
  if (!eq(others, declared)) why.push(`moved too by ${others.map((r) => `${r} (${moves[r].join(', ')})`).join('; ') || 'no other rule'}, "together" says ${declared.join(' ') || 'none'}`);
  const row = table[c.id];
  if (declared.length && !(row && eq(row.rules, [c.rule, ...declared]) && row.reason)) why.push('the text\'s table of cases two rules decide has no such row');
  if (!declared.length && row) why.push('the text\'s table has a row for a case that declares no second rule');
  if (!why.length) match++;
  const got = base.startsWith('threw') ? { answer: base } : JSON.parse(base);
  for (const o of got.orders || []) for (const b of Array.isArray(o.obligations) ? o.obligations : []) { const w = [b.answer, b.qualifier].filter(Boolean).join(', '); words[w] = (words[w] || 0) + 1; }
  const said = got.orders ? got.orders.map((o) => `${o.order} ${o.answer}${Array.isArray(o.obligations) ? `: ${o.obligations.map((b) => `${b.of} ${b.answer}`).join(', ')}${o.not_yet_owed ? ', service not yet owed' : ''}` : ''}`).join('; ') || got.answer
    : got.must_show_to ? `shown to ${got.must_show_to.join(' ') || 'no one'}` : `${got.answer}${got.price ? ` ${got.price.join(' ')}` : got.answer.startsWith('threw') ? '' : ', no price'}`;
  console.log(`${why.length ? 'MISMATCH' : 'match   '} ${c.id} [${c.rule}${declared.length ? '+' + declared.join('+') : ''}: ${(moves[c.rule] || ['nothing']).join(', ')}] ${said}`);
  for (const w of why) console.log(`         ${w}`);
}

const unkilled = NAMES.filter((n) => !killed[n] && n !== IN_PLACE);
for (const n of Object.keys(WIDE)) if (!file.cases.some((c) => c.rule === n.split(':')[0] && run(c, n) !== run(c, null))) note(`${n}, a wide mutant, moves no case of its own rule`);
for (const id of Object.keys(table)) if (!file.cases.some((c) => c.id === id)) note(`the text's table names case ${id}, which does not exist`);
const inText = [...text.matchAll(/^\*\*(C\d+)\. /gm)].map((m) => m[1]);
if (inText.join() !== RULES.join()) note(`the text's rules are ${inText.join(' ') || 'none'}, the checker's ${RULES.join(' ')}`);
for (const r of RULES) if (!casesOf[r].length) note(`${r} has no case`);
for (const r of RULES) if (!NAMES.some((n) => n.startsWith(`${r}:`))) note(`${r} has no mutant`);
const kept = file.cases.filter((c) => c.since_draft_2 !== 'new'), moved = { same: [], 'changed in the word': [], 'changed beside': [], changed: [] };
for (const c of kept) { const how = Object.keys(moved).reverse().filter((k) => c.since_draft_2.startsWith(k)).sort((x, y) => y.length - x.length)[0]; if (how) moved[how].push(c.id); else note(`${c.id}: since_draft_2 says neither same nor changed`); }

console.log(`\nCases by the rule each names: ${RULES.map((r) => `${r} ${casesOf[r].length}`).join(', ')}`);
for (const r of RULES) console.log(`  ${r}: ${casesOf[r].join(' ')}`);
console.log(`Rules of the text: ${inText.length}; with a case: ${RULES.filter((r) => casesOf[r].length).length}`);
console.log(`Obligations answered: ${Object.entries(words).sort().map(([w, n]) => `${w} ${n}`).join('; ')}`);
console.log(`Acts: ${Object.entries(count).map(([w, n]) => `${w} ${n}`).join(', ')}`);
console.log(`Draft 2's cases: ${kept.length} kept by id; ${Object.entries(moved).map(([k, v]) => `${k} ${v.length}${k === 'same' || !v.length ? '' : ` (${v.join(' ')})`}`).join('; ')}; new: ${file.cases.length - kept.length}`);
for (const [n, why] of Object.entries(WIDE)) console.log(`Wide mutant: ${n} moves ${killed[n]} cases: ${why}`);
console.log(`Mutants no case tells apart from the text: ${unkilled.join(', ') || 'none'}`);
if (IN_PLACE !== null) console.log(`Reading in the text's place: ${IN_PLACE}, ${MUTANTS[IN_PLACE]}`);
if (problems.length) console.log(`Problems:\n  ${problems.join('\n  ')}`);
console.log(`\n${file.cases.length} cases, ${match} match`);
console.log(`${NAMES.length} mutants over ${RULES.length} rules`);
process.exit(match === file.cases.length && !unkilled.length && !problems.length ? 0 : 1);
