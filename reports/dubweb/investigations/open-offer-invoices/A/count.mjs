// DubWeb A, the open-offer investigation: for each payment of DubPay's I1 list, what the taker was
// shown before paying, by pattern; where it went wrong; and what each payment needed (elegance).
//
// The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating
// the core after the findings". His words above this investigation: "Keep in mind. We’re doing this
// exploration to see if the core is missing something to make it elegant".
//
// This is a count, not a cMIP and not a sketch. Money's words are used only as "invoice", "receipt"
// and "invoice end" (Money's, to check with the redraft).
//
// READS, and never writes:
//   - DubPay's I1 at commit 57e48f3 (Dubsar PR 13), from this repository's git objects:
//     reports/dubpay/investigations/open-offer-invoices/I1/{invoicing-patterns.mjs,list.csv,counts.json}.
//     The script is written to a fresh temporary folder and IMPORTED there, unedited; it rewrites its
//     own list.csv in that folder, which is compared byte for byte with the committed list.csv. The
//     counts below read the committed list.csv; no row is reclassified here.
//   - The round's research copy, ~/Documents/mor-round-2/_research/ only: feeds/ (each keeper's feed
//     pages, dubsar's relay.db read from a copy), windows/*/acts/ (acts the windows kept),
//     postman/log/carried.jsonl (when each act was lodged at each keeper, and each bank order) and
//     postman/bank-state.json (the invoices' BOLT 11 strings, for their memos). Never
//     ACCESS-hosts-only.md, never the hosts' folders, never the players' files.
//   - The round's kit, _team/dubpay/wave-2/kit/ (the core library's WebAssembly binding), as I1 does.
//
// WRITES counts.json beside this file: counts and ids only (payment rows by their I1 row id, invoices
// by payment hash, acts by act id), never an act's text, a memo or an identity.
//
//   node reports/dubweb/investigations/open-offer-invoices/A/count.mjs
//
// MOR_ROUND=/path/to/mor-round-2 reads another copy; MOR_KIT=/path/to/kit another kit. Node 22.5+.
// Two runs give the same bytes.
//
// Used is not checked: every number here is a COUNT of what the acts and logs hold, unless it is
// marked CHECK (the core library's verifier judged it, or two byte strings were compared).

