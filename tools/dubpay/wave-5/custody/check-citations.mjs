#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// Checks that every rule, section, task, field and header line that "Custody by the rail's order, draft 3", its
// stand-ins, its vectors and its report cite exists in the text they cite: the MIR's rewrite as pinned at MOR main
// dcde58a7 (docs/mir/next/MIR.md, sha256 f2360d96…), the payment cMIP's draft 1, the anchoring cMIP's draft 1,
// routing's draft 3 ("R1" to "R12"), or draft 3 itself ("C1" to "C9"); and that every case ("K" and a number, draft 2's
// ids kept), stand-in file, part, item of part 13 and file of this repository they name is there. It checks that a cited
// number exists, and nothing of what is said of it. Adapted from tools/dubpay/wave-5/conversion/check-citations.mjs,
// where a "C" and a number could be a case; here it is always a rule of this text. Plain Node 18 or later, no
// dependency. DubPay wave 1 J, 31 December 2026. It is not a verifier of the core.
//
// Run: node tools/dubpay/wave-5/custody/check-citations.mjs <MIR.md> [--quotes] [files to scan]
// The MIR is not in this repository: fetch it at the commit above and pass its path. With no file named, it scans draft
// 3, its eleven stand-ins (their new part; the older text kept below it cites older drafts and is left out), its vectors
// and its report. A "rule N" with no chapter beside it is read as the chapter last named in its paragraph, and is
// missing where none is. A number of an older draft, named as such ("draft 26's 5.8.6"), is listed and not checked, as
// are the items of the MOR lead's list (his "B4", "B5", "B8"), which stand in MOR's repository. --quotes also looks for
// every quotation of three words or more, word for word, in the texts named below, and lists those it does not find,
// for a person to read.

import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..');
const D = join(ROOT, 'reports/dubpay/wave-5/C');
const TEXT = join(D, 'custody-draft-3.md');
const VECTORS = join(D, 'vectors-draft-3.json');
const DRAFTS = {
  'the payment cMIP': join(ROOT, 'reports/dubpay/wave-1/payment/payment-cmip-draft-1.md'),
  'the anchoring cMIP': join(ROOT, 'reports/dubpay/wave-1/anchoring/anchoring-cmip-draft-1.md'),
};
const ROUTING = join(ROOT, 'reports/dubpay/wave-5/A/routing-draft-3.md');
const STAND_INS = { C: join(D, 'stand-ins-draft-3'), U: join(D, 'stand-ins-draft-3'), P: join(ROOT, 'reports/dubpay/wave-1/payment/stand-ins'), A: join(ROOT, 'reports/dubpay/wave-1/anchoring/stand-ins'), R: join(ROOT, 'reports/dubpay/wave-5/A/stand-ins') };
// What a quotation may come from, beside the pin: read only with --quotes.
const QUOTED = [...Object.values(DRAFTS), ROUTING, join(D, 'custody-draft-2.md'), join(ROOT, 'docs/dubs/common.md'), join(ROOT, 'docs/dubs/cmip-form.md'), join(ROOT, 'docs/decisions.md'),
  join(ROOT, 'modules/module-onchain-rail-draft-4.md'), join(ROOT, 'modules/module-lightning-rail-draft-4.md'), join(ROOT, 'reports/dubpay/mir-next-read-2026-12-29.md'), join(ROOT, 'reports/dubpay/money-pin-read-2026-12-30.md'), join(ROOT, 'reports/dubpay/wave-5/A/stand-ins/S-R4-chain-as-it-stood.md'),
  join(ROOT, 'reports/dubpay/wave-1/anchoring/stand-ins/S-A3-freeze-suite-version.md'), ...readdirSync(join(D, 'stand-ins')).map((f) => join(D, 'stand-ins', f))];
const PIN = 'f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d';
const KEPT = '## Kept for the record';

