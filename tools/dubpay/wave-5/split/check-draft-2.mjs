// Split, draft 2: the checker of its vectors.
//
// It checks that the text (reports/dubpay/wave-5/B/split-draft-2.md) and its
// vectors (reports/dubpay/wave-5/B/vectors-draft-2.json) agree, and nothing
// more. Draft 1's checker (check.mjs) stays as it is. What changed from it:
// the plan is read from K1's socket, the Terms' `body` (draft 26, §4.2, §6),
// never from `split_socket`; a role line is filled only by a filling whose
// proof names the split's own Terms (5.10.7); S20 answers K1's own part,
// whether what a filling gave still applies (5.5.3, 5.10.6); the vectors'
// form is checked (no `split_socket` left; every `body` names a Text act held). It is no verifier of the core: Money's and
// Agreements' own answers (a rail Module's answer, rules 5 and 11, K3, K5, an
// anchoring, a fork, an invalid act, an ending) are read from each case's
// `given`, never computed. No bytes, no keys: act ids are test labels.
//
// Run: node tools/dubpay/wave-5/split/check.mjs [path/to/vectors.json]
// Exit 0 when every case matches and every rule and answer word is covered.
//
// SPDX-License-Identifier: MIT OR Apache-2.0
// Nobody, allegedly, with machine help. DubPay sessions W5-B and W5-B2, 30 November 2026.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const MIL = 1_000_000;
const CMIP = 'cmip-split-d2';
const RULES = Array.from({ length: 20 }, (_, i) => `S${i + 1}`);
const WORDS = ['valid', 'not valid', 'invalid', 'unchecked', 'shown', 'not shown', 'fork', 'settled', 'not settled', 'as shown'];

const file = process.argv[2] ??
  fileURLToPath(new URL('../../../../reports/dubpay/wave-5/B/vectors-draft-2.json', import.meta.url));
const V = JSON.parse(readFileSync(file, 'utf8'));

const A = (answer, rule, extra = {}) => ({ answer, rule, ...extra });
const sum = (xs) => xs.reduce((a, b) => a + b, 0);

function ctxOf(c) {
  const fx = V.fixtures[c.fixture] ?? { acts: [], given: {} };
  const acts = new Map(fx.acts.map((a) => [a.id, a]));
  for (const id of c.drop ?? []) acts.delete(id);
  for (const a of c.add ?? []) acts.set(a.id, a);
  const g = structuredClone(fx.given ?? {});
  for (const [k, v] of Object.entries(c.given ?? {})) {
    g[k] = Array.isArray(v) || typeof v !== 'object' ? v : { ...(g[k] ?? {}), ...v };
  }
  return { acts, g, memo: new Map() };
}
const k3 = (x, id) => x.g.k3?.[id] ?? 'valid';
const listed = (x, key, id) => (x.g[key] ?? []).includes(id);
const all = (x, pred) => [...x.acts.values()].filter(pred);
const isSplit = (a) => a?.type === 'statement' && a.kind === CMIP;

// Largest remainders: items [{who, w}] in tie order; equal shares when no weight.
function lr(total, items) {
  let W = sum(items.map((i) => i.w));
  const ws = W === 0 ? items.map(() => 1) : items.map((i) => i.w);
  if (W === 0) W = items.length;
  const out = items.map((it, i) => ({ who: it.who, amt: Math.floor((total * ws[i]) / W), rem: (total * ws[i]) % W, i }));
  const left = total - sum(out.map((o) => o.amt));
  [...out].sort((a, b) => b.rem - a.rem || a.i - b.i).slice(0, left).forEach((o) => o.amt++);
  return out;
}

const share = (v, s) => Math.floor((v * s) / MIL);
const okShare = (s) => Number.isInteger(s) && s >= 0 && s <= MIL;

function formOk(p) { // S1
  if (!p || typeof p.service !== 'string' || typeof p.unit !== 'string') return false;
  if (!['service', 'receiver'].includes(p.rail_fee)) return false;
  if (p.division === 'waterfall') {
    const shares = [...(p.top ?? []).map((t) => t.share), ...(p.roles ?? []).map((r) => r.share), p.fee?.max ?? 0];
    return shares.every(okShare) && sum(shares) <= MIL && typeof p.owners?.of === 'string';
  }
  if (p.division === 'play_count') {
    return okShare(p.cut?.share) && ['pro_rata', 'user_centric'].includes(p.model) &&
      Array.isArray(p.creators) && p.creators.length > 0 && typeof p.module === 'string';
  }
  return false;
}

