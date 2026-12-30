#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// The checker of "Routing by unit limits, draft 3" (reports/dubpay/wave-5/A/routing-draft-3.md).
// It checks that the cMIP's text and its vectors agree, and nothing more. It applies the text's rules
// R1 to R12 as code to each case and compares the answer with the case's expected one. It is no
// verifier of the core: it checks no signature, no sequence, no rail proof and no byte; it trusts every
// act a case lists. Built on the MIR's rewrite as pinned at MOR main dcde58a7 (docs/mir/next/MIR.md,
// sha256 f2360d96…) and the payment cMIP's draft 1 (Dubsar main dafd075): a draft on a draft, not a
// frozen core. No dependency, Node 18 or later. DubPay wave 1 H, 30 December 2026.
//
// Which rule decided a case. Every rule has one or more "mutants": the rule removed, or changed into
// a reading another session could take (listed in MUTANTS below, each in plain words). For every case
// the checker runs the case once as the text says, then once under each mutant alone. A rule decided
// the case where at least one of its mutants changes the answer. A case passes only where (1) its
// answer is the expected one, whole, (2) its named rule is among the rules that decided it, and
// (3) its acts carry every field their formats require and reach a text, so that no case passes on a
// missing field.
//
// Run: node tools/dubpay/wave-5/routing/check-draft-3.mjs [path to vectors-draft-3.json]
// To see it fail: add --mutant and a name below, as in --mutant R5:all-flow. The text's rule is then
// replaced by that mutant, and every case it changes is a mismatch.

import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const at = args.indexOf('--mutant');
const AS_IF = at < 0 ? null : args.splice(at, 2)[1];
const path = args[0] || resolve(here, '../../../../reports/dubpay/wave-5/A/vectors-draft-3.json');
const file = JSON.parse(readFileSync(path, 'utf8'));
const THIS = file.cmip;

// The names and their numbers (Money, §3; Identity, §3), and the fields each format requires.
const TYPES = { 'Payee pointer': 0, Receipt: 2, Invoice: 6, 'Invoice end': 7 };
const KINDS = { vault: 0, 'routing declaration': 2, 'custody declaration': 3 };
const CHAIN_ACTS = { Genesis: 0, Rotation: 1 };
const FIELDS = { 0: { must: [0, 1, 3, 4], may: [2] }, 2: { must: [0, 1, 4, 10], may: [11, 12, 13] }, 6: { must: [0, 1], may: [2, 3, 4] } };

