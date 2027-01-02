// The settlement kind, draft 1 (Agreements, task 23, a Statement kind that ties one receipt to an agreement and says nothing else):
// the vectors' checker. It checks that the text (reports/dublaw/wave-1/S1/settlement-kind-draft-1.md) and its vectors
// (reports/dublaw/wave-1/S1/vectors/settlement-kind.json) agree.
// It is NOT a verifier of the core: it applies the text's rules SK-1 to SK-7 as code, with the MIR's rules 5.1.4, 5.3.1, 5.4.3,
// 5.4.4, 5.5.1, 5.6.1, 5.6.2, 5.7.7, 5.8.3, 5.8.4, 5.9.2, 5.9.3, 5.9.5, 5.10.1 and 5.12.2, Development's rule 8, the frame's §4
// and §5 and the Statement's format (Agreements, §3) beneath, as shortcuts over JSON, never over bytes. Every answer of another
// socket (a power's, the anchoring task's, the keepers', the ending condition's, Money's rail Module) is an input given by hand in
// the vectors' env (stand-ins.md); the checker computes none of them. A count it prints says that text and vectors agree, nothing
// more (docs/dubs/common.md: a count is not a check; used is not checked).
// Built on the MIR (MOR main dcde58a7, docs/mir/next/MIR.md, sha256 f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d),
// a draft, not a frozen core; task 18's row as at MOR 21b5e29a.
// This version of agreements is not to be used bare. Big warning needs to be placed on it. (Nobody, allegedly)
// Shape: the buyer's contest's checker (tools/dublaw/wave-1/contests/check.mjs, on its branch); two wrong expectations are planted
// at the end and must be caught, as there.
// Usage, from the repository root: node tools/dublaw/wave-1/settlement-kind/check.mjs [vector file]; exit 0 only where all pass.
// No dependency. Author: Nobody, allegedly. This script: MIT or Apache 2.0, at your choice (README.md, tools); the text: CC BY 4.0.
import { readFileSync } from 'node:fs';

const FILES = process.argv.slice(2).length ? process.argv.slice(2) : ['reports/dublaw/wave-1/S1/vectors/settlement-kind.json'];
const TEXT = 'the settlement kind, draft 1';

const ans = (answer, rule, qualifiers = [], ground = '', extra = {}) => ({ answer, rule, qualifiers, ground, ...extra });
const isId = (x) => typeof x === 'string' && x.length > 0; // an act id, as a test name (stand-ins.md, "The test identities")
const kindCmip = (k) => (k && typeof k === 'object' && !Array.isArray(k) && isId(k.cmip)) ? k.cmip : null; // a socket kind
const kindWord = (k) => (typeof k === 'string' ? k : null); // assent, contest, resolve
const prevOf = (a) => (Array.isArray(a.previous) && a.previous.length ? a.previous[0] : null);
const held = (ctx, cmip) => (ctx.env.cmips_held || []).includes(cmip);
const recordOf = (T) => (T && isId(T.anchoring) ? T.anchoring : null);
const point = (ctx, id) => (ctx.env.anchor && ctx.env.anchor[id] != null ? ctx.env.anchor[id] : null);
const qualOf = (T) => (recordOf(T) ? ['as anchored'] : ['as shown']); // for an answer of absence or one resting on the record
const heldActs = (ctx, test) => Object.values(ctx.acts).filter(test).sort((a, b) => (a.id < b.id ? -1 : 1));
const knownParty = (T, who) => (T.parties || []).some((p) => p.signer === who || p.agreement === who); // 5.3.2

// ---- knots (5.8.1, 5.8.3): B is shown after A where fields of held acts lead from B back to A ----
const KNOT_FIELDS = ['terms', 'previous', 'relies_on', 'settlement', 'resolves', 'continues', 'for', 'closing_pointer', 'bake', 'bake_at', 'answers', 'serves', 'closes', 'disowns'];
function named(act) {
  const out = [];
  for (const f of KNOT_FIELDS) { const v = act[f]; if (Array.isArray(v)) out.push(...v.filter(isId)); else if (isId(v)) out.push(v); }
  if (act.body && isId(act.body.text)) out.push(act.body.text);
  return out;
}
function shownAfter(b, a, acts) {
  const seen = new Set(); const stack = [b];
  while (stack.length) {
    const x = stack.pop(); if (seen.has(x)) continue; seen.add(x);
    const act = acts[x]; if (!act) continue;
    for (const n of named(act)) { if (n === a) return true; stack.push(n); }
  }
  return false;
}
// after the dissolution (5.4.3, "every act shown after it is after the dissolution"): with a record, anchored after the act at
// which the dissolution stands (5.4.5); without one, shown after every act that met the ending condition, by knots (5.8.4)
function afterEnding(C, T, ctx) {
  const d = ctx.env.dissolved; if (!d || !d.by || !d.by.length) return null;
  if (recordOf(T)) {
    const c = point(ctx, C.id); const x = point(ctx, d.at || d.by[d.by.length - 1]);
    if (c == null || x == null) return null;
    return c > x ? 'record' : null;
  }
  return d.by.every((e) => shownAfter(C.id, e, ctx.acts)) ? 'knots' : null;
}

