// DubLaw, wave 1, session B: the checker of "The default ending condition, read" (rule 5.4.2(e)), draft 2.
// It checks that the reading and its vectors agree. It is NOT a verifier of the core: no bytes, no signatures;
// every other socket's answer, and everything the grammar does beneath the condition, is taken as the case gives
// it; where a case rests on the stand-in F2 (stand-ins.md, section 1) it must say so, and the checker requires
// the mark. Built on the MIR's rewrite (MOR 1fd7fd55, docs/mir/next/MIR.md, sha256 1e887822...), a draft, not a
// frozen core. Licence: MIT or Apache 2.0, at your choice (README.md). Author: Nobody, allegedly.
// Run from the repository root: node tools/dublaw/wave-1/endings/the-default-ending-condition-read/check.mjs [vectors.json]
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { DEFAULT_MODE, run } from '../_shared/endings-by-signatures.mjs';

const file = process.argv[2] ?? fileURLToPath(new URL('../../../../../reports/dublaw/wave-1/B/vectors/the-default-ending-condition-read.json', import.meta.url));
process.exit(run(file, JSON.parse(readFileSync(file, 'utf8')), DEFAULT_MODE, { absent: ['EK-15', 'EK-16'] }) ? 0 : 1);
