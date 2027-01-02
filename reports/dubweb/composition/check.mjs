#!/usr/bin/env node
// SPDX-License-Identifier: MIT OR Apache-2.0
// The checker of "The composition cMIP, draft 1" (cmip-composition-draft-1.md) and of "The chapter-forking
// Module, draft 1" (module-chapter-forking-draft-1.md), both in reports/dubweb/composition/. It checks that
// the two texts and their vectors (vectors.json, beside it) agree, and nothing more. It is not a verifier of
// the core: it checks no signature, no sequence, no act's bytes and no format field; every act a case lists
// is taken as the app would hand it to the Module, already verified (act id, signer, canonical text), and an
// act a case does not list is not held. What it implements, as code, is what the two texts say in words:
// the line grammar (the parent line and the section line); the recipe of the names (Development, rule 21:
// the tagged hash, tag MOR/spec, of the deterministic CBOR of the map { 0 => 4, 9 => text }, hand-encoded
// here, RFC 8949 section 4.2.1); the byte-exact cut of the seven chapters; the credit table; the difference
// between a fork and its parent as a plain line diff; the errors; and the floor test over the grammar.
// The cMIP fills task 4 (Text format, Text's), asked through field 1 of a Text act's payload, and gives no
// answer of the frame's section 5. Built on the MIR as pinned (PINS.md: MOR main dcde58a7,
// docs/mir/next/MIR.md, sha256 f2360d96...), a draft, not a frozen core. Plain Node 18 or later, no
// dependency. DubWeb, 2 January 2027. Author: Nobody, allegedly.
//
// Run:  node reports/dubweb/composition/check.mjs [path to MIR.md]
// The pinned text is read from the path given on the command line, and never from this repository. With
// the path, the cases that need it run (the seven names and the root; the fork of Identity's chapter; the
// shape of a MIP over Money); without it they are skipped, and the checker says so. A file whose sha256
// is not the pinned one is refused for those cases. Exit code: 0 where no case mismatches; 1 otherwise.

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

export const PIN = { commit: 'dcde58a7', sha256Begins: 'f2360d96', lines: 1946 };

// ---------------------------------------------------------------------------------------------------------
// Hashes and the names recipe (the frame, section 3, Hashes in an act; Development, rule 21)

export const sha256 = (bytes) => createHash('sha256').update(bytes).digest();

// SHA-256(SHA-256(tag) || SHA-256(tag) || x), the tag as its UTF-8 bytes.
export function taggedHash(tag, x) {
  const t = sha256(Buffer.from(tag, 'utf8'));
  return sha256(Buffer.concat([t, t, x]));
}

// The head of a CBOR text string (major type 3) with its length in the shortest form (RFC 8949, 4.2.1).
function tstrHead(n) {
  if (n < 24) return Buffer.from([0x60 | n]);
  if (n < 0x100) return Buffer.from([0x78, n]);
  if (n < 0x10000) { const b = Buffer.alloc(3); b[0] = 0x79; b.writeUInt16BE(n, 1); return b; }
  if (n < 0x100000000) { const b = Buffer.alloc(5); b[0] = 0x7a; b.writeUInt32BE(n, 1); return b; }
  const b = Buffer.alloc(9); b[0] = 0x7b; b.writeBigUInt64BE(BigInt(n), 1); return b;
}

// The deterministic CBOR of { 0 => kind, 9 => text }: a two-entry map (0xa2), key 0 then key 9 (their
// encodings in bytewise order), the kind a small unsigned integer in one byte, the text a text string.
export function specMap(kind, textBytes) {
  if (!(Number.isInteger(kind) && kind >= 0 && kind < 24)) throw new Error('kind must be a small unsigned integer');
  return Buffer.concat([Buffer.from([0xa2, 0x00, kind, 0x09]), tstrHead(textBytes.length), textBytes]);
}

// The name of a text under rule 21: the tagged hash, tag MOR/spec, of the map above with 4 at field 0.
export const nameOf = (textBytes, kind = 4) => taggedHash('MOR/spec', specMap(kind, textBytes));

// ---------------------------------------------------------------------------------------------------------
// The human forms (the frame, Appendix A): bech32m (BIP-350), a label, '1', the data, a six-character checksum.

const CHARSET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
const GEN = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
const BECH32M = 0x2bc830a3;

