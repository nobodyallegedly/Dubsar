// Split, draft 3: the checker of its vectors.
//
// It checks that the text (reports/dubpay/wave-5/B/split-draft-3.md) and its vectors
// (reports/dubpay/wave-5/B/vectors-draft-3.json) agree, and nothing more. It is no verifier
// of the core: Money's and Agreements' own answers (a rail Module's answer, rules 5 and 11,
// K3, K5, an anchoring, a fork, an invalid act, an ending) are read from each case's `given`,
// never computed. No bytes, no keys: act ids are test labels. Drafts 1 and 2 and their
// checkers (check.mjs, check-draft-2.mjs) stay as they are.
//
// What is new against draft 2's checker:
// - Which rule decided a case. Every rule S1 to S21 has one or more "mutants": the rule removed,
//   or changed into a reading another session could take (MUTANTS below, each in plain words;
//   draft 2's own readings among them, where draft 3 changed them). Every case runs once as the
//   text says, then once under each mutant alone. A rule decided the case where one of its
//   mutants changes the answer (its word, rule, qualifier, amount owed, lines, reason or label).
//   A case matches only where (1) its answer is the expected one, (2) the rule it names in
//   `decides` is among the rules that decided it, and (3) the stand-ins it names in `stand-in`
//   are exactly those the run read. A crash under a mutant is a fault of this checker, never a
//   decision: it fails the run. A mutant that no case tells apart from the text fails the run.
// - No defaults. An answer of K3, K5 or the clock that a case does not give is not held, and a
//   rule that needs it answers unchecked (draft 26, §3.6: "A missing act never becomes a yes,
//   and never a no"). Where a given rests on a stand-in, the given names its file, and the run
//   records it.
//
// Run: node tools/dubpay/wave-5/split/check-draft-3.mjs [path/to/vectors.json]
// Exit 0 when every case matches, every rule decides a case, every mutant is told apart, and
// every answer word is given.
//
// SPDX-License-Identifier: MIT OR Apache-2.0
// Nobody, allegedly, with machine help. DubPay session W5-B3, 30 November 2026.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const MIL = 1_000_000;
const CMIP = 'cmip-split-d3';
const WORDS = ['valid', 'not valid', 'invalid', 'unchecked', 'shown', 'not shown', 'fork', 'settled', 'not settled', 'as shown', 'per clock'];

// Each rule's mutants, in plain words. "draft 2" marks a reading draft 2 took and draft 3 left.
const MUTANTS = {
  S1: { lenient: 'the plan is read whatever its form: shares above 1,000,000 and unknown words accepted' },
  S2: { 'any-signer': 'a split counts whoever signed it', 'k3-unread': "K3's answer on the split is not read" },
  S3: {
    'missing-is-no': 'a named act not held makes the split not valid (a missing act read as a no)',
    'rail-unread': "the rail Module's answer, rule 5 and rule 11 are not read: any receipt divides",
    'any-pointer': 'a receipt paid to any pointer divides',
    'k3-pointer-unread': "K3's answer on the agreement's pointer is not read",
    'any-unit': 'a receipt in any unit divides',
    'count-unread': "whatever `settlement` names is read as the receipt divided",
    'reads-field': "R is the receipt's `amount` field, not the amount the rail Module's answer states",
    'never-divided': 'a receipt is never shown divided',
    'always-divided': 'a receipt is shown divided whether or not a valid split names it',
  },
  S4: {
    'payments-unread': 'two splits of one payment both stand',
    'both-struck': 'two splits of one payment are each not valid, the earlier one too (draft 2)',
    'count-twice': 'receipts of one payment within a split are each counted',
  },
  S5: {
    'order-free': 'the lines may come in any order',
    'zero-stated': "lines of zero must be stated (draft 2's checker)",
    'zero-allowed': 'a stated line of zero is let through to the match',
  },
  S6: {
    ceil: 'top and role lines round up',
    'fee-unbounded': 'the fee line has no most',
    'fee-is-max': 'the fee line must be its most, not at most its most',
  },
  S7: {
    'k5-unread': 'role lines are never filled',
    'k5-unchecked-ignored': "K5's unchecked is read as no filling",
    'other-terms-fill': 'a filling whose proof names other Terms fills the line (5.10.7 not read)',
    'shared-unequal': 'several holders: the first takes the whole line',
    'unfilled-not-to-owners': "an unfilled role line does not fall to the owners' line",
  },
  S8: {
    'order-not-remainder': "the units left go by the stake's order, not the largest remainder",
    'tie-reversed': "ties go to the later holder in the stake",
    'equal-owners': "the owners' line is divided equally, parts not read",
    'stake-missing-empty': 'no stake held is read as a stake of nobody',
  },
  S9: {
    'clock-unread': "a receipt's anchoring is not read",
    'records-unread': 'the use record is not checked: none, another signer, or two that disagree pass',
    'order-not-remainder': "the units left go by `creators`' order, not the largest remainder",
    'tie-reversed': "ties go to the later creator",
    'plays-unweighted': 'the pool is divided equally, plays not read',
    'silent-first': 'a month with no plays goes to the first creator',
    'pro-rata-only': 'user-centric is read as pro rata',
    'silent-dropped': "a listener with no plays, or a receipt whose invoice names no `to`, is left out",
    'clock-undeclared': 'play-count Terms with no clock are read as if they had one (5.8.6 not read)',
  },
  S10: { 'sum-unchecked': 'lines need not sum to R' },
  S11: { 'match-unchecked': 'a split whose lines sum to R is valid as stated' },
  S12: {
    'rule7-unread': "Money's rule 7 is not read: an invoice signed by another than its payee is asked",
    'no-refs-ok': 'a payout invoice need name no split',
    'missing-split-no': 'a split named and not held makes the invoice not valid',
    'any-serves': 'a payout invoice may serve anything',
    'any-unit': 'a payout invoice may be in any unit',
    'k3-invoice-unread': "K3's answer on an invoice made for an agreement payee is not read",
    'agreement-payee-refused': 'an agreement cannot be a payee',
  },
  S13: {
    'parts-unordered': 'payout parts above the due are each not valid, whatever their order (draft 2)',
    'no-cap': 'payout parts may exceed the due',
    'fork-chosen': 'two parts with no order shown: the one listed first is taken',
    'no-line-unread': 'an invoice from one with no line is read as a due of 0',
    'part-must-be-whole': 'an invoice naming one split must pay the whole due',
    'gather-inexact': 'a gathering may pay less than the dues it names',
    'gather-unread': 'an invoice naming several splits is no payout',
    'gather-first-only': 'a gathering pays only the first split it names',
  },
  S14: {
    'sum-moved': 'a line sums what the receipts moved, not the invoices settled',
    'one-invoice-only': 'a line is settled only by one invoice for the whole due',
    'no-invoice-not-settled': 'a line with no payout invoice is not settled, not not shown',
    'hold-unread': 'the reason "held below hold_below" is not given',
    'short-settled': 'a line whose settled invoices come short is settled',
    'missing-receipt-no': "an invoice end naming a receipt not held makes the line not settled",
    'missing-unchecked': "Money's answer on that invoice is given as unchecked (this cMIP's word put in Money's place)",
    exact: 'an invoice is settled only by a receipt that moved exactly its amount',
    'moved-unread': 'an invoice is settled whatever the receipt moved',
  },
  S15: {
    'reads-payer': 'a payout receipt brought in for an agreement counts only by K3',
    'money-only-reads-power': "a Money-only client reads K3's answer on an act made for an agreement",
  },
  S16: {
    'receiver-unread': 'a fee borne is refused under `receiver` too',
    'gross-due': 'the due is the line, the fee borne not taken off',
    'max-unread': 'a fee borne may exceed `max_fee`',
    'service-unread': 'a fee borne may be stated under `service`',
    'over-line-unread': 'a fee borne may exceed its line',
  },
  S17: {
    'tx-one-payment': 'the outputs of one transaction are one payment',
    'batch-share': "a receipt rule 11 counts for nothing settles its invoice where its payment moved enough for every invoice it was brought for",
    'receipts-add': 'receipts answering one invoice add up',
  },
  S18: { 'endings-unread': 'an act not shown before its agreement\'s ending is answered as any other' },
  S19: {
    'any-socket': "the plan is read whatever cMIP K1's socket holds",
    'beneath-asked': 'an invalid split or a fork of the service\'s line is asked of this cMIP',
    'fork-chosen': 'two invoice ends: the first is taken',
    'any-closer': 'an invoice end closes whoever signed it',
    'anchoring-unread': "Terms not yet anchored to their clock are read as anchored",
  },
  S20: {
    'reads-k4': "the ending condition's answer (K4) is read to answer about a filling (draft 2)",
    'held-always': 'S20 answers unchecked (S18) for every filling, held',
    'other-spot-read': 'a filling of a spot the plan names no line for is answered valid',
  },
  S21: {
    'no-reading': 'no reading for people is given',
    'read-as-words': "the plan is given as what the words say",
  },
};
const RULES = Object.keys(MUTANTS);
let MUT = null;
const on = (m) => MUT === m;

