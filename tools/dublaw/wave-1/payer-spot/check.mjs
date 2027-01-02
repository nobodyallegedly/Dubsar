// The buyer's spot, draft 2 (task 22, Spot; the payer's spot of an order): the vectors' checker.
// It checks that the text (reports/dublaw/wave-1/P1/buyer-spot-draft-2.md, rules BS-1 to BS-12) and its vectors agree.
// It is NOT a verifier of the core: it applies that text's rules as code, with the rewrite's rules 5.1.1, 5.1.4, 5.3.1, 5.3.2,
// 5.4.2(e), 5.4.3, 5.4.4, 5.5.1, 5.6.1, 5.6.2, 5.7.2, 5.7.4, 5.7.6, 5.7.7, 5.8.3, 5.8.4, 5.9.2, 5.9.4, 5.9.5, 5.10.1, 5.10.2,
// 5.11.1 to 5.11.5, 5.12.2 and 5.13.1, Money's rules 4, 5, 7, 8, 9, 11, 12, 13 and 15, Development's rule 8 and the frame's §4 and
// §5 beneath, as shortcuts over JSON, never over bytes.
// Every answer of another socket (the body's words, a power's, a named completion's, the ending condition's, the anchoring's,
// Money's rail Module) is an input given by hand in the vectors' env; the checker computes none of them, save two defaults of
// the core: the completion's (5.3.1) and, for the question `ending` alone, the ending condition's (5.4.2(e)).
// A count it prints says that text and vectors agree, nothing more (docs/dubs/common.md: a count is not a check).
// Built on the MIR's rewrite (MOR main dcde58a7, docs/mir/next/MIR.md, sha256 f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d), a draft, not a frozen core.
// This version of agreements is not to be used bare. Big warning needs to be placed on it. (Nobody, allegedly)
// Draft 1's checker is tools/dublaw/launch-set/buyer-spot/check.mjs, untouched: it reads draft 26's field names. This one reads
// the rewrite's: the role in `role`, the record in place of the clock (as anchored in place of per clock), the payment from
// Money's own acts in place of a stand-in, an agreement as a holder, and no counter signature.
// Usage, from the repository root: node tools/dublaw/wave-1/payer-spot/check.mjs [vector files...]; exit 0 only where all pass.
// No dependency. Author: Nobody, allegedly. This script: MIT or Apache 2.0, at your choice (README.md, tools); the text: CC BY 4.0.
import { readFileSync } from 'node:fs';

const FILES = process.argv.slice(2).length ? process.argv.slice(2) : ['reports/dublaw/wave-1/P1/vectors/buyer-spot.json'];

// the closed list (the frame, §5): the words an answer may be, and the qualifiers it may carry
const WORDS = ['valid', 'not valid', 'invalid', 'not an act', 'not an Agreements act', 'unchecked', 'not shown', 'shown', 'fork', 'disputed', 'dissolved', 'not dissolved', 'met', 'not met', 'settled', 'not settled'];
const QUALIFIERS = ['as shown', 'as anchored', 'per anchoring', 'relied on, set aside'];

const ans = (answer, rule, qualifiers = [], ground = '', extra = {}) => ({ answer, rule, qualifiers, ground, ...extra });
const isId = (x) => typeof x === 'string' && x.length > 0; // an act id, as a test name (stand-ins.md, "The test identities")
const isFingerprint = (x) => isId(x) && x.startsWith('fp:'); // a test name standing for a specification act's id
const isAssent = (a) => a.type === 'Statement' && a.kind === 'assent';
const json = (x) => JSON.stringify(x ?? null);
const prevOf = (a) => (Array.isArray(a.previous) && a.previous.length ? a.previous[0] : null);
const held = (ctx, cmip) => (ctx.env.cmips_held || []).includes(cmip);
const recordOf = (T) => (T && isId(T.anchoring) ? T.anchoring : null);
const point = (ctx, id) => (ctx.env.anchor && ctx.env.anchor[id] != null ? ctx.env.anchor[id] : null);
const qualOf = (T) => (recordOf(T) ? ['as anchored'] : ['as shown']);
const party = (p) => `party ${p + 1}`; // positions count from 0 in the bytes and are displayed from 1 (the frame, Appendix B)
// always in the order of the act ids, so that no answer turns on the file's order (the frame, §5: "A verifier MUST answer alike")
const heldActs = (ctx, test) => Object.values(ctx.acts).filter(test).sort((a, b) => (a.id < b.id ? -1 : 1));
const on = (ctx, rule) => !ctx.off.has(rule); // the probe below switches one rule off at a time

// ---- knots (5.8.1, 5.8.3): B is shown after A where fields of held acts lead from B back to A ----
const KNOT_FIELDS = ['terms', 'previous', 'relies_on', 'settlement', 'resolves', 'continues', 'for', 'closing_pointer', 'answers', 'serves'];
function shownAfter(b, a, acts) {
  const seen = new Set(); const stack = [b];
  while (stack.length) {
    const x = stack.pop(); if (seen.has(x)) continue; seen.add(x);
    const act = acts[x]; if (!act) continue;
    for (const f of KNOT_FIELDS) for (const n of [].concat(act[f] ?? [])) { if (n === a) return true; stack.push(n); }
  }
  return false;
}
// two proofs, by the record where the Terms name one, and at one point by knots, the made-up Module ordering nothing within a point (the anchoring cMIP, rules 14 and 19)
function order(P, Q, T, ctx) {
  if (recordOf(T) && P.at !== Q.at) return P.at < Q.at ? 'before' : 'after';
  if (P.acts.some((x) => Q.acts.some((y) => shownAfter(x, y, ctx.acts)))) return 'after';
  if (Q.acts.some((y) => P.acts.some((x) => shownAfter(y, x, ctx.acts)))) return 'before';
  return 'not shown';
}

