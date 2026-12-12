# Retired code

Code kept for the record. It is not part of the workspace, is not built, and is not run.

- `harness/`: MOR's freeze-suite harness and its gauntlet, with the ordering tool and the four rail tests (anchoring, conversion, Lightning, on-chain), as they stood in MOR's repository at commit `1b9776242118dbbe368f9700e48461d80e878997`. It checked one relay program against an older MOR. The next runner is built here, against the freeze test suite as it stands then (MOR's ledger, 29 November 2026). Its `Cargo.toml` still names its dependencies by MOR's paths, untouched.
