# The shared standard: DubWeb's session prompts

*DubWeb, 2 December 2026. Given only when ready to run.*

| Session | Runs | Model | Ready when |
|---|---|---|---|
| R, the stranger's read of draft 1 | cloud, nobodyallegedly/Dubsar | Fable 5.1, fresh | run: PR 52, cfdf0e7 |
| R2, the second read, of draft 2's rewritten parts (the lead's word, 14:36) | cloud, nobodyallegedly/Dubsar | Fable 5.1, fresh | run: 933f285 |
| Build, the library of §5 (the lead's word, 2 December 16:17) | cloud, nobodyallegedly/Dubsar | Opus 5.5 | run: PR 65, 4408f30; 92 pass, 22 gaps |
| Build 2, §8's answers carried out | cloud, nobodyallegedly/Dubsar | Opus 5.5 | run: PR 65, e65e4bd; 22 answered, 9 new gaps |
| Build 3, §8.13, the kind's new wording and the obligations row | cloud, nobodyallegedly/Dubsar | Opus 5.5 | tomorrow's pin, and §8.12's row written from it |

## R

~~~
The wish, in his words: "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

You are a stranger: a fresh reader for DubWeb, of the Dubsar Suite, with no part in writing what you read. You check; you don't defend and you don't rewrite. Read CLAUDE.md and docs/dubs/common.md ("Final", "Which model") first, and follow them.

The document: reports/dubweb/standard/layers-and-items.md, branch claude/dubweb-standard-layers-items (Dubsar draft PR #51), at the branch's latest commit; name the commit you read. It is a spec for three things in the Dubsar apps: layer dots, one item per agreement, and its list screen, with a first token file for the status words.

What it must conform to:
1. His words, in Dubsar's docs/decisions.md ("1 December 2026: layer dots in the apps"), read whole: the three quoted sentences are his; the readings under them are the lead's or DubWeb's.
2. docs/dubs/dubweb.md: the twelve principles and the suite's release gate.
3. The core at the commits PINS.md names, each file's SHA-256 checked: Agreements draft 26 (its definitions in §3, the field tables in §4, and 5.5.3, 5.12, 5.13.1), the header draft 2 (whole), Money draft 15 (rules 3, 4, 7 to 16, and "The data each act carries"). Read `under` as gone and `for` as naming an agreement only (MOR main, docs/decisions.md, "Only agreements are acted for; one field, `for`").
4. The big warning's entry: reports/dubweb/wave-4/warning-screen/standard-entry.md (main).

The question: could a session build this spec without choosing anything, and would what it built be true to his three sentences and to those texts? Answer by checking, in this order:
a. §2.6's table, row by row: is each field real at the pin, and does it name a thing of the layer the row says? Is any field of the drafts that names an act or a specification missing from the table?
b. §3.2's three groups against draft 26's own definition of an agreement and Money draft 15's fields: anything gathered that should not be, or left out that stands on the agreement?
c. §3.3's summary: is every word in it a count or an answer some MIR gives, in that MIR's words? Name any word that is the app's own verdict.
d. §3.5 and §4: can each row and each order be worked out from bytes and a keeper's record alone?
e. The principles: where does the spec break one (10 and 12 first), or the release gate's items 3 to 7?
f. Every place a builder would have to choose: list each, with the line.
g. §2.5 and §7's colours: don't judge taste; say only whether the constraints can be checked by a script as written.

Produce, on branch claude/dubweb-standard-read from main, reports/dubweb/standard/read.md: plain words first; then each finding numbered, "agrees" or "disagrees", quoting the line of the spec and the line of the text it is checked against; at the end, the list the spec's author must answer in writing. Check the diff as CLAUDE.md says, push, open a draft PR; never merge.

Last lines of your reply: the branch, the path, the PR number and link, and one line for Nobody, allegedly, to pass on to DubWeb.
~~~

## R2

~~~
The wish, in his words: "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

You are a stranger: a fresh reader for DubWeb, of the Dubsar Suite, with no part in writing what you read, and no part in its first read. You check; you don't defend and you don't rewrite. Read CLAUDE.md and docs/dubs/common.md ("Final", "Which model") first, and follow them.

The document: reports/dubweb/standard/layers-and-items.md (draft 2), branch claude/dubweb-standard-layers-items (Dubsar draft PR #51), at commit 5e4485e. Beside it: reports/dubweb/standard/answers-to-read.md (the author's answers to the first read) and the first read itself, reports/dubweb/standard/read.md (branch claude/dubweb-standard-read, cfdf0e7). Draft 1 is layers-and-items-draft-1.md, for comparison only.

Your scope, and nothing beyond it: §2.6, §3.2, §3.3, §3.5 and §7 (the token file and the mapping to the three words), and §2.5's colour thresholds.

What they must conform to:
1. His words in Dubsar's docs/decisions.md ("1 December 2026: layer dots in the apps"), read whole.
2. docs/dubs/dubweb.md: the twelve principles and the release gate.
3. The core at the commits PINS.md names at Dubsar main 3a924d7, each file's SHA-256 checked: Agreements draft 26 at bbcdb0a0 (with its companion's "For the Dubsar Suite (P18, 2 December)"), the header draft 2, Money draft 15's third pass (31cdcbf0).
4. The big warning's entry: reports/dubweb/wave-4/warning-screen/standard-entry.md, its table from the verifier's answers to the words.

Three questions:
a. Was each of the 26 answers carried out? For each number in answers-to-read.md that touches your scope, say "carried out" or "not", quoting the line of draft 2.
b. In the rewritten sections, could a session build without choosing anything? §2.6: is every field of the pinned drafts that holds a fingerprint or an identifier in the table, on the right row? §3.3: is every word a count or an answer a MIR gives, in its words? §3.5: is proof kept apart from evidence as draft 26's 5.13.3 and 5.13.4 ask? §7: does every answer the three MIRs and the header can give appear in the mapping, once, under the word the entry's own table would give it?
c. §2.5: can a script check each of the three constraints exactly as written? Run the three on the eight defaults if you can, and report the numbers as a count, not a check; don't judge taste, and don't propose colours.

Produce, on branch claude/dubweb-standard-read-2 from main, reports/dubweb/standard/read-2.md: plain words first; each finding numbered, "agrees" or "disagrees", quoting the spec's line and the text's; at the end, the list the author must answer in writing. Check the diff as CLAUDE.md says, push, open a draft PR; never merge.

Last lines of your reply: the branch, the path, the PR number and link, and one line for Nobody, allegedly, to pass on to DubWeb.
~~~

## Build

~~~
The wish, in his words: "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

You are a build session of DubWeb, of the Dubsar Suite. One task: build the library that the shared standard's spec asks for, exactly as written, choosing nothing. Read CLAUDE.md, docs/dubs/common.md and docs/dubs/dubweb.md (the release gate) first, and follow them.

The spec, your only source for what to build: reports/dubweb/standard/layers-and-items.md (draft 3) on main, fde7847 or later; name the commit you read. With it: reports/dubweb/wave-4/warning-screen/standard-entry.md (the big warning's forms), and the core at the commits PINS.md names, each SHA-256 checked: Agreements draft 26 (bbcdb0a0), Money draft 15's third pass (31cdcbf0), the header draft 2 (54e5566a). Read the drafts for field names and answer words only. The reads and answers beside the spec are its history: not a source.

Three things the spec leaves to this prompt, each a stand-in, written in build/stand-ins.md and never folded into the code's names:
1. Acts come in decoded, not as bytes: the encoding's bytes are not pinned. An act is a JSON object: its act id, its signer, `spec`, `type`, and its fields by the names the drafts' tables give them. Decoding bytes is added when the encoding is pinned.
2. The library verifies nothing. The verifier's answers come in beside the acts: per act, an answer in the MIR's words with its qualifier and what it rests on; per agreement, the completion and ending answers; per invoice, settled or not settled. The library maps them by §7's table and prints them; an answer the table does not hold throws.
3. Keepers read, anchorings and a keeper's records come in as §3.5 says, each with its source's name, the Terms' clock marked as such.

Build, in TypeScript, under reports/dubweb/standard/build/ (it moves to clients/ after the move's step 4), with no dependency at run time:
- layers.json: the first table (own layer) and one row per field, every field of the pinned tables, exactly §2.6's rows; and tokens.json, §7's token file and its mapping.
- layersOf(act), itemOf(root, actsHeld, answers, keepersRead, evidence), summaryText(item), listRows(item), openBook(item), and the text form of the dots with and without --ascii: pure functions, the same bytes out for the same bytes in.
- The colour script of §2.5, with the conventions the spec fixes. Compare its 28 pairs and 8 ratios with reports/dubweb/standard/read-2-colours.py's output, number for number: two computations made apart that agree are a check; say so, or say where they differ.
- The test set of §5: every case it lists, each a file of acts and answers and the exact text expected, in both dot forms. Write each expected text by hand from the spec before running the code, in a commit of its own, so the tests are not the code's own output.

Rules:
- Where the spec does not say what to do, do not choose: stop that part, leave a failing test named for the gap, and list it in build/gaps.md with the spec's line. A build with gaps listed is a good result; a build that guessed is not.
- No word on any screen text that the spec does not give. No colour without its word. Nothing written into an act.
- Used is not checked: in build/results.md say what was run, what passed, and what was only built.

Produce on branch claude/dubweb-standard-build from main: the code, layers.json, tokens.json, the tests, stand-ins.md, gaps.md, results.md (plain language first; how to run: one command). Check the diff as CLAUDE.md says, push, open a draft PR; never merge.

Last lines of your reply: the branch, the paths, the PR number and link, how many tests pass and how many gaps, and one line for Nobody, allegedly, to pass on to DubWeb.
~~~

## Build 2

~~~
The wish, in his words: "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

You are a build session of DubWeb, of the Dubsar Suite, continuing the standard's library. Read CLAUDE.md, docs/dubs/common.md and docs/dubs/dubweb.md first, and follow them.

The library: reports/dubweb/standard/build/, branch claude/dubweb-standard-build-bmkjc1 (Dubsar draft PR 65), commit 4408f30: its results.md, gaps.md and stand-ins.md, read whole. The spec: reports/dubweb/standard/layers-and-items.md, draft 4, on branch claude/dubweb-standard-after-build (or main, once merged); name the commit you read. Its new §8 answers each of the 22 gaps and the 14 readings; where §8 and an earlier section differ, §8 governs. The core at the commits PINS.md names, each SHA-256 checked.

Task: carry §8 out, exactly, choosing nothing.
1. For each gap 1 to 22: first write, by hand from §8, the expected text for its case (and for cases 19, 20, 21, 22 and 29, which had none), in a commit of its own before any code changes. Then change the code until each matches. A gap test that failed on purpose is replaced by a test that passes on the answer; say in results.md which.
2. For readings 4, 8 and 13, which §8.9 corrects: change the expected texts they touch by hand first, in that same first commit, listing each file changed and why; then the code.
3. The new inputs of §8.1 (`app`, `reader`, R's socket answers, each keeper's act ids) go in stand-ins.md where they are stand-ins.
4. Where §8 still does not say what to do, do not choose: a failing test named for the gap, and a line in gaps.md. Say plainly how many gaps remain.
5. Rerun everything; in results.md: what was run, what passed, what was only built. Used is not checked.

Commit on the same branch, claude/dubweb-standard-build-bmkjc1 (PR 65 follows it). Check the diff as CLAUDE.md says, push; never merge.

Last lines of your reply: the branch, the commit, how many tests pass, how many gaps remain, and one line for Nobody, allegedly, to pass on to DubWeb.
~~~

## Build 3

~~~
The wish, in his words: "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

You are a build session of DubWeb, of the Dubsar Suite, continuing the standard's library. Read CLAUDE.md, docs/dubs/common.md and docs/dubs/dubweb.md first, and follow them.

The library: reports/dubweb/standard/build/, branch claude/dubweb-standard-build-bmkjc1 (Dubsar draft PR 65), commit e65e4bd: results.md, gaps.md, stand-ins.md, read whole. The spec: reports/dubweb/standard/layers-and-items.md at <COMMIT>; its §8.13 answers gaps 23 to 31; §8.2's kind of an act whose `spec` names a cMIP is reworded (the type's name from the cMIP's specification, else "type <n>"); <THE OBLIGATIONS ROW, §8.12, AS WRITTEN AFTER THE PIN>. The core at the commits PINS.md names at <MAIN>, each SHA-256 checked.

Task: carry those out, exactly, choosing nothing, as the two passes before did: the expected texts by hand first, in a commit of their own; then the code; each failing gap test replaced by a test that passes on its answer. Where the spec still does not say, a failing test named for the gap and a line in gaps.md; say plainly how many remain. Rerun everything; results.md says what was run, what passed, what was only built.

Commit on the same branch (PR 65 follows it). Check the diff as CLAUDE.md says, push; never merge.

Last lines of your reply: the branch, the commit, how many tests pass, how many gaps remain, and one line for Nobody, allegedly, to pass on to DubWeb.
~~~

## Session L1: `check_layers.py`, the data file read against the pin by code (31 December 2026)

*Environment: the Dubsar repository, branch `claude/dubweb-layers-check`. Model: Opus 5.5. Written by DubWeb in its window on his word of 31 December ("You can work on what does not need results from elsewhere") and his note that Opus allowance remains; a working check, no stranger's read.*

```
His standing wish: "We’re working towards a final draft." Where this touches Agreements: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

You are a session of the Dubsar Suite, under DubWeb. In anything that enters the repository the author is "Nobody, allegedly", never another name. Never ask for or paste a private key, signing words or a key file; test identities only; no server address, onion address or port of a running service in any file; never commit `core/` or `spec/`; add files by path, never `git add -A`; work on the branch named below; open a draft pull request; never merge.

Task. Write one script, `reports/dubweb/standard/check_layers.py` (Python 3, standard library only), that reads the MIR as pinned and checks `reports/dubweb/standard/layers.json` against it, field by field, and reports. It changes nothing in `layers.json`: it is a check, not a fix; what it finds goes in its output and in your report.

The pinned text: MOR's `docs/mir/next/MIR.md` at commit dcde58a7 (sha256 of the file begins f2360d96; 1,946 lines). Fetch it into a temporary directory, never into the repository: `git init tmp && git -C tmp fetch --depth 1 https://github.com/nobodyallegedly/MOR.git dcde58a7 && git -C tmp show FETCH_HEAD:docs/mir/next/MIR.md > /tmp-of-your-own/MIR.md` (any temporary place outside the repository). The script takes the path to that file as its one argument, and prints the file's sha256 first; stop and say so if it does not begin with f2360d96.

What the script parses from the text, by its own fixed markers (the text is Markdown):
1. The parts and their line ranges: a line `# Identity`, `# Text`, `# Envelopes`, `# Money`, `# Agreements`, `# Development` opens each part; everything before `# Identity` is the frame.
2. Every type heading `### Type <n>, <Name>` within a part: the pin's act types.
3. For each type, its payload fields: in Identity, Text, Envelopes and Money, the rows `| <n> | <name> | <value> | <required> |` of the table under the heading (stop at the next heading of any level); in Agreements and Development, the CDDL lines `  <n> => ...` and `  ? <n> => ...` inside the fenced block under the heading, the comment after `;` giving the name's first word.
4. The frame's outside and inside: the two tables under `### The shape of an act`, rows `| <n> | <name> | ...`.
5. The frame's task table in `## 6. Sockets`: the rows whose first cell is a task number (1 to 6, 11, 16 to 24).

What it compares with `layers.json` (read its `about` first; its arrays are `types`, `fields`, `tasks`, `headerLines`, `ownLayer`, `declarations`, `kindLines`):
- types: every (layer, type number) of the pin's headings is in `types` with the same name, and every row of `types` is a heading of the pin; print both counts (the pin's should be 25).
- fields: for every type, every payload field number of the pin has a row in `fields` with that layer, type and field number (a row whose `field` is null stands for a type with no payload field: list those types and check that the pin gives them none); every row of `fields` with a numeric `field` is a field of the pin; the frame's outside and inside rows (layer "frame", type "outside" / "inside") against the two tables; print the pin's field count and the file's (the file's should be 129 rows, of which some are parts of one field: count distinct (layer, type, field) too).
- tasks: the pin's task numbers and names against `tasks` (16).
- names: where a field's name in the file differs from the pin's name, list it (a difference of wording is not a fault; list it so DubWeb can read it).
- Report every mismatch under a heading, with the pin's line number; a check that finds nothing says so in one line.

Output: print the report, and write it to `reports/dubweb/standard/check-layers-output.md` with a first line naming the pin's commit and sha, the date, and the command run. Add a short docstring at the top of the script saying what it checks and what it does not (it does not read what a field lights: that is the spec's reading, not the text's). Run it twice; the two outputs must be identical.

Report back, in your last message: the counts (types, fields, distinct fields, tasks) from the pin and from the file; every mismatch, verbatim from the output; and the commit hash of your branch. Commit with `-c user.name="Nobody, allegedly" -c user.email="nobody@users.noreply.github.com"`, message in plain words, then push and open a draft pull request against main with a two-sentence body. Do not edit `layers.json` or `layers-and-items.md`.
```
