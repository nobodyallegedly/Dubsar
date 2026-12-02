// The colour script of §2.5 (reports/dubweb/standard/layers-and-items.md; draft 4, commit 2c55288, §8.8).
// Run from the repository's root:  node reports/dubweb/standard/build/src/colours.ts
// With --compare FILE: compares, number for number at two decimals, with the output of read-2-colours.py saved in FILE.
// §8.8: "two scripts agree where no number differs by more than 0.01"; the script exits with 1 only where one does.
//
// Its three constraints (the numbers are DubWeb's lean, §2.5):
//  1. the initial or symbol on its fill: contrast 4.5 to 1 or more (WCAG's relative-luminance formula);
//  2. any two of the eight fills: a CIEDE2000 difference of 15 or more;
//  3. the same pairs under protanopia, deuteranopia and tritanopia (Machado, Oliveira and Fernandes, 2009,
//     severity 1.0): 10 or more.
// The conventions §2.5 fixes: a hex value is sRGB; it goes to CIELAB by the standard sRGB matrix and the D65 white;
// CIEDE2000's three weights are 1; a simulation's matrix is applied to linear RGB, the result clipped to 0 to 1,
// and the difference between two simulated fills is the same CIEDE2000.
// Where a default fails a constraint, the script reports it and exits with 1; it never picks another colour.
// Written apart from read-2-colours.py: the sRGB matrix is computed here from the sRGB primaries and the D65 white
// point (IEC 61966-2-1), not typed in; the Machado matrices are the published table's.

import { readFileSync } from "node:fs";
import tokens from "../tokens.json" with { type: "json" };

type V3 = [number, number, number];
type M3 = [V3, V3, V3];

const mul = (m: M3, v: V3): V3 => [0, 1, 2].map((i) => m[i][0] * v[0] + m[i][1] * v[1] + m[i][2] * v[2]) as V3;
function inverse(m: M3): M3 {
  const [[a, b, c], [d, e, f], [g, h, i]] = m;
  const A = e * i - f * h, B = -(d * i - f * g), C = d * h - e * g;
  const det = a * A + b * B + c * C;
  return [
    [A / det, -(b * i - c * h) / det, (b * f - c * e) / det],
    [B / det, (a * i - c * g) / det, -(a * f - c * d) / det],
    [C / det, -(a * h - b * g) / det, (a * e - b * d) / det],
  ];
}

// sRGB primaries and the D65 white, chromaticities (IEC 61966-2-1).
const xyToXYZ = (x: number, y: number): V3 => [x / y, 1, (1 - x - y) / y];
const primaries: V3[] = [xyToXYZ(0.64, 0.33), xyToXYZ(0.3, 0.6), xyToXYZ(0.15, 0.06)];
const D65 = xyToXYZ(0.3127, 0.329);
const P: M3 = [0, 1, 2].map((r) => [primaries[0][r], primaries[1][r], primaries[2][r]]) as M3;
const S = mul(inverse(P), D65);
const RGB_TO_XYZ: M3 = [0, 1, 2].map((r) => [P[r][0] * S[0], P[r][1] * S[1], P[r][2] * S[2]]) as M3;

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const hexToRGB = (hex: string): V3 => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as V3;
const linearOf = (hex: string): V3 => hexToRGB(hex).map(toLinear) as V3;

function labOfLinear(lin: V3): V3 {
  const xyz = mul(RGB_TO_XYZ, lin);
  const f = (t: number) => (t > (6 / 29) ** 3 ? Math.cbrt(t) : t / (3 * (6 / 29) ** 2) + 4 / 29);
  const [fx, fy, fz] = [0, 1, 2].map((i) => f(xyz[i] / D65[i]));
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}

