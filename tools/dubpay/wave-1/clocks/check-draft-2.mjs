#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// The checker of the two clock Modules under "The anchoring cMIP, draft 1": "Module: Bitcoin clock, draft 5"
// (modules/module-bitcoin-clock-draft-5.md) and "Module: Timestamp clock, draft 4"
// (modules/module-clock-timestamp-draft-4.md). It checks that the two texts and their vectors
// (reports/dubpay/wave-1/clocks/vectors-draft-2.json) agree, and nothing more: it applies each Module's rules,
// B1 to B12 and T1 to T12, as code to each case and compares the answer with the case's expected one, in the
// Module's own words. It is no verifier of the core: it checks no signature, no chain, no header, no tweak, no
// hash and no proof bytes. A proof's truth is a stand-in the case states ("proofs": what the Module's checks
// would find in the bytes), a header chain is a list of test names the case hands, and a server's identity chain
// is a list of the keys it bound. The two Modules serve task 11 (Anchoring, Agreements') through the cMIP, and
// their proofs ride in the carrier the cMIP defines under task 23 (Kind). Built on the anchoring cMIP's draft 1
// (claude/dubpay-w1-a-anchoring-cmip, ecedcf2), on the MIR's rewrite at MOR main 53c5ada3 (c8d255fd…): a draft
// on a draft, not a frozen core. Plain Node 18 or later, no dependency. DubPay wave 1 C, 30 December 2026, from
// check-draft-1.mjs (wave 1 B): its rules and mutants kept, the cases and readings of the answers of 30 December added.
//
// "then", beside a case, is the verifier's next step under the core's own sentence (Agreements, 5.9.5). It is no part
// of a Module's answer: the checker checks only that it names the verifier, the rule and the sentence.
//
// Mutants. Every rule has one or more "mutants": the rule removed, or changed into a reading another session
// could take (MUTANTS below, each in plain words). Each case runs once as the texts say and once under each
// mutant of the rule it names; a mutant is told apart where at least one case naming the rule answers
// differently under it. Then, for every rule, the expected answer of one case naming it is flipped and the
// checker confirms that it reports a mismatch. The checker fails where a case does not match, where a rule has
// no case, where a mutant no case tells apart, or where a flipped expectation still passes.
//
// Run: node tools/dubpay/wave-1/clocks/check-draft-2.mjs [path to vectors-draft-2.json]

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const path = process.argv[2] || resolve(here, '../../../../reports/dubpay/wave-1/clocks/vectors-draft-2.json');
const file = JSON.parse(readFileSync(path, 'utf8'));
const MODULES = file.modules;
const RECORDS = file.records;
const CHAINS = file.chains;
const SERVER_CHAINS = file.server_chains;
const PROOFS = file.proofs;
const PUBLICATIONS = file.publications;

const BTC = 'mod-bitcoin-clock-draft-5';
const TS = 'mod-timestamp-clock-draft-4';
const DEPTH = 6; // rule B10

// The words a Module may give (the cMIP, rule 11), the order words (rule 19), and the checker's own two.
const MODULE_WORDS = new Set(['entered', 'not entered', 'cannot tell', 'pending', 'ordered', 'not ordered', 'no order', 'earlier', 'span', 'no span', 'reach', 'no margin', 'not an anchoring']);
const CHECKER_WORDS = new Set(["not this Module's answer", "the client's own ordering"]);

