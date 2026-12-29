// DubLaw, wave 1, session B: the three endings by signatures on the MIR's rewrite, as code.
// Built on the MIR's rewrite (MOR 1fd7fd55, docs/mir/next/MIR.md, sha256 1e887822...), a draft, not a frozen core.
// "This version of agreements is not to be used bare. Big warning needs to be placed on it." "If agreements it's always a cMIP"
//
// THIS IS NOT A VERIFIER OF THE CORE. It checks that each text and its vectors agree, and nothing more.
// It reads no bytes and checks no signature. Every other socket's answer (the completion, task 19; a power,
// task 20; a kind, task 23; the keepers, task 24; a spot, task 22; the anchoring, task 11) is taken as the
// case gives it in "given", never computed. What it computes is what the three texts say, in two parts:
//   beneath: what the grammar does before and after the condition is asked (5.4.2(a): which acts are an
//   attempt and which are left out; 5.4.4: a pointer counts once its Terms are complete; 5.5.1, 5.12.2,
//   5.5.3: in whose name a signature counts; 5.4.5: which of two attempts is first), marked as the grammar's;
//   the condition's own: who is counted, how many, out of form, and the answer word of each attempt alone.
// Built from the wave-four checker (tools/dublaw/launch-set/_shared/endings-by-signatures.mjs); what changed
// is listed in reports/dublaw/wave-1/B/report.md.
// Shared by the three checkers under tools/dublaw/wave-1/endings/<text>/check.mjs.
// Licence: MIT or Apache 2.0, at your choice (README.md). Author: Nobody, allegedly.

export const DEFAULT_LABEL = 'the default of 5.4.2(e), by default';

const isNone = (p) => p === undefined || p === null || (Array.isArray(p) && p.length === 0);

// The known parties of Terms (5.3.2): the parties named as signers or as agreements, never a role.
const known = (parties) =>
  parties
    .map((p, pos) => ({ p, pos }))
    .filter(({ p }) => !p.role)
    .map(({ p, pos }) => ({ pos, name: p.signer ?? p.agreement, isAgreement: !!p.agreement }));

// The three ways of counting. `select` answers who is counted and how many; a need the Terms do not
// supply (5.9.4) is returned as { need }: the Terms are invalid, naming the need and the cMIP.
export const MODES = {
  'the-default-ending-condition-read': {
    prefix: 'D', label: DEFAULT_LABEL, isDefault: true,
    select(parties) { const named = known(parties); return { named, k: named.length }; },
  },
  'ending-majority-known-parties': {
    prefix: 'MJ', label: 'ending-majority-known-parties', isDefault: false,
    select(parties, params) {
      if (!isNone(params)) return { need: 'no parameters: the socket holds parameters this cMIP does not read' };
      const named = known(parties);
      return { named, k: Math.floor(named.length / 2) + 1 }; // more than half; a half is no majority
    },
  },
  'ending-k-of-n-named': {
    prefix: 'KN', label: 'ending-k-of-n-named', isDefault: false,
    select(parties, params) {
      const bad = (why) => ({ need: why });
      if (!params || typeof params !== 'object' || Array.isArray(params)) return bad('a map of named and k');
      const keys = Object.keys(params).sort().join(',');
      if (keys !== 'k,named') return bad('a map of exactly named and k');
      const { named, k } = params;
      if (!Array.isArray(named) || named.length === 0) return bad('named: a list of one or more positions');
      if (new Set(named).size !== named.length) return bad('named: no position twice');
      for (const i of named) {
        if (!Number.isInteger(i) || i < 0 || i >= parties.length) return bad(`named: position ${i} is a position of parties`);
        if (parties[i].role) return bad(`named: position ${i} is a known party, a signer or an agreement, not a role`);
      }
      if (!Number.isInteger(k) || k < 1 || k > named.length) return bad(`k between 1 and ${named.length}, the positions named`);
      const all = known(parties);
      return { named: named.map((i) => all.find((x) => x.pos === i)), k };
    },
  },
};

