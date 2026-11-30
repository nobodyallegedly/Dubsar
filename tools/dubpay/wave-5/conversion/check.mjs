#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// The checker of "Conversion by stated rate, draft 1" (reports/dubpay/wave-5/D/conversion-cmip.md).
// It checks the text against its vectors and verifies nothing of the core. It applies the text's rules
// C1 to C12 as code (the rate's rounding included) to each case, and compares the answer with the
// case's expected one. It checks no signature, no chain, no rail proof and no byte; it trusts every act
// a case lists, and reads the rail Module's answer and Money rule 5's result as the case gives them
// (stand-ins S-C6 and S-C7). Built on Money draft 15 (d0f77ae1), a draft, not a frozen core.
// No dependency. DubPay W5-D, 30 November 2026.
//
// Which rule decided a case. Every rule has one or more "mutants": the rule removed, or changed into a
// reading another session could take (MUTANTS below, each in plain words). For every case the checker
// runs the case once as the text says, then once under each mutant alone. A rule decided the case where
// at least one of its mutants changes the answer. A case matches only where (1) its answer is the
// expected one and (2) its named rule is among the rules that decided it.
//
// Run: node tools/dubpay/wave-5/conversion/check.mjs [path to vectors.json]

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const path = process.argv[2] || resolve(here, '../../../../reports/dubpay/wave-5/D/vectors.json');
const file = JSON.parse(readFileSync(path, 'utf8'));
const THIS = file.cmip;

const MUTANTS = {
  C1: { 'any-cmip': 'Terms naming another cMIP in their body socket are read as this one\'s rate or order' },
  C2: { lenient: 'a rate statement missing its fee or range is read with no fee and no range; unknown keys ignored',
        'same-pair': 'a rate from a unit and rail Module to the same unit and rail Module is accepted',
        'ppm-unbounded': 'a fee of more than a million millionths is accepted',
        'unit-must-differ': 'a rate from a unit to the same unit on another rail Module is refused (only a change of unit converts)' },
  C3: { 'floor-base': 'the base is rounded down, not up', 'floor-fee': 'the millionths fee is rounded down, not up',
        'no-fixed': 'the fixed fee is left out of the price', 'fee-on-onward': 'the millionths fee is taken on the onward amount, not on the base' },
  C4: { 'no-range': 'the stated range is not applied', 'exclusive-max': 'an onward amount equal to the range\'s maximum is outside it' },
  C5: { 'any-signer': 'an order signed by another than the rate\'s signer is valid',
        'at-least': 'an order whose amount is at least the price is valid (the service may ask more)',
        'unit-ignored': 'the order\'s units are not checked against the rate\'s' },
  C6: { 'amount-ignored': 'the hop\'s invoice may ask any amount', 'payee-ignored': 'the hop\'s invoice may name any payee' },
  C7: { 'field-amount': 'the receipt\'s `amount` field is read, not the rail Module\'s answer',
        sum: 'several receipts answering the hop\'s invoice add up', 'any-module': 'a payment in on any rail Module counts',
        'rate-on-moved': 'the onward due is the rate applied to what was moved in, not the onward invoice\'s amount' },
  C8: { 'field-amount': 'the onward receipt\'s `amount` field is read, not the rail Module\'s answer',
        sum: 'several receipts answering the onward invoice add up', 'any-module': 'an onward payment on any rail Module counts',
        'signer-service': 'only an onward receipt the service signed shows the forward',
        'ignore-rule-5': 'an onward receipt that fails Money rule 5 still shows the forward' },
  C9: { 'pending-as-failed': 'a pending rail answer is read as no payment', 'pending-as-paid': 'a pending rail answer is read as paid' },
  C10: { 'first-only': 'only the first hop of a route is walked', 'last-failure': 'the last failing hop is named, not the first' },
  C11: { 'no-hop-named': 'a failure names no hop and no service', 'route-dropped': 'the refund route is not shown beside a failure',
         'refund-owed': 'a failure says money is owed back', 'payee-route-counts': 'a refund route in a receipt the service brought in is shown' },
  C12: { 'to-final-payee': 'each hop\'s receipt must also be shown to the final payee (draft 14, rule 26)',
         'payer-not-shown-onward': 'the onward receipt need not be shown to the payer' },
};
const RULES = Object.keys(MUTANTS);
const isUint = (x) => Number.isInteger(x) && x >= 0;
const B = (x) => BigInt(x);
const ceilDiv = (a, b) => (a + b - 1n) / b; // a, b BigInt, a >= 0, b > 0
const MILLION = 1000000n;

