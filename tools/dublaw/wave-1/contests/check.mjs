// The buyer's contest and the baker's contest, draft 4 (task 23, two contest kinds): the vectors' checker.
// It checks that the two texts (reports/dublaw/wave-1/C4/buyers-contest-draft-4.md, bakers-contest-draft-4.md), the body
// part they ask for (part 8a: BC-9, BC-11; stand-ins.md, "The obligation part the kinds ask for") and their vectors agree.
// It is NOT a verifier of the core: it applies those texts' rules as code, with the rewrite's rules 5.1.4, 5.3.1, 5.5.3,
// 5.6.1, 5.6.2, 5.7.7, 5.8.3, 5.8.4, 5.9.4, 5.9.5, 5.10.2, 5.11.5, 5.12.2 and 5.13.1, Money's rules 4, 7, 9, 11, 12, 13 and 16,
// Identity's rule 17, Development's rule 8 and the frame's §4 and §5 beneath, as shortcuts over JSON, never over bytes.
// Every answer of another socket (the spot's, the body's words, a power's, the anchoring's, Money's rail Module) is an input
// given by hand in the vectors' env; the checker computes none of them. A count it prints says that text and vectors
// agree, nothing more (docs/dubs/common.md: a count is not a check).
// Built on the MIR's rewrite (MOR main dcde58a7, docs/mir/next/MIR.md, sha256 f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d), a draft, not a frozen core.
// This version of agreements is not to be used bare. Big warning needs to be placed on it. (Nobody, allegedly)
// Draft 3's checker is tools/dublaw/wave-5/contests-3/check.mjs (Dubsar d621458). This one reads the rewrite's field names,
// the record in place of the clock (as anchored in place of per clock), the payer from the invoice's `payer`, standing by 5.13.1
// with 5.11.5's end of the tie, 5.12.2's one signing by bytes, 5.7.7's disputed pointer, 5.5.3's three outcomes, 5.9.4's
// need of a record, and Development's rule 8; it carries the four probes of draft 2's stranger's read and plants two wrong
// expectations, as draft 3's did.
// 30 December 2026: DubLaw's answers to the stranger's read placed (reports/dublaw/wave-1/C4/answers-to-the-read.md: D1, D3, D4,
// D5, D7, D8; report.md, "The answers pass"). Then the scoping pass of the same day: his word of 30 December and the answers
// pass's questions placed (answers-to-the-read.md, "The answers pass's questions, answered"; report.md, "The scoping pass").
// Then the last touch, the same day: the scoping pass's questions placed (answers-to-the-read.md, "The scoping pass's
// questions, answered"; report.md, "The last touch"). Then the second touch, 31 December 2026: the last touch's questions
// placed (answers-to-the-read.md, "The last touch's questions, answered"; report.md, "The second touch"). Then the third touch,
// the same day: the second touch's questions placed (answers-to-the-read.md, "The second touch's questions, answered";
// report.md, "The third touch"). Then the fourth touch, 2 January 2027: the third touch's questions placed
// (answers-to-the-read.md, "The third touch's questions, answered"; report.md, "The fourth touch").
// Usage, from the repository root: node tools/dublaw/wave-1/contests/check.mjs [vector files...]; exit 0 only where all pass.
// No dependency. Author: Nobody, allegedly. This script: MIT or Apache 2.0, at your choice (README.md, tools); the texts: CC BY 4.0.
import { readFileSync } from 'node:fs';

const FILES = process.argv.slice(2).length ? process.argv.slice(2) : [
  'reports/dublaw/wave-1/C4/vectors/buyers-contest.json',
  'reports/dublaw/wave-1/C4/vectors/bakers-contest.json',
];

const ans = (answer, rule, qualifiers = [], ground = '', extra = {}) => ({ answer, rule, qualifiers, ground, ...extra });
const isId = (x) => typeof x === 'string' && x.length > 0; // an act id, as a test name (stand-ins.md, "The test identities")
const kindCmip = (k) => (k && typeof k === 'object' && !Array.isArray(k) && isId(k.cmip)) ? k.cmip : null; // a socket kind
const kindWord = (k) => (typeof k === 'string' ? k : null); // assent, contest, resolve
const prevOf = (a) => (Array.isArray(a.previous) && a.previous.length ? a.previous[0] : null);
const held = (ctx, cmip) => (ctx.env.cmips_held || []).includes(cmip);
const recordOf = (T) => (T && isId(T.anchoring) ? T.anchoring : null);
const point = (ctx, id) => (ctx.env.anchor && ctx.env.anchor[id] != null ? ctx.env.anchor[id] : null);
const qualOf = (T) => (recordOf(T) ? ['as anchored'] : ['as shown']); // for an answer of absence or one resting on the record
// the receipts, releases or decisions held, by act id: any that counts is taken, not the first found, so what is answered of them
// never turns on the file's order (the frame, §5: "A verifier MUST answer alike for the same acts held, whoever runs it")
const heldActs = (ctx, test) => Object.values(ctx.acts).filter(test).sort((a, b) => (a.id < b.id ? -1 : 1));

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
// the order of act C against act X: by the record where the Terms name one (5.4.5, 5.5.3), by knots otherwise (5.8.3)
function orderAgainst(C, X, T, ctx) {
  if (recordOf(T)) {
    const c = point(ctx, C.id); const x = point(ctx, X);
    if (c == null || x == null) return 'not anchored';
    return c > x ? 'after' : c < x ? 'before' : 'same point';
  }
  if (shownAfter(C.id, X, ctx.acts)) return 'after';
  if (shownAfter(X, C.id, ctx.acts)) return 'before';
  return 'not shown';
}
// after the ending (5.8.4; 5.4.3, "every act shown after it is after the dissolution"): with a record, anchored after the act
// at which the dissolution stands; without one, shown after every act that met the ending condition
function afterEnding(C, T, ctx) {
  const d = ctx.env.dissolved; if (!d || !d.by || !d.by.length) return false;
  if (recordOf(T)) return orderAgainst(C, d.at || d.by[d.by.length - 1], T, ctx) === 'after';
  return d.by.every((e) => shownAfter(C.id, e, ctx.acts));
}

// ---- the completion, by 5.3.1's default: the Terms act for its signer, one assent Statement for each other signer party;
// a party named as an agreement is not counted; with a record, an assent counts only once anchored (5.9.5) ----
function notComplete(T, ctx) {
  const lacking = [];
  for (const p of T.parties) {
    if (!p.signer || p.signer === T.signer) continue;
    const has = Object.values(ctx.acts).some((a) => a.type === 'Statement' && kindWord(a.kind) === 'assent' && a.terms === T.id && a.signer === p.signer && a.for == null && (!recordOf(T) || point(ctx, a.id) != null));
    if (!has) lacking.push(p.signer);
  }
  if (!lacking.length) return null;
  return ans('not shown', '5.3.1', qualOf(T), `the Terms ${T.id} are not shown complete (5.3.1, by default): no assent of ${lacking.join(', ')} is held${recordOf(T) ? ' and anchored' : ''}; every question under them is not shown with this reason`);
}

