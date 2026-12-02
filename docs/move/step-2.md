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
- The Dubs' older branches in MOR (waves one to three, and earlier), whose work sits under MOR's `docs/` and `clients/`, not under `reports/dubsar/` or `tools/`: 37 branches. Whether their texts (catalogues, research, constitutions) move as text now or with step 4 is asked of the MOR lead.

## Checks

Every file was copied byte for byte from the MOR blob named by its branch. The whole diff was searched for his personal name, keys, signing words, onion and server addresses and ports of running services: none. What matched were a placeholder onion address in a transport cMIP's own text, the loopback address in a runner cMIP's text, and a redaction pattern in a script.

## In MOR

Nothing is removed there until the closing pull request. The Dubs' wave-four draft pull requests in MOR can now be closed with a pointer to this repository: DubLaw 453, 454, 457, 462, 463, 464, 476, 477, 478, 484; DubPay 456, 465, 466, 467, 468, 469, 471; DubWeb 458, 459, 460, 461, 481.