function polymod(values) {
  let chk = 1;
  for (const v of values) {
    const top = chk >>> 25;
    chk = ((chk & 0x1ffffff) << 5) ^ v;
    for (let i = 0; i < 5; i++) if ((top >>> i) & 1) chk ^= GEN[i];
  }
  return chk >>> 0;
}
function hrpExpand(hrp) {
  const out = [];
  for (const c of hrp) out.push(c.charCodeAt(0) >>> 5);
  out.push(0);
  for (const c of hrp) out.push(c.charCodeAt(0) & 31);
  return out;
}
function convertBits(data, from, to, pad) {
  let acc = 0, bits = 0; const out = []; const maxv = (1 << to) - 1;
  for (const v of data) {
    if (v < 0 || v >> from) return null;
    acc = (acc << from) | v; bits += from;
    while (bits >= to) { bits -= to; out.push((acc >> bits) & maxv); }
  }
  if (pad) { if (bits) out.push((acc << (to - bits)) & maxv); }
  else if (bits >= from || ((acc << (to - bits)) & maxv)) return null;
  return out;
}
export function humanForm(label, bytes) {
  const data = convertBits(Array.from(bytes), 8, 5, true);
  const values = hrpExpand(label).concat(data, [0, 0, 0, 0, 0, 0]);
  const mod = (polymod(values) ^ BECH32M) >>> 0;
  const checksum = [];
  for (let p = 0; p < 6; p++) checksum.push((mod >>> (5 * (5 - p))) & 31);
  return label + '1' + data.concat(checksum).map((d) => CHARSET[d]).join('');
}
// Reads a human form as Appendix A says a reader must: lowercase or all capitals, never mixed; the checksum;
// the label; 32 bytes of data for the three labels this format reads. Returns { label, bytes } or { error }.
export function readHumanForm(str) {
  if (typeof str !== 'string' || str.length < 8) return { error: 'too short for a human form' };
  const lower = str.toLowerCase(), upper = str.toUpperCase();
  if (str !== lower && str !== upper) return { error: 'mixed case' };
  const pos = lower.lastIndexOf('1');
  if (pos < 1 || pos + 7 > lower.length) return { error: 'no label or no checksum' };
  const label = lower.slice(0, pos);
  const data = [];
  for (const c of lower.slice(pos + 1)) {
    const d = CHARSET.indexOf(c);
    if (d === -1) return { error: `the character "${c}" is outside the alphabet` };
    data.push(d);
  }
  if (polymod(hrpExpand(label).concat(data)) !== BECH32M) return { error: 'the checksum fails' };
  const bytes = convertBits(data.slice(0, -6), 5, 8, false);
  if (!bytes) return { error: 'the data is not whole bytes' };
  if (['mid', 'mact', 'mspec', 'mwork'].includes(label) && bytes.length !== 32) return { error: `the data of an ${label} is ${bytes.length} bytes, not 32` };
  return { label, bytes: Buffer.from(bytes) };
}

// ---------------------------------------------------------------------------------------------------------
// Canonical text (Text, rules 7 to 12), checked over a string as its code points stand. Returns null where
// the string passes, else the lowest-numbered rule it breaks, as rule 13 asks. Rule 12 is read with the
// tables Node ships, not the pinned 17.0.0 ones: stand-in S-C4.

const SPACES = new Set([0x20, 0xa0, 0x1680, 0x202f, 0x205f, 0x3000]);
for (let c = 0x2000; c <= 0x200a; c++) SPACES.add(c);
export function canonicalBreak(text) {
  const cps = Array.from(text, (ch) => ch.codePointAt(0));
  if (cps.includes(0xfeff)) return 'rule 7: U+FEFF';
  for (const c of cps) if (c === 0x0d || c === 0x2028 || c === 0x2029) return `rule 8: U+${c.toString(16).toUpperCase().padStart(4, '0')}`;
  for (const c of cps) if ((c < 0x20 && c !== 0x0a) || (c >= 0x7f && c <= 0x9f)) return `rule 9: U+${c.toString(16).toUpperCase().padStart(4, '0')}`;
  for (let i = 0; i < cps.length; i++) {
    if (SPACES.has(cps[i]) && (i + 1 === cps.length || cps[i + 1] === 0x0a)) return 'rule 10: a space before a line break or at the end';
  }
  if (cps.length && cps[cps.length - 1] === 0x0a) return 'rule 10: the string ends with a line break';
  for (const c of cps) if ((c >= 0xfdd0 && c <= 0xfdef) || (c & 0xfffe) === 0xfffe) return `rule 11: U+${c.toString(16).toUpperCase()}`;
  if (text.normalize('NFC') !== text) return 'rule 12: not in Normalization Form C (under the tables Node ships, S-C4)';
  return null;
}

// ---------------------------------------------------------------------------------------------------------
// The pinned text, the root and the seven names (Development, rule 21; the frame, section 8).

export const CHAPTERS = [
  { chapter: 'the frame', heading: null, constant: 'no constant written (Development, section 6)' },
  { chapter: 'Identity', heading: '# Identity', constant: 'IDENTITY' },
  { chapter: 'Text', heading: '# Text', constant: 'no constant written (Development, section 6)' },
  { chapter: 'Envelopes', heading: '# Envelopes', constant: 'no constant written (Development, section 6)' },
  { chapter: 'Money', heading: '# Money', constant: 'MONEY' },
  { chapter: 'Agreements', heading: '# Agreements', constant: 'AGREEMENTS' },
  { chapter: 'Development', heading: '# Development', constant: 'no constant written (Development, section 6)' },
];

// A byte position is at a character boundary where it is the end, or the byte there is not a continuation
// byte of UTF-8 (10xxxxxx).
const atBoundary = (buf, p) => p === buf.length || (buf[p] & 0xc0) !== 0x80;

