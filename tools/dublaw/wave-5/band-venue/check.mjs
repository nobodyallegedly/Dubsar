// DubLaw, wave 5, BV: the checker of two cMIP texts, "engagement" (K7, rules EG-1 to EG-6) and
// "ending-not-while-engaged" (K4, rules NE-1 to NE-6), against their vectors.
// IT CHECKS THE TEXTS' RULES AGAINST THE VECTORS. IT IS NOT A VERIFIER OF THE CORE: it reads no bytes and
// checks no signature; every answer another socket gives (K2, K3, K5, K9, a K7 kind that would dissolve,
// K1's met or not met) is taken as the case's "given" states it.
// Built on Agreements draft 26 at MOR bbcdb0a0 (SHA-256 8f542923...), a draft, not a frozen core.
// "Agreements is not to be used bare." (draft 26, section 0)
// Author: Nobody, allegedly. CC BY 4.0. Plain Node, no dependency.
// Run from the repository root: node tools/dublaw/wave-5/band-venue/check.mjs

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const VDIR = join(HERE, '../../../../reports/dublaw/wave-5/BV/vectors');

const EG = 'engagement';                // working name of the K7 text (stand-ins/kinds.md)
const NE = 'ending-not-while-engaged';  // working name of the K4 text
const KN = 'ending-k-of-n-named';       // DubLaw wave 4 B, restated on `for` alone (NE-2)
const STANDIN = 'stand-in: dissolved answer'; // stand-ins/dissolved-answer.md

// ---------- the acts held ----------
function ctxOf(c) {
  const acts = new Map(c.acts.map((a) => [a.id, a]));
  const g = c.given ?? {};
  return { c, acts, g, held: (id) => acts.has(id) };
}
const isRoot = (v) => typeof v === 'string';          // a root is written as a label; an identifier as {signer}
const atWhere = (x, id) => (x.g.at_where?.[id] ?? 'valid') === 'valid';
const complete = (x, id) => x.g.complete?.[id] ?? 'valid';
const kindCmip = (a) => (a.kind && typeof a.kind === 'object' ? a.kind.cmip : null);
const signersOf = (T) => T.parties.filter((p) => p.signer).map((p) => p.signer);

// Section 4.1's table: a field these tables do not give, a field holding another kind than its own.
function formFault(a) {
  if (a.act !== 'Statement') return null;
  if ('under' in a) return '`under` is a field draft 26 no longer gives (section 1; 4.1, "a field these tables do not give")';
  if ('for' in a && !isRoot(a.for)) return '`for` holds an identifier, never a signer (4.3; 4.1, "a field holding another kind than its own"; scenario 8.43)';
  return null;
}

// 5.1.2: is act `a`, its `for` naming x, signed by agreement x? sort: 'assent' or a K7 cMIP.
function signedBy(x, root, a, sort) {
  const T = x.acts.get(root);
  if (!T) return { answer: 'unchecked', reason: `the Terms of ${root} are not held (5.1.2)` };
  const comp = complete(x, root);
  if (comp !== 'valid') return { answer: comp === 'not shown' ? 'not shown' : comp, reason: `${root} is not shown as complete (5.4.1)` };
  const powers = (T.powers ?? []).filter((p) => p.sort === sort);
  if (powers.length) {
    const k3 = x.g.power?.[a.id];
    if (k3 === 'valid') return { answer: 'valid', via: 'power', reason: `under a power of ${root}'s Terms, its cMIP answering valid (5.1.2, K3)` };
    if (k3 === 'not valid') return { answer: 'not valid', reason: `the power's cMIP answers not valid (5.1.2, K3)` };
    return { answer: 'unchecked', reason: `the power's K3 answer is not held (5.1.2, 3.6)` };
  }
  // No such power: every signer of x, the same act but for signer and line (5.1.2, "Which acts are one signing").
  const signers = signersOf(T);
  if (!signers.includes(a.signer)) return { answer: 'not valid', reason: `${a.signer} is none of ${root}'s signers, and ${root}'s Terms give no power for this kind (5.1.2, "One level")` };
  const same = (b) => b.act === a.act && b.terms === a.terms && JSON.stringify(b.kind) === JSON.stringify(a.kind)
    && JSON.stringify(b.content ?? null) === JSON.stringify(a.content ?? null) && b.for === a.for
    && (b.settlement ?? null) === (a.settlement ?? null);
  const missing = signers.filter((s) => ![...x.acts.values()].some((b) => b.signer === s && same(b) && !formFault(b)));
  if (missing.length) return { answer: 'not shown', reason: `no matching act held from ${missing.join(', ')}: the missing act may exist (5.1.2; 3.6, "Not shown")` };
  return { answer: 'valid', via: 'every signer', reason: `one act by every signer of ${root} (5.1.2)` };
}

