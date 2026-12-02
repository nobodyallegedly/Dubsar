// The buyer's contest and the baker's contest, draft 2 (task K7, two contest kinds): the vectors' checker.
// It checks that the two texts' rules (BC-1 to BC-10, KC-1 to KC-9, and the obligation part's stand-in)
// and their vectors agree. It is NOT a verifier of the core: it applies those texts' rules as code, with
// draft 26's §4.1, 5.1.2, 5.4.1, 5.7.1, 5.7.2, 5.8.6, 5.6.4, 5.13.3 and 5.14.1 beneath as shortcuts. It reads JSON, never bytes.
// Built on Agreements draft 26 (MOR bbcdb0a0, P18: `for` alone, no `under`) and Money draft 15, third pass (MOR 31cdcbf0),
// drafts, not a frozen core. Agreements is not to be used bare.
// Draft 1's checker is tools/dublaw/wave-5/contests/check.mjs (Dubsar d15e688); this one changes only what DubLaw's
// spec C2 lists, and also plants one wrong expectation per file and shows that it is caught.
// Usage, from the repository root: node tools/dublaw/wave-5/contests-2/check.mjs [vector files...]
// No dependency. Author: Nobody, allegedly. CC BY 4.0 for the texts; this script under MIT or Apache 2.0.
import { readFileSync } from 'node:fs';

const FILES = process.argv.slice(2).length ? process.argv.slice(2) : [
  'reports/dublaw/wave-5/C2/vectors/buyers-contest.json',
  'reports/dublaw/wave-5/C2/vectors/bakers-contest.json',
];

const ans = (answer, rule, qualifiers = [], ground = '', extra = {}) => ({ answer, rule, qualifiers, ground, ...extra });
const isFp = (x) => typeof x === 'string' && x.length > 0; // a fingerprint, as a test name (stand-ins/test-identities.md)
const isIdentity = (x) => typeof x === 'string' && x.endsWith('.test'); // a signer's identifier, as a test name (stand-ins/test-identities.md)

