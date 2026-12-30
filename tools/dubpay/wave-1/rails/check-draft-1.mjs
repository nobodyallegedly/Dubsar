#!/usr/bin/env node
// check-draft-1.mjs: checks the two rail Module texts of DubPay, wave 1 E, against their vectors.
//
// It checks "Module: Lightning rail, draft 4" (modules/module-lightning-rail-draft-4.md) and
// "Module: On-chain Bitcoin rail, draft 4" (modules/module-onchain-rail-draft-4.md), both under the
// payment cMIP's draft 1 (main dafd075), against reports/dubpay/wave-1/rails/vectors-draft-1.json.
// It is NOT a verifier of the core: it decodes no invoice, checks no signature, no chain, no tweak
// and no proof bytes. What a Module reads of the rail is a stand-in that each case states ("reads"):
// the checker applies the texts' rules, L1 to L14 and O1 to O14, as code to those stand-ins, and
// compares the answer with the case's expected answer in the Module's own shape (the cMIP, rule 4(j)).
// What the Modules serve: task 6, Payment (Money, §5), asked through a receipt's rail module and
// read by the payment cMIP's rule 9 (Money, rule 9) into the frame's answers; a Module's four words,
// valid, invalid, pending and unknown, are the Module's and never the frame's.
// For every rule of each Module it also runs at least one mutant, a reading another session could
// take, and checks that some case refuses it; and it flips one expected answer per rule and checks
// that the flip is caught. A checker that cannot be made to fail proves nothing.
// Plain Node 18 or later, no dependency. Licence: MIT or Apache 2.0, at the reader's choice (README.md).
//
// Usage: node check-draft-1.mjs [vectors.json] [lightning-text.md] [onchain-text.md]

import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../../../..');
const vectorsPath = process.argv[2] || resolve(root, 'reports/dubpay/wave-1/rails/vectors-draft-1.json');
const lnTextPath = process.argv[3] || resolve(root, 'modules/module-lightning-rail-draft-4.md');
const ocTextPath = process.argv[4] || resolve(root, 'modules/module-onchain-rail-draft-4.md');

const V = JSON.parse(readFileSync(vectorsPath, 'utf8'));
const LN = 'mod-lightning-rail-draft-4';
const OC = 'mod-onchain-rail-draft-4';
const N = 6; // rule O11: the confirmations a payment needs at least
const KNOWN_FEATURES = [8, 14, 16, 48]; // rule L7, step 7
const problems = [];

// ---- the rules each text carries, read from the text: "**Rule L7**", "**Rule O11**"
function rulesInText(path, letter) {
  const text = readFileSync(path, 'utf8');
  const found = new Set();
  for (const m of text.matchAll(new RegExp(`\\*\\*Rule (${letter}\\d+)\\*\\*`, 'g'))) found.add(m[1]);
  return found;
}
const textRules = { [LN]: rulesInText(lnTextPath, 'L'), [OC]: rulesInText(ocTextPath, 'O') };
for (const mod of [LN, OC]) {
  const inVectors = new Set(Object.keys(V.modules[mod].rules));
  for (const r of inVectors) if (!textRules[mod].has(r)) problems.push(`${mod}: rule ${r} is in the vectors' table and not in the text`);
  for (const r of textRules[mod]) if (!inVectors.has(r)) problems.push(`${mod}: rule ${r} is in the text and not in the vectors' table`);
}

// ---- the answer shape (the cMIP, rule 4(j))
function A(word, fingerprint, trusted_party, amount, entry, payment, reason) {
  return { word, fingerprint, trusted_party, amount, entry, payment, reason };
}
const sameJSON = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

function lookupContract(c, nonce, m) {
  // rule O5: contract = tagged-hash(CONTRACT-TAG, commitment || nonce); here a test name per pair
  for (const [name, k] of Object.entries(V.contracts)) if (k.commitment === c.commitment && k.nonce === nonce) return name;
  return null;
}
function contractMatches(wanted, named, m) {
  if (m === 'O5.nonce-not-in-contract') return V.contracts[named]?.commitment === V.contracts[wanted]?.commitment;
  return wanted === named;
}

