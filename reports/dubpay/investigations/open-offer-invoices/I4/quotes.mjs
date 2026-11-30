// DubPay I4: are the report's quoted parts whole and unchanged?
// For each "Quoted whole: `path`, `branch`, at `commit`" in the report at 7d5499c, takes the text
// between <!-- BEGIN QUOTE --> and <!-- END QUOTE --> and compares it, byte for byte, with
// `git show commit:path`. Prints one line per quote: equal, or the first differing line.
// Run from the Dubsar clone's root, after fetching the branches the report names:
//   node reports/dubpay/investigations/open-offer-invoices/I4/quotes.mjs
// No dependency. Reads git objects only; writes nothing. Author: Nobody, allegedly. CC BY 4.0.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const REPORT = '7d5499c:reports/dubpay/investigations/open-offer-invoices/report.md';
const show = (spec) => execFileSync('git', ['show', spec], { encoding: 'utf8', maxBuffer: 1 << 26 });
const sha = (s) => createHash('sha256').update(s).digest('hex').slice(0, 12);
const report = show(REPORT);

const re = /\*Quoted whole: `([^`]+)`, `([^`]+)`, at `([0-9a-f]+)`\.\*\n\n<!-- BEGIN QUOTE -->\n([\s\S]*?)<!-- END QUOTE -->/g;
let n = 0, equal = 0;
for (const m of report.matchAll(re)) {
  n++;
  const [, path, branch, commit, quoted] = m;
  let src;
  try { src = show(`${commit}:${path}`); } catch { console.log(`MISSING   ${commit}:${path}`); continue; }
  const variants = [src, src.endsWith('\n') ? src : src + '\n'];
  if (variants.includes(quoted)) { equal++; console.log(`equal     ${commit} ${path} (${src.length} bytes, sha256 ${sha(src)}…)`); continue; }
  const a = quoted.split('\n'), b = src.split('\n');
  let i = 0; while (i < Math.max(a.length, b.length) && a[i] === b[i]) i++;
  console.log(`DIFFERS   ${commit} ${path}: quote ${a.length} lines, source ${b.length}; first difference at line ${i + 1}`);
  console.log(`  quote : ${JSON.stringify((a[i] ?? '<end>').slice(0, 160))}`);
  console.log(`  source: ${JSON.stringify((b[i] ?? '<end>').slice(0, 160))}`);
}
console.log(`\n${equal} of ${n} quoted parts equal to their source, byte for byte.`);
