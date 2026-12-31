#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// Checks the text of "Custody by the rail's order, draft 3" (reports/dubpay/wave-5/C/custody-draft-3.md) against its
// vectors (vectors-draft-3.json): it applies the text's rules C1 to C9 as code to each case and says whether the answer
// the case expects comes out. It is NOT a verifier of the core: it runs no rail Module, reads no chain and no proof, and
// checks no signature; the rail Module's answer, the rail's point of a payment on its record and routing's answer are
// given by hand in the vectors (stand-ins S-U1 and S-C8), and which chain acts count is given by hand too (Identity's
// rules 9, 10 and 30, home receipts not written). It reads Money's task 17 as the text reads it, with Money's rule 5
// before it (C1), and gives the frame's words; "not asked" is this checker's own word for a receipt the cMIP is not
// asked of, and no answer of the core. Every rule has at least one mutant, a change to the rule said in plain words
// below, and the checker fails on each: run with --mutant <name> to see one fail, --list to list them. Plain Node 18 or
// later, no dependency. DubPay wave 1 J, 31 December 2026. Draft 2's checker (check-draft-2.mjs) stays beside it.
//
// Run: node tools/dubpay/wave-5/custody/check-draft-3.mjs [vectors.json] [--mutant <name> | --list] [--verbose]

import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const flag = (name) => { const i = args.indexOf(name); return i >= 0 ? (args[i + 1] ?? true) : null; };
const vectorsPath = args.find((a) => a.endsWith('.json')) ?? resolve(HERE, '../../../../reports/dubpay/wave-5/C/vectors-draft-3.json');
const verbose = args.includes('--verbose');
const V = JSON.parse(readFileSync(vectorsPath, 'utf8'));
const THIS = V.cmip;

// Every mutant, as plain words: what the rule says, changed in one way. A case passes only where its answer matches and,
// for the rule it is for, at least one mutant of that rule changes some case's answer.
const MUTANTS = {
  'C1:asks-of-a-pointer': 'C1(a): asks this cMIP of a receipt to a payee pointer, as of a vault entry',
  'C1:asks-before-money-checks': 'C1(c): asks this cMIP before Money\'s own checks on the receipt (the unit, the rail Module, the Module\'s word, routing\'s entry)',
  'C1:reads-the-declaration-at-the-act-paid-names': 'C1(d): reads the custody declaration from the chain act paid names, not from the latest counting chain act',
  'C1:takes-a-left-out-receipt-as-valid': 'C1(b): takes a receipt of the payee\'s that the rotation left out as valid, against Identity\'s rule 17',
  'C2:takes-an-unchecked-rotation-as-counting': 'C2: takes a rotation that does not yet count as the chain act at its position',
  'C2:takes-every-rotation-as-the-change': 'C2: takes the first rotation after the chain act paid names as the change, whether or not it took the entry away',
  'C2:compares-entries-by-position': 'C2: reads the entry at its old position in the new vault, instead of its bytes anywhere in it',
  'C2:ignores-a-fork': 'C2: at a fork, takes the first of the two rotations as the chain act',
  'C3a:reads-no-knot': 'C3(a): reads no knot; only the rail orders a payment',
  'C3a:takes-the-receipts-place-for-the-payments': 'C3(a): takes a receipt shown after the change as a payment made after the change',
  'C3a:reads-a-knot-the-wrong-way-round': 'C3(a): reads a receipt shown after the change as a payment made before it',
  'C3b:takes-the-witness-block-as-after': 'C3(b): takes a payment mined in the witness\'s own block as after the change',
  'C3b:takes-any-entry-on-any-record-as-the-witness': 'C3(b): takes a payment to any entry of the new vault, on any network, as the rail\'s witness',
  'C3b:takes-the-latest-witness': 'C3(b): takes the latest payment to the replacing entry as the witness, not the earliest',
  'C3b:reads-a-pending-witness': 'C3(b): lets a pending proof to the replacing entry place the change',
  'C3b:reads-the-rail-before-the-knots': 'C3: reads the rail\'s order before the knots',
  'C3c:answers-valid-where-nothing-orders': 'C3(c): where nothing orders the payment, counts the receipt',
  'C3c:answers-not-valid-where-nothing-orders': 'C3(c): where nothing orders the payment, answers not valid',
  'C4:not-valid-for-before': 'C4: a payment before the change does not count',
  'C4:valid-for-after': 'C4: a payment after the change counts',
  'C4:not-shown-for-kept': 'C4: an entry no rotation took away is not shown',
  'C5:the-payees-own-receipt-like-any-other': 'C5: the payee\'s own receipt after the change is read like any other receipt',
  'C6:reads-no-invoice': 'C6: the invoice a receipt answers places nothing',
  'C6:places-by-the-invoice-on-a-rail-that-does-not-bind-the-purpose': 'C6: the invoice places the payment on a rail whose proof does not bind the purpose',
  'C6:reads-an-unheld-invoice-as-nothing': 'C6: an invoice answered and not held is read as no invoice, instead of unchecked',
  'C7:asks-of-a-refund-receipt': 'C7: asks this cMIP of a receipt to a refund route',
  'C8:not-shown-where-the-cmip-is-not-held': 'C8: answers not shown, instead of unchecked, where the declaration names a cMIP not held',
  'C8:answers-where-the-chain-holds-no-custody-declaration': 'C8: answers as this cMIP where the chain holds no custody declaration, instead of Money\'s two facts',
  'C8:answers-for-another-cmips-declaration': 'C8: answers where the declaration names another cMIP',
  'C9:the-client-says-nothing': 'C9: the client tells the owner, the payer and the payee nothing',
};
const RULES = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'C9'];
const ruleOf = (m) => m.replace(/^(C\d)[a-c]?:.*/, '$1');

