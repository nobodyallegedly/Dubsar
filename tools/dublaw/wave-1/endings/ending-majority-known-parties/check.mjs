// DubLaw, wave 1, session B: the checker of the cMIP "ending-majority-known-parties", draft 2.
// It checks that the cMIP's text and its vectors agree. It is NOT a verifier of the core: no bytes, no
// signatures; every other socket's answer, and everything the grammar does beneath the condition, is taken as
// the case gives it. Built on the MIR's rewrite (MOR 1fd7fd55, docs/mir/next/MIR.md, sha256 1e887822...),
// a draft, not a frozen core. Licence: MIT or Apache 2.0, at your choice (README.md). Author: Nobody, allegedly.
// Run from the repository root: node tools/dublaw/wave-1/endings/ending-majority-known-parties/check.mjs [vectors.json]
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { MODES, run, sharedRulesIdentical } from '../_shared/endings-by-signatures.mjs';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const file = process.argv[2] ?? here('../../../../../reports/dublaw/wave-1/B/vectors/ending-majority-known-parties.json');
const ok = run(file, JSON.parse(readFileSync(file, 'utf8')), MODES['ending-majority-known-parties'], { absent: ['MJ-17'] });
const shared = sharedRulesIdentical(here('../../../../../reports/dublaw/wave-1/B/ending-majority-known-parties-draft-2.md'), here('../../../../../reports/dublaw/wave-1/B/ending-k-of-n-named-draft-2.md'));
process.exit(ok && shared ? 0 : 1);