// Each rule's mutants: what "removed" or "changed" means for it, in plain words.
const MUTANTS = {
  R1: { 'first-pointer': 'the pointer that counts is version 1, the line not walked',
        'reads-serves': 'what the invoice serves is read: a payment for an act of an agreement goes to the vault',
        'rail-twice-counts': 'a pointer with a rail twice is read as any other',
        'vault-twice-read': 'a vault with an entry twice is read, its entries kept',
        'as-it-stands': 'a verifier reads the pointer as the chain stands now, the order never asked' },
  R2: { lenient: 'any parameters are read: unknown keys ignored, a missing list taken as empty, any number taken as a limit',
        'faults-the-declaration': 'parameters outside the grammar are read as no declaration: the flow by default' },
  R3: { largest: 'a unit named twice takes the larger limit',
        'unnamed-unlimited': 'a unit no pair names has no limit (all to the flow)',
        'any-unit': 'a limit written for one unit is read for every unit',
        'default-unsaid': 'the limit of a unit no pair names is not said to be this cMIP\'s default' },
  R4: { 'paid-only': 'the amount paid is compared, never the invoice\'s',
        'invoice-only': 'the invoice\'s amount is compared, in its own unit, never the amount paid',
        'cross-unit': 'an invoice in another unit is compared too, number against number',
        'unheld-ignored': 'an invoice not held is passed over: the amount paid alone is compared',
        'unheld-always': 'an invoice not held leaves the entry unchecked even where the amount paid alone settles it' },
  R5: { 'all-flow': 'every payment goes to the flow', 'all-vault': 'every payment goes to the vault',
        'strictly-below': 'only a payment smaller than the limit goes to the flow' },
  R6: { 'last-rail': 'the last matching rail of the pointer, not the first',
        'any-module': 'the first rail that carries the unit, whatever rail Module is paid on',
        'no-fallback': 'within the limit, no flow rail on the rail paid: no entry (no vault)',
        'ignore-carries': 'a pointer\'s rail is taken whatever units its rail Module\'s specification states' },
  R7: { 'any-module': 'the first vault entry of the unit, whatever its rail Module',
        'any-unit': 'the first vault entry on the rail Module paid, whatever its unit',
        'last-entry': 'the last matching vault entry, not the first' },
  R8: { 'open-to-flow': 'where no entry is found, the flow on the rail paid, whatever the limit',
        'rails-unnamed': 'no entry is said, and the rails on which it would land are not named',
        'unheld-silent': 'a rail Module not held is left out of the answer, unsaid' },
  R9: { 'no-fork-word': 'a fork is not displayed', 'first-branch': 'a fork is followed down its first branch listed',
        'none-on-fork': 'a forked line has no pointer that counts, not even the last before the fork',
        'ignore-rotation': 'a rotation that keeps one side of a fork changes nothing',
        'first-version-1': 'of two pointers of version 1, the first listed counts' },
  R10: { routed: 'a refund is asked of the payer\'s own routing, as draft 2 read it',
         'any-receipt-counts': 'a refund route counts whoever\'s receipt names it',
         'owed-back-not-asked': 'money owed back and paid as an ordinary payment is not asked either' },
  R11: { 'no-rerun': 'the verifier does not rerun the routing: no answer on condition (c)',
         'asked-first': 'this cMIP is asked before Money\'s and the payment cMIP\'s own checks',
         'paid-ignored': '(c) holds wherever there is an entry, whatever `paid` names',
         'pot-only': '(c) holds where the pot is the one given, whichever entry of it was paid',
         'latest-routing': 'the latest routing declaration is read, the order of a rotation never asked',
         'never-shown': 'a rotation that changed the routing leaves (c) not shown even where the entry is the same' },
  R12: { 'no-decl-as-empty': 'a payee declaring no routing is routed as if it declared this cMIP with no limit',
         'ask-anyway': 'a declaration naming another cMIP is run by this one',
         'outside-form-as-r2': 'a declaration outside its form is answered as parameters outside the grammar',
         'null-keeps': 'a null leaves the declaration before it standing',
         'broken-keeps-old': 'a declaration outside its form leaves the one before it standing',
         'agreement-as-identity': 'an agreement as payee is answered as an identity that declared nothing',
         'signer-routes': 'a payment to an agreement is routed by the declaration of whoever signed its pointer',
         'payer-agreement-not-asked': 'a payment from an agreement is not asked',
         'bake-pointer': 'money for a bare bake goes to its baker\'s pointer, this cMIP not asked' },
};
const RULES = Object.keys(MUTANTS);
const ALL = RULES.flatMap((r) => Object.keys(MUTANTS[r]).map((m) => `${r}:${m}`));
if (AS_IF !== null && !ALL.includes(AS_IF)) { console.error(`no such mutant: ${AS_IF}. The names:\n  ${ALL.join('\n  ')}`); process.exit(2); }

// Canonical form: keys sorted, so the order of keys in a file never decides a match.
const canon = (x) => Array.isArray(x) ? `[${x.map(canon).join(',')}]`
  : x && typeof x === 'object' ? `{${Object.keys(x).sort().map((k) => JSON.stringify(k) + ':' + canon(x[k])).join(',')}}` : JSON.stringify(x);
const same = (a, b) => canon(a) === canon(b);
const twice = (list) => list.some((x, i) => list.slice(0, i).some((y) => same(x, y)));
// In the vectors a hash and a byte string are test names, told by their prefix.
const isHash = (x) => typeof x === 'string' && /^(id|ptr|chain|inv|rcpt|bake|text|agr|unit|mod|cmip)-/.test(x);
const isBytes = (x) => typeof x === 'string' && /^(addr|src|proof)-/.test(x);
const isUint = (x) => Number.isSafeInteger(x) && x >= 0;
const isList = Array.isArray;
const DEFAULT = "by this cMIP's default";