// Every act id in a field of an act is a knot (5.8.1). `for` names a root, an act id.
const refsOf = (a) => [a.terms, a.for, a.continues, a.settlement,
  ...(Array.isArray(a.previous) ? a.previous : [a.previous]),
  ...(a.relies_on ?? []), ...(a.closing_pointer ?? []), ...(a.resolves ?? [])].filter(Boolean);

const prevKey = (a) => isNone(a.previous) ? '[]' : String(a.previous);

// The payload fields that one signing shares (5.12.2): 1 terms, 2 kind, 3 content, 9 settlement,
// 10 resolves, 11 continues, 12 role; and the same `for`.
const signingKey = (s) => JSON.stringify([s.terms, s.kind, s.content ?? null, s.settlement ?? null,
  s.resolves ?? null, s.continues ?? null, s.role ?? null, s.for ?? null]);

export function evaluate(c, textName) {
  const acts = new Map(c.acts.map((a) => [a.id, a]));
  const g = c.given ?? {};
  const trace = new Set();
  const t = (id) => trace.add(id);
  const rootId = c.ask.of;
  const R = acts.get(rootId);
  const res = { checked_under: null, left_out: [], not_put: {}, attempts: {}, beneath: null, trace: [] };
  const done = () => { res.trace = [...trace].sort(); return res; };
  if (!R) { res.beneath = { order: 'unchecked', rule: '5.4.2(a)', why: 'the Terms asked about are not held' }; return done(); }

  // Which way of counting the socket asks (5.4.2(e), (g)).
  const cond = R.condition ?? null;
  let mode;
  if (cond === null) { mode = MODES['the-default-ending-condition-read']; }
  else if (MODES[cond.cmip] && g.cmip_held !== false) { mode = MODES[cond.cmip]; }
  else {
    res.checked_under = cond.cmip;
    res.beneath = { order: 'unchecked', rule: '5.4.2(g)', why: 'the condition names a cMIP the verifier does not implement' };
    t('5.4.2(g)'); return done();
  }
  res.checked_under = mode.label;
  if (R.anchoring && typeof g.anchored?.[rootId] !== 'number') {
    t('5.9.5'); res.beneath = { order: 'not yet anchored', rule: '5.9.5', why: 'the Terms themselves are not anchored to the record they name: nothing under them counts; not shown, as anchored, "not yet anchored"' };
    return done();
  }
  const r = (n) => mode.isDefault ? '5.4.2(e)' : `${mode.prefix}-R${n}`;

  // Parameters (5.9.4): a need the Terms do not supply makes the Terms invalid, naming the need and the cMIP.
  const sel = mode.select(R.parties, cond?.params);
  if (sel.need) {
    if (g.declaration_held === false) { t(r(3)); res.terms = { answer: 'unchecked', rule: '5.9.4', why: "the cMIP's declaration is not held" }; return done(); }
    t(r(3)); res.terms = { answer: 'invalid', rule: '5.9.4', need: sel.need, cmip: mode.label }; return done();
  }
  const { named, k } = sel;
  if (mode.isDefault) t('5.4.2(e)'); else t(r(2));
  const namedNames = new Set(named.map((x) => x.name));
  const knownOfR = new Set(known(R.parties).map((x) => x.name));

  // Fillings (task 22's answer): only an unknown party's; a known party who fills a spot stays known (5.3.2).
  const fillings = (g.fillings ?? []).filter((f) => f.terms === rootId && !knownOfR.has(f.holder)).map((f) => f.holder);
  if (fillings.length) { t('5.11.4'); res.fillings_not_reached = fillings; }

  // Keepers (5.9.2, 5.9.3): which the answer rests on.
  const keepersOf = (T) => T.keeper ?? [];
  const reached = (T) => keepersOf(T).filter((kp) => !(g.keepers_unreachable ?? []).includes(kp));
  if (keepersOf(R).length) res.rests_on_keepers = { count: reached(R).length, which: reached(R) };

  // The standing of an act under Terms T: at the keepers (5.9.2), anchored where T names a record (5.9.5).
  const standing = (a, T) => {
    if (keepersOf(T).length) {
      const at = g.at_keepers?.[a.id] ?? 'at every keeper';
      if (at === 'not shown' || at === 'not valid') return { out: `${at} at the keepers`, rule: '5.9.2' };
      if (at === 'unchecked') return { unsure: 'a keeper it would be fetched from could not be reached (5.9.2)' };
    }
    if (T.anchoring) {
      const an = g.anchored?.[a.id];
      if (an === undefined || an === 'not anchored') return { out: 'not anchored to the record the Terms name', rule: '5.9.5' };
      if (an === 'unchecked') return { unsure: 'the anchoring task gives no answer for it (5.9.5)' };
    }
    return {};
  };

  // "Shown after" (5.8.3): a path of knots from b back to a; an act named and not held makes it unchecked.
  const memo = new Map();
  const shownAfter = (b, a) => {
    const key = b + '>' + a;
    if (memo.has(key)) return memo.get(key);
    const seen = new Set(); let missing = false; const stack = [...refsOf(acts.get(b) ?? {})];
    let out = false;
    while (stack.length) {
      const id = stack.pop();
      if (id === a) { out = true; break; }
      if (seen.has(id)) continue; seen.add(id);
      const x = acts.get(id);
      if (!x) { if (!R.parties.some((p) => p.signer === id)) missing = true; continue; }
      stack.push(...refsOf(x));
    }
    const v = out ? true : (missing ? 'unchecked' : false);
    memo.set(key, v); return v;
  };

  // A signer's line within one agreement (5.6.1): a fork where two acts name the same previous (5.6.2);
  // resolved by a resolve of that line naming every tip (5.7.4). Returns the tips left out, by act id.
  const forkedTips = (agr) => {
    const within = c.acts.filter((a) => a.id === agr || (a.act === 'Statement' && a.terms === agr));
    const groups = new Map();
    for (const a of within) {
      if (a.kind === 'resolve') continue;
      const key = a.signer + '|' + prevKey(a);
      groups.set(key, [...(groups.get(key) ?? []), a]);
    }
    const forks = [];
    for (const [, grp] of groups) {
      if (grp.length < 2) continue;
      const tips = grp.map((a) => a.id);
      const resolve = within.find((a) => a.kind === 'resolve' && a.signer === grp[0].signer && prevKey(a) === prevKey(grp[0])
        && tips.every((id) => (a.resolves ?? []).includes(id)) && tips.includes(a.continues));
      forks.push({ signer: grp[0].signer, tips, resolve: resolve ?? null });
    }
    return forks;
  };

  // In whose name a signature act counts (5.5.1, 5.12.2, 5.5.3), as the grammar reads it.
  // Returns [{ name, unsure, note }] for the names credited by this act, or notes alone.
  const creditsOf = (s, sort, onPointer, group) => {
    const notes = [];
    if (!s.for) { t('5.5.1'); return { credits: [{ name: s.signer, unsure: false }], notes }; }
    const x = s.for;
    t('5.5.1'); t('5.12.2'); // an act made for an agreement is read under 5.12.2, held or not
    const xT = acts.get(x);
    if (!xT || xT.act !== 'Terms') { return { credits: [{ name: x, unsure: true }], notes: [`${x}'s Terms are not held: whether ${s.id} counts in its name is unchecked (5.12.2)`] }; }
    if (!known(xT.parties).some((y) => y.name === s.signer)) { return { credits: [], notes: [`${s.signer} is no known party of ${x}: ${s.id} is not valid in its name (5.5.1(b))`] }; }
    const dis = g.dissolved?.[x];
    if (dis) {
      t('5.5.3');
      if ((dis.after ?? []).includes(s.id)) return { credits: [], notes: [`${s.id} is made for ${x} after its dissolution: not valid (5.5.3)`] };
      if (!(dis.before ?? []).includes(s.id)) return { credits: [], notes: [`${s.id} is made for ${x}, dissolved, with no order shown against the dissolution: not shown (5.5.3)`] };
    }
    const powers = (xT.powers ?? []).filter((p) => p.sort === sort);
    if (powers.length) {
      const p = g.power?.[s.id];
      if (p === 'valid') return { credits: [{ name: x, unsure: false }], notes: [`${s.id} counts in ${x}'s name through a power of sort ${sort} (5.12.2, task 20)`] };
      if (p === 'not valid' || p === 'ended') return { credits: [], notes: [`${s.id} is made for ${x} and its power answers ${p}: it counts in no name (5.5.1(b)${p === 'ended' ? ', 5.5.3' : ''})`] };
      return { credits: [{ name: x, unsure: true }], notes: [`the power's cMIP for ${s.id} gives no answer the verifier holds: unchecked (5.12.2)`] };
    }
    // No power of that sort: x signs by every one of its signers, one signing (5.12.2).
    const signers = known(xT.parties).filter((y) => !y.isAgreement).map((y) => y.name);
    const same = group.filter((o) => o.for === x && signingKey(o) === signingKey(s));
    const whole = signers.every((sg) => same.some((o) => o.signer === sg));
    if (whole) return { credits: [{ name: x, unsure: false }], notes: [`${x} signs by every one of its signers, one signing (5.12.2)`] };
    const differing = group.filter((o) => o.for === x && signingKey(o) !== signingKey(s));
    return { credits: [], notes: [differing.length
      ? `${x}'s signers' acts are not one signing: their payloads differ at the fields 5.12.2 names, so ${x} is not shown to have signed`
      : `${x} is not shown to have signed: not every one of its signers made the act (5.12.2)`] };
  };

  // The attempts (5.4.2(a)): each closing pointer alone, with the assents to its Terms (5.4.4); the Statements
  // within the agreement whose kind's cMIP declares they would dissolve it (task 23), read together.
  const attempts = [];
  for (const T of c.acts.filter((a) => a.act === 'Terms' && (a.closing_pointer ?? []).includes(rootId))) {
    const assents = c.acts.filter((a) => a.act === 'Statement' && a.terms === T.id && a.kind === 'assent');
    attempts.push({ id: T.id, type: 'pointer', T, sigActs: [T, ...assents], agreement: T.id, sort: 'assent' });
  }
  const pool = c.acts.filter((a) => a.act === 'Statement' && a.terms === rootId && a.kind && typeof a.kind === 'object'
    && g.kind?.[a.kind.cmip] !== 'would not dissolve');
  if (pool.length) attempts.push({ id: 'statements', type: 'statements', sigActs: pool, agreement: rootId, sort: null });
  t('5.4.2(a)');

  const forksR = forkedTips(rootId);
  const leftOut = (actId, why, rule) => { if (!res.left_out.some((x) => x.act === actId)) res.left_out.push({ act: actId, why, rule }); };

  const count = (att) => {
    const out = { definite: new Map(), maybe: new Map(), notes: [], unsureWhy: [], stopped: [] };
    const forks = att.type === 'pointer' ? forkedTips(att.id) : forksR;
    const tipsOut = new Set(); const setAside = new Set();
    for (const f of forks) {
      if (f.resolve) { t('5.7.4'); for (const id of f.tips) if (id !== f.resolve.continues) setAside.add(id); }
      else { t('5.6.2'); for (const id of f.tips) tipsOut.add(id); }
    }
    const T = att.type === 'pointer' ? att.T : R;
    // A pointer attempt's signers are the parties the new Terms name as signers or agreements, never a filling (5.4.4).
    const pointerNames = att.type === 'pointer' ? new Set(known(att.T.parties).map((x) => x.name)) : null;
    const fillingsOfT = att.type === 'pointer' ? (g.fillings ?? []).filter((f) => f.terms === att.id).map((f) => f.holder) : [];
    const kept = [];
    for (const s of att.sigActs) {
      let unsure = false;
      if (att.type === 'statements' && g.kind?.[s.kind.cmip] !== 'would dissolve') {
        unsure = true; out.unsureWhy.push(`${s.id}: the cMIP of its kind is not held, so whether it would dissolve the agreement is unchecked (task 23)`);
      }
      // Left out under 5.4.2(a): not at the keepers (5.9.2); not anchored (5.9.5); a tip of an unresolved fork (5.6.2).
      const st = standing(s, att.type === 'pointer' ? { keeper: att.T.keeper } : R);
      // The old agreement's record orders an attempt against it (5.4.5): a pointer's acts are anchored to R's record.
      const stR = att.type === 'pointer' && R.anchoring ? standing(s, { anchoring: R.anchoring }) : {};
      if (st.out) { leftOut(s.id, st.out, st.rule); t(st.rule); continue; }
      if (stR.out) { leftOut(s.id, stR.out, stR.rule); t(stR.rule); continue; }
      if (st.unsure) { unsure = true; out.unsureWhy.push(`${s.id}: ${st.unsure}`); }
      if (stR.unsure) { unsure = true; out.unsureWhy.push(`${s.id}: ${stR.unsure}`); }
      if (tipsOut.has(s.id)) { leftOut(s.id, `a tip of ${s.signer}'s forked line, the fork not resolved`, '5.6.2'); out.stopped.push(s); continue; }
      if (setAside.has(s.id)) { leftOut(s.id, `a tip set aside by ${s.signer}'s resolve`, '5.7.4'); continue; }
      if (s.role !== undefined && s.role !== null) { t('5.4.4'); out.notes.push(`${s.id} fills a spot: a filling is no signer of the pointer (5.4.4)`); continue; }
      if (fillingsOfT.includes(s.signer) && !pointerNames.has(s.signer)) { t('5.4.4'); out.notes.push(`${s.signer} holds a filling of ${att.id}: never a signer of the pointer (5.4.4)`); continue; }
      kept.push({ s, unsure });
    }
    const group = kept.map((e) => e.s);
    for (const { s, unsure } of kept) {
      const sort = att.type === 'pointer' ? 'assent' : s.kind.cmip;
      const { credits, notes } = creditsOf(s, sort, att.type === 'pointer', group);
      out.notes.push(...notes);
      for (const cr of credits) {
        const name = cr.name;
        if (pointerNames && !pointerNames.has(name)) { t('5.4.4'); out.notes.push(`${name} is no party the pointer's Terms name: no signature on the pointer (5.4.4)`); continue; }
        if (!namedNames.has(name)) {
          if (fillings.includes(name)) { t('5.11.4'); out.notes.push(`${name} holds a filling of ${rootId}: never counted (5.4.4, 5.11.4)`); }
          else if (!knownOfR.has(name)) { out.notes.push(`${name} is no known party of ${rootId}: counted for nothing (5.3.2)`); }
          else { t(r(1)); out.notes.push(`${name} is a known party not among those counted (${r(1)})`); }
          continue;
        }
        // (the F2 tag, for an assent to closing-pointer Terms counted under the default, was dropped at DubLaw's check of 29 December: 5.4.2(e) now names that act; the case is TRACED to 5.4.2(e))
        const u = unsure || cr.unsure;
        if (u) { if (!out.definite.has(name)) out.maybe.set(name, s.id); }
        else { out.definite.set(name, s.id); out.maybe.delete(name); }
      }
    }
    // A fork of a line made after the acts that meet the condition does not reach back (5.7.3).
    if (out.stopped.length && out.definite.size < k) {
      for (const tip of out.stopped) {
        const f = forks.find((x) => x.tips.includes(tip.id));
        const rivals = f.tips.filter((id) => id !== tip.id);
        const trial = new Map(out.definite);
        if (namedNames.has(tip.signer) && !tip.for) trial.set(tip.signer, tip.id);
        const lateAll = rivals.every((rv) => new Set([...trial].filter(([, id]) => shownAfter(rv, id) === true).map(([n]) => n)).size >= k);
        if (lateAll && trial.size >= k) {
          t('5.7.3'); out.definite = trial; out.stopped = out.stopped.filter((x) => x !== tip);
          res.left_out = res.left_out.filter((x) => x.act !== tip.id);
          out.notes.push(`the fork of ${tip.signer}'s line is made after the acts that meet the condition and does not reach back (5.7.3)`);
        }
      }
    }
    return out;
  };

  const named_sorted = (m) => [...m.keys()].sort();
  const evaluated = [];
  for (const att of attempts) {
    // A pointer is put to the condition once its Terms are complete (5.4.4, 5.3.1): the completion's answer is given.
    if (att.type === 'pointer') {
      const comp = g.completion?.[att.id] ?? 'valid';
      const stT = standing(att.T, { keeper: att.T.keeper });
      if (comp === 'not shown') { t('5.4.4'); res.not_put[att.id] = { why: 'its Terms are not shown complete (5.3.1): the pointer does not count yet', rule: '5.4.4' }; continue; }
      if (comp === 'unchecked') { t('5.4.4'); const ru = mode.isDefault ? 'the frame, §5' : r(11); t(ru); res.attempts[att.id] = { answer: 'unchecked', rule: ru, why: `whether ${att.id} is complete is unchecked (task 19)` }; evaluated.push({ att, state: 'unchecked' }); continue; }
      if (stT.out) { t(stT.rule); leftOut(att.id, stT.out, stT.rule); res.not_put[att.id] = { why: `the Terms carrying the pointer are ${stT.out}`, rule: stT.rule }; continue; }
    }
    const cnt = count(att);
    const a = { names: named_sorted(cnt.definite) };
    const unsureNames = named_sorted(cnt.maybe);
    if (cnt.definite.size >= k) {
      a.answer = 'valid'; a.rule = r(7); if (!mode.isDefault) t(r(7));
      a.qualifier = R.anchoring ? 'as anchored' : null;
      if (mode.isDefault) a.answer_label = 'valid, by default';
      evaluated.push({ att, state: 'met', cnt });
    } else if (cnt.definite.size + cnt.maybe.size >= k) {
      a.answer = 'unchecked'; a.rule = mode.isDefault ? 'the frame, §5' : r(11); t(a.rule);
      a.why = cnt.unsureWhy.concat(cnt.notes.filter((n) => /unchecked/.test(n))).join('; ');
      a.unsure_names = unsureNames;
      evaluated.push({ att, state: 'unchecked', cnt });
    } else {
      if (mode.isDefault) {
        a.answer = 'not shown'; a.rule = '5.4.2(e)'; a.qualifier = R.anchoring ? 'as anchored' : 'as shown';
        a.answer_label = 'not shown, by default';
        a.lacking = [...namedNames].filter((n) => !cnt.definite.has(n)).sort();
      } else {
        a.answer = 'not valid'; a.rule = r(9); t(r(9));
        a.qualifier = null;
        a.short = k - cnt.definite.size;
        if (att.type === 'pointer') {
          const inT = known(att.T.parties).filter((x) => namedNames.has(x.name));
          if (new Set(inT.map((x) => x.name)).size < k) { t(r(10)); a.rule_ground = r(10); a.ground = `the Terms carrying the pointer name fewer than ${k} of the parties counted: no later assent to them can meet it`; }
        }
        a.not_dissolved = R.anchoring ? 'as anchored' : 'as shown';
      }
      evaluated.push({ att, state: 'not met', cnt });
    }
    a.notes = cnt.notes;
    res.attempts[att.id] = a;
  }

  // Beneath (5.4.5): which of two attempts is first is the verifier's, by the record or by knots alone.
  const met = evaluated.filter((e) => e.state === 'met');
  const unsureAtt = evaluated.filter((e) => e.state === 'unchecked');
  if (met.length === 0 && unsureAtt.length === 0) {
    res.beneath = { order: 'none met', rule: '5.4.5', why: 'no attempt meets the condition: not dissolved, as shown' };
    if (R.anchoring) res.beneath.why = 'no attempt meets the condition: not dissolved, as anchored';
  } else if (met.length === 1 && unsureAtt.length === 0) {
    res.beneath = { order: 'one attempt', rule: '5.4.5', dissolves: met[0].att.id, why: 'one attempt meets the condition; the ending condition met is not yet dissolved (5.4.3)' };
  } else {
    t('5.4.5');
    if (R.anchoring) {
      const pt = (e) => Math.max(...e.att.sigActs.map((s) => g.anchored?.[s.id]).filter((v) => typeof v === 'number'));
      const sorted = [...met].sort((x, y) => pt(x) - pt(y));
      if (unsureAtt.length) res.beneath = { order: 'unchecked', rule: '5.4.5', why: 'an attempt is unchecked' };
      else if (sorted.length > 1 && pt(sorted[0]) === pt(sorted[1])) res.beneath = { order: 'unchecked', rule: '5.4.5', why: "two attempts anchored at one point: the record's Module, else task 11, orders them; no answer is held" };
      else res.beneath = { order: 'by the record', rule: '5.4.5', dissolves: sorted[0].att.id, set_aside: sorted.slice(1).map((e) => e.att.id), why: 'the attempt anchored first dissolves; the other, shown, counts for nothing' };
    } else {
      // B is shown after A where B meets the condition only when signatures shown after A's acts are counted.
      const order = (A, B) => {
        let unsure = false;
        const remaining = [...B.cnt.definite].filter(([, sid]) => {
          const hits = [...A.cnt.definite].map(([n, aid]) => [n, shownAfter(sid, aid)]);
          const sure = new Set(hits.filter(([, v]) => v === true).map(([n]) => n)).size;
          const maybe = new Set(hits.filter(([, v]) => v !== false).map(([n]) => n)).size;
          if (sure >= k) return false;
          if (maybe >= k) unsure = true;
          return true;
        });
        if (new Set(remaining.map(([n]) => n)).size < k) return 'after';
        return unsure ? 'unchecked' : 'not after';
      };
      if (unsureAtt.length) res.beneath = { order: 'unchecked', rule: '5.4.5', why: 'an attempt is unchecked, so which is first is unchecked' };
      else {
        const first = met.find((A) => met.every((B) => B === A || order(A, B) === 'after'));
        const anyUnsure = met.some((A) => met.some((B) => A !== B && order(A, B) === 'unchecked'));
        if (first) res.beneath = { order: 'by knots', rule: '5.4.5', dissolves: first.att.id, set_aside: met.filter((e) => e !== first).map((e) => e.att.id), why: 'the later attempt meets the condition only with signatures shown after the first; the first dissolves, the other counts for nothing' };
        else if (anyUnsure) { t('5.8.3'); res.beneath = { order: 'unchecked', rule: '5.8.3', why: 'the order rests on an act the verifier does not hold' }; }
        else { t('5.7.2'); res.beneath = { order: 'fork', rule: '5.7.2', tips: met.map((e) => e.att.id).sort(), why: 'neither attempt is shown after the other: a fork of the dissolution; not dissolved' }; }
      }
    }
  }
  return done();
}

