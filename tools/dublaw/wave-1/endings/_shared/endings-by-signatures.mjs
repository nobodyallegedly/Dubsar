// DubLaw, wave 1, session B: the three endings by signatures on the MIR's rewrite, as code (draft 2).
// Built on the MIR's rewrite (MOR 1fd7fd55, docs/mir/next/MIR.md, sha256 1e887822...), a draft, not a frozen core.
// His words: "This version of agreements is not to be used bare. Big warning needs to be placed on it."
//
// THIS IS NOT A VERIFIER OF THE CORE. It checks that each text and its vectors agree: what the text says a
// verifier answers under it, the vectors expect, case by case. It reads no bytes and checks no signature.
// Every answer another socket gives (the completion, task 19; a power, task 20; a kind's declaration, task 23;
// the keepers' socket, task 24; a spot's fillings, task 22; the anchoring task, 11) and everything the grammar
// does beneath the condition (what it leaves out under rule 5.4.2(a); which of two attempts dissolves, 5.4.5;
// the dissolution, 5.4.3) is taken as the case gives it, never computed. What it computes is only what the
// texts say the condition's cMIP, or the default of rule 5.4.2(e), does: who is counted, how many are needed,
// in whose name a signature counts (rules 5.5.1 and 5.12.2 as the texts read them), and the answer word.
//
// Built from the wave-four checker (tools/dublaw/launch-set/_shared/endings-by-signatures.mjs). What changed:
// - acts are maps keyed by the rewrite's field numbers (Agreements, section 3); `for` is the inside's field 11;
// - the counter signature is gone (his word of 28 December): nothing here reads kind 1, sort 1 or a cancelling;
// - `under` is gone: an act carrying `for` counts in that agreement's name, by its power (5.5.1(b), 5.12.2),
//   never in a person's (5.5.2); one signing compares payload fields 1, 2, 3, 9, 10, 11, 12 and `for` (5.12.2);
// - what the verifier leaves out (not at the keepers, a forked line, unanchored: 5.4.2(a)) is applied from the
//   case's `left_out`, not computed: no fork detection, no "shown after", no reach-back (5.7.3);
// - two attempts are no longer ordered here (5.4.5 is the verifier's): each attempt is answered alone, and the
//   verifier's order is stated in the case's `beneath`, which this code prints and does not check;
// - lacking signatures are not valid for a cMIP (5.4.2(c)), not shown only for the default (5.4.2(e));
// - parameters out of form make the Terms invalid under rule 5.9.4, naming the need and the cMIP;
// - every answer carries as shown (naming how many keepers it rests on, 5.9.3) or as anchored (5.9.5);
// - a mode for the default of rule 5.4.2(e), run on the default's own vectors, which mark where they rest on
//   the stand-in F2 (reports/dublaw/wave-1/B/stand-ins.md, section 1); the checker requires the mark.
// Licence: MIT or Apache 2.0, at your choice (README.md; LICENSE-MIT, LICENSE-APACHE). Author: Nobody, allegedly.
import { readFileSync } from 'node:fs';

export const DEFAULT_LABEL = 'the default of 5.4.2(e), by default';

// The known parties of Terms (rule 5.3.2): the parties `parties` names as signers [0, hash] or as agreements
// [2, root]; a role [1, map] is never one. Positions count from 0 (Agreements, section 3).
const knownOf = (parties) => parties
  .map((p, pos) => ({ p, pos }))
  .filter(({ p }) => Array.isArray(p) && (p[0] === 0 || p[0] === 2))
  .map(({ p, pos }) => ({ pos, name: p[1], isAgreement: p[0] === 2 }));
const signersOf = (parties) => knownOf(parties).filter((x) => !x.isAgreement).map((x) => x.name);

const noParams = (params) => params === null || params === undefined;