// Each rule's mutants, in plain words: a reading another session could take, or the rule removed.
const MUTANTS = {
  B1: { 'order-by-time': 'two points are compared by their blocks\' times, not by height' },
  B2: { 'network-not-checked': 'a chain of any network is read as the record\'s',
        'cross-network-order': 'two entries on two networks are ordered by height as if on one record' },
  B3: { 'leaf-not-checked': 'the leaf\'s place under the root is not read: any proof with a transaction in the block is an entry' },
  B4: { 'position-not-checked': 'the transaction\'s position in the block is not read',
        'lenient-form': 'a proof not in its form answers cannot tell, not not entered' },
  B5: { 'no-chain-not-entered': 'with no chain handed the answer is not entered, not cannot tell',
        'short-chain-pending': 'a chain that does not reach the point answers pending, not cannot tell',
        'unchained-read': 'headers that do not chain are read all the same',
        'source-unnamed': 'the answer names no trusted party' },
  B6: { 'other-block-cannot-tell': 'another block at the height answers cannot tell, not not entered' },
  B7: { 'reach-less-depth': 'the reach is the tip less five, not the tip' },
  B8: { 'no-position-order': 'two entries in one block are not ordered',
        'order-within-tx-by-leaf': 'two entries in one transaction are ordered by their leaf index',
        'order-pending-too': 'a pending entry is ordered as if entered' },
  B9: { 'inclusive-span': 'a span counts both ends: b - a + 1',
        'span-either-way': 'a span is counted whichever point is first' },
  B10: { 'depth-one': 'an entry counts at a depth of one',
         'depth-seven': 'an entry counts at a depth of seven',
         'keep-counted': 'an entry once counted stays counted after a rewrite',
         'module-says-unanchored': 'the Module itself answers unanchored after a rewrite, and not the verifier' },
  B11: { 'margin-one-block': 'a point has a margin of one block' },
  B12: { 'naming-anchors': 'an act that names a block in its bytes is entered in it' },
  T1: { 'fractional-points': 'a point need not be a whole number of seconds' },
  T2: { 'any-signer': 'the signer is not checked against the server\'s chain: any valid signature is the server\'s',
        'records-pooled': 'a carrier of another server\'s record is read as this record\'s' },
  T3: { 'time-not-bound': 'the signature is over the act id alone; the point is not what the server signed',
        'stamp-act-anchors': 'the server\'s stamp act enters the acts it names, with no carrier' },
  T4: { 'lenient-form': 'a proof not in its form answers cannot tell, not not entered',
        'stamp-act-read-as-proof': 'a stamp act\'s id and a place in it is read as a proof' },
  T5: { 'no-chain-not-entered': 'with no chain of the server handed the answer is not entered, not cannot tell',
        'other-identity-read': 'another identity\'s chain is read as the server\'s' },
  T6: { 'signature-not-checked': 'the signature is not checked: a well-formed proof by a key of the server is an entry' },
  T7: { 'reach-over-acts-only': 'a stamp over no act gives no reach',
        'reach-zero-without-stamps': 'with no stamp handed the reach is zero, not cannot tell' },
  T8: { 'same-second-by-act-id': 'two stamps at one second are ordered by act id',
        'cross-server-by-time': 'two servers\' stamps are ordered by time as if on one record' },
  T9: { 'inclusive-span': 'a span counts both ends: b - a + 1' },
  T10: { 'current-key-only': 'only the key the chain binds as current counts: a rotation or an end ends the stamps under the old key',
         'old-key-only-earlier-times': 'a stamp under a replaced key counts only at a time before the server\'s stamps under a later key',
         'end-ends-stamps': 'the server\'s end ends its stamps, a rotation does not',
         'facts-left-out': 'the rotation or the end is not given beside the answer',
         'uncounted-key-read': 'a key bound by a rotation that no longer counts is read all the same' },
  T11: { 'margin-one-second': 'a point has a margin of one second' },
  T12: { 'naming-anchors': 'an act that names a stamp or the server in its bytes is entered',
         'feed-core-answer': 'a feed sorted by the server\'s stamps outside any Terms is an answer of the record' }
};

const is = (mut, name) => mut === name;

// ---- The Bitcoin clock, rules B1 to B12 ----

function readChain(c, mut) {
  const name = c.handed.chain;
  if (!name) return { err: 'no chain handed' };
  const chain = CHAINS[name];
  const rec = RECORDS[c.record];
  if (chain.network !== rec.params.network && !is(mut, 'network-not-checked')) return { err: 'the chain handed is another network\'s' };
  const blocks = chain.blocks;
  for (let i = 1; i < blocks.length; i++) {
    const ok = blocks[i].prev === blocks[i - 1].hash && blocks[i].height === blocks[i - 1].height + 1;
    if (!ok && !is(mut, 'unchained-read')) return { err: 'the chain handed cannot be read' };
  }
  return { blocks, tip: blocks[blocks.length - 1], at: h => blocks.find(b => b.height === h) };
}

function trustedB(c, mut) {
  if (is(mut, 'source-unnamed')) return undefined;
  return c.handed.header_source || undefined;
}

