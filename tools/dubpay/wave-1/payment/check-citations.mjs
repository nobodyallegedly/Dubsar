#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// Checks that every rule, section, task and field the payment cMIP's text, its stand-ins, its vectors and its
// report cite exists in the text they cite: the MIR's rewrite as pinned at MOR main dcde58a7 (docs/mir/next/MIR.md,
// sha256 f2360d96…), and, for "the cMIP, rule N", the cMIP's own text. It checks that a cited number exists,
// nothing of what it says. Adapted from tools/dubpay/wave-1/clocks/check-citations.mjs. Plain Node 18 or later,
// no dependency. DubPay wave 1 D, 30 December 2026.
//
// Run: node tools/dubpay/wave-1/payment/check-citations.mjs <MIR.md> <payment-cmip-draft-1.md> <file to scan> [more files]
// The MIR is not in this repository: fetch it at the commit above and pass its path.

import { readFileSync } from 'node:fs';

const [mirPath, cmipPath, ...files] = process.argv.slice(2);
if (!mirPath || !cmipPath || !files.length) { console.error('usage: check-citations.mjs <MIR.md> <payment-cmip-draft-1.md> <files...>'); process.exit(2); }
const mir = readFileSync(mirPath, 'utf8').split('\n');
const cmip = readFileSync(cmipPath, 'utf8');

// The MIR's chapters, by their heading lines.
const chapterStart = {};
for (const name of ['Identity', 'Text', 'Envelopes', 'Money', 'Agreements', 'Development']) chapterStart[name] = mir.findIndex(l => l === `# ${name}`);
const order = ['frame', 'Identity', 'Text', 'Envelopes', 'Money', 'Agreements', 'Development'];
function chapterLines(name) {
  const starts = order.map(n => (n === 'frame' ? 0 : chapterStart[n]));
  const i = order.indexOf(name);
  return mir.slice(starts[i], i + 1 < starts.length ? starts[i + 1] : mir.length);
}
const has = (lines, re) => lines.some(l => re.test(l));

const seen = new Map(); // citation -> true/false
const note = (key, ok) => { if (!seen.has(key) || seen.get(key)) seen.set(key, ok); };
const nums = s => [...s.matchAll(/\d+(?:\.\d+\.\d+)?/g)].map(m => m[0]);

function checkMirRule(chapter, n) {
  if (/^\d+\.\d+\.\d+$/.test(n)) return has(chapterLines('Agreements'), new RegExp(`^${n.replace(/\./g, '\\.')}\\. `));
  return has(chapterLines(chapter), new RegExp(`^Rule ${n}\\. `));
}
function checkSection(chapter, n) { return has(chapterLines(chapter), new RegExp(`^## ${n}\\. `)); }
function checkTask(n) { return has(chapterLines('frame'), new RegExp(`^\\| ${n} \\| `)); }
function checkDevField(n) { return has(chapterLines('Development'), new RegExp(`^\\| ${n}, `)); }
// A receipt's, an invoice's or a pointer's field, by number, in Money's type tables (field numbers 0 to 13).
function checkMoneyField(n) { return has(chapterLines('Money'), new RegExp(`^\\| ${n} \\| `)); }
function checkCmipRule(n) { return new RegExp(`\\*\\*Rule ${n}\\. `).test(cmip); }
function checkCmipStandIn(s) { return cmip.includes(`**${s}**`) || cmip.includes(`stand-in ${s}`); }

