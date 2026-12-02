// The test set of §5, and of §8 (draft 4). Run from the repository's root:  node reports/dubweb/standard/build/test/run.ts
// Each case (cases/*.json) is compared with the texts written by hand before the code (expected-src/, expanded by
// expand.py into expected/), in both dot forms. Each answer test (answers.json) names the texts that carry §8's answer
// to one of the build's 22 gaps; each gap test (gap-tests.json) fails on purpose, where §8 still says nothing: see gaps.md.
// In the case files, a string of exactly two lowercase hexadecimal characters stands for that byte followed by
// 31 zero bytes (64 hexadecimal characters): a shorthand of the test files only, expanded here before any call,
// in the acts, the answers, the root, each keeper's act ids and each piece of evidence's act; never in a keeper's name
// or position, nor in the app's name and version.

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { layersOf, itemOf, summaryText, listRows, openBook, dotsText, Gap, StopUnlistedField, StopUnlistedAnswer } from "../src/standard.ts";
import { bech32m } from "../src/bech32m.ts";

const here = dirname(fileURLToPath(import.meta.url));
const pad = (s: string) => (/^[0-9a-f]{2}$/.test(s) ? s + "0".repeat(62) : s);
const expandAll = (v: unknown): unknown => {
  if (typeof v === "string") return pad(v);
  if (Array.isArray(v)) return v.map(expandAll);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [pad(k), expandAll(x)]));
  return v;
};
const expand = (c: any): any => {
  if (Array.isArray(c)) return expandAll(c); // a list of acts
  if (c && typeof c === "object" && "acts" in c) {
    return {
      ...c,
      root: c.root === undefined ? undefined : pad(c.root),
      acts: expandAll(c.acts),
      answers: expandAll(c.answers),
      keepersRead: (c.keepersRead ?? []).map((k: any) => ({ ...k, holds: Array.isArray(k.holds) ? k.holds.map(pad) : k.holds })),
      evidence: (c.evidence ?? []).map((e: any) => ({ ...e, act: pad(e.act) })),
    };
  }
  return expandAll(c); // one act
};

type Result = { name: string; pass: boolean; note: string };
const results: Result[] = [];
const record = (name: string, pass: boolean, note = "") => results.push({ name, pass, note });

// 0. The library's bech32m against MOR's published vectors (core/vectors/textual-forms.json, MOR main a6ef4e61).
for (const [label, hex, form] of [
  ["mid", "784650c07907b8510b4de55634b8b24558083ac0c2fa9fc49438d695b8b8eca8", "mid10pr9psreq7u9zz6du4trfw9jg4vqswkqctafl3y58rtftw9caj5q9gmxg2"],
  ["mact", "e4fe5f7fe5048dd6d85510b6ceae17df36b5c0530117d4d23b09a64f27c3ce52", "mact1unl97ll9qjxadkz4zzmvatshmumttsznqytaf53mpxny7f7reefqzpvlwa"],
  ["mspec", "843e24c36dcd71661ce3ede2f73219756bcd61d92515f301d2dae1f08896060b", "mspec1sslzfsmde4ckv88rah30wvsew44u6cwey52lxqwjmtslpzykqc9srltrj8"],
  ["mwork", "8fe025b76d5f822f83ab52ed9b3defb9d7525e719bb6f262ce2730837601c40e", "mwork13lsztdmdt7pzlqat2tkek000h8t4yhn3nwm0yckwyucgxaspcs8qym3yr0"],
]) {
  const got = bech32m(label, hex);
  record(`bech32m ${label} (MOR's vector)`, got === form, got === form ? "" : got);
}

// The same bytes out for the same bytes in: every output is computed twice, from two fresh parses.
function render(c: any, output: string, ascii: boolean): string {
  const once = () => {
    const x = expand(JSON.parse(JSON.stringify(c))) as any;
    if (output === "layers") return x.acts.map((a: any) => dotsText(layersOf(a), ascii)).join("\n") + "\n";
    const item = itemOf(x.root, x.acts, x.answers, x.keepersRead, x.evidence);
    if (output === "summary") return summaryText(item, x.app, x.reader, ascii);
    if (output === "list") return listRows(item, ascii).map((row) => row + "\n").join("");
    if (output === "openBook") return openBook(item, x.app, ascii);
    throw new Error(`unknown output ${output}`);
  };
  const a = once();
  const b = once();
  if (a !== b) throw new Error("two runs on the same input gave different text");
  return a;
}

const why = (e: unknown) => (e instanceof Gap ? e.message : e instanceof Error ? `${e.constructor.name}: ${e.message}` : String(e));

