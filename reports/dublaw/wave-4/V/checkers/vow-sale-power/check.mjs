// Checks that the text of `vow-sale-power-draft-1.md` (K3) and the purchase reading of
// `vow-marketplace-draft-1.md` §3 agree with `vectors/vow-sale-power.json`.
// It is NOT a verifier of the core: it applies this cMIP's rules as code, on test names, no bytes.
// Built on Agreements draft 26, a draft, not a frozen core; Money draft 15, under review, not LATEST.
// "This version of agreements is not to be used bare. Big warning needs to be placed on it."
// DubLaw, wave 4, session V. Author: Nobody, allegedly. MIT or Apache-2.0. No dependency.
// Run: node reports/dublaw/wave-4/V/checkers/vow-sale-power/check.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const vec = JSON.parse(readFileSync(join(here, '../../vectors/vow-sale-power.json'), 'utf8'));
const CMIP = 'vow-sale-power';
const KSORT = 'stand-in K: Money, Invoice';
const list = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]);

// Knots (5.13.1): fingerprints in fields, never in content.
function named(a) {
  return [a.terms, a.under, a.previous, a.serves, a.answers, a.closes, a['settled by'], a.body && a.body.text,
    ...list(a.relies_on), ...list(a.closing_pointer), ...list(a.refs)].filter((x) => typeof x === 'string');
}
// 5.13.3: B is shown after A when acts held, each naming the one before, lead from B back to A.
function shownAfter(acts, b, a) {
  const seen = new Set(); const stack = [b];
  while (stack.length) {
    const id = stack.pop(); if (seen.has(id)) continue; seen.add(id);
    const act = acts[id]; if (!act) continue;
    for (const n of named(act)) { if (n === a) return true; stack.push(n); }
  }
  return false;
}
// Order against an ending: 'after' (shown after every ending act), 'before' (every ending act shown after it), 'none'.
function orderAgainst(acts, id, endingActs) {
  if (endingActs.length && endingActs.every((e) => shownAfter(acts, id, e))) return 'after';
  if (endingActs.length && endingActs.every((e) => shownAfter(acts, e, id))) return 'before';
  return 'none';
}
// 5.4.1's default: an assent in each name the Terms give as a signer, the Terms act being its signer's.
function completeByDefault(acts, t) {
  return t.parties.filter((p) => p.signer).every((p) => p.signer === t.signer ||
    Object.values(acts).some((s) => s.type === 'Statement' && s.kind === 'assent' && s.terms === t.act && s.signer === p.signer && !s.for && !s.under));
}
const r = (answer, rule, extra = {}) => ({ answer, rule, ...extra });

// Beneath: 5.6.4 for the vow's own ending.
function beneath(acts, given, inv, V) {
  const k = given.k4[V.act];
  if (k && k.answer === 'valid') {
    const o = orderAgainst(acts, inv.act, k.ending_acts || []);
    if (o === 'after') return r('not shown', '5.6.4', { beneath: true, note: "shown after the vow's ending: does not count through the vow's Terms" });
    if (o === 'none') return r('not shown', '5.6.4', { beneath: true, note: "no order shown against the vow's ending" });
  }
  return null;
}

