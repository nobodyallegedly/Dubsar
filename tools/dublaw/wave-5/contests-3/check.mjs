// The buyer's contest and the baker's contest, draft 3 (task K7, two contest kinds): the vectors' checker.
// It checks that the two texts' rules (BC-1 to BC-8 and BC-10, KC-1 to KC-9), the obligation part's stand-in
// (BC-9, part 8a of the buyer's text, stand-ins/obligation-part.md) and their vectors agree. It is NOT a verifier of the
// core: it applies those texts' rules as code, with draft 26's §4.1, 5.1.2, 5.2.4, 5.4.1, 5.5.3, 5.6.4, 5.7.1, 5.7.2,
// 5.8.4, 5.13.3 and 5.14.1 beneath as shortcuts. It reads JSON, never bytes.
// Built on Agreements draft 26 (MOR bbcdb0a0, P18: `for` alone, no `under`) and Money draft 15, third pass (MOR 31cdcbf0),
// drafts, not a frozen core. Agreements is not to be used bare.
// Draft 2's checker is tools/dublaw/wave-5/contests-2/check.mjs (Dubsar f942163); this one changes only what DubLaw's
// spec C3 lists: it reads cmips_held (item 1), reads the order for BC-8 and KC-8 (6), names KC-5 only for the wall (14),
// checks Money rule 7 as pinned (19), answers the two "beneath" cases (13), and decides "not an Agreements act" by the
// kind of value a field holds (the vectors' `identifiers`, standing for encoding 3's E11 tag), not by a name's ending.
// It runs the stranger's read's four probes (A to D) as cases of its own, and plants two wrong expectations.
// Usage, from the repository root: node tools/dublaw/wave-5/contests-3/check.mjs [vector files...]
// No dependency. Author: Nobody, allegedly. CC BY 4.0 for the texts; this script under MIT or Apache 2.0.
import { readFileSync } from 'node:fs';

const FILES = process.argv.slice(2).length ? process.argv.slice(2) : [
  'reports/dublaw/wave-5/C3/vectors/buyers-contest.json',
  'reports/dublaw/wave-5/C3/vectors/bakers-contest.json',
  'reports/dublaw/wave-5/C3/vectors/obligation-part.json',
];

const ans = (answer, rule, qualifiers = [], ground = '', extra = {}) => ({ answer, rule, qualifiers, ground, ...extra });
const isFp = (x) => typeof x === 'string' && x.length > 0; // a fingerprint, as a test name (stand-ins/test-identities.md)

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
// "shown after the acts that dissolved" (5.13.4): shown after every act given in env.dissolved.by
const afterDissolution = (C, ctx) => {
  const by = ctx.env.dissolved?.by || [];
  return by.length > 0 && by.every((e) => shownAfter(C.id, e, ctx.acts));
};

// ---- beneath: the grammar's answers, before the kind is asked ----
function beneath(C, ctx) {
  const { acts, env, isIdentity } = ctx;
  // §4.1, case 1: "`role` on a Statement of another kind than `assent`": not an Agreements act (item 13)
  if ('role' in C && C.kind !== 'assent') return ans('not an Agreements act', '§4.1', [], 'it carries `role`, a field a Statement of another kind than `assent` does not carry: it never reaches the grammar rules');
  // §4.1, case 1: `for` holds "the root of the agreement the act is made for … never a signer"; an identifier there is a
  // field holding another kind than its own (scenario 8.43). The kind of value is read from the vectors' `identifiers`,
  // which stand for encoding 3's E11 tag ([0, signer] or [2, root]), never from the name's form.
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
  // 5.2.4: "one whose route runs through an act the verifier does not hold is unchecked" (item 13)
  if (!acts[C.terms]) return ans('unchecked', '5.2.4', [], 'the Terms its `terms` names are not held: its route to a text runs through an act the verifier does not hold');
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
  // no such power: one matching act from every one of x's signers (5.1.2, "Which acts are one signing": the same act but for
  // their signer and their place in that signer's own line; their `previous` and `relies_on` may differ)
  const same = (a, b) => a.type === b.type && a.terms === b.terms && a.kind === b.kind && a.for === b.for && a.settlement === b.settlement && JSON.stringify(a.content ?? null) === JSON.stringify(b.content ?? null);
  for (const p of X.parties) {
    if (!p.signer) continue;
    if (!Object.values(acts).some((a) => a.signer === p.signer && same(a, C))) return ans('not shown', '5.1.2', ['as shown'], `the agreement its \`for\` names gives no power for this kind and signs by every one of its signers: no matching act of ${p.signer} is held`);
  }
  return null;
}

