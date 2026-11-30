#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// The checker of "Conversion by stated rate, draft 2" (reports/dubpay/wave-5/D/conversion-draft-2.md).
// It checks the text against its vectors and verifies nothing of the core. It applies the text's rules
// C1 to C13 as code (the rate's rounding included) to each case, and compares the answer with the case's
// expected one. It checks no signature, no chain, no rail proof and no byte; it trusts every act a case
// lists, and reads the rail Module's answer and Money rule 5's result as the case gives them (stand-ins
// S-C6 and S-C7). Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. No dependency.
// DubPay W5-D2, 30 November 2026.
//
// Which rule decided a case, strictly. Every rule has "mutants": the rule removed, or changed into a
// reading another session could take (MUTANTS below, each in plain words). For every case the checker
// runs the case as the text says, then once under each mutant alone. A rule MOVES the case where at least
// one of its mutants changes the answer. A case matches only where all of these hold:
//   1. its answer is the expected one;
//   2. its named rule (expected.rule) moves it;
//   3. every other rule that moves it is listed in expected.together, and no rule listed there fails to move it;
//   4. where expected.together is not empty, the text's table "Cases two rules decide together" (part 11)
//      has a row for the case naming the named rule first, then exactly those rules, with a reason; and the
//      table has no row for a case that does not declare it.
// So a case named for a rule that does not move it fails, and so does a case moved by a rule the text
// does not name beside it. Every mutant must move at least one case, and every rule must be named by at
// least one case; otherwise the run fails too.
//
// Run: node tools/dubpay/wave-5/conversion/check-draft-2.mjs [vectors.json] [conversion text .md]

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const D = resolve(here, '../../../../reports/dubpay/wave-5/D');
const vpath = process.argv[2] || resolve(D, 'vectors-draft-2.json');
const tpath = process.argv[3] || resolve(D, 'conversion-draft-2.md');
const file = JSON.parse(readFileSync(vpath, 'utf8'));
const text = readFileSync(tpath, 'utf8');
const THIS = file.cmip;

const MUTANTS = {
  C1: { 'any-cmip': 'Terms naming another cMIP in their body socket are read as this one\'s rate or order',
        'missing-is-no': 'an act named and not held is read as a no: the Terms an invoice serves as "not this cMIP", a rate as "shown", an onward invoice as "not valid" (draft 1)' },
  C2: { lenient: 'a rate statement missing its fee or range is read with no fee and no range; unknown keys ignored',
        'same-pair': 'a rate from a unit and rail Module to the same unit and rail Module is accepted',
        'ppm-unbounded': 'a fee of more than a million millionths is accepted',
        'unit-must-differ': 'a rate from a unit to the same unit on another rail Module is refused (only a change of unit converts)' },
  C3: { 'floor-base': 'the base is rounded down, not up', 'floor-fee': 'the millionths fee is rounded down, not up',
        'no-fixed': 'the fixed fee is left out of the price', 'fee-on-onward': 'the millionths fee is taken on the onward amount, not on the base',
        'fee-on-price': 'the millionths fee is taken on the price itself (grossed up), not on the base' },
  C4: { 'no-range': 'the stated range is not applied', 'exclusive-max': 'an onward amount equal to the range\'s maximum is outside it',
        'unit-unchecked': 'an onward amount asked in another unit than `to`\'s is priced as if it were in `to`\'s' },
  C5: { 'any-signer': 'an order signed by another than the rate\'s signer is valid',
        'at-least': 'an order whose amount is at least the price is valid (the service may ask more)',
        'unit-ignored': 'the order\'s units are not checked against the rate\'s' },
  C6: { 'amount-ignored': 'the hop\'s invoice may ask any amount', 'payee-ignored': 'the hop\'s invoice may name any payee' },
  C7: { 'field-amount': 'the receipt\'s `amount` field is read, not the rail Module\'s answer',
        sum: 'several receipts answering the hop\'s invoice add up', 'any-module': 'a payment in on any rail Module counts',
        'rate-on-moved': 'the onward due is the rate applied to what was moved in, not the onward invoice\'s amount' },
  C8: { 'field-amount': 'the onward receipt\'s `amount` field is read, not the rail Module\'s answer',
        sum: 'several receipts answering the onward invoice add up', 'any-module': 'an onward payment on any rail Module counts',
        'signer-service': 'only an onward receipt the service signed shows the onward invoice paid',
        'ignore-rule-5': 'an onward receipt that fails Money rule 5 still shows it paid',
        'absence-proves': 'where no receipt at all answers the onward invoice, "onward not paid" is final, not "as shown"' },
  C9: { 'pending-as-failed': 'a pending rail answer is read as no payment', 'pending-as-paid': 'a pending rail answer is read as paid',
        'unknown-as-none': 'an unknown rail answer is read as no payment (draft 1)' },
  C10: { 'first-only': 'only the first hop of a route is walked', 'last-failure': 'the last failing hop is named, not the first' },
  C11: { 'route-dropped': 'the refund route is not shown beside a failure', 'refund-owed': 'a failure says money is owed back',
         'payee-route-counts': 'a refund route in a receipt the service brought in is shown',
         'route-is-payers': 'the refund route is shown as the payer\'s, though the bytes do not show who paid (draft 1)',
         'hop-from-end': 'the failing hop is counted from the final payee, not from the payer',
         'order-of-first-hop': 'a failure names the first hop\'s order and service, whichever hop fails' },
  C12: { 'to-final-payee': 'each hop\'s receipt must also be shown to the final payee (draft 14, rule 26)',
         'payer-not-shown-onward': 'the onward receipt need not be shown to the payer',
         'none-required': 'no act need be shown to anyone: no client conformance at all' },
  C13: { 'shared-ok': 'an onward invoice that two orders name is read as paid for each of them (draft 1)' },
};
const RULES = Object.keys(MUTANTS);
const isUint = (x) => Number.isInteger(x) && x >= 0;
const B = (x) => BigInt(x);
const ceilDiv = (a, b) => (a + b - 1n) / b; // a, b BigInt, a >= 0, b > 0
const MILLION = 1000000n;