const file = process.argv[2] ??
  fileURLToPath(new URL('../../../../reports/dubpay/wave-5/B/vectors-draft-3.json', import.meta.url));
const V = JSON.parse(readFileSync(file, 'utf8'));

const A = (answer, rule, extra = {}) => ({ answer, rule, ...extra });
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const ENV = 'envelopes-fields-on-money-acts.md';

function ctxOf(c) {
  const fx = V.fixtures[c.fixture] ?? { acts: [], given: {} };
  const acts = new Map(fx.acts.map((a) => [a.id, a]));
  for (const id of c.drop ?? []) acts.delete(id);
  for (const a of c.add ?? []) acts.set(a.id, a);
  const g = structuredClone(fx.given ?? {});
  for (const [k, v] of Object.entries(c.given ?? {})) {
    g[k] = Array.isArray(v) || typeof v !== 'object' || v === null ? v : { ...(g[k] ?? {}), ...v };
  }
  return { acts, g, memo: new Map(), used: new Set() };
}
// A given that rests on a stand-in is { answer, "stand-in": file }; the run records the file.
function given(x, key, id) {
  const v = x.g[key]?.[id];
  if (v && typeof v === 'object' && v['stand-in']) { x.used.add(v['stand-in']); return v.answer ?? v; }
  return v;
}
const k3 = (x, id) => given(x, 'k3', id) ?? 'unchecked';
const listed = (x, key, id) => (x.g[key] ?? []).includes(id);
const all = (x, pred) => [...x.acts.values()].filter(pred);
const isSplit = (a) => a?.type === 'statement' && a.kind === CMIP;

// Shown after (draft 26, 5.13.3): b is shown after a where the acts held lead from b back to a,
// by `previous` (a signer's line within an agreement) or `prev` (the layer below's). Returns
// true, false, or 'unknown' where the walk meets an act named and not held.
function shownAfter(x, b, a, field) {
  let cur = x.acts.get(b)?.[field];
  const seen = new Set();
  while (cur && !seen.has(cur)) {
    if (cur === a) return true;
    seen.add(cur);
    const next = x.acts.get(cur);
    if (!next) return 'unknown';
    cur = next[field];
  }
  return false;
}

