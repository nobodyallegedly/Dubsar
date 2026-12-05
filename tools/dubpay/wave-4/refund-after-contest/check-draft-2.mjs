// Refund after a contest, draft 2: the vectors' checker.
// It checks that reports/dubpay/wave-4/C/refund-after-contest/refund-after-contest-draft-2.md and its
// vectors (vectors-draft-2.json, beside it) agree. It is NOT a verifier of the core, and not a verifier
// of Money, of DubLaw's kinds or of DubLaw's judge: it applies that text's rules (RC-1 to RC-8, RC-10,
// RC-12, RC-14 to RC-18) as code, with the few grammar rules beneath them written as shortcuts
// (Agreements draft 26 at bbcdb0a0: §3.6, §4.2, 5.2.1, 5.6.4, 5.7.1, 5.7.2, 5.8.6, 5.14.1; 5.5.3 as the
// obligation part reads it; Money draft 15 at 31cdcbf0: rule 15, settled or not, and rule 16, the refund
// route), and reads every Money, Envelopes, clock, DubLaw and routing answer from the case's `env`, as the
// stand-ins give them (stand-ins/inputs-by-hand-draft-2.md). Built on drafts, not a frozen core.
// Agreements is not to be used bare.
//
// Which rule decided a case. Every rule has one or more "mutants": the rule removed, or changed into a
// reading another session could take (MUTANTS, below, each in plain words). For every case the checker
// runs the case once as the text says, then once under each mutant alone. A rule decided the case where
// at least one of its mutants changes the answer. A case passes only where (1) its answer is the expected
// one and (2) its named rule is among the rules that decided it. A mutant listed in STRICTER is another
// reader refusing what the text passes: it is run only where the text's own answer is a pass (valid, shown,
// met), since a case the text already refuses is refused by that reader too, under the text's rule; so a
// stricter reading never "decides" a case that fails upstream of it. Used is not checked: a pass says the
// text and its vectors agree, nothing more.
//
// Usage, from the repository root: node tools/dubpay/wave-4/refund-after-contest/check-draft-2.mjs [vectors.json]
// No dependency. Author: Nobody, allegedly. The texts are CC BY 4.0; this script is under MIT or Apache 2.0.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const file = process.argv[2] || resolve(here, '../../../../reports/dubpay/wave-4/C/refund-after-contest/vectors-draft-2.json');
const V = JSON.parse(readFileSync(file, 'utf8'));
const RAC = V.cmip;
const CONTEST_KINDS = { 'kind:test-buyers-contest': 'buyer', 'kind:test-bakers-contest': 'baker' }; // DubLaw's kinds, d15e688
const DECISION_KIND = 'kind:test-decision'; // DubLaw's judge, draft 1, its decision kind (a stand-in)

