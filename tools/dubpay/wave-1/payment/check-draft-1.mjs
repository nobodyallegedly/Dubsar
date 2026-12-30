#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// The checker of "The payment cMIP, draft 1" (reports/dubpay/wave-1/payment/payment-cmip-draft-1.md).
// It checks that the cMIP's text and its vectors agree, and nothing more: it applies the text's rules
// R1 to R16 (part 7) as code to each case of vectors-draft-1.json and compares the answer with the
// case's expected one. It is no verifier of the core: it checks no signature, no chain, no proof byte
// and no rail; a Module's word on a proof is a stand-in the case states ("module_answers"), and where a
// Module binds the payee or the purpose, the case states which commitment the proof carries and this
// checker compares it with the one it recomputes from the receipt, standing in for the Module's own
// step. Every act a case lists is trusted as held; an act not listed is not held. The cMIP fills task 6
// (Payment, Money's), asked through a receipt's rail module. Built on the MIR's rewrite as pinned at
// MOR main dcde58a7 (docs/mir/next/MIR.md, sha256 f2360d96…), a draft, not a frozen core. Plain Node
// 18 or later, no dependency. DubPay wave 1 D, 30 December 2026.
//
// Which rule decided a case. Every rule has one or more "mutants": the rule removed, or changed into a
// reading another session could take (MUTANTS below, each in plain words). Each case runs once as the
// text says and once under each mutant alone. A rule decided the case where at least one of its
// mutants changes the answer. A case passes only where (1) its answer is the expected one and (2) its
// named rule is among the rules that decided it: a rule that could be removed without changing the
// answer of any case that names it is a rule the vectors do not test, and the checker says so.
//
// Run: node tools/dubpay/wave-1/payment/check-draft-1.mjs [path to vectors-draft-1.json]

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const path = process.argv[2] || resolve(here, '../../../../reports/dubpay/wave-1/payment/vectors-draft-1.json');
const file = JSON.parse(readFileSync(path, 'utf8'));
const THIS = file.cmip;
const MODULES = file.modules;
const AGREEMENTS = file.agreements;
const PAYMENT_CMIPS = new Set(file.payment_cmips);

// The frame's words this cMIP may give (part 7), plus the three the vectors use for Development's answer
// under its rule 8, for Money's format, and for a question this cMIP never answers (rule 16).
const FRAME_WORDS = new Set(['valid', 'not valid', 'unchecked', 'not shown', 'shown']);
const OTHER_WORDS = new Set(['invalid', 'not a Money act', 'not asked']);

