#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// Checks that every rule, task, section, field and stand-in the two clock Modules' texts, their stand-ins, their
// vectors and their report cite exists in the texts they cite: the MIR's rewrite at MOR main f9875d9f
// (docs/mir/next/MIR.md, sha256 b863dcd4…) and "The anchoring cMIP, draft 1" at ecedcf2
// (reports/dubpay/wave-1/anchoring/anchoring-cmip-draft-1.md on branch claude/dubpay-w1-a-anchoring-cmip), and
// that every rule B1 to B12 and T1 to T12 cited exists in the Module text it belongs to. It checks that a cited
// number exists, nothing of what it says. Plain Node 18 or later, no dependency. DubPay wave 1 B, 30 December 2026.
//
// Run: node tools/dubpay/wave-1/clocks/check-citations.mjs <MIR.md> <anchoring-cmip-draft-1.md> <file to scan> [more files]
// The two texts cited are not in this repository: fetch them at the commits above and pass their paths.

import { readFileSync } from 'node:fs';

const [mirPath, cmipPath, ...files] = process.argv.slice(2);
if (!mirPath || !cmipPath || !files.length) { console.error('usage: check-citations.mjs <MIR.md> <anchoring-cmip-draft-1.md> <files...>'); process.exit(2); }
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
function checkField(n) { return has(chapterLines('Development'), new RegExp(`^\\| ${n}, `)); }
function checkCmipRule(n) { return new RegExp(`\\*\\*Rule ${n}\\. `).test(cmip); }
function checkCmipStandIn(s) { return cmip.includes(`**${s}**`); }

const moduleTexts = {};
function checkModuleRule(r, textHint) {
  const which = r[0] === 'B' ? 'modules/module-bitcoin-clock-draft-4.md' : 'modules/module-clock-timestamp-draft-3.md';
  if (!moduleTexts[which]) {
    const f = files.find(p => p.endsWith(which.split('/').pop()));
    moduleTexts[which] = f ? readFileSync(f, 'utf8') : '';
  }
  return new RegExp(`\\*\\*Rule ${r}\\b`).test(moduleTexts[which]);
}

for (const f of files) {
  const text = readFileSync(f, 'utf8');
  // "the cMIP, rule 11" / "the cMIP, rules 13 and 19" / "the cMIP's rule 11" / "rule 11 of the cMIP"
  for (const m of text.matchAll(/the cMIP(?:'s|,) rules? ([\d, and]+?)(?=[^\d, and]|$)/g)) for (const n of nums(m[1])) note(`cMIP rule ${n}`, checkCmipRule(n));
  for (const m of text.matchAll(/rules? ([\d, and]+?) of the cMIP/g)) for (const n of nums(m[1])) note(`cMIP rule ${n}`, checkCmipRule(n));
  for (const m of text.matchAll(/stand-in (S-A\d)/g)) note(`cMIP stand-in ${m[1]}`, checkCmipStandIn(m[1]));
  // "Agreements, 5.9.5" / "rule 5.9.5" / "rules 5.9.5 and 5.4.5"
  for (const m of text.matchAll(/\b5\.\d+\.\d+\b/g)) note(`Agreements ${m[0]}`, checkMirRule('Agreements', m[0]));
  // "Development, rule 18" / "Identity, rules 16, 17 and 18" / "Money, rule 5"
  for (const m of text.matchAll(/(Identity|Text|Envelopes|Money|Agreements|Development), rules? ([\d, and]+?)(?=[^\d, and]|$)/g)) for (const n of nums(m[2])) note(`${m[1]} rule ${n}`, checkMirRule(m[1], n));
  // "the frame, §3" / "Development, §3" / "Identity, §2"
  for (const m of text.matchAll(/the frame, §(\d+)/g)) note(`frame §${m[1]}`, checkSection('frame', m[1]));
  for (const m of text.matchAll(/(Identity|Text|Envelopes|Money|Agreements|Development), §(\d+)/g)) note(`${m[1]} §${m[2]}`, checkSection(m[1], m[2]));
  // "task 11"
  for (const m of text.matchAll(/\btasks? (\d+)(?: and (\d+))?/g)) { note(`task ${m[1]}`, checkTask(m[1])); if (m[2]) note(`task ${m[2]}`, checkTask(m[2])); }
  // "field 5" of Development's specification act
  for (const m of text.matchAll(/\bfield (\d+)\b/g)) note(`Development field ${m[1]}`, checkField(m[1]));
  // the Modules' own rules
  for (const m of text.matchAll(/\b([BT]\d{1,2})\b/g)) if (/rule|also|\[/.test(text.slice(Math.max(0, m.index - 12), m.index))) note(`Module rule ${m[1]}`, checkModuleRule(m[1]));
}

const all = [...seen.entries()].sort((a, b) => a[0].localeCompare(b[0], 'en', { numeric: true }));
const missing = all.filter(([, ok]) => !ok);
console.log(`${all.length} distinct citations, ${all.length - missing.length} found`);
console.log(all.map(([k]) => k).join('; '));
if (missing.length) { console.log('\nNot found:'); for (const [k] of missing) console.log('  ' + k); process.exit(1); }