// Each rule's mutants: what "removed" or "changed" means for it, in plain words.
const MUTANTS = {
  'RC-1': { 'any-params': 'the parameters are not checked: whatever the socket holds is read as this cMIP\'s',
            'receiver-ignored': 'the power is valid whoever the words name as receiver (the holder need not be paid)',
            'holder-is-payee': 'another reader: the holder and the one released to must be one party (no holder apart from the payee)' },
  'RC-2': { 'holder-may-judge': 'the holder may decide, stated or not', 'stated-not-enough': 'another reader: the judge is never the vault, whatever the Terms state' },
  'RC-3': { 'no-clock-needed': 'a date is read without a stated clock (5.8.6 not applied)' },
  'RC-4': { 'any-form': 'a release\'s form is not checked (any outcome, any contest, any settlement)',
            'contested-receipt-ok': 'a release\'s settlement may hold the receipt contested (draft 1\'s reading)',
            'inputs-found': 'a decision held is read though the release does not name it (inputs found, not named)' },
  'RC-5': { 'anyone-signs': 'a release counts whoever signs it', 'own-name-ok': 'a release with no `for` counts under the power (draft 1\'s own-name branch, widened)',
            'release-to-signs': 'another reader: the party released to signs the release, not the holder' },
  'RC-6': { 'standing-ignored': 'a contest asks of Money whatever DubLaw\'s kind answers on standing and form',
            'holder-need-not-hold': 'the receipt contested need not have paid the holder',
            'rights-not-read': 'another reader (KC-4): the baker\'s rights are never read; a filled claimants\' spot is enough',
            'unchecked-is-not-shown': 'DubLaw\'s unchecked (an act not held) is read as not shown' },
  'RC-7': { 'silence-ignored': 'no outcome by silence: past decide_by, still "no decision yet"',
            'outcome-not-checked': 'a release counts whatever the decision\'s outcome',
            'any-word-upheld': 'every decision that is not declined is read as for the contest',
            'no-decision-is-refund': 'with no decision, the holder\'s release counts as it says (a refund needs no decision)',
            'judge-not-held-is-none': 'the judge\'s cMIP not held is read as no decision',
            'not-valid-decision-read': 'a decision the judge answers not valid is still read for its outcome' },
  'RC-8': { 'any-amount': 'a release\'s amount is not checked' },
  'RC-10': { 'latest-wins': 'a later release with another outcome replaces the earlier (friction F7\'s other reader)' },
  'RC-12': { 'pays-baker': 'what is owed to the baker is the payment back' },
  'RC-14': { 'to-signer-always': '2a is dropped: always owed to the assent\'s signer',
             'route-required': 'another reader of Money rule 16: a refund is owed only to a refund route; none named, nothing owed',
             'owed-on-any-outcome': 'what the payment moved is owed back whatever the decision (the contest alone asks it back)',
             'payee-route-counts': 'a refund route in a receipt the payee brought in counts (rule 16 not applied)',
             'field-amount': 'what the payment moved is read from the receipt\'s own `amount` field, never the rail Module\'s answer',
             'decision-may-exceed': 'a decision may ask more than the receipt moved' },
  'RC-15': { 'sums': 'receipts add up to the amount owed (Money rule 15 not applied)',
             'unnamed-counts': 'a receipt no release names counts as paid',
             'entry-not-checked': 'where the money went is not checked: any valid receipt a release names, moving enough, pays',
             'no-overdue': 'release_by is not read: never "owed and overdue"',
             'r3-despite-invoice': 'R3 counts even where the one owed signed an invoice of their own',
             'r1-receipt-alone': 'under R1 a receipt answering the invoice settles it without an invoice end (rule 15 not applied)',
             'only-r1': 'another reader: only Money\'s own word pays, a settled invoice (R1); R2 and R3 show nothing',
             'no-r1': 'another reader: an invoice of the one owed ties nothing to the contest; only a receipt a release names pays',
             'partial-pays': 'a receipt moving less than is owed still shows it paid',
             'yes-when-none': 'where nothing is held, the refund is read as paid (the "never a yes" sentence removed)' },
  'RC-16': { 'second-naming-ok': 'two releases may name one receipt', 'both-not-valid': 'two releases naming one receipt: neither counts (read as a fork)' },
  'RC-17': { 'anyone-waives': 'a waiver by anyone is valid', 'for-ok': 'a waiver made for the agreement (`for`) is valid',
            'no-waiver': 'there is no waiver: only payment meets a refund owed (the split\'s O4 reading, "only payment meets a line")' },
  'RC-18': { 'ending-discharges': 'draft 1\'s RC-13 removed and 5.5.3 not read: an ending met dissolves the agreement whatever is owed',
             'against-not-met': 'decided against: not met',
             'paid-not-met': 'decided for and paid: still not met', 'waiver-not-met': 'a waiver meets nothing',
             'silence-not-read': 'past decide_by the obligation is read as still undecided',
             'decision-alone-meets': 'a decision for the contest alone meets the obligation: paying is Money\'s business' },
  'BC-9': { 'undecided-no-obligation': 'an undecided contest is no obligation (BC-9 not read)',
            'no-window': 'the window is not read: undecided inside or outside, not met alike' },
  'KC-9': { 'baker-obligation': 'the baker\'s contest opens an obligation, as the buyer\'s does' },
  '§3.6': { 'not-held-is-valid': 'a cMIP not held is read as answering valid' },
  '§4.2': { 'no-power-still-asks': 'a contest asks of Money even where the Terms give no power of this cMIP: this cMIP is read "by default", the receiver the holder and the one released to' },
  '5.2.1': { 'name-not-fp': 'a cMIP not named by fingerprint is read as named' },
  '5.6.4': { 'after-dissolution-counts': 'an act under a power counts after the agreement is dissolved' },
  '5.7.1': { 'any-previous': 'a `previous` naming another signer\'s act is read as valid' },
  '5.7.2': { 'no-fork': 'two acts naming one `previous` are both read; no fork' },
  '5.14.1': { 'no-standing-needed': 'a contest by anyone counts as an act of the agreement' },
};
const RULES = Object.keys(MUTANTS);
// another reader's stricter readings (see the head of this file)
const STRICTER = new Set(['RC-1:holder-is-payee', 'RC-2:stated-not-enough', 'RC-5:release-to-signs', 'RC-14:route-required', 'RC-15:only-r1', 'RC-15:no-r1',
  'RC-16:both-not-valid', 'RC-17:no-waiver', 'RC-18:against-not-met', 'RC-18:paid-not-met', 'RC-18:waiver-not-met']);
const PASS = new Set(['valid', 'shown', 'met']);

const isFp = (x) => typeof x === 'string' && x.startsWith('fp:');
const ans = (answer, rule, qualifiers = [], extra = {}) => ({ answer, rule, qualifiers, ...extra });
const sameAmt = (a, b) => a && b && a.unit === b.unit && a.value === b.value;

function makeCtx(cs) {
  const env = { ...V.env_defaults, ...cs.env };
  const acts = Object.fromEntries(cs.acts.map((a) => [a.id, a]));
  return { env, acts };
}
const partyId = (T, pos) => (T.parties[pos] || {}).signer;
const powerOfT = (T) => (T.powers || []).find((p) => p.sort === RAC) || null;
// §4.2's mutant: a power this cMIP gives itself "by default" where the Terms give none
let DEFAULT_POWER = false;
const powerOf = (T) => powerOfT(T) || (DEFAULT_POWER ? { sort: RAC, socket: { cmip: RAC, params: { reads: 'buyer', decided_by: 'fp:judge-draft-1', holder: (((T.body || {}).params || {}).receiver || {}).party, release_to: (((T.body || {}).params || {}).receiver || {}).party } } } : null);
// the identity an entry belongs to, from the entry's test name (stand-in): pointer:<id>/..., vault:<id>/...
const ownerOfEntry = (e) => (typeof e === 'string' && /^(pointer|vault):/.test(e)) ? e.split(':')[1].split('/')[0] : null;
const isRelease = (a) => a && a.type === 'Statement' && a.kind && a.kind.cmip === RAC;
const releasesFor = (acts, C) => Object.values(acts).filter((a) => isRelease(a) && (a.relies_on || []).includes(C.id));
// shown after, by the signer's own line (5.13.3, read through `previous` here)
const inLineBefore = (acts, R, pred) => { for (let p = R.previous && acts[R.previous]; p; p = p.previous && acts[p.previous]) if (pred(p)) return p; return null; };