// C12: the client-conformance table, as part 7 gives it.
const DISCLOSE = {
  rate: [['payer'], 'before ordering'], order: [['payer'], 'before paying'], 'hop invoice': [['payer'], 'before paying'],
  'onward invoice': [['service'], 'before the service prices'], 'hop receipt': [[], 'never required'],
  'onward receipt': [['payer'], 'the onward receipt the service signed, once signed; one another signed, only where its signer gave it to the service'],
};

function answer(c, mut) {
  const is = (m) => mut === m;
  const acts = c.acts;
  const q = c.question;
  const by = (id) => acts.find((a) => a.id === id) || null;
  const railAnswer = (id) => (c.rail_answers || {})[id] || null; // stand-in S-C6
  const rule5 = (id) => !(c.rule_5 && c.rule_5[id] === false); // stand-in S-C7: true unless the case says not
  const ours = (t) => t && t.kind === 'terms' && t.body && (t.body.cmip === THIS || is('C1:any-cmip'));
  const unchecked = (act, extra = {}) => ({ answer: 'unchecked', words: ['unchecked'], fails_at: { act, rule: 'C1', not_held: true, ...extra } });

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
  // C3 and C4: the price, in `from`'s unit, of an onward amount [unit, y]; null where C4 gives no price.
  const priceOf = (p, [unit, y]) => {
    if (unit !== p.to[0] && !is('C4:unit-unchecked')) return null;
    const [min, max] = p.range;
    if (!is('C4:no-range') && (y < min || (is('C4:exclusive-max') ? y >= max : y > max))) return null;
    const [num, den] = p.rate.map(B);
    const Y = B(y), ppm = B(p.fee[1]);
    const base = is('C3:floor-base') ? (Y * den) / num : ceilDiv(Y * den, num);
    const fixed = is('C3:no-fixed') ? 0n : B(p.fee[0]);
    const pct = (on) => (is('C3:floor-fee') ? (on * ppm) / MILLION : ceilDiv(on * ppm, MILLION));
    let price;
    if (is('C3:fee-on-price')) { // the least p with p = base + fixed + ceil(p * ppm / 1,000,000)
      price = base + fixed;
      for (let i = 0; i < 64; i++) { const n = base + fixed + pct(price); if (n === price) break; price = n; }
    } else price = base + fixed + pct(is('C3:fee-on-onward') ? Y : base);
    return { price: Number(price), base: Number(base) };
  };

  if (q.kind === 'price') {
    const t = by(q.rate);
    if (!t) return is('C1:missing-is-no') ? { answer: 'no price', words: ['shown'], fails_at: { act: q.rate, rule: 'C1' } } : unchecked(q.rate);
    if (!ours(t)) return { answer: 'no price', words: ['shown'], fails_at: { act: q.rate, rule: 'C1' } };
    const p = grammar(t);
    if (!p) return { answer: 'no price', words: ['shown'], fails_at: { act: q.rate, rule: 'C2' } };
    const r = priceOf(p, q.onward);
    if (!r) return { answer: 'no price', words: ['shown'], fails_at: { act: q.rate, rule: 'C4' } };
    return { answer: 'price', words: ['valid'], price: [p.from[0], r.price] };
  }

  // C1: an order is Terms carrying this cMIP with the order's parameters.
  const isOrder = (t) => ours(t) && t.body.parameters && 'onward' in t.body.parameters;
  const orderOf = (inv) => (inv && inv.kind === 'invoice' ? (isOrder(by(inv.serves)) ? by(inv.serves) : null) : null);

  // C7, C8, C9: is this invoice paid, on this rail Module, by `need` or more in its unit, by one receipt?
  const paid = (inv, module, need, rule, service) => {
    let total = 0, pending = null, unknown = null, any = false;
    for (const r of acts.filter((a) => a.kind === 'receipt' && a.answers === inv.id)) {
      any = true;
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
      if (a.word === 'unknown') { if (!is('C9:unknown-as-none')) unknown = unknown || r; continue; }
      if (a.word !== 'valid') continue; // invalid counts for nothing (Money rule 9)
      const moved = is(`${rule}:field-amount`) ? r.amount : a.amount;
      if (moved[0] !== inv.amount[0]) continue;
      if (is(`${rule}:sum`)) total += moved[1]; else total = moved[1];
      if (total >= need) return { state: 'paid', receipt: r.id, moved };
    }
    if (pending) return { state: 'pending', receipt: pending.id };
    if (unknown) return { state: 'unknown', receipt: unknown.id };
    return { state: 'none', any };
  };

  if (q.kind === 'route') {
    const first = by(q.invoice);
    if (first.serves && !by(first.serves)) {
      return is('C1:missing-is-no') ? { answer: 'shown', words: ['shown'], answered_by: 'not this cMIP' } : unchecked(first.serves);
    }
    if (!orderOf(first)) return { answer: 'shown', words: ['shown'], answered_by: 'not this cMIP' };
    // The route's hops, from the payer: each a hop invoice whose order names the next.
    const chain = [];
    for (let inv = first; inv && orderOf(inv) && chain.length < 16; ) {
      chain.push(inv);
      inv = by(orderOf(inv).body.parameters.onward);
    }
    const n = chain.length;

    const hop = (inv, k) => {
      const order = orderOf(inv);
      const S = order.signer;
      const params = order.body.parameters;
      const fail = (answer, words, rule, act, extra = {}) => {
        const at = is('C11:order-of-first-hop') ? orderOf(chain[0]) : order;
        return { ok: false, out: { answer, words, fails_at: { hop: is('C11:hop-from-end') ? n - 1 - k : k, service: at.signer, order: at.id, act, rule }, ...extra } };
      };
      const rate = by(params.rate);
      if (!rate) return is('C1:missing-is-no') ? fail('shown', ['shown'], 'C1', params.rate) : fail('unchecked', ['unchecked'], 'C1', params.rate, { not_held: true });
      if (!ours(rate)) return fail('shown', ['shown'], 'C1', params.rate);
      const p = grammar(rate);
      if (!p) return fail('shown', ['shown'], 'C2', params.rate);
      const ib = by(params.onward);
      if (!ib) return is('C1:missing-is-no') ? fail('not valid', ['not valid'], 'C5', order.id) : fail('unchecked', ['unchecked'], 'C1', params.onward, { not_held: true });
      const signerOk = is('C5:any-signer') || order.signer === rate.signer;
      const unitsOk = is('C5:unit-ignored') || (order.amount && ib.amount[0] === p.to[0] && order.amount[0] === p.from[0]);
      if (!signerOk || !unitsOk) return fail('not valid', ['not valid'], 'C5', order.id);
      const pr = priceOf(p, is('C5:unit-ignored') ? [p.to[0], ib.amount[1]] : ib.amount);
      if (!pr) return fail('not valid', ['not valid'], 'C4', order.id);
      if (is('C5:at-least') ? order.amount[1] < pr.price : order.amount[1] !== pr.price) return fail('not valid', ['not valid'], 'C5', order.id);
      if (!is('C6:payee-ignored') && inv.payee !== S) return fail('not valid', ['not valid'], 'C6', inv.id);
      if (!is('C6:amount-ignored') && (inv.amount[0] !== order.amount[0] || inv.amount[1] !== order.amount[1])) return fail('not valid', ['not valid'], 'C6', inv.id);
      const pin = paid(inv, p.from[1], inv.amount[1], 'C7', S);
      if (pin.state === 'pending' || pin.state === 'unknown') return fail(pin.state, [pin.state], 'C9', pin.receipt);
      if (pin.state === 'none') return fail('not paid in', ['as shown'], 'C7', inv.id);
      let need = ib.amount[1];
      if (is('C7:rate-on-moved')) {
        const fees = pr.price - pr.base;
        const due = Math.floor(Math.max(0, pin.moved[1] - fees) * p.rate[0] / p.rate[1]);
        need = Math.max(need, due);
      }
      const fwd = paid(ib, p.to[1], need, 'C8', S);
      // C11: beside "onward not paid", the refund route of the receipt that paid in, where its signer is not the service.
      const r1 = by(pin.receipt);
      const routeShown = r1['refund route'] && (r1.signer !== S || is('C11:payee-route-counts')) && !is('C11:route-dropped');
      const route = is('C11:route-is-payers') ? { receipt: r1.id, words: ['shown'], of: 'the payer' }
        : { receipt: r1.id, signer: r1.signer, words: ['shown'], named_by: 'its signer; that its signer is the payer is not shown (Money rule 16)' };
      if (is('C11:refund-owed')) route.owed_back = true;
      const beside = routeShown ? { refund_route: route } : {};
      if (fwd.state === 'pending' || fwd.state === 'unknown') return fail(fwd.state, [fwd.state], 'C9', fwd.receipt);
      if (fwd.state === 'none') {
        const final = is('C8:absence-proves') && !fwd.any;
        return fail('onward not paid', final ? ['not valid'] : ['as shown'], 'C8', ib.id, beside);
      }
      // C13: one onward invoice, one order.
      const others = acts.filter((t) => t.id !== order.id && isOrder(t) && t.body.parameters.onward === ib.id).map((t) => t.id);
      if (others.length && !is('C13:shared-ok')) return fail('shown', ['shown'], 'C13', ib.id, { orders: [order.id, ...others].sort() });
      return { ok: true, applied: { rate: rate.id, price: order.amount, onward: ib.amount } };
    };

    const steps = [];
    for (let k = 0; k < (is('C10:first-only') ? 1 : n); k++) {
      const s = hop(chain[k], k);
      steps.push(s);
      if (!s.ok && !is('C10:last-failure')) break;
    }
    const fails = steps.filter((s) => !s.ok);
    if (fails.length) return is('C10:last-failure') ? fails[fails.length - 1].out : fails[0].out;
    return { answer: 'onward paid', words: ['valid', 'as shown'], hops: steps.length, applied: steps.map((s) => s.applied), who_paid: 'not shown' };
  }

  if (q.kind === 'disclosure') {
    // C12, client conformance: to whom each act of a one-hop conversion is to be shown.
    const [to0, when] = DISCLOSE[q.role];
    let to = to0.slice();
    if (is('C12:to-final-payee') && q.role === 'hop receipt') to.push('final payee');
    if (is('C12:payer-not-shown-onward') && q.role === 'onward receipt') to = [];
    if (is('C12:none-required')) to = [];
    return { must_show_to: to, when, conformance: 'client' };
  }
  throw new Error(`${c.id}: unknown question kind ${q.kind}`);
}