// ---- the completion, by 5.3.1's default: the Terms act for its signer, one assent Statement for each other signer party;
// a party named as an agreement is not counted; with a record, an assent counts only once anchored (5.9.5) ----
function notComplete(T, ctx) {
  const lacking = [];
  for (const p of T.parties || []) {
    if (!p.signer || p.signer === T.signer) continue;
    const has = Object.values(ctx.acts).some((a) => a.type === 'Statement' && kindWord(a.kind) === 'assent' && a.terms === T.id && a.signer === p.signer && a.for == null && (!recordOf(T) || point(ctx, a.id) != null));
    if (!has) lacking.push(p.signer);
  }
  if (!lacking.length) return null;
  return ans('not shown', '5.3.1', qualOf(T), `the Terms ${T.id} are not shown complete (5.3.1, by default): no assent of ${lacking.join(', ')} is held${recordOf(T) ? ' and anchored' : ''}; every question under them is not shown with this reason`);
}

// ---- 5.7.7: the receipt was paid to a payee pointer its own signer's rotation disowned, and this Statement, another party's act,
// rests on it (5.7.6: `settlement` is a field an act rests on): disputed, naming both ----
function disputedPointer(C, ctx) {
  const R = ctx.acts[C.settlement];
  if (!R || R.type !== 'Receipt' || typeof R.paid !== 'string') return null;
  const ptr = R.paid.split('/')[0]; const P = ctx.acts[ptr];
  if (!P || P.type !== 'Payee pointer' || P.signer === C.signer) return null;
  const rot = heldActs(ctx, (a) => a.type === 'Rotation' && (a.disowns || []).includes(ptr))[0];
  if (!rot) return null;
  return ans('disputed', '5.7.7', ['as shown'], `${R.id} was paid to ${ptr}, a payee pointer of ${P.signer}'s that ${P.signer}'s rotation ${rot.id} disowned (Identity, rule 17), and ${C.signer}'s ${C.id} rests on it: disputed, naming both, ${P.signer} who disowned, with ${rot.id}, and ${C.signer} who relied, with ${C.id}, and neither as the one at fault; everything that rests on ${C.id} is disputed with it; Identity's answer on ${ptr}, not valid, stands beside; the kind settles nothing of it`);
}