// RC-1 to RC-3: the power's own check (task K3, the Terms' side).
function checkPower(ctx, T, M) {
  const p = powerOf(T);
  if (!p) return ans('not shown', '§4.2', ['as shown'], { reason: 'no power of this cMIP: the contest asks nothing of Money under it (nothing by default)' });
  if (!isFp(p.socket.cmip) && !M('5.2.1:name-not-fp')) return ans('invalid', '5.2.1');
  if (!ctx.env.cmip_held && !M('§3.6:not-held-is-valid')) return ans('unchecked', '§3.6', [], { reason: 'this cMIP not held' });
  const q = p.socket.params || {};
  if ((q.decide_by != null || q.release_by != null) && !T.clock && !M('RC-3:no-clock-needed')) return ans('invalid', '5.8.6', [], { reason: 'a date and no clock stated' });
  const okPos = (n) => Number.isInteger(n) && T.parties[n] && T.parties[n].signer;
  if (!M('RC-1:any-params')) {
    if (!['buyer', 'baker'].includes(q.reads) || !isFp(q.decided_by) || !okPos(q.holder) || !okPos(q.release_to)
        || (q.decide_by == null) !== (q.on_silence == null)
        || (q.on_silence != null && !['refund', 'release'].includes(q.on_silence)))
      return ans('not valid', 'RC-1', [], { reason: 'parameters' });
  }
  const receiver = ((T.body || {}).params || {}).receiver;
  if (!M('RC-1:receiver-ignored') && (!receiver || receiver.party !== q.holder))
    return ans('not valid', 'RC-1', [], { reason: 'the payment does not go to the holder' });
  if (M('RC-1:holder-is-payee') && q.holder !== q.release_to) return ans('not valid', 'RC-1', [], { reason: 'mutant: the holder must be the one released to' });
  const holder = partyId(T, q.holder);
  if ((q.judge === holder || q.decided_by === RAC) && (q.holder_decides !== 'stated' || M('RC-2:stated-not-enough')) && !M('RC-2:holder-may-judge'))
    return ans('not valid', 'RC-2', [], { reason: 'the holder decides, and the Terms do not say so' });
  return ans('valid', 'RC-1', [], { cmip: RAC });
}

// RC-6: does contest C count, and is it valid under its kind (DubLaw's answers, read as inputs)?
function checkContest(ctx, C, q, receiptAsked, M) {
  const { env, acts } = ctx;
  const T = acts[C.terms];
  const d = (env.contest || {})[C.id] || {};
  if (!M('RC-6:standing-ignored')) {
    if (d.counts === 'unchecked') return ans('unchecked', 'RC-6', [], { reason: 'standing unchecked: the spot\'s cMIP not held (BC-2, KC-2)' });
    if (d.counts !== 'shown' && !M('5.14.1:no-standing-needed')) return ans('not shown', '5.14.1', [], { reason: 'no standing: shown as its signer\'s act only (BC-2, KC-5)' });
    if (d.valid === 'unchecked') return M('RC-6:unchecked-is-not-shown') ? ans('not shown', 'RC-6', [], { reason: 'mutant' }) : ans('unchecked', 'RC-6', [], { reason: 'an act the contest names is not held (BC-3, BC-4; KC-3)' });
    if (d.valid === 'not shown') return ans('not shown', 'RC-6', [], { reason: 'the receipt is not shown to be the payment for this assent (BC-4)' });
    if (d.valid !== 'valid') return ans('not valid', 'RC-6', [], { reason: 'not valid as a contest of its kind (BC-1, BC-3; KC-1, KC-3)' });
  }
  const holder = partyId(T, q.holder);
  if (q.reads === 'buyer') {
    const P = acts[C.settlement];
    if (!P) return ans('unchecked', 'RC-6', [], { reason: 'the receipt the contest names is not held' });
    const I = acts[P.answers];
    if (!M('RC-6:holder-need-not-hold') && (!I || I.payee !== holder || ownerOfEntry(P.paid) !== holder))
      return ans('not valid', 'RC-6', [], { reason: 'the receipt did not pay the holder (Money rules 7, 13): the holder holds nothing of it' });
  } else {
    const b = M('RC-6:rights-not-read') ? 'holder' : (env.baker || {})[C.id];
    if (b === 'unchecked') return ans('unchecked', 'RC-6', [], { reason: 'the holder of the baker\'s rights not read (Envelopes)' });
    if (b !== 'holder') return ans('not valid', 'RC-6', [], { reason: 'its signer does not hold the baker\'s rights at the act it relies on (stand-ins/baker-holder.md)' });
    const P = acts[receiptAsked];
    if (!P) return ans('unchecked', 'RC-6', [], { reason: 'the receipt asked about is not held' });
    const I = acts[P.answers];
    if (!M('RC-6:holder-need-not-hold') && (!I || I.payee !== holder || ownerOfEntry(P.paid) !== holder))
      return ans('not valid', 'RC-6', [], { reason: 'the receipt did not pay the holder under the contested Terms' });
  }
  return null;
}