const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

// Compare what the checker got with what the vector expects; returns the differences.
export function compare(got, exp) {
  const diffs = [];
  if ('checked_under' in exp && !same(got.checked_under, exp.checked_under)) diffs.push(`checked_under: got ${JSON.stringify(got.checked_under)}, expected ${JSON.stringify(exp.checked_under)}`);
  if ('terms' in exp || got.terms) {
    for (const key of ['answer', 'rule']) if (!same(got.terms?.[key], exp.terms?.[key])) diffs.push(`terms.${key}: got ${JSON.stringify(got.terms?.[key])}, expected ${JSON.stringify(exp.terms?.[key])}`);
  }
  const lo = (xs) => (xs ?? []).map((x) => `${x.act} (${x.rule})`).sort();
  if (!same(lo(got.left_out), lo(exp.left_out))) diffs.push(`left_out: got ${JSON.stringify(lo(got.left_out))}, expected ${JSON.stringify(lo(exp.left_out))}`);
  const np = (o) => Object.fromEntries(Object.entries(o ?? {}).map(([k, v]) => [k, v.rule]));
  if (!same(np(got.not_put), np(exp.not_put))) diffs.push(`not_put: got ${JSON.stringify(np(got.not_put))}, expected ${JSON.stringify(np(exp.not_put))}`);
  const ids = new Set([...Object.keys(got.attempts ?? {}), ...Object.keys(exp.attempts ?? {})]);
  for (const id of ids) {
    const ga = got.attempts?.[id], ea = exp.attempts?.[id];
    if (!ga || !ea) { diffs.push(`attempt ${id}: ${!ga ? 'not evaluated' : 'not expected'}`); continue; }
    for (const key of ['answer', 'qualifier', 'rule', 'names', 'lacking', 'short', 'rule_ground']) {
      if (!(key in ea) && key !== 'answer') continue;
      if (!same(ga[key], ea[key])) diffs.push(`attempt ${id}.${key}: got ${JSON.stringify(ga[key] ?? null)}, expected ${JSON.stringify(ea[key] ?? null)}`);
    }
  }
  if (exp.beneath) {
    for (const key of ['order', 'rule', 'dissolves', 'set_aside', 'tips']) {
      if (!(key in exp.beneath)) continue;
      if (!same(got.beneath?.[key], exp.beneath[key])) diffs.push(`beneath.${key}: got ${JSON.stringify(got.beneath?.[key] ?? null)}, expected ${JSON.stringify(exp.beneath[key])}`);
    }
  }
  for (const key of ['rests_on_keepers', 'fillings_not_reached']) {
    if (!(key in exp)) continue;
    if (!same(got[key], exp[key])) diffs.push(`${key}: got ${JSON.stringify(got[key] ?? null)}, expected ${JSON.stringify(exp[key])}`);
  }
  return diffs;
}

