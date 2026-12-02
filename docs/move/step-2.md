# The move from MOR, step 2: text only

*The Dubsar Suite lead, 2 December 2026. A record of work. Done on the MOR lead's word of 2 December, 14:06: "The move, step 2: start. Text only, nothing kept back; MOR removes nothing until the closing PR, on his word." The five steps are in `README.md`.*

## What came, and from where

**The Dubs' wave-four work, from their draft pull requests' branches in MOR** (215 files, none on MOR's main; no path held different content on two branches):

- `reports/dubsar/<dub>/…` in MOR is `reports/<dub>/…` here.
- `tools/dublaw/…` and `tools/dubpay/…` keep their paths.

| MOR branch | Head read | Files under `reports/` and `tools/` |
|---|---|---|
| `claude/dublaw-w4-a-moot-pass` | `4328e94b` | 4 |
| `claude/dublaw-w4-b-ending-signatures` | `33616650` | 14 |
| `claude/dublaw-w4-c-clock` | `b58c0422` | 11 |
| `claude/dublaw-w4-d-keepers` | `7fc4dc2c` | 15 |
| `claude/dublaw-w4-e-buyer-spot` | `9e3a4f8b` | 12 |
| `claude/dublaw-w4-f-fork-resolver` | `4389da15` | 14 |
| `claude/dublaw-w4-g-cold-reread` | `1166feb5` | 5 |
| `claude/dublaw-w4-h-legs-reports` | `adfe0b16` | 16 |
| `claude/dublaw-w4-i-judge-contest-assent` | `6b2b52c0` | 15 |
| `claude/dublaw-w4-j-header-study` | `9b40d5af` | 4 |
| `claude/dubpay-constitution-draft-5` | `b6a4aa62` | 4 |
| `claude/dubpay-w4-contests-ioj4xg` | `f2a165a6` | 8 |
| `claude/dubpay-w4-header-study` | `dc69ed9a` | 3 |
| `claude/dubpay-w4-rail-and-sale-ijr6ff` | `04daad21` | 12 |
| `claude/dubpay-w4-referral-giahaa` | `27954b6e` | 7 |
| `claude/dubpay-w4-splits-6qv2ej` | `9b073664` | 12 |
| `claude/dubpay-w4-stand-ins` | `6b55efce` | 1 |
| `claude/dubpay-w4-venue-ueckw8` | `f2286ac0` | 9 |
| `claude/dubweb-w3-catalogue-v2` | `c494d6e5` | 22 |
| `claude/dubweb-w4-A-header-walk` | `6c7dad4e` | 3 |
| `claude/dubweb-w4-B-header-walk-2` | `8b3a640b` | 3 |
| `claude/dubweb-w4-C-referral-repost` | `d0392d3c` | 5 |
| `claude/dubweb-w4-D-warning-screen` | `091757f4` | 10 |
| `claude/dubweb-w4-E-header-study` | `9e85267d` | 6 |

A file present on several branches was taken once (the branches stack on each other); the count is per branch, so the column adds up to more than 215.

**The cMIP texts on MOR's main** (92 files, read at `8e3de0a5`): every `cmips/**/*.md`, at the same paths, with MOR's `cmips/README.md` kept as `cmips/README-from-MOR.md`. They were written on earlier drafts of the core, before round two, and have not been reread against Agreements draft 26 or Money draft 15: see `cmips/README.md`. Their code (the five crates) comes in step 3.

## What did not come in this step

- Code: the cMIP and Module crates, the relay program, the browser build's cMIP half (step 3); the clients, CI, releases and the site (step 4).
- From the Dubs' older branches (below): what is code under MOR's `clients/` (83 files on `dublaw-w3-clients-draft25`: the collective, desk and arbiter clients on draft 25), which waits for step 4.

## Checks

Every file was copied byte for byte from the MOR blob named by its branch. The whole diff was searched for his personal name, keys, signing words, onion and server addresses and ports of running services: none. What matched were a placeholder onion address in a transport cMIP's own text, the loopback address in a runner cMIP's text, and a redaction pattern in a script.

## In MOR

Nothing is removed there until the closing pull request. The Dubs' wave-four draft pull requests in MOR can now be closed with a pointer to this repository: DubLaw 453, 454, 457, 462, 463, 464, 476, 477, 478, 484; DubPay 456, 465, 466, 467, 468, 469, 471; DubWeb 458, 459, 460, 461, 481.

## Step 2, second part (2 December, on the MOR lead's word of 14:10): the Dubs' older texts

"Their texts (catalogues, research, constitutions) move now, as text, like step 2; what is code under clients/ waits for step 4. The same record and the same search before it lands."

81 files from 32 older Dub branches in MOR (waves one to three, the checks, DubPay's constitution drafts), none on MOR's main, byte for byte:

- `docs/dublaw/…` in MOR is `reports/dublaw/before-wave-4/…` here; `docs/dubpay/…` is `reports/dubpay/before-wave-4/…`; DubWeb's `out/research/…` is `reports/dubweb/before-wave-4/research/…`.
- One path held different content on two branches (`docs/dublaw/check/cold-check-draft-1.md`): both are kept, the second with its branch in its name.
- The five `dubsar-*` branches hold no text of a Dub (four add nothing that is not on MOR's main; one carries old spec and core files, MOR's own): nothing taken.

| MOR branch | Head read | Files taken |
|---|---|---|
| `claude/dublaw-k1-cold-check-f9llj2` | `03a5923c` | 1 |
| `claude/dublaw-k1-cold-check-fijwmg` | `72169631` | 1 |
| `claude/dublaw-research-l1-keepers-52zhpb` | `94a0ac96` | 1 |
| `claude/dublaw-research-l2-code-mc0bn7` | `c5abedc2` | 1 |
| `claude/dublaw-research-l3-xsqdfw` | `55920ccd` | 1 |
| `claude/dublaw-research-l4-collectives-gc7r7t` | `aeb5dbca` | 1 |
| `claude/dublaw-research-l5-ma5bfm` | `c903f53a` | 1 |
| `claude/dublaw-w2-catalogue` | `2f63b7c8` | 15 |
| `claude/dublaw-w3-catalogue` | `a2a034cc` | 3 |
| `claude/dublaw-w3-check` | `031d9e4b` | 11 |
| `claude/dublaw-w3-clients-draft25` | `2bce1fd9` | 2 |
| `claude/dubpay-c-records-and-way-out` | `6ef70a87` | 1 |
| `claude/dubpay-check-c3` | `bbb1ce9e` | 1 |
| `claude/dubpay-check-p4` | `1f557bd5` | 1 |
| `claude/dubpay-check-p4-clean` | `a077f770` | 0 |
| `claude/dubpay-check-w3c` | `a7992e60` | 3 |
| `claude/dubpay-check-w3f` | `5ffcfb6a` | 1 |
| `claude/dubpay-constitution-draft-2` | `c7102fac` | 1 |
| `claude/dubpay-constitution-draft-4` | `3fa8c384` | 4 |
| `claude/dubpay-fix-report-key` | `9c463d6a` | 3 |
| `claude/dubpay-payment-failures-pj3w1a` | `835992ab` | 1 |
| `claude/dubpay-research-money-testing` | `2c0ca677` | 1 |
| `claude/dubpay-research-spec-process` | `dbbb909a` | 1 |
| `claude/dubpay-w2-features` | `631976ed` | 3 |
| `claude/dubpay-w2-listing` | `776bf4b8` | 4 |
| `claude/dubpay-w3-catalogue` | `bd9008ea` | 4 |
| `claude/dubpay-w3-catalogue-v2` | `e5a019b8` | 5 |
| `claude/dubpay-w3-slice` | `666a19b6` | 5 |
| `claude/dubweb-feed-discovery-catalogue-1172au` | `90e1eb02` | 1 |
| `claude/dubweb-open-books-migration-wb6xoj` | `63103f28` | 1 |
| `claude/dubweb-trust-safety-research-z4ah95` | `7d4335f4` | 1 |
| `claude/dubweb-unified-design-y5w2ha` | `d539ec53` | 1 |

**The same search:** his personal name, keys, signing words, onion and server addresses, ports of running services: none. Numbers that look like ports in the catalogue listings are positions in a feed's order, read in their lines. The listings (`listing-*.json`, `catalogue-*.json`, `apps-inventory.json`) are the catalogue scripts' output over the round's acts: act ids, positions, identities and window names, as already public on MOR's branches; no act's content, no key.

## A mend, 2 December, 16:15

The move kept every file byte for byte, so the 24 checkers under `tools/dublaw/launch-set/` and `tools/dubpay/wave-4/` still looked for their vectors under MOR's `reports/dubsar/…`, which is `reports/…` here: each ran only when handed its file. Found by DubPay. Mended by the lead: in those 24 files, `reports/dubsar/` now reads `reports/`, and nothing else is changed; every one then runs from the repository's root with no argument and exits clean (24 of 24). The texts under `reports/` still name MOR's paths where they did, as records of where they were written.