// ---------- engagement, EG-1 to EG-6 ----------
function engagement(x, id) {
  const trace = new Set();
  const out = (o) => ({ checked_under: EG, ...o, trace: [...trace] });
  const E = x.acts.get(id);
  if (!E) return out({ answer: 'unchecked', rule: 'EG-1', reason: 'the act is not held' });
  const fault = formFault(E);
  if (fault) { trace.add('EG-2'); return out({ answer: 'not an Agreements act', rule: 'EG-2', reason: fault }); }
  const B = E.terms;
  // EG-1: relies_on names exactly one act, a Terms act naming B among its parties.
  trace.add('EG-1');
  const ro = E.relies_on ?? [];
  if (ro.length !== 1) return out({ answer: 'not valid', rule: 'EG-1', reason: `no deal named: relies_on names ${ro.length} acts` });
  const V = x.acts.get(ro[0]);
  if (!V) return out({ answer: 'unchecked', rule: 'EG-1', reason: `the Terms act it names, ${ro[0]}, is not held` });
  if (V.act !== 'Terms' || !V.parties.some((p) => p.agreement === B))
    return out({ answer: 'not valid', rule: 'EG-1', reason: `no deal named: ${ro[0]} is no Terms act naming ${B} among its parties` });
  // EG-2: only as B's signature.
  trace.add('EG-2');
  if (!('for' in E)) return out({ answer: 'not valid', rule: 'EG-2', shown_as: 'its signer\'s act', reason: 'made in its signer\'s own name: shown as that signer\'s act, not valid as an engagement (5.6.3)' });
  if (E.for !== B) return out({ answer: 'not valid', rule: 'EG-2', reason: `its for names ${E.for}, not ${B}` });
  const s = signedBy(x, B, E, kindCmip(E));
  if (s.answer !== 'valid') return out({ answer: s.answer, rule: 'EG-2', reason: s.reason });
  // EG-6: at the where, and not made after B is dissolved.
  trace.add('EG-6');
  if (!atWhere(x, id)) return out({ answer: 'not valid', rule: 'EG-6', reason: `not at the where ${B}'s Terms state (5.8.2)` });
  if ((x.g.dissolved?.[B] ?? 'not dissolved') === 'dissolved') {
    const p = x.g.placed?.[id];
    if (p === 'after') return out({ answer: 'not valid', rule: 'EG-6', reason: `made after ${B} is dissolved: nothing made within it then counts under it (5.5.3; 5.6.4)` });
    if (p !== 'before') return out({ answer: 'not shown', qualifier: 'as shown', rule: 'EG-6', reason: `nothing shows its order against ${B}'s dissolution (5.6.4)` });
  }
  return out({ answer: 'valid', qualifier: 'as shown', rule: 'EG-2', deal: ro[0], signed: s.via, reason: s.reason });
}

// EG-3 to EG-5: what a counting engagement states, and what it never does.
function kindOutput(x, id) {
  const e = engagement(x, id);
  const trace = new Set(e.trace);
  if (e.answer !== 'valid') return { answer: e.answer, rule: e.rule, checked_under: EG, trace: [...trace] };
  ['EG-3', 'EG-4', 'EG-5'].forEach((r) => trace.add(r));
  const E = x.acts.get(id);
  return { answer: 'valid', checked_under: EG, rule: 'EG-3', qualifier: 'as shown', trace: [...trace],
    states: { engaged: E.terms, under: e.deal, from: id, until: `${e.deal} is dissolved` },
    is_contest: false, would_dissolve: false, gives_power: false,   // EG-3
    readers_read: [e.deal],                                         // EG-4: by fingerprint, nothing else
    obligations: 'none opened, met or moved', deal_state: 'not said' };  // EG-5
}

// ---------- knots: shown after (5.13.3) ----------
const refsOf = (a) => [a.terms, a.previous, a.prev, isRoot(a.for) ? a.for : null,
  ...(a.relies_on ?? []), ...(a.closing_pointer ?? [])].filter(Boolean);