// ---- standing (BC-2, KC-2, KC-5; 5.14.1): the one in whose name it is made is its signer, or the agreement its `for` names ----
// A filling's standing is BC-2's or KC-2's, always, naming its proof and the Terms that proof names (5.10.7; items 9, 14);
// KC-5 is named only for the wall.
function standing(C, T, ctx, KIND) {
  const { env } = ctx;
  const who = C.for || C.signer;
  if (C.for) {
    const s = signedByAgreement(C, ctx);
    if (s) return { ...s, rule: KIND.standing, ground: `made for ${C.for}, which is not shown to have signed it (5.1.2): ${s.ground}` };
  }
  if (T.parties.some((p) => p.signer === who || p.agreement === who)) return ans('shown', KIND.standing, [], C.for ? `a known party (5.14.1): the agreement its \`for\` names, which signs it (5.1.2); it counts in that agreement's name, never in ${C.signer}'s own (5.6.3)` : 'a known party (5.14.1)');
  let unchecked = false;
  for (const p of T.parties) {
    if (!p.role) continue;
    if (!(env.cmips_held || []).includes(p.role.cmip)) { unchecked = true; continue; }
    const k = env.k5?.[p.role.cmip]?.[who];
    if (k?.answer === 'valid') return ans('shown', KIND.standing, [], `a filling the spot's cMIP (${p.role.cmip}) answers valid (5.14.1), its proof ${JSON.stringify(k.proof)}, the Terms that proof names ${k.terms} (5.10.7)`, { filling: { proof: k.proof, terms: k.terms } });
    if (k?.answer === 'unchecked') unchecked = true;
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
  if (!isFp(c.work)) return false;
  if (!['stop', 'share'].includes(c.asks)) return false;
  if ('words' in c && !isFp(c.words)) return false;
  return true;
}

// ---- the buyer's check (BC-1, BC-3, BC-4): null where it passes, else the answer ----
function buyerChecks(C, T, ctx) {
  const { acts, isIdentity } = ctx;
  if (!buyerContentOk(C.content)) return ans('not valid', 'BC-1', [], 'content out of form');
  // BC-3
  if (!isFp(C.settlement)) return ans('not valid', 'BC-3', [], 'what is contested is not named: settlement holds no receipt');
  if (!Array.isArray(C.relies_on) || C.relies_on.length !== 1) return ans('not valid', 'BC-3', [], 'what is contested is not named: relies_on must name exactly one act');
  const A = acts[C.relies_on[0]];
  if (!A) return ans('unchecked', 'BC-3', [], 'the assent relies_on names is not held (§3.6)');
  const isAssent = (A.type === 'Statement' && A.kind === 'assent' && A.terms === T.id) || (A.type === 'Terms' && A.id === T.id);
  const sameName = C.for ? A.for === C.for : (A.signer === C.signer && A.for == null);
  if (!isAssent || !sameName) return ans('not valid', 'BC-3', [], C.for ? 'what is contested is not named: relies_on does not name the assent made for the agreement its `for` names, within these Terms' : 'what is contested is not named: relies_on does not name an assent of the contest\'s signer within these Terms');
  const R = acts[C.settlement];
  if (R && R.type !== 'Receipt') return ans('not valid', 'BC-3', [], 'what is contested is not named: settlement holds no Money receipt');
  // BC-4
  if (!R) return ans('unchecked', 'BC-4', [], 'the receipt is not held');
  if (!isFp(R.answers)) return ans('not valid', 'BC-4', [], 'the receipt is not shown to be the payment for this assent: it answers no invoice (Money rule 13: shown, answering nothing)');
  const I = acts[R.answers];
  if (!I) return ans('unchecked', 'BC-4', [], 'the invoice the receipt answers is not held');
  // Money rule 7, as pinned: signed by its `payee`; or its `payee` an agreement's root (a root, by the kind of value, not an
  // identifier) and its `for` holding that agreement's root (rule 4), whoever signed it ("so acting for a payee agreement")
  const rule7 = I.signer === I.payee || (isFp(I.payee) && !isIdentity(I.payee) && isFp(I.for) && !isIdentity(I.for) && I.for === I.payee);
  if (!rule7) return ans('not valid', 'BC-4', [], 'the receipt is not shown to be the payment for this assent: its invoice is invalid by Money rule 7 (its signer is neither its payee nor acting for a payee agreement, `for` holding that agreement\'s root)');
  if (I.serves !== A.id) return ans('not valid', 'BC-4', [], I.serves === T.id ? 'the receipt is not shown to be the payment for this assent: its invoice serves the Terms only' : 'the receipt is not shown to be the payment for this assent: its invoice serves another act');
  return null;
}

// ---- the buyer's matter (BC-1, BC-3, BC-4, BC-5, BC-7) ----
function buyerMatter(C, T, ctx) {
  const { acts } = ctx;
  const fault = buyerChecks(C, T, ctx);
  if (fault) return fault;
  const R = acts[C.settlement];
  // BC-5: one matter per signer and receipt; the matter is that of the first contest that passes BC-1, BC-3 and BC-4 (item 4)
  for (const X of Object.values(acts)) {
    if (X.id === C.id || X.type !== 'Statement' || X.kind !== C.kind || X.signer !== C.signer || X.terms !== C.terms || X.settlement !== C.settlement) continue;
    if (!shownAfter(C.id, X.id, acts)) continue;
    if (buyerChecks(X, T, ctx)) continue; // an earlier contest that does not pass is no first contest
    // that a later contest follows an earlier is shown, from naming, no qualifier (5.13.4; item 8)
    return ans('shown', 'BC-5', [], `the same matter as ${X.id}, the first contest of this signer on this receipt that passes BC-1, BC-3 and BC-4: it follows it (5.13.4), and adds nothing, whatever its ground or asks`);
  }
  // that this one is the first is an answer of absence: as shown (item 8)
  const note = (C.content.asks?.amount && R.amount && C.content.asks.amount.unit === R.amount.unit && C.content.asks.amount.value > R.amount.value)
    ? 'asks above what the receipt shows moved: shown as asked (BC-7)' : '';
  return ans('valid', note ? 'BC-7' : 'BC-5', ['as shown'], `the matter: (${R.id}, ${C.content.ground}, ${typeof C.content.asks === 'string' ? C.content.asks : 'amount'}); the first such contest, as shown`, note ? { note } : {});
}

// ---- the baker's matter (KC-1, KC-3, KC-4) ----
function bakerMatter(C, T, ctx) {
  const { acts } = ctx;
  if (!bakerContentOk(C.content)) return ans('not valid', 'KC-1', [], 'content out of form');
  // KC-1 (item 10): where the contested Terms carry `envelope` (§4.2), `work` equals it; otherwise not valid
  if (T.envelope != null && C.content.work !== T.envelope) return ans('not valid', 'KC-1', [], `not what these Terms are for: work (${C.content.work}) is not the Terms' envelope (${T.envelope})`);
  if (!Array.isArray(C.relies_on) || C.relies_on.length !== 1) return ans('not valid', 'KC-3', [], 'relies_on must name exactly one act: the signer\'s own act the claim rests on');
  const W = acts[C.relies_on[0]];
  if (!W) return ans('unchecked', 'KC-3', [], 'the act the claim rests on is not held');
  if (!['Text', 'Envelopes'].includes(W.type)) return ans('not valid', 'KC-3', [], 'the act the claim rests on is no Text or Envelopes act (stand-ins/claim-act.md)');
  if (W.signer !== C.signer) return ans('not valid', 'KC-3', [], 'the act the claim rests on is not signed by the contest\'s signer');
  const workWord = T.envelope != null ? `work is the Terms' envelope (${T.envelope})` : `work (${C.content.work}) is its signer's word: these Terms carry no envelope`;
  return ans('valid', 'KC-4', [], `in form, the claim named (${W.id}); ${workWord}; that its signer made the work, and holds rights in it, is its signer's word (5.14.1)`);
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
// The word for "does not count" is the judge's draft 2's (item 12): not valid, as shown. The decision power's cMIP is read
// from cmips_held (item 1): 5.6.4's knots need no cMIP; any other answer about the decision does.
function decision(D, ctx) {
  const { acts, env } = ctx;
  const T = acts[D.terms];
  const ending = env.dissolved?.by || [];
  if (ending.length && ending.every((e) => shownAfter(D.id, e, acts))) return ans('not valid', '5.6.4', ['as shown'], 'shown after acts enough for the agreement to be dissolved (5.5.3): it does not count through those Terms');
  if (ending.length && !ending.every((e) => shownAfter(e, D.id, acts))) return ans('not shown', '5.6.4', ['as shown'], 'nothing shows its order against the dissolution: not shown as counting through those Terms, and nothing more');
  const power = (T?.powers || []).find((e) => e.sort === D.kind);
  if (!power || !(env.cmips_held || []).includes(power.cmip)) return ans('unchecked', '§6', [], 'the decision power\'s cMIP (K3) is not held: whether the decision counts is unchecked');
  if (ending.length) return ans('unchecked', '5.6.4', ['as shown'], 'acts enough for the agreement to be dissolved are shown after it: whether it counts under its power is the judge\'s cMIP\'s (K3), not written here');
  return ans('unchecked', '5.6.4', [], 'not dissolved: whether it counts is the judge\'s cMIP\'s (K3), not written here');
}

// ---- the obligation part, a stand-in (BC-9, part 8a of the buyer's text; stand-ins/obligation-part.md);
// the baker's kind opens none (KC-9). The window runs from the anchoring of the assent the contest names in relies_on,
// both ends included (item 16). The body's cMIP is read from cmips_held (item 1); its need for a clock from the
// declaration stand-in, env.declares (item 2; stand-ins/declaration-form.md).
function obligation(C, T, ctx, KIND, matterAns, standAns) {
  const { acts, env } = ctx;
  if (KIND.name === 'baker') return ans('not shown', 'KC-9', [], 'the baker\'s kind opens no obligation (no BC-9)');
  const body = T.body?.cmip;
  const held = (env.cmips_held || []).includes(body);
  const win = T.body?.params?.contest_window;
  const declared = env.declares?.[body]?.clock_where_param;
  // 5.8.4 (§4.4, case 7): Terms that do not supply what a cMIP they name declares it needs
  if (win != null && !T.clock) {
    if (!held) return ans('unchecked', '5.8.4', [], 'the body\'s cMIP is not held: whether it declares a clock is not read ("where the verifier lacks the cMIP, this rule is unchecked for it")');
    if (declared && T.body.params[declared] != null) return ans('invalid', '5.8.4', [], 'the body\'s cMIP declares it needs a clock where contest_window is set, and these Terms state none (§4.4, case 7)');
  }
  if (!held) return ans('unchecked', '5.5.3', [], 'the body\'s cMIP is not held: whether an obligation is met is unchecked');
  if (standAns.answer === 'unchecked') return ans('unchecked', 'BC-9', [], 'its standing is unchecked');
  if (standAns.answer !== 'shown') return ans('not shown', 'BC-9', [], 'only a contest with standing is an obligation: this one has none');
  if (matterAns.answer !== 'valid') return ans('not shown', 'BC-9', [], 'not a counting contest of this kind: no obligation is read from it');
  const decided = Object.values(acts).some((X) => X.type === 'Statement' && X.kind === 'kind:test-decision' && (X.relies_on || []).includes(C.id));
  if (decided) return ans('unchecked', 'BC-9', [], 'a decision is held: the states after a decision are DubPay\'s part, not held here (stand-ins/obligation-part.md, item 4)');
  if (!T.clock) return ans('not met', 'BC-9', ['as shown'], 'no window (these Terms name no clock): not met until a decision or the contest signer\'s own release; the agreement is not dissolved: an open obligation is not met (5.5.3)');
  const a = env.anchor || {};
  const assent = C.relies_on[0];
  if (a[C.id] == null || a[assent] == null) return ans('not shown', 'BC-9', ['per clock'], 'the contest or the assent it names is not anchored to the Terms\' clock: its place in the window is not shown');
  const inside = a[C.id] >= a[assent] && a[C.id] <= a[assent] + win; // both ends included (item 16)
  if (!inside) return ans('not shown', 'BC-9', ['per clock'], `anchored outside contest_window of the assent's anchoring (${assent}, ${a[assent]} to ${a[assent] + win}, both included): no obligation is read from it`);
  return ans('not met', 'BC-9', ['as shown', 'per clock'], `undecided, inside contest_window of the assent's anchoring (${assent}, ${a[assent]} to ${a[assent] + win}, both included): an open obligation not met; the agreement is not dissolved (5.5.3)`);
}

// ---- one question ----
function answer(V, q, ctx, KIND) {
  const { acts, env } = ctx;
  const C = acts[q.act];
  if (q.question === 'readers') return readers(KIND);
  if (q.question === 'decides') return ans('not shown', KIND.never, [], 'the contest decides nothing, moves and holds nothing, and changes no answer of the grammar (5.14.1): a constant of the text, not a computation');
  if (q.question === 'decision') return decision(C, ctx);
  const b = beneath(C, ctx);
  if (b && (q.question !== 'reaches' || b.answer === 'not an Agreements act' || b.rule === '5.2.4')) return b;
  const T = acts[C.terms];
  if (q.question === 'reaches') return reaches(C, T, ctx, KIND);
  const s = standing(C, T, ctx, KIND);
  // BC-8 / KC-8 are named only where the contest is shown after the acts that dissolved (item 6; 5.13.4)
  if (q.question === 'counts') return (s.answer === 'shown' && afterDissolution(C, ctx)) ? { ...s, rule: KIND.after, ground: s.ground + '; shown after the acts that dissolved the agreement: still shown, and counts by standing (5.14.1)' } : s;
  const m = KIND.name === 'buyer' ? buyerMatter(C, T, ctx) : bakerMatter(C, T, ctx);
  if (q.question === 'matter') return m;
  if (q.question === 'obligation') return obligation(C, T, ctx, KIND, m, s);
  throw new Error(`unknown question ${q.question}`);
}

const same = (x, y) => JSON.stringify([...(x || [])].sort()) === JSON.stringify([...(y || [])].sort());
function compare(got, q) {
  return got.answer === q.answer && got.rule === q.rule && same(got.qualifiers, q.qualifiers)
    && (q.reaches ? same(got.reaches, q.reaches) : true) && (q.readers ? same(got.readers, q.readers) : true)
    && (q.note ? got.note === q.note : !got.note)
    && (q.filling ? JSON.stringify(got.filling) === JSON.stringify(q.filling) : !got.filling);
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
  return cas.expect.map((q) => { const got = answer(V, q, ctx, KIND); return { q, got, ok: compare(got, q) }; });
}

const print = (cas, r) => {
  const qual = r.got.qualifiers.length ? ` (${r.got.qualifiers.join(', ')})` : '';
  console.log(`${r.ok ? 'MATCH' : 'DIFFER'}  ${cas.id} [${r.q.question} ${r.q.act || ''}]: ${r.got.answer}${qual}, ${r.got.rule}: ${r.got.ground}${r.got.note ? ' / ' + r.got.note : ''}`);
  if (!r.ok) console.log(`        expected: ${r.q.answer} (${(r.q.qualifiers || []).join(', ')}), ${r.q.rule}`);
};

let total = 0; let matched = 0; const allWords = new Set(); const lines = []; const files = {};
for (const f of FILES) {
  const V = JSON.parse(readFileSync(f, 'utf8'));
  files[V.kind + (V.part ? ':' + V.part : '')] = V;
  let n = 0; let m = 0; let nq = 0; let mq = 0; const words = new Set(); const rules = new Set();
  console.log(`\n# ${V.title} (${f})`);
  for (const cas of V.cases) {
    const res = run(V, cas);
    n += 1; if (res.every((r) => r.ok)) m += 1; nq += res.length; mq += res.filter((r) => r.ok).length;
    for (const r of res) { words.add(r.got.answer); rules.add(r.got.rule); print(cas, r); }
  }
  total += n; matched += m; words.forEach((w) => allWords.add(w));
  lines.push(`${V.text}${V.part ? ' (' + V.part + ')' : ''}: ${n} cases, ${m} match (${nq} questions, ${mq} match); words given: ${[...words].sort().join(', ')}; rules named: ${[...rules].sort().join(', ')}`);
}

// ---- the stranger's read's four probes (its section 3), as cases of the checker's own, built from the buyer's
// first case (b-filling-counts); each expectation is what draft 3's text says ----
let probesRun = 0; let probesMatch = 0;
const B = files['kind:test-buyers-contest'];
if (B) {
  console.log('\n# The read\'s four probes, as the checker\'s own cases');
  const base = B.cases.find((c) => c.id === 'b-filling-counts');
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const probes = [];
  { // A: a malformed first contest, then a well-formed second on the same receipt (BC-5, item 4)
    const c = clone(base); c.id = 'probe A';
    const C1 = c.acts.find((a) => a.id === 'C1'); delete C1.content.ground;
    c.acts.push({ ...clone(C1), id: 'C1b', previous: 'C1', content: { ground: 'not_delivered', asks: 'refund' } });
    c.expect = [{ question: 'matter', act: 'C1', answer: 'not valid', rule: 'BC-1', qualifiers: [] }, { question: 'matter', act: 'C1b', answer: 'valid', rule: 'BC-5', qualifiers: ['as shown'] }];
    probes.push(c);
  }
  { // B: a contest not shown after the acts that dissolved: BC-2, never BC-8 (item 6)
    const c = clone(base); c.id = 'probe B';
    c.acts.push({ id: 'W2', type: 'Text', signer: 'lena.test' }, { id: 'T2', type: 'Terms', signer: 'lena.test', previous: null, parties: [{ signer: 'lena.test' }, { signer: 'tom.test' }], authors: [0], body: { text: 'W2', cmip: 'fp:k1-words-test', params: {} }, closing_pointer: ['T1'] }, { id: 'A9', type: 'Statement', signer: 'tom.test', terms: 'T2', kind: 'assent', previous: null });
    c.env = { dissolved: { by: ['T2', 'A9'] } };
    c.expect = [{ question: 'counts', act: 'C1', answer: 'shown', rule: 'BC-2', qualifiers: [], filling: { proof: ['A1'], terms: 'T1' } }];
    probes.push(c);
  }
  { // C: an invoice signed by another, its `payee` and `for` both an identifier: invalid by rule 7 (item 19)
    const c = clone(base); c.id = 'probe C';
    const I1 = c.acts.find((a) => a.id === 'I1'); I1.signer = 'mallory.test'; I1.for = 'lena.test';
    c.expect = [{ question: 'matter', act: 'C1', answer: 'not valid', rule: 'BC-4', qualifiers: [] }];
    probes.push(c);
  }
  { // D: the contested Terms not held (5.2.4, item 13)
    const c = clone(base); c.id = 'probe D';
    c.acts = c.acts.filter((a) => a.id !== 'T1');
    c.expect = [{ question: 'counts', act: 'C1', answer: 'unchecked', rule: '5.2.4', qualifiers: [] }, { question: 'matter', act: 'C1', answer: 'unchecked', rule: '5.2.4', qualifiers: [] }];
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

console.log('\n# Summary (a count of cases, not a check of the core)');
for (const l of lines) console.log(l);
console.log(`ALL: ${total} cases, ${matched} match; answer words given: ${[...allWords].sort().join(', ')}; probes: ${probesRun}, match: ${probesMatch}; planted wrong expectations: ${planted}, caught: ${caught}`);
process.exit(matched === total && probesMatch === probesRun && caught === planted ? 0 : 1);