// The text's table "Cases two rules decide together" (part 11): | case | rules | why |.
const togetherInText = (() => {
  const lines = text.split('\n');
  const at = lines.findIndex((l) => /^#+ .*decide together/i.test(l));
  const rows = {};
  if (at < 0) return rows;
  for (let i = at + 1; i < lines.length && !/^#/.test(lines[i]); i++) {
    const m = lines[i].match(/^\|\s*(C\d+)\s*\|([^|]*)\|(.*)\|\s*$/);
    if (m) rows[m[1]] = { rules: m[2].split(',').map((s) => s.trim()).filter(Boolean), why: m[3].trim() };
  }
  return rows;
})();

const canon = (x) => Array.isArray(x) ? `[${x.map(canon).join(',')}]`
  : x && typeof x === 'object' ? `{${Object.keys(x).sort().map((k) => JSON.stringify(k) + ':' + canon(x[k])).join(',')}}` : JSON.stringify(x);
const strip = ({ rule, together, reading, ...rest }) => rest;
const run = (c, m) => { try { return canon(answer(c, m)); } catch (e) { return `threw: ${e.message}`; } };
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

let pass = 0, fail = 0;
const killedBy = Object.fromEntries(RULES.flatMap((r) => Object.keys(MUTANTS[r]).map((m) => [`${r}:${m}`, []])));
const namedBy = Object.fromEntries(RULES.map((r) => [r, []]));
const words = {};
for (const c of file.cases) {
  const base = run(c, null);
  const moved = {};
  for (const r of RULES) for (const m of Object.keys(MUTANTS[r])) {
    if (run(c, `${r}:${m}`) !== base) { (moved[r] ||= []).push(m); killedBy[`${r}:${m}`].push(c.id); }
  }
  const named = c.expected.rule;
  const declared = [...(c.expected.together || [])].sort();
  const others = Object.keys(moved).filter((r) => r !== named).sort();
  const row = togetherInText[c.id];
  const problems = [];
  if (base !== canon(strip(c.expected))) problems.push('answer differs');
  if (!moved[named]) problems.push(`named ${named} DID NOT decide it`);
  if (!same(others, declared)) problems.push(`other rules that move it: ${others.join(' ') || 'none'}; declared together: ${declared.join(' ') || 'none'}`);
  if (declared.length && !(row && row.rules[0] === named && same(row.rules.slice(1).sort(), declared) && row.why)) problems.push(`the text's table "decide together" has no row naming ${named} first, then ${declared.join(', ')}, with a reason`);
  if (!declared.length && row) problems.push('the text\'s table names it, the case does not');
  const ok = problems.length === 0;
  ok ? pass++ : fail++;
  if (moved[named]) namedBy[named].push(c.id);
  for (const w of JSON.parse(base.startsWith('threw') ? 'null' : base)?.words || []) (words[w] ||= []).push(c.id);
  const decided = moved[named] ? `decided by ${named} (${moved[named].join(', ')})` : `NOT decided by ${named}`;
  const also = declared.length ? `; together with ${declared.map((r) => `${r} (${(moved[r] || ['none']).join(', ')})`).join(', ')}, part 11 says why` : others.length ? '' : '; no other rule moves it';
  console.log(`${ok ? 'match   ' : 'MISMATCH'} ${c.id} ${decided}${also}${ok ? '' : `\n         ${problems.join('\n         ')}`}`);
  if (base !== canon(strip(c.expected))) console.log('         expected', canon(strip(c.expected)), '\n         got     ', base);
}
for (const id of Object.keys(togetherInText)) if (!file.cases.some((c) => c.id === id)) { fail++; console.log(`MISMATCH ${id}: in the text's table "decide together", no such case`); }

console.log('\nCases each rule decides (named):');
for (const r of RULES) console.log(`  ${r}: ${namedBy[r].join(' ') || 'NONE'}`);
console.log('\nAnswer words, and the cases that give them:');
for (const w of Object.keys(words).sort()) console.log(`  ${w}: ${words[w].join(' ')}`);
const unkilled = Object.entries(killedBy).filter(([, v]) => !v.length).map(([k]) => k);
const unnamed = RULES.filter((r) => !namedBy[r].length);
console.log(`\n${Object.keys(killedBy).length} mutants over ${RULES.length} rules. Mutants no case tells apart from the text: ${unkilled.join(', ') || 'none'}. Rules no case is named for: ${unnamed.join(', ') || 'none'}.`);
console.log(`\n${file.cases.length} cases: ${pass} match, ${fail} mismatch. A match is: the expected answer; its named rule moves it; every other rule that moves it is declared and the text says why.`
  + ' This checks the text against its vectors; it verifies nothing of the core.');
process.exit(fail || unkilled.length || unnamed.length ? 1 : 0);