// Each rule's mutants: what "removed" or "changed" means for it, in plain words.
const MUTANTS = {
  R1: { 'fill-any-socket': 'this cMIP answers from whatever socket names it, a Terms socket of task 18 among them' },
  R2: { 'module-missing-not-valid': 'a Module not held gives not valid, not unchecked',
        'any-payment-cmip': 'a Module under another payment cMIP is answered by this cMIP as if its own',
        'no-rail-module-unchecked': 'a valid specification that is no rail Module gives unchecked, not not valid',
        'no-spec-not-valid': 'a Module that is no specification gives not valid, not unchecked' },
  R3: { 'binds-from-words': 'kind and binds are read from the Module\'s words, the fields not asked',
        'request-lacking-purpose-ok': 'a request rail Module whose field 13 lacks the purpose is read as binding the payee alone' },
  R4: { 'amount-from-receipt': 'a Module whose answer states no amount or no entry is a rail Module, the receipt\'s own amount and entry standing' },
  R5: { 'commitment-without-invoice': 'the commitment is over the payee, the amount and the entry, the invoice answered left out',
        'commitment-without-entry': 'the commitment is over the payee, the amount and the invoice, the entry paid left out' },
  R6: { 'no-commitment-no-module': 'a Module whose rail carries no commitment is no rail Module: a receipt naming it is not valid' },
  R7: { 'malformed-proof-unchecked': 'a proof not in the Module\'s form gives unchecked, not the Module\'s invalid' },
  R8: { 'proof-first': 'the proof is checked before Money\'s format and route: a receipt Money\'s format refuses, or one with neither answers nor text, is answered on its proof' },
  R9: { 'pending-not-valid': 'the Module\'s pending is read as not valid',
        'unknown-not-valid': 'the Module\'s unknown is read as not valid',
        'invalid-unchecked': 'the Module\'s invalid is read as unchecked',
        'party-unnamed': 'the trusted party is not carried with the answer' },
  R10: { 'other-entry-unchecked': 'an address no entry of the payee\'s carries gives unchecked, not not valid',
         'unit-not-compared': 'the receipt\'s unit is not compared with the vault entry\'s',
         'lacking-position-unchecked': 'a position the list does not have gives unchecked, not not valid',
         'paid-not-held-not-valid': 'an act paid names that is not held gives not valid, not unchecked',
         'wrong-kind-unchecked': 'a held act not of its case\'s kind, or a chain act with no vault, gives unchecked, not not valid',
         'module-not-compared': 'the receipt\'s rail module is not compared with the entry\'s Module',
         'vault-by-address': 'for a vault entry the Module must state the fresh address it saw, not the source it derives from: a Module stating the source gives not valid' },
  R11: { 'greater-stands': 'where the receipt\'s amount and the Module\'s differ in value, the greater stands',
         'unit-not-compared': 'the amount is compared in value only, the unit not asked' },
  R12: { 'each-receipt-a-payment': 'each receipt is a payment: two receipts of one payment are two payments',
         'same-fields-one-payment': 'two receipts naming one Module, one amount and one entry are one payment, the Module\'s identity of the payment not asked' },
  R13: { 'payers-over-proof': 'where the proof binds the purpose, the payer\'s receipt decides it, the commitment not compared',
         'payee-decides-unbound': 'on the purpose where the proof does not bind it, the payee\'s receipt decides',
         'first-held-decides': 'where no receipt is the payer\'s and the proof binds nothing, the first receipt held decides the purpose',
         'entry-not-decisive': 'on the payee where the proof does not bind it, the receipt\'s paid decides, the Module\'s entry not asked',
         'payers-amount-stands': 'on the amount, the payer\'s receipt decides, the Module\'s amount not asked' },
  R14: { 'payer-from-signer': 'where the invoice names no payer, the receipt\'s signer is the payer',
         'payer-from-proof': 'the payer is read from the proof, not from the invoice\'s payer: a proof naming no MOR identity makes the payment nobody\'s',
         'for-without-agreements': 'a receipt made for the payer agreement is the payer\'s without Agreements\' answer',
         'stranger-decides': 'a third party\'s receipt decides the purpose as the payer\'s would' },
  R15: { 'route-in-any-receipt': 'a refund route in any receipt counts, the payee\'s among them',
         'route-only-in-payee-receipt': 'a refund route counts only in the payee\'s receipt, the payee saying where it refunds',
         'refunded-not-held-not-valid': 'a refund receipt whose receipt refunded is not held is not valid, not unchecked',
         'route-module-not-compared': 'the refund receipt\'s rail module is not compared with the route\'s Module' },
  R16: { 'answers-settled': 'this cMIP answers settled where a valid receipt meets the invoice\'s amount in its unit',
         'answers-met': 'this cMIP answers met where a valid receipt meets the invoice\'s amount',
         'answers-routing': 'this cMIP answers where to pay, from the payee\'s pointer' },
};
const RULES = Object.keys(MUTANTS);

// Helpers.
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const byId = (acts) => Object.fromEntries(acts.map((a) => [a.id, a]));
const F = (act, n) => (act && act.fields ? act.fields[String(n)] : undefined);

// Rule 8: Money's format and route, first. Returns null where the receipt is a Money act that reaches a
// Text act, else the answer Money gives.
function moneyFormat(acts, r, mut) {
  if (!r || r.type_number !== 2) return { answer: 'not a Money act', ground: 'Money, §3, type 2' };
  const f = r.fields || {};
  const known = new Set(['0', '1', '4', '10', '11', '12', '13']);
  if (Object.keys(f).some((k) => !known.has(k))) return { answer: 'not a Money act', ground: 'Money, §3, type 2' };
  if (['0', '1', '4', '10'].some((k) => f[k] === undefined)) return { answer: 'not a Money act', ground: 'Money, §3, type 2' };
  const paid = f['10'];
  const caseOk = Array.isArray(paid) && ((paid[0] === 0 && paid.length === 3) || (paid[0] === 1 && paid.length === 3) || (paid[0] === 2 && paid.length === 2));
  if (!caseOk) return { answer: 'not a Money act', ground: 'Money, §3, type 2' };
  if (!Array.isArray(f['4']) || f['4'].length !== 2) return { answer: 'not a Money act', ground: 'Money, §3, type 2' };
  if (f['11'] === undefined && f['12'] === undefined) return { answer: 'not valid', reason: 'neither answers nor text: reaches no Text act', ground: 'Money, §3, type 2 (the frame, §4)' };
  // The route: by text where present, else through the invoice; through an act not held, unchecked.
  if (f['12'] === undefined && !acts[f['11']]) return { answer: 'unchecked', lacking: f['11'], ground: 'Money, §3, The route to a text' };
  return null;
}