// Largest remainders: items [{who, w}] in tie order; equal shares when no weight.
function lr(total, items, rule) {
  const ws0 = on(`${rule}:equal-owners`) || on(`${rule}:plays-unweighted`) ? items.map(() => 1) : items.map((i) => i.w);
  let W = sum(ws0);
  if (W === 0 && on(`${rule}:silent-first`)) return items.map((it, i) => ({ who: it.who, amt: i === 0 ? total : 0 }));
  const ws = W === 0 ? items.map(() => 1) : ws0;
  if (W === 0) W = items.length;
  if (W === 0) return [];
  const out = items.map((it, i) => ({ who: it.who, amt: Math.floor((total * ws[i]) / W), rem: (total * ws[i]) % W, i }));
  const left = total - sum(out.map((o) => o.amt));
  const order = on(`${rule}:order-not-remainder`) ? (a, b) => a.i - b.i
    : on(`${rule}:tie-reversed`) ? (a, b) => b.rem - a.rem || b.i - a.i
      : (a, b) => b.rem - a.rem || a.i - b.i;
  [...out].sort(order).slice(0, Math.max(0, left)).forEach((o) => o.amt++);
  return out;
}

const share = (v, s) => (on('S6:ceil') ? Math.ceil((v * s) / MIL) : Math.floor((v * s) / MIL));
const okShare = (s) => Number.isInteger(s) && s >= 0 && s <= MIL;

