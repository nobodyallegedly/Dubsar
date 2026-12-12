# Retired code

Code kept for the record. It is not part of the workspace, is not built, and is not run.

- `harness/`: MOR's freeze-suite harness and its gauntlet, with the ordering tool and the four rail tests (anchoring, conversion, Lightning, on-chain), as they stood in MOR's repository at commit `1b9776242118dbbe368f9700e48461d80e878997`. It checked one relay program against an older MOR. The next runner is built here, against the freeze test suite as it stands then (MOR's ledger, 29 November 2026). Its `Cargo.toml` still names its dependencies by MOR's paths, untouched.
- `dublaw-w3-clients-draft25/`: DubLaw's wave-three client work on Agreements draft 25 (the collective, desk and arbiter clients), from MOR's branch `claude/dublaw-w3-clients-draft25` at `2bce1fd9`, never on MOR's main: the 88 files under `clients/` that the branch added (83) or changed (5) against its base `28791b09`, at their paths. Draft 25 is two drafts behind the core this repository's clients were moved at; kept for what it worked out, not as a base.