// 1. The cases of §5.
const casesDir = join(here, "cases");
const cases = new Map<string, any>();
for (const file of readdirSync(casesDir).filter((f) => f.endsWith(".json")).sort()) {
  const name = file.replace(/\.json$/, "");
  const c = JSON.parse(readFileSync(join(casesDir, file), "utf8"));
  cases.set(name, c);
  for (const output of c.outputs as string[]) {
    if (output === "stops:field" || output === "stops:answer") {
      const want = output === "stops:field" ? StopUnlistedField : StopUnlistedAnswer;
      try {
        if (output === "stops:field") for (const a of (expand(c.acts) as any[])) layersOf(a);
        else { const x = expand(c) as any; itemOf(x.root, x.acts, x.answers, x.keepersRead, x.evidence); }
        record(`${name} ${output}`, false, "did not stop");
      } catch (e) {
        record(`${name} ${output}`, e instanceof want, why(e));
      }
      continue;
    }
    for (const ascii of [false, true]) {
      const file = join(here, "expected", `${name}.${output}${ascii ? ".ascii" : ""}.txt`);
      const label = `${name} ${output}${ascii ? " --ascii" : ""}`;
      if (!existsSync(file)) continue; // no text can be written from the spec: the gap test for it fails instead
      try {
        const got = render(c, output, ascii);
        const want = readFileSync(file, "utf8");
        if (got === want) record(label, true);
        else {
          const g = got.split("\n"), w = want.split("\n");
          const i = g.findIndex((line, k) => line !== w[k]);
          record(label, false, `first difference at line ${i + 1}:\n      got:  ${g[i]}\n      want: ${w[i]}`);
        }
      } catch (e) {
        record(label, false, why(e));
      }
    }
  }
}

// 2. The answer tests: each of the build's 22 gaps, answered by §8, passes where the texts that carry its answer match.
const byName = new Map(results.map((r) => [r.name, r]));
const answerTests = JSON.parse(readFileSync(join(here, "answers.json"), "utf8")).tests as any[];
const answerResults: Result[] = [];
for (const t of answerTests) {
  if (t.colours) {
    // §8.8: two scripts agree where no number differs by more than 0.01.
    const run = spawnSync(process.execPath, [join(here, "..", "src", "colours.ts"), "--compare", join(here, "..", t.colours)], { encoding: "utf8" });
    const last = (run.stdout ?? "").trim().split("\n").filter((l) => l.startsWith("Compared with")).pop() ?? (run.stderr ?? "").trim();
    answerResults.push({ name: t.name, pass: run.status === 0, note: last.replace(/^Compared with \S+: /, "") });
    continue;
  }
  const labels = (t.texts as [string, string][]).flatMap(([c, o]) => [`${c} ${o}`, `${c} ${o} --ascii`]);
  const missing = labels.filter((l) => !byName.has(l));
  const failing = labels.filter((l) => byName.has(l) && !byName.get(l)!.pass);
  answerResults.push({ name: t.name, pass: missing.length === 0 && failing.length === 0, note: missing.length ? `no such text test: ${missing.join(", ")}` : failing.length ? `failing: ${failing.join(", ")}` : labels.filter((l) => !l.endsWith("--ascii")).join("; ") });
}

// 3. The gap tests: each fails while its gap stands (gaps.md, 23 on).
const gapTests = JSON.parse(readFileSync(join(here, "gap-tests.json"), "utf8")).tests as any[];
const gapResults: Result[] = [];
for (const t of gapTests) {
  if (t.noInput) { gapResults.push({ name: t.name, pass: false, note: t.noInput }); continue; }
  const base = t.inline ?? cases.get(t.case);
  const c = JSON.parse(JSON.stringify(base));
  if (t.keepersRead) c.keepersRead = t.keepersRead;
  if (t.evidence) c.evidence = t.evidence;
  if (t.answerPatch) Object.assign(c.answers.acts, t.answerPatch);
  try {
    render(c, t.output, false);
    gapResults.push({ name: t.name, pass: true, note: "rendered: the gap may be closed" });
  } catch (e) {
    gapResults.push({ name: t.name, pass: false, note: why(e) });
  }
}

// Report.
for (const r of results) console.log(`${r.pass ? "pass" : "FAIL"}  ${r.name}${r.note && !r.pass ? `\n      ${r.note}` : r.note ? `  (${r.note})` : ""}`);
console.log("");
for (const r of answerResults) console.log(`${r.pass ? "pass" : "FAIL"}  ${r.name}\n      ${r.note}`);
console.log("");
for (const r of gapResults) console.log(`${r.pass ? "pass (gap closed?)" : "gap "}  ${r.name}\n      ${r.note}`);
const passed = results.filter((r) => r.pass).length;
const answered = answerResults.filter((r) => r.pass).length;
const gapsOpen = gapResults.filter((r) => !r.pass).length;
console.log(`\ncase tests: ${passed} of ${results.length} pass; answer tests: ${answered} of ${answerResults.length} pass; gap tests: ${gapsOpen} of ${gapResults.length} fail, as gaps.md lists`);
process.exitCode = passed === results.length && answered === answerResults.length ? 0 : 1;