// ---- beneath: the frame's and the Agreements part's answers, before the kind is asked ----
// `counting` marks a check that applies to the counting questions only (counts, obligation, paid, decision), not to the
// kind's reading of content (matter, reaches, readers): INFERRED, the text's part 7.
function beneath(C, ctx) {
  const { acts, env, isIdentity } = ctx;
  if ('role' in C && kindWord(C.kind) !== 'assent') return ans('not an Agreements act', 'Agreements, §3', [], 'it carries `role`, which only an assent carries ("`role` off an assent"): it never reaches the rules and gets no answer');
  if (C.for != null) {
    if (isIdentity(C.for)) return ans('not valid', 'the frame, §4', [], 'its `for` names an identity\'s genesis, held through its chain, "not one that begins an agreement": the act is not valid; a person\'s acts are signed by that person\'s own keys');
    const X = acts[C.for];
    if (X && X.type !== 'Terms') return ans('not valid', 'the frame, §4', [], 'its `for` names a held act that begins no agreement');
    if (!X) return ans('unchecked', '5.12.2', [], 'the Terms its `for` names are not held');
  }
  const p = prevOf(C);
  if (p && acts[p]) {
    const P = acts[p];
    const sameAgreement = (P.type === 'Statement' && P.terms === C.terms) || (P.type === 'Terms' && P.id === C.terms);
    if (P.signer !== C.signer || !sameAgreement) return ans('invalid', '5.6.1', [], 'its `previous` names a held act that is not its signer\'s, or not within the same agreement');
  }
  for (const X of Object.values(acts)) {
    if (X.id === C.id || X.signer !== C.signer || X.type !== 'Statement' || X.terms !== C.terms) continue;
    if ((X.for ?? null) === (C.for ?? null) && prevOf(X) === p) return ans('fork', '5.6.2', [], `a fork of ${C.signer}'s line within ${C.terms}: ${C.id} and ${X.id} name the same previous; neither counts, and nothing chooses between them (5.7.2)`);
  }
  const T = acts[C.terms];
  if (!T) return ans('unchecked', '5.1.4', [], 'the Terms its `terms` names are not held: its route to a text runs through an act the verifier does not hold');
  const cmip = kindCmip(C.kind);
  if (cmip) {
    if (!(env.kinds_held || []).includes(cmip)) return ans('unchecked', 'Agreements, §5', [], `the kind's cMIP ${cmip} is not implemented: unchecked for every question it answers (the frame, §5)`);
    const spec = env.spec && env.spec[cmip];
    if (spec && !(spec.tasks || []).includes(23)) return ans('invalid', 'Development, rule 8', [], `the kind's cMIP ${cmip} is held and its specification act declares no task 23 (field 2): the act that names it in a kind's socket is invalid, naming the cMIP and the task`);
  }
  const nc = notComplete(T, ctx); if (nc) return nc;
  if (recordOf(T)) {
    if (point(ctx, T.id) == null) return { ...ans('not shown', '5.9.5', ['as anchored'], `the Terms ${T.id} name a record and are not yet anchored to it: nothing counts under them`), counting: true };
    if (point(ctx, C.id) == null) return { ...ans('not shown', '5.9.5', ['as anchored'], `${C.id} is not yet anchored to the record the Terms name: it does not count under them`), counting: true };
  }
  return null;
}

// ---- an agreement's signature (5.12.2), for a contest whose `for` names a party agreement x ----
// null where x has signed the act, else the answer. Under a power: "who may act under a power being that power's cMIP's answer
// (task 20)" (5.5.1(b)), by hand in env.power. x's dissolution is not modelled: x is read as not dissolved.
function signedByAgreement(C, ctx) {
  const { acts, env } = ctx;
  const X = acts[C.for];
  const nc = notComplete(X, ctx); if (nc) return ans('not shown', '5.12.2', ['as shown'], `the Terms its \`for\` names, ${X.id}, are not shown complete (5.3.1, by default)`);
  const sort = kindCmip(C.kind) || kindWord(C.kind);
  const powers = (X.powers || []).filter((e) => e.sort === sort);
  if (powers.length) {
    let unchecked = false; const named = [];
    for (const e of powers) {
      named.push(e.cmip);
      if (!held(ctx, e.cmip)) { unchecked = true; continue; }
      const a = env.power && env.power[e.cmip] && env.power[e.cmip][C.id];
      if (a === 'valid') return null;
      if (a === 'unchecked' || a == null) unchecked = true;
    }
    if (unchecked) return ans('unchecked', '5.12.2', [], 'the power\'s cMIP (task 20) is not implemented, or its answer is unchecked');
    return ans('not valid', '5.12.2', [], `the agreement its \`for\` names has not signed it: no power of its Terms of this sort answers valid (${named.join(', ')})`);
  }
  // no power of that sort: one signing by every signer party: "the same bytes at fields 1, 2, 3, 9, 10, 11 and 12 and their `for` is the same"
  const same = (a, b) => a.type === 'Statement' && a.terms === b.terms && JSON.stringify(a.kind) === JSON.stringify(b.kind) && JSON.stringify(a.content ?? null) === JSON.stringify(b.content ?? null)
    && (a.settlement ?? null) === (b.settlement ?? null) && JSON.stringify(a.resolves ?? null) === JSON.stringify(b.resolves ?? null) && (a.continues ?? null) === (b.continues ?? null) && (a.role ?? null) === (b.role ?? null) && a.for === b.for;
  for (const p of X.parties) {
    if (!p.signer) continue;
    if (!Object.values(acts).some((a) => a.signer === p.signer && same(a, C))) return ans('not shown', '5.12.2', ['as shown'], `the agreement its \`for\` names gives no power of this sort and signs by every one of its signers, one signing being the same bytes at fields 1, 2, 3, 9, 10, 11 and 12 and the same \`for\`: no such act of ${p.signer} is held, so ${C.for} is not shown as having signed`);
  }
  return null;
}

// ---- the body's answers given by hand (env.body), by cMIP then holder, "*" for any ----
function bodyEntry(T, holder, ctx) {
  const b = ctx.env.body && ctx.env.body[T.body && T.body.cmip];
  if (!b) return {};
  return b[holder] || b['*'] || {};
}
const money = (ctx, id) => ({ proof: 'valid', rule5: 'counts', purpose: 'shown', ...((ctx.env.money && (ctx.env.money[id] || ctx.env.money['*'])) || {}) });
// the assent in whose name a holder fills: the holder's own assent to T, or the assent made for the agreement the holder is. Of
// several, the one the contest names in `relies_on`, under which her price is owed (BC-3, BC-11), never the first found; the one
// named may be the Terms themselves, their signer's assent (BC-3; no case asks). A contest that names none of them is not valid
// (BC-3), and the texts do not say which is then read; no case asks: the first by act id
const assentOf = (holder, T, ctx, C) => {
  const hers = (a) => (a.for ? a.for === holder : (a.signer === holder && a.for == null));
  const named = (a) => !!C && Array.isArray(C.relies_on) && C.relies_on.includes(a.id);
  const own = heldActs(ctx, (a) => a.type === 'Statement' && kindWord(a.kind) === 'assent' && a.terms === T.id && hers(a));
  return own.find(named) || (named(T) && hers(T) ? T : own[0]);
};
// Money rule 4: "one that carries `for` and whose `payee` is not the root `for` names is invalid"; read before rule 7, which
// passes an invoice signed by its payee whatever its `for` names
const rule4 = (I) => I.for == null || I.for === I.payee;
// Money rule 7: signed by its payee, or made for the payee agreement (`for` naming the root its `payee` names)
const rule7 = (I, ctx) => I.signer === I.payee || (isId(I.payee) && !ctx.isIdentity(I.payee) && isId(I.for) && I.for === I.payee);
const disownedBy = (R, I, ctx) => Object.values(ctx.acts).find((a) => a.type === 'Rotation' && a.signer === I.payee && (a.disowns || []).includes(R.paid));

