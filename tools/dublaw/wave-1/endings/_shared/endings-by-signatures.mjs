// DubLaw, wave 1, session B: the three endings by signatures on the MIR's rewrite, as code.
// Built on the MIR's rewrite (MOR main dcde58a7, docs/mir/next/MIR.md,
// sha256 f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d), a draft, not a frozen core.
// "This version of agreements is not to be used bare. Big warning needs to be placed on it." "If agreements it's always a cMIP"
//
// THIS IS NOT A VERIFIER OF THE CORE. It checks that each text and its vectors agree, in word, qualifier, rule,
// names, counts and grounds, and nothing more.
//
// COMPARED, ALWAYS: the condition checked under; every attempt put, with its word, its qualifier and its rule; the
// Terms' own word and rule where they are invalid or unchecked; every act left out and every attempt not put, with
// the rule; the order beneath, with its rule; how many keepers the answer rests on, and which, or whose keepers
// condition nothing; and the path: every rule that fired against the case's `rules` tags, both ways ("tagged but not
// applied", "applied but not tagged").
// COMPARED WHERE THE EXPECTATION GIVES THEM: the names counted, who is lacking, how many short, the rule of the
// ground, every `why`, which attempt dissolves, which are set aside, a fork's tips, the fields at which the acts of a
// party agreement's signers differ, the fillings no answer reaches.
// NOT COMPARED: a key the expectation leaves out; the order of the tags; the prose (`about`, the file's head); and
// what no rule here reads: `given.gone`, and the keepers' answer for the agreement's own Terms (`at_keepers` of the
// root). For a closing pointer 5.4.4 reads those Terms from any copy whose act id is the root the pointer names (KN-04);
// for the Statements no case asks it.
//
// THE MODEL OF AN ATTEMPT was rewritten as one piece on 2 January 2027, from the specification written first in
// reports/dublaw/wave-1/B/report.md ("The attack on the attempt model, 2 January 2027"). This file follows its eight
// points in order, each piece commented with its rule:
//   1. what an attempt is, and what it needs (5.4.2(a), 5.4.4, 5.3.1, task 19, 5.7.4);
//   2. in whose name an act counts (5.5.1, 5.12.2, 5.5.3, 5.3.1);
//   3. what is stopped, and what a later fork leaves standing (5.6.2, 5.7.1, 5.7.2, 5.7.4, 5.7.6, 5.7.8, 5.7.3);
//   4. where an attempt stands (5.9.5, 5.4.5, 5.8.3);
//   5. unchecked (the frame, §5; 5.9.2, 5.9.5, 5.6.2, 5.8.3);
//   6. the keepers and the record (5.9.2, 5.9.3, 5.9.5, 5.4.4);
//   7. the guard on `role` (5.4.4, 5.11.3, 5.3.2, 5.11.4);
//   8. what the three texts add, each its own (5.4.2(e); KN-R1 to R11; MJ-R1 to R11), which the model decides none of.
// The pieces are written in that order inside `evaluate`, as functions, and run at its end ("The run"). What every
// attempt comes to: the acts it needs, each kept whole (a name's every signature, the pointer's own Terms act, the
// assents its completion requires, the resolve a continued tip rests on); what of them is left out, stopped, or brought
// back by a later fork; the names they credit; and the point or the knots it stands by. An act it does not need moves
// nothing of it.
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
// not put (5.4.4). A completion given by hand may carry the assents it requires (`{ answer, requires: [act ids] }`),
// as task 19's answer does; one given as a word alone names none. The Terms asked about and a party agreement's Terms
// are taken as complete unless the case gives a completion for them, which is read (5.3.1, 5.5.1(b): KN-70).
// Shared by the three checkers under tools/dublaw/wave-1/endings/<text>/check.mjs.
// Licence: MIT or Apache 2.0, at your choice (README.md). Author: Nobody, allegedly.

export const DEFAULT_LABEL = 'the default of 5.4.2(e), by default';

const isNone = (p) => p === undefined || p === null || (Array.isArray(p) && p.length === 0);
const listOf = (v) => (isNone(v) ? [] : Array.isArray(v) ? v : [v]);

// The known parties of Terms (5.3.2): the parties named as signers or as agreements, never a role.
const known = (parties) =>
  parties
    .map((p, pos) => ({ p, pos }))
    .filter(({ p }) => !p.role)
    .map(({ p, pos }) => ({ pos, name: p.signer ?? p.agreement, isAgreement: !!p.agreement }));

