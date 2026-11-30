#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// The checker of "Custody by the owner's clock, draft 2" (reports/dubpay/wave-5/C/custody-draft-2.md).
// It checks the text against its vectors, and verifies nothing of the core. It applies the text's
// rules C1 to C13 as code to each case and compares the answer with the case's expected one. It checks
// no signature, no chain, no anchor, no rail proof and no byte: it trusts every act a case lists, and
// takes by hand what the stand-ins say is given by hand (which acts a rotation voids, which receipts
// are of one payment, what a clock answers, what a routing declaration gives). Built on Money draft 15
// (MOR d0f77ae1), a draft, not a frozen core. No dependency. DubPay W5-C2, 30 November 2026.
// Draft 1's checker (check.mjs) is left as it was.
//
// Which rule decided a case. Every rule has one or more "mutants": the rule removed, or changed into a
// reading another session could take (MUTANTS, below, each in plain words; several are draft 1's
// readings that the stranger's read found wrong). For every case the checker runs the case once as the
// text says, then once under each mutant alone. A rule decided the case where at least one of its
// mutants changes the answer. A case matches only where (1) its answer is the expected one and (2) its
// named rule is among the rules that decided it. The run fails if any case does not match, or if any
// mutant changes no case's answer (a mutant no case tells apart from the text).
//
// Run: node tools/dubpay/wave-5/custody/check-draft-2.mjs [path to vectors-draft-2.json]

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const path = process.argv[2] || resolve(here, '../../../../reports/dubpay/wave-5/C/vectors-draft-2.json');
const file = JSON.parse(readFileSync(path, 'utf8'));
const THIS = file.cmip;

const MUTANTS = {
  C1: { 'ask-anyway': 'a chain naming another custody cMIP is answered by this one',
        'agreement-as-identity': 'a payment to an agreement\'s pointer is answered on the chain of the identity that signed the pointer for it',
        'none-as-declared': 'a chain naming no custody cMIP is answered as if it named this one with no clock' },
  C2: { lenient: 'parameters with unknown fields, or a clock with no main, are read anyway' },
  C3: { 'no-walk': 'the pointers an invoice holds are not read: any pointer of the chain stood',
        'walk-any-signer': 'the walk passes through acts other identities signed too',
        'walk-voided': 'the walk passes through acts a rotation voided too',
        'walk-acked': 'the walk passes through a voided act that another identity acknowledged (Identity rule 34\'s rescue)',
        'version-compare': '"earlier" is a lower version number, not an ancestor through `previous` (draft 1\'s checker)',
        'no-fork-cap': 'a pointer the invoice holds on a side of a fork is not read only up to the fork',
        'latest-only': 'with no invoice, only the latest pointer of the chain stood (an older flow did not)' },
  C4: { 'no-fork-word': 'a fork is not shown',
        'fork-word-any': 'once the chain forks anywhere, every payment carries the fork word (draft 1\'s checker)',
        'side-not-stood': 'a payment to a side of a fork no rotation has decided did not stand',
        'rotation-ignored': 'a pointer a rotation voided still makes a fork' },
  C5: { 'clock-after': 'anchors are compared on the clock the chain names after the lock change, not before it',
        'clock-first': 'every lock change is read on the clock named before the first of them (draft 1\'s checker)',
        'routing-not-lock': 'a rotation replacing the routing declaration is never a lock change',
        'routing-any-replace': 'a rotation replacing the routing declaration is a lock change whatever the new one gives (draft 1)',
        'ack-rescues': 'an act a rotation left out, acknowledged by another identity, is no lock change (Identity rule 34\'s rescue)' },
  C6: { 'unanchored-voids': 'a lock change not anchored puts the payment out as an anchored one would' },
  C7: { 'anchors-ignored': 'after an anchored lock change, the payment stands whatever the anchors (the core\'s sentence read alone)',
        'no-payee-receipt': 'the owner\'s own receipt of the payment saves nothing',
        'payee-receipt-any-line': 'a receipt in the owner\'s name that the rotation voided saves the payment too',
        'acked-receipt-saves': 'a receipt in the owner\'s name that the rotation voided saves the payment where another identity acknowledged it' },
  C8: { 'latest-anchor': 'the latest anchor of the payer\'s receipts counts, not the earliest',
        'strictly-before': 'an anchor at the lock change\'s point does not count: only one before it',
        'pending-counts': 'anchors count while no receipt of the payment is valid',
        'proof-not-anchor': 'on a clock that reads the rail\'s proof, the receipts\' own anchors count, not the block that holds the payment',
        'clocks-mixed': 'anchors on any clock are compared with the lock change\'s point, as if one clock',
        'backup-main-ignored': 'where the lock change is anchored on the backup only, an anchor on the main clock counts only by its point',
        'payer-only': 'only the receipts the payer itself signed count, not a third party\'s receipt of the same payment' },
  C9: { 'last-lock-change': 'of several anchored lock changes, the last decides, not the first' },
  C10: { 'unknown-as-no': 'where it cannot tell, the payment did not stand',
         'unknown-as-valid': 'where it cannot tell, it answers valid, as shown, that it stood',
         'point-first': 'an unread point is "cannot tell" even where the owner\'s own receipt decides (draft 1\'s checker)' },
  C11: { 'payee-chain': 'for a payment to a refund route, the chain read is the refunder\'s, not the signer\'s of the receipt naming the route' },
  C12: { 'no-tell': 'the owner is never told', 'tell-always': 'the owner is told "no clock" even with a clock',
         'tell-unnamed': 'the owner of a chain naming no custody cMIP is told "no clock" by this cMIP (draft 1)',
         'backup-first': 'after a lock change, the quorum is anchored on the backup first',
         'fork-vault': 'a payer that sees a fork pays the vault where the owner has one (draft 1\'s "or the vault")',
         'fork-last-always': 'a payer that sees a fork pays the last pointer before it, whatever rule 3 gives' },
  C13: { 'no-say': 'a payer\'s client that cannot anchor on the payee\'s clock says nothing',
         'any-clock': 'a payer\'s client that can anchor on any clock counts as able',
         'cite-none': 'a payee\'s client signing an invoice cites no pointer',
         'cite-acked': 'a payee\'s client cites a voided pointer another identity acknowledged' },
};
const RULES = Object.keys(MUTANTS);

