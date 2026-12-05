// A judge, draft 2 (task K3, an entry of `powers` whose sort is a decision's K7 kind): the vectors' checker.
// It checks that reports/dublaw/wave-5/J2/judge-draft-2.md and its vectors agree.
// It is NOT a verifier of the core: it applies that text's rules (J-0 to J-13) as code, with draft 26's
// 4.1, 5.1.2, 5.5.3, 5.6.4, 5.7.2, 5.8.2, 5.8.5, 5.8.6, 5.10.7, 5.13.3 and 5.14.1 beneath as shortcuts, and
// reads the two contest kinds' matter (BC-3, BC-5) and the obligation part (BC-9) as stand-ins, not as their
// checker does. It reads JSON, never bytes. Built on Agreements draft 26 at bbcdb0a0 and Money draft 15 (third
// pass, 31cdcbf0), drafts, not a frozen core. Agreements is not to be used bare.
// Usage, from the repository root: node tools/dublaw/wave-5/judge/check.mjs [path to judge.json]
// It also plants one wrong expectation in memory and shows that it is caught. No dependency.
// Author: Nobody, allegedly. CC BY 4.0 for the texts; this script under MIT or Apache 2.0 (README.md).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const file = process.argv[2] || resolve(here, '../../../../reports/dublaw/wave-5/J2/vectors/judge.json');
const V = JSON.parse(readFileSync(file, 'utf8'));
const THIS = V.cmip;
const ans = (answer, rule, qualifiers = [], ground) => ({ answer, rule, qualifiers, ground });

const isFp = (x) => typeof x === 'string' && x.length > 0; // a fingerprint, as a test name
const isIdentifier = (x) => typeof x === 'string' && x.endsWith('.test'); // a signer's identifier, as a test name (the vectors' stand-in)
const entryOf = (T, kind) => (T.powers || []).find((e) => e.sort === kind && e.cmip === THIS);
const outOfForm = (prm) => !Array.isArray(prm.chain) || prm.chain.length === 0
  || prm.chain.some((l) => !l.judge || !(l.within > 0)) || !Array.isArray(prm.outcomes) || prm.outcomes.length === 0;
const authorsOf = (T) => [...new Set([T.parties.findIndex((p) => p.signer === T.signer), ...(T.authors || [])])];
// Money draft 15's amount, as stand-ins/money-amount.md writes it: { unit, value }
const amountForm = (a) => a && typeof a === 'object' && !Array.isArray(a) && Object.keys(a).sort().join() === 'unit,value'
  && isFp(a.unit) && Number.isInteger(a.value) && a.value >= 0;
const notAtWhere = (env, T, id) => Array.isArray(T.keeper) && T.keeper.length > 0 && (env.not_at_where || []).includes(id);

// §4.3, 5.14.1: is this act a contest? `contest`, or a K7 kind whose cMIP declares it one (the two contest kinds).
// 'yes' | 'no' | 'unchecked' (the kind's cMIP not held: whether it is a contest is not read).
function isContest(C, env) {
  if (C.type !== 'Statement') return 'no';
  if (C.kind === 'contest') return 'yes';
  if ((env.contest_kinds || []).includes(C.kind)) return (env.kinds_held || []).includes(C.kind) ? 'yes' : 'unchecked';
  if (['assent', 'counter_signature', 'resolve'].includes(C.kind)) return 'no';
  return (env.kinds_held || []).includes(C.kind) ? 'no' : 'unchecked';
}
const isBuyers = (C) => C.kind === 'kind:test-buyers-contest';

// 5.14.1: does the contest count as an act of the agreement? "its signer or the agreement its `for` names".
function standing(C, T, env) {
  const who = C.for || C.signer;
  if (T.parties.some((p) => p.signer === who || p.agreement === who)) return 'yes';
  const f = env.k5?.[who];
  if (f?.answer === 'valid') return 'yes';
  if (f?.answer === 'unchecked') return 'unchecked';
  return 'no';
}

// The matter a contest states, as its kind gives it (J-2): for the buyer's kind, one matter per signer and receipt
// (BC-5), the receipt in `settlement` (BC-3); for `contest` and the baker's kind, the contest itself.
function matterOf(C) {
  if (isBuyers(C)) return isFp(C.settlement) ? `${C.signer}|${C.settlement}` : null;
  return C.id;
}

