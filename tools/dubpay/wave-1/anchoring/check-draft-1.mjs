#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// The checker of "The anchoring cMIP, draft 1" (reports/dubpay/wave-1/anchoring/anchoring-cmip-draft-1.md).
// It checks that the cMIP's text and its vectors agree, and nothing more: it applies the text's rules
// R1 to R23 (part 7) as code to each case of vectors-draft-1.json and compares the answer with the
// case's expected one. It is no verifier of the core: it checks no signature, no chain, no byte and no
// proof; a Module's word on a proof is a stand-in the case states ("module_answers"), and every act a
// case lists is trusted as held. The cMIP fills task 11 (Anchoring, Agreements') and task 23 (Kind)
// for the carrier. Built on the MIR's rewrite at MOR main f9875d9f (b863dcd4…), a draft, not a frozen
// core. Plain Node 18 or later, no dependency. DubPay wave 1 A, 29 December 2026.
//
// Which rule decided a case. Every rule has one or more "mutants": the rule removed, or changed into a
// reading another session could take (MUTANTS below, each in plain words). Each case runs once as the
// text says and once under each mutant alone. A rule decided the case where at least one of its
// mutants changes the answer. A case passes only where (1) its answer is the expected one and (2) its
// named rule is among the rules that decided it: a rule that could be removed without changing the
// answer of any case that names it is a rule the vectors do not test, and the checker says so.
//
// Run: node tools/dubpay/wave-1/anchoring/check-draft-1.mjs [path to vectors-draft-1.json]

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const path = process.argv[2] || resolve(here, '../../../../reports/dubpay/wave-1/anchoring/vectors-draft-1.json');
const file = JSON.parse(readFileSync(path, 'utf8'));
const THIS = file.cmip;
const MODULES = file.modules;
const RECORDS = file.records;

// The frame's words this cMIP may give (part 7), plus the two the vectors use for the verifier's own
// answer and for a task not asked (rule 22).
const FRAME_WORDS = new Set(['shown', 'not shown', 'unchecked']);
const OTHER_WORDS = new Set(['per anchoring', 'invalid', 'not asked']);

// Each rule's mutants: what "removed" or "changed" means for it, in plain words.
const MUTANTS = {
  R1: { 'module-only': 'the identifier names the Module alone: a pair with the same Module and other parameters is the Terms\' record' },
  R2: { 'relies-on-required': 'the Module must be named in the Terms\' relies_on, or the question is unchecked' },
  R3: { 'lenient-content': 'a content of any shape is read as a carrier where it holds an act, a point and a proof' },
  R4: { 'latest-stands': 'of two carriers for one act, the later point stands',
        'first-held': 'where the Module cannot order two points, the first carrier listed gives the point' },
  R5: { 'standing-required': 'a carrier counts only where its signer is a known party of the Terms',
        'read-anywhere': 'a carrier is read wherever it was fetched from, the keepers not asked',
        'carrier-counts': 'a carrier counts under the Terms as its signer\'s act, an attempt among them' },
  R6: { 'refs-as-anchoring': 'an act a carrier names in refs is anchored at the carrier\'s point',
        'refs-forbidden': 'a carrier that carries refs is not read as a carrier',
        'kind-dissolves': 'the kind declares that it would dissolve the agreement' },
  R7: { 'fill-any-socket': 'this cMIP answers from whatever socket names it, a condition socket among them' },
  R8: { 'ignore-need': 'a carrier within Terms that name no record is read and its kind\'s answer shown' },
  R9: { 'through-receipt': 'a payment is placed by the receipt\'s own carrier, not the Statement\'s' },
  R10: { 'any-module': 'a held Module is read whatever cMIP its field 5 names' },
  R11: { 'proof-not-read': 'every carrier is taken as entered, the Module\'s word not asked' },
  R12: { 'verifier-stated': 'the answer says the verifier stated the entry, the Module and its trusted party unnamed' },
  R13: { 'cross-record-order': 'two acts on two records are ordered by their points as numbers' },
  R14: { 'inclusive-count': 'a span counts both ends: b − a + 1',
         'count-anyway': 'a span is counted by this cMIP on any Module whose points happen to be numbers or pairs, the Module\'s words not asked',
         'no-span-unchecked': 'where the Module\'s words give no span the answer is unchecked, not not shown' },
  R15: { 'deadline-from-zero': 'a deadline written as a span is the span itself, not counted from the Terms\' own anchoring',
         'absolute-absence': 'where no act is anchored by a point, the answer says nothing came after, in place of as far as the record is read' },
  R16: { 'count-from-own': 'an act under Terms counts from its own point, the Terms\' later anchoring ignored' },
  R17: { 'pending-as-entered': 'a Module\'s pending is read as entered',
         'no-carrier-unchecked': 'where no carrier is held the answer is unchecked, not not shown' },
  R18: { 'module-missing-not-shown': 'a Module not held gives not shown, not unchecked',
         'cannot-tell-as-not-entered': 'a Module\'s cannot tell is read as not entered',
         'private-skipped': 'a private carrier not opened is passed over as if not held, and the act is not yet anchored' },
  R19: { 'order-by-act-id': 'two acts at one point the Module cannot order, with no knot, are ordered by their act ids',
         'no-within-point': 'the Module\'s order within a point is not asked; knots or not shown',
         'no-knot-at-point': 'at one point the Module cannot order, knots are not read: not shown',
         'later-first': 'of two points, the later is first' },
  R20: { 'ignore-record': 'a carrier for another record is read as if for the Terms\' record' },
  R21: { 'module-word-as-verifiers': 'the Module\'s own word is given as the verifier\'s answer',
         'strange-word-as-entered': 'a Module word this cMIP does not read, "valid" among them, is read as entered' },
  R22: { 'ask-anyway': 'under Terms that name no record the task is asked and answers not yet anchored',
         'ignore-5.9.6': 'a condition that leans on a record the Terms do not name is not noticed; the task is asked' },
  R23: { 'knot-as-anchoring': 'an act whose refs name the Terms is anchored at the Terms\' point' },
};
const RULES = Object.keys(MUTANTS);

