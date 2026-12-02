# The standard's library: results of the build

*DubWeb's build session, 2 December 2026. Author: Nobody, allegedly. A record of work, not a final text: no stranger has read it. Built to `reports/dubweb/standard/layers-and-items.md`, **draft 4**, read at commit `2c55288` on branch `claude/dubweb-standard-after-build`; its §8 governs where it differs from an earlier section. First built to draft 3 (Dubsar main `5deb41c`; that build is commit `4408f30`). Built on drafts, not a frozen core. It moves to `clients/` after the move's step 4.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

The wish, in his words: "We need to change the current wish to updating the core after the findings"

## In plain words

The library turns acts, and the answers a verifier gave about them, into what an app shows: six coloured dots for the layers involved; one item per agreement, with a short summary; and the list of acts behind it. It checks nothing itself.

The first build (`4408f30`) stopped in 22 places where the spec did not say what to show. DubWeb answered all 22 in the spec's new §8, and corrected three of the build's readings. This pass carried §8 out. As before, the texts the library must print were written by hand from §8 first and committed before any code changed (commit `127efd4`); then the code changed until it printed exactly those texts (commit `de6b9b4`). It did so on the first full run, and no expected text was changed after the code ran.

Every slot the first build left visibly unfilled (`<app> <version>`, `<fingerprint>`, `tied by <field> to <row n>`, `<kind, as the header's C3>`) is now filled as §8 says. The empty page, the open book, the warning's short form, "held here only", the clock's and evidence's labels, two answers on a row and links to other agreements are now built and tested.

Carrying §8 out found **9 places it still does not say** (`gaps.md`, 23 to 31): for example, an answer that is the word itself with nothing but "by default" after it, two pieces of evidence on one row, an open book over two units, or a held assent whose Terms are not held. Each has a test that fails on purpose. One of them was already in the first build's code without being listed.

## How to run

One command, from the repository's root, Node 22.18 or later (it runs TypeScript as it stands; nothing to install):

```
node reports/dubweb/standard/build/test/run.ts
```

The colour script: `node reports/dubweb/standard/build/src/colours.ts --compare reports/dubweb/standard/build/colours/read-2-colours-output.txt`. To rebuild the expected texts from the hand-written ones: `python3 -I reports/dubweb/standard/build/test/expand.py`.

## The ground, checked

Read in MOR's repository at the commits `PINS.md` names (`PINS.md` unchanged since `4408f30`), each file's SHA-256 computed here:

| Text | Commit | SHA-256 of the file, computed here | Matches `PINS.md` |
|---|---|---|---|
| Agreements draft 26 | `bbcdb0a0` | `8f54292397f8d93c811a17e4a6c83e2faac96cc76a9544d18c03a59cbe157d7a` | yes |
| The header draft 2 | `833b5755` | `7514417a79ed2fd019de86a41c36967b694c40db5ce766336f96e5fb03963ed4` | yes |
| Money draft 15, third pass | `31cdcbf0` | `36779977bb6a741fd99b8ce068256df5dfab044733fb21af6d105f194605170d` | yes |
| The freeze test suite v38 | `c894ab4c` | `18d5f16bb4e44bbcf82f0219a41f86afbf0a6703dcd37539cccd11e99123517d` | yes (not read by this build) |