// ---- forks of a signer's line within one agreement (5.6.2, 5.7.1, 5.7.2, 5.7.4). Under Terms that name a record there is
// none: "an act not anchored where the Terms name a record is no tip, and two anchored acts are no fork" (5.7.2) ----
function forkUnder(id, T, ctx) { // walks back by `previous`: the fork the act is a tip of, or is built on, or null
  if (recordOf(T)) return null;
  const within = heldActs(ctx, (a) => a.type === 'Statement' && a.terms === T.id);
  for (let a = ctx.acts[id], seen = new Set(); a && a.type === 'Statement' && !seen.has(a.id); a = ctx.acts[prevOf(a)]) {
    seen.add(a.id);
    if (a.kind === 'resolve') continue;
    const tips = within.filter((x) => x.signer === a.signer && x.kind !== 'resolve' && prevOf(x) === prevOf(a)).map((x) => x.id);
    if (tips.length < 2) continue;
    const resolve = within.find((x) => x.kind === 'resolve' && x.signer === a.signer && prevOf(x) === prevOf(a) && tips.every((t) => (x.resolves || []).includes(t)) && tips.includes(x.continues));
    return { signer: a.signer, tips, on: a.id, resolve };
  }
  return null;
}

// ---- the completion (task 19). Empty socket: the default of 5.3.1, an assent in the name of every party named as a signer,
// the publishing act for the signer of the Terms. An assent carrying `role` is a filling's and not the party's own signature
// (5.11.3; the guard on `role` of the endings' texts). With a record, an assent counts only once anchored (5.9.5) ----
function notComplete(T, ctx) {
  if (T.completion) {
    const a = held(ctx, T.completion.cmip) ? (ctx.env.completion || {})[T.id] : 'unchecked';
    if (a === 'valid') return null;
    if (a === 'not shown') return ans('not shown', '5.3.1', qualOf(T), `the Terms ${T.id} are not shown complete, as their completion's cMIP answers`);
    return ans('unchecked', 'BS-4', [], `whether ${T.id} is complete is unchecked: the cMIP its completion names, ${T.completion.cmip}, is not implemented, or its answer is not held`);
  }
  const lacking = T.parties.filter((p) => p.signer && p.signer !== T.signer
    && !heldActs(ctx, (a) => isAssent(a) && a.terms === T.id && a.signer === p.signer && a.for == null && a.role == null && (!recordOf(T) || point(ctx, a.id) != null)).length).map((p) => p.signer);
  if (!lacking.length) return null;
  return ans('not shown', '5.3.1', qualOf(T), `the Terms ${T.id} are not shown complete (5.3.1, by default): no assent of ${lacking.join(', ')} as a party is held${recordOf(T) ? ' and anchored' : ''}; every question under them is not shown with this reason`, { lacking });
}

// ---- the Terms, before any act is read: what the core answers, and what this cMIP needs (parts 5 and 6 of the text) ----
const WORDS_HOLDS = ['one', 'many']; const WORDS_ADMITS = ['signers', 'agreements', 'both'];
function parameterFault(k) {
  if (!k || typeof k !== 'object' || Array.isArray(k)) return 'the parameters are no map';
  const unknown = Object.keys(k).find((x) => !['holds', 'count', 'until', 'admits'].includes(x));
  if (unknown) return `a parameter this cMIP does not take, \`${unknown}\``;
  if (!WORDS_HOLDS.includes(k.holds)) return '`holds` is not one of `one`, `many`';
  if ('count' in k && (k.holds !== 'many' || !Number.isInteger(k.count) || k.count < 1)) return '`count` is a whole number, 1 or more, and only with `many`';
  if ('admits' in k && !WORDS_ADMITS.includes(k.admits)) return '`admits` is not one of `signers`, `agreements`, `both`';
  return null;
}
const countOf = (k) => (k.holds === 'one' ? 1 : k.count ?? Infinity);
const needsRecord = (k) => k.holds === 'one' || k.count != null || k.until != null;
function termsAnswer(T, p, ctx) {
  const s = T.parties[p].role;
  if (!isFingerprint(s.cmip)) return ans('invalid', '5.1.1', [], `the cMIP of ${party(p)}'s spot is not named by fingerprint: the Terms are invalid`);
  if (!held(ctx, s.cmip)) return ans('unchecked', '5.11.1', [], `the spot's cMIP, ${s.cmip}, is not implemented: unchecked for every filling of it`);
  const spec = (ctx.env.spec || {})[s.cmip];
  if (spec && !(spec.tasks || []).includes(22)) return ans('invalid', 'Development, rule 8', [], `the cMIP ${s.cmip} is held and its specification act declares no task 22 (field 2): the Terms that name it in a spot socket are invalid`);
  const fault = parameterFault(s.params);
  if (fault) return ans('invalid', '5.9.4', [], `the spot socket carries parameters this cMIP does not take: ${fault}`);
  if (needsRecord(s.params) && !recordOf(T)) return ans('invalid', '5.9.4', [], 'the parameters set `until` or `count`, or `holds` is `one`, and the Terms name no record: they do not supply what this cMIP needs');
  if (T.keeper && !recordOf(T) && ctx.env.keepers_unreachable) return ans('unchecked', '5.11.4', [], `a keeper the Terms name cannot be reached (${T.keeper.join(', ')}): the filling is unchecked, the copies held shown as evidence (5.9.2)`);
  if (recordOf(T) && !ctx.env.anchoring_module_held) return ans('unchecked', '5.9.5', [], `the Module that reads ${recordOf(T)} gives no answer: the question is unchecked`);
  if (on(ctx, 'BS-4')) { const nc = notComplete(T, ctx); if (nc) return nc; }
  if (recordOf(T) && point(ctx, T.id) == null) return ans('not shown', '5.9.5', ['as anchored'], `the Terms ${T.id} name a record and are not yet anchored to it: nothing counts under them`);
  return null;
}