function shownAfter(x, from, to) {
  const seen = new Set(); const stack = [from];
  while (stack.length) {
    const id = stack.pop(); const a = x.acts.get(id); if (!a) continue;
    for (const r of refsOf(a)) { if (r === to) return true; if (!seen.has(r)) { seen.add(r); stack.push(r); } }
  }
  return false;
}

// ---------- the parameters (NE-1, as KN-R3) ----------
function params(cmip, T, p) {
  const bad = (why) => ({ error: 'parameters out of form: ' + why });
  if (!p || typeof p !== 'object' || Array.isArray(p)) return bad('not a map');
  const want = cmip === NE ? 'engagement,k,named' : 'k,named';
  if (Object.keys(p).sort().join(',') !== want) return bad(`keys other than ${want}`);
  const { named, k } = p;
  if (!Array.isArray(named) || !named.length) return bad('named is not a list of positions');
  if (new Set(named).size !== named.length) return bad('a position named twice');
  for (const i of named) {
    if (!Number.isInteger(i) || i < 0 || i >= T.parties.length) return bad(`position ${i} is not in parties`);
    if (T.parties[i].role) return bad(`position ${i} names a role`);
  }
  if (!Number.isInteger(k) || k < 1 || k > named.length) return bad(`k = ${k} is not between 1 and ${named.length}`);
  if (cmip === NE && typeof p.engagement !== 'string') return bad('engagement is no fingerprint');
  return { named: named.map((i) => ({ pos: i, name: T.parties[i].signer ?? T.parties[i].agreement, isAgreement: !!T.parties[i].agreement })), k, engagement: p.engagement };
}

// ---------- NE-2: the signatures, as KN-R1, R2, R4 to R6, on `for` alone ----------
function endings(x, R, P) {
  const T = x.acts.get(R);
  const names = new Set(P.named.map((n) => n.name));
  const clock = !!T.clock;
  const fillings = new Set((x.g.fillings ?? []).map((f) => f.holder));
  const notReached = new Set();
  const usable = (a, notes) => {
    if (!atWhere(x, a.id)) { notes.push(`${a.id} is not at its stated where (5.8.2)`); return false; }
    if (clock && x.g.anchor?.[a.id] === undefined) { notes.push(`${a.id} is not anchored to the clock (5.5.5)`); return false; }
    return true;
  };
  // In whose name a signature act counts (KN-R5 on `for` alone): its signer's, or the agreement its `for` names.
  const nameOf = (a, sort, within) => {
    if (!('for' in a)) return { name: a.signer };
    if (!P.named.some((n) => n.isAgreement && n.name === a.for)) return { name: null };
    const s = signedBy(x, a.for, a, sort);
    if (s.answer === 'valid') return { name: a.for };
    if (s.answer === 'unchecked') return { unsure: a.for, note: s.reason };
    return { name: null, note: s.reason };
  };
  const list = [];
  // (a) each closing pointer naming R: one ending, its own signatures.
  for (const P2 of x.acts.values()) {
    if (P2.act !== 'Terms' || !(P2.closing_pointer ?? []).includes(R)) continue;
    const e = { id: P2.id, definite: new Map(), unsure: new Set(), notes: [] };
    if (complete(x, P2.id) !== 'valid') { e.notes.push(`${P2.id} is not complete (5.4.1)`); list.push(e); continue; }
    const own = new Set(P2.parties.map((p) => p.signer ?? p.agreement));   // only names the pointer's Terms name
    const sigs = [P2, ...[...x.acts.values()].filter((b) => b.act === 'Statement' && b.terms === P2.id && b.kind === 'assent' && !formFault(b))];
    for (const a of sigs) {
      if (!usable(a, e.notes)) continue;
      const n = nameOf(a, 'assent');
      if (n.note) e.notes.push(n.note);
      if (n.unsure && own.has(n.unsure)) e.unsure.add(n.unsure);
      if (n.name && names.has(n.name) && own.has(n.name) && !e.definite.has(n.name)) e.definite.set(n.name, a.id);
      if (fillings.has(a.signer) && !names.has(a.signer)) notReached.add(a.signer);
    }
    list.push(e);
  }
  // (b) Statements made within R of a kind that would dissolve it: one ending, read together.
  const st = { id: 'statements', definite: new Map(), unsure: new Set(), notes: [] };
  for (const a of x.acts.values()) {
    if (a.act !== 'Statement' || a.terms !== R || formFault(a)) continue;
    const k = kindCmip(a); if (!k || k === P.engagement) continue;     // an engagement would not dissolve (EG-3)
    const ends = x.g.kind_ends?.[k];
    if (ends === 'would not dissolve') continue;
    if (!usable(a, st.notes)) continue;
    if (fillings.has(a.signer) && !names.has(a.signer)) { notReached.add(a.signer); continue; }
    if (ends !== 'would dissolve') { st.unsure.add(a.signer); st.notes.push(`the K7 cMIP ${k} is lacking`); continue; }
    const n = nameOf(a, k);
    if (n.note) st.notes.push(n.note);
    if (n.unsure) st.unsure.add(n.unsure);
    if (n.name && names.has(n.name) && !st.definite.has(n.name)) st.definite.set(n.name, a.id);
  }
  if (st.definite.size || st.unsure.size || st.notes.length) list.push(st);
  for (const e of list) {
    e.met = e.definite.size >= P.k;
    e.maybe = !e.met && e.definite.size + [...e.unsure].filter((n) => !e.definite.has(n)).length >= P.k;
  }
  return { list, notReached: [...notReached].sort() };
}

