#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// The checker of "Routing by unit limits, draft 1" (reports/dubpay/wave-5/A/routing-cmip.md).
// It checks that the cMIP's text and its vectors agree: it applies the text's rules R1 to R12 as code
// to each case and compares the answer with the case's expected one. It is no verifier of the core:
// it checks no signature, no chain, no rail proof and no byte; it trusts every act a case lists.
// Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. No dependency. DubPay W5-A.
//
// Run: node tools/dubpay/wave-5/routing/check.mjs [path to vectors.json]

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const path = process.argv[2] || resolve(here, '../../../../reports/dubpay/wave-5/A/vectors.json');
const file = JSON.parse(readFileSync(path, 'utf8'));
const THIS = file.cmip;
const carries = (module, unit) => (file.carries[module] || []).includes(unit); // stand-in S-R3

const isUint = (x) => Number.isInteger(x) && x >= 0;

// R2: the grammar. Returns the limits, or null where the parameters are not this cMIP's grammar.
function parse(params) {
  if (!params || typeof params !== 'object' || Array.isArray(params)) return null;
  if (Object.keys(params).some((k) => k !== 'limits')) return null;
  if (!Array.isArray(params.limits)) return null;
  for (const p of params.limits) {
    if (!Array.isArray(p) || p.length !== 2 || typeof p[0] !== 'string' || !isUint(p[1])) return null;
  }
  return params.limits;
}

// R3: a unit's limit: the smallest any pair names; none names it, 0.
function limitOf(limits, unit) {
  const ls = limits.filter(([u]) => u === unit).map(([, l]) => l);
  return ls.length ? Math.min(...ls) : 0;
}

// R1 and R9 (Money rule 1): the pointer that counts; a fork stops at the last pointer before it.
function pointerOf(acts, payee) {
  const ps = acts.filter((a) => a.kind === 'payee pointer' && a.payee === payee);
  const roots = ps.filter((p) => p.version === 1 && !p.previous);
  if (roots.length !== 1) return { pointer: null, fork: roots.length > 1 };
  let cur = roots[0];
  for (;;) {
    const next = ps.filter((p) => p.previous === cur.id && p.version === cur.version + 1);
    if (next.length === 0) return { pointer: cur, fork: false };
    if (next.length > 1) return { pointer: cur, fork: true };
    cur = next[0];
  }
}

const declOf = (acts, signer, kind) => acts.find((a) => a.kind === kind && a.signer === signer) || null;

// R6: the first rail of the pointer, in order of preference, on the rail Module paid, carrying the unit.
function flowEntry(pointer, rail, unit) {
  if (!pointer) return null;
  const i = pointer.rails.findIndex((r) => r.module === rail && carries(r.module, unit));
  return i < 0 ? null : { pot: 'flow', pointer: pointer.id, rail: i };
}
// R7: the first vault entry, in the vault's order, of the unit, on the rail Module paid.
function vaultEntry(vault, rail, unit) {
  if (!vault) return null;
  const i = vault.entries.findIndex((e) => e.unit === unit && e.module === rail);
  return i < 0 ? null : { pot: 'vault', vault: vault.id, entry: i };
}

// R5 to R7 for one rail: the entry, or null.
function land(ctx, rail, value, unit, trace) {
  const L = limitOf(ctx.limits, unit);
  if (L > 0 && value <= L) {
    trace.add('R5');
    const f = flowEntry(ctx.pointer, rail, unit);
    if (f) { trace.add('R6'); return f; }
    trace.add('R6'); // within the limit, no flow rail on this rail Module: the vault takes it
  } else {
    trace.add('R3');
  }
  const v = vaultEntry(ctx.vault, rail, unit);
  if (v) trace.add('R7');
  return v;
}

// R8: the rail Modules on which this payment would land, in pointer then vault order.
function elsewhere(ctx, value, unit) {
  const mods = [];
  for (const r of ctx.pointer ? ctx.pointer.rails : []) if (carries(r.module, unit)) mods.push(r.module);
  for (const e of ctx.vault ? ctx.vault.entries : []) if (e.unit === unit) mods.push(e.module);
  const out = [];
  for (const m of mods) if (!out.includes(m) && land(ctx, m, value, unit, new Set())) out.push(m);
  return out;
}

const byId = (acts, id) => acts.find((a) => a.id === id) || null;
const ownerOfPaid = (acts, paid) => {
  const a = byId(acts, paid.pointer || paid.vault);
  return a ? (a.kind === 'payee pointer' ? a.payee : a.signer) : null;
};