// The cMIP: VS-1 to VS-9, first fault in order.
function vowSalePower(acts, given, inv, V, entry) {
  const p = entry.socket.params;
  const nv = (rule, extra) => r('not valid', rule, { cmip: CMIP, ...extra });
  const keys = p && typeof p === 'object' ? Object.keys(p).sort().join(',') : '';
  if (keys !== 'agency,agent' || typeof p.agency !== 'string' || typeof p.agent !== 'string') return nv('VS-1');
  if (inv.type !== 'Invoice' || inv.for !== V.act || inv.under !== V.act) return nv('VS-2');
  if (inv.signer !== p.agent) return nv('VS-3');
  if (inv.payee !== V.act) return nv('VS-4');
  if (!V.amount || !inv.amount || inv.amount.unit !== V.amount.unit || inv.amount.value !== V.amount.value) return nv('VS-5');
  if (!inv.serves) return nv('VS-6');
  const s = acts[inv.serves];
  if (!s) return r('unchecked', 'VS-6', { cmip: CMIP });
  if (s.type !== 'Statement' || s.kind !== 'assent' || s.terms !== V.act || s.for || s.under) return nv('VS-6');
  if (inv.to && inv.to !== s.signer) return nv('VS-6');
  const A = acts[p.agency];
  if (!A) return r('unchecked', 'VS-7', { cmip: CMIP });
  const signers = A.type === 'Terms' ? A.parties.filter((x) => x.signer).map((x) => x.signer) : [];
  if (!signers.includes(V.signer) || !signers.includes(p.agent)) return nv('VS-7');
  if (!completeByDefault(acts, A)) return nv('VS-7', { qualifier: 'as shown' });
  const k = given.k4[A.act];
  let note;
  if (k && k.answer === 'valid') {
    const o = orderAgainst(acts, inv.act, k.ending_acts || []);
    if (o === 'after') return nv('VS-8', { qualifier: 'as shown' });
    if (o === 'none') note = "not shown before or after the agency agreement's ending (VS-8)";
  } else if (k && k.answer === 'unchecked') {
    if (orderAgainst(acts, inv.act, k.ending_acts || []) !== 'before') return r('unchecked', 'VS-8', { cmip: CMIP });
  }
  return r('valid', 'VS-9', { cmip: CMIP, qualifier: 'as shown', ...(note ? { note } : {}) });
}

// The K3 question: beneath first, then the cMIP in the entry's socket.
function k3(acts, given, invId, terms, entryIx) {
  const inv = acts[invId]; const V = acts[terms];
  const b = beneath(acts, given, inv, V); if (b) return b;
  const entry = V.powers[entryIx];
  if (!entry || entry.sort !== KSORT) return r('not shown', '5.6.1(b)', { beneath: true });
  if (entry.socket.cmip !== CMIP) return r('unchecked', '§3.6', { cmip: entry.socket.cmip, beneath: true });
  return vowSalePower(acts, given, inv, V, entry);
}

// Money draft 15 as the stand-in reads it: rules 7, 14, 15 (rule 9 and 5 given).
function money(acts, given, inv) {
  if (!inv.for && !inv.under && inv.signer !== inv.payee) return r('invalid', 'Money rule 7');
  const ends = Object.values(acts).filter((e) => e.type === 'InvoiceEnd' && e.closes === inv.act);
  if (!ends.length) return r('not settled', 'Money rule 15');
  const closing = ends.filter((e) => e.signer === inv.signer);
  if (!closing.length) return r('not settled', 'Money rule 14');
  for (const e of closing) {
    const rc = acts[e['settled by']];
    if (rc && rc.type === 'Receipt' && given.rail[rc.act] === 'valid' && rc.answers === inv.act &&
      rc.amount.unit === inv.amount.unit && rc.amount.value >= inv.amount.value) return r('settled', 'Money rule 15');
  }
  return r('not settled', 'Money rule 15');
}

