#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// Checks that every rule, task, section, field, part and stand-in the two clock Modules' texts, their stand-ins, their
// vectors and their report cite exists in the text it is cited from: the MIR's rewrite as pinned at MOR main dcde58a7
// (docs/mir/next/MIR.md, sha256 f2360d96…); "The anchoring cMIP, draft 1"; the on-chain rail Module (rules O1 to O14);
// and the two clock Modules themselves (rules B1 to B12 and T1 to T12). Each of the five is an argument, so a new draft
// of one is a new argument and no change here. A number belongs to the text named last before it in its paragraph; a
// rule's belongs to the cMIP where none is named, as the two Modules' warnings say. It checks that a cited number
// exists, nothing of what it says. Plain Node 18 or later, no dependency. DubPay wave 1 G, 30 December 2026, from
// wave 1 B's.
//
// Run: node tools/dubpay/wave-1/clocks/check-citations.mjs <MIR.md> <anchoring cMIP> <on-chain rail Module>
//        <Bitcoin clock Module> <timestamp clock Module> [more files to scan...]
// The two clock Modules are scanned with the files named after them. The MIR is not in this repository: fetch it at the
// commit above and pass its path.

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [mirPath, cmipPath, railPath, btcPath, tsPath, ...more] = process.argv.slice(2);
if (!tsPath) { console.error('usage: check-citations.mjs <MIR.md> <anchoring cMIP> <on-chain rail Module> <Bitcoin clock Module> <timestamp clock Module> [files...]'); process.exit(2); }
const read = p => readFileSync(p, 'utf8');
const mir = read(mirPath).split('\n');
const cmip = read(cmipPath);
const modules = { O: read(railPath), B: read(btcPath), T: read(tsPath) };
const wave = resolve(dirname(fileURLToPath(import.meta.url)), '../../../../reports/dubpay/wave-1');

// The MIR's frame and chapters, by the chapters' heading lines.
const CHAPTERS = ['Identity', 'Text', 'Envelopes', 'Money', 'Agreements', 'Development'];
const PARTS = ['the frame', ...CHAPTERS];
const starts = PARTS.map(n => (n === 'the frame' ? 0 : mir.findIndex(l => l === `# ${n}`)));
const inMir = (part, re) => { const i = PARTS.indexOf(part); return mir.slice(starts[i], starts[i + 1] ?? mir.length).some(l => re.test(l)); };

const checkMirRule = (chapter, n) => inMir(chapter, new RegExp(`^Rule ${n}\\. `));
const checkClause = n => inMir('Agreements', new RegExp(`^${n.replace(/\./g, '\\.')}\\. `));
const checkSection = (part, n) => inMir(part, new RegExp(`^## ${n}\\. `));
const checkTask = n => inMir('the frame', new RegExp(`^\\| ${n} \\| `));
const checkCmipRule = n => new RegExp(`\\*\\*Rule ${n}\\. `).test(cmip);
const checkModuleRule = id => new RegExp(`\\*\\*Rule ${id}(\\*\\*|\\. )`).test(modules[id[0]]);
const checkPart = (text, n) => new RegExp(`^## ${n}\\. `, 'm').test(text);
const checkStandIn = s => ['anchoring', 'clocks', 'rails'].some(d => existsSync(`${wave}/${d}/stand-ins`) && readdirSync(`${wave}/${d}/stand-ins`).some(f => f.startsWith(`${s}-`)));

const seen = new Map();    // citation -> true, or where it was first not found
const outside = new Set(); // named, and in none of the five texts: a brief's, a report's, an older draft's number
let where = '';
const note = (key, ok) => { if (!seen.has(key) || seen.get(key) === true) seen.set(key, ok || where); };

// "13 and 19", "16, 17 and 18", "16 to 18", "5.9.5 and 5.4.5"
const LIST = '\\d+(?:\\.\\d+)*(?:(?:,? and |, | to )\\d+(?:\\.\\d+)*)*';
function numbers(list) {
  const out = [];
  for (const m of list.matchAll(/(\d+(?:\.\d+)*)(?: to (\d+))?/g)) {
    out.push(m[1]);
    for (let n = Number(m[1]) + 1; n <= Number(m[2]); n++) out.push(String(n));
  }
  return out;
}