// Helpers.
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const isUint = (x) => Number.isInteger(x) && x >= 0;
const byId = (acts) => Object.fromEntries(acts.map((a) => [a.id, a]));

// Rule 1: the identifier names the Module and its parameters: find the record whose pair the carrier carries.
function recordOf(pairIn, mut) {
  for (const [name, r] of Object.entries(RECORDS)) {
    if (mut === 'R1:module-only' ? r.module === pairIn.module : same({ module: r.module, params: r.params }, { module: pairIn.module, params: pairIn.params })) return name;
  }
  return null;
}

// Points: compare by the Module's words (rule 10): uint points by number; pairs by first item; labels not at all.
function cmpPoints(mod, a, b) {
  if (mod.compares === true && isUint(a) && isUint(b)) return a - b;
  if (mod.compares === 'by first item' && Array.isArray(a) && Array.isArray(b)) return a[0] - b[0];
  return null; // the Module cannot say
}

// Knots: B shown after A where a path of knots from B leads to A (the frame, §3; rules 5.8.1, 5.8.3, 5.8.4).
function knotFields(act) {
  const out = [];
  for (const f of ['terms', 'relies_on', 'settlement', 'resolves', 'continues', 'closing_pointer', 'bake_at', 'refs', 'for']) {
    const v = act[f];
    if (v === undefined) continue;
    if (Array.isArray(v)) out.push(...v.filter((x) => typeof x === 'string')); else if (typeof v === 'string') out.push(v);
  }
  if (Array.isArray(act.previous)) out.push(...act.previous);
  return out;
}
function shownAfter(acts, bId, aId) {
  const seen = new Set();
  const stack = [bId];
  while (stack.length) {
    const x = stack.pop();
    if (seen.has(x)) continue;
    seen.add(x);
    const act = acts[x];
    if (!act) continue;
    for (const k of knotFields(act)) { if (k === aId) return true; stack.push(k); }
  }
  return false;
}

// Rule 3: is this Statement a carrier of this cMIP, well formed?
function carrierContent(st, mut) {
  if (st.type !== 'Statement' || !Array.isArray(st.kind) || st.kind[0] !== THIS) return null;
  const c = st.content;
  if (Array.isArray(c) && c.length === 4 && c[0] && typeof c[0] === 'object' && typeof c[1] === 'string') return { record: c[0], act: c[1], point: c[2], proof: c[3] };
  if (mut === 'R3:lenient-content' && c && typeof c === 'object' && typeof c.act === 'string') return { record: c.record, act: c.act, point: c.point, proof: c.proof };
  return null;
}

