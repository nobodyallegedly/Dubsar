# Not the core

The core is MOR's and lives in MOR's repository. This folder holds one file only, `tests/common/mod.rs`: a copy, byte for byte, of the shared test helper in MOR's `core/tests/common/mod.rs` at commit `1b9776242118dbbe368f9700e48461d80e878997`.

It is here because six test files that moved from MOR (in `cmips/split`, `modules/onchain` and `modules/lightning`) include it by the path `../../../core/tests/common/mod.rs`, and the move is byte for byte: the copy keeps those files as they were. Nothing here is built as a crate, and nothing here changes the core. When the pinned core changes (`PINS.md`), this copy is taken again from the same commit.