// CIEDE2000 (Sharma, Wu and Dalal, 2005), kL = kC = kH = 1.
function ciede2000([L1, a1, b1]: V3, [L2, a2, b2]: V3): number {
  const rad = Math.PI / 180;
  const C1 = Math.hypot(a1, b1), C2 = Math.hypot(a2, b2);
  const Cb7 = ((C1 + C2) / 2) ** 7;
  const G = 0.5 * (1 - Math.sqrt(Cb7 / (Cb7 + 25 ** 7)));
  const a1p = (1 + G) * a1, a2p = (1 + G) * a2;
  const C1p = Math.hypot(a1p, b1), C2p = Math.hypot(a2p, b2);
  const hue = (b: number, a: number) => (a === 0 && b === 0 ? 0 : ((Math.atan2(b, a) / rad) + 360) % 360);
  const h1p = hue(b1, a1p), h2p = hue(b2, a2p);
  const dLp = L2 - L1, dCp = C2p - C1p;
  let dhp = 0;
  if (C1p * C2p !== 0) {
    dhp = h2p - h1p;
    if (dhp > 180) dhp -= 360;
    else if (dhp < -180) dhp += 360;
  }
  const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin((dhp / 2) * rad);
  const Lbp = (L1 + L2) / 2, Cbp = (C1p + C2p) / 2;
  let hbp = h1p + h2p;
  if (C1p * C2p !== 0) {
    if (Math.abs(h1p - h2p) <= 180) hbp = (h1p + h2p) / 2;
    else hbp = h1p + h2p < 360 ? (h1p + h2p + 360) / 2 : (h1p + h2p - 360) / 2;
  }
  const T = 1 - 0.17 * Math.cos((hbp - 30) * rad) + 0.24 * Math.cos(2 * hbp * rad) + 0.32 * Math.cos((3 * hbp + 6) * rad) - 0.2 * Math.cos((4 * hbp - 63) * rad);
  const dTheta = 30 * Math.exp(-(((hbp - 275) / 25) ** 2));
  const Cbp7 = Cbp ** 7;
  const RC = 2 * Math.sqrt(Cbp7 / (Cbp7 + 25 ** 7));
  const SL = 1 + (0.015 * (Lbp - 50) ** 2) / Math.sqrt(20 + (Lbp - 50) ** 2);
  const SC = 1 + 0.045 * Cbp;
  const SH = 1 + 0.015 * Cbp * T;
  const RT = -Math.sin(2 * dTheta * rad) * RC;
  const l = dLp / SL, c = dCp / SC, h = dHp / SH;
  return Math.sqrt(l * l + c * c + h * h + RT * c * h);
}