function answer(c, mut) {
  const is = (m) => mut === m;
  const acts = c.acts;
  const q = c.question;
  const byId = (id) => acts.find((a) => a.id === id) || null;
  const rotationsOf = (who) => acts.filter((a) => a.kind === 'rotation' && a.signer === who).sort((a, b) => a.seq - b.seq);
  const voidedBy = (who, id) => rotationsOf(who).filter((r) => (r.voids || []).includes(id));
  // Identity rule 34's rescue: an act left out stays visible as disputed where another identity
  // acknowledged it in `acks` (Envelopes rule 17). For this cMIP, as in draft 14 rule 29, it holds no
  // pointer and signs no receipt all the same; only the mutants named for it let it rescue.
  const acked = (id) => { const a = byId(id); return !!a && acts.some((x) => (x.acks || []).includes(id) && x.signer !== a.signer); };
  const isVoid = (id, rescueBy) => {
    const a = byId(id);
    if (!a || !voidedBy(a.signer, id).length) return false;
    return !(rescueBy && is(rescueBy) && acked(id));
  };

  // The custody declaration standing in a chain's slot after its genesis and the rotations up to `seq`
  // (stand-in S-C3: its field and kind are the encoding's). A null value removes it (Identity rule 31).
  const custodyAt = (who, seq = Infinity) => {
    let d;
    const g = acts.find((a) => a.kind === 'genesis' && a.signer === who);
    if (g && g.decl && 'custody' in g.decl) d = g.decl.custody;
    for (const r of rotationsOf(who)) if (r.seq <= seq && r.decl && 'custody' in r.decl) d = r.decl.custody;
    return d || null;
  };
  // C2: the grammar. The clock, or undefined where there is none, or null where it is not this grammar.
  const parse = (params) => {
    const p = params || {};
    if (is('C2:lenient')) return p.clock && p.clock.main ? p.clock : undefined;
    if (typeof p !== 'object' || Array.isArray(p) || Object.keys(p).some((k) => k !== 'clock')) return null;
    if (!('clock' in p)) return undefined;
    const k = p.clock;
    if (!k || typeof k !== 'object' || Object.keys(k).some((x) => x !== 'main' && x !== 'backup')) return null;
    if (typeof k.main !== 'string') return null;
    if ('backup' in k && typeof k.backup !== 'string') return null;
    return k;
  };
  // The clock of this cMIP standing in the chain after `seq`; undefined where none, or where the chain
  // then names no custody cMIP or another one, or parameters outside this grammar.
  const clockOf = (who, seq) => { const d = custodyAt(who, seq); return d && d.cmip === THIS ? parse(d.params) || undefined : undefined; };

  // The owner's pointers, voided ones left out, and the chain's shape through `previous`.
  const pointersOf = (who, keepVoided) => acts.filter((a) => a.kind === 'payee pointer' && a.payee === who && (keepVoided || !isVoid(a.id)));
  const ancestors = (id) => { const out = []; let a = byId(id); while (a && a.previous) { out.push(a.previous); a = byId(a.previous); } return out; };
  const firstFork = (ps) => {
    const kids = (id) => ps.filter((a) => a.previous === id);
    const forkAt = ps.filter((a) => kids(a.id).length > 1).sort((a, b) => a.version - b.version)[0];
    if (!forkAt) return null;
    const sides = new Set();
    const down = (id) => { for (const k of kids(id)) { sides.add(k.id); down(k.id); } };
    down(forkAt.id);
    return { at: forkAt.id, sides };
  };
  // Rule 3: the entry the standing routing declaration gives for a payment (S-C8), or the flow.
  const routingNow = (who) => {
    const r = acts.filter((a) => a.kind === 'routing' && a.signer === who && !isVoid(a.id));
    return r.length ? r[r.length - 1] : null;
  };

  // ---- the client conformance questions: C12 (the owner told), C13 (the payer's and payee's clients)
  if (q.asks === 'owner told') {
    if (is('C12:no-tell')) return { say: null };
    const act = byId(q.act);
    const seq = act.kind === 'rotation' ? act.seq : 0;
    if (q.when === 'signing') {
      const d = custodyAt(act.signer, seq);
      if ((!d || d.cmip !== THIS) && !is('C12:tell-unnamed')) return { say: null };
      const clock = clockOf(act.signer, seq);
      if (clock && !is('C12:tell-always')) return { say: null };
      return { say: 'no clock: a theft\'s loss will be yours, whatever you anchor', how: 'the owner\'s client, before it signs' };
    }
    if (q.when === 'after lock change') {
      const clock = clockOf(act.signer, seq - 1);
      if (!clock) return { say: 'no clock: what was paid to the chain before this rotation stands; the window\'s loss is yours', how: 'the owner\'s client' };
      const on = is('C12:backup-first') && clock.backup ? 'backup' : q.main_usable === false && clock.backup ? 'backup' : 'main';
      return { say: `anchor the home receipts of its quorum on the ${on} clock`, how: 'the owner\'s client' };
    }
    if (q.when === 'payer sees a fork') {
      const owner = act.signer;
      const f = firstFork(pointersOf(owner));
      const r = routingNow(owner);
      const vaultAct = acts.find((a) => a.kind === 'vault' && a.signer === owner);
      let entry = r ? r.gives[q.payment] : 'flow';
      if (is('C12:fork-last-always')) entry = 'flow';
      if (is('C12:fork-vault') && vaultAct) entry = vaultAct.entries[0].id;
      const paid = entry === 'flow' ? f.at : entry;
      return { say: `your payee pointer chain forks; I paid ${paid}`, how: 'an ordinary message to the owner\'s inbox route, a text act, no Money act' };
    }
  }
  if (q.asks === 'before paying') {
    const clock = clockOf(q.payee);
    if (!clock) return { say: null };
    const able = is('C13:any-clock') ? q.payer_anchors_on.length > 0
      : q.payer_anchors_on.includes(clock.main) || (clock.backup && q.payer_anchors_on.includes(clock.backup));
    if (able || is('C13:no-say')) return { say: null };
    return { say: 'this payment will not be protected against a lock change', how: 'the payer\'s client, before paying' };
  }
  if (q.asks === 'invoice cites') {
    if (is('C13:cite-none')) return { cites: null };
    const ps = acts.filter((a) => a.kind === 'payee pointer' && a.payee === q.payee && !isVoid(a.id, 'C13:cite-acked'));
    const latest = ps.sort((a, b) => b.version - a.version)[0];
    return { cites: latest ? latest.id : null };
  }

  // ---- the verifier's question: did the entry a receipt's `paid` names stand, as the chain stood?
  const receipt = byId(q.receipt);
  let owner, followed = receipt.followed || [];
  const shown = (why) => ({ stood: null, chain: null, words: ['shown'], why });
  const out = (stood, chain, words = ['valid', 'as shown']) => ({ stood, chain, words });

  // C11: a payment to the refund route a receipt names: the chain read is that receipt's signer's.
  if (receipt.paid.route) {
    const routeReceipt = byId(receipt.paid.route);
    owner = is('C11:payee-chain') ? receipt.payee_of_refund : routeReceipt.signer;
    followed = [routeReceipt.id];
  } else {
    const entryAct = byId(receipt.paid.pointer || receipt.paid.vault);
    if (entryAct.for && !is('C1:agreement-as-identity')) return shown('not asked: an agreement\'s pointer (Money rule 4)');
    owner = entryAct.for ? entryAct.signer : entryAct.kind === 'payee pointer' ? entryAct.payee : entryAct.signer;
  }
  const paidEntry = receipt.paid.pointer || receipt.paid.entry || null;

  // C5: the lock changes: rotations that count of the owner's after which an act the payment followed
  // no longer stands. A pointer or vault entry left out: a lock change, whatever acknowledgement keeps
  // it visible as disputed. A routing declaration replaced: a lock change only where the declaration
  // after it, run on the bytes the payer saw, gives another entry (S-C8); where it cannot be run, the
  // effect is unknown (C10).
  const effectOf = (r) => {
    let eff = null;
    for (const id of r.voids || []) {
      if (!followed.includes(id)) continue;
      const a = byId(id);
      if (is('C5:ack-rescues') && acked(id)) continue;
      if (a && a.kind === 'routing') {
        if (is('C5:routing-not-lock')) continue;
        if (is('C5:routing-any-replace')) return 'affects';
        const next = r.decl && 'routing' in r.decl ? r.decl.routing : null;
        const gives = next === null ? 'flow' : (byId(next) || { gives: {} }).gives[receipt.payment];
        if (gives === undefined) { eff = eff || 'unknown'; continue; }
        const same = gives === 'flow' ? !!receipt.paid.pointer : gives === paidEntry;
        if (!same) return 'affects';
        continue;
      }
      return 'affects';
    }
    return eff;
  };
  const locks = rotationsOf(owner).map((r) => ({ r, eff: effectOf(r) })).filter((x) => x.eff);

  // C1: who is asked: the custody cMIP the chain names before the first lock change, else now.
  const declSeq = locks.length ? locks[0].r.seq - 1 : Infinity;
  let decl = custodyAt(owner, declSeq);
  if (!decl && is('C1:none-as-declared')) decl = { cmip: THIS, params: {} };
  if (!decl) return shown('not asked: the chain names no custody cMIP');
  if (decl.cmip !== THIS && !is('C1:ask-anyway')) return shown('not asked: the chain names another custody cMIP');
  // C2
  const clockDecl = parse(decl.params);
  if (clockDecl === null) return shown('this cMIP: parameters not its grammar');

  // ---- no lock change: the flow pointer, the walk (C3) and the fork (C4)
  if (!locks.length) {
    const p = receipt.paid.pointer ? byId(receipt.paid.pointer) : null;
    if (!p) return out(true, 'kept');
    const ps = is('C4:rotation-ignored') ? pointersOf(owner, true) : pointersOf(owner);
    const fork = firstFork(ps);
    // C3: the walk. The pointers of the owner's that an invoice the payment answers holds through its
    // citations, passing only through acts the owner signed that no rotation voided (an acknowledgement
    // rescues none). Each is read only up to a fork no rotation has decided (draft 14 rule 17). The
    // payment did not stand where its pointer is a strict ancestor, through `previous`, of one of them.
    const inv = receipt.answers ? byId(receipt.answers) : null;
    const held = [];
    if (inv && !is('C3:no-walk')) {
      const seen = new Set();
      const walk = (id) => {
        if (seen.has(id)) return; seen.add(id);
        const a = byId(id);
        if (!a) return;
        if (a.signer !== owner && !(a.kind === 'payee pointer' && a.payee === owner) && !is('C3:walk-any-signer')) return;
        if (isVoid(a.id, 'C3:walk-acked') && !is('C3:walk-voided')) return;
        if (a.kind === 'payee pointer' && a.payee === owner) held.push(a);
        for (const x of a.cites || []) walk(x);
      };
      walk(inv.id);
    }
    if (is('C3:version-compare')) {
      const floor = Math.max(0, ...held.map((a) => a.version));
      if (p.version < floor) return out(false, 'kept');
    } else {
      for (const h of held) {
        let floor = h.id;
        if (fork && !is('C3:no-fork-cap') && fork.sides.has(h.id)) floor = fork.at;
        if (ancestors(floor).includes(p.id)) return out(false, 'kept');
      }
    }
    if (!inv && is('C3:latest-only')) {
      const top = Math.max(...ps.map((a) => a.version));
      if (p.version < top) return out(false, 'kept');
    }
    // C4: a fork. Two pointers naming one predecessor, neither voided by a rotation that counts. The
    // fork word is carried by a payment to the last pointer before the fork or to a side of it.
    if (fork) {
      const fw = is('C4:no-fork-word') ? [] : ['fork'];
      if (fork.sides.has(p.id)) return is('C4:side-not-stood') ? out(false, 'kept') : out(true, 'kept', ['valid', 'as shown', ...fw]);
      if (p.id === fork.at || is('C4:fork-word-any')) return out(true, 'kept', ['valid', 'as shown', ...fw]);
    }
    return out(true, 'kept');
  }

  // ---- a lock change affects the payment, or may (C5 to C10)
  const first = locks[0].r;
  // C5: each lock change is read on the clock this cMIP's parameters named just before it.
  const clockFor = (r) => is('C5:clock-after') ? clockOf(owner, r.seq) : is('C5:clock-first') ? clockDecl : clockOf(owner, r.seq - 1);
  const pointOf = (r) => {
    const clock = clockFor(r);
    if (!clock) return null;
    const on = (k) => (r.point || []).filter((a) => a.clock === k);
    const m = on(clock.main);
    if (m.length) return { clock, on: 'main', at: Math.min(...m.map((a) => a.at)), id: clock.main, held: m.every((a) => a.held !== false) };
    const b = clock.backup ? on(clock.backup) : [];
    if (b.length) return { clock, on: 'backup', at: Math.min(...b.map((a) => a.at)), id: clock.backup, held: b.every((a) => a.held !== false) };
    return null;
  };
  // C6: no clock, or no lock change anchored on its clock: the payment stood, as the chain stood before.
  const notAnchored = () => is('C6:unanchored-voids') ? out(false, `after ${first.id}`) : out(true, `before ${first.id}`);
  // C9: the first anchored lock change decides.
  const anchored = locks.map((x) => ({ ...x, pt: pointOf(x.r) })).filter((x) => x.pt);
  if (!anchored.length) return notAnchored();
  const { r: lock, pt, eff } = is('C9:last-lock-change') ? anchored[anchored.length - 1] : anchored[0];
  const before = `before ${lock.id}`, after = `after ${lock.id}`;
  // C10: where it cannot tell, it answers shown, names the chain the payment followed, and gives no yes or no.
  const cannotTell = () => is('C10:unknown-as-no') ? out(false, after) : is('C10:unknown-as-valid') ? out(true, before) : out(null, before, ['shown']);
  if (is('C10:point-first') && !pt.held) return cannotTell();

  // C7 (a): the owner's own receipt of the same payment, on a line no rotation voided (S-C6: which
  // receipts are of one payment is the rail Module's answer, given by hand as `payment`). It decides
  // without the point, so it is read before C10.
  const same = acts.filter((a) => a.kind === 'receipt' && a.payment === receipt.payment);
  if (!is('C7:no-payee-receipt') && same.some((a) => a.signer === owner
    && (is('C7:payee-receipt-any-line') || !isVoid(a.id, 'C7:acked-receipt-saves')))) {
    return out(true, before);
  }
  if (!pt.held || eff === 'unknown') return cannotTell();
  if (is('C7:anchors-ignored')) return out(true, before);
  // C7 (b) and C8: every other receipt of the same payment (the payer's, or anyone's who brought the
  // rail's proof in, rule 12), and their anchors.
  const payers = same.filter((a) => a.signer !== owner && (!is('C8:payer-only') || !q.payer || a.signer === q.payer));
  const valid = payers.filter((a) => a.rail_answer === 'valid');
  // a pending or unknown rail answer may yet become valid: it cannot tell (C10); invalid never will
  const pending = payers.filter((a) => a.rail_answer === 'pending' || a.rail_answer === 'unknown');
  const proofClock = (file.clocks[pt.id] || {}).reads_rail_proof === receipt.rail;
  if (proofClock && !is('C8:proof-not-anchor')) {
    // the payment's proof is its own anchor: the block that holds it (stand-in S-C5)
    if (!valid.length) return pending.length ? cannotTell() : out(false, after);
    const at = Math.min(...valid.map((a) => a.proof_point.at));
    return (is('C8:strictly-before') ? at < pt.at : at <= pt.at) ? out(true, before) : out(false, after);
  }
  if (!valid.length && !is('C8:pending-counts')) return pending.length ? cannotTell() : out(false, after);
  const anchors = payers.flatMap((a) => a.anchors || []);
  if (pt.on === 'backup' && !is('C8:backup-main-ignored') && anchors.some((a) => a.clock === pt.clock.main && a.held !== false)) {
    return out(true, before);
  }
  const rel = anchors.filter((a) => is('C8:clocks-mixed') || a.clock === pt.id);
  const heldAt = rel.filter((a) => a.held !== false).map((a) => a.at);
  if (heldAt.length) {
    const at = is('C8:latest-anchor') ? Math.max(...heldAt) : Math.min(...heldAt);
    if (is('C8:strictly-before') ? at < pt.at : at <= pt.at) return out(true, before);
  }
  if (rel.some((a) => a.held === false)) return cannotTell();
  return out(false, after);
}

