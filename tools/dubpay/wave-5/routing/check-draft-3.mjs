#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// The checker of "Routing by unit limits, draft 3" (reports/dubpay/wave-5/A/routing-draft-3.md).
// It checks that the cMIP's text and its vectors agree, and nothing more: it applies the text's rules
// R1 to R12 (part 7) as code to each case of vectors-draft-3.json and compares the answer with the case's
// expected one. It is no verifier of the core: it checks no signature, no chain, no rail proof and no
// byte; it trusts every act a case lists as held, and an act not listed is not held; a rail Module's
// answer is a stand-in the case states. The cMIP fills task 16 (Routing, Money's), asked through a payee's
// routing declaration. Built on the MIR's rewrite as pinned at MOR main dcde58a7 (docs/mir/next/MIR.md,
// sha256 f2360d96…) and the payment cMIP's draft 1 (main dafd075): a draft on a draft, not a frozen core.
// Plain Node 18 or later, no dependency. DubPay, wave 1 H, 30 December 2026.
//
// Which rule decided a case. Every rule has one or more "mutants": the rule removed, or changed into a
// reading another session could take (MUTANTS below, each in plain words). Each case runs once as the
// text says and once under each mutant alone. A rule decided the case where at least one of its mutants
// changes the answer. A case passes only where (1) its answer is the expected one and (2) its named rule
// is among the rules that decided it. So a case whose named rule could be removed or changed without
// changing its answer fails, and so does the whole run where a mutant changes no case at all.
//
// Run: node tools/dubpay/wave-5/routing/check-draft-3.mjs [vectors-draft-3.json] [routing-draft-3.md]
// With --mutant R4:paid-only (any name below) the checker takes that reading in the text's place and
// must fail: exit 1, with the cases that tell it apart.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const args = process.argv.slice(2);
const flag = args.indexOf('--mutant');
const IN_PLACE = flag < 0 ? null : args.splice(flag, 2)[1] || '';
const folder = resolve(dirname(fileURLToPath(import.meta.url)), '../../../../reports/dubpay/wave-5/A');
const file = JSON.parse(readFileSync(args[0] || resolve(folder, 'vectors-draft-3.json'), 'utf8'));
const text = readFileSync(args[1] || resolve(folder, 'routing-draft-3.md'), 'utf8');
const THIS = file.cmip;
const MODULES = file.modules;
const AGREEMENTS = file.agreements;

// The names and their numbers, as the pin gives them (Money, §3; Identity, §3; Envelopes, §3).
// Every act, field and declaration of the vectors is checked against this table.
const TYPES = {
  Money: { 'Payee pointer': 0, Receipt: 2, Invoice: 6, 'Invoice end': 7 },
  Identity: { Genesis: 0, Rotation: 1 },
  Envelopes: { Bake: 0 },
};
const KINDS = { vault: 0, 'routing declaration': 2, 'custody declaration': 3 };
const FIELDS = { // number: [name, form, required]
  'Payee pointer': { 0: ['payee', 'hash', 1], 1: ['version', 'uint', 1], 2: ['previous', 'hash', 0], 3: ['rails', 'rails', 1], 4: ['text', 'hash', 1] },
  Receipt: { 0: ['rail module', 'hash', 1], 1: ['proof', 'bytes', 1], 4: ['amount', 'amount', 1], 10: ['paid', 'paid', 1],
             11: ['answers', 'hash', 0], 12: ['text', 'hash', 0], 13: ['refund route', 'rail', 0] },
  Invoice: { 0: ['payee', 'hash', 1], 1: ['amount', 'amount', 1], 2: ['payer', 'hash', 0], 3: ['serves', 'hash', 0], 4: ['text', 'hash', 0] },
  'Invoice end': { 0: ['closes', 'hash', 1], 1: ['settled by', 'hash', 0] },
};
// The answers of the frame (§5) this cMIP's cases give, the qualifier and what stands beside.
const WORDS = ['valid', 'not valid', 'unchecked', 'not shown', 'shown'];