function answer(c, mut) {
  const is = (m) => mut === m;
  const acts = c.acts;
  const held = (id) => acts.find((a) => a.id === id) || null;
  const isAgreement = (id) => Object.hasOwn(file.agreements, id);

  // ---- The declarations (Money, §3): the latest in the chain stands; null removes the kind; a value
  // outside its form is read as none from that chain act on.
  const inForm = (kind, v) => kind === 0
    ? isList(v) && v.length > 0 && v.every((e) => isList(e) && e.length === 3 && isHash(e[0]) && isHash(e[1]) && isBytes(e[2])) && (is('R1:vault-twice-read') || !twice(v))
    : isList(v) && v.length === 2 && isHash(v[0]);
  const chainOf = (who) => {
    const out = acts.filter((a) => a.type === 'Genesis' && a.identity === who).slice(0, 1);
    for (let next = out[0]; next;) { next = acts.find((a) => a.type === 'Rotation' && a.prev === out[out.length - 1].id); if (next) out.push(next); }
    return out;
  };
  const declared = (chain, name) => {
    let d = { value: null, because: `no ${name}` };
    for (const act of chain) for (const x of act.declarations) {
      if (x.spec !== 'MONEY' || x.kind !== KINDS[name]) continue;
      if (x.value === null) { if (!is('R12:null-keeps')) d = { value: null, because: 'null removed the kind' }; }
      else if (inForm(x.kind, x.value)) d = { value: x.value, act: act.id };
      else if (!is('R12:broken-keeps-old')) d = { value: null, because: `the ${name} is outside its form, read as none` };
    }
    return d;
  };

  // ---- R1 and R9: the pointer that counts (Money, rule 1; the frame, §3, Numbered lines).
  const leftOutBy = (p, chain) => { // Identity, rule 17: the rotation that left the pointer out or disowned it
    const from = p.binding ? chain.findIndex((a) => a.id === p.binding) : chain.length - 1;
    const r = chain.slice(from + 1).find((x) => x.disowned.includes(p.id) || !x.kept.includes(p.id));
    return r ? r.id : null;
  };
  const pointerOf = (payee, chain) => {
    const ps = acts.filter((a) => a.type === 'Payee pointer' && a.fields[0] === payee
      && (is('R1:rail-twice-counts') || !twice(a.fields[3])) && (is('R9:ignore-rotation') || !leftOutBy(a, chain)));
    const first = ps.filter((p) => p.fields[1] === 1);
    if (first.length > 1 && !is('R9:first-version-1')) return { pointer: null, line: [], fork: !is('R9:no-fork-word') };
    if (!first.length) return { pointer: null, line: [], fork: false };
    const line = [first[0]];
    for (;;) {
      const last = line[line.length - 1];
      if (is('R1:first-pointer')) return { pointer: last, line, fork: false };
      const next = ps.filter((p) => p.fields[2] === last.id && p.fields[1] === last.fields[1] + 1);
      if (next.length === 1 || (next.length > 1 && is('R9:first-branch'))) { line.push(next[0]); continue; }
      if (next.length > 1 && is('R9:none-on-fork')) return { pointer: null, line: [], fork: true };
      return { pointer: last, line, fork: next.length > 1 && !is('R9:no-fork-word') };
    }
  };

  // ---- R2: the grammar. The pairs, or null where the parameters are not this cMIP's grammar.
  const parse = (params) => {
    const map = params && typeof params === 'object' && !isList(params) ? params : null;
    if (is('R2:lenient')) return (map && isList(map[0]) ? map[0] : []).filter((p) => isList(p) && typeof p[1] === 'number');
    if (!map || Object.keys(map).some((k) => k !== '0') || !isList(map[0])) return null;
    return map[0].every((p) => isList(p) && p.length === 2 && isHash(p[0]) && isUint(p[1])) ? map[0] : null;
  };
  const outsideGrammar = (chain, act) => ({ answer: 'not shown', by: THIS, entry: null, lands_on: null, reason: `the parameters ${act || chain[chain.length - 1].id} declares are outside this cMIP's grammar` });
  // ---- R3: a unit's limit: the smallest any pair gives it; where none names it, 0 by this cMIP's default.
  const limitOf = (pairs, unit) => {
    const ls = pairs.filter(([u]) => u === unit || is('R3:any-unit')).map(([, l]) => l);
    if (!ls.length) return { limit: is('R3:unnamed-unlimited') ? Infinity : 0, byDefault: !is('R3:default-unsaid') };
    return { limit: is('R3:largest') ? Math.max(...ls) : Math.min(...ls), byDefault: false };
  };
  // ---- R5: within the limit, the flow.
  const within = (limit, value) => is('R5:all-flow') ? true : is('R5:all-vault') ? false
    : limit > 0 && (is('R5:strictly-below') ? value < limit : value <= limit);
  // ---- R6: what a rail carries is what its rail Module's specification states (null: not held).
  const unitsOf = (module) => (file.modules[module] && file.modules[module].spec_held ? file.modules[module].words.units : null);
  const flowEntry = (pointer, rail, unit, whatever = false) => {
    if (!pointer) return null;
    const ok = ([m]) => (m === rail || is('R6:any-module')) && (whatever || is('R6:ignore-carries') || (unitsOf(m) || []).includes(unit));
    const i = is('R6:last-rail') ? pointer.fields[3].findLastIndex(ok) : pointer.fields[3].findIndex(ok);
    return i < 0 ? null : [0, pointer.id, i];
  };
  // ---- R7: the first vault entry of the unit on the rail Module paid, in the declaration's own list.
  const vaultEntry = (vault, rail, unit) => {
    if (!vault.value) return null;
    const ok = ([u, m]) => (u === unit || is('R7:any-unit')) && (m === rail || is('R7:any-module'));
    const i = is('R7:last-entry') ? vault.value.findLastIndex(ok) : vault.value.findIndex(ok);
    return i < 0 ? null : [1, vault.act, i];
  };
  const land = (ctx, rail, unit, value) => {
    if (within(limitOf(ctx.pairs, unit).limit, value)) {
      const f = flowEntry(ctx.pointer, rail, unit);
      if (f || is('R6:no-fallback')) return f;
    }
    return vaultEntry(ctx.vault, rail, unit);
  };

  // ---- R3 to R9 on one payment: the entry, or none with the rails that would take it (R8).
  const route = (ctx, accepts) => {
    const [unit, sent] = accepts.amount;
    // R4: the amount compared, in the unit paid.
    let value = sent, limitUnit = unit;
    if (accepts.invoice) {
      const invoice = held(accepts.invoice);
      if (!invoice) {
        const settled = same(land(ctx, accepts.rail, unit, sent), land(ctx, accepts.rail, unit, Infinity));
        if (is('R4:unheld-always') || (!settled && !is('R4:unheld-ignored'))) {
          return { answer: 'unchecked', by: THIS, entry: null, lands_on: null, lacking: accepts.invoice };
        }
      } else if (is('R4:invoice-only')) [limitUnit, value] = invoice.fields[1];
      else if (!is('R4:paid-only') && (invoice.fields[1][0] === unit || is('R4:cross-unit'))) value = Math.max(sent, invoice.fields[1][1]);
      if (invoice && invoice.fields[3] && is('R1:reads-serves')) value = Infinity;
    }
    let entry = land(ctx, accepts.rail, limitUnit, value);
    if (!entry && is('R8:open-to-flow')) entry = flowEntry(ctx.pointer, accepts.rail, unit, true);
    const { limit, byDefault } = limitOf(ctx.pairs, limitUnit);
    // As shown: it names what it rests on, the pointer that counts and the last chain act read (the frame, §5).
    const out = { answer: 'shown', qualifier: 'as shown', by: THIS, entry, lands_on: entry ? (entry[0] === 0 ? 'flow' : 'vault') : null,
      rests_on: [...(ctx.pointer ? [ctx.pointer.id] : []), ctx.last] };
    if (byDefault) out.by_default = DEFAULT;
    if (ctx.fork) out.beside = 'fork';
    if (!entry) {
      const rails = ctx.pointer ? ctx.pointer.fields[3].map(([m]) => m) : [];
      const entries = (ctx.vault.value || []).filter(([u]) => u === limitUnit).map(([, m]) => m);
      const modules = [...new Set([...rails, ...entries])].filter((m) => m !== accepts.rail);
      const lands = modules.filter((m) => land(ctx, m, limitUnit, value));
      const unread = is('R8:unheld-silent') ? [] : modules.filter((m) => !lands.includes(m) && !unitsOf(m) && within(limit, value));
      out.other_rails = is('R8:rails-unnamed') ? [] : lands;
      out.modules_unchecked = unread;
      out.nowhere = lands.length || unread.length ? 'on this rail' : 'on any rail';
    }
    return out;
  };

  // ---- R12: who is asked, for a payment to `who`, on the chain given.
  const byDefaultFlow = (pointer, rail, where, because) => ({ answer: 'not asked', where, core: { by_default: 'the flow', pointer: pointer ? pointer.id : null,
    positions_on_this_rail: pointer ? pointer.fields[3].flatMap(([m], i) => (m === rail ? [i] : [])) : [], because } });
  const askFor = (who, accepts, chain) => {
    const { pointer, fork } = pointerOf(who, chainOf(who));
    if (isAgreement(who) && is('R12:signer-routes')) chain = chainOf(pointer.signer);
    else if (isAgreement(who) && !is('R12:agreement-as-identity')) return byDefaultFlow(pointer, accepts.rail, 'Money, rule 4', 'the payee is an agreement');
    const invoice = held(accepts.invoice);
    if (invoice && isAgreement(invoice.fields[2]) && is('R12:payer-agreement-not-asked')) return { answer: 'not asked', where: 'Agreements' };
    if (is('R10:owed-back-not-asked') && acts.some((a) => a.type === 'Receipt' && a.signer === who && a.fields[13])) return { answer: 'not asked', where: 'Money, rule 16' };
    const d = declared(chain, 'routing declaration');
    if (!d.value) {
      if (is('R12:no-decl-as-empty') && d.because.startsWith('no ')) d.value = [THIS, { 0: [] }];
      else if (is('R12:outside-form-as-r2') && d.because.includes('outside')) return outsideGrammar(chain);
      else return byDefaultFlow(pointer, accepts.rail, 'Money, rule 3', d.because);
    }
    const [cmip, params] = d.value;
    if (cmip !== THIS && !is('R12:ask-anyway')) {
      return { answer: 'not asked', where: 'Money, rule 3', core: file.routing_cmips_held.includes(cmip) ? { answered_by: cmip } : { answer: 'unchecked', lacking: cmip } };
    }
    const pairs = parse(params);
    if (!pairs) {
      if (is('R2:faults-the-declaration')) return byDefaultFlow(pointer, accepts.rail, 'Money, rule 3', 'no routing declaration');
      return outsideGrammar(chain, d.act);
    }
    return route({ pairs, pointer, fork, vault: declared(chain, 'vault'), last: chain[chain.length - 1].id }, accepts);
  };

  // ---- R10: whether a refund route counts is Money's (rules 11, 12 and 16): only in the payer's receipt.
  const routeCounts = (r) => {
    if (!r.fields[13]) return false;
    if (is('R10:any-receipt-counts')) return true;
    const invoice = held(r.fields[11]);
    const payer = invoice && invoice.fields[2];
    return !!payer && (isAgreement(payer) ? r.for === payer : r.signer === payer);
  };

  const q = c.question;
  if (q.ask === 'entry') {
    const bake = q.through_bake ? held(q.through_bake) : null;
    const who = bake ? bake.signer : q.through;
    if (bake && is('R12:bake-pointer')) return byDefaultFlow(pointerOf(who, chainOf(who)).pointer, q.accepts.rail, 'Money, rule 2', 'a bare bake');
    return askFor(who, q.accepts, chainOf(who));
  }
  if (q.ask === 'refund') {
    const r = held(q.route_of);
    if (is('R10:routed')) return askFor(r.signer, { ...q.accepts, invoice: null }, chainOf(r.signer));
    return { answer: 'not asked', where: 'Money, rule 16', route: routeCounts(r) ? 'counts' : 'counts for nothing' };
  }

  // ---- R11: a verifier's question on a receipt. First what Money and the payment cMIP answer before it.
  const r = held(q.receipt), f = r.fields;
  const [paidCase, paidAct, position] = f[10];
  const target = held(paidAct);
  const owner = target && (target.type === 'Payee pointer' ? target.fields[0] : target.identity);
  const chain = chainOf(owner);
  const line = pointerOf(owner, chain).line;
  const before = () => {
    const no = (where, receipt, more) => ({ answer: 'not asked', where, receipt, ...more });
    if (!f[11] && !f[12]) return no('Money, §3', 'not valid', { reason: 'it reaches no Text act' });
    if (!f[12] && !held(f[11])) return no('Money, §3', 'unchecked', { lacking: f[11] });
    if (!unitsOf(f[0])) return no('Money, rule 6', 'unchecked', { lacking: f[0] });
    const m = c.module_answers[f[1]];
    if (m.word === 'invalid') return no('Money, rule 9', 'not valid', { reason: 'the Module answers invalid' });
    if (m.word !== 'valid') return no('Money, rule 9', 'unchecked', { reason: `the Module answers ${m.word}` });
    if (!target) return no('Money, rule 5', 'unchecked', { lacking: paidAct });
    if (paidCase === 2) {
      if (!routeCounts(target)) return no('Money, rule 16', 'not valid', { reason: 'the receipt named carries no refund route that counts' });
      if (!is('R10:routed')) return { answer: 'not asked', where: 'Money, rule 16', condition_c: 'does not apply', route: 'counts' };
      return null;
    }
    const vault = paidCase === 1 ? declared([target].filter((a) => a.declarations), 'vault').value : null;
    const list = paidCase === 0 ? (target.type === 'Payee pointer' ? target.fields[3] : null) : vault;
    if (!list) return no('Money, rule 5', 'not valid', { reason: 'the act named is not of the kind its case says, or carries no vault' });
    const entry = list[position];
    if (!entry) return no('Money, rule 5', 'not valid', { reason: 'a position its list does not have' });
    const [module, bytes] = paidCase === 0 ? entry : [entry[1], entry[2]];
    if (module !== f[0]) return no('Money, rule 5(a)', 'not valid', { reason: "the rail Module is not the entry's" });
    if (bytes !== m.entry) return no('Money, rule 5(a)', 'not valid', { reason: "the entry is not the one the Module's answer states" });
    if (paidCase === 1 && entry[0] !== f[4][0]) return no('Money, rule 5(a)', 'not valid', { reason: "the unit is not the vault entry's" });
    if (!same(f[4], m.amount)) return no('Money, rule 9', 'not valid', { reason: "the amount is not the one the Module's answer states" });
    if (paidCase === 0) {
      const gone = leftOutBy(target, chain);
      if (gone) return no('Money, rule 5', 'two facts, nothing counted', { reason: `${target.id} was left out by ${gone}` });
      const i = line.findIndex((p) => p.id === target.id);
      if (i < 0) return no('Money, rule 5(b)', 'not valid', { reason: 'the pointer did not count' });
      if (i < line.length - 1 && !is('R1:as-it-stands')) return no('Money, rule 5(b)', 'not shown', { reason: `the acts held do not order the payment against ${line[i + 1].id}` });
    } else {
      const later = chain.slice(chain.indexOf(target) + 1).find((a) => a.declarations.some((x) => x.spec === 'MONEY' && x.kind === KINDS.vault));
      if (later) return no('Money, rule 5(b)', 'not shown', { reason: `the acts held do not order the payment against ${later.id}` });
    }
    return null;
  };
  if (!is('R11:asked-first')) { const b = before(); if (b) return b; }
  if (is('R11:no-rerun')) return { answer: 'not asked', where: 'Money, rule 5' };

  // Then R1 to R9 again, with the receipt's own fields, on each state of the chain that could have stood:
  // the one the entry paid was made in, and each later one whose rotation changed the routing declaration.
  const payee = paidCase === 2 ? target.signer : owner;
  const whole = chainOf(payee);
  const accepts = { amount: f[4], rail: f[0], invoice: f[11] || null };
  const from = paidCase === 1 ? whole.indexOf(target) : target.binding ? whole.findIndex((a) => a.id === target.binding) : whole.length - 1;
  const changes = whole.map((a, i) => i).filter((i) => i > from && whole[i].declarations.some((x) => x.spec === 'MONEY' && x.kind === KINDS['routing declaration']));
  const states = (is('R11:latest-routing') ? [whole.length - 1] : [from, ...changes]).map((i) => askFor(payee, accepts, whole.slice(0, i + 1)));
  if (states.some((s) => !same(s.entry, states[0].entry)) || (states.length > 1 && is('R11:never-shown'))) {
    return { answer: 'not shown', by: THIS, entry: null, lands_on: null, condition_c: 'not shown', receipt: 'not shown',
      reason: `the acts held do not order the payment against ${whole[changes[0]].id}, which changed the routing declaration` };
  }
  const got = { ...states[0] };
  if (got.rests_on) got.rests_on = [...new Set(states.flatMap((s) => s.rests_on))];
  if (got.answer === 'unchecked') return { ...got, condition_c: 'unchecked', receipt: 'unchecked' };
  const holds = !!got.entry && (is('R11:paid-ignored') || (is('R11:pot-only') ? same(got.entry.slice(0, 2), f[10].slice(0, 2)) : same(got.entry, f[10])));
  return holds ? { ...got, condition_c: 'holds' } : { ...got, condition_c: 'fails', receipt: 'not valid' };
}