function split(x, sid) {
  if (!x.memo.has(sid)) x.memo.set(sid, splitRaw(x, sid));
  return x.memo.get(sid);
}

function splitRaw(x, sid) {
  const s = x.acts.get(sid);
  if (!s) return A('unchecked', 'S3', { reason: 'the split is not held' });
  if (listed(x, 'invalid', sid)) return A('invalid', 'Agreements 5.7.1', { beneath: 'S19' });
  if (listed(x, 'forks', sid)) return A('fork', 'Agreements 5.7.2', { beneath: 'S19' });
  const t = x.acts.get(s.terms);
  if (!t) return A('unchecked', 'S1', { reason: 'Terms not held' });
  if (t.body?.cmip !== CMIP) return A('unchecked', 'S19', { reason: "lacks the cMIP in K1's socket (`body`)" });
  const p = t.body.params;
  if (!formOk(p)) return A('not valid', 'S1');
  if (p.division === 'play_count' && !t.clock) return A('invalid', 'Agreements 5.8.6', { beneath: 'S9' });
  const named = p.division === 'waterfall' ? (s.settlement ? [s.settlement] : []) : (s.relies_on ?? []);
  if ([sid, ...named].some((id) => listed(x, 'after_ending', id))) return A('unchecked', 'S18', { reason: 'held: money after an agreement ends is not written' });
  // S2: the split act
  if (s.signer !== p.service || s.for !== t.id || s.under !== t.id) return A('not valid', 'S2');
  if (k3(x, sid) !== 'valid') return A(k3(x, sid), 'S2', { reason: 'K3, read' });
  // S3: what came in
  if (named.some((id) => !x.acts.has(id))) return A('unchecked', 'S3', { reason: 'a named act is not held' });
  const recs = named.map((id) => x.acts.get(id)).filter((a) => a.type === 'receipt');
  const uses = named.map((id) => x.acts.get(id)).filter((a) => a.type === 'use_record');
  if (p.division === 'waterfall' ? recs.length !== 1 : recs.length === 0) return A('not valid', 'S3');
  for (const r of recs) {
    const m = x.g.money?.[r.id];
    if (!m) return A('unchecked', 'S3', { reason: "the rail Module's answer is not held" });
    if (m.answer === 'pending' || m.answer === 'unknown') return A('not shown', 'S3', { reason: `the receipt divided is ${m.answer}` });
    if (m.answer !== 'valid' || m.rule5 === false || m.rule11 === 'nothing') return A('not valid', 'S3');
    const ptr = x.acts.get(r.paid);
    if (!ptr) return A('unchecked', 'S3', { reason: 'the pointer paid is not held' });
    if (ptr.payee !== t.id) return A('not valid', 'S3', { reason: 'paid to no pointer made for the agreement' });
    if (k3(x, ptr.id) !== 'valid') return A(k3(x, ptr.id), 'S3', { reason: 'K3 on the pointer, read' });
    if (r.amount[0] !== p.unit) return A('not valid', 'S3', { reason: 'another unit' });
  }
  // S4: one payment, one split; one payment counted once within a split
  const pays = new Map();
  for (const r of recs) if (!pays.has(x.g.money[r.id].payment)) pays.set(x.g.money[r.id].payment, r);
  for (const o of all(x, (a) => isSplit(a) && a.id !== sid && a.terms === s.terms)) {
    const on = (o.settlement ? [o.settlement] : o.relies_on ?? []).map((id) => x.g.money?.[id]?.payment).filter(Boolean);
    if (on.some((pm) => pays.has(pm))) return A('not valid', 'S4');
  }
  const uniq = [...pays.values()];
  const total = sum(uniq.map((r) => x.g.money[r.id].moved));
  const stated = s.content?.lines ?? [];
  // the division
  let computed;
  if (p.division === 'waterfall') {
    const Rv = total, r0 = uniq[0];
    const tops = (p.top ?? []).map((tp) => ({ line: tp.line, to: tp.to, amount: share(Rv, tp.share) }));
    const feeLine = stated.find((l) => l.line === 'fee');
    const fee = feeLine?.amount ?? 0;
    if (feeLine && (feeLine.to !== p.fee?.to || fee > share(Rv, p.fee?.max ?? 0))) return A('not valid', 'S6');
    const roles = [];
    for (const rl of p.roles ?? []) {
      const k = x.g.k5?.[`${rl.spot}@${r0.id}`];
      if (k?.answer === 'unchecked') return A('unchecked', 'S7', { reason: "the spot's answer is unchecked" });
      // 5.10.7: a filling has what the Terms its proof names give; one whose proof names other Terms fills no line here.
      if (k?.answer === 'valid' && k.holders?.length && (k.terms ?? t.id) === t.id) {
        const each = Math.floor(share(Rv, rl.share) / k.holders.length);
        for (const h of k.holders) roles.push({ line: rl.line, to: h, amount: each });
      }
    }
    const stake = x.g.stake?.[p.owners.of];
    if (!stake) return A('unchecked', 'S8', { reason: 'the stake as given is not held' });
    const O = Rv - sum(tops.map((l) => l.amount)) - fee - sum(roles.map((l) => l.amount));
    const owners = lr(O, stake.map((h) => ({ who: h.holder, w: h.part }))).map((o) => ({ line: 'owners', to: o.who, amount: o.amt }));
    computed = [...tops, ...(feeLine ? [{ line: 'fee', to: p.fee.to, amount: fee }] : []), ...roles, ...owners];
  } else {
    const month = s.content?.month;
    for (const r of uniq) {
      const an = x.g.anchors?.[r.id];
      if (!an) return A('unchecked', 'S9', { reason: 'no anchoring on the clock the Terms name', qualifier: 'per clock' });
      if (an !== month) return A('not valid', 'S9', { qualifier: 'per clock', reason: 'a receipt of another month' });
    }
    if (uses.length !== 1 || uses[0].signer !== p.module || uses[0].month !== month) return A('not valid', 'S9', { reason: 'not exactly one use record of the module for the month' });
    const u = uses[0];
    const rival = all(x, (a) => a.type === 'use_record' && a.id !== u.id && a.signer === u.signer && a.month === month &&
      JSON.stringify(a.plays) !== JSON.stringify(u.plays));
    if (rival.length) return A('unchecked', 'S9', { reason: 'two use records disagree' });
    const cutOf = (r) => share(x.g.money[r.id].moved, p.cut.share);
    const cut = sum(uniq.map(cutOf));
    const playsBy = (filter) => p.creators.map((c) => ({ who: c, w: sum(u.plays.filter((pl) => filter(pl) && pl[1] === c).map((pl) => pl[2])) }));
    const got = new Map(p.creators.map((c) => [c, 0]));
    const add = (rows) => rows.forEach((o) => got.set(o.who, got.get(o.who) + o.amt));
    if (p.model === 'pro_rata') add(lr(total - cut, playsBy(() => true)));
    else {
      const byL = new Map(); let common = 0;
      for (const r of uniq) {
        const listener = x.acts.get(r.answers)?.to;
        const net = x.g.money[r.id].moved - cutOf(r);
        const has = listener && u.plays.some((pl) => pl[0] === listener && pl[2] > 0);
        if (has) byL.set(listener, (byL.get(listener) ?? 0) + net); else common += net;
      }
      for (const l of [...byL.keys()].sort()) add(lr(byL.get(l), playsBy((pl) => pl[0] === l)));
      if (common) add(lr(common, playsBy(() => true)));
    }
    computed = [{ line: 'cut', to: p.cut.to, amount: cut },
      ...p.creators.filter((c) => got.get(c) > 0).map((c) => ({ line: 'creator', to: c, amount: got.get(c) }))];
  }
  // S16: rail fee borne
  for (const l of stated) {
    const fb = l.fee_borne ?? 0;
    if (fb > 0 && (p.rail_fee !== 'receiver' || fb > (p.max_fee ?? 0) || fb > l.amount)) return A('not valid', 'S16');
  }
  // S10: sum
  if (sum(stated.map((l) => l.amount)) !== total) return A('not valid', 'S10', { total });
  // S5 then S11: order, then match
  const key = (l) => `${l.line}|${l.to}|${l.amount}`;
  const a1 = stated.map(key), a2 = computed.map(key);
  if (a1.join() !== a2.join()) {
    if ([...a1].sort().join() === [...a2].sort().join()) return A('not valid', 'S5');
    return A('not valid', 'S11', { computed });
  }
  return A('valid', 'S11', { lines: computed.map((l) => [l.line, l.to, l.amount]) });
}