// ---- reading the acts ----

const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const vaultInForm = (v) => Array.isArray(v) && v.length > 0 && v.every((e) => Array.isArray(e) && e.length === 3 && e.every((x) => typeof x === 'string')) && new Set(v.map((e) => JSON.stringify(e))).size === v.length;
const custodyInForm = (v) => Array.isArray(v) && v.length === 2 && typeof v[0] === 'string';
const declsOf = (act) => (act.type_number === 0 ? act.fields['4'] : act.fields['8']) ?? [];
const declaration = (act, kind) => declsOf(act).find((d) => d[0] === 'MONEY' && d[1] === kind); // [spec, kind, value] or undefined
const vaultOf = (act) => { const d = declaration(act, 0); return d && vaultInForm(d[2]) ? d[2] : null; };

// The knots: every act id a held act names in a field (the frame, §3, Order), by the fields the pin gives.
function knots(act) {
  const out = [];
  if (act.binding) out.push(act.binding);
  for (const p of act.prev ?? []) out.push(p);
  for (const r of act.refs ?? []) out.push(Array.isArray(r) ? r[0] : r);
  const f = act.fields ?? {};
  if (act.layer === 'Money') {
    if (act.type_number === 2) { out.push(f['10'][1]); if (f['11']) out.push(f['11']); }
    if (act.type_number === 7) { out.push(f['0']); if (f['1']) out.push(f['1']); }
    if (act.type_number === 0 && f['2']) out.push(f['2']);
  }
  if (act.layer === 'Identity' && act.type_number === 1) {
    out.push(f['0']);
    for (const t of f['4'] ?? []) out.push(t[0]);
    for (const d of f['5'] ?? []) out.push(d);
  }
  return out;
}

function makeContext(c) {
  const acts = Object.fromEntries(c.acts.map((a) => [a.id, a]));
  const held = (id) => Boolean(acts[id]);
  // B is shown after A: a path of held acts from B back to A (the frame, §3, Order).
  const shownAfter = (b, a) => {
    const seen = new Set([b]); const queue = [b];
    while (queue.length) { const x = queue.shift(); for (const y of knots(acts[x])) { if (y === a) return true; if (held(y) && !seen.has(y)) { seen.add(y); queue.push(y); } } }
    return false;
  };
  const chainOf = (identity) => c.acts.filter((a) => a.layer === 'Identity' && a.identity === identity).sort((x, y) => x.position - y.position);
  const answerOf = (rcpt) => c.module_answers?.[rcpt.fields['1']];
  return { acts, held, shownAfter, chainOf, answerOf };
}