// ---- BC-11, the body part: the payer's own obligation, from a valid receipt that meets the amount, no invoice end; not met,
// like met, is as anchored where the Terms name a record (task 18's row), as shown where they name none. What she owes is the
// price the Terms state in `amount` (5.10.2): where they carry none, none is read, save what the words give, by hand. "none" is
// an answer of task 18's part and no word of the frame's list: paid(), below, never gives it. Any receipt that counts, not the
// first found: each is read alone, by oneReceipt(), and met from one is met. Where none of several meets, BC-11 says which answer
// stands, and no case asks: unchecked, as what depends on an unchecked answer is (the frame, §5), then disputed (5.7.7), then
// not shown ("never not met"), as anchored before as shown (the frame, §5), then not met ----
const WEIGHT = ['met', 'unchecked', 'disputed', 'not shown', 'not met'];
const weigh = (x) => 2 * WEIGHT.indexOf(x.answer) - (x.qualifiers.includes('as anchored') ? 1 : 0);
function ownObligation(holder, T, ctx, C) {
  const b = bodyEntry(T, holder, ctx);
  if (b.own) return ans(b.own, 'BC-11', [], `the holder's own obligation, given by hand: ${b.own}`);
  if (T.amount == null) return ans('none', 'BC-11', [], `the Terms ${T.id} carry no price (5.10.2), and the words give the holder no obligation by hand`);
  const A = assentOf(holder, T, ctx, C);
  if (!A) return ans('not met', 'BC-11', qualOf(T), 'no assent of the holder within these Terms is held');
  if (recordOf(T) && point(ctx, A.id) == null) return ans('not shown', '5.9.5', ['as anchored'], `the assent ${A.id}, on which the payer's obligation rests, is not yet anchored to the record the Terms name: nothing counts under them before it is`);
  const invoices = Object.values(ctx.acts).filter((a) => a.type === 'Invoice' && a.serves === A.id);
  const receipts = heldActs(ctx, (a) => a.type === 'Receipt' && invoices.some((i) => i.id === a.answers));
  if (!receipts.length) return ans('not met', 'BC-11', qualOf(T), `no receipt answering an invoice that serves the assent ${A.id} is held`);
  return receipts.map((R) => oneReceipt(R, invoices.find((i) => i.id === R.answers), A, holder, T, ctx, C)).sort((x, y) => weigh(x) - weigh(y))[0];
}
function oneReceipt(R, I, A, holder, T, ctx, C) {
  const m = money(ctx, R.id);
  if (m.proof === 'pending' || m.proof === 'unknown') return ans('unchecked', 'BC-11', [], `the rail Module answers ${m.proof} on ${R.id}'s proof (Money, rule 9): unchecked`);
  if (m.proof === 'invalid') return ans('not met', 'BC-11', qualOf(T), `the rail Module answers invalid on ${R.id}'s proof: the receipt counts for nothing (Money, rule 9)`);
  if (m.rule5 === 'not shown') return ans('not shown', 'BC-11', ['as shown'], `whether ${R.id} counts under Money's rule 5 is not shown (the order against a later pointer)`);
  if (m.rule5 !== 'counts') return ans('not met', 'BC-11', qualOf(T), `${R.id} does not count under Money's rule 5 (the entry paid)`);
  if (!rule4(I)) return ans('not shown', 'BC-11', ['as shown'], `the invoice ${I.id} is invalid by Money's rule 4 (its \`for\` names ${I.for}, its \`payee\` ${I.payee}): the purpose of ${R.id}, which answers it, is not shown, and met is not shown from it (task 18: "where Money answers the purpose not shown, met is not shown from that receipt")`);
  if (!rule7(I, ctx)) return ans('not shown', 'BC-11', ['as shown'], `the invoice ${I.id} is invalid by Money's rule 7 (its signer, ${I.signer}, is neither its payee nor acting for a payee agreement): the purpose of ${R.id}, which answers it, is not shown, and met is not shown from it (task 18, as for rule 4)`);
  if (m.purpose === 'not shown') return ans('not shown', 'BC-11', ['as shown'], `Money answers the payment's purpose not shown (rule 11: no receipt is the payer's): met is not shown from ${R.id} (task 18)`);
  const rot = disownedBy(R, I, ctx);
  if (rot) return ans('disputed', '5.7.7', [], `the payment landed on a pointer its payee disowned: disowned by ${I.payee}, with rotation ${rot.id}; relied on by ${holder}, with ${R.id}${C ? ' and ' + C.id : ''}; neither met nor not met, and neither at fault`);
  if (!R.amount || !I.amount || R.amount.unit !== I.amount.unit || R.amount.value < I.amount.value) return ans('not met', 'BC-11', qualOf(T), `${R.id} does not meet the invoice's amount in its unit (Money, rule 15: an amount in one unit meets no amount in another)`);
  if (recordOf(T)) {
    const naming = heldActs(ctx, (a) => a.type === 'Statement' && a.settlement === R.id); // any that is anchored places it
    const S = (C && C.settlement === R.id) ? C : naming.find((a) => point(ctx, a.id) != null) || naming[0];
    if (!S || point(ctx, S.id) == null) return ans('not shown', '5.9.5', ['as anchored'], `the Statement that names ${R.id} in settlement${S ? ', ' + S.id + ',' : ''} is not yet anchored: a payment takes its place through that Statement (5.10.1)`);
  }
  return ans('met', 'BC-11', recordOf(T) ? ['as anchored'] : [], `a valid receipt ${R.id}, answering ${I.id} which serves ${A.id}, meets the invoice's amount; met with no invoice end (task 18), the payer ${I.payer ? I.payer : 'none in MOR (Money, rule 12)'}`);
}
// the tie's end (5.11.5): every obligation to and from the filling met, at least one having existed, and C after the point
// at which the last was met ('at end'); else 'open' (INFERRED: no order shown reads as open, the protective reading)
function tieAtEnd(holder, C, T, ctx, own) {
  const b = bodyEntry(T, holder, ctx);
  if ((b.to_holder || 'not met') !== 'met') return 'open';
  if (!['met', 'none'].includes(own.answer)) return 'open';
  if (!b.met_by) return 'open';
  return orderAgainst(C, b.met_by, T, ctx) === 'after' ? 'at end' : 'open';
}

// a trace only: a known party the spot's cMIP also names is counted once, as a known party (5.3.2)
const alsoFills = (who, T, ctx) => (T.parties.some((p) => { const k = p.role && held(ctx, p.role.cmip) && ctx.env.spot && ctx.env.spot[p.role.cmip] && ctx.env.spot[p.role.cmip][who]; return k && k.answer === 'valid'; }) ? '; it also fills a spot, and is counted once, as a known party (5.3.2)' : '');
// a trace only (his word of 30 December): under Terms that name a record, it conditions nothing where a copy of the act is held
const statedWhere = (C, T, ctx) => (recordOf(T) && (ctx.env.at_no_keeper || []).includes(C.id) ? `; ${C.id} is at none of the keepers the Terms name, which condition nothing where the Terms name a record: it counts from any copy whose act id the record commits to (5.9.2, 5.9.5)` : '');