// NE-5, as KN-R8 with 5.5.5's sentence: B after A where B cannot meet the condition counting only those of
// its signatures not shown after acts of A enough to meet it. With a clock, the clock orders them.
function order(x, R, P, A, B) {
  const T = x.acts.get(R);
  if (T.clock) {
    const at = (e) => Math.max(...[...e.definite.values()].map((id) => x.g.anchor[id]));  // 5.5.3, where a dissolution stands
    const a = at(A), b = at(B);
    if (a < b) return 'after'; if (b < a) return 'before';
    const co = x.g.clock_orders;   // "Two anchored at the same point are the clock's to order"
    if (co) return co[0] === A.id ? 'after' : 'before';
    return 'clock';
  }
  const remaining = [...B.definite].filter(([, sid]) => [...A.definite].filter(([, aid]) => shownAfter(x, sid, aid)).length < P.k);
  return remaining.length < P.k ? 'after' : 'not after';
}

// ---------- the stand-in: the verifier's own 5.5.3 answer for a named agreement ----------
function dissolvedAnswer(x, root) {
  const direct = x.g.dissolved?.[root];
  if (direct) return { answer: direct, reason: `given (${STANDIN})` };
  const T = x.acts.get(root);
  if (!T) return { answer: 'unchecked', reason: `the Terms of ${root} are not held` };
  const cond = condition(x, root);
  const k1 = x.g.k1?.[root];
  if (k1 === 'not met') return { answer: 'not dissolved', reason: 'an open obligation is not met (5.5.3)', condition: cond.answer };
  if (cond.answer === 'unchecked') return { answer: 'unchecked', reason: `its ending condition is unchecked: ${cond.reason}` };
  if (cond.answer === 'not valid') return { answer: 'not dissolved', qualifier: 'as shown', reason: 'its ending condition answers not valid (5.5.3)' };
  if (cond.answer !== 'valid') return { answer: 'not shown', reason: `its ending condition is not shown as met (${cond.answer}) (5.5.3, "never a yes")` };
  if (k1 === 'met') return { answer: 'dissolved', qualifier: 'as shown', reason: 'its ending condition answers valid and no open obligation is not met (5.5.3)' };
  if (k1 === 'no part') return { answer: 'not shown', reason: 'the body gives no part about obligations (5.5.3)' };
  return { answer: 'unchecked', reason: 'the body\'s K1 answer is lacking (5.5.3)' };
}