// Each mode: the cMIP's working name, its rule prefix, and `select`, which reads the socket's parameters and
// the parties and returns the parties counted and how many are needed, or the need the Terms do not supply.
export const MODES = {
  'ending-k-of-n-named': {
    label: 'ending-k-of-n-named', prefix: 'KN', notValidByBytes: true,
    select(parties, params) {
      const need = (why) => ({ need: why });
      if (!params || typeof params !== 'object' || Array.isArray(params)) return need('params is not a map of named and k');
      if (Object.keys(params).sort().join(',') !== 'k,named') return need('a key other than named and k');
      const { named, k } = params;
      if (!Array.isArray(named) || named.length === 0) return need('named is not a list of one or more positions');
      if (new Set(named).size !== named.length) return need('a position named twice');
      for (const i of named) {
        if (!Number.isInteger(i) || i < 0 || i >= parties.length) return need(`position ${i} of named is no position of parties`);
        if (!(parties[i][0] === 0 || parties[i][0] === 2)) return need(`position ${i} of named is a role, not a party named as a signer or as an agreement`);
      }
      if (!Number.isInteger(k) || k < 1 || k > named.length) return need(`k = ${k} is not between 1 and ${named.length}, the number of positions named`);
      const all = knownOf(parties);
      return { counted: named.map((i) => all.find((x) => x.pos === i)), k };
    },
  },
  'ending-majority-known-parties': {
    label: 'ending-majority-known-parties', prefix: 'MJ', notValidByBytes: true,
    select(parties, params) {
      if (!noParams(params)) return { need: 'params is not null: this cMIP takes no parameters' };
      const counted = knownOf(parties);
      return { counted, k: Math.floor(counted.length / 2) + 1 }; // more than half of n; a half is no majority
    },
  },
};

// The default of rule 5.4.2(e): every known party, no parameters, no fingerprint; lacking is not shown.
export const DEFAULT_MODE = {
  label: DEFAULT_LABEL, prefix: 'D', notValidByBytes: false, isDefault: true,
  select(parties) { const counted = knownOf(parties); return { counted, k: counted.length }; },
};

// One signing (rule 5.12.2): the payloads hold the same bytes at fields 1, 2, 3, 9, 10, 11 and 12, and `for` is the same.
const signingKey = (a) => JSON.stringify([a.for ?? null, ...[1, 2, 3, 9, 10, 11, 12].map((f) => a.payload[String(f)] ?? null)]);
// The sort of a power an act asks (5.12.2): an assent asks sort 0; a Statement of a kind asks the kind's cMIP.
const sortOf = (a) => (a.act === 'Terms' ? 0 : Array.isArray(a.payload['2']) ? a.payload['2'][0] : a.payload['2']);