// ---- beneath: the frame's and the Agreements part's answers, before the kind is asked (the text, part 7, Beneath) ----
// `counting` marks a check that applies to the counting question only (counts), not to the kind's reading of the act's form
// (ties): INFERRED, the text's part 7, as the buyer's contest reads 5.9.5.
function beneath(C, ctx) {
  const { acts, env, isIdentity } = ctx;
  if ('settlement' in C && !isId(C.settlement)) return ans('not an Agreements act', 'Agreements, §3', [], 'its `settlement` holds a value of another kind than one hash (the Statement\'s format, `? 9 => hash`): bytes outside the format; the kind is never reached');
  if ('role' in C && kindWord(C.kind) !== 'assent') return ans('not an Agreements act', 'Agreements, §3', [], 'it carries `role`, which only an assent carries ("`role` off an assent"): it never reaches the rules and gets no answer');
  if (C.for != null) {
    if (isIdentity(C.for)) return ans('not valid', 'the frame, §4', [], 'its `for` names an identity\'s genesis, held through its chain, "not one that begins an agreement": the act is not valid; a person\'s acts are signed by that person\'s own keys');
    const X = acts[C.for];
    if (X && X.type !== 'Terms') return ans('not valid', 'the frame, §4', [], 'its `for` names a held act that begins no agreement');
    if (!X) return ans('unchecked', '5.12.2', [], `the Terms its \`for\` names, ${C.for}, are not held`);
  }
  const p = prevOf(C);
  if (p && acts[p]) {
    const P = acts[p];
    const sameAgreement = (P.type === 'Statement' && P.terms === C.terms) || (P.type === 'Terms' && P.id === C.terms);
    if (P.signer !== C.signer || !sameAgreement) return ans('invalid', '5.6.1', [], `its \`previous\` names ${p}, a held act that is not its signer's, or not within the same agreement`);
  }
  for (const X of Object.values(acts)) {
    if (X.id === C.id || X.signer !== C.signer || X.type !== 'Statement' || X.terms !== C.terms) continue;
    if (prevOf(X) === p) return ans('fork', '5.6.2', [], `a fork of ${C.signer}'s line within ${C.terms}: ${C.id} and ${X.id} name the same previous; neither counts, and nothing chooses between them (5.7.2)`);
  }
  const T = acts[C.terms];
  if (!T) return ans('unchecked', '5.1.4', [], `the Terms its \`terms\` names, ${C.terms}, are not held: its route to a text runs through an act the verifier does not hold`);
  if (T.type !== 'Terms') return ans('not valid', '5.1.4', [], `its \`terms\` names ${T.id}, a held act that is no Terms act: it reaches no text (the frame, §4)`);
  const cmip = kindCmip(C.kind);
  if (cmip) {
    if (!(env.kinds_held || []).includes(cmip)) return ans('unchecked', 'Agreements, §5', [], `the kind's cMIP ${cmip} is not implemented: unchecked for every question it answers (the frame, §5)`);
    const spec = env.spec && env.spec[cmip];
    if (spec && !(spec.tasks || []).includes(23)) return ans('invalid', 'Development, rule 8', [], `the kind's cMIP ${cmip} is held and its specification act declares no task 23 (field 2: ${JSON.stringify(spec.tasks || [])}): the act that names it in a kind's socket is invalid, naming the cMIP and the task`);
  }
  const nc = notComplete(T, ctx); if (nc) return nc;
  const dp = disputedPointer(C, ctx); if (dp) return dp;
  if (recordOf(T)) {
    if (point(ctx, T.id) == null) return { ...ans('not shown', '5.9.5', ['as anchored'], `the Terms ${T.id} name a record and are not yet anchored to it: unanchored, nothing counts under them ("not yet anchored")`), counting: true };
    if (point(ctx, C.id) == null) return { ...ans('not shown', '5.9.5', ['as anchored'], `${C.id} is not yet anchored to the record the Terms name: it does not count under them ("not yet anchored")`), counting: true };
  }
  return null;
}

// ---- the keepers (5.9.2, 5.9.3), read for the Statement asked about alone, under Terms that name keepers and no record;
// the keepers' socket is empty in every case: the default, every keeper named ----
function atKeepers(C, T, ctx) {
  if (!Array.isArray(T.keeper) || !T.keeper.length || recordOf(T)) return null;
  const holding = (ctx.env.keepers_holding && ctx.env.keepers_holding[C.id]) || T.keeper;
  const lacking = T.keeper.filter((k) => !holding.includes(k));
  if (holding.length === 0) return { word: 'none', lacking };
  if (lacking.length) return { word: 'some', lacking, holding };
  return { word: 'all', holding };
}