function formOk(p) { // S1
  if (on('S1:lenient')) return !!p;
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

// What K1's socket holds, and whether this cMIP is asked (S1, S19).
function socket(x, termsId) {
  const t = x.acts.get(termsId);
  if (!t) return { stop: A('unchecked', 'S1', { reason: 'Terms not held' }) };
  if (t.body?.cmip !== CMIP && !on('S19:any-socket')) {
    return { stop: A('unchecked', 'S19', { reason: "K1's socket holds another cMIP: this one is not asked; a verifier lacking that one answers unchecked" }) };
  }
  return { t, p: t.body?.params };
}

function split(x, sid) {
  if (!x.memo.has(sid)) x.memo.set(sid, splitRaw(x, sid));
  return x.memo.get(sid);
}

function splitRaw(x, sid) {
  const s = x.acts.get(sid);
  if (!s) return A('unchecked', 'S3', { reason: 'the split is not held' });
  if (!on('S19:beneath-asked')) {
    if (listed(x, 'invalid', sid)) return A('invalid', 'Agreements 5.7.1', { beneath: 'S19' });
    if (listed(x, 'forks', sid)) return A('fork', 'Agreements 5.7.2', { beneath: 'S19' });
  }
  const so = socket(x, s.terms);
  if (so.stop) return so.stop;
  const { t, p } = so;
  if (!formOk(p)) return A('not valid', 'S1');
  if (p.division === 'play_count') {
    if (!t.clock && !on('S9:clock-undeclared')) return A('invalid', 'Agreements 5.8.6', { beneath: 'S9' });
    if (t.clock && !on('S19:anchoring-unread')) {
      const an = x.g.anchored?.[t.id];
      if (an === undefined) return A('unchecked', 'S19', { reason: "the Terms' anchoring to their clock is not held" });
      if (an !== 'shown') return A('not shown', 'S19', { reason: 'not yet anchored' });
    }
  }
  const named = p.division === 'waterfall' ? (s.settlement ? [s.settlement] : []) : (s.relies_on ?? []);
  if (!on('S18:endings-unread') && [sid, ...named].some((id) => listed(x, 'after_ending', id))) {
    return A('unchecked', 'S18', { reason: 'held: money after an agreement ends is not written' });
  }
  // S2: the split act
  if ((!on('S2:any-signer') && s.signer !== p.service) || s.for !== t.id || s.under !== t.id) return A('not valid', 'S2');
  if (!on('S2:k3-unread')) { const a = k3(x, sid); if (a !== 'valid') return A(a, 'S2', { reason: 'K3, read' }); }
  // S3: what came in
  if (named.some((id) => !x.acts.has(id))) {
    return on('S3:missing-is-no') ? A('not valid', 'S3') : A('unchecked', 'S3', { reason: 'a named act is not held' });
  }
  const namedActs = named.map((id) => x.acts.get(id));
  const recs = on('S3:count-unread') && p.division === 'waterfall' ? namedActs : namedActs.filter((a) => a.type === 'receipt');
  const uses = namedActs.filter((a) => a.type === 'use_record');
  if (p.division === 'waterfall' ? recs.length !== 1 : recs.length === 0) return A('not valid', 'S3', { reason: 'not one receipt named' });
  for (const r of recs) {
    const m = x.g.money?.[r.id];
    if (!m) return A('unchecked', 'S3', { reason: "the rail Module's answer is not held" });
    if (!on('S3:rail-unread')) {
      if (m.answer === 'pending' || m.answer === 'unknown') return A('not shown', 'S3', { reason: `the receipt divided is ${m.answer}` });
      if (m.answer !== 'valid' || m.rule5 === false || m.rule11 === 'nothing') return A('not valid', 'S3', { reason: 'the receipt does not count (rules 5, 9, 11)' });
    }
    const ptr = x.acts.get(r.paid);
    if (!ptr) return A('unchecked', 'S3', { reason: 'the pointer paid is not held' });
    if (ptr.payee !== t.id && !on('S3:any-pointer')) return A('not valid', 'S3', { reason: 'paid to no pointer made for the agreement' });
    if (!on('S3:k3-pointer-unread')) { const a = k3(x, ptr.id); if (a !== 'valid') return A(a, 'S3', { reason: 'K3 on the pointer, read' }); }
    if (r.amount?.[0] !== p.unit && !on('S3:any-unit')) return A('not valid', 'S3', { reason: 'another unit' });
  }
  // S4: one payment, one split; within a split, one payment counted once
  const pays = new Map();
  for (const r of recs) if (on('S4:count-twice') || !pays.has(x.g.money[r.id].payment)) pays.set(on('S4:count-twice') ? r.id : x.g.money[r.id].payment, r);
  if (!on('S4:payments-unread')) {
    const payOf = new Set(recs.map((r) => x.g.money[r.id].payment));
    for (const o of all(x, (a) => isSplit(a) && a.id !== sid && a.terms === s.terms)) {
      const on2 = (o.settlement ? [o.settlement] : o.relies_on ?? []).map((id) => x.g.money?.[id]?.payment).filter(Boolean);
      if (!on2.some((pm) => payOf.has(pm))) continue;
      if (on('S4:both-struck')) return A('not valid', 'S4');
      const after = shownAfter(x, sid, o.id, 'previous');
      if (after === true) return A('not valid', 'S4', { reason: `a split shown before it (${o.id}) divides the same payment` });
      if (after === 'unknown') return A('unchecked', 'S4', { reason: 'an act of the line is not held' });
      if (shownAfter(x, o.id, sid, 'previous') !== true) return A('not shown', 'S4', { reason: 'no order shown between two splits of one payment' });
    }
  }
  const uniq = [...pays.values()];
  const moved = (r) => (on('S3:reads-field') ? r.amount[1] : x.g.money[r.id].moved);
  const total = sum(uniq.map(moved));
  const stated = s.content?.lines ?? [];
  // the division
  let computed;
  if (p.division === 'waterfall') {
    const Rv = total, r0 = uniq[0];
    const tops = (p.top ?? []).map((tp) => ({ line: tp.line, to: tp.to, amount: share(Rv, tp.share) }));
    const feeLine = stated.find((l) => l.line === 'fee');
    const most = Math.floor((Rv * (p.fee?.max ?? 0)) / MIL);
    let fee = feeLine?.amount ?? 0;
    if (feeLine && (feeLine.to !== p.fee?.to || (fee > most && !on('S6:fee-unbounded')))) return A('not valid', 'S6');
    if (on('S6:fee-is-max')) fee = most;
    const roles = [];
    let unfilled = 0;
    for (const rl of p.roles ?? []) {
      const k = given(x, 'k5', `${rl.spot}@${r0.id}`);
      if (!k) return A('unchecked', 'S7', { reason: "the spot's K5 answer is not held" });
      if (k.answer === 'unchecked' && !on('S7:k5-unchecked-ignored')) return A('unchecked', 'S7', { reason: "the spot's answer is unchecked" });
      const holders = on('S7:k5-unread') ? [] : k.holders ?? [];
      if (k.answer === 'valid' && holders.length && k.terms === undefined) return A('unchecked', 'S7', { reason: 'the Terms the proof names are not given' });
      // 5.10.7: a filling has what the Terms its proof names give; one whose proof names other Terms fills no line here.
      if (k.answer === 'valid' && holders.length && (k.terms === t.id || on('S7:other-terms-fill'))) {
        const line = share(Rv, rl.share);
        const each = on('S7:shared-unequal') ? 0 : Math.floor(line / holders.length);
        holders.forEach((h, i) => roles.push({ line: rl.line, to: h, amount: on('S7:shared-unequal') ? (i === 0 ? line : 0) : each }));
      } else unfilled += share(Rv, rl.share);
    }
    let stake = given(x, 'stake', p.owners.of);
    if (!stake) {
      if (!on('S8:stake-missing-empty')) return A('unchecked', 'S8', { reason: 'the stake as given is not held' });
      stake = [];
    }
    const O = Rv - sum(tops.map((l) => l.amount)) - fee - sum(roles.map((l) => l.amount)) - (on('S7:unfilled-not-to-owners') ? unfilled : 0);
    const owners = lr(O, stake.map((h) => ({ who: h.holder, w: h.part })), 'S8').map((o) => ({ line: 'owners', to: o.who, amount: o.amt }));
    computed = [...tops, ...(feeLine || on('S6:fee-is-max') ? [{ line: 'fee', to: p.fee?.to, amount: fee }] : []), ...roles, ...owners];
  } else {
    const month = s.content?.month;
    if (!on('S9:clock-unread')) {
      for (const r of uniq) {
        const an = given(x, 'anchors', r.id);
        if (!an) return A('unchecked', 'S9', { reason: 'no anchoring on the clock the Terms name', qualifier: 'per clock' });
        if (an !== month) return A('not valid', 'S9', { qualifier: 'per clock', reason: 'a receipt of another month' });
      }
    }
    if (uses.length) x.used.add('use-record.md');
    if (!on('S9:records-unread')) {
      if (uses.length !== 1 || uses[0].signer !== p.module || uses[0].month !== month) return A('not valid', 'S9', { reason: 'not exactly one use record of the module for the month' });
      const u0 = uses[0];
      const rival = all(x, (a) => a.type === 'use_record' && a.id !== u0.id && a.signer === u0.signer && a.month === month &&
        JSON.stringify(a.plays) !== JSON.stringify(u0.plays));
      if (rival.length) return A('unchecked', 'S9', { reason: 'two use records disagree' });
    }
    const u = uses[0] ?? { plays: [] };
    const cutOf = (r) => share(moved(r), p.cut.share);
    const cut = sum(uniq.map(cutOf));
    const playsBy = (filter) => p.creators.map((c) => ({ who: c, w: sum(u.plays.filter((pl) => filter(pl) && pl[1] === c).map((pl) => pl[2])) }));
    const got = new Map(p.creators.map((c) => [c, 0]));
    const add = (rows) => rows.forEach((o) => got.set(o.who, got.get(o.who) + o.amt));
    if (p.model === 'pro_rata' || on('S9:pro-rata-only')) add(lr(total - cut, playsBy(() => true), 'S9'));
    else {
      x.used.add('listener.md');
      const byL = new Map(); let common = 0;
      for (const r of uniq) {
        const listener = x.acts.get(r.answers)?.to;
        const net = moved(r) - cutOf(r);
        const has = listener && u.plays.some((pl) => pl[0] === listener && pl[2] > 0);
        if (has) byL.set(listener, (byL.get(listener) ?? 0) + net); else common += net;
      }
      for (const l of [...byL.keys()].sort()) add(lr(byL.get(l), playsBy((pl) => pl[0] === l), 'S9'));
      if (common && !on('S9:silent-dropped')) add(lr(common, playsBy(() => true), 'S9'));
    }
    computed = [{ line: 'cut', to: p.cut.to, amount: cut }, ...p.creators.map((c) => ({ line: 'creator', to: c, amount: got.get(c) }))];
  }
  // S5: lines of zero are not stated
  if (!on('S5:zero-stated')) computed = computed.filter((l) => l.amount !== 0);
  else if (p.division === 'play_count') computed = computed.filter((l) => l.line === 'cut' || l.amount !== 0);
  if (stated.some((l) => l.amount === 0) && !on('S5:zero-allowed')) return A('not valid', 'S5', { reason: 'a line of zero is stated' });
  // S16: rail fee borne
  for (const l of stated) {
    const fb = l.fee_borne ?? 0;
    if (fb <= 0) continue;
    if (p.rail_fee !== 'receiver') { if (on('S16:service-unread')) continue; return A('not valid', 'S16', { reason: 'a fee borne under `service`' }); }
    if (on('S16:receiver-unread')) return A('not valid', 'S16', { reason: 'a fee borne under `service`' });
    if (fb > (p.max_fee ?? 0) && !on('S16:max-unread')) return A('not valid', 'S16', { reason: 'above max_fee' });
    if (fb > l.amount && !on('S16:over-line-unread')) return A('not valid', 'S16', { reason: 'above its line' });
  }
  // S10: sum
  if (sum(stated.map((l) => l.amount)) !== total && !on('S10:sum-unchecked')) return A('not valid', 'S10', { total });
  if (on('S11:match-unchecked')) return A('valid', 'S11', { lines: stated.map((l) => [l.line, l.to, l.amount]) });
  // S5 then S11: order, then match
  const key = (l) => `${l.line}|${l.to}|${l.amount}`;
  const a1 = stated.map(key), a2 = computed.map(key);
  const same = on('S5:order-free') ? [...a1].sort().join() === [...a2].sort().join() : a1.join() === a2.join();
  if (!same) {
    if ([...a1].sort().join() === [...a2].sort().join()) return A('not valid', 'S5');
    return A('not valid', 'S11', { computed });
  }
  return A('valid', 'S11', { lines: computed.map((l) => [l.line, l.to, l.amount]) });
}

function due(x, sid, payee) {
  if (split(x, sid).answer !== 'valid') return null;
  const mine = (x.acts.get(sid).content?.lines ?? []).filter((l) => l.to === payee);
  return mine.length ? sum(mine.map((l) => l.amount - (on('S16:gross-due') ? 0 : l.fee_borne ?? 0))) : null;
}

function settled(x, iid) { // Money draft 15, rules 14 and 15, as this cMIP reads them
  const inv = x.acts.get(iid);
  if (!inv) return A('unchecked', 'S14', { reason: 'the invoice is not held' });
  const closesOk = (e) => on('S19:any-closer') || (e.for ? e.for === inv.for && e.under === inv.under && k3(x, e.id) === 'valid' : e.signer === inv.signer);
  const ends = all(x, (a) => a.type === 'invoice_end' && a.closes === iid && closesOk(a));
  if (ends.length === 0) return A('not settled', 'Money rule 15', { qualifier: 'as shown', reason: 'no invoice end that closes it (rule 14)' });
  if (ends.length > 1 && !on('S19:fork-chosen')) return A('fork', 'S19', { reason: 'two invoice ends: a fork, shown (the MOR lead, 30 November)' });
  const e = ends[0];
  if (!e.settled_by) return A('not settled', 'Money rule 15', { qualifier: 'as shown', reason: 'closed without a transaction' });
  const r = x.acts.get(e.settled_by);
  if (!r) {
    if (on('S14:missing-unchecked')) return A('unchecked', 'S14');
    return A('not settled', 'Money rule 15', { qualifier: 'as shown', missing: e.settled_by });
  }
  const m = x.g.money?.[r.id];
  let counts = m && m.answer === 'valid' && m.rule5 !== false && m.rule11 !== 'nothing';
  if (m && m.rule11 === 'nothing' && on('S17:batch-share')) {
    const recs = all(x, (a) => a.type === 'receipt' && x.g.money?.[a.id]?.payment === m.payment);
    const asked = sum(recs.map((a) => x.acts.get(a.answers)?.amount?.[1] ?? 0));
    counts = m.answer === 'valid' && m.moved >= asked;
  }
  if (counts && on('S17:tx-one-payment')) {
    const tx = (pm) => String(pm).split(':')[0];
    const first = all(x, (a) => a.type === 'receipt' && x.g.money?.[a.id] && tx(x.g.money[a.id].payment) === tx(m.payment)).map((a) => a.id).sort()[0];
    if (first !== r.id) counts = false;
  }
  if (counts && on('S15:reads-payer') && r.for && k3(x, r.id) !== 'valid') counts = false;
  let amt = m?.moved ?? 0;
  if (on('S17:receipts-add')) amt = sum(all(x, (a) => a.type === 'receipt' && a.answers === iid && x.g.money?.[a.id]?.answer === 'valid').map((a) => x.g.money[a.id].moved));
  const meets = on('S14:moved-unread') || (on('S14:exact') ? amt === inv.amount[1] : amt >= inv.amount[1]);
  const ok = counts && r.answers === iid && r.amount[0] === inv.amount[0] && meets;
  return ok ? A('settled', 'Money rule 15', { qualifier: 'as shown' }) : A('not settled', 'Money rule 15', { qualifier: 'as shown' });
}

function payoutForm(x, iid) { // Money rule 7, S12, S18
  const inv = x.acts.get(iid);
  if (!inv || inv.type !== 'invoice') return A('unchecked', 'S12', { reason: 'the invoice is not held' });
  if (!on('S12:rule7-unread') && (inv.for ? inv.payee !== inv.for || inv.under !== inv.for : inv.signer !== inv.payee)) return A('invalid', 'Money rule 7');
  if (!on('S18:endings-unread') && listed(x, 'after_ending', iid)) return A('unchecked', 'S18', { reason: 'held: money after an agreement ends is not written' });
  x.used.add(ENV);
  const refs = inv.refs ?? [];
  if (!refs.length) return on('S12:no-refs-ok') ? A('valid', 'S12') : A('not valid', 'S12', { reason: 'names no split' });
  if (refs.some((r) => !x.acts.has(r))) return on('S12:missing-split-no') ? A('not valid', 'S12') : A('unchecked', 'S12', { reason: 'a split it names is not held' });
  if (!refs.every((r) => isSplit(x.acts.get(r)))) return A('not valid', 'S12');
  for (const r of refs) {
    const sa = split(x, r);
    if (sa.answer === 'unchecked') return A('unchecked', 'S12', { reason: 'a split it names is unchecked' });
    if (sa.answer !== 'valid') return A('not valid', 'S12', { reason: 'a split it names is not valid' });
  }
  const terms = new Set(refs.map((r) => x.acts.get(r).terms));
  if (terms.size !== 1 || (inv.serves !== [...terms][0] && !on('S12:any-serves'))) return A('not valid', 'S12', { reason: 'serves no Terms of the split' });
  if (inv.amount[0] !== x.acts.get([...terms][0]).body.params.unit && !on('S12:any-unit')) return A('not valid', 'S12', { reason: 'another unit' });
  if (inv.for) {
    if (on('S12:agreement-payee-refused')) return A('not valid', 'S12');
    if (!on('S12:k3-invoice-unread')) { const a = k3(x, iid); if (a !== 'valid') return A(a, 'S12', { reason: 'K3 on the invoice, read' }); }
  }
  return A('valid', 'S12');
}

function payout(x, iid) { // S13
  const f = payoutForm(x, iid);
  if (f.answer !== 'valid') return f;
  const inv = x.acts.get(iid);
  if (!(inv.refs ?? []).length) return f;
  let dues = inv.refs.map((r) => due(x, r, inv.payee));
  if (dues.some((d) => d === null)) {
    if (!on('S13:no-line-unread')) return A('not valid', 'S13', { reason: 'the payee has no line in a split it names' });
    dues = dues.map((d) => d ?? 0);
  }
  if (inv.refs.length > 1) {
    if (on('S13:gather-unread')) return A('not valid', 'S13', { reason: 'a gathering is no payout' });
    const okAmt = on('S13:gather-inexact') ? inv.amount[1] <= sum(dues) : inv.amount[1] === sum(dues);
    if (!okAmt) return A('not valid', 'S13', { reason: 'a gathering must pay the dues it names exactly' });
  } else if (on('S13:part-must-be-whole') && inv.amount[1] !== dues[0]) return A('not valid', 'S13', { reason: 'not the whole due' });
  // The parts, in order (B1): a part counts against the due with the parts shown before it, in its
  // signer's line (`prev`, read as knots, draft 26 5.13.3); a later part never strikes an earlier one.
  const contrib = (a, r, d) => (a.refs.length > 1 ? d : a.amount[1]);
  for (const [i, r] of inv.refs.entries()) {
    const d = dues[i];
    const sibs = all(x, (a) => a.type === 'invoice' && a.id !== iid && a.payee === inv.payee && (a.refs ?? []).includes(r) &&
      payoutForm(x, a.id).answer === 'valid');
    const mine = contrib(inv, r, d);
    if (on('S13:no-cap')) continue;
    if (on('S13:parts-unordered')) {
      if (mine + sum(sibs.map((a) => contrib(a, r, d))) > d) return A('not valid', 'S13', { reason: 'payout invoices exceed the due' });
      continue;
    }
    const before = [], loose = [];
    for (const a of sibs) {
      const ab = shownAfter(x, iid, a.id, 'prev');
      if (ab === 'unknown') return A('unchecked', 'S13', { reason: 'an act of the payee\'s line is not held' });
      if (ab === true) { before.push(a); continue; }
      const ba = shownAfter(x, a.id, iid, 'prev');
      if (ba === 'unknown') return A('unchecked', 'S13', { reason: 'an act of the payee\'s line is not held' });
      if (ba !== true) loose.push(a);
    }
    const head = sum(before.map((a) => contrib(a, r, d))) + mine;
    if (head > d) return A('not valid', 'S13', { reason: 'with the parts shown before it, it exceeds the due' });
    if (!on('S13:fork-chosen') && loose.some((a) => head + contrib(a, r, d) > d)) {
      return A('fork', 'S13', { reason: 'two parts with no order shown that cannot both stand within the due' });
    }
  }
  return A('valid', 'S13');
}

function line(x, sid, payee) { // S14
  const sa = split(x, sid);
  if (sa.answer !== 'valid') return A(sa.answer, sa.rule, { reason: 'the split is not valid' });
  const d = due(x, sid, payee);
  if (d === null) return A('not valid', 'S13', { reason: 'no line' });
  x.used.add(ENV);
  const cands = all(x, (a) => a.type === 'invoice' && a.payee === payee && (a.refs ?? []).includes(sid) &&
    !(on('S13:gather-first-only') && a.refs.length > 1 && a.refs[0] !== sid));
  const ans = cands.map((a) => [a, payout(x, a.id)]);
  const held = ans.find(([, p]) => p.rule === 'S18');
  if (held) return A('unchecked', 'S18', { reason: held[1].reason });
  const forked = ans.find(([, p]) => p.answer === 'fork');
  if (forked) return A('fork', 'S13', { reason: forked[1].reason });
  const ok = ans.filter(([, p]) => p.answer === 'valid').map(([a]) => a);
  const hb = x.acts.get(x.acts.get(sid).terms).body.params.hold_below ?? 0;
  if (!ok.length) {
    if (on('S14:no-invoice-not-settled')) return A('not settled', 'S14', { qualifier: 'as shown', owed: d });
    return A('not shown', 'S14', { qualifier: 'as shown', owed: d, reason: d < hb && !on('S14:hold-unread') ? 'held below hold_below' : 'no payout invoice held' });
  }
  if (on('S14:one-invoice-only') && ok.length > 1) return A('not settled', 'S14', { qualifier: 'as shown', owed: d });
  let paid = 0, allSettled = true;
  for (const a of ok) {
    const st = settled(x, a.id);
    if (st.answer === 'fork') return A('fork', 'S19', { reason: st.reason });
    if (st.missing) {
      if (on('S14:missing-receipt-no')) { allSettled = false; continue; }
      return A('unchecked', 'S14', { reason: `the receipt ${st.missing} is not held` });
    }
    if (st.answer === 'settled') {
      const r = x.acts.get(all(x, (e) => e.type === 'invoice_end' && e.closes === a.id)[0]?.settled_by);
      paid += on('S14:sum-moved') ? x.g.money?.[r?.id]?.moved ?? 0 : a.refs.length > 1 ? d : a.amount[1];
    } else allSettled = false;
  }
  if (paid === d || (on('S14:short-settled') && allSettled)) return A('settled', 'S14', { qualifier: 'as shown' });
  return A('not settled', 'S14', { qualifier: 'as shown', owed: Math.max(0, d - paid) });
}

function receipt(x, rid) { // S3: a receipt that came in, divided or not
  const r = x.acts.get(rid);
  const by = on('S3:never-divided') ? [] : all(x, (a) => isSplit(a) && (a.settlement === rid || (a.relies_on ?? []).includes(rid)) &&
    (on('S3:always-divided') || split(x, a.id).answer === 'valid'));
  if (on('S3:always-divided') && !by.length) return A('shown', 'S3', { reason: 'divided' });
  if (by.length) return A('shown', 'S3', { reason: `divided by ${by.map((a) => a.id).join(', ')}` });
  return A('not shown', 'S3', { qualifier: 'as shown', owed: x.g.money?.[rid]?.moved ?? r?.amount?.[1] });
}

function filling(x, spot, holder) { // S20: K1's own part, whether what a filling gave still applies
  const k = x.g.fillings?.[`${spot}@${holder}`];
  if (!k) return A('unchecked', 'S20', { reason: "K5's answer on the filling is not held" });
  if (k.answer !== 'valid') return A(k.answer, 'S20', { reason: 'K5, read' });
  const so = socket(x, k.terms); // 5.10.2, 5.10.7: read from the Terms its proof names
  if (so.stop) return so.stop.rule === 'S1' ? A('unchecked', 'S20', { reason: 'the Terms its proof names are not held' }) : so.stop;
  if (!(so.p?.roles ?? []).some((r) => r.spot === spot) && !on('S20:other-spot-read')) {
    return A('unchecked', 'S20', { reason: 'the plan names no line for this spot; what else the words give, this cMIP does not read' });
  }
  if (on('S20:held-always')) return A('unchecked', 'S18', { reason: 'held: money after an agreement ends is not written' });
  if (on('S20:reads-k4')) { // draft 2's S20, kept only as a mutant: it crosses 5.10.6
    const ended = x.g.ended?.[so.t.id] ?? 'not valid';
    if (ended === 'valid') return A('unchecked', 'S18', { reason: 'held' });
    if (ended !== 'not valid') return A('unchecked', 'S20', { reason: "the ending condition's answer is unchecked" });
  }
  return A('valid', 'S20', { qualifier: 'as shown', reason: 'the plan states no end for a role line; no ending is read (5.10.6)' });
}

function reading(x, termsId) { // S21: the reading for people, of the plan
  const so = socket(x, termsId);
  if (so.stop) return so.stop;
  if (!formOk(so.p)) return A('not valid', 'S1');
  if (on('S21:no-reading')) return A('unchecked', 'S21', { reason: 'no reading given' });
  const p = so.p;
  const label = on('S21:read-as-words') ? 'the words say' : 'the plan, as the parameters of the cMIP in K1\'s socket state it; not a reading of the words';
  const parts = p.division === 'waterfall'
    ? [...(p.top ?? []).map((t) => `${t.line}: ${t.share} millionths to ${t.to}`), `fee: at most ${p.fee?.max ?? 0} millionths to ${p.fee?.to}`,
      ...(p.roles ?? []).map((r) => `${r.line}: ${r.share} millionths to whoever fills ${r.spot}`), `owners: the rest, by the stake of ${p.owners.of}`]
    : [`cut: ${p.cut.share} millionths to ${p.cut.to}`, `creators (${p.model}): ${p.creators.join(', ')}, by the use record of ${p.module}`];
  return A('shown', 'S21', { label, plan: parts });
}

function moneyOnly(x, id) { // Money draft 15, rule 4
  const a = x.acts.get(id);
  if (a?.for && on('S15:money-only-reads-power')) return A(k3(x, id), 'Money rule 4');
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
    case 'reading': return reading(x, q.terms);
    default: throw new Error(`unknown question ${q.q}`);
  }
}