// ---- standing (BC-2, KC-2, KC-5; 5.13.1, 5.11.5): the one in whose name it is made is its signer, or the agreement its `for` names ----
function standing(C, T, ctx, KIND) {
  const who = C.for || C.signer;
  if (C.for) {
    const s = signedByAgreement(C, ctx);
    if (s) return { ...s, rule: KIND.standing, ground: `made for ${C.for}: ${s.ground}` };
  }
  const q = recordOf(T) ? ['as anchored'] : [];
  if (T.parties.some((p) => p.signer === who || p.agreement === who)) return ans('shown', KIND.standing, q, C.for ? `a known party (5.13.1): the agreement its \`for\` names, which signs it (5.12.2); it counts in that agreement's name, never in ${C.signer}'s own (5.5.2)` : `a known party (5.13.1)${alsoFills(who, T, ctx)}`);
  let unchecked = false;
  for (const p of T.parties) {
    if (!p.role) continue;
    if (!held(ctx, p.role.cmip)) { unchecked = true; continue; }
    const k = ctx.env.spot && ctx.env.spot[p.role.cmip] && ctx.env.spot[p.role.cmip][who];
    if (k && k.answer === 'valid') {
      if (!held(ctx, T.body && T.body.cmip)) return ans('unchecked', KIND.standing, [], 'a filling the spot\'s cMIP names; the body\'s cMIP is not implemented, so whether the holder\'s own obligations are met, and the standing, are unchecked (5.13.1)');
      const own = ownObligation(who, T, ctx, C);
      const filling = { proof: k.proof, terms: k.terms };
      if (own.answer === 'unchecked') return ans('unchecked', KIND.standing, [], `a filling the spot's cMIP names; the holder's own obligation is unchecked (${own.ground}): the standing is unchecked (5.13.1)`);
      if (own.answer === 'not met') return ans('not shown', KIND.standing, own.qualifiers.length ? own.qualifiers : qualOf(T), `a filling the spot's cMIP (${p.role.cmip}) names, but the body's cMIP answers an obligation of the holder's own not met (${own.ground}): no standing (5.13.1), under the qualifier of the not met it rests on (the frame, §5); the contest is shown`);
      const lean = null; // F1 and Q1 were stand-ins until his word of 29 December (5.13.1: barred only by an obligation answered not met; 5.11.5: the tie ends only once there has been an obligation); struck at DubLaw's check
      if (tieAtEnd(who, C, T, ctx, own) === 'at end') return ans('not shown', '5.11.5', q, `a filling the spot's cMIP names, whose every obligation to and from it was met before ${C.id} (the last at ${bodyEntry(T, who, ctx).met_by}): its tie to the agreement is at an end, and its holder's standing to contest ended with it (5.11.5, 5.13.1); the contest is shown`);
      const extra = { filling }; if (lean) extra.stand_in = lean;
      return ans('shown', KIND.standing, q, `a filling the spot's cMIP (${p.role.cmip}) names (5.13.1), its proof ${JSON.stringify(k.proof)}, the Terms that proof names ${k.terms} (5.11.5); the holder's own obligation: ${own.answer} (5.13.1: none of its own obligations answered not met)`, extra);
    }
    if (k && k.answer === 'unchecked') unchecked = true;
  }
  if (unchecked) return ans('unchecked', KIND.standing, [], 'a spot\'s cMIP is not implemented, or its answer is unchecked (5.13.1)');
  return ans('not shown', KIND.wall, ['as shown'], 'no known party and no filling: not shown as an act of the agreement, naming 5.13.1; the contest is shown, as its signer\'s word');
}

// ---- content (BC-1, KC-1) ----
const amountForm = (a) => a && typeof a === 'object' && !Array.isArray(a) && Object.keys(a).sort().join() === 'unit,value' && isId(a.unit) && Number.isInteger(a.value) && a.value >= 0; // Money's [unit, value]
function buyerContentOk(c) {
  if (!c || typeof c !== 'object' || Array.isArray(c)) return false;
  if (Object.keys(c).some((k) => !['ground', 'asks', 'words'].includes(k))) return false;
  if (!['not_delivered', 'not_as_agreed', 'disputed_pointer', 'other'].includes(c.ground)) return false;
  const asksOk = c.asks === 'refund' || (c.asks && typeof c.asks === 'object' && Object.keys(c.asks).join() === 'amount' && amountForm(c.asks.amount));
  if (!asksOk) return false;
  if ('words' in c && !isId(c.words)) return false;
  return true;
}
function bakerContentOk(c) {
  if (!c || typeof c !== 'object' || Array.isArray(c)) return false;
  if (Object.keys(c).some((k) => !['work', 'asks', 'words'].includes(k))) return false;
  if (!isId(c.work)) return false;
  if (!['stop', 'share'].includes(c.asks)) return false;
  if ('words' in c && !isId(c.words)) return false;
  return true;
}

// ---- the buyer's check (BC-1, BC-3, BC-4): null where it passes, else the answer; the payer is read from the invoice's `payer` ----
function buyerChecks(C, T, ctx) {
  const { acts } = ctx;
  if (!buyerContentOk(C.content)) return ans('not valid', 'BC-1', [], 'content out of form');
  if (!isId(C.settlement)) return ans('not valid', 'BC-3', [], 'what is contested is not named: settlement holds no receipt');
  if (!Array.isArray(C.relies_on) || C.relies_on.length !== 1) return ans('not valid', 'BC-3', [], 'what is contested is not named: relies_on must name exactly one act');
  const A = acts[C.relies_on[0]];
  if (!A) return ans('unchecked', 'BC-3', [], 'the assent relies_on names is not held');
  const isAssent = (A.type === 'Statement' && kindWord(A.kind) === 'assent' && A.terms === T.id) || (A.type === 'Terms' && A.id === T.id);
  const sameName = C.for ? A.for === C.for : (A.signer === C.signer && A.for == null);
  if (!isAssent || !sameName) return ans('not valid', 'BC-3', [], C.for ? 'what is contested is not named: relies_on does not name the assent made for the agreement its `for` names, within these Terms' : 'what is contested is not named: relies_on does not name an assent of the contest\'s signer within these Terms');
  const R = acts[C.settlement];
  if (R && R.type !== 'Receipt') return ans('not valid', 'BC-3', [], 'what is contested is not named: settlement names a held act that is no receipt (5.10.1)');
  if (!R) return ans('unchecked', 'BC-3', [], 'the receipt is not held (5.10.1)');
  if (!isId(R.answers)) return ans('not valid', 'BC-4', [], 'the receipt is not shown to be the payment for this assent: it answers no invoice (Money, rule 13: shown, answering nothing)');
  const I = acts[R.answers];
  if (!I) return ans('unchecked', 'BC-4', [], 'the invoice the receipt answers is not held (Money, rule 13)');
  if (!rule4(I)) return ans('not valid', 'BC-4', [], `the receipt is not shown to be the payment for this assent: its invoice is invalid by Money's rule 4 (its \`for\` names ${I.for}, its \`payee\` ${I.payee}, which is not that root)`, { note: `the invoice ${I.id} is invalid by Money's rule 4` });
  if (!rule7(I, ctx)) return ans('not valid', 'BC-4', [], 'the receipt is not shown to be the payment for this assent: its invoice is invalid by Money\'s rule 7 (its signer is neither its payee nor acting for a payee agreement, `for` naming the root its `payee` names)');
  if (I.serves !== A.id) return ans('not valid', 'BC-4', [], I.serves === T.id ? 'the receipt is not shown to be the payment for this assent: its invoice serves the Terms only' : 'the receipt is not shown to be the payment for this assent: its invoice serves another act');
  if (money(ctx, R.id).purpose === 'not shown') return ans('not shown', 'BC-4', ['as shown'], 'Money answers the payment\'s purpose not shown (rule 11: no receipt is the payer\'s, the invoice naming no `payer`, on a rail whose proof binds no purpose): the receipt is not shown to be the payment for this assent');
  if (C.content.ground === 'disputed_pointer') {
    const rot = disownedBy(R, I, ctx);
    if (!rot) return ans('not shown', 'BC-4', ['as shown'], 'the ground disputed_pointer names a dispute the acts held do not show: no held rotation of the payee leaves out or disowns the pointer paid (5.7.7; Identity, rule 17)');
  }
  return null;
}
const payerOf = (C, ctx) => { const R = ctx.acts[C.settlement]; const I = R && ctx.acts[R.answers]; return I && I.payer ? I.payer : 'none in MOR'; };