// ---- knots (5.13.3): B is shown after A where fields of held acts lead from B back to A ----
const FP_FIELDS = ['terms', 'previous', 'relies_on', 'settlement', 'for', 'answers', 'serves', 'closing_pointer', 'closes'];
function named(act) {
  const out = [];
  for (const f of FP_FIELDS) {
    const v = act[f];
    if (Array.isArray(v)) out.push(...v.filter(isFp)); else if (isFp(v)) out.push(v);
  }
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

// ---- beneath: the grammar's answers, before the kind is asked ----
function beneath(C, ctx) {
  const { acts, env } = ctx;
  // §4.1, case 1: `for` holds "the root of the agreement the act is made for … never a signer"; an identifier there is
  // a field holding another kind than its own: not an Agreements act (scenario 8.43). Draft 26 gives it no answer.
  if (C.for != null && isIdentity(C.for)) return ans('not an Agreements act', '§4.1', [], 'its `for` holds a signer\'s identifier, not an agreement\'s root: a field holding another kind than its own; it never reaches the grammar rules (§4.3; scenario 8.43)');
  // 5.7.1: `previous` names, among the acts held, anything that is not an act of the same signer within the same agreement
  if (C.previous != null && acts[C.previous]) {
    const P = acts[C.previous];
    const sameAgreement = (P.type === 'Statement' && P.terms === C.terms) || (P.type === 'Terms' && P.id === C.terms);
    if (P.signer !== C.signer || !sameAgreement) return ans('invalid', '5.7.1', [], 'its previous names an act that is not its signer\'s within this agreement');
  }
  // 5.7.2: two acts by one signer within one agreement naming the same previous (or both none)
  for (const X of Object.values(acts)) {
    if (X.id === C.id || X.signer !== C.signer) continue;
    const within = (X.type === 'Statement' && X.terms === C.terms);
    if (within && (X.previous ?? null) === (C.previous ?? null)) return ans('fork', '5.7.2', ['as shown'], `a fork in ${C.signer}'s line: ${C.id} and ${X.id}`);
  }
  // §6 (K7): the verifier lacks the kind's cMIP
  if (!(env.kinds_held || []).includes(C.kind)) return ans('unchecked', '§6 (K7)', [], 'the kind\'s cMIP is not held: whether it is a contest is not read (§4.3)');
  return null;
}

// ---- an agreement's signature (5.1.2), for a contest whose `for` names a party agreement ----
// Returns null where the agreement x has signed the act, else the answer to give. x's dissolution is not modelled here
// (env.dissolved is the contested Terms'): x is read as not dissolved (stand-ins/test-identities.md).
function signedByAgreement(C, ctx) {
  const { acts, env } = ctx;
  const X = acts[C.for];
  if (!X) return ans('unchecked', '5.1.2', [], 'the Terms of the agreement its `for` names are not held (§3.6)');
  if (X.type !== 'Terms') return ans('not shown', '5.1.2', [], 'its `for` names a held act that is no Terms act: no agreement signs it');
  // 5.4.1, by default: an assent in the name of every party named as a signer, the Terms act being its signer's
  for (const p of X.parties) {
    if (!p.signer) continue;
    const has = p.signer === X.signer || Object.values(acts).some((a) => a.type === 'Statement' && a.kind === 'assent' && a.terms === X.id && a.signer === p.signer && a.for == null);
    if (!has) return ans('not shown', '5.1.2', ['as shown'], `the Terms its \`for\` names are not shown as complete (5.4.1, by default): no assent of ${p.signer} is held`);
  }
  const powers = (X.powers || []).filter((e) => e.sort === C.kind);
  if (powers.length) {
    let unchecked = false;
    for (const e of powers) {
      if (!(env.cmips_held || []).includes(e.cmip)) { unchecked = true; continue; }
      const a = env.k3?.[e.cmip]?.[C.id];
      if (a === 'valid') return null;
      if (a === 'unchecked' || a == null) unchecked = true;
    }
    if (unchecked) return ans('unchecked', '5.1.2', [], 'the K3 cMIP of the power for this kind is not held, or its answer is unchecked');
    return ans('not shown', '5.1.2', [], 'the agreement its `for` names has not signed it: the power\'s cMIP (K3) answers not valid');
  }
  // no such power: one matching act from every one of x's signers (5.1.2, "Which acts are one signing")
  const same = (a, b) => a.type === b.type && a.terms === b.terms && a.kind === b.kind && a.for === b.for && a.settlement === b.settlement && JSON.stringify(a.content ?? null) === JSON.stringify(b.content ?? null);
  for (const p of X.parties) {
    if (!p.signer) continue;
    if (!Object.values(acts).some((a) => a.signer === p.signer && same(a, C))) return ans('not shown', '5.1.2', ['as shown'], `the agreement its \`for\` names gives no power for this kind and signs by every one of its signers: no matching act of ${p.signer} is held`);
  }
  return null;
}

// ---- standing (BC-2, KC-2, KC-5; 5.14.1): the one in whose name it is made is its signer, or the agreement its `for` names ----
function standing(C, T, ctx, KIND) {
  const { env } = ctx;
  const who = C.for || C.signer;
  if (C.for) {
    const s = signedByAgreement(C, ctx);
    if (s) return { ...s, rule: KIND.standing, ground: `made for ${C.for}, which is not shown to have signed it (5.1.2): ${s.ground}` };
  }
  if (T.parties.some((p) => p.signer === who || p.agreement === who)) return ans('shown', KIND.standing, [], C.for ? `a known party (5.14.1): the agreement its \`for\` names, which signs it by its own power (5.1.2); it counts in that agreement's name, never in ${C.signer}'s own (5.6.3)` : 'a known party (5.14.1)');
  let unchecked = false;
  for (const p of T.parties) {
    if (!p.role) continue;
    if (!(env.cmips_held || []).includes(p.role.cmip)) { unchecked = true; continue; }
    if (env.k5?.[p.role.cmip]?.[who] === 'valid') return ans('shown', p.role.cmip === 'stand-in:claimant-spot' ? 'KC-5' : KIND.standing, [], `a filling the spot's cMIP (${p.role.cmip}) answers valid (5.14.1)`);
    if (env.k5?.[p.role.cmip]?.[who] === 'unchecked') unchecked = true;
  }
  if (unchecked) return ans('unchecked', KIND.standing, [], 'a spot\'s cMIP is not held, or its answer is unchecked (5.14.1)');
  return ans('not shown', KIND.wall, [], 'no known party and no filling: shown as its signer\'s act, not as an act of the agreement (5.14.1)');
}

// ---- content (BC-1, KC-1) ----
const amountForm = (a) => a && typeof a === 'object' && !Array.isArray(a) && Object.keys(a).sort().join() === 'unit,value'
  && isFp(a.unit) && Number.isInteger(a.value) && a.value >= 0; // stand-ins/money-draft-15.md, the amount form
function buyerContentOk(c) {
  if (!c || typeof c !== 'object' || Array.isArray(c)) return false;
  const keys = Object.keys(c);
  if (keys.some((k) => !['ground', 'asks', 'words'].includes(k))) return false;
  if (!['not_delivered', 'not_as_agreed', 'other'].includes(c.ground)) return false;
  const asksOk = c.asks === 'refund' || (c.asks && typeof c.asks === 'object' && Object.keys(c.asks).join() === 'amount' && amountForm(c.asks.amount));
  if (!asksOk) return false;
  if ('words' in c && !isFp(c.words)) return false;
  return true;
}
function bakerContentOk(c) {
  if (!c || typeof c !== 'object' || Array.isArray(c)) return false;
  if (Object.keys(c).some((k) => !['work', 'asks', 'words'].includes(k))) return false;
  if (!isFp(c.work)) return false; // `work` names the act its signer says is the work; nothing checks it against the Terms (KC-4)
  if (!['stop', 'share'].includes(c.asks)) return false;
  if ('words' in c && !isFp(c.words)) return false;
  return true;
}

// ---- the buyer's matter (BC-1, BC-3, BC-4, BC-5, BC-7) ----
function buyerMatter(C, T, ctx) {
  const { acts } = ctx;
  if (!buyerContentOk(C.content)) return ans('not valid', 'BC-1', [], 'content out of form');
  // BC-3
  if (!isFp(C.settlement)) return ans('not valid', 'BC-3', [], 'what is contested is not named: settlement holds no receipt');
  if (!Array.isArray(C.relies_on) || C.relies_on.length !== 1) return ans('not valid', 'BC-3', [], 'what is contested is not named: relies_on must name exactly one act');
  const A = acts[C.relies_on[0]];
  if (!A) return ans('unchecked', 'BC-3', [], 'the assent relies_on names is not held (§3.6)');
  const isAssent = (A.type === 'Statement' && A.kind === 'assent' && A.terms === T.id) || (A.type === 'Terms' && A.id === T.id);
  // the assent is the contest signer's own (no `for` on either), or, where the contest carries `for`, the assent made for that agreement
  const sameName = C.for ? A.for === C.for : (A.signer === C.signer && A.for == null);
  if (!isAssent || !sameName) return ans('not valid', 'BC-3', [], C.for ? 'what is contested is not named: relies_on does not name the assent made for the agreement its `for` names, within these Terms' : 'what is contested is not named: relies_on does not name an assent of the contest\'s signer within these Terms');
  const R = acts[C.settlement];
  if (R && R.type !== 'Receipt') return ans('not valid', 'BC-3', [], 'what is contested is not named: settlement holds no Money receipt');
  // BC-4
  if (!R) return ans('unchecked', 'BC-4', [], 'the receipt is not held');
  if (!isFp(R.answers)) return ans('not shown', 'BC-4', [], 'the receipt is not shown to be the payment for this assent: it answers no invoice (Money rule 13: shown, answering nothing)');
  const I = acts[R.answers];
  if (!I) return ans('unchecked', 'BC-4', [], 'the invoice the receipt answers is not held');
  // Money rule 7: signed by its `payee`; or its `payee` an agreement's root and its `for` naming that agreement (rule 4): then Money shows it, and whether it counts in that name is Agreements' (not asked here)
  const rule7 = I.signer === I.payee || (isFp(I.for) && I.payee === I.for);
  if (!rule7) return ans('not shown', 'BC-4', [], 'the receipt is not shown to be the payment for this assent: its invoice is invalid by Money rule 7 (its signer is neither its payee nor acting for a payee agreement)');
  if (I.serves !== A.id) return ans('not shown', 'BC-4', [], I.serves === T.id ? 'the receipt is not shown to be the payment for this assent: its invoice serves the Terms only' : 'the receipt is not shown to be the payment for this assent: its invoice serves another act');
  // BC-5: one matter per signer and receipt; the matter's ground and asks are the first such contest's in the signer's line
  for (const X of Object.values(acts)) {
    if (X.id === C.id || X.type !== 'Statement' || X.kind !== C.kind || X.signer !== C.signer || X.terms !== C.terms || X.settlement !== C.settlement) continue;
    if (shownAfter(C.id, X.id, acts)) return ans('shown', 'BC-5', ['as shown'], `the same matter as ${X.id}, the first contest of this signer on this receipt: shown, and adds nothing, whatever its ground or asks`);
  }
  // BC-7: asks above what the receipt shows moved is shown as asked
  const note = (C.content.asks?.amount && R.amount && C.content.asks.amount.unit === R.amount.unit && C.content.asks.amount.value > R.amount.value)
    ? 'asks above what the receipt shows moved: shown as asked (BC-7)' : '';
  return ans('valid', note ? 'BC-7' : 'BC-5', [], `the matter: (${R.id}, ${C.content.ground}, ${typeof C.content.asks === 'string' ? C.content.asks : 'amount'})`, note ? { note } : {});
}

// ---- the baker's matter (KC-1, KC-3, KC-4) ----
function bakerMatter(C, T, ctx) {
  const { acts } = ctx;
  if (!bakerContentOk(C.content)) return ans('not valid', 'KC-1', [], 'content out of form');
  if (!Array.isArray(C.relies_on) || C.relies_on.length !== 1) return ans('not valid', 'KC-3', [], 'relies_on must name exactly one act: the signer\'s own act the claim rests on');
  const W = acts[C.relies_on[0]];
  if (!W) return ans('unchecked', 'KC-3', [], 'the act the claim rests on is not held');
  if (!['Text', 'Envelopes'].includes(W.type)) return ans('not valid', 'KC-3', [], 'the act the claim rests on is no Text or Envelopes act (stand-ins/claim-act.md)');
  if (W.signer !== C.signer) return ans('not valid', 'KC-3', [], 'the act the claim rests on is not signed by the contest\'s signer');
  return ans('shown', 'KC-4', [], `the claim is shown, named (${W.id}); that its signer made the work, and that work (${C.content.work}) is the work the contested Terms sell, are its signer's word (5.14.1)`);
}

// ---- whom it reaches (BC-6, KC-6) ----
function reaches(C, T, ctx, KIND) {
  const list = [];
  T.parties.forEach((p, i) => {
    if (p.signer) list.push(`party ${i}: ${p.signer}`);
    else if (p.agreement) list.push(`party ${i}: agreement ${p.agreement}`);
  });
  (T.powers || []).forEach((e, i) => { if (e.sort === 'kind:test-decision') list.push(`the judge under powers entry ${i} (${e.cmip})`); });
  return ans('shown', KIND.reaches, [], 'the known parties, and the judge where a decision power is given; never another filling\'s holder (5.10.6)', { reaches: list });
}

// ---- which cMIPs may read it (BC-10, KC-9) ----
const READERS = ['a judge (K3, a decision kind)', 'a release kind (DubPay\'s)', 'an ending condition (K4)', 'the body\'s obligation part (K1)'];
const readers = (KIND) => ans('shown', KIND.readers, [], 'each reads the matter, never words', { readers: READERS });

// ---- a decision under a power of dissolved Terms (5.6.4: "acts enough for the agreement to be dissolved (5.5.3)") ----
function decision(D, ctx) {
  const { acts, env } = ctx;
  const ending = env.dissolved?.by || [];
  if (ending.length && ending.every((e) => shownAfter(D.id, e, acts))) return ans('not shown', '5.6.4', ['as shown'], 'shown after acts enough for the agreement to be dissolved (5.5.3): it does not count through those Terms');
  if (ending.length && ending.every((e) => shownAfter(e, D.id, acts))) return ans('unchecked', '5.6.4', ['as shown'], 'acts enough for the agreement to be dissolved are shown after it: whether it counts under its power is the judge\'s cMIP\'s (K3), not written here');
  if (ending.length) return ans('not shown', '5.6.4', [], 'nothing shows its order against the dissolution: not shown as counting through those Terms');
  return ans('unchecked', '5.6.4', [], 'not dissolved: whether it counts is the judge\'s cMIP\'s (K3), not written here');
}

// ---- the obligation part, a stand-in (BC-9; stand-ins/obligation-part.md); the baker's kind opens none (KC-9) ----
// The window runs from the anchoring of the assent the contest names in relies_on (a Statement, anchored to the Terms' clock, 5.8.5).
function obligation(C, T, ctx, KIND, matterAns, standAns) {
  const { acts, env } = ctx;
  if (KIND.name === 'baker') return ans('not shown', 'KC-9', [], 'the baker\'s kind opens no obligation (no BC-9)');
  const win = T.body?.params?.contest_window;
  if (win != null && !T.clock) return ans('invalid', '5.8.6', [], 'contest_window is a condition in time, and these Terms state no clock: the Terms are invalid');
  if (standAns.answer === 'unchecked') return ans('unchecked', 'BC-9', [], 'its standing is unchecked');
  if (standAns.answer !== 'shown') return ans('not shown', 'BC-9', [], 'only a contest with standing is an obligation: this one has none');
  if (matterAns.answer !== 'valid') return ans('not shown', 'BC-9', [], 'not a counting contest of this kind: no obligation is read from it');
  const decided = Object.values(acts).some((X) => X.type === 'Statement' && X.kind === 'kind:test-decision' && (X.relies_on || []).includes(C.id));
  if (decided) return ans('unchecked', 'BC-9', [], 'a decision is held: the states after a decision are DubPay\'s part (reports/dubpay/wave-6/plan.md, Session B, items 5 and 6), not held here');
  if (!T.clock) return ans('not met', 'BC-9', ['as shown'], 'no window (these Terms name no clock): not met until a decision or the contest signer\'s own release; the agreement is not dissolved: an open obligation is not met (5.5.3)');
  const a = env.anchor || {};
  const assent = C.relies_on[0];
  if (a[C.id] == null || a[assent] == null) return ans('not shown', 'BC-9', ['per clock'], 'the contest or the assent it names is not anchored to the Terms\' clock: its place in the window is not shown');
  const inside = a[C.id] >= a[assent] && a[C.id] <= a[assent] + win;
  if (!inside) return ans('not shown', 'BC-9', ['per clock'], `anchored outside contest_window of the assent's anchoring (${assent}): no obligation is read from it`);
  return ans('not met', 'BC-9', ['as shown', 'per clock'], `undecided, inside contest_window of the assent's anchoring (${assent}): an open obligation not met; the agreement is not dissolved (5.5.3)`);
}

// ---- one case ----
function run(V, cas) {
  const acts = {};
  for (const a of cas.acts) acts[a.id] = a;
  const env = { ...V.env_defaults, ...(cas.env || {}) };
  const ctx = { acts, env };
  const KIND = V.kind === 'kind:test-buyers-contest'
    ? { name: 'buyer', standing: 'BC-2', wall: 'BC-2', reaches: 'BC-6', readers: 'BC-10', after: 'BC-8', never: 'BC-7' }
    : { name: 'baker', standing: 'KC-2', wall: 'KC-5', reaches: 'KC-6', readers: 'KC-9', after: 'KC-8', never: 'KC-7' };
  const out = [];
  for (const q of cas.expect) {
    const C = acts[q.act];
    let got;
    if (q.question === 'readers') got = readers(KIND);
    else if (q.question === 'decides') got = ans('not shown', KIND.never, [], 'the contest decides nothing, moves and holds nothing, and changes no answer of the grammar (5.14.1): a constant of the text, not a computation');
    else if (q.question === 'decision') got = decision(C, ctx);
    else {
      const T = acts[C.terms];
      const b = beneath(C, ctx);
      if (b && (q.question !== 'reaches' || b.answer === 'not an Agreements act')) got = b;
      else if (q.question === 'reaches') got = reaches(C, T, ctx, KIND);
      else {
        const s = standing(C, T, ctx, KIND);
        if (q.question === 'counts') got = (env.dissolved && s.answer === 'shown') ? { ...s, rule: KIND.after, ground: s.ground + '; the agreement is dissolved, and the contest is still shown and counts by standing' } : s;
        else {
          const m = KIND.name === 'buyer' ? buyerMatter(C, T, ctx) : bakerMatter(C, T, ctx);
          if (q.question === 'matter') got = m;
          else if (q.question === 'obligation') got = obligation(C, T, ctx, KIND, m, s);
          else throw new Error(`unknown question ${q.question} in ${cas.id}`);
        }
      }
    }
    const same = (x, y) => JSON.stringify([...(x || [])].sort()) === JSON.stringify([...(y || [])].sort());
    const ok = got.answer === q.answer && got.rule === q.rule && same(got.qualifiers, q.qualifiers)
      && (q.reaches ? same(got.reaches, q.reaches) : true) && (q.readers ? same(got.readers, q.readers) : true)
      && (q.note ? got.note === q.note : !got.note);
    out.push({ q, got, ok });
  }
  return out;
}

let total = 0; let matched = 0; const allWords = new Set(); const lines = []; let planted = 0; let caught = 0;
for (const f of FILES) {
  const V = JSON.parse(readFileSync(f, 'utf8'));
  let n = 0; let m = 0; let nq = 0; let mq = 0; const words = new Set(); const rules = new Set();
  console.log(`\n# ${V.title} (${f})`);
  for (const cas of V.cases) {
    const res = run(V, cas);
    const ok = res.every((r) => r.ok);
    n += 1; if (ok) m += 1; nq += res.length; mq += res.filter((r) => r.ok).length;
    for (const r of res) { words.add(r.got.answer); rules.add(r.got.rule); }
    for (const r of res) {
      const qual = r.got.qualifiers.length ? ` (${r.got.qualifiers.join(', ')})` : '';
      console.log(`${r.ok ? 'MATCH' : 'DIFFER'}  ${cas.id} [${r.q.question} ${r.q.act || ''}]: ${r.got.answer}${qual}, ${r.got.rule}: ${r.got.ground}${r.got.note ? ' / ' + r.got.note : ''}`);
      if (!r.ok) console.log(`        expected: ${r.q.answer} (${(r.q.qualifiers || []).join(', ')}), ${r.q.rule}`);
    }
  }
  // A planted wrong expectation: the first case's first question, its expected answer changed to a word it is not;
  // the checker must print DIFFER for it. Nothing of the file is changed on disk.
  const first = V.cases[0];
  const bad = JSON.parse(JSON.stringify(first)); bad.id = `${first.id} (planted)`;
  bad.expect = [{ ...bad.expect[0], answer: bad.expect[0].answer === 'valid' ? 'not valid' : 'valid' }];
  const pr = run(V, bad); planted += 1; if (pr.every((r) => !r.ok)) caught += 1;
  console.log(`${pr.every((r) => !r.ok) ? 'CAUGHT' : 'NOT CAUGHT'}  ${bad.id} [${bad.expect[0].question} ${bad.expect[0].act}]: expected ${bad.expect[0].answer} (planted wrong), got ${pr[0].got.answer}`);
  total += n; matched += m; words.forEach((w) => allWords.add(w));
  const line = `${V.text}: ${n} cases, ${m} match (${nq} questions, ${mq} match); words given: ${[...words].sort().join(', ')}; rules named: ${[...rules].sort().join(', ')}`;
  lines.push(line);
}
console.log('\n# Summary (a count of cases, not a check of the core)');
for (const l of lines) console.log(l);
console.log(`ALL: ${total} cases, ${matched} match; answer words given: ${[...allWords].sort().join(', ')}; planted wrong expectations: ${planted}, caught: ${caught}`);
process.exit(matched === total && caught === planted ? 0 : 1);