// ---- the Lightning rail's rule (rule L7, in the order of its steps), with the mutants it may run under
function lightning(c, m) {
  const F = c.module;
  const entry = V.entries[c.entry];
  const proof = c.proof;
  const r = c.reads || {};
  const inv = (reason) => A('invalid', F, 'none', null, null, null, reason);
  const unk = (reason) => A('unknown', F, 'none', c.amount, c.entry, null, reason);
  const pend = (reason) => A('pending', F, 'none', c.amount, c.entry, null, reason);
  // step 1: the forms (rules L4, L6)
  if (!entry || entry.form !== 'ln-address') return m === 'L4.unknown' ? unk('bytes not an ln-address') : inv('the entry is not an ln-address');
  if (proof.form !== 'ln-proof') {
    if (m === 'L6.unknown') return unk('not in the proof form');
    if (m === 'L6.keysend-counts' && proof.form === 'keysend') return A('valid', F, 'none', c.amount, c.entry, proof.payment_hash, 'keysend accepted');
    return inv('not in the proof form');
  }
  // step 2: a valid BOLT 11 invoice; n must be the recovered key
  if (!r.invoice_valid) return m === 'L7.checksum-unknown' ? unk('not decodable') : inv('not a valid BOLT 11 invoice');
  if (r.n != null && r.n !== r.node && m !== 'L7.n-not-compared') return inv('n is not the recovered key');
  // step 3: the network and the unit (rules L1, L3)
  if (r.network !== entry.network && m !== 'L1.network-not-compared') return inv("the invoice's network is not the address's");
  const unit = V.units[c.amount[0]];
  let unitOk = !!unit && unit.network === entry.network && unit.part === 'sat';
  if (m === 'L3.unit-network-not-compared') unitOk = !!unit && unit.part === 'sat';
  if (m === 'L3.msat-unit-carried') unitOk = !!unit && unit.network === entry.network;
  if (!unitOk) return inv("the amount's unit is not the unit of the address's network");
  // rule L5: a source is the same bytes as an address, matched alike
  if (m === 'L5.source-not-matched' && c.entry.startsWith('src-')) return inv('a source is not an address');
  // step 4: the node (rule L2, the payee bound)
  const preimageSettles = !!proof.preimage && r.preimage_matches;
  if (r.node !== entry.node && !(m === 'L7.preimage-before-node' && preimageSettles)) return inv('signed by another node');
  // step 5: h is the commitment, d refused (rules L2, L8)
  if (r.d != null && !(m === 'L8.d-accepted-where-hash-matches' && r.d_hash_equals_commitment)) return inv('a plain description');
  if (r.d == null && r.h !== c.commitment && m !== 'L8.h-not-compared' && m !== 'L2.payee-only') return inv('h is not the commitment handed');
  // step 6: the amount (rule L3)
  const factor = (m === 'L3.msat-unit-carried' && unit.part === 'msat') ? 1 : 1000;
  if (r.msat !== c.amount[1] * factor) return inv("the invoice's amount is not the value times 1,000");
  // step 7: features
  if ((r.features_even || []).some((b) => !KNOWN_FEATURES.includes(b)) && m !== 'L7.feature-ignored') return unk('a feature this Module does not know');
  // step 8: the preimage (rule L11)
  if (!proof.preimage) return m === 'L7.no-preimage-invalid' ? inv('no preimage') : pend('no preimage');
  // step 9
  if (!r.preimage_matches) return inv("the preimage is not the payment hash's");
  if (m === 'L11.expiry-read' && r.expired) return inv('expired');
  if (m === 'L13.route-unknown' && V.commitments[c.commitment]?.paid?.[0] === 2) return unk('a refund route is no entry');
  // step 10: valid (rule L10)
  let amount = [c.amount[0], r.msat / factor];
  if (m === 'L10.amount-in-msat') amount = [c.amount[0], r.msat];
  if (m === 'L12.overpayment-stated' && r.msat_paid) amount = [c.amount[0], r.msat_paid / 1000];
  const ent = m === 'L10.entry-as-position' ? V.commitments[c.commitment].paid[2] : c.entry;
  return A('valid', F, 'none', amount, ent, r.payment_hash, 'valid');
}
function lightningIdentity(p, m) {
  // rule L9: the payment hash, once the preimage is held
  if (m === 'L9.two-proofs-two-payments') return p.proof.preimage ? p.proof.invoice : null;
  if (m === 'L9.pending-identifies') return p.reads.payment_hash;
  return p.proof.preimage ? p.reads.payment_hash : null;
}

