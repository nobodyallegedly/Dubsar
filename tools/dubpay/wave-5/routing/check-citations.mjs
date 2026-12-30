#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// Checks that everything "Routing by unit limits, draft 3", its stand-ins, its vectors and its report cite exists:
//   in the MIR's rewrite as pinned at MOR main dcde58a7 (docs/mir/next/MIR.md, sha256 f2360d96…): every rule,
//   section, task, type, kind and field, and every field's name beside its number;
//   in the payment cMIP's draft 1 (Dubsar main dafd075): every rule cited of it;
//   in the cMIP's own text: every R N, part and F N; in the vectors: every case; in the folders: every stand-in.
// It checks that what is cited exists, nothing of what is said of it. A rule cited with no name before it is
// Money's: this cMIP's own rules are R1 to R12. What a stand-in keeps under "For the record" was written on older
// drafts and is not read. Adapted from tools/dubpay/wave-1/payment/check-citations.mjs. Plain Node 18 or later,
// no dependency. DubPay wave 1 H, 30 December 2026.
//
// Run: node tools/dubpay/wave-5/routing/check-citations.mjs [--quotes] <MIR.md>
// The MIR is not in this repository: fetch it at the commit above and pass its path. The other files are read
// from their places. With --quotes it also looks up, word for word, everything the .md files put between double
// quotes, and lists what stands in neither the MIR nor the payment cMIP, for a person to read.

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve, basename } from 'node:path';

const args = process.argv.slice(2);
const quotes = args.includes('--quotes');
const [mirPath] = args.filter((a) => a !== '--quotes');
if (!mirPath) { console.error('usage: check-citations.mjs [--quotes] <MIR.md>'); process.exit(2); }
const reports = resolve(dirname(fileURLToPath(import.meta.url)), '../../../../reports/dubpay');
const A = resolve(reports, 'wave-5/A');
const read = (p) => readFileSync(p, 'utf8');
const mir = read(mirPath).split('\n');
const payment = read(resolve(reports, 'wave-1/payment/payment-cmip-draft-1.md'));
const cmip = read(resolve(A, 'routing-draft-3.md'));
const vectors = JSON.parse(read(resolve(A, 'vectors-draft-3.json')));
const folders = { R: resolve(A, 'stand-ins'), P: resolve(reports, 'wave-1/payment/stand-ins'), A: resolve(reports, 'wave-1/anchoring/stand-ins') };
const files = [resolve(A, 'routing-draft-3.md'), resolve(A, 'vectors-draft-3.json'), resolve(A, 'report-draft-3.md'),
  ...readdirSync(folders.R).filter((f) => /^S-R\d+-.*\.md$/.test(f)).map((f) => resolve(folders.R, f))].filter((f) => existsSync(f));

