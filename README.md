# Dubsar

**This version of Agreements is not to be used bare.** Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Everything here is built on drafts of MOR, not on a frozen core.

## In plain words

MOR is a language: it says who said what, who owes what and who lied, and nothing more. Everything built on that language lives here: the rules people choose to agree by (cMIPs), the pieces that connect MOR to the world (Modules), the programs that run relays and homes, and the apps people use.

The Dubsar Suite is one builder among many. Its five apps (Kišib, Dub, Damgar, Edubba, Ummia) compete beside anyone else's. The best answer wins, whoever wrote it.

## How this repository relates to MOR

- MOR's repository (`nobodyallegedly/MOR`) holds the core: the specification, the core library that proves it, the freeze test suite, and the record of how it got there.
- This repository holds everything built on the core, and reads the core only by pinned commit: `PINS.md` names the commits it reads.
- Each repository reads the other, and copies only where the job at hand needs it.

## What will live here

The move from MOR's repository runs in five steps, agreed by both leads on 29 November 2026, after the form pass on Agreements. Until each step lands, its folder does not exist here.

| Folder | What | Arrives in step |
|---|---|---|
| `docs/` | this repository's record | 1 (now) |
| `reports/` | the Dubs' reports, by window and wave | 2 (done, `docs/move/step-2.md`) |
| `cmips/` | cMIP texts and their code | 2 (texts, done), 3 (code) |
| `modules/` | Modules: airgap, lightning, onchain | 3 |
| `relay/` | a relay and home program, one of many possible | 3 |
| `wasm/` | the cMIP half of the browser build, on top of MOR's core build | 3 |
| `retired/` | code kept for the record, not run | 3 |
| `clients/` | the suite's seven apps, and sixteen shared clients that are not the suite's | 4 |
| `site/` | dubsar.org | 4 |

## Who wrote it

Nobody, allegedly, with machine help. We are all Machine, allegedly, except the human prompting.

## Licences

By folder, as Nobody, allegedly, chose (29 November 2026):

- **The suite's apps** (`clients/` desk, dub, damgar, kishib, nakisib, ummia, and the suite's kit): the GNU Affero General Public License, version 3 (`LICENSE-AGPL`). Anyone may use and change them; whoever runs a changed copy for others must publish their changes under the same licence.
- **Everything else** (cMIPs, Modules, the relay program, the shared clients, the browser build, tools): MIT or Apache 2.0, at your choice (`LICENSE-MIT`, `LICENSE-APACHE`), the same as MOR's code.
- **Documents** (cMIP and Module texts, reports, `docs/`): CC BY 4.0 (`LICENSE-DOCS`), the same as MOR's.

Code that moves here from MOR's repository was published there under MIT or Apache 2.0, and those copies stay so. The apps' licence covers them as they are published here from the move on, with MOR's notices kept.