for (const f of files) {
  const text = readFileSync(f, 'utf8');
  // "the cMIP, rule 11" / "the cMIP, rules 13 and 19" / "the cMIP's rule 11" / "rule 11 of the cMIP"
  for (const m of text.matchAll(/the cMIP(?:'s|,) rules? ([\d, and]+?)(?=[^\d, and]|$)/g)) for (const n of nums(m[1])) note(`cMIP rule ${n}`, checkCmipRule(n));
  for (const m of text.matchAll(/rules? ([\d, and]+?) of the cMIP/g)) for (const n of nums(m[1])) note(`cMIP rule ${n}`, checkCmipRule(n));
  for (const m of text.matchAll(/\b(?:part 7's )?rules? (\d{1,2})(?: to (\d{1,2}))?\b(?! of)/g)) {
    // bare "rule N" inside the cMIP's own files refers to the cMIP's rules; the MIR's are always named with a chapter
    if (/(Money|Identity|Text|Envelopes|Agreements|Development), $/.test(text.slice(Math.max(0, m.index - 14), m.index))) continue;
    if (f.endsWith('.json')) continue;
    note(`cMIP rule ${m[1]}`, checkCmipRule(m[1])); if (m[2]) note(`cMIP rule ${m[2]}`, checkCmipRule(m[2]));
  }
  for (const m of text.matchAll(/stand-in (S-P\d)/g)) note(`cMIP stand-in ${m[1]}`, checkCmipStandIn(m[1]));
  // "Agreements, 5.9.5" / "rule 5.9.5" / "rules 5.9.5 and 5.4.5"
  for (const m of text.matchAll(/\b5\.\d+\.\d+\b/g)) note(`Agreements ${m[0]}`, checkMirRule('Agreements', m[0]));
  // "Development, rule 18" / "Identity, rules 16, 17 and 18" / "Money, rule 5" / "Money, rules 9, 11 and 12"
  for (const m of text.matchAll(/(Identity|Text|Envelopes|Money|Agreements|Development), rules? ([\d, and]+?)(?=[^\d, and]|$)/g)) for (const n of nums(m[2])) note(`${m[1]} rule ${n}`, checkMirRule(m[1], n));
  // "Money's rule 5" / "Money's rules 1 and 2"
  for (const m of text.matchAll(/(Identity|Text|Envelopes|Money|Agreements|Development)'s rules? ([\d, and]+?)(?=[^\d, and]|$)/g)) for (const n of nums(m[2])) note(`${m[1]} rule ${n}`, checkMirRule(m[1], n));
  // "the frame, §3" / "Development, §3" / "Money, §2 and §6"
  for (const m of text.matchAll(/the frame, §(\d+)/g)) note(`frame §${m[1]}`, checkSection('frame', m[1]));
  for (const m of text.matchAll(/(Identity|Text|Envelopes|Money|Agreements|Development), §(\d+)(?:(?:,| and) §(\d+))?/g)) { note(`${m[1]} §${m[2]}`, checkSection(m[1], m[2])); if (m[3]) note(`${m[1]} §${m[3]}`, checkSection(m[1], m[3])); }
  for (const m of text.matchAll(/(Money|Agreements|Development)'s §(\d+)/g)) note(`${m[1]} §${m[2]}`, checkSection(m[1], m[2]));
  // "task 6" / "tasks 16 and 17"
  for (const m of text.matchAll(/\btasks? (\d+)(?: and (\d+))?/g)) { note(`task ${m[1]}`, checkTask(m[1])); if (m[2]) note(`task ${m[2]}`, checkTask(m[2])); }
  // "field 5" / "fields 11 and 13": a numbered field of a specification act (Development's table) or of a Money act
  // (Money's type tables); the number must exist in one of the two, and the script does not tell which was meant.
  for (const m of text.matchAll(/\bfields? (\d+)(?: and (\d+))?\b/g)) {
    const ns = [m[1]]; if (m[2]) ns.push(m[2]);
    for (const n of ns) note(`field ${n} (Development's or Money's)`, checkDevField(n) || checkMoneyField(n));
  }
}

const all = [...seen.entries()].sort((a, b) => a[0].localeCompare(b[0], 'en', { numeric: true }));
const missing = all.filter(([, ok]) => !ok);
console.log(`${all.length} distinct citations, ${all.length - missing.length} found`);
console.log(all.map(([k]) => k).join('; '));
if (missing.length) { console.log('\nNot found:'); for (const [k] of missing) console.log('  ' + k); process.exit(1); }