// The counting chain acts of an identity, position by position (Identity, rules 9, 10 and 30, as the vectors give them).
function countingWalk(chain, mut) {
  const byPos = new Map();
  for (const a of chain) { if (!byPos.has(a.position)) byPos.set(a.position, []); byPos.get(a.position).push(a); }
  const out = []; // { position, act | null, unchecked: [], fork: [] }
  for (const pos of [...byPos.keys()].sort((x, y) => x - y)) {
    const here = byPos.get(pos);
    const counting = here.find((a) => a.counts === true || (mut === 'C2:takes-an-unchecked-rotation-as-counting' && a.counts === 'unchecked') || (mut === 'C2:ignores-a-fork' && a.counts === 'fork'));
    if (counting) { out.push({ position: pos, act: counting }); continue; }
    if (here.some((a) => a.counts === 'unchecked')) { out.push({ position: pos, act: null, unchecked: here.filter((a) => a.counts === 'unchecked') }); break; }
    if (here.some((a) => a.counts === 'fork')) { out.push({ position: pos, act: null, fork: here.filter((a) => a.counts === 'fork') }); break; }
    break; // nothing counts at this position: later positions are not evaluated (Identity, rule 10)
  }
  return out;
}

const R = (answer, cmip, order, order_by, by, extra = {}) => ({ answer, cmip, order, order_by, by, qualifier: extra.qualifier ?? null, names: extra.names ?? [], reason: extra.reason ?? '' });

// ---- the rules, as code ----