// ---- the kind's own check: SK-1, SK-2, SK-3, in that order; the first fault found is the answer ----
function ties(C, T, ctx) {
  const { acts, env } = ctx;
  if ('content' in C) return ans('not valid', 'SK-1', [], `it carries \`content\` (${JSON.stringify(C.content)}) where the kind takes none: content where the kind takes none; the format admits the field, so the word is the kind's and not the core's`);
  if (C.kind.params !== null && C.kind.params !== undefined) return ans('not valid', 'SK-1', [], `its kind's socket carries parameters (${JSON.stringify(C.kind.params)}) where the kind takes none: parameters where the kind takes none (the frame, §6)`);
  if (!('settlement' in C)) return ans('not valid', 'SK-2', [], 'it carries no `settlement`: nothing is tied');
  const R = acts[C.settlement];
  if (!R) return ans('unchecked', '5.10.1', [], `\`settlement\` names ${C.settlement}, which is not held: every answer that rests on it is unchecked`);
  if (R.type !== 'Receipt') return ans('not valid', '5.10.1', [], `\`settlement\` names ${R.id}, a held act that is no receipt (${R.type}): not valid, the core's rule, to which the kind adds nothing`);
  const who = C.for != null ? `${C.signer}, for ${C.for}` : C.signer;
  const notes = [];
  if (!knownParty(T, C.for != null ? C.for : C.signer)) notes.push(`${C.for != null ? C.for : C.signer} is no known party of ${T.id} (5.3.2): the kind asks no standing (SK-5)`);
  const other = (C.relies_on || []).filter((x) => acts[x] && acts[x].type === 'Receipt' && x !== C.settlement);
  if (other.length) notes.push(`${other.join(', ')}, named in relies_on, ${other.length > 1 ? 'are' : 'is'} ${C.signer}'s reliance (5.8.2) and no part of the tie: the tie is ${R.id}'s alone (SK-2)`);
  const w = env.money && env.money[R.id] && env.money[R.id].proof;
  if (w && w !== 'valid') notes.push(`Money's word on ${R.id}'s proof, the rail Module's: ${w}; the receipt ${w === 'invalid' ? 'counts for nothing under Money (rule 9)' : 'is unchecked under Money (rule 9)'}; the tie stands as a knot, and what it meets is the body's, from Money's answers (SK-3)`);
  const after = afterEnding(C, T, ctx);
  if (after) notes.push(`the agreement is dissolved at ${ctx.env.dissolved.at} (5.4.3): ${C.id}, ${after === 'record' ? 'anchored after it' : 'shown after it by knots'}, counts for nothing new (5.4.4); the tie is answered of the act as held`);
  const k = atKeepers(C, T, ctx);
  if (k && k.word === 'none') notes.push('a copy held from elsewhere than the keepers: evidence a reader may show, counting for nothing under the Terms (5.9.2)');
  if (k && k.word === 'some') notes.push(`at ${k.holding.join(', ')} and not at ${k.lacking.join(', ')}: not valid at the keepers (5.9.3); the tie is answered of the act as held`);
  return ans('valid', 'SK-1', [], `SK-1 to SK-3 pass: ${C.id} ties the receipt ${R.id} to the agreement ${T.id} by ${who}'s signature, and states nothing more; whether the payment is good, and what it meets, are Money's and the body's answers, beside`, notes.length ? { note: notes.join('; ') } : {});
}

