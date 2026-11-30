// DubPay I4: read a few of the round's acts behind the report's claims, by id.
// For each id (or unique prefix) given, prints: the layer and type, the signer, public or not, the
// ids it names (objects, refs, previous), the time the postman first carried it, and, for an
// Agreements Terms act, each signer party's position, the receiver (key 10, encoding 2 of the round)
// and the authors (key 3). Ids, positions and times only: never an act's or a memo's text.
//
// Reads, never writes: ~/Documents/mor-round-2/_research/feeds/, _research/windows/*/acts/ and
// _research/postman/log/carried.jsonl, the way I1 and I1b read them; decodes with the round's kit,
// _team/dubpay/wave-2/kit/. Never opens _research/ACCESS-hosts-only.md nor the hosts' folders.
//   node reports/dubpay/investigations/open-offer-invoices/I4/acts.mjs <id or prefix> ...
// With no id, reads the six ids read.md names. Node 22.5+. Author: Nobody, allegedly. CC BY 4.0.
import { readFileSync, readdirSync, existsSync, copyFileSync, mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

const ROUND = process.env.MOR_ROUND || join(process.env.HOME, 'Documents/mor-round-2');
const R = join(ROUND, '_research');
const KIT = process.env.MOR_KIT || join(ROUND, '_team/dubpay/wave-2/kit');
const { mor, hex, SPECS } = await import(join(KIT, 'lib/core.mjs'));
const AG = mor.agreementsNewSpecs().terms.spec;
const specName = (s) => (s === AG ? 'agreements (round)' : Object.entries(SPECS).find(([, v]) => v === s)?.[0] ?? 'other');
const sha256 = (b) => createHash('sha256').update(b).digest('hex');

const acts = new Map();
const add = (bytes) => { let d; try { d = mor.describeAct(bytes); } catch { return; } if (!acts.has(d.id)) acts.set(d.id, { d, sha: sha256(bytes) }); };
for (const h of readdirSync(join(R, 'feeds')).sort()) {
  const dir = join(R, 'feeds', h);
  for (const f of readdirSync(dir).sort()) {
    if (!f.endsWith('.cbor')) continue;
    const v = mor.cborDecode(new Uint8Array(readFileSync(join(dir, f))));
    for (const e of Array.isArray(v) ? v : v.get(0)) add(e instanceof Uint8Array ? e : e[2]);
  }
  if (existsSync(join(dir, 'relay.db'))) { // read a copy: opening in place rewrites -shm
    const tmp = mkdtempSync(join(tmpdir(), 'dubpay-i4-'));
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
const first = new Map();
for (const l of readFileSync(join(R, 'postman/log/carried.jsonl'), 'utf8').split('\n')) {
  if (!l.includes('"/acts"')) continue;
  const x = JSON.parse(l);
  if (x.event === 'carried' && x.method === 'POST' && x.path === '/acts' && x.sent) {
    const c = first.get(x.sent.sha256); if (!c || x.time < c) first.set(x.sent.sha256, x.time);
  }
}

const DEFAULT = [
  '3a7741dd', // I1's one ASK line (report §3, Answerers)
  'e433ed75', // the request a swept invoice's description hash names (report §3, Answerers: "came in sweeps")
  '40dcb4cc', // Terms tied to payout 20261116083234227-001-bankpay-7760 (report §2, §3, Payouts)
  '01898ee9', // Terms tied to payout 20261116085042099-001-bankpay-780f
  'ed5de60b', // the act carrying that payout's invoice
  '1baf1fa8', // the act carrying batch invoice a7fd89c7… (report §3, Batches: "no taker that can be told")
];
const ids = process.argv.slice(2).length ? process.argv.slice(2) : DEFAULT;
const short = (x) => (typeof x === 'string' ? x.slice(0, 12) : x instanceof Uint8Array ? hex(x).slice(0, 12) : JSON.stringify(x));
console.log(`acts held: ${acts.size}`);
for (const p of ids) {
  const hits = [...acts.keys()].filter((k) => k.startsWith(p));
  if (hits.length !== 1) { console.log(`\n${p}: ${hits.length} acts held with this prefix`); continue; }
  const { d, sha } = acts.get(hits[0]);
  console.log(`\n${d.id}`);
  console.log(`  layer ${specName(d.spec)}, type ${d.type}, public ${d.public}, signer ${d.signer}`);
  console.log(`  previous ${d.prev ? short(d.prev) : 'none'}; objects [${(d.objects || []).map(short).join(', ')}]; refs [${(d.refs || []).map(short).join(', ')}]`);
  console.log(`  first carried by the postman: ${first.get(sha) ?? 'not in the log'}`);
  if (d.spec === AG) {
    const pl = mor.cborDecode(d.payload);
    const keys = [...pl.keys()];
    const named = keys.filter((k) => pl.get(k) instanceof Uint8Array && pl.get(k).length === 32).map((k) => `${k}=${short(pl.get(k))}`);
    console.log(`  payload keys [${keys.join(', ')}]; 32-byte values: ${named.join(', ') || 'none'}`);
    if (d.type === 0) {
      (pl.get(2) || []).forEach((x, i) => { if (Array.isArray(x)) console.log(`  party ${i}: ${x[0] === 0 && x[1] instanceof Uint8Array ? 'signer ' + hex(x[1]) : 'kind ' + x[0]}`); });
      const r = pl.get(10); console.log(`  key 10 (receiver): ${Array.isArray(r) ? `[${r[0]}, ${r[1] instanceof Uint8Array ? short(r[1]) : r[1]}]` : 'none'}; key 3 (authors): [${(pl.get(3) || []).map(Number).join(', ')}]`);
      // Later Terms acts of the same agreement (key 1 names this root), as I1b reads every version.
      const root = pl.has(1) ? hex(pl.get(1)) : d.id;
      for (const { d: e } of acts.values()) {
        if (e.spec !== AG || e.type !== 0 || e.id === d.id) continue;
        const q = mor.cborDecode(e.payload); if (!q.has(1) || hex(q.get(1)) !== root) continue;
        const r2 = q.get(10);
        console.log(`  same root: ${short(e.id)} by ${short(e.signer)}, parties [${(q.get(2) || []).map((x) => (Array.isArray(x) && x[0] === 0 && x[1] instanceof Uint8Array ? short(x[1]) : 'kind ' + (Array.isArray(x) ? x[0] : '?'))).join(', ')}], key 10 ${Array.isArray(r2) ? `[${r2[0]}, ${r2[1] instanceof Uint8Array ? short(r2[1]) : r2[1]}]` : 'none'}, key 3 [${(q.get(3) || []).map(Number).join(', ')}], first carried ${first.get(acts.get(e.id).sha) ?? 'not in the log'}`);
      }
    }
  }
}