// ---------- the condition: NE-1 to NE-6 (and KN, restated, for a deal) ----------
function condition(x, R) {
  const trace = new Set();
  const T = x.acts.get(R);
  if (!T) return { answer: 'unchecked', reason: `the Terms of ${R} are not held`, trace: [] };
  const cmip = T.condition?.cmip;
  const isNE = cmip === NE;
  const rn = (n) => (isNE ? `NE-${n}` : { 1: 'KN-R3', 2: 'KN-R9', 4: 'KN-R7', 5: 'KN-R8' }[n]);
  const out = (o) => ({ checked_under: cmip, ...o, trace: [...trace] });
  if (cmip !== NE && cmip !== KN) return { answer: 'unchecked', checked_under: cmip ?? 'none', reason: 'the verifier lacks this condition\'s cMIP (5.5.2(g))', trace: [] };
  trace.add(rn(1));
  const P = params(cmip, T, T.condition.params);
  if (P.error) return out({ answer: 'not valid', rule: rn(1), reason: P.error });
  trace.add(rn(2));
  const { list, notReached } = endings(x, R, P);
  const fnr = notReached.length ? { fillings_not_reached: notReached } : {};
  if (notReached.length && isNE) trace.add('NE-6');
  const met = list.filter((e) => e.met);
  const names = (e) => [...e.definite.keys()].sort();
  // NE-3, the engagements held that count.
  const engaged = () => {
    trace.add('NE-3');
    const res = [];
    for (const a of x.acts.values()) {
      if (a.act !== 'Statement' || a.terms !== R || kindCmip(a) !== P.engagement) continue;
      const e = engagement(x, a.id);
      if (e.answer === 'unchecked') { res.push({ id: a.id, answer: 'unchecked', reason: `whether ${a.id} counts is unchecked: ${e.reason}` }); continue; }
      if (e.answer !== 'valid') { if (e.shown_as) trace.add('NE-6'); continue; }   // counts for nothing: ignored
      const d = dissolvedAnswer(x, e.deal);
      if (d.answer === 'dissolved') continue;
      if (d.answer === 'not dissolved') res.push({ id: a.id, answer: 'not valid', reason: 'an engagement is open', deal: e.deal });
      else if (d.answer === 'not shown') res.push({ id: a.id, answer: 'not valid', reason: 'not shown as dissolved', deal: e.deal });
      else res.push({ id: a.id, answer: 'unchecked', reason: `the dissolution of ${e.deal}: ${d.reason}` });
    }
    return res;
  };
  if (!met.length) {
    if (isNE) {
      const open = engaged().filter((r) => r.answer === 'not valid');
      if (open.length) return out({ answer: 'no answer', rule: 'NE-2, NE-3', reason: 'NE-2 not met and NE-3 not valid: the text gives no order between them (report, friction)' });
    }
    if (list.some((e) => e.maybe)) return out({ answer: 'unchecked', rule: rn(2), reason: list.flatMap((e) => e.notes).join('; '), ...fnr });
    return out({ answer: 'not shown', qualifier: 'as shown', rule: rn(2), reason: list.flatMap((e) => e.notes).join('; ') || 'signatures lacking', ...fnr });
  }
  let first = met[0];
  if (met.length > 1) {
    trace.add(rn(5));
    const firsts = met.filter((A) => met.every((B) => B === A || order(x, R, P, A, B) === 'after'));
    if (firsts.length !== 1) {
      if (met.some((A) => met.some((B) => A !== B && order(x, R, P, A, B) === 'clock')))
        return out({ answer: 'unchecked', rule: rn(5), reason: 'anchored at one point and the clock does not order them: that clock\'s layer\'s to answer (5.5.5)' });
      return out({ answer: 'fork', qualifier: 'as shown', rule: rn(5), ending: met.map((e) => e.id).sort(), reason: 'two attempts ordered both ways by their signers\' own lines (5.5.5)' });
    }
    first = firsts[0];
  }
  if (isNE) {
    const res = engaged();
    const nv = res.find((r) => r.answer === 'not valid');
    if (nv) return out({ answer: 'not valid', qualifier: 'as shown', rule: 'NE-3', ground: nv.id, reason: nv.reason, ...fnr });
    const un = res.find((r) => r.answer === 'unchecked');
    if (un) return out({ answer: 'unchecked', rule: 'NE-3', ground: un.id, reason: un.reason });
    trace.add('NE-4');
    return out({ answer: 'valid', qualifier: 'as shown', rule: met.length > 1 ? 'NE-5' : 'NE-4', ending: first.id, names: names(first), reason: 'no open engagement is held: an answer of absence (5.5.3)', ...fnr });
  }
  trace.add(rn(4));
  return out({ answer: 'valid', qualifier: 'as shown', rule: met.length > 1 ? rn(5) : rn(4), ending: first.id, names: names(first) });
}

