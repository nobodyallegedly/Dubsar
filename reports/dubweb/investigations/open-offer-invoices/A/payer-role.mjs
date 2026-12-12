// DubWeb A2, the open-offer investigation: who paid. Each payment of DubPay's I1 list is given its
// payer's role in the Terms its invoice is tied to, and A's failure and elegance rows are restated
// by that role. It answers session C's section 8, item 1 (its findings 3.1, 7.1 and 7.4).
//
// The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating
// the core after the findings". His words above this investigation: "Keep in mind. We’re doing this
// exploration to see if the core is missing something to make it elegant".
//
// This is a count, not a cMIP and not a sketch. Money's words are used only as "invoice", "receipt"
// and "invoice end".
//
// READS, and never writes:
//   - Session A's count.mjs and counts.json at 954d941, and DubPay's I1 at 57e48f3, from this
//     repository's git objects. A's count.mjs is written, at its commit, to a fresh temporary folder
//     and imported there, its logic unedited: two lines are changed so that it runs from that folder
//     (HERE is the folder; REPO is this repository's root), and one line is appended that exports
//     its per-payment rows and its elegance function. It writes its counts.json into that folder,
//     which is compared byte for byte with A's committed counts.json (a CHECK that the reuse is A's
//     count). A's count itself imports I1's script unedited and reads I1's committed list.csv.
//   - Through A's count: the round's research copy, ~/Documents/mor-round-2/_research/ only (feeds/,
//     windows/*/acts/, postman/log/carried.jsonl, postman/bank-state.json), and the round's kit,
//     _team/dubpay/wave-2/kit/. Never ACCESS-hosts-only.md, never the hosts' folders, never the
//     players' files.
//
// WRITES payer-role.json beside this file: counts and ids only (payment rows by I1's row id, acts by
// act id), never an act's text, a memo or an identity.
//
//   node reports/dubweb/investigations/open-offer-invoices/A/payer-role.mjs
//
// The payer's role is C's test (C/check.mjs at e97e9ad, payerRole and termsOfPayment, copied below):
// the payer is a party of the tied Terms where an identity-named party (key 2, [0, identity]) is the
// payer; an author where that party's position is in key 3; the receiver where key 10 is [0, that
// position]. Every version of the Terms (by root) counts, as in C. The Terms of a payment are the union
// of the `terms` column of its invoice, or of every candidate invoice where I1 left it "one of N".
//
// Used is not checked: every number here is a COUNT, unless marked CHECK (two byte strings compared).