export function cutBytes(buf, start, end) {
  if (end > buf.length) return { error: `a cut past the end: end ${end}, the text has ${buf.length} bytes` };
  if (start > end) return { error: `a cut whose start ${start} is after its end ${end}` };
  if (!atBoundary(buf, start) || !atBoundary(buf, end)) return { error: `a cut not at a character boundary: bytes ${start}..${end}` };
  return { bytes: buf.subarray(start, end) };
}

// The text of the document is the file's content as UTF-8 with one final line break removed, if present;
// it must be canonical text. Each part begins at the first byte of its heading line, the one line of the
// document so written; each chapter but the last ends before the line break that ends its last line, the
// two line breaks before the next heading being in no chapter; the last ends at the last byte.
export function readPinned(path) {
  const file = readFileSync(path);
  const sha = sha256(file).toString('hex');
  const out = { sha256: sha, pinned: sha.startsWith(PIN.sha256Begins), fileBytes: file.length };
  if (!out.pinned) return { ...out, error: `not the pinned text: sha256 ${sha.slice(0, 8)}..., expected ${PIN.sha256Begins}...` };
  let doc = file;
  if (doc.length && doc[doc.length - 1] === 0x0a) doc = doc.subarray(0, doc.length - 1);
  let text;
  try { text = new TextDecoder('utf-8', { fatal: true }).decode(doc); } catch { return { ...out, error: 'the file is not UTF-8' }; }
  const broken = canonicalBreak(text);
  if (broken) return { ...out, error: `the document's text is not canonical (${broken})` };
  // Line starts, in bytes.
  const starts = [0];
  for (let i = 0; i < doc.length; i++) if (doc[i] === 0x0a) starts.push(i + 1);
  const found = new Map();
  for (const s of starts) {
    let e = doc.indexOf(0x0a, s); if (e === -1) e = doc.length;
    const line = doc.subarray(s, e).toString('utf8');
    for (const ch of CHAPTERS) if (ch.heading && line === ch.heading) found.set(ch.heading, (found.get(ch.heading) || []).concat(s));
  }
  for (const ch of CHAPTERS) {
    if (!ch.heading) continue;
    const at = found.get(ch.heading) || [];
    if (at.length !== 1) return { ...out, error: `the heading line "${ch.heading}" stands on ${at.length} lines, not one` };
  }
  const chapters = [];
  for (let i = 0; i < CHAPTERS.length; i++) {
    const start = i === 0 ? 0 : found.get(CHAPTERS[i].heading)[0];
    let end;
    if (i + 1 < CHAPTERS.length) {
      const next = found.get(CHAPTERS[i + 1].heading)[0];
      if (next < 2 || doc[next - 1] !== 0x0a || doc[next - 2] !== 0x0a) return { ...out, error: `the two line breaks before "${CHAPTERS[i + 1].heading}" are not there` };
      end = next - 2;
    } else end = doc.length;
    if (end < start) return { ...out, error: `the chapters are out of order at "${CHAPTERS[i].heading}"` };
    const cut = cutBytes(doc, start, end);
    if (cut.error) return { ...out, error: cut.error };
    const chapterText = cut.bytes.toString('utf8');
    const cb = canonicalBreak(chapterText);
    if (cb) return { ...out, error: `the chapter ${CHAPTERS[i].chapter} is not canonical text on its own (${cb})` };
    const name = nameOf(cut.bytes);
    chapters.push({ ...CHAPTERS[i], start, end, bytes: end - start, lines: chapterText.split('\n').length, text: chapterText, name: humanForm('mspec', name), nameHex: name.toString('hex') });
  }
  const root = nameOf(doc);
  const rejoined = Buffer.concat(chapters.flatMap((c, i) => (i ? [Buffer.from('\n\n'), doc.subarray(c.start, c.end)] : [doc.subarray(c.start, c.end)])));
  return { ...out, text, textBytes: doc.length, lines: text.split('\n').length, chapters, root: humanForm('mspec', root), rootHex: root.toString('hex'), roundTrip: rejoined.equals(doc) };
}

// ---------------------------------------------------------------------------------------------------------
// The format's line grammar (the cMIP, rules 1 to 5). Markers: the pilcrow U+00B6 opens a parent line, the
// section sign U+00A7 a section line; each followed by one space. A name is a human form with the label
// mspec or mact. A cut is a space, '[', ASCII digits, '..', ASCII digits, ']'. A title follows ' : '.

export const PILCROW = '\u00b6', SECTION_SIGN = '\u00a7';
const NAME = '([a-zA-Z0-9]+)';
const CUT = '(?: \\[([0-9]+)\\.\\.([0-9]+)\\])?';
const PARENT_RE = new RegExp(`^${PILCROW} forks ${NAME}${CUT}$`);
const SECTION_RE = new RegExp(`^${SECTION_SIGN} ${NAME}${CUT}(?: : (.+))?$`);