// ---------- run ----------
function ask(c) {
  const x = ctxOf(c);
  if (c.ask.engagement) return engagement(x, c.ask.engagement);
  if (c.ask.kind_output) return kindOutput(x, c.ask.kind_output);
  if (c.ask.ended) return condition(x, c.ask.ended);
  if (c.ask.dissolved) { const d = dissolvedAnswer(x, c.ask.dissolved); return { ...d, checked_under: STANDIN, rule: 'dissolved-answer', trace: [] }; }
  throw new Error(`${c.id}: no question`);
}
const KEYS = ['answer', 'checked_under', 'qualifier', 'rule', 'ground', 'ending', 'names', 'shown_as', 'fillings_not_reached',
  'states', 'is_contest', 'would_dissolve', 'gives_power', 'readers_read', 'obligations', 'deal_state'];
function compare(got, exp) {
  const d = [];
  for (const k of KEYS) if (k in exp) {
    const a = JSON.stringify(got[k] ?? null), b = JSON.stringify(exp[k]);
    if (a !== b) d.push(`${k}: got ${a}, expected ${b}`);
  }
  return d;
}
function runFile(name, { quiet = false } = {}) {
  const v = JSON.parse(readFileSync(join(VDIR, name), 'utf8'));
  let ok = 0; const words = {}; const rules = {}; const bad = [];
  if (!quiet) console.log(`\n${v.cmip}: ${v.cases.length} cases (${name})`);
  for (const c of v.cases) {
    const got = ask(c);
    const diffs = compare(got, c.expect);
    const tagged = (c.rules ?? []).filter((t) => !got.trace.includes(t) && got.rule !== t);
    if (tagged.length) diffs.push(`rules tagged but not applied: ${tagged.join(', ')}`);
    words[got.answer] = (words[got.answer] ?? 0) + 1;
    for (const t of c.rules ?? []) rules[t] = (rules[t] ?? 0) + 1;
    if (!quiet) console.log(`${diffs.length ? 'MISMATCH' : 'match   '} ${c.id}: ${got.answer}${got.qualifier ? ', ' + got.qualifier : ''}, under ${got.checked_under}, ${got.rule}${diffs.length ? '\n    ' + diffs.join('\n    ') : ''}`);
    diffs.length ? bad.push(c.id) : ok++;
  }
  if (!quiet) {
    console.log(`${ok} of ${v.cases.length} match`);
    console.log('words given: ' + Object.entries(words).sort().map(([w, n]) => `${w} ${n}`).join(', '));
    console.log('rules named by cases: ' + Object.entries(rules).sort().map(([w, n]) => `${w} ${n}`).join(', '));
  }
  return { v, ok, bad, total: v.cases.length };
}

// A planted wrong expectation must be caught: each file's first case with its answer flipped.
function planted(v) {
  const c = JSON.parse(JSON.stringify(v.cases.find((y) => y.expect.answer === 'not valid') ?? v.cases[0]));
  c.expect.answer = c.expect.answer === 'valid' ? 'not valid' : 'valid';
  return compare(ask(c), c.expect).length > 0 ? `caught (${c.id}, planted "${c.expect.answer}")` : `NOT CAUGHT (${c.id})`;
}

// What the vectors do not exercise: a signer's forked line (5.7.2) or a counter signature (5.4.5), KN-R6 (c), (d).
function notExercised(v) {
  let forks = 0, counters = 0;
  for (const c of v.cases) {
    const seen = new Set(); let f = false;
    for (const a of c.acts) {
      const agr = a.act === 'Terms' ? a.id : a.terms;
      const key = `${a.signer}|${agr}|${a.previous}`;
      if (seen.has(key)) f = true; seen.add(key);
      if (a.kind === 'counter_signature') counters++;
    }
    if (f) forks++;
  }
  return `cases with a forked line ${forks}, counter signatures ${counters}`;
}

const files = ['engagement.json', 'ending-not-while-engaged.json'];
let all = 0, okAll = 0; const plants = [];
for (const f of files) {
  const r = runFile(f);
  all += r.total; okAll += r.ok;
  plants.push(planted(r.v));
  console.log(`not exercised: ${notExercised(r.v)}`);
}
console.log(`\nplanted wrong expectations: ${plants.join('; ')}`);
console.log(`\nBV checker: ${okAll} of ${all} cases match; planted ${plants.filter((p) => p.startsWith('caught')).length} of ${plants.length} caught. Text against vectors only; not a verifier of the core.`);
process.exit(okAll === all && plants.every((p) => p.startsWith('caught')) ? 0 : 1);