export function evaluate(c, mode) {
  const acts = new Map(c.acts.map((a) => [a.id, a]));
  const g = c.given ?? {};
  const traced = new Set();
  const trace = { add: (t) => { if (t) traced.add(t); }, has: (t) => traced.has(t) };
  const notes = [];
  const rootId = c.ask.condition_of;
  const R = acts.get(rootId);
  const result = (o) => ({ checked_under: mode.label, ...o, notes, trace: [...traced].sort() });
  if (!R || R.act !== 'Terms') return result({ unchecked: { rule: 'the frame, §5', reason: 'the Terms the root names are not held' } });
  const socket = R.payload['13'];
  const P = (n) => (mode.isDefault ? null : `${mode.prefix}-R${n}`);

  // Whose question it is: an empty socket is the default's; a socket naming a cMIP is that cMIP's (5.4.2(c), (d), (g)).
  if (mode.isDefault && socket !== undefined) { trace.add("not the default's"); return result({ default_applies: false, reason: `the socket names ${socket[0]}: not the default's question (5.4.2(c), (d), (g))` }); }
  if (!mode.isDefault) {
    if (!socket) return result({ default_applies: true, reason: 'the socket is empty: the default answers, by default (5.4.2(e)), not this cMIP' });
    if (socket[0] !== mode.label) return result({ unchecked: { rule: 'the frame, §6', reason: `the socket names ${socket[0]}, not this cMIP` } });
    if (g.cmip_held === false) { trace.add('5.4.2(g)'); return result({ unchecked: { rule: '5.4.2(g)', reason: 'the verifier does not implement the cMIP the socket names' } }); }
  }
  const sel = mode.select(R.payload['2'], socket?.[1]);
  if (sel.need) { trace.add(P(3)); trace.add('5.9.4'); return result({ terms_invalid: { rule: '5.9.4', cmip: mode.label, need: sel.need } }); }
  const { counted, k } = sel;
  const countedNames = new Set(counted.map((x) => x.name));
  const knownNames = new Set(knownOf(R.payload['2']).map((x) => x.name));
  const fillings = (g.fillings ?? []);
  const holderOf = (name, terms) => fillings.some((f) => f.holder === name && f.terms === terms);

  // What the verifier left out (5.4.2(a)): applied, never computed. Each must be an act held.
  const leftOut = new Map((c.left_out ?? []).map((x) => [x.act, x.why]));
  for (const id of leftOut.keys()) if (!acts.has(id)) notes.push(`left_out names ${id}, which is not among the acts held: the case is malformed`);
  if (leftOut.size) { trace.add(P(6)); trace.add('5.4.2(a)'); }
  const held = c.acts.filter((a) => !leftOut.has(a.id));
  const anchored = R.payload['9'] !== undefined;
  const keepersOf = (T) => (T.payload['8'] ? { rests_on: (g.keepers_reached?.[T.id] ?? T.payload['8']).length, which: g.keepers_reached?.[T.id] ?? T.payload['8'] } : undefined);

  // Count one attempt: `sigActs` are the acts whose signatures are counted on it; `namesAllowed` are the names a
  // signature may count in on this attempt (a pointer: the parties its own Terms name, 5.4.4; Statements: the known parties).
  const count = (att) => {
    const definite = new Map(), maybe = new Map();
    const credit = (name, id, unsure, how) => {
      if (!att.namesAllowed.has(name)) {
        if (att.type === 'pointer') { trace.add(P(5)); trace.add('5.4.4'); notes.push(`${att.id}: ${name} is no party the pointer's Terms name as a signer or as an agreement${holderOf(name, att.id) ? ' (a filling, never a signer of the pointer, 5.4.4)' : ''}: no signature on the pointer`); }
        else if (holderOf(name, rootId)) { trace.add(P(6)); trace.add('5.11.4'); notes.push(`${att.id}: ${name} holds a filling: the holder has no say in the dissolution (5.11.4)`); }
        else { trace.add(P(1)); trace.add('5.3.2'); notes.push(`${att.id}: ${name} is no known party of the agreement (5.3.2): counted for nothing`); }
        return;
      }
      if (!countedNames.has(name)) { trace.add(P(1)); notes.push(`${att.id}: ${name} is a known party not among the positions named: not counted`); return; }
      if (how) notes.push(`${att.id}: ${name} by ${how}`);
      if (att.type === 'pointer' && acts.get(id)?.act === 'Statement') att.restsOnF2 = true; // an assent names the new Terms, not this agreement: F2
      if (unsure) { if (!definite.has(name)) maybe.set(name, id); } else { definite.set(name, id); maybe.delete(name); }
    };
    const forX = new Map(); // acts carrying `for`, by the agreement they are made for
    for (const a of att.sigActs) {
      let unsure = false;
      if (g.at_keepers?.[a.id] === 'unchecked') { unsure = true; notes.push(`${att.id}: whether ${a.id} is at enough of the keepers is unchecked (5.9.2)`); }
      if (a.for) { forX.set(a.for, [...(forX.get(a.for) ?? []), { a, unsure }]); continue; }
      if (att.type === 'pointer') trace.add('5.5.1(c)');
      credit(a.signer, a.id, unsure, null); // 5.5.1(a) and (c): in its signer's own name, with no power asked
    }
    for (const [x, list] of forX) {
      trace.add(P(5)); trace.add('5.12.2');
      const xT = acts.get(x);
      if (!att.namesAllowed.has(x) || !countedNames.has(x)) { credit(x, list[0].a.id, false, null); continue; }
      if (!xT || xT.act !== 'Terms') { maybe.set(x, list[0].a.id); notes.push(`${att.id}: the Terms of ${x} are not held: whether it has signed is unchecked (5.12.2)`); continue; }
      if (g.dissolved?.[x] === 'valid') { notes.push(`${att.id}: ${x} is dissolved: an act made for it counts for nothing new (5.4.4); ${x} signs no more`); continue; }
      const xSigners = new Set(signersOf(xT.payload['2']));
      const ok = list.filter(({ a }) => { if (!xSigners.has(a.signer)) { notes.push(`${att.id}: ${a.id} is made for ${x} by ${a.signer}, no known party of it: not valid (5.5.1(b))`); return false; } return true; });
      if (!ok.length) continue;
      const sort = sortOf(ok[0].a);
      const powers = (xT.payload['7'] ?? []).filter((p) => JSON.stringify(p[0]) === JSON.stringify(sort));
      if (powers.length) {
        trace.add('5.5.1(b)');
        const valid = ok.filter(({ a }) => g.power?.[a.id] === 'valid');
        const open = ok.filter(({ a }) => g.power?.[a.id] === undefined);
        const bad = ok.filter(({ a }) => g.power?.[a.id] === 'not valid');
        for (const { a } of bad) notes.push(`${att.id}: ${a.id} is made for ${x} and the power's cMIP answers not valid: it counts in no name, never in ${a.signer}'s own (5.5.1(b), 5.5.2)`);
        if (valid.length) credit(x, valid[0].a.id, valid.every((e) => e.unsure), `${valid[0].a.id}, a power of sort ${JSON.stringify(sort)} answering valid (5.12.2)`);
        else if (open.length) { credit(x, open[0].a.id, true, null); notes.push(`${att.id}: the power's cMIP for ${open[0].a.id} is lacking: whether ${x} has signed is unchecked`); }
        continue;
      }
      // No power of the sort: one act by every one of x's signers, one signing (5.12.2).
      const groups = new Map();
      for (const e of ok) { const key = signingKey(e.a); groups.set(key, [...(groups.get(key) ?? []), e]); }
      const whole = [...groups.values()].find((grp) => [...xSigners].every((s) => grp.some((e) => e.a.signer === s)));
      if (whole) credit(x, whole[0].a.id, whole.some((e) => e.unsure), `every one of its signers, one signing (5.12.2): ${whole.map((e) => e.a.id).join(', ')}`);
      else notes.push(`${att.id}: ${x} is not shown as having signed (5.12.2): ${groups.size > 1 ? 'its signers\' acts are not one signing (fields 1, 2, 3, 9, 10, 11, 12 or `for` differ)' : 'not every one of its signers has made the act'}`);
    }
    return { definite, maybe };
  };

  // The attempts the verifier gives (5.4.2(a)): each closing pointer alone, once its Terms are complete (5.4.4);
  // the Statements of a kind whose cMIP declares that they would dissolve the agreement, together (task 23).
  const attempts = {};
  const pointers = held.filter((a) => a.act === 'Terms' && (a.payload['21'] ?? []).includes(rootId));
  for (const T of pointers) {
    const comp = g.complete?.[T.id] ?? 'valid';
    if (comp === 'not shown') { trace.add(P(4)); trace.add('5.4.4'); attempts[T.id] = { not_put: '5.4.4', reason: 'the Terms carrying the pointer are not shown complete (5.3.1): the pointer counts once they are' }; continue; }
    const assents = held.filter((a) => a.act === 'Statement' && a.payload['1'] === T.id && a.payload['2'] === 0);
    const att = { id: T.id, type: 'pointer', sigActs: [T, ...assents], namesAllowed: new Set(knownOf(T.payload['2']).map((x) => x.name)), keepers: keepersOf(T), comp };
    att.tooFew = new Set([...att.namesAllowed].filter((n) => countedNames.has(n))).size < k;
    attempts[T.id] = att;
  }
  const within = held.filter((a) => a.act === 'Statement' && a.payload['1'] === rootId && Array.isArray(a.payload['2']));
  const pool = [], poolUnsure = [];
  for (const s of within) {
    const d = g.kind_dissolves?.[s.payload['2'][0]];
    if (d === 'dissolves') pool.push(s);
    else if (d === 'does not dissolve') { trace.add(P(4)); trace.add('5.4.2(a)'); notes.push(`${s.id} is of a kind declared not to dissolve the agreement (task 23): no attempt`); }
    else { trace.add(P(4)); trace.add('5.4.2(a)'); poolUnsure.push(s); notes.push(`the cMIP of ${s.id}'s kind is lacking: whether it would dissolve the agreement is unchecked (task 23)`); }
  }
  if (pool.length || poolUnsure.length) attempts.statements = { id: 'statements', type: 'statements', sigActs: pool, namesAllowed: knownNames, keepers: keepersOf(R), kindUnsure: poolUnsure.length > 0 };

  const qualifier = anchored ? 'as anchored' : 'as shown';
  if (anchored) trace.add('5.9.5');
  const out = {};
  let restsOnF2 = false;
  for (const [id, att] of Object.entries(attempts)) {
    if (att.not_put) { out[id] = att; continue; }
    if (att.keepers) trace.add('5.9.3');
    trace.add(P(2));
    const { definite, maybe } = count(att);
    if (att.restsOnF2) restsOnF2 = true;
    const names = [...definite.keys()].sort();
    const withK = att.keepers ? { keepers: { rests_on: att.keepers.rests_on, which: att.keepers.which } } : {};
    const ground = (w) => `${w}: ${definite.size} of ${k} counted${maybe.size ? `, ${maybe.size} unchecked` : ''} (${names.join(', ') || 'none'})`;
    if (att.kindUnsure && definite.size < k) { trace.add(P(11)); trace.add('unchecked'); out[id] = { answer: 'unchecked', qualifier: null, rule: mode.isDefault ? 'the frame, §5' : P(11), names, ground: 'whether the Statements would dissolve the agreement is unchecked (task 23)' }; continue; }
    if (att.comp === 'unchecked') { trace.add(P(11)); trace.add('unchecked'); out[id] = { answer: 'unchecked', qualifier: null, rule: mode.isDefault ? 'the frame, §5' : P(11), names, ground: 'whether the Terms carrying the pointer are complete is unchecked (task 19)' }; continue; }
    if (definite.size >= k) { trace.add(P(7)); if (mode.isDefault) trace.add('5.4.2(e) valid'); out[id] = { answer: 'valid', qualifier, rule: mode.isDefault ? '5.4.2(e)' : P(7), names, ground: ground('the condition is met'), ...withK }; continue; }
    if (att.type === 'pointer' && att.tooFew && mode.notValidByBytes) { trace.add(P(10)); out[id] = { answer: 'not valid', qualifier, rule: P(10), names, ground: `the Terms carrying the pointer name fewer than ${k} of the parties counted: no act to come can add one`, ...withK }; continue; }
    if (definite.size + maybe.size >= k) { trace.add(P(11)); trace.add('unchecked'); out[id] = { answer: 'unchecked', qualifier: null, rule: mode.isDefault ? 'the frame, §5' : P(11), names, ground: ground('the count turns on what the verifier lacks') }; continue; }
    if (mode.isDefault) { trace.add('5.4.2(e) not shown'); out[id] = { answer: 'not shown', qualifier, rule: '5.4.2(e)', names, ground: ground('a known party is lacking, never not valid'), ...withK }; continue; }
    trace.add(P(9)); out[id] = { answer: 'not valid', qualifier, rule: P(9), names, ground: ground('signatures lacking'), ...withK };
  }
  if (mode.isDefault && restsOnF2) trace.add('F2');
  if (Object.values(out).filter((a) => !a.not_put).length >= 2) trace.add(P(8)); // two attempts: their order is the verifier's (5.4.5), stated beneath
  const res = { attempts: out };
  if (!Object.keys(out).length) { res.no_attempt = true; trace.add(P(4)); trace.add('5.4.2(a)'); notes.push('no attempt is given: no closing pointer names the agreement and no Statement within it would dissolve it (5.4.2(a)); not dissolved, as shown, is the verifier\'s (5.4.3)'); }
  const reached = fillings.filter((f) => f.terms === rootId).map((f) => f.holder);
  if (reached.length) { trace.add(P(12)); trace.add('5.11.4'); res.fillings_not_reached = reached; }
  return result(res);
}