// The contest signer's side, by position (J-12): a known party's position, or the position of the role the
// assent the contest names fills (5.10.2, `role`). null where it cannot be read.
function sideOf(C, T, acts) {
  const i = T.parties.findIndex((p) => p.signer === C.signer);
  if (i >= 0) return i;
  const A = acts[C.relies_on?.[0]];
  if (!A) return undefined; // the assent is not held
  return Number.isInteger(A.role) ? A.role : null;
}

// J-1, J-2, J-4, J-5, J-6, J-12: what a decision must be, whatever its turn.
function form(D, T, acts, env, prm) {
  if (D.for !== T.id || !Array.isArray(D.relies_on) || D.relies_on.length !== 1) return ans('not valid', 'J-1', [], 'not a decision made for the agreement, by its root, naming one contest');
  const C = acts[D.relies_on[0]];
  if (!C) return ans('unchecked', 'J-2', [], 'the contest it names is not held (5.13.3)');
  const ic = isContest(C, env);
  if (ic === 'unchecked') return ans('unchecked', 'J-2', [], "the kind's cMIP is not held: whether what it names is a contest is not read (§4.3, §6)");
  if (ic === 'no' || C.terms !== T.id) return ans('not valid', 'J-1', [], 'what it names is no contest within these Terms');
  if (notAtWhere(env, T, C.id)) return ans('not valid', 'J-2', [], 'no matter: the contest is not at the where the Terms state, so no act of the agreement (5.8.2)');
  const s = standing(C, T, env);
  if (s === 'unchecked') return ans('unchecked', 'J-2', [], "the contest's standing is unchecked (5.14.1)");
  if (s === 'no') return ans('not valid', 'J-2', [], 'no matter: the contest is not an act of the agreement (5.14.1)');
  if (matterOf(C) == null) return ans('not valid', 'J-2', [], 'no matter: the contest names no receipt in settlement, so its kind gives it none (BC-3)');
  if (D.signer === C.signer) return ans('not valid', 'J-4', [], 'a judge does not decide its own contest');
  const c = D.content;
  if (!c || typeof c !== 'object' || Array.isArray(c) || Object.keys(c).some((k) => !['outcome', 'favours', 'grounds', 'amount'].includes(k))) return ans('not valid', 'J-5', [], 'content out of form: it is closed to outcome, favours, grounds and amount');
  const o = c.outcome;
  if (o === 'declined') {
    if ('favours' in c) return ans('not valid', 'J-5', [], 'a decline favours no one: favours is absent for declined');
  } else {
    if (!prm.outcomes.includes(o)) return ans('not valid', 'J-5', [], 'an outcome the parameters do not give');
    const fav = c.favours;
    if (!Number.isInteger(fav) || fav < 0 || fav >= T.parties.length) return ans('not valid', 'J-5', [], 'it favours no party of these Terms');
    if (c.grounds === 'words_unclear' && authorsOf(T).includes(fav)) return ans('not valid', 'J-6', [], 'the words are unclear: the authors bear it');
  }
  if ('amount' in c) {
    if (!amountForm(c.amount)) return ans('not valid', 'J-5', [], "content out of form: amount is not in Money's amount form");
    if (o === 'declined' || !isBuyers(C)) return ans('not valid', 'J-12', [], "an amount belongs only on a decision of a buyer's-kind contest that favours its signer's side");
    const side = sideOf(C, T, acts);
    if (side === undefined) return ans('unchecked', 'J-12', [], "the assent the contest names is not held: the contest signer's side is not read");
    if (side === null || side !== c.favours) return ans('not valid', 'J-12', [], "an amount belongs only on a decision of a buyer's-kind contest that favours its signer's side");
  }
  return null;
}

// J-3, J-8, J-9: whose turn, from when to when, per clock.
function schedule(C, T, acts, env, prm) {
  const s0 = env.anchor?.[C.id];
  if (s0 == null) return null;
  const sort = (T.powers || []).find((e) => e.cmip === THIS)?.sort; // the decision kind this power is for
  const turns = [];
  let start = s0;
  prm.chain.forEach((link, i) => {
    const last = start + link.within;
    const declines = Object.values(acts).filter((d) => d.kind === sort
      && d.signer === link.judge && d.relies_on?.[0] === C.id && d.content?.outcome === 'declined'
      && env.anchor?.[d.id] != null && env.anchor[d.id] >= start && env.anchor[d.id] < last
      && !form(d, T, acts, env, prm)).map((d) => env.anchor[d.id]);
    const end = declines.length ? Math.min(...declines) : last;
    turns.push({ i, judge: link.judge, start, last, end });
    start = end;
  });
  return turns;
}

