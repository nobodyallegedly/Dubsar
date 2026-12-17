# For when Dubsar next pins MOR's core

*The Dubsar Suite lead, 17 December 2026. A record of what the MOR lead sent that day "to hold until called; nothing to build now", with what the lead confirmed in MOR's repository. Nothing here is started. Confirmed means read with git at MOR's main `cfaeaba5`; nothing was built or run.*

**The move is closed in MOR** (the MOR lead: pull request 653). Confirmed: MOR's main holds `core`, `spec`, `verifier2`, `wasm`, `tools`, `scripts`, `docs` and its own files, and no `clients`, `cmips`, `modules`, `relay` or `harness`. Dubsar still reads MOR at `1b977624` (`MOR-REV`), which stands in MOR's history.

## 1. The act's inside has a new common field, `for`

From MOR's commit `f81330a7` on, the inside of an act has a common field `for` (key 11, 32 bytes). When `MOR-REV` moves to that commit or later, every place this repository's code builds an inside needs `for_: None`. The MOR lead's list, from MOR's old branch: `harness/src/person.rs` (here `retired/harness/`, not built); `modules/airgap/src/device.rs`, `src/online.rs`, `tests/common/mod.rs`, `tests/rule_29.rs`; `relay/src/node.rs`, `src/operator.rs`, `tests/common/mod.rs`. MOR's commit `517df403` shows the exact lines for the core's own files. Confirmed: both commits are on MOR's main; `517df403` is "Core act format: the inside may carry `for` at key 11". Not confirmed: that the list is complete for this repository; the compiler will say, at the pin.

## 2. Kišib's files for the new Agreements are Dubsar's to pick up

Dropped from MOR; on MOR's branch `claude/verifier-3` at `c625dd77` (confirmed: the branch is at that commit, and the files are there under `clients/kishib/`): `src/agreements-cli.ts`, `src/agreements.ts`, `test/agreements-new.test.ts`, with `README.md`, `src/cli.ts`, `src/runner.ts` (commit `9968daee`), `src/runner-read.ts` (`6d3bdf39`), and three built files (`53df12da`). `docs/kishib-agreements-new-report.md` stays in MOR's `docs/` until Dubsar takes them (confirmed: it is on MOR's main); the MOR lead is to be told when that happens.

They were written for the core after the MIR, and Kišib here is the one moved at `1b977624`, before it. So they come in with the mending of Kišib, not before.

## 3. What MOR's browser build no longer carries

MOR's WebAssembly now has 73 exports, held by a test: it makes and reads acts and computes nothing about an agreement, on his word of 14 December (in MOR's ledger; not read here). Not in it, and on that branch only:

- makers and readers that "may return when you ask": `agreementsNewSpecs`, `agreementsNewTermsPayload`, `agreementsNewStatementPayload`, `agreementsNewReportPayload`;
- functions that compute, which stay out of MOR and are Dubsar's to carry if needed: `agreementsNewCheck`, `agreementsNewCheckHeld`, `agreementsNewQuestions`, `agreementsNewAsk`;
- removed with the move: the hundred exports of MOR's pull request 646, and `onchainKey`, `agreementsDivideStake`, `agreementsSplitTally`, `agreementsControlAnswer`, `readGrant`.

This repository's `wasm/` is MOR's whole browser build as it stood at `1b977624`, so today's clients have everything they call. At the next pin, `wasm/` here becomes Dubsar's own crate over MOR's core: what MOR dropped and a client still calls is built here.

## 4. MOR's build script

`scripts/build-wasm.sh` in MOR, output in `target/wasm-bindgen` (confirmed: the script is on MOR's main). The clients here build through `clients/genesis/scripts/build-wasm.sh`; the two are to be reconciled at the next pin.

## What this adds up to, the lead's reading

The next pin is not a change of one line in `MOR-REV`. It is the mending: the code here meets the core after the MIR for the first time. Its first pieces, in order: move `MOR-REV`; let the compiler list every inside to give `for_: None`; make `wasm/` Dubsar's own; then Kišib, with the files of point 2, and Dub, as he asked on 11 December.
