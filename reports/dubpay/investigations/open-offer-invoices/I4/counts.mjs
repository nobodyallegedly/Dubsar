// DubPay I4: the report's §3 figures, recounted from I1's and I1b's committed outputs.
// Reads git objects only (I1 at 57e48f3, I1b at 584abb3; fetch claude/dubpay-oo-i1-patterns and
// claude/dubpay-oo-i1b-payouts first), never the round's copy. Prints each figure as the report
// states it beside the figure the outputs give, and a few counts of I4's own (marked I4).
//   node reports/dubpay/investigations/open-offer-invoices/I4/counts.mjs
// No dependency. Ids and counts only. Author: Nobody, allegedly. CC BY 4.0.
import { execFileSync } from 'node:child_process';

const show = (s) => execFileSync('git', ['show', s], { encoding: 'utf8', maxBuffer: 1 << 28 });
const I1 = '57e48f3:reports/dubpay/investigations/open-offer-invoices/I1/';
const I1B = '584abb3:reports/dubpay/investigations/open-offer-invoices/I1b/';
const c1 = JSON.parse(show(I1 + 'counts.json'));
const rows = JSON.parse(show(I1 + 'list.json')).rows;
const cb = JSON.parse(show(I1B + 'counts.json'));
const csv = (() => {
  const L = show(I1B + 'list-payer-roles.csv').trim().split('\n');
  const split = (l) => { const c = []; let cur = '', q = false; for (const ch of l) { if (ch === '"') { q = !q; continue; } if (ch === ',' && !q) { c.push(cur); cur = ''; continue; } cur += ch; } c.push(cur); return c; };
  const h = split(L[0]); return L.slice(1).map((l) => { const c = split(l); return Object.fromEntries(h.map((k, i) => [k, c[i]])); });
})();

const med = (a) => { a = [...a].sort((x, y) => x - y); const n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; };
const tally = (xs) => xs.reduce((m, x) => ((m[x] = (m[x] || 0) + 1), m), {});
const bp = c1.by_pattern;
const rule = (r) => rows.filter((x) => x.row_kind === 'invoice' && x.rule === r);
const fieldTies = (p) => Object.entries(bp[p].tied_how).filter(([k]) => /field/.test(k)).reduce((s, [, n]) => s + n, 0);
const ahead = rule('ahead for one known taker');
const swept = rule('swept');
const po = cb.payouts;

const lines = [
  ['Manual: invoices, paid', '243, 200', `${bp.manual.invoices}, ${bp.manual.paid}`],
  ['Manual: ties by a field, of tied', '39 of 166', `${fieldTies('manual')} of ${bp.manual.tied_to_terms}`],
  ['Manual payments (I1b), payouts', '197, 20', `${cb.payments.by_pattern.manual.payments}, ${cb.payments.by_pattern.manual.payouts}`],
  ['Manual: request→invoice median s, seen, longest h', '1,074, 63, 42', `${bp.manual.request_to_invoice_seconds.median}, ${bp.manual.request_to_invoice_seconds.seen}, ${(bp.manual.request_to_invoice_seconds.max / 3600).toFixed(1)}`],
  ['Manual: paid with "no single payer" (paid_by_how one of N)', '109 of 200', `${bp.manual.paid_with_payer_one_of_n} of ${bp.manual.paid}`],
  ['Batches: invoices, paid, expired', '44, 7, 26', `${bp.batch.invoices}, ${bp.batch.paid}, ${bp.batch.failures['expired unpaid (expiry passed before the round ended)'].count}`],
  ['Batches: ties by a field, of tied', '4 of 30', `${fieldTies('batch')} of ${bp.batch.tied_to_terms}`],
  ['Batches: takers named; paid, taker not told', '0; 2', `${bp.batch.takers_named}; ${bp.batch.failures['paid, but which taker paid it cannot be told from the log'].count}`],
  ['Ahead for one known taker: invoices, paid, canceled', '94, 45, 22', `${ahead.length}, ${ahead.filter((r) => r.state === 'settled').length}, ${ahead.filter((r) => r.state === 'canceled').length}`],
  ['Ahead: settled that are one-of-N payout candidates (I1b)', '29 of the 45', `${cb.invoices_by_rule['ahead for one known taker']['a candidate of a one-of-N payout']} of ${cb.invoices_by_rule['ahead for one known taker'].settled}`],
  ['Answerers: invoices, paid, tied to Terms', '5, 4, (none answered a sale)', `${bp.answerer.invoices}, ${bp.answerer.paid}, ${bp.answerer.tied_to_terms}`],
  ['Bound by description hash: swept, of all', '47 of 51', `${swept.length} of ${c1.catalogue_m11_recount['description hash naming its asking act'].invoices}`],
  ['Swept: request→invoice median minutes', '40', `${(med(swept.map((r) => r.request_to_invoice_s).filter((x) => x != null)) / 60).toFixed(1)}`],
  ['Program left requests unanswered (INFERRED requests in I1)', '23', `${c1.by_pattern.other.failures['program left requests unanswered (Statements under the same agreement that no invoice answers; INFERRED requests)'].count}`],
  ['Payouts, of tied payments; invoice known, one of N', '55 of 197; 15, 40', `${po.count} of ${cb.payments.tied_to_terms}; ${po.invoice_known}, ${po.one_of_n}`],
  ['Payouts: invoice made → paid, median s', '1,739', `${po.what_the_rows_show.invoice_made_to_payment_seconds.median}`],
  ['Payouts: payer known only from the postman log, of 15', '7 of 15 ("named_in")', `${po.what_the_rows_show.payer_known_only_from_the_postman_log} of ${po.invoice_known}`],
  ['Payouts: rail', 'all request rail', JSON.stringify(po.rail_word)],
];
console.log('Figure | report §3 | I1/I1b outputs');
for (const [a, b, c] of lines) console.log(`${a} | ${b} | ${c}`);

// I4's own: the round's push-rail payments (I1's list), and whether any is tied.
const sends = rows.filter((r) => r.row_kind === 'payment' && !r.rail.startsWith('Lightning'));
console.log(`\nI4: on-chain sends: ${sends.length}, done ${sends.filter((r) => r.outcome === 'done').length}, tied to Terms ${sends.filter((r) => (r.terms || []).length).length}, with an invoice ${sends.filter((r) => r.invoice).length}; on-chain addresses: ${rows.filter((r) => r.row_kind === 'on-chain address').length}`);

// I4's own: where the 55 payouts' money went, by the payee's role in the tied Terms (I1b's own column).
const pays = csv.filter((r) => r.row_kind === 'payment' && r.payout === 'payout');
console.log(`\nI4: payout payments in I1b's list: ${pays.length}`);
console.log('I4: payer role → payee role:', JSON.stringify(tally(pays.map((r) => `${r.payer_role}${r.payer_also ? '+' + r.payer_also : ''} → ${r.payee_role}`))));
console.log('I4: payouts whose payee is the tied Terms\' receiver:', pays.filter((r) => r.payee_role === 'receiver').length);
console.log('I4: of those, payer not itself a receiver:', pays.filter((r) => r.payee_role === 'receiver' && r.payer_role !== 'receiver').length,
  pays.filter((r) => r.payee_role === 'receiver' && r.payer_role !== 'receiver').map((r) => r.row).join(' '));
