#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// Checks that every rule, section, task and field that "Routing by unit limits, draft 3", its stand-ins, its vectors
// and its report cite exists in the text they cite: the MIR's rewrite as pinned at MOR main dcde58a7
// (docs/mir/next/MIR.md, sha256 f2360d96…), the payment cMIP's draft 1, or draft 3 itself for "R1" to "R12"; and that
// every case, stand-in file and item of part 13 they name is there. It checks that a cited number exists, and nothing
// of what is said of it. Adapted from tools/dubpay/wave-1/payment/check-citations.mjs. Plain Node 18 or later, no
// dependency. DubPay wave 1 H, 30 December 2026. It is not a verifier of the core.
//
// Run: node tools/dubpay/wave-5/routing/check-citations.mjs <MIR.md> [--quotes] [files to scan]
// The MIR is not in this repository: fetch it at the commit above and pass its path. With no file named, it scans draft
// 3, its ten stand-ins (their new part; the older text kept below it cites older drafts and is left out), its vectors
// and its report. A "rule N" with no chapter beside it is read as the chapter last named in its paragraph, and is
// missing where none is. --quotes also looks for every quotation of three words or more, word for word, in the MIR,
// the payment cMIP and draft 2, and lists those it does not find, for a person to read.

import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..');
const A = join(ROOT, 'reports/dubpay/wave-5/A');
const TEXT = join(A, 'routing-draft-3.md');
const VECTORS = join(A, 'vectors-draft-3.json');
const PAYMENT = join(ROOT, 'reports/dubpay/wave-1/payment/payment-cmip-draft-1.md');
const STAND_INS = { R: join(A, 'stand-ins'), P: join(ROOT, 'reports/dubpay/wave-1/payment/stand-ins'), A: join(ROOT, 'reports/dubpay/wave-1/anchoring/stand-ins') };
const PIN = 'f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d';
const KEPT = '## Kept for the record';

const args = process.argv.slice(2);
const quotes = args.includes('--quotes');
const [mirPath, ...named] = args.filter(a => a !== '--quotes');
if (!mirPath) { console.error('usage: check-citations.mjs <MIR.md> [--quotes] [files]'); process.exit(2); }
const mirBytes = readFileSync(mirPath);
if (createHash('sha256').update(mirBytes).digest('hex') !== PIN) { console.error('this is not the pinned MIR: its sha256 is another'); process.exit(2); }
const mirText = mirBytes.toString('utf8');
const mir = mirText.split('\n');
const payment = readFileSync(PAYMENT, 'utf8');
const text = readFileSync(TEXT, 'utf8');
const vectors = JSON.parse(readFileSync(VECTORS, 'utf8'));
const files = named.length ? named : [TEXT, ...readdirSync(STAND_INS.R).filter(f => /^S-R\d+-/.test(f)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).map(f => join(STAND_INS.R, f)), VECTORS, join(A, 'report-draft-3.md')];

// ---- what exists ----

const CHAPTERS = ['Identity', 'Text', 'Envelopes', 'Money', 'Agreements', 'Development'];
const starts = ['frame', ...CHAPTERS].map(n => (n === 'frame' ? 0 : mir.indexOf(`# ${n}`)));
const lines = {};
['frame', ...CHAPTERS].forEach((n, i) => { lines[n] = mir.slice(starts[i], starts[i + 1] ?? mir.length); });
const has = (chapter, re) => lines[chapter].some(l => re.test(l));
const lineOf = (chapter, re) => lines[chapter].find(l => re.test(l));

const exists = {
  rule: (chapter, n) => (chapter === 'the payment cMIP' ? new RegExp(`^\\*\\*Rule ${n}\\. `, 'm').test(payment) : has(chapter, new RegExp(`^Rule ${n}\\. `))),
  // an item of a rule, as in rule 5(a) of Money or rule 4(c) of the payment cMIP
  item: (chapter, n, item) => (chapter === 'the payment cMIP'
    ? (payment.split(/^(?=\*\*Rule \d+\. )/m).find(p => p.startsWith(`**Rule ${n}. `)) ?? '').includes(`(${item}) `)
    : (lineOf(chapter, new RegExp(`^Rule ${n}\\. `)) ?? '').includes(`(${item}) `)),
  numbered: n => has('Agreements', new RegExp(`^${n.replace(/\./g, '\\.')}\\. `)),
  section: (chapter, n) => has(chapter, new RegExp(`^## ${n}\\. `)),
  appendix: x => has('frame', new RegExp(`^## Appendix ${x}\\. `)),
  task: n => has('frame', new RegExp(`^\\| ${n} \\| `)),
  field: n => has('Development', new RegExp(`^\\| ${n}, `)) || has('Money', new RegExp(`^\\| ${n} \\| `)) || has('frame', new RegExp(`^\\| ${n} \\| `)),
  headerLine: x => has(x[0] === 'M' ? 'Money' : 'Development', new RegExp(`^\\| ${x} \\| `)),
  own: n => new RegExp(`^\\*\\*R${n}\\. `, 'm').test(text),
  part: n => (n <= 2 ? true : new RegExp(`^## ${n}\\. `, 'm').test(text)),
  friction: n => new RegExp(`^- \\*\\*F${n}[. ]|^- \\*\\*F\\d+ and F${n}\\. `, 'm').test(text),
  standIn: (letter, n) => existsSync(STAND_INS[letter]) && readdirSync(STAND_INS[letter]).some(f => f.startsWith(`S-${letter}${n}-`)),
  caseId: id => vectors.cases.some(c => c.id === id),
};