// ---- the buyer's matter (BC-1, BC-3, BC-4, BC-5) ----
function buyerMatter(C, T, ctx) {
  const { acts } = ctx;
  const fault = buyerChecks(C, T, ctx);
  if (fault) return fault;
  const R = acts[C.settlement]; const I = acts[R.answers];
  for (const X of Object.values(acts)) {
    if (X.id === C.id || X.type !== 'Statement' || kindCmip(X.kind) !== kindCmip(C.kind) || X.signer !== C.signer || X.terms !== C.terms || X.settlement !== C.settlement) continue;
    if (!shownAfter(C.id, X.id, acts)) continue;
    if (buyerChecks(X, T, ctx)) continue; // an earlier contest that does not pass states no matter
    return ans('shown', 'BC-5', [], `the same matter as ${X.id}, the first contest of this signer on this receipt that passes BC-1, BC-3 and BC-4: it follows it (5.8.4, from naming, no qualifier), and adds nothing, whatever its ground or asks`, { payer: payerOf(C, ctx) });
  }
  const extra = { payer: payerOf(C, ctx) };
  if (C.content.asks && C.content.asks.amount && R.amount && C.content.asks.amount.unit === R.amount.unit && C.content.asks.amount.value > R.amount.value) extra.note = 'asks above what the receipt shows moved: shown as asked (BC-7)';
  if (C.content.ground === 'disputed_pointer') { const rot = disownedBy(R, I, ctx); extra.note = `disputed (5.7.7): disowned by ${I.payee}, with rotation ${rot.id}; relied on by ${C.signer}, with ${R.id} and ${C.id}; neither at fault`; }
  const payerWord = I.payer ? `the payer ${I.payer} (the invoice's \`payer\`, Money rule 12)` : 'no payer in MOR (the invoice names no `payer`, Money rule 12; no refund route counts, rule 16)';
  return ans('valid', 'BC-5', ['as shown'], `the matter: (${R.id}, ${C.content.ground}, ${typeof C.content.asks === 'string' ? C.content.asks : 'amount'}); ${payerWord}; the first such contest, as shown`, extra);
}

// ---- the baker's matter (KC-1, KC-3, KC-4) ----
function bakerMatter(C, T, ctx) {
  const { acts } = ctx;
  if (!bakerContentOk(C.content)) return ans('not valid', 'KC-1', [], 'content out of form');
  if (T.bake != null && C.content.work !== T.bake) return ans('not valid', 'KC-1', [], `not what these Terms are for: work (${C.content.work}) is not the Terms' bake (${T.bake})`);
  if (!Array.isArray(C.relies_on) || C.relies_on.length !== 1) return ans('not valid', 'KC-3', [], 'relies_on must name exactly one act: the signer\'s own act the claim rests on');
  const W = acts[C.relies_on[0]];
  if (!W) return ans('unchecked', 'KC-3', [], 'the act the claim rests on is not held');
  if (!['Text', 'Envelopes'].includes(W.type)) return ans('not valid', 'KC-3', [], 'the act the claim rests on is no Text or Envelopes act (stand-ins.md, "The act a claim rests on")');
  if (W.signer !== C.signer) return ans('not valid', 'KC-3', [], 'the act the claim rests on is not signed by the contest\'s signer');
  const workWord = T.bake != null ? `work is the Terms' bake (${T.bake})` : `work (${C.content.work}) is its signer's word: these Terms carry no bake`;
  return ans('valid', 'KC-4', [], `in form, the claim named (${W.id}); ${workWord}; that its signer made the work, and holds rights in it, is its signer's word: "a bake makes no claim to the work" and the core "never picks between bakes" (5.8.4)`);
}

// ---- whom it reaches (BC-6, KC-6) ----
function reaches(C, T, ctx, KIND) {
  const list = [];
  T.parties.forEach((p, i) => { if (p.signer) list.push(`party ${i + 1}: ${p.signer}`); else if (p.agreement) list.push(`party ${i + 1}: agreement ${p.agreement}`); });
  (T.powers || []).forEach((e, i) => { if (e.sort === 'kind:test-decision') list.push(`the judge under powers, entry ${i + 1} (${e.cmip})`); });
  if (KIND.name === 'buyer' && C.content && C.content.ground === 'disputed_pointer') {
    const R = ctx.acts[C.settlement]; const I = R && ctx.acts[R.answers]; const rot = R && I && disownedBy(R, I, ctx);
    if (rot) list.push(`the one who disowned: ${I.payee}, with rotation ${rot.id}`, `the one who relied: ${C.signer}, with ${R.id} and ${C.id}`);
  }
  return ans('shown', KIND.reaches, [], 'the known parties, and the judge where a decision power is given; for a disputed pointer, the two 5.7.7 names; never another filling\'s holder (5.11.4)', { reaches: list });
}

// ---- which cMIPs may read it (BC-10, KC-9) ----
const READERS = {
  buyer: ['a judge (task 20, a decision kind)', 'a release kind (DubPay\'s)', 'an ending condition (task 21)', 'the body\'s obligation part (task 18)'],
  baker: ['a judge (task 20, a decision kind)', 'an ending condition (task 21)', 'the body\'s obligation part (task 18)'],
};
const readers = (KIND) => ans('shown', KIND.readers, [], KIND.name === 'baker' ? 'each reads the matter, never words; no release kind: the baker\'s contest names no receipt (spec C3, item 23)' : 'each reads the matter, never words', { readers: READERS[KIND.name] });

// ---- every power of the act's sort is asked, for a decision and for a release, as signedByAgreement() asks them for an agreement's
// own signature: "an act counts where the cMIP of any one of them answers valid" (Agreements, §3, `powers`; 5.12.2). Valid, naming
// the one that says so; else unchecked, where one's cMIP is not held, or its answer is unchecked or not given; else not valid ----
function askPowers(act, T, ctx) {
  const powers = (T.powers || []).filter((e) => e.sort === kindCmip(act.kind)).map(({ cmip }) => {
    const isHeld = held(ctx, cmip);
    return { cmip, isHeld, a: (isHeld && ctx.env.power && ctx.env.power[cmip] && ctx.env.power[cmip][act.id]) || null };
  });
  const yes = powers.find((p) => p.a === 'valid');
  const naming = yes ? [yes] : powers;
  return {
    given: powers.length > 0, // whether the Terms give any power of the sort
    held: powers.some((p) => p.isHeld), // whether the cMIP of any of them is held
    answer: yes ? 'valid' : powers.every((p) => p.a === 'not valid') ? 'not valid' : 'unchecked',
    names: naming.map((p) => p.cmip).join(', '),
    said: naming.map((p) => `${p.cmip} ${p.isHeld ? `answers ${p.a || 'nothing'}` : 'is not implemented'}`).join('; '),
  };
}