import { readFileSync, readdirSync, existsSync, writeFileSync, copyFileSync, mkdtempSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = execFileSync('git', ['-C', HERE, 'rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const ROUND = process.env.MOR_ROUND || join(process.env.HOME, 'Documents/mor-round-2');
const R = join(ROUND, '_research');
const KIT = process.env.MOR_KIT || join(ROUND, '_team/dubpay/wave-2/kit');
const I1_COMMIT = '57e48f3c5f3240dc8fc92afabd970b3878ea5b46';
const I1_DIR = 'reports/dubpay/investigations/open-offer-invoices/I1';
const sha256 = (b) => createHash('sha256').update(b).digest('hex');
const T = (iso) => (iso ? Date.parse(iso) : null);
const PATTERNS = ['manual', 'batch', 'answerer', 'other'];

// ---------- 0. DubPay's I1, at its commit: imported unedited, its list compared ----------
const gitShow = (path) => execFileSync('git', ['-C', REPO, 'show', `${I1_COMMIT}:${path}`], { maxBuffer: 1 << 28 });
const i1Script = gitShow(`${I1_DIR}/invoicing-patterns.mjs`);
const i1Csv = gitShow(`${I1_DIR}/list.csv`);
const i1Counts = JSON.parse(gitShow(`${I1_DIR}/counts.json`).toString('utf8'));
let i1Rerun;
{
  const tmp = mkdtempSync(join(tmpdir(), 'dubweb-oi-a-i1-'));
  writeFileSync(join(tmp, 'invoicing-patterns.mjs'), i1Script);
  const log = console.log; console.log = () => {}; // I1 prints a summary; this file prints its own
  try { await import(pathToFileURL(join(tmp, 'invoicing-patterns.mjs')).href); } finally { console.log = log; }
  const again = readFileSync(join(tmp, 'list.csv'));
  i1Rerun = { committed_list_csv_sha256: sha256(i1Csv), rerun_list_csv_sha256: sha256(again), byte_identical: Buffer.compare(again, i1Csv) === 0 };
  rmSync(tmp, { recursive: true, force: true });
}
// The committed list.csv, parsed (quoted cells, ';' inside cells for several ids).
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
const list = parseCsv(i1Csv.toString('utf8'));
const ids = (s) => (s ? s.split(';').filter(Boolean) : []);
const invoices = new Map(list.filter((r) => r.row_kind === 'invoice').map((r) => [r.row, r]));
const payments = list.filter((r) => r.row_kind === 'payment');

// ---------- 1. the round's acts, each once (as I1's section 1 reads them, copied) ----------
const { mor, hex, SPECS } = await import(join(KIT, 'lib/core.mjs'));
const AG = mor.agreementsNewSpecs().terms.spec;
const acts = new Map(); const foundIn = new Map(); // act id -> set of keepers whose feed holds it
function add(bytes, keeper) {
  let d; try { d = mor.describeAct(bytes); } catch { return; }
  if (!acts.has(d.id)) acts.set(d.id, { d, bytes, sha: sha256(bytes) });
  if (keeper) (foundIn.get(d.id) || foundIn.set(d.id, new Set()).get(d.id)).add(keeper);
}
const keepersWithActs = new Set();
for (const h of readdirSync(join(R, 'feeds')).sort()) {
  const dir = join(R, 'feeds', h); const before = acts.size; let held = 0;
  for (const f of readdirSync(dir).sort()) {
    if (!f.endsWith('.cbor')) continue;
    const v = mor.cborDecode(new Uint8Array(readFileSync(join(dir, f))));
    for (const e of Array.isArray(v) ? v : v.get(0)) { add(e instanceof Uint8Array ? e : e[2], h); held++; }
  }
  if (existsSync(join(dir, 'relay.db'))) { // opening relay.db in place rewrites its -shm file: read a copy
    const tmp = mkdtempSync(join(tmpdir(), 'dubweb-oi-a-'));
    for (const f of ['relay.db', 'relay.db-wal']) if (existsSync(join(dir, f))) copyFileSync(join(dir, f), join(tmp, f));
    const db = new DatabaseSync(join(tmp, 'relay.db'), { readOnly: true });
    for (const r of db.prepare('select bytes from items where kind = 0').all()) { add(new Uint8Array(r.bytes), h); held++; }
    db.close(); rmSync(tmp, { recursive: true, force: true });
  }
  if (held) keepersWithActs.add(h); void before;
}
for (const w of readdirSync(join(R, 'windows')).sort()) {
  const dir = join(R, 'windows', w, 'acts');
  if (existsSync(dir)) for (const f of readdirSync(dir).sort()) if (f.endsWith('.mor')) add(new Uint8Array(readFileSync(join(dir, f))), null);
}
for (const a of acts.values()) if (a.d.public && a.d.spec === SPECS.text && a.d.type === 0) { try { const t = mor.cborDecode(a.d.payload).get(0); if (typeof t === 'string') a.text = t; } catch {} }

// ---------- 2. when each act was lodged at a keeper (the keepers' answers, as the postman logged them) ----------
// "Before" is read only from here: a keeper's answer to the act's POST /acts, 200 (held) or 409 (already
// held), with the log's time. Never a feed's numbering. The pay order's time is the same log's.
const log = readFileSync(join(R, 'postman/log/carried.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const lodged = new Map(); // sha256 of the act's bytes -> [{t, keeper}]
for (const x of log) if (x.event === 'carried' && x.method === 'POST' && x.path === '/acts' && x.sent && (x.status === 200 || x.status === 409)) {
  (lodged.get(x.sent.sha256) || lodged.set(x.sent.sha256, []).get(x.sent.sha256)).push({ t: T(x.time), keeper: x.to });
}
const firstLodged = (a) => { const l = lodged.get(a.sha); return l ? Math.min(...l.map((x) => x.t)) : null; };
for (const a of acts.values()) a.t = firstLodged(a);
const lodgedBefore = (a, t) => a && a.t != null && a.t < t;
const keepersBefore = (a, t) => new Set((lodged.get(a.sha) || []).filter((x) => x.t < t).map((x) => x.keeper));
const allKeepers = new Set(log.filter((x) => x.event === 'carried' && x.method === 'POST' && x.path === '/acts').map((x) => x.to));

// The one keeper of the round whose ordered record a client could fetch: postmark-place's records
// (each a signed act naming, in its payload key 0, the act it records). Shown beside, as "recorded
// there"; it orders acts at that keeper, never against a bank order.
const recordedAtPlace = new Set();
for (const a of acts.values()) if (a.d.public && foundIn.get(a.d.id)?.has('postmark-place') && a.d.signer && a.d.payload) {
  try { const p = mor.cborDecode(a.d.payload); const x = p instanceof Map ? p.get(0) : null; if (x instanceof Uint8Array && x.length === 32) recordedAtPlace.add(hex(x)); else if (typeof x === 'string' && /^[0-9a-f]{64}$/.test(x)) recordedAtPlace.add(x); } catch {}
}
// Anchors: an act naming a list act inside a publication the kit reads as an anchoring one.
let anchorsRead = 0;
for (const a of acts.values()) if (a.d.public && a.d.payload) { try { if (mor.anchoringReadPublication(a.d.payload)) anchorsRead++; } catch {} }

// ---------- 3. Terms: versions by root, the receiver field (encoding 2, key 10) ----------
const termsByRoot = new Map(); // root -> [act]
for (const a of acts.values()) if (a.d.public && a.d.spec === AG && a.d.type === 0) {
  const p = mor.cborDecode(a.d.payload); const root = p.has(1) ? hex(p.get(1)) : a.d.id;
  a.terms = p; a.root = root; (termsByRoot.get(root) || termsByRoot.set(root, []).get(root)).push(a);
}
const termsKeysSeen = new Set(); for (const v of termsByRoot.values()) for (const a of v) for (const k of a.terms.keys()) termsKeysSeen.add(k);
// Who the Terms name as receiver: [0, position in parties] -> that party's signer, if named by identity;
// [2, root] -> an agreement. null where no key 10.
function receiverOf(a) {
  const r = a.terms.get(10); if (!Array.isArray(r)) return null;
  if (r[0] === 0) { const party = (a.terms.get(2) || [])[Number(r[1])]; return party && party[0] === 0 && party[1] instanceof Uint8Array ? { identity: hex(party[1]) } : { party: 'by role' }; }
  if (r[0] === 2) return { agreement: r[1] instanceof Uint8Array ? hex(r[1]) : String(r[1]) };
  return { other: true };
}

// ---------- 4. the signer check, two ways ----------
// DATED (CHECK): one verifier of the core library is given, in the order a keeper answered for them,
// every identity act lodged before the payment, and the act; its status at that moment is the answer.
// The homes' own identity acts (types 2 and 9, the homes' word on an identity and its rotations) were
// written at the homes and never lodged through the postman: no record dates them, so they are never
// "before", and an identity that rotated reads "pending" here, as far as I can see.
// AT THE CLOSE (CHECK, undated): a second verifier holds every identity act the copy holds. It says
// whether the act is valid by the identity's record as it stood at the round's close, never before.
const idDated = [...acts.values()].filter((a) => a.d.public && a.d.spec === SPECS.identity && a.t != null).sort((x, y) => x.t - y.t || (x.d.id < y.d.id ? -1 : 1));
const idAll = [...acts.values()].filter((a) => a.d.public && a.d.spec === SPECS.identity).sort((x, y) => (x.d.id < y.d.id ? -1 : 1));
const idNever = idAll.length - idDated.length;
const newVerifier = () => new mor.Verifier(SPECS.identity, SPECS.money, SPECS.agreements, SPECS.envelopes, SPECS.text);
const vClose = newVerifier(); for (const a of idAll) { try { vClose.add(a.bytes); } catch {} }
const closeCache = new Map();
function statusAtClose(a) { if (!closeCache.has(a.d.id)) { let s; try { vClose.add(a.bytes); s = vClose.status(a.d.id); } catch { s = 'refused'; } closeCache.set(a.d.id, s); } return closeCache.get(a.d.id); }
const datedAnswers = new Map(); // act id | t -> status
function runDated(queries) { // queries: [{a, t}]
  const qs = [...new Map(queries.map((q) => [q.a.d.id + '|' + q.t, q])).values()].sort((x, y) => x.t - y.t || (x.a.d.id < y.a.d.id ? -1 : 1));
  const v = newVerifier(); let i = 0;
  for (const q of qs) {
    while (i < idDated.length && idDated[i].t < q.t) { try { v.add(idDated[i].bytes); } catch {} i++; }
    let s; try { v.add(q.a.bytes); s = v.status(q.a.d.id); } catch { s = 'refused'; }
    datedAnswers.set(q.a.d.id + '|' + q.t, s);
  }
  v.free();
}
const signerStatus = (a, t) => datedAnswers.get(a.d.id + '|' + t);
const rotations = new Map(); for (const a of idAll) if (a.d.type === 1 && a.d.signer) (rotations.get(a.d.signer) || rotations.set(a.d.signer, []).get(a.d.signer)).push(a);

// ---------- 5. the memos (BOLT 11 tag d), read only to see whether a Terms id is written in full ----------
const bank = JSON.parse(readFileSync(join(R, 'postman/bank-state.json'), 'utf8'));
const CH = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
function memoOf(req) { // as I1's bolt11Tags, copied: stops before the 104 signature groups
  const s = req.toLowerCase(), i = s.lastIndexOf('1'); const d = [...s.slice(i + 1, -6)].map((c) => CH.indexOf(c));
  const end = d.length - 104; let memo = null;
  for (let p = 7; p + 3 <= end;) {
    const tg = CH[d[p]], len = d[p + 1] * 32 + d[p + 2], data = d.slice(p + 3, p + 3 + len); p += 3 + len;
    if (tg === 'd') { let bits = 0, acc = 0; const o = []; for (const v of data) { acc = ((acc << 5) | v) & 0xffffff; bits += 5; if (bits >= 8) { bits -= 8; o.push((acc >> bits) & 255); } } memo = Buffer.from(o).toString('utf8'); }
  }
  return memo || '';
}

// ---------- 6. what one invoice showed a taker before time t ----------
const amountIn = (text, n) => { if (!text || !n) return false; const s = String(n); const grouped = s.replace(/\B(?=(\d{3})+(?!\d))/g, '[,.’\' ]?'); return new RegExp(`(?<![0-9])(?:${grouped})(?![0-9])`).test(text); };
function shown(inv, t, payee) {
  const carriers = ids(inv.carried_in).map((id) => acts.get(id)).filter(Boolean);
  const seen = carriers.filter((a) => lodgedBefore(a, t));
  const memo = bank.invoices[inv.row] ? memoOf(bank.invoices[inv.row].request) : '';
  const roots = ids(inv.terms);
  const termsSeen = roots.filter((r) => (termsByRoot.get(r) || []).some((a) => lodgedBefore(a, t)));
  const fullIds = new Set(); for (const r of roots) { fullIds.add(r); for (const a of termsByRoot.get(r) || []) fullIds.add(a.d.id); }
  const texts = [memo, ...seen.map((a) => a.text || '')];
  const byField = /an act’s field/.test(inv.tie_how);
  const termsInFull = roots.filter((r) => byField || texts.some((x) => [r, ...(termsByRoot.get(r) || []).map((a) => a.d.id)].some((id) => x.includes(id))));
  // A Terms is tied strongly where the memo names it (8 or more hex characters of one of its acts) or
  // where I1's ties to this invoice are by field or memo only; otherwise by words only.
  const memoNames = (r) => [r, ...(termsByRoot.get(r) || []).map((a) => a.d.id)].some((id) => [...memo.matchAll(/(?<![0-9a-f])([0-9a-f]{8,64})(?![0-9a-f])/g)].some((m) => id.startsWith(m[1])));
  const strong = (r) => memoNames(r) || !/words only/.test(inv.tie_how);
  const recvOf = (rs) => { const out = []; for (const r of rs) for (const a of (termsByRoot.get(r) || []).filter((a) => lodgedBefore(a, t))) { const x = receiverOf(a); if (x) out.push(x); } return out; };
  const receivers = recvOf(termsSeen.filter(strong)), receiversWords = recvOf(termsSeen.filter((r) => !strong(r)));
  const recvIds = [...new Set(receivers.filter((x) => x.identity).map((x) => x.identity))];
  const partiesOf = (rs) => new Set(rs.flatMap((r) => (termsByRoot.get(r) || []).filter((a) => lodgedBefore(a, t)).flatMap((a) => (a.terms.get(2) || []).filter((x) => x[0] === 0 && x[1] instanceof Uint8Array).map((x) => hex(x[1])))));
  const payeeIsParty = !!payee && partiesOf(termsSeen.filter(strong)).has(payee);
  const recvIdsWords = [...new Set(receiversWords.filter((x) => x.identity).map((x) => x.identity))];
  const signers = [...new Set(seen.map((a) => a.d.signer))];
  const statuses = seen.map((a) => signerStatus(a, t));
  const closeStatuses = seen.map((a) => statusAtClose(a));
  const rotatedBefore = seen.filter((a, j) => statuses[j] !== 'valid').map((a) => (rotations.get(a.d.signer) || []).some((r) => r.t != null && r.t < t));
  return {
    invoice_public_before: seen.length > 0,
    carriers_total: carriers.length, carriers_before: seen.length, carriers_never_lodged: carriers.filter((a) => a.t == null).length,
    carriers_recorded_at_place: seen.filter((a) => recordedAtPlace.has(a.d.id)).length,
    keepers_before: new Set(seen.flatMap((a) => [...keepersBefore(a, t)])).size,
    price_on_rail: seen.length > 0, // the BOLT 11 amount, signed by the hosts' node, readable by whoever holds the string
    price_in_words: seen.some((a) => amountIn(a.text, Number(inv.amount_sats))) ,
    price_in_memo: amountIn(memo, Number(inv.amount_sats)),
    payee_signed_a_carrier: !!payee && signers.includes(payee),
    payee_by_terms_receiver: !!payee && recvIds.includes(payee),
    terms_receiver_other: !!payee && recvIds.length > 0 && !recvIds.includes(payee),
    terms_receiver_agreement: receivers.some((x) => x.agreement),
    payee_another_party_of_terms: payeeIsParty && recvIds.length > 0 && !recvIds.includes(payee),
    terms_receiver_other_words_only: !!payee && recvIdsWords.length > 0 && !recvIdsWords.includes(payee) && !recvIds.includes(payee),
    carriers_by_others_only: !!payee && seen.length > 0 && !signers.includes(payee),
    terms_tied: roots.length > 0, terms_before: termsSeen.length > 0, terms_in_full: termsSeen.some((r) => termsInFull.includes(r)),
    terms_tie_sources: inv.tie_how === 'none' ? 0 : inv.tie_how.split('; ').length,
    signer_shown: seen.length > 0, signer_checked: statuses.some((s) => s === 'valid'), signer_statuses: statuses,
    signer_not_valid_dated_rotated_before: rotatedBefore.filter(Boolean).length, signer_not_valid_dated_not_rotated: rotatedBefore.filter((x) => !x).length,
    signer_valid_at_close: closeStatuses.some((s) => s === 'valid'), signer_statuses_at_close: closeStatuses,
    acts: [...new Set([...ids(inv.request_acts), ...seen.map((a) => a.d.id), ...termsSeen, ...ids(inv.closing_acts)])],
    act_signers: [...new Set([...ids(inv.request_acts), ...seen.map((a) => a.d.id), ...termsSeen.map((r) => (termsByRoot.get(r) || []).find((a) => lodgedBefore(a, t))?.d.id), ...ids(inv.closing_acts)].filter(Boolean).map((id) => acts.get(id)?.d.signer).filter(Boolean))],
    request_by_payer_before_made: null,
  };
}

// ---------- 7. each payment ----------
{ // the dated signer check needs every (act, payment time) first, in time order
  const qs = [];
  for (const p of payments) { if (p.outcome !== 'done' || !p.rail.startsWith('Lightning')) continue; const t = T(p.made);
    for (const h of p.invoice ? [p.invoice] : ids(p.invoice_candidates)) for (const id of ids(invoices.get(h).carried_in)) { const a = acts.get(id); if (lodgedBefore(a, t)) qs.push({ a, t }); } }
  runDated(qs);
}
const tally = (xs, f) => { const o = {}; for (const x of xs) { const k = f(x); o[k] = (o[k] || 0) + 1; } return Object.fromEntries(Object.entries(o).sort((a, b) => (a[0] < b[0] ? -1 : 1))); };
const median = (xs) => { if (!xs.length) return null; const s = xs.slice().sort((a, b) => a - b); return s[Math.floor((s.length - 1) / 2)]; };
const rowsOut = [];
for (const p of payments) {
  const t = T(p.made); const lightning = p.rail.startsWith('Lightning');
  const cands = p.invoice ? [p.invoice] : ids(p.invoice_candidates);
  const pats = [...new Set(cands.map((h) => invoices.get(h).pattern))].sort();
  const rules = [...new Set(cands.map((h) => invoices.get(h).rule))].sort();
  let basis, pattern;
  if (p.outcome !== 'done') { basis = 'no invoice: the pay order was ' + p.outcome; pattern = 'no invoice'; }
  else if (!lightning) { basis = 'no invoice: an on-chain send, the log names no destination'; pattern = 'no invoice'; }
  else if (p.invoice) { basis = 'its invoice (I1 matched it)'; pattern = p.pattern; }
  else if (pats.length === 1) { basis = 'one of N, every candidate of this pattern'; pattern = pats[0]; }
  else { basis = 'one of N, candidates of several patterns'; pattern = 'several'; }
  const sh = cands.map((h) => ({ h, s: shown(invoices.get(h), t, p.payee) }));
  for (const x of sh) { const inv = invoices.get(x.h); const req = ids(inv.request_acts).map((id) => acts.get(id)).filter(Boolean);
    x.s.request_by_payer_before_made = req.some((a) => a.d.signer === p.payer && a.t != null && a.t <= T(inv.made)); }
  const every = (k) => sh.length > 0 && sh.every((x) => x.s[k]); const some = (k) => sh.some((x) => x.s[k]);
  rowsOut.push({ row: p.row, pattern, basis, rules, candidates: cands.length, t, lightning, done: p.outcome === 'done', sh, every, some, payer: p.payer, payee: p.payee, invoice: p.invoice });
}
const done = rowsOut.filter((r) => r.done && r.lightning);

// ---------- 8. the counts ----------
const FIELDS = [
  ['invoice_public_before', 'the invoice (its BOLT 11 string) was in a public act a keeper had answered for'],
  ['price_on_rail', 'price: the BOLT 11 amount, which the hosts’ node signs (seen only where the string was public before)'],
  ['price_in_memo', 'price: the same number in the invoice’s memo'],
  ['price_in_words', 'price: the same number in the words of an act that carried it (by pattern, inferred)'],
  ['payee_signed_a_carrier', 'payee: the identity paid signed an act that carried the invoice'],
  ['payee_by_terms_receiver', 'payee: Terms tied to it by field or memo name the identity paid as receiver (key 10)'],
  ['terms_tied', 'Terms: I1 ties the invoice to Terms (by field, memo or words)'],
  ['terms_before', 'Terms: an act of those Terms was lodged before the payment'],
  ['terms_in_full', 'Terms: named by full act id (a field, or 64 hex characters in the memo or carrier), and lodged before'],
  ['signer_shown', 'signer: an act carrying the invoice was public before, so its signer was there'],
  ['signer_checked', 'signer: CHECK (dated), the verifier said valid, holding only the identity acts a keeper answered for before the payment'],
  ['signer_valid_at_close', 'signer: CHECK (undated), the verifier said valid, holding every identity act the copy holds at the close'],
];
function block(rs) {
  const o = { payments: rs.length, of_which_invoice_known: rs.filter((r) => r.invoice).length, sats: null, shown: {} };
  for (const [k, what] of FIELDS) o.shown[k] = { what, every_candidate: rs.filter((r) => r.every(k)).length, some_candidate: rs.filter((r) => r.some(k)).length, kind: k.startsWith('signer_') && k !== 'signer_shown' ? 'CHECK' : 'COUNT' };
  if (rs.every((r) => !r.done || !r.lightning)) { o.shown = 'none: no invoice is known for these pay orders'; delete o.sats; return o; }
  o.shown.nothing_shown = { what: 'no act carrying the invoice and no act of its Terms was lodged before the payment, for every candidate: as far as I can see', count: rs.filter((r) => r.sh.every((x) => !x.s.invoice_public_before && !x.s.terms_before)).length, kind: 'COUNT', keepers: allKeepers.size };
  o.signer_statuses = { kind: 'CHECK', dated_not_valid_where_the_signer_had_rotated_before: rs.reduce((n, r) => n + r.sh.reduce((m, x) => m + x.s.signer_not_valid_dated_rotated_before, 0), 0), dated_not_valid_other: rs.reduce((n, r) => n + r.sh.reduce((m, x) => m + x.s.signer_not_valid_dated_not_rotated, 0), 0), dated: tally(rs.flatMap((r) => r.sh.flatMap((x) => x.s.signer_statuses)), (s) => s), at_close: tally(rs.flatMap((r) => r.sh.flatMap((x) => x.s.signer_statuses_at_close)), (s) => s) };
  o.keepers_holding_the_carrier_before = tally(rs.filter((r) => r.invoice), (r) => String(r.sh[0].s.keepers_before));
  o.carriers_before_also_recorded_at_postmark_place = rs.filter((r) => r.invoice && r.sh[0].s.carriers_recorded_at_place > 0).length;
  delete o.sats;
  return o;
}
const groups = {};
for (const P of [...PATTERNS, 'several', 'no invoice']) {
  const rs = rowsOut.filter((r) => r.pattern === P);
  groups[P] = { all: block(rs), by_basis: Object.fromEntries([...new Set(rs.map((r) => r.basis))].sort().map((b) => [b, block(rs.filter((r) => r.basis === b))])),
    by_rule_where_invoice_known: tally(rs.filter((r) => r.invoice), (r) => r.rules.join('+')) };
}

// Where it went wrong, by pattern. Each with its ids in full.
const W = Object.fromEntries([...PATTERNS, 'several', 'no invoice'].map((P) => [P, {}]));
const put = (P, k, kind, xs) => { if (!xs.length) return; const e = (W[P][k] ||= { kind, ids: [] }); e.ids.push(...xs); };
for (const r of rowsOut) {
  const P = r.pattern;
  if (!r.done) put(P, 'a pay order that paid nothing (refused or failed by the bank)', 'COUNT', [r.row]);
  if (r.done && !r.lightning) put(P, 'an on-chain send the log ties to no address and no invoice', 'COUNT', [r.row]);
  if (!r.done || !r.lightning) continue;
  if (!r.invoice) put(P, 'a payment that matched no single invoice (one of N in I1)', 'COUNT', [r.row]);
  if (r.sh.every((x) => !x.s.invoice_public_before && !x.s.terms_before)) put(P, 'paid with nothing shown: no carrier and no Terms lodged before, as far as I can see (' + allKeepers.size + ' keepers)', 'COUNT', [r.row]);
  if (r.every('terms_receiver_other')) put(P, 'paid a payee other than the receiver its Terms name (key 10; Terms tied by field or memo)', 'COUNT', [r.row]);
  if (r.every('payee_another_party_of_terms')) put(P, 'of those: the payee is another party the same Terms name (key 2), not their receiver', 'COUNT', [r.row]);
  if (r.every('terms_receiver_other_words_only')) put(P, 'paid a payee other than the receiver of Terms an act carrying the invoice names in its words only (weak tie)', 'COUNT', [r.row]);
  if (r.every('carriers_by_others_only')) put(P, 'paid a payee who signed none of the acts that showed the invoice', 'COUNT', [r.row]);
  if (r.invoice) {
    const inv = invoices.get(r.invoice); const named = ids(inv.takers_named);
    if (named.length && !named.includes(r.payer)) put(P, 'paid by someone other than the taker the invoice named (I1’s columns)', 'COUNT', [r.row]);
    if (inv.expires && T(inv.expires) < r.t) put(P, 'paid after the invoice’s expiry', 'COUNT', [r.row]);
    if (r.sh[0].s.carriers_total > 0 && r.sh[0].s.carriers_before === 0) put(P, 'its invoice was public only after the payment', 'COUNT', [r.row]);
    if (r.sh[0].s.signer_shown && !r.sh[0].s.signer_checked) put(P, 'the signer was shown but could not be checked against its identity record before paying (CHECK)', 'CHECK', [r.row]);
  }
}
// Invoices: one that reached no home, one paid twice (by I1's failure lists, unedited).
const invW = Object.fromEntries(PATTERNS.map((P) => [P, {}]));
const putI = (P, k, kind, xs) => { if (!xs.length) return; const e = (invW[P][k] ||= { kind, ids: [] }); e.ids.push(...xs); };
for (const inv of invoices.values()) {
  const carriers = ids(inv.carried_in).map((id) => acts.get(id)).filter(Boolean);
  if (carriers.length && carriers.every((a) => a.t == null)) putI(inv.pattern, 'an invoice whose every carrying act reached no home (signed, never lodged)', 'COUNT', [inv.row]);
  if (!carriers.length) putI(inv.pattern, 'an invoice in no public act: it reached no home as far as I can see (' + allKeepers.size + ' keepers; it may have gone sealed or outside MOR)', 'COUNT', [inv.row]);
}
for (const P of PATTERNS) for (const [k, v] of Object.entries(i1Counts.by_pattern[P].failures)) if (/paid twice|reused|posted again/.test(k)) putI(P, 'I1: ' + k, 'COUNT (I1’s, read unedited)', v.ids);
const twice = new Map(); // the same payer paying the same payee the same amount for the same Terms or request, more than once
for (const r of done.filter((r) => r.invoice)) { const inv = invoices.get(r.invoice); const k = [r.payer, r.payee, inv.amount_sats, ids(inv.terms).sort().join('+') || ids(inv.request_acts).sort().join('+')].join('|');
  if (ids(inv.terms).length || ids(inv.request_acts).length) (twice.get(k) || twice.set(k, []).get(k)).push(r.row); }
for (const rs of twice.values()) if (rs.length > 1) put(rowsOut.find((x) => x.row === rs[0]).pattern, 'one payer paid the same payee the same amount more than once for the same Terms or request (could be honest)', 'COUNT', rs);
const paidTwiceByTheBank = [...invoices.values()].filter((i) => !/^one of/.test(i.paid_by_how) && ids(i.paid_by).length > 1).map((i) => i.row);
const finish = (o) => Object.fromEntries(Object.entries(o).map(([P, v]) => [P, Object.fromEntries(Object.entries(v).sort().map(([k, e]) => { const u = [...new Set(e.ids)].sort(); return [k, { kind: e.kind, count: u.length, ids: u }]; }))]));

// Elegance, by pattern: acts and signers each payment needed, what was said twice, who had to be online.
function eleg(rs) {
  const s = rs.map((r) => r.sh[0].s); const inv = rs.map((r) => invoices.get(r.invoice));
  const nActs = s.map((x) => x.acts.length); const nSign = s.map((x) => x.act_signers.length);
  const wait = rs.map((r, j) => Math.round((r.t - T(inv[j].made)) / 1000));
  return {
    kind: 'COUNT, payments whose invoice I1 matched',
    payments: rs.length,
    mor_acts_per_payment: { what: 'request acts, carriers lodged before, Terms lodged before, closing acts', median: median(nActs), min: nActs.length ? Math.min(...nActs) : null, max: nActs.length ? Math.max(...nActs) : null, by_count: tally(nActs, String) },
    rail_steps_per_payment: { what: 'the invoice order and the pay order to the hosts’ bank, and the bank’s paid notice: always 3', value: rs.length ? 3 : null },
    mor_signers_per_payment: { what: 'distinct signers of those MOR acts (the hosts’ node, which signs every BOLT 11, beside)', median: median(nSign), min: nSign.length ? Math.min(...nSign) : null, max: nSign.length ? Math.max(...nSign) : null, by_count: tally(nSign, String) },
    said_twice: {
      price: { what: 'the BOLT 11 amount also written in the memo or in an act that carried it', count: s.filter((x) => x.price_in_memo || x.price_in_words).length },
      payee: { what: 'the identity paid both issued the invoice and signed a carrier or is the Terms’ receiver', count: s.filter((x) => x.payee_signed_a_carrier || x.payee_by_terms_receiver).length },
      terms: { what: 'Terms named in more than one way (I1’s tie_how: field, memo, words)', count: s.filter((x) => x.terms_tie_sources > 1).length },
      invoice_carried_in_more_than_one_act: { count: s.filter((x) => x.carriers_total > 1).length },
    },
    online: {
      the_hosts_bank: { what: 'every payment went through it', count: rs.length },
      the_payer: { what: 'at the moment of paying', count: rs.length },
      the_issuer_after_the_taker_asked: { what: 'the invoice was made after an act of the payer it answers was lodged: the issuer (or its program) had to be there between ask and payment', count: s.filter((x) => x.request_by_payer_before_made).length },
      the_issuer_ahead_only: { what: 'no act of the payer before the invoice was made', count: s.filter((x) => !x.request_by_payer_before_made).length },
      seconds_invoice_made_to_paid: { median: median(wait), min: wait.length ? Math.min(...wait) : null, max: wait.length ? Math.max(...wait) : null },
      seconds_request_to_invoice: { median: median(inv.map((i) => i.request_to_invoice_s).filter((x) => x !== '').map(Number)), seen: inv.filter((i) => i.request_to_invoice_s !== '').length },
    },
  };
}
const elegance = {};
for (const P of PATTERNS) elegance[P] = eleg(done.filter((r) => r.pattern === P && r.invoice)); // invoice known: one answer per payment
elegance['other, by I1 rule'] = Object.fromEntries([...new Set(done.filter((r) => r.pattern === 'other' && r.invoice).map((r) => r.rules[0]))].sort().map((k) => [k, eleg(done.filter((r) => r.pattern === 'other' && r.invoice && r.rules[0] === k))]));

const counts = {
  what: 'DubWeb A: for each payment of DubPay’s I1 list (Dubsar 57e48f3), what the taker was shown before paying, by pattern. Rerun: node reports/dubweb/investigations/open-offer-invoices/A/count.mjs',
  used_is_not_checked: 'Every number is a COUNT of what the acts and logs hold, except where marked CHECK (the core library’s verifier judged, or two byte strings were compared). A count never says a text, a rule or an app works.',
  before: 'Before = a keeper answered 200 or 409 to the act’s POST /acts at a time earlier than the pay order, both times from the postman’s log. Never a feed’s numbering. Where nothing was lodged before: as far as I can see, across ' + allKeepers.size + ' keepers.',
  i1: { commit: I1_COMMIT, rows: list.length, payments: payments.length, invoices: invoices.size, rerun: { kind: 'CHECK', ...i1Rerun } },
  read: { acts: acts.size, keepers_lodged_at: allKeepers.size, keepers_whose_feed_the_copy_holds: keepersWithActs.size, terms_roots: termsByRoot.size, terms_keys_seen: [...termsKeysSeen].sort((a, b) => a - b), terms_amount_field: 'none (encoding 2’s Terms carry no amount)',
    acts_recorded_at_postmark_place: recordedAtPlace.size, identity_acts: idAll.length, identity_acts_never_lodged: idNever, identity_acts_never_lodged_by_type: tally(idAll.filter((a) => a.t == null), (a) => 'type ' + a.d.type), anchoring_publications_the_kit_reads: anchorsRead },
  payments: { all: rowsOut.length, by_pattern: tally(rowsOut, (r) => r.pattern), by_basis: tally(rowsOut, (r) => r.basis) },
  shown_before_paying: groups,
  went_wrong: { payments: finish(W), invoices: finish(invW), one_invoice_paid_twice_by_the_bank: { kind: 'COUNT', what: 'an invoice I1 ties to more than one payment by a match (not one of N)', count: paidTwiceByTheBank.length, ids: paidTwiceByTheBank.sort() } },
  elegance,
};
writeFileSync(join(HERE, 'counts.json'), JSON.stringify(counts, null, 1) + '\n');
console.log(JSON.stringify({ i1_rerun_byte_identical: i1Rerun.byte_identical, payments: counts.payments }, null, 1));