import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = execFileSync('git', ['-C', HERE, 'rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const A_COMMIT = '954d941d043d7ae779209fcdfd1578472c34c049';
const C_COMMIT = 'e97e9ad';
const A_DIR = 'reports/dubweb/investigations/open-offer-invoices/A';
const sha256 = (b) => createHash('sha256').update(b).digest('hex');
const gitShow = (c, p) => execFileSync('git', ['-C', REPO, 'show', `${c}:${p}`], { maxBuffer: 1 << 28 });

// ---------- 0. A's count, at its commit, run from a temporary folder ----------
const aSource = gitShow(A_COMMIT, `${A_DIR}/count.mjs`).toString('utf8');
const aCounts = gitShow(A_COMMIT, `${A_DIR}/counts.json`);
const LINE_HERE = 'const HERE = dirname(fileURLToPath(import.meta.url));';
const LINE_REPO = "const REPO = execFileSync('git', ['-C', HERE, 'rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();";
if (!aSource.includes(LINE_HERE) || !aSource.includes(LINE_REPO)) throw new Error('A’s count.mjs is not the one this script expects');
const tmp = mkdtempSync(join(tmpdir(), 'dubweb-oi-a2-'));
let A, aRerun;
try {
  const src = aSource
    .replace(LINE_HERE, `const HERE = ${JSON.stringify(tmp)};`)
    .replace(LINE_REPO, `const REPO = ${JSON.stringify(REPO)};`)
    + '\nexport { rowsOut, done, eleg, invoices, ids, payments, termsByRoot };\n';
  writeFileSync(join(tmp, 'count.mjs'), src);
  const log = console.log; console.log = () => {}; // A prints a summary; this file prints its own
  try { A = await import(pathToFileURL(join(tmp, 'count.mjs')).href); } finally { console.log = log; }
  const again = readFileSync(join(tmp, 'counts.json'));
  aRerun = { kind: 'CHECK', committed_counts_json_sha256: sha256(aCounts), rerun_counts_json_sha256: sha256(again), byte_identical: Buffer.compare(again, aCounts) === 0 };
} finally { rmSync(tmp, { recursive: true, force: true }); }
const { rowsOut, done, eleg, invoices, ids, payments, termsByRoot } = A;
const listRow = new Map(payments.map((p) => [p.row, p]));
const aCommitted = JSON.parse(aCounts.toString('utf8'));

// ---------- 1. the Terms' parties, authors and receiver (C's payerRole, copied) ----------
// A's count already holds every Terms act by root (its termsByRoot, each act's payload as `terms`):
// every version of a Terms counts, as in C.
const { hex } = await import(join(process.env.MOR_KIT || join(process.env.MOR_ROUND || join(process.env.HOME, 'Documents/mor-round-2'), '_team/dubpay/wave-2/kit'), 'lib/core.mjs'));
function payerRoles(payer, terms) { // C's payerRole: the set of the payer's places in the tied Terms
  const out = new Set();
  for (const t of terms) for (const p of (termsByRoot.get(t) || []).map((a) => a.terms)) (p.get(2) || []).forEach((x, i) => {
    if (!(x[0] === 0 && x[1] instanceof Uint8Array && hex(x[1]) === payer)) return;
    out.add('party'); if ((p.get(3) || []).includes(i)) out.add('author');
    const r = p.get(10); if (Array.isArray(r) && r[0] === 0 && Number(r[1]) === i) out.add('receiver');
  });
  return out;
}
const termsOfPayment = (r) => [...new Set(r.sh.map((x) => x.h).flatMap((h) => ids(invoices.get(h)?.terms)))]; // its invoice, or every candidate

// One role per payment, the first that applies (A2's order): receiver, then author, then another
// party, then no party. "No party" is a taker as far as the acts show; it is split by whether any
// Terms are tied at all.
const ROLE = {
  receiver: 'payout: the payer is the tied Terms’ receiver (key 10)',
  author: 'payout: the payer is an author of the tied Terms (key 3), not its receiver',
  party: 'another party: the payer is a party of the tied Terms (key 2), neither receiver nor author',
  taker: 'taker: the payer is no party of the tied Terms, as far as the acts show',
  untied: 'taker: no Terms tied to the invoice, so no party to be; a taker as far as the acts show',
};
const DIRECTION = { receiver: 'payout', author: 'payout', party: 'another party', taker: 'taker', untied: 'taker' };
for (const r of rowsOut) {
  if (!r.done || !r.lightning) { r.role = null; continue; }
  const T = termsOfPayment(r); const s = payerRoles(r.payer, T);
  r.terms = T; r.role = !T.length ? 'untied' : s.has('receiver') ? 'receiver' : s.has('author') ? 'author' : s.has('party') ? 'party' : 'taker';
  r.direction = DIRECTION[r.role];
  r.same_identity = !!(r.payer && r.payee) && r.payer === r.payee;
}

// ---------- 2. restating A's rows by the payer's role ----------
const byRow = new Map(rowsOut.map((r) => [r.row, r]));
const split = (rowIds) => {
  const o = { all: rowIds.length };
  for (const d of ['taker', 'payout', 'another party']) { const xs = rowIds.filter((id) => byRow.get(id)?.direction === d).sort(); o[d] = { count: xs.length, ids: xs }; }
  const none = rowIds.filter((id) => !byRow.get(id)?.direction).sort(); if (none.length) o['no role: no invoice'] = { count: none.length, ids: none };
  o.kind = 'COUNT';
  return o;
};
const wrong = {};
for (const [P, rows] of Object.entries(aCommitted.went_wrong.payments)) for (const [k, v] of Object.entries(rows)) (wrong[P] ||= {})[k] = split(v.ids);
const nothingShown = {};
for (const P of ['manual', 'batch', 'answerer', 'other', 'several']) {
  const k = Object.keys(aCommitted.went_wrong.payments[P] || {}).find((x) => x.startsWith('paid with nothing shown'));
  if (k) nothingShown[P] = split(aCommitted.went_wrong.payments[P][k].ids);
}
// Who the "taker" of a payment with nothing shown is, by I1's rule (its invoice's, or every
// candidate's): none of these has tied Terms, so its role is a taker only by default.
const nothingShownByRule = {};
for (const [P, v] of Object.entries(nothingShown)) { const o = {}; for (const id of v.taker.ids) { const r = byRow.get(id); const k = (r.invoice ? 'its invoice: ' : 'one of N, candidates: ') + r.rules.join('+') + (r.terms.length ? '' : ' (no Terms tied)'); o[k] = (o[k] || 0) + 1; } nothingShownByRule[P] = Object.fromEntries(Object.entries(o).sort()); }
const roleTable = {};
for (const P of ['manual', 'batch', 'answerer', 'other', 'several']) {
  const rs = done.filter((r) => r.pattern === P);
  roleTable[P] = { payments: rs.length, invoice_known: rs.filter((r) => r.invoice).length, by_role: {}, kind: 'COUNT' };
  for (const k of Object.keys(ROLE)) { const xs = rs.filter((r) => r.role === k); roleTable[P].by_role[k] = { what: ROLE[k], count: xs.length, invoice_known: xs.filter((r) => r.invoice).length }; }
}
// Elegance (A §6), by direction: A's own function, on the payments whose invoice I1 matched.
const elegance = {};
for (const P of ['manual', 'batch', 'answerer', 'other']) {
  elegance[P] = {};
  for (const d of ['taker', 'payout', 'another party']) { const rs = done.filter((r) => r.pattern === P && r.invoice && r.direction === d); if (rs.length) elegance[P][d] = { ...eleg(rs), ids: rs.map((r) => r.row).sort() }; }
}
// The same identity paying and paid; and the same window (tray) on both sides, which is no sign of
// one person (a window played many people), given only as a pointer.
const sameIdentity = done.filter((r) => r.same_identity).map((r) => r.row).sort();
const issuerWindow = (r) => (r.invoice ? invoices.get(r.invoice)?.issuer_window : null);

const out = {
  what: 'DubWeb A2: each payment of I1 (57e48f3) given its payer’s role in the Terms its invoice is tied to, and A’s rows (954d941) restated by that role, answering C (e97e9ad) section 8 item 1. Rerun: node reports/dubweb/investigations/open-offer-invoices/A/payer-role.mjs',
  used_is_not_checked: 'Every number is a COUNT of what the acts and logs hold, except where marked CHECK (two byte strings compared). A count never says a text, a rule or an app works.',
  reuse: { a_count: { commit: A_COMMIT, rerun: aRerun }, c_check: { commit: C_COMMIT, reused: 'payerRole and termsOfPayment from C/check.mjs, copied' } },
  roles: ROLE,
  role_order: 'receiver, then author, then another party, then no party (first that applies); for "one of N", the Terms of every candidate',
  payments_done_on_lightning: done.length,
  by_direction: Object.fromEntries(['taker', 'payout', 'another party'].map((d) => [d, { count: done.filter((r) => r.direction === d).length, invoice_known: done.filter((r) => r.direction === d && r.invoice).length, kind: 'COUNT' }])),
  by_pattern_and_role: roleTable,
  same_identity_paying_and_paid: { kind: 'COUNT', where: 'payer and payee both known identities (every done Lightning payment)', count: sameIdentity.length, ids: sameIdentity },
  same_window_both_sides: { kind: 'COUNT', note: 'invoice known; the payer’s tray is the invoice issuer’s tray. A window played many people: this is no sign of one person.', by_direction: Object.fromEntries(['taker', 'payout', 'another party'].map((d) => [d, done.filter((r) => r.direction === d && r.invoice && listRow.get(r.row)?.payer_window === issuerWindow(r)).length])) },
  went_wrong_payments_by_direction: wrong,
  nothing_shown_before_by_direction: nothingShown,
  nothing_shown_before_takers_by_i1_rule: { kind: 'COUNT', by_pattern: nothingShownByRule },
  elegance_by_direction: elegance,
  payments: done.map((r) => ({ row: r.row, pattern: r.pattern, invoice_known: !!r.invoice, role: r.role, direction: r.direction, terms: r.terms.slice().sort() })).sort((a, b) => (a.row < b.row ? -1 : 1)),
};
writeFileSync(join(HERE, 'payer-role.json'), JSON.stringify(out, null, 1) + '\n');
console.log(JSON.stringify({ a_rerun_byte_identical: aRerun.byte_identical, by_direction: out.by_direction }, null, 1));