// ---- the on-chain rail's rule (rule O7, in the order of its steps), with the mutants it may run under
function onchain(c, m) {
  const F = c.module;
  const entry = V.entries[c.entry];
  const proof = c.proof;
  const r = c.reads || {};
  const ch = c.client_hands ? c.client_hands.chain : null;
  const party = (consulted) => {
    if (!consulted || !ch) return 'none';
    if (m === 'O7.party-not-carried') return 'none';
    if (ch.source === 'own node') return m === 'O10.own-node-named' ? 'own node' : 'none';
    return ch.source;
  };
  const inv = (reason) => A('invalid', F, 'none', null, null, null, reason);
  const unk = (reason, pay) => A('unknown', F, party(true), c.amount, c.entry, pay ?? null, reason);
  const pend = (reason, pay, consulted) => A('pending', F, party(consulted), c.amount, c.entry, pay ?? null, reason);
  // step 1: the forms (rules O4, O6)
  if (!entry || entry.form !== 'onchain-address') return m === 'O4.unknown' ? A('unknown', F, 'none', c.amount, c.entry, null, 'x') : inv('the entry is not an onchain-address');
  if (proof.form !== 'onchain-proof') return m === 'O6.unknown' ? A('unknown', F, 'none', c.amount, c.entry, null, 'x') : inv('not in the proof form');
  // step 2: the unit (rule O3)
  const unit = V.units[c.amount[0]];
  const unitOk = !!unit && unit.part === 'sat' && (unit.network === entry.network || m === 'O3.unit-network-not-compared');
  if (!unitOk) return inv("the amount's unit is not the unit of the address's network");
  // rule O5: a source is the same bytes as an address, matched alike
  if (m === 'O5.source-not-matched' && c.entry.startsWith('src-')) return inv('a source is not an address');
  // the contract recomputed from the commitment handed and the proof's nonce (rule O5)
  const contract = lookupContract(c, proof.nonce, m);
  if (!contract) { problems.push(`${c.id}: no contract in the table for ${c.commitment} and ${proof.nonce}`); return inv('malformed case'); }
  const named = proof.request.confirmations ?? null;
  const k = (named != null && m !== 'O11.confirmations-not-read') ? named : N;
  // step 3: the request (rules O8, O11)
  if (named != null && named < N && m !== 'O11.confirmations-not-read') return inv('the request names fewer than N confirmations');
  const req = r.request;
  if (!req) return inv('the request does not verify');
  if (req.signed_by !== entry.request && m !== 'O7.request-key-not-compared') return inv('the request is not signed by the request key');
  let reqContractOk = contractMatches(contract, req.over_contract, m);
  if (m === 'O8.nonce-not-signed') reqContractOk = V.contracts[req.over_contract]?.commitment === V.contracts[contract].commitment;
  if (m === 'O8.request-contract-not-compared' || m === 'O2.payee-only') reqContractOk = true;
  if (!reqContractOk) return inv('the request is for another contract');
  if ((req.confirmations ?? null) !== named && m !== 'O11.confirmations-not-read') return inv('the number signed is not the number named');
  // step 4: the key and the tweak
  if (!r.key_on_curve || !r.tweak_ok) return m === 'O7.key-off-curve-pending' ? pend('key', null, false) : inv('key not on the curve, or the tweak fails');
  // step 5: paid (rule O12's floor is not a rule)
  if (!proof.paid) {
    if (m === 'O6.no-paid-invalid') return inv('no paid');
    if (m === 'O12.floor-invalid' && r.below_floor) return inv('below the floor');
    return pend('no paid: not made', null, false);
  }
  const pay = [proof.paid.tx, proof.paid.output];
  // step 6: the transaction and its output (rules O2, O5, O12)
  if (r.tx_well_formed === false) return inv('tx not one transaction without witness, or 64 bytes');
  if (!r.output) return inv('no output at output');
  if (r.output.pays_key !== entry.key && m !== 'O7.output-key-not-compared') return inv('the output does not pay the key');
  if (!contractMatches(contract, r.output.under_contract, m)) return inv("paid to an address not tweaked by this payment's contract");
  const treeSeen = r.output.with_tree ?? null;
  const treeWanted = m === 'O4.tree-not-read' ? null : (entry.tree ?? null);
  if (treeSeen !== treeWanted) return inv('the tweak is not over the tree and the contract');
  if (r.output.value !== c.amount[1] && !(m === 'O12.overpayment-counts' && r.output.value > c.amount[1])) return inv("the output's value is not the amount's value");
  // step 7: the block
  if (!proof.paid.block) return pend('no block: not shown mined', pay, false);
  const b = proof.paid.block;
  // step 8: the branch, the index, the headers (rule O9)
  if (!r.branch_to_root || !r.headers_chain || !r.headers_meet_target) return m === 'O7.headers-unknown' ? unk('headers', pay) : inv('the branch, the chaining or a target fails');
  if (!r.index_canonical && m !== 'O9.twin-accepted') return inv('the index is not canonical');
  // step 9: the chain followed (rules O1, O7, O11)
  if (!ch) return m === 'O7.no-chain-pending' ? pend('no chain', pay, false) : A('unknown', F, 'none', c.amount, c.entry, pay, 'no chain handed');
  if (ch.network !== entry.network && m !== 'O1.chain-network-not-compared') return unk("no chain of the address's network", pay);
  if (!ch.headers_chain_and_meet_targets) return unk('the chain handed cannot be read', pay);
  if (!ch.starts_at_genesis && (entry.network !== 3 || m === 'O1.regtest-fixed-genesis')) return unk('not from the genesis block', pay);
  const validAnswer = () => {
    const ent = m === 'O10.entry-as-position' ? V.commitments[c.commitment].paid[2] : c.entry;
    return A('valid', F, party(true), [c.amount[0], r.output.value], ent, pay, 'valid');
  };
  if (!ch.block_on_chain) {
    if (m === 'O7.not-on-chain-valid') return validAnswer();
    if (m === 'O11.once-valid-kept' && r.once_valid) return validAnswer();
    return unk('the block is not on the chain followed', pay);
  }
  if (!ch.proofs_later_headers_match) return unk("a later header differs from the chain's", pay);
  // step 10: the depth (rule O11)
  if (b.headers < k && m !== 'O11.depth-not-read') return pend(`confirmed ${b.headers} times, not ${k}`, pay, true);
  if (ch.headers_from_block < k && m !== 'O11.tip-behind-ignored' && m !== 'O11.depth-not-read') return pend(`the chain holds ${ch.headers_from_block} from the block, not ${k}`, pay, true);
  // step 11
  if (b.headers > k && m !== 'O11.more-valid') return inv('more than k headers');
  if (m === 'O13.route-unknown' && V.commitments[c.commitment]?.paid?.[0] === 2) return unk('a refund route is no entry', pay);
  // step 12: valid (rule O10)
  return validAnswer();
}
function onchainIdentity(p, m) {
  // rule O9: the output the transaction created, [txid, output]
  if (!p.proof.paid) return m === 'O9.pending-identifies' ? p.reads.request.over_contract : null;
  const id = [p.proof.paid.tx, p.proof.paid.output];
  if (m === 'O9.block-in-identity' && p.proof.paid.block) id.push(p.proof.paid.block.index);
  return id;
}

