// party-agreement-payouts, draft 2: the checker of its vectors.
// NOT A VERIFIER OF THE CORE. It checks that the cMIP's text (draft 2) and its
// vectors agree: it reads vectors-draft-2.json, applies the rules PA-R1 to PA-R4,
// PA-R6, PA-R7, PA-R9, PA-R12 to PA-R20 as code, and prints each case's answer and
// whether it matches. Everything the grammar of Agreements draft 26, Money draft 15
// or another cMIP answers (completion, a dissolution and an act's place against it,
// K3 under a power, the where, a rail Module's answer, forks, fillings) is GIVEN in
// each case, never computed here; nothing given is defaulted to a yes.
// Mutants: every rule has readings another session could take, each the rule removed
// or changed; every case runs once as the text says and once under each mutant. A
// case matches only where its answer is the expected one AND the rule it names
// (rules[0]) is among those whose mutants change its answer. A crash under a mutant
// fails the run. Built on Agreements draft 26 (bbcdb0a0) and Money draft 15, third
// pass (31cdcbf0): drafts, not a frozen core. "Agreements is not to be used bare."
// DubPay, wave 6, session C. Node, no dependency. Licence: MIT or Apache 2.0.
// Run from the repository root:
//   node tools/dubpay/wave-4/party-agreement-payouts/check-draft-2.mjs [vectors.json]
import { readFileSync } from 'node:fs';

const NAME = 'party-agreement-payouts';
const CMIP = NAME + ', draft 2';
const VECTORS = 'reports/dubpay/wave-4/D/party-agreement-payouts/vectors-draft-2.json';
const path = process.argv[2] || VECTORS;
const doc = JSON.parse(readFileSync(path, 'utf8'));

const RULES = ['PA-R1', 'PA-R2', 'PA-R3', 'PA-R4', 'PA-R6', 'PA-R7', 'PA-R9', 'PA-R12', 'PA-R13', 'PA-R14', 'PA-R15', 'PA-R16', 'PA-R17', 'PA-R18', 'PA-R19', 'PA-R20'];
// Each mutant: a reading another session could take of that rule, or the rule removed.
const MUTANTS = {
  'PA-R1': ['R1 no form check', 'R1 a parameter not given is read as if absent (after_party_end, at_deal_end)'],
  'PA-R2': ['R2 no power needed: an act for B counts without K3 (draft 1)', 'R2 a member named as payee is paid (draft 1)', 'R2 K3 not valid read as valid', 'R2 B\'s Terms not needed', 'R2 the where not asked', 'R2 the payee is a member of B (draft 1 paid the one B\'s words named)'],
  'PA-R3': ['R3 completion not asked', 'R3 performed Statement not needed', 'R3 the K7 kind not needed'],
  'PA-R4': ['R4 accept_party_conditions ignored'],
  'PA-R6': ['R6 with a holder, pay B directly', 'R6 a hold kept by the payer ignored', 'R6 pay only against an invoice of B'],
  'PA-R7': ['R7 one signature enough', 'R7 two complete releases: the first shown wins', 'R7 relied on, set aside not qualified', 'R7 a forked tip counts', 'R7 any direction word accepted', 'R7 one receipt named by two releases accepted', 'R7 the release kind not needed', 'R7 a release toward the payee with no hold is valid', 'R7 the power not read: every signer of B must sign the release'],
  'PA-R9': ['R9 a closing pointer continues the party: the new band is paid'],
  'PA-R12': ['R12 pending read as valid', 'R12 a receipt short of the invoice is a payment', 'R12 an invoice serving other Terms accepted', 'R12 a rail answer not held read as valid (a default)', 'R12 a receipt to any pointer accepted', 'R12 a receipt is a payment only once B\'s end closes the invoice', 'R12 a payment into the hold is no payment under this cMIP'],
  'PA-R13': ['R13 a filling\'s payment accepted as the due\'s'],
  'PA-R14': ['R14 lacking this cMIP ignored'],
  'PA-R15': ['R15 a due not fallen due is an obligation', 'R15 a payment into the hold meets the due'],
  'PA-R16': ['R16 payment never meets: only a release does', 'R16 settled without an invoice end', 'R16 B\'s release toward the payer needs every release_by', 'R16 one signer of B is enough for the fallback', 'R16 one signing may name different dues', 'R16 with a hold, B\'s release meets without the return shown'],
  'PA-R17': ['R17 silence meets: an unpaid due lapses', 'R17 released toward the payee is met', 'R17 paid in part is met'],
  'PA-R18': ['R18 unchecked read as not met', 'R18 unchecked read as met', 'R18 unchecked stands before not met for the whole', 'R18 B\'s dissolution unchecked ignored'],
  'PA-R19': ['R19 B\'s dissolution ignored: acts for B after it count'],
  'PA-R20': ['R20 V\'s dissolution ignored: acts after it are read'],
};
let M = null;
const mut = n => M === n;

const ans = (answer, rule, extra = {}) => ({ answer, checked_under: CMIP, rule, ...extra });
const sameSort = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const kindName = k => (k && typeof k === 'object') ? k.cmip : k;
const INVOICE = ['spec-money', 'invoice'], END = ['spec-money', 'invoice_end'], POINTER = ['spec-money', 'payee_pointer'];
const used = new Set();