// ---- a decision under a power of the Terms: the power's answer (by hand in env.power; none given reads as unchecked), "who may
// act under a power being that power's cMIP's answer (task 20)" (5.5.1(b)), and its order against the dissolution (5.5.3) ----
function decision(D, ctx) {
  const { acts, env } = ctx;
  const T = acts[D.terms];
  const power = askPowers(D, T, ctx);
  if (!power.held) return ans('unchecked', 'Agreements, §5', [], 'the decision power\'s cMIP (task 20) is not implemented: whether the decision counts is unchecked');
  if (recordOf(T) && point(ctx, D.id) == null) return ans('not shown', '5.9.5', ['as anchored'], 'the decision is not anchored to the record the Terms name: not shown, as anchored (5.5.3)');
  const given = power.answer === 'unchecked' ? null : power.answer;
  const d = env.dissolved;
  if (d && d.by && d.by.length) {
    const at = d.at || d.by[d.by.length - 1];
    let o;
    if (recordOf(T)) o = orderAgainst(D, at, T, ctx);
    else o = d.by.every((e) => shownAfter(D.id, e, acts)) ? 'after' : shownAfter(at, D.id, acts) ? 'before' : 'not shown';
    if (o === 'not anchored') return ans('not shown', '5.9.5', ['as anchored'], 'the decision is not anchored to the record the Terms name: not shown, as anchored (5.5.3)');
    if (o === 'after') return ans('not valid', '5.5.3', qualOf(T), `shown after the act at which the dissolution stands (${at}, 5.4.3): an act made through the power of a dissolved agreement after the dissolution is not valid, with that reason`);
    if (o === 'before' && given) return ans(given, '5.5.3', qualOf(T), `shown before the act at which the dissolution stands (${at}), and the power's cMIP ${power.names} answers ${given} on it (task 20)`);
    if (o === 'before') return ans('unchecked', '5.5.3', qualOf(T), `shown before the act at which the dissolution stands (${at}): it counts where the power's cMIP answers valid; that answer is the judge's cMIP's (task 20), not written here`);
    return ans('not shown', '5.5.3', ['as shown'], 'nothing shows its order against the dissolution: not shown as counting through those Terms, and nothing more');
  }
  if (given) return ans(given, '5.5.3', recordOf(T) ? ['as anchored'] : [], `not dissolved, and the power's cMIP ${power.names} answers ${given} on it (task 20)`);
  return ans('unchecked', '5.5.3', [], 'not dissolved: whether it counts under its power is the judge\'s cMIP\'s (task 20), not written here');
}

// ---- the party in whose name C is made, as a position of T.parties (for a decision's `favours`) ----
function positionOf(C, T, ctx) {
  const who = C.for || C.signer;
  const i = T.parties.findIndex((p) => p.signer === who || p.agreement === who);
  if (i >= 0) return i;
  return T.parties.findIndex((p) => p.role && ctx.env.spot && ctx.env.spot[p.role.cmip] && ctx.env.spot[p.role.cmip][who] && ctx.env.spot[p.role.cmip][who].answer === 'valid');
}
// a release by the one owed (spec C3, item 24): counts only under a power of its sort, any one of them, only on a contest with
// standing, and, where the Terms name a record, only once anchored to it, as a decision does (5.9.5; BC-9); each is read alone
function releases(C, T, ctx, standAns) {
  const who = C.for || C.signer;
  return heldActs(ctx, (a) => a.type === 'Statement' && kindCmip(a.kind) === 'kind:test-release' && (a.for ? a.for === who : a.signer === who) && (a.relies_on || []).includes(C.id)).map((L) => oneRelease(L, T, ctx, standAns));
}
function oneRelease(L, T, ctx, standAns) {
  if (standAns.answer !== 'shown') return { L, word: 'shown', why: 'the contest has no standing' };
  const power = askPowers(L, T, ctx);
  if (!power.given) return { L, word: 'shown', why: 'the Terms give no power of its sort' };
  if (!power.held) return { L, word: 'unchecked', why: `the power's cMIP ${power.said}` };
  if (recordOf(T) && point(ctx, L.id) == null) return { L, word: 'not shown', why: 'it is not yet anchored to the record the Terms name' };
  return { L, word: power.answer === 'not valid' ? 'shown' : power.answer, why: `the power's cMIP ${power.said}` };
}