// ---- the questions
function run(c, m) {
  const isLN = c.module === LN;
  switch (c.question) {
    case 'answer': return isLN ? lightning(c, m) : onchain(c, m);
    case 'payments': {
      const ids = c.proofs.map((p) => (isLN ? lightningIdentity(p, m) : onchainIdentity(p, m))).filter((x) => x != null);
      const distinct = [...new Set(ids.map((x) => JSON.stringify(x)))].map((s) => JSON.parse(s));
      return { payments: distinct.length, identities: distinct };
    }
    case 'binds': {
      const f = V.modules[c.module].fields;
      const binds = (m === 'L2.payee-only' || m === 'O2.payee-only') ? [0] : f['13'];
      return { kind: f['11'], binds };
    }
    case 'who_paid':
      return (m === 'L14.payer-read-from-proof' || m === 'O14.payer-read-from-proof') ? { word: 'answered' } : { word: 'not asked' };
    default:
      problems.push(`${c.id}: unknown question ${c.question}`);
      return null;
  }
}
function matches(c, got) {
  const e = c.expected;
  if (!got) return false;
  switch (c.question) {
    case 'answer':
      return ['word', 'fingerprint', 'trusted_party', 'amount', 'entry', 'payment'].every((k) => sameJSON(e[k], got[k]));
    case 'payments': return e.payments === got.payments && sameJSON(e.identities, got.identities);
    case 'binds': return e.kind === got.kind && sameJSON(e.binds, got.binds);
    case 'who_paid': return e.word === got.word;
  }
  return false;
}