function entryB(c, carrier, mut) {
  if (carrier.record !== c.record) return { answer: "not this Module's answer", reason: 'another record' };
  const chain = readChain(c, mut);
  const trusted = trustedB(c, mut);
  if (chain.err) {
    if (chain.err === 'no chain handed' && is(mut, 'no-chain-not-entered')) return { answer: 'not entered', reason: chain.err, trusted };
    return { answer: 'cannot tell', reason: chain.err };
  }
  const [height, hash] = carrier.point;
  if (height > chain.tip.height) {
    if (is(mut, 'short-chain-pending')) return { answer: 'pending', point: carrier.point, trusted };
    return { answer: 'cannot tell', reason: 'the chain handed does not reach the point' };
  }
  const proof = PROOFS[carrier.proof];
  if (proof.form !== 'well-formed') {
    if (is(mut, 'lenient-form')) return { answer: 'cannot tell', reason: 'the proof cannot be read' };
    return { answer: 'not entered', reason: 'the proof shows no entry', trusted };
  }
  const block = chain.at(height);
  if (block.hash !== hash || proof.block.hash !== hash) {
    if (is(mut, 'keep-counted') && c.handed.earlier_answer_on_old_chain === 'entered') return { answer: 'entered', point: carrier.point, trusted };
    if (is(mut, 'module-says-unanchored') && c.handed.earlier_answer_on_old_chain === 'entered') return { answer: 'unanchored', trusted };
    if (is(mut, 'other-block-cannot-tell')) return { answer: 'cannot tell', reason: 'the block is not on the chain followed' };
    return { answer: 'not entered', reason: 'the block is not on the chain followed', trusted };
  }
  const leafOk = proof.act === carrier.act && proof.leaf_to_root === 'passes' && proof.root_in_output === 'passes';
  if (!leafOk && !is(mut, 'leaf-not-checked')) return { answer: 'not entered', reason: 'the leaf is not under the root', trusted };
  const posOk = block.txs[proof.block.index] === proof.tx && proof.block.path_to_root === 'passes';
  if (!posOk && !is(mut, 'position-not-checked')) return { answer: 'not entered', reason: 'the transaction is not at that position in the block', trusted };
  const depth = chain.tip.height - height + 1;
  const need = is(mut, 'depth-one') ? 1 : is(mut, 'depth-seven') ? 7 : DEPTH;
  if (depth < need) return { answer: 'pending', point: carrier.point, depth, trusted };
  return { answer: 'entered', point: carrier.point, trusted };
}

function orderB(c, mut) {
  const [x, y] = c.carriers;
  if (x.record !== y.record && !is(mut, 'cross-network-order')) return { answer: "not this Module's answer", reason: 'two records' };
  const ex = entryB({ ...c, record: x.record }, x, mut);
  const ey = entryB({ ...c, record: y.record }, y, mut);
  for (const [car, e] of [[x, ex], [y, ey]]) {
    const ok = e.answer === 'entered' || (e.answer === 'pending' && is(mut, 'order-pending-too'));
    if (!ok) return { answer: 'no order', reason: `${car.act}: ${e.answer}` };
  }
  const chain = readChain(c, mut);
  const keyOf = car => (is(mut, 'order-by-time') && chain.at ? (chain.at(car.point[0]) || { time: 0 }).time : car.point[0]);
  const kx = keyOf(x), ky = keyOf(y);
  if (kx !== ky) return { answer: 'ordered', first: kx < ky ? x.act : y.act, by: is(mut, 'order-by-time') ? 'time' : 'height' };
  const px = PROOFS[x.proof], py = PROOFS[y.proof];
  if (px.tx === py.tx) {
    if (is(mut, 'order-within-tx-by-leaf')) return { answer: 'ordered', first: px.index < py.index ? x.act : y.act, by: 'leaf index' };
    return { answer: 'not ordered', reason: 'one transaction: one point and one position' };
  }
  if (is(mut, 'no-position-order')) return { answer: 'not ordered', reason: 'one block' };
  return { answer: 'ordered', first: px.block.index < py.block.index ? x.act : y.act, by: 'position in the block' };
}

function compareB(c, mut) {
  const [p, q] = c.question.points;
  if (is(mut, 'margin-one-block') && Math.abs(p[0] - q[0]) <= 1) return { answer: 'same point' };
  return { answer: 'earlier', point: p[0] <= q[0] ? p : q };
}