// RC-7: the outcome. Reads the decisions named in `named` (a release's relies_on) or, for a contest's own
// question, the decisions held naming the contest (the body's part is given the acts held, §6).
function outcomeOf(ctx, C, q, holder, M, named) {
  const { env, acts } = ctx;
  if (!env.judge_held && !M('§3.6:not-held-is-valid') && !M('RC-7:judge-not-held-is-none')) return ans('unchecked', 'RC-7', [], { reason: 'the judge\'s cMIP (DubLaw\'s judge, draft 1) not held' });
  const pool = named && !M('RC-4:inputs-found') ? named.map((x) => acts[x]).filter(Boolean) : Object.values(acts);
  const decisions = pool.filter((a) => a.type === 'Statement' && a.kind === DECISION_KIND && (a.relies_on || []).includes(C.id));
  for (const D of decisions) if ((env.judge || {})[D.id] === 'unchecked') return ans('unchecked', 'RC-7', [], { reason: `the judge's answer on ${D.id} is unchecked` });
  const valid = decisions.filter((D) => (env.judge || {})[D.id] === 'valid' || (M('RC-7:not-valid-decision-read') && (env.judge || {})[D.id] === 'not valid'));
  const D = valid[0]; // one valid decision per matter (J-7); the judge answers a later one not valid
  if (D && D.content.outcome !== 'declined') {
    if (D.signer === holder && q.holder_decides !== 'stated' && !M('RC-2:holder-may-judge'))
      return ans('not valid', 'RC-2', [], { reason: 'the holder decided, and the Terms do not say so' });
    const forContest = D.content.outcome === 'upheld' || M('RC-7:any-word-upheld');
    if (forContest) return { outcome: 'refund', amount: D.content.amount, quals: ['as shown'], decision: D };
    return { outcome: 'release', quals: ['as shown'], decision: D };
  }
  if (named && decisions.length && !D) return ans('not valid', 'RC-7', ['as shown'], { reason: 'the decision the release names is not valid under the judge (J-3, J-5, J-7)' });
  if (q.decide_by != null && env.clock_latest > q.decide_by && !M('RC-7:silence-ignored')) return { outcome: q.on_silence, quals: ['per clock'], silence: true };
  if (M('RC-7:no-decision-is-refund')) return { outcome: 'refund', quals: ['as shown'], mutant: true };
  return ans('not shown', 'RC-7', ['as shown'], { reason: named ? 'no decision named, and decide_by not passed' : 'no decision yet' });
}

// the valid waiver of contest C, if any (RC-17)
function waiverOf(ctx, C, M) {
  return releasesFor(ctx.acts, C).find((w) => (w.content || {}).outcome === 'waived' && waiver(ctx, w, C, M).answer === 'valid') || null;
}
function waiver(ctx, W, C, M) {
  if (M('RC-17:no-waiver')) return ans('not valid', 'RC-17', [], { reason: 'mutant: no waiver' });
  if (W.signer !== C.signer && !M('RC-17:anyone-waives')) return ans('not valid', 'RC-17', [], { reason: 'a waiver is the contest signer\'s own act' });
  if (W.for && !M('RC-17:for-ok')) return ans('not valid', 'RC-17', [], { reason: 'a waiver is made in its signer\'s own name (5.6.1(a)), under no power: no `for`' });
  return ans('valid', 'RC-17', [], { cmip: RAC, socket: 'K7' });
}

// RC-14 (and RC-12): what is owed back after contest C, on the receipt it names (the buyer's) or asked about (the baker's).
function owed(ctx, C, receiptAsked, toBaker, M) {
  const { env, acts } = ctx;
  const T = acts[C.terms];
  const pc = checkPower(ctx, T, M);
  if (pc.answer !== 'valid') return pc;
  const q = powerOf(T).socket.params;
  const cc = checkContest(ctx, C, q, receiptAsked, M);
  if (cc) return cc;
  if (toBaker && !M('RC-12:pays-baker')) return ans('not shown', 'RC-12', [], { reason: 'this cMIP pays nothing to the baker (RC-12; KC-9 opens no obligation)' });
  const holder = partyId(T, q.holder);
  const rs = releasesFor(acts, C).filter((r) => r.signer === holder);
  if (!M('5.7.2:no-fork')) for (const a of rs) for (const b of rs) if (a !== b && a.previous === b.previous)
    return ans('fork', '5.7.2', [], { reason: 'two releases name the same previous act' });
  const o = outcomeOf(ctx, C, q, holder, M, null);
  if (o.answer) return o;
  if (o.outcome === 'release' && !M('RC-14:owed-on-any-outcome')) return ans('not shown', 'RC-14', o.quals, { reason: o.silence ? 'no decision by its date: released, per clock' : 'dismissed: nothing owed back' });
  const P = acts[q.reads === 'buyer' ? C.settlement : receiptAsked];
  const ra = (env.rail || {})[P.id];
  let moved;
  if (M('RC-14:field-amount')) moved = P.amount;
  else {
    if (!ra || ra.answer === 'pending' || ra.answer === 'unknown') return ans('unchecked', 'RC-14', [], { reason: 'what the payment moved is not stated: the rail Module\'s answer is pending or unknown (Money rule 9)' });
    if (ra.answer !== 'valid') return ans('not shown', 'RC-14', ['as shown'], { reason: 'the receipt\'s proof is invalid: nothing is shown moved (Money rule 9)' });
    moved = ra.amount;
  }
  if (o.amount && (o.amount.unit !== moved.unit || o.amount.value > moved.value) && !M('RC-14:decision-may-exceed'))
    return ans('not valid', 'RC-14', [], { reason: 'the decision asks more than the receipt moved' });
  const value = o.amount ? o.amount.value : moved.value;
  // 2a: the receipt was brought in by its payer (its signer is not the one the entry paid belongs to) and names a refund route (Money rule 16)
  const payerBrought = P.signer !== ownerOfEntry(P.paid);
  const route = P['refund route'];
  const toRoute = !!route && (payerBrought || M('RC-14:payee-route-counts')) && !M('RC-14:to-signer-always');
  if (!toRoute && M('RC-14:route-required')) return ans('not shown', 'RC-14', o.quals, { reason: 'mutant: no refund route the payer brought in, nothing owed' });
  const I = acts[P.answers];
  const A = I && acts[I.serves];
  const signer = A && A.type === 'Statement' && A.kind === 'assent' ? A.signer : null;
  const to = toRoute ? { to: 'refund route', route } : { to: 'assent signer', signer };
  return ans('shown', 'RC-14', o.quals, { owed: { value, unit: moved.unit, ...to, by: holder } });
}