// What a case's acts must carry: the numbers beside the names, the fields each format requires and no other,
// a text held, and a route to one. A case that tests a missing route says so in "tests_missing_route".
function faults(c) {
  const out = [];
  const known = (id) => c.acts.some((a) => a.id === id);
  if (new Set(c.acts.map((a) => a.id)).size !== c.acts.length) out.push('an act id twice');
  for (const a of c.acts) {
    const say = (s) => out.push(`${a.id}: ${s}`);
    if (a.layer === 'Identity') {
      if (a.type_number !== CHAIN_ACTS[a.type]) say('its type number is not its name\'s');
      for (const x of a.declarations) if (KINDS[x.kind_name] !== x.kind) say('a kind number is not its name\'s');
      if (a.type === 'Rotation' && c.acts.some((p) => p.type === 'Payee pointer' && p.fields[0] === a.identity && !p.binding)) say('a pointer it judges has no binding written');
    }
    if (a.layer !== 'Money') continue;
    const n = a.type_number, form = FIELDS[n];
    if (n !== TYPES[a.type] || !form) { say('its type number is not its name\'s'); continue; }
    const keys = Object.keys(a.fields).map(Number);
    for (const k of form.must) if (!keys.includes(k)) say(`no field ${k}`);
    for (const k of keys) if (!form.must.includes(k) && !form.may.includes(k)) say(`a field ${k} its format does not list`);
    if (n === 0 && (a.fields[1] === 1) !== !a.fields[2]) say('its version and its previous do not agree');
    const text = a.fields[n === 2 ? 12 : 4];
    if (text && !file.texts.includes(text)) say('its text is not held');
    if (n === 2 && !text && !known(a.fields[11]) && !c.tests_missing_route) say('it reaches no text');
    if (n === 6 && !text && !known(a.fields[3])) say('it reaches no text');
    if (n !== 2 && a.for && a.for !== a.fields[0]) say('its payee is not the root its for names');
    if (n !== 2 && !a.for && a.signer !== a.fields[0]) say('it is not signed by its payee');
    if (n === 2 && c.question.receipt === a.id && file.modules[a.fields[0]]?.spec_held && !c.module_answers?.[a.fields[1]]) say('no answer of its rail Module is given');
  }
  return out;
}