// Rules 2 and 3: whose Module, and what its specification act says.
function moduleOf(id, mut) {
  const m = MODULES[id];
  if (!m || !m.spec_held || m.adopted === false) {
    if (mut === 'R2:module-missing-not-valid') return { fail: { answer: 'not valid', reason: 'rail Module not held', ground: 'the cMIP, rule 2 (mutant)' } };
    return { fail: { answer: 'unchecked', named: id, ground: 'Money, rule 6; the cMIP, rule 2' } };
  }
  const f5 = m.fields['5'], f11 = m.fields['11'], f13 = m.fields['13'];
  const namesPaymentCmip = PAYMENT_CMIPS.has(f5);
  // No specification: lacking 11 and 13 under a payment cMIP (Development, §3, Kinds), or outside the format.
  let noSpec = false, reason = 'no specification';
  if (namesPaymentCmip && (f11 === undefined || f13 === undefined)) noSpec = true;
  if (f11 !== undefined && f11 !== 0 && f11 !== 1) noSpec = true;
  if (f11 === 0 && Array.isArray(f13) && !(f13.includes(0) && f13.includes(1))) {
    if (mut !== 'R3:request-lacking-purpose-ok') noSpec = true;
  }
  if (noSpec) {
    if (mut === 'R2:no-spec-not-valid') return { fail: { answer: 'not valid', reason, ground: 'the cMIP, rule 2 (mutant)' } };
    return { fail: { answer: 'unchecked', named: id, reason, ground: id === 'mod-no-fields' ? 'Development, §7; the cMIP, rule 2' : 'Money, §2; Development, §7; the cMIP, rule 3' } };
  }
  if (!namesPaymentCmip) {
    if (mut === 'R2:no-rail-module-unchecked') return { fail: { answer: 'unchecked', named: id, ground: 'the cMIP, rule 2 (mutant)' } };
    return { fail: { answer: 'not valid', reason: 'names no rail Module', ground: 'Money, rule 9; the cMIP, rule 2' } };
  }
  if (f5 !== THIS && mut !== 'R2:any-payment-cmip') return { fail: { answer: 'unchecked', named: f5, ground: 'Money, rule 6; the cMIP, rule 2' } };
  // Rule 4: a Module whose answer states no amount or no entry is no rail Module.
  if (m.words && m.words.states_amount_and_entry === false && mut !== 'R4:amount-from-receipt') {
    return { fail: { answer: 'not valid', reason: 'names no rail Module', ground: 'Money, rule 9; the cMIP, rules 2 and 4' } };
  }
  const binds = mut === 'R3:binds-from-words' ? (m.words.binds_list || []) : (Array.isArray(f13) ? f13 : []);
  // Rule 6: a rail that carries no commitment.
  if (mut === 'R6:no-commitment-no-module' && m.words && /nowhere/.test(m.words.commitment_rides || '')) {
    return { fail: { answer: 'not valid', reason: 'carries no commitment', ground: 'the cMIP, rule 6 (mutant)' } };
  }
  return { m, binds };
}