// Machado, Oliveira and Fernandes (2009), severity 1.0.
const CVD: Record<string, M3> = {
  protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
const clip = (v: V3): V3 => v.map((x) => Math.min(1, Math.max(0, x))) as V3;

const luminance = (lin: V3) => 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
const contrast = (a: V3, b: V3) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const INK: Record<string, V3> = { white: [1, 1, 1], black: [0, 0, 0] };

const fills = tokens.colours;
const ratios = fills.map((f) => ({ role: f.role, hex: f.fill, on: f.on, ratio: contrast(linearOf(f.fill), INK[f.on]) }));
const pairs: { a: string; b: string; normal: number; protanopia: number; deuteranopia: number; tritanopia: number }[] = [];
for (let i = 0; i < fills.length; i++) {
  for (let j = i + 1; j < fills.length; j++) {
    const la = linearOf(fills[i].fill), lb = linearOf(fills[j].fill);
    const sim = (m: M3) => ciede2000(labOfLinear(clip(mul(m, la))), labOfLinear(clip(mul(m, lb))));
    pairs.push({
      a: fills[i].role, b: fills[j].role,
      normal: ciede2000(labOfLinear(la), labOfLinear(lb)),
      protanopia: sim(CVD.protanopia), deuteranopia: sim(CVD.deuteranopia), tritanopia: sim(CVD.tritanopia),
    });
  }
}

const f2 = (x: number) => x.toFixed(2);
console.log("Constraint 1: contrast of the initial or symbol on its fill (threshold 4.5)");
for (const r of ratios) console.log(`  ${r.role.padEnd(18)} ${r.hex} on ${r.on.padEnd(5)}: ${f2(r.ratio)}`);
console.log("\nConstraint 2 (normal, threshold 15) and 3 (three simulations, threshold 10): CIEDE2000 for each pair");
console.log(`  ${"pair".padEnd(40)} ${"normal".padStart(7)} ${"protan".padStart(7)} ${"deutan".padStart(7)} ${"tritan".padStart(7)}`);
for (const p of pairs) console.log(`  ${(p.a + " / " + p.b).padEnd(40)} ${f2(p.normal).padStart(7)} ${f2(p.protanopia).padStart(7)} ${f2(p.deuteranopia).padStart(7)} ${f2(p.tritanopia).padStart(7)}`);

const failures: string[] = [];
for (const r of ratios) if (r.ratio < 4.5) failures.push(`constraint 1: ${r.role} ${f2(r.ratio)}`);
for (const p of pairs) {
  if (p.normal < 15) failures.push(`constraint 2: ${p.a} / ${p.b} ${f2(p.normal)}`);
  for (const k of ["protanopia", "deuteranopia", "tritanopia"] as const) if (p[k] < 10) failures.push(`constraint 3 (${k}): ${p.a} / ${p.b} ${f2(p[k])}`);
}
const smallest = (k: "normal" | "protanopia" | "deuteranopia" | "tritanopia") => pairs.reduce((m, p) => (p[k] < m[k] ? p : m));
console.log("\nSmallest difference in each column:");
for (const k of ["normal", "protanopia", "deuteranopia", "tritanopia"] as const) {
  const s = smallest(k);
  console.log(`  ${k.padEnd(13)} ${f2(s[k])}  (${s.a} / ${s.b})`);
}
console.log(`\n${ratios.length} ratios, ${pairs.length} pairs; ${failures.length === 0 ? "every default passes the three constraints" : "FAILS:\n  " + failures.join("\n  ")}`);

const at = process.argv.indexOf("--compare");
if (at > 0) {
  // read-2-colours.py's lines: "  <role> <hex> on <ink>: <ratio>" and "  <a> / <b>  <normal> <protan> <deutan> <tritan>".
  const text = readFileSync(process.argv[at + 1], "utf8").split("\n");
  let same = 0;
  const near: string[] = [];
  const far: string[] = [];
  // Compared in hundredths, as printed at two decimals, so that no floating-point remainder decides.
  const compare = (label: string, ours: string, theirs: string) => {
    if (ours === theirs) { same++; return; }
    const d = Number.isFinite(Number(theirs)) ? Math.abs(Math.round(Number(ours) * 100) - Math.round(Number(theirs) * 100)) : Infinity;
    (d <= 1 ? near : far).push(`${label}: ours ${ours}, theirs ${theirs}`);
  };
  for (const r of ratios) {
    const line = text.find((l) => new RegExp(`^\\s+${r.role}\\s+${r.hex} on`).test(l));
    compare(r.role, f2(r.ratio), line ? line.split(":").pop()!.trim() : "missing");
  }
  for (const p of pairs) {
    const line = text.find((l) => l.trim().startsWith(`${p.a} / ${p.b} `));
    const theirs = line ? line.trim().split(/\s+/).slice(-4) : ["missing", "missing", "missing", "missing"];
    [p.normal, p.protanopia, p.deuteranopia, p.tritanopia].map(f2).forEach((o, k) => compare(`${p.a} / ${p.b}, column ${k + 1}`, o, theirs[k]));
  }
  const total = ratios.length + pairs.length * 4;
  console.log(`\nCompared with ${process.argv[at + 1]}: ${same} of ${total} numbers the same at two decimals; ${near.length} differ by 0.01; ${far.length} by more` +
    `${near.length ? "\n  by 0.01:\n    " + near.join("\n    ") : ""}${far.length ? "\n  by more:\n    " + far.join("\n    ") : ""}`);
  console.log(far.length === 0 ? "The two scripts agree (§8.8: no number differs by more than 0.01)." : "The two scripts do not agree (§8.8).");
  if (far.length) process.exitCode = 1;
}
if (failures.length) process.exitCode = 1;