// RC-4, RC-5, RC-7, RC-8, RC-10, RC-16, RC-17 (and 5.6.4 beneath): does Statement R of this kind count?
function release(ctx, R, M) {
  const { env, acts } = ctx;
  const prev = R.previous && acts[R.previous];
  if (prev && (prev.signer !== R.signer || (prev.type === 'Statement' ? prev.terms !== R.terms : prev.id !== R.terms)) && !M('5.7.1:any-previous')) return ans('invalid', '5.7.1');
  const T = acts[R.terms];
  const C = acts[(R.relies_on || []).find((x) => acts[x] && CONTEST_KINDS[acts[x].kind])];
  const contests = (R.relies_on || []).filter((x) => acts[x] && CONTEST_KINDS[acts[x].kind]);
  const outcome = (R.content || {}).outcome;
  if (!M('RC-4:any-form')) {
    if (!R.kind || R.kind.cmip !== RAC || !C || contests.length !== 1 || C.terms !== R.terms || !['refund', 'release', 'waived'].includes(outcome))
      return ans('not valid', 'RC-4', [], { reason: 'form: one contest of the same Terms in relies_on; outcome refund, release or waived' });
    if (R.settlement != null) {
      const F = acts[R.settlement];
      if (!F || F.type !== 'Receipt' || (F.id === C.settlement && !M('RC-4:contested-receipt-ok')))
        return ans('not valid', 'RC-4', [], { reason: 'a release\'s settlement holds the refund\'s receipt, a Money receipt, never the receipt contested' });
    }
  }
  if (!C) return ans('not valid', 'RC-4', [], { reason: 'no contest named' });
  // the waiver: the kind's own reading (K7), under no power (RC-17)
  if (outcome === 'waived') return waiver(ctx, R, C, M);
  const pc = checkPower(ctx, T, M);
  if (pc.answer !== 'valid') return pc;
  const q = powerOf(T).socket.params;
  const holder = partyId(T, q.holder);
  const sibling = releasesFor(acts, C).find((r) => r !== R && r.signer === R.signer && r.previous === R.previous);
  if (sibling && !M('5.7.2:no-fork')) return ans('fork', '5.7.2', [], { reason: 'two releases name the same previous act' });
  if (M('RC-5:release-to-signs') ? R.signer !== partyId(T, q.release_to) : (R.signer !== holder && !M('RC-5:anyone-signs'))) return ans('not valid', 'RC-5', [], { reason: 'not signed by the holder' });
  if (R.for !== T.id && !M('RC-5:own-name-ok')) return ans('not valid', 'RC-5', [], { reason: R.for ? '`for` names something other than the agreement\'s root' : 'no `for`: made in the holder\'s own name only (5.6.3), not under the power' });
  const cc = checkContest(ctx, C, q, R.settlement && acts[R.settlement] && acts[R.settlement].answers ? null : null, M);
  if (cc) return cc;
  // 5.6.4, read against the dissolution (5.5.3): the agreement is dissolved only where the ending condition is met and the obligation is met (or none)
  if (env.ending_met && (env.after_ending || []).includes(R.id) && !M('5.6.4:after-dissolution-counts')) {
    const ob = obligation(ctx, C, M, R.id);
    if (ob.answer === 'unchecked') return ans('unchecked', '5.6.4', [], { reason: 'whether the agreement is dissolved is unchecked: ' + ob.reason });
    if (ob.answer !== 'not met') return ans('not valid', '5.6.4', ['as shown'], { reason: 'made under a power whose agreement is dissolved: the ending condition is met and no open obligation is not met (5.5.3)' });
  }
  // RC-10: a release is final.
  const earlier = inLineBefore(acts, R, (p) => isRelease(p) && (p.relies_on || []).includes(C.id) && p.content.outcome !== outcome && p.content.outcome !== 'waived');
  if (earlier && !M('RC-10:latest-wins')) return ans('not valid', 'RC-10', ['as shown'], { reason: 'a release is final: an earlier release of this contest gave another outcome' });
  // RC-16: one receipt, one release
  if (R.settlement != null && !M('RC-16:second-naming-ok')) {
    const first = inLineBefore(acts, R, (p) => isRelease(p) && p.settlement === R.settlement);
    if (first) return ans('not valid', 'RC-16', ['as shown'], { reason: `the receipt ${R.settlement} is already named by release ${first.id}` });
    if (M('RC-16:both-not-valid') && releasesFor(acts, C).some((r) => r !== R && r.settlement === R.settlement)) return ans('not valid', 'RC-16', ['as shown'], { reason: 'mutant' });
  }
  const o = outcomeOf(ctx, C, q, holder, M, R.relies_on || []);
  if (o.answer) return o;
  if (o.outcome !== outcome && !M('RC-7:outcome-not-checked')) return ans('not valid', 'RC-7', o.quals, { reason: 'the outcome is not the decision\'s (or on_silence\'s)' });
  let want;
  if (outcome === 'refund') {
    const ow = owed(ctx, C, null, false, M);
    if (ow.answer !== 'shown') return ow;
    want = { unit: ow.owed.unit, value: ow.owed.value };
  } else {
    const ra = (env.rail || {})[C.settlement] || {};
    want = M('RC-14:field-amount') ? acts[C.settlement].amount : ra.amount;
    if (!want) return ans('unchecked', 'RC-14', [], { reason: 'what the payment moved is not stated' });
  }
  if (!sameAmt(R.content.amount, want) && !M('RC-8:any-amount')) return ans('not valid', 'RC-8', [], { reason: 'the amount is not what is owed (a refund) or what the receipt moved (a release)' });
  return ans('valid', 'RC-5', o.quals, { cmip: RAC });
}