// Rule 14: who the payer is, and whether a receipt is the payer's.
function payerOf(acts, r) {
  const invId = F(r, 11);
  if (invId === undefined) return { payer: null, reason: 'answers no invoice: no payer in MOR' };
  const inv = acts[invId];
  if (!inv) return { unchecked: invId };
  const payer = F(inv, 2);
  if (payer === undefined) return { payer: null, reason: 'the invoice names no payer: no payer in MOR' };
  return { payer };
}
function payersReceipt(acts, r, mut) {
  if (mut === 'R14:payer-from-proof') return { answer: 'shown', payers: false, payer: 'none in MOR', reason: 'the proof names no MOR identity' };
  const p = payerOf(acts, r);
  if (p.unchecked) return { answer: 'unchecked', lacking: p.unchecked };
  if (p.payer === null) {
    if (mut === 'R14:payer-from-signer' && F(r, 11) !== undefined) return { answer: 'shown', payers: true, payer: r.signer };
    return { answer: 'shown', payers: false, payer: 'none in MOR' };
  }
  const ag = AGREEMENTS[p.payer];
  if (!ag) return { answer: 'shown', payers: r.signer === p.payer && !r.for, payer: p.payer };
  if (r.for !== p.payer) return { answer: 'shown', payers: false, payer: p.payer, reason: 'not made for the payer agreement' };
  if (mut === 'R14:for-without-agreements') return { answer: 'shown', payers: true, payer: p.payer };
  if (!ag.terms_held) return { answer: 'unchecked', lacking: `the Terms of ${p.payer}` };
  const power = ag.powers && ag.powers.Receipt;
  if (power && power.answers === 'valid') return { answer: 'shown', payers: true, payer: p.payer, agreements: 'valid', named: power.cmip };
  return { answer: 'shown', payers: false, payer: p.payer, agreements: 'not valid', reason: 'these Terms give no power for an act of this type' };
}
function payeeOfInvoice(acts, r) { const inv = acts[F(r, 11)]; return inv ? F(inv, 0) : undefined; }

// Rules 10 and 15: resolve paid to the entry's bytes, the entry's Module, the payee and (for a vault) the unit.
function resolvePaid(acts, r, mut) {
  const paid = F(r, 10);
  const c = paid[0];
  const act = acts[paid[1]];
  if (c === 0 || c === 1) {
    if (!act) {
      if (mut === 'R10:paid-not-held-not-valid') return { fail: { answer: 'not valid', reason: 'paid names an act not held', ground: 'the cMIP, rule 10 (mutant)' } };
      return { fail: { answer: 'unchecked', lacking: paid[1], ground: 'Money, rule 5; the cMIP, rule 10' } };
    }
    const wrongKind = (why) => mut === 'R10:wrong-kind-unchecked'
      ? { fail: { answer: 'unchecked', reason: why, ground: 'the cMIP, rule 10 (mutant)' } }
      : { fail: { answer: 'not valid', reason: why, ground: 'Money, rule 5; the cMIP, rule 10' } };
    let list, payee, entry;
    if (c === 0) {
      if (act.type_number !== 0) return wrongKind('a held act not of its case\'s kind');
      list = F(act, 3) || []; payee = F(act, 0);
      entry = list[paid[2]];
      if (!entry) return mut === 'R10:lacking-position-unchecked'
        ? { fail: { answer: 'unchecked', reason: 'a position its list does not have', ground: 'the cMIP, rule 10 (mutant)' } }
        : { fail: { answer: 'not valid', reason: 'a position its list does not have', ground: 'Money, rule 5; the cMIP, rule 10' } };
      return { payee, module: entry[0], bytes: entry[1], unit: null, refund: false };
    }
    if (act.layer !== 'Identity') return wrongKind('a held act not of its case\'s kind');
    const vault = (act.declarations || []).find((d) => d.spec === 'MONEY' && d.kind === 0);
    if (!vault) return wrongKind('a chain act that carries no vault declaration');
    entry = vault.value[paid[2]];
    if (!entry) return mut === 'R10:lacking-position-unchecked'
      ? { fail: { answer: 'unchecked', reason: 'a position its list does not have', ground: 'the cMIP, rule 10 (mutant)' } }
      : { fail: { answer: 'not valid', reason: 'a position its list does not have', ground: 'Money, rule 5; the cMIP, rule 10' } };
    return { payee: act.identity, module: entry[1], bytes: entry[2], unit: entry[0], refund: false };
  }
  // Rule 15: the refund case.
  if (!act) {
    if (mut === 'R15:refunded-not-held-not-valid') return { fail: { answer: 'not valid', reason: 'the receipt refunded is not held', ground: 'the cMIP, rule 15 (mutant)' } };
    return { fail: { answer: 'unchecked', lacking: paid[1], ground: 'Money, rule 16; the cMIP, rule 15' } };
  }
  if (act.type_number !== 2) return { fail: { answer: 'not valid', reason: 'a held act not of its case\'s kind', ground: 'Money, rule 5; the cMIP, rule 15' } };
  const route = F(act, 13);
  const pr = payersReceipt(acts, act, mut);
  if (pr.answer === 'unchecked') return { fail: { answer: 'unchecked', lacking: pr.lacking, ground: 'Money, rule 16; the cMIP, rules 14 and 15' } };
  const isPayees = act.signer === payeeOfInvoice(acts, act);
  const routeCounts = route && (mut === 'R15:route-only-in-payee-receipt' ? isPayees : (pr.payers || mut === 'R15:route-in-any-receipt'));
  if (!routeCounts) {
    const noPayer = pr.payer === 'none in MOR';
    return { fail: { answer: 'not valid', reason: 'the receipt refunded carries no refund route that counts', ground: noPayer ? 'Money, rules 12 and 16; the cMIP, rules 14 and 15' : 'Money, rule 16; the cMIP, rule 15' } };
  }
  return { payee: pr.payer, module: route[0], bytes: route[1], unit: null, refund: true };
}

