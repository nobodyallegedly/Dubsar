// DubLaw, wave 1, session B: the three endings by signatures on the MIR's rewrite, as code.
// Built on the MIR's rewrite (MOR 1fd7fd55, docs/mir/next/MIR.md, sha256 1e887822...), a draft, not a frozen core.
// "This version of agreements is not to be used bare. Big warning needs to be placed on it." "If agreements it's always a cMIP"
//
// THIS IS NOT A VERIFIER OF THE CORE. It checks that each text and its vectors agree, in word, qualifier, rule,
// names, counts and grounds, and nothing more.
//
// COMPARED, ALWAYS: the condition checked under; every attempt put, with its word, its qualifier and its rule; the
// Terms' own word and rule where they are invalid or unchecked; every act left out and every attempt not put, with
// the rule; the order beneath, with its rule; and the path: every rule that fired against the case's `rules` tags,
// both ways ("tagged but not applied", "applied but not tagged").
// COMPARED WHERE THE EXPECTATION GIVES THEM: the names counted, who is lacking, how many short, the rule of the
// ground, every `why`, which attempt dissolves, which are set aside, a fork's tips, the keepers an answer rests on,
// the fillings no answer reaches.
// NOT COMPARED: a key the expectation leaves out; the order of the tags; the prose (`about`, the file's head); and
// what no rule here reads: `given.gone`, and the keepers' answer for the agreement's own Terms (`at_keepers` of the root).
//
// THE PATH (`trace`): the rules in the order they fired, each once. A rule fires where its own condition holds and
// something of the answer comes from it: a word, a ground, a qualifier, a name credited or refused, an act left out or
// left unchecked, a pointer put or not put, an order, what the answer rests on. A check that passes and changes
// nothing (parameters in form, every act at its keepers, no fork) is not recorded. An answer's rule is the one that
// fired where the answer was given, read from the path. In these texts each word of an attempt has one rule, so the
// two fall together; what tells one route to a word from another is the path, whole, against the tags.
//
// It reads no bytes and checks no signature. Every other socket's answer (the completion, task 19; a power,
// task 20; a kind, task 23; the keepers, task 24; a spot, task 22; the anchoring, task 11) is taken as the
// case gives it in "given", never computed, but for one, which is a rule of the core: where the Terms that carry a
// pointer leave their completion socket empty and the case gives no answer, 5.3.1's default is read from the assents
// held. Where that socket names a cMIP and the case gives no answer, the completion is unchecked and the pointer is
// not put (5.4.4). What it computes is what the three texts say, in two parts:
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

