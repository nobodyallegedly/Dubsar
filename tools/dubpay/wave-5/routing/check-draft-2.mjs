#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// The checker of "Routing by unit limits, draft 2" (reports/dubpay/wave-5/A/routing-draft-2.md).
// It checks that the cMIP's text and its vectors agree, and nothing more. It applies the text's rules
// R1 to R12 as code to each case and compares the answer with the case's expected one. It is no
// verifier of the core: it checks no signature, no chain, no rail proof and no byte; it trusts every
// act a case lists. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. No dependency.
// DubPay W5-A2, 30 November 2026.
//
// Which rule decided a case. Every rule has one or more "mutants": the rule removed, or changed into
// a reading another session could take (listed in MUTANTS below, each in plain words). For every case
// the checker runs the case once as the text says, then once under each mutant alone. A rule decided
// the case where at least one of its mutants changes the answer. A case passes only where (1) its
// answer is the expected one and (2) its named rule is among the rules that decided it. So a case
// whose named rule could be removed or changed without changing its answer fails.
//
// Run: node tools/dubpay/wave-5/routing/check-draft-2.mjs [path to vectors-draft-2.json]

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const path = process.argv[2] || resolve(here, '../../../../reports/dubpay/wave-5/A/vectors-draft-2.json');
const file = JSON.parse(readFileSync(path, 'utf8'));
const THIS = file.cmip;

// Each rule's mutants: what "removed" or "changed" means for it, in plain words.
const MUTANTS = {
  R1: { 'first-version': 'the pointer that counts is version 1, the chain not walked' },
  R2: { lenient: 'any parameters are read: unknown fields ignored, a missing list taken as empty, any number taken as a limit' },
  R3: { largest: 'a unit named twice takes the larger limit',
        'unnamed-unlimited': 'a unit no pair names has no limit (all to the flow)' },
  R4: { 'paid-only': 'the amount paid is compared, never the invoice\'s',
        'invoice-only': 'the invoice\'s amount is compared, in its own unit, never the amount paid (draft 1)' },
  R5: { 'all-flow': 'every payment goes to the flow', 'all-vault': 'every payment goes to the vault',
        'strictly-below': 'only a payment smaller than the limit goes to the flow' },
  R6: { 'last-rail': 'the last matching rail of the pointer, not the first',
        'no-fallback': 'within the limit, no flow rail on the rail paid: no entry (no vault)',
        'ignore-carries': 'a pointer rail is taken whatever units its rail Module carries' },
  R7: { 'any-module': 'the first vault entry of the unit, whatever its rail Module',
        'last-entry': 'the last matching vault entry, not the first' },
  R8: { 'open-to-flow': 'where no entry is found, the flow on the rail paid, whatever the limit' },
  R9: { 'no-fork-word': 'a fork is not shown', 'first-branch': 'a fork is followed down its first branch listed',
        'ignore-rotation': 'a rotation keeping one side of a fork changes nothing (draft 1)' },
  R10: { 'no-route': 'a refund route is never an answer: answered as any payment to the payer',
         'no-limit': 'the refund route is answered whatever the amount',
         'payee-brought-counts': 'a refund route in a receipt the payee brought in counts too',
         'route-any-rail': 'the refund route is answered on whatever rail Module is paid' },
  R11: { 'no-rerun': 'the verifier does not rerun the routing: no answer on rule 5\'s third condition',
         'field-amount': 'the receipt\'s `amount` field is compared, not the rail Module\'s answer (draft 1)',
         'paid-ignored': 'met wherever there is an entry, whatever `paid` names' },
  R12: { 'no-decl-as-empty': 'a payee declaring no routing is routed as if it declared this cMIP with no limit',
         'ask-anyway': 'a declaration naming another cMIP is run by this one',
         'agreement-as-identity': 'an invoice made for an agreement is routed as one for an identity',
         'bake-pointer': 'a bare bake\'s money goes to its uploader\'s pointer, this cMIP not asked (rule 2 read alone)' },
};
const RULES = Object.keys(MUTANTS);