function answer(c, mut = null) {
  const ctx = makeContext(c);
  const { acts, held, shownAfter, chainOf, answerOf } = ctx;
  if (c.question.ask === 'client') return display(c, ctx, mut);
  const rcpt = acts[c.question.receipt];
  const paid = rcpt.fields['10'];

  // C7, C1(a): which receipts this cMIP is asked of
  if (paid[0] === 2 && mut !== 'C7:asks-of-a-refund-receipt') return R('not asked', 'not asked', 'none', 'none', 'C7', { names: [paid[1]], reason: 'Money, rule 16: conditions (a) and (b) are met by the route' });
  if (paid[0] === 0 && mut !== 'C1:asks-of-a-pointer') return R('not asked', 'not asked', 'none', 'none', 'C1', { reason: 'paid is of case 0, a payee pointer: not this task\'s' });

  // C1(b): the chain act and the entry
  const chainAct = acts[paid[1]];
  if (!chainAct) return R('unchecked', 'not asked', 'none', 'none', 'C1', { names: [paid[1]], reason: 'Money, rule 5: the chain act paid names is not held' });
  if (chainAct.layer !== 'Identity') return R('not valid', 'not asked', 'none', 'none', 'C1', { names: [paid[1]], reason: 'Money, rule 5: paid names a held act not of its case\'s kind' });
  const vault = vaultOf(chainAct);
  if (!vault) return R('not valid', 'not asked', 'none', 'none', 'C1', { names: [chainAct.id], reason: 'Money, rule 5: paid names a chain act that carries no vault declaration' });
  const entry = vault[paid[2]];
  if (!entry) return R('not valid', 'not asked', 'none', 'none', 'C1', { names: [chainAct.id], reason: 'Money, rule 5: a position its list does not have' });
  const payee = chainAct.identity;
  const chain = chainOf(payee);
  const walk = countingWalk(chain, mut);

  // C1(c): Money's checks that need no order, before this cMIP
  const ma = answerOf(rcpt);
  if (mut !== 'C1:asks-before-money-checks') {
    if (rcpt.fields['0'] !== entry[1]) return R('not valid', 'not asked', 'none', 'none', 'C1', { reason: 'Money, rule 5(a): the rail Module is not the entry\'s' });
    if (!ma) return R('unchecked', 'not asked', 'none', 'none', 'C1', { reason: 'no Module answer given for the proof' });
    if (ma.word === 'invalid') return R('not valid', 'not asked', 'none', 'none', 'C1', { reason: 'Money, rule 9: the Module\'s word is invalid' });
    if (ma.word !== 'valid') return R('unchecked', 'not asked', 'none', 'none', 'C1', { reason: `Money, rule 9: the Module's word is ${ma.word}` });
    if (rcpt.fields['4'][0] !== entry[0]) return R('not valid', 'not asked', 'none', 'none', 'C1', { reason: 'Money, rule 5(a): the receipt\'s unit is not the vault entry\'s' });
    if (ma.entry !== entry[2]) return R('not valid', 'not asked', 'none', 'none', 'C1', { reason: 'Money, rule 5(a): the entry the Module states is not the one paid names' });
    if (!same(ma.amount, rcpt.fields['4'])) return R('not valid', 'not asked', 'none', 'none', 'C1', { reason: 'Money, rule 9: the amount is not the one the Module states' });
    const routing = c.routing_by_hand?.[rcpt.id];
    if (routing && !same(routing.entry, paid)) return R('not valid', 'not asked', 'none', 'none', 'C1', { reason: 'Money, rule 5(c): the entry is not the one rule 3 gives for that payment' });
  }
  // C1(b), for the payee's own receipt: left out by a counting rotation after its binding (Identity, rule 17)
  if (rcpt.signer === payee && mut !== 'C1:takes-a-left-out-receipt-as-valid') {
    const bound = acts[rcpt.binding];
    const later = walk.filter((w) => w.act && bound && w.position > bound.position).map((w) => w.act);
    const leftOutBy = later.find((rot) => !shownAfter(rot.id, rcpt.id));
    if (leftOutBy) return R('not valid', 'not asked', 'none', 'none', 'C1', { names: [leftOutBy.id], reason: 'Identity, rule 17: left out by the rotation, which keeps no path to it' });
  }

  // C1(d), C8: the custody declaration in the counting chain
  let custody; // the latest kind 3 value, or undefined
  const source = mut === 'C1:reads-the-declaration-at-the-act-paid-names' ? [chainAct] : walk.filter((w) => w.act).map((w) => w.act);
  for (const act of source) { const d = declaration(act, 3); if (d) custody = d[2]; }
  const none = custody === undefined || custody === null || !custodyInForm(custody);
  if (none && mut !== 'C8:answers-where-the-chain-holds-no-custody-declaration') {
    const latest = walk.filter((w) => w.act).at(-1)?.act;
    return R('shown', 'not asked', 'none', 'none', 'C8', { names: latest && latest.id !== chainAct.id ? [latest.id] : [], reason: 'Money, rule 5: the chain holds no custody declaration; two facts, the payment and the entry\'s standing' });
  }
  if (!none && custody[0] !== THIS) {
    const info = V.cmips?.[custody[0]];
    if (!info || info.held === false) { if (mut !== 'C8:not-shown-where-the-cmip-is-not-held') return R('unchecked', 'not held', 'none', 'none', 'C8', { names: [custody[0]], reason: 'Money, §5: the cMIP named is not held' }); return R('not shown', 'not held', 'none', 'none', 'C8', { names: [custody[0]] }); }
    if (mut !== 'C8:answers-for-another-cmips-declaration') return R('not asked', 'not asked', 'none', 'none', 'C8', { names: [custody[0]], reason: 'the declaration names another cMIP' });
  }

  // C2: the walk from the chain act paid names, and the change
  let change = null, latestRead = chainAct;
  for (const w of walk) {
    if (w.position <= chainAct.position) continue;
    if (w.unchecked) return R('unchecked', 'answered', 'none', 'C2', 'C2', { names: w.unchecked.map((a) => a.id), reason: 'Identity, rule 9: a rotation that does not yet count, naming the receipts lacking' });
    if (w.fork) return R('valid', 'answered', 'kept', 'C2', 'C4', { qualifier: 'as shown', names: [latestRead.id, ...w.fork.map((a) => a.id)], reason: 'Identity, rule 30: fork; the chain act before stays the tip' });
    const rot = w.act;
    latestRead = rot;
    const d = declaration(rot, 0);
    let took;
    if (mut === 'C2:takes-every-rotation-as-the-change') took = true;
    else if (!d) took = false;
    else if (d[2] === null || !vaultInForm(d[2])) took = true;
    else if (mut === 'C2:compares-entries-by-position') took = !same(d[2][paid[2]], entry);
    else took = !d[2].some((e) => same(e, entry));
    if (took) { change = rot; break; }
  }
  if (!change) {
    if (mut === 'C4:not-shown-for-kept') return R('not shown', 'answered', 'kept', 'C2', 'C4', { names: [latestRead.id] });
    return R('valid', 'answered', 'kept', 'C2', 'C4', { qualifier: 'as shown', names: [latestRead.id], reason: 'no counting rotation after the chain act paid names took the entry away' });
  }

  // C5: the payee's own receipt after the change
  if (rcpt.signer === payee && shownAfter(rcpt.id, change.id) && mut !== 'C5:the-payees-own-receipt-like-any-other') {
    return R('valid', 'answered', 'after', 'C3(a)', 'C5', { names: [change.id, rcpt.id], reason: 'the payee\'s own receipt, bound to the rotation, counts against the payee' });
  }

  // C3(a) and C6: knots
  const payment = ma.payment;
  const receiptsOfPayment = c.acts.filter((a) => a.layer === 'Money' && a.type_number === 2 && answerOf(a)?.word === 'valid' && answerOf(a)?.payment === payment);
  const knotsOrder = () => {
    if (mut === 'C3a:reads-no-knot') return null;
    const inv = rcpt.fields['11'];
    if (inv && !held(inv) && mut !== 'C6:reads-an-unheld-invoice-as-nothing') return { order: 'unchecked', by: 'C6', names: [inv], reason: 'Money, rule 13: the invoice answered is not held' };
    const before = receiptsOfPayment.some((r) => shownAfter(change.id, r.id)) || (mut === 'C3a:reads-a-knot-the-wrong-way-round' && receiptsOfPayment.some((r) => shownAfter(r.id, change.id)));
    if (before) { const r = receiptsOfPayment.find((r) => shownAfter(change.id, r.id)) ?? receiptsOfPayment.find((r) => shownAfter(r.id, change.id)); return { order: 'before', by: 'C3(a)', names: [change.id, r.id], reason: 'the change is shown after a receipt of the payment' }; }
    const binds = V.modules[rcpt.fields['0']]?.fields?.['13']?.includes(1) || mut === 'C6:places-by-the-invoice-on-a-rail-that-does-not-bind-the-purpose';
    if (inv && held(inv) && binds && mut !== 'C6:reads-no-invoice' && shownAfter(inv, change.id)) return { order: 'after', by: 'C6', names: [change.id, inv], reason: 'the invoice answered is shown after the change, and the payment committed to it' };
    if (mut === 'C3a:takes-the-receipts-place-for-the-payments' && shownAfter(rcpt.id, change.id)) return { order: 'after', by: 'C3(a)', names: [change.id, rcpt.id] };
    return null;
  };
  // C3(b): the rail's record
  const railOrder = () => {
    const point = ma.rail_point;
    if (!point) return null;
    const newVault = vaultOf(change) ?? [];
    const witnesses = c.acts.filter((a) => a.layer === 'Money' && a.type_number === 2 && a.fields['10'][0] === 1 && a.fields['10'][1] === change.id).map((a) => ({ a, m: answerOf(a), e: newVault[a.fields['10'][2]] }))
      .filter(({ m, e }) => m && (m.word === 'valid' || (mut === 'C3b:reads-a-pending-witness' && m.word === 'pending')) && m.rail_point && e)
      .filter(({ m, e }) => mut === 'C3b:takes-any-entry-on-any-record-as-the-witness' || (e[0] === entry[0] && e[1] === entry[1] && m.rail_point.network === point.network));
    if (!witnesses.length) return null;
    const pick = mut === 'C3b:takes-the-latest-witness' ? Math.max : Math.min;
    const h = pick(...witnesses.map(({ m }) => m.rail_point.height));
    const w = witnesses.find(({ m }) => m.rail_point.height === h);
    const before = mut === 'C3b:takes-the-witness-block-as-after' ? point.height < h : point.height <= h;
    return { order: before ? 'before' : 'after', by: 'C3(b)', names: [change.id, w.a.id], qualifier: before ? 'as shown' : null, reason: before ? `height ${point.height} is not above the witness's ${h}` : `height ${point.height} is above the witness's ${h}` };
  };
  const first = mut === 'C3b:reads-the-rail-before-the-knots' ? [railOrder, knotsOrder] : [knotsOrder, railOrder];
  let placed = null;
  for (const f of first) { placed = f(); if (placed) break; }

  // C3(c), C4: the answer
  if (!placed) {
    if (mut === 'C3c:answers-valid-where-nothing-orders') return R('valid', 'answered', 'none', 'C3(c)', 'C4', { names: [change.id] });
    if (mut === 'C3c:answers-not-valid-where-nothing-orders') return R('not valid', 'answered', 'none', 'C3(c)', 'C4', { names: [change.id] });
    return R('not shown', 'answered', 'none', 'C3(c)', 'C4', { names: [change.id], reason: 'the order of the payment against the change; the rail\'s proof is what would show it' });
  }
  if (placed.order === 'unchecked') return R('unchecked', 'answered', 'none', placed.by, 'C4', { names: placed.names, reason: placed.reason });
  if (placed.order === 'before') return R(mut === 'C4:not-valid-for-before' ? 'not valid' : 'valid', 'answered', 'before', placed.by, 'C4', { qualifier: placed.qualifier ?? null, names: placed.names, reason: placed.reason });
  return R(mut === 'C4:valid-for-after' ? 'valid' : 'not valid', 'answered', 'after', placed.by, 'C4', { names: placed.names, reason: placed.reason });
}