function answer(c, mut) {
  const is = (m) => mut === m;
  const acts = c.acts;
  const q = c.question;
  const by = (id) => acts.find((a) => a.id === id) || null;
  const railAnswer = (id) => (c.rail_answers || {})[id] || null; // stand-in S-C6
  const rule5 = (id) => !(c.rule_5 && c.rule_5[id] === false); // stand-in S-C7: true unless the case says not
  const ours = (t) => t && t.kind === 'terms' && t.body && (t.body.cmip === THIS || is('C1:any-cmip'));

  // C2: the rate statement's grammar.
  const grammar = (t) => {
    if (!ours(t)) return null;
    let p = t.body.parameters;
    if (!p || typeof p !== 'object' || Array.isArray(p)) return null;
    const keys = ['from', 'to', 'rate', 'fee', 'range'];
    if (is('C2:lenient')) p = { fee: [0, 0], range: [0, Number.MAX_SAFE_INTEGER], ...p };
    else if (Object.keys(p).some((k) => !keys.includes(k)) || keys.some((k) => !(k in p))) return null;
    const side = (x) => Array.isArray(x) && x.length === 2 && typeof x[0] === 'string' && typeof x[1] === 'string';
    const two = (x) => Array.isArray(x) && x.length === 2 && isUint(x[0]) && isUint(x[1]);
    if (!side(p.from) || !side(p.to) || !two(p.rate) || !two(p.fee) || !two(p.range)) return null;
    if (p.rate[0] === 0 || p.rate[1] === 0) return null;
    if (p.fee[1] > 1000000 && !is('C2:ppm-unbounded')) return null;
    if (p.range[0] > p.range[1]) return null;
    if (p.from[0] === p.to[0] && p.from[1] === p.to[1] && !is('C2:same-pair')) return null;
    if (p.from[0] === p.to[0] && is('C2:unit-must-differ')) return null;
    return p;
  };
  // C3 and C4: the price, in the `from` unit, of an onward amount y in the `to` unit; null outside the range.
  const priceOf = (p, y) => {
    const [min, max] = p.range;
    if (!is('C4:no-range') && (y < min || (is('C4:exclusive-max') ? y >= max : y > max))) return null;
    const [num, den] = p.rate.map(B);
    const Y = B(y);
    const base = is('C3:floor-base') ? (Y * den) / num : ceilDiv(Y * den, num);
    const on = is('C3:fee-on-onward') ? Y : base;
    const pct = is('C3:floor-fee') ? (on * B(p.fee[1])) / MILLION : ceilDiv(on * B(p.fee[1]), MILLION);
    const fixed = is('C3:no-fixed') ? 0n : B(p.fee[0]);
    return { price: Number(base + pct + fixed), base: Number(base) };
  };

  if (q.kind === 'price') {
    const t = by(q.rate);
    if (!ours(t)) return { answer: 'no price', words: ['shown'], fails_at: { act: q.rate, rule: 'C1' } };
    const p = grammar(t);
    if (!p) return { answer: 'no price', words: ['shown'], fails_at: { act: q.rate, rule: 'C2' } };
    if (q.onward[0] !== p.to[0]) return { answer: 'no price', words: ['shown'], fails_at: { act: q.rate, rule: 'C4' } };
    const r = priceOf(p, q.onward[1]);
    if (!r) return { answer: 'no price', words: ['shown'], fails_at: { act: q.rate, rule: 'C4' } };
    return { answer: 'price', words: ['valid'], price: [p.from[0], r.price] };
  }

  // C1: an order is Terms carrying this cMIP, naming a rate and an onward invoice.
  const orderOf = (inv) => {
    const t = inv && inv.kind === 'invoice' ? by(inv.serves) : null;
    if (!ours(t) || !t.body.parameters || !('onward' in t.body.parameters)) return null;
    return t;
  };

  // C7, C8, C9: is this invoice paid, on this rail Module, by `need` or more in its unit, by one receipt?
  const paid = (inv, module, need, rule, service) => {
    let total = 0, pending = null;
    for (const r of acts.filter((a) => a.kind === 'receipt' && a.answers === inv.id)) {
      if (rule === 'C8' && is('C8:signer-service') && r.signer !== service) continue;
      if (!is(`${rule}:any-module`) && r.rail !== module) continue;
      if (!rule5(r.id) && !(rule === 'C8' && is('C8:ignore-rule-5'))) continue;
      const a = railAnswer(r.id);
      if (!a) continue;
      if (a.word === 'pending') {
        if (is('C9:pending-as-paid')) return { state: 'paid', receipt: r.id, moved: a.amount };
        if (!is('C9:pending-as-failed')) pending = pending || r;
        continue;
      }
      if (a.word !== 'valid') continue;
      const moved = is(`${rule}:field-amount`) ? r.amount : a.amount;
      if (moved[0] !== inv.amount[0]) continue;
      if (is(`${rule}:sum`)) total += moved[1]; else total = moved[1];
      if (total >= need) return { state: 'paid', receipt: r.id, moved };
    }
    return pending ? { state: 'pending', receipt: pending.id } : { state: 'none' };
  };

  // One hop: its order, its invoice, the payment in, the payment on.
  const hop = (inv, k) => {
    const order = orderOf(inv);
    const S = order.signer;
    const params = order.body.parameters;
    const ib = by(params.onward);
    const next = ib && orderOf(ib) ? ib : null;
    const fail = (answer, words, rule, act, extra = {}) =>
      ({ ok: false, next, out: { answer, words, fails_at: is('C11:no-hop-named') ? { act, rule } : { hop: k, service: S, act, rule }, ...extra } });
    const rate = by(params.rate);
    if (!ours(rate)) return fail('shown', ['shown'], 'C1', params.rate);
    const p = grammar(rate);
    if (!p) return fail('shown', ['shown'], 'C2', params.rate);
    const signerOk = is('C5:any-signer') || order.signer === rate.signer;
    const unitsOk = is('C5:unit-ignored') || (ib && order.amount && ib.amount[0] === p.to[0] && order.amount[0] === p.from[0]);
    if (!ib || !signerOk || !unitsOk) return fail('not valid', ['not valid'], 'C5', order.id);
    const pr = priceOf(p, ib.amount[1]);
    if (!pr) return fail('not valid', ['not valid'], 'C4', order.id);
    if (is('C5:at-least') ? order.amount[1] < pr.price : order.amount[1] !== pr.price) return fail('not valid', ['not valid'], 'C5', order.id);
    if (!is('C6:payee-ignored') && inv.payee !== S) return fail('not valid', ['not valid'], 'C6', inv.id);
    if (!is('C6:amount-ignored') && (inv.amount[0] !== order.amount[0] || inv.amount[1] !== order.amount[1])) return fail('not valid', ['not valid'], 'C6', inv.id);
    const pin = paid(inv, p.from[1], inv.amount[1], 'C7', S);
    if (pin.state === 'pending') return fail('pending', ['pending'], 'C9', pin.receipt);
    if (pin.state === 'none') return fail('not paid in', ['as shown'], 'C7', inv.id);
    let need = ib.amount[1];
    if (is('C7:rate-on-moved')) {
      const fees = pr.price - pr.base;
      const due = Math.floor(Math.max(0, pin.moved[1] - fees) * p.rate[0] / p.rate[1]);
      need = Math.max(need, due);
    }
    const fwd = paid(ib, p.to[1], need, 'C8', S);
    // C11: beside a failure, the refund route of the receipt that paid in, where the one who paid in brought it in.
    const r1 = by(pin.receipt);
    const routeShown = r1['refund route'] && (r1.signer !== S || is('C11:payee-route-counts')) && !is('C11:route-dropped');
    const beside = routeShown ? { refund_route: { receipt: r1.id, words: ['shown'], ...(is('C11:refund-owed') ? { owed_back: true } : {}) } } : {};
    if (fwd.state === 'pending') return fail('pending', ['pending'], 'C9', fwd.receipt, beside);
    if (fwd.state === 'none') return fail('not forwarded', ['as shown'], 'C8', ib.id, beside);
    return { ok: true, next, applied: { rate: rate.id, price: order.amount, onward: ib.amount } };
  };

  if (q.kind === 'route') {
    const first = by(q.invoice);
    if (!orderOf(first)) return { answer: 'shown', words: ['shown'], answered_by: 'not this cMIP' };
    const steps = [];
    let inv = first;
    for (let k = 0; inv && k < 16; k++) {
      const s = hop(inv, k);
      steps.push(s);
      if (!s.ok && !is('C10:last-failure')) break;
      inv = is('C10:first-only') ? null : s.next;
    }
    const fails = steps.filter((s) => !s.ok);
    if (fails.length) return is('C10:last-failure') ? fails[fails.length - 1].out : fails[0].out;
    return { answer: 'forwarded', words: ['valid', 'as shown'], hops: steps.length, applied: steps.map((s) => s.applied) };
  }

  if (q.kind === 'disclosure') {
    // C12: to whom each act of a one-hop conversion MUST be shown; to nobody else.
    const role = q.role;
    const to = {
      rate: ['payer'], order: ['payer'], 'hop invoice': ['payer'], 'onward invoice': ['service'],
      'hop receipt': [], 'onward receipt': ['payer'],
    }[role].slice();
    if (is('C12:to-final-payee') && role === 'hop receipt') to.push('final payee');
    if (is('C12:payer-not-shown-onward') && role === 'onward receipt') to.length = 0;
    return { must_show_to: to };
  }
  throw new Error(`${c.id}: unknown question kind ${q.kind}`);
}