// The three ways of counting. `select` answers who is counted and how many; parameters out of form are returned as
// { need, rule }: the Terms are invalid, naming the need and the cMIP, on the rule that text rests on: 5.9.4 for k of n
// (a need the Terms do not supply), the frame, §6 for the majority (parameters the cMIP does not take; INFERRED).
// `unheld` is the rule where the verifier does not hold the cMIP's declaration and the parameters are in question.
export const MODES = {
  'the-default-ending-condition-read': {
    prefix: 'D', label: DEFAULT_LABEL, isDefault: true,
    select(parties) { const named = known(parties); return { named, k: named.length }; },
  },
  'ending-majority-known-parties': {
    prefix: 'MJ', label: 'ending-majority-known-parties', isDefault: false, unheld: 'the frame, §5',
    select(parties, params) {
      if (!isNone(params)) return { need: 'no parameters: the socket holds parameters this cMIP does not take', rule: 'the frame, §6' };
      const named = known(parties);
      return { named, k: Math.floor(named.length / 2) + 1 }; // more than half; a half is no majority
    },
  },
  'ending-k-of-n-named': {
    prefix: 'KN', label: 'ending-k-of-n-named', isDefault: false, unheld: '5.9.4',
    select(parties, params) {
      const bad = (why) => ({ need: why, rule: '5.9.4' });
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
  // The path. `t` records a rule where it fires and hands it back: every rule an answer names is one that fired.
  const trace = [];
  const t = (id) => { if (!trace.includes(id)) trace.push(id); return id; };
  const rootId = c.ask.of;
  const R = acts.get(rootId);
  const res = { checked_under: null, left_out: [], not_put: {}, attempts: {}, beneath: null, trace };
  if (!R) { res.beneath = { order: 'unchecked', rule: t('5.4.2(a)'), why: 'the Terms asked about are not held' }; return res; }

  // Which way of counting the socket asks (5.4.2(e), (g)).
  const cond = R.condition ?? null;
  let mode;
  if (cond === null) { mode = MODES['the-default-ending-condition-read']; t('5.4.2(e)'); }
  else if (MODES[cond.cmip] && g.cmip_held !== false) { mode = MODES[cond.cmip]; }
  else {
    res.checked_under = cond.cmip;
    res.beneath = { order: 'unchecked', rule: t('5.4.2(g)'), why: 'the condition names a cMIP the verifier does not implement' };
    return res;
  }
  res.checked_under = mode.label;
  if (R.anchoring) {
    t('5.9.5'); // every answer under Terms that name a record rests on it, as anchored; nothing counts before it is anchored
    if (typeof g.anchored?.[rootId] !== 'number') {
      res.beneath = { order: 'not yet anchored', rule: '5.9.5', why: 'the Terms themselves are not anchored to the record they name: nothing under them counts; not shown, as anchored, "not yet anchored"' };
      return res;
    }
  }
  const r = (n) => mode.isDefault ? '5.4.2(e)' : `${mode.prefix}-R${n}`;

  // Parameters out of form (KN-R3, MJ-R3) make the Terms invalid, naming the need and the cMIP; unchecked where the
  // verifier does not hold the cMIP's declaration.
  const sel = mode.select(R.parties, cond?.params);
  if (sel.need) {
    t(r(3));
    res.terms = g.declaration_held === false
      ? { answer: 'unchecked', rule: t(mode.unheld), why: "the cMIP's declaration is not held" }
      : { answer: 'invalid', rule: t(sel.rule), need: sel.need, cmip: mode.label };
    return res;
  }
  const { named, k } = sel;
  const namedNames = new Set(named.map((x) => x.name));
  const knownOfR = new Set(known(R.parties).map((x) => x.name));

  // Fillings (task 22's answer): only an unknown party's; a known party who fills a spot stays known (5.3.2).
  const holders = (g.fillings ?? []).filter((f) => f.terms === rootId).map((f) => f.holder);
  const fillings = holders.filter((h) => !knownOfR.has(h));
  if (fillings.length) { t('5.11.4'); res.fillings_not_reached = fillings; }

  // Keepers (5.9.2, 5.9.3): which the answer rests on.
  const keepersOf = (T) => T.keeper ?? [];
  const reached = (T) => keepersOf(T).filter((kp) => !(g.keepers_unreachable ?? []).includes(kp));
  if (keepersOf(R).length) { t('5.9.3'); res.rests_on_keepers = { count: reached(R).length, which: reached(R) }; }

  // The standing of an act: at the keepers (5.9.2), anchored where a record is named (5.9.5); the two grounds are read
  // alike. `out`: left out, with the rule; `unsure`: what leaves it unchecked, each with its rule.
  const standing = (a, { keeper, anchoring }) => {
    const at = keepersOf({ keeper }).length ? g.at_keepers?.[a.id] ?? 'at every keeper' : null;
    const an = anchoring ? g.anchored?.[a.id] ?? 'not anchored' : null;
    if (at === 'not shown' || at === 'not valid') return { out: `${at} at the keepers`, rule: '5.9.2', unsure: [] };
    if (an === 'not anchored') return { out: 'not anchored to the record the Terms name', rule: '5.9.5', unsure: [] };
    const unsure = [];
    if (at === 'unchecked') unsure.push({ why: 'a keeper it would be fetched from could not be reached (5.9.2)', rule: '5.9.2' });
    if (an === 'unchecked') unsure.push({ why: 'the anchoring task gives no answer for it (5.9.5)', rule: '5.9.5' });
    return { unsure };
  };
  // Where the acts of an attempt stand: a pointer's at its own Terms' keepers (5.4.4) and, since the old agreement's
  // record orders an attempt against it (5.4.5), anchored to the record R names; the Statements' at R's own.
  const placeOf = (att) => ({ keeper: att.type === 'pointer' ? att.T.keeper : R.keeper, anchoring: R.anchoring });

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

  // What is left out is said, with why (5.4.2(a)): once for each act.
  const leftOut = (actId, why, rule) => { if (!res.left_out.some((x) => x.act === actId)) res.left_out.push({ act: actId, why, rule }); };
  const tipOut = (a, f) => f.resolve
    ? leftOut(a.id, `a tip set aside by ${a.signer}'s resolve`, t('5.7.4'))
    : leftOut(a.id, `a tip of ${a.signer}'s forked line, the fork not resolved`, t('5.6.2'));

  // Whether the Terms that carry a pointer are complete (task 19). The case's answer is taken as given. Where it gives
  // none: a socket that names a cMIP leaves it unchecked; an empty one is 5.3.1's default, a rule of the core, read from
  // the assents held: the publishing act for the signer of the Terms, an assent for every other party named as a signer.
  // A party named as an agreement is not counted by it, and Terms that carry `for` are not reached by it.
  const completionOf = (T, own) => {
    const given = g.completion?.[T.id];
    if (given) return { answer: given, why: given === 'unchecked' ? `whether ${T.id} is complete is unchecked (task 19)` : 'its Terms are not shown complete (5.3.1): the pointer does not count yet' };
    if (T.completion) return { answer: 'unchecked', why: `whether ${T.id} is complete is unchecked: its completion socket names ${T.completion.cmip}, and no answer of it is held (task 19)` };
    t('5.3.1');
    if (T.for) return { answer: 'not shown', rule: t('5.12.1'), why: 'its Terms carry `for` and their completion socket is empty: the default does not reach them (5.3.1, 5.12.1)' };
    const forks = forkedTips(T.id);
    const signed = new Set(); const maybe = new Set();
    for (const a of own) {
      if (a.for || (a.role !== undefined && a.role !== null)) continue; // made for an agreement, or a filling: no signer's assent
      const f = forks.find((x) => x.tips.includes(a.id));
      if (f && f.resolve?.continues !== a.id) { tipOut(a, f); continue; } // neither tip counts toward the completion (5.6.2)
      const st = standing(a, T);
      if (st.out) { leftOut(a.id, st.out, t(st.rule)); continue; }
      st.unsure.forEach((u) => t(u.rule));
      (st.unsure.length ? maybe : signed).add(a.signer);
    }
    const signers = known(T.parties).filter((x) => !x.isAgreement).map((x) => x.name);
    const lacking = signers.filter((n) => !signed.has(n) && !maybe.has(n)).sort();
    if (lacking.length) return { answer: 'not shown', lacking, why: `its Terms are not shown complete, by default (5.3.1): lacking the assent of ${lacking.join(', ')}` };
    if (signers.some((n) => !signed.has(n))) return { answer: 'unchecked', why: `whether ${T.id} is complete is unchecked: an assent the default of 5.3.1 asks is itself unchecked` };
    return { answer: 'valid' };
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

  const count = (att) => {
    const out = { definite: new Map(), maybe: new Map(), notes: [], unsureWhy: [], stopped: [] };
    // The forks that touch an act of this attempt; one among acts of no attempt changes nothing here.
    const forks = (att.type === 'pointer' ? forkedTips(att.id) : forksR).filter((f) => att.sigActs.some((s) => f.tips.includes(s.id)));
    const tipsOut = new Set(); const setAside = new Set();
    for (const f of forks) {
      if (f.resolve) { t('5.7.4'); for (const id of f.tips) if (id !== f.resolve.continues) setAside.add(id); }
      else { t('5.6.2'); for (const id of f.tips) tipsOut.add(id); }
    }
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
      const st = standing(s, placeOf(att));
      if (st.out) { leftOut(s.id, st.out, t(st.rule)); continue; }
      for (const u of st.unsure) { unsure = true; t(u.rule); out.unsureWhy.push(`${s.id}: ${u.why}`); }
      if (tipsOut.has(s.id) || setAside.has(s.id)) { tipOut(s, forks.find((f) => f.tips.includes(s.id))); if (tipsOut.has(s.id)) out.stopped.push(s); continue; }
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
        // A signature in any other name is not counted (R1); a known party who also fills a spot is counted once, as known.
        if (!namedNames.has(name)) {
          t(r(1));
          if (fillings.includes(name)) { t('5.11.4'); out.notes.push(`${name} holds a filling of ${rootId}: never counted (5.4.4, 5.11.4)`); }
          else if (!knownOfR.has(name)) { t('5.3.2'); out.notes.push(`${name} is no known party of ${rootId}: counted for nothing (5.3.2)`); }
          else { out.notes.push(`${name} is a known party not among those counted (${r(1)})`); }
          continue;
        }
        if (holders.includes(name)) { t(r(1)); t('5.3.2'); out.notes.push(`${name} also fills a spot of ${rootId}: a known party all the same, counted once (5.3.2)`); }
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
          t('5.7.3'); t('5.8.3'); out.definite = trial; out.stopped = out.stopped.filter((x) => x !== tip);
          res.left_out = res.left_out.filter((x) => x.act !== tip.id);
          out.notes.push(`the fork of ${tip.signer}'s line is made after the acts that meet the condition and does not reach back (5.7.3)`);
        }
      }
    }
    return out;
  };

  const named_sorted = (m) => [...m.keys()].sort();
  const evaluated = [];
  const unchecked = () => t(mode.isDefault ? 'the frame, §5' : r(11));
  for (const att of attempts) {
    const notPut = (rules, why, more) => { res.not_put[att.id] = { rule: rules.map(t).join(', '), ...more, why }; };
    if (att.type === 'pointer') {
      t('5.4.4'); // whether a pointer is put is 5.4.4's
      // The Terms act that carries the pointer left out, at its keepers or on the record alike: nothing of the attempt is put.
      const stT = standing(att.T, placeOf(att));
      if (stT.out) {
        for (const s of att.sigActs) { const st = standing(s, placeOf(att)); if (st.out) leftOut(s.id, st.out, t(st.rule)); }
        notPut(['5.4.2(a)', stT.rule], `the Terms act that carries the pointer is left out, ${stT.out}: nothing of the attempt is put`);
        continue;
      }
      // A pointer is put to the condition once its Terms are complete (5.4.4, 5.3.1); until then it is not put. Where
      // whether they are is unchecked, so is the answer, and the attempt is not put.
      const comp = completionOf(att.T, att.sigActs);
      if (comp.answer !== 'valid') {
        const more = comp.lacking ? { lacking: comp.lacking } : {};
        if (comp.answer === 'unchecked') { unchecked(); more.answer = 'unchecked'; evaluated.push({ att, state: 'unchecked' }); }
        notPut(['5.4.4'], comp.why, more);
        continue;
      }
    }
    const cnt = count(att);
    // An attempt none of whose acts remain is not put: a pointer's whose Terms act the count left out, or the Statements all left out.
    const gone = res.left_out.filter((x) => att.type === 'pointer' ? x.act === att.id : att.sigActs.some((s) => s.id === x.act));
    if (gone.length === (att.type === 'pointer' ? 1 : att.sigActs.length)) {
      notPut(['5.4.2(a)', ...new Set(gone.map((x) => x.rule))], 'none of its acts remain: nothing of the attempt is put');
      continue;
    }
    const a = { names: named_sorted(cnt.definite) };
    const unsureNames = named_sorted(cnt.maybe);
    t(r(2)); // how many: the count against what is asked
    if (cnt.definite.size >= k) {
      a.answer = 'valid'; a.rule = t(r(7));
      a.qualifier = R.anchoring ? 'as anchored' : null;
      if (mode.isDefault) a.answer_label = 'valid, by default';
      evaluated.push({ att, state: 'met', cnt });
    } else if (cnt.definite.size + cnt.maybe.size >= k) {
      a.answer = 'unchecked'; a.rule = unchecked();
      if (mode.isDefault) a.answer_label = 'unchecked, by default'; // the verifier's, naming the default (the frame, §5)
      a.why = cnt.unsureWhy.concat(cnt.notes.filter((n) => /unchecked/.test(n))).join('; ');
      a.unsure_names = unsureNames;
      evaluated.push({ att, state: 'unchecked', cnt });
    } else {
      if (mode.isDefault) {
        a.answer = 'not shown'; a.rule = t('5.4.2(e)'); a.qualifier = R.anchoring ? 'as anchored' : 'as shown';
        a.answer_label = 'not shown, by default';
        a.lacking = [...namedNames].filter((n) => !cnt.definite.has(n)).sort();
      } else {
        a.answer = 'not valid'; a.rule = t(r(9));
        a.qualifier = R.anchoring ? 'as anchored' : null; // the frame, §5: an answer that rests on the anchoring the Terms name
        a.short = k - cnt.definite.size;
        if (att.type === 'pointer') {
          const inT = known(att.T.parties).filter((x) => namedNames.has(x.name));
          if (new Set(inT.map((x) => x.name)).size < k) { a.rule_ground = t(r(10)); a.ground = `the Terms carrying the pointer name fewer than ${k} of the parties counted: no later assent to them can meet it`; }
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
  t('5.4.5');
  if (met.length === 0 && unsureAtt.length === 0) {
    res.beneath = { order: 'none met', rule: '5.4.5', why: 'no attempt meets the condition: not dissolved, as shown' };
    if (R.anchoring) res.beneath.why = 'no attempt meets the condition: not dissolved, as anchored';
  } else if (met.length === 1 && unsureAtt.length === 0) {
    res.beneath = { order: 'one attempt', rule: '5.4.5', dissolves: met[0].att.id, why: 'one attempt meets the condition; the ending condition met is not yet dissolved (5.4.3)' };
  } else {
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
        t('5.8.3'); // ordered by knots alone
        const first = met.find((A) => met.every((B) => B === A || order(A, B) === 'after'));
        const anyUnsure = met.some((A) => met.some((B) => A !== B && order(A, B) === 'unchecked'));
        if (first) res.beneath = { order: 'by knots', rule: '5.4.5', dissolves: first.att.id, set_aside: met.filter((e) => e !== first).map((e) => e.att.id), why: 'the later attempt meets the condition only with signatures shown after the first; the first dissolves, the other counts for nothing' };
        else if (anyUnsure) res.beneath = { order: 'unchecked', rule: '5.8.3', why: 'the order rests on an act the verifier does not hold' };
        else { res.beneath = { order: 'fork', rule: t('5.7.2'), tips: met.map((e) => e.att.id).sort(), why: 'neither attempt is shown after the other: a fork of the dissolution; not dissolved' }; }
      }
    }
  }
  return res;
}

const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

// Compare what the checker got with what the vector expects; returns the differences. Words, qualifiers and rules are
// compared always, one left out of the expectation being read as none; every other key where the expectation gives it.
export function compare(got, exp) {
  const diffs = [];
  const show = (x) => JSON.stringify(x ?? null);
  const keys = (where, g, e, always) => {
    for (const key of new Set([...always, ...Object.keys(e ?? {})])) {
      if (!same(g?.[key], e?.[key])) diffs.push(`${where}${key}: got ${show(g?.[key])}, expected ${show(e?.[key])}`);
    }
  };
  // Entries by id: one the checker gives and the expectation does not, or the other way, is a difference.
  const entries = (where, g, e, always) => {
    for (const id of new Set([...Object.keys(g ?? {}), ...Object.keys(e ?? {})])) {
      if (!g?.[id] || !e?.[id]) diffs.push(`${where} ${id}: ${!g?.[id] ? 'expected, not given' : 'given, not expected'}`);
      else keys(`${where} ${id}.`, g[id], e[id], always);
    }
  };
  const byAct = (xs) => Object.fromEntries((xs ?? []).map((x) => [x.act, x]));
  const { terms, left_out, not_put, attempts, beneath, ...rest } = exp;
  keys('', got, rest, ['checked_under']);
  if (terms || got.terms) keys('terms.', got.terms, terms, ['answer', 'rule']);
  entries('left_out', byAct(got.left_out), byAct(left_out), ['rule']);
  entries('not_put', got.not_put, not_put, ['answer', 'rule']);
  entries('attempt', got.attempts, attempts, ['answer', 'qualifier', 'rule']);
  if (beneath || got.beneath) keys('beneath.', got.beneath, beneath, ['order', 'rule']);
  return diffs;
}

export function run(file, vectors, textName) {
  let ok = 0, bad = 0; const words = {}; const rules = {};
  console.log(`${vectors.text}: ${vectors.cases.length} cases from ${file}`);
  console.log('A count is not a check: "applied" is said of a count, never "works". Not a verifier of the core.');
  for (const c of vectors.cases) {
    const got = evaluate(c, textName);
    const diffs = compare(got, c.expect);
    const tags = c.rules ?? [];
    const unapplied = tags.filter((tg) => !got.trace.includes(tg));
    const untagged = got.trace.filter((tg) => !tags.includes(tg));
    if (unapplied.length) diffs.push(`rules tagged but not applied: ${unapplied.join('; ')}`);
    if (untagged.length) diffs.push(`rules applied but not tagged: ${untagged.join('; ')}`);
    const answers = Object.entries(got.attempts ?? {}).map(([id, a]) => `${id}: ${a.answer_label ?? a.answer}${a.qualifier ? ', ' + a.qualifier : ''} (${a.rule})`);
    if (got.terms) answers.push(`Terms: ${got.terms.answer} (${got.terms.rule})`);
    for (const a of Object.values(got.attempts ?? {})) words[a.answer] = (words[a.answer] ?? 0) + 1;
    for (const x of Object.values(got.not_put)) if (x.answer) words[x.answer] = (words[x.answer] ?? 0) + 1;
    if (got.terms) words[got.terms.answer] = (words[got.terms.answer] ?? 0) + 1;
    for (const tg of got.trace) rules[tg] = (rules[tg] ?? 0) + 1;
    const ben = got.beneath ? `; beneath: ${got.beneath.order}${got.beneath.dissolves ? ' ' + got.beneath.dissolves : ''}${got.beneath.tips ? ' ' + got.beneath.tips.join('/') : ''} (${got.beneath.rule})` : '';
    const lo = got.left_out.length ? `; left out: ${got.left_out.map((x) => x.act).join(', ')}` : '';
    const np = Object.entries(got.not_put).map(([id, x]) => `; not put: ${id}${x.answer ? ', ' + x.answer : ''} (${x.rule})`).join('');
    console.log(`${diffs.length ? 'MISMATCH' : 'match   '} ${c.id}: ${answers.join('; ') || '(no attempt)'}${ben}${lo}${np}; path: ${got.trace.join('; ')}${diffs.length ? '\n    ' + diffs.join('\n    ') : ''}`);
    diffs.length ? bad++ : ok++;
  }
  console.log(`\npassed ${ok}, failed ${bad}, total ${vectors.cases.length}.`);
  console.log('answer words given (per attempt or Terms): ' + Object.entries(words).sort().map(([w, n]) => `${w} ${n}`).join(', '));
  console.log('rules applied (cases): ' + Object.entries(rules).sort().map(([w, n]) => `${w} ${n}`).join(', '));
  return bad === 0;
}
