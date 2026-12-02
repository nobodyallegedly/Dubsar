# The standard's library: results of the build

*DubWeb's build session, 2 December 2026. Author: Nobody, allegedly. A record of work, not a final text: no stranger has read it. Built to `reports/dubweb/standard/layers-and-items.md`, draft 3, read at Dubsar main `5deb41c` (the prompt asked for `fde7847` or later; `5deb41c` adds §7's two-answers amendment and its §5 case). Built on drafts, not a frozen core. It moves to `clients/` after the move's step 4.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

The wish, in his words: "We need to change the current wish to updating the core after the findings"

## In plain words

The spec describes three things an app shows: six coloured dots saying which layers of MOR an act touches; one "item" gathering the acts of one agreement, with a short summary; and a list of those acts behind it. This build is the code that turns acts, and the answers a verifier gave about them, into that text. It checks nothing itself: the answers come in from outside.

It was tested on the 30 situations the spec lists. For each, the expected text was written by hand from the spec first, and committed before any code existed (commit `135d012`); the code was then written until its output matched, byte for byte, in both forms of the dots (`·` and `--ascii`'s `-`). No expected text was changed after the code ran.

Where the spec does not say what to show, the code does not invent it. There are 22 such places (`gaps.md`): each has a test that fails on purpose until DubWeb answers it. The biggest: the spec gives no text for an empty page and none for an open book; no input tells the library the app's name, or whether the reader has already read the big warning; and the list's first row, the gap rows and two other row parts have slots the spec leaves unfilled. In those slots, the output shows the spec's own placeholder (`<app> <version>`, `<fingerprint>`), so the gap is visible, not hidden.

The colour check was computed a second time, apart from the second read's script: both agree that all eight colours pass, with the same smallest margin; 22 of 120 numbers differ in the second decimal, all from how precisely "the standard sRGB matrix" is written (gap 22).

## How to run

One command, from the repository's root, Node 22.18 or later (it runs TypeScript as it stands; nothing to install):

```
node reports/dubweb/standard/build/test/run.ts
```

The colour script: `node reports/dubweb/standard/build/src/colours.ts` (add `--compare reports/dubweb/standard/build/colours/read-2-colours-output.txt` to compare with the second read's numbers). To rebuild the expected texts from the hand-written ones: `python3 -I reports/dubweb/standard/build/test/expand.py`.

## The ground, checked

| Text | Commit | SHA-256 of the file, computed here | Matches `PINS.md` |
|---|---|---|---|
| Agreements draft 26 | `bbcdb0a0` | `8f54292397f8d93c811a17e4a6c83e2faac96cc76a9544d18c03a59cbe157d7a` | yes |
| Money draft 15, third pass | `31cdcbf0` | `36779977bb6a741fd99b8ce068256df5dfab044733fb21af6d105f194605170d` | yes |
| The header draft 2 | `833b5755` | `7514417a79ed2fd019de86a41c36967b694c40db5ce766336f96e5fb03963ed4` | yes (`PINS.md` at `5deb41c`) |
| The header draft 2, as the prompt named it | `54e5566a` | `7c73a115a2894451f38029a870b572ee367d51cc8876fab5e92aa974725bd0d7` | yes (`PINS.md` at `fde7847`) |

The header was read at `833b5755`, which `PINS.md` names since `cad1756` and the spec implements ("since 2 December, 16:20"); its C3 (`, ` before a Statement's kind) and C4 (`none`, "where the act's type has no route today") are what the rows use. "Written for people" (`mid`, `mact`, `mspec`: bech32m) from MICS v37 at MOR main `a6ef4e61`, with its vectors (`core/vectors/textual-forms.json`).

## What was run, and what it showed

Counts below come from code that can be rerun (the commands above). A pass says the output matches the text written from the spec; it does not say the spec is right, nor that any app shows it so.

| What | Run | Result |
|---|---|---|
| The library's bech32m against MOR's four published hash vectors | `test/run.ts` | 4 of 4 the same |
| `expand.py`'s own bech32m (written apart, in Python) against the same vectors | `test/expand.py` | 4 of 4 the same |
| The 30 cases of §5 | `test/run.ts` | 86 text tests (summary and list, or dots, each in both forms) and 2 stop tests (a field `layers.json` does not list; an answer §7's table does not hold): all pass, each output computed twice and found the same. With the 4 bech32m checks above, the runner's count: **92 of 92 pass** |
| The gap tests | `test/run.ts` | **21 of 21 fail**, each naming its gap (`gaps.md`, 1 to 21) |
| The colour script's three constraints on the eight defaults | `src/colours.ts` | 8 ratios at 4.5 or more; 28 pairs at 15 or more; the same pairs under each simulation at 10 or more. Smallest: 21.72 normal (envelopes / notice), 12.25 protanopia (identity / agreements), 11.61 deuteranopia (envelopes / notice), 10.87 tritanopia (envelopes / agreements) |
| The second read's script, `read-2-colours.py` (Python 3, numpy 2.5.3), output kept in `colours/read-2-colours-output.txt` | `python3 -I read-2-colours.py` | the same four smallest numbers; 0 failing |
| The two, number for number at two decimals | `src/colours.ts --compare …` | **98 of 120 the same** (8 ratios and 28 × 4 differences); 22 differ, each by 0.01 (`colours/colours-output.txt`). Run again with the read's seven-digit matrix put in place of this script's computed one (a diagnostic, not kept): 120 of 120 the same. So the two computations, made apart, agree on every pass and fail and on every smallest margin, and differ only by the matrix's digits (gap 22) |

Text tests pass with the spec's slots left unfilled where gaps 1 to 5 lie, by design (every summary carries `<app> <version>`; every list's first row `tied by <field> to <row n>`; every gap row `<fingerprint>`; case 11's vault declaration row `<kind, as the header's C3>`); a gap test fails for each. Cases 19, 20 and 21 have no text test: no text can be written from the spec for them (gaps 7, 8, 10). Cases 22 and 29 are tested on their summary only (gaps 11, 13).

## What was only built, or not built

- **Never run on real acts.** The encoding's bytes are not pinned: acts come in decoded, in the shapes of `stand-ins.md`, 1. The answers in the tests were written for the tests, not given by a verifier. Used is not checked: 92 passes say the text follows the spec on these 30 cases, nothing more.
- **Not used by any app.** Kišib, Dub and Ummia do not call it yet.
- **Not built:** the drawn form of the dots (§2.4: the discs, the outline, the accessible name, `NO_COLOR`), since the library has no screen; an act's own screen (§4.2: "its header lines compared with its text by the header draft 2's matching"), which no function of §5 names; the short form of the warning and the open book (gaps 6 and 8); "new since you last looked" (§3.4), which needs what the app last showed, stored by the app.
- **No stranger's read** of this build yet (`docs/dubs/common.md`, "Final").

## The files

Under `reports/dubweb/standard/build/`:

- `src/standard.ts`: `layersOf(act)`, `itemOf(root, actsHeld, answers, keepersRead, evidence)`, `summaryText(item, ascii)`, `listRows(item, ascii)`, `openBook(item)`, `dotsText(layers, ascii)`; `src/bech32m.ts`; `src/colours.ts`, the colour script.
- `layers.json`: the first table (own layer, 10 rows) and 65 field rows, each with §2.6's words. `tokens.json`: §7's four tokens, the colour roles of §2.5, and the 28 answers of §7's table with their word.
- `test/cases/` (30 cases), `test/expected-src/` (43 texts written by hand), `test/expected/` (86 texts, both forms, written by `test/expand.py`), `test/warning-full.txt` and `test/warning-bare-line.txt` (copied from the entry, `reports/dubweb/wave-4/warning-screen/standard-entry.md`), `test/gap-tests.json` (21), `test/run.ts`.
- `colours/`: the two scripts' outputs.
- `stand-ins.md`, `gaps.md` (22 gaps, 14 readings), this file.

## The diff check (`CLAUDE.md`)

Run on the branch's whole diff before the push: no private key, signing words or key file; no real money (no amount names a real rail; units are test fingerprints); no server address, onion address or port; nothing from the hosts' folders or the round's research copy; no personal name of the author. The keeper names in the tests (`K1`, `KC`) are labels, not addresses.