// The text a number belongs to: the one named last before it in its paragraph. The frame numbers no rule, the cMIP no §.
const NAMED = { rule: /\b(?:(Identity|Text|Envelopes|Money|Agreements|Development)(?:,|'s) |cMIP\b)/g,
  section: /\b(?:(Identity|Text|Envelopes|Money|Agreements|Development|[Tt]he frame)(?:,|'s) |brief\b|report\b|note\b)/g };
function owner(before, kind) {
  let last;
  for (const m of before.matchAll(NAMED[kind])) last = m[1] ? m[1].replace('The', 'the') : m[0];
  return last;
}

function scan(name, text, own) {
  for (const p of text.split('\n')) {
    const before = m => { where = `${name}: …${p.slice(Math.max(0, m.index - 40), m.index + m[0].length)}`; return p.slice(0, m.index); };
    for (const m of p.matchAll(new RegExp(`\\b[Rr]ules? (${LIST})(\\w)?( of the cMIP)?`, 'g'))) {
      const b = before(m), old = b.match(new RegExp(`(${CHAPTERS.join('|')}) $`));
      if (old || m[2]) { outside.add(`${old ? old[0] : ''}${m[0]}`); continue; } // "Money rule 15", "rule 13a": older drafts' numbers
      const o = m[3] ? 'cMIP' : owner(b, 'rule') || 'cMIP';
      for (const n of numbers(m[1])) {
        if (n.includes('.')) note(`Agreements ${n}`, checkClause(n));
        else if (o === 'cMIP') note(`cMIP rule ${n}`, checkCmipRule(n));
        else note(`${o} rule ${n}`, checkMirRule(o, n));
      }
    }
    for (const m of p.matchAll(/\b5\.\d+\.\d+\b/g)) { before(m); note(`Agreements ${m[0]}`, checkClause(m[0])); }
    for (const m of p.matchAll(/(\()?§(\d+(?:\.\d+)?)(\))?/g)) {
      const o = m[1] && m[3] ? 'the frame' : owner(before(m), 'section'); // "(§6)" alone stands inside the frame's own words
      if (PARTS.includes(o)) note(`${o} §${m[2]}`, checkSection(o, m[2]));
      else if (!o) note(`${name} §${m[2]}`, checkPart(text, m[2])); // the file's own section
      else outside.add(`${o} §${m[2]}`);
    }
    for (const m of p.matchAll(/\btasks? (\d+(?: and \d+)?)/g)) { before(m); for (const n of numbers(m[1])) note(`task ${n}`, checkTask(n)); }
    // a field of a genesis or of a rotation, of Terms, or else of a specification act
    for (const m of p.matchAll(/\b[Ff]ields? (\d+(?: and \d+)?)/g)) for (const n of numbers(m[1])) {
      const b = before(m);
      if (/(genesis|rotation)[^.;]{0,24}$/.test(b)) note(`Identity field ${n}`, inMir('Identity', new RegExp(`^\\| ${n} \\| `)));
      else if (/Terms'?,? $/.test(b)) note(`Terms field ${n}`, inMir('Agreements', new RegExp(`^\\| .* at field ${n} \\| `)));
      else note(`Development field ${n}`, inMir('Development', new RegExp(`^\\| ${n}, `)));
    }
    // a part of the Module itself, of the rail Module where it is named, or of both clock Modules in any other file
    for (const m of p.matchAll(/\bparts? (\d+)\b/g)) {
      const of = /on-chain rail Module, draft \d+, $/.test(before(m)) ? ['O'] : own ? [own] : ['B', 'T'];
      for (const k of of) note(`${{ O: 'on-chain rail', B: 'Bitcoin clock', T: 'timestamp clock' }[k]} part ${m[1]}`, checkPart(modules[k], m[1]));
    }
    for (const m of p.matchAll(/\b[Rr]ules? ([BTO]\d+(?:(?:,? and |, | to )[BTO]\d+)*)/g)) { before(m); for (const id of m[1].match(/[BTO]\d+/g)) note(`Module rule ${id}`, checkModuleRule(id)); }
    for (const m of p.matchAll(/\bS-[ABE]\d+\b/g)) { before(m); note(`stand-in ${m[0]}`, checkStandIn(m[0])); }
  }
}

function strings(v, out = []) {
  if (typeof v === 'string') out.push(v);
  else if (v && typeof v === 'object') for (const x of Object.values(v)) strings(x, out);
  return out;
}

for (const f of [btcPath, tsPath, ...more]) {
  if (!f.endsWith('.json')) { scan(basename(f), read(f), f === btcPath ? 'B' : f === tsPath ? 'T' : undefined); continue; }
  const v = JSON.parse(read(f));
  for (const c of v.cases) { where = `${basename(f)}: ${c.id}`; for (const id of [c.rule, ...(c.also || [])]) note(`Module rule ${id}`, checkModuleRule(id)); }
  scan(basename(f), strings(v).join('\n')); // a case's "cmip" list is bare rule numbers, the cMIP's, and clauses of Agreements
}

const all = [...seen.entries()].sort((a, b) => a[0].localeCompare(b[0], 'en', { numeric: true }));
const missing = all.filter(([, ok]) => ok !== true);
console.log(`${all.length} distinct citations, ${all.length - missing.length} found`);
console.log(all.map(([k]) => k).join('; '));
if (outside.size) console.log(`Named, and in none of the five texts, so not checked: ${[...outside].sort().join('; ')}`);
if (missing.length) { console.log('\nNot found:'); for (const [k, at] of missing) console.log(`  ${k}  (${at})`); process.exit(1); }
