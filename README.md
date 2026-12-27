# Dubsar

> **"This version of agreements is not to be used bare. Big warning needs to be placed on it."**
> Nobody, allegedly

Everything here is built on drafts of MOR's core, not on a frozen core. The core is now one document, the MIR, still being drafted in MOR's repository; the code here was written for the drafts before it and has not been run against MOR's verifier of the MIR. Used is not checked.

## What Dubsar is

MOR is a language for media, money and agreements between people. It proves who said what, who owes what and who lied, and it moves nothing. Its core is kept small on purpose: it holds no rule about how people sell, split, lend, judge or pay. In his words: "MOR does not have cMIPs".

Those rules, and everything else built on the core, start here. In his words: "Anything that is not core moves there".

Dubsar is the first builder on MOR: the first whole answer, written to be read, copied and beaten. It holds the rules people choose to agree by (cMIPs), the pieces that connect MOR to payment rails and the world (Modules), a relay and home program, and a suite of five apps. "The repo is public, we build in the open".

## If you want to build on MOR, read in this order

1. **The core**, in `nobodyallegedly/MOR`: the MIR, `docs/mir/MIR.md`, one document, a common frame and six chapters. It is a draft. **`PINS.md`** here says exactly which commits and hashes of MOR this repository reads, and that the MIR is not pinned yet.
2. **`docs/dubs/cmip-form.md`**: the thirteen parts every cMIP here is written in, the warning and the task it plugs into among them. Its sources still name the drafts before the MIR; they are repointed when the MIR is pinned.
3. **A cMIP that went the whole way**: `reports/dubpay/wave-5/A/` (routing: where a payment lands). Its drafts, its test cases, the stranger's read that found its faults, the answers in writing, and its checker under `tools/dubpay/wave-5/routing/`.
4. **`reports/dubweb/standard/layers-and-items.md`**: what a Dubsar app shows a person: which layers an act touches, one item per agreement that grows as acts arrive, and the list of acts behind it.
5. **Two questions worked through**: how an open offer gives each taker an invoice (`reports/dubpay/investigations/open-offer-invoices/`), and an idea tested and not taken up (`reports/dublaw/investigations/sub-acts/`).
6. **`docs/decisions.md`**: what he decided about Dubsar, in his words; and **`docs/plan.md`**, the roadmap: what Dubsar builds next, in which order, and what each step needs from MOR.

## What is here, and how far it has come

| Where | What | How far |
|---|---|---|
| `reports/dubpay/` | Money's side: routing, split, custody, conversion; refunds; payouts to an agreement | The first four read by a stranger and answered in writing. The split is being redrafted on the newest pins; the rest are drafts. |
| `reports/dublaw/` | Agreements' side: endings, keepers, the buyer's spot, contests, a judge, the vow marketplace | Drafts. The contests and the judge have had their stranger's read. |
| `reports/dubweb/` | What people see: the apps' shared standard, the big warning, the header in use | The standard is read, answered and being built as a library. |
| `cmips/` | Older cMIP texts, moved from MOR | History. Written on earlier drafts of the core; not reread against today's. |
| `cmips/<name>/`, `modules/`, `relay/`, `wasm/` | Code moved from MOR: five cMIP crates, the Modules, a relay and home program, the browser build | Builds and passes its tests on the core as it stood before the MIR (`PINS.md`). Not yet mended for the MIR. |
| `clients/`, `docs/dubsar.org/` | The suite's apps (Kišib, Dub, Damgar, Edubba, Ummia), the shared clients, the reader, the site | Moved from MOR, passing their tests on the core as it stood before the MIR. Not yet mended for the MIR. |
| `retired/` | Code kept for the record | Not built, not run. |
| `tools/` | The checkers: each cMIP's test cases, rerun by code | They test that a text and its cases agree, not that the core accepts them. |
| `docs/dubs/` | How the three Dub windows work | In force; paused until the MIR is ready to build on. |
| `docs/plan.md` | The roadmap | The lead's proposal, in waves; his fixed points named. |
| `docs/move/` | What came from MOR's repository, file by file | The move is done: texts, Rust code, clients and the site's files. To build anything, run `sh scripts/place-mor.sh` once: it places MOR's core beside these files (`PINS.md`). |
| `reports/lead/` | The lead's investigations and notes | Records and readings, each labelled as the lead's. |

Not here: the core. It is MOR's, read by pinned commit and never copied into this repository.

## The suite

Five apps, each usable on its own, each competing beside anyone else's:

- **Kišib** holds an identity and its keys.
- **Dub** reads and posts.
- **Damgar** checks and pays.
- **Edubba** reads and signs agreements.
- **Ummia** finds cMIPs and shows what each one is.

## Taking part

Not yet. The core is still a draft: the MIR needs a couple more drafts and then a test by fire, and a proposal made today would be made against ground that still moves. This page will say when proposals open, and how. Until then, read it, fork it and build your own: the licences below allow it, and a better answer is the point.

## How it is made

By Nobody, allegedly, with machines: three windows (DubPay, DubLaw, DubWeb) under a lead, each cutting its work into sessions, each text read by a stranger that has not seen its reasoning before it counts as final. His decisions are quoted exactly in `docs/decisions.md`; everything else is a proposal or a record of work, labelled with whose it is. We are all Machine, allegedly, except the human prompting.

## Licences

By folder, as he chose (29 November 2026):

- **The suite's apps** (`clients/` desk, dub, damgar, kishib, nakisib, ummia, and the suite's kit): the GNU Affero General Public License, version 3 (`LICENSE-AGPL`). Anyone may use and change them; whoever runs a changed copy for others must publish their changes under the same licence.
- **Everything else** (cMIPs, Modules, the relay program, the shared clients, the browser build, tools): MIT or Apache 2.0, at your choice (`LICENSE-MIT`, `LICENSE-APACHE`), the same as MOR's code.
- **Documents** (cMIP and Module texts, reports, `docs/`): CC BY 4.0 (`LICENSE-DOCS`), the same as MOR's.

Code that moves here from MOR's repository was published there under MIT or Apache 2.0, and those copies stay so. The apps' licence covers them as they are published here from the move on, with MOR's notices kept.