export function run(file, vectors, textName) {
  let ok = 0, bad = 0; const words = {}; const rules = {};
  console.log(`${vectors.text}: ${vectors.cases.length} cases from ${file}`);
  console.log('A count is not a check: "applied" is said of a count, never "works". Not a verifier of the core.');
  for (const c of vectors.cases) {
    const got = evaluate(c, textName);
    const diffs = compare(got, c.expect);
    const missingTags = (c.rules ?? []).filter((tg) => !got.trace.includes(tg));
    if (missingTags.length) diffs.push(`rules tagged but not applied: ${missingTags.join(', ')}`);
    const answers = Object.entries(got.attempts ?? {}).map(([id, a]) => `${id}: ${a.answer_label ?? a.answer}${a.qualifier ? ', ' + a.qualifier : ''}`);
    if (got.terms) answers.push(`Terms: ${got.terms.answer} (${got.terms.rule})`);
    for (const a of Object.values(got.attempts ?? {})) words[a.answer] = (words[a.answer] ?? 0) + 1;
    if (got.terms) words[got.terms.answer] = (words[got.terms.answer] ?? 0) + 1;
    for (const tg of got.trace) rules[tg] = (rules[tg] ?? 0) + 1;
    const ben = got.beneath ? `; beneath: ${got.beneath.order}${got.beneath.dissolves ? ' ' + got.beneath.dissolves : ''}${got.beneath.tips ? ' ' + got.beneath.tips.join('/') : ''} (${got.beneath.rule})` : '';
    const lo = got.left_out.length ? `; left out: ${got.left_out.map((x) => x.act).join(', ')}` : '';
    const np = Object.keys(got.not_put).length ? `; not put: ${Object.keys(got.not_put).join(', ')}` : '';
    console.log(`${diffs.length ? 'MISMATCH' : 'match   '} ${c.id}: ${answers.join('; ') || '(no attempt)'}${ben}${lo}${np}${diffs.length ? '\n    ' + diffs.join('\n    ') : ''}`);
    diffs.length ? bad++ : ok++;
  }
  console.log(`\npassed ${ok}, failed ${bad}, total ${vectors.cases.length}.`);
  console.log('answer words given (per attempt or Terms): ' + Object.entries(words).sort().map(([w, n]) => `${w} ${n}`).join(', '));
  console.log('rules applied (cases): ' + Object.entries(rules).sort().map(([w, n]) => `${w} ${n}`).join(', '));
  return bad === 0;
}