function due(x, sid, payee) {
  if (split(x, sid).answer !== 'valid') return null;
  const mine = (x.acts.get(sid).content?.lines ?? []).filter((l) => l.to === payee);
  return mine.length ? sum(mine.map((l) => l.amount - (l.fee_borne ?? 0))) : null;
}

function settled(x, iid) { // Money draft 15, rules 14 and 15, as this cMIP reads them
  const inv = x.acts.get(iid);
  if (!inv) return A('unchecked', 'S14', { reason: 'the invoice is not held' });
  const closesOk = (e) => (e.for ? e.for === inv.for && e.under === inv.under && k3(x, e.id) === 'valid' : e.signer === inv.signer);
  const ends = all(x, (a) => a.type === 'invoice_end' && a.closes === iid && closesOk(a));
  if (ends.length === 0) return A('not settled', 'Money rule 15', { qualifier: 'as shown', reason: 'no invoice end that closes it (rule 14)' });
  if (ends.length > 1) return A('fork', 'S19', { reason: "two invoice ends: the scribe's lean, question 3" });
  const e = ends[0];
  if (!e.settled_by) return A('not settled', 'Money rule 15', { qualifier: 'as shown', reason: 'closed without a transaction' });
  const r = x.acts.get(e.settled_by);
  if (!r) return A('not settled', 'Money rule 15', { qualifier: 'as shown', missing: e.settled_by });
  const m = x.g.money?.[r.id];
  const ok = m && m.answer === 'valid' && m.rule5 !== false && m.rule11 !== 'nothing' &&
    r.answers === iid && r.amount[0] === inv.amount[0] && m.moved >= inv.amount[1];
  return ok ? A('settled', 'Money rule 15', { qualifier: 'as shown' }) : A('not settled', 'Money rule 15', { qualifier: 'as shown' });
}