// ---- BC-9, the body part: the contest as an obligation (the buyer's text, part 8a, which governs) ----
function obligation(C, T, ctx, KIND, matterAns, standAns) {
  const { acts } = ctx;
  if (KIND.name === 'baker') return ans('not shown', 'KC-9', [], 'the baker\'s kind opens no obligation (no BC-9)');
  const body = T.body && T.body.cmip; const isHeld = held(ctx, body);
  const win = T.body && T.body.params ? T.body.params.contest_window : undefined;
  if (win != null && !recordOf(T)) {
    if (!isHeld) return ans('unchecked', '5.9.4', [], 'the body\'s cMIP is not held: its declaration of what it needs is not read, and the question is unchecked');
    return ans('invalid', '5.9.4', [], `the body's cMIP ${body} needs a record where contest_window is set, and these Terms name none: the Terms are invalid, naming the need and the cMIP`);
  }
  if (!isHeld) return ans('unchecked', '5.1.2', [], 'the body\'s cMIP is not implemented: unchecked for every obligation, and for the dissolution that rests on them');
  const who = C.for || C.signer;
  const known = T.parties.some((p) => p.signer === who || p.agreement === who);
  let filling = null; let unchecked = false;
  if (!known) for (const p of T.parties) {
    if (!p.role) continue;
    if (!held(ctx, p.role.cmip)) { unchecked = true; continue; }
    const k = ctx.env.spot && ctx.env.spot[p.role.cmip] && ctx.env.spot[p.role.cmip][who];
    if (k && k.answer === 'valid') filling = k; else if (k && k.answer === 'unchecked') unchecked = true;
  }
  if (C.for && standAns.answer === 'unchecked') return ans('unchecked', 'BC-9', [], `made for ${C.for}: ${standAns.ground}`);
  if (C.for && standAns.answer !== 'shown' && !standAns.rule.startsWith('5.11')) return ans('not shown', 'BC-9', ['as shown'], `made for ${C.for}, which is not shown to have signed it: no obligation is read from it`);
  if (!known && !filling) return unchecked ? ans('unchecked', 'BC-9', [], 'whether the holder fills a spot is unchecked') : ans('not shown', 'BC-9', ['as shown'], 'only a contest by a known party, or by the holder of a filling the spot\'s cMIP names, is an obligation: this one is neither');
  if (matterAns.answer !== 'valid') return ans('not shown', 'BC-9', ['as shown'], 'not a valid contest of this kind (BC-1, BC-3, BC-4): no obligation is read from it');
  if (filling) {
    const b = bodyEntry(T, who, ctx);
    if (b.to_holder === 'met' && b.met_by && orderAgainst(C, b.met_by, T, ctx) === 'after') return ans('not shown', '5.11.5', qualOf(T), `after the point at which the last obligation to and from the holder was answered met (${b.met_by}): the tie is at an end, and the part reads no obligation from a contest made after it`);
  }
  if (afterEnding(C, T, ctx)) return ans('not shown', 'BC-9', qualOf(T), 'shown after the act at which the dissolution stands (5.4.3): the contest is shown, and the part reads no obligation from it (5.4.4, 5.8.1)', { note: 'after the dissolution: no obligation opens' });
  const Ds = heldActs(ctx, (X) => X.type === 'Statement' && kindCmip(X.kind) === 'kind:test-decision' && (X.relies_on || []).includes(C.id));
  // nothing counts under Terms that name a record before it is anchored, a decision or a release included (5.9.5), a window set or
  // none; then the window first: a contest anchored outside it is no obligation, and a decision on it decides nothing
  const assent = C.relies_on[0]; const a0 = point(ctx, assent); const a1 = point(ctx, C.id);
  if (recordOf(T) && (a0 == null || a1 == null)) return ans('not shown', '5.9.5', ['as anchored'], `the contest or the assent it names is not yet anchored to the record: nothing counts under Terms that name a record before it is anchored, a decision or a release included${win != null ? '; its place in the window is not shown' : ''}`);
  if (win != null) {
    if (a1 < a0 || a1 > a0 + win) return ans('not shown', 'BC-9', ['as anchored'], `anchored outside contest_window of the assent's anchoring (${assent}, ${a0} to ${a0 + win}, both included): no obligation is read from it`, Ds.length ? { note: Ds.map((D) => `a decision ${D.id} is held and decides nothing: the contest is anchored outside contest_window and is no obligation`).join('; ') } : {});
  }
  // decided? `favours` is read only where a decision counts under its power, and one that favours no one, a judge declining, decides
  // nothing: it is no decision against the contest, which stays undecided (BC-9). Any decision that decides and any release that
  // counts is taken, not the first found; those that decide or count for nothing are named beside the answer where none does
  const rels = releases(C, T, ctx, standAns); const rel = rels.find((r) => r.word === 'valid');
  const decs = Ds.map((D) => ({ D, dec: decision(D, ctx) })); const counting = decs.filter((x) => x.dec.answer === 'valid').map((x) => x.D);
  const deciding = counting.filter((D) => D.content && D.content.favours != null);
  const q = qualOf(T);
  const notes = [];
  if (deciding.length) {
    const pos = positionOf(C, T, ctx);
    // where two that count disagree, the one for the contest is read and it stays open (BC-9; no case holds two that count)
    const won = deciding.find((D) => D.content.favours === pos);
    if (!won) { const D = deciding[0]; return ans('met', 'BC-9', q, `decided against the contest by ${D.id} (favours party ${D.content.favours + 1}, not party ${pos + 1}): met, ground the decision`); }
    if (rel) return ans('met', 'BC-9', q, `decided for the contest by ${won.id}, then released by the one owed (${rel.L.id}) under the Terms' power: met, ground the release`);
    return ans('not met', 'BC-9', q, `decided for the contest by ${won.id} (favours party ${pos + 1}): not met until a receipt the refund's cMIP reads shows the amount paid, or the release of the one owed; ground the decision`);
  }
  // a release that counts gives met whichever way a decision not yet checked falls: nothing here depends on the unchecked answer
  const unread = decs.find((x) => x.dec.answer === 'unchecked');
  if (rel) return ans('met', 'BC-9', q, `released by the one owed (${rel.L.id}) under the Terms' power (${rel.why}): met, ground the release${unread ? `; a decision ${unread.D.id} is held and not yet checked, and what it would say cannot take back a release` : ''}`);
  if (unread) return ans('unchecked', 'BC-9', [], `a decision ${unread.D.id} is held, and whether it counts under its power is unchecked (${unread.dec.ground}): an answer that depends on an unchecked answer is unchecked (the frame, §5)`);
  for (const { D, dec } of decs) notes.push(`a decision ${D.id} is held and decides nothing: ${dec.answer === 'valid' ? 'it counts under its power and favours no one' : `its counting under its power is ${dec.answer}`}`);
  const open = rels.find((r) => r.word === 'unchecked');
  if (open) return ans('unchecked', 'BC-9', [], `a release ${open.L.id} is held and ${open.why}`);
  for (const r of rels) notes.push(`a release ${r.L.id} is held and counts for nothing: ${r.why}`);
  const heldNote = notes.length ? { note: notes.join('; ') } : {};
  if (!recordOf(T)) return ans('not met', 'BC-9', ['as shown'], 'no record and no window: an open obligation not met until a decision or the release of the one owed; the agreement is not dissolved (5.4.3)', heldNote);
  if (win == null) return ans('not met', 'BC-9', q, 'no window set: undecided, an open obligation not met; the agreement is not dissolved (5.4.3)', heldNote);
  return ans('not met', 'BC-9', ['as anchored'], `undecided, anchored inside contest_window of the assent's anchoring (${assent}, ${a0} to ${a0 + win}, both included): an open obligation not met; the agreement is not dissolved (5.4.3)`, heldNote);
}

// ---- BC-11 as a question of its own: the payer's own obligation, for the one in whose name the contest is made; where none is
// read, not shown, as BC-9 answers where it reads none ----
function paid(C, T, ctx) {
  if (!held(ctx, T.body && T.body.cmip)) return ans('unchecked', '5.1.2', [], 'the body\'s cMIP is not implemented: unchecked for every obligation');
  const own = ownObligation(C.for || C.signer, T, ctx, C);
  return own.answer === 'none' ? ans('not shown', 'BC-11', ['as shown'], `no obligation of the payer's is read: ${own.ground}`) : own;
}

// ---- one question ----
const COUNTING = new Set(['counts', 'obligation', 'paid', 'decision']);
function answer(q, ctx, KIND) {
  const { acts } = ctx;
  const C = acts[q.act];
  if (q.question === 'readers') return readers(KIND);
  if (q.question === 'decides') return ans('not shown', KIND.never, [], 'the contest decides nothing, moves and holds nothing, and changes no answer of the Agreements part (5.13.1): a constant of the text, not a computation');
  const b = beneath(C, ctx);
  if (b && (!b.counting || COUNTING.has(q.question))) { const { counting, ...rest } = b; return rest; }
  if (q.question === 'decision') return decision(C, ctx);
  const T = acts[C.terms];
  if (q.question === 'reaches') return reaches(C, T, ctx, KIND);
  const s = standing(C, T, ctx, KIND);
  if (q.question === 'counts' && s.answer === 'shown') s.ground += statedWhere(C, T, ctx);
  if (q.question === 'counts') return (s.answer === 'shown' && afterEnding(C, T, ctx)) ? { ...s, rule: KIND.after, ground: s.ground + '; after the ending (5.8.4; 5.4.3): a contest is made within any agreement, dissolved or not, and the dissolution excepts it (5.13.1, 5.4.4): still shown, and counts by standing' } : s;
  const m = KIND.name === 'buyer' ? buyerMatter(C, T, ctx) : bakerMatter(C, T, ctx);
  if (q.question === 'matter') return m;
  if (q.question === 'obligation') return obligation(C, T, ctx, KIND, m, s);
  if (q.question === 'paid') return paid(C, T, ctx);
  throw new Error(`unknown question ${q.question}`);
}

const same = (x, y) => JSON.stringify([...(x || [])].sort()) === JSON.stringify([...(y || [])].sort());
function compare(got, q) {
  return got.answer === q.answer && got.rule === q.rule && same(got.qualifiers, q.qualifiers)
    && (q.reaches ? same(got.reaches, q.reaches) : true) && (q.readers ? same(got.readers, q.readers) : true)
    && (q.note ? got.note === q.note : !got.note)
    && (q.filling ? JSON.stringify(got.filling) === JSON.stringify(q.filling) : !got.filling)
    && (q.stand_in ? got.stand_in === q.stand_in : !got.stand_in)
    && (q.payer ? got.payer === q.payer : true);
}

// ---- one case ----
function run(V, cas) {
  const acts = {};
  for (const a of cas.acts) acts[a.id] = a;
  const env = { ...V.env_defaults, ...(cas.env || {}) };
  const ids = new Set(V.identifiers || []);
  const ctx = { acts, env, isIdentity: (x) => typeof x === 'string' && ids.has(x) };
  const KIND = V.kind === 'kind:test-buyers-contest'
    ? { name: 'buyer', standing: 'BC-2', wall: 'BC-2', reaches: 'BC-6', readers: 'BC-10', after: 'BC-8', never: 'BC-7' }
    : { name: 'baker', standing: 'KC-2', wall: 'KC-5', reaches: 'KC-6', readers: 'KC-9', after: 'KC-8', never: 'KC-7' };
  return cas.expect.map((q) => { const got = answer(q, ctx, KIND); return { q, got, ok: compare(got, q) }; });
}