function spanB(c, mut) {
  const a = c.question.from[0], b = c.question.to[0];
  if (a > b && !is(mut, 'span-either-way')) return { answer: 'no span', reason: 'the first point is after the second' };
  const count = Math.abs(b - a) + (is(mut, 'inclusive-span') ? 1 : 0);
  return { answer: 'span', count, unit: 'blocks' };
}

function reachB(c, mut) {
  const chain = readChain(c, mut);
  if (chain.err) return { answer: 'cannot tell', reason: chain.err };
  const tip = is(mut, 'reach-less-depth') ? chain.at(chain.tip.height - (DEPTH - 1)) || chain.tip : chain.tip;
  return { answer: 'reach', point: [tip.height, tip.hash], trusted: trustedB(c, mut) };
}

function marginB(c, mut) { return is(mut, 'margin-one-block') ? { answer: 'margin', blocks: 1 } : { answer: 'no margin' }; }

function knotB(c, mut) {
  if (is(mut, 'naming-anchors')) return { answer: 'entered', point: c.act.refs[0] };
  return { answer: 'not an anchoring', reason: 'no carrier: a naming is a knot or a reference' };
}

// ---- The timestamp clock, rules T1 to T12 ----

function readServerChain(c, mut) {
  const name = c.handed.server_chain;
  if (!name) return { err: 'no chain of the server handed' };
  const chain = SERVER_CHAINS[name];
  const rec = RECORDS[c.record];
  if (chain.identity !== rec.params.server && !is(mut, 'other-identity-read')) return { err: 'the chain handed is another identity\'s' };
  if (is(mut, 'current-key-only')) return { chain, keys: [chain.current_key].filter(Boolean) };
  if (is(mut, 'uncounted-key-read')) return { chain, keys: [...chain.keys_bound, ...(chain.keys_no_longer_bound || [])] };
  return { chain, keys: chain.keys_bound };
}

function stampOk(stamp, keys, mut) {
  const signerOk = keys.includes(stamp.signer_key) || is(mut, 'any-signer');
  const sigOk = stamp.signature_verifies === true || is(mut, 'signature-not-checked');
  return signerOk && sigOk;
}

function entryT(c, carrier, mut) {
  if (carrier.record !== c.record && !is(mut, 'records-pooled')) return { answer: "not this Module's answer", reason: 'another record' };
  const sc = readServerChain(c, mut);
  const trusted = RECORDS[c.record].params.server;
  if (sc.err) {
    if (sc.err === 'no chain of the server handed' && is(mut, 'no-chain-not-entered')) return { answer: 'not entered', reason: sc.err, trusted };
    return { answer: 'cannot tell', reason: sc.err };
  }
  const proof = PROOFS[carrier.proof];
  if (is(mut, 'stamp-act-read-as-proof') && proof.stamp_act) {
    const p = PUBLICATIONS[proof.stamp_act];
    if (p.acts.includes(carrier.act) && p.time === carrier.point) return { answer: 'entered', point: carrier.point, trusted };
  }
  const wholePoint = Number.isInteger(carrier.point) || is(mut, 'fractional-points');
  const formOk = typeof proof.form === 'string' && proof.form.startsWith('well-formed');
  if (!wholePoint || !formOk) {
    if (is(mut, 'lenient-form') && !formOk) return { answer: 'cannot tell', reason: 'the proof cannot be read' };
    return { answer: 'not entered', reason: 'the proof shows no entry', trusted };
  }
  const pairOk = proof.act === carrier.act && (proof.time === carrier.point || is(mut, 'time-not-bound'));
  if (!pairOk || !stampOk(proof, sc.keys, mut)) return { answer: 'not entered', reason: 'no key of the server signed it', trusted };
  if (is(mut, 'end-ends-stamps') && sc.chain.ended) return { answer: 'not entered', reason: 'the server has ended', trusted };
  if (is(mut, 'old-key-only-earlier-times')) {
    const place = k => sc.keys.indexOf(k);
    const later = (c.handed.stamps || []).filter(s => stampOk(s, sc.keys, mut) && place(s.signer_key) > place(proof.signer_key));
    if (later.some(s => s.time <= proof.time)) return { answer: 'not entered', reason: 'the key was already replaced at that time', trusted };
  }
  const out = { answer: 'entered', point: carrier.point, trusted };
  if (is(mut, 'facts-left-out')) return out;
  if (sc.chain.ended) out.note = 'the server has ended';
  else if (proof.signer_key !== sc.chain.current_key) out.note = 'the server has rotated since';
  return out;
}