// Money rule 15, as a shortcut: is invoice I settled?
function settled(ctx, I, M) {
  const { env, acts } = ctx;
  const ends = Object.values(acts).filter((a) => a.type === 'Invoice end' && a.closes === I.id && a.signer === I.signer);
  const by = (F) => F && F.type === 'Receipt' && F.answers === I.id && ((env.rail || {})[F.id] || {}).answer === 'valid'
    && (env.rail[F.id].amount.unit === I.amount.unit) && env.rail[F.id].amount.value >= I.amount.value;
  if (ends.some((E) => by(acts[E['settled by']]))) return true;
  if (M('RC-15:r1-receipt-alone')) return Object.values(acts).some((F) => by(F));
  return false;
}

// RC-15: is the refund owed shown paid, by R1, R2 or R3?
function paid(ctx, C, receiptAsked, M) {
  const { env, acts } = ctx;
  const ow = owed(ctx, C, receiptAsked, false, M);
  if (ow.answer !== 'shown') return ow;
  const T = acts[C.terms];
  const q = powerOf(T).socket.params;
  const holder = partyId(T, q.holder);
  const A = acts[acts[acts[q.reads === 'buyer' ? C.settlement : receiptAsked].answers].serves];
  // the receipts the holder's valid releases name (RC-16: each once)
  let named = releasesFor(acts, C).filter((r) => r.signer === holder && r.settlement != null && (r.content || {}).outcome === 'refund' && release(ctx, r, M).answer === 'valid').map((r) => acts[r.settlement]).filter(Boolean);
  if (M('RC-15:unnamed-counts')) named = Object.values(acts).filter((a) => a.type === 'Receipt' && a.id !== C.settlement && a.id !== receiptAsked);
  const ra = (F) => (env.rail || {})[F.id];
  const enough = (a) => a && a.unit === ow.owed.unit && (a.value >= ow.owed.value || M('RC-15:partial-pays'));
  if (M('RC-15:yes-when-none') && !named.length) return ans('shown', 'RC-15', ['as shown'], { reason: 'mutant', owed: ow.owed });
  let unchecked = null;
  if (ow.owed.to === 'refund route') {
    // R2: to the refund route (or the entry the payer's routing cMIP gives for a payment to it: routing draft 2, R10, cited)
    const went = (F) => {
      const r = ra(F); if (!r || r.answer !== 'valid') return false;
      if (M('RC-15:entry-not-checked')) return true;
      if (r.entry === undefined) { unchecked = F.id; return false; }
      return r.entry === 'route:' + ow.owed.route.address || /^the payer's vault entry, R10$/.test((env.routing || {})[F.id] || '');
    };
    const hits = M('RC-15:only-r1') ? [] : named.filter(went);
    if (M('RC-15:sums') ? hits.reduce((n, F) => n + ra(F).amount.value, 0) >= ow.owed.value && hits.length : hits.some((F) => enough(ra(F).amount)))
      return ans('shown', 'RC-15', ['as shown'], { by: 'R2', receipt: hits.find((F) => enough(ra(F).amount) || M('RC-15:sums')).id, owed: ow.owed });
    if (unchecked) return ans('unchecked', 'RC-15', [], { reason: `the rail Module's answer on ${unchecked} does not state the entry the payment reached (Money rule 9, coming)` });
  } else {
    // R1: an invoice of the one owed, serving the assent, for the amount owed, settled (Money rule 15)
    const invoices = Object.values(acts).filter((a) => a.type === 'Invoice' && a.signer === ow.owed.signer && a.payee === ow.owed.signer && A && a.serves === A.id);
    if (!M('RC-15:no-r1') && invoices.some((I) => sameAmt(I.amount, { unit: ow.owed.unit, value: ow.owed.value }) && settled(ctx, I, M)))
      return ans('shown', 'RC-15', ['as shown'], { by: 'R1', owed: ow.owed });
    // R3: to the assent signer's payee pointer, where they signed no invoice
    if (!invoices.length || M('RC-15:r3-despite-invoice')) {
      const went = (F) => {
        const r = ra(F); if (!r || r.answer !== 'valid') return false;
        if (M('RC-15:entry-not-checked')) return true;
        if (r.entry === undefined) { unchecked = F.id; return false; }
        return ownerOfEntry(r.entry) === ow.owed.signer && r.entry.startsWith('pointer:');
      };
      const hits = M('RC-15:only-r1') ? [] : named.filter(went);
      if (M('RC-15:sums') ? hits.reduce((n, F) => n + ra(F).amount.value, 0) >= ow.owed.value && hits.length : hits.some((F) => enough(ra(F).amount)))
        return ans('shown', 'RC-15', ['as shown'], { by: 'R3', owed: ow.owed });
      if (unchecked) return ans('unchecked', 'RC-15', [], { reason: `the rail Module's answer on ${unchecked} does not state the entry the payment reached (Money rule 9, coming)` });
    }
  }
  if (q.release_by != null && env.clock_latest > q.release_by && !M('RC-15:no-overdue'))
    return ans('not shown', 'RC-15', ['per clock'], { reason: 'owed and overdue', by: ow.owed.by });
  if (named.length) return ans('not shown', 'RC-15', ['as shown'], { reason: 'the receipts the releases name moved less than is owed, or not to the one owed (Money does no sums)' });
  return ans('not shown', 'RC-15', ['as shown'], { reason: 'no receipt a release names, and no invoice of the one owed settled' });
}