function run(c) {
  const acts = c.acts || [];
  if (JSON.stringify(acts).includes('"under"')) throw new Error(c.id + ': an act carries `under`, a field no longer given');
  const g = c.given || {};
  const byId = Object.fromEntries(acts.map(a => [a.id, a]));
  const V = byId[c.ask.terms];
  const held = (list, x) => (list || []).includes(x);
  const forked = id => held(g.forked_tips, id);
  const setAside = id => held(g.rests_on_set_aside, id);

  // PA-R14: the verifier lacks this cMIP.
  if (g.cmip_held === false && !mut('R14 lacking this cMIP ignored')) return ans('unchecked', 'PA-R14', { reason: 'the verifier lacks this cMIP' });

  // PA-R1: parameters out of form.
  const p = V && V.body && V.body.cmip === NAME ? V.body.params : null;
  const ALLOWED = ['payment_cmip', 'receiver', 'payer', 'dues', 'accept_party_conditions', 'hold', 'release_kind'];
  const form = () => {
    if (!p || typeof p !== 'object') return 'no parameters of this cMIP in the body socket';
    if (!mut('R1 a parameter not given is read as if absent (after_party_end, at_deal_end)')) for (const k of Object.keys(p)) if (!ALLOWED.includes(k)) return 'a parameter draft 2 does not give: ' + k;
    if (!p.receiver || typeof p.receiver.agreement !== 'string') return 'no receiver naming an agreement';
    if (!V.parties.some(x => x.agreement === p.receiver.agreement)) return 'the receiver is not one of these Terms’ parties';
    if (!Number.isInteger(p.payer) || !V.parties[p.payer] || !V.parties[p.payer].signer) return 'no payer named as a signer';
    if (!Array.isArray(p.dues) || p.dues.length === 0) return 'no dues';
    for (const d of p.dues) if (!d.id || !d.amount || typeof d.amount.unit !== 'string' || !Number.isInteger(d.amount.value)) return 'a due out of Money’s amount form';
    if (V.amount) {
      if (p.dues.some(d => d.amount.unit !== V.amount.unit)) return 'a due in another unit than the price';
      if (p.dues.reduce((s, d) => s + d.amount.value, 0) !== V.amount.value) return 'the dues do not sum to the price (5.9.2: held once)';
    }
    if (p.hold) {
      if (!Array.isArray(p.hold.release_by) || p.hold.release_by.length === 0) return 'release_by empty';
      if (p.hold.holder !== null && !(V.parties[p.hold.holder] && V.parties[p.hold.holder].signer)) return 'a holder not named as a signer';
    }
    if (p.release_kind != null && typeof p.release_kind !== 'string') return 'release_kind is no fingerprint';
    return null;
  };
  const bad = mut('R1 no form check') ? (p ? null : 'no parameters') : form();
  if (bad) return ans('not valid', 'PA-R1', { reason: bad });
  const B = p.receiver.agreement;
  const Bt = byId[B];
  const payerId = V.parties[p.payer].signer;
  const holder = p.hold && p.hold.holder !== null ? V.parties[p.hold.holder].signer : null;
  const due = id => p.dues.find(d => d.id === id);

  // The verifier's 5.5.3 answer on an agreement, given (for B: stand-ins/dissolved-answer-for-k1.md).
  const dissolvedOf = root => { if (root === B) used.add('dissolved-answer-for-k1'); return (g.dissolved || {})[root] || 'not dissolved'; };
  // An act's place against root's dissolution (5.6.4, 5.13.3): before, after, or not shown.
  const place = (id, root) => {
    if (mut('R19 B\'s dissolution ignored: acts for B after it count') && root === B) return 'before';
    if (mut('R20 V\'s dissolution ignored: acts after it are read') && root === V.id) return 'before';
    if (dissolvedOf(root) !== 'dissolved') return 'before';
    if (held((g.after_dissolution || {})[id], root)) return 'after';
    if (held((g.before_dissolution || {})[id], root)) return 'before';
    return 'not shown';
  };
  const powerFor = (T, sort) => (T.powers || []).find(pw => sameSort(pw.sort, sort));
  const atWhere = (id, T) => {
    if (!T.keeper || mut('R2 the where not asked')) return 'valid';
    return (g.at_where || {})[id] || 'unchecked';
  };

  // Whether an act made for `root` is signed by it (5.1.2) and counts in its name (5.6.1(b)).
  // `sort`: the power's sort; `match`: for the fallback, which acts are one signing.
  function signedBy(act, root, sort, match) {
    const T = byId[root];
    if (Array.isArray(sort)) used.add('power-for-money-acts-draft-2');
    if (!T) { if (mut('R2 B\'s Terms not needed')) return { a: 'valid' }; return { a: 'unchecked', r: 'the Terms of ' + root + ' are not held (5.1.2, one level)' }; }
    const pl = place(act.id, root);
    if (pl === 'after') return { a: 'not valid', rule: 'PA-R19', r: 'made for ' + root + ' after its dissolution stands: counts for nothing (5.1.2, 5.6.4)' };
    if (pl === 'not shown') return { a: 'not shown', rule: 'PA-R19', r: 'its order against ' + root + '’s dissolution is not shown (5.6.4)' };
    if (dissolvedOf(root) === 'unchecked' && !mut('R18 B\'s dissolution unchecked ignored')) return { a: 'unchecked', rule: 'PA-R18', r: 'whether ' + root + ' is dissolved is unchecked' };
    if (forked(act.id)) return { a: 'not shown', r: 'a tip of a forked line counts for nothing while the fork stands (5.7.2, 5.12.3)' };
    const pw = (mut('R7 the power not read: every signer of B must sign the release') && !Array.isArray(sort)) ? null : powerFor(T, sort);
    if (mut('R2 no power needed: an act for B counts without K3 (draft 1)')) return { a: 'valid', grounds: [act.id] };
    if (pw) {
      if (!held(g.k3_held, pw.cmip)) return { a: 'unchecked', r: 'the verifier lacks the K3 cMIP of the power (' + pw.cmip + ')' };
      const k = (g.k3 || {})[act.id];
      if (k === undefined) return { a: 'unchecked', r: 'the K3 answer on this act is not held: never a yes' };
      if (k !== 'valid' && !mut('R2 K3 not valid read as valid')) return { a: 'not valid', r: 'the power’s cMIP answers not valid (K3)' };
      return { a: 'valid', grounds: [act.id] };
    }
    if (Array.isArray(sort)) return { a: 'unchecked', r: 'the Terms give no power for an act of this type; 5.1.2’s fallback for another layer’s act is listed, not written (F24)' };
    // 5.1.2's fallback: every signer, one act each, the same act but for the signer.
    used.add('5.1.2 fallback, one signing (the grammar, no stand-in)');
    const signers = T.parties.filter(x => x.signer).map(x => x.signer);
    const same = s => s.act === 'Statement' && s.for === root && s.terms === act.terms && kindName(s.kind) === kindName(act.kind) && (mut('R16 one signing may name different dues') || match(s)) && !forked(s.id) && place(s.id, root) === 'before';
    const matching = acts.filter(same);
    const have = new Set(matching.map(s => s.signer));
    if (signers.every(s => have.has(s))) return { a: 'valid', grounds: matching.map(s => s.id) };
    if (mut('R16 one signer of B is enough for the fallback') && have.size) return { a: 'valid', grounds: matching.map(s => s.id) };
    return { a: 'not shown', r: 'not every signer of ' + root + ' has signed the same act (5.1.2): not shown as its' };
  }
  const contentMatch = s0 => s => JSON.stringify(s.content) === JSON.stringify(s0.content);
  // Whether Statement s counts in the name of V's party at position pos (5.6.1).
  function countsFor(s, pos) {
    const party = V.parties[pos];
    if (forked(s.id) && !mut('R7 a forked tip counts')) return { a: 'not shown', r: 'a tip of a forked line' };
    if (party.signer) return (!s.for && s.signer === party.signer) ? { a: 'valid' } : { a: 'no' };
    if (party.agreement) {
      if (s.for !== party.agreement) return { a: 'no' };
      return signedBy(s, party.agreement, kindName(s.kind), contentMatch(s));
    }
    return { a: 'no' };
  }
  const within = kind => acts.filter(s => s.act === 'Statement' && s.terms === V.id && kindName(s.kind) === kind);
  const kindHeld = k => held(g.kinds_held, k);
  const inV = id => place(id, V.id); // an act of V against V's dissolution (PA-R20)

  // PA-R2: who is paid: B itself, at its pointer, under B's power for Money's invoice.
  function payee() {
    if (!Bt) { if (mut('R2 B\'s Terms not needed')) return ans('valid', 'PA-R2', { to: B }); return ans('unchecked', 'PA-R2', { reason: 'B’s Terms are not held (5.1.2, one level)' }); }
    used.add('power-for-money-acts-draft-2');
    const pw = powerFor(Bt, INVOICE);
    if (mut('R2 no power needed: an act for B counts without K3 (draft 1)')) return ans('valid', 'PA-R2', { to: B });
    if (!pw) return ans('unchecked', 'PA-R2', { reason: 'B’s Terms give no power whose sort names Money’s invoice; the fallback for another layer’s act is listed, not written (F24)' });
    if (!held(g.k3_held, pw.cmip)) return ans('unchecked', 'PA-R2', { reason: 'the verifier lacks the K3 cMIP of B’s power (' + pw.cmip + ')' });
    if (mut('R2 the payee is a member of B (draft 1 paid the one B\'s words named)')) return ans('valid', 'PA-R2', { to: Bt.parties.find(x => x.signer).signer });
    return ans('valid', 'PA-R2', { to: B });
  }

  // PA-R3: whether a due has fallen due.
  function isDue(d) {
    const comp = (g.complete || {})[V.id] || 'valid';
    if (!mut('R3 completion not asked')) {
      if (comp === 'unchecked') return ans('unchecked', 'PA-R3', { reason: 'the completion is unchecked' });
      if (comp !== 'valid') return ans('not shown', 'PA-R3', { qualifier: 'as shown', reason: 'the deal is not shown complete' });
    }
    if (d.when === 'on_complete' || mut('R3 performed Statement not needed')) return null;
    if (!kindHeld(d.when.kind) && !mut('R3 the K7 kind not needed')) return ans('unchecked', 'PA-R3', { reason: 'the verifier lacks the K7 kind that makes it due' });
    const ss = within(d.when.kind).filter(s => s.content && s.content.due === d.id && inV(s.id) === 'before');
    const ok = d.when.by.every(pos => ss.some(s => countsFor(s, pos).a === 'valid'));
    if (!ok) return ans('not shown', 'PA-R3', { qualifier: 'as shown', reason: 'the act that makes it due is not held in every name' });
    return null;
  }

  // PA-R4: the payer's guard.
  function guard() {
    if (mut('R4 accept_party_conditions ignored')) return null;
    const accepted = p.accept_party_conditions || [];
    const cond = Bt && Bt.condition ? Bt.condition.cmip : 'default';
    if (accepted.length && !accepted.includes(cond)) return ans('not valid', 'PA-R4', { reason: 'B’s ending condition (' + cond + ') is not one the payer accepts' });
    return null;
  }

  // PA-R7 (with item 6): whether a held sum is released, and toward whom.
  function released(d) {
    const k = p.release_kind;
    if (!k) return ans('not valid', 'PA-R7', { reason: 'the plan names no release kind' });
    if (!kindHeld(k) && !mut('R7 the release kind not needed')) return ans('unchecked', 'PA-R7', { reason: 'the verifier lacks the release kind’s cMIP' });
    used.add('release-kind');
    const everyRelease = within(k);
    // Item 6: one receipt is named by one release only.
    if (!mut('R7 one receipt named by two releases accepted')) {
      const seen = {};
      for (const s of everyRelease) if (s.settlement) { if (seen[s.settlement] && (s.content.due === d.id || seen[s.settlement].content.due === d.id)) return ans('not valid', 'PA-R7', { reason: 'one receipt (' + s.settlement + ') is named by two releases' }); seen[s.settlement] = s; }
    }
    const all = everyRelease.filter(s => s.content && s.content.due === d.id);
    if (!mut('R7 any direction word accepted')) for (const s of all) if (!['payee', 'payer'].includes(s.content.direction)) return ans('not valid', 'PA-R7', { reason: 'content out of form: direction ' + JSON.stringify(s.content.direction) });
    for (const s of all) { const pl = inV(s.id); if (pl === 'after') return ans('not valid', 'PA-R20', { qualifier: 'as shown', reason: 'made within the deal after its dissolution stands: counts for nothing (5.5.3, 5.6.4)' }); }
    if (!p.hold && !mut('R7 a release toward the payee with no hold is valid')) {
      if (all.some(s => s.content.direction === 'payee')) return ans('not valid', 'PA-R7', { reason: 'nothing is held under these parameters: a release toward the payee releases nothing' });
      return ans('not valid', 'PA-R7', { reason: 'nothing is held; B’s release toward the payer is read by PA-R16(b), not here' });
    }
    const posB = V.parties.findIndex(x => x.agreement === B);
    const complete = []; let unchecked = null, r19 = null;
    for (const direction of ['payee', 'payer']) {
      const grp = all.filter(s => s.content.direction === direction && (!forked(s.id) || mut('R7 a forked tip counts')));
      if (!grp.length) continue;
      const need = direction === 'payer' ? [posB] : (p.hold ? p.hold.release_by : V.parties.map((x, i) => (x.signer || x.agreement) ? i : -1).filter(i => i >= 0)); // B alone releases toward the payer (PA-R16(b))
      const res = need.map(pos => grp.map(s => countsFor(s, pos)).find(x => x.a !== 'no') || { a: 'no' });
      for (const x of res) { if (x.rule === 'PA-R19' && x.a === 'not valid') r19 = x; if (x.a === 'unchecked') unchecked = x; }
      const ok = res.every(x => x.a === 'valid') || (mut('R7 one signature enough') && res.some(x => x.a === 'valid'));
      if (ok) complete.push({ direction, grp });
    }
    if (r19 && !complete.length) return ans('not valid', 'PA-R19', { qualifier: 'as shown', reason: r19.r });
    if (complete.length > 1 && !mut('R7 two complete releases: the first shown wins')) return ans('fork', 'PA-R7', { reason: 'two releases, each signed in every name it needs, toward different sides, no order shown (§3.3, "any other such pair")' });
    if (complete.length) {
      const { direction, grp } = complete[0];
      const q = grp.some(s => setAside(s.id)) && !mut('R7 relied on, set aside not qualified') ? 'relied on, set aside' : 'as shown';
      return ans('valid', 'PA-R7', { qualifier: q, to: direction === 'payer' ? payerId : B, released_to: direction });
    }
    if (unchecked) return ans('unchecked', 'PA-R7', { reason: unchecked.r });
    return ans('not shown', 'PA-R7', { qualifier: 'as shown', reason: 'a signature the release needs is not held' });
  }

  // PA-R6 (with R19, R20): to whom the payer pays a due now.
  function pay(d) {
    const vd = dissolvedOf(V.id);
    if (vd === 'dissolved' && !mut('R20 V\'s dissolution ignored: acts after it are read')) return ans('not valid', 'PA-R20', { qualifier: 'as shown', reason: 'the deal’s dissolution stands: nothing new is paid under it (5.5.3)' });
    if (vd === 'unchecked') return ans('unchecked', 'PA-R20', { reason: 'whether the deal is dissolved is unchecked' });
    const nd = isDue(d); if (nd) return nd;
    const bd = dissolvedOf(B);
    if (bd === 'dissolved' && !mut('R19 B\'s dissolution ignored: acts for B after it count')) return ans('not valid', 'PA-R19', { qualifier: 'as shown', reason: 'the receiver agreement is dissolved: no invoice made for it counts, and this due can no longer be met' });
    if (bd === 'unchecked' && !mut('R18 B\'s dissolution unchecked ignored')) return ans('unchecked', 'PA-R18', { reason: 'whether the receiver agreement is dissolved is unchecked' });
    if (holder && !mut('R6 with a holder, pay B directly')) return ans('valid', 'PA-R6', { qualifier: 'as shown', to: holder, into: 'hold' });
    if (p.hold && p.hold.holder === null && !mut('R6 a hold kept by the payer ignored')) {
      const r = released(d);
      if (!(r.answer === 'valid' && r.released_to === 'payee')) return ans('not valid', 'PA-R6', { reason: 'held by the payer until a release toward the payee is valid' });
    }
    const pe = payee(); if (pe.answer !== 'valid') return pe;
    const gd = guard(); if (gd) return gd;
    if (mut('R6 pay only against an invoice of B') && !acts.some(a => a.act === 'Invoice' && a.payee === B && a.serves === V.id)) return ans('not shown', 'PA-R6', { qualifier: 'as shown', reason: 'no invoice of B is held' });
    return ans('valid', 'PA-R6', { qualifier: 'as shown', to: B });
  }

  // PA-R2, R9, R12, R20: whether an invoice is B's invoice for the due.
  function invoiceFor(inv, d, allowPart = false) {
    if (inv.payee !== B) {
      const successor = acts.find(t => t.act === 'Terms' && (t.closing_pointer || []).includes(B) && t.id === inv.payee && inv.for === t.id);
      if (successor && !mut('R9 a closing pointer continues the party: the new band is paid')) return ans('not valid', 'PA-R9', { reason: 'made for an agreement whose closing pointer names B: a closing pointer is no continuation (5.5.1)' });
      if (!successor && !mut('R2 a member named as payee is paid (draft 1)')) return ans('not valid', 'PA-R2', { reason: 'its payee is not B: no act is made for a person, and no member is paid as B' });
      if (!successor) return ans('valid', 'PA-R2', { qualifier: 'as shown', to: inv.payee });
    }
    if (inv.for !== inv.payee) return ans('not valid', 'PA-R2', { reason: 'an invoice for an agreement carries `for`, its root (Money rule 4)' });
    if (inv.serves !== V.id && !mut('R12 an invoice serving other Terms accepted')) return ans('not valid', 'PA-R12', { reason: 'it serves other Terms than the deal’s (Money rule 13)' });
    const part = inv.amount.unit === d.amount.unit && inv.amount.value < d.amount.value;
    if ((inv.amount.unit !== d.amount.unit || inv.amount.value !== d.amount.value) && !(allowPart && part)) return ans('not valid', 'PA-R12', { reason: 'not the due’s amount (' + inv.amount.value + ' for ' + d.amount.value + ')', amount: inv.amount.value });
    const pl = inV(inv.id);
    if (pl === 'after') return ans('not valid', 'PA-R20', { qualifier: 'as shown', reason: 'shown after the acts at which the deal’s dissolution stands: not read (5.5.3)' });
    if (pl === 'not shown') return ans('not shown', 'PA-R20', { qualifier: 'as shown', reason: 'its order against the deal’s dissolution is not shown (5.6.4)' });
    const sb = signedBy(inv, inv.payee, INVOICE);
    if (sb.a !== 'valid') return ans(sb.a, sb.rule || 'PA-R2', { ...(sb.a !== 'unchecked' ? { qualifier: 'as shown' } : {}), reason: sb.r });
    const T = byId[inv.payee];
    const w = atWhere(inv.id, T);
    if (w === 'not valid') return ans('not valid', 'PA-R2', { reason: 'not at the where B’s Terms state: counts in no agreement’s name (5.8.2)' });
    if (w === 'unchecked') return ans('unchecked', 'PA-R2', { reason: 'whether it is at B’s where is unchecked (5.8.3)' });
    if (mut('R2 the payee is a member of B (draft 1 paid the one B\'s words named)')) return ans('valid', 'PA-R2', { qualifier: 'as shown', to: T.parties.find(x => x.signer).signer });
    return ans('valid', 'PA-R2', { qualifier: 'as shown', to: inv.payee, ...(part ? { part: inv.amount.value } : {}) });
  }
  const railOf = m => { const r = (g.rail || {})[m.id]; if (!r && mut('R12 a rail answer not held read as valid (a default)')) return { answer: 'valid', moved: m.amount.value }; return r; };
  // A receipt's own check (Money rules 9, 11, 15), as this cMIP reads it: valid | unchecked | not valid.
  function receiptOk(m, inv) {
    if (m.answers !== inv.id) return ans('not valid', 'PA-R12', { reason: 'it does not answer that invoice (rule 13)' });
    const r = railOf(m);
    if (!r) return ans('unchecked', 'PA-R12', { reason: 'the rail Module’s answer on the receipt is not held (rule 9): never a yes' });
    if (['pending', 'unknown'].includes(r.answer) && !mut('R12 pending read as valid')) return ans('unchecked', 'PA-R12', { reason: 'the rail Module answers ' + r.answer + ' (rule 9)' });
    if (r.answer === 'invalid') return ans('not valid', 'PA-R12', { reason: 'the rail Module answers invalid (rule 9)' });
    if ((m.amount.unit !== inv.amount.unit || r.moved < inv.amount.value) && !mut('R12 a receipt short of the invoice is a payment')) return ans('not valid', 'PA-R12', { reason: 'it moved ' + r.moved + ' against an invoice of ' + inv.amount.value + ': it settles nothing (rule 15)' });
    return null;
  }
  // PA-R12 (with R2, R9, R13, R20): whether a Money act is an invoice for, or a payment of, the due.
  function payout(id, d) {
    const m = byId[id];
    if (!m) return ans('unchecked', 'PA-R12', { reason: 'the act is not held' });
    if (m.act === 'Invoice') return invoiceFor(m, d);
    if (m.act !== 'Receipt') return ans('not valid', 'PA-R12', { reason: 'neither an invoice nor a receipt' });
    const inv = byId[m.answers];
    if (!inv) return ans('unchecked', 'PA-R12', { reason: 'the invoice it answers is not held' });
    if (inv.to && (g.fillings || []).some(f => f.signer === inv.to) && !mut('R13 a filling\'s payment accepted as the due\'s')) return ans('not valid', 'PA-R13', { reason: 'it answers an invoice addressed to an unknown party, under the Terms its proof names: no payment of a due, and no answer here reaches the filling (5.10.6)', fillings_not_reached: true });
    if (inv.serves !== V.id && !mut('R12 an invoice serving other Terms accepted')) return ans('not valid', 'PA-R12', { reason: 'the invoice it answers serves other Terms than the deal’s (rule 13)' });
    const ro = receiptOk(m, inv); if (ro) return ro;
    const ptr = byId[m.paid && m.paid.pointer];
    if (!ptr) return ans('unchecked', 'PA-R12', { reason: 'the pointer paid is not held' });
    if (holder && inv.payee === holder) {
      if (mut('R12 a payment into the hold is no payment under this cMIP')) return ans('not valid', 'PA-R12', { reason: 'paid to the holder, not to B' });
      if (ptr.payee !== holder && !mut('R12 a receipt to any pointer accepted')) return ans('not valid', 'PA-R12', { reason: 'not to the holder’s pointer (rule 5)' });
      if (inv.amount.value !== d.amount.value || inv.amount.unit !== d.amount.unit) return ans('not valid', 'PA-R12', { reason: 'not the due’s amount' });
      return ans('valid', 'PA-R12', { qualifier: 'as shown', into: 'hold' });
    }
    const fi = invoiceFor(inv, d); if (fi.answer !== 'valid') return fi;
    if ((ptr.payee !== fi.to || ptr.for !== fi.to) && !mut('R12 a receipt to any pointer accepted')) return ans('not valid', 'PA-R12', { reason: 'not to B’s own pointer, made for B (rule 5; the split’s S3)' });
    if (ptr.payee === fi.to && ptr.for === fi.to) { const sp = signedBy(ptr, fi.to, POINTER); if (sp.a !== 'valid') return ans(sp.a === 'valid' ? 'valid' : sp.a, sp.rule || 'PA-R2', { reason: 'B’s pointer: ' + sp.r }); }
    if (mut('R12 a receipt is a payment only once B\'s end closes the invoice') && !acts.some(e => e.act === 'Invoice end' && e.closes === inv.id)) return ans('not shown', 'PA-R12', { qualifier: 'as shown', reason: 'no invoice end of B closes the invoice' });
    return ans('valid', 'PA-R12', { qualifier: 'as shown', to: fi.to });
  }

  // PA-R15 to PA-R19: the obligations part, for one due.
  function obligation(d) {
    const nd = isDue(d);
    if (nd && nd.answer === 'unchecked') return ans('unchecked', 'PA-R18', { reason: 'whether the due has fallen due is unchecked: ' + nd.reason });
    if (nd && !mut('R15 a due not fallen due is an obligation')) return ans('not shown', 'PA-R15', { qualifier: 'as shown', reason: 'the due has not fallen due: no obligation yet (' + nd.reason + ')' });
    let unchecked = null, releaseNote = null, partPaid = 0, reason = 'fallen due and unpaid';
    // (a) payment: B's invoice for the due settled (Money rule 15), the ground the receipt.
    for (const inv of acts.filter(a => a.act === 'Invoice' && a.payee === B && a.serves === V.id)) {
      const fi = invoiceFor(inv, d, true);
      if (fi.answer === 'unchecked') { unchecked = fi; continue; }
      if (fi.answer !== 'valid') continue; // not an invoice for the due, nor for a part of it
      const part = fi.part !== undefined;
      let settledBy = null;
      for (const e of acts.filter(e => e.act === 'Invoice end' && e.closes === inv.id)) {
        if (inV(e.id) === 'after') continue;
        if (e.signer !== inv.signer) {
          if (e.for !== B) continue;
          const se = signedBy(e, B, END); if (se.a === 'unchecked') { unchecked = ans('unchecked', 'PA-R18', { reason: 'the invoice end: ' + se.r }); continue; } if (se.a !== 'valid') continue;
        } else if (e.for === B && dissolvedOf(B) === 'dissolved' && place(e.id, B) !== 'before') continue;
        const rc = byId[e['settled by']];
        if (!rc) { if (e['settled by']) unchecked = ans('unchecked', 'PA-R18', { reason: 'the receipt the invoice end names is not held' }); continue; }
        const ro = receiptOk(rc, inv);
        if (ro && ro.answer === 'unchecked') { unchecked = ro; continue; }
        if (ro) { reason = 'the receipt its end names does not settle it (' + ro.reason + ')'; continue; }
        const ptr = byId[rc.paid && rc.paid.pointer];
        if (!ptr || ptr.payee !== B || ptr.for !== B) { reason = 'the receipt is not to B’s own pointer (rule 5)'; continue; }
        settledBy = rc; break;
      }
      if (!settledBy && mut('R16 settled without an invoice end')) { const rc = acts.find(r => r.act === 'Receipt' && r.answers === inv.id && !receiptOk(r, inv)); if (rc) settledBy = rc; }
      if (!settledBy) { if (acts.some(r => r.act === 'Receipt' && r.answers === inv.id)) reason = 'a receipt answers B’s invoice but no invoice end of B names it: not settled (rule 15)'; continue; }
      if (part) { partPaid += inv.amount.value; continue; }
      if (mut('R16 payment never meets: only a release does')) { reason = 'paid, which does not meet'; continue; }
      return ans('met', 'PA-R16', { qualifier: 'as shown', ground: settledBy.id, reason: 'B’s invoice for the due is settled (rule 15)' });
    }
    // (b) B's release toward the payer.
    let r19 = null;
    if (p.release_kind && kindHeld(p.release_kind)) {
      used.add('release-kind');
      for (const s of within(p.release_kind).filter(s => s.content && s.content.due === d.id && s.content.direction === 'payer' && s.for === B)) {
        if (inV(s.id) !== 'before') continue;
        if (forked(s.id)) continue;
        let sb = signedBy(s, B, kindName(s.kind), contentMatch(s));
        if (sb.a === 'valid' && mut('R16 B\'s release toward the payer needs every release_by') && p.hold) { const posB = V.parties.findIndex(x => x.agreement === B); const ok = p.hold.release_by.every(pos => pos === posB || within(p.release_kind).some(t => t.content && t.content.due === d.id && t.content.direction === 'payer' && countsFor(t, pos).a === 'valid')); if (!ok) sb = { a: 'not shown', r: 'not every release_by signed' }; }
        else if (sb.a === 'valid' && mut('R16 B\'s release toward the payer needs every release_by') && !p.hold) sb = { a: 'not shown', r: 'the payer did not sign the release' };
        if (sb.a === 'unchecked') { unchecked = ans('unchecked', sb.rule || 'PA-R18', { reason: 'B’s release: ' + sb.r }); continue; }
        if (sb.a === 'not valid' && sb.rule === 'PA-R19') { r19 = sb; continue; }
        if (sb.a !== 'valid') { releaseNote = 'not shown as B\'s'; reason = 'a release toward the payer is held but ' + sb.r; continue; }
        if (p.hold && !mut('R16 with a hold, B\'s release meets without the return shown')) {
          const rc = byId[s.settlement];
          if (!rc) { reason = 'B released the due toward the payer, but no receipt returning the held sum is named: held and not returned'; continue; }
          const r = railOf(rc);
          if (!r) { unchecked = ans('unchecked', 'PA-R18', { reason: 'the rail Module’s answer on the returning receipt is not held' }); continue; }
          if (['pending', 'unknown'].includes(r.answer)) { unchecked = ans('unchecked', 'PA-R18', { reason: 'the returning receipt is ' + r.answer }); continue; }
          const ptr = byId[rc.paid && rc.paid.pointer];
          if (r.answer !== 'valid' || r.moved < d.amount.value || !ptr || ptr.payee !== payerId) { reason = 'the receipt the release names does not return the held sum to the payer'; continue; }
        }
        return ans('met', 'PA-R16', { qualifier: 'as shown', ground: sb.grounds.length === 1 ? sb.grounds[0] : sb.grounds, reason: 'B released the due toward the payer' });
      }
    }
    // PA-R19: B dissolved while owed.
    if (dissolvedOf(B) === 'dissolved' && !mut('R19 B\'s dissolution ignored: acts for B after it count')) return ans('not met', 'PA-R19', { qualifier: 'as shown', owed: d.amount.value - partPaid, reason: 'the receiver agreement is dissolved: this due can no longer be met' + (r19 ? ' (' + r19.r + ')' : '') });
    // PA-R18: what cannot be told.
    if (unchecked) {
      if (mut('R18 unchecked read as not met')) return ans('not met', 'PA-R17', { qualifier: 'as shown', owed: d.amount.value - partPaid, reason: unchecked.reason });
      if (mut('R18 unchecked read as met')) return ans('met', 'PA-R16', { qualifier: 'as shown', reason: unchecked.reason });
      return ans('unchecked', 'PA-R18', { reason: unchecked.reason + '; 5.5.3’s verifier answers not shown for the dissolution, never a yes' });
    }
    // PA-R15: a payment into the hold meets nothing.
    if (holder) {
      const intoHold = acts.some(r => r.act === 'Receipt' && byId[r.answers] && byId[r.answers].payee === holder && byId[r.answers].serves === V.id && !receiptOk(r, byId[r.answers]));
      if (intoHold) {
        if (mut('R15 a payment into the hold meets the due')) return ans('met', 'PA-R16', { qualifier: 'as shown', reason: 'paid into the hold' });
        const rel = released(d);
        if (rel.answer === 'valid' && rel.released_to === 'payee') reason = 'released toward the payee and not yet paid to B';
        else if (reason === 'fallen due and unpaid') return ans('not met', 'PA-R15', { qualifier: 'as shown', owed: d.amount.value - partPaid, reason: 'paid into the hold and not released: a payment into the hold meets nothing' });
      }
    }
    if (p.hold && reason === 'fallen due and unpaid') { const rel = released(d); if (rel.answer === 'valid' && rel.released_to === 'payee') reason = 'released toward the payee and not yet paid to B'; else if (rel.answer === 'fork') reason = 'the releases fork: neither counts (5.12.3)'; }
    if (mut('R17 silence meets: an unpaid due lapses')) return ans('met', 'PA-R17', { qualifier: 'as shown', reason: 'read as lapsed' });
    if (mut('R17 released toward the payee is met') && /released toward the payee/.test(reason)) return ans('met', 'PA-R17', { qualifier: 'as shown' });
    if (mut('R17 paid in part is met') && partPaid > 0) return ans('met', 'PA-R17', { qualifier: 'as shown' });
    if (partPaid > 0) reason = 'paid in part: ' + partPaid + ' of ' + d.amount.value;
    return ans('not met', releaseNote ? 'PA-R16' : 'PA-R17', { qualifier: 'as shown', owed: d.amount.value - partPaid, reason, ...(releaseNote ? { release: releaseNote } : {}) });
  }
  // The one word this part gives 5.5.3 for the deal.
  function whole() {
    const rs = p.dues.map(d => ({ d, r: obligation(d) }));
    const notMet = rs.find(x => x.r.answer === 'not met');
    const unch = rs.find(x => x.r.answer === 'unchecked');
    if (unch && notMet && mut('R18 unchecked stands before not met for the whole')) return ans('unchecked', 'PA-R18', { reason: unch.r.reason });
    if (notMet) return ans('not met', unch ? 'PA-R18' : notMet.r.rule, { qualifier: 'as shown', not_met: rs.filter(x => x.r.answer === 'not met').map(x => x.d.id), reason: notMet.d.id + ': ' + notMet.r.reason });
    if (unch) return ans('unchecked', 'PA-R18', { reason: unch.d.id + ': ' + unch.r.reason });
    const met = rs.filter(x => x.r.answer === 'met');
    if (met.length) return ans('met', 'PA-R16', { qualifier: 'as shown', grounds: met.map(x => x.r.ground), reason: 'every obligation is met' });
    return ans('met', 'PA-R15', { qualifier: 'as shown', reason: 'no due has fallen due: no obligation is open, so none is not met' });
  }

  const q = c.ask;
  if (q.terms_whole) return whole();
  const d = due(q.due);
  if (!d) return ans('not valid', 'PA-R1', { reason: 'no such due' });
  if ('payee' in q) return payee();
  if ('pay' in q) return pay(d);
  if ('released' in q) return released(d);
  if ('payout' in q) return payout(q.payout, d);
  if ('obligation' in q) return obligation(d);
  throw new Error('unknown question in ' + c.id);
}

