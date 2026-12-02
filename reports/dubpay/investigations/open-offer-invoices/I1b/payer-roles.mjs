// DubPay I1b, the open-offer investigation: the round's payouts, by the payer's role, added to I1's list.
//
// The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core
// after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs
// to be placed on it."
//
// Not a cMIP and not a sketch. It adds two things to I1's list, by code: the payer's role in the Terms a
// payment is tied to, and the payout mark. I1's files are read, never changed.
//
// READS, and never writes:
//   - I1's list.json and counts.json at 57e48f3, and DubWeb A's counts.json at 954d941, from this
//     repository's git objects. Fetch them first:
//       git fetch origin claude/dubpay-oo-i1-patterns claude/dubweb-oi-A-count
//   - The round's copy, ~/Documents/mor-round-2/_research/: feeds/ and windows/*/acts/ only (the Terms'
//     parties, authors and receiver, and who signed an act). Never ACCESS-hosts-only.md, never the hosts'
//     folders.
//   - The round's kit, _team/dubpay/wave-2/kit/ (the core library's binding), as I1 does.
// WRITES, beside this file: list-payer-roles.csv and counts.json. It prints nothing but a line of totals.
// Two runs give the same bytes. It writes ids, roles, patterns and counts only, never an act's or a
// memo's text.
//
//   node reports/dubpay/investigations/open-offer-invoices/I1b/payer-roles.mjs
//
// MOR_ROUND=/path/to/mor-round-2 reads another copy; MOR_KIT=/path/to/kit another kit. Node 22.5+.
// Every number it writes is COUNTED. Used is not checked: a count says a payment was made, never that a
// rule, a text or an app works.