function answer(c) {
  const acts = c.acts;
  const q = { ...c.question };
  const trace = new Set();
  let receipt = null;

  // R11: a verifier's question: rerun with the receipt's rail and the amount R4 gives.
  if (q.check_receipt) {
    trace.add('R11');
    receipt = byId(acts, q.check_receipt);
    q.payee = ownerOfPaid(acts, receipt.paid);
    q.rail = receipt.rail;
    q.amount = receipt.amount;
    if (receipt.answers) q.answers = receipt.answers;
  }

  // R4: the amount compared.
  let [unit, value] = q.amount;
  const invoice = q.answers ? byId(acts, q.answers) : null;
  if (invoice) { trace.add('R4'); [unit, value] = invoice.amount; }

  const words = ['valid', 'as shown'];
  const { pointer, fork } = pointerOf(acts, q.payee);
  if (fork) { trace.add('R9'); words.push('fork'); }
  else if (pointer && pointer.version > 1) trace.add('R1');

  // R10: whose refund route, and whether the payer brought it in.
  let route = null;
  if (q.refund_route_of) {
    trace.add('R10');
    const r = byId(acts, q.refund_route_of);
    const payerBrought = r && r['refund route'] && r.signer !== ownerOfPaid(acts, r.paid) && r.signer === q.payee;
    if (payerBrought && r['refund route'].module === q.rail) route = r;
  }

  const result = (o) => ({ ...o, trace: [...trace] });
  const finish = (lands, by, ctx) => {
    const out = { answered_by: by, words, lands };
    if (!lands && ctx) {
      trace.add('R8');
      const el = elsewhere(ctx, value, unit);
      out.nowhere = el.length ? 'on this rail' : 'on any rail';
      out.elsewhere = el;
    }
    if (receipt) out.meets_rule_5_third = !!lands && canon(lands) === canon(
      receipt.paid.pointer ? { pot: 'flow', pointer: receipt.paid.pointer, rail: receipt.paid.rail }
                           : { pot: 'vault', vault: receipt.paid.vault, entry: receipt.paid.entry });
    return result(out);
  };

  // R12: who is asked.
  if (invoice && invoice.for) {
    trace.add('R12');
    return finish(flowEntry(pointer, q.rail, unit), 'Money rule 4', null);
  }
  const decl = declOf(acts, q.payee, 'routing declaration');
  if (!decl) {
    trace.add('R12');
    if (route) return finish({ pot: 'refund route', receipt: route.id }, 'Money rule 16', null);
    return finish(flowEntry(pointer, q.rail, unit), 'Money rule 3', null);
  }
  if (decl.routing.cmip !== THIS) {
    trace.add('R12');
    return result({ answered_by: 'another cMIP', words: ['shown'], lands: null });
  }
  trace.add('R2');
  const limits = parse(decl.routing.parameters);
  if (!limits) return result({ answered_by: 'this cMIP', words: ['shown'], lands: null });

  const ctx = { limits, pointer, vault: declOf(acts, q.payee, 'vault') };
  if (route) {
    const L = limitOf(limits, unit);
    if (L > 0 && value <= L) return finish({ pot: 'refund route', receipt: route.id }, 'this cMIP', ctx);
    trace.add('R3');
    const v = vaultEntry(ctx.vault, q.rail, unit);
    if (v) trace.add('R7');
    return finish(v, 'this cMIP', ctx);
  }
  return finish(land(ctx, q.rail, value, unit, trace), 'this cMIP', ctx);
}

const strip = ({ rule, trace, ...rest }) => rest;
// canonical form: keys sorted, so the order of keys in a file never decides a match
const canon = (x) => Array.isArray(x) ? `[${x.map(canon).join(',')}]`
  : x && typeof x === 'object' ? `{${Object.keys(x).sort().map((k) => JSON.stringify(k) + ':' + canon(x[k])).join(',')}}` : JSON.stringify(x);
let pass = 0, fail = 0;
for (const c of file.cases) {
  const got = answer(c);
  const same = canon(strip(got)) === canon(strip(c.expected)) && got.trace.includes(c.expected.rule);
  same ? pass++ : fail++;
  const lands = got.lands ? Object.values(got.lands).join(' ') : `no entry${got.nowhere ? ' ' + got.nowhere : ''}`;
  console.log(`${same ? 'match   ' : 'MISMATCH'} ${c.id} [${c.expected.rule}] ${got.words.join(', ')}; ${lands}` +
    (got.meets_rule_5_third !== undefined ? `; rule 5 third condition ${got.meets_rule_5_third ? 'met' : 'not met'}` : '') +
    ` (by ${got.answered_by}; rules ${got.trace.join(' ')})`);
  if (!same) console.log('         expected', JSON.stringify(c.expected), '\n         got     ', JSON.stringify(got));
}
console.log(`\n${file.cases.length} cases: ${pass} match, ${fail} mismatch. This checks the text against its vectors; it verifies nothing of the core.`);
process.exit(fail ? 1 : 0);