// RC-18, the obligation part (a stand-in): met or not met, and the agreement dissolved or not (5.5.3).
function obligation(ctx, C, M, excludeRelease) {
  const { env, acts } = ctx;
  const T = acts[C.terms];
  const p = powerOf(T);
  if (!p) return ans('not shown', '§4.2', ['as shown'], { reason: 'no power of this cMIP: this part is not given; DubLaw\'s BC-9 alone reads the contest' });
  const q = p.socket.params || {};
  if (q.reads === 'baker' && !M('KC-9:baker-obligation')) return ans('not shown', 'KC-9', [], { reason: 'the baker\'s contest opens no obligation (KC-9; RC-12 stays)' });
  const pc = checkPower(ctx, T, M);
  if (pc.answer !== 'valid') return pc;
  const cc = checkContest(ctx, C, q, null, M);
  if (cc) return cc.answer === 'unchecked' ? cc : ans('not shown', cc.rule, cc.qualifiers, { reason: 'no obligation is read from it: ' + cc.reason });
  const holder = partyId(T, q.holder);
  const o = outcomeOf(ctx, C, q, holder, M, null);
  if (o.answer) {
    if (o.answer !== 'not shown') return o;
    // undecided, inside or outside the window: DubLaw's BC-9, cited
    const W = waiverOf(ctx, C, M);
    if (W && !M('RC-18:waiver-not-met')) return ans('met', 'RC-18', ['as shown'], { ground: W.id, reason: 'waived by the contest\'s signer before any decision' });
    if (M('BC-9:undecided-no-obligation')) return ans('not shown', 'BC-9', ['as shown'], { reason: 'undecided: no obligation' });
    if (!T.clock) return ans('not met', 'BC-9', ['as shown'], { agreement: 'not dissolved', reason: 'no clock, no window: not met until a decision or the waiver (BC-9)' });
    if (M('BC-9:no-window')) return ans('not met', 'BC-9', ['as shown', 'per clock'], { agreement: 'not dissolved', reason: 'undecided' });
    const win = ((T.body || {}).params || {}).contest_window;
    const anchor = env.anchor || {};
    const A = acts[(C.relies_on || [])[0]];
    if (anchor[C.id] == null || !A || anchor[A.id] == null) return ans('not shown', 'BC-9', ['per clock'], { reason: 'its place in the window is not shown: the contest or the assent is not anchored' });
    if (anchor[C.id] >= anchor[A.id] && anchor[C.id] <= anchor[A.id] + (win || 0))
      return ans('not met', 'BC-9', ['as shown', 'per clock'], { agreement: 'not dissolved', reason: 'undecided, inside the window from the assent\'s anchoring (coming)' });
    return ans('not shown', 'BC-9', ['per clock'], { reason: 'anchored outside the window: no obligation is read from it' });
  }
  if (o.outcome === 'release') {
    if (M('RC-18:against-not-met')) return ans('not met', 'RC-18', o.quals, { agreement: 'not dissolved' });
    if (o.silence && M('RC-18:silence-not-read')) return ans('not met', 'BC-9', ['as shown', 'per clock'], { agreement: 'not dissolved' });
    return ans('met', 'RC-18', o.quals, { ground: o.decision ? o.decision.id : `${T.clock} at ${q.decide_by}`, reason: o.silence ? 'undecided past decide_by: on_silence release, per clock' : 'decided against the contest' });
  }
  if (o.silence && M('RC-18:silence-not-read')) return ans('not met', 'BC-9', ['as shown', 'per clock'], { agreement: 'not dissolved' });
  // decided for the contest (or on_silence refund): not met until R1, R2 or R3 shows it paid, or the waiver
  const W = waiverOf(ctx, C, M);
  if (W && !M('RC-18:waiver-not-met')) return ans('met', 'RC-18', o.quals, { ground: W.id, reason: 'waived by the contest\'s signer: what was owed is let go' });
  if (M('RC-18:decision-alone-meets')) return ans('met', 'RC-18', o.quals, { ground: o.decision ? o.decision.id : 'clock', reason: 'mutant' });
  const pd = paid(ctx, C, null, M);
  if (pd.answer === 'unchecked') return pd;
  if (pd.answer === 'shown' && !M('RC-18:paid-not-met')) return ans('met', 'RC-18', o.quals, { ground: pd.receipt || pd.by, reason: `paid, shown by ${pd.by}` });
  if (M('RC-18:ending-discharges') && env.ending_met) return ans('met', 'RC-18', o.quals, { reason: 'the ending discharges it' });
  return ans('not met', 'RC-18', [...new Set([...o.quals, 'as shown'])], { agreement: 'not dissolved', reason: 'owed and not shown paid: the agreement is not dissolved (5.5.3)' });
}