function readName(str) {
  const r = readHumanForm(str);
  if (r.error) return { error: `the name "${str}" is refused: ${r.error}` };
  if (r.label !== 'mspec' && r.label !== 'mact') return { label: r.label, text: str, foreign: true };
  return { label: r.label, text: str.toLowerCase() };
}
function readCut(s, e) {
  if (s === undefined) return null;
  return { start: Number(s), end: Number(e) };
}

// Parses a canonical text under the grammar. Returns { lines, parent, sections, errors }: parent is null or
// { line, name, cut }; sections are { line, name, cut, title }; errors are grammar errors, each of which
// makes the text display as plain text (the cMIP, rule 5).
export function parseText(text) {
  const lines = text.split('\n');
  const errors = [];
  let parent = null;
  const sections = [];
  lines.forEach((line, i) => {
    const n = i + 1;
    if (line.startsWith(PILCROW + ' ') || line === PILCROW) {
      const m = PARENT_RE.exec(line);
      if (!m) { errors.push(`line ${n}: opens with the pilcrow and is not a parent line`); return; }
      const name = readName(m[1]);
      if (name.error) { errors.push(`line ${n}: ${name.error}`); return; }
      if (n !== 1) { errors.push(`line ${n}: a parent line not first`); return; }
      parent = { line: n, name, cut: readCut(m[2], m[3]) };
    } else if (line.startsWith(SECTION_SIGN + ' ') || line === SECTION_SIGN) {
      const m = SECTION_RE.exec(line);
      if (!m) { errors.push(`line ${n}: opens with the section sign and is not a section line`); return; }
      const name = readName(m[1]);
      if (name.error) { errors.push(`line ${n}: ${name.error}`); return; }
      sections.push({ line: n, name, cut: readCut(m[2], m[3]), title: m[4] === undefined ? null : m[4] });
    }
  });
  for (const x of [parent, ...sections]) {
    if (x && x.cut && x.cut.start > x.cut.end) errors.push(`line ${x.line}: a cut whose start ${x.cut.start} is after its end ${x.cut.end}`);
  }
  return { lines, parent, sections, errors };
}

// What the format displays: the text's own lines, each marker line less its first two characters, the
// marker and its space; every other character as it stands (the cMIP, rule 6). Returns the displayed lines
// and the characters hidden, for the floor test.
export function display(text) {
  const p = parseText(text);
  if (p.errors.length) return { plain: true, lines: p.lines, hidden: [] };
  const markerLines = new Set([...(p.parent ? [p.parent.line] : []), ...p.sections.map((s) => s.line)]);
  const hidden = [];
  const lines = p.lines.map((line, i) => {
    if (!markerLines.has(i + 1)) return line;
    hidden.push(line[0], line[1]);
    return line.slice(2);
  });
  return { plain: false, lines, hidden };
}

// The words of a text: its lines less a first line that is a parent line (the Module, section 2).
function wordsOf(text) {
  const p = parseText(text);
  return p.errors.length === 0 && p.parent ? p.lines.slice(1) : p.lines;
}

// A cut by code points over a text (the cMIP, rule 3): start inclusive, end exclusive, counted from 0.
export function cutCodePoints(text, cut) {
  const cps = Array.from(text);
  if (cut.end > cps.length) return { error: `a cut past the end: end ${cut.end}, the text has ${cps.length} characters` };
  if (cut.start > cut.end) return { error: `a cut whose start ${cut.start} is after its end ${cut.end}` };
  const part = cps.slice(cut.start, cut.end).join('');
  return { text: part, characters: cut.end - cut.start, bytes: Buffer.byteLength(part, 'utf8') };
}

// ---------------------------------------------------------------------------------------------------------
// The difference between a fork and its parent: a plain line diff by longest common subsequence over
// canonical lines; in each run of lines removed then added, the shorter count is "changed" and the rest
// added or removed (the Module, section 4).
export function lineDiff(a, b) {
  const n = a.length, m = b.length;
  const L = new Uint32Array((n + 1) * (m + 1));
  const at = (i, j) => i * (m + 1) + j;
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) {
    L[at(i, j)] = a[i] === b[j] ? L[at(i + 1, j + 1)] + 1 : Math.max(L[at(i + 1, j)], L[at(i, j + 1)]);
  }
  let i = 0, j = 0, removed = 0, added = 0, changed = 0, r = 0, ad = 0;
  const flush = () => { const c = Math.min(r, ad); changed += c; removed += r - c; added += ad - c; r = 0; ad = 0; };
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) { flush(); i++; j++; }
    else if (j < m && (i === n || L[at(i, j + 1)] >= L[at(i + 1, j)])) { ad++; j++; }
    else { r++; i++; }
  }
  flush();
  return { added, removed, changed };
}

// ---------------------------------------------------------------------------------------------------------
// The credit table (the Module, section 3). `act` is { id, signer, text }; `held` maps an act id (its mact
// form) to { signer, text, layer? }; `chapters` maps a chapter's mspec name to { chapter, text }, or is
// null where the pinned text was not given. `visiting` holds the act ids being followed, for cycles.