// Rule 5 with 5.9.2 and 5.9.3's default: where the Terms name keepers, an act is read only where fetched from every keeper named.
function atKeepers(terms, act, mut) {
  if (!terms.keeper || mut === 'R5:read-anywhere') return true;
  const at = act.at || [];
  return terms.keeper.every((k) => at.includes(k));
}

// Rule 22 and rule 7: is the task asked at all under these Terms?
function gate(terms, c, mut) {
  if (!terms) return { answer: 'unchecked', lacking: 'the Terms are not held' };
  if (terms.condition && Array.isArray(terms.condition) && terms.condition[0] === THIS && mut !== 'R7:fill-any-socket') {
    return { answer: 'invalid', reason: 'Development rule 8: named in a socket of task 21, which it does not declare', names: [THIS, 'task 21'] };
  }
  if (terms.anchoring === undefined) {
    if (mut === 'R22:ask-anyway') return null;
    return { answer: 'not asked', reason: 'the Terms name no record (5.9.6); order by knots alone (5.8.3)' };
  }
  const params = terms.condition && Array.isArray(terms.condition) ? terms.condition[1] : null;
  if (params && typeof params === 'object' && params.record && params.record !== terms.anchoring && mut !== 'R22:ignore-5.9.6') {
    return { answer: 'invalid', reason: `5.9.6: the condition leans on ${params.record}, which the Terms do not name`, task_asked: false };
  }
  return null;
}

// Rules 10 and 18: the Module the record names, held and under this cMIP?
function moduleFor(terms, c, mut) {
  const rec = RECORDS[terms.anchoring];
  const name = rec.module;
  const held = (c.held_modules || []).includes(name);
  if (!held) return { fail: mut === 'R18:module-missing-not-shown' ? { answer: 'not shown', reason: `${name}, not held` } : { answer: 'unchecked', lacking: `${name}, not held` } };
  const mod = MODULES[name];
  if (mod.implements !== THIS && mut !== 'R10:any-module') return { fail: { answer: 'unchecked', lacking: `${name} works under ${mod.implements}, not under this cMIP` } };
  return { name, mod };
}