const isUint = (x) => Number.isInteger(x) && x >= 0;
const byId = (acts, id) => acts.find((a) => a.id === id) || null;
const declOf = (acts, signer, kind) => acts.find((a) => a.kind === kind && a.signer === signer) || null;
const carries = (module, unit) => (file.carries[module] || []).includes(unit); // stand-in S-R3
const ownerOfPaid = (acts, paid) => {
  const a = paid && byId(acts, paid.pointer || paid.vault);
  return a ? (a.kind === 'payee pointer' ? a.payee : a.signer) : null;
};

function answer(c, mut) {
  const is = (m) => mut === m;
  const acts = c.acts;
  const q = { ...c.question };
  let receipt = null;

  // R2: the grammar. The limits, or null where the parameters are not this cMIP's grammar.
  const parse = (params) => {
    if (is('R2:lenient')) {
      const ls = params && Array.isArray(params.limits) ? params.limits : [];
      return ls.filter((p) => Array.isArray(p) && typeof p[1] === 'number');
    }
    if (!params || typeof params !== 'object' || Array.isArray(params)) return null;
    if (Object.keys(params).some((k) => k !== 'limits')) return null;
    if (!Array.isArray(params.limits)) return null;
    for (const p of params.limits) {
      if (!Array.isArray(p) || p.length !== 2 || typeof p[0] !== 'string' || !isUint(p[1])) return null;
    }
    return params.limits;
  };
  // R3: a unit's limit: the smallest any pair names; none names it, 0.
  const limitOf = (limits, unit) => {
    const ls = limits.filter(([u]) => u === unit).map(([, l]) => l);
    if (!ls.length) return is('R3:unnamed-unlimited') ? Infinity : 0;
    return is('R3:largest') ? Math.max(...ls) : Math.min(...ls);
  };
  // R5: within the limit, the flow.
  const within = (L, v) => is('R5:all-flow') ? true : is('R5:all-vault') ? false
    : is('R5:strictly-below') ? L > 0 && v < L : L > 0 && v <= L;

  // R1 and R9 (Money rule 1): the pointer that counts. A fork stops at the last pointer before it,
  // unless a rotation that counts keeps one side (Identity rule 33): then that side's chain goes on.
  const pointerOf = (payee) => {
    const ps = acts.filter((a) => a.kind === 'payee pointer' && a.payee === payee);
    const kept = new Set(acts.filter((a) => a.kind === 'rotation' && a.signer === payee).flatMap((a) => a.keeps));
    const roots = ps.filter((p) => p.version === 1 && !p.previous);
    if (roots.length !== 1) return { pointer: null, fork: roots.length > 1 };
    let cur = roots[0];
    if (is('R1:first-version')) return { pointer: cur, fork: false };
    for (;;) {
      const next = ps.filter((p) => p.previous === cur.id && p.version === cur.version + 1);
      if (next.length === 0) return { pointer: cur, fork: false };
      if (next.length === 1) { cur = next[0]; continue; }
      const keptSide = next.filter((p) => kept.has(p.id));
      if (keptSide.length === 1 && !is('R9:ignore-rotation')) { cur = keptSide[0]; continue; }
      if (is('R9:first-branch')) { cur = next[0]; continue; }
      return { pointer: cur, fork: !is('R9:no-fork-word') };
    }
  };

  // R6: the first rail of the pointer, in order of preference, on the rail Module paid, carrying the unit.
  const flowEntry = (pointer, rail, unit, anyUnit = false) => {
    if (!pointer) return null;
    const ok = (r) => r.module === rail && (anyUnit || is('R6:ignore-carries') || carries(r.module, unit));
    const i = is('R6:last-rail') ? pointer.rails.findLastIndex(ok) : pointer.rails.findIndex(ok);
    return i < 0 ? null : { pot: 'flow', pointer: pointer.id, rail: i };
  };
  // R7: the first vault entry, in the encoding's list order (stand-in S-R8), of the unit, on the rail Module paid.
  const vaultEntry = (vault, rail, unit) => {
    if (!vault) return null;
    const ok = (e) => e.unit === unit && (is('R7:any-module') || e.module === rail);
    const i = is('R7:last-entry') ? vault.entries.findLastIndex(ok) : vault.entries.findIndex(ok);
    return i < 0 ? null : { pot: 'vault', vault: vault.id, entry: i };
  };
  // R5 to R7 on one rail Module.
  const land = (ctx, rail, value, unit) => {
    if (within(limitOf(ctx.limits, unit), value)) {
      const f = flowEntry(ctx.pointer, rail, unit);
      if (f) return f;
      if (is('R6:no-fallback')) return null;
    }
    return vaultEntry(ctx.vault, rail, unit);
  };
  // R8: the rail Modules on which this payment would land, in pointer then vault order.
  const elsewhere = (ctx, value, unit) => {
    const mods = [];
    for (const r of ctx.pointer ? ctx.pointer.rails : []) if (carries(r.module, unit)) mods.push(r.module);
    for (const e of ctx.vault ? ctx.vault.entries : []) if (e.unit === unit) mods.push(e.module);
    const out = [];
    for (const m of mods) if (!out.includes(m) && land(ctx, m, value, unit)) out.push(m);
    return out;
  };

  // R11: a verifier's question: rerun with the receipt's rail, the amount the rail Module's answer
  // states (Money rules 9, 11; in the vectors, stand-in S-R7), and the invoice it answers.
  if (q.check_receipt) {
    receipt = byId(acts, q.check_receipt);
    const ra = (c.rail_answers || {})[receipt.id];
    q.payee = ownerOfPaid(acts, receipt.paid);
    q.rail = receipt.rail;
    if (is('R11:field-amount')) q.amount = receipt.amount;
    else if (ra && ra.word === 'valid') q.amount = ra.amount;
    else throw new Error(`${c.id}: no valid rail Module answer for ${receipt.id}; rule 9 decides, not this cMIP`);
    if (receipt.answers) q.answers = receipt.answers;
  }

  // R12, a bare bake: DubPay's reading (stand-in S-R9): its money is routed on the uploader's chain.
  let bakeBy = null;
  if (q.bake) {
    const b = byId(acts, q.bake);
    q.payee = b.uploader;
    bakeBy = true;
  }

  // R4: the amount compared. Where the payment answers an invoice in the unit paid, the larger of the
  // invoice's amount and the amount paid; otherwise the amount paid, in the unit paid.
  let [unit, value] = q.amount;
  const invoice = q.answers ? byId(acts, q.answers) : null;
  if (invoice && !is('R4:paid-only')) {
    const [iu, iv] = invoice.amount;
    if (is('R4:invoice-only')) [unit, value] = [iu, iv];
    else if (iu === unit) value = Math.max(value, iv);
  }

  const { pointer, fork } = pointerOf(q.payee);
  const words = ['valid', 'as shown', ...(fork ? ['fork'] : [])];

  // R10: the refund route a receipt names, counted only where the payer brought the receipt in:
  // the receipt's signer is not the owner of the entry its `paid` names (stand-in S-R10).
  let route = null;
  if (q.refund_route_of && !is('R10:no-route')) {
    const r = byId(acts, q.refund_route_of);
    const payerBrought = r && r['refund route'] && (is('R10:payee-brought-counts')
      || (r.signer === q.payee && r.signer !== ownerOfPaid(acts, r.paid)));
    if (payerBrought) route = r;
  }

  const finish = (lands, by, ctx, w = words) => {
    if (!lands && ctx && is('R8:open-to-flow')) lands = flowEntry(ctx.pointer, q.rail, unit, true);
    const out = { answered_by: by, words: w, lands };
    if (!lands && ctx) {
      const el = elsewhere(ctx, value, unit);
      out.nowhere = el.length ? 'on this rail' : 'on any rail';
      out.elsewhere = el;
    }
    if (receipt && !is('R11:no-rerun')) {
      const paidAs = receipt.paid.pointer ? { pot: 'flow', pointer: receipt.paid.pointer, rail: receipt.paid.rail }
        : { pot: 'vault', vault: receipt.paid.vault, entry: receipt.paid.entry };
      out.meets_rule_5_third = !!lands && (is('R11:paid-ignored') || canon(lands) === canon(paidAs));
    }
    return out;
  };
  const shown = (by) => ({ answered_by: by, words: ['shown'], lands: null });

  // R12: who is asked.
  if (bakeBy && is('R12:bake-pointer')) return finish(flowEntry(pointer, q.rail, unit), 'Money rule 2', null);
  if (invoice && invoice.for && !is('R12:agreement-as-identity')) {
    return finish(flowEntry(pointer, q.rail, unit), 'Money rule 4', null);
  }
  let decl = declOf(acts, q.payee, 'routing declaration');
  if (!decl && is('R12:no-decl-as-empty')) decl = { routing: { cmip: THIS, parameters: { limits: [] } } };
  if (!decl) {
    if (route) return shown('not this cMIP: Money rule 16, open at d0f77ae1 (draft 15 report, choice 7)');
    return finish(flowEntry(pointer, q.rail, unit), 'Money rule 3', null);
  }
  if (decl.routing.cmip !== THIS && !is('R12:ask-anyway')) return shown('another cMIP');
  const limits = parse(decl.routing.parameters);
  if (!limits) return shown('this cMIP');

  const ctx = { limits, pointer, vault: declOf(acts, q.payee, 'vault') };
  if (route && (q.rail === route['refund route'].module || is('R10:route-any-rail'))) {
    if (is('R10:no-limit') || within(limitOf(limits, unit), value)) {
      return finish({ pot: 'refund route', receipt: route.id }, 'this cMIP', ctx);
    }
    return finish(vaultEntry(ctx.vault, q.rail, unit), 'this cMIP', ctx);
  }
  return finish(land(ctx, q.rail, value, unit), 'this cMIP', ctx);
}

