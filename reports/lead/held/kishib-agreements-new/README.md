# Kišib and the new Agreements acts: the files, held

*Taken by the Dubsar Suite lead on 28 December 2026 from MOR's branch `claude/verifier-3` at commit `c625dd77` (14 December 2026), byte for byte, as wave 0 of `docs/plan.md` prepares wave 1's Kišib (item 2). They are held here, not built: they were written on Agreements draft 25 in encoding 2 and call eight functions of a browser build that exists on that branch only, not at the pin `PINS.md` names. Nothing here enters `clients/kishib/` before the pin. The reading of them is `reports/lead/notes/2026-12-28-kishib-reading-note.md`.*

Why taken now: MOR closed everything of Dubsar's that had been carried here (his word of 27 December, in MOR's ledger), and the branches wait for his hand to be deleted. These files were on none of the closed pull requests, but they live on one branch of MOR's, and wave 1 needs them.

| File here | On the branch | sha256 (first 16) | What it is |
|---|---|---|---|
| `agreements.ts` | `clients/kishib/src/agreements.ts` (new) | `0b7ce8b1b81cd28d` | the builder, the check before and after signing, the grammar's lines, the screen |
| `agreements-cli.ts` | `clients/kishib/src/agreements-cli.ts` (new) | `2fccc9d43f383821` | `mor-kishib agreements specs \| build \| check \| sign` |
| `agreements-new.test.ts` | `clients/kishib/test/agreements-new.test.ts` (new) | `ad420c15ffbd1dd8` | every valid and invalid vector of encoding 2 through the runner and the command line |
| `runner.ts.patch` | `clients/kishib/src/runner.ts` | `fb722133b3ff9a6c` | the diff from the pin (`1b977624`) to the branch: the agreements kind, the check in `ask`, `postcheck` in `sign` (+72 −6) |
| `runner-read.ts.patch` | `clients/kishib/src/runner-read.ts` | `8f064e048052af83` | `readRequest`: `agreements`, `held`, `termsWords` (+15 −1) |
| `cli.ts.patch` | `clients/kishib/src/cli.ts` | `9c2d3047b6c92449` | the `agreements` command wired in (+10) |
| `README.md.patch` | `clients/kishib/README.md` | `f2ea74e114706f93` | the section "The new Agreements acts" (+22) |
| `report-2026-11-15.md` | `docs/kishib-agreements-new-report.md` | `f087b5f57994ad42` | the session's report, second edition, 15 November 2026 |

Dubsar's `clients/kishib/src/runner.ts`, `runner-read.ts`, `cli.ts` and `README.md` are byte for byte the pin's, so each patch applies to them cleanly: the patches carry the paths `clients/kishib/...`, the same in both repositories, and apply from Dubsar's root with `git apply <patch>` (checked with `git apply --check` on 28 December).

The eight functions of MOR's browser build these files call, none at the pin: `agreementsNewSpecs`, `agreementsNewTermsPayload`, `agreementsNewStatementPayload`, `agreementsNewReportPayload` (makers and readers, which the MOR lead said may return to MOR's build when asked), and `agreementsNewCheck`, `agreementsNewCheckHeld`, `agreementsNewQuestions`, `agreementsNewAsk` (computing functions, which stay out of MOR's build and are Dubsar's to carry): `reports/lead/notes/2026-12-17-for-the-next-pin.md`.