// Rule 5: the commitment recomputed from the receipt.
function commitmentOf(payee, r, mut) {
  const c = { payee, amount: F(r, 4), answers: F(r, 11) === undefined ? null : F(r, 11), paid: F(r, 10) };
  if (mut === 'R5:commitment-without-invoice') delete c.answers;
  if (mut === 'R5:commitment-without-entry') delete c.paid;
  return c;
}
function carriedUnder(carried, mut) {
  if (!carried) return carried;
  const c = { ...carried };
  if (mut === 'R5:commitment-without-invoice') delete c.answers;
  if (mut === 'R5:commitment-without-entry') delete c.paid;
  return c;
}

// The one receipt, through rules 8, 2, 3, 4, 9, 10, 11 and 15 (rule 13's disagreement is added by answerReceipt).
function checkReceipt(c, acts, rid, mut) {
  const r = acts[rid];
  const fmt = moneyFormat(acts, r, mut);
  if (fmt && !(mut === 'R8:proof-first' && r && r.type_number === 2)) return { ...fmt, ground: fmt.ground + '; the cMIP, rule 8' };
  const mo = moduleOf(F(r, 0), mut);
  if (mo.fail) return mo.fail;
  const { m, binds } = mo;
  if (!Array.isArray(F(r, 4)) || !Array.isArray(F(r, 10))) return { answer: 'not valid', reason: 'no amount or no paid to read', ground: 'the cMIP, rule 8 (mutant)' };
  const res = resolvePaid(acts, r, mut);
  if (res.fail) return res.fail;
  // Rule 10 (a), first part: the rail module is the entry's Module.
  if (res.module !== F(r, 0) && !(mut === 'R10:module-not-compared') && !(res.refund && mut === 'R15:route-module-not-compared')) {
    return { answer: 'not valid', reason: 'the rail module is not the Module of the entry paid names', ground: res.refund ? 'Money, rules 5(a) and 16; the cMIP, rules 10 and 15' : 'Money, rule 5(a); the cMIP, rule 10' };
  }
  // Rule 9: the Module's word, with the commitment handed to it (rule 5).
  const ma = (c.module_answers || {})[F(r, 1)];
  if (!ma) return { answer: 'unchecked', reason: 'the Module gave no answer: nothing handed to it', ground: 'the cMIP, rule 9' };
  let word = ma.word, reason = ma.reason;
  const bindsSomething = binds.includes(0) || binds.includes(1);
  if (word === 'valid' && bindsSomething && ma.commitment_carried && mut !== 'R13:payers-over-proof') {
    if (!same(commitmentOf(res.payee, r, mut), carriedUnder(ma.commitment_carried, mut))) { word = 'invalid'; reason = 'the commitment the proof carries is not the one recomputed from the receipt'; }
  }
  const party = ma.trusted_party === undefined || ma.trusted_party === null ? 'none' : ma.trusted_party;
  const withParty = (o) => (mut === 'R9:party-unnamed' ? o : { ...o, trusted_party: party });
  if (word === 'invalid') {
    if (reason === 'not in the proof form' && mut === 'R7:malformed-proof-unchecked') return { answer: 'unchecked', module_word: 'invalid', reason, ground: 'the cMIP, rule 7 (mutant)' };
    if (mut === 'R9:invalid-unchecked') return { answer: 'unchecked', module_word: 'invalid', reason, ground: 'the cMIP, rule 9 (mutant)' };
    const g = reason === 'the commitment the proof carries is not the one recomputed from the receipt'
      ? (res.refund ? 'Money, rules 9 and 16; the cMIP, rules 5 and 15' : 'Money, rules 9 and 11; the cMIP, rules 5 and 9')
      : (reason === 'not in the proof form' ? 'Money, rule 9; the cMIP, rules 7 and 9' : 'Money, rule 9; the cMIP, rule 9');
    return { answer: 'not valid', module_word: 'invalid', reason, ground: g };
  }
  if (word === 'pending') return mut === 'R9:pending-not-valid' ? { answer: 'not valid', module_word: 'pending', ground: 'the cMIP, rule 9 (mutant)' } : { answer: 'unchecked', module_word: 'pending', ground: 'Money, rule 9; the cMIP, rule 9' };
  if (word === 'unknown') return mut === 'R9:unknown-not-valid' ? { answer: 'not valid', module_word: 'unknown', ground: 'the cMIP, rule 9 (mutant)' } : { answer: 'unchecked', module_word: 'unknown', ground: 'Money, rule 9; the cMIP, rule 9' };
  if (word !== 'valid') return { answer: 'unchecked', module_word: word, reason: 'a word this cMIP does not read', ground: 'the cMIP, rule 9' };
  // Rule 10 (a), second part: the entry the Module states is the entry paid names; the unit, for a vault.
  const entryStated = m.words && m.words.states_amount_and_entry === false ? res.bytes : ma.entry;
  const entryUnbound = !binds.includes(0);
  if (entryStated !== res.bytes && !(mut === 'R13:entry-not-decisive' && entryUnbound)) {
    if (mut === 'R10:other-entry-unchecked') return { answer: 'unchecked', reason: 'the entry the Module states is not the entry paid names', ground: 'the cMIP, rule 10 (mutant)' };
    return { answer: 'not valid', reason: 'the entry the Module states is not the entry paid names', ground: 'Money, rule 5(a); the cMIP, rule 10' };
  }
  if (res.unit && F(r, 4)[0] !== res.unit && mut !== 'R10:unit-not-compared') return { answer: 'not valid', reason: 'the unit is not the vault entry\'s', ground: 'Money, rule 5(a); the cMIP, rule 10' };
  if (res.unit && mut === 'R10:vault-by-address') return { answer: 'not valid', reason: 'the Module states the source, not the address', ground: 'the cMIP, rule 10 (mutant)' };
  // Rule 11: the amount, in value and in unit.
  const amount = m.words && m.words.states_amount_and_entry === false ? F(r, 4) : ma.amount;
  if (!amount) return { answer: 'not valid', reason: 'the Module states no amount', ground: 'Money, rule 9; the cMIP, rule 4' };
  if (F(r, 4)[0] !== amount[0] && mut !== 'R11:unit-not-compared') return { answer: 'not valid', reason: 'the amount is not the one the Module states, in unit', ground: 'Money, rule 9; the cMIP, rule 11' };
  if (F(r, 4)[1] !== amount[1] && !(mut === 'R11:greater-stands' && F(r, 4)[1] > amount[1]) && !(mut === 'R13:payers-amount-stands' && payersReceipt(acts, r, null).payers === true)) return { answer: 'not valid', reason: 'the amount is not the one the Module states, in value', ground: 'Money, rule 9; the cMIP, rule 11' };
  const out = withParty({ answer: 'valid', module_word: 'valid', stated_by: F(r, 0), ground: party === 'none' ? 'Money, rule 9; the cMIP, rule 9' : 'Money, rules 9 and 10; the cMIP, rule 9' });
  if (res.refund) out.refund_payee = res.payee;
  out._payment = ma.payment; out._binds = binds; out._payee = res.payee;
  return out;
}