const sig = (r) => JSON.stringify([r.answer, r.rule, r.qualifier ?? null, r.owed ?? null, r.lines ?? null, r.reason ?? null, r.label ?? null]);
function matches(got, exp) {
  if (got.answer !== exp.answer || got.rule !== exp.rule) return false;
  for (const k of ['qualifier', 'owed', 'reason', 'label']) if (k in exp && got[k] !== exp[k]) return false;
  if ('lines' in exp && JSON.stringify(got.lines) !== JSON.stringify(exp.lines)) return false;
  return true;
}
function run(c, m) {
  MUT = m;
  try { const x = ctxOf(c); const got = ask(x, c.question); return { got, used: [...x.used].sort() }; } finally { MUT = null; }
}

console.log('Split, draft 3: checking the text against its vectors. This is no verifier of the core.');
console.log(`Vectors: ${file}\n`);
const ALLM = RULES.flatMap((r) => Object.keys(MUTANTS[r]).map((m) => `${r}:${m}`));
const killed = Object.fromEntries(ALLM.map((m) => [m, []]));
const decidedBy = Object.fromEntries(RULES.map((r) => [r, []]));
const crashes = [];
const standIns = {};
let bad = 0, mustFail = 0, restsOnStandIn = 0;
const wordSeen = new Set();
const show = (r) => `${r.answer} (${r.rule})${r.qualifier ? ` ${r.qualifier}` : ''}${'owed' in r ? ` owed ${r.owed}` : ''}`;
for (const c of V.cases) {
  const { got, used } = run(c, null);
  const decided = {};
  for (const m of ALLM) {
    let g2;
    try { g2 = run(c, m).got; } catch (e) { crashes.push(`${c.id} under ${m}: ${e.message}`); continue; }
    if (sig(g2) !== sig(got)) { const r = m.split(':')[0]; (decided[r] ||= []).push(m.split(':')[1]); killed[m].push(c.id); }
  }
  Object.keys(decided).forEach((r) => decidedBy[r].push(c.id));
  const named = c.decides;
  const listedSI = [...(c['stand-in'] ?? [])].sort();
  const okAnswer = matches(got, c.expected);
  const okRule = !!decided[named];
  const okSI = JSON.stringify(listedSI) === JSON.stringify(used);
  const ok = okAnswer && okRule && okSI;
  if (!ok) bad++;
  if (c.must_fail) mustFail++;
  if (used.length) restsOnStandIn++;
  used.forEach((f) => { standIns[f] = (standIns[f] ?? 0) + 1; });
  wordSeen.add(c.expected.answer);
  if (c.expected.qualifier) wordSeen.add(c.expected.qualifier);
  console.log(`${ok ? 'MATCH   ' : 'MISMATCH'} ${c.id.padEnd(5)} ${JSON.stringify(c.question)} -> ${show(got)}; decides ${named}` +
    `${okRule ? ` (by ${decided[named].join(', ')})` : ': DID NOT decide it'}; decided by ${Object.keys(decided).join(', ') || 'none'}` +
    (used.length ? `; stand-in: ${used.join(', ')}` : '') +
    (okAnswer ? '' : `\n         expected ${show(c.expected)}${c.expected.lines ? ` lines ${JSON.stringify(c.expected.lines)}` : ''}; got ${JSON.stringify(got)}`) +
    (okSI ? '' : `\n         stand-ins listed ${JSON.stringify(listedSI)}; read ${JSON.stringify(used)}`));
}
const unkilled = ALLM.filter((m) => !killed[m].length);
const noCase = RULES.filter((r) => !V.cases.some((c) => c.decides === r));
const missWords = WORDS.filter((w) => !wordSeen.has(w));
// The vectors' form.
const termsActs = [...Object.values(V.fixtures).flatMap((f) => f.acts.map((a) => [a, f])),
  ...V.cases.flatMap((c) => (c.add ?? []).map((a) => [a, V.fixtures[c.fixture]]))].filter(([a]) => a.type === 'terms');
