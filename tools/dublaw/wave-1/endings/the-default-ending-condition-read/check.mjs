// DubLaw, wave 1, session B: the checker of "the-default-ending-condition-read" (draft 2 on the MIR's rewrite).
// It checks that the text and its vectors agree, in word, qualifier, rule, names, counts and grounds. It is NOT a verifier
// of the core: no bytes, no signatures; every other socket's answer is taken as the case gives it, but for an empty
// completion socket with no answer given, whose default (5.3.1) is read from the assents held. A count is not a check.
// Compared, always: each attempt's word, qualifier and rule; the acts left out, the attempts not put and the order beneath,
// each with its rule; the rules applied against the case's tags, both ways. Compared where the expectation gives them: the
// names, who is lacking, how many short, the grounds, every `why`, the keepers, the fillings not reached.
// Not compared: a key the expectation leaves out, the prose, `given.gone`, the keepers' answer for the agreement's own
// Terms. The list whole, and what the path is, at the head of ../_shared/endings-by-signatures.mjs.
// Built on the MIR's rewrite (MOR 1fd7fd55, docs/mir/next/MIR.md, sha256 1e887822...), a draft, not a frozen core.
// Run from the repository root: node tools/dublaw/wave-1/endings/the-default-ending-condition-read/check.mjs [vectors.json]
// Exit 0 only where every case passes. Licence: MIT or Apache 2.0, at your choice (README.md). Author: Nobody, allegedly.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { run } from '../_shared/endings-by-signatures.mjs';

const file = process.argv[2] ?? fileURLToPath(new URL('../../../../../reports/dublaw/wave-1/B/vectors/the-default-ending-condition-read.json', import.meta.url));
process.exit(run(file, JSON.parse(readFileSync(file, 'utf8')), 'the-default-ending-condition-read') ? 0 : 1);