function payoutForm(x, iid) { // Money rule 7, S12, S18
  const inv = x.acts.get(iid);
  if (!inv || inv.type !== 'invoice') return A('unchecked', 'S12', { reason: 'the invoice is not held' });
  if (inv.for ? inv.payee !== inv.for || inv.under !== inv.for : inv.signer !== inv.payee) return A('invalid', 'Money rule 7');
  if (listed(x, 'after_ending', iid)) return A('unchecked', 'S18', { reason: 'held: money after an agreement ends is not written' });
  const refs = inv.refs ?? [];
  if (!refs.length) return A('not valid', 'S12', { reason: 'names no split' });
  if (refs.some((r) => !x.acts.has(r))) return A('unchecked', 'S12', { reason: 'a split it names is not held' });
  if (!refs.every((r) => isSplit(x.acts.get(r)))) return A('not valid', 'S12');
  for (const r of refs) {
    const sa = split(x, r);
    if (sa.answer === 'unchecked') return A('unchecked', 'S12', { reason: 'a split it names is unchecked' });
    if (sa.answer !== 'valid') return A('not valid', 'S12', { reason: 'a split it names is not valid' });
  }
  const terms = new Set(refs.map((r) => x.acts.get(r).terms));
  if (terms.size !== 1 || inv.serves !== [...terms][0]) return A('not valid', 'S12', { reason: 'serves no Terms of the split' });
  if (inv.amount[0] !== x.acts.get([...terms][0]).body.params.unit) return A('not valid', 'S12', { reason: 'another unit' });
  if (inv.for && k3(x, iid) !== 'valid') return A(k3(x, iid), 'S12', { reason: 'K3 on the invoice, read' });
  return A('valid', 'S12');
}

function payout(x, iid) { // S13
  const f = payoutForm(x, iid);
  if (f.answer !== 'valid') return f;
  const inv = x.acts.get(iid);
  const dues = inv.refs.map((r) => due(x, r, inv.payee));
  if (dues.some((d) => d === null)) return A('not valid', 'S13', { reason: 'the payee has no line in a split it names' });
  if (inv.refs.length > 1) return inv.amount[1] === sum(dues) ? A('valid', 'S13') : A('not valid', 'S13', { reason: 'a gathering must pay the dues it names exactly' });
  const r = inv.refs[0];
  const sibs = all(x, (a) => a.type === 'invoice' && a.payee === inv.payee && (a.refs ?? []).includes(r) && payoutForm(x, a.id).answer === 'valid');
  const parts = sum(sibs.map((a) => (a.refs.length > 1 ? due(x, r, inv.payee) : a.amount[1])));
  return parts > dues[0] ? A('not valid', 'S13', { reason: 'payout invoices exceed the due' }) : A('valid', 'S13');
}