const lean = termsActs.filter(([a]) => 'split_socket' in a).length;
const noText = termsActs.filter(([a, f]) => !f.acts.some((w) => w.id === a.body?.text && w.type === 'text')).length;
const oldKind = [...Object.values(V.fixtures).flatMap((f) => f.acts), ...V.cases.flatMap((c) => c.add ?? [])]
  .filter((a) => ['cmip-split-d1', 'cmip-split-d2'].includes(a.kind) || ['cmip-split-d1', 'cmip-split-d2'].includes(a.body?.cmip)).length;
const steps = V.suite_steps ?? [];
const verdicts = {};
steps.forEach((s) => { verdicts[s.verdict] = (verdicts[s.verdict] ?? 0) + 1; });

console.log('\nRules, and the cases whose answer one of their mutants changes:');
for (const r of RULES) console.log(`  ${r.padEnd(4)} ${Object.keys(MUTANTS[r]).length} mutants; named by ${V.cases.filter((c) => c.decides === r).length} cases; decides ${decidedBy[r].length}: ${decidedBy[r].join(' ')}`);
console.log(`\n${ALLM.length} mutants over ${RULES.length} rules. Mutants no case tells apart from the text: ${unkilled.length ? unkilled.join(', ') : 'none'}.`);
console.log(`Crashes under a mutant (faults of this checker, never a decision): ${crashes.length ? `\n  ${crashes.join('\n  ')}` : 'none'}.`);
console.log(`Rules no case names in \`decides\`: ${noCase.length ? noCase.join(', ') : 'none'}.`);
console.log(`\nCases: ${V.cases.length}; match: ${V.cases.length - bad}; mismatch: ${bad}; cases that must fail: ${mustFail}.`);
console.log('A match is: the expected answer, the named rule among those that decided it, and the stand-ins read exactly those listed.');
console.log(`Cases resting on a stand-in: ${restsOnStandIn}; by file: ${Object.entries(standIns).sort().map(([k, v]) => `${k} ${v}`).join(', ')}.`);
console.log(`Answer words given: ${WORDS.length - missWords.length} of ${WORDS.length}${missWords.length ? `; missing ${missWords.join(', ')}` : ''}.`);
console.log(`Suite steps: ${steps.length}; ${Object.entries(verdicts).map(([k, v]) => `${k} ${v}`).join(', ')}.`);
console.log(`Terms acts: ${termsActs.length}; carrying \`split_socket\`: ${lean}; whose \`body\` names no Text act held: ${noText}; acts naming an earlier draft's label: ${oldKind}.`);
console.log('Used is not checked: a match says the text and its vectors agree, never that the cMIP works.');
process.exit(bad || unkilled.length || crashes.length || noCase.length || missWords.length || lean || noText || oldKind ? 1 : 0);