// Rules 3 to 6, 11, 16 to 18, 20, 21: the anchoring of one act under one Terms act.
function anchoringOf(c, acts, terms, actId, mut, depth = 0) {
  const gated = gate(terms, c, mut);
  if (gated) return gated;
  if (terms.anchoring === undefined) return { answer: 'not shown', qualifier: 'as anchored', reason: 'not yet anchored (mutant: asked under Terms that name no record)' };
  if (mut === 'R2:relies-on-required' && !(terms.relies_on || []).includes(RECORDS[terms.anchoring].module)) return { answer: 'unchecked', lacking: 'the Module is not named in relies_on' };
  const m = moduleFor(terms, c, mut);
  if (m.fail) return m.fail;
  const { name: modName, mod } = m;
  const target = acts[actId];
  // Rule 23 mutant: a knot to the Terms read as an anchoring.
  if (mut === 'R23:knot-as-anchoring' && target && (target.refs || []).includes(terms.id) && depth === 0) {
    const tp = anchoringOf(c, acts, terms, terms.id, mut, depth + 1);
    if (tp.answer === 'shown') return { answer: 'shown', qualifier: 'as anchored', record: terms.anchoring, point: tp.point, stated_by: modName, knot: 'read as an anchoring (mutant)' };
  }
  const mightShow = [], evidence = [], entered = [];
  let pending = null, notEntered = null, cannot = null, strange = null, perAnchoring = null, privateOne = null, termsMissing = null;
  for (const st of Object.values(acts)) {
    const cc = carrierContent(st, mut);
    if (!cc && st.type === 'Statement' && Array.isArray(st.kind) && st.kind[0] === THIS && st.terms === terms.id && JSON.stringify(st.content || null).includes(`"${actId}"`)) { mightShow.push(st.id); continue; }
    let anchors = cc && cc.act === actId;
    if (mut === 'R6:refs-as-anchoring' && cc && (st.refs || []).includes(actId)) anchors = true;
    if (!anchors) continue;
    if (st.terms !== terms.id) { if (!acts[st.terms]) termsMissing = st.id; continue; }
    if (st.held === 'private, not opened') { if (mut !== 'R18:private-skipped') privateOne = st.id; continue; }
    if (mut === 'R6:refs-forbidden' && st.refs && st.refs.length) continue;
    if (mut === 'R5:standing-required') {
      const known = terms.parties.filter((p) => p[0] === 0).map((p) => p[1]);
      if (!known.includes(st.signer)) continue;
    }
    if (!atKeepers(terms, st, mut)) { evidence.push(st.id); mightShow.push(st.id); continue; }
    const recName = mut === 'R20:ignore-record' ? terms.anchoring : recordOf(cc.record, mut);
    if (recName !== terms.anchoring) {
      // Rule 20: a carrier for another record.
      const otherMod = recName ? MODULES[RECORDS[recName].module] : null;
      const otherHeld = recName && (c.held_modules || []).includes(RECORDS[recName].module);
      const word = (c.module_answers || {})[cc.proof];
      if (otherHeld && word === 'entered') perAnchoring = { record: recName, point: cc.point };
      else perAnchoring = { record: recName || 'a record no held pair names', point: otherMod ? 'unchecked' : 'unchecked' };
      continue;
    }
    let word = (c.module_answers || {})[cc.proof];
    if (mut === 'R11:proof-not-read') word = 'entered';
    if (mut === 'R17:pending-as-entered' && word === 'pending') word = 'entered';
    if (mut === 'R18:cannot-tell-as-not-entered' && word === 'cannot tell') word = 'not entered';
    if (mut === 'R21:strange-word-as-entered' && word !== undefined && !['entered', 'not entered', 'pending', 'cannot tell'].includes(word)) word = 'entered';
    if (word === 'entered') entered.push({ id: st.id, point: cc.point, proof: cc.proof });
    else if (word === 'not entered') { notEntered = st.id; mightShow.push(st.id); }
    else if (word === 'pending') { pending = st.id; mightShow.push(st.id); }
    else if (word === 'cannot tell') cannot = st.id;
    else strange = { id: st.id, word };
  }
  if (termsMissing) return { answer: 'unchecked', lacking: `the Terms ${acts[termsMissing] ? acts[termsMissing].terms : ''} are not held` };
  if (privateOne && !entered.length) return { answer: 'unchecked', lacking: `${privateOne} is private and not opened` };
  if (cannot && !entered.length) return { answer: 'unchecked', lacking: `${modName} cannot tell: its source does not reach the point or cannot be read`, module_word: 'cannot tell' };
  if (strange && !entered.length) {
    if (mut === 'R21:module-word-as-verifiers') return { answer: strange.word, module_word: strange.word };
    return { answer: 'unchecked', lacking: `${modName} answered "${strange.word}", a word this cMIP does not read`, module_word: strange.word };
  }
  if (!entered.length) {
    if (!pending && !notEntered && !evidence.length && !perAnchoring && mut === 'R17:no-carrier-unchecked') return { answer: 'unchecked', lacking: 'no carrier' };
    const out = { answer: 'not shown', qualifier: 'as anchored', reason: 'not yet anchored', might_show: mightShow };
    if (evidence.length) out.evidence = evidence;
    if (pending) { out.module_word = 'pending'; out.stated_by = modName; }
    else if (notEntered) { out.module_word = 'not entered'; out.stated_by = modName; }
    if (perAnchoring) { out.per_anchoring = perAnchoring; out.counts_under_terms = 'nothing'; }
    if (target && (target.refs || []).includes(terms.id)) out.knot = `shown after ${terms.id}, from refs (5.8.4); a knot is no anchoring`;
    return out;
  }
  // Rule 4: one carrier per act per record; the earlier point stands.
  let point, pointsNamed;
  if (entered.length === 1) point = entered[0].point;
  else {
    const sorted = [...entered];
    let comparable = true;
    for (let i = 1; i < sorted.length; i++) if (cmpPoints(mod, sorted[0].point, sorted[i].point) === null) comparable = false;
    if (comparable) {
      sorted.sort((x, y) => cmpPoints(mod, x.point, y.point));
      point = mut === 'R4:latest-stands' ? sorted[sorted.length - 1].point : sorted[0].point;
    } else if (mut === 'R4:first-held') point = entered[0].point;
    else { point = 'not shown'; pointsNamed = entered.map((e) => e.point); }
  }
  const out = { answer: 'shown', qualifier: 'as anchored', record: terms.anchoring, point, stated_by: modName, module_word: 'entered', read_from: 'content', frame_word: true };
  if (mut === 'R21:module-word-as-verifiers') out.answer = 'entered';
  if (mut === 'R12:verifier-stated') { out.stated_by = 'the verifier'; }
  if (pointsNamed) out.points_named = pointsNamed;
  // Rule 16: for an act under the Terms, the Terms' own point beside it; the verifier counts from the later (5.9.5).
  if (actId !== terms.id && depth === 0) {
    const tp = anchoringOf(c, acts, terms, terms.id, mut, depth + 1);
    if (tp.answer === 'shown' && tp.point !== 'not shown') {
      out.terms_point = tp.point;
      const cmp = cmpPoints(mod, point, tp.point);
      out.counts_from = mut === 'R16:count-from-own' || cmp === null ? point : (cmp >= 0 ? point : tp.point);
    } else if (tp.answer === 'unchecked') { out.terms_point = 'unchecked'; out.counts_from = 'unchecked'; }
    else { out.terms_point = 'not yet anchored'; out.counts_from = mut === 'R16:count-from-own' ? point : 'not shown: the Terms are not yet anchored'; }
  }
  return out;
}