// ---- the run ---------------------------------------------------------------
const key = (a, exp) => JSON.stringify(Object.fromEntries(Object.keys(exp).map(k => [k, a[k]])));
let match = 0, miss = 0;
const words = {}, rulesNamed = new Set(), quals = new Set();
const toldApart = Object.fromEntries(Object.values(MUTANTS).flat().map(m => [m, 0]));
const usedBy = {};
for (const c of doc.cases) {
  M = null; used.clear();
  const got = run(c);
  for (const u of used) usedBy[u] = (usedBy[u] || 0) + 1;
  const base = key(got, c.expect);
  const okAnswer = base === JSON.stringify(c.expect);
  const changedBy = new Set();
  for (const [rule, ms] of Object.entries(MUTANTS)) for (const m of ms) {
    M = m; used.clear();
    let out;
    try { out = run(c); } catch (e) { console.log('CRASH under mutant "' + m + '" in ' + c.id + ': ' + e.message); process.exit(2); }
    if (key(out, c.expect) !== base) { changedBy.add(rule); toldApart[m]++; }
  }
  M = null;
  const decides = c.rules && c.rules[0];
  const okRule = changedBy.has(decides);
  const ok = okAnswer && okRule;
  ok ? match++ : miss++;
  words[got.answer] = (words[got.answer] || 0) + 1;
  rulesNamed.add(got.rule); if (got.qualifier) quals.add(got.qualifier);
  console.log(`${ok ? 'match   ' : 'MISMATCH'} ${c.id}  ${got.answer}${got.qualifier ? ', ' + got.qualifier : ''}  (${got.rule})${got.to ? ' to ' + got.to : ''}${got.ground ? ' ground ' + JSON.stringify(got.ground) : ''}${got.owed !== undefined ? ' owed ' + got.owed : ''}${ok ? '' : (okAnswer ? '' : '\n         expected ' + JSON.stringify(c.expect) + '\n         got      ' + JSON.stringify(got)) + (okRule ? '' : '\n         the rule it names (' + decides + ') did not decide it; rules whose mutants change it: ' + [...changedBy].join(', '))}`);
}
const uncovered = RULES.filter(r => !rulesNamed.has(r));
const notTold = Object.entries(toldApart).filter(([, n]) => n === 0).map(([m]) => m);
const nMut = Object.values(MUTANTS).flat().length;
console.log(`\n${doc.cases.length} cases, ${match} match, ${miss} mismatch`);
console.log('answer words: ' + Object.entries(words).map(([w, n]) => `${w} ${n}`).join(', '));
console.log('qualifiers: ' + [...quals].join('; '));
console.log('rules named: ' + RULES.filter(r => rulesNamed.has(r)).length + ' of ' + RULES.length + (uncovered.length ? '; not named: ' + uncovered.join(', ') : ''));
console.log(`mutants: ${nMut} over ${RULES.length} rules; told apart by at least one case: ${nMut - notTold.length} of ${nMut}` + (notTold.length ? '; not told apart: ' + notTold.join(' | ') : ''));
console.log('cases whose run reads a stand-in, or the grammar’s fallback (COUNTED, by file): ' + Object.entries(usedBy).map(([u, n]) => `${u} ${n}`).join(', '));
console.log('changed from draft 1: ' + doc.cases.filter(c => c.changed).length + ' of the 44 carried');
console.log('Text against vectors only; not a verifier of the core.');
process.exit(miss || uncovered.length || notTold.length ? 1 : 0);