const canon = (x) => Array.isArray(x) ? `[${x.map(canon).join(',')}]`
  : x && typeof x === 'object' ? `{${Object.keys(x).sort().map((k) => JSON.stringify(k) + ':' + canon(x[k])).join(',')}}` : JSON.stringify(x);
const strip = ({ rule, reading, ...rest }) => rest;
const run = (c, m) => { try { return canon(answer(c, m)); } catch (e) { return `threw: ${e.message}`; } };

let pass = 0, fail = 0;
const killedBy = Object.fromEntries(RULES.flatMap((r) => Object.keys(MUTANTS[r]).map((m) => [`${r}:${m}`, []])));
const decidesRule = Object.fromEntries(RULES.map((r) => [r, []]));
for (const c of file.cases) {
  const base = run(c, null);
  const decided = {};
  for (const r of RULES) for (const m of Object.keys(MUTANTS[r])) {
    if (run(c, `${r}:${m}`) !== base) { (decided[r] ||= []).push(m); killedBy[`${r}:${m}`].push(c.id); }
  }
  const named = c.expected.rule;
  const sameAnswer = base === canon(strip(c.expected));
  const namedDecided = !!decided[named];
  if (namedDecided) decidesRule[named].push(c.id);
  const ok = sameAnswer && namedDecided;
  ok ? pass++ : fail++;
  console.log(`${ok ? 'match   ' : 'MISMATCH'} ${c.id} [named ${named}: ${namedDecided ? `decided it (${decided[named].join(', ')})` : 'DID NOT decide it'}] ${base.startsWith('threw') ? base : ''}`
    + `(all rules that decided it: ${Object.keys(decided).join(' ') || 'none'})`);
  if (!sameAnswer) console.log('         expected', canon(strip(c.expected)), '\n         got     ', base);
}

console.log('\nCases whose named rule each rule decides:');
for (const r of RULES) console.log(`  ${r}: ${decidesRule[r].join(' ') || 'none'}`);
const unkilled = Object.entries(killedBy).filter(([, v]) => !v.length).map(([k]) => k);
console.log(`\n${Object.keys(killedBy).length} mutants over ${RULES.length} rules. Mutants no case tells apart from the text: ${unkilled.length ? unkilled.join(', ') : 'none'}`);
console.log(`\n${file.cases.length} cases: ${pass} match, ${fail} mismatch. A match is: the expected answer, and the named rule decided it.`
  + ' This checks the text against its vectors; it verifies nothing of the core.');
process.exit(fail ? 1 : 0);