const run = (c, m) => { try { return answer(c, m); } catch (e) { return { answer: `the rule gives nothing to go on: ${e.message}` }; } };
let match = 0;
const problems = [], perRule = {}, perWord = {};
const told = Object.fromEntries(ALL.map((m) => [m, []]));
const show = (e) => (e ? `[${e.join(', ')}]` : 'no entry');
for (const c of file.cases) {
  const got = run(c, AS_IF);
  const { ground, ...expected } = c.expected;
  const right = same(got, expected);
  const decided = new Map();
  for (const m of ALL) if (!same(run(c, m), run(c, null))) { decided.set(m.split(':')[0], [...(decided.get(m.split(':')[0]) || []), m.split(':')[1]]); told[m].push(c.id); }
  const wrong = faults(c);
  const ok = right && decided.has(c.rule) && !wrong.length;
  if (ok) match++;
  else problems.push(`${c.id}:${right ? '' : `\n    expected ${canon(expected)}\n    got      ${canon(got)}`}${decided.has(c.rule) ? '' : ` ${c.rule} did not decide it`}${wrong.length ? ' ' + wrong.join('; ') : ''}`);
  (perRule[c.rule] ||= []).push(c.id);
  perWord[got.answer] = (perWord[got.answer] || 0) + 1;
  const what = got.answer === 'not asked' ? `(${got.where})` : show(got.entry);
  console.log(`${c.id} ${ok ? 'match' : 'MISMATCH'}  ${got.answer}, ${what}${got.condition_c ? `; (c) ${got.condition_c}` : ''}${got.receipt ? `; the receipt ${got.receipt}` : ''}  [${c.rule}: ${(decided.get(c.rule) || []).join(', ')}; decided by ${[...decided.keys()].join(' ')}]`);
}
if (AS_IF) console.log(`\nRun as if the text said: ${MUTANTS[AS_IF.split(':')[0]][AS_IF.split(':')[1]]} (${AS_IF})`);
console.log(`\n${file.cases.length} cases, ${match} match`);
if (problems.length) { console.log('\nProblems:'); for (const p of problems) console.log('  ' + p); }
const untold = ALL.filter((m) => !told[m].length);
console.log(`${ALL.length} mutants over ${RULES.length} rules`);
console.log(`Mutants no case tells apart from the text: ${untold.length ? untold.join(', ') : 'none'}`);
console.log(`Cases per rule: ${RULES.map((r) => `${r} ${(perRule[r] || []).length} (${(perRule[r] || []).join(' ') || 'none'})`).join('; ')}`);
console.log(`Answers given: ${Object.entries(perWord).map(([w, n]) => `${w} ${n}`).join(', ')}`);

