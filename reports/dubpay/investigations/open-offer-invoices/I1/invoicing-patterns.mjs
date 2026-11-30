// DubPay I1, the open-offer investigation: the round's invoicing, by pattern, in one list.
//
// READS, and never writes: ~/Documents/mor-round-2/_research/feeds/ (every home's feed pages and
// dubsar's relay.db, opened from a copy), _research/windows/*/acts/ (the acts each window kept),
// _research/postman/log/carried.jsonl (the postman's log: every letter carried, with its time) and
// _research/postman/bank-state.json (the bank's invoices). Decodes acts with the round's kit,
// _team/dubpay/wave-2/kit/ (the core library's WebAssembly binding); no other dependency.
// It NEVER opens _research/ACCESS-hosts-only.md, nor anything of the hosts' folders.
//
// WRITES, beside this file: list.json and list.csv (one row per invoice, on-chain address or
// payment of the round; ids, times, amounts, patterns and ties only, never an act's or a memo's
// text) and counts.json (the counts by pattern, and every failure with its ids).
//
//   node reports/dubpay/investigations/open-offer-invoices/I1/invoicing-patterns.mjs
//
// MOR_ROUND=/path/to/mor-round-2 reads another copy; MOR_KIT=/path/to/kit another kit. Node 22.5+.
//
// Reused from DubPay's header study (MOR, branch claude/dubpay-w4-header-study, dc69ed9a,
// reports/dubsar/dubpay/wave-4/H/header-study-money.mjs), copied, not imported, so this file
// stands alone: how it finds every act once (sections 1 and 2 there), when each act was first
// carried (the postman's POST /acts letters), the bank's invoices and their memos (the BOLT 11
// tag d, decoded here since the kit says only that a memo exists), and how a payment is tied to
// Terms (a memo naming the Terms, a Statement's key 9 `settlement`, a report line's `by`).
// New here: the invoice and pay orders of the postman's log, the payment-to-invoice match, the
// acts that carried each invoice, and the pattern rules (section 6), which are DubPay's.
//
// Used is not checked: every count here counts uses (an invoice made, a payment made), never
// that a rule, a text or an app works.