// C9: what a client displays, in plain words, as the text's conformance lines say
function display(c, ctx, mut) {
  if (mut === 'C9:the-client-says-nothing') return { display: [], by: 'C9' };
  const q = c.question;
  const chain = ctx.chainOf(c.acts.find((a) => a.layer === 'Identity')?.identity);
  const walk = countingWalk(chain, mut);
  const counting = walk.filter((w) => w.act).map((w) => w.act);
  let custody; for (const a of counting) { const d = declaration(a, 3); if (d) custody = d[2]; }
  const named = custody && custodyInForm(custody) && custody[0] === THIS;
  const lines = [];
  if (q.client === 'owner') {
    if (named && q.about_to_sign?.type === 'Rotation' && q.about_to_sign.replaces?.length) lines.push('payments to the old entry the acts or the rail place before this rotation count', 'payments placed after it do not count', 'the rest are not shown: a dispute for people', 'this rotation\'s own words place nothing', 'on a rail that keeps a record, the window closes at the first payment to the new entry');
  }
  if (q.client === 'payer') {
    const [, actId, pos] = q.about_to_pay; const act = ctx.acts[actId]; const entry = vaultOf(act)?.[pos];
    for (const w of walk) if (w.unchecked && w.position > act.position) for (const rot of w.unchecked) { const d = declaration(rot, 0); if (d && (d[2] === null || !vaultInForm(d[2]) || !d[2].some((e) => same(e, entry)))) lines.push(`the entry may be replaced by a rotation the homes have not yet receipted: ${rot.id}`); }
  }
  if (q.client === 'payee') {
    const [, actId, pos] = q.about_to_sign.paid; const act = ctx.acts[actId]; const entry = vaultOf(act)?.[pos];
    for (const rot of counting) { if (rot.position <= act.position) continue; const d = declaration(rot, 0); if (d && (d[2] === null || !vaultInForm(d[2]) || !d[2].some((e) => same(e, entry)))) { lines.push(`this receipt is to an entry your rotation ${rot.id} replaced: it will count against you`); break; } }
  }
  return { display: lines, by: 'C9' };
}