const args = process.argv.slice(2);
const quotes = args.includes('--quotes');
const [mirPath, ...named] = args.filter((a) => a !== '--quotes');
if (!mirPath) { console.error('usage: check-citations.mjs <MIR.md> [--quotes] [files]'); process.exit(2); }
const mirBytes = readFileSync(mirPath);
if (createHash('sha256').update(mirBytes).digest('hex') !== PIN) { console.error('this is not the pinned MIR: its sha256 is another'); process.exit(2); }
const mirText = mirBytes.toString('utf8');
const mir = mirText.split('\n');
const drafts = Object.fromEntries(Object.entries(DRAFTS).map(([k, f]) => [k, readFileSync(f, 'utf8')]));
const routing = readFileSync(ROUTING, 'utf8');
const text = readFileSync(TEXT, 'utf8');
const vectors = JSON.parse(readFileSync(VECTORS, 'utf8'));
const byNumber = (a, b) => a.localeCompare(b, 'en', { numeric: true });
const files = named.length ? named : [TEXT, ...readdirSync(STAND_INS.C).filter((f) => /^S-[CU]\d+-/.test(f)).sort(byNumber).map((f) => join(STAND_INS.C, f)), VECTORS, join(D, 'report-draft-3.md')];

// ---- what exists ----

const CHAPTERS = ['Identity', 'Text', 'Envelopes', 'Money', 'Agreements', 'Development'];
const starts = ['frame', ...CHAPTERS].map((n) => (n === 'frame' ? 0 : mir.indexOf(`# ${n}`)));
const lines = {};
['frame', ...CHAPTERS].forEach((n, i) => { lines[n] = mir.slice(starts[i], starts[i + 1] ?? mir.length); });
const has = (chapter, re) => lines[chapter].some((l) => re.test(l));
const lineOf = (chapter, re) => lines[chapter].find((l) => re.test(l));
const ruleOfDraft = (who, n) => (drafts[who].split(/^(?=\*\*Rule \d+\. )/m).find((p) => p.startsWith(`**Rule ${n}. `)) ?? '');
// The fields of Agreements' two types stand by name in its tables, and by number only in the two blocks of its encoding.
const BLOCKS = {};
for (const type of ['### Type 0, Terms', '### Type 1, Statement']) {
  const at = lines.Agreements.indexOf(type), from = lines.Agreements.indexOf('```cddl', at), to = lines.Agreements.indexOf('```', from + 1);
  BLOCKS[type] = Object.fromEntries(lines.Agreements.slice(from + 1, to).map((l) => l.match(/^ {2}(?:\? )?(\d+) => [^;]*; ([^:(]*?)(?: \(|:|$)/)).filter(Boolean).map((m) => [m[1], m[2].trim()]));
}
// "The numbers 7, 8, 9, 10 and 12 to 15 are not given" (the frame, §6): a text may name them to say so.
const NOT_GIVEN = new Set((mirText.match(/The numbers ([\d, andto]+) are not given\./)?.[1] ?? '').split(/, | and /).flatMap((s) => { const [a, b] = s.split(' to ').map(Number); return Array.from({ length: (b ?? a) - a + 1 }, (_, i) => a + i); }));

const exists = {
  rule: (who, n) => (drafts[who] ? Boolean(ruleOfDraft(who, n)) : has(who, new RegExp(`^Rule ${n}\\. `))),
  // an item of a rule, as in rule 5(a) of Money or rule 4(j) of the payment cMIP
  item: (who, n, item) => (drafts[who] ? ruleOfDraft(who, n) : lineOf(who, new RegExp(`^Rule ${n}\\. `)) ?? '').includes(`(${item}) `),
  numbered: (n) => has('Agreements', new RegExp(`^${n.replace(/\./g, '\\.')}\\. `)),
  section: (chapter, n) => has(chapter, new RegExp(`^## ${n}\\. `)),
  appendix: (x) => has('frame', new RegExp(`^## Appendix ${x}\\. `)),
  task: (n) => has('frame', new RegExp(`^\\| ${n} \\| `)) || NOT_GIVEN.has(+n),
  field: (n) => has('Development', new RegExp(`^\\| ${n}, `)) || has('Money', new RegExp(`^\\| ${n} \\| `)) || has('frame', new RegExp(`^\\| ${n} \\| `)) || Object.values(BLOCKS).some((b) => n in b),
  headerLine: (x) => has({ A: 'Agreements', M: 'Money', D: 'Development' }[x[0]], new RegExp(`^\\| ${x} \\| `)) || (x[0] === 'D' && new RegExp(`\\b${x}\\b[^.]*are not written, and never reused`).test(mirText)),
  routing: (n) => new RegExp(`^\\*\\*R${n}\\. `, 'm').test(routing),
  own: (n) => new RegExp(`^\\*\\*C${n}\\. `, 'm').test(text),
  part: (n) => (n <= 2 ? true : new RegExp(`^## ${n}\\. `, 'm').test(text)),
  friction: (n) => new RegExp(`^- \\*\\*F${n}\\. `, 'm').test(text),
  standIn: (letter, n) => existsSync(STAND_INS[letter]) && readdirSync(STAND_INS[letter]).some((f) => f.startsWith(`S-${letter}${n}-`)),
  caseId: (id) => vectors.cases.some((c) => c.id === id),
};

// ---- what is cited ----

const seen = new Map(), items = new Set(), old = new Set();
const note = (key, ok, file) => { const was = seen.get(key); if (!was) seen.set(key, { ok, files: ok ? [] : [basename(file)] }); else if (!ok) { was.ok = false; was.files.push(basename(file)); } };
// "9, 11 and 12", "18 to 24", "4(j) and 9 to 11": the numbers, with the items named beside them
function numbers(s) {
  const out = [];
  for (const m of s.matchAll(/(\d+)(?:\(([a-o])\))? to (\d+)|(\d+)((?:\([a-o]\))*)/g)) {
    if (m[3]) for (let n = +m[1]; n <= +m[3]; n++) out.push([String(n), n === +m[1] && m[2] ? [m[2]] : []]);
    else out.push([m[4], [...m[5].matchAll(/\(([a-o])\)/g)].map((x) => x[1])]);
  }
  return out;
}
const LIST = String.raw`\d+(?:\([a-o]\))*(?:(?:, | and | to )\d+(?:\([a-o]\))*)*`;
// Whose rules a bare "rule N" can be; the frame numbers none, and "the Text act" is no chapter.
const WHO = 'Identity|Text(?! acts?\\b)|Envelopes|Money|Agreements|Development|[Tt]he payment cMIP|[Tt]he anchoring cMIP';

// The C-numbers of one line are rules of this text; the K-numbers are its cases (the vectors' ids, draft 2's kept).
const CLIST = /(?<![A-Za-z0-9-])C\d{1,3}(?!\d)(?:(?: to |, and |, | and )C\d{1,3}(?!\d))*/g;
function cNumbers(line, f) {
  for (const m of line.matchAll(CLIST)) for (const x of m[0].matchAll(/C(\d+)(?: to C(\d+))?/g)) for (let n = +x[1]; n <= +(x[2] ?? x[1]); n++) note(`C${n}`, exists.own(n), f);
  for (const m of line.matchAll(/(?<![A-Za-z0-9-])K(\d{2,3})(?: to K(\d{2,3}))?(?!\d)/g)) for (let n = +m[1]; n <= +(m[2] ?? m[1]); n++) { const id = `K${String(n).padStart(2, '0')}`; note(`case ${id}`, exists.caseId(id), f); }
}

for (const f of files) {
  if (!existsSync(f)) { console.error(`not there: ${f}`); process.exit(2); }
  let body = readFileSync(f, 'utf8');
  if (body.includes(KEPT)) body = body.slice(0, body.indexOf(KEPT));
  // The MOR lead's list has items of its own, "item B6", "item C9", "its item R2": listed, and taken out of the reading.
  body = body.replace(/\bitems? ((?:[BCPR]\d+)(?:(?:, | and )[BCPR]\d+)*)/g, (_, list) => { for (const i of list.match(/[BCPR]\d+/g)) items.add(i); return 'item'; });
  for (const paragraph of body.split('\n')) {
    // A bare "rule N" is the last named chapter's, within its paragraph; one inside a quotation is its source's own.
    let who = null;
    const own = f.endsWith('.json') ? paragraph.replace(/\\"[^"]*\\"/g, '') : paragraph.replace(/"[^"]*"/g, '');
    for (const m of own.matchAll(new RegExp(`\\b(${WHO})\\b|\\b[Rr]ules? (${LIST})`, 'g'))) {
      if (m[1]) { who = m[1].replace(/^The /, 'the '); continue; }
      if (/^\.\d/.test(m.input.slice(m.index + m[0].length))) continue; // "rule 5.4.5", read below
      for (const [n, parts] of numbers(m[2])) {
        note(`${who ?? 'no chapter named'}, rule ${n}`, Boolean(who) && exists.rule(who, n), f);
        if (who) for (const i of parts) note(`${who}, rule ${n}(${i})`, exists.item(who, n, i), f);
      }
    }
    cNumbers(paragraph, f);
  }
  for (const m of body.matchAll(/\b5\.\d+\.\d+\b/g)) { if (/draft 26/.test(body.slice(Math.max(0, m.index - 80), m.index))) { old.add(`Agreements draft 26, ${m[0]}`); continue; } note(`Agreements, ${m[0]}`, exists.numbered(m[0]), f); }
  for (const m of body.matchAll(/\b([Tt]he frame|Identity|Text|Envelopes|Money|Agreements|Development)(?:, |'s |' )§(\d+)(?!\.\d)(?:(?:, | and )§(\d+))?/g)) {
    const chapter = /frame/.test(m[1]) ? 'frame' : m[1];
    for (const n of [m[2], m[3]].filter(Boolean)) note(`${chapter === 'frame' ? 'the frame' : chapter}, §${n}`, exists.section(chapter, n), f);
  }
  for (const m of body.matchAll(/\bAgreements, §(5\.\d+)(?!\.?\d)/g)) note(`Agreements, §${m[1]}`, has('Agreements', new RegExp(`^### ${m[1].replace('.', '\\.')} `)), f);
  for (const m of body.matchAll(/\bAppendix ([A-Z])\b/g)) note(`the frame, Appendix ${m[1]}`, exists.appendix(m[1]), f);
  for (const m of body.matchAll(new RegExp(`\\b[Tt]asks?,? (${LIST})`, 'g'))) for (const [n] of numbers(m[1])) note(`task ${n}`, exists.task(n), f);
  for (const m of body.matchAll(new RegExp(`\\b[Ff]ields? (${LIST})`, 'g'))) for (const [n] of numbers(m[1])) note(`field ${n}`, exists.field(n), f);
  for (const m of body.matchAll(/(?<![A-Za-z0-9-])(A[1-9]|M[1-9]|D[1-9])\b/g)) note(`header line ${m[1]}`, exists.headerLine(m[1]), f);
  for (const m of body.matchAll(/(?<![A-Za-z0-9-])R(\d+)(?: to R(\d+))?\b/g)) for (let n = +m[1]; n <= +(m[2] ?? m[1]); n++) note(`routing's draft 3, R${n}`, exists.routing(n), f);
  for (const m of body.matchAll(/\bparts? (\d+)(?:(?: and | to |, )(\d+))?\b/gi)) for (const n of [m[1], m[2]].filter(Boolean)) note(`part ${n}`, exists.part(+n), f);
  for (const m of body.matchAll(/(?<![A-Za-z0-9-])F(\d+)(?: to F(\d+))?\b/g)) for (let n = +m[1]; n <= +(m[2] ?? m[1]); n++) note(`F${n}`, exists.friction(n), f);
  for (const m of body.matchAll(/\bS-([CPARU])(\d+)\b/g)) note(`S-${m[1]}${m[2]}`, exists.standIn(m[1], m[2]), f);
  // A file of this repository named by its path; MOR's own (docs/lead, docs/mir, spec) are not here.
  for (const m of body.matchAll(/(?<![\w/])(?:reports|docs|tools|modules)\/[\w./-]*[\w/]/g)) if (!/^(docs\/(lead|mir)|spec)\//.test(m[0])) note(`the file ${m[0]}`, existsSync(join(ROOT, m[0])), f);
}

// The names and numbers the vectors give, against the pin: each type by its heading, each field by its row (Money) or its
// line of the encoding (Agreements), each task, kind and declaration by its own.
const table = [];
for (const [title, fields] of Object.entries(vectors.field_names)) {
  const [, name, type] = title.match(/^(.*) \(type (\d+)\)$/);
  const block = BLOCKS[`### Type ${type}, ${name}`];
  if (block) {
    table.push([`Agreements type ${type}, ${name}`, true]);
    for (const [n, field] of Object.entries(fields)) table.push([`${name}, field ${n}, ${field}`, block[n] === field]);
    continue;
  }
  const at = lines.Money.findIndex((l) => l.startsWith(`### Type ${type}, `) && l.toLowerCase().includes(name.toLowerCase()));
  table.push([`Money type ${type}, ${name}`, at >= 0]);
  const end = lines.Money.findIndex((l, i) => i > at && /^#/.test(l));
  for (const [n, field] of Object.entries(fields)) table.push([`${name}, field ${n}, ${field}`, at >= 0 && lines.Money.slice(at, end).some((l) => l.startsWith(`| ${n} | ${field} |`))]);
}
for (const [name, n] of Object.entries(vectors.numbers['Money declarations, by kind'])) table.push([`declaration kind ${n}, ${name}`, has('Money', new RegExp(`^\\| ${n} \\| ${name} \\| `))]);
for (const [name, n] of Object.entries(vectors.numbers['Identity types used here'])) table.push([`Identity type ${n}, ${name}`, has('Identity', new RegExp(`^#+ Type ${n}, .*\\b${name}\\b`, 'i'))]);
for (const [name, n] of Object.entries(vectors.numbers['Tasks used here'])) table.push([`task ${n}, ${name}`, has('frame', new RegExp(`^\\| ${n} \\| \\w+ \\| ${name} \\|`))]);
// The cases of paid, by their first item, against Money's CDDL; the Identity fields the vectors name, against the two type tables.
for (const [, n] of Object.entries(vectors.numbers['Cases of paid'])) table.push([`paid, case ${n}`, has('Money', new RegExp(`^(?:paid = |     / )\\[ ${n}, `))]);
for (const [title, fields] of Object.entries(vectors.identity_field_names)) {
  const [, name, type] = title.match(/^(.*) \(type (\d+)\)$/);
  const at = lines.Identity.findIndex((l) => l.startsWith(`### Type ${type}, ${name}`));
  const end = lines.Identity.findIndex((l, i) => i > at && /^#/.test(l));
  for (const [n, field] of Object.entries(fields)) table.push([`Identity ${name}, field ${n}, ${field}`, at >= 0 && lines.Identity.slice(at, end).some((l) => l.startsWith(`| ${n} | ${field} |`))]);
}

// ---- the answer ----

const all = [...seen.entries()].sort((a, b) => byNumber(a[0], b[0]));
const missing = all.filter(([, v]) => !v.ok);
const wrong = table.filter(([, ok]) => !ok);
console.log(all.map(([k]) => k).join('; '));
console.log(`\nItems of the MOR lead's list named, not checked here: ${[...items].sort(byNumber).join(', ') || 'none'}; numbers of older drafts named as such, not checked: ${[...old].sort(byNumber).join(', ') || 'none'}`);
console.log(`The vectors' names and numbers: ${table.length} types, fields, kinds and tasks, ${table.length - wrong.length} as the pin has them`);
if (quotes) {
  const plain = (s) => s.replace(/\*\*/g, '').replace(/^> ?/gm, '').replace(/\s+/g, ' ');
  const sources = [mirText, ...QUOTED.map((f) => readFileSync(f, 'utf8'))].map(plain);
  let count = 0; const unfound = new Map();
  for (const f of files.filter((f) => f.endsWith('.md'))) {
    let body = readFileSync(f, 'utf8');
    if (body.includes(KEPT)) body = body.slice(0, body.indexOf(KEPT));
    for (const paragraph of body.split(/\n(?=\n|\||- |\d+\. )/)) for (const m of plain(paragraph).matchAll(/"([^"]+)"/g)) {
      if (m[1].trim().split(' ').length < 3) continue;
      count++;
      const pieces = m[1].split(/ ?(?:\.\.\.|…) ?/).map((p) => p.trim()).filter(Boolean);
      const found = sources.some((s) => pieces.every((p) => s.includes(p) || s.includes(p.replace(/[.,;:]$/, ''))));
      if (!found) unfound.set(m[1], [...(unfound.get(m[1]) ?? []), basename(f)]);
    }
  }
  console.log(`\n${count} quotations of three words or more, ${unfound.size} not in the texts searched, to read by eye:`);
  for (const [q, where] of unfound) console.log(`  "${q}" (${[...new Set(where)].join(', ')})`);
}
if (missing.length || wrong.length) {
  console.log('\nNot found:');
  for (const [k, v] of missing) console.log(`  ${k} (${[...new Set(v.files)].join(', ')})`);
  for (const [k] of wrong) console.log(`  ${k}`);
}
console.log(`\n${all.length} distinct citations, ${all.length - missing.length} found`);
process.exit(missing.length || wrong.length ? 1 : 0);