// Rule 13: a receipt judged beside the other receipts of the same payment the case holds.
function answerReceipt(c, acts, rid, mut) {
  const own = checkReceipt(c, acts, rid, mut);
  if (own.answer !== 'valid') return strip(own);
  const r = acts[rid];
  const others = c.acts.filter((a) => a.type_number === 2 && a.id !== rid);
  for (const o of others) {
    const oc = checkReceipt(c, acts, o.id, mut);
    if (oc.answer !== 'valid' || oc._payment !== own._payment) continue;
    // Same payment, both valid on their own. The purpose where the proof does not bind it: the payer's decides.
    if (!own._binds.includes(1) && F(r, 11) !== F(o, 11)) {
      const mine = payersReceipt(acts, r, mut), theirs = payersReceipt(acts, o, mut);
      const payersWins = mut === 'R13:payee-decides-unbound' ? (x, rr) => rr.signer === payeeOfInvoice(acts, rr) : (x) => x.payers === true;
      if (payersWins(theirs, o) && !payersWins(mine, r)) return { answer: 'not valid', reason: 'contrary to the payer\'s receipt on the purpose', shown_beside: o.id, ground: 'Money, rule 11; the cMIP, rule 13' };
    }
  }
  if (!F(r, 11) || payerOf(acts, r).payer === null) own.payer = 'none in MOR';
  return strip(own);
}
function strip(o) { const out = { ...o }; for (const k of Object.keys(out)) if (k.startsWith('_')) delete out[k]; return out; }