// A valid decision (in form and in its turn) on a contest, anchored before `before` (J-7): the first one.
function earlierDecisionOn(C, T, acts, env, prm, before, except) {
  const turns = schedule(C, T, acts, env, prm);
  if (!turns) return null;
  const found = Object.values(acts).filter((x) => x.id !== except && x.type === 'Statement' && entryOf(T, x.kind) && x.relies_on?.[0] === C.id
    && x.content?.outcome !== 'declined' && env.anchor?.[x.id] != null && (before == null || env.anchor[x.id] < before)
    && !form(x, T, acts, env, prm)
    && turns.some((t) => t.judge === x.signer && env.anchor[x.id] >= t.start && env.anchor[x.id] < t.end))
    .sort((a, b) => env.anchor[a.id] - env.anchor[b.id]);
  return found[0] || null;
}

// A release of the one owed (DubPay's kind, outcome `waived`), by the contest's signer, naming the contest (J-13).
function releaseOf(C, T, acts, env, before) {
  return Object.values(acts).find((x) => x.type === 'Statement' && x.kind === (env.release_kind || 'kind:test-release')
    && x.terms === T.id && x.signer === C.signer && (x.relies_on || []).includes(C.id) && x.content?.outcome === 'waived'
    && !x.for && (before == null || env.anchor?.[x.id] == null || env.anchor[x.id] < before));
}

// The obligation part's reading of a buyer's-kind contest (BC-9, a stand-in: stand-ins/obligation-part.md):
// counting, undecided, not released, inside contest_window of the assent's anchoring (spec C2, item 2), or with
// no clock, no window. Returns a reason where the obligation is not met, else null.
function openObligation(C, T, acts, env, prm, at) {
  if (!isBuyers(C) || standing(C, T, env) !== 'yes' || matterOf(C) == null) return null;
  if ((env.ended?.after || []).includes(C.id)) return null; // made after the dissolution: nothing counts under it (5.5.3; 8.45)
  if (earlierDecisionOn(C, T, acts, env, prm, at, null)) return null; // decided: the states after are DubPay's part
  if (releaseOf(C, T, acts, env, at)) return null; // released by the one owed: nothing is owed
  const win = T.body?.params?.contest_window;
  if (!T.clock || win == null) return 'an open obligation is not met: an undecided contest with standing, no window (5.5.3; BC-9)';
  const A = acts[C.relies_on?.[0]];
  const a0 = A ? env.anchor?.[A.id] : null;
  const a1 = env.anchor?.[C.id];
  if (a0 == null || a1 == null) return null; // its place in the window is not shown
  if (a1 >= a0 && a1 <= a0 + win) return 'an open obligation is not met: an undecided contest with standing, inside contest_window (5.5.3; BC-9)';
  return null;
}