// Each rule's mutants: what "removed" or "changed" means for it, in plain words.
const MUTANTS = {
  R1: { 'first-version': 'the pointer that counts is version 1, the line not walked',
        'genesis-only': 'the vault and the routing are read from the genesis alone, later rotations not read',
        'repeat-dropped': 'a list with an entry twice is read with the repeat dropped, as if it were within its form',
        'serves-decides': 'an invoice that serves an act of Agreements is paid to the flow, whatever its amount' },
  R2: { lenient: 'any parameters are read: a key the grammar does not give is ignored, missing limits are taken as none, any number as a limit',
        'as-none': 'parameters outside the grammar are read as no routing declaration: the flow, by default',
        unchecked: 'parameters outside the grammar give unchecked, as a cMIP not held does' },
  R3: { largest: 'a unit named twice takes the larger limit',
        'unnamed-unlimited': 'a unit no pair names has no limit: all of it to the flow',
        'any-unit': 'a limit is compared with an amount as a number, whatever the two units',
        'default-unsaid': 'an unnamed unit\'s limit of 0 is applied without saying that it is this cMIP\'s default' },
  R4: { 'paid-only': 'the amount paid is compared, never the invoice\'s',
        'invoice-only': 'the invoice\'s amount is compared, in its own unit, never the amount paid (draft 1)',
        'across-units': 'the larger number is compared, whatever the two units',
        'unheld-passed-over': 'an invoice not held is passed over, the amount paid compared alone',
        'unheld-always-unchecked': 'an invoice not held always leaves the entry unchecked, even where the amount paid is above the limit by itself',
        'unheld-pots-not-compared': 'an invoice not held leaves the entry unchecked wherever the amount paid is within the limit, even where both pots give one entry' },
  R5: { 'all-flow': 'every payment goes to the flow',
        'all-vault': 'every payment goes to the vault',
        'strictly-below': 'only a payment smaller than the limit goes to the flow' },
  R6: { 'last-rail': 'the last matching rail of the pointer, not the first',
        'no-fallback': 'within the limit, where the flow has no rail on the rail Module paid, no entry (the vault not asked)',
        'ignore-carries': 'a pointer\'s rail is taken whatever units its rail Module carries',
        'unheld-module-carries': 'a rail Module whose specification is not held is taken to carry the unit' },
  R7: { 'any-module': 'the first vault entry of the unit, whatever its rail Module',
        'any-unit': 'the first vault entry on the rail Module paid, whatever its unit',
        'last-entry': 'the last matching vault entry, not the first' },
  R8: { 'open-to-flow': 'where no entry is found, the flow on the rail paid (for a refund, the route), whatever the limit',
        'rails-unnamed': 'no entry is answered without the rail Modules on which the payment would land',
        'unheld-passed-over': 'a rail of the flow whose Module\'s specification is not held is passed over in silence: nowhere on any rail' },
  R9: { 'fork-unsaid': 'a fork is not carried beside the answer',
        'first-branch': 'a fork is followed down its first branch held',
        'rotation-ignored': 'a rotation that keeps one side of a fork changes nothing',
        'fork-empties-line': 'once the line forks no pointer counts at all, not even the last before the fork' },
  R10: { 'no-bound': 'a refund is never bounded: it lands on the route, whatever the amount (part 13\'s other reading)',
         'no-route': 'a refund never lands on a route: answered as any payment to the payer',
         'any-receipt-counts': 'a route counts in whoever\'s receipt names it',
         'signer-is-payer': 'the refund goes to the receipt\'s signer, wherever the signer is not the payee (draft 2)',
         'for-not-read': 'the payer\'s receipt is told by its signer alone, what it was made for not read',
         'agreements-not-waited': 'a receipt made for a payer agreement is the payer\'s without Agreements\' answer',
         'route-on-any-rail': 'the route is where a refund lands on whatever rail Module it is paid',
         'refunders-limits': 'the limits read are those of the side that pays back, not the payer\'s' },
  R11: { 'route-not-read': 'a receipt whose route to a text runs through an act not held is read all the same',
         'left-out-asked': 'a receipt to a pointer a rotation left out is put to the routing as any other',
         'no-rerun': 'the verifier does not run the routing again: a receipt is answered on rule 5(a) and (b) alone',
         'paid-ignored': 'rule 5(c) holds wherever there is an entry, whatever paid names',
         'amount-not-compared': 'the receipt\'s own amount is taken, the rail Module\'s not compared',
         'unit-not-compared': 'the receipt\'s unit is not compared with the vault entry\'s',
         'position-lenient': 'a position the list does not have is read as its last',
         'not-held-not-valid': 'an act paid names that is not held gives not valid, not unchecked',
         'proof-not-waited': 'the routing is asked whatever the rail Module\'s word on the proof',
         'order-ignored': 'a receipt to a pointer a later one replaced is read on the chain as it stands now',
         'limit-as-now': 'a receipt is read by the routing declaration in effect now, a rotation that changed it since not asked about' },
  R12: { 'undeclared-as-empty': 'a payee declaring no routing is routed as if it named this cMIP with no limit',
         'ask-anyway': 'a declaration naming another cMIP is run by this one',
         'other-by-default': 'a declaration naming a cMIP not held is read as none: the flow, by default',
         'outside-form-asked': 'a routing declaration outside its form is read for the cMIP it seems to name',
         'terms-not-read': 'an agreement is always paid by default, whatever routing its Terms name',
         'terms-silent-nowhere': 'an agreement whose Terms name no routing has no entry at all',
         'terms-unheld-as-silent': 'an agreement whose Terms the verifier does not hold is read as one whose Terms name no routing',
         'chain-unheld-as-empty': 'a payee whose identity chain the verifier does not hold is read as declaring no routing: the flow, by default',
         'bake-pointer-only': 'money for a bare bake goes to its baker\'s pointer, the baker\'s vault and routing not read',
         'payer-agreement-decides': 'an invoice whose payer is an agreement is not routed by the payee\'s declaration: the flow, by default',
         'default-unsaid': 'where no routing cMIP answers, the default is given without saying that it is one' },
};
const RULES = Object.keys(MUTANTS);