function orderT(c, mut) {
  const [x, y] = c.carriers;
  if (x.record !== y.record && !is(mut, 'cross-server-by-time')) return { answer: "not this Module's answer", reason: 'two records' };
  const ex = entryT({ ...c, record: x.record }, x, mut);
  const ey = entryT({ ...c, record: y.record }, y, mut);
  for (const [car, e] of [[x, ex], [y, ey]]) if (e.answer !== 'entered') return { answer: 'no order', reason: `${car.act}: ${e.answer}` };
  if (x.point !== y.point) return { answer: 'ordered', first: x.point < y.point ? x.act : y.act, by: 'time' };
  if (is(mut, 'same-second-by-act-id')) return { answer: 'ordered', first: x.act < y.act ? x.act : y.act, by: 'act id' };
  return { answer: 'not ordered', reason: 'one second: one point' };
}

function compareT(c, mut) {
  const [p, q] = c.question.points;
  if (is(mut, 'margin-one-second') && Math.abs(p - q) <= 1) return { answer: 'same point' };
  return { answer: 'earlier', point: Math.min(p, q) };
}

function spanT(c, mut) {
  const a = c.question.from, b = c.question.to;
  if (a > b) return { answer: 'no span', reason: 'the first point is after the second' };
  return { answer: 'span', count: b - a + (is(mut, 'inclusive-span') ? 1 : 0), unit: 'seconds' };
}

function reachT(c, mut) {
  const sc = readServerChain(c, mut);
  if (sc.err) return { answer: 'cannot tell', reason: sc.err };
  const trusted = RECORDS[c.record].params.server;
  let stamps = (c.handed.stamps || []).filter(s => stampOk(s, sc.keys, mut));
  if (is(mut, 'reach-over-acts-only')) stamps = stamps.filter(s => s.act !== null);
  if (!stamps.length) {
    if (is(mut, 'reach-zero-without-stamps')) return { answer: 'reach', point: 0, trusted };
    return { answer: 'cannot tell', reason: 'no stamp of the server handed' };
  }
  return { answer: 'reach', point: Math.max(...stamps.map(s => s.time)), trusted };
}

function marginT(c, mut) { return is(mut, 'margin-one-second') ? { answer: 'margin', seconds: 1 } : { answer: 'no margin' }; }

function knotT(c, mut) {
  if (is(mut, 'naming-anchors')) return { answer: 'entered', point: 'the time named' };
  return { answer: 'not an anchoring', reason: 'no carrier: a naming is a knot or a reference' };
}

// The stamp act, the one act type field 3 lists (rule T3): read here for what it lists, never for an entry.
function publicationT(c, mut) {
  const p = PUBLICATIONS[c.handed.publication];
  const ours = p.spec === TS && !!MODULES[TS].act_types[p.type] && p.signer === RECORDS[c.record].params.server;
  const listed = ours && p.acts.includes(c.question.act) ? { act: c.question.act, time: p.time } : undefined;
  if (is(mut, 'stamp-act-anchors') && listed) return { answer: 'entered', point: p.time };
  return { answer: 'not an anchoring', reason: 'no carrier: the stamp act is the server\'s publication, not a proof', listed };
}

function feedT(c, mut) {
  if (is(mut, 'feed-core-answer')) return { answer: 'ordered by the record' };
  if (c.question.terms === null) return { answer: "the client's own ordering", reason: 'no Terms name the record: no task asked' };
  return { answer: 'ordered by the record' };
}

// ---- Running a case ----