// ---- what is cited ----

const seen = new Map();
const note = (key, ok, file) => { const was = seen.get(key); if (!was) seen.set(key, { ok, files: ok ? [] : [basename(file)] }); else if (!ok) { was.ok = false; was.files.push(basename(file)); } };
// "9, 11 and 12", "18 to 24", "4(j) and 9 to 11": the numbers, with the items named beside them
function numbers(s) {
  const out = [];
  for (const m of s.matchAll(/(\d+)(?:\(([a-o])\))? to (\d+)|(\d+)((?:\([a-o]\))*)/g)) {
    if (m[3]) for (let n = +m[1]; n <= +m[3]; n++) out.push([String(n), n === +m[1] && m[2] ? [m[2]] : []]);
    else out.push([m[4], [...m[5].matchAll(/\(([a-o])\)/g)].map(x => x[1])]);
  }
  return out;
}
const LIST = String.raw`\d+(?:\([a-o]\))*(?:(?:, | and | to )\d+(?:\([a-o]\))*)*`;
// Whose rules a bare "rule N" can be; the frame numbers none.
const WHO = 'Identity|Text|Envelopes|Money|Agreements|Development|[Tt]he payment cMIP';

for (const f of files) {
  if (!existsSync(f)) { console.error(`not there: ${f}`); process.exit(2); }
  let body = readFileSync(f, 'utf8');
  if (body.includes(KEPT)) body = body.slice(0, body.indexOf(KEPT));
  for (const paragraph of body.split('\n')) {
    // A bare "rule N" is the last named chapter's, within its paragraph; one inside a quotation is its source's own.
    let who = null;
    const own = f.endsWith('.json') ? paragraph.replace(/\\"[^"]*\\"/g, '') : paragraph.replace(/"[^"]*"/g, '');
    for (const m of own.matchAll(new RegExp(`\\b(${WHO})\\b|\\b[Rr]ules? (${LIST})`, 'g'))) {
      if (m[1]) { who = m[1].replace(/^The /, 'the '); continue; }
      if (/^\.\d/.test(m.input.slice(m.index + m[0].length))) continue; // "rule 5.4.5", read below
      for (const [n, items] of numbers(m[2])) {
        note(`${who ?? 'no chapter named'}, rule ${n}`, Boolean(who) && exists.rule(who, n), f);
        if (who) for (const i of items) note(`${who}, rule ${n}(${i})`, exists.item(who, n, i), f);
      }
    }
  }
  for (const m of body.matchAll(/\b5\.\d+\.\d+\b/g)) note(`Agreements, ${m[0]}`, exists.numbered(m[0]), f);
  for (const m of body.matchAll(/\b([Tt]he frame|Identity|Text|Envelopes|Money|Agreements|Development)(?:, |'s )§(\d+)(?:(?:, | and )§(\d+))?/g)) {
    const chapter = /frame/.test(m[1]) ? 'frame' : m[1];
    for (const n of [m[2], m[3]].filter(Boolean)) note(`${chapter === 'frame' ? 'the frame' : chapter}, §${n}`, exists.section(chapter, n), f);
  }
  for (const m of body.matchAll(/\bAgreements, §(5\.\d+)(?!\.?\d)/g)) note(`Agreements, §${m[1]}`, has('Agreements', new RegExp(`^### ${m[1].replace('.', '\\.')} `)), f);
  for (const m of body.matchAll(/\bAppendix ([A-Z])\b/g)) note(`the frame, Appendix ${m[1]}`, exists.appendix(m[1]), f);
  for (const m of body.matchAll(new RegExp(`\\b[Tt]asks? (${LIST})`, 'g'))) for (const [n] of numbers(m[1])) note(`task ${n}`, exists.task(n), f);
  for (const m of body.matchAll(new RegExp(`\\b[Ff]ields? (${LIST})`, 'g'))) for (const [n] of numbers(m[1])) note(`field ${n}`, exists.field(n), f);
  for (const m of body.matchAll(/(?<![A-Za-z0-9-])(M[1-4]|D[1-5])\b/g)) note(`header line ${m[1]}`, exists.headerLine(m[1]), f);
  for (const m of body.matchAll(/(?<![A-Za-z0-9-])R(\d+)(?: to R(\d+))?\b/g)) for (let n = +m[1]; n <= +(m[2] ?? m[1]); n++) note(`R${n}`, exists.own(n), f);
  for (const m of body.matchAll(/\bparts? (\d+)(?:(?: and | to |, )(\d+))?\b/gi)) for (const n of [m[1], m[2]].filter(Boolean)) note(`part ${n}`, exists.part(+n), f);
  for (const m of body.matchAll(/(?<![A-Za-z0-9-])F(\d+)\b/g)) note(`F${m[1]}`, exists.friction(+m[1]), f);
  for (const m of body.matchAll(/\bS-([RPA])(\d+)\b/g)) note(`S-${m[1]}${m[2]}`, exists.standIn(m[1], m[2]), f);
  for (const m of body.matchAll(/(?<![A-Za-z0-9-])C(\d\d)\b/g)) note(`C${m[1]}`, exists.caseId(`C${m[1]}`), f);
}

// The name-to-number table of the vectors, against the pin: each type by its heading, each field by its row there.
const table = [];
for (const [title, fields] of Object.entries(vectors.field_names)) {
  const [, name, type] = title.match(/^(.*) \(type (\d+)\)$/);
  const at = lines.Money.findIndex(l => l.startsWith(`### Type ${type}, `) && l.toLowerCase().includes(name.toLowerCase()));
  table.push([`type ${type}, ${name}`, at >= 0]);
  const end = lines.Money.findIndex((l, i) => i > at && /^#/.test(l));
  for (const [n, field] of Object.entries(fields)) table.push([`${name}, field ${n}, ${field}`, at >= 0 && lines.Money.slice(at, end).some(l => l.startsWith(`| ${n} | ${field} |`))]);
}
for (const [name, n] of Object.entries(vectors.numbers['Money declarations, by kind'])) table.push([`declaration kind ${n}, ${name}`, has('Money', new RegExp(`^\\| ${n} \\| ${name} \\| `))]);

// ---- the answer ----

const all = [...seen.entries()].sort((a, b) => a[0].localeCompare(b[0], 'en', { numeric: true }));
const missing = all.filter(([, v]) => !v.ok);
const wrong = table.filter(([, ok]) => !ok);
console.log(all.map(([k]) => k).join('; '));
console.log(`\nThe vectors' names and numbers: ${table.length} of Money's types, fields and kinds, ${table.length - wrong.length} as the pin has them`);
if (quotes) {
  const plain = s => s.replace(/\*\*/g, '').replace(/^> ?/gm, '').replace(/\s+/g, ' ');
  const sources = [mirText, payment, readFileSync(join(A, 'routing-draft-2.md'), 'utf8')].map(plain);
  let count = 0; const unfound = new Map();
  for (const f of files.filter(f => f.endsWith('.md'))) {
    let body = readFileSync(f, 'utf8');
    if (body.includes(KEPT)) body = body.slice(0, body.indexOf(KEPT));
    for (const m of plain(body).matchAll(/"([^"]+)"/g)) {
      if (m[1].trim().split(' ').length < 3) continue;
      count++;
      const pieces = m[1].split(/ ?(?:\.\.\.|…) ?/).map(p => p.trim()).filter(Boolean);
      const found = sources.some(s => pieces.every(p => s.includes(p) || s.includes(p.replace(/[.,;:]$/, ''))));
      if (!found) unfound.set(m[1], [...(unfound.get(m[1]) ?? []), basename(f)]);
    }
  }
  console.log(`\n${count} quotations of three words or more, ${unfound.size} not in the MIR, the payment cMIP or draft 2, to read by eye:`);
  for (const [q, where] of unfound) console.log(`  "${q}" (${[...new Set(where)].join(', ')})`);
}
if (missing.length || wrong.length) {
  console.log('\nNot found:');
  for (const [k, v] of missing) console.log(`  ${k} (${[...new Set(v.files)].join(', ')})`);
  for (const [k] of wrong) console.log(`  ${k}`);
}
console.log(`\n${all.length} distinct citations, ${all.length - missing.length} found`);
process.exit(missing.length || wrong.length ? 1 : 0);