const isList = Array.isArray;
const canon = (x) => isList(x) ? `[${x.map(canon).join(',')}]`
  : x && typeof x === 'object' ? `{${Object.keys(x).sort().map((k) => JSON.stringify(k) + ':' + canon(x[k])).join(',')}}` : JSON.stringify(x);
const repeats = (xs) => new Set(xs.map(canon)).size !== xs.length;
const dropRepeats = (xs) => xs.filter((x, i) => xs.findIndex((y) => canon(y) === canon(x)) === i);

// The forms of Money's fields, over test names: a name's first word says whether it stands for a hash or for a byte string.
const hash = (x) => typeof x === 'string' && /^(id|agr|ptr|inv|rcp|chain|bake|text|unit|mod|cmip)-/.test(x);
const bytes = (x) => typeof x === 'string' && /^(addr|src|proof)-/.test(x);
const uint = (x) => Number.isInteger(x) && x >= 0;
const amount = (x) => isList(x) && x.length === 2 && hash(x[0]) && uint(x[1]);
const rail = (x) => isList(x) && x.length === 2 && hash(x[0]) && bytes(x[1]);
const rails = (x) => isList(x) && x.length > 0 && x.every(rail) && !repeats(x);
const vaultEntryForm = (x) => isList(x) && x.length === 3 && hash(x[0]) && hash(x[1]) && bytes(x[2]);
const paid = (x) => isList(x) && ((x.length === 3 && (x[0] === 0 || x[0] === 1) && hash(x[1]) && uint(x[2])) || (x.length === 2 && x[0] === 2 && hash(x[1])));
const FORMS = { hash, bytes, uint, amount, rail, rails, paid };
const vaultForm = (v) => isList(v) && v.length > 0 && v.every(vaultEntryForm) && !repeats(v); // Outside a declaration's form
const routingForm = (v) => isList(v) && v.length === 2 && hash(v[0]);

// Whether a Money act is within its format, reaches a text and carries the numbers of its names.
function faultOf(a) {
  if (TYPES[a.layer]?.[a.type] !== a.type_number) return `${a.type} is not type ${a.type_number}`;
  if (a.layer !== 'Money') return null;
  const table = FIELDS[a.type];
  for (const k of Object.keys(a.fields)) if (!table[k]) return `field ${k} is not one of ${a.type}'s`;
  for (const [k, [name, form, required]] of Object.entries(table)) {
    if (a.fields[k] === undefined) { if (required) return `no field ${k}, ${name}`; continue; }
    if (!FORMS[form](a.fields[k])) return `field ${k}, ${name}, is not a ${form}`;
  }
  if (a.type === 'Payee pointer' && (a.fields[1] < 1 || (a.fields[1] === 1) !== (a.fields[2] === undefined))) return 'the version departs from its rule';
  if (a.type === 'Receipt' && !a.fields[11] && !a.fields[12]) return 'neither answers nor text: it reaches no text';
  if (a.type === 'Invoice' && !a.fields[3] && !a.fields[4]) return 'neither serves nor text: it reaches no text';
  return null;
}

