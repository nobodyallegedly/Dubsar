# Working in this repository

Start with `PINS.md` (which MOR commits this repository reads), then `docs/decisions.md` (the current wish, at its top, and Dubsar's own record). The core is MOR's: read it in MOR's repository at the commits `PINS.md` names, with `docs/lead/principles.md` and `docs/lead/what-stands-now.md` there.

**Names.** Never write the author's personal name or nicknames in anything that enters this repository: files, commit messages, branch names, pull requests. Write "Nobody, allegedly".

**A thing built on the core starts in Dubsar's repository, never in MOR's.** Proposed by the leads on 29 November 2026; his answer: "If the line helps". MOR's own instructions carry the same line. cMIPs, Modules, relay and home programs, clients, their sites and workflows live here. MOR holds the core, what proves it, and the record.

- **His decisions.** MOR's `docs/decisions.md` records what Nobody, allegedly, decided about the core. This repository's `docs/decisions.md` records what he decided about Dubsar alone, by the same rules: exchanges read whole, his words quoted exactly (typos kept), never a sentence lifted out of one, what an exchange arrived at marked "to check", and any wording of a lead's labelled as that lead's. Everything else here is a proposal or a record of work, labelled with whose it is.
- **Questions for him** pass the MOR lead's gate first: apply MOR's `docs/lead/principles.md`; a question reaches him only if those lines cannot answer it, and it names the line it fails on. Everything else goes to the leads in a batch.
- **The core is never changed here.** If building exposes a flaw in a MIR, stop, name it plainly, and send it to the MOR lead through the Dubsar Suite lead as a finding.
- **Every cMIP** states the task it plugs into, carries the warning ("This version of agreements is not to be used bare. Big warning needs to be placed on it."), says it is built on a draft, not a frozen core, and keeps every stand-in in a file of its own, labelled, never folded into its text.
- **Used is not checked.** A count is not a check: say which, every time. Counts come from code that can be rerun.
- Rust for Modules, relay and home programs; TypeScript for clients.
- Nobody, allegedly, has no coding background: explain in plain language first, then precisely. One question at a time.

**What never enters this repository:** a private key, signing words or a key file; real money (test identities only, regtest or signet only); a server address, onion address or port of a running service; anything from the hosts' folders or the round's research copy on his machine, wholesale or in part, beyond counts and act ids already public. Before every push, check the diff for all of these and for his personal name. A public site name under `dubsar.org` (the reader, the apps' web clients, the homes) is not such an address: his answer of 12 December 2026, "Agreed", to the lead's reading (`docs/decisions.md`). What stays out is what is not meant to be public: an onion address, a raw server address, a port of a running service.

**Merging.** Work goes on a branch, as a draft pull request. The Dubsar Suite lead merges, without asking him, and tells him after: a cMIP or other text only once it is final by `docs/dubs/common.md`, its checks rerun by the lead; with green CI where CI exists. His words (30 November 2026): "You know what, merge without asking me" (earlier, 29 November: "The leads to the merging"; "Well, we always agree it’s time to merge. But I do not merge, Claude does"). No Dub and no session merges.