function line(x, sid, payee) { // S14
  const sa = split(x, sid);
  if (sa.answer !== 'valid') return A(sa.answer, sa.rule, { reason: 'the split is not valid' });
  const d = due(x, sid, payee);
  if (d === null) return A('not valid', 'S13', { reason: 'no line' });
  const cands = all(x, (a) => a.type === 'invoice' && a.payee === payee && (a.refs ?? []).includes(sid));
  const ans = cands.map((a) => [a, payout(x, a.id)]);
  const held = ans.find(([, p]) => p.rule === 'S18');
  if (held) return A('unchecked', 'S18', { reason: held[1].reason });
  const ok = ans.filter(([, p]) => p.answer === 'valid').map(([a]) => a);
  const hb = x.acts.get(x.acts.get(sid).terms).body.params.hold_below ?? 0;
  if (!ok.length) return A('not shown', 'S14', { qualifier: 'as shown', owed: d, reason: d < hb ? 'held below hold_below' : 'no payout invoice held' });
  let paid = 0;
  for (const a of ok) {
    const st = settled(x, a.id);
    if (st.answer === 'fork') return A('fork', 'S19', { reason: st.reason });
    if (st.missing) return A('unchecked', 'S14', { reason: `the receipt ${st.missing} is not held` });
    if (st.answer === 'settled') paid += a.refs.length > 1 ? d : a.amount[1];
  }
  return paid === d ? A('settled', 'S14', { qualifier: 'as shown' }) : A('not settled', 'S14', { qualifier: 'as shown', owed: d - paid });
}

function receipt(x, rid) { // S3: a receipt that came in, divided or not
  const r = x.acts.get(rid);
  const by = all(x, (a) => isSplit(a) && (a.settlement === rid || (a.relies_on ?? []).includes(rid)) && split(x, a.id).answer === 'valid');
  if (by.length) return A('shown', 'S3', { reason: `divided by ${by.map((a) => a.id).join(', ')}` });
  return A('not shown', 'S3', { qualifier: 'as shown', owed: x.g.money?.[rid]?.moved ?? r?.amount?.[1] });
}

function filling(x, spot, holder) { // S20: K1's own part, whether what a filling gave still applies
  const k = x.g.fillings?.[`${spot}@${holder}`];
  if (!k) return A('unchecked', 'S20', { reason: "K5's answer on the filling is not held" });
  if (k.answer !== 'valid') return A(k.answer, 'S20', { reason: 'K5, read' });
  const t = x.acts.get(k.terms); // 5.10.2, 5.10.7: read from the Terms its proof names
  if (!t) return A('unchecked', 'S20', { reason: 'the Terms its proof names are not held' });
  if (t.body?.cmip !== CMIP) return A('unchecked', 'S19', { reason: "lacks the cMIP in K1's socket (`body`)" });
  if (!(t.body.params.roles ?? []).some((r) => r.spot === spot)) {
    return A('unchecked', 'S20', { reason: 'the plan names no line for this spot; what else the words give, this cMIP does not read' });
  }
  const ended = x.g.ended?.[t.id] ?? 'not valid';
  if (ended === 'valid') return A('unchecked', 'S18', { reason: 'held: money after an agreement ends is not written' });
  if (ended !== 'not valid') return A('unchecked', 'S20', { reason: "the ending condition's answer is unchecked" });
  return A('valid', 'S20', { qualifier: 'as shown', reason: 'the plan states no end for a role line; the agreement not ended, as shown' });
}

function moneyOnly(x, id) { // Money draft 15, rule 4
  const a = x.acts.get(id);
  return a?.for ? A('shown', 'Money rule 4', { for: a.for, under: a.under }) : A('shown', 'Money rule 13');
}