// ---- in whose name, and where, it counts (SK-4, SK-5): the core's rules, named; the kind adds nothing ----
function counts(C, T, ctx) {
  const { acts, env } = ctx;
  let a;
  if (C.for != null) {
    const X = acts[C.for];
    const nc = notComplete(X, ctx); if (nc) return ans('not shown', '5.12.2', ['as shown'], `the Terms its \`for\` names, ${X.id}, are not shown complete (5.3.1, by default): ${nc.ground}`);
    const sort = kindCmip(C.kind);
    const powers = (X.powers || []).filter((e) => e.sort === sort);
    if (powers.length) {
      let unchecked = false; const namedCmips = [];
      for (const e of powers) {
        namedCmips.push(e.cmip);
        if (!held(ctx, e.cmip)) { unchecked = true; continue; }
        const w = env.power && env.power[e.cmip] && env.power[e.cmip][C.id];
        if (w === 'valid') { a = ans('valid', '5.5.1', [], `made for ${X.id}: the power of the kind's sort answers valid, naming its cMIP ${e.cmip} (5.5.1(b), 5.12.2; who may act under a power is that cMIP's answer, task 20): it counts in ${X.id}'s name, and never in ${C.signer}'s own (5.5.2)`); break; }
        if (w == null || w === 'unchecked') unchecked = true;
      }
      if (!a && unchecked) return ans('unchecked', '5.12.2', [], `made for ${X.id}: the power's cMIP (${namedCmips.join(', ')}) is not implemented, or gives no answer: unchecked, naming it`);
      if (!a) return ans('not valid', '5.5.1', [], `made for ${X.id}: no power of the kind's sort answers valid; ${namedCmips.join(', ')} answers not valid (5.5.1(b), 5.12.2): not valid, with the reason`);
    } else {
      const signers = (X.parties || []).filter((p) => p.signer).map((p) => p.signer);
      const same = (s) => JSON.stringify([s.terms, s.kind, s.content ?? null, s.settlement ?? null, s.resolves ?? null, s.continues ?? null, s.role ?? null, s.for]);
      const lacking = signers.filter((s) => !Object.values(acts).some((x) => x.type === 'Statement' && x.signer === s && x.terms === C.terms && same(x) === same(C)));
      if (lacking.length) return ans('not shown', '5.12.2', ['as shown'], `made for ${X.id}, whose Terms give no power of the kind's sort: ${X.id} signs by every one of its signers, one Statement each with the same bytes at fields 1, 2, 3, 9, 10, 11 and 12 and the same \`for\`; lacking: ${lacking.join(', ')}: ${X.id} is not shown as having signed`);
      a = ans('shown', '5.12.2', [], `made for ${X.id}, whose Terms give no power of the kind's sort: one signing by every one of its signers (${signers.join(', ')}) is held, the same bytes at fields 1, 2, 3, 9, 10, 11 and 12 and the same \`for\`: it counts in ${X.id}'s name`);
    }
  } else {
    const kp = knownParty(T, C.signer);
    a = ans('shown', kp ? '5.5.1' : 'SK-5', [], `carrying no \`for\`, it counts in ${C.signer}'s name, as what it is (5.5.1(a)); ${C.signer} is ${kp ? 'a known party' : 'no known party'} of ${T.id} (5.3.2)${kp ? '' : ': the kind asks no standing (SK-5), and what the body reads of it is the body\'s (part 8a)'}`);
  }
  const after = afterEnding(C, T, ctx);
  if (after) return ans('shown', '5.4.4', after === 'record' ? ['as anchored'] : ['as shown'], `${a.ground}; the agreement is dissolved at ${env.dissolved.at} (5.4.3), and ${C.id} is ${after === 'record' ? 'anchored after it (5.4.5)' : 'shown after it by knots (5.8.4)'}: it counts for nothing new (5.4.4; this kind is no contest, SK-6)`);
  const k = atKeepers(C, T, ctx);
  if (k && k.word === 'none') return ans('not shown', '5.9.3', ['as shown'], `${a.ground}; the Terms name keepers (${T.keeper.join(', ')}) and no record, and ${C.id} is at none of them: not shown at the keepers; the copy held is evidence a reader may show (5.9.2)`);
  if (k && k.word === 'some') return ans('not valid', '5.9.3', ['as shown'], `${a.ground}; the Terms name keepers and no record, and ${C.id} is at ${k.holding.join(', ')} and not at ${k.lacking.join(', ')}, every keeper named being required (the socket empty): not valid at the keepers, naming ${k.lacking.join(', ')}`);
  if (k && k.word === 'all') return { ...a, qualifiers: ['as shown'], ground: `${a.ground}; rests on ${k.holding.length} keepers: ${k.holding.join(', ')} (5.9.3)` };
  if (recordOf(T)) return { ...a, qualifiers: ['as anchored'], ground: `${a.ground}; anchored to ${recordOf(T)} at ${point(ctx, C.id)}, the Terms at ${point(ctx, T.id)} (5.9.5)` };
  return a;
}

const DECLARES = { dissolves: 'no', contest: 'no' };
const READERS = [
  "the body's cMIP (task 18), which reads the receipt through the Statement, by Money's answers (5.10.1; task 18's row)",
  'a refund kind, a release kind, a decision kind or an ending condition, where its own text says so, each as a knot to the receipt and no more',
  'never the anchoring task (task 11): the carrier of an anchoring is the anchoring cMIP\'s own kind (5.9.5; Agreements, §6)',
];

// ---- one question ----
function answer(q, ctx) {
  const C = ctx.acts[q.act];
  if (q.question === 'declares') return ans('shown', 'SK-6', [], 'the kind declares, under task 23: a Statement of this kind would not dissolve the agreement it is made within (no attempt under 5.4.2(a)), and it is not a contest (5.13.1): a constant of the text, not a computation', { declares: DECLARES });
  if (q.question === 'readers') return ans('shown', 'SK-7', [], 'which cMIPs read it (task 23\'s "how cMIPs may read it"): a constant of the text; whose Statement a body reads is the body\'s cMIP\'s (part 8a)', { readers: READERS });
  const b = beneath(C, ctx);
  if (b && (!b.counting || q.question === 'counts')) { const { counting, ...rest } = b; return rest; }
  const T = ctx.acts[C.terms];
  if (q.question === 'ties') return ties(C, T, ctx);
  if (q.question === 'counts') return counts(C, T, ctx);
  throw new Error(`unknown question ${q.question}`);
}