function run(c, mut = null) {
  const ask = c.question.ask;
  if (c.module === BTC) {
    if (ask === 'entry') return entryB(c, c.carrier, mut);
    if (ask === 'order') return orderB(c, mut);
    if (ask === 'compare') return compareB(c, mut);
    if (ask === 'span') return spanB(c, mut);
    if (ask === 'reach') return reachB(c, mut);
    if (ask === 'margin') return marginB(c, mut);
    if (ask === 'knot') return knotB(c, mut);
  }
  if (c.module === TS) {
    if (ask === 'entry') return entryT(c, c.carrier, mut);
    if (ask === 'order') return orderT(c, mut);
    if (ask === 'compare') return compareT(c, mut);
    if (ask === 'span') return spanT(c, mut);
    if (ask === 'reach') return reachT(c, mut);
    if (ask === 'margin') return marginT(c, mut);
    if (ask === 'knot') return knotT(c, mut);
    if (ask === 'feed') return feedT(c, mut);
    if (ask === 'publication') return publicationT(c, mut);
  }
  throw new Error(`${c.id}: no question ${ask} for ${c.module}`);
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function matches(expected, got) {
  for (const k of Object.keys(expected)) if (!same(expected[k], got[k])) return false;
  return true;
}
const wordOk = got => MODULE_WORDS.has(got.answer) || CHECKER_WORDS.has(got.answer);

// ---- The cases, as the texts say ----

const problems = [];
let match = 0;
for (const c of file.cases) {
  const mod = MODULES[c.module];
  if (!mod) { problems.push(`${c.id}: unknown Module ${c.module}`); continue; }
  if (!mod.rules.includes(c.rule)) problems.push(`${c.id}: names rule ${c.rule}, which ${c.module} does not have`);
  if (c.then && !(c.then.who === 'the verifier' && c.then.rule && c.then.sentence)) problems.push(`${c.id}: "then" does not name the verifier, the rule and the sentence`);
  const got = run(c);
  const pass = matches(c.expected, got) && wordOk(got);
  if (pass) match++; else problems.push(`${c.id}: expected ${JSON.stringify(c.expected)}, got ${JSON.stringify(got)}`);
  const extra = [got.point !== undefined ? 'point ' + JSON.stringify(got.point) : '', got.first ? 'first ' + got.first : '', got.count !== undefined ? got.count + ' ' + got.unit : '', got.reason ? '(' + got.reason + ')' : '', got.listed ? 'listed: ' + got.listed.act + ' at ' + got.listed.time : '', got.trusted ? 'trusted: ' + got.trusted : '', got.note ? 'beside it: ' + got.note : '', c.then ? 'then ' + c.then.who + ', ' + c.then.rule : ''].filter(Boolean).join('  ');
  console.log(`${c.id} ${pass ? 'match' : 'MISMATCH'}  ${got.answer}  ${extra}  [${c.rule}]`);
}
console.log(`\n${file.cases.length} cases, ${match} match`);

// ---- Coverage: every rule has a case; every case names a rule ----

const RULES = [...MODULES[BTC].rules, ...MODULES[TS].rules];
const byRule = Object.fromEntries(RULES.map(r => [r, file.cases.filter(c => c.rule === r)]));
for (const r of RULES) if (!byRule[r].length) problems.push(`rule ${r}: no case names it`);
for (const r of RULES) if (!MUTANTS[r] || !Object.keys(MUTANTS[r]).length) problems.push(`rule ${r}: no mutant`);
console.log(`Cases per rule: ${RULES.map(r => `${r} ${byRule[r].length}`).join(', ')}`);

// ---- Mutants: readings told apart, and flipped expectations ----

let mutants = 0;
const untold = [];
for (const r of RULES) {
  for (const [name, words] of Object.entries(MUTANTS[r] || {})) {
    mutants++;
    const told = byRule[r].some(c => !matches(c.expected, run(c, name)));
    if (!told) untold.push(`${r}/${name} (${words})`);
  }
}
const flipsNotCaught = [];
for (const r of RULES) {
  const c = byRule[r][0];
  if (!c) continue;
  mutants++;
  const flipped = { ...c, expected: { ...c.expected, answer: c.expected.answer === 'entered' ? 'not entered' : 'entered' } };
  if (matches(flipped.expected, run(flipped))) flipsNotCaught.push(`${r}/${c.id}`);
}
console.log(`${mutants} mutants over ${RULES.length} rules`);
console.log(`Readings no case tells apart: ${untold.length ? untold.join('; ') : 'none'}. Flipped expectations not caught: ${flipsNotCaught.length ? flipsNotCaught.join(', ') : 'none'}.`);
if (untold.length) problems.push(...untold.map(u => 'mutant not told apart: ' + u));
if (flipsNotCaught.length) problems.push(...flipsNotCaught.map(f => 'flip not caught: ' + f));

if (problems.length) { console.log('\nProblems:'); for (const p of problems) console.log('  ' + p); process.exit(1); }