import { readFileSync, readdirSync, existsSync, writeFileSync, copyFileSync, mkdtempSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROUND = process.env.MOR_ROUND || join(process.env.HOME, 'Documents/mor-round-2');
const R = join(ROUND, '_research');
const KIT = process.env.MOR_KIT || join(ROUND, '_team/dubpay/wave-2/kit');
const { mor, plain, hex, SPECS } = await import(join(KIT, 'lib/core.mjs'));
const NEW = mor.agreementsNewSpecs();
const AG = NEW.terms.spec;      // Agreements' Terms (type 0) and Statement (type 1), encoding 2
const REPORT = NEW.report.spec; // the payment report (proposal 4)
const sha256 = (b) => createHash('sha256').update(b).digest('hex');
const T = (iso) => (iso ? Date.parse(iso) : null);

// ---------- 1. every act, each once (as the header study reads them) ----------
const acts = new Map();
function add(bytes) {
  let d; try { d = mor.describeAct(bytes); } catch { return; }
  if (!acts.has(d.id)) acts.set(d.id, { d, bytes });
}
for (const h of readdirSync(join(R, 'feeds')).sort()) {
  const dir = join(R, 'feeds', h);
  for (const f of readdirSync(dir).sort()) {
    if (!f.endsWith('.cbor')) continue;
    const v = mor.cborDecode(new Uint8Array(readFileSync(join(dir, f))));
    for (const e of Array.isArray(v) ? v : v.get(0)) add(e instanceof Uint8Array ? e : e[2]);
  }
  if (existsSync(join(dir, 'relay.db'))) { // opening relay.db in place rewrites its -shm file: read a copy
    const tmp = mkdtempSync(join(tmpdir(), 'dubpay-i1-'));
    for (const f of ['relay.db', 'relay.db-wal']) if (existsSync(join(dir, f))) copyFileSync(join(dir, f), join(tmp, f));
    const db = new DatabaseSync(join(tmp, 'relay.db'), { readOnly: true });
    for (const r of db.prepare('select bytes from items where kind = 0').all()) add(new Uint8Array(r.bytes));
    db.close(); rmSync(tmp, { recursive: true, force: true });
  }
}
for (const w of readdirSync(join(R, 'windows')).sort()) {
  const dir = join(R, 'windows', w, 'acts');
  if (existsSync(dir)) for (const f of readdirSync(dir)) if (f.endsWith('.mor')) add(new Uint8Array(readFileSync(join(dir, f))));
}

// When each act was first carried, and from which tray (the postman's log: a keeper's-side record,
// never a feed's numbering).
const log = readFileSync(join(R, 'postman/log/carried.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const firstCarried = new Map();
for (const x of log) if (x.event === 'carried' && x.method === 'POST' && x.path === '/acts' && x.sent) {
  const c = firstCarried.get(x.sent.sha256); if (!c || x.time < c.time) firstCarried.set(x.sent.sha256, { time: x.time, tray: x.tray });
}
const trayCount = new Map();
for (const a of acts.values()) {
  const c = firstCarried.get(sha256(a.bytes)); a.time = c?.time ?? null; a.t = T(a.time);
  if (c && a.d.signer) { const m = trayCount.get(a.d.signer) || new Map(); m.set(c.tray, (m.get(c.tray) || 0) + 1); trayCount.set(a.d.signer, m); }
  if (a.d.public && a.d.spec === SPECS.text && a.d.type === 0) { const t = mor.cborDecode(a.d.payload).get(0); if (typeof t === 'string') a.text = t; }
}
const windowOfSigner = (s) => { const m = trayCount.get(s); return m ? [...m].sort((x, y) => y[1] - x[1])[0][0] : null; };
const actByPrefix = new Map(); for (const id of acts.keys()) { const k = id.slice(0, 8); actByPrefix.set(k, actByPrefix.has(k) ? null : id); }

// ---------- 2. the bank's invoices, their memos and expiry; the log's orders ----------
const bank = JSON.parse(readFileSync(join(R, 'postman/bank-state.json'), 'utf8'));
const CH = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
function bolt11Tags(req) { // tag d (memo) and tag x (expiry, seconds); the kit gives neither.
  // The header study's memo reader did not stop before the signature: on an invoice with no memo it
  // could read signature bytes as one (six such memos there); this one stops.
  const s = req.toLowerCase(), i = s.lastIndexOf('1'); const d = [...s.slice(i + 1, -6)].map((c) => CH.indexOf(c));
  const out = { memo: null, expiry: 3600 }; // BOLT 11: expiry defaults to 3600 seconds
  const end = d.length - 104; // the last 104 groups are the signature, never tagged fields
  for (let p = 7; p + 3 <= end;) {
    const t = CH[d[p]], len = d[p + 1] * 32 + d[p + 2], data = d.slice(p + 3, p + 3 + len); p += 3 + len;
    if (t === 'd') { let bits = 0, acc = 0; const o = []; for (const v of data) { acc = ((acc << 5) | v) & 0xffffff; bits += 5; if (bits >= 8) { bits -= 8; o.push((acc >> bits) & 255); } } out.memo = Buffer.from(o).toString('utf8'); }
    if (t === 'x') out.expiry = data.reduce((n, v) => n * 32 + v, 0);
  }
  return out;
}
const identities = new Set([...acts.values()].map((a) => a.d.signer).filter(Boolean));
for (const v of Object.values(bank.accounts)) identities.add(v.identity);
const idByPrefix = new Map(); for (const id of identities) { const k = id.slice(0, 8); idByPrefix.set(k, idByPrefix.has(k) ? null : id); }

const invoices = new Map();
for (const [hash, v] of Object.entries(bank.invoices)) {
  const li = mor.lightningInvoice(v.request); const tg = bolt11Tags(v.request);
  invoices.set(hash, { hash, request: v.request, issuer: v.identity, tray: v.tray, amount: v.amount, paid: v.paid ?? null, state: v.state, made: v.made,
    memo: tg.memo, dh: li.descriptionHash ?? null, expiresAt: (Number(li.timestamp) + tg.expiry) * 1000, carriers: [], named: [] });
}
const orders = log.filter((l) => l.event === 'carried' && l.to === 'bank' && l.order);
const roundEnd = Math.max(...log.map((l) => T(l.time)));
// Invoice orders and invoices, paired per issuer in time order (each issuer has as many of one as
// of the other; the largest gap is printed in counts.json).
const invOrders = orders.filter((o) => o.order.do === 'invoice');
let maxOrderGap = 0;
{
  const byIssuer = new Map();
  for (const o of invOrders) (byIssuer.get(o.identity) || byIssuer.set(o.identity, { o: [], i: [] }).get(o.identity)).o.push(o);
  for (const i of invoices.values()) (byIssuer.get(i.issuer) || byIssuer.set(i.issuer, { o: [], i: [] }).get(i.issuer)).i.push(i);
  for (const [, v] of byIssuer) {
    if (v.o.length !== v.i.length) throw new Error('invoice orders and invoices differ for an issuer');
    v.o.sort((a, b) => T(a.time) - T(b.time)); v.i.sort((a, b) => T(a.made) - T(b.made));
    v.i.forEach((inv, j) => { inv.order = v.o[j]; maxOrderGap = Math.max(maxOrderGap, Math.abs(T(v.o[j].time) - T(inv.made))); });
  }
}
// Pay orders and the bank's paid notices (the notice names the payee), paired in time order within
// each postman pass; a notice follows each pay order that was done.
const payOrders = orders.filter((o) => o.order.do === 'pay').sort((a, b) => T(a.time) - T(b.time));
const notices = log.filter((l) => l.event === 'notice' && l.kind === 'paid');
const payments = payOrders.map((o) => ({ id: o.letter, payer: o.identity, time: o.time, t: T(o.time), pass: o.pass, tray: o.tray, outcome: o.outcome, reason: o.reason ?? null, payee: null, notice: null, invoice: null, how: null, candidates: [] }));
{
  const byPass = new Map(); for (const n of notices) (byPass.get(n.pass) || byPass.set(n.pass, []).get(n.pass)).push(n);
  const done = new Map(); for (const p of payments) if (p.outcome === 'done') (done.get(p.pass) || done.set(p.pass, []).get(p.pass)).push(p);
  for (const [pass, ps] of done) {
    const ns = (byPass.get(pass) || []).sort((a, b) => T(a.time) - T(b.time));
    if (ns.length !== ps.length) throw new Error('paid notices and pay orders differ in pass ' + pass);
    ps.forEach((p, j) => { p.payee = ns[j].identity; p.notice = ns[j].letter; });
  }
}
// On-chain: the bank's addresses (a request to be paid, with no amount) and its send orders.
const addrOrders = orders.filter((o) => o.order.do === 'address');
const sendOrders = orders.filter((o) => o.order.do === 'send');

// ---------- 3. Terms, Statements, reports: the ties the header study used ----------
const termsIds = new Set(); const termsRoot = new Map();
for (const a of acts.values()) if (a.d.public && a.d.spec === AG && a.d.type === 0) {
  const p = mor.cborDecode(a.d.payload); const root = p.has(1) ? hex(p.get(1)) : a.d.id;
  termsIds.add(a.d.id); termsIds.add(root); termsRoot.set(a.d.id, root); termsRoot.set(root, root);
}
const termsByPrefix = new Map(); for (const id of termsIds) { const k = id.slice(0, 8); termsByPrefix.set(k, termsByPrefix.has(k) && termsByPrefix.get(k) !== id ? null : id); }
const fieldTies = new Map(); // invoice hash -> [{kind, act, terms}]
const addTie = (h, x) => { if (!invoices.has(h)) return; (fieldTies.get(h) || fieldTies.set(h, []).get(h)).push(x); };
for (const a of acts.values()) {
  if (!a.d.public || !a.d.payload) continue;
  if (a.d.spec === AG && a.d.type === 1) {
    const p = mor.cborDecode(a.d.payload);
    if (p.has(9)) addTie(hex(p.get(9)), { kind: 'Statement key 9 settlement', act: a.d.id, terms: [hex(p.get(1)), hex(p.get(0))].filter((x) => termsIds.has(x)) });
  } else if (a.d.spec === REPORT) {
    const p = mor.cborDecode(a.d.payload); const call = hex(p.get(0)[0]);
    for (const l of p.get(2) || []) { const by = l[0] === 0 ? l[2] : l[0] === 1 ? l[3] : null; if (by) addTie(hex(by), { kind: l[0] === 0 ? 'report received line by' : 'report passed-on line by', act: a.d.id, terms: termsIds.has(call) ? [call] : [] }); }
  }
}

// ---------- 4. every act that carries or names an invoice ----------
// A carrier holds the BOLT 11 string (anyone holding it can pay); a naming act holds only the
// payment hash (bytes or hex). Sealed acts cannot be read: an invoice sent sealed is not seen.
function scan(x, a, found) {
  if (typeof x === 'string') {
    for (const m of x.matchAll(/lnbcrt[0-9a-z]{20,}/g)) { try { const h = mor.lightningInvoice(m[0]).paymentHash; if (invoices.has(h)) found.carry.add(h); } catch {} }
    for (const m of x.matchAll(/[0-9a-f]{64}/g)) if (invoices.has(m[0])) found.name.add(m[0]);
  } else if (x instanceof Uint8Array) { if (x.length === 32 && invoices.has(hex(x))) found.name.add(hex(x)); else if (x.length > 40) { try { scan(mor.cborDecode(x), a, found); } catch {} } }
  else if (Array.isArray(x)) x.forEach((y) => scan(y, a, found));
  else if (x instanceof Map) for (const [k, v] of x) { scan(k, a, found); scan(v, a, found); }
}
const MACHINE = /^([A-Z]+) v(\d+) \|/; // fixed-field lines written by a program ("INVOICE v1 | ask <id> | invoice …")
const asks = []; // machine-form ASK lines and the INVOICE lines that answer them
for (const a of acts.values()) {
  if (!a.d.public || !a.d.payload) continue;
  let p; try { p = mor.cborDecode(a.d.payload); } catch { continue; }
  const found = { carry: new Set(), name: new Set() }; scan(p, a, found);
  for (const h of found.carry) invoices.get(h).carriers.push(a);
  for (const h of found.name) if (!found.carry.has(h)) invoices.get(h).named.push(a);
  const mf = a.text?.match(MACHINE);
  if (mf && (mf[1] === 'ASK' || mf[1] === 'INVOICE')) asks.push({ a, kind: mf[1], ask: a.text.match(/\|\s*ask\s+([0-9a-f]{8,64})/)?.[1] ?? null });
}
// What a carrier says of its taker, read by pattern (DubPay's): the identities it names by id
// (8 or more hex characters) other than its signer, and the acts of others it answers.
function readCarrier(a) {
  const t = a.text || '';
  const ids = new Set(), answers = new Set();
  for (const m of t.matchAll(/(?<![0-9a-f])([0-9a-f]{8,64})(?![0-9a-f])/g)) {
    const id = idByPrefix.get(m[1].slice(0, 8)); if (id && id !== a.d.signer && id.startsWith(m[1])) ids.add(id);
  }
  const seg = t.match(/answering[^:.]*/i)?.[0] || '';
  for (const m of seg.matchAll(/(?<![0-9a-f])([0-9a-f]{8,64})(?![0-9a-f])/g)) {
    const id = actByPrefix.get(m[1].slice(0, 8)); const r = id && acts.get(id);
    if (r && id.startsWith(m[1]) && r.d.signer !== a.d.signer) answers.add(id);
  }
  return { ids: [...ids], answers: [...answers], machine: MACHINE.test(t) ? t.match(MACHINE)[1] : null, ask: t.match(/\|\s*ask\s+([0-9a-f]{8,64})/)?.[1] ?? null };
}
// What a memo names, read by pattern (DubPay's). Only the classes go into the list, never the memo.
const TAKER_PHRASE = /\b(?:for|buyer|from|reader)\s+(?!the\b|my\b|an?\b|all\b|you\b|buyers\b)[A-Za-zÀ-ÿ]/i;
// A memo ending in a single name after a comma ("…, ana"), unless that word is one of the round's
// nouns for the thing sold, names a taker too.
const TRAILING_NAME = /,\s*(?:share of\s+)?([A-Za-zÀ-ÿ]{2,})(?:\s+[a-z])?\s*$/;
const NOT_A_NAME = new Set(['copy', 'share', 'setup', 'stems', 'test', 'sale', 'entry', 'pack', 'returned', 'late']);
const BATCH_WORDS = /\bbatch\b|\b\d+\s+of\s+\d+\b|\binvoice\s+\d+\b|\bno\.?\s*\d+\b/i;
function readMemo(inv) {
  const m = inv.memo || ''; const tn = m.match(TRAILING_NAME);
  const r = { present: !!inv.memo, takerIds: [], requests: [], terms: [], phrase: TAKER_PHRASE.test(m) || (!!tn && !NOT_A_NAME.has(tn[1].toLowerCase())), trailing: tn && !NOT_A_NAME.has(tn[1].toLowerCase()) ? tn[1].toLowerCase() : null, batchWords: BATCH_WORDS.test(m), classes: new Set() };
  for (const x of m.matchAll(/(?<![0-9a-f])([0-9a-f]{8,64})(?![0-9a-f])/g)) {
    const h = x[1], k = h.slice(0, 8);
    const tm = termsByPrefix.get(k); if (tm && tm.startsWith(h)) { r.terms.push(tm); r.classes.add('terms'); continue; }
    const id = idByPrefix.get(k); if (id && id.startsWith(h)) { if (id !== inv.issuer) { r.takerIds.push(id); r.classes.add('identity'); } else r.classes.add('issuer'); continue; }
    const aid = actByPrefix.get(k); const a = aid && acts.get(aid);
    if (a && aid.startsWith(h)) { if (a.d.signer !== inv.issuer) { r.requests.push(aid); r.classes.add('act of another'); } else r.classes.add('act of the issuer'); continue; }
    r.classes.add('unresolved id');
  }
  if (r.phrase) r.classes.add('a taker by name');
  if (r.batchWords) r.classes.add('a number in a series');
  if (!r.present) r.classes.add('no memo');
  return r;
}

// ---------- 5. which payment paid which invoice ----------
// The bank keeps no payer and no time of payment on an invoice. A done pay order names the payer;
// its paid notice names the payee. The invoice is one of the payee's settled invoices made before
// the payment. Assigned when only one candidate is left, or when exactly one candidate has evidence
// of this payer (its memo or its carrier names the payer by id, the payer's own act carries or
// names it, or it answers the payer's act); repeated until nothing changes. Otherwise "one of N".
for (const inv of invoices.values()) {
  inv.memoRead = readMemo(inv);
  // The invoice's own description hash may be an act's id: the act that asked for it (Hop's
  // answerer binds an invoice to its asking act this way).
  inv.dhAct = inv.dh && acts.has(inv.dh) ? inv.dh : null;
  inv.dhOther = inv.dhAct && acts.get(inv.dhAct).d.signer !== inv.issuer ? inv.dhAct : null;
  inv.carriers.sort((x, y) => (x.t ?? Infinity) - (y.t ?? Infinity));
  inv.carrierReads = inv.carriers.map(readCarrier);
}
const evidence = (inv, payer) => (inv.dhOther && acts.get(inv.dhOther).d.signer === payer) ||
  inv.memoRead.takerIds.includes(payer) || inv.memoRead.requests.some((r) => acts.get(r).d.signer === payer) ||
  inv.carrierReads.some((c) => c.ids.includes(payer) || c.answers.some((r) => acts.get(r).d.signer === payer)) ||
  inv.carriers.some((a) => a.d.signer === payer) || inv.named.some((a) => a.d.signer === payer);
const namesAnother = (inv, payer) => [...inv.memoRead.takerIds, ...(inv.dhOther ? [acts.get(inv.dhOther).d.signer] : [])].some((x) => x !== payer);
{
  const settled = [...invoices.values()].filter((i) => i.state === 'settled'); const used = new Set();
  const open = payments.filter((p) => p.outcome === 'done');
  const cands = (p) => settled.filter((i) => i.issuer === p.payee && T(i.made) <= p.t + 1000 && !used.has(i.hash));
  for (let changed = true; changed;) {
    changed = false;
    for (const p of open) {
      if (p.invoice) continue;
      const c = cands(p); let pick = null, how = null;
      if (c.length === 1) { pick = c[0]; how = 'the only settled invoice of the payee left'; }
      else { const e = c.filter((i) => evidence(i, p.payer)); if (e.length === 1) { pick = e[0]; how = 'the only one naming or answering the payer'; }
        else if (!e.length) { const f = c.filter((i) => !namesAnother(i, p.payer)); if (f.length === 1) { pick = f[0]; how = 'the only one not named for another taker'; } } }
      if (pick) { p.invoice = pick.hash; p.how = how; used.add(pick.hash); pick.paidBy = p; changed = true; }
    }
  }
  for (const p of open) if (!p.invoice) {
    const c = cands(p); p.candidates = c.map((i) => i.hash); p.how = 'one of ' + p.candidates.length;
    if (new Set(c.map((i) => i.paid)).size === 1) p.amountIfAllAgree = c[0].paid; // the amount is known though the invoice is not
    for (const h of p.candidates) (invoices.get(h).maybePaidBy ||= []).push(p);
  }
}

// ---------- 6. the pattern rules (DubPay's), first that applies wins ----------
// rent       issuer's tray is the hosts' and the memo opens "rent": made on the hosts' schedule for
//            a known home, neither on request nor for takers not yet known -> other, named.
// answerer   made by a program, on its own when the request came. A program made it when: the first
//            act carrying it is a fixed-field INVOICE line naming the ASK it answers; or the invoice's
//            description hash is the id of the act that asked for it (no person types a hash into a
//            bank order; Hop's answerer binds this way); or a fixed-field CLAIM line carries it. "On
//            its own when the request came": an INVOICE line naming its ASK, or made within
//            ANSWER_WITHIN_S seconds of the asking act's first carriage. Wins over manual: the
//            binding is evidence a program made it; a person's answer has no such evidence.
// swept      made by a program (as above) but later than that: run over requests left waiting
//            -> other, named. Wins over manual for the same reason.
// manual     a taker is known: the memo names an identity other than the issuer, an act of another
//            signer, or a taker by name; or the first carrier names an identity other than its signer
//            or answers another signer's act. And it is the one invoice of its postman pass for that
//            taker (a taker is keyed by identity or name and the Terms the memo names, since one buyer
//            may take several entries; where the memo names none, a carrier naming at least as many
//            takers as it carries invoices of this issuer counts as one taker each).
//            Wins over batch: batch's mark is takers not yet known, and here one is known.
// ahead for one known taker   a taker is known, and the issuer made several invoices in one pass
//            for that one taker (a service that will pay several shares) -> other, named.
// batch      no taker is known; it is published in a public act or its memo numbers it in a series;
//            and the issuer made it with others in one postman pass, or its memo numbers it.
// one for anyone   no taker is known, made alone, published in a public act -> other, named.
// unseen, several  no taker is known, no public act carries it, made with others in one pass: a
//            batch cannot be told from invoices sent sealed one by one -> other, named.
// unseen     made alone, no public act carries it, its memo names no taker (sealed, or given
//            outside MOR) -> other, named.
// unplaced   anything else -> other, counted.
const ANSWER_WITHIN_S = 600; // DubPay's bound: ten minutes, many postman passes
const passGroups = new Map();
for (const inv of invoices.values()) { const k = inv.issuer + '|' + inv.order.pass; (passGroups.get(k) || passGroups.set(k, []).get(k)).push(inv); }
const askIds = new Set(asks.filter((x) => x.kind === 'ASK').map((x) => x.a.d.id));
for (const inv of invoices.values()) { // who the invoice names as its taker, from its memo and its first carrier
  const m = inv.memoRead, c = inv.carrierReads[0] || null;
  const memoKeys = [...new Set([...m.takerIds, ...m.requests.map((x) => acts.get(x).d.signer)])];
  if (inv.dhOther) memoKeys.push('request:' + inv.dhOther); // one request, one invoice
  const termsKey = m.terms.length ? '|' + [...new Set(m.terms.map((t) => termsRoot.get(t) || t))].sort().join('+') : '';
  if (memoKeys.length) inv.takerKey = memoKeys.sort().join('+') + termsKey; // one buyer may take several entries
  else if (m.phrase) inv.takerKey = 'name:' + (inv.memo.match(/\b(?:for|buyer|from|reader)\s+([^\s,()]+)/i)?.[1] || m.trailing || inv.hash).toLowerCase() + termsKey;
  else if (c) {
    const cTakers = [...new Set([...c.ids, ...c.answers.map((x) => acts.get(x).d.signer)])];
    const carriedHere = [...invoices.values()].filter((j) => j.issuer === inv.issuer && j.carriers[0] === inv.carriers[0]).length;
    if (cTakers.length && cTakers.length >= carriedHere) inv.takerKey = 'carrier-one-each:' + inv.hash;
    else if (cTakers.length) inv.takerKey = cTakers.sort().join('+');
  }
  inv.takers = [...new Set([...(inv.dhOther ? [acts.get(inv.dhOther).d.signer] : []), ...m.takerIds, ...m.requests.map((x) => acts.get(x).d.signer), ...(c ? [...c.ids, ...c.answers.map((x) => acts.get(x).d.signer)] : [])])];
  inv.takerBy = [inv.dhOther && "description hash names another's act", m.takerIds.length && 'memo names an identity', m.requests.length && 'memo names an act of another', m.phrase && 'memo names a taker by name',
    c?.ids.length && 'carrier names an identity', c?.answers.length && "carrier answers another's act"].filter(Boolean);
}
for (const inv of invoices.values()) {
  const m = inv.memoRead, c0 = inv.carrierReads[0] || null;
  const group = passGroups.get(inv.issuer + '|' + inv.order.pass); inv.groupSize = group.length;
  const known = inv.takerBy.length > 0;
  const ownKey = !!inv.takerKey && group.filter((i) => i.takerKey === inv.takerKey).length === 1; // no other invoice of the pass is for the same taker
  inv.requestActs = [...new Set([...(inv.dhAct ? [inv.dhAct] : []), ...m.requests, ...(c0 ? c0.answers : [])])];
  const reqT0 = inv.requestActs.map((r) => acts.get(r).t).filter((t) => t != null && t <= T(inv.made));
  const lat = reqT0.length ? (T(inv.made) - Math.max(...reqT0)) / 1000 : null;
  const machineInvoice = c0 && c0.machine === 'INVOICE' && c0.ask && askIds.has(actByPrefix.get(c0.ask.slice(0, 8)));
  inv.byProgram = machineInvoice ? 'an INVOICE line naming its ASK' : inv.dhAct ? 'its description hash is the asking act\u2019s id' : c0?.machine === 'CLAIM' ? 'a CLAIM line carries it' : null;
  let pattern, rule, kind = null;
  if (inv.tray === 'hosts' && /^rent\b/i.test(inv.memo || '')) { pattern = 'other'; kind = 'rent on the hosts’ schedule'; rule = 'rent'; }
  else if (machineInvoice || (inv.byProgram && lat != null && lat <= ANSWER_WITHIN_S)) { pattern = 'answerer'; rule = 'answerer'; if (machineInvoice) inv.requestActs = [actByPrefix.get(c0.ask.slice(0, 8))]; }
  else if (inv.byProgram) { pattern = 'other'; kind = 'swept: a program\u2019s binding, run later over waiting requests'; rule = 'swept'; }
  else if (known && (group.length === 1 || ownKey)) { pattern = 'manual'; rule = 'manual'; }
  else if (known) { pattern = 'other'; kind = 'several ahead for one known taker'; rule = 'ahead for one known taker'; }
  else if ((inv.carriers.length || m.batchWords) && (group.length > 1 || m.batchWords)) { pattern = 'batch'; rule = 'batch'; }
  else if (inv.carriers.length) { pattern = 'other'; kind = 'one invoice published for anyone'; rule = 'one for anyone'; }
  else if (group.length > 1) { pattern = 'other'; kind = 'unseen: several made at once, in no public act, naming no taker'; rule = 'unseen, several'; }
  else if (!m.requests.length && !m.takerIds.length) { pattern = 'other'; kind = m.terms.length ? 'unseen: in no public act, memo names Terms only' : 'unseen: in no public act, memo names nothing'; rule = 'unseen'; }
  else { pattern = 'other'; kind = 'unplaced by any rule'; rule = 'unplaced'; }
  Object.assign(inv, { pattern, rule, kind });
  // request -> invoice, where a request is seen and was carried before the invoice was made
  const reqT = inv.requestActs.map((r) => acts.get(r).t).filter((t) => t != null && t <= T(inv.made));
  inv.requestToInvoiceS = reqT.length ? Math.round((T(inv.made) - Math.max(...reqT)) / 1000) : null;
  // ties to Terms, and how
  const ties = [];
  for (const x of fieldTies.get(inv.hash) || []) for (const t of x.terms) ties.push({ terms: t, how: 'an act’s field (' + x.kind + ')', act: x.act });
  for (const t of m.terms) ties.push({ terms: t, how: 'a memo' });
  if (inv.dhAct) { const ra = acts.get(inv.dhAct); if (ra.d.public && ra.d.spec === AG && ra.d.type === 1) { const p = mor.cborDecode(ra.d.payload); for (const t of [hex(p.get(1)), hex(p.get(0))]) if (termsIds.has(t)) ties.push({ terms: t, how: 'an act\u2019s field (the asking Statement its description hash names)', act: inv.dhAct }); } }
  for (const a of inv.carriers) for (const x of (a.text || '').matchAll(/(?<![0-9a-f])([0-9a-f]{8,64})(?![0-9a-f])/g)) { const tm = termsByPrefix.get(x[1].slice(0, 8)); if (tm && tm.startsWith(x[1])) ties.push({ terms: tm, how: 'words only (the act that carried it)', act: a.d.id }); }
  inv.ties = ties;
  inv.tieHow = ties.length ? [...new Set(ties.map((x) => x.how.replace(/ \(.*\)$/, '')))].sort().join('; ') : 'none';
  inv.termsRoots = [...new Set(ties.map((x) => termsRoot.get(x.terms) || x.terms))];
}

// ---------- 7. the rows ----------
const iso = (ms) => (ms == null || !Number.isFinite(ms) ? null : new Date(ms).toISOString());
const rows = [];
for (const inv of [...invoices.values()].sort((a, b) => T(a.made) - T(b.made))) {
  const firstPub = inv.carriers.find((a) => a.t != null);
  const reports = (fieldTies.get(inv.hash) || []).filter((x) => x.kind.startsWith('report')).map((x) => x.act);
  const stmts = (fieldTies.get(inv.hash) || []).filter((x) => x.kind.startsWith('Statement')).map((x) => x.act);
  rows.push({
    row: inv.hash, row_kind: 'invoice', pattern: inv.pattern, rule: inv.rule, other_kind: inv.kind,
    rail: 'Lightning (regtest), the hosts’ bank', issuer: inv.issuer, issuer_window: inv.tray,
    made: inv.made, made_from: 'the bank’s record (made); its invoice order in the postman’s log is ' + inv.order.letter,
    order_letter: inv.order.letter, order_pass: inv.order.pass, made_with_in_pass: inv.groupSize,
    amount_sats: inv.amount, expires: iso(inv.expiresAt),
    memo: [...inv.memoRead.classes].sort().join('; '),
    taker_known_by: inv.takerBy.join('; ') || 'none', takers_named: inv.takers,
    by_program: inv.byProgram, description_hash_names: inv.dhAct,
    request_acts: inv.requestActs, request_to_invoice_s: inv.requestToInvoiceS,
    carried_in: inv.carriers.map((a) => a.d.id), first_carried: firstPub ? firstPub.time : null,
    named_in: inv.named.map((a) => a.d.id),
    terms: inv.termsRoots, tie_how: inv.tieHow,
    state: inv.state, paid_sats: inv.state === 'settled' ? inv.paid : 0,
    paid_by: inv.paidBy ? [inv.paidBy.id] : (inv.maybePaidBy || []).map((p) => p.id),
    paid_by_how: inv.paidBy ? inv.paidBy.how : inv.maybePaidBy ? 'one of ' + inv.maybePaidBy.length + ' payments to this issuer' : null,
    payer: inv.paidBy ? inv.paidBy.payer : null,
    closed: inv.state === 'settled' ? 'the bank: settled' : inv.state === 'canceled' ? 'the bank: canceled' : 'nothing (open)',
    closed_in_mor: [...reports.map(() => 'report'), ...stmts.map(() => 'Statement')].length ? [...new Set([...reports.map(() => 'a report names it'), ...stmts.map(() => 'a Statement names it')])].join('; ') : 'nothing',
    closing_acts: [...reports, ...stmts],
  });
}
const addrRows = addrOrders.map((o) => ({ row: o.letter, row_kind: 'on-chain address', pattern: 'other', rule: 'on-chain address', other_kind: 'an on-chain address (no amount, no memo)', rail: 'on-chain (regtest), the hosts’ bank', issuer: o.identity, issuer_window: o.tray, made: o.time, made_from: 'the postman’s log (address order)', order_letter: o.letter, order_pass: o.pass, state: 'no deposit seen by the bank', closed: 'nothing' }));
const payRows = payments.map((p) => ({ row: p.id, row_kind: 'payment', pattern: p.invoice ? invoices.get(p.invoice).pattern : null, rail: 'Lightning (regtest), the hosts’ bank',
  payer: p.payer, payer_window: p.tray, made: p.time, made_from: 'the postman’s log (pay order)', order_pass: p.pass, outcome: p.outcome,
  reason: p.reason ? p.reason.replace(/\d+/g, 'n') : null, payee: p.payee, notice_letter: p.notice,
  invoice: p.invoice, invoice_how: p.how, invoice_candidates: p.candidates, paid_sats: p.invoice ? invoices.get(p.invoice).paid : p.amountIfAllAgree ?? null }));
const sendRows = sendOrders.map((o) => ({ row: o.letter, row_kind: 'payment', pattern: null, rail: 'on-chain (regtest), the hosts’ bank', payer: o.identity, payer_window: o.tray, made: o.time, made_from: 'the postman’s log (send order)', order_pass: o.pass, outcome: o.outcome, reason: null, payee: null, invoice: null, invoice_how: 'the log does not say where it went' }));
const all = [...rows, ...addrRows, ...payRows, ...sendRows];

// ---------- 8. counts and failures ----------
const PATTERNS = ['manual', 'batch', 'answerer', 'other'];
const median = (xs) => { if (!xs.length) return null; const s = xs.slice().sort((a, b) => a - b); return s[Math.floor((s.length - 1) / 2)]; };
const tally = (xs, f) => { const o = {}; for (const x of xs) { const k = f(x); o[k] = (o[k] || 0) + 1; } return o; };
const inv = [...invoices.values()];
const fail = Object.fromEntries(PATTERNS.map((p) => [p, {}]));
const put = (p, k, ids) => { if (ids.length) (fail[p][k] ||= []).push(...ids); };
for (const i of inv) {
  const P = i.pattern;
  if (i.state !== 'settled' && i.expiresAt < roundEnd) put(P, 'expired unpaid (expiry passed before the round ended)', [i.hash]);
  if (i.state === 'canceled') put(P, 'canceled by the bank', [i.hash]);
  const fp = i.carriers.find((a) => a.t != null); if (fp && fp.t > i.expiresAt) put(P, 'first published after it expired', [i.hash]);
  if (i.paidBy && i.takers.length && !i.takers.includes(i.paidBy.payer)) put(P, 'paid by someone other than the taker it named', [i.hash]);
  const addressees = new Set(i.carrierReads.flatMap((c) => c.ids)); const signers = new Set(i.carriers.map((a) => a.d.signer));
  const strongRoots = new Set(i.ties.filter((x) => !x.how.startsWith('words only')).map((x) => termsRoot.get(x.terms) || x.terms));
  if (strongRoots.size > 1) put(P, 'reused: tied by memo or field to more than one Terms', [i.hash]);
  if (signers.size > 1) put(P, 'reused: carried by more than one signer', [i.hash]);
  if (i.carriers.length > 1) put(P, 'posted again (carried in more than one act)', [i.hash]);
  if (P === 'batch' && i.state === 'settled' && !i.paidBy) put(P, 'paid, but which taker paid it cannot be told from the log', [i.hash]);
  if (i.rule !== 'rent' && i.state === 'settled' && i.tieHow === 'none' && !i.requestActs.length && !i.takers.length) put(P, 'paid for nothing an act or memo names (no Terms, no request, no taker)', [i.hash]);
}
// Two settled invoices answering the same request act, or naming the same taker under the same Terms.
{
  const key = new Map();
  for (const i of inv.filter((x) => x.state === 'settled')) {
    const memoTerms = [...new Set(i.memoRead.terms.map((t) => termsRoot.get(t) || t))].sort().join('+');
    const ks = [...[...(i.dhAct ? [i.dhAct] : []), ...i.memoRead.requests].map((r) => 'req:' + i.issuer + '|' + r), ...(memoTerms ? i.memoRead.takerIds.map((t) => 'tt:' + i.issuer + '|' + t + '|' + memoTerms) : [])]; // one issuer, one ask
    for (const k of ks) (key.get(k) || key.set(k, new Set()).get(k)).add(i);
  }
  const seen = new Set();
  for (const [, s] of key) if (s.size > 1) for (const i of s) if (!seen.has(i.hash)) { seen.add(i.hash); put(i.pattern, 'paid twice for one ask (two settled invoices of one issuer whose memo or description hash names the same request, or whose memo names the same taker and Terms)', [i.hash]); }
}
const payFails = payments.filter((p) => p.outcome !== 'done');
const answered = new Set(asks.filter((x) => x.kind === 'INVOICE' && x.ask).map((x) => actByPrefix.get(x.ask.slice(0, 8))));
const askRows = asks.filter((x) => x.kind === 'ASK').map((x) => ({ ask: x.a.d.id, signer: x.a.d.signer, answered: answered.has(x.a.d.id) }));
// Requests a program left waiting: Statements by others under an agreement whose Statements a
// program answered (by description hash) that no invoice's description hash names. That they are
// requests is INFERRED from their siblings; the kind of Statement is not read.
const answeredReq = new Set(inv.filter((i) => i.dhAct).map((i) => i.dhAct));
const waiting = new Map(); // issuer -> [statement ids]
for (const iss of new Set(inv.filter((i) => i.dhOther).map((i) => i.issuer))) {
  const aggs = new Set(inv.filter((i) => i.issuer === iss && i.dhOther && acts.get(i.dhOther).d.spec === AG && acts.get(i.dhOther).d.type === 1).map((i) => hex(mor.cborDecode(acts.get(i.dhOther).d.payload).get(0))));
  const left = [...acts.values()].filter((a) => a.d.public && a.d.spec === AG && a.d.type === 1 && a.d.signer !== iss && !answeredReq.has(a.d.id) && a.t != null && aggs.has(hex(mor.cborDecode(a.d.payload).get(0))));
  if (left.length) waiting.set(iss, left.map((a) => a.d.id));
}
for (const i of inv.filter((x) => x.dhOther)) if (waiting.has(i.issuer)) put(i.pattern, 'program left requests unanswered (Statements under the same agreement that no invoice answers; INFERRED requests)', waiting.get(i.issuer));
// An answerer that stopped: its ASK lines left unanswered, or all its answers in one run of an hour.
for (const x of askRows.filter((r) => !r.answered)) put('answerer', 'ASK lines no INVOICE line answers', [x.ask]);
for (const iss of new Set(inv.filter((i) => i.pattern === 'answerer').map((i) => i.issuer))) {
  const ts = inv.filter((i) => i.issuer === iss && i.byProgram).map((i) => T(i.made));
  if (Math.max(...ts) - Math.min(...ts) <= 3600e3) put('answerer', 'answered in one run of an hour or less, and never again', [iss]);
  if (inv.some((i) => i.issuer === iss && !i.byProgram)) put('answerer', 'its issuer also made invoices that bear no program\u2019s mark', [iss]);
}

const per = {};
for (const P of PATTERNS) {
  const xs = inv.filter((i) => i.pattern === P);
  const lat = xs.map((i) => i.requestToInvoiceS).filter((x) => x != null);
  per[P] = {
    invoices: xs.length, sats_asked: xs.reduce((s, i) => s + i.amount, 0),
    paid: xs.filter((i) => i.state === 'settled').length, sats_paid: xs.reduce((s, i) => s + (i.state === 'settled' ? i.paid : 0), 0),
    unpaid_open: xs.filter((i) => i.state === 'open').length, unpaid_canceled: xs.filter((i) => i.state === 'canceled').length,
    closed_by_the_bank: xs.filter((i) => i.state !== 'open').length, closed_in_mor_by_a_report_or_statement: xs.filter((i) => (fieldTies.get(i.hash) || []).length).length,
    tied_to_terms: xs.filter((i) => i.termsRoots.length).length, tied_how: tally(xs.filter((i) => i.termsRoots.length), (i) => i.tieHow),
    issuers: new Set(xs.map((i) => i.issuer)).size, issuer_windows: new Set(xs.map((i) => i.tray)).size,
    takers_named: new Set(xs.flatMap((i) => i.takers)).size,
    payers_seen: new Set(xs.filter((i) => i.paidBy).map((i) => i.paidBy.payer)).size,
    paid_with_payer_known: xs.filter((i) => i.paidBy).length, paid_with_payer_one_of_n: xs.filter((i) => i.state === 'settled' && !i.paidBy).length,
    request_to_invoice_seconds: { seen: lat.length, median: median(lat), min: lat.length ? Math.min(...lat) : null, max: lat.length ? Math.max(...lat) : null },
    in_a_public_act: xs.filter((i) => i.carriers.length).length,
    made_by_a_program: tally(xs.filter((i) => i.byProgram), (i) => i.byProgram),
    other_kinds: P === 'other' ? tally(xs, (i) => i.kind) : undefined,
    failures: Object.fromEntries(Object.entries(fail[P]).map(([k, v]) => [k, { count: new Set(v).size, ids: [...new Set(v)] }])),
  };
}
// The catalogue's M11, recounted (DubPay's catalogue v2, branch claude/dubpay-w3-catalogue-v2,
// e5a019b8): the invoice request form (drafts 72bbce87…, beb3fdad…; specs b13f771c…, 76c65a26…)
// and Hop's answerer (46aaf149…, spec d497df18…). Acts naming them by an id of 8+ characters, and
// invoices whose request act is one of those acts or names them.
const CATALOGUE = { 'invoice request form': ['72bbce87', 'beb3fdad', 'b13f771c', '76c65a26'], 'Hop\u2019s answerer': ['46aaf149', 'd497df18'] };
const recount = {};
for (const [name, pre] of Object.entries(CATALOGUE)) {
  const own = new Set([...acts.keys()].filter((id) => pre.some((p) => id.startsWith(p))));
  const naming = [...acts.values()].filter((a) => !own.has(a.d.id) && ((a.text && pre.some((p) => a.text.includes(p))) || (typeof a.d.spec === 'string' && pre.some((p) => a.d.spec.startsWith(p)))));
  const namingIds = new Set(naming.map((a) => a.d.id));
  const invs = inv.filter((i) => i.requestActs.some((r) => namingIds.has(r) || own.has(r)) || i.carriers.some((a) => namingIds.has(a.d.id)));
  recount[name] = { texts_found: own.size, acts_naming_it: naming.length, signers_naming_it: new Set(naming.map((a) => a.d.signer)).size,
    windows_naming_it: new Set(naming.map((a) => windowOfSigner(a.d.signer)).filter(Boolean)).size, invoices_tied_to_those_acts: invs.length, ids: invs.map((i) => i.hash) };
}
recount['ASK and INVOICE lines'] = { ask: asks.filter((x) => x.kind === 'ASK').length, invoice: asks.filter((x) => x.kind === 'INVOICE').length, signers: [...new Set(asks.map((x) => x.a.d.signer))], windows: [...new Set(asks.map((x) => windowOfSigner(x.a.d.signer)))] };
recount['description hash naming its asking act'] = { invoices: inv.filter((i) => i.dhAct).length, issuers: new Set(inv.filter((i) => i.dhAct).map((i) => i.issuer)).size, windows: [...new Set(inv.filter((i) => i.dhAct).map((i) => i.tray))] };
const counts = {
  what: 'DubPay I1: the round’s invoicing by pattern. COUNTED by this script; rerun: node reports/dubpay/investigations/open-offer-invoices/I1/invoicing-patterns.mjs',
  used_is_not_checked: 'Every count here counts uses (an invoice made, a payment made), never that a rule, a text or an app works.',
  read: { acts: acts.size, invoices: inv.length, invoice_orders: invOrders.length, largest_gap_order_to_bank_record_ms: maxOrderGap, pay_orders: payments.length, paid_notices: notices.length, address_orders: addrOrders.length, send_orders: sendOrders.length, round_end: iso(roundEnd) },
  all_invoices: { invoices: inv.length, by_state: tally(inv, (i) => i.state), sats_paid: inv.reduce((s, i) => s + (i.state === 'settled' ? i.paid : 0), 0), tied_to_terms: inv.filter((i) => i.termsRoots.length).length, by_pattern: tally(inv, (i) => i.pattern), by_rule: tally(inv, (i) => i.rule), issuers: new Set(inv.map((i) => i.issuer)).size, in_a_public_act: inv.filter((i) => i.carriers.length).length },
  by_pattern: per,
  payments: {
    pay_orders: payments.length, by_outcome: tally(payments, (p) => p.outcome), payers: new Set(payments.map((p) => p.payer)).size,
    matched_how: tally(payments.filter((p) => p.outcome === 'done'), (p) => (p.invoice ? p.how : 'one of several invoices of the payee')),
    matched_no_invoice: { count: payFails.length, by_reason: tally(payFails, (p) => p.outcome + ': ' + (p.reason || '').replace(/\d+/g, 'n')), ids: payFails.map((p) => p.id) },
    on_chain_sends: { count: sendOrders.length, senders: new Set(sendOrders.map((o) => o.identity)).size, note: 'the log names no destination; the bank saw no deposit to its addresses', ids: sendOrders.map((o) => o.letter) },
  },
  on_chain_addresses: { count: addrOrders.length, issuers: new Set(addrOrders.map((o) => o.identity)).size, deposits_seen_by_the_bank: Object.keys(bank.deposits || {}).length },
  answerer_asks: askRows,
  catalogue_m11_recount: recount,
  program_issuers: [...new Set(inv.filter((i) => i.byProgram).map((i) => i.issuer))].map((iss) => ({ issuer: iss, window: inv.find((i) => i.issuer === iss).tray, invoices: inv.filter((i) => i.issuer === iss && i.byProgram).length, first: inv.filter((i) => i.issuer === iss && i.byProgram).map((i) => i.made).sort()[0], last: inv.filter((i) => i.issuer === iss && i.byProgram).map((i) => i.made).sort().pop(), requests_left_waiting: (waiting.get(iss) || []).length })),
};

// ---------- 9. write ----------
writeFileSync(join(HERE, 'list.json'), JSON.stringify({ what: counts.what, used_is_not_checked: counts.used_is_not_checked, columns: 'see README.md', rows: all }, null, 1) + '\n');
const COLS = ['row', 'row_kind', 'pattern', 'rule', 'other_kind', 'rail', 'issuer', 'issuer_window', 'payer', 'payer_window', 'payee', 'made', 'made_from', 'order_letter', 'order_pass', 'made_with_in_pass',
  'amount_sats', 'expires', 'memo', 'taker_known_by', 'takers_named', 'by_program', 'description_hash_names', 'request_acts', 'request_to_invoice_s', 'carried_in', 'first_carried', 'named_in', 'terms', 'tie_how',
  'state', 'paid_sats', 'paid_by', 'paid_by_how', 'outcome', 'reason', 'notice_letter', 'invoice', 'invoice_how', 'invoice_candidates', 'closed', 'closed_in_mor', 'closing_acts'];
const cell = (v) => { if (v == null) return ''; const s = Array.isArray(v) ? v.join(';') : String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
writeFileSync(join(HERE, 'list.csv'), [COLS.join(','), ...all.map((r) => COLS.map((c) => cell(r[c])).join(','))].join('\n') + '\n');
writeFileSync(join(HERE, 'counts.json'), JSON.stringify(counts, null, 1) + '\n');
console.log(JSON.stringify({ rows: all.length, by_pattern: counts.all_invoices.by_pattern, by_rule: counts.all_invoices.by_rule, matched: counts.payments.matched_how }, null, 1));