// ---- running ----

const canon = (x) => JSON.stringify(x.display ? { display: x.display, by: x.by } : { answer: x.answer, cmip: x.cmip, order: x.order, order_by: x.order_by, by: x.by, qualifier: x.qualifier ?? null, names: [...(x.names ?? [])].sort() });
const live = V.cases.filter((c) => c.since_draft_2 !== 'fallen');
const fallen = V.cases.filter((c) => c.since_draft_2 === 'fallen');
const run = (mut) => live.map((c) => { const got = answer(c, mut); return { c, got, ok: canon(got) === canon(c.expected) }; });

if (args.includes('--list')) { for (const [k, v] of Object.entries(MUTANTS)) console.log(`${k}: ${v}`); process.exit(0); }
const one = flag('--mutant');
if (typeof one === 'string') {
  if (!MUTANTS[one]) { console.error(`no such mutant: ${one}`); process.exit(2); }
  const results = run(one); const changed = results.filter((r) => !r.ok);
  console.log(`mutant ${one}: ${MUTANTS[one]}`);
  for (const r of changed) console.log(`  ${r.c.id}: expected ${canon(r.c.expected)}, got ${canon(r.got)}`);
  console.log(`${changed.length} of ${results.length} cases change; the checker ${changed.length ? 'fails' : 'does NOT fail'} on this mutant`);
  process.exit(changed.length ? 1 : 0);
}