function decision(q, acts, env) {
  const D = acts[q.act];
  const T = acts[D.terms];
  // §4.1, case 1: not an Agreements act. It never reaches the grammar rules, nor this cMIP.
  if ('under' in D) return ans('not an Agreements act', '§4.1', [], 'a field these tables do not give: `under` (§1, "One field is no longer given")');
  if (isIdentifier(D.for)) return ans('not an Agreements act', '§4.1', [], '`for` holds a signer\'s identifier: a field holding another kind than its own (§4.3: never a signer; scenario 8.43)');
  // 5.8.2: an act counts for the agreement only at the where the Terms state.
  if (notAtWhere(env, T, D.id)) return ans('not valid', '5.8.2', [], 'not at the where the Terms state: not valid by default (5.8.3, every keeper named); no act of the agreement');
  const entry = entryOf(T, D.kind);
  if (!entry) return ans('not valid', '5.6.1(b)', [], 'these Terms give no power for this kind under this cMIP');
  if (!(env.kinds_held || []).includes(D.kind)) return ans('unchecked', '§3.6', [], "the decision kind's K7 cMIP is not held");
  const prm = entry.params || {};
  if (outOfForm(prm)) return ans('not valid', 'J-0', [], 'parameters out of form');
  if (!T.clock) return ans('invalid', '5.8.6');
  if (env.clock_answers_held === false) return ans('unchecked', '5.8.5');
  if ((env.forks || []).includes(D.id)) return ans('fork', '5.7.2', ['as shown']);
  // 5.6.4 against the dissolution (5.5.3): an undecided contest with standing is an obligation not met, and the
  // agreement is then not dissolved, whatever the ending condition answers.
  let open = null;
  const C0 = acts[D.relies_on?.[0]];
  if (C0 && isContest(C0, env) === 'yes' && C0.terms === T.id) open = openObligation(C0, T, acts, env, prm, env.anchor?.[D.id]);
  if (!open && env.ended?.after?.includes(D.id)) return ans('not valid', '5.6.4', ['as shown'], 'shown after acts enough for the agreement to be dissolved (5.5.3): made after the dissolution');
  if (!open && env.ended?.none?.includes(D.id)) return ans('not shown', '5.6.4', ['as shown'], 'nothing shows its order against the dissolution');
  const f = form(D, T, acts, env, prm);
  if (f) return f;
  const C = acts[D.relies_on[0]];
  const turns = schedule(C, T, acts, env, prm);
  if (!turns) return ans('not valid', 'J-3', ['per clock'], 'the contest is not anchored: no period has started');
  const a = env.anchor?.[D.id];
  if (a == null) return ans('not valid', 'J-3', ['per clock'], 'not anchored: its place against the period is not shown');
  const declined = D.content.outcome === 'declined';
  const turn = turns.find((t) => t.judge === D.signer && a >= t.start && a < (declined ? t.last : t.end));
  if (!turn) return ans('not valid', 'J-3', ['per clock'], "not this judge's turn");
  if (declined) return ans('valid', 'J-9', ['per clock'], { declined_by: D.signer, at: a });
  // J-7: one decision per matter, the matter as the contest's kind gives it (BC-5).
  const key = matterOf(C);
  const sameMatter = Object.values(acts).filter((x) => x.type === 'Statement' && isContest(x, env) === 'yes' && x.terms === T.id && matterOf(x) === key);
  for (const X of sameMatter) {
    const e = earlierDecisionOn(X, T, acts, env, prm, a, D.id);
    if (e) return ans('not valid', 'J-7', ['per clock'], { already: e.id, matter: key });
  }
  const g = { judge: D.signer, outcome: D.content.outcome, favours: D.content.favours };
  if ('amount' in D.content) g.amount = D.content.amount;
  if (open) g.not_dissolved = open;
  const rel = releaseOf(C, T, acts, env, a);
  if (rel) return ans('valid', 'J-13', ['per clock'], { ...g, released_by: rel.id, owed: 'nothing is owed where the one owed released it; what is owed is the obligation part\'s to answer' });
  return ans('valid', 'J-3', ['per clock'], g);
}

function matter(q, acts, env) {
  const C = acts[q.contest];
  const T = acts[C.terms];
  const entry = (T.powers || []).find((e) => e.cmip === THIS);
  if (!entry) return ans('not shown', '5.14.1', [], 'these Terms name no judge');
  const prm = entry.params || {};
  if (outOfForm(prm)) return ans('not shown', 'J-0', [], 'parameters out of form');
  if (!T.clock) return ans('invalid', '5.8.6');
  if (env.clock_answers_held === false) return ans('unchecked', '5.8.5');
  const ic = isContest(C, env);
  if (ic === 'unchecked') return ans('unchecked', '5.14.1', [], "the kind's cMIP is not held: whether it is a contest is not read");
  if (ic === 'no') return ans('not shown', '5.14.1', [], 'not a contest');
  const s = standing(C, T, env);
  if (s === 'unchecked') return ans('unchecked', '5.14.1');
  if (s === 'no') return ans('not shown', '5.14.1', [], 'not an act of the agreement');
  const turns = schedule(C, T, acts, env, prm);
  if (!turns) return ans('not shown', 'J-8', ['per clock'], 'the contest is not anchored: no period has started');
  const key = matterOf(C);
  const sameMatter = Object.values(acts).filter((x) => x.type === 'Statement' && isContest(x, env) === 'yes' && x.terms === T.id && matterOf(x) === key);
  const valid = sameMatter.map((X) => earlierDecisionOn(X, T, acts, env, prm, null, null)).filter(Boolean)
    .sort((x, y) => env.anchor[x.id] - env.anchor[y.id]);
  if (valid.length) return ans('shown', 'J-7', ['per clock'], { decided_by: valid[0].id, outcome: valid[0].content.outcome });
  const now = env.clock_now;
  const cur = turns.find((t) => now >= t.start && now < t.end);
  if (cur) return ans('not shown', 'J-8', ['per clock'], { pending_with: cur.judge, until: cur.end });
  return ans('not shown', 'J-8', ['per clock'], { silent: true, since: turns[turns.length - 1].end });
}