// The MIR's chapters, by their heading lines, the frame first.
const names = ['Identity', 'Text', 'Envelopes', 'Money', 'Agreements', 'Development'];
const starts = names.map((n) => mir.indexOf(`# ${n}`));
const chapters = { 'the frame': mir.slice(0, starts[0]) };
names.forEach((n, i) => { chapters[n] = mir.slice(starts[i], starts[i + 1]); });
const has = (lines, re) => lines.some((l) => re.test(l));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// The lines of one part of a chapter: from the line that opens it to the next one of its sort.
const from = (lines, open, close) => { const i = lines.findIndex((l) => open.test(l)); if (i < 0) return []; const j = lines.slice(i + 1).findIndex((l) => close.test(l)); return lines.slice(i, j < 0 ? lines.length : i + 1 + j); };
const typeTable = (chapter, n) => from(chapters[chapter], new RegExp(`^### Type ${n}, `), /^##/);

const rule = (owner, n, letter) => {
  if (owner === 'the payment cMIP') return payment.includes(`**Rule ${n}. `) && (!letter || payment.includes(`**(${letter}) `));
  const lines = /\./.test(n) ? from(chapters.Agreements, new RegExp(`^${esc(n)}\\. `), /^5\.\d+\.\d+\. |^#/) : from(chapters[owner], new RegExp(`^Rule ${n}\\. `), /^Rule \d+\. |^#/);
  return lines.length > 0 && (!letter || lines.join('\n').includes(`(${letter})`));
};
const section = (owner, n) => has(chapters[owner], new RegExp(/\./.test(n) ? `^### ${esc(n)} ` : `^## ${n}\\. `));
const task = (n) => has(chapters['the frame'], new RegExp(`^\\| ${n} \\| (?:${names.join('|')}) \\| `));
const developmentField = (n) => has(chapters.Development, new RegExp(`^\\| ${n}, `));
const moneyPair = (n, name) => [0, 2, 6, 7].some((t) => has(typeTable('Money', t), new RegExp(`^\\| ${n} \\| ${esc(name)} \\| `)));
const anyField = (n) => developmentField(n) || [0, 2, 6, 7].some((t) => has(typeTable('Money', t), new RegExp(`^\\| ${n} \\| \\S`))) || [0, 1].some((t) => has(typeTable('Identity', t), new RegExp(`^\\| ${n} \\| \\S`)));
const kind = (n, name = '') => has(chapters.Money, new RegExp(`^\\| ${n} \\| ${name ? esc(name) + ' \\|' : '\\S'}`));
const standIn = (s) => readdirSync(folders[s[2]]).some((f) => f.startsWith(s + '-'));

const seen = new Map(); // citation -> found or not
const note = (key, ok) => { if (!seen.has(key) || seen.get(key)) seen.set(key, !!ok); };
const N = '\\d+(?:\\.\\d+\\.\\d+)?(?:\\([a-z]\\))?';
const LIST = `(${N}(?:(?:, and |, | and | to )${N})*)`;
const OWNER = `([Tt]he payment cMIP|[Tt]he frame|${names.join('|')})`;
const who = (owner) => (owner || 'Money').replace(/^The /, 'the ');
// "1 to 3, 5(a) and 9": each number, a span filled in, a letter kept.
const each = (list) => list.split(/, and |, | and /).flatMap((x) => { const [a, b] = x.split(' to '); return b ? Array.from({ length: b - a + 1 }, (_, i) => String(+a + i)) : [a]; });

for (const f of files) {
  const text = read(f).split('\n## For the record')[0];
  const all = (re, take) => { for (const m of text.matchAll(re)) take(m); };
  all(new RegExp(`(?:${OWNER}(?:, |'s )(?:draft 1[,:] |§\\d+(?:\\.\\d+)?(?: and |, ))?)?\\b[Rr]ules? ${LIST}`, 'g'), (m) => {
    for (const x of each(m[2])) { const [, n, letter] = x.match(/^([\d.]+)(?:\(([a-z])\))?$/); const owner = who(m[1]); note(`${owner}, rule ${x}`, rule(owner, n, letter)); }
  });
  all(/\bAgreements, (5\.\d+\.\d+)\b/g, (m) => note(`Agreements, ${m[1]}`, rule('Agreements', m[1])));
  all(new RegExp(`${OWNER}(?:, |'s )§(\\d+(?:\\.\\d+)?)(?: and §(\\d+))?`, 'g'), (m) => { for (const n of [m[2], m[3]]) if (n) note(`${who(m[1])}, §${n}`, section(who(m[1]), n)); });
  all(/\bAppendix ([A-Z])\b/g, (m) => note(`the frame, Appendix ${m[1]}`, has(chapters['the frame'], new RegExp(`^## Appendix ${m[1]}\\. `))));
  all(/\(How to read this document\)/g, () => note('How to read this document', has(chapters['the frame'], /^## How to read this document$/)));
  all(new RegExp(`\\b[Tt]asks? ${LIST}`, 'g'), (m) => { for (const n of each(m[1])) note(`task ${n}`, task(n)); });
  all(/\btypes? (\d+)(?: and (\d+))? of (Money|Identity)\b/g, (m) => { for (const n of [m[1], m[2]]) if (n) note(`${m[3]}, type ${n}`, typeTable(m[3], n).length); });
  all(/\b(Money|Identity), (?:§3 \()?type (\d+)(?:, field (\d+))?/g, (m) => note(`${m[1]}, type ${m[2]}${m[3] ? `, field ${m[3]}` : ''}`, m[3] ? has(typeTable(m[1], m[2]), new RegExp(`^\\| ${m[3]} \\| \\S`)) : typeTable(m[1], m[2]).length));
  all(/\bDevelopment, §3, field (\d+)/g, (m) => note(`Development, field ${m[1]}`, developmentField(m[1])));
  all(new RegExp(`\\bfields? ${LIST}`, 'g'), (m) => { for (const n of each(m[1])) note(`field ${n} (Development's, Money's or Identity's)`, anyField(n)); });
  all(/`([a-z][a-z ]+)` \((?:field )?(\d+)\)/g, (m) => note(`Money's field ${m[2]}, \`${m[1]}\``, moneyPair(m[2], m[1])));
  all(/\b(\d+), `([a-z][a-z ]+)`/g, (m) => note(`Money's field ${m[1]}, \`${m[2]}\``, moneyPair(m[1], m[2])));
  all(/\bkind (\d+)\b/g, (m) => note(`kind ${m[1]} (a declaration's)`, kind(m[1])));
  all(/(?<![\w-])R(\d{1,2})(?: to R(\d{1,2}))?\b/g, (m) => { for (let n = +m[1]; n <= +(m[2] || m[1]); n++) note(`R${n}`, cmip.includes(`**R${n}. `)); });
  all(new RegExp(`\\bparts? ${LIST}`, 'g'), (m) => { for (const n of each(m[1])) note(`part ${n}`, cmip.includes(`\n## ${n}. `)); });
  all(/(?<![\w-])F(\d{1,2})\b/g, (m) => note(`F${m[1]}`, new RegExp(`\\*\\*(?:F\\d+, )*F${m[1]}[.,]`).test(cmip)));
  all(/(?<![\w-])C(\d\d)(?: to C(\d\d))?\b/g, (m) => { for (let n = +m[1]; n <= +(m[2] || m[1]); n++) { const id = 'C' + String(n).padStart(2, '0'); note(id, vectors.cases.some((c) => c.id === id)); } });
  all(/\bS-[RPA]\d+\b/g, (m) => note(`stand-in ${m[0]}`, standIn(m[0])));
}
// The vectors' own table of names and numbers, against the pin's rows.
for (const [name, n] of Object.entries(vectors.numbers.types)) note(`${name}, type ${n}`, typeTable('Money', n)[0] === `### Type ${n}, ${name}`);
for (const [name, n] of Object.entries(vectors.numbers['chain acts'])) note(`${name}, type ${n}`, typeTable('Identity', n)[0] === `### Type ${n}, ${name}`);
for (const [name, n] of Object.entries(vectors.numbers.kinds)) note(`${name}, kind ${n}`, kind(n, name));
for (const [form, fields] of Object.entries(vectors.field_names)) {
  const n = form.match(/\(type (\d+)\)/);
  if (n) for (const [k, name] of Object.entries(fields)) note(`${form}, field ${k}, ${name}`, has(typeTable('Money', n[1]), new RegExp(`^\\| ${k} \\| ${esc(name)} \\| `)));
}

const list = [...seen.entries()].sort((a, b) => a[0].localeCompare(b[0], 'en', { numeric: true }));
const missing = list.filter(([, ok]) => !ok);
console.log(`${list.length} distinct citations, ${list.length - missing.length} found (${files.length} files read)`);
console.log(list.map(([k]) => k).join('; '));
if (missing.length) { console.log('\nNot found:'); for (const [k] of missing) console.log('  ' + k); }

if (quotes) {
  const flat = (s) => s.replace(/\*\*/g, '').replace(/\s+/g, ' ');
  const sources = [flat(mir.join('\n')), flat(payment)];
  let count = 0;
  const elsewhere = [];
  for (const f of files.filter((x) => x.endsWith('.md'))) {
    for (const line of read(f).split('\n## For the record')[0].split('\n')) {
      for (const [, q] of line.matchAll(/"([^"]+)"/g)) {
        count++;
        if (!sources.some((s) => flat(q).split('...').every((part) => s.includes(part.trim())))) elsewhere.push(`${basename(f)}: ${q}`);
      }
    }
  }
  console.log(`\n${count} quotations, ${count - elsewhere.length} word for word in the MIR or the payment cMIP; the other ${elsewhere.length}:`);
  for (const q of [...new Set(elsewhere)]) console.log('  ' + q);
}
process.exit(missing.length ? 1 : 0);