function termsOf(acts, actId) {
  const a = acts[actId];
  if (!a) return null;
  if (a.type === 'Terms') return a;
  if (a.terms) return acts[a.terms] || null;
  return null;
}

// Rules 13 and 19: the order of two acts.
function orderOf(c, acts, ids, mut) {
  const [aId, bId] = ids;
  const ta = termsOf(acts, aId), tb = termsOf(acts, bId);
  const ra = anchoringOf(c, acts, ta, aId, mut), rb = anchoringOf(c, acts, tb, bId, mut);
  for (const r of [ra, rb]) if (r.answer === 'unchecked' || r.answer === 'invalid' || r.answer === 'not asked') return { answer: r.answer, lacking: r.lacking || r.reason };
  if (ra.answer !== 'shown' || rb.answer !== 'shown') return { answer: 'not shown', reason: 'an act not yet anchored' };
  if (ra.record !== rb.record) {
    if (mut === 'R13:cross-record-order' && isUint(ra.point) && isUint(rb.point)) return { answer: 'shown', qualifier: 'as anchored', order: ra.point <= rb.point ? [aId, bId] : [bId, aId], ground: 'points of two records (mutant)' };
    return { answer: 'per anchoring', records: [ra.record, rb.record], order: 'none' };
  }
  const mod = MODULES[RECORDS[ra.record].module];
  const cmp = ra.point === 'not shown' || rb.point === 'not shown' ? null : cmpPoints(mod, ra.point, rb.point);
  if (cmp !== null && cmp !== 0) { const first = mut === 'R19:later-first' ? cmp > 0 : cmp < 0; return { answer: 'shown', qualifier: 'as anchored', order: first ? [aId, bId] : [bId, aId], ground: 'points' }; }
  if (cmp === 0 && mod.orders_within_point && mut !== 'R19:no-within-point') {
    const pos = c.module_positions || {};
    const pa = pos[findProof(acts, ta, aId)], pb = pos[findProof(acts, tb, bId)];
    if (isUint(pa) && isUint(pb) && pa !== pb) return { answer: 'shown', qualifier: 'as anchored', order: pa < pb ? [aId, bId] : [bId, aId], ground: 'the Module\'s order within the point' };
  }
  if (mut !== 'R19:no-knot-at-point') {
    if (shownAfter(acts, bId, aId)) return { answer: 'shown', qualifier: 'none', order: [aId, bId], ground: 'knot' };
    if (shownAfter(acts, aId, bId)) return { answer: 'shown', qualifier: 'none', order: [bId, aId], ground: 'knot' };
  }
  if (mut === 'R19:order-by-act-id') return { answer: 'shown', qualifier: 'as anchored', order: aId < bId ? [aId, bId] : [bId, aId], ground: 'act ids (mutant)' };
  return { answer: 'not shown', reason: 'one point; the Module does not order within it; no knot' };
}
function findProof(acts, terms, actId) {
  for (const st of Object.values(acts)) { const cc = carrierContent(st); if (cc && cc.act === actId && st.terms === terms.id) return cc.proof; }
  return null;
}