// Compare what the checker computed with what the case expects; a list of differences, empty where they agree.
export function compare(got, exp, c, mode) {
  const diffs = [];
  const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
  for (const key of ['default_applies', 'no_attempt', 'fillings_not_reached']) if (key in exp && !same(got[key], exp[key])) diffs.push(`${key}: got ${JSON.stringify(got[key] ?? null)}, expected ${JSON.stringify(exp[key])}`);
  for (const key of ['terms_invalid', 'unchecked']) {
    if (key in exp) { if (!got[key]) diffs.push(`${key} expected, got ${JSON.stringify(got)}`); else if (got[key].rule !== exp[key].rule) diffs.push(`${key}.rule: got ${got[key].rule}, expected ${exp[key].rule}`); }
    else if (got[key]) diffs.push(`${key} not expected, got ${JSON.stringify(got[key])}`);
  }
  if ('attempts' in exp) {
    const gk = Object.keys(got.attempts ?? {}).sort(), ek = Object.keys(exp.attempts).sort();
    if (!same(gk, ek)) diffs.push(`attempts: got [${gk}], expected [${ek}]`);
    for (const id of ek) {
      const a = got.attempts?.[id], e = exp.attempts[id];
      if (!a) continue;
      if ('not_put' in e) { if (a.not_put !== e.not_put) diffs.push(`${id}.not_put: got ${a.not_put ?? null}, expected ${e.not_put}`); continue; }
      for (const key of ['answer', 'qualifier', 'rule', 'names']) if (key in e && !same(a[key], e[key])) diffs.push(`${id}.${key}: got ${JSON.stringify(a[key] ?? null)}, expected ${JSON.stringify(e[key])}`);
      if (e.keepers && a.keepers?.rests_on !== e.keepers.rests_on) diffs.push(`${id}.keepers.rests_on: got ${a.keepers?.rests_on ?? null}, expected ${e.keepers.rests_on}`);
      if (!e.keepers && a.keepers) diffs.push(`${id}.keepers: got ${JSON.stringify(a.keepers)}, none expected`);
    }
  } else if (got.attempts && Object.keys(got.attempts).length) diffs.push(`attempts not expected, got [${Object.keys(got.attempts)}]`);
  if (mode.isDefault) {
    const marked = (c.rests_on ?? []).includes('F2'), used = got.trace.includes('F2');
    if (used && !marked) diffs.push('rests on F2 (an assent to closing-pointer Terms is counted) but the case is not marked rests_on F2');
    if (marked && !used) diffs.push('marked rests_on F2 but no assent to closing-pointer Terms is counted');
  }
  return diffs;
}