// ---- the cases, as written
let match = 0;
const perRule = {};
const words = { [LN]: {}, [OC]: {} };
for (const c of V.cases) {
  if (!V.modules[c.module]) { problems.push(`${c.id}: unknown Module ${c.module}`); continue; }
  for (const r of c.rules) {
    if (!textRules[c.module].has(r)) problems.push(`${c.id}: names rule ${r}, which the text does not carry`);
    perRule[r] = (perRule[r] || 0) + 1;
  }
  if (c.entry && !V.entries[c.entry]) problems.push(`${c.id}: unknown entry ${c.entry}`);
  if (c.commitment && !V.commitments[c.commitment]) problems.push(`${c.id}: unknown commitment ${c.commitment}`);
  const got = run(c, null);
  if (matches(c, got)) match += 1;
  else problems.push(`${c.id} (${c.rules[0]}): expected ${JSON.stringify(c.expected)}, got ${JSON.stringify(got)}`);
  if (c.question === 'answer' && got) words[c.module][got.word] = (words[c.module][got.word] || 0) + 1;
}
console.log(`${V.cases.length} cases, ${match} match`);
const allRules = [...Object.keys(V.modules[LN].rules), ...Object.keys(V.modules[OC].rules)];
console.log('Cases per rule: ' + allRules.map((r) => `${r} ${perRule[r] || 0}`).join('; '));
for (const r of allRules) if (!perRule[r]) problems.push(`rule ${r} has no case`);
for (const mod of [LN, OC]) {
  const w = words[mod];
  for (const word of V.modules[mod].words) if (!w[word]) problems.push(`${mod}: no case produces the word ${word}`);
  console.log(`Words of ${mod}: ` + V.modules[mod].words.map((x) => `${x} ${w[x] || 0}`).join(', '));
}