import { readFileSync, writeFileSync, readdirSync, existsSync, copyFileSync, mkdtempSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = execFileSync('git', ['-C', HERE, 'rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const ROUND = process.env.MOR_ROUND || join(process.env.HOME, 'Documents/mor-round-2');
const R = join(ROUND, '_research');
const KIT = process.env.MOR_KIT || join(ROUND, '_team/dubpay/wave-2/kit');
const I1_COMMIT = '57e48f3c5f3240dc8fc92afabd970b3878ea5b46';
const A_COMMIT = '954d941d043d7ae779209fcdfd1578472c34c049';
const I1_DIR = 'reports/dubpay/investigations/open-offer-invoices/I1';
const show = (c, p) => execFileSync('git', ['-C', REPO, 'show', `${c}:${p}`], { maxBuffer: 1 << 28 }).toString('utf8');

// ---------- 1. I1's list and counts, A's counts, at their commits ----------
const I1 = JSON.parse(show(I1_COMMIT, `${I1_DIR}/list.json`));
const I1counts = JSON.parse(show(I1_COMMIT, `${I1_DIR}/counts.json`));
const I1csv = show(I1_COMMIT, `${I1_DIR}/list.csv`);
const A = JSON.parse(show(A_COMMIT, 'reports/dubweb/investigations/open-offer-invoices/A/counts.json'));
const rows = I1.rows;
const arr = (v) => (Array.isArray(v) ? v : v ? String(v).split(';').filter(Boolean) : []);
const invoices = new Map(rows.filter((r) => r.row_kind === 'invoice').map((r) => [r.row, r]));
const payments = rows.filter((r) => r.row_kind === 'payment');

// ---------- 2. the round's acts, each once (feeds and windows' kept acts, as I1 and A read them) ----------
const { mor, hex } = await import(join(KIT, 'lib/core.mjs'));
const AG = mor.agreementsNewSpecs().terms.spec;
const acts = new Map();
const add = (bytes) => { let d; try { d = mor.describeAct(bytes); } catch { return; } if (!acts.has(d.id)) acts.set(d.id, d); };
for (const h of readdirSync(join(R, 'feeds')).sort()) {
  const dir = join(R, 'feeds', h);
  for (const f of readdirSync(dir).sort()) {
    if (!f.endsWith('.cbor')) continue;
    const v = mor.cborDecode(new Uint8Array(readFileSync(join(dir, f))));
    for (const e of Array.isArray(v) ? v : v.get(0)) add(e instanceof Uint8Array ? e : e[2]);
  }
  if (existsSync(join(dir, 'relay.db'))) { // opening relay.db in place rewrites its -shm file: read a copy
    const tmp = mkdtempSync(join(tmpdir(), 'dubpay-i1b-'));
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

// Terms by their agreement's root (key 1, or the act's own id for a first Terms act). A tie in I1's
// `terms` names a Terms act or a root; both lead to every Terms act of that root (draft 25 had versions).
const termsByRoot = new Map(); const rootOf = new Map();
for (const d of acts.values()) if (d.public && d.spec === AG && d.type === 0) {
  const p = mor.cborDecode(d.payload); const root = p.has(1) ? hex(p.get(1)) : d.id;
  rootOf.set(d.id, root); (termsByRoot.get(root) || termsByRoot.set(root, []).get(root)).push(p);
}

// ---------- 3. THE ROLE RULES (DubPay's), by code ----------
// For one identity and the Terms a payment is tied to:
//   receiver     : in some Terms act of a tied root, the identity is party i as a signer ([0, id]) and the
//                  receiver (key 10) is [0, i]. A receiver [2, root] names an agreement, never this identity.
//   author       : the identity is party i as a signer, and i is in `authors` (key 3).
//   other party  : the identity is party i as a signer, and neither of the above.
//   taker        : no Terms act of any tied root names the identity as a signer. A role (a spot, K5) is
//                  never a party in this rule: a filling is no party (draft 26, 5.10).
//   unknown      : the payment is tied to Terms, but no Terms act of any tied root is held in the copy.
// What wins where two fit: receiver, then author, then other party. One payer who is receiver and author
// is `receiver`, with `author` kept in `also`. Where the tied Terms are several (versions, several roots,
// or the candidates of a payment I1 could match only to one of N invoices), the roles found in all of them
// are joined and the same order wins; `role_basis` says when the candidates do not all give one role.
// A payment's tied Terms: the `terms` of its invoice, or the union of its candidates' `terms`.
const ORDER = ['receiver', 'author', 'other party'];
function placesIn(id, ties) {
  const found = new Set(); let held = 0;
  for (const t of ties) {
    const root = rootOf.get(t) ?? t; const ts = termsByRoot.get(root) || []; held += ts.length;
    for (const p of ts) (p.get(2) || []).forEach((x, i) => {
      if (!(Array.isArray(x) && x[0] === 0 && x[1] instanceof Uint8Array && hex(x[1]) === id)) return;
      const r = p.get(10); if (Array.isArray(r) && r[0] === 0 && Number(r[1]) === i) found.add('receiver');
      if ((p.get(3) || []).map(Number).includes(i)) found.add('author');
      found.add('other party');
    });
  }
  return { found, held };
}
function role(id, ties) {
  if (!ties.length) return { role: '', also: '' };
  const { found, held } = placesIn(id, ties);
  if (!held) return { role: 'unknown', also: '' };
  const r = ORDER.find((k) => found.has(k)) ?? 'taker';
  const also = ORDER.filter((k) => k !== r && k !== 'other party' && found.has(k)).join('+');
  return { role: r, also };
}

// ---------- 4. each payment: its pattern (as A assigns it), its ties, the roles, the payout mark ----------
// THE PAYOUT RULE (DubPay's): a payment done, tied to Terms, whose payer is the tied Terms' receiver or an
// author (role `receiver` or `author`), paying an identity other than itself.
const T = (s) => (s ? Date.parse(s) : null);
const tieStrength = (s) => (!s || s === 'none' ? 'none' : /field/.test(s) ? 'field' : /memo/.test(s) ? 'memo' : /words/.test(s) ? 'words' : 'none');
const railWord = (p) => (p.rail.startsWith('Lightning') ? 'request rail' : 'push rail'); // Money draft 15's words
const out = new Map(); // payment row -> added columns
for (const p of payments) {
  const done = p.outcome === 'done'; const ln = p.rail.startsWith('Lightning');
  const cands = p.invoice ? [p.invoice] : arr(p.invoice_candidates);
  const pats = [...new Set(cands.map((h) => invoices.get(h).pattern))].sort();
  const pattern = !done || !ln ? 'no invoice' : p.invoice ? p.pattern : pats.length === 1 ? pats[0] : 'several';
  const ties = [...new Set(cands.flatMap((h) => arr(invoices.get(h).terms)))].sort();
  const per = cands.map((h) => role(p.payer, arr(invoices.get(h).terms)).role).filter(Boolean);
  // The payee is placed by the same rule; one named in no Terms act of the tie is `no party` (a supplier,
  // or anyone else), never a taker, since a taker is a payer.
  const payer = role(p.payer, ties); const payee = p.payee ? role(p.payee, ties) : { role: '', also: '' };
  if (payee.role === 'taker') payee.role = 'no party';
  const basis = !ties.length ? 'no Terms tied' : payer.role === 'unknown' ? 'no Terms act of the tie held'
    : p.invoice ? 'its invoice’s Terms' : new Set(per).size > 1 ? 'one of N: the candidates give different roles; the first in the order wins' : 'one of N: every tied candidate gives this role';
  const strengths = [...new Set(cands.filter((h) => arr(invoices.get(h).terms).length).map((h) => tieStrength(invoices.get(h).tie_how)))].sort();
  const payout = done && ties.length > 0 && (payer.role === 'receiver' || payer.role === 'author') && p.payee && p.payee !== p.payer;
  out.set(p.row, { pattern, ties, payer_role: payer.role, payer_also: payer.also, payee_role: payee.role, role_basis: basis,
    payout: payout ? 'payout' : '', rail_word: railWord(p), tie_strength: strengths.length === 1 ? strengths[0] : strengths.length ? 'several' : 'none', cands, done, ln });
}
// An invoice row takes the roles of the payment I1 matched to it (not "one of N"); else blank.
const invOut = new Map();
for (const inv of invoices.values()) {
  const by = arr(inv.paid_by); if (by.length !== 1 || /^one of/.test(inv.paid_by_how || '')) continue;
  const o = out.get(by[0]); if (o) invOut.set(inv.row, o);
}

// ---------- 5. the list: I1's CSV rows, unchanged, with five columns at the end ----------
const NEW = ['payer_role', 'payer_also', 'payee_role', 'role_basis', 'payout'];
const q = (s) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
const lines = I1csv.replace(/\n$/, '').split('\n');
if (lines.length !== rows.length + 1) throw new Error('I1’s CSV and JSON differ in rows');
const csv = [lines[0] + ',' + NEW.join(',')];
rows.forEach((r, i) => { const o = out.get(r.row) ?? invOut.get(r.row); if (!lines[i + 1].startsWith(q(r.row) + ',')) throw new Error('row order'); csv.push(lines[i + 1] + ',' + NEW.map((k) => q(o ? o[k] : '')).join(',')); });
writeFileSync(join(HERE, 'list-payer-roles.csv'), csv.join('\n') + '\n');

// ---------- 6. counts ----------
const tally = (xs, f) => { const o = {}; for (const x of xs) { const k = f(x); o[k] = (o[k] || 0) + 1; } return Object.fromEntries(Object.entries(o).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))); };
const ent = [...out.entries()].map(([row, o]) => ({ row, ...o, p: payments.find((x) => x.row === row) }));
const doneLn = ent.filter((e) => e.done && e.ln);
const tied = doneLn.filter((e) => e.ties.length);
const isPayout = (e) => e.payout === 'payout';
const PO = ent.filter(isPayout);
const ids = (xs) => xs.map((e) => e.row).sort();
const sub = (xs) => ({ count: xs.length, ids: ids(xs) });
const PATS = ['manual', 'batch', 'answerer', 'other', 'several', 'no invoice'];

// 6.1 payments by pattern, payouts apart
const paymentsByPattern = Object.fromEntries(PATS.map((P) => { const xs = ent.filter((e) => e.pattern === P);
  return [P, { payments: xs.length, done: xs.filter((e) => e.done).length, tied_to_terms: xs.filter((e) => e.done && e.ties.length).length,
    payouts: xs.filter(isPayout).length, by_payer_role: tally(xs.filter((e) => e.done && e.ties.length), (e) => e.payer_role) }]; }));

// 6.2 invoices by I1's rule, payouts apart (an invoice is a payout's where I1 matched its one payment to it;
// "a payout's candidate" where only a one-of-N payout lists it)
const candOfPayout = new Set(PO.filter((e) => !e.p.invoice).flatMap((e) => e.cands));
const invoiceClass = (inv) => (invOut.get(inv.row)?.payout ? 'paid by a payout' : candOfPayout.has(inv.row) ? 'a candidate of a one-of-N payout' : inv.state === 'settled' ? 'paid, not by a payout' : 'unpaid');
const invoicesByRule = {};
for (const inv of invoices.values()) { const k = inv.rule; (invoicesByRule[k] ||= { invoices: 0, settled: 0 }); invoicesByRule[k].invoices++; if (inv.state === 'settled') invoicesByRule[k].settled++; const c = invoiceClass(inv); invoicesByRule[k][c] = (invoicesByRule[k][c] || 0) + 1; }

// 6.3 I1's failures (invoice ids, read unedited) with payouts apart
const i1Failures = {};
for (const [P, v] of Object.entries(I1counts.by_pattern)) for (const [k, f] of Object.entries(v.failures || {})) {
  if (!Array.isArray(f.ids)) continue;
  const split = {}; for (const id of f.ids) { const inv = invoices.get(id); const c = inv ? invoiceClass(inv) : 'not an invoice row'; (split[c] ||= []).push(id); }
  (i1Failures[P] ||= {})[k] = { count: f.ids.length, ...Object.fromEntries(Object.entries(split).sort().map(([c, xs]) => [c, { count: xs.length, ids: xs.sort() }])) };
}
const i1PaymentFailures = { matched_no_invoice: I1counts.payments.matched_no_invoice.count, on_chain_sends: I1counts.payments.on_chain_sends.count, note: 'no payout among them: none is a payment done to an invoice' };

// 6.4 DubWeb A's failures (payment and invoice ids, read unedited) with payouts apart
const aFailures = {};
for (const [P, v] of Object.entries(A.went_wrong.payments)) for (const [k, f] of Object.entries(v)) {
  const xs = f.ids.map((id) => ent.find((e) => e.row === id)).filter(Boolean);
  (aFailures[P] ||= {})[k] = { count: f.ids.length, payouts: sub(xs.filter(isPayout)), not_payouts: xs.filter((e) => !isPayout(e)).length, not_payouts_by_payer_role: tally(xs.filter((e) => !isPayout(e)), (e) => e.payer_role || 'not tied') };
}
const aInvoiceFailures = {};
for (const [P, v] of Object.entries(A.went_wrong.invoices)) for (const [k, f] of Object.entries(v)) {
  (aInvoiceFailures[P] ||= {})[k] = { count: f.ids.length, ...tally(f.ids, (id) => invoiceClass(invoices.get(id))) };
}

// 6.5 the payouts: by whom to whom, how made, rail word, tie; and what the acts show (section 4 of the task)
const signerOf = (id) => acts.get(id)?.signer ?? null;
const poDetail = PO.map((e) => {
  const inv = e.p.invoice ? invoices.get(e.p.invoice) : null; const t = T(e.p.made);
  const closing = inv ? arr(inv.closing_acts) : [];
  const named = inv ? [...new Set([...arr(inv.named_in), ...arr(inv.closing_acts)])] : [];
  const carriers = inv ? arr(inv.carried_in) : [];
  return {
    e, inv,
    made_to_paid_s: inv && T(inv.made) != null && t != null ? Math.round((t - T(inv.made)) / 1000) : null,
    request_seen: inv ? inv.request_to_invoice_s != null : null,
    public_before: inv ? (inv.first_carried != null && T(inv.first_carried) < t) : null,
    carrier_by_payee: inv ? carriers.some((c) => signerOf(c) === e.p.payee) : null,
    closed_in_mor: inv ? inv.closed_in_mor !== 'nothing' && closing.length > 0 : null,
    closing_by: inv ? [...new Set(closing.map((c) => (signerOf(c) === e.p.payer ? 'the payer' : signerOf(c) === e.p.payee ? 'the payee' : signerOf(c) ? 'another' : 'not held')))].sort().join('+') : null,
    payer_named_in_public: inv ? named.some((c) => signerOf(c) === e.p.payer) : null,
    takers_named: inv ? arr(inv.takers_named).length > 0 : null,
    taker_named_is_the_payer: inv ? arr(inv.takers_named).includes(e.p.payer) : null,
  };
});
const median = (xs) => { const s = xs.filter((x) => x != null).sort((a, b) => a - b); return s.length ? s[Math.floor((s.length - 1) / 2)] : null; };
const known = poDetail.filter((d) => d.inv);
const payouts = {
  count: PO.length, sats_where_invoice_known: known.reduce((n, d) => n + Number(d.inv.amount_sats || 0), 0),
  invoice_known: known.length, one_of_n: PO.length - known.length,
  payers: new Set(PO.map((e) => e.p.payer)).size, payees: new Set(PO.map((e) => e.p.payee)).size,
  by_whom_to_whom: tally(PO, (e) => `${e.payer_role}${e.payer_also ? ' (also ' + e.payer_also + ')' : ''} → ${e.payee_role}`),
  how_the_invoice_was_made: tally(PO, (e) => e.pattern),
  by_i1_rule_where_invoice_known: tally(known, (d) => d.inv.rule),
  by_i1_rules_of_the_candidates: tally(PO, (e) => [...new Set(e.cands.map((h) => invoices.get(h).rule))].sort().join('+')),
  rail_word: tally(PO, (e) => e.rail_word),
  tie_to_terms: tally(PO, (e) => e.tie_strength),
  role_basis: tally(PO, (e) => e.role_basis),
  tied_roots: tally(PO, (e) => e.ties.join('+')),
  ids: ids(PO),
  what_the_rows_show: {
    note: 'Over the payouts whose invoice I1 matched (invoice_known). TRACED to the columns named.',
    invoice_made_to_payment_seconds: { median: median(known.map((d) => d.made_to_paid_s)), min: Math.min(...known.map((d) => d.made_to_paid_s)), max: Math.max(...known.map((d) => d.made_to_paid_s)), from: '`made` of the invoice and of the pay order' },
    a_request_seen_before_the_invoice: known.filter((d) => d.request_seen).length,
    invoice_in_a_public_act_before_payment: known.filter((d) => d.public_before).length,
    an_act_carrying_the_invoice_signed_by_the_payee: known.filter((d) => d.carrier_by_payee).length,
    a_taker_named_on_the_invoice: known.filter((d) => d.takers_named).length,
    the_taker_i1_reads_is_the_payer: known.filter((d) => d.taker_named_is_the_payer).length,
    closed_in_mor_by_a_report_or_statement: known.filter((d) => d.closed_in_mor).length,
    closing_acts_signed_by: tally(known.filter((d) => d.closed_in_mor), (d) => d.closing_by),
    the_payer_signs_a_public_act_naming_the_invoice: known.filter((d) => d.payer_named_in_public).length,
    payer_known_only_from_the_postman_log: known.filter((d) => !d.payer_named_in_public).length,
  },
};

// 6.6 the same, for every tied payment, so the payouts stand beside the rest
const tiedByRole = tally(tied, (e) => e.payer_role);
const otherPartyPaying = tied.filter((e) => e.payer_role === 'other party');

const counts = {
  what: 'DubPay I1b: the round’s payments by the payer’s role in the Terms they are tied to, with payouts apart. COUNTED by this script; rerun: node reports/dubpay/investigations/open-offer-invoices/I1b/payer-roles.mjs',
  used_is_not_checked: 'Every count here counts payments made and the roles the Terms’ bytes give, never that a rule, a text or an app works.',
  read: { i1: I1_COMMIT, dubweb_a: A_COMMIT, acts: acts.size, terms_acts: [...termsByRoot.values()].reduce((n, x) => n + x.length, 0), agreements: termsByRoot.size },
  rules: {
    roles: 'receiver: a signer party whose position key 10 names; author: a signer party whose position key 3 lists; other party: a signer party, neither; taker: named as a signer in no Terms act of any tied root; unknown: tied, but no Terms act of the tie held. Wins: receiver, author, other party.',
    payout: 'a payment done, tied to Terms, whose payer is receiver or author of them, paying another identity',
    pattern: 'the invoice’s pattern (I1); for one of N, the pattern every candidate shares, else several; no invoice for a refused, failed or on-chain order (as DubWeb A)',
    rail_word: 'Money draft 15: request rail (the payee asks first: a Lightning invoice), push rail (the payer pays with no request: an on-chain send)',
    tie: 'the strongest of I1’s tie_how: field, then memo, then words; none',
  },
  payments: { pay_orders_and_sends: payments.length, done_on_lightning: doneLn.length, tied_to_terms: tied.length, tied_by_payer_role: tiedByRole, payouts: PO.length, not_payouts_tied: tied.length - PO.length,
    other_party_paying: sub(otherPartyPaying), by_pattern: paymentsByPattern },
  invoices_by_rule: Object.fromEntries(Object.entries(invoicesByRule).sort()),
  payouts,
  failures: { i1_invoices: i1Failures, i1_payments: i1PaymentFailures, dubweb_a_payments: aFailures, dubweb_a_invoices: aInvoiceFailures },
};
writeFileSync(join(HERE, 'counts.json'), JSON.stringify(counts, null, 1) + '\n');
console.log(`acts ${acts.size}; payments ${payments.length}; tied ${tied.length}; payouts ${PO.length}`);