function ask(x, q) {
  switch (q.q) {
    case 'split': return split(x, q.act);
    case 'line': return line(x, q.split, q.payee);
    case 'payout': return payout(x, q.act);
    case 'settled': return settled(x, q.act);
    case 'receipt': return receipt(x, q.act);
    case 'money_only': return moneyOnly(x, q.act);
    case 'filling': return filling(x, q.spot, q.holder);
    default: throw new Error(`unknown question ${q.q}`);
  }
}

function matches(got, exp) {
  if (got.answer !== exp.answer || got.rule !== exp.rule) return false;
  if ('qualifier' in exp && got.qualifier !== exp.qualifier) return false;
  if ('owed' in exp && got.owed !== exp.owed) return false;
  if ('lines' in exp && JSON.stringify(got.lines) !== JSON.stringify(exp.lines)) return false;
  return true;
}

console.log('Split, draft 2: checking the text against its vectors. This is no verifier of the core.');
console.log(`Vectors: ${file}\n`);
let bad = 0;
const ruleSeen = new Set(), wordSeen = new Set();
let mustFail = 0;
for (const c of V.cases) {
  const got = ask(ctxOf(c), c.question);
  const ok = matches(got, c.expected);
  if (!ok) bad++;
  if (c.must_fail) mustFail++;
  (c.rules ?? []).forEach((r) => ruleSeen.add(r));
  [c.expected.rule, c.expected.beneath].forEach((r) => r && ruleSeen.add(r));
  if (got.beneath) ruleSeen.add(got.beneath);
  wordSeen.add(c.expected.answer);
  if (c.expected.qualifier) wordSeen.add(c.expected.qualifier);
  const show = (r) => `${r.answer} (${r.rule})${r.qualifier ? ` ${r.qualifier}` : ''}${'owed' in r ? ` owed ${r.owed}` : ''}`;
  console.log(`${ok ? 'MATCH   ' : 'MISMATCH'} ${c.id.padEnd(5)} ${JSON.stringify(c.question)} -> ${show(got)}, naming split, draft 2` +
    (ok ? '' : `\n         expected ${show(c.expected)}${c.expected.lines ? ` lines ${JSON.stringify(c.expected.lines)}` : ''}; got ${JSON.stringify(got)}`));
}
// The vectors' form: the plan in K1's socket in every Terms act, fixtures and cases alike.
const termsActs = [...Object.values(V.fixtures).flatMap((f) => f.acts.map((a) => [a, f])),
  ...V.cases.flatMap((c) => (c.add ?? []).map((a) => [a, V.fixtures[c.fixture]]))].filter(([a]) => a.type === 'terms');
const lean = termsActs.filter(([a]) => 'split_socket' in a).length;
const noText = termsActs.filter(([a, f]) => !f.acts.some((w) => w.id === a.body?.text && w.type === 'text')).length;
const oldKind = [...Object.values(V.fixtures).flatMap((f) => f.acts), ...V.cases.flatMap((c) => c.add ?? [])]
  .filter((a) => a.kind === 'cmip-split-d1' || a.body?.cmip === 'cmip-split-d1').length;
const missRules = RULES.filter((r) => !ruleSeen.has(r));
const missWords = WORDS.filter((w) => !wordSeen.has(w));
const steps = V.suite_steps ?? [];
const verdicts = {};
steps.forEach((s) => { verdicts[s.verdict] = (verdicts[s.verdict] ?? 0) + 1; });
console.log(`\nCases: ${V.cases.length}; match: ${V.cases.length - bad}; mismatch: ${bad}; cases that must fail: ${mustFail}.`);
console.log(`Rules of the cMIP named by a case: ${RULES.length - missRules.length} of ${RULES.length}${missRules.length ? `; missing ${missRules.join(', ')}` : ''}.`);
console.log(`Answer words given: ${WORDS.length - missWords.length} of ${WORDS.length}${missWords.length ? `; missing ${missWords.join(', ')}` : ''}.`);
console.log(`Suite steps: ${steps.length}; ${Object.entries(verdicts).map(([k, v]) => `${k} ${v}`).join(', ')}.`);
console.log(`Terms acts: ${termsActs.length}; carrying \`split_socket\`: ${lean}; whose \`body\` names no Text act held: ${noText}; acts still naming cmip-split-d1: ${oldKind}.`);
console.log('Used is not checked: a match says the text and its vectors agree, never that the cMIP works.');
process.exit(bad || missRules.length || missWords.length || lean || noText || oldKind ? 1 : 0);