const NO_CREATOR = 'the MIR: no creator';

function kindOfText(text) {
  const p = parseText(text);
  if (p.errors.length) return 'ill-formed under the format';
  if (p.sections.length) return 'a composition';
  if (p.parent) return 'a fork';
  return 'a section';
}

// Resolves a name to what it names, with the cut applied where given. Returns a row-like object.
function resolveName(name, cut, ctx, self, visiting, depth) {
  if (name.foreign) return { kind: 'an error', error: `a name that is neither a chapter's nor a Text act's: the label ${name.label}` };
  if (name.label === 'mspec') {
    const ch = ctx.chapters ? ctx.chapters.get(name.text) : null;
    if (!ch) {
      if (!ctx.chapters) return { kind: 'not held', note: 'no pinned text was given to the checker' };
      return { kind: 'an error', error: "a name that is neither a chapter's nor a Text act's: an mspec that is none of the seven" };
    }
    const base = { kind: 'a chapter', chapter: ch.chapter, signer: NO_CREATOR, text: ch.text };
    return applyCut(base, cut);
  }
  // mact
  if (name.text === self) return { kind: 'an error', error: 'a composition naming itself' };
  if (visiting.has(name.text)) return { kind: 'an error', error: `a cycle: ${name.text} is already being followed` };
  const held = ctx.held.get(name.text);
  if (!held) return { kind: 'not held' };
  if (held.layer && held.layer !== 'Text') return { kind: 'an error', error: `a name that is neither a chapter's nor a Text act's: the act held is of ${held.layer}` };
  const k = kindOfText(held.text);
  if (k === 'ill-formed under the format') {
    // The named act's text is read as words: whatever its own format, this format follows nothing in it.
    return applyCut({ kind: 'a section', signer: held.signer, text: held.text, note: 'its lines are read as words: they do not parse under this format' }, cut);
  }
  if (k === 'a section') return applyCut({ kind: 'a section', signer: held.signer, text: held.text }, cut);
  if (k === 'a fork') {
    const p = parseText(held.text);
    const row = applyCut({ kind: 'a fork', signer: held.signer, text: held.text }, cut);
    row.parent = parentOf(p.parent, held.text, ctx, name.text, new Set([...visiting, name.text]), depth + 1);
    return row;
  }
  // a composition
  if (cut) return applyCut({ kind: 'a composition, cut', signer: held.signer, text: held.text, note: 'a cut shows characters and follows nothing' }, cut);
  const inner = creditTable({ id: name.text, signer: held.signer, text: held.text }, ctx, new Set([...visiting, name.text]), depth + 1);
  return { kind: 'a composition followed', signer: held.signer, ...(inner.parent ? { parent: inner.parent } : {}), rows: inner.rows, errors: inner.errors };
}

function applyCut(row, cut) {
  if (!cut) return row;
  const c = cutCodePoints(row.text, cut);
  if (c.error) return { kind: 'an error', error: c.error, signer: row.signer };
  return { ...row, cut: { start: cut.start, end: cut.end, characters: c.characters, bytes: c.bytes }, text: c.text, cutText: true };
}

// The parent of a fork: what the parent line names, the cut applied, and the difference between the fork's
// words and the parent's cut text, or its words where no cut is given.
function parentOf(parent, forkText, ctx, self, visiting, depth) {
  const target = resolveName(parent.name, parent.cut, ctx, self, visiting, depth);
  const out = { name: parent.name.text, kind: target.kind };
  if (target.error) { out.error = target.error; out.difference = 'not computed'; return out; }
  if (target.kind === 'not held') { out.difference = 'not computed'; if (target.note) out.note = target.note; return out; }
  if (target.chapter) out.chapter = target.chapter;
  out.signer = target.signer;
  if (target.cut) out.cut = target.cut;
  if (target.parent) out.parent = target.parent;
  const parentLines = target.cutText ? target.text.split('\n') : (target.kind === 'a chapter' ? target.text.split('\n') : wordsOf(target.text));
  out.difference = lineDiff(parentLines, wordsOf(forkText));
  return out;
}

function stripText(row) {
  const { text, cutText, ...rest } = row;
  return rest;
}