// ---- a power of an agreement's Terms (5.5.1(b), 5.12.2; task 20, by hand in env.power): null where they give none of the sort ----
function powerAnswer(X, sort, id, ctx) {
  const entries = (X.powers || []).filter((e) => json(e.sort) === json(sort));
  if (!entries.length) return null;
  let open = null;
  for (const e of entries) {
    const a = held(ctx, e.cmip) ? ((ctx.env.power || {})[e.cmip] || {})[id] : 'unchecked';
    if (a === 'valid') return { answer: 'valid', cmip: e.cmip };
    if (a !== 'not valid') open = e.cmip;
  }
  return open ? { answer: 'unchecked', cmip: open } : { answer: 'not valid', cmip: entries.map((e) => e.cmip).join(', ') };
}
// how the agreement an assent is made for signs it: {acts} where it has signed, else the answer. Its own Terms are read one
// level (5.12.1); its dissolution is not modelled: it is read as not dissolved.
const SIGNING = ['terms', 'kind', 'content', 'settlement', 'resolves', 'continues', 'role', 'for']; // 5.12.2: fields 1, 2, 3, 9, 10, 11, 12, and `for`
function signedFor(a, ctx) {
  const X = ctx.acts[a.for];
  if (!X) return ans('unchecked', '5.12.2', [], `the Terms its \`for\` names, ${a.for}, are not held`);
  const nc = notComplete(X, ctx);
  if (nc) return nc.answer === 'unchecked' ? ans('unchecked', '5.12.2', [], nc.ground) : ans('not shown', '5.12.2', ['as shown'], `the Terms its \`for\` names, ${X.id}, are not shown complete: no act counts in the agreement's name (5.3.1, 5.5.1(b))`);
  const w = powerAnswer(X, 'assent', a.id, ctx);
  if (w && w.answer === 'valid') return { acts: [a.id], how: `under a power of its Terms of sort \`assent\`, as ${w.cmip} answers` };
  if (w && w.answer === 'unchecked') return ans('unchecked', '5.12.2', [], `the power's cMIP, ${w.cmip}, is not implemented, or its answer is not held`);
  if (w) return ans('not valid', '5.12.2', [], `no power of ${X.id} of sort \`assent\` answers valid of ${a.id} (${w.cmip})`);
  const acts = [];
  for (const p of X.parties.filter((q) => q.signer)) {
    const one = heldActs(ctx, (b) => b.type === 'Statement' && b.signer === p.signer && SIGNING.every((f) => json(b[f]) === json(a[f])));
    if (!one.length) return ans('not shown', '5.12.2', ['as shown'], `${X.id} gives no power of sort \`assent\` and signs by every one of its signers, one signing being the same bytes at fields 1, 2, 3, 9, 10, 11 and 12 and the same \`for\`: none of ${p.signer}'s is held, so ${X.id} is not shown as having signed`);
    acts.push(one.find((b) => b.id === a.id)?.id ?? one[0].id);
  }
  return { acts: acts.sort(), how: 'by every one of its signers (5.12.2)' };
}

// ---- the payment (BS-3), where the Terms carry `amount`. Every fault is gathered, to be weighed in read(); with none, what it shows ----
const money = (ctx, id) => ({ proof: 'valid', rule5: 'counts', purpose: 'shown', ...((ctx.env.money && (ctx.env.money[id] || ctx.env.money['*'])) || {}) });
const comparison = (payee, T) => (T.parties.some((p) => p.signer === payee) ? 'a signer the Terms name' : payee === T.id ? 'the agreement\'s own pointer' : 'neither'); // Money, §8, "The comparison"
const paidTo = (R) => (/^pointer:(.+)\/rail-\d+$/.exec(R.paid) || [])[1]; // whose pointer `paid` names (Money, rule 5(b)); the rest of rule 5 is by hand
const paymentOf = (R) => `${R.rail} ${R.proof}`; // which payment a proof is, is the rail Module's word (Money, rule 11): here, one rail and one proof
function payment(a, holder, T, ctx) {
  const faults = [];
  const no = (g) => { faults.push(ans('not valid', 'BS-3', [], g)); }; // it is no proof, whatever else comes
  const open = (g) => { faults.push(ans('unchecked', 'BS-3', [], g)); }; // something is not held, or not implemented
  const dark = (g) => { faults.push(ans('not shown', 'BS-3', ['as shown'], g)); }; // nothing is lacking, and it is not shown
  if (!isId(a.settlement)) { no(`the Terms carry a price and ${a.id} names no receipt in \`settlement\``); return { faults }; }
  const R = ctx.acts[a.settlement];
  if (!R) { open(`the receipt ${a.settlement} is not held (5.10.1)`); return { faults }; }
  const m = money(ctx, R.id);
  if (m.proof === 'invalid') no(`the rail Module answers invalid on ${R.id}'s proof: the receipt counts for nothing (Money, rule 9)`);
  else if (m.proof !== 'valid') open(`the rail Module answers ${m.proof} on ${R.id}'s proof (Money, rule 9)`);
  if (m.rule5 === 'not valid') no(`${R.id} fails Money's rule 5, the entry paid`);
  else if (m.rule5 !== 'counts') dark(`whether ${R.id} counts under Money's rule 5 is not shown, the order against a later pointer`);
  if (!R.amount || R.amount.unit !== T.amount.unit) no(`${R.id} moved another unit than the price's (Money, rule 15: an amount in one unit meets no amount in another)`);
  else if (R.amount.value < T.amount.value) no(`${R.id} moved ${R.amount.value}, less than the price, ${T.amount.value}: one receipt, no sum (Money, rule 15)`);
  let payee = null; let payer = null;
  if (isId(R.answers)) { // the invoice road
    const I = ctx.acts[R.answers]; const X = I && I.for != null ? ctx.acts[I.for] : null;
    const nc = X && X.type === 'Terms' ? notComplete(X, ctx) : null; const w = X ? powerAnswer(X, ['Money', 6], I.id, ctx) : null;
    if (!I) open(`the invoice ${R.id} answers, ${R.answers}, is not held (Money, rule 13)`);
    else if (I.type !== 'Invoice') no(`${R.id} names in \`answers\` a held act that is no invoice (Money, rule 13)`);
    else if (I.for != null && I.for !== I.payee) dark(`the invoice ${I.id} is invalid by Money's rule 4, its \`for\` naming ${I.for} and its \`payee\` ${I.payee}: a receipt that answers it shows no purpose`);
    else if (I.for == null && I.signer !== I.payee) dark(`the invoice ${I.id} is invalid by Money's rule 7, its signer being neither its payee nor acting for a payee agreement: a receipt that answers it shows no purpose`);
    else if (X && (!w || w.answer === 'not valid' || (nc && nc.answer === 'not shown'))) dark(`the invoice ${I.id} does not count in the name of ${X.id}, the agreement it is made for (Money, rule 4; 5.5.1(b), 5.12.2): a receipt that answers it shows no purpose`);
    else {
      if (I.for != null && !X) open(`the Terms of ${I.for}, for which the invoice ${I.id} is made, are not held (5.12.2)`);
      if (nc && nc.answer === 'unchecked') open(`whether ${X.id}, for which the invoice ${I.id} is made, is complete is unchecked (5.5.1(b))`);
      if (w && w.answer === 'unchecked') open(`whether the invoice ${I.id} counts in ${X.id}'s name is unchecked: ${w.cmip} (5.12.2)`);
      const S = ctx.acts[I.serves];
      if (!isId(I.serves)) no(`the invoice ${I.id} serves no act: it is no invoice of these Terms`);
      else if (!S) open(`the act the invoice ${I.id} serves, ${I.serves}, is not held (Money, rule 8)`);
      else if (S.id !== T.id && S.terms !== T.id) no(`the invoice ${I.id} serves ${I.serves}, neither these Terms nor an act within them`);
      if (!isId(I.payer)) no(`the invoice ${I.id} names no \`payer\`: the payment has no payer in MOR (Money, rule 12)`);
      else if (I.payer !== holder) no(`the invoice ${I.id} names ${I.payer} as its payer, not ${holder}`);
      if (paidTo(R) !== I.payee) no(`${R.id} was paid to ${R.paid}, which is no entry of ${I.payee}, the payee of the invoice it answers (Money, rule 5(b))`);
      if (m.purpose !== 'shown') dark(`Money answers the purpose of ${R.id}'s payment not shown (Money, rule 11)`);
      payee = I.payee; payer = I.payer;
    }
  } else if (!isId(R.text)) no(`${R.id} carries neither \`answers\` nor \`text\`: it reaches no Text act (Money, §3)`);
  else { // the road with no invoice: only where the Terms' words allow it, as the body's cMIP answers (by hand in env.body)
    const body = T.body.cmip; const words = ((ctx.env.body || {})[body] || {}).no_invoice;
    if (!held(ctx, body)) open(`whether these Terms' words allow a payment with no invoice is unchecked: the body's cMIP, ${body}, is not implemented`);
    else if (!words) no(`${R.id} answers no invoice, and these Terms' words, as ${body} reads them, allow no payment without one`);
    else if (paidTo(R) !== words.payee) no(`${R.id} was paid to ${R.paid}, not to the pointer of ${words.payee}, the payee the words name`);
    else { payee = words.payee; payer = 'none in MOR'; }
  }
  if (faults.length) return { faults };
  const rot = heldActs(ctx, (x) => x.type === 'Rotation' && x.signer === payee && (x.disowns || []).includes(R.paid))[0];
  const beside = rot ? [`disputed (5.7.7): disowned by ${payee}, with rotation ${rot.id}; relied on by ${holder}, with ${R.id} and ${a.id}; neither at fault`] : [];
  return { faults, receipt: R, shows: { payee, comparison: comparison(payee, T), payer }, beside };
}

