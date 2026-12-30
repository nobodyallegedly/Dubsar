# What this repository reads of MOR

*Every piece of work here names the MOR commits it read. A pin moves on the Dubsar Suite lead's word after the MOR lead's, never on its own; work begun on an earlier pin names it and stays on it until it is finished. Tidied 27 December 2026.*

## The core text: the MIR, not pinned yet

MOR's core is one document, the MIR, in MOR's repository (`docs/mir/`). His word of 27 December 2026: "MIR needs a couple more drafts and will be ready to be tested by fire." Dubsar pins it after that, on the MOR lead's word; nothing here is built on it before. For reading only, as they stood at MOR's main `c3a90b71` (26 December):

| What | Where in MOR | Last changed | SHA-256 of the file, computed by the lead on 27 December |
|---|---|---|---|
| The MIR, the final draft he had merged on 14 December, touched since by MOR's sweep | main, `docs/mir/MIR.md` | `bbea4c4d` | `eb18dae5453929d0c53fa5e5883b27f0972848e1d2c1ca2e0b25c028ed38b7b9` |
| The MIR's rewrite, the text he set Dubsar to read on 29 December ("The current text is at docs/mir/next/MIR.md"), as the MOR lead pinned it on 30 December, 12:42: everything of 29 and 30 December in it (Dubsar's reads; the dead keeper and the keepers' scope; 5.5.1(b); the five clauses; the clock Modules' K2 to K4; Money's twenty answers and Money's bytes, now in the text). The core's code lags this text in every chapter but Text; the code pin (`MOR-REV`, below) waits for the codemeister. Every Dub's text names this commit and sha until the next is named | main, `docs/mir/next/MIR.md` | `dcde58a7` (MOR main, pull request 836, 30 December) | `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, 1,946 lines. Earlier: `b863dcd4…` at `f9875d9f` (the wave-1 drafts of 29 and 30 December were written on it; the lead's read of 29 December: `reports/lead/notes/2026-12-29-mir-next-read.md`) |

## The core the code builds on (12 December 2026, on the MOR lead's word of 13:43)

| What | Where in MOR | Commit | Check |
|---|---|---|---|
| MOR's core library (`core/`), its texts (`spec/`) and three of MOR's documents the clients read | main | `1b9776242118dbbe368f9700e48461d80e878997`, written in the file `MOR-REV` | placed beside this repository's files by `scripts/place-mor.sh`, which refuses any other commit than the one `MOR-REV` names; never committed here (a check on GitHub fails if they are) |

The code and the five apps that moved here (`docs/move/`) were written for the core as it stands at that commit, before the MIR, and pass their tests on it. What the next pin brings is in `reports/lead/notes/2026-12-17-for-the-next-pin.md`.

## The texts the held drafts were written on (2 December 2026, 17:28, the last pins before the pause)

Superseded in MOR by the MIR on 14 December and kept in MOR's `spec/`; kept here because the Dubs' held drafts and their stand-in lists name them. Each is re-read against the MIR when the MIR is pinned.

| What | Where in MOR | Commit | Check |
|---|---|---|---|
| Agreements, draft 26 (P19) | pull request 292's branch, `docs/agreements-from-scratch/draft-26.md`, with its companion | `d6bc1337` | SHA-256 of the file: `976f7ffd8a153711ffc785ddb26ea64727c00d927434f9b55b88eb4cacf97778` |
| The header, draft 2 (A2 on `for` alone) | pull request 433's branch, `docs/header/header-section-draft-2.md` | `833b5755` | SHA-256 of the file: `7514417a79ed2fd019de86a41c36967b694c40db5ce766336f96e5fb03963ed4` |
| Money, draft 15 (MO4) | pull request 509's branch, `docs/money-redraft/MIR-money-draft-15.md`, with its companion and report | `dd767d96` | SHA-256 of the file: `e17d360ac7058e8ac416286a9f4663b24df8da9ebbf323b9ba5285970abe8446` |
| The freeze test suite, v38 | pull request 373, `spec/03-MOR-freeze-test-suite-v38.md` | `c894ab4c` | SHA-256 of the file: `18d5f16bb4e44bbcf82f0219a41f86afbf0a6703dcd37539cccd11e99123517d` |

Earlier grounds that older work names: Agreements draft 26 at `bbcdb0a0`, `d631e713`, `6b058a9a`; Money draft 15 at `31cdcbf0`, `50dc49b6`, `d0f77ae1`; the header draft 2 at `54e5566a`, draft 1 at `96bd525e`; MOR main `13f924bb` and `8a71dd18`.

## Read at the latest main, cited by commit in each result

MOR's `docs/lead/principles.md`, `docs/lead/what-stands-now.md`, `docs/lead/removed-from-the-core.md` and the ledger, `docs/decisions.md`.