// Rule 14: the span.
function spanOf(c, acts, terms, from, to, mut) {
  const gated = gate(terms, c, mut); if (gated) return gated;
  const m = moduleFor(terms, c, mut); if (m.fail) return m.fail;
  const { name, mod } = m;
  const counted = mod.point_kind === 'uint' && mod.margin === 'none';
  if (counted || (mut === 'R14:count-anyway' && mod.span !== 'count')) {
    const a = Array.isArray(from) ? from[0] : from, b = Array.isArray(to) ? to[0] : to;
    if (!isUint(a) || !isUint(b)) return { answer: 'not shown', reason: `${name} gives no span` };
    if (b < a) return { answer: 'not shown', reason: 'the first point is after the second' };
    return { answer: 'shown', qualifier: 'as anchored', span: mut === 'R14:inclusive-count' ? b - a + 1 : b - a, counted_by: THIS };
  }
  if (mod.span === 'module') return { answer: 'shown', qualifier: 'as anchored', span: `the Module's: ${mod.span_words}`, counted_by: name };
  if (mut === 'R14:no-span-unchecked') return { answer: 'unchecked', lacking: `${name} gives no span` };
  return { answer: 'not shown', reason: `${name} gives no span` };
}

// Rule 15: a deadline as a span from the Terms' own anchoring, and the record's reach.
function deadlineOf(c, acts, terms, span, actId, mut) {
  const tp = anchoringOf(c, acts, terms, terms.id, mut);
  if (tp.answer !== 'shown' && mut !== 'R15:deadline-from-zero') return tp.answer === 'not shown' ? { answer: 'not shown', qualifier: 'as anchored', reason: 'not yet anchored', of: terms.id } : tp;
  const base = mut === 'R15:deadline-from-zero' ? 0 : tp.point;
  if (!isUint(base) || !isUint(span)) return { answer: 'not shown', reason: 'no count on this Module' };
  const deadline = base + span;
  const ra = anchoringOf(c, acts, terms, actId, mut);
  if (ra.answer !== 'shown') return { ...ra, deadline_point: deadline };
  return { answer: 'shown', qualifier: 'as anchored', deadline_point: deadline, act_point: ra.point, met: ra.point <= deadline };
}
function reachOf(c, acts, terms, by, ids, mut) {
  const gated = gate(terms, c, mut); if (gated) return gated;
  const m = moduleFor(terms, c, mut); if (m.fail) return m.fail;
  const reach = (c.reach || {})[m.name];
  if (reach === undefined) return { answer: 'not shown', reason: `${m.name} gives no reach` };
  const anchoredBy = ids.filter((id) => { const r = anchoringOf(c, acts, terms, id, mut); return r.answer === 'shown' && isUint(r.point) && r.point <= by; });
  if (anchoredBy.length) return { answer: 'shown', qualifier: 'as anchored', reach, anchored_by: anchoredBy, stated_by: m.name };
  return { answer: 'not shown', qualifier: 'as anchored', reach, anchored_by: [], absence: mut === 'R15:absolute-absence' ? 'nothing came after' : 'as far as the record is read', stated_by: m.name };
}

// Rule 9: a payment's place, through the Statement naming its receipt.
function paymentPlace(c, acts, receiptId, mut) {
  if (mut === 'R9:through-receipt') {
    for (const st of Object.values(acts)) { const cc = carrierContent(st); if (cc && cc.act === receiptId) { const t = acts[st.terms]; const r = anchoringOf(c, acts, t, receiptId, mut); return r.answer === 'shown' ? { answer: 'shown', qualifier: 'as anchored', through: receiptId, point: r.point } : r; } }
  }
  const st = Object.values(acts).find((a) => a.type === 'Statement' && a.settlement === receiptId);
  if (!st) return { answer: 'not shown', reason: 'no Statement names the receipt in settlement' };
  const r = anchoringOf(c, acts, acts[st.terms], st.id, mut);
  if (r.answer !== 'shown') return r;
  return { answer: 'shown', qualifier: 'as anchored', through: st.id, point: r.point };
}

