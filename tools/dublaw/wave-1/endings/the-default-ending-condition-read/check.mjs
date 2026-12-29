// DubLaw, wave 1, session B: the checker of "the-default-ending-condition-read" (draft 2 on the MIR's rewrite).
// It checks that the text and its vectors agree. It is NOT a verifier of the core: no bytes, no signatures;
// every other socket's answer is taken as the case gives it. A count is not a check.
// Built on the MIR's rewrite (MOR 1fd7fd55, docs/mir/next/MIR.md, sha256 1e887822...), a draft, not a frozen core.
// Run from the repository root: node tools/dublaw/wave-1/endings/the-default-ending-condition-read/check.mjs [vectors.json]
// Exit 0 only where every case passes. Licence: MIT or Apache 2.0, at your choice (README.md). Author: Nobody, allegedly.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { run } from '../_shared/endings-by-signatures.mjs';

const file = process.argv[2] ?? fileURLToPath(new URL('../../../../../reports/dublaw/wave-1/B/vectors/the-default-ending-condition-read.json', import.meta.url));
process.exit(run(file, JSON.parse(readFileSync(file, 'utf8')), 'the-default-ending-condition-read') ? 0 : 1);