function answer(c, mut) {
  const is = (m) => mut === m;
  const held = (id) => c.acts.find((a) => a.id === id) || null;
  const agreement = (who) => AGREEMENTS[who] || null;
  // The units a rail Module carries are read from its specification (the payment cMIP, rule 4(c)).
  const specHeld = (module) => MODULES[module].spec_held || is('R6:unheld-module-carries');
  const carries = (module, unit) => MODULES[module].spec_held ? is('R6:ignore-carries') || MODULES[module].words.units.includes(unit) : specHeld(module);

  // ---- R1: the declarations in effect: for each kind the latest value in the chain stands, null removes
  // it (Identity, rule 14), and a value outside its form is read as none (Money, §3).
  const chain = (who) => c.acts.filter((a) => a.layer === 'Identity' && a.identity === who).sort((x, y) => x.position - y.position);
  const declared = (who, kind, upTo) => {
    let last = null;
    for (const a of chain(who)) {
      if (a.position > upTo || (is('R1:genesis-only') && a.position > 0)) break;
      for (const d of a.declarations) if (d.spec === 'MONEY' && d.kind === kind) last = { act: a.id, value: d.value };
    }
    return last && last.value !== null ? last : null;
  };
  const vaultOf = (who, upTo) => {
    const d = declared(who, KINDS.vault, upTo);
    if (!d) return null;
    const entries = is('R1:repeat-dropped') && isList(d.value) ? dropRepeats(d.value) : d.value;
    return vaultForm(entries) ? { act: d.act, entries } : null;
  };

  // ---- R12: which routing the payee names: an identity by its declaration, an agreement by its Terms
  // (stand-in S-R6). null: none named, the socket is empty.
  const routingOf = (who, upTo) => {
    let value = null;
    if (agreement(who)) value = is('R12:terms-not-read') ? null : agreement(who).routing_by_terms;
    else {
      const d = declared(who, KINDS['routing declaration'], upTo);
      if (d && (routingForm(d.value) || (is('R12:outside-form-asked') && isList(d.value)))) value = d.value;
    }
    if (!value) return is('R12:undeclared-as-empty') ? { cmip: THIS, params: { 0: [] } } : null;
    return { cmip: value[0], params: value[1] };
  };

  // ---- R1 and R9: the pointer that counts. A pointer outside its format is no act of the line; one a
  // rotation left out never counts; the line is walked from version 1, and stops at a fork.
  const lineOf = (who) => {
    const rotations = is('R9:rotation-ignored') ? [] : chain(who).filter((a) => a.type === 'Rotation');
    return c.acts.filter((a) => a.type === 'Payee pointer' && a.fields[0] === who && (a.for ? a.for === who : a.signer === who)
      && (!faultOf(a) || (is('R1:repeat-dropped') && repeats(a.fields[3]))) && rotations.every((r) => r.keeps.includes(a.id)));
  };
  const pointerOf = (who) => {
    const line = lineOf(who);
    let next = line.filter((p) => p.fields[1] === 1), at = null;
    if (is('R1:first-version')) return { pointer: next[0] || null, fork: false };
    while (next.length) {
      if (next.length > 1 && !is('R9:first-branch')) return { pointer: is('R9:fork-empties-line') ? null : at, fork: true };
      at = next[0];
      next = line.filter((p) => p.fields[2] === at.id && p.fields[1] === at.fields[1] + 1);
    }
    return { pointer: at, fork: false };
  };

  // ---- R2: the grammar of the parameters: a map of one key, 0, holding pairs of a unit and a whole number.
  const grammar = (p) => {
    const map = p !== null && typeof p === 'object' && !isList(p);
    if (is('R2:lenient')) return (map && isList(p[0]) ? p[0] : []).filter((x) => isList(x) && typeof x[1] === 'number');
    if (!map || Object.keys(p).join() !== '0' || !isList(p[0])) return null;
    return p[0].every((x) => isList(x) && x.length === 2 && hash(x[0]) && uint(x[1])) ? p[0] : null;
  };
  // ---- R3: a unit's limit: the smallest given for it; none given, 0, by this cMIP's default.
  const limitOf = (limits, unit) => {
    const ls = limits.filter(([u]) => u === unit || is('R3:any-unit')).map(([, l]) => l);
    if (!ls.length) return { limit: is('R3:unnamed-unlimited') ? Infinity : 0, own: true };
    return { limit: is('R3:largest') ? Math.max(...ls) : Math.min(...ls), own: false };
  };
  // ---- R4: the amount compared: the larger of what is paid and what the invoice asks in the same unit.
  const compared = (accepts) => {
    const [unit, value] = accepts.amount;
    if (!accepts.invoice || is('R4:paid-only')) return { unit, value };
    const invoice = held(accepts.invoice);
    if (!invoice) return { unit, value, lacking: is('R4:unheld-passed-over') ? undefined : accepts.invoice };
    const [iu, iv] = invoice.fields[1];
    if (is('R4:invoice-only')) return { unit: iu, value: iv };
    return { unit, value: iu === unit || is('R4:across-units') ? Math.max(value, iv) : value };
  };
  // ---- R5: within the limit, the flow; otherwise the vault.
  const within = (limit, value) => is('R5:all-flow') ? true : is('R5:all-vault') ? false
    : limit > 0 && (is('R5:strictly-below') ? value < limit : value <= limit);

  // ---- R6 and R7: the entry of the flow, and of the vault, on one rail Module. The flow is the rails of the pointer
  // that counts or, for a refund, the route alone (R10); at() writes a position in it as paid writes it.
  const flowOf = (pointer) => pointer && { rails: pointer.fields[3], at: (i) => [0, pointer.id, i] };
  const flowEntry = (flow, module, unit) => {
    if (!flow) return null;
    const ok = (r) => r[0] === module && carries(module, unit);
    const i = is('R6:last-rail') ? flow.rails.findLastIndex(ok) : flow.rails.findIndex(ok);
    return i < 0 ? null : flow.at(i);
  };
  const vaultEntry = (vault, module, unit) => {
    if (!vault) return null;
    const ok = (e) => (e[0] === unit || is('R7:any-unit')) && (e[1] === module || is('R7:any-module'));
    const i = is('R7:last-entry') ? vault.entries.findLastIndex(ok) : vault.entries.findIndex(ok);
    return i < 0 ? null : [1, vault.act, i];
  };
  const land = (pots, module, unit, limit, value) => {
    if (within(limit, value)) {
      const f = flowEntry(pots.flow, module, unit);
      if (f || is('R6:no-fallback')) return f;
    }
    return vaultEntry(pots.vault, module, unit);
  };
  // ---- R8: no entry: the rail Modules on which this payment would land, in pointer then vault order. Within the limit, a rail
  // of the flow whose Module's specification is not held is named apart, unchecked, and "on any rail" is not said.
  const nowhere = (pots, unit, limit, value) => {
    const flow = pots.flow ? pots.flow.rails.map((r) => r[0]) : [];
    const seen = [...new Set([...flow, ...(pots.vault ? pots.vault.entries.map((e) => e[1]) : [])])];
    const elsewhere = is('R8:rails-unnamed') ? [] : seen.filter((m) => land(pots, m, unit, limit, value));
    const unread = is('R8:unheld-passed-over') || !within(limit, value) ? [] : seen.filter((m) => flow.includes(m) && !specHeld(m) && !elsewhere.includes(m));
    return { nowhere: elsewhere.length || unread.length ? 'on this rail' : 'on any rail', elsewhere, ...(unread.length ? { elsewhere_unchecked: unread } : {}) };
  };

  const shown = (o, fork) => ({ answer: 'shown', qualifier: 'as shown', ...o, ...(fork && !is('R9:fork-unsaid') ? { beside: 'fork' } : {}) });
  const byDefault = (by) => ({ by, ...(is('R12:default-unsaid') ? {} : { default: 'by default' }) });
  const lacks = (lacking, by) => ({ answer: 'unchecked', entry: null, by, lacking });

  // Asks the routing the payee names (R12, R2): null where none is named, an answer where it cannot be run here, or its limits.
  const askedOf = (who, upTo) => {
    // An empty socket is read from the chain or the Terms held, never from their want.
    if (agreement(who) ? !agreement(who).terms_held && !is('R12:terms-unheld-as-silent') : !chain(who).length && !is('R12:chain-unheld-as-empty'))
      return { stop: lacks(who, agreement(who) ? 'Money, rule 4' : 'Money, rule 3') };
    const named = routingOf(who, upTo);
    if (!named) return null;
    if (named.cmip !== THIS && !is('R12:ask-anyway')) return is('R12:other-by-default') ? null : { stop: lacks(named.cmip, 'Money, rule 3') };
    const limits = grammar(named.params);
    if (limits) return { limits };
    if (is('R2:as-none')) return null;
    return { stop: is('R2:unchecked') ? lacks('the parameters', 'this cMIP')
      : { answer: 'not shown', entry: null, by: 'this cMIP', reason: 'the parameters are outside this cMIP\'s grammar' } };
  };

  // R3 to R8 on one payment: the pots it may land in, the limits, and the accepts of task 16.
  const landing = (pots, limits, accepts, fork, unbounded) => {
    const { unit, value: known, lacking } = compared(accepts);
    const { limit, own } = limitOf(limits, unit);
    const landed = (value) => {
      // A rail of the flow whose Module's specification is not held: whether it carries the unit is not known (R6).
      if (within(limit, value) && pots.flow?.rails.some((r) => r[0] === accepts.rail) && !specHeld(accepts.rail)) return lacks(accepts.rail, 'this cMIP');
      let entry = unbounded || (is('R1:serves-decides') && accepts.serves) ? flowEntry(pots.flow, accepts.rail, unit) : land(pots, accepts.rail, unit, limit, value);
      if (!entry && is('R8:open-to-flow')) entry = flowEntry(pots.flow, accepts.rail, unit);
      return shown({ entry, by: 'this cMIP', ...(own && !is('R3:default-unsaid') ? { default: 'by this cMIP\'s default' } : {}),
        ...(entry ? {} : nowhere(pots, unit, limit, value)) }, fork);
    };
    // An invoice not held could only raise the amount compared: unchecked, unless any larger amount gives the same answer (R4).
    const couldChange = is('R4:unheld-pots-not-compared') ? within(limit, known) : canon(landed(known)) !== canon(landed(Infinity));
    if (lacking && (couldChange || is('R4:unheld-always-unchecked'))) return lacks(lacking, 'this cMIP');
    return landed(known);
  };

  // ---- The question of task 16: which entry does this payment land in (R1 to R9, R12)?
  const entryFor = (payee, accepts, upTo = Infinity) => {
    const { pointer, fork } = pointerOf(payee);
    const invoice = accepts.invoice && held(accepts.invoice);
    let asked = askedOf(payee, upTo);
    if (is('R12:payer-agreement-decides') && invoice && agreement(invoice.fields[2])) asked = null;
    if (!asked) {
      if (agreement(payee) && is('R12:terms-silent-nowhere')) return shown({ entry: null, by: 'Money, rule 4', nowhere: 'on any rail', elsewhere: [] }, fork);
      return shown({ entry: flowEntry(flowOf(pointer), accepts.rail, accepts.amount[0]), ...byDefault(agreement(payee) ? 'Money, rule 4' : 'Money, rule 3') }, fork);
    }
    return asked.stop || landing({ flow: flowOf(pointer), vault: vaultOf(payee, upTo) }, asked.limits, accepts, fork);
  };

  // ---- R10: whose payment a receipt states, and whether the route it names counts: only in the payer's
  // receipt, the payer read from the invoice the receipt answers (Money, rules 11, 12 and 16).
  const payeeOf = (r) => { const a = held(r.fields[10][1]); return a.fields?.[0] ?? a.identity; };
  const routeOf = (r) => {
    if (is('R10:signer-is-payer')) return { payer: r.signer, route: r.signer !== payeeOf(r) ? r.fields[13] : null };
    const invoice = held(r.fields[11]);
    if (r.fields[11] && !invoice) return { stop: lacks(r.fields[11], 'Money, rule 13') };
    const payer = invoice?.fields[2]; // the invoice names none, or the receipt answers none: no payer in MOR
    if (!payer) return { payer: null, route: null };
    let payers = r.signer === payer && !r.for;
    if (agreement(payer) && !is('R10:for-not-read')) {
      payers = r.for === payer;
      if (payers && !is('R10:agreements-not-waited')) {
        if (!agreement(payer).terms_held) return { stop: lacks(payer, 'Money, rule 11') };
        payers = agreement(payer).powers.Receipt?.answers === 'valid';
      }
    }
    return { payer, route: (payers || is('R10:any-receipt-counts')) && r.fields[13] ? r.fields[13] : null };
  };
  // ---- The question of Money's rule 16: do the payer's limits bound this refund, and where does it land?
  const refundOf = (r, accepts) => {
    const { payer, route, stop } = routeOf(r);
    if (stop) return stop;
    if (!payer) return { answer: 'not shown', entry: null, by: 'Money, rule 16', reason: 'the payment has no payer in MOR' };
    if (!route || is('R10:no-route') || (accepts.rail !== route[0] && !is('R10:route-on-any-rail'))) return entryFor(payer, accepts);
    const asked = askedOf(is('R10:refunders-limits') ? payeeOf(r) : payer, Infinity);
    if (!asked) return shown({ entry: [2, r.id], ...byDefault('Money, rule 16') });
    // the route stands as the flow's one entry, the payer as payee of the refund (Money, rule 16)
    const flow = { rails: [is('R10:route-on-any-rail') ? [accepts.rail, route[1]] : route], at: () => [2, r.id] };
    return asked.stop || landing({ flow, vault: vaultOf(payer, Infinity) }, asked.limits, accepts, false, is('R10:no-bound'));
  };

  // ---- R11: a receipt. What Money and the payment cMIP answer first, then rule 5(c). Of what comes first the cases here
  // hold what touches the entry; the rest is the payment cMIP's vectors' and custody's (task 17), and is refused here, not guessed.
  const elsewhere = () => new Error('answered by the payment cMIP or by task 17: no case of this cMIP');
  const receiptOf = (r) => {
    const notValid = (by, o = {}) => ({ answer: 'not valid', by, ...o });
    if (!r.fields[12] && !held(r.fields[11]) && !is('R11:route-not-read')) return { answer: 'unchecked', by: 'Money, §3', lacking: r.fields[11] };
    const [kind, name, position] = r.fields[10];
    const named = held(name);
    if (!named) return is('R11:not-held-not-valid') ? notValid('Money, rule 5') : { answer: 'unchecked', by: kind === 2 ? 'Money, rule 16' : 'Money, rule 5', lacking: name };
    // the entry paid names, resolved to its rail Module and its bytes (the payment cMIP, rule 10)
    let entry, payee;
    if (kind === 2) {
      const { payer, route, stop } = routeOf(named);
      if (stop) return { answer: stop.answer, by: stop.by, lacking: stop.lacking };
      if (!route) return notValid('Money, rule 16');
      [entry, payee] = [route, payer];
    } else {
      const list = kind === 0 ? named.fields?.[3] : named.declarations?.find((d) => d.kind === KINDS.vault)?.value;
      if (!(kind === 0 ? rails(list) : vaultForm(list))) throw elsewhere();
      entry = list[position] || (is('R11:position-lenient') ? list[list.length - 1] : null);
      if (!entry) return notValid('Money, rule 5');
      payee = kind === 0 ? named.fields[0] : named.identity;
    }
    const [module, address] = entry.slice(-2);
    // the rail Module's word on the proof (the payment cMIP, rule 9); the unit (rule 5(a)); the amount (its rule 11)
    const said = c.module_answers[r.fields[1]];
    if (r.fields[0] !== module || said.entry !== address || !['valid', 'pending', 'unknown'].includes(said.word)) throw elsewhere();
    if (said.word !== 'valid' && !is('R11:proof-not-waited')) return { answer: 'unchecked', by: 'Money, rule 9', reason: `the rail Module's word is ${said.word}` };
    if (kind === 1 && r.fields[4][0] !== entry[0] && !is('R11:unit-not-compared')) return notValid('Money, rule 5(a)');
    if (canon(said.amount) !== canon(r.fields[4]) && !is('R11:amount-not-compared')) return notValid('Money, rule 9');
    // rule 5(b): the pointer or the vault counted as the chain stood for that payment
    if (kind === 0) {
      const out = chain(payee).find((a) => a.type === 'Rotation' && !a.keeps.includes(name));
      if (out && !is('R11:left-out-asked')) return { answer: 'shown', by: 'Money, rule 5', reason: `two facts: the payment, and ${name} left out by ${out.id}` };
      const later = lineOf(payee).find((p) => p.fields[2] === name);
      if (later && !is('R11:order-ignored')) return { answer: 'not shown', by: 'Money, rule 5(b)', reason: `the order of the payment against ${later.id}` };
    } else if (kind === 1 && vaultOf(payee, Infinity)?.act !== name) throw elsewhere(); // a vault since replaced: task 17's
    if (is('R11:no-rerun')) return { answer: 'valid', by: 'Money, rule 5' };
    // rule 5(c), for a refund rule 16: the routing run again, on the amount the rail Module states
    const invoice = r.fields[11] ? held(r.fields[11]) : null;
    const accepts = { amount: r.fields[4], rail: r.fields[0], invoice: r.fields[11] || null, serves: (invoice && invoice.fields[3]) || null };
    let routing;
    if (kind === 2) routing = refundOf(named, accepts);
    else {
      routing = entryFor(payee, accepts);
      // The routing as each chain act left it, from the one paid names or the first. Where the entry paid names is
      // the one under some and not under others, nothing held orders the payment between them (stand-in S-R4).
      const met = chain(payee).filter((a) => kind === 0 || a.position >= named.position)
        .map((a) => [a, canon(entryFor(payee, accepts, a.position).entry) === canon(r.fields[10])]);
      const turn = met.findIndex(([, m], i) => i > 0 && m !== met[i - 1][1]);
      if (turn > 0 && !is('R11:limit-as-now')) return { answer: 'not shown', by: 'Money, rule 5(c)', reason: `the order of the payment against ${met[turn][0].id}` };
    }
    if (routing.answer !== 'shown') return { answer: routing.answer, by: kind === 2 ? 'Money, rule 16' : 'Money, rule 5(c)', ...(routing.lacking ? { lacking: routing.lacking } : {}), ...(routing.reason ? { reason: routing.reason } : {}), routing };
    const same = canon(routing.entry) === canon(r.fields[10]) || (is('R11:paid-ignored') && routing.entry);
    return same ? { answer: 'valid', by: 'Money, rule 5', routing } : notValid(kind === 2 ? 'Money, rule 16, through this cMIP' : 'Money, rule 5(c)', { routing });
  };

  const q = c.question;
  if (q.ask === 'receipt') return receiptOf(held(q.receipt));
  if (q.ask === 'refund') return refundOf(held(q.refund_of), q.accepts);
  if (q.for_bake) {
    const baker = held(q.for_bake).signer;
    if (is('R12:bake-pointer-only')) return shown({ entry: flowEntry(flowOf(pointerOf(baker).pointer), q.accepts.rail, q.accepts.amount[0]), by: 'Money, rule 2' });
    return entryFor(baker, q.accepts);
  }
  return entryFor(q.through, q.accepts);
}