export function creditTable(act, ctx, visiting = new Set([act.id]), depth = 0) {
  const p = parseText(act.text);
  const table = { act: act.id, signer: act.signer, displayed: 'under the format', errors: [], parent: null, rows: [] };
  if (p.errors.length) {
    table.displayed = 'as plain text';
    table.errors = p.errors;
    return table;
  }
  if (p.parent) table.parent = parentOf(p.parent, act.text, ctx, act.id, visiting, depth);
  const sectionAt = new Map(p.sections.map((s) => [s.line, s]));
  let run = null;
  const first = p.parent ? 2 : 1;
  for (let n = first; n <= p.lines.length; n++) {
    const s = sectionAt.get(n);
    if (!s) {
      if (!run) run = { line: n, kind: 'own words', signer: act.signer, lines: 0, blank: 0 };
      run.lines++;
      if (p.lines[n - 1] === '') run.blank++;
      continue;
    }
    if (run) { if (run.lines > run.blank) table.rows.push({ line: run.line, kind: run.kind, signer: run.signer, lines: run.lines }); run = null; }
    const target = resolveName(s.name, s.cut, ctx, act.id, visiting, depth);
    const row = { line: n, kind: target.kind, name: s.name.text };
    if (s.title !== null) row.title = s.title;
    for (const k of ['chapter', 'signer', 'cut', 'parent', 'rows', 'errors', 'error', 'note']) if (target[k] !== undefined) row[k] = target[k];
    if (target.kind === 'an error') table.errors.push(`line ${n}: ${target.error}`);
    if (target.kind === 'a composition followed') for (const e of target.errors) table.errors.push(`in ${s.name.text}, ${e}`);
    if (target.parent && target.parent.error) table.errors.push(`line ${n}: in the parent of ${s.name.text}, ${target.parent.error}`);
    table.rows.push(stripText(row));
  }
  if (run && run.lines > run.blank) table.rows.push({ line: run.line, kind: run.kind, signer: run.signer, lines: run.lines });
  if (table.parent && table.parent.error) table.errors.push(`line 1: ${table.parent.error}`);
  return table;
}

// ---------------------------------------------------------------------------------------------------------
// The floor (Text, section 5): what the format hides is only the markers. Over every text given, the
// characters the display hides are gathered, and each is checked: never a letter, a digit or a mark
// (categories L, N, M), never a currency or mathematical sign, never a question or exclamation mark, never
// a space between two letters; and every hidden character is the pilcrow, the section sign or the space
// after one of them.
const FLOOR_NEVER = /[\p{L}\p{N}\p{M}\p{Sc}\p{Sm}?!]/u;
export function floorTest(texts) {
  const hiddenSet = new Set();
  let markerLines = 0, lines = 0;
  const faults = [];
  for (const text of texts) {
    const d = display(text);
    lines += d.lines.length;
    if (d.plain) continue;
    markerLines += d.hidden.length / 2;
    for (let i = 0; i < d.hidden.length; i += 2) {
      const marker = d.hidden[i], space = d.hidden[i + 1];
      hiddenSet.add(marker); hiddenSet.add(space);
      if (marker !== PILCROW && marker !== SECTION_SIGN) faults.push(`hidden "${marker}" is not a marker`);
      if (space !== ' ') faults.push(`hidden "${space}" is not the space after a marker`);
      if (FLOOR_NEVER.test(marker) || FLOOR_NEVER.test(space)) faults.push(`hidden "${marker}${space}" is a character the floor never hides`);
    }
    // The space hidden is never between two letters: it follows a marker, which is no letter.
    // The digits, brackets and dots of a cut, the names and the titles stay: checked by comparing the display.
    const p = parseText(text);
    for (const x of [p.parent, ...p.sections]) {
      if (!x) continue;
      const shown = d.lines[x.line - 1];
      if (x.cut && !shown.includes(`[${x.cut.start}..${x.cut.end}]`)) faults.push(`line ${x.line}: the cut is not displayed whole`);
      if (!shown.includes(x.name.text) && !shown.toLowerCase().includes(x.name.text)) faults.push(`line ${x.line}: the name is not displayed`);
      if (x.title && !shown.endsWith(x.title)) faults.push(`line ${x.line}: the title is not displayed`);
    }
  }
  return { texts: texts.length, lines, markerLines, hidden: [...hiddenSet].map((c) => `U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`).sort(), faults };
}

// ---------------------------------------------------------------------------------------------------------
// The cases.

function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== typeof b || a === null || b === null || typeof a !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a).sort(), kb = Object.keys(b).sort();
  if (ka.length !== kb.length || ka.some((k, i) => k !== kb[i])) return false;
  return ka.every((k) => deepEqual(a[k], b[k]));
}

// Builds a constructed act: a chapter's text with lines replaced, a parent line before it (the vectors,
// "constructed"). The pinned text is never in the vectors; the edits are the forker's own lines.
function constructText(spec, pinned) {
  const ch = pinned.chapters.find((c) => c.chapter === spec.chapter);
  if (!ch) throw new Error(`no chapter ${spec.chapter}`);
  const lines = ch.text.split('\n');
  for (const e of spec.edits) {
    const idx = lines.findIndex((l) => l.startsWith(e.replaceLineStartingWith));
    if (idx === -1) throw new Error(`no line of ${spec.chapter} starts with "${e.replaceLineStartingWith}"`);
    if (lines.filter((l) => l.startsWith(e.replaceLineStartingWith)).length !== 1) throw new Error(`several lines of ${spec.chapter} start with "${e.replaceLineStartingWith}"`);
    lines[idx] = e.with;
  }
  let text = lines.join('\n');
  if (spec.parentLine) text = `${PILCROW} forks ${spec.parentLine.replace('<chapter>', ch.name)}\n` + text;
  return text;
}

