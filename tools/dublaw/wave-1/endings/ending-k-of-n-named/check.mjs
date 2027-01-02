// DubLaw, wave 1, session B: the checker of "ending-k-of-n-named" (draft 2 on the MIR's rewrite).
// It checks that the text and its vectors agree, in word, qualifier, rule, names, counts and grounds. It is NOT a verifier
// of the core: no bytes, no signatures; every other socket's answer is taken as the case gives it, but for an empty
// completion socket with no answer given, whose default (5.3.1) is read from the assents held. A count is not a check.
// Compared, always: each attempt's word, qualifier and rule; the acts left out, the attempts not put and the order beneath,
// each with its rule; how many keepers the answer rests on, and which, where the Terms name keepers and no record; the
// rules applied against the case's tags, both ways. Compared where the expectation gives them: the names, who is lacking,
// how many short, the grounds, every `why`, the fields at which acts differ, the fillings not reached.
// Not compared: a key the expectation leaves out, the prose, `given.gone`, the keepers' answer for the agreement's own
// Terms. The list whole, and what the path is, at the head of ../_shared/endings-by-signatures.mjs.
// The guard on `role` (an assent that fills a spot is no signature on a pointer, 5.4.4) has KN-34, KN-56 and KN-59 as its
// cases here; in KN-56 (5.11.3, 5.3.2) and KN-59 (5.11.3) it alone decides. KN-44 is not one: its road is the comparison
// of the payloads at field 12 (5.12.2).
// Built on the MIR's rewrite (MOR main dcde58a7, docs/mir/next/MIR.md,
// sha256 f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d), a draft, not a frozen core.
// Run from the repository root: node tools/dublaw/wave-1/endings/ending-k-of-n-named/check.mjs [vectors.json]
// Exit 0 only where every case passes. Licence: MIT or Apache 2.0, at your choice (README.md). Author: Nobody, allegedly.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { run } from '../_shared/endings-by-signatures.mjs';

const file = process.argv[2] ?? fileURLToPath(new URL('../../../../../reports/dublaw/wave-1/B/vectors/ending-k-of-n-named.json', import.meta.url));
process.exit(run(file, JSON.parse(readFileSync(file, 'utf8')), 'ending-k-of-n-named') ? 0 : 1);
