// Checks that the text of `vow-listing-draft-1.md` (K7) agrees with `vectors/vow-listing.json`.
// It is NOT a verifier of the core: it applies this cMIP's rules as code, on test names, no bytes.
// Built on Agreements draft 26, a draft, not a frozen core.
// "This version of agreements is not to be used bare. Big warning needs to be placed on it."
// DubLaw, wave 4, session V. Author: Nobody, allegedly. MIT or Apache-2.0. No dependency.
// Run: node reports/dublaw/wave-4/V/checkers/vow-listing/check.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const vec = JSON.parse(readFileSync(join(here, '../../vectors/vow-listing.json'), 'utf8'));
const CMIP = 'vow-listing';
const list = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]);

// Knots (5.13.1): fingerprints in fields, never in content.
function named(a) {
  return [a.terms, a.under, a.previous, a.serves, a.answers, a.closes, a['settled by'], a.body && a.body.text,
    ...list(a.relies_on), ...list(a.closing_pointer), ...list(a.refs)].filter((x) => typeof x === 'string');
}
function shownAfter(acts, b, a) {
  const seen = new Set(); const stack = [b];
  while (stack.length) {
    const id = stack.pop(); if (seen.has(id)) continue; seen.add(id);
    const act = acts[id]; if (!act) continue;
    for (const n of named(act)) { if (n === a) return true; stack.push(n); }
  }
  return false;
}
function orderAgainst(acts, id, endingActs) {
  if (endingActs.length && endingActs.every((e) => shownAfter(acts, id, e))) return 'after';
  if (endingActs.length && endingActs.every((e) => shownAfter(acts, e, id))) return 'before';
  return 'none';
}
const r = (answer, rule, extra = {}) => ({ answer, rule, ...extra });

function listing(acts, given, L) {
  if (L.kind !== CMIP) return r('unchecked', '§3.6', { cmip: L.kind, beneath: true });
  const ns = (rule, extra) => r('not shown', rule, { cmip: CMIP, ...extra });
  const c = L.content;
  const keys = c && typeof c === 'object' ? Object.keys(c) : [];
  if (typeof (c && c.vow) !== 'string' || keys.some((k) => k !== 'vow' && k !== 'words')) return ns('VL-1');
  if (L.for || L.under) return ns('VL-2');
  const V = acts[c.vow];
  if (!V) return r('unchecked', 'VL-3', { cmip: CMIP });
  if (V.type !== 'Terms') return ns('VL-3');
  const has = list(V.powers).some((e) => e.socket && e.socket.cmip === 'vow-sale-power' &&
    e.socket.params && e.socket.params.agency === L.terms && e.socket.params.agent === L.signer);
  if (!has) return ns('VL-4');
  const k = given.k4[L.terms]; let note;
  if (k && k.answer === 'valid') {
    const o = orderAgainst(acts, L.act, k.ending_acts || []);
    if (o === 'after') return ns('VL-5', { qualifier: 'as shown' });
    if (o === 'none') note = 'not shown before or after the ending (VL-5)';
  } else if (k && k.answer === 'unchecked') {
    if (orderAgainst(acts, L.act, k.ending_acts || []) !== 'before') return r('unchecked', 'VL-5', { cmip: CMIP });
  }
  if (!note && c.words) note = "the words are the marketplace's own, never part of the vow (VL-8)";
  return r('shown', 'VL-6', { cmip: CMIP, qualifier: 'as shown', ...(note ? { note } : {}) });
}

let pass = 0, fail = 0; const words = new Set(); const rules = new Set();
for (const c of vec.cases) {
  const acts = Object.fromEntries(c.acts.map((a) => [a.act, a]));
  const L = acts[c.question.statement];
  let got, ok;
  if (c.question.type === 'k7-reading') {
    // VL-7: a listing ends nothing and gives no power, whatever it says.
    got = r('no', 'VL-7', { cmip: CMIP, ends: false, gives_power: false });
    ok = got.answer === c.expected.answer && got.ends === c.expected.ends && got.gives_power === c.expected.gives_power;
  } else if (c.question.type === 'k7-part-of-terms') {
    // VL-8: what a listing refers to is never part of the Terms (5.2.3): only V's own fields are.
    const V = acts[c.question.terms];
    const ownFields = [V.body && V.body.text, ...list(V.relies_on)];
    const inV = ownFields.includes(L.content.words) || ownFields.includes(L.act);
    got = r(inV ? 'yes' : 'no', 'VL-8', { cmip: CMIP });
    ok = got.answer === c.expected.answer && got.rule === c.expected.rule;
  } else {
    got = listing(acts, c.given, L);
    ok = got.answer === c.expected.answer && got.rule === c.expected.rule &&
      (got.qualifier || null) === (c.expected.qualifier || null) && !!got.note === !!c.expected.note;
    words.add(got.answer); if (got.qualifier) words.add(got.qualifier);
  }
  rules.add(c.expected.rule);
  ok ? pass++ : fail++;
  console.log(`${ok ? 'MATCH   ' : 'MISMATCH'} ${c.id}: ${got.answer} (${got.rule}${got.qualifier ? ', ' + got.qualifier : ''})`);
}
console.log(`\n${pass} of ${vec.cases.length} match; ${fail} mismatch.`);
console.log(`Answer words given: ${[...words].sort().join(', ')}.`);
console.log(`Rules named by expected answers: ${[...rules].sort().join(', ')}.`);
process.exit(fail ? 1 : 0);