const print = (cas, r) => {
  const qual = r.got.qualifiers.length ? ` (${r.got.qualifiers.join(', ')})` : '';
  const tags = [r.got.stand_in ? `stand-in ${r.got.stand_in}` : '', r.got.payer ? `payer ${r.got.payer}` : ''].filter(Boolean).join('; ');
  console.log(`${r.ok ? 'MATCH' : 'DIFFER'}  ${cas.id} [${r.q.question} ${r.q.act || ''}]: ${r.got.answer}${qual}, ${r.got.rule}: ${r.got.ground}${r.got.note ? ' / ' + r.got.note : ''}${tags ? ' / ' + tags : ''}`);
  if (!r.ok) console.log(`        expected: ${r.q.answer} (${(r.q.qualifiers || []).join(', ')}), ${r.q.rule}${r.q.note ? ' / ' + r.q.note : ''}${r.q.stand_in ? ' / stand-in ' + r.q.stand_in : ''}${r.q.payer ? ' / payer ' + r.q.payer : ''}`);
};

let total = 0; let matched = 0; const allWords = new Set(); const lines = []; const files = {};
for (const f of FILES) {
  const V = JSON.parse(readFileSync(f, 'utf8'));
  files[V.kind] = V;
  let n = 0; let m = 0; let nq = 0; let mq = 0; const words = new Set(); const rules = new Set(); const standIns = {};
  console.log(`\n# ${V.title} (${f})`);
  for (const cas of V.cases) {
    const res = run(V, cas);
    n += 1; if (res.every((r) => r.ok)) m += 1; nq += res.length; mq += res.filter((r) => r.ok).length;
    for (const r of res) { words.add(r.got.answer); rules.add(r.got.rule); if (r.got.stand_in) standIns[r.got.stand_in] = (standIns[r.got.stand_in] || 0) + 1; print(cas, r); }
  }
  total += n; matched += m; words.forEach((w) => allWords.add(w));
  const si = Object.entries(standIns).map(([k, v]) => `${k}: ${v}`).join(', ');
  lines.push(`${V.text}: ${n} cases, ${m} match (${nq} questions, ${mq} match); words given: ${[...words].sort().join(', ')}; rules named: ${[...rules].sort().join(', ')}${si ? `; answers resting on a stand-in's lean: ${si}` : ''}`);
}

// ---- the four probes of draft 2's stranger's read, as cases of the checker's own, built from the buyer's first case ----
let probesRun = 0; let probesMatch = 0;
const B = files['kind:test-buyers-contest'];
if (B) {
  console.log('\n# The read\'s four probes, as the checker\'s own cases');
  const base = B.cases.find((c) => c.id === 'b-filling-counts');
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const probes = [];
  { // A: a malformed first contest, then a well-formed second on the same receipt (BC-5)
    const c = clone(base); c.id = 'probe A';
    const C1 = c.acts.find((a) => a.id === 'C1'); delete C1.content.ground;
    c.acts.push({ ...clone(C1), id: 'C1b', previous: ['C1'], content: { ground: 'not_delivered', asks: 'refund' } });
    c.env = { anchor: { T1: 10, A0: 15, A1: 20, C1: 60, C1b: 61 } };
    c.expect = [{ question: 'matter', act: 'C1', answer: 'not valid', rule: 'BC-1', qualifiers: [] }, { question: 'matter', act: 'C1b', answer: 'valid', rule: 'BC-5', qualifiers: ['as shown'] }];
    probes.push(c);
  }
  { // B: a contest before the act at which the dissolution stands: BC-2, never BC-8
    const c = clone(base); c.id = 'probe B';
    c.acts.push({ id: 'W2', type: 'Text', signer: 'lena.test' }, { id: 'T2', type: 'Terms', signer: 'lena.test', previous: [], parties: [{ signer: 'lena.test' }, { signer: 'tom.test' }], authors: [0], body: { text: 'W2', cmip: 'fp:k1-words-test', params: {} }, closing_pointer: ['T1'] }, { id: 'A9', type: 'Statement', signer: 'tom.test', terms: 'T2', kind: 'assent', previous: [] });
    c.env = { dissolved: { by: ['T2', 'A9'], at: 'A9' }, anchor: { T1: 10, A0: 15, A1: 20, C1: 60, T2: 65, A9: 70 } };
    c.expect = [{ question: 'counts', act: 'C1', answer: 'shown', rule: 'BC-2', qualifiers: ['as anchored'], filling: { proof: ['A1'], terms: 'T1' } }];
    probes.push(c);
  }
  { // C: an invoice signed by another, its `for` an identity: invalid by Money's rule 7
    const c = clone(base); c.id = 'probe C';
    const I1 = c.acts.find((a) => a.id === 'I1'); I1.signer = 'mallory.test'; I1.for = 'lena.test';
    c.expect = [{ question: 'matter', act: 'C1', answer: 'not valid', rule: 'BC-4', qualifiers: [] }];
    probes.push(c);
  }
  { // D: the contested Terms not held (5.1.4)
    const c = clone(base); c.id = 'probe D';
    c.acts = c.acts.filter((a) => a.id !== 'T1');
    c.expect = [{ question: 'counts', act: 'C1', answer: 'unchecked', rule: '5.1.4', qualifiers: [] }, { question: 'matter', act: 'C1', answer: 'unchecked', rule: '5.1.4', qualifiers: [] }];
    probes.push(c);
  }
  for (const c of probes) {
    let res;
    try { res = run(B, c); } catch (e) { console.log(`THREW  ${c.id}: ${e.message}`); probesRun += 1; continue; }
    probesRun += 1; if (res.every((r) => r.ok)) probesMatch += 1;
    for (const r of res) print(c, r);
  }
}

// ---- two planted wrong expectations: each must print DIFFER (nothing on disk is changed) ----
let planted = 0; let caught = 0;
const plant = (V, id, change, label) => {
  if (!V) return;
  const c = JSON.parse(JSON.stringify(V.cases.find((x) => x.id === id)));
  c.id = `${id} (planted: ${label})`; c.expect = [change(c.expect[0])];
  const r = run(V, c)[0]; planted += 1; if (!r.ok) caught += 1;
  console.log(`${r.ok ? 'NOT CAUGHT' : 'CAUGHT'}  ${c.id} [${c.expect[0].question} ${c.expect[0].act}]: expected ${c.expect[0].answer}, ${c.expect[0].rule} (${c.expect[0].qualifiers.join(', ')}), got ${r.got.answer}, ${r.got.rule} (${r.got.qualifiers.join(', ')})`);
};
console.log('\n# Planted wrong expectations');
plant(B, 'b-stranger', (q) => ({ ...q, rule: 'BC-5' }), 'the rule BC-2 changed to BC-5, the word kept');
plant(files['kind:test-bakers-contest'], 'k-claimant-filling', (q) => ({ ...q, rule: 'KC-5' }), 'a filling\'s standing named KC-5, as draft 2 named it');

console.log('\n# Summary (a count of cases: text against vectors, not a check of the core)');
for (const l of lines) console.log(l);
console.log(`ALL: ${total} cases, ${matched} match; answer words given: ${[...allWords].sort().join(', ')}; probes: ${probesRun}, match: ${probesMatch}; planted wrong expectations: ${planted}, caught: ${caught}`);
process.exit(matched === total && probesMatch === probesRun && caught === planted ? 0 : 1);