function resolvePlaceholders(str, pinned) {
  if (!pinned) return str;
  return str.replace(/<name of (the frame|Identity|Text|Envelopes|Money|Agreements|Development)>/g, (_, c) => pinned.chapters.find((x) => x.chapter === c).name);
}

function main() {
  const here = dirname(fileURLToPath(import.meta.url));
  const vectors = JSON.parse(readFileSync(resolve(here, 'vectors.json'), 'utf8'));
  const pinnedPath = process.argv[2];
  let pinned = null;
  console.log(`The composition cMIP, draft 1, and the chapter-forking Module, draft 1: the checker. Not a verifier of the core.`);
  if (pinnedPath) {
    const r = readPinned(pinnedPath);
    console.log(`pinned text: ${pinnedPath}, sha256 ${r.sha256}, ${r.fileBytes} bytes in the file`);
    if (r.error) console.log(`  refused: ${r.error}; the cases that need it are skipped`);
    else { pinned = r; console.log(`  the text: ${r.textBytes} bytes, ${r.lines} lines; seven chapters cut, round trip ${r.roundTrip ? 'equal' : 'NOT EQUAL'}`); }
  } else console.log('no path to the pinned text given: the cases that need it are skipped');

  // The test identities and acts: made-up, each derived as the vectors state (a self-consistency check).
  const ids = new Map();
  let derived = 0;
  for (const [key, entry] of Object.entries(vectors.identities)) {
    const want = humanForm('mid', sha256(Buffer.from(`${vectors.derivation} ${entry.derivedFrom}`, 'utf8')));
    if (want !== entry.mid) { console.log(`identity ${key}: the mid is not derived as stated`); process.exitCode = 1; }
    derived++; ids.set(key, entry.mid);
  }
  const acts = new Map(); // key -> { id, signer, text, layer }
  for (const [key, entry] of Object.entries(vectors.acts)) {
    const want = humanForm('mact', sha256(Buffer.from(`${vectors.derivation} ${entry.derivedFrom}`, 'utf8')));
    if (want !== entry.mact) { console.log(`act ${key}: the mact is not derived as stated`); process.exitCode = 1; }
    derived++;
    acts.set(key, { key, id: entry.mact, signer: ids.get(entry.signer), layer: entry.layer || 'Text', spec: entry });
  }
  console.log(`${derived} test identities and acts, each derived from its label as the vectors state`);

  // Texts: '<act key>' placeholders become mact strings; '<name of X>' a chapter's name where the pinned text is given.
  const textOf = (entry) => {
    if (entry.constructed) return pinned ? constructText(entry.constructed, pinned) : null;
    let t = entry.text;
    t = t.replace(/<act ([a-z0-9-]+)>/g, (_, k) => { const a = acts.get(k); if (!a) throw new Error(`no act ${k}`); return a.id; });
    t = t.replace(/<identity ([a-z0-9-]+)>/g, (_, k) => { const m = ids.get(k); if (!m) throw new Error(`no identity ${k}`); return m; });
    return resolvePlaceholders(t, pinned);
  };

  let match = 0, mismatch = 0, skipped = 0;
  const say = (c, status, detail) => console.log(`${c.id} ${status}: ${c.about}${detail ? `\n    ${detail}` : ''}`);
  for (const c of vectors.cases) {
    if (c.needsPinnedText && !pinned) { skipped++; say(c, 'skipped', 'needs the pinned text, no path given (or the file refused)'); continue; }
    let got;
    try {
      if (c.kind === 'names') {
        got = { root: pinned.root, roundTrip: pinned.roundTrip, lines: pinned.lines, bytes: pinned.textBytes, chapters: pinned.chapters.map((ch) => ({ chapter: ch.chapter, name: ch.name, start: ch.start, end: ch.end, lines: ch.lines })) };
      } else if (c.kind === 'credit') {
        const held = new Map();
        const chapters = pinned ? new Map(pinned.chapters.map((ch) => [ch.name, ch])) : null;
        for (const k of c.held || []) { const a = acts.get(k); const t = textOf(a.spec); held.set(a.id, { signer: a.signer, text: t, layer: a.layer }); }
        const root = acts.get(c.act);
        const rootText = textOf(root.spec);
        const table = creditTable({ id: root.id, signer: root.signer, text: rootText }, { held, chapters });
        got = table;
      } else if (c.kind === 'cut') {
        const text = textOf({ text: c.text });
        const cp = cutCodePoints(text, c.cut);
        const bytes = Buffer.from(text, 'utf8');
        const bc = cutBytes(bytes, c.cut.start, c.cut.end);
        got = { characters: Array.from(text).length, bytes: bytes.length, codePointCut: cp.error ? { error: cp.error } : { text: cp.text, characters: cp.characters, bytes: cp.bytes }, byteCut: bc.error ? { error: bc.error } : { text: bc.bytes.toString('utf8') } };
        if (c.byteCuts) got.byteCuts = c.byteCuts.map((b) => { const r = cutBytes(bytes, b.start, b.end); return r.error ? { error: r.error } : { text: r.bytes.toString('utf8') }; });
      } else if (c.kind === 'floor') {
        const texts = [];
        for (const k of c.texts) { const a = acts.get(k); const t = textOf(a.spec); if (t !== null) texts.push(t); }
        for (const t of c.extraTexts || []) texts.push(textOf({ text: t }));
        got = floorTest(texts);
      } else throw new Error(`unknown case kind ${c.kind}`);
    } catch (e) { mismatch++; say(c, 'MISMATCH', `the checker failed: ${e.message}`); continue; }
    const expected = resolveExpected(c.expected, acts, ids, pinned, true);
    if (deepEqual(got, expected)) { match++; say(c, 'match', summarize(c.kind, got)); }
    else { mismatch++; say(c, 'MISMATCH', `got:\n${JSON.stringify(got, null, 1)}\n    expected:\n${JSON.stringify(expected, null, 1)}`); }
  }
  // Coverage: which rules of the two texts the cases name, and which have no case, with the reason the vectors give.
  const perRule = new Map(Object.keys(vectors.rules).map((r) => [r, 0]));
  for (const c of vectors.cases) for (const r of c.rules || []) perRule.set(r, (perRule.get(r) || 0) + 1);
  const covered = [...perRule].filter(([, n]) => n > 0).map(([r, n]) => `${r} ${n}`).join(', ');
  const uncovered = [...perRule].filter(([, n]) => n === 0).map(([r]) => `${r} (${vectors.rules[r].cases || 'no reason given'})`);
  console.log(`\ncases per rule: ${covered}`);
  console.log(`rules with no case: ${uncovered.length ? uncovered.join('; ') : 'none'}`);
  console.log(`\n${vectors.cases.length} cases: ${match} match, ${mismatch} mismatch, ${skipped} skipped${skipped ? ' (the pinned text was not given)' : ''}`);
  if (mismatch) process.exitCode = 1;
}