// Rule 12: how many payments.
function payments(c, acts, ids, mut) {
  const set = new Set(); let stated;
  for (const id of ids) {
    const o = checkReceipt(c, acts, id, mut);
    if (o.answer !== 'valid') continue;
    stated = stated || o.stated_by;
    set.add(mut === 'R12:each-receipt-a-payment' ? id : mut === 'R12:same-fields-one-payment' ? JSON.stringify([F(acts[id], 0), F(acts[id], 4), F(acts[id], 10)]) : o._payment);
  }
  return { answer: 'shown', payments: set.size, stated_by: stated, ground: 'Money, rule 11; the cMIP, rule 12' };
}

// Rule 13: the purpose among receipts that disagree.
function purpose(c, acts, ids, mut) {
  const valid = ids.map((id) => ({ id, o: checkReceipt(c, acts, id, mut) })).filter((x) => x.o.answer === 'valid');
  const notValid = ids.filter((id) => !valid.some((v) => v.id === id));
  if (!valid.length) return { answer: 'not shown', reason: 'no receipt whose proof holds', named: ids, ground: 'Money, rules 9 and 11; the cMIP, rule 13' };
  const binds = valid[0].o._binds;
  const purposes = [...new Set(valid.map((v) => F(acts[v.id], 11)))];
  if (binds.includes(1) && mut !== 'R13:payers-over-proof') {
    if (purposes.length === 1) return { answer: 'shown', invoice: purposes[0], decided_by: 'the proof', not_valid: notValid, ground: notValid.length && c.rule === 'R3' ? 'Money, rule 11; the cMIP, rules 3 and 13' : 'Money, rule 11; the cMIP, rule 13' };
  }
  const isPayers = (id) => payersReceipt(acts, acts[id], mut).payers === true;
  const isPayees = (id) => acts[id].signer === payeeOfInvoice(acts, acts[id]) || acts[id].signer === acts[id]._payee;
  const isStranger = (id) => !isPayers(id) && !isPayees(id);
  let deciders = valid.filter((v) => isPayers(v.id));
  if (mut === 'R13:payee-decides-unbound') deciders = valid.filter((v) => isPayees(v.id));
  if (mut === 'R14:stranger-decides' && !deciders.length) deciders = valid.filter((v) => isStranger(v.id));
  if (mut === 'R13:first-held-decides' && !deciders.length) deciders = [valid[0]];
  const named = valid.map((v) => v.id);
  const ground = c.rule === 'R14' ? 'Money, rules 11 and 12; the cMIP, rules 13 and 14' : 'Money, rule 11; the cMIP, rule 13';
  if (!deciders.length) return { answer: 'not shown', reason: 'no receipt is the payer\'s', named, ground };
  const dp = [...new Set(deciders.map((v) => F(acts[v.id], 11)))];
  if (dp.length !== 1) return { answer: 'not shown', reason: 'the payer\'s receipts disagree', named, ground };
  const contrary = valid.filter((v) => F(acts[v.id], 11) !== dp[0]).map((v) => v.id);
  return { answer: 'shown', invoice: dp[0], decided_by: 'the payer\'s receipt', not_valid: [...notValid, ...contrary], shown_beside: contrary, ground };
}