// canonical form: keys sorted, so the order of keys in a file never decides a match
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
  const got = base.startsWith('threw') ? null : JSON.parse(JSON.stringify(answer(c, null)));
  const lands = !got ? base : got.lands ? Object.values(got.lands).join(' ') : `no entry${got.nowhere ? ' ' + got.nowhere : ''}`;
  console.log(`${ok ? 'match   ' : 'MISMATCH'} ${c.id} [named ${named}: ${namedDecided ? `decided it (${decided[named].join(', ')})` : 'DID NOT decide it'}]`
    + ` ${got ? got.words.join(', ') : ''}; ${lands}`
    + (got && got.meets_rule_5_third !== undefined ? `; rule 5 third condition ${got.meets_rule_5_third ? 'met' : 'not met'}` : '')
    + ` (by ${got ? got.answered_by : '-'}; all rules that decided it: ${Object.keys(decided).join(' ') || 'none'})`);
  if (!sameAnswer) console.log('         expected', JSON.stringify(strip(c.expected)), '\n         got     ', base);
}

console.log('\nCases whose named rule each rule decides:');
for (const r of RULES) console.log(`  ${r}: ${decidesRule[r].join(' ') || 'none'}`);
const unkilled = Object.entries(killedBy).filter(([, v]) => !v.length).map(([k]) => k);
console.log(`\n${Object.keys(killedBy).length} mutants over ${RULES.length} rules. Mutants no case tells apart from the text: ${unkilled.length ? unkilled.join(', ') : 'none'}`);
console.log(`\n${file.cases.length} cases: ${pass} match, ${fail} mismatch. A match is: the expected answer, and the named rule decided it.`
  + ' This checks the text against its vectors; it verifies nothing of the core.');
process.exit(fail ? 1 : 0);