// ---- the ending (BS-5): where the assent stands against the acts that met the ending condition (task 21, by hand in env.ending;
// 5.8.4 by knots; 5.4.3 by the record, where the Terms name one) ----
function againstEnding(P, by, T, ctx) {
  if (recordOf(T)) {
    const points = by.map((x) => point(ctx, x));
    if (points.includes(null)) throw new Error('env.ending names an act that is not anchored: it would not count (5.4.5)');
    const at = Math.max(...points);
    if (P.at !== at) return P.at > at ? 'after' : 'before';
  }
  if (by.every((x) => P.acts.some((y) => shownAfter(y, x, ctx.acts)))) return 'after';
  if (by.some((x) => P.acts.some((y) => shownAfter(x, y, ctx.acts)))) return 'before';
  return 'not shown';
}

// ---- one assent, read as a proof: what is beneath this cMIP first, then BS-2, BS-3, BS-5 and BS-6 together. One that is
// certainly not met decides (not valid); else one unchecked; else one not shown (the frame, §5; the text's part 7) ----
function read(a, T, p, ctx) {
  const key = `${a.id} ${T.id} ${p}`;
  if (ctx.memo.has(key)) return ctx.memo.get(key);
  const P = { terms: T.id, role: p, holder: a.for ?? a.signer, acts: [a.id], receipt: null, at: null, shows: {}, beside: [], aside: null, fault: null };
  ctx.memo.set(key, P);
  const stop = (x) => { P.fault = x; return P; };
  const before = ctx.acts[prevOf(a)];
  if (before && (before.signer !== a.signer || !(before.id === T.id || before.terms === T.id))) return stop(ans('invalid', '5.6.1', [], `${a.id}'s \`previous\` names a held act that is not its signer's, or not within the same agreement`));
  if (a.for != null && (ctx.isIdentity(a.for) || (ctx.acts[a.for] && ctx.acts[a.for].type !== 'Terms'))) return stop(ans('not valid', 'the frame, §4', [], `${a.id}'s \`for\` names an act that begins no agreement: nobody signs in a person's name`));
  const fork = forkUnder(a.id, T, ctx);
  if (fork && !fork.resolve) return stop(ans('fork', '5.6.2', [], `a fork of ${a.signer}'s line within ${T.id}: ${fork.tips.join(' and ')} name the same previous; neither takes effect until it is resolved (5.7.1)`));
  if (fork && fork.resolve.continues !== fork.on) return stop(ans('not shown', '5.7.4', ['as shown'], `${a.id} stands on ${fork.on}, a tip set aside by the resolve ${fork.resolve.id}: it changes nothing, and is shown so`));
  if (isId(a.settlement) && ctx.acts[a.settlement] && ctx.acts[a.settlement].type !== 'Receipt') return stop(ans('not valid', '5.10.1', [], `${a.id}'s \`settlement\` names a held act that is no receipt`));
  const found = [];
  if (on(ctx, 'BS-2')) {
    const admits = T.parties[p].role.params.admits ?? 'signers';
    if (a.for == null && admits === 'agreements') found.push(ans('not valid', 'BS-2', [], `this spot admits agreements alone, and ${a.id} is a signer's own`));
    if (a.for != null && admits === 'signers') found.push(ans('not valid', 'BS-2', [], `this spot admits signers alone, and ${a.id} is made for an agreement`));
  }
  if (a.for != null) { const s = signedFor(a, ctx); if (s.acts) P.acts = s.acts; else found.push(s); }
  if (recordOf(T)) {
    const points = P.acts.map((x) => point(ctx, x));
    const late = P.acts.find((x, i) => points[i] == null);
    if (late) return stop(ans('not shown', '5.9.5', ['as anchored'], `${late} is not yet anchored to ${recordOf(T)}: it does not count under these Terms before it is`));
    P.at = Math.max(point(ctx, T.id), ...points); // "the later of its own anchoring and theirs" (5.9.5); of several acts, the latest
  }
  if (T.amount && on(ctx, 'BS-3')) {
    const m = payment(a, P.holder, T, ctx);
    found.push(...m.faults);
    if (m.receipt) { P.receipt = m.receipt; P.shows = m.shows; P.beside.push(...m.beside); }
  }
  const e = (ctx.env.ending || {})[T.id];
  if (e && on(ctx, 'BS-5') && ['valid', 'unchecked'].includes(e.answer)) {
    const where = againstEnding(P, e.by, T, ctx);
    if (where === 'after' && e.answer === 'unchecked') found.push(ans('unchecked', 'BS-5', [], `${a.id} is after the acts that would end the agreement (${e.by.join(', ')}), and the ending condition is unchecked`));
    if (where === 'after' && e.answer === 'valid') found.push(ans('not valid', 'BS-5', qualOf(T), e.dissolved ? `${a.id} is after the dissolution (${e.by.join(', ')}): a dissolved agreement's spots take none (5.4.4)` : `${a.id} is after the acts that met the ending condition (${e.by.join(', ')}): this spot is closed from then, though an obligation still keeps the agreement from being dissolved`));
    if (where === 'not shown' && e.answer === 'valid') P.noOrder = `no order is shown against the acts that would dissolve the agreement: ${e.by.join(', ')} (5.11.2)`;
  }
  const until = T.parties[p].role.params.until;
  if (until != null && on(ctx, 'BS-6') && P.at > until) found.push(ans('not valid', 'BS-6', ['as anchored'], `the spot closed at ${until}, and ${a.id} counts from ${P.at}`));
  for (const n of (a.relies_on || [])) { // BS-10; and a fork of another's that is not resolved reaches no filling (5.11.4)
    const f = ctx.acts[n] && ctx.acts[n].signer !== a.signer ? forkUnder(n, T, ctx) : null;
    if (f && !f.resolve) P.beside.push(`${n}, on which it relies, stands on a tip of a fork of ${f.signer}'s line not resolved (${f.tips.join(', ')}): no fork reaches a filling (5.11.4)`);
    if (f && f.resolve && f.resolve.continues !== f.on && on(ctx, 'BS-10')) P.aside = `${a.signer}, with ${a.id}, relied on ${n}, of a branch ${f.signer} set aside with ${f.resolve.id}`;
  }
  P.fault = ['not valid', 'unchecked', 'not shown'].map((w) => found.find((x) => x.answer === w)).find(Boolean) ?? null;
  return P;
}

