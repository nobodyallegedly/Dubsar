# The next pin, prepared: where the inside is built, and what the browser build must carry

*The Dubsar Suite lead, 28 December 2026, 00:42; wave 0 of `docs/plan.md`, on his word of 27 December ("clean things up and prep"). Counts from code that can be rerun, named below; read, not built. Nothing here changes the code: it says what the pin will have to change, so that the day is short. It extends `2026-12-17-for-the-next-pin.md`.*

## 1. Every place this code builds an act's inside

From MOR's commit `f81330a7` on, the inside of an act has a common field `for` (key 11, 32 bytes; `pub for_: Option<Hash>` in `core/src/act.rs`, MOR's commit `517df403`). Every place here that writes an `Inside { … }` literal will need `for_: None` (or the agreement's root, where the act is made for one).

Counted by `grep -rn -E 'Inside\s*\{' --include='*.rs' cmips modules relay wasm retired clients` with MOR's `core/` placed and excluded, 28 December, at Dubsar main `82b7be4`:

| File | `Inside {` | Of them, literal constructions |
|---|---|---|
| `modules/airgap/src/device.rs` | 2 | 2 |
| `modules/airgap/src/online.rs` | 1 | 1 |
| `modules/airgap/tests/common/mod.rs` | 1 | 1 |
| `modules/airgap/tests/rule_29.rs` | 1 | 1 |
| `relay/src/node.rs` | 1 | 1 |
| `relay/src/operator.rs` | 2 | 2 |
| `relay/tests/common/mod.rs` | 2 | 0 (patterns; to read on the day) |
| `wasm/src/lib.rs` | 3 | 2 (`identity_inside`, line 605; line 1031) |
| `retired/harness/src/person.rs` | 2 | not built |

The MOR lead's list of 17 December names the first seven and the harness. **`wasm/src/lib.rs` is the one it does not name**, because MOR trimmed its own copy; Dubsar took the build whole, so it is Dubsar's to change. The five cMIP crates build no inside. The compiler is the last word on the day.

## 2. What the browser build must carry

`wasm/` here is MOR's whole browser build as it stood at `1b977624`. MOR's own has since been trimmed to the core ("MOR's browser build judges no agreement and computes none", MOR's ledger, 14 December). At the pin, `wasm/` becomes Dubsar's own crate over MOR's core, and must still offer what the apps call.

By `tools/lead/wasm-export-map.py` (names found in the clients' and Modules' source, `built/` and `node_modules` left out; a name may sit in a comment or a test, so this is a count by name, not a check), run 28 December against MOR's main `c3a90b71`:

- Dubsar's `wasm/` exports **119** functions; MOR's today exports **55**; MOR added none that Dubsar lacks.
- **64 are dropped by MOR. 50 of them are still named in a client's source**, 14 in none.
- The 50, by app: collective 30; repo 17; assess 9; desk (Edubba) 8; damgar 7; grants 7; kishib 7; dub 5; connector 3; site 3; genesis 2; split-service 1; ummia 1.

Three kinds, the lead's sorting, to check at the pin:

1. **Kišib's and the shares' functions** (`dealChainKey`, `rebuildChainKey`, `rebuildChainKeyFromPaper`, `shareOnPaper`, `verifyShare`): the paper words and the shares of a chain key. Named by kishib, repo, desk, dub. Whether they return to MOR's build or are built here is a question for the MOR lead: they compute nothing about an agreement, but the collective they served left the core.
2. **Readers of the old Agreements' acts** (`readTerms`, `checkTerms`, `readGrant`, `agreementsAgreement`, `agreementsConsent`, `agreementsCurrent`, `agreementsDeclared`, `agreementsPurchase`, `agreementsVow`, …): named by nearly every app. They read draft 24's acts; under the MIR they are rewritten in any case, and the MOR lead has said the four makers and readers of the new Agreements' acts may return to MOR's build when asked. The list to ask for is drawn at the pin.
3. **Functions that compute about an agreement** (`agreementsDivideStake`, `agreementsSplitTally`, `agreementsControlPack`, the rollbacks, the releases, `moneyRouteBuyer`, …): stay out of MOR by his word; here they are either rebuilt under a cMIP (the split, the routing, custody: DubPay's held drafts) or retired with the collective and Control.

The 14 dropped and named nowhere (`agreementsBefore`, `agreementsClaimAfterRelease`, `agreementsControlAnswer`, `agreementsDebtors`, `agreementsDone`, `agreementsInForce`, `agreementsObligationBinds`, `agreementsPaid`, `agreementsQueryAnswer`, `agreementsRecord`, `agreementsSplitNumbers`, `moneyForwardOwed`, `moneyRefundAlong`, `moneyRoute`) can go without a client noticing. Two that MOR kept are named by no client (`failedToReach`, `forkSettlementPayload`).

The clients that name the most dropped functions, collective and repo, are the ones built on what left the core. Kišib and Dub, first to be mended, name 7 and 5.

## 3. What else the pin meets

- MOR's workspace is now `core`, `tools/agreements-check` and `wasm`; `scripts/place-mor.sh` places `core/`, `spec/` and the three documents the clients read, all of which still exist on MOR's main at `c3a90b71`.
- The Rust version is the same on both sides (1.97.0, `rust-toolchain.toml`, and in both of Dubsar's workflows).
- MOR builds its WebAssembly with `scripts/build-wasm.sh` into `target/wasm-bindgen`; the clients here build theirs through `clients/genesis/scripts/build-wasm.sh`. One of the two goes, at the pin.
- The core crate's name and version are unchanged between the pin and MOR's main.

The runbook for the day is `docs/move/next-pin.md`.