const same = (x, y) => JSON.stringify([...(x || [])].sort()) === JSON.stringify([...(y || [])].sort());
function compare(got, q) {
  return got.answer === q.answer && got.rule === q.rule && same(got.qualifiers, q.qualifiers)
    && (q.note ? got.note === q.note : !got.note)
    && (q.declares ? JSON.stringify(got.declares) === JSON.stringify(q.declares) : !got.declares)
    && (q.readers ? same(got.readers, q.readers) : !got.readers);
}

// ---- one case ----
function run(V, cas) {
  const acts = {};
  for (const a of cas.acts) acts[a.id] = a;
  const env = { ...V.env_defaults, ...(cas.env || {}) };
  const ids = new Set(V.identifiers || []);
  const ctx = { acts, env, isIdentity: (x) => typeof x === 'string' && ids.has(x) };
  return cas.expect.map((q) => { const got = answer(q, ctx); return { q, got, ok: compare(got, q) }; });
}

const print = (cas, r) => {
  const qual = r.got.qualifiers.length ? ` (${r.got.qualifiers.join(', ')})` : '';
  console.log(`${r.ok ? 'MATCH' : 'DIFFER'}  ${cas.id} [${r.q.question} ${r.q.act || ''}]: ${r.got.answer}${qual}, ${r.got.rule}: ${r.got.ground}${r.got.note ? ' / ' + r.got.note : ''}`);
  if (!r.ok) console.log(`        expected: ${r.q.answer} (${(r.q.qualifiers || []).join(', ')}), ${r.q.rule}${r.q.note ? ' / ' + r.q.note : ''}`);
};

let total = 0; let matched = 0; const allWords = new Set(); const lines = []; let V0 = null;
for (const f of FILES) {
  const V = JSON.parse(readFileSync(f, 'utf8'));
  V0 = V0 || V;
  let n = 0; let m = 0; let nq = 0; let mq = 0; const words = new Set(); const rules = new Set();
  console.log(`\n# ${V.title} (${f}), ${TEXT}`);
  for (const cas of V.cases) {
    const res = run(V, cas);
    n += 1; if (res.every((r) => r.ok)) m += 1; nq += res.length; mq += res.filter((r) => r.ok).length;
    for (const r of res) { words.add(r.got.answer); rules.add(r.got.rule); print(cas, r); }
  }
  total += n; matched += m; words.forEach((w) => allWords.add(w));
  lines.push(`${V.text}: ${n} cases, ${m} match (${nq} questions, ${mq} match); words given: ${[...words].sort().join(', ')}; rules named: ${[...rules].sort().join(', ')}`);
}

// ---- two planted wrong expectations: each must print CAUGHT (nothing on disk is changed) ----
let planted = 0; let caught = 0;
const plant = (V, id, change, label) => {
  if (!V) return;
  const c = JSON.parse(JSON.stringify(V.cases.find((x) => x.id === id)));
  c.id = `${id} (planted: ${label})`; c.expect = [change(c.expect.find((e) => e.question === 'counts') || c.expect[0])];
  const r = run(V, c)[0]; planted += 1; if (!r.ok) caught += 1;
  console.log(`${r.ok ? 'NOT CAUGHT' : 'CAUGHT'}  ${c.id} [${c.expect[0].question} ${c.expect[0].act}]: expected ${c.expect[0].answer}, ${c.expect[0].rule} (${c.expect[0].qualifiers.join(', ')}), got ${r.got.answer}, ${r.got.rule} (${r.got.qualifiers.join(', ')})`);
};
console.log('\n# Planted wrong expectations');
plant(V0, 's-stranger', (q) => ({ ...q, rule: '5.13.1' }), 'the stranger\'s counting named 5.13.1, a contest\'s standing rule, which this kind has none of');
plant(V0, 's-record-statement-not-anchored', (q) => ({ ...q, answer: 'shown' }), 'an unanchored Statement expected to count, shown, as anchored');

console.log('\n# Summary (a count of cases: text against vectors, not a check of the core)');
for (const l of lines) console.log(l);
console.log(`ALL: ${total} cases, ${matched} match; answer words given: ${[...allWords].sort().join(', ')}; planted wrong expectations: ${planted}, caught: ${caught}`);
process.exit(matched === total && caught === planted ? 0 : 1);