// 8. THE THREE WAYS OF COUNTING, each text's own; the model decides none of their parameters. `select` answers who is
// counted and how many; parameters out of form are returned as { need }: the Terms are invalid, naming the need and the
// cMIP, in both cMIPs on 5.9.4 ("Terms whose socket carries parameters the cMIP named does not take are invalid"), with
// the frame's §6, which that sentence cites, beside it.
export const MODES = {
  'the-default-ending-condition-read': {
    prefix: 'D', label: DEFAULT_LABEL, isDefault: true,
    select(parties) { const named = known(parties); return { named, k: named.length }; }, // 5.4.2(e): every known party
  },
  'ending-majority-known-parties': {
    prefix: 'MJ', label: 'ending-majority-known-parties', isDefault: false,
    select(parties, params) {
      if (!isNone(params)) return { need: 'no parameters: the socket holds parameters this cMIP does not take' }; // MJ-R3
      const named = known(parties); // MJ-R1
      return { named, k: Math.floor(named.length / 2) + 1 }; // MJ-R2: more than half; a half is no majority
    },
  },
  'ending-k-of-n-named': {
    prefix: 'KN', label: 'ending-k-of-n-named', isDefault: false,
    select(parties, params) { // KN-R1, KN-R2; out of form, KN-R3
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

// The fields by which an act rests on another (5.7.6): "`terms`, `for`, `relies_on`, `previous`, `settlement`,
// `resolves`, `continues`, `bake_at` … `closing_pointer` never". Every act id in any field is a knot for order (5.8.1),
// `closing_pointer` among them.
const RESTS_ON = ['terms', 'for', 'relies_on', 'previous', 'settlement', 'resolves', 'continues', 'bake_at'];
const restsOn = (a) => RESTS_ON.flatMap((f) => listOf(a[f])).filter(Boolean);
const knotsOf = (a) => [...restsOn(a), ...listOf(a.closing_pointer)].filter(Boolean);
const prevKey = (a) => (isNone(a.previous) ? '[]' : String(a.previous));

// The payload fields that one signing shares (5.12.2), by number; and the same `for`.
const SIGNING = { 1: 'terms', 2: 'kind', 3: 'content', 9: 'settlement', 10: 'resolves', 11: 'continues', 12: 'role' };
const differAt = (a, b) => Object.keys(SIGNING).map(Number)
  .filter((n) => JSON.stringify(a[SIGNING[n]] ?? null) !== JSON.stringify(b[SIGNING[n]] ?? null));
const hasRole = (a) => a.role !== undefined && a.role !== null;
const isResolve = (a) => a.act === 'Statement' && a.kind === 'resolve';
// A completion given by hand: a word, or { answer, requires } (task 19, "which assents it requires").
const answerOf = (given) => (given && typeof given === 'object' ? given.answer : given);
const requiresOf = (given) => (given && typeof given === 'object' && Array.isArray(given.requires) ? given.requires : null);

export function evaluate(c, textName) {
  const acts = new Map(c.acts.map((a) => [a.id, a]));
  const g = c.given ?? {};
  // The path. `t` records a rule where it fires and hands it back: every rule an answer names is one that fired. While
  // `quiet`, nothing is recorded: the fork question of 5.7.3 reads names to ask itself, and records only its own rules.
  const trace = [];
  let quiet = false;
  const t = (id) => { if (!quiet && !trace.includes(id)) trace.push(id); return id; };
  const rootId = c.ask.of;
  const R = acts.get(rootId);
  const res = { checked_under: null, left_out: [], not_put: {}, attempts: {}, beneath: null, trace };
  if (!R) { res.beneath = { order: 'unchecked', rule: t('5.4.2(a)'), why: 'the Terms asked about are not held' }; return res; }

  // ------------------------------------------------------------------------------------------------------------------
  // 0. THE SOCKET, AND THE TERMS ASKED ABOUT. Which way of counting the socket asks (5.4.2(e), (g)); Terms that name a
  // record count nothing until anchored (5.9.5); parameters out of form (5.9.4); Terms not shown complete (5.3.1).
  // ------------------------------------------------------------------------------------------------------------------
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
  const r = (n) => (mode.isDefault ? '5.4.2(e)' : `${mode.prefix}-R${n}`);

  // Parameters out of form (KN-R3, MJ-R3) make the Terms invalid, naming the need and the cMIP (5.9.4; the frame, §6);
  // unchecked where the verifier does not hold the cMIP's declaration (5.9.4).
  const sel = mode.select(R.parties, cond?.params);
  if (sel.need) {
    t(r(3));
    res.terms = g.declaration_held === false
      ? { answer: 'unchecked', rule: t('5.9.4'), why: "the cMIP's declaration is not held" }
      : { answer: 'invalid', rule: t('5.9.4'), need: sel.need, cmip: mode.label };
    if (res.terms.answer === 'invalid') t('the frame, §6');
    return res;
  }
  const { named, k } = sel;
  const namedNames = new Set(named.map((x) => x.name));
  const knownOfR = new Set(known(R.parties).map((x) => x.name));

  // The Terms asked about are taken as complete unless the case gives their completion (task 19). "Until Terms are
  // complete, a verifier MUST answer not shown, with the same reason, for every question under them but the completion
  // itself: … whether the agreement is dissolved is not shown" (5.3.1); unchecked where that answer is (the frame, §5).
  const compR = answerOf(g.completion?.[rootId]);
  if (compR && compR !== 'valid') {
    t('5.3.1');
    if (compR === 'unchecked') { t('the frame, §5'); res.beneath = { order: 'unchecked', rule: '5.3.1', why: 'whether the Terms asked about are complete is unchecked (task 19): every answer under them is unchecked, whether the agreement is dissolved among them' }; }
    else res.beneath = { order: 'not shown', rule: '5.3.1', why: 'the Terms asked about are not shown complete: nothing counts under them, and whether the agreement is dissolved is not shown, with the same reason (5.3.1)' };
    return res;
  }

  // Fillings (task 22's answer): only an unknown party's; a known party who fills a spot stays known (5.3.2).
  const holders = (g.fillings ?? []).filter((f) => f.terms === rootId).map((f) => f.holder);
  const fillings = holders.filter((h) => !knownOfR.has(h));
  if (fillings.length) { t('5.11.4'); res.fillings_not_reached = fillings; }

  // ------------------------------------------------------------------------------------------------------------------
  // 6. THE KEEPERS AND THE RECORD: where an act must be (his word of 30 December). The keepers are a gate only under
  // Terms that name keepers and no record (5.9.2, 5.9.3); where Terms name a record, it governs, the anchoring alone
  // says what counts, and the keepers they name condition nothing (5.9.5, 5.9.2). Written here, before the attempts, for
  // the forks of point 3 are read under each agreement's own Terms.
  // ------------------------------------------------------------------------------------------------------------------
  const gateOf = (T) => {
    const keepers = T.keeper ?? [];
    if (!keepers.length || !T.anchoring) return keepers;
    t('5.9.2');
    res.keepers_condition_nothing ??= [];
    if (!res.keepers_condition_nothing.includes(T.id)) res.keepers_condition_nothing.push(T.id);
    return [];
  };
  const isDead = (kp) => (g.keepers_unreachable ?? []).includes(kp);
  const notReached = (gate) => `${gate.filter(isDead).join(', ') || 'a keeper'} could not be reached`;
  // How many keepers the answer rests on, and which (5.9.3): said only where they are a gate.
  const gateR = gateOf(R);
  if (gateR.length) { t('5.9.3'); const which = gateR.filter((kp) => !isDead(kp)); res.rests_on_keepers = { count: which.length, which }; }

  // The standing of an act: at the keepers where they are a gate (5.9.2), anchored where a record is named (5.9.5); the
  // two grounds are read alike. `out`: left out, with the rule; `unsure`: what leaves it unchecked, each with its rule.
  const standing = (a, { gate, anchoring }) => {
    const at = gate.length ? g.at_keepers?.[a.id] ?? 'at every keeper' : null;
    const an = anchoring ? g.anchored?.[a.id] ?? 'not anchored' : null;
    if (at === 'not shown' || at === 'not valid') return { out: `${at} at the keepers`, rule: '5.9.2', unsure: [] };
    if (an === 'not anchored') return { out: 'not anchored to the record the Terms name', rule: '5.9.5', unsure: [] };
    const unsure = [];
    if (at === 'unchecked') unsure.push({ why: `${notReached(gate)}, and it would be fetched from there (5.9.2)`, rule: '5.9.2' });
    if (an === 'unchecked') unsure.push({ why: 'the anchoring task gives no answer for it (5.9.5)', rule: '5.9.5' });
    return { unsure };
  };
  // An agreement's own acts stand under its own Terms: its keepers, its record. A pointer's acts are read "at their own
  // keepers" (5.9.2, 5.4.4), and count toward the named agreement's ending under that agreement's record (5.9.5, 5.4.5).
  const ownPlace = (T) => ({ gate: gateOf(T), anchoring: T.anchoring ?? null });
  const endingPlace = (att) => ({ gate: att.type === 'pointer' ? gateOf(att.T) : gateR, anchoring: R.anchoring ?? null });

  // "Shown after" (5.8.3): a path of knots from b back to a; an act named and not held on the way makes it unchecked.
  const memo = new Map();
  const shownAfter = (b, a) => {
    const key = b + '>' + a;
    if (memo.has(key)) return memo.get(key);
    const seen = new Set(); let missing = false; const stack = [...knotsOf(acts.get(b) ?? {})];
    let out = false;
    while (stack.length) {
      const id = stack.pop();
      if (id === a) { out = true; break; }
      if (seen.has(id)) continue; seen.add(id);
      const x = acts.get(id);
      if (!x) { if (!R.parties.some((p) => p.signer === id)) missing = true; continue; }
      stack.push(...knotsOf(x));
    }
    const v = out ? true : (missing ? 'unchecked' : false);
    memo.set(key, v); return v;
  };

  // ------------------------------------------------------------------------------------------------------------------
  // 1. THE ATTEMPTS (5.4.2(a)): each closing pointer alone, with the assents to its Terms (5.4.4); the Statements within
  // the agreement whose kind's cMIP declares they would dissolve it (task 23), read together. What each needs is drawn
  // up per attempt, below (`needsOf`): its Terms act and the assents its completion requires, for a pointer; the
  // signatures the condition requires, every act by which a name signed, for both; and the resolve a continued tip rests
  // on (5.7.4). An act an attempt does not need is nothing to it.
  // ------------------------------------------------------------------------------------------------------------------
  const attempts = [];
  for (const T of c.acts.filter((a) => a.act === 'Terms' && (a.closing_pointer ?? []).includes(rootId))) {
    const assents = c.acts.filter((a) => a.act === 'Statement' && a.terms === T.id && a.kind === 'assent');
    attempts.push({ id: T.id, type: 'pointer', T, acts: [T, ...assents], agreement: T.id, sort: 'assent' });
  }
  const pool = c.acts.filter((a) => a.act === 'Statement' && a.terms === rootId && a.kind && typeof a.kind === 'object'
    && g.kind?.[a.kind.cmip] !== 'would not dissolve');
  if (pool.length) attempts.push({ id: 'statements', type: 'statements', acts: pool, agreement: rootId, sort: null });
  t('5.4.2(a)');

  // ------------------------------------------------------------------------------------------------------------------
  // 2. IN WHOSE NAME AN ACT COUNTS (5.5.1, 5.12.2, 5.5.3). Returns the names this act credits, [{ name, unsure, way }],
  // or notes alone. A `way` is how the name has so signed: a list of needs, each a list of options, each option the acts
  // that must all stand: for an act in its signer's own name, or under a power, one need, one option, the act with the
  // resolves it rests on; where an agreement signs by every one of its signers, one need per signer, its options that
  // signer's acts of the one signing. `group` holds the acts read beside it, each { s, unsure }; `opt(id)` gives an act
  // with the resolves it rests on (point 3).
  // ------------------------------------------------------------------------------------------------------------------
  const creditsOf = (s, sort, group, opt) => {
    const notes = [];
    const way = [[opt(s.id)]];
    if (!s.for) { t('5.5.1'); return { credits: [{ name: s.signer, unsure: false, way }], notes }; } // 5.5.1(a), (c)
    const x = s.for;
    t('5.5.1'); t('5.12.2'); // an act made for an agreement is read under 5.12.2, held or not
    const xT = acts.get(x);
    if (!xT || xT.act !== 'Terms') return { credits: [{ name: x, unsure: true, way }], notes: [`${x}'s Terms are not held: whether ${s.id} counts in its name is unchecked (5.12.2)`] };
    // Terms that name a record count nothing until anchored to it, their completion among it (5.9.5; 5.12.1: read under their own record).
    if (xT.anchoring && typeof g.anchored?.[x] !== 'number') {
      t('5.9.5');
      if (g.anchored?.[x] === 'unchecked') return { credits: [{ name: x, unsure: true, way }], notes: [`whether ${x}'s Terms are anchored to the record they name is unchecked (5.9.5), and so whether ${s.id} counts in its name`] };
      return { credits: [], notes: [`${x}'s Terms name a record and are not anchored to it: nothing counts under them, "not yet anchored" (5.9.5), and ${s.id} counts in no name`] };
    }
    // "where that agreement's Terms are complete and not dissolved" (5.5.1(b)): taken complete unless the case gives a completion for them (KN-70).
    const complete = answerOf(g.completion?.[x]) ?? 'valid';
    if (complete !== 'valid') {
      t('5.3.1');
      if (complete === 'unchecked') return { credits: [{ name: x, unsure: true, way }], notes: [`whether ${x}'s Terms are complete is unchecked (task 19), and so whether ${s.id} counts in its name (5.3.1)`] };
      return { credits: [], notes: [`${x}'s Terms are not shown complete: ${s.id} does not count in its name (5.3.1)`] };
    }
    const dis = g.dissolved?.[x];
    if (dis) {
      t('5.5.3');
      if ((dis.after ?? []).includes(s.id)) return { credits: [], notes: [`${s.id} is made for ${x} after its dissolution: not valid (5.5.3)`] };
      if (!(dis.before ?? []).includes(s.id)) return { credits: [], notes: [`${s.id} is made for ${x}, dissolved, with no order shown against the dissolution: not shown (5.5.3)`] };
    }
    const powers = (xT.powers ?? []).filter((p) => p.sort === sort);
    if (powers.length) { // 5.12.2: "take the answer of their cMIPs (task 20)"; who may act under a power is that cMIP's answer (5.5.1(b))
      const p = g.power?.[s.id];
      if (p === 'valid') return { credits: [{ name: x, unsure: false, way }], notes: [`${s.id} counts in ${x}'s name through a power of sort ${sort} (5.12.2, task 20)`] };
      if (p === 'not valid' || p === 'ended') { if (p === 'ended') t('5.5.3'); return { credits: [], notes: [`${s.id} is made for ${x} and its power answers ${p}: it counts in no name (5.5.1(b)${p === 'ended' ? ', 5.5.3' : ''})`] }; }
      return { credits: [{ name: x, unsure: true, way }], notes: [`the power's cMIP for ${s.id} gives no answer the verifier holds: unchecked (5.12.2)`] };
    }
    // No power of that sort: x signs by every one of its signers, one signing, "one act by each party x's Terms name as a
    // signer" (5.12.2). An act made for x by anyone else is nobody's signature here, and is not read among them (KN-57); nor,
    // once x is dissolved, is one not made before that: "an act made for it counts in its name only where made before the
    // dissolution" (5.4.4, 5.5.3; KN-68).
    const signers = known(xT.parties).filter((y) => !y.isAgreement).map((y) => y.name);
    if (!signers.includes(s.signer)) return { credits: [], notes: [`${s.id} is made for ${x} by ${s.signer}, no signer its Terms name, and they give no power of sort ${sort}: nobody's signature (5.12.2)`] };
    const theirs = group.filter((o) => o.s.for === x && signers.includes(o.s.signer) && (!dis || (dis.before ?? []).includes(o.s.id)));
    const same = theirs.filter((o) => !differAt(o.s, s).length);
    if (signers.every((sg) => same.some((o) => o.s.signer === sg))) {
      // x's signature is no surer than the least sure of the acts that make it, one by each signer: "Until every one is held,
      // x is not shown as having signed" (5.12.2; the frame, §5). Where a signer's act is unchecked, so is the signature (KN-58).
      const open = same.filter((o) => !same.some((p) => p.s.signer === o.s.signer && !p.unsure)).map((o) => o.s.id);
      const each = signers.map((sg) => same.filter((o) => o.s.signer === sg && (open.length || !o.unsure)).map((o) => opt(o.s.id)));
      if (open.length) return { credits: [{ name: x, unsure: true, way: each }], notes: [`whether ${x} has signed is unchecked: it signs by every one of its signers, and ${open.join(', ')} ${open.length === 1 ? 'is' : 'are'} unchecked (5.12.2)`] };
      return { credits: [{ name: x, unsure: false, way: each }], notes: [`${x} signs by every one of its signers, one signing (5.12.2)`] };
    }
    const fields = [...new Set(theirs.flatMap((o) => differAt(o.s, s)))].sort((a, b) => a - b);
    return { credits: [], differ: fields.length ? { [x]: fields } : {}, notes: [fields.length
      ? `${x}'s signers' acts are not one signing: their payloads differ at field ${fields.join(', ')}, which 5.12.2 names, so ${x} is not shown to have signed`
      : `${x} is not shown to have signed: not every one of its signers made the act${dis ? ' before its dissolution (5.12.2, 5.5.3)' : ' (5.12.2)'}`] };
  };

  // ------------------------------------------------------------------------------------------------------------------
  // 3. WHAT IS STOPPED, AND WHAT A LATER FORK LEAVES STANDING. A signer's line within one agreement (5.6.1) forks where
  // two of its acts name the same `previous` (5.6.2), two that carry `[]` among them (5.7.2), read under that agreement's
  // own Terms: "An act not at the keepers makes no fork (rule 5.9.2), and an unreachable keeper leaves the question
  // unchecked" (5.6.2); "an act not anchored where the Terms name a record is no tip, and two anchored acts are no fork
  // (rule 5.9.5)" (5.7.2). A fork is resolved by a resolve of that line naming every tip and the one that continues
  // (5.7.4); one that fails is an act like any other, and may itself be a tip (5.7.8); a resolve not at the keepers, or
  // not anchored, "counts for nothing under the Terms, makes no fork, and stops nothing" (5.9.2, 5.9.5). Two resolves
  // continuing different acts are themselves a fork, and the line's fork stands (5.7.4).
  // ------------------------------------------------------------------------------------------------------------------
  const withinOf = (agr) => c.acts.filter((a) => a.id === agr || (a.act === 'Statement' && a.terms === agr));
  // After a line's fork is resolved, "the signer's next act MAY name as `previous` the resolve or the last act of the
  // continued branch; two acts of the signer that name the one and the other are a fork" (5.7.4): an act naming a resolve
  // that counts is read as naming that last act, for the line's forks and for what it is built on.
  const aliases = new Map();
  const prevOf = (a) => { const p = prevKey(a); return aliases.get(p) ?? p; };
  const forksOf = (agr) => {
    const T = acts.get(agr);
    if (!T) return [];
    const place = ownPlace(T);
    const within = withinOf(agr);
    const resolves = within.filter(isResolve);
    const ids = (xs) => xs.map((a) => a.id);
    // A resolve that counts is the line's resolution and no act of its fork; one that fails joins the line as an act like
    // any other. Which count, and what an act naming one is built on, is asked until the answer no longer moves (a failed
    // resolve may be a third tip, 5.7.8).
    let counting = new Set(resolves.map((a) => a.id));
    let lines = [];
    for (;;) {
      const groups = new Map();
      for (const a of within) {
        if (counting.has(a.id)) continue;
        const key = a.signer + '|' + prevOf(a);
        groups.set(key, [...(groups.get(key) ?? []), a]);
      }
      lines = [];
      for (const [, grp] of groups) {
        if (grp.length < 2) continue;
        const line = { agr, signer: grp[0].signer, prev: prevOf(grp[0]), acts: ids(grp), tips: [], open: [], resolve: null, resolveUnsure: [], conflict: false, rules: [], why: null, counting: [], failed: [], outRules: [], branches: new Map() };
        lines.push(line);
        if (T.anchoring) {
          line.rules = ['5.7.2', '5.9.5'];
          line.why = `${line.signer}'s acts ${line.acts.join(', ')} are no fork: one not anchored is no tip, and two anchored are ordered by the record (5.7.2)`;
          continue;
        }
        const at = (a) => (place.gate.length ? g.at_keepers?.[a.id] : null);
        const far = grp.filter((a) => at(a) === 'unchecked');
        const here = grp.filter((a) => !['unchecked', 'not shown', 'not valid'].includes(at(a)));
        if (here.length >= 2) line.tips = ids(here);
        else {
          line.rules = ['5.6.2', '5.9.2'];
          if (here.length + far.length >= 2) {
            line.open = ids([...here, ...far]);
            line.why = `whether ${line.signer}'s line forks is unchecked: ${notReached(place.gate)}, and ${ids(far).join(', ')} would be fetched from there (5.6.2)`;
          } else line.why = `${line.signer}'s acts ${line.acts.join(', ')} are no fork: an act not at the keepers makes none (5.6.2)`;
        }
      }
      // Each branch: a tip, and the signer's acts built on it (§2, Branch: "the acts after the shared act that rest on the tip").
      for (const line of lines) {
        for (const tip of line.tips.length ? line.tips : line.open) {
          const set = new Set([tip]);
          for (let grew = true; grew;) {
            grew = false;
            for (const a of within) if (a.signer === line.signer && !set.has(a.id) && set.has(prevOf(a))) { set.add(a.id); grew = true; }
          }
          line.branches.set(tip, set);
        }
      }
      const next = new Set();
      for (const rv of resolves) {
        if (!counting.has(rv.id)) continue; // failed once, an act of the line from then on (5.7.8)
        const st = standing(rv, place);
        if (st.out) continue; // not at the keepers, or not anchored: "counts for nothing under the Terms, makes no fork, and stops nothing" (5.9.2, 5.9.5)
        const line = lines.find((l) => l.signer === rv.signer && prevOf(rv) === l.prev && (l.tips.length || l.open.length));
        if (!line) continue; // "nothing to resolve" (5.7.8): not shown as a resolve
        const rivals = line.tips.length ? line.tips : line.open;
        if (!rivals.every((id) => (rv.resolves ?? []).includes(id)) || !rivals.includes(rv.continues)) continue; // fails 5.7.4: not shown as a resolve
        next.add(rv.id);
        line.counting.push({ rv, unsure: st.unsure });
      }
      // "Two resolves of one fork that name different acts in `continues` ... are themselves a fork of the line they stand in" (5.7.4): neither counts as the resolve.
      for (const line of lines) if (new Set(line.counting.map((x) => x.rv.continues)).size > 1) { line.conflict = true; for (const x of line.counting) next.delete(x.rv.id); }
      // The last act of the continued branch, as it stood at the resolve (INFERRED: the acts of the branch the resolve is
      // shown after, the tip it names among them): the one of them that no other names in `previous`; where there is
      // none such, the tip.
      const nextAlias = new Map();
      for (const line of lines) {
        if (line.conflict || !line.counting.length) continue;
        const rv = line.counting[0].rv;
        const branch = [...(line.branches.get(rv.continues) ?? [rv.continues])].filter((id) => id === rv.continues || shownAfter(rv.id, id) === true);
        const last = branch.filter((id) => !branch.some((o) => prevKey(acts.get(o)) === id));
        for (const x of line.counting) nextAlias.set(x.rv.id, last.length === 1 ? last[0] : rv.continues);
      }
      const sameSet = next.size === counting.size && [...next].every((id) => counting.has(id));
      const sameAlias = nextAlias.size === [...aliases].filter(([id]) => resolves.some((rv) => rv.id === id)).length && [...nextAlias].every(([id, v]) => aliases.get(id) === v);
      for (const rv of resolves) aliases.delete(rv.id);
      for (const [id, v] of nextAlias) aliases.set(id, v);
      if (sameSet && sameAlias) break;
      counting = next;
    }
    for (const line of lines) {
      // A resolve that names a tip of the line and does not count failed 5.7.4: "not shown as a resolve, with the reason it fails";
      // one of them that is itself a tip of the line is 5.7.8's ("either may itself be a tip").
      const roots = line.tips.length ? line.tips : line.open;
      const naming = resolves.filter((rv) => !counting.has(rv.id) && (rv.resolves ?? []).some((id) => roots.includes(id)));
      line.outRules = naming.map((rv) => standing(rv, place)).filter((st) => st.out).map((st) => st.rule); // not at the keepers, or not anchored: "stops nothing"
      line.failed = naming.filter((rv) => !standing(rv, place).out).map((rv) => rv.id);
      if (!line.counting.length || line.conflict) continue;
      line.resolve = line.counting[0].rv;
      line.resolveUnsure = line.counting.flatMap((x) => x.unsure);
    }
    return lines;
  };
  // The lines of every agreement an attempt is read in: the one asked about, each pointer's own, and those of the
  // agreements its acts are made for (5.7.6: an act made for an agreement whose Terms are of a tip rests on that tip).
  const forIds = [...new Set(attempts.flatMap((x) => x.acts).map((a) => a.for).filter((id) => id && acts.get(id)?.act === 'Terms'))];
  const lines = [...new Set([rootId, ...attempts.filter((x) => x.type === 'pointer').map((x) => x.id), ...forIds])].flatMap(forksOf);
  // The acts before `a` in its signer's line within its agreement, by `previous`, a resolve read as the act it continues from.
  const lineBack = (a) => {
    const back = []; const seen = new Set();
    for (let x = acts.get(prevOf(a)); x && x.signer === a.signer && !seen.has(x.id); x = acts.get(prevOf(x))) { seen.add(x.id); back.push(x.id); }
    return back;
  };
  // How the forks touch an act: as a `tip`; `built` on a tip, by its own line; `rests` on an act of a branch, another
  // party's reliance (5.7.6), named in a field that knots; or in a `group` that is no fork, which only records its rules.
  const touches = (a) => {
    const out = [];
    for (const l of lines) {
      const roots = l.tips.length ? l.tips : l.open;
      if (!roots.length) {
        if (l.acts.includes(a.id) || (a.signer === l.signer && lineBack(a).some((id) => l.acts.includes(id)))) out.push({ l, kind: 'group' });
        continue;
      }
      if (l.resolve && l.resolve.id === a.id) continue; // the resolve is the fork's resolution, not an act of it
      let hit = null;
      for (const [tip, branch] of l.branches) {
        if (branch.has(a.id)) { hit = { l, tip, on: tip, kind: a.id === tip ? 'tip' : 'built' }; break; }
      }
      if (!hit) {
        for (const id of restsOn(a)) {
          const tip = [...l.branches].find(([, branch]) => branch.has(id))?.[0];
          if (tip) { hit = { l, tip, on: id, kind: 'rests' }; break; }
        }
      }
      if (hit) out.push(hit);
    }
    return out;
  };

  // What is left out is said, with why (5.4.2(a)): once for each act.
  const leftOut = (actId, why, rule) => { if (!res.left_out.some((x) => x.act === actId)) res.left_out.push({ act: actId, why, rule }); };
  const notPut = (att, rules, why, more) => { res.not_put[att.id] = { rule: rules.map(t).join(', '), ...more, why }; };

  // ------------------------------------------------------------------------------------------------------------------
  // THE ASSESSMENT OF THE ATTEMPTS, in three stages. `prepare`, each attempt alone: the standing of its acts (6); what
  // the forks touch, what a resolve settles (3); what it needs (1); how its acts are read (2, 7). Then the fork question
  // of 5.7.3, of every attempt and every line together. Then `finish`, each attempt alone: what is left out, whether a
  // pointer is put, the count and the answer in the text's words (8). Point 4 and the rest of point 5 follow, on every
  // attempt together, in `beneath`.
  // ------------------------------------------------------------------------------------------------------------------
  const evaluated = [];
  const rootForks = []; // the attempts not put because the Terms asked about are a tip
  const unchecked = () => t(mode.isDefault ? 'the frame, §5' : r(11));
  // The fork question's ledger, by act id, shared by every attempt (the Terms asked about are in each): 'opt', a stopped
  // act still in question; 'dropped', the fork reaches it; 'sure', it stands; 'unsure', whether it stands is unchecked.
  const live = new Map();
  const ctxs = [];

  const prepare = (att) => {
    const placeE = endingPlace(att);
    const placeC = att.type === 'pointer' ? ownPlace(att.T) : placeE; // a pointer's completion is read under its own Terms (5.4.4, 5.9.2)
    const S = new Map(); // the status of each act of the attempt, and of the Terms asked about, which every attempt rests on (5.7.6)
    for (const a of [R, ...att.acts]) {
      const stE = standing(a, placeE);
      const stC = att.type === 'pointer' ? standing(a, placeC) : stE;
      S.set(a.id, { a, outE: stE.out ? { why: stE.out, rule: stE.rule } : null, outC: stC.out ? { why: stC.out, rule: stC.rule } : null,
        unsureE: stE.unsure ?? [], unsureC: stC.unsure ?? [], kindUnsure: null, forks: [], groups: [], open: [], setAside: null, resolves: [], resolveUnsure: [], stood: [], reliedOn: [], late: null, root: a.id === rootId });
      if (a.id === rootId) { const x = S.get(a.id); x.outE = x.outC = null; x.unsureE = x.unsureC = []; } // the Terms asked about: anchored, checked above; their keepers' answer is not read here
      else if (att.type === 'statements' && g.kind?.[a.kind.cmip] !== 'would dissolve') S.get(a.id).kindUnsure = `${a.id}: the cMIP of its kind is not held, so whether it would dissolve the agreement is unchecked (task 23)`;
    }
    const ctx = { att, S, skip: false };
    ctxs.push(ctx);
    // (6) Left out under 5.4.2(a): not at the keepers (5.9.2); not anchored where the Terms name a record (5.9.5).
    for (const x of S.values()) if (x.outE && !x.root) leftOut(x.a.id, x.outE.why, t(x.outE.rule));
    if (att.type === 'pointer') {
      t('5.4.4'); // whether a pointer is put is 5.4.4's
      const xT = S.get(att.id);
      if (xT.outE) { // the Terms act that carries the pointer left out: nothing of the attempt is put (R6)
        notPut(att, ['5.4.2(a)', xT.outE.rule], `the Terms act that carries the pointer is left out, ${xT.outE.why}: nothing of the attempt is put`);
        ctx.skip = true;
        return;
      }
    }
    // (3) The forks that touch each act that is not left out. A tip, what is built on it and what rests on it are
    // stopped "until the fork is resolved" (5.7.1); once resolved, the continued branch rests on the resolve (5.7.4),
    // the set-aside branch changes nothing, and what others relied on of it stands (5.7.6); where whether the line forks
    // is unchecked, so is the act (5.6.2).
    for (const x of S.values()) {
      if (x.outC) continue; // an act not at its keepers "makes no fork, and stops nothing" (5.9.2), and is stopped by nothing here
      for (const h of touches(x.a)) {
        if (h.kind === 'group') { x.groups.push(h.l); continue; }
        const l = h.l;
        const where = h.kind === 'tip' ? '' : `, ${h.kind === 'built' ? 'built on' : 'resting on'} ${h.on}`;
        if (!l.tips.length) { l.rules.forEach(t); x.open.push(`${x.a.id}${where}: ${l.why}`); continue; }
        if (l.resolve) { // the fork is resolved: the answer comes from 5.7.4 (and 5.7.6), not from the fork
          if (l.resolve.continues === h.tip) { t('5.7.4'); x.resolves.push(l.resolve.id); if (l.resolveUnsure.length) { l.resolveUnsure.forEach((u) => t(u.rule)); x.resolveUnsure.push(`${x.a.id}: whether ${l.signer}'s fork is resolved is unchecked: its resolve ${l.resolve.id} is unchecked: ${l.resolveUnsure.map((u) => u.why).join('; ')} (5.7.4)`); } }
          else if (h.kind === 'rests' && x.a.signer !== l.signer) { t('5.7.4'); t('5.7.6'); x.stood.push(`${x.a.id} rests on ${h.on}, of the branch of ${h.tip} that ${l.signer}'s resolve set aside, and stands, relied on, set aside (5.7.6)`); x.reliedOn.push(h.on); }
          else x.setAside = { l, h };
          continue;
        }
        t('5.6.2'); // the fork of the line, not resolved: stopped, until 5.7.3 is asked of it
        if (h.kind === 'rests') t('5.7.6'); // it rests on a tip, or on an act of a branch, by a field that knots
        if (l.conflict) t('5.7.4'); // two resolves continuing different acts: themselves a fork of the line
        if (l.failed.length) { t('5.7.4'); if (l.failed.some((id) => l.tips.includes(id))) t('5.7.8'); } // a resolve that fails, not shown as one; itself a tip
        l.outRules.forEach(t); // a resolve of the line not at the keepers, or not anchored: it "stops nothing", and the fork stands
        x.forks.push(h);
        if (!live.has(x.a.id)) live.set(x.a.id, 'opt');
      }
      if (x.setAside) {
        const { l, h } = x.setAside;
        const what = h.kind === 'tip' ? 'a tip' : h.kind === 'built' ? `built on ${h.on}, a tip` : `resting on ${h.on}, of a tip`;
        if (l.resolveUnsure.length) { t('5.7.4'); t('5.6.2'); l.resolveUnsure.forEach((u) => t(u.rule)); leftOut(x.a.id, `${what} of ${l.signer}'s forked line: set aside if its resolve ${l.resolve.id} counts, stopped if not; either way it does not count (5.7.4, 5.6.2)`, '5.7.4'); }
        else { t('5.7.4'); leftOut(x.a.id, `${what} set aside by ${l.signer}'s resolve`, '5.7.4'); }
      }
    }
    // (1) What the attempt needs beside its signatures, drawn up from the acts held, stopped ones among them: the Terms
    // asked about; for a pointer, its Terms act and the assents its completion requires (5.4.4; task 19, by default
    // 5.3.1); each with the resolve it rests on (5.7.4).
    const opt = (id) => [id, ...(S.get(id)?.resolves ?? [])];
    const completionNeeds = () => {
      const T = att.T;
      const given = g.completion?.[T.id];
      if (given) return (requiresOf(given) ?? []).map((id) => [opt(id)]);
      if (T.completion || T.for) return [[]]; // a cMIP named with no answer held, or Terms carrying `for`: nothing completes them here
      return known(T.parties).filter((p) => !p.isAgreement).map((p) =>
        att.acts.filter((a) => a.signer === p.name && !a.for && !hasRole(a) && !S.get(a.id).outC).map((a) => opt(a.id)));
    };
    const specific = [[opt(rootId)], ...(att.type === 'pointer' ? [[opt(att.id)], ...completionNeeds()] : [])];
    const has = (need, ok) => need.some((o) => o.every(ok));
    // The condition is met by these acts where every need has an option that stands, and k names each have a way whose
    // every need has one (8). `okE` is asked of the signatures, `okC` of the Terms acts and the completion's assents.
    const meetsBy = (signed, okE, okC = okE) => specific.every((n) => has(n, okC))
      && [...signed.values()].filter((ways) => ways.some((w) => w.every((n) => has(n, okE)))).length >= k;

    // (2, 7) The names a list of acts credits, each with every way it has signed: `definite`, or `maybe` where no way is
    // sure. The guard on `role` and what a text never counts (R1, 5.3.2, 5.11.4) are asked here, of each name credited.
    const pointerNames = att.type === 'pointer' ? new Set(known(att.T.parties).map((x) => x.name)) : null;
    const read = (list) => {
      const got = { definite: new Map(), maybe: new Map(), notes: [], differ: {} };
      for (const { s, unsure } of list) {
        // (7) An act in its signer's own name that fills a spot is no party's signature (5.4.4, "never a filling"): where the
        // new Terms also name its signer as a signer, what keeps it from being that party's own is 5.11.3, "filling it counts
        // in no other party's name", with 5.3.2, "counted once as such" (KN-56). An act carrying `for` is read first for
        // whose it is (5.5.1), and a filling made for an agreement is that agreement's filling, no signature of its (KN-59).
        if (!s.for && hasRole(s)) {
          t('5.4.4'); if (pointerNames?.has(s.signer)) { t('5.11.3'); t('5.3.2'); }
          got.notes.push(`${s.id} fills a spot: a filling is no signer of the pointer (5.4.4)`); continue;
        }
        const sort = att.type === 'pointer' ? 'assent' : s.kind.cmip;
        const { credits, notes, differ } = creditsOf(s, sort, list, opt);
        got.notes.push(...notes);
        Object.assign(got.differ, differ);
        for (const cr of credits) {
          const name = cr.name;
          if (s.for && hasRole(s)) {
            t('5.4.4'); if (pointerNames?.has(name)) t('5.11.3');
            got.notes.push(`${s.id} fills a spot in ${name}'s name: a filling is no signer of the pointer (5.4.4)`); continue;
          }
          if (pointerNames && !pointerNames.has(name)) { t('5.4.4'); got.notes.push(`${name} is no party the pointer's Terms name: no signature on the pointer (5.4.4)`); continue; }
          // (8) A signature in any other name is not counted (R1); a known party who also fills a spot is counted once, as known.
          if (!namedNames.has(name)) {
            t(r(1));
            if (fillings.includes(name)) { t('5.11.4'); got.notes.push(`${name} holds a filling of ${rootId}: never counted (5.4.4, 5.11.4)`); }
            else if (!knownOfR.has(name)) { t('5.3.2'); got.notes.push(`${name} is no known party of ${rootId}: counted for nothing (5.3.2)`); }
            else got.notes.push(`${name} is a known party not among those counted (${r(1)})`);
            continue;
          }
          if (holders.includes(name)) { t(r(1)); t('5.3.2'); got.notes.push(`${name} also fills a spot of ${rootId}: a known party all the same, counted once (5.3.2)`); }
          const into = unsure || cr.unsure ? got.maybe : got.definite;
          into.set(name, [...(into.get(name) ?? []), cr.way]);
        }
      }
      for (const name of got.definite.keys()) got.maybe.delete(name);
      return got;
    };
    // (5) What leaves an act unchecked, short of the fork question: its standing, its kind's cMIP, whether its line forks,
    // whether its fork is resolved; and the fork question itself, once asked.
    const unsureOf = (x, forC = false) => [...(forC ? x.unsureC : x.unsureE).map((u) => `${x.a.id}: ${u.why}`), ...(x.kindUnsure ? [x.kindUnsure] : []), ...x.open, ...x.resolveUnsure, ...(x.late ? [x.late] : [])];
    const isUnsure = (x, forC = false) => unsureOf(x, forC).length > 0;
    const dropped = (x) => live.get(x.a.id) === 'dropped';
    // The acts available for the ending (`E`) and for the completion (`C`), at a stage of the fork question: `opt` takes
    // every act not dropped, `sure` only acts nothing leaves unchecked.
    const avail = (x, stage, forC) => {
      if (x.setAside || dropped(x) || (forC ? x.outC : x.outE)) return false;
      if (stage === 'sure' && (isUnsure(x, forC) || live.get(x.a.id) === 'unsure')) return false;
      return true;
    };
    const listAt = (stage) => [...S.values()].filter((x) => !x.root && avail(x, stage, false)).map((x) => ({ s: x.a, unsure: isUnsure(x) || live.get(x.a.id) === 'unsure' }));
    // Whether a rival tip `rv` is shown after acts enough for this attempt, at a stage: every need met by acts available
    // at that stage and shown before it; an act named and not held is possibly there at the first stage, and never surely (5.8.3).
    const okFor = (rv, stage, forC) => (id) => {
      const cmp = stage === 'sure' ? (v) => v === true : (v) => v !== false;
      const y = S.get(id);
      return (y ? avail(y, stage, forC) : (acts.has(id) || stage === 'opt')) && cmp(shownAfter(rv, id));
    };
    ctx.meetsWith = (rv, stage) => {
      const signed = read(listAt(stage));
      const names = stage === 'sure' ? signed.definite : new Map([...signed.definite, ...signed.maybe]);
      return meetsBy(names, okFor(rv, stage, false), okFor(rv, stage, true));
    };
    Object.assign(ctx, { S, opt, specific, meetsBy, read, unsureOf, isUnsure, avail, listAt, dropped });
  };

  // (3) "A fork of a signer's line made after the acts that meet the agreement's ending condition does not reach back: it
  // is made after where the tip that competes with that signer's counted act is shown after acts enough for the ending
  // condition" (5.7.3). Asked of every stopped act any attempt could need, signatures and the completion's assents alike,
  // of all the lines and all the attempts together: a fork is made after where its rival tips are shown after acts enough
  // for any one attempt; first with every stopped act allowed, dropping those whose forks are not so shown after, until
  // none more drops; then, of those left, which stand surely, the others unchecked where the question runs through an act
  // not held (5.8.3), or through an act itself unchecked.
  const forkQuestion = () => {
    const cands = ctxs.filter((c) => !c.skip).flatMap((c) => [...c.S.values()].filter((x) => x.forks.length && !x.outC).map((x) => ({ c, x })));
    // "then what those acts decided stands, and the fork is of what came after": an act of the line stands only where the
    // rival is shown after it too; an act resting on an act of the branch, only where the rival is shown after that act.
    const cmpAt = (stage) => (stage === 'sure' ? (v) => v === true : (v) => v !== false);
    const madeAfter = (x, stage) => x.forks.every((h) => h.l.tips.filter((id) => id !== h.tip).every((rv) =>
      cmpAt(stage)(shownAfter(rv, h.kind === 'rests' ? h.on : x.a.id)) && ctxs.some((c) => !c.skip && c.meetsWith(rv, stage))));
    quiet = true;
    for (let again = true; again;) {
      again = false;
      for (const { x } of cands) if (live.get(x.a.id) === 'opt' && !madeAfter(x, 'opt')) { live.set(x.a.id, 'dropped'); again = true; }
    }
    for (const { x } of cands) if (live.get(x.a.id) === 'opt') live.set(x.a.id, 'sure');
    for (let again = true; again;) {
      again = false;
      for (const { x } of cands) if (live.get(x.a.id) === 'sure' && !madeAfter(x, 'sure')) { live.set(x.a.id, 'unsure'); again = true; }
    }
    quiet = false;
  };

  const finish = (ctx) => {
    const { att, S, opt, meetsBy, read, unsureOf, avail, listAt, dropped } = ctx;
    if (ctx.skip) return;
    const notes = [];
    let rootStopped = null;
    for (const x of [...S.values()].filter((x) => x.forks.length && !x.outC)) {
      const h = x.forks[0];
      const tips = h.l.tips.join(', ');
      if (dropped(x)) {
        if (x.root) { t('5.7.1'); t('5.7.6'); rootStopped = `the Terms asked about are a tip of ${h.l.signer}'s forked line (${tips}), the fork not resolved, and every act made within or for the agreement rests on them (5.7.6): the state before them stays (5.7.1)`; continue; }
        if (h.kind === 'tip') leftOut(x.a.id, `a tip of ${h.l.signer}'s forked line, the fork not resolved`, t('5.6.2'));
        else if (h.kind === 'built') { leftOut(x.a.id, `built on ${h.on}, a tip of ${h.l.signer}'s forked line (${tips}), the fork not resolved`, t('5.7.1')); t('5.7.3'); }
        else { leftOut(x.a.id, `rests on ${h.on}, of ${h.l.signer}'s forked line (${tips}), the fork not resolved (5.7.6)`, t('5.7.1')); t('5.7.6'); }
        continue;
      }
      t('5.7.3'); t('5.8.3');
      if (live.get(x.a.id) === 'unsure') x.late = `${x.a.id}: whether the fork of ${h.l.signer}'s line (${tips}) is made after acts enough for the condition is unchecked: the question runs through an act not held, or one itself unchecked (5.7.3, 5.8.3)`;
      else notes.push(`the fork of ${h.l.signer}'s line is made after the acts that meet the condition and does not reach back (5.7.3)`);
    }
    for (const x of S.values()) { for (const l of x.groups) l.rules.forEach(t); notes.push(...x.stood); if (x.groups.length) notes.push(...x.groups.map((l) => l.why)); }
    if (rootStopped) { notPut(att, ['5.7.1'], rootStopped); rootForks.push(att.id); return; }
    if (att.type === 'pointer' && dropped(S.get(att.id))) { // the Terms act that carries the pointer is stopped: nothing of the attempt is put (R6)
      const why = res.left_out.find((x) => x.act === att.id);
      notPut(att, ['5.4.2(a)', why.rule], `the Terms act that carries the pointer is ${why.why}: nothing of the attempt is put`);
      return;
    }
    // What point 4 asks of this attempt: whether the acts that pass `ok` are all it needs, surely or at most.
    const okAnd = (stage, more) => (forC) => (id) => { const y = S.get(id); return (y ? avail(y, stage, forC) : (acts.has(id) || stage === 'opt')) && more(id); };
    const meets = (cnt) => ({
      meetsSure: (more) => meetsBy(cnt.definite, okAnd('sure', more)(false), okAnd('sure', more)(true)),
      meetsOpt: (more) => meetsBy(new Map([...cnt.definite, ...cnt.maybe]), okAnd('opt', more)(false), okAnd('opt', more)(true)),
    });

    // (1) "The pointer counts once the new Terms are complete (rule 5.3.1)" (5.4.4). The case's answer is taken as given;
    // where it gives none: a socket that names a cMIP leaves it unchecked; an empty one is 5.3.1's default, read from the
    // assents that stand. Where whether they are complete is unchecked, so is the answer, the verifier's (the frame, §5),
    // and the attempt is not put: no count is asked of it, so R11 does not speak; what it would be at most is kept for the
    // order (5.4.5), which can stand where it is after another attempt either way.
    if (att.type === 'pointer') {
      const T = att.T;
      const comp = (() => {
        const given = g.completion?.[T.id];
        const stateOf = (id) => { const y = S.get(id); if (!y) return 'missing'; if (y.outC || dropped(y) || y.setAside) return 'out'; return avail(y, 'sure', true) ? 'sure' : 'unsure'; };
        if (given) {
          const answer = answerOf(given);
          if (answer === 'unchecked') return { answer, why: `whether ${T.id} is complete is unchecked (task 19)` };
          if (answer !== 'valid') return { answer, why: 'its Terms are not shown complete (5.3.1): the pointer does not count yet' };
          const req = requiresOf(given) ?? [];
          const missing = req.filter((id) => stateOf(id) === 'missing');
          if (missing.length) return { answer: 'unchecked', why: `whether ${T.id} is complete is unchecked: an assent its completion requires, ${missing.join(', ')}, is named and not held as an assent to these Terms (task 19; the frame, §5)` };
          const out = req.filter((id) => stateOf(id) === 'out');
          if (out.length) return { answer: 'not shown', lacking: out, why: `its Terms are not shown complete: an assent its completion requires, ${out.join(', ')}, does not count (task 19; 5.4.2(a), 5.6.2)` };
          if (req.some((id) => stateOf(id) === 'unsure')) return { answer: 'unchecked', why: `whether ${T.id} is complete is unchecked: an assent its completion requires is itself unchecked (task 19)` };
          return { answer: 'valid' };
        }
        if (T.completion) return { answer: 'unchecked', why: `whether ${T.id} is complete is unchecked: its completion socket names ${T.completion.cmip}, and no answer of it is held (task 19)` };
        t('5.3.1');
        if (T.for) return { answer: 'not shown', rule: t('5.12.1'), why: 'its Terms carry `for` and their completion socket is empty: the default does not reach them (5.3.1, 5.12.1)' };
        const signers = known(T.parties).filter((p) => !p.isAgreement).map((p) => p.name);
        const lacking = []; let open = false;
        for (const sg of signers) {
          const mine = att.acts.filter((a) => a.signer === sg && !a.for && !hasRole(a)).map((a) => S.get(a.id));
          for (const y of mine) if (!y.outC) y.unsureC.forEach((u) => t(u.rule));
          const states = mine.map((y) => stateOf(y.a.id));
          if (states.includes('sure')) continue;
          if (states.includes('unsure')) open = true; else lacking.push(sg);
        }
        if (lacking.length) return { answer: 'not shown', lacking: lacking.sort(), why: `its Terms are not shown complete, by default (5.3.1): lacking the assent of ${lacking.sort().join(', ')}` };
        if (open) return { answer: 'unchecked', why: `whether ${T.id} is complete is unchecked: an assent the default of 5.3.1 asks is itself unchecked` };
        return { answer: 'valid' };
      })();
      if (comp.answer !== 'valid') {
        const more = comp.lacking ? { lacking: comp.lacking } : {};
        const beside = comp.rule ? [comp.rule] : [];
        if (comp.answer === 'unchecked') {
          beside.push('the frame, §5'); more.answer = 'unchecked';
          quiet = true; const cnt = read(listAt('opt')); quiet = false; // what it would be at most, for the order alone; no rule of the count fires
          evaluated.push({ att, state: 'unchecked', ...meets(cnt) });
        }
        notPut(att, ['5.4.4', ...beside], comp.why, more);
        return;
      }
    }
    // "an attempt none of whose acts remain is not put" (5.4.2(a)): the Statements all left out.
    if (att.type === 'statements' && [...S.values()].every((x) => x.root || x.outE || dropped(x) || x.setAside)) {
      notPut(att, ['5.4.2(a)', ...new Set(res.left_out.filter((x) => S.has(x.act)).map((x) => x.rule))], 'none of its acts remain: the attempt is not put');
      return;
    }
    // (2, 5, 8) The count. Every act that stands is read for whose it is; what is unchecked of it is recorded.
    const list = listAt('opt');
    for (const { s } of list) { const x = S.get(s.id); x.unsureE.forEach((u) => t(u.rule)); }
    const cnt = read(list);
    const unsureWhy = list.flatMap(({ s }) => unsureOf(S.get(s.id)));
    const a = { names: [...cnt.definite.keys()].sort() };
    t(r(2)); // how many: the count against what is asked
    let state;
    if (cnt.definite.size >= k) {
      a.answer = 'valid'; a.rule = t(r(7));
      a.qualifier = R.anchoring ? 'as anchored' : null;
      if (mode.isDefault) a.answer_label = 'valid, by default';
      state = 'met';
    } else if (cnt.definite.size + cnt.maybe.size >= k) {
      a.answer = 'unchecked'; a.rule = unchecked();
      if (mode.isDefault) a.answer_label = 'unchecked, by default'; // the verifier's, naming the default (the frame, §5)
      a.why = [...new Set(unsureWhy.concat(cnt.notes.filter((n) => /unchecked/.test(n))))].join('; ');
      a.unsure_names = [...cnt.maybe.keys()].sort();
      state = 'unchecked';
    } else {
      if (mode.isDefault) {
        a.answer = 'not shown'; a.rule = t('5.4.2(e)'); a.qualifier = R.anchoring ? 'as anchored' : 'as shown';
        a.answer_label = 'not shown, by default';
        a.lacking = [...namedNames].filter((n) => !cnt.definite.has(n)).sort();
      } else {
        a.answer = 'not valid'; a.rule = t(r(9));
        a.qualifier = R.anchoring ? 'as anchored' : null; // 5.4.2(c); the frame, §5: an answer that rests on the anchoring the Terms name
        a.short = k - cnt.definite.size;
        if (att.type === 'pointer') {
          const inT = known(att.T.parties).filter((x) => namedNames.has(x.name));
          if (new Set(inT.map((x) => x.name)).size < k) { a.rule_ground = t(r(10)); a.ground = `the Terms carrying the pointer name fewer than ${k} of the parties counted: no later assent to them can meet it`; }
        }
        a.not_dissolved = R.anchoring ? 'as anchored' : 'as shown'; // 5.4.2(c)
      }
      state = 'not met';
    }
    if (Object.keys(cnt.differ).length) a.differ_at = cnt.differ;
    const relied = [...new Set(list.flatMap(({ s }) => S.get(s.id).reliedOn))].sort();
    if (relied.length) a.relied_on_set_aside = relied;
    a.notes = [...notes, ...cnt.notes];
    res.attempts[att.id] = a;
    evaluated.push({ att, state, cnt, ...meets(cnt) });
  };

  // ------------------------------------------------------------------------------------------------------------------
  // 4. WHERE AN ATTEMPT STANDS (5.4.5): which of two attempts is first is the verifier's, by the record or by knots alone.
  // By the record, an attempt stands at the last act it needs, the least point by which the acts anchored at or before
  // it are all it needs; one that needs an act with no point has none, and does not count yet (5.9.5; INFERRED, R6); an
  // act whose anchoring the task does not answer leaves the place unchecked where the order turns on it (5). By knots,
  // B is shown after A where B meets the condition only with signatures shown after acts enough for A, its completion's
  // assents and any resolve among them, "and does not meet it without them"; each after the other or neither, a fork
  // (5.7.2); through an act not held, unchecked (5.8.3).
  // ------------------------------------------------------------------------------------------------------------------
  const beneath = () => {
    const met = evaluated.filter((e) => e.state === 'met');
    const unsureAtt = evaluated.filter((e) => e.state === 'unchecked');
    if (rootForks.length && met.length === 0 && unsureAtt.length === 0) {
      // Every attempt put rests on the Terms asked about, a tip of a fork not resolved: fork, naming the tips, "the state before them stays" (5.7.1).
      const l = lines.find((l) => l.tips.includes(rootId));
      return { order: 'fork', rule: '5.7.1', tips: [...l.tips].sort(), why: `the Terms asked about are a tip of ${l.signer}'s forked line, the fork not resolved: every act made within or for the agreement rests on them (5.7.6), and the state before them stays; not dissolved, ${R.anchoring ? 'as anchored' : 'as shown'}` };
    }
    t('5.4.5');
    const none = () => ({ order: 'none met', rule: '5.4.5', why: `no attempt meets the condition: not dissolved, ${R.anchoring ? 'as anchored' : 'as shown'}` });
    if (met.length === 0 && unsureAtt.length === 0) return none();
    if (R.anchoring) {
      const at = (id) => g.anchored?.[id];
      const points = [...new Set(c.acts.map((a) => at(a.id)).filter((p) => typeof p === 'number'))].sort((x, y) => x - y);
      // The least point by which the acts anchored at or before it are all the attempt needs: surely, counting only acts
      // the task places; at the earliest, counting an act the task does not answer for as there from the start.
      const placeSure = (e) => (e.meetsSure ? points.find((p) => e.meetsSure((id) => typeof at(id) === 'number' && at(id) <= p)) ?? Infinity : Infinity);
      const placeEarly = (e) => (e.meetsOpt ? points.find((p) => e.meetsOpt((id) => at(id) === 'unchecked' || (typeof at(id) === 'number' && at(id) <= p))) ?? Infinity : -Infinity);
      const noPlace = (e) => `${e.att.id} needs an act not yet anchored to the record`;
      // An attempt stands at the last act it needs (R6): one that needs an act not yet anchored has no place, and does not count yet, "not yet anchored" (5.9.5).
      if (met.length === 1 && unsureAtt.length === 0) {
        if (placeSure(met[0]) === Infinity) return { order: 'not yet anchored', rule: t('5.9.5'), why: `one attempt meets the condition, and has no place on the record yet: ${noPlace(met[0])}; an act that would dissolve the agreement counts only once anchored to it (5.4.5, 5.9.5): not dissolved, as anchored, "not yet anchored"` };
        return { order: 'one attempt', rule: '5.4.5', dissolves: met[0].att.id, why: 'one attempt meets the condition; the ending condition met is not yet dissolved (5.4.3)' };
      }
      const placed = met.map((e) => ({ e, p: placeSure(e) })).filter((x) => x.p !== Infinity).sort((x, y) => x.p - y.p);
      if (!placed.length) {
        if (unsureAtt.length) return { order: 'unchecked', rule: '5.4.5', why: 'an attempt is unchecked, and none that meets the condition has a place on the record' };
        return { order: 'not yet anchored', rule: t('5.9.5'), why: `no attempt that meets the condition has a place on the record yet: ${met.map(noPlace).join('; ')}; an act that would dissolve the agreement counts only once anchored to it (5.4.5, 5.9.5): not dissolved, as anchored, "not yet anchored"` };
      }
      const A = placed[0];
      const others = evaluated.filter((e) => e !== A.e && (e.state === 'met' || e.state === 'unchecked'));
      if (others.every((e) => placeEarly(e) > A.p)) {
        return { order: 'by the record', rule: '5.4.5', dissolves: A.e.att.id, set_aside: met.filter((e) => e !== A.e).map((e) => e.att.id), why: 'the attempt anchored first dissolves; the other, shown, counts for nothing' };
      }
      if (placed.some((x) => x !== A && x.p === A.p)) return { order: 'unchecked', rule: '5.4.5', why: "two attempts anchored at one point: the record's Module, else task 11, orders them; no answer is held" };
      return { order: 'unchecked', rule: '5.4.5', why: 'which attempt is anchored first rests on an act the anchoring task gives no answer for, or on an attempt that is unchecked (5.9.5; the frame, §5)' };
    }
    // By knots. An act of B is late where it is shown after acts enough for A; B is after A where it does not meet the
    // condition without its late acts. Of an attempt that is unchecked, the most it might be is asked: where even so it
    // is after A, A is first of the two; otherwise the order is unchecked.
    const order = (A, B) => {
      const lateIf = (cmp) => (id) => A.meetsSure((a) => cmp(shownAfter(id, a)));
      const without = (cmp, meets) => meets((id) => !lateIf(cmp)(id));
      if (B.state === 'unchecked') return without((v) => v === true, B.meetsOpt) ? 'unchecked' : 'after';
      if (!without((v) => v === true, B.meetsSure)) return 'after';
      return without((v) => v !== false, B.meetsSure) ? 'not after' : 'unchecked'; // where it rests on an act not held (5.8.3)
    };
    const all = evaluated.filter((e) => (e.state === 'met' || e.state === 'unchecked') && e.meetsSure);
    if (unsureAtt.some((e) => !e.meetsSure)) return { order: 'unchecked', rule: '5.4.5', why: 'an attempt is unchecked, so which is first is unchecked' };
    if (met.length === 1 && unsureAtt.length === 0) return { order: 'one attempt', rule: '5.4.5', dissolves: met[0].att.id, why: 'one attempt meets the condition; the ending condition met is not yet dissolved (5.4.3)' };
    if (all.length === 1) return { order: 'unchecked', rule: '5.4.5', why: 'the one attempt put is unchecked, so whether the agreement is dissolved is unchecked' };
    t('5.8.3'); // two or more attempts, ordered by knots alone
    const rel = new Map(); for (const A of all) for (const B of all) if (A !== B) rel.set(A.att.id + '|' + B.att.id, order(A, B));
    const first = met.find((A) => all.every((B) => B === A || rel.get(A.att.id + '|' + B.att.id) === 'after'));
    if (first) return { order: 'by knots', rule: '5.4.5', dissolves: first.att.id, set_aside: met.filter((e) => e !== first).map((e) => e.att.id), why: 'the later attempt meets the condition only with signatures shown after the first; the first dissolves, the other counts for nothing' };
    if (unsureAtt.length) return { order: 'unchecked', rule: '5.4.5', why: 'an attempt is unchecked, so which is first is unchecked' };
    if ([...rel.values()].includes('unchecked')) return { order: 'unchecked', rule: '5.8.3', why: 'the order rests on an act the verifier does not hold' };
    // Tips of the fork of the dissolution: the attempts no other is shown before (each after the other, or neither).
    const before = (X, Y) => rel.get(Y.att.id + '|' + X.att.id) === 'after' && rel.get(X.att.id + '|' + Y.att.id) !== 'after';
    const tips = met.filter((X) => !met.some((Y) => Y !== X && before(Y, X))).map((e) => e.att.id).sort();
    return { order: 'fork', rule: t('5.7.2'), tips, why: 'neither attempt is shown after the other: a fork of the dissolution; not dissolved' };
  };

  // ------------------------------------------------------------------------------------------------------------------
  // THE RUN.
  // ------------------------------------------------------------------------------------------------------------------
  for (const att of attempts) prepare(att);
  forkQuestion();
  for (const ctx of ctxs) finish(ctx);
  res.beneath = beneath();
  return res;
}

const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

// Compare what the checker got with what the vector expects; returns the differences. Words, qualifiers and rules are
// compared always, and so is what the answer rests on of the keepers, one left out of the expectation being read as none;
// every other key where the expectation gives it.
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
  keys('', got, rest, ['checked_under', 'rests_on_keepers', 'keepers_condition_nothing']);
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
    const rk = got.rests_on_keepers;
    const kp = (rk ? `; rests on ${rk.count} keeper${rk.count === 1 ? '' : 's'}${rk.which.length ? ': ' + rk.which.join(', ') : ''} (5.9.3)` : '')
      + (got.keepers_condition_nothing ? `; a record named: the keepers of ${got.keepers_condition_nothing.join(', ')} condition nothing (5.9.2)` : '');
    const lo = got.left_out.length ? `; left out: ${got.left_out.map((x) => x.act).join(', ')}` : '';
    const np = Object.entries(got.not_put).map(([id, x]) => `; not put: ${id}${x.answer ? ', ' + x.answer : ''} (${x.rule})`).join('');
    console.log(`${diffs.length ? 'MISMATCH' : 'match   '} ${c.id}: ${answers.join('; ') || '(no attempt)'}${ben}${kp}${lo}${np}; path: ${got.trace.join('; ')}${diffs.length ? '\n    ' + diffs.join('\n    ') : ''}`);
    diffs.length ? bad++ : ok++;
  }
  console.log(`\npassed ${ok}, failed ${bad}, total ${vectors.cases.length}.`);
  console.log('answer words given (per attempt or Terms): ' + Object.entries(words).sort().map(([w, n]) => `${w} ${n}`).join(', '));
  console.log('rules applied (cases): ' + Object.entries(rules).sort().map(([w, n]) => `${w} ${n}`).join(', '));
  return bad === 0;
}