// ---- the mutants: readings another session could take, each named by the rule it would change
const MUTANTS = [
  ['L1', 'L1.network-not-compared', "the invoice's network is not compared with the address's"],
  ['L2', 'L2.payee-only', 'field 13 read as [0]: the payee bound, the purpose not; h never compared'],
  ['L3', 'L3.unit-network-not-compared', "the unit's network is not compared with the address's"],
  ['L3', 'L3.msat-unit-carried', 'a millisatoshi unit is carried, the invoice read in it'],
  ['L4', 'L4.unknown', 'bytes that are no ln-address answer unknown, not invalid'],
  ['L5', 'L5.source-not-matched', "a vault entry's source is not matched as an address"],
  ['L6', 'L6.unknown', 'bytes that are no ln-proof answer unknown, not invalid'],
  ['L6', 'L6.keysend-counts', 'a keysend payment counts: a preimage alone proves'],
  ['L7', 'L7.preimage-before-node', 'the preimage is checked before the node: a settled invoice from another node is valid'],
  ['L7', 'L7.no-preimage-invalid', 'a proof without a preimage is invalid, not pending'],
  ['L7', 'L7.feature-ignored', 'an unknown even feature bit is ignored'],
  ['L7', 'L7.n-not-compared', 'the n field is not compared with the recovered key'],
  ['L7', 'L7.checksum-unknown', 'an invoice that does not decode answers unknown'],
  ['L8', 'L8.d-accepted-where-hash-matches', 'a plain description is accepted where its SHA-256 equals the commitment'],
  ['L8', 'L8.h-not-compared', 'h is not compared with the commitment handed'],
  ['L9', 'L9.two-proofs-two-payments', 'two proofs of one payment hash are two payments'],
  ['L9', 'L9.pending-identifies', 'a proof without a preimage identifies the payment by its hash'],
  ['L10', 'L10.amount-in-msat', 'the amount is stated in millisatoshi'],
  ['L10', 'L10.entry-as-position', "the entry is stated as paid's position, not the bytes"],
  ['L11', 'L11.expiry-read', 'the expiry is read: an expired invoice is invalid'],
  ['L12', 'L12.overpayment-stated', 'an overpayment states the amount paid, not the invoice\'s'],
  ['L13', 'L13.route-unknown', 'a proof to a refund route answers unknown: the route is no entry of this Module'],
  ['L14', 'L14.payer-read-from-proof', 'who paid is answered from the proof'],
  ['O1', 'O1.chain-network-not-compared', "the chain handed is read whatever its network"],
  ['O1', 'O1.regtest-fixed-genesis', 'a regtest chain must start at a fixed genesis block'],
  ['O2', 'O2.payee-only', "field 13 read as [0]: the payee bound, the purpose not; the request's contract never compared"],
  ['O3', 'O3.unit-network-not-compared', "the unit's network is not compared with the address's"],
  ['O4', 'O4.unknown', 'bytes that are no onchain-address answer unknown, not invalid'],
  ['O4', 'O4.tree-not-read', 'the tree is not read: the tweak is over the contract alone'],
  ['O5', 'O5.nonce-not-in-contract', 'the commitment alone is the contract: the nonce is not hashed into it'],
  ['O5', 'O5.source-not-matched', "a vault entry's source is not matched as an address"],
  ['O6', 'O6.unknown', 'bytes that are no onchain-proof answer unknown, not invalid'],
  ['O6', 'O6.no-paid-invalid', 'a proof without paid is invalid, not pending'],
  ['O7', 'O7.request-key-not-compared', "the request's signer is not compared with the entry's request key"],
  ['O7', 'O7.not-on-chain-valid', "a block not on the chain followed is valid on its own headers' work"],
  ['O7', 'O7.no-chain-pending', 'no chain handed answers pending, not unknown'],
  ['O7', 'O7.party-not-carried', 'the header source is not carried: none always'],
  ['O7', 'O7.headers-unknown', 'a branch or a header that fails answers unknown, not invalid'],
  ['O7', 'O7.key-off-curve-pending', 'a key off the curve answers pending'],
  ['O7', 'O7.output-key-not-compared', "the output's key is not compared with the entry's key"],
  ['O8', 'O8.request-contract-not-compared', "the request's contract is not compared with the one recomputed"],
  ['O8', 'O8.nonce-not-signed', 'the request is over the commitment alone: the nonce is not signed'],
  ['O9', 'O9.block-in-identity', 'a payment mined again after a reorganisation is another payment'],
  ['O9', 'O9.twin-accepted', 'the twin index is accepted'],
  ['O9', 'O9.pending-identifies', 'a proof without paid identifies the payment by its contract'],
  ['O10', 'O10.entry-as-position', "the entry is stated as paid's position, not the bytes"],
  ['O10', 'O10.own-node-named', "the reader's own node is stated as a party"],
  ['O11', 'O11.depth-not-read', 'the depth is not read: a mined payment is valid at any depth'],
  ['O11', 'O11.more-valid', 'more than k headers are valid'],
  ['O11', 'O11.confirmations-not-read', "the request's confirmations are not read: k is always N"],
  ['O11', 'O11.once-valid-kept', 'a payment once valid stays valid after a rewrite: the earlier answer kept'],
  ['O11', 'O11.tip-behind-ignored', "the chain's tip behind the proof is ignored: the proof's headers count"],
  ['O12', 'O12.overpayment-counts', 'an overpayment is a payment of the amount'],
  ['O12', 'O12.floor-invalid', 'an amount below the floor answers invalid, as a rule'],
  ['O13', 'O13.route-unknown', 'a proof to a refund route answers unknown: the route is no entry of this Module'],
  ['O14', 'O14.payer-read-from-proof', "who paid is answered from the transaction's inputs"],
];
const unkilled = [];
const rulesWithMutant = new Set();
for (const [rule, id] of MUTANTS) {
  rulesWithMutant.add(rule);
  const mod = rule[0] === 'L' ? LN : OC;
  const killed = V.cases.filter((c) => c.module === mod).some((c) => !matches(c, run(c, id)));
  if (!killed) unkilled.push(id);
}
for (const r of allRules) if (!rulesWithMutant.has(r)) problems.push(`rule ${r} has no mutant`);
console.log(`${MUTANTS.length} mutants over ${rulesWithMutant.size} rules`);

// ---- the flips: one expected answer per rule, flipped, must be caught
const uncaught = [];
for (const r of allRules) {
  const c = V.cases.find((x) => x.rules[0] === r) || V.cases.find((x) => x.rules.includes(r));
  if (!c) continue;
  const flipped = JSON.parse(JSON.stringify(c));
  switch (c.question) {
    case 'answer': flipped.expected.word = c.expected.word === 'valid' ? 'invalid' : 'valid'; break;
    case 'payments': flipped.expected.payments += 1; break;
    case 'binds': flipped.expected.binds = [0]; break;
    case 'who_paid': flipped.expected.word = 'valid'; break;
  }
  if (matches(flipped, run(flipped, null))) uncaught.push(`${r} (${c.id})`);
}
console.log(`Readings no case tells apart: ${unkilled.length ? unkilled.join(', ') : 'none'}. Flipped expectations not caught: ${uncaught.length ? uncaught.join(', ') : 'none'}.`);

if (problems.length || unkilled.length || uncaught.length) {
  for (const p of problems) console.log('PROBLEM: ' + p);
  process.exit(1);
}