const faults = new Set();
const run = (c, m) => { try { return canon(answer(c, m)); } catch (e) { faults.add(`${c.id}${m ? ' under ' + m : ''} threw: ${e.message}`); return 'threw'; } };
const NAMES = RULES.flatMap((r) => Object.keys(MUTANTS[r]).map((m) => `${r}:${m}`));

// A mutant in the text's place: the checker must fail.
if (IN_PLACE !== null) {
  if (!NAMES.includes(IN_PLACE)) { console.error(`no mutant ${IN_PLACE}; one of:\n  ${NAMES.join('\n  ')}`); process.exit(2); }
  const off = file.cases.filter((c) => run(c, IN_PLACE) !== canon(c.expected)).map((c) => c.id);
  console.log(`${file.cases.length} cases, ${file.cases.length - off.length} match with ${IN_PLACE} in the text's place; mismatch: ${off.join(' ') || 'none'}`);
  process.exit(off.length ? 1 : 0);
}

const problems = [];
// The numbers beside the names, and every act of every case within its format, but the one a case names as outside it.
const numbers = { 'Money types': TYPES.Money, 'Money declarations, by kind': KINDS, 'Identity types used here': TYPES.Identity, 'Envelopes types used here': TYPES.Envelopes };
if (canon(numbers) !== canon(file.numbers)) problems.push('the vectors\' numbers are not the checker\'s');
for (const [type, table] of Object.entries(FIELDS)) {
  const given = file.field_names[`${type} (type ${TYPES.Money[type]})`];
  if (canon(given) !== canon(Object.fromEntries(Object.entries(table).map(([k, [name]]) => [k, name])))) problems.push(`the vectors' field names of ${type} are not the checker's`);
}
const count = { 'payee pointers': 0, receipts: 0, invoices: 0, vaults: 0, 'routing declarations': 0 };
const ids = new Set();
for (const c of file.cases) {
  if (ids.has(c.id)) problems.push(`${c.id} twice`);
  ids.add(c.id);
  for (const a of c.acts) {
    const fault = a.layer in TYPES ? faultOf(a) : null;
    if (!!fault !== (c.outside_format === a.id)) problems.push(`${c.id}: ${a.id}: ${fault || 'within its format, though the case says not'}`);
    for (const d of a.declarations || []) {
      if (d.spec !== 'MONEY' || KINDS[d.kind_name] !== d.kind) problems.push(`${c.id}: ${a.id}: ${d.kind_name} is not kind ${d.kind}`);
      if (d.kind === KINDS.vault) count.vaults++; else count['routing declarations']++;
    }
    if (a.type === 'Payee pointer') count['payee pointers']++;
    if (a.type === 'Receipt') count.receipts++;
    if (a.type === 'Invoice') count.invoices++;
  }
  if (c.question.accepts) {
    if (Object.keys(c.question.accepts).join() !== 'amount,rail,invoice,serves') problems.push(`${c.id}: the question is not task 16's accepts`);
    const i = c.acts.find((a) => a.id === c.question.accepts.invoice);
    if (((i && i.fields[3]) || null) !== c.question.accepts.serves) problems.push(`${c.id}: serves is not what the invoice serves`);
    if (i && c.question.through && i.fields[0] !== c.question.through) problems.push(`${c.id}: the invoice's payee is not the payee asked through`);
  }
  // every receipt refunded is itself valid, so that no case rests on whether it must be (the payment cMIP does not say)
  const refunded = c.question.refund_of || c.acts.map((a) => a.type === 'Receipt' && a.fields[10][0] === 2 && a.fields[10][1]).find(Boolean);
  if (refunded && c.acts.some((a) => a.id === refunded) && answer({ ...c, question: { ask: 'receipt', receipt: refunded } }, null).answer !== 'valid') problems.push(`${c.id}: ${refunded}, the receipt refunded, is not itself valid`);
  if (!WORDS.includes(c.expected.answer)) problems.push(`${c.id}: ${c.expected.answer} is no answer of the frame`);
}