// In the expected values, '<act key>' and '<identity key>' stand for the derived strings, and '<name of X>'
// for a chapter's name; the vectors never hold the pinned text, and hold the names only in the names case.
function resolveExpected(value, acts, ids, pinned, deep) {
  if (!deep) return value;
  if (typeof value === 'string') {
    let v = value.replace(/<act ([a-z0-9-]+)>/g, (_, k) => acts.get(k).id).replace(/<identity ([a-z0-9-]+)>/g, (_, k) => ids.get(k));
    return resolvePlaceholders(v, pinned);
  }
  if (Array.isArray(value)) return value.map((x) => resolveExpected(x, acts, ids, pinned, true));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolveExpected(v, acts, ids, pinned, true)]));
  return value;
}

function summarize(kind, got) {
  if (kind === 'names') return `root ${got.root.slice(0, 14)}...; ${got.chapters.map((c) => `${c.chapter} ${c.name.slice(0, 14)}... (bytes ${c.start}..${c.end}, ${c.lines} lines)`).join('; ')}; round trip ${got.roundTrip ? 'equal' : 'not equal'}`;
  if (kind === 'credit') {
    const rows = (rs, d = 0) => rs.map((r) => `${'  '.repeat(d)}line ${r.line}: ${r.kind}${r.signer ? `, ${r.signer === NO_CREATOR ? r.signer : r.signer.slice(0, 12) + '...'}` : ''}${r.lines ? `, ${r.lines} lines` : ''}${r.cut ? `, cut ${r.cut.start}..${r.cut.end}` : ''}${r.parent ? `, forks ${r.parent.name.slice(0, 12)}... (${r.parent.kind}${r.parent.difference && r.parent.difference !== 'not computed' ? `; +${r.parent.difference.added} -${r.parent.difference.removed} ~${r.parent.difference.changed}` : r.parent.difference ? `; ${r.parent.difference}` : ''})` : ''}${r.error ? `: ${r.error}` : ''}${r.rows ? '\n' + rows(r.rows, d + 1) : ''}`).join('\n    ');
    let s = `displayed ${got.displayed}`;
    if (got.parent) s += `; forks ${got.parent.name.slice(0, 12)}... (${got.parent.kind}${got.parent.difference && got.parent.difference !== 'not computed' ? `; +${got.parent.difference.added} -${got.parent.difference.removed} ~${got.parent.difference.changed}` : `; ${got.parent.difference}`})`;
    if (got.errors.length) s += `; errors: ${got.errors.join(' | ')}`;
    if (got.rows.length) s += `\n    ${rows(got.rows)}`;
    return s;
  }
  if (kind === 'cut') return `${got.characters} characters, ${got.bytes} bytes; by code points: ${got.codePointCut.error || JSON.stringify(got.codePointCut.text)}; the same numbers as bytes: ${got.byteCut.error || JSON.stringify(got.byteCut.text)}`;
  if (kind === 'floor') return `${got.texts} texts, ${got.lines} lines, ${got.markerLines} marker lines; hidden: ${got.hidden.join(' ')}; faults: ${got.faults.length ? got.faults.join('; ') : 'none'}`;
  return '';
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