function reaches(q, acts, env) {
  const r = decision({ act: q.act }, acts, env);
  if (r.answer !== 'valid' || !['J-3', 'J-13'].includes(r.rule)) return ans('not valid', r.rule, r.qualifiers, 'no decision to reach anyone');
  const D = acts[q.act];
  const T = acts[D.terms];
  if (T.parties.some((p) => p.signer === q.signer)) return ans('valid', 'J-10', [], "counts in the agreement's name, and in its known parties' names (5.1.2, 5.6.1(b)); never in the judge's own (5.6.3)");
  return ans('not valid', '5.10.7', [], 'no act is made for a person, a filling\'s holder included: a decision never reaches a filling; her side is reached only through what the known parties owe her (5.10.6)');
}

function same(exp, got) {
  if (exp.answer !== got.answer || exp.rule !== got.rule) return false;
  if (exp.qualifiers && [...exp.qualifiers].sort().join('|') !== [...got.qualifiers].sort().join('|')) return false;
  if (exp.ground && typeof exp.ground === 'object') {
    for (const k of Object.keys(exp.ground)) if (JSON.stringify(exp.ground[k]) !== JSON.stringify(got.ground?.[k])) return false;
  }
  return true;
}

function runCase(c, expect) {
  const acts = Object.fromEntries(c.acts.map((a) => [a.id, a]));
  const env = { ...V.env_defaults, ...(c.env || {}) };
  const fn = { decision, matter, reaches }[c.question.ask];
  const got = fn(c.question, acts, env);
  return { got, m: same(expect, got) };
}

let ok = 0;
const fails = [];
const words = new Set();
const rules = new Set();
for (const c of V.cases) {
  const { got, m } = runCase(c, c.expect);
  if (m) ok++; else fails.push(c.id);
  words.add(got.answer); rules.add(got.rule);
  const g = typeof got.ground === 'object' ? JSON.stringify(got.ground) : (got.ground || '');
  console.log(`${m ? 'ok  ' : 'FAIL'} ${c.id}: ${got.answer} (${got.rule}${got.qualifiers.length ? '; ' + got.qualifiers.join(', ') : ''}) ${g}`);
  if (!m) console.log(`     expected: ${c.expect.answer} (${c.expect.rule}${(c.expect.qualifiers || []).length ? '; ' + c.expect.qualifiers.join(', ') : ''}) ${c.expect.ground ? JSON.stringify(c.expect.ground) : ''}`);
}

// A planted wrong expectation, in memory only: the first case's expected answer is flipped. It must be caught.
const planted = V.cases[0];
const flipped = { ...planted.expect, answer: planted.expect.answer === 'valid' ? 'not valid' : 'valid' };
const caught = !runCase(planted, flipped).m;
console.log(`\nplanted: ${planted.id} with the expectation "${flipped.answer}" in place of "${planted.expect.answer}": ${caught ? 'caught (FAIL, as it should be)' : 'NOT CAUGHT'}`);

console.log(`\n${ok} of ${V.cases.length} cases match (a count, not a check of the core); answer words given: ${[...words].sort().join(', ')}; rules named: ${[...rules].sort().join(', ')}; planted wrong expectation ${caught ? 'caught' : 'not caught'}.${fails.length ? ' Mismatches: ' + fails.join(', ') : ''}`);
process.exit(fails.length || !caught ? 1 : 0);
