// DubWeb C, the open-offer investigation: the stranger's own counts, beside session A's.
//
// The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating
// the core after the findings". His warning: "This version of agreements is not to be used bare.
// Big warning needs to be placed on it."
//
// A check of A's results, not a cMIP and not a sketch. It prints counts, payment row ids and act ids
// only: never an act's text, a memo or an identity.
//
// READS, and never writes:
//   - DubPay's I1 list.csv at 57e48f3 and session A's counts.json at 954d941, from this repository's
//     git objects (`git fetch origin claude/dubpay-oo-i1-patterns claude/dubweb-oi-A-count` first).
//   - The round's research copy, ~/Documents/mor-round-2/_research/ only: feeds/, windows/*/acts/,
//     postman/log/carried.jsonl. Never ACCESS-hosts-only.md, never _research/hosts/, never the
//     hosts' folders or the players' files.
//   - The round's kit, _team/dubpay/wave-2/kit/ (the core library's WebAssembly binding), as A and I1 do.
//
//   node reports/dubweb/investigations/open-offer-invoices/C/check.mjs
//
// MOR_ROUND=/path/to/mor-round-2 reads another copy; MOR_KIT=/path/to/kit another kit. Node 22.5+.
// Every number it prints is a COUNT (used is not checked).

import { readFileSync, readdirSync, existsSync, copyFileSync, mkdtempSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = execFileSync('git', ['-C', HERE, 'rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const ROUND = process.env.MOR_ROUND || join(process.env.HOME, 'Documents/mor-round-2');
const R = join(ROUND, '_research');
const KIT = process.env.MOR_KIT || join(ROUND, '_team/dubpay/wave-2/kit');
const show = (c, p) => execFileSync('git', ['-C', REPO, 'show', `${c}:${p}`], { maxBuffer: 1 << 28 }).toString('utf8');
const sha256 = (b) => createHash('sha256').update(b).digest('hex');

// ---------- I1's list and A's counts, at their commits ----------
function parseCsv(text) {
  const out = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(cell); cell = ''; } else if (c === '\n') { row.push(cell); out.push(row); row = []; cell = ''; } else cell += c;
  }
  if (cell || row.length) { row.push(cell); out.push(row); }
  const [head, ...rest] = out; return rest.map((r) => Object.fromEntries(head.map((h, j) => [h, r[j] ?? ''])));
}
const list = parseCsv(show('57e48f3c5f3240dc8fc92afabd970b3878ea5b46', 'reports/dubpay/investigations/open-offer-invoices/I1/list.csv'));
const A = JSON.parse(show('954d941d043d7ae779209fcdfd1578472c34c049', 'reports/dubweb/investigations/open-offer-invoices/A/counts.json'));
const ids = (s) => (s ? s.split(';').filter(Boolean) : []);
const invoices = new Map(list.filter((r) => r.row_kind === 'invoice').map((r) => [r.row, r]));
const payments = list.filter((r) => r.row_kind === 'payment');

// ---------- the round's acts, each once (as A reads them) ----------
const { mor, hex } = await import(join(KIT, 'lib/core.mjs'));
const AG = mor.agreementsNewSpecs().terms.spec;
const acts = new Map();
const add = (bytes) => { let d; try { d = mor.describeAct(bytes); } catch { return; } if (!acts.has(d.id)) acts.set(d.id, { d, sha: sha256(bytes) }); };
for (const h of readdirSync(join(R, 'feeds')).sort()) {
  const dir = join(R, 'feeds', h);
  for (const f of readdirSync(dir).sort()) {
    if (!f.endsWith('.cbor')) continue;
    const v = mor.cborDecode(new Uint8Array(readFileSync(join(dir, f))));
    for (const e of Array.isArray(v) ? v : v.get(0)) add(e instanceof Uint8Array ? e : e[2]);
  }
  if (existsSync(join(dir, 'relay.db'))) { // opening relay.db in place rewrites its -shm file: read a copy
    const tmp = mkdtempSync(join(tmpdir(), 'dubweb-oi-c-'));
    for (const f of ['relay.db', 'relay.db-wal']) if (existsSync(join(dir, f))) copyFileSync(join(dir, f), join(tmp, f));
    const db = new DatabaseSync(join(tmp, 'relay.db'), { readOnly: true });
    for (const r of db.prepare('select bytes from items where kind = 0').all()) add(new Uint8Array(r.bytes));
    db.close(); rmSync(tmp, { recursive: true, force: true });
  }
}
for (const w of readdirSync(join(R, 'windows')).sort()) {
  const dir = join(R, 'windows', w, 'acts');
  if (existsSync(dir)) for (const f of readdirSync(dir).sort()) if (f.endsWith('.mor')) add(new Uint8Array(readFileSync(join(dir, f))));
}
const log = readFileSync(join(R, 'postman/log/carried.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const lodged = new Map();
for (const x of log) if (x.event === 'carried' && x.method === 'POST' && x.path === '/acts' && x.sent && (x.status === 200 || x.status === 409)) (lodged.get(x.sent.sha256) || lodged.set(x.sent.sha256, []).get(x.sent.sha256)).push(Date.parse(x.time));
const orderTime = new Map(); for (const x of log) if (x.to === 'bank' && x.letter) orderTime.set(x.letter, Date.parse(x.time));
const firstLodged = (id) => { const a = acts.get(id); const l = a && lodged.get(a.sha); return l ? Math.min(...l) : null; };

// ---------- 1. the payer's place in the Terms the invoice is tied to ----------
const termsByRoot = new Map();
for (const a of acts.values()) if (a.d.public && a.d.spec === AG && a.d.type === 0) {
  const p = mor.cborDecode(a.d.payload); const root = p.has(1) ? hex(p.get(1)) : a.d.id;
  (termsByRoot.get(root) || termsByRoot.set(root, []).get(root)).push(p);
}
function payerRole(payer, terms) {
  const out = new Set();
  for (const t of terms) for (const p of termsByRoot.get(t) || []) (p.get(2) || []).forEach((x, i) => {
    if (!(x[0] === 0 && x[1] instanceof Uint8Array && hex(x[1]) === payer)) return;
    out.add('party'); if ((p.get(3) || []).includes(i)) out.add('author');
    const r = p.get(10); if (Array.isArray(r) && r[0] === 0 && Number(r[1]) === i) out.add('receiver');
  });
  return [...out].sort().join('+') || 'none of these';
}
const termsOfPayment = (pr) => [...new Set((pr.invoice ? [pr.invoice] : ids(pr.invoice_candidates)).flatMap((c) => ids(invoices.get(c)?.terms)))];
const K = 'paid a payee other than the receiver its Terms name (key 10; Terms tied by field or memo)';
const wrong = [...(A.went_wrong.payments.manual[K]?.ids || []), ...(A.went_wrong.payments.other[K]?.ids || [])];
const wrongRoles = {}; for (const id of wrong) { const pr = payments.find((r) => r.row === id); const k = payerRole(pr.payer, termsOfPayment(pr)); (wrongRoles[k] ||= []).push(id); }
const matchedRoles = {};
for (const pr of payments.filter((r) => r.invoice)) {
  const T = termsOfPayment(pr); const k = `${pr.pattern} | ${T.length ? 'payer in the tied Terms: ' + payerRole(pr.payer, T) : 'no Terms tied'}`;
  matchedRoles[k] = (matchedRoles[k] || 0) + 1;
}

// ---------- 2. the invoice's amount inside a socket's parameters of its Terms ----------
const conv = (v) => { if (v instanceof Uint8Array) return null; if (v instanceof Map) return Object.fromEntries([...v].map(([k, x]) => [k, conv(x)])); if (Array.isArray(v)) return v.map(conv); if (typeof v === 'bigint') return String(v); return v; };
const inParams = {}; let tied = 0;
for (const I of list.filter((r) => r.row_kind === 'invoice' && r.terms)) {
  tied++; const re = new RegExp(`(?<![0-9])${I.amount_sats}(?![0-9])`);
  const hit = ids(I.terms).some((t) => (termsByRoot.get(t) || []).some((p) => [4, 6, 13, 14, 16].some((k) => { const s = p.get(k); return Array.isArray(s) && s[1] != null && re.test(JSON.stringify(conv(s[1]))); })));
  if (hit) (inParams[I.pattern] ||= []).push(I.row);
}

// ---------- 3. the sample opened by hand: lodged before the pay order, and by whom ----------
const SAMPLE = [
  '20261117173333426-001-bankpay-bb68', '20261118115738122-001-bankpay-3cea', '20261116212058212-001-bankpay-c9b4',
  '20261117180251758-001-bankpay-d0af', '20261115123853528-001-bankpay-a0df', '20261116212001487-001-bankpay-e40a',
  '20261120210552119-001-bankpay-1ed7', '20261118133224388-001-bankpay-8bc6', '20261120080303887-001-bankpay-d3ff',
  '20261118133135114-001-bankpay-29f6', '20261120080354207-001-bankpay-0638',
];
const sample = SAMPLE.map((id) => {
  const pr = payments.find((r) => r.row === id); const t = orderTime.get(id); const I = invoices.get(pr.invoice);
  const carriers = ids(I?.carried_in).map((c) => ({ act: c, lodged_before: firstLodged(c) != null && firstLodged(c) < t, signed_by_payee: acts.get(c)?.d.signer === pr.payee }));
  const terms = ids(I?.terms).map((c) => ({ act: c, lodged_before: firstLodged(c) != null && firstLodged(c) < t }));
  return { payment: id, pattern: pr.pattern, invoice: pr.invoice, carriers, terms, payer_in_tied_terms: termsOfPayment(pr).length ? payerRole(pr.payer, termsOfPayment(pr)) : null };
});
const answerer = '27d23c1126ff11032acb4c189dc7910dcea06153d10e05df91c31d1cc87c5270';
const answererCarriers = ids(invoices.get(answerer).carried_in).map((c) => ({ act: c, held: acts.has(c), ever_lodged: firstLodged(c) != null }));
const noInvoice = ['20261115211918190-001-bankpay-53c8', '20261115170956492-001-banksend-a0ba'].map((id) => { const x = log.find((e) => e.letter === id && e.to === 'bank'); return { order: id, outcome: x?.outcome, names_a_destination: !!(x && (x.order?.to || x.order?.address || x.order?.invoice)) }; });

console.log(JSON.stringify({
  kind: 'COUNT (used is not checked)',
  a_wrong_payee_by_payer_role: Object.fromEntries(Object.entries(wrongRoles).map(([k, v]) => [k, { count: v.length, ids: v.sort() }])),
  matched_payments_by_payer_role: Object.fromEntries(Object.entries(matchedRoles).sort()),
  invoice_amount_in_a_socket_parameter_of_its_terms: { invoices_tied_to_terms: tied, by_pattern: Object.fromEntries(Object.entries(inParams).map(([k, v]) => [k, { count: v.length, ids: v.sort() }])) },
  sample, answerer_invoice_carriers: answererCarriers, no_invoice_orders: noInvoice,
}, null, 1));
