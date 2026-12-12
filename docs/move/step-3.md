# The move from MOR, step 3: the Rust code

*The Dubsar Suite lead, 12 December 2026. A record of work. Done on the MOR lead's word of 12 December, 13:43: "Step 3 may start; it only adds to Dubsar. a: copy from MOR main at 1b977624 as it is; do not wait for verifier-3 and do not carry its edits […] b: pin the core at the same commit, 1b977624. c: agreed, Dubsar takes `wasm/` whole; MOR trims its own to the core in the closing PR." Nothing is removed from MOR by this step.*

## What came, and from where

All from MOR's main at `1b9776242118dbbe368f9700e48461d80e878997` (12 December, 13:41).

| Here | In MOR | Files | What |
|---|---|---|---|
| `cmips/anchoring`, `control`, `conversion`, `payment`, `split` | the same paths | 26 | the five cMIP crates, beside the cMIP texts that came in step 2 |
| `modules/` | `modules/` | 199 | the Module texts; the three Rust crates (airgap, lightning, onchain); the Modules written in TypeScript (audio, carry, jpeg, timestamp, video) as files |
| `relay/` | `relay/` | 20 | the relay and home program |
| `wasm/` | `wasm/` | 6 | the browser build, whole: the core's bindings and the cMIPs' and Modules' in one crate |
| `retired/harness/` | `harness/` | 28 | the harness, its gauntlet, the ordering tool and the four rail tests: kept, not built (`retired/README.md`) |
| `rust-toolchain.toml`, `Cargo.lock` | the same | 2 | the Rust version, and the locked dependencies |
| `core/tests/common/mod.rs` | the same path | 1 | a copy of the core's shared test helper (below) |

282 files. The 92 cMIP texts already here from step 2 are the same, byte for byte, as MOR's at this commit.

## What was changed, and why

The move is byte for byte, with these exceptions, each needed for the code to build outside MOR's repository:

1. **One line in each of the ten crates' `Cargo.toml`.** `mor-core = { path = "…/core" }` became `mor-core = { git = "https://github.com/nobodyallegedly/MOR.git", rev = "1b9776242118dbbe368f9700e48461d80e878997" }`. The core is MOR's and is not copied.
2. **`Cargo.toml` at the root is Dubsar's own:** MOR's workspace without `core` and without the harness, the rest as it was.
3. **`Cargo.lock` was rewritten by cargo for that workspace:** 4 lines added, 514 removed (the core's source, and the packages only the core's own tests and the harness used). No version of any package that remains changed.
4. **`core/tests/common/mod.rs` is a copy.** Six test files (in `cmips/split`, `modules/onchain`, `modules/lightning`) include the core's shared test helper by the path `../../../core/tests/common/mod.rs`. The copy at that path keeps those six files untouched. `core/README.md` says what the folder is and is not.
5. **The harness's `Cargo.toml` is untouched** and still names MOR's paths: it is not built.

Nothing else differs. Checked by code: each of the 371 files under `cmips/`, `modules/`, `relay/`, `wasm/`, `retired/harness/` and `rust-toolchain.toml` (MOR's `cmips/README.md` aside, kept here since step 2 as `cmips/README-from-MOR.md`) was compared with MOR's git blob at the commit; 10 differ, the ten `Cargo.toml` of point 1; the helper is the same blob as MOR's.

## Checks

"Green" here means one thing: what passed in MOR at the copied commit passes here on the same core. It does not mean this code speaks the MIR. It was written for the core before the MIR, and part of it implements what has since left the core (Control, the split, conversion); sorting what is live, what is to be mended and what is retired comes after the move, from MOR's `docs/lead/removed-from-the-core.md`.

- **Run here, by the lead** (Rust 1.97.0): `cargo test --workspace --locked` in this repository: 50 test programs, 223 tests passed, 0 failed, 0 ignored.
- **The same ten crates run in MOR at the copied commit**, by the lead (`cargo test --locked -p` each of the ten): 50 test programs, 223 passed, 0 failed, 0 ignored. The two runs list the same test programs with the same counts, and the same 223 tests by name with the same results.
- **On GitHub** (`.github/workflows/rust.yml`, Dubsar's first workflow: the same command, and a build of the browser build for WebAssembly): run 48976711376 on commit `acaa649` (the branch as merged), success, both steps; before it, runs 48976347442 on `2aba885` and 48976087045 on `f8ef5ab`, success.
- **Not run:** the four rail tests in `retired/harness` (they need a regtest network and are retired); the TypeScript Modules' tests and the clients' use of the browser build, which come with step 4.

## The search before the push

The whole diff was searched for his personal name, keys, signing words, onion and server addresses and ports of running services.

- His name: none. Keys and signing words: none.
- An onion-shaped address in `relay/tests/address.rs` and `relay/tests/home.rs`: a made-up value. Its checksum was computed and does not hold, so it is no service's address. It stays.
- `home1.dubsar.org` and `home2.dubsar.org` in `modules/timestamp/README.md` and `retired/harness/README.md`: public site names. They were first replaced by placeholders, then restored byte for byte on his answer of 12 December (`docs/decisions.md`, "which addresses stay out of this repository").
- Everything else that matched is the loopback address with local test ports, `.example` names, and the package registries.

## What is next

Step 4: the clients, their checks, releases and the site, Kišib and Dub first. Before the release workflows are switched on, where releases publish and what `mor-site check` and Ummia's `check` compare against is to be proposed to the MOR lead; it may be his to decide.

## Changed in step 4, the same day: how the core is reached

Points 1, 3 and 4 above were undone in step 4 (`docs/move/step-4.md`), for a reason this step did not see. The clients check that the browser build comes out byte for byte the same on any machine, and the compiler writes each source file's path into that build. With the core fetched by cargo from git, its files sit under cargo's own folders and the bytes differ from MOR's released builds. So the core is now placed at `core/` by `scripts/place-mor.sh`, at the commit `MOR-REV` names, and every crate names it by the path it always did: the ten `Cargo.toml` are MOR's bytes again, `Cargo.lock` is MOR's less the harness's 24 lines, and the copied test helper is gone, since the placed core carries it. The checks of this step stand for the code as it was merged then; step 4's record gives the checks after the change.