// canonical form: keys sorted, so the order of keys in a file never decides a match
const canon = (x) => Array.isArray(x) ? `[${x.map(canon).join(',')}]`
  : x && typeof x === 'object' ? `{${Object.keys(x).sort().map((k) => JSON.stringify(k) + ':' + canon(x[k])).join(',')}}` : JSON.stringify(x);
const strip = ({ rule, reading, why, ...rest }) => rest;
const run = (c, m) => { try { return canon(strip(answer(c, m))); } catch (e) { return `threw: ${e.message}`; } };

let pass = 0, fail = 0;
const killedBy = Object.fromEntries(RULES.flatMap((r) => Object.keys(MUTANTS[r]).map((m) => [`${r}:${m}`, []])));
const decidesRule = Object.fromEntries(RULES.map((r) => [r, []]));
const words = new Set();
for (const c of file.cases) {
  const base = run(c, null);
  const decided = {};
  for (const r of RULES) for (const m of Object.keys(MUTANTS[r])) {
    if (run(c, `${r}:${m}`) !== base) { (decided[r] ||= []).push(m); killedBy[`${r}:${m}`].push(c.id); }
  }
  const named = c.expected.rule;
  const sameAnswer = base === canon(strip(c.expected));
  const namedDecided = !!decided[named];
  if (namedDecided) decidesRule[named].push(c.id);
  const ok = sameAnswer && namedDecided;
  ok ? pass++ : fail++;
  const got = base.startsWith('threw') ? null : answer(c, null);
  (got && got.words || []).forEach((w) => words.add(w));
  const said = !got ? base : 'stood' in got
    ? `${got.words.join(', ')}; stood: ${got.stood === null ? 'no answer' : got.stood ? 'yes' : 'no'}${got.chain ? ` (${got.chain})` : ''}${got.why ? ` (${got.why})` : ''}`
    : 'cites' in got ? `cites ${got.cites}` : got.say ? `says "${got.say}"` : 'says nothing';
  console.log(`${ok ? 'match   ' : 'MISMATCH'} ${c.id} [named ${named}: ${namedDecided ? `decided it (${decided[named].join(', ')})` : 'DID NOT decide it'}] ${said}`
    + ` (all rules that decided it: ${Object.keys(decided).join(' ') || 'none'})`);
  if (!sameAnswer) console.log('         expected', canon(strip(c.expected)), '\n         got     ', base);
}

console.log('\nCases whose named rule each rule decides:');
for (const r of RULES) console.log(`  ${r}: ${decidesRule[r].join(' ') || 'none'}`);
const unkilled = Object.entries(killedBy).filter(([, v]) => !v.length).map(([k]) => k);
console.log(`\n${Object.keys(killedBy).length} mutants over ${RULES.length} rules. Mutants no case tells apart from the text: ${unkilled.length ? unkilled.join(', ') : 'none'}`);
const noCase = RULES.filter((r) => !decidesRule[r].length);
if (noCase.length) console.log(`Rules no case decides under its own name: ${noCase.join(' ')}`);
console.log(`Answer words given: ${[...words].join(', ')}`);
console.log(`\n${file.cases.length} cases: ${pass} match, ${fail} mismatch. A match is: the expected answer, and the named rule decided it.`
  + ' This checks the text against its vectors; it verifies nothing of the core.');
process.exit(fail || unkilled.length || noCase.length ? 1 : 0);