// Draft 2's cases, by id: is the entry the one draft 2 expected? Compared as payee, pot, version and position.
const old = resolve(here, '../../../../reports/dubpay/wave-5/A/vectors-draft-2.json');
if (existsSync(old)) {
  const names = { ana: 'id-ana', ben: 'id-ben', 'film-f': 'agr-film-root' };
  const places = (acts, entry) => { const a = entry && acts.find((x) => x.id === entry[1]); return !a ? null : entry[0] === 0 ? [a.fields[0], 'flow', a.fields[1], entry[2]] : [a.identity, 'vault', entry[2]]; };
  const oldPlaces = (c) => { const l = c.expected.lands; const a = l && c.acts.find((x) => x.id === (l.pointer || l.vault));
    return !l ? null : !a ? ['the refund route'] : l.pointer ? [names[a.payee], 'flow', a.version, l.rail] : [names[a.signer], 'vault', l.entry]; };
  const kept = [], changed = [];
  for (const o of JSON.parse(readFileSync(old, 'utf8')).cases) {
    const c = file.cases.find((x) => x.id === o.id);
    if (!c) { changed.push(`${o.id} (gone)`); continue; }
    const e = c.expected, core = e.core && e.core.pointer ? [0, e.core.pointer, e.core.positions_on_this_rail[0]] : null;
    const itsOwn = e.where !== 'Money, rule 16' && !(e.answer === 'not asked' && e.receipt);
    (itsOwn && same(places(c.acts, e.entry || core), oldPlaces(o)) && (e.nowhere || null) === (o.expected.nowhere || null) ? kept : changed).push(o.id);
  }
  console.log(`Of draft 2's ${kept.length + changed.length} cases, ${kept.length} give the same entry, or the same want of one; ${changed.length} do not: ${changed.join(' ') || 'none'}`);
}
process.exit(problems.length || untold.length ? 1 : 0);