let pass = 0;
const killed = Object.fromEntries(NAMES.map((n) => [n, 0]));
const casesOf = Object.fromEntries(RULES.map((r) => [r, []]));
const words = {};
for (const c of file.cases) {
  const base = run(c, null);
  const decided = {};
  for (const n of NAMES) if (run(c, n) !== base) { const [r, m] = n.split(':'); (decided[r] ||= []).push(m); killed[n]++; }
  if (!casesOf[c.rule]) { problems.push(`${c.id} names ${c.rule}, no rule of the checker`); continue; }
  casesOf[c.rule].push(c.id);
  const same = base === canon(c.expected);
  if (same && decided[c.rule]) pass++;
  const got = base === 'threw' ? { answer: base } : JSON.parse(base);
  words[got.answer] = (words[got.answer] || 0) + 1;
  const where = got.routing || got;
  console.log(`${same && decided[c.rule] ? 'match   ' : 'MISMATCH'} ${c.id} [${c.rule}: ${decided[c.rule] ? decided[c.rule].join(', ') : 'DID NOT decide it'}] ${got.answer}`
    + `${got.qualifier ? ', ' + got.qualifier : ''}${got.beside ? ', ' + got.beside : ''}${where.entry ? ': ' + JSON.stringify(where.entry) : where.nowhere ? ': no entry ' + where.nowhere : ''}`
    + ` (${got.by}${got.default ? ', ' + got.default : ''}${got.lacking ? '; lacking ' + got.lacking : ''}${got.reason ? '; ' + got.reason : ''}; decided by ${Object.keys(decided).join(' ') || 'none'})`);
  if (!same) console.log('         expected', canon(c.expected), '\n         got     ', base);
}