// ---- the proofs held at one role: its assents by `role` (BS-1), each signing once ----
function proofsAt(T, p, ctx) {
  const seen = new Set(); const out = [];
  for (const a of heldActs(ctx, (x) => isAssent(x) && x.terms === T.id && x.role != null && (x.role === p || !on(ctx, 'BS-1')))) {
    const P = read(a, T, p, ctx);
    const key = json([...P.acts].sort()) + P.holder;
    if (!seen.has(key)) { seen.add(key); out.push(P); }
  }
  return out;
}
// One payment, one count (Money, rule 11): a payment two fillings rest on counts for the one whose holder named it first, where
// both are one holder's; where they are two holders', neither's is shown
function countedElsewhere(P, ctx) {
  if (!P.receipt) return null;
  for (const T of heldActs(ctx, (a) => a.type === 'Terms')) for (const [q, x] of T.parties.entries()) {
    if (!x.role || x.role.cmip !== ctx.acts[P.terms].parties[P.role].role.cmip || termsAnswer(T, q, ctx)) continue;
    for (const Q of proofsAt(T, q, ctx)) {
      if (Q.fault || !Q.receipt || paymentOf(Q.receipt) !== paymentOf(P.receipt)) continue;
      if (Q.holder === P.holder && Q.terms === P.terms && Q.role === P.role) continue; // one filling
      const o = Q.holder === P.holder ? order(P, Q, ctx.acts[P.terms], ctx) : 'not shown';
      if (o === 'before') continue;
      if (o === 'after') return ans('not valid', 'BS-3', [], `the payment of ${P.receipt.id} is counted already, for ${P.holder}'s filling of ${party(Q.role)} by ${Q.acts.join(', ')}: one payment, one count (Money, rule 11)`);
      return ans('not shown', 'BS-3', ['as shown'], `the payment of ${P.receipt.id} is also the proof of ${Q.holder}'s filling by ${Q.acts.join(', ')}: one payment counts once (Money, rule 11), and for which of the two is not shown`);
    }
  }
  return null;
}