// The purchase reading of vow-marketplace-draft-1.md §3 to §5.
function purchase(acts, given, invId) {
  const inv = acts[invId];
  let k, counts;
  if (inv.for && inv.under) {
    const V = acts[inv.under];
    const answers = V.powers.map((_, i) => k3(acts, given, invId, V.act, i));
    k = answers.find((a) => a.answer === 'valid') || answers.find((a) => a.answer === 'unchecked') || answers[0];
    counts = k.answer === 'valid' ? r(V.act, '5.6.1(b)') : k.answer === 'unchecked' ? r('unchecked', k.rule) : r('none', 'DubPay reading 3');
  } else {
    k = r('not asked', '5.6.3');
    counts = inv.signer === inv.payee ? r(inv.signer, '5.6.1(a)') : r('none', 'Money rule 7');
  }
  const m = money(acts, given, inv);
  const s = acts[inv.serves];
  const servesV = s && s.type === 'Statement' && s.kind === 'assent' && !s.for && !s.under && acts[s.terms];
  const V = servesV ? acts[s.terms] : null;
  const byPath = inv.for ? (k.answer === 'valid' ? 'VM-3.1' : 'VM-4') : 'VM-3.2';
  const inName = V && (counts.answer === V.act || (counts.answer === V.signer && inv.payee === V.signer));
  let p;
  if (inName && m.answer === 'settled') {
    const ka = given.k4['T-agency'];
    p = r('shown', ka && ka.answer === 'valid' && inv.for ? 'VM-5' : byPath);
  } else p = r('not shown', byPath);
  return { k3: { answer: k.answer, rule: k.rule }, money: m, counts_in: counts, purchase_under_V: p };
}

let pass = 0, fail = 0; const words = new Set();
for (const c of vec.cases) {
  const acts = Object.fromEntries(c.acts.map((a) => [a.act, a]));
  let got, ok;
  if (c.question.type === 'k3') {
    got = k3(acts, c.given, c.question.act, c.question.power.terms, c.question.power.entry);
    ok = got.answer === c.expected.answer && got.rule === c.expected.rule && (got.qualifier || null) === (c.expected.qualifier || null)
      && (!!got.note === !!c.expected.note);
    words.add(got.answer); if (got.qualifier) words.add(got.qualifier);
  } else if (c.question.type === 'k3-buyer') {
    // VS-10: the power counts only in V's name; never in the buyer's, never on a filling.
    const k = k3(acts, c.given, c.question.act, c.question.power.terms, c.question.power.entry);
    const names = k.answer === 'valid' ? [c.question.power.terms] : [];
    got = r(names.includes(c.question.buyer) ? 'yes' : 'no', 'VS-10', { cmip: CMIP });
    ok = got.answer === c.expected.answer && got.rule === c.expected.rule;
  } else if (c.question.type === 'k3-report') {
    // VS-11: report the invoice with the power, the agent and the agency.
    const k = k3(acts, c.given, c.question.act, c.question.power.terms, c.question.power.entry);
    const e = acts[c.question.power.terms].powers[c.question.power.entry].socket.params;
    got = r(k.answer, 'VS-11', { report: { invoice: c.question.act, power: `${c.question.power.terms}#${c.question.power.entry}`, agent: e.agent, agency: e.agency } });
    ok = got.answer === c.expected.answer && JSON.stringify(got.report) === JSON.stringify(c.expected.report);
  } else {
    got = purchase(acts, c.given, c.question.invoice);
    ok = ['k3', 'money', 'counts_in', 'purchase_under_V'].every((f) => got[f].answer === c.expected[f].answer && got[f].rule === c.expected[f].rule);
  }
  ok ? pass++ : fail++;
  const shown = c.question.type !== 'purchase' ? `${got.answer} (${got.rule}${got.qualifier ? ', ' + got.qualifier : ''})`
    : `k3 ${got.k3.answer}; money ${got.money.answer}; counts in ${got.counts_in.answer}; purchase ${got.purchase_under_V.answer} (${got.purchase_under_V.rule})`;
  console.log(`${ok ? 'MATCH   ' : 'MISMATCH'} ${c.id}: ${shown}`);
}
const rules = new Set(vec.cases.flatMap((c) => c.question.type !== 'purchase' ? [c.expected.rule] : [c.expected.k3.rule]));
console.log(`\n${pass} of ${vec.cases.length} match; ${fail} mismatch.`);
console.log(`K3 answer words given: ${[...words].sort().join(', ')}.`);
console.log(`Rules named by expected answers: ${[...rules].sort().join(', ')}.`);
process.exit(fail ? 1 : 0);