// Rules 5, 6 and 8: what a carrier counts for, and what the kind declares.
function countsUnderTerms(c, acts, carrierId, mut) {
  const st = acts[carrierId];
  if (!st || !carrierContent(st)) return { answer: 'not shown', reason: 'not a carrier' };
  if (mut === 'R5:carrier-counts') return { answer: 'shown', counts_under_terms: `${st.signer}'s act under the Terms`, attempt: true };
  return { answer: 'shown', counts_under_terms: 'nothing', attempt: false };
}
function kindOf(c, acts, carrierId, mut) {
  const st = acts[carrierId];
  const terms = st ? acts[st.terms] : null;
  if (!terms) return { answer: 'unchecked', lacking: 'the Terms are not held' };
  if (terms.anchoring === undefined && mut !== 'R8:ignore-need') return { answer: 'not shown', need: 'a record (Terms field 9)' };
  return { answer: 'shown', states: 'the act named in content is entered in the record named in content at the point named, with the proof', dissolves: mut === 'R6:kind-dissolves', contest: false, read_by: [THIS] };
}
function whoStated(c, acts, actId, mut) {
  const terms = termsOf(acts, actId);
  const r = anchoringOf(c, acts, terms, actId, mut);
  if (r.answer !== 'shown') return r;
  const mod = MODULES[r.stated_by];
  return { answer: 'shown', qualifier: 'as anchored', stated_by: r.stated_by, trusted_party: mod ? mod.trusted_party : 'unnamed' };
}

function run(c, mut = null) {
  const acts = byId(c.acts);
  const q = c.question;
  switch (q.ask) {
    case 'anchoring': return anchoringOf(c, acts, termsOf(acts, q.act), q.act, mut);
    case 'order': return orderOf(c, acts, q.acts, mut);
    case 'span': return spanOf(c, acts, acts[q.terms], q.from, q.to, mut);
    case 'deadline': return deadlineOf(c, acts, acts[q.terms], q.span, q.act, mut);
    case 'reach': return reachOf(c, acts, acts[q.terms], q.by, q.acts, mut);
    case 'payment_place': return paymentPlace(c, acts, q.receipt, mut);
    case 'counts_under_terms': return countsUnderTerms(c, acts, q.act, mut);
    case 'kind': return kindOf(c, acts, q.act, mut);
    case 'who_stated': return whoStated(c, acts, q.act, mut);
    default: return { answer: 'unchecked', lacking: `unknown question ${q.ask}` };
  }
}

// Compare: every key the expected answer states must be in the answer with the same value.
function matches(expected, got) {
  for (const [k, v] of Object.entries(expected)) {
    if (k === 'qualifier' && v === 'none') { if (got.qualifier !== undefined && got.qualifier !== 'none') return false; continue; }
    if (!same(got[k], v)) return false;
  }
  return true;
}
function wordOk(got) { return FRAME_WORDS.has(got.answer) || OTHER_WORDS.has(got.answer); }

let match = 0;
const decidedBy = {};
const killed = Object.fromEntries(RULES.flatMap((r) => Object.keys(MUTANTS[r]).map((m) => [`${r}:${m}`, []])));
const problems = [];
for (const c of file.cases) {
  const got = run(c);
  const ok = matches(c.expected, got) && wordOk(got);
  const decided = new Set();
  for (const r of RULES) for (const m of Object.keys(MUTANTS[r])) {
    const alt = run(c, `${r}:${m}`);
    if (!same(alt, got)) { decided.add(r); killed[`${r}:${m}`].push(c.id); }
  }
  const named = decided.has(c.rule);
  const pass = ok && named;
  if (pass) match++;
  else problems.push(`${c.id}: ${ok ? '' : 'answer differs: got ' + JSON.stringify(got)} ${named ? '' : `rule ${c.rule} did not decide it (decided: ${[...decided].join(', ') || 'none'})`}`);
  decidedBy[c.id] = [...decided];
  console.log(`${c.id} ${pass ? 'match' : 'MISMATCH'}  ${got.answer}${got.qualifier && got.qualifier !== 'none' ? ', ' + got.qualifier : ''}${got.point !== undefined ? ', point ' + JSON.stringify(got.point) : ''}${got.reason ? ' (' + got.reason + ')' : ''}  [${c.rule}; decided by ${decidedBy[c.id].join(' ')}]`);
}
console.log(`\n${file.cases.length} cases, ${match} match`);
if (problems.length) { console.log('\nProblems:'); for (const p of problems) console.log('  ' + p); }
const unkilled = Object.entries(killed).filter(([, v]) => !v.length).map(([k]) => k);
const rulesTested = RULES.filter((r) => Object.keys(MUTANTS[r]).some((m) => killed[`${r}:${m}`].length));
console.log(`${Object.keys(killed).length} mutants over ${RULES.length} rules`);
console.log(`Rules with a mutant some case tells apart from the text: ${rulesTested.length} of ${RULES.length}. Mutants no case tells apart: ${unkilled.length ? unkilled.join(', ') : 'none'}`);
process.exit(problems.length || unkilled.length ? 1 : 0);
