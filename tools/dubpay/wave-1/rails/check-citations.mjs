#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// Checks that every rule, section, task, field and stand-in the two rail Modules' texts, their stand-ins, their
// vectors and their report cite exists where they cite it: "the cMIP, rule N" and "rule 4(x)" in the payment
// cMIP's draft 1 (main dafd075); every MIR citation in the MIR's rewrite as pinned at MOR main dcde58a7
// (docs/mir/next/MIR.md, sha256 f2360d96…); "rule Ln" and "rule On" in the two Module texts; "rule Bn" in the
// Bitcoin clock Module's draft 5; every shared stand-in's file (S-P1, S-P2, S-P3, S-A2, S-B1) on main, and every
// stand-in of this session's (S-E1 onwards) on the branch. It checks that a cited number exists, nothing of what it
// says. Adapted from tools/dubpay/wave-1/payment/check-citations.mjs. Plain Node 18 or later, no dependency; git is
// asked, where present, whether a shared stand-in's file is on main. DubPay wave 1 E, 30 December 2026.
//
// Run: node tools/dubpay/wave-1/rails/check-citations.mjs <MIR.md> [payment-cmip-draft-1.md] [files to scan...]
// The MIR is not in this repository: fetch it at the commit above and pass its path. With no files, the session's
// own are scanned: the two Module texts, the three stand-ins, the vectors and the report.

import { readFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../../../..');
const [mirPath, cmipArg, ...fileArgs] = process.argv.slice(2);
if (!mirPath) { console.error('usage: check-citations.mjs <MIR.md> [payment-cmip-draft-1.md] [files...]'); process.exit(2); }
const cmipPath = cmipArg || resolve(root, 'reports/dubpay/wave-1/payment/payment-cmip-draft-1.md');
const files = fileArgs.length ? fileArgs : [
  'modules/module-lightning-rail-draft-4.md',
  'modules/module-onchain-rail-draft-4.md',
  'reports/dubpay/wave-1/rails/stand-ins/S-E1-contract-hash-tag-bytes-nonce.md',
  'reports/dubpay/wave-1/rails/stand-ins/S-E2-request-message-bytes.md',
  'reports/dubpay/wave-1/rails/stand-ins/S-E3-testnet-successor.md',
  'reports/dubpay/wave-1/rails/vectors-draft-1.json',
  'reports/dubpay/wave-1/rails/report-draft-1.md',
].map((f) => resolve(root, f));

const mir = readFileSync(mirPath, 'utf8').split('\n');
const cmip = readFileSync(cmipPath, 'utf8');
const lnText = readFileSync(resolve(root, 'modules/module-lightning-rail-draft-4.md'), 'utf8');
const ocText = readFileSync(resolve(root, 'modules/module-onchain-rail-draft-4.md'), 'utf8');
const clockText = readFileSync(resolve(root, 'modules/module-bitcoin-clock-draft-5.md'), 'utf8');

// The MIR's chapters, by their heading lines.
const chapterStart = {};
for (const name of ['Identity', 'Text', 'Envelopes', 'Money', 'Agreements', 'Development']) chapterStart[name] = mir.findIndex((l) => l === `# ${name}`);
const order = ['frame', 'Identity', 'Text', 'Envelopes', 'Money', 'Agreements', 'Development'];
function chapterLines(name) {
  const starts = order.map((n) => (n === 'frame' ? 0 : chapterStart[n]));
  const i = order.indexOf(name);
  return mir.slice(starts[i], i + 1 < starts.length ? starts[i + 1] : mir.length);
}
const has = (lines, re) => lines.some((l) => re.test(l));

const seen = new Map(); // citation -> true/false
const note = (key, ok) => { if (!seen.has(key) || seen.get(key)) seen.set(key, ok); };
const nums = (s) => [...s.matchAll(/\d+(?:\.\d+\.\d+)?/g)].map((m) => m[0]);

function checkMirRule(chapter, n) {
  if (/^\d+\.\d+\.\d+$/.test(n)) return has(chapterLines('Agreements'), new RegExp(`^${n.replace(/\./g, '\\.')}\\. `));
  return has(chapterLines(chapter), new RegExp(`^Rule ${n}\\. `));
}
function checkSection(chapter, n) { return has(chapterLines(chapter), new RegExp(`^## ${n}\\. `)); }
function checkTask(n) { return has(chapterLines('frame'), new RegExp(`^\\| ${n} \\| `)); }
function checkDevField(n) { return has(chapterLines('Development'), new RegExp(`^\\| ${n}, `)); }
function checkMoneyField(n) { return has(chapterLines('Money'), new RegExp(`^\\| ${n} \\| `)); }
function checkCmipRule(n) { return new RegExp(`\\*\\*Rule ${n}\\. `).test(cmip); }
function checkCmipLine(letter) { return new RegExp(`^- \\*\\*\\(${letter}\\) `, 'm').test(cmip); }
function checkCmipPart(n) { return new RegExp(`^## ${n}\\. `, 'm').test(cmip); }
function checkModuleRule(id) {
  const text = id[0] === 'L' ? lnText : id[0] === 'O' ? ocText : clockText;
  return new RegExp(`\\*\\*Rule ${id}(\\*\\*|\\. )`).test(text);
}
const standInFiles = {
  'S-P1': 'reports/dubpay/wave-1/payment/stand-ins/S-P1-payment-commitment-bytes-and-tag.md',
  'S-P2': 'reports/dubpay/wave-1/payment/stand-ins/S-P2-units-act-ids.md',
  'S-P3': 'reports/dubpay/wave-1/payment/stand-ins/S-P3-module-and-cmip-act-ids.md',
  'S-A2': 'reports/dubpay/wave-1/anchoring/stand-ins/S-A2-modules-machine.md',
  'S-B1': 'reports/dubpay/wave-1/clocks/stand-ins/S-B1-header-source-trust.md',
  'S-E1': 'reports/dubpay/wave-1/rails/stand-ins/S-E1-contract-hash-tag-bytes-nonce.md',
  'S-E2': 'reports/dubpay/wave-1/rails/stand-ins/S-E2-request-message-bytes.md',
  'S-E3': 'reports/dubpay/wave-1/rails/stand-ins/S-E3-testnet-successor.md',
};
function onMain(path) {
  for (const ref of ['origin/main', 'main']) {
    try { execSync(`git -C "${root}" cat-file -e ${ref}:${path}`, { stdio: 'ignore' }); return true; } catch { /* next */ }
  }
  return false;
}
function checkStandIn(s) {
  const path = standInFiles[s];
  if (!path) return false;
  if (s.startsWith('S-E')) return existsSync(resolve(root, path)); // this session's, on the branch
  return onMain(path) || existsSync(resolve(root, path)); // shared: on main
}

for (const f of files) {
  let text = readFileSync(f, 'utf8');
  // "rule 4(a)" / "rules 4(e) and 5" / "rule 4(e), (h), (n)": the cMIP's rule 4 and its lines (a) to (o)
  for (const m of text.matchAll(/\b(rules? )4\(([a-o])\)((?:, \(([a-o])\))*)/g)) {
    note(`cMIP rule 4(${m[2]})`, checkCmipLine(m[2]));
    for (const mm of (m[3] || '').matchAll(/\(([a-o])\)/g)) note(`cMIP rule 4(${mm[1]})`, checkCmipLine(mm[1]));
  }
  text = text.replace(/4\([a-o]\)(?:, \([a-o]\))*/g, '4');
  // "the cMIP, rule 11" / "the cMIP, rules 13 and 19" / "the cMIP's rule 11" / "rule 11 of the cMIP"
  for (const m of text.matchAll(/the cMIP(?:'s|,) rules? ([\d, and]+?)(?=[^\d, and]|$)/g)) for (const n of nums(m[1])) note(`cMIP rule ${n}`, checkCmipRule(n));
  for (const m of text.matchAll(/rules? ([\d, and]+?) of the cMIP/g)) for (const n of nums(m[1])) note(`cMIP rule ${n}`, checkCmipRule(n));
  // "the cMIP's part 13" / "the cMIP's part 9"
  for (const m of text.matchAll(/the cMIP's part (\d+)/g)) note(`cMIP part ${m[1]}`, checkCmipPart(m[1]));
  // bare "rule N" in a Module text, a stand-in or the report refers to the cMIP's rules; the MIR's are always named with a chapter
  for (const m of text.matchAll(/\brules? (\d{1,2})(?: to (\d{1,2}))?\b(?! of)/g)) {
    if (/(Money|Identity|Text|Envelopes|Agreements|Development)(,|'s) $/.test(text.slice(Math.max(0, m.index - 14), m.index))) continue;
    if (f.endsWith('.json')) continue;
    note(`cMIP rule ${m[1]}`, checkCmipRule(m[1])); if (m[2]) note(`cMIP rule ${m[2]}`, checkCmipRule(m[2]));
  }
  // "rule L7" / "rules L4 and L6" / "rule O11" / "rules O5, O6 and O8" / "rule B5": the Modules' own rules
  for (const m of text.matchAll(/\b[Rr]ules? ((?:[LOB]\d+)(?:(?:, | and )[LOB]\d+)*)/g)) for (const id of m[1].match(/[LOB]\d+/g)) note(`Module rule ${id}`, checkModuleRule(id));
  // "stand-in S-P1" / "stand-ins S-E1 and S-E2" / "S-B1 (the header source's trust)"
  for (const m of text.matchAll(/\bS-[PABE]\d\b/g)) note(`stand-in ${m[0]}`, checkStandIn(m[0]));
  // "Agreements, 5.9.5"
  for (const m of text.matchAll(/\b5\.\d+\.\d+\b/g)) note(`Agreements ${m[0]}`, checkMirRule('Agreements', m[0]));
  // "Development, rule 18" / "Money, rules 9, 11 and 12"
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
