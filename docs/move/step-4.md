# The move from MOR, step 4: the clients, their checks, the site's files

*The Dubsar Suite lead, 12 December 2026. A record of work. Done on the MOR lead's word of 12 December, 13:59: "Step 4 may start: Kišib and Dub first with what they share, then the rest, as you set out. Bring 4b (where releases publish; what the two checks compare against) before any release workflow is switched on." Nothing is removed from MOR by this step.*

## What came, and from where

From MOR's main at `1b9776242118dbbe368f9700e48461d80e878997`, the commit step 3 was copied from, byte for byte:

| Here | In MOR | Files | What |
|---|---|---|---|
| `clients/` | `clients/` | 765 | all 23 client folders: the suite's apps (Kišib, Dub, Damgar, Edubba in `desk/`, Ummia), the shared clients and libraries, the site and its gateway, the reader, the test services, Nakišib |
| `docs/dubsar.org/` | `docs/dubsar.org/` | 26 | the files of the site |
| `docs/move/workflows-from-MOR/` | `.github/workflows/` | 7 | MOR's main check and its six release workflows, kept and not switched on |
| `.github/workflows/nakisib.yml`, `suite-webkit.yml`, `site-webkit.yml`, `kishib-seal-macos.yml` | the same | 4 | MOR's other checks, each with one step added (below) |

And from MOR's branch `claude/dublaw-w3-clients-draft25` at `2bce1fd9`, never on main: 88 files, to `retired/dublaw-w3-clients-draft25/` (`retired/README.md`). They are the client code that step 2 left for this step.

**"Kišib and Dub first" could not be a smaller copy.** Traced by code over every import and path in the clients: between them, directly or through one another, Kišib and Dub reach every client folder but `nakisib`. All 23 came together. "First" means their tests green first (they were, in the first run), and first to be mended for the MIR.

## How the core is reached: changed from step 3

The clients check that the browser build comes out byte for byte the same on any machine, and that it is the one published; the compiler writes each source file's path into that build. With the core fetched by cargo from git (step 3), its files sit under cargo's folders and the bytes differ from MOR's. So:

- **`scripts/place-mor.sh`** places MOR's own files beside this repository's, at the commit the file `MOR-REV` names, refusing any other: `core/`, `spec/`, and three things under `docs/` that the clients read (`case-studies/`, `companions/`, `run-guide-draft-2.md`). None of it is committed here. Every crate and client names them by the paths it always did.
- **The ten crates' `Cargo.toml` are MOR's bytes again.** The root `Cargo.toml` is MOR's workspace less the harness; `Cargo.lock` is MOR's less the harness's 24 lines.
- **The copy of the core's test helper is gone:** the placed core carries it.
- **`core/` is not in `.gitignore`,** though it must never be committed: the reproducible-build test copies whatever git lists, ignored files left out, and must find the core. A step in `.github/workflows/rust.yml` fails if `core/`, `spec/` or MOR's two document folders are ever committed.

Cost: a fresh clone runs `sh scripts/place-mor.sh` once before anything builds.

## What was changed

Nothing in `clients/` or `docs/dubsar.org/`: every file is MOR's git blob at the commit. The workflows:

- **`.github/workflows/clients.yml`** is made from MOR's `test.yml` with three changes: MOR's files are placed first; the core's own tests and its two conformance-vector steps are left to MOR (the Rust step runs `cargo test --workspace --exclude mor-core --locked`); the retired harness's rail test is not run. It runs on every push.
- **The four other checks** have the placing step added after each checkout, and nothing else.
- **The release workflows are not switched on.** Where releases are published from the move on, and what `mor-site check` and Ummia's `check` compare against, is to be proposed to the MOR lead and may be his to decide.

## Checks

"Green" means: what passed in MOR at the copied commit passes here on the same core. MOR's own run at that commit (MOR run 48975478247, both jobs) is success. It does not mean the clients speak the MIR: they were built for the core before it.

The clients' tests cannot be run in the lead's container (no WebAssembly target for Rust, and none can be downloaded there), so GitHub's runs are the check for them.

- **Rust, run by the lead here**, with the core placed: 50 test programs, 223 passed, 0 failed; the same 223 tests by name and result as the ten crates run in MOR at the commit.
- **First run on GitHub** (commit `d114bfd`): clients run 48977533100, **failure**: 3 steps of 40 failed in the main job; the regtest job passed. Dub, Kišib and Damgar passed.
  - `clients/desk` (Edubba), about 25 tests: its agents read MOR's `docs/case-studies` and `docs/companions`, which were not placed. Mended: the script places them.
  - "Reproducible build of the display client", 2 tests: the copy the test makes had no core, because `core/` was ignored. Mended: `core/` is no longer ignored.
  - `clients/ummia`, one test ("acting as a collective from the identity panel"): the page had not yet shown "Collective" when the test read it. Nothing was changed for it; it passed in the next run. Recorded as a test that failed once here for no cause found; it passed in MOR's run at the same commit.
  - The same commit: rust run 48977533011, suite in WebKit run 48977533137, site in WebKit run 48977533108, all success.
- **Second run on GitHub** (commit `94faee2`): **clients run 48980258853, success**, 40 steps of 40 in the main job and 18 of 18 in the regtest job, the two reproducible-build steps among them; rust run 48980258863, success.
- **Third run on GitHub** (commit `932e24f`, the branch as merged, with this record and the retired client branch added): clients run 48982421388, success, both jobs; rust run 48982421412, success.
- **On main after the merge** (commit `c766c73`), all six checks, success: clients run 48984597029; rust 48984597031; suite in WebKit 48984596970; site in WebKit 48984597113; **nakisib run 48984597048** (Linux and Mac jobs, both success, a few minutes each: it did not hang); **kishib seal (macOS) run 48984597112**. The last two ran here for the first time: they run on main and on pull requests only. "Nakišib, with Kišib and real homes" hung MOR's Linux check twice in four days; by agreement with the MOR lead it keeps its own time limit and does not gate MOR's closing pull request until it has run clean several times in a row.

## The search before the push

His personal name: none. Keys: the only API-key-shaped strings are test values marked FAKE or made of one repeated letter. Onion addresses: one, a placeholder made of the alphabet. Raw addresses: the loopback address only. Public `dubsar.org` site names stand, by his answer of the same day (`docs/decisions.md`).

## What is next

1. Point b, with the MOR lead: where releases publish, what the two checks compare against.
2. The MOR lead changes MOR's workflow so that MOR's checks stop running the clients' tests, on his "Agreed" of 12 December, now that the run is named.
3. Step 5, MOR's closing pull request, on his word.
4. After the move: sorting what is live, what is to be mended and what is retired, from MOR's `docs/lead/removed-from-the-core.md`; Kišib and Dub first.