// ---- a holder's filling (BS-7, BS-8, BS-12) ----
const PICK = ['unchecked', 'fork', 'not shown', 'not valid', 'invalid']; // where none of a holder's proofs stands, which answer is given
const firstOf = (list, T, ctx) => list.filter((P) => !list.some((Q) => Q !== P && order(Q, P, T, ctx) === 'before')); // every one with none before it
const classOf = (X, T) => (T.parties.some((p) => p.signer === X || p.agreement === X) ? 'known party' : 'unknown party');
function passing(X, T, p, ctx) { // the holder's proofs that meet BS-1 to BS-6, and the answers of those that do not
  const mine = proofsAt(T, p, ctx).filter((P) => P.holder === X);
  const faults = []; const good = [];
  for (const P of mine) { const f = P.fault ?? countedElsewhere(P, ctx); if (f) faults.push(f); else good.push(P); }
  return { mine, good, faults };
}
function filling(X, T, p, ctx) {
  const t = termsAnswer(T, p, ctx); if (t) return t;
  const { mine, good, faults } = passing(X, T, p, ctx);
  if (!mine.length) {
    const bare = heldActs(ctx, (a) => isAssent(a) && a.terms === T.id && (a.for ?? a.signer) === X && a.role == null);
    return ans('not shown', 'BS-2', ['as shown'], `no assent of ${X} whose \`role\` names ${party(p)} is held${bare.length ? `; ${bare.map((a) => a.id).join(', ')} names no role, and fills no spot (5.11.2)` : ''}`);
  }
  if (!good.length) return PICK.map((w) => faults.find((f) => f.answer === w)).find(Boolean);
  // the place: that of the first of the holder's proofs; what it rests on: the proof a later act of the holder's own names in `relies_on`, else the first
  const named = good.filter((P) => heldActs(ctx, (a) => a.type === 'Statement' && a.terms === T.id && (a.for ?? a.signer) === X && !P.acts.includes(a.id) && (!recordOf(T) || point(ctx, a.id) != null) && (a.relies_on || []).some((n) => P.acts.includes(n))).length);
  const place = firstOf(good, T, ctx)[0];
  const rests = firstOf(on(ctx, 'BS-7') && named.length ? named : good, T, ctx);
  const max = countOf(T.parties[p].role.params);
  if (max !== Infinity && on(ctx, 'BS-7')) {
    let sure = 0; let tied = 0; let open = 0; const who = [];
    for (const Y of new Set(proofsAt(T, p, ctx).map((P) => P.holder))) {
      if (Y === X) continue;
      const y = passing(Y, T, p, ctx);
      const o = y.good.length ? order(firstOf(y.good, T, ctx)[0], place, T, ctx) : null;
      if (o === 'before') sure += 1;
      else if (y.mine.some((P) => P.fault && P.fault.answer === 'unchecked' && (P.at == null || P.at <= place.at))) open += 1;
      else if (o === 'not shown') tied += 1;
      else continue;
      who.push(Y);
    }
    if (sure >= max) return ans('not valid', 'BS-7', ['as anchored'], `the spot holds ${max}, and ${who.join(', ')} came before ${X}: the count is reached`);
    if (sure + tied + open >= max && open) return ans('unchecked', 'BS-7', [], `the spot holds ${max}, and whether ${X}'s place is free turns on a proof that is unchecked (${who.join(', ')})`);
    if (sure + tied >= max) return ans('not shown', 'BS-7', ['as anchored'], `the spot holds ${max}, and ${X} stands at one point of the record with ${who.join(', ')}, no knot ordering them: whose the place is, is not shown`);
  }
  if (!on(ctx, 'BS-11') && ((ctx.env.ending || {})[T.id]?.answer === 'valid' || heldActs(ctx, (a) => a.signer === X && prevOf(a) && rests[0].acts.includes(prevOf(a))).length)) return ans('not valid', 'BS-11', [], 'BROKEN ON PURPOSE by the probe: a later act read as undoing the filling');
  const acts = [...new Set(rests.flatMap((P) => P.acts))]; const receipts = [...new Set(rests.filter((P) => P.receipt).map((P) => P.receipt.id))];
  const later = heldActs(ctx, (a) => isAssent(a) && a.for == null && a.signer === X && a.terms !== T.id && ctx.acts[a.terms] && [].concat(ctx.acts[a.terms].closing_pointer ?? [], ctx.acts[a.terms].relies_on ?? []).some((n) => n === T.id || acts.includes(n))).map((a) => a.id);
  const aside = rests.map((P) => P.aside).filter(Boolean); const noOrder = rests.map((P) => P.noOrder).filter(Boolean);
  const extra = { ...rests[0].shows };
  if (on(ctx, 'BS-12')) extra.filling = { holder: X, class: on(ctx, 'BS-8') ? classOf(X, T) : 'unknown party', proof: [...acts, ...receipts], terms: T.id };
  const beside = [...noOrder, ...aside, ...rests.flatMap((P) => P.beside)];
  if (beside.length) extra.beside = beside;
  if (later.length) extra.later = later;
  return ans('valid', aside.length ? 'BS-10' : noOrder.length ? 'BS-5' : 'BS-8', [...qualOf(T), ...(aside.length ? ['relied on, set aside'] : [])],
    `${X} fills ${party(p)} of ${T.id} by ${[...acts, ...receipts].join(', ')}${beside.length ? '; beside it: ' + beside.join('; ') : ''}`, extra);
}