The header's C3 (the kind), C5 (a specification's predecessor, `mact`) and V5 (a key delivery's field 0, `mact`) are what `<kind>` and the gap rows' forms use. The warning's short form is the entry's (`reports/dubweb/wave-4/warning-screen/standard-entry.md`, §2), copied by hand.

## The first commit: expected texts written by hand before the code (`127efd4`)

**Existing texts changed (38 of `test/expected-src/`), and why:**

| Files | Why |
|---|---|
| every summary held before: 01, 02, 03, 04, 05, 06, 07, 09, 11, 12, 13, 14, 15, 16, 17, 18, 22, 28, 29, 30 (20 files) | gap 1: `assembled by <app> <version>` becomes `assembled by test-app 0.0.0` (§8.1); reading 13 corrected: `1 keepers read` becomes `1 keeper read` (§8.4). Both by `sed`, the same two replacements in every file |
| every list held before: 01, 02, 03, 04, 05, 06, 07, 09, 11, 12, 13, 14, 15, 16, 17, 18, 28, 30 (18 files) | gap 2: the root's row loses `tied by <field> to <row n>` (§8.2), by `sed`; gap 3: each of the 40 gap rows' `<fingerprint>` written by hand as `mact` or `mspec` (§8.3) |
| `11-paid-vault-held.list.txt` | gap 4: the vault declaration's kind, `Identity, Vault` (§8.2) |
| `16-rail-module-not-held.list.txt` | reading 4 corrected: `unchecked: unchecked: rail Module not held` becomes `unchecked: rail Module not held` (§8.2) |
| `30-keepers-do-not-hold.list.txt` | gap 10: a1, which the one keeper read does not hold, takes `held here only` (§8.2) |

Reading 8 corrected (§8.4: a row is left out only where every count on it is 0) touches no existing text: in every existing case the rows left out had all their counts at 0. It is tested by a new case, 42.

**New texts (21):** the cases that had none or only part, 19 (open book), 20 (summary and list: the list is empty), 21 (list), 22 (list), 29 (list); and the new cases 31 to 43 (below).

**Case inputs:** every case with a root gains §8.1's `app` (`test-app 0.0.0`, a name of the tests) and `reader`, and each keeper's act ids (`holds`); case 21's answer for a1 becomes the verifier's `valid` (at `4408f30` it carried "held here only" as an answer, which §8.2 says it is not); case 29's two anchorings carry the clock's order (`stand-ins.md`, 3).

**New cases 31 to 43:** 31 a cMIP's act type on the list (gap 5); 32 the short form after reading, 33 bare Terms after reading (gap 6); 34 no keeper read (gap 9); 35 an evidence label (gap 12); 36 a qualifier (gap 14); 37 three agreements named (gap 15); 38 two K7 cMIPs (gap 16); 39 several things lacking (gap 17); 40 a specification's fields 2, 7 and 9 (gaps 18, 19); 41 a power's two sorts (gaps 20, 21); 42 statements with no assent (reading 8); 43 an unlisted field on a bake (§8.7).

**The gap tests replaced:** each of the 22 tests that failed on purpose at `4408f30` is replaced by an answer test (`test/answers.json`) that passes where the texts carrying §8's answer match; `gaps.md` names each, gap by gap. `test/gap-tests.json` now holds only the open gaps. The ninth (31) was added with the code, in `de6b9b4`, when the open book's code met the empty page; it is a test, not an expected text.

## What was run, and what it showed

Counts below come from code that can be rerun (the commands above). A pass says the output matches the text written by hand from the spec; it does not say the spec is right, nor that any app shows it so.

| What | Run | Result |
|---|---|---|
| The library's bech32m against MOR's four published hash vectors | `test/run.ts` | 4 of 4 the same |
| `expand.py`'s own bech32m (written apart, in Python) against the same vectors | `test/expand.py` | 4 of 4 the same; rerun after the code: the 128 expected files written again, byte for byte the same as committed |
| The 43 cases | `test/run.ts` | 128 text tests (64 texts: summary, list, open book or dots, each in both forms) and 2 stop tests (a field `layers.json` does not list, on an act of Agreements; an answer §7's table does not hold): all pass, each output computed twice from two fresh parses and found the same. With the 4 bech32m checks: **134 of 134 pass** |
| The answer tests, one per gap of `4408f30` | `test/run.ts` | **22 of 22 pass** |
| The open gaps | `test/run.ts` | **9 of 9 fail**, each with its own `Gap` (`gaps.md`, 23 to 31) |
| The colour script's three constraints on the eight defaults | `src/colours.ts` | unchanged: 8 ratios at 4.5 or more; 28 pairs at 15 or more; under each simulation at 10 or more. Smallest: 21.72 normal, 12.25 protanopia, 11.61 deuteranopia, 10.87 tritanopia |
| The second read's script, `read-2-colours.py` (Python 3, numpy) | `python3 -I read-2-colours.py` | its output the same, byte for byte, as `colours/read-2-colours-output.txt` |
| The two, number for number (§8.8) | `src/colours.ts --compare …` | 98 of 120 the same at two decimals; 22 differ by 0.01; 0 by more: **the two agree**, exit 0 (`colours/colours-output.txt`) |

In all, the runner's passes: **156** (134 case tests and 22 answer tests); its failures: the 9 open gaps, on purpose. The runner exits 0.

## What was only built, or not built

- **Never run on real acts.** The encoding's bytes are not pinned: acts come in decoded, in the shapes of `stand-ins.md`, 1. The answers, keepers' holdings, anchorings and evidence in the tests were written for the tests, not given by a verifier or a keeper. Used is not checked: 156 passes say the text follows the spec on these 43 cases, nothing more.
- **Not used by any app.** Kišib, Dub and Ummia do not call it yet.
- **Built, untested:** the short form's "lines not matching" part (`gaps.md`, this pass's reading 3; no case has one); `text: none: no route` on an encryption key or a vow (no case has one).
- **Not built, by design (§8.10):** the drawn dots and an act's own screen, which belong to each app; "new since you last looked", which needs what the app stored.
- **Not built, for want of an input:** `text: no header in its text` (gap 26).
- **No stranger's read** of this build yet (`docs/dubs/common.md`, "Final").

## The files

Under `reports/dubweb/standard/build/`:

- `src/standard.ts`: `layersOf(act, actsHeld?)`, `itemOf(root, actsHeld, answers, keepersRead, evidence)`, `summaryText(item, app, reader, ascii?)`, `listRows(item, ascii?)`, `openBook(item, app, ascii?)`, `dotsText(layers, ascii?)`; `src/bech32m.ts`; `src/colours.ts`, the colour script.
- `layers.json`: the first table (own layer, 13 rows, three of them naming the declarations in Identity's slot) and 70 field rows, each with the spec's words and its gap-row form. `tokens.json`: §7's tokens, colour roles and the 28 answers, unchanged.
- `test/cases/` (43), `test/expected-src/` (64 texts written by hand), `test/expected/` (128, both forms, written by `test/expand.py`), `test/warning-full.txt`, `test/warning-bare-line.txt`, `test/answers.json` (22), `test/gap-tests.json` (9), `test/run.ts`.
- `colours/`: the two scripts' outputs.
- `stand-ins.md` (5 stand-ins, 2 of them new), `gaps.md` (9 open, 22 answered, the readings), this file.

## The diff check (`CLAUDE.md`)

Run on the branch's whole diff before the push: no private key, signing words or key file; no real money (no amount names a real rail; units are test fingerprints); no server address, onion address or port; nothing from the hosts' folders or the round's research copy; no personal name of the author. The keeper and clock names in the tests (`K1`, `K2`, `KC`) and the app's (`test-app`) are labels, not addresses.