// Run one text's vectors: every case must pass, every rule a case tags must have been applied, and every id in
// `absent` (the cases struck from draft 1) must be gone. Prints passed, failed, total; returns true only where all pass.
export function run(file, vectors, mode, { absent = [] } = {}) {
  let passed = 0, failed = 0; const words = {}, rules = {};
  console.log(`${vectors.text}: ${vectors.cases.length} cases from ${file}`);
  console.log(`answers checked under: ${mode.label}`);
  for (const c of vectors.cases) {
    const got = evaluate(c, mode);
    const diffs = compare(got, c.expect, c, mode);
    const missing = (c.rules ?? []).filter((t) => !got.trace.includes(t));
    if (missing.length) diffs.push(`rules tagged but not applied: ${missing.join(', ')}`);
    for (const t of got.trace) rules[t] = (rules[t] ?? 0) + 1;
    const parts = [];
    if (got.terms_invalid) { parts.push(`Terms invalid (${got.terms_invalid.rule}: ${got.terms_invalid.need})`); words.invalid = (words.invalid ?? 0) + 1; }
    if (got.unchecked) { parts.push(`unchecked (${got.unchecked.rule})`); words.unchecked = (words.unchecked ?? 0) + 1; }
    if (got.default_applies === false) { parts.push("not the default's"); words["not the default's"] = (words["not the default's"] ?? 0) + 1; }
    for (const [id, a] of Object.entries(got.attempts ?? {})) {
      if (a.not_put) { parts.push(`${id}: not put (${a.not_put})`); words['not put'] = (words['not put'] ?? 0) + 1; continue; }
      parts.push(`${id}: ${a.answer}${a.qualifier ? `, ${a.qualifier}` : ''} (${a.rule}) [${a.names.join(', ')}]${a.keepers ? ` rests on ${a.keepers.rests_on} keeper(s)` : ''}`);
      words[a.answer] = (words[a.answer] ?? 0) + 1;
    }
    if (got.no_attempt) { parts.push('no attempt given'); words['no attempt'] = (words['no attempt'] ?? 0) + 1; }
    if (got.fillings_not_reached) parts.push(`fillings not reached: ${got.fillings_not_reached.join(', ')}`);
    console.log(`${diffs.length ? 'FAIL' : 'pass'} ${c.id}: ${parts.join('; ')}${c.beneath ? '\n     beneath (the verifier\'s, not checked): ' + c.beneath : ''}${diffs.length ? '\n     ' + diffs.join('\n     ') : ''}`);
    diffs.length ? failed++ : passed++;
  }
  const present = absent.filter((id) => vectors.cases.some((c) => c.id === id));
  if (present.length) { failed++; console.log(`FAIL struck cases still present: ${present.join(', ')}`); }
  else if (absent.length) console.log(`struck cases absent, as draft 2 says: ${absent.join(', ')}`);
  console.log(`\npassed ${passed}, failed ${failed}, total ${vectors.cases.length}`);
  console.log('answer words (per attempt): ' + Object.entries(words).map(([w, n]) => `${w} ${n}`).join(', '));
  console.log('rules applied (cases): ' + Object.entries(rules).sort().map(([w, n]) => `${w} ${n}`).join(', '));
  return failed === 0;
}

// The two cMIP texts share their counting rules word for word: the lines between the markers must be identical.
export function sharedRulesIdentical(fileA, fileB) {
  const block = (f) => {
    const t = readFileSync(f, 'utf8');
    const m = t.match(/<!-- shared-rules-begin -->\n([\s\S]*?)<!-- shared-rules-end -->/);
    return m ? m[1] : null;
  };
  const a = block(fileA), b = block(fileB);
  if (a === null || b === null) { console.log('shared rules: markers not found in both texts'); return false; }
  const same = a === b;
  console.log(`shared rules (R4 to R6, R8, R11, R12) ${same ? 'identical' : 'DIFFER'} in the two texts: ${a.split('\n').length - 1} lines`);
  return same;
}