// ---- whether the spot still takes new identities (BS-9), and what it holds (BS-12) ----
function takesNew(T, p, ctx) {
  const t = termsAnswer(T, p, ctx); if (t) return t;
  const k = T.parties[p].role.params; const none = (q, why) => ans('shown', 'BS-9', q, `this spot takes no new identities: ${why}`, { takes: false });
  if (!on(ctx, 'BS-9')) return ans('shown', 'BS-9', qualOf(T), 'switched off by the probe', { takes: true });
  const e = (ctx.env.ending || {})[T.id];
  if (e && e.answer === 'valid') return none(recordOf(T) ? ['as anchored'] : [], e.dissolved ? `the agreement is dissolved by ${e.by.join(', ')} (5.4.4)` : `its ending condition is met by ${e.by.join(', ')}`);
  const max = countOf(k);
  const holders = [...new Set(proofsAt(T, p, ctx).map((P) => P.holder))].map((X) => passing(X, T, p, ctx));
  const sure = holders.filter((h) => h.good.length).length; const open = holders.filter((h) => !h.good.length && h.faults.some((f) => f.answer === 'unchecked')).length;
  if (sure >= max) return none(['as anchored'], `its count, ${max}, is reached`);
  if (k.until != null && ctx.env.reach != null && ctx.env.reach > k.until) return none(['as anchored'], `it closed at ${k.until}, and the record is read to ${ctx.env.reach}`);
  if (e && e.answer === 'unchecked') return ans('unchecked', 'BS-9', [], 'the ending condition is unchecked');
  if (sure + open >= max) return ans('unchecked', 'BS-9', [], `whether its count, ${max}, is reached turns on a proof that is unchecked`);
  if (k.until != null && ctx.env.reach == null) return ans('not shown', 'BS-9', ['as anchored'], `the Module that reads ${recordOf(T)} gives no reach: whether the record has passed ${k.until} is not shown`);
  return ans('shown', 'BS-9', qualOf(T), `this spot still takes new identities${k.until != null ? `, until ${k.until}, the record being read to ${ctx.env.reach}` : ''}`, { takes: true });
}
function spot(T, p, ctx) {
  const t = termsAnswer(T, p, ctx); if (t) return t;
  const k = T.parties[p].role.params;
  const holders = [...new Set(proofsAt(T, p, ctx).map((P) => P.holder))].filter((X) => filling(X, T, p, ctx).answer === 'valid').sort();
  return ans('shown', 'BS-12', qualOf(T), `the spot holds ${k.holds}${k.count ? `, at most ${k.count}` : ''}, and admits ${k.admits ?? 'signers'}`, { holds: k.holds, admits: k.admits ?? 'signers', holders });
}

// ---- a contest's standing (5.13.1), beneath this cMIP and as the two contests read it (BC-2, KC-2; C4): the tie's end is theirs ----
function contest(C, T, ctx) {
  const nc = notComplete(T, ctx); if (nc) return nc;
  if (recordOf(T) && (point(ctx, T.id) == null || point(ctx, C.id) == null)) return ans('not shown', '5.9.5', ['as anchored'], `${point(ctx, T.id) == null ? T.id : C.id} is not yet anchored to ${recordOf(T)}`);
  const who = C.for ?? C.signer; const q = recordOf(T) ? ['as anchored'] : [];
  if (classOf(who, T) === 'known party') return ans('shown', '5.13.1', q, `${who} is a known party: no spot's cMIP is asked`);
  let open = null;
  for (const [p, x] of T.parties.entries()) {
    if (!x.role) continue;
    const f = filling(who, T, p, ctx);
    if (f.answer === 'unchecked') open = f;
    if (f.answer !== 'valid') continue;
    if (!held(ctx, T.body.cmip)) return ans('unchecked', '5.13.1', [], 'the body\'s cMIP is not implemented');
    if ((((ctx.env.body || {})[T.body.cmip] || {}).own || {})[who] === 'not met') return ans('not shown', '5.13.1', qualOf(T), `${who}'s filling counts, and an obligation of ${who}'s own is answered not met: no standing; the contest is shown`);
    return ans('shown', '5.13.1', q, `${who}'s filling counts, and none of ${who}'s own obligations is answered not met`, { filling: f.filling });
  }
  if (open) return ans('unchecked', '5.13.1', [], open.ground);
  return ans('not shown', '5.13.1', ['as shown'], `${who} is no known party and holds no filling: the contest is shown, as its signer's act, and is not shown as an act of the agreement`);
}

// ---- the default ending condition (5.4.2(e)), for the cases that show a holder has no say: every known party signs, among
// the acts of one attempt, an act of its own; a filling's assent is none (5.4.4, "never a filling"; the guard on `role`) ----
function ending(T, ctx) {
  const known = T.parties.map((p) => p.signer ?? p.agreement).filter(Boolean); let best = null;
  for (const U of heldActs(ctx, (a) => a.type === 'Terms' && (a.closing_pointer || []).includes(T.id))) {
    if (notComplete(U, ctx)) continue; // "The pointer counts once the new Terms are complete" (5.4.4)
    const signed = new Set([U.signer, ...heldActs(ctx, (a) => isAssent(a) && a.terms === U.id && a.for == null && a.role == null).map((a) => a.signer)]);
    const lacking = known.filter((x) => !signed.has(x)).sort();
    if (!lacking.length) return ans('valid', '5.4.2(e)', [], `by default: every known party of ${T.id} has signed, by ${U.id}`, { by_default: true });
    best = { lacking };
  }
  return ans('not shown', '5.4.2(e)', ['as shown'], `by default: no act of ${(best ? best.lacking : known).join(', ')} of its own is held that would end ${T.id}`, { by_default: true, lacking: best ? best.lacking : known });
}

// ---- one question ----
function answer(q, ctx) {
  if (q.question === 'act') { // one assent, asked alone
    const a = ctx.acts[q.act]; const T = ctx.acts[a.terms];
    if (!T) return ans('unchecked', '5.1.4', [], `the Terms ${a.id} names, ${a.terms}, are not held`);
    if (a.role != null && !(T.parties[a.role] && T.parties[a.role].role)) return ans('invalid', '5.11.2', [], `${a.id}'s \`role\` names ${T.parties[a.role] ? party(a.role) + ', which is no role' : `position ${a.role + 1}, and ${T.id} names ${T.parties.length} parties`}`);
    throw new Error('the question `act` is asked of an assent whose Terms, or whose role, cannot be read');
  }
  if (q.question === 'contest') { const C = ctx.acts[q.act]; return contest(C, ctx.acts[C.terms], ctx); }
  const T = ctx.acts[q.terms];
  if (q.question === 'ending') return ending(T, ctx);
  if (q.question === 'filling') return filling(q.holder, T, q.role, ctx);
  if (q.question === 'takes_new') return takesNew(T, q.role, ctx);
  if (q.question === 'spot') return spot(T, q.role, ctx);
  throw new Error(`unknown question ${q.question}`);
}