problems.push(...faults);
const unkilled = NAMES.filter((n) => !killed[n]);
const inText = [...text.matchAll(/^\*\*(R\d+)\. /gm)].map((m) => m[1]);
if (inText.join() !== RULES.join()) problems.push(`the text's rules are ${inText.join(' ') || 'none'}, the checker's ${RULES.join(' ')}`);
for (const r of RULES) if (!casesOf[r].length) problems.push(`${r} has no case`);
const before = file.cases.filter((c) => c.since_draft_2 !== 'new');
const moved = before.filter((c) => c.since_draft_2.startsWith('changed'));

console.log(`\nCases by the rule each names: ${RULES.map((r) => `${r} ${casesOf[r].length}`).join(', ')}`);
for (const r of RULES) console.log(`  ${r}: ${casesOf[r].join(' ')}`);
console.log(`Rules of the text: ${inText.length}; with a case: ${RULES.filter((r) => casesOf[r].length).length}`);
console.log(`Answers given: ${Object.entries(words).map(([w, n]) => `${w} ${n}`).join(', ')}`);
console.log(`Acts: ${Object.entries(count).map(([w, n]) => `${w} ${n}`).join(', ')}`);
console.log(`Draft 2's cases: ${before.length} kept by id; ${before.length - moved.length} with the same entry or want of one, ${moved.length} changed (${moved.map((c) => c.id).join(' ') || 'none'}); new: ${file.cases.length - before.length}`);
console.log(`Mutants no case tells apart from the text: ${unkilled.join(', ') || 'none'}`);
if (problems.length) console.log(`Problems:\n  ${problems.join('\n  ')}`);
console.log(`\n${file.cases.length} cases, ${pass} match`);
console.log(`${NAMES.length} mutants over ${RULES.length} rules`);
process.exit(pass === file.cases.length && !unkilled.length && !problems.length ? 0 : 1);