function run(cs, mutant) {
  const ctx = makeCtx(cs);
  const M = (m) => mutant === m;
  DEFAULT_POWER = M('§4.2:no-power-still-asks');
  const q = cs.question;
  if (q.ask === 'power') return checkPower(ctx, ctx.acts[q.terms], M);
  if (q.ask === 'release') return release(ctx, ctx.acts[q.release], M);
  if (q.ask === 'owed') return owed(ctx, ctx.acts[q.contest], q.receipt, q.to_baker, M);
  if (q.ask === 'paid') return paid(ctx, ctx.acts[q.contest], q.receipt, M);
  if (q.ask === 'obligation') return obligation(ctx, ctx.acts[q.contest], M);
  throw new Error('unknown question ' + q.ask);
}

const canon = (x) => Array.isArray(x) ? `[${x.map(canon).join(',')}]`
  : x && typeof x === 'object' ? `{${Object.keys(x).sort().map((k) => JSON.stringify(k) + ':' + canon(x[k])).join(',')}}` : JSON.stringify(x);
// what a match compares: answer, rule, qualifiers; owed, ground and agreement where the expectation gives them
const compared = (got, exp) => ({ answer: got.answer, rule: got.rule, qualifiers: [...(got.qualifiers || [])].sort(),
  ...(exp.owed !== undefined ? { owed: got.owed } : {}), ...(exp.ground !== undefined ? { ground: got.ground } : {}), ...(exp.agreement !== undefined ? { agreement: got.agreement } : {}) });
const safe = (cs, m) => { try { return run(cs, m); } catch (e) { return { answer: 'threw', rule: '-', qualifiers: [], reason: e.message }; } };

let ok = 0, bad = 0;
const words = new Set(), rulesNamed = new Set();
const killedBy = Object.fromEntries(RULES.flatMap((r) => Object.keys(MUTANTS[r]).map((m) => [`${r}:${m}`, []])));
const decidesRule = Object.fromEntries(RULES.map((r) => [r, []]));
for (const cs of V.cases) {
  const got = safe(cs, null);
  const base = canon(compared(got, cs.expect));
  const exp = canon({ ...compared(cs.expect, cs.expect) });
  const decided = {};
  for (const r of RULES) for (const m of Object.keys(MUTANTS[r])) {
    if (STRICTER.has(`${r}:${m}`) && !PASS.has(got.answer)) continue;
    const mg = safe(cs, `${r}:${m}`);
    if (canon(compared(mg, cs.expect)) !== base) { (decided[r] ||= []).push(m); killedBy[`${r}:${m}`].push(cs.id); }
  }
  const sameAnswer = base === exp;
  const namedDecided = !!decided[cs.rule];
  if (namedDecided) decidesRule[cs.rule].push(cs.id);
  const match = sameAnswer && namedDecided;
  match ? ok++ : bad++;
  words.add(got.answer); rulesNamed.add(cs.rule);
  console.log(`${match ? 'match   ' : 'MISMATCH'} ${cs.id}: ${got.answer}, ${got.rule}${(got.qualifiers || []).length ? ' (' + got.qualifiers.join(', ') + ')' : ''}${got.reason ? ': ' + got.reason : ''}${got.owed ? ' ' + JSON.stringify(got.owed) : ''}${got.ground ? ' ground ' + got.ground : ''}${got.agreement ? ' ' + got.agreement : ''}`
    + ` [named ${cs.rule}: ${namedDecided ? `decided it (${decided[cs.rule].join(', ')})` : 'DID NOT decide it'}; all: ${Object.keys(decided).join(' ') || 'none'}]`);
  if (!sameAnswer) console.log('         expected: ' + exp + '\n         got:      ' + base);
}
console.log('\nCases whose named rule each rule decides:');
for (const r of RULES) console.log(`  ${r}: ${decidesRule[r].join(' ') || 'none'}`);
const unkilled = Object.entries(killedBy).filter(([, v]) => !v.length).map(([k]) => k);
console.log(`\n${Object.keys(killedBy).length} mutants over ${RULES.length} rules. Mutants no case tells apart from the text: ${unkilled.length ? unkilled.join(', ') : 'none'}.`);
console.log(`\n${V.cases.length} cases: ${ok} match, ${bad} do not. A match is: the expected answer, and the named rule decided it.`);
console.log(`Answer words given: ${[...words].sort().join(', ')}.`);
console.log(`Rules named by a case: ${[...rulesNamed].sort().join(', ')}.`);
console.log('This checks the text against its vectors; it verifies nothing of the core. Used is not checked.');
process.exit(bad ? 1 : 0);