// an expectation is compared whole: the word, the rule, the qualifiers, and every thing named with the answer, on both sides
const NAMED = ['filling', 'payee', 'comparison', 'payer', 'beside', 'later', 'takes', 'holds', 'admits', 'holders', 'by_default', 'lacking'];
const sortedJson = (x) => JSON.stringify([...(x || [])].sort());
const compare = (got, q) => got.answer === q.answer && got.rule === q.rule && sortedJson(got.qualifiers) === sortedJson(q.qualifiers) && NAMED.every((k) => json(got[k]) === json(q[k]));

function run(V, cas, off = []) {
  const acts = {}; for (const a of cas.acts) acts[a.id] = a;
  const env = { ...V.env_defaults, ...(cas.env || {}) };
  const ids = new Set(V.identifiers || []);
  const ctx = { acts, env, isIdentity: (x) => ids.has(x), off: new Set(off), memo: new Map() };
  return cas.expect.map((q) => { const got = answer(q, ctx); return { q, got, ok: compare(got, q) }; });
}

const named = (x) => NAMED.filter((k) => x[k] !== undefined).map((k) => `${k} ${typeof x[k] === 'string' ? x[k] : JSON.stringify(x[k])}`).join('; ');
const asked = (q) => `${q.question} ${q.act ?? `${q.holder ? q.holder + ', ' : ''}${q.terms}${q.role != null ? ', ' + party(q.role) : ''}`}`;
const print = (cas, r) => {
  console.log(`${r.ok ? 'MATCH' : 'DIFFER'}  ${cas.id} [${asked(r.q)}]: ${r.got.answer}${r.got.qualifiers.length ? ` (${r.got.qualifiers.join(', ')})` : ''}, ${r.got.rule}: ${r.got.ground}${named(r.got) ? ' / ' + named(r.got) : ''}`);
  if (!r.ok) console.log(`        expected: ${r.q.answer} (${(r.q.qualifiers || []).join(', ')}), ${r.q.rule}${named(r.q) ? ' / ' + named(r.q) : ''}`);
};

let good = true; const summary = [];
for (const f of FILES) {
  const V = JSON.parse(readFileSync(f, 'utf8'));
  console.log(`\n# ${V.title} (${f})`);
  let m = 0; let nq = 0; let mq = 0; const words = new Set(); const rules = new Set(); const all = [];
  for (const cas of V.cases) {
    const res = run(V, cas); all.push(...res); nq += res.length; mq += res.filter((r) => r.ok).length; if (res.every((r) => r.ok)) m += 1;
    for (const r of res) { words.add(r.got.answer); rules.add(r.got.rule); print(cas, r); }
  }
  const n = V.cases.length; const carried = V.cases.filter((c) => c.carried).length;

  // ---- probes: the checker's own questions of the vectors and of itself ----
  console.log('\n# Probes');
  const probes = [];
  const probe = (label, ok, what) => { probes.push(ok); console.log(`${ok ? 'HOLDS' : 'FAILS'}  ${label}: ${what}`); };
  probe('the closed list', all.every((r) => WORDS.includes(r.got.answer) && r.got.qualifiers.every((x) => QUALIFIERS.includes(x)) && !(r.got.qualifiers.includes('as shown') && r.got.qualifiers.includes('as anchored')) && !(r.got.answer === 'unchecked' && r.got.qualifiers.length)),
    'every answer is a word of the frame\'s §5, no answer carries both as shown and as anchored, and no unchecked carries either');
  probe('the order of the file', V.cases.every((c) => json(run(V, { ...c, acts: [...c.acts].reverse() }).map((r) => r.got)) === json(run(V, c).map((r) => r.got))), 'the acts of each case, held in the reverse order, give the same answers, word for word');
  const ids = new Set(V.cases.map((c) => c.id));
  probe('the names', ids.size === n && V.cases.every((c) => new Set(c.acts.map((a) => a.id)).size === c.acts.length), 'no case name twice, and no act id twice in a case');
  for (let i = 1; i <= 12; i += 1) {
    const rule = `BS-${i}`;
    const changed = V.cases.filter((c) => run(V, c, [rule]).some((r) => !r.ok)).map((c) => c.id);
    probe(`${rule} switched off`, changed.length > 0, `${changed.length} case${changed.length === 1 ? '' : 's'} would differ${changed.length ? `, ${changed[0]} the first` : ''}`);
  }

  // ---- two planted wrong expectations: each must be caught (nothing on disk is changed) ----
  console.log('\n# Planted wrong expectations');
  let planted = 0; let caught = 0;
  const plant = (id, change, label) => {
    const c = JSON.parse(JSON.stringify(V.cases.find((x) => x.id === id))); c.expect = [change(c.expect[0])];
    const r = run(V, c)[0]; planted += 1; if (!r.ok) caught += 1;
    console.log(`${r.ok ? 'NOT CAUGHT' : 'CAUGHT'}  ${id} (planted: ${label}): expected ${c.expect[0].answer}, ${c.expect[0].rule}; got ${r.got.answer}, ${r.got.rule}`);
  };
  if (ids.has('bs-invoice-rule-4') && ids.has('bs-agreement-power')) {
    plant('bs-invoice-rule-4', (q) => ({ ...q, answer: 'not valid', qualifiers: [] }), 'not valid in place of not shown, the rule kept');
    plant('bs-agreement-power', (q) => ({ ...q, filling: { ...q.filling, holder: 'member-1.test' } }), 'the delegate named as the holder in place of the agreement, the word and the rule kept');
  }
  const ok = m === n && probes.every(Boolean) && planted === 2 && caught === 2; good = good && ok;
  summary.push(`${V.text}: ${n} cases (${carried} carried from draft 1, ${n - carried} new), ${m} match (${nq} questions, ${mq} match)`,
    `answer words given: ${[...words].sort().join(', ')}`, `rules named: ${[...rules].sort().join(', ')}`,
    `probes: ${probes.length}, hold: ${probes.filter(Boolean).length}; planted wrong expectations: ${planted}, caught: ${caught}`);
}
console.log('\n# Summary (a count of cases: text against vectors, not a check of the core)');
for (const s of summary) console.log(s);
console.log(good ? 'ALL PASS' : 'NOT ALL PASS');
process.exit(good ? 0 : 1);