const results = run(null);
let failed = 0;
for (const r of results) {
  if (verbose || !r.ok) console.log(`${r.ok ? 'match   ' : 'MISMATCH'} ${r.c.id} ${r.c.rule}: ${r.ok ? '' : `expected ${canon(r.c.expected)}\n                 got      ${canon(r.got)}`}`);
  if (!r.ok) failed++;
}
// Each rule: at least one case, at least one mutant, and each mutant changes some case's answer.
const covered = new Map(RULES.map((r) => [r, live.filter((c) => c.rule === r || (c.also ?? []).includes(r)).length]));
const unkilled = [];
for (const m of Object.keys(MUTANTS)) { if (run(m).every((r) => r.ok)) unkilled.push(m); }
const rulesWithMutants = new Set(Object.keys(MUTANTS).map(ruleOf));
const uncovered = RULES.filter((r) => !covered.get(r) || !rulesWithMutants.has(r));
// Each case: at least one mutant of the rule it names (or of a rule in `also`) changes its own answer; otherwise the
// case is not told by that rule, and either its label or the rule's mutants are wrong (added at DubPay's reread, 31 Dec).
const moved = new Map(live.map((c) => [c.id, new Set()]));
for (const m of Object.keys(MUTANTS)) { for (const r of run(m)) if (!r.ok) moved.get(r.c.id).add(ruleOf(m)); }
const untold = live.filter((c) => ![c.rule, ...(c.also ?? [])].some((r) => moved.get(c.id).has(r)));
console.log(`${results.length} cases, ${results.length - failed} match`);
console.log(`${Object.keys(MUTANTS).length} mutants over ${rulesWithMutants.size} rules`);
console.log(`${live.length - untold.length} of ${live.length} cases moved by a mutant of the rule they name`);
if (untold.length) console.log(`cases no mutant of their named rule moves: ${untold.map((c) => `${c.id} (${c.rule})`).join(', ')}`);
console.log(`${fallen.length} cases of draft 2 fallen, listed with the line that fell them and not run; rules and the cases for each: ${RULES.map((r) => `${r} ${covered.get(r)}`).join(', ')}`);
if (unkilled.length) console.log(`mutants that change no answer: ${unkilled.join(', ')}`);
if (uncovered.length) console.log(`rules without a case or without a mutant: ${uncovered.join(', ')}`);
process.exit(failed || unkilled.length || uncovered.length ? 1 : 0); // the per-case count above is reported, not enforced: see report-draft-3.md, DubPay's reread note