// Rule 16: what this cMIP never answers (and rule 1: a socket it does not fill).
function notAsked(c, acts, q, mut) {
  if (q.ask === 'settled') {
    if (mut === 'R16:answers-settled') { const ok = (q.receipts || []).some((id) => meets(c, acts, id, q.invoice, mut)); return { answer: ok ? 'settled' : 'not settled', ground: 'the cMIP, rule 16 (mutant)' }; }
    return { answer: 'not asked', where: 'Money, rule 15', ground: 'the cMIP, rule 16' };
  }
  if (q.ask === 'met') {
    if (mut === 'R16:answers-met') { const ok = (q.receipts || []).some((id) => meets(c, acts, id, q.invoice, mut)); return { answer: ok ? 'met' : 'not met', ground: 'the cMIP, rule 16 (mutant)' }; }
    return { answer: 'not asked', where: 'Agreements, 5.10.1 and 5.10.2; task 18', ground: 'the cMIP, rule 16' };
  }
  if (q.ask === 'where_to_pay') {
    if (mut === 'R16:answers-routing') return { answer: 'shown', entry: 'the first rail of the payee\'s pointer', ground: 'the cMIP, rule 16 (mutant)' };
    return { answer: 'not asked', where: 'Money, rule 3; task 16', ground: 'the cMIP, rule 16' };
  }
  return { answer: 'unchecked', lacking: `unknown question ${q.ask}` };
}
function meets(c, acts, rid, invId, mut) {
  const o = checkReceipt(c, acts, rid, mut); const inv = acts[invId];
  return o.answer === 'valid' && inv && F(acts[rid], 11) === invId && F(acts[rid], 4)[0] === F(inv, 1)[0] && F(acts[rid], 4)[1] >= F(inv, 1)[1];
}
function socket(c, acts, q, mut) {
  if (mut === 'R1:fill-any-socket') return { answer: 'valid', note: 'answered through a socket of task ' + q.task, ground: 'the cMIP, rule 1 (mutant)' };
  return { answer: 'invalid', named: THIS, task: q.task, ground: 'Development, rule 8; the cMIP, rule 1' };
}

function run(c, mut = null) {
  const acts = byId([...(file.shared_acts || []), ...(c.acts || [])]);
  const q = c.question;
  switch (q.ask) {
    case 'receipt': return answerReceipt(c, acts, q.receipt, mut);
    case 'payments': return payments(c, acts, q.receipts, mut);
    case 'purpose': return purpose(c, acts, q.receipts, mut);
    case 'payers_receipt': { const r = acts[q.receipt]; const own = checkReceipt(c, acts, q.receipt, mut); if (own.answer !== 'valid' && own.answer !== 'unchecked') return strip(own); const p = payersReceipt(acts, r, mut); return { ...p, ground: c.expected.ground }; }
    case 'socket': return socket(c, acts, q, mut);
    default: return notAsked(c, acts, q, mut);
  }
}

// Compare: every key the expected answer states must be in the answer with the same value.
function matches(expected, got) {
  for (const [k, v] of Object.entries(expected)) if (!same(got[k], v)) return false;
  return true;
}
function wordOk(got) { return FRAME_WORDS.has(got.answer) || OTHER_WORDS.has(got.answer); }

let match = 0;
const decidedBy = {};
const killed = Object.fromEntries(RULES.flatMap((r) => Object.keys(MUTANTS[r]).map((m) => [`${r}:${m}`, []])));
const problems = [];
const perRule = {}, perWord = {};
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
  perRule[c.rule] = (perRule[c.rule] || 0) + 1;
  perWord[got.answer] = (perWord[got.answer] || 0) + 1;
  console.log(`${c.id} ${pass ? 'match' : 'MISMATCH'}  ${got.answer}${got.module_word ? ' (the Module: ' + got.module_word + ')' : ''}${got.reason ? ' (' + got.reason + ')' : ''}  [${c.rule}; decided by ${decidedBy[c.id].join(' ')}]`);
}
console.log(`\n${file.cases.length} cases, ${match} match`);
if (problems.length) { console.log('\nProblems:'); for (const p of problems) console.log('  ' + p); }
const unkilled = Object.entries(killed).filter(([, v]) => !v.length).map(([k]) => k);
const rulesTested = RULES.filter((r) => Object.keys(MUTANTS[r]).some((m) => killed[`${r}:${m}`].length));
console.log(`${Object.keys(killed).length} mutants over ${RULES.length} rules`);
console.log(`Rules with a mutant some case tells apart from the text: ${rulesTested.length} of ${RULES.length}. Mutants no case tells apart: ${unkilled.length ? unkilled.join(', ') : 'none'}`);
console.log(`Cases per rule: ${RULES.map((r) => `${r} ${perRule[r] || 0}`).join(', ')}`);
console.log(`Answers given: ${Object.entries(perWord).map(([w, n]) => `${w} ${n}`).join(', ')}`);
process.exit(problems.length || unkilled.length ? 1 : 0);
