# What this repository reads of MOR

*Every piece of work here names the MOR commits it read. When the ground moves, this file moves first, on the Dubsar Suite lead's word after the MOR lead's.*

## The ground now (2 December 2026, 17:28, the last pins of the day, on the MOR lead's word; from now a pin moves once a day)

| What | Where in MOR | Commit | Check |
|---|---|---|---|
| Agreements, draft 26 (P19; under review, not LATEST) | pull request 292's branch, `docs/agreements-from-scratch/draft-26.md`, with its companion | `d6bc1337` | SHA-256 of the file: `976f7ffd8a153711ffc785ddb26ea64727c00d927434f9b55b88eb4cacf97778` |
| The header, draft 2 (A2 on `for` alone; under review, not LATEST) | pull request 433's branch, `docs/header/header-section-draft-2.md` | `833b5755` | SHA-256 of the file: `7514417a79ed2fd019de86a41c36967b694c40db5ce766336f96e5fb03963ed4` |
| Money, draft 15 (MO4; under review, not LATEST) | pull request 509's branch, `docs/money-redraft/MIR-money-draft-15.md`, with its companion and report | `dd767d96` | SHA-256 of the file: `e17d360ac7058e8ac416286a9f4663b24df8da9ebbf323b9ba5285970abe8446` |
| The freeze test suite, v38 (open; v39 after the form pass) | pull request 373, `spec/03-MOR-freeze-test-suite-v38.md` | `c894ab4c` | SHA-256 of the file: `18d5f16bb4e44bbcf82f0219a41f86afbf0a6703dcd37539cccd11e99123517d` |
| His principles and what stands now | main, `docs/lead/principles.md`, `docs/lead/what-stands-now.md` | read at the latest main; cited by commit in each result | |
| Everything else of MOR | main | `8a71dd18` (2 December) | |

## The core the code builds on (12 December 2026, on the MOR lead's word of 13:43)

| What | Where in MOR | Commit | Check |
|---|---|---|---|
| `mor-core`, the core library every crate here depends on | main, `core/` | `1b9776242118dbbe368f9700e48461d80e878997` | named as `rev` in each crate's `Cargo.toml`, and in `Cargo.lock` |
| The shared test helper, copied to `core/tests/common/mod.rs` here | main, `core/tests/common/mod.rs` | the same | the same git blob as MOR's at that commit |

The code that moved in step 3 (`docs/move/step-3.md`) was written for the core as it stands at that commit, before the MIR. The texts above it in this file are the ground the Dubs' drafts were written on; the MIR's whole draft is not pinned yet.

If a branch moves, work here does not follow it until the Dubsar Suite lead says so.

Work begun on an earlier ground (Agreements draft 26 at `bbcdb0a0`, Money draft 15 at `31cdcbf0`; the header draft 2 at `54e5566a`; Agreements draft 26 at `d631e713`; Money draft 15 at `50dc49b6`; before that, draft 26 at `6b058a9a`, the header draft 1 at `96bd525e`, Money draft 15 at `d0f77ae1`, MOR main `13f924bb`) names it and stays on it until it is finished.
