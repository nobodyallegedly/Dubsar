# Ummia: the feature inventory, screen by screen

DubWeb, preparation wave of 27 December 2026 (Dubsar's `docs/plan.md`, wave 0). A record of work by a DubWeb session, not a decision.

- **Read, not run.** Every row was read from the code of Dubsar's main at `279603705aae5c26fe1e18ef9580a5b1c8620d5a`, with MOR's core placed at `MOR-REV` (`1b9776242118dbbe368f9700e48461d80e878997`) by `scripts/place-mor.sh`. Nothing of the app was built or run.
- **Counts by the script** (`reports/dubweb/prep/count.py`, from branch `claude/dubweb-prep-prompts`), under Counts below.
- **Not matched against MOR's removal list.** That is done later, at the pin, not here.

## Plain words first

**What Ummia is.** Ummia is the developers' app of the Dubsar Suite, the Development layer's. You bring an identity you already have (Ummia never makes one); then you look at what developers published on the relays you name (specifications, releases, MIPs, cards), discuss MIP drafts and send bug reports, publish releases of code and cMIPs or Modules (the hash shown before anything is signed) with their cards, and choose which specifications every app may use: your accepted list, sealed to you. It runs as a program on a computer, its page paired to it in the browser; a web client runs it in the browser, for testing only.

**Its screens, in the order a person meets them** (one table each, 59 in all):

- Starting: the command line (Table 1), Pair this browser (2), First, an identity (3); the status note (4), a signing key changed elsewhere (5), the rules line under the top (6); the four tiles with the top bar (7).
- **Look**: its column (8), The feed (9), A specification’s page (10), One specification’s acts (11).
- **Discuss**: its column (12), MIP drafts (13), Start a MIP (14), Discussions (15), the Reply dialog (16), Bug reports (17).
- **Publish**: its column (18), Who acts (19), A release (20), the anchor form under a release (21), A cMIP or Module (22), the card dialog, Its card or A later card (23), Anchoring (24), Published here (25).
- **Choose**: its column (26), Rules I follow (27), Accept by hash as a dialog (28) and as a part (29), Add to accepted list (30), Ummia’s own rules (31).
- **The identity panel** (32), the identity's menu Its settings (33) and its dialogs (34 to 38), Relays (39), Bring an identity (40), Use one from Kišib (41).
- **The kit's pieces**: Contacts (42) and its two dialogs (43, 44), the contacts picker (45), the ID and hash buttons (46); the act card with its two menus (47) and the dialogs they open (48 to 56); the frame around every dialog (57).
- Kišib’s panel, program only (58); the web client's banner (59).

**How many rows.** 342, one per thing a person can do, as the script counts them (Counts).

**What I could not follow to its act, and why.** Most rows end where the code says what is signed, sealed or sent. A few do not: the act type of the negotiation message sent for a collective's release and of the anchor's draft for Damgar (their libraries were read only at the call); which draft of a cMIP an act follows where the code names one draft and `cmips/` holds later ones; one rule number the code cites that heads another rule in the placed text (Agreements rule 58); an extension's layer ticks against the README's new layer numbers; and what only running would show (the web client's failures, a path the code seems never to reach). Each is under Open, with what I looked at.

**How to read the tables.**

- Columns, in this order: `#` (one numbering across the file) · Screen · What the person sees · Handler · What it does · Act made or read · cMIP or Module · Core text and rule (MOR-REV) · Code · Notes.
- *Handler* is written as the code writes it: a `data-action` value, a form id (with the field's name for a field), a menu key, a `data-*` attribute with its prefix (with its value in brackets where that is what tells two apart), or a kit export (`say`, `fold`, `openSlot`). Two forms have no id and are named by their class: `form.mip-text`, `form.anchor`.
- *Code*: Ummia's files are named from `clients/ummia/src/` (`page/ui.ts`, `ummia.ts`); the kit's from `clients/` (`kit/src/dom.ts`). `page/ui.ts` click (`x`) and submit (`x`) are the page's two listeners, at the case for `x`; `ops.ts:run` passes every operation (op) to the `Ummia` method named.
- *Core text and rule (MOR-REV)*: the texts placed in `spec/`: Identity draft 16 is `spec/MIR-identity-draft-16.md`, Text draft 11 `spec/MIR-text-draft-11.md`, Envelopes draft 12 `spec/MIR-envelopes-draft-12.md`, Money draft 14 `spec/MIR-money-draft-14.md`, Agreements draft 24 `spec/MIR-agreements-draft-24.md`, Development draft 12 `spec/MIR-development-draft-12.md`, the MICS document `spec/02-MOR-MICS-v37.md`. A rule is given only where the code or the README names one; I checked that the number heads a rule in the placed text, and say so where it heads another. Otherwise the cell gives the layer and type the act's own fields name, or "none named".
- *Notes*: "Program only" where the web client lacks it; "Kit" where the kit draws it; "README says …" where the README's claim differs from the code, which wins; "as read" where only running would tell.
- The program's local address and port, which the code and its help show, are written `<address>` or left out.
## The screens

*Table 1. command line (`src/cli.ts`, program only): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 1 | command line | `mor-ummia open [--dir DIR] [--port N] [--regtest RUN_DIR]` | `open` | Starts the program if it is not running and opens its page in the browser, paired by a one-time link; with `--regtest`, remembers the regtest run whose chain it follows to check anchors. | nothing on MOR (starts a local program; writes the folder, default `~/mor-ummia`) | `clients/desk` (`openProgram`); `clients/damgar/src/chain.ts` (`rememberRegtest`) | none named | `cli.ts:main`; desk `openProgram`; damgar `chain.ts:rememberRegtest` | Program only. The help names a default port and the page's local address; neither is written here (`<address>`). |
| 2 | command line | `mor-ummia run [--dir DIR] [--port N] [--regtest RUN_DIR]` | `run` | Runs the program in the foreground and prints where its page is. | nothing on MOR (serves the page on this machine only) | `src/server.ts` (`serve`, desk `serveLocal`); `clients/damgar/src/chain.ts` (`chainFrom`) | none named | `cli.ts:main`; `server.ts:serve` | Program only. Stops on SIGTERM or SIGINT. |
| 3 | command line | `mor-ummia stop [--dir DIR]` | `stop` | Stops the running program. | nothing on MOR | `clients/desk` (`stopProgram`) | none named | `cli.ts:main`; desk `stopProgram` | Program only. |
| 4 | command line | `mor-ummia check URL [--built DIR]` | `check` | Fetches each file of the web client as a server serves it and compares it byte for byte with the release in `built/`; prints `SAME: …` or one `DIFFERS  …` line per file. | nothing on MOR (fetches the web client's files from the address given) | none (`src/web/released.ts`, `WEB_FILES`) | none named | `cli.ts:check`, `cli.ts:main` | Program only. README: "`node --import tsx src/cli.ts check URL` says SAME". |
| 5 | command line | (no command, or any other word) | `HELP` | Prints the help text. | nothing on MOR | none | none named | `cli.ts:main` (`default`) | Program only. The help opens "TEST IDENTITIES ONLY, until MOR is frozen; regtest or signet only." |

*Table 2. Pair this browser (program only): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 6 | Pair this browser | the page opened by `open`, its address ending `#pair=…` (a one-time link) | `#pair=` | Pairs this browser by itself with the code in the link, then shows the app. | nothing on MOR (the program keeps the browser's pairing key) | `clients/collective/src/access.ts` (`Access.pair`) | none named | `page/app.ts` (start); `server.ts` api `pair` | Program only. If already paired or the code was spent, the page says which. |
| 7 | Pair this browser | field with placeholder "XXXXX-XXXXX-XXXXX-XXXXX" | `pair-code` | Takes a pairing code the program gave. | nothing on MOR | none | none named | `page/view.ts:pairing` | Program only. |
| 8 | Pair this browser | "Pair" | `pair` | Sends the code with the label "this browser"; the program pairs it, and the app is shown. | nothing on MOR (the program keeps the pairing; every later request is signed by the paired browser with Ummia's domain line) | `clients/collective/src/access.ts` (`Access.pair`); desk `serveLocal` | none named | `page/app.ts` (submit listener); `server.ts` api `pair` | Program only. `ui.ts` leaves this form to `app.ts` (`if (fid === 'pair') return`). The page also shows an error where the browser refuses to keep a pairing key off the machine itself. |

*Table 3. First, an identity (the first screen, while no identity is held): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 9 | First, an identity | "Bring one" | `data-add` (`bring`) | Shows the bring form under the heading. | nothing on MOR | none | none named | `page/view.ts:firstScreen`; `page/ui.ts:addPart` | Program and web client. Its line: "its ID and its signing key’s words (Ummia never makes one)". |
| 10 | First, an identity | "Use one from Kišib" | `data-add` (`kishib`) | Shows Kišib's runner part, reading the runner's state on this computer (op `runner`). | reads: Kišib's runner on this computer; nothing on MOR | `clients/dub/src/runner.ts` (`RunnerLink`); the runner cMIP | none named | `page/ui.ts:addPart`, `page/ui.ts:runnerPart`; `ummia.ts:Ummia.runnerState` | Disabled in the web client (`empty: web`): "Kišib’s runner is in the computer’s program only". |
| 11 | First, an identity | "Its ID (mid1…, or its hexadecimal)" | `bring` (field `id`) | Takes the identity's ID. | nothing on MOR (typed) | none | none named | `page/view.ts:bringForm` | Program and web client. |
| 12 | First, an identity | "Its signing key: its 24 words, or its string (morsk1…), as you wrote it down" | `bring` (field `words`) | Takes the signing key as 24 words or as a `morsk1…` string; a copying mistake in the string is caught. | nothing on MOR (typed; never sent anywhere) | `modules/carry/src/string.ts` (`fromCarried`) | none named | `page/view.ts:bringForm`; `ummia.ts:Ummia.bring` | README, round 9 (F411): "the same key either way". In the web client the key is kept in the browser's storage (`src/web/keep.ts`, IndexedDB "ummia"). |
| 13 | First, an identity | "An address where it is found (one of its homes)" (placeholder "https://") | `bring` (field `address`) | Takes one home of the identity, where its chain is read. | nothing on MOR (typed) | none | none named | `page/view.ts:bringForm` | Program and web client. |
| 14 | First, an identity | "Relays, one per line, if it names none" | `bring` (field `relays`) | Takes the relays to use when the identity names none. | nothing on MOR (typed; kept in settings) | none | none named | `page/view.ts:bringForm` | Program and web client. |
| 15 | First, an identity | "Bring it" | `bring` | Op `bring`: reads the identity's chain at the address given, checks the key is its current signing key, keeps the identity and its settings in the local store, then shows its ID whole with Copy ID and Share your ID link. | reads: the identity's chain acts at the home given (`lookCurrent`, `servedChain`, `carriedKey`); makes: nothing; writes the local store | `modules/carry/src/string.ts` (`fromCarried`); `clients/dub/src/carryin.ts` | Identity draft 16 (the identity chain); the code names Identity rule 35 in its warning on one line per device (`LINE_SAY`) | `page/ui.ts` submit (`bring`); `ops.ts:run`; `ummia.ts:Ummia.bring` | Program and web client. Warns where the identity has no encryption key (`NO_KEY_SAY`). Bringing an identity already held renews its key (`Ummia.renewHeld`). |
| 16 | First, an identity | "Ask Kišib to pair" | `runner-pair` | Op `runner pair`: asks Kišib's runner for a pairing code, shown to approve in Kišib. | nothing on MOR (a link to Kišib's runner on this computer) | `clients/dub/src/runner.ts` (`RunnerLink`); the runner cMIP (`cmips/cmip-runner-draft-2.md` named at the head of `runner.ts`) | none named | `page/ui.ts` click (`runner-pair`); `ummia.ts:Ummia.runnerPair` | Program only (`runnerForm`). `runner.ts` also cites the runner cMIP's draft 4; `cmips/` holds drafts 1 to 6. |
| 17 | First, an identity | "I approved it in Kišib" | `runner-look` | Reads the runner again (op `runner`) and lists the identities Kišib offers. | reads: Kišib's runner on this computer; nothing on MOR | `clients/dub/src/runner.ts` | none named | `page/ui.ts` click (`runner-look`), `page/ui.ts:runnerPart`; `ummia.ts:Ummia.runnerState` | Program only. |
| 18 | First, an identity | "Use it" / "Use it here" | `data-runner-take` | Op `runner take`: reads the identity's chain at its homes and keeps it with no signing key: Kišib signs for it. | reads: the identity's chain acts at its homes (`lookUp`, `servedChain`); makes: nothing; writes the local store | `clients/dub/src/runner.ts` | Identity draft 16 (the identity chain) | `page/ui.ts` click (`data-runner-take`); `ummia.ts:Ummia.runnerTake` | Program only. "Use it here" where the identity is not yet held. |
| 19 | First, an identity | "?" beside "Kišib keeps the identity’s signing key on this Mac; Ummia holds none." | `say` (kit) | Opens the explanation. | nothing on MOR | none | none named | `page/view.ts:runnerForm`; `kit/src/html.ts:say` | Program only. |

*Table 4. status note (the line that says what was done or what went wrong): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 20 | status note | "×" (Close) | `status-close` | Closes the note. | nothing on MOR | none | none named | `page/ui.ts:say`, click (`status-close`) | Program and web client. |
| 21 | status note | "×" on a kit status line | `data-k-status-close` | Closes a status line that has no close of its own. | nothing on MOR | kit `attachClosing` | none named | `kit/src/dom.ts:attachClosing` | Kit; Ummia's own note carries `status-close`, so this one shows only where the kit draws a status line. |

*Table 5. a signing key changed elsewhere (kit pop-up, and the line it leaves): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 22 | a signing key changed elsewhere | the pop-up "… : a signing key changed elsewhere", shown by itself | `keyChanged` (kit) | Op `check`: reads the identity's chain at its homes; where its signing key is no longer current, says so and offers the renew form. | reads: the identity's chain acts at its homes (`current`) | none | Identity draft 16 (a rotation of the signing key) | `page/ui.ts` (op `check`, `keyChanged`); `ummia.ts:Ummia.check` | Program and web client. Says `SPENT_SAY`: this app signs nothing more with the old key. |
| 23 | a signing key changed elsewhere | "The new signing key: its 24 words, or its string (morsk1…)" | `renew` (field `words`) | Takes the new signing key. | nothing on MOR (typed) | `modules/carry/src/string.ts` (`fromCarried`) | none named | `page/view.ts:renewForm` | Program and web client. |
| 24 | a signing key changed elsewhere | "Use the new words" | `renew` | Op `renew`: checks the new key against the identity's chain at its homes and keeps it in place of the old one. | reads: the identity's chain acts at its homes; makes: nothing; writes the local store | `modules/carry/src/string.ts` (`fromCarried`) | Identity draft 16 (a rotation of the signing key) | `page/ui.ts` submit (`renew`); `ummia.ts:Ummia.renew`, `Ummia.renewHeld` | Program and web client. |
| 25 | a signing key changed elsewhere | "×" (Close) | `data-k-close` | Closes the pop-up and leaves a line under the top. | nothing on MOR | kit `openConfirm` | none named | `kit/src/dom.ts:keyChanged`, `openConfirm` | Kit. |
| 26 | a signing key changed elsewhere | "Give the new words" (on the line left under the top) | `data-k-keychanged` | Opens the pop-up again. | nothing on MOR | kit `keyChanged` | none named | `kit/src/dom.ts:keyChanged` | Kit. |

*Table 6. the rules line under the top (kit): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 27 | rules line | "Rules I follow" (on the line naming the rules not followed yet) | `data-k-rules-ask` | Opens Choose › Ummia’s own rules. | nothing on MOR | kit `rulesAsk`; `kit/src/engine/rules.ts` | Development draft 12, rule 10 (named in `rules.ts`: an act under a rule not followed is unknown) | `page/ui.ts` (`rulesAsk`, `go('choose','ummia-rules')`); `kit/src/dom.ts:rulesAsk` | Program and web client. Shown while a rule Ummia runs is on neither the identity's list nor approved in Ummia. |

*Table 7. the four tiles (home, with the top bar): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 28 | the four tiles | "☰ Contacts" (top left) | `data-k-open` (`contacts`) | Opens the Contacts panel. | reads (when opened): the identity's sealed contacts at its homes (op `contacts`) | kit `contactsButton`, `attachContacts`; people cMIP | none named | `page/view.ts:topBar`; `kit/src/ids.ts:attachContacts` | Program and web client. |
| 29 | the four tiles | Ummia's mark (title "The four tiles") | `home-tiles` | Goes back to the four tiles. | nothing on MOR | none | none named | `page/view.ts:topBar`; `page/ui.ts` click (`home-tiles`) | Program and web client. |
| 30 | the four tiles | tab "Look" / "Discuss" / "Publish" / "Choose" | `data-tab` | Opens that tile's first part. | nothing on MOR (each part reads what it shows) | none | none named | `page/view.ts:topBar`; `page/ui.ts` click (`data-tab`), `go` | Shown once a tile is open. |
| 31 | the four tiles | the identity button (top right: its names and short ID) | `data-k-open` (`identity`) | Opens the identity panel. | nothing on MOR | kit `meButton`, `identityPanel` | none named | `page/view.ts:topBar`; `page/ui.ts:openIdentityPanel` | Program and web client. Shows "Collective" or its name while acting for one. |
| 32 | the four tiles | tile "Look": "One feed: point at a relay, an ID, your contacts or a release; filter by releases, cMIPs, Modules, xtypes, extensions." | `data-k-tile` (`look`) | Opens Look at The feed. | nothing on MOR | kit `tiles` | none named | `page/view.ts:home`; `page/ui.ts` click (`data-k-tile`) | Danger mark 1. |
| 33 | the four tiles | tile "Discuss": "MIP drafts, their discussion, bug reports and answers." | `data-k-tile` (`discuss`) | Opens Discuss at MIP drafts. | nothing on MOR | kit `tiles` | none named | `page/view.ts:home`; `page/ui.ts` click | Danger mark 1. |
| 34 | the four tiles | tile "Publish": "Releases of code, cMIPs and Modules, the hash first, and their cards; anchoring, paid in Damgar." | `data-k-tile` (`publish`) | Opens Publish at A release. | nothing on MOR | kit `tiles` | none named | `page/view.ts:home`; `page/ui.ts` click | Danger mark 2. |
| 35 | the four tiles | tile "Choose": "The accepted list, by layer: what every app may use." | `data-k-tile` (`choose`) | Opens Choose at Every layer. | nothing on MOR | kit `tiles` | none named | `page/view.ts:home`; `page/ui.ts` click | Danger mark 2. |
| 36 | the four tiles | "?" beside the test-only line | `say` (kit) | Opens the explanation of "test identities only". | nothing on MOR | none | none named | `page/view.ts:home` (`say(TEST_ONLY…)`) | Program and web client. |
| 37 | the four tiles | "What is MOR?" | `data-k-mor` | Opens dubsar.org's front page in a new tab. | nothing on MOR | kit `whatIsMor` | none named | `kit/src/html.ts:whatIsMor` | A link, not a button. |
| 38 | the four tiles | (the open tile and part are kept for this browser tab) | `ummia:at` | Reopens the same tile and part after a reload. | nothing on MOR (session storage) | none | none named | `page/ui.ts` (sessionStorage `ummia:at`) | Not a control; listed because it changes what the person meets. |
| 39 | the four tiles | "← Back" (on a phone, above a part) | `data-k-back` (`column`) | Goes back from a part to its tile's column. | nothing on MOR | kit `attachColumn` | none named | `kit/src/dom.ts:attachColumn` | Kit; narrow screens only. |

*Table 8. Look (its column): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 40 | Look | "The feed" | `data-k-col` (`feed`) | Opens The feed. | nothing on MOR (the part reads what it shows) | kit `opened`, `attachColumn` | none named | `page/view.ts:column`; `page/ui.ts` (`attachColumn`) | Program and web client. |
| 41 | Look | "A specification’s page" | `data-k-col` (`page`) | Opens the form that finds a specification's page by its hash. | nothing on MOR | kit `opened` | none named | `page/view.ts:column`, `pageForm` | Program and web client. |
| 42 | Look | "One specification’s acts" | `data-k-col` (`acts`) | Opens the plain look-up of one specification's acts. | nothing on MOR | kit `opened` | none named | `page/view.ts:column`, `actsForm` | Program and web client. |
| 43 | Look | each saved point by its label, under "Saved" | `data-k-col` (`saved:<key>`) | Opens The feed pointed and filtered as saved, with its label and "Remove this point". | nothing on MOR (settings of this app) | kit `opened` | none named | `page/view.ts:column`; `page/ui.ts` (`attachColumn`) | Program and web client. |
| 44 | Look | "None yet" (under "Saved", while none is saved) | `data-k-col` (`saved-none`) | Opens "Saved points": how to save one ("Save this point", or "Follow their releases" in a signer's menu). | nothing on MOR | kit `opened` | none named | `page/ui.ts:partHtml` | Program and web client. |

*Table 9. The feed (Look): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 45 | The feed | Point at: "a relay" (the relay's name once pointed) | `data-k-point` (`relay`) | Points the feed at one relay, chosen in the field below. | nothing on MOR until Look runs | kit `pointRow` | none named | `page/view.ts:lookHead`; `page/ui.ts` click (`data-k-point`) | Program and web client. |
| 46 | The feed | Point at: "a single ID" | `data-k-point` (`id`) | Points the feed at one signer, typed or picked from Contacts. | nothing on MOR until Look runs | kit `pointRow` | none named | `page/view.ts:lookHead`; `page/ui.ts` click | Program and web client. |
| 47 | The feed | Point at: "my contacts" | `data-k-point` (`contacts`) | Points the feed at the people in the one contacts list. | nothing on MOR until Look runs | kit `pointRow`; people cMIP | none named | `page/view.ts:lookHead`; `page/ui.ts` click | The field says "the people you follow (the one contacts list, the same in every app)". |
| 48 | The feed | Point at: "a release" | `data-k-point` (`release`) | Points the feed at one release's line, and filters by releases. | nothing on MOR until Look runs | kit `pointRow` | none named | `page/view.ts:lookHead`; `page/ui.ts` click | Program and web client. |
| 49 | The feed | Filter by: "releases" | `data-k-filter` (`releases`) | Shows or hides releases. | nothing on MOR until Look runs | kit `pointRow` | none named | `page/view.ts:lookHead` (`FILTER_CHIPS`); `page/ui.ts` click (`data-k-filter`) | On at first. |
| 50 | The feed | Filter by: "cMIPs" | `data-k-filter` (`cmips`) | Shows or hides cMIPs. | nothing on MOR until Look runs | kit `pointRow` | none named | `page/view.ts:lookHead`; `page/ui.ts` click | On at first. |
| 51 | The feed | Filter by: "Modules" | `data-k-filter` (`modules`) | Shows or hides Modules. | nothing on MOR until Look runs | kit `pointRow` | none named | `page/view.ts:lookHead`; `page/ui.ts` click | On at first. |
| 52 | The feed | Filter by: "xtypes" | `data-k-filter` (`xtypes`) | Shows or hides xtypes (act types defined from core pieces, with how many public acts use them). | nothing on MOR until Look runs | kit `pointRow` | none named | `page/view.ts:lookHead`; `page/ui.ts` click | On at first. |
| 53 | The feed | Filter by: "extensions" | `data-k-filter` (`extensions`) | Shows or hides extensions (which public agreements name which cMIPs). | nothing on MOR until Look runs | kit `pointRow` | none named | `page/view.ts:lookHead`; `page/ui.ts` click | On at first. |
| 54 | The feed | Filter by: "MIPs" | `data-k-filter` (`mips`) | Shows or hides MIPs. | nothing on MOR until Look runs | kit `pointRow` | none named | `page/view.ts:lookHead`; `page/ui.ts` (`EVERY`) | Off at first ("MIPs one chip more, off"). |
| 55 | The feed | Layer: "any" | `data-k-layer` (empty) | Shows every layer. | nothing on MOR until Look runs | kit `pointRow` | none named | `page/view.ts:lookHead`; `page/ui.ts` click (`data-k-layer`) | On at first. |
| 56 | The feed | Layer: "Identity" | `data-k-layer` (`Identity`) | Shows only what acts on the Identity layer. | nothing on MOR until Look runs | kit `pointRow` | none named | `page/view.ts:lookHead` (`LAYERS`) | Program and web client. |
| 57 | The feed | Layer: "Text" | `data-k-layer` (`Text`) | Shows only what acts on the Text layer. | nothing on MOR until Look runs | kit `pointRow` | none named | `page/view.ts:lookHead` | Program and web client. |
| 58 | The feed | Layer: "Envelopes" | `data-k-layer` (`Envelopes`) | Shows only what acts on the Envelopes layer. | nothing on MOR until Look runs | kit `pointRow` | none named | `page/view.ts:lookHead` | Program and web client. |
| 59 | The feed | Layer: "Money" | `data-k-layer` (`Money`) | Shows only what acts on the Money layer. | nothing on MOR until Look runs | kit `pointRow` | none named | `page/view.ts:lookHead` | Program and web client. |
| 60 | The feed | Layer: "Agreements" | `data-k-layer` (`Agreements`) | Shows only what acts on the Agreements layer. | nothing on MOR until Look runs | kit `pointRow` | none named | `page/view.ts:lookHead` | Program and web client. |
| 61 | The feed | Layer: "Development" | `data-k-layer` (`Development`) | Shows only what acts on the Development layer. | nothing on MOR until Look runs | kit `pointRow` | none named | `page/view.ts:lookHead` | Program and web client. |
| 62 | The feed | the relays to point at, and "every relay Look asks" (pointing at a relay) | `look` (field `value`, a list) | Chooses one relay, or every relay Look asks. | nothing on MOR (chosen) | none | none named | `page/view.ts:lookHead` | The relays listed are Settings' "Public relays Look asks", else the relays acts go to. |
| 63 | The feed | "Their ID: mid1…" (pointing at a single ID) | `look` (field `value`) | Takes the signer's ID. | nothing on MOR (typed) | none | none named | `page/view.ts:lookHead` (`data-k-id-field`) | Program and web client. |
| 64 | The feed | "Contacts" beside "Their ID" | `data-k-pick-for` (`value`) | Opens the contacts picker to fill the field. | reads: the identity's sealed contacts at its homes (op `contacts`, as the kit asks) | kit `contactsButtonFor`; people cMIP | none named | `page/view.ts:lookHead`; `kit/src/ids.ts:contactsButtonFor` | Program and web client. |
| 65 | The feed | "The release’s act ID: mact1…" (pointing at a release) | `look` (field `value`) | Takes a release's act ID. | nothing on MOR (typed) | none | none named | `page/view.ts:lookHead` | Program and web client. |
| 66 | The feed | "Look" | `look` | Op `look`: reads the relays Look asks, as pointed, filtered and by layer, and draws the feed newest first by the Dubsar clock. | reads, from the relays Look asks (or the one pointed at): publications (specifications, through the site listing), public Agreements terms and signatures naming cMIPs (extensions), each xtype's acts, releases (publications whose media is a release manifest), the creators' cards (public text acts), the Dubsar clock's stamps; with "my contacts", the identity's sealed contacts at its homes | the website cMIP's listing code (`clients/site/src/listing.ts`, `readListing`; `cmips/cmip-website-draft-*.md`, no draft named); release manifest cMIP (`clients/repo/src/manifest.ts`, `decodeManifest`); `cmips/cmip-specification-card-draft-1.md` (`readCards`); `clients/barebone/src/clock.ts` (`clockTimes`); `clients/barebone/src/post.ts` (`Judge`) | Envelopes draft 12, type 0 (publication); Text draft 11, type 0 (text act); Agreements draft 24 (terms, signatures); Development draft 12, rule 17 (named in `track.ts`: the listing is "never a registry") | `page/ui.ts` submit (`look`); `ummia.ts:Ummia.look`; `look.ts:look`; `track.ts:track` | Program and web client. Read only: nothing indexed, kept or published. |
| 67 | The feed | "Save this point" | `save-point` | Op `saved add`: keeps the point, its filters and a label in this app's settings. | nothing on MOR (this app's settings: "never published") | none | none named | `page/ui.ts` click (`save-point`); `ummia.ts:Ummia.savedAdd` | Not shown on a saved point. |
| 68 | The feed | "Remove this point" (on a saved point) | `data-saved-remove` | Op `saved remove`: forgets the saved point. | nothing on MOR (this app's settings) | none | none named | `page/view.ts:lookHead`; `page/ui.ts` click (`data-saved-remove`); `ummia.ts:Ummia.savedRemove` | Program and web client. |
| 69 | The feed | "Its page" (on a specification's card) | `data-spec` | Opens that specification's page. | reads: as row 73 (op `spec page`) | none | none named | `page/ui.ts:itemCard`, click (`data-spec`), `openPage` | Program and web client. |
| 70 | The feed | "Its line" (on a release's card) | `data-point-release` | Points Look at that release's line, filtered by releases. | reads: as Look (row 66) | none | none named | `page/ui.ts:itemCard`, click (`data-point-release`) | Program and web client. |
| 71 | The feed | "?" beside "Public agreements only, as the relays answer" | `say` (kit) | Opens the limit said on the screen, and what each relay answered. | nothing on MOR | none | none named | `page/view.ts:lookFoot` (`LIMIT_SAY`) | README: "Ummia sees public agreements only; a sealed agreement's use of a cMIP stays invisible". |

*Table 10. A specification’s page (Look): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 72 | A specification’s page | "Its hash: mspec1…, or hexadecimal" | `page` (field `hash`) | Takes a specification's hash, in either form. | nothing on MOR (typed) | none | none named | `page/view.ts:pageForm` | README, round 2 (F349): taken in either form. |
| 73 | A specification’s page | "Open its page" | `page` | Op `spec page`: gathers everything that can be tied to the specification and shows its page. | reads, from the relays Look asks: its publication and text, releases naming it, its cards (the creator's latest, others' as their word), its discussion (public long-form and text acts naming it), public Agreements naming it, its use, its predecessor and successors; a built-in card for each of the core's eight texts | `cmips/cmip-specification-card-draft-1.md` (`cardsFor`, `BUILT_IN`); the website cMIP's listing code | Envelopes draft 12, type 0 (publication); Development draft 12, rule 26 (named in `cards.ts` for the built-in hashes) | `page/ui.ts` submit (`page`); `ummia.ts:Ummia.specPage`; `look.ts:specPage` | Program and web client. |
| 74 | A specification’s page | "← The feed" | `look-back` | Goes back to The feed. | nothing on MOR | none | none named | `page/view.ts:specPagePane`; `page/ui.ts` click (`look-back`) | Program and web client. |
| 75 | A specification’s page | "Copy" (beside the hash shown whole) | `data-copy` | Copies the hash (`mspec1…`); says "Copied" or "Select it and copy it". | nothing on MOR (clipboard) | none | none named | `page/view.ts:hashCopy`; `page/ui.ts` click (`data-copy`) | Program and web client. |
| 76 | A specification’s page | "Sign a later card" / "Write a card of your own" | `card-new` | Opens the card dialog for this specification ("A later card" where yours exists). | nothing on MOR (opens a dialog; see Table 23) | `cmips/cmip-specification-card-draft-1.md` | none named | `page/view.ts:specPagePane`; `page/ui.ts` click (`card-new`) | Only when the page was found. |
| 77 | A specification’s page | "Add to accepted list" | `accept-hash` | Opens "Add to accepted list" with this hash and its name filled in. | nothing on MOR (opens a dialog; see Table 30) | none | none named | `page/view.ts:specPagePane`; `page/ui.ts` click (`accept-hash`) | Program and web client. |
| 78 | A specification’s page | its name (unfolds "Its text") | `details` (Its text) | Shows the specification's text. | nothing on MOR (already read) | none | none named | `page/view.ts:specPagePane` | Program and web client. |
| 79 | A specification’s page | "Its line" (under "Releases implementing it") | `data-point-release` | Points Look at that release's line. | reads: as Look (row 66) | none | none named | `page/view.ts:specPagePane`; `page/ui.ts` click | Program and web client. |
| 80 | A specification’s page | "Copy" (beside a test vector's https address) | `data-copy` | Copies the address. | nothing on MOR (clipboard) | none | none named | `page/view.ts:specPagePane`; `page/ui.ts` click (`data-copy`) | Act IDs among the vectors are shown with the kit's ID button instead. |
| 81 | A specification’s page | "Reply, as a signed document" (under "Its discussion") | `reply-open` | Opens the Reply dialog on its discussion thread. | nothing on MOR (opens a dialog; see Table 16) | none | none named | `page/view.ts:specPagePane`; `page/ui.ts` click (`reply-open`) | Only where a discussion was found. |
| 82 | A specification’s page | "Its page" (its predecessor, or a successor, under "Its drafts") | `data-spec` | Opens that specification's page. | reads: as row 73 | none | none named | `page/view.ts:specPagePane`; `page/ui.ts` click (`data-spec`) | Program and web client. |
| 83 | A specification’s page | "?" beside "What a card is" | `say` (kit) | Opens what a card is (`CARD_SAY`). | nothing on MOR | none | none named | `page/view.ts:specPagePane` | Program and web client. |

*Table 11. One specification’s acts (Look): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 84 | One specification’s acts | "Its spec hash" | `acts` (field `spec`) | Takes the specification's hash. | nothing on MOR (typed) | none | none named | `page/view.ts:actsForm` | Program and web client. |
| 85 | One specification’s acts | "An act type (optional)" | `acts` (field `type`) | Takes an act type number. | nothing on MOR (typed) | none | none named | `page/view.ts:actsForm` | Program and web client. |
| 86 | One specification’s acts | "A signer (optional)" | `acts` (field `signer`) | Takes a signer's ID. | nothing on MOR (typed) | none | none named | `page/view.ts:actsForm` | Program and web client. |
| 87 | One specification’s acts | "Contacts" beside "A signer" | `data-k-pick-for` (`signer`) | Opens the contacts picker to fill the field. | reads: the identity's sealed contacts at its homes (op `contacts`) | kit `contactsButtonFor`; people cMIP | none named | `page/view.ts:actsForm` | Program and web client. |
| 88 | One specification’s acts | "Look" | `acts` | Op `acts of`: asks the relays for the acts naming that spec (and type, and signer), each judged by the core library, and lists them. | reads: acts from the relays Look asks, by the relay feed's filters (`spec`, `type`, `signer`) | none (`genesis` `Verifier`, `describeAct`) | the layer and type the acts' own fields name | `page/ui.ts` submit (`acts`); `ummia.ts:Ummia.actsOf`; `track.ts:actsOf` | Program and web client. |

*Table 12. Discuss (its column): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 89 | Discuss | "MIP drafts" (with a count) | `data-k-col` (`mips`) | Opens MIP drafts (op `mips`). | nothing on MOR (the drafts are kept in this app's store) | kit `opened` | none named | `page/view.ts:column`, `mipsPane`; `ummia.ts:Ummia.mips` | Program and web client. The count is read by `readCounts`. |
| 90 | Discuss | "Discussions" | `data-k-col` (`threads`) | Opens Discussions (op `discussions`): the threads started here and the MIP drafts published, with their replies. | reads: this app's record of what it published; replies from the identity's inbox (sealed copies opened) and from the relays (public text acts naming a thread in their references) | `cmips/cmip-long-form-draft-1.md` | Text draft 11, type 0 (text act); Envelopes draft 12, rule 20 (references) | `page/ui.ts:partHtml`; `ummia.ts:Ummia.discussions`; `mips.ts:replies` | Cards are left out of the threads. |
| 91 | Discuss | "Bug reports" | `data-k-col` (`reports`) | Opens Bug reports (op `reports`): the reports sent and their answers. | reads: the reporting identity's public text acts naming a report in their references, at its outbox route and the relays named | `clients/barebone/src/post.ts` | Text draft 11, type 0 (text act) | `page/view.ts:reportsPane`; `ummia.ts:Ummia.reports`; `reports.ts:answers` | Program and web client. |
| 92 | Discuss | "+ Start a MIP" | `data-k-col` (`mip-new`) | Opens Start a MIP. | nothing on MOR | kit `opened` | none named | `page/view.ts:column`, `mipNew` | Program and web client. |

*Table 13. MIP drafts (Discuss): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 93 | MIP drafts | "Write it ›" (on a draft) | `fold` (kit) | Opens the draft's text to write in. | nothing on MOR | none | none named | `page/view.ts:mipsPane`; `kit/src/html.ts:fold` | Program and web client. |
| 94 | MIP drafts | the draft's text | `form.mip-text` (field `text`, `data-key`) | Takes the MIP's text. | nothing on MOR (typed) | none | none named | `page/view.ts:mipsPane` | The form has no id: the page finds it by its class. |
| 95 | MIP drafts | "Keep it here (nothing is sent)" | `form.mip-text` | Op `mip save`: keeps the text in this app's store and says how it fits the MIP shape, as advice. | nothing on MOR (this app's store) | none (`mips.ts:shapeOf`) | none named | `page/ui.ts` submit (`mip-text`); `ummia.ts:Ummia.saveMip` | Program and web client. |
| 96 | MIP drafts | "Publish this draft for discussion" | `mip draft` | Op `mip draft`: signs the draft as a long-form document and publishes it. | makes: a public long-form text act (Text type 0, its format naming the long-form cMIP), sent to the relays acts go to, with the identity's chain acts carried along | `cmips/cmip-long-form-draft-1.md` (`clients/longform/src/act.ts`, `publishDocument`) | Text draft 11, type 0 (text act) | `page/ui.ts` click (`mip draft`); `ummia.ts:Ummia.publishMipDraft`; `mips.ts:publishDraft` | Program and web client. |
| 97 | MIP drafts | "Replies" | `mip replies` | Op `mip replies`: reads the replies to the draft's published versions and shows them under it. | reads: the identity's inbox (sealed copies opened) and the relays (public text acts naming the draft in their references) | `cmips/cmip-long-form-draft-1.md` | Text draft 11, type 0; Envelopes draft 12, rule 20 (references) | `page/ui.ts` click (`mip replies`); `ummia.ts:Ummia.mipReplies`; `mips.ts:replies` | Program and web client. |
| 98 | MIP drafts | "I am ready: publish it as a MIP…" | `mip prepare` | Op `mip prepare`: prepares the draft as a specification of kind 8 naming what it forks as its predecessor, and shows it read back with its hash. | nothing on MOR yet (a review: plan and digest, kept 15 minutes) | none (`spec.ts:prepareSpec`) | Development draft 12, rule 4 (named in the read-back: never updated) | `page/ui.ts` click (`mip prepare`); `ummia.ts:Ummia.prepareMip`, `Ummia.prepareSpec` | Program and web client. |
| 99 | MIP drafts | "Sign and publish" (in the MIP's read-back) | `confirm` (built at run time: `${e(confirmAction)}`) | Op `confirm`: checks the review and the key, then publishes the MIP as a specification. | makes: a public publication (Envelopes type 0) whose media is the MIP's content (kind 8), the media locked and put on the relays acts go to | `src/spec.ts` (`publishSpec`; `genesis` `lockMedia`) | Envelopes draft 12, type 0 (publication); Development draft 12 ("Development, Part three", quoted in `spec.ts`) | `page/ui.ts` click (`confirm`); `ummia.ts:Ummia.confirm`; `spec.ts:publishSpec` | Program and web client. The review is used once, within 15 minutes, by the identity it was made for. |
| 100 | MIP drafts | "Leave it" (in the MIP's read-back) | `cancel` | Op `cancel`: forgets the review. | nothing on MOR | none | none named | `page/ui.ts` click (`cancel`); `ummia.ts:Ummia.cancel` | Program and web client. |
| 101 | MIP drafts | "?" beside "A MIP is a proposal toward MOR 2, drafted and discussed before it is published." | `say` (kit) | Opens the explanation (`MIP_SAY`). | nothing on MOR | none | none named | `page/view.ts:mipsPane` | Program and web client. |

*Table 14. Start a MIP (Discuss): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 102 | Start a MIP | "Its title" | `mip-new` (field `title`) | Takes the MIP's title. | nothing on MOR (typed) | none | none named | `page/view.ts:mipNew` | Program and web client. |
| 103 | Start a MIP | "What it forks": "Identity MIR", "Envelopes MIR", "Text MIR", "Money MIR", "Agreements MIR", "Development MIR", or "A MIP, or the MICS document (for a new layer), by its spec hash:" | `mip-new` (field `forks`) | Chooses what the MIP would replace. | nothing on MOR (chosen) | none (`mips.ts`, `FORKABLE`) | the six MIRs' spec hashes as the code holds them (`MIRS`, test values) | `page/view.ts:mipNew`; `mips.ts:FORKABLE` | Program and web client. |
| 104 | Start a MIP | field "a spec hash, where chosen above" | `mip-new` (field `hash`) | Takes the spec hash of the MIP or MICS document it forks. | nothing on MOR (typed) | none | none named | `page/view.ts:mipNew` | Program and web client. |
| 105 | Start a MIP | "Start it in the MIP shape" | `mip-new` | Op `mip new`: makes a new draft from the MIP shape's headings and keeps it in this app's store; opens MIP drafts. | nothing on MOR (this app's store) | none (`mips.ts:template`) | none named | `page/ui.ts` submit (`mip-new`); `ummia.ts:Ummia.newMip` | Program and web client. |

*Table 15. Discussions (Discuss): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 106 | Discussions | "Its page" (on a thread naming a specification) | `data-spec` | Opens that specification's page. | reads: as row 73 | none | none named | `page/ui.ts:partHtml` (`threads`), click (`data-spec`) | Program and web client. |
| 107 | Discussions | "Reply, as a signed document" | `reply-open` | Opens the Reply dialog on that thread. | nothing on MOR (opens a dialog) | none | none named | `page/ui.ts:partHtml`, click (`reply-open`) | Program and web client. |
| 108 | Discussions | "?" beside "The threads started here and the MIP drafts published for discussion, …" | `say` (kit) | Opens the explanation. | nothing on MOR | none | none named | `page/ui.ts:partHtml` | Program and web client. |

*Table 16. Reply (dialog, opened by "Reply, as a signed document"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 109 | Reply | field "Reply, as a signed document…" | `reply` (field `text`) | Takes the reply. | nothing on MOR (typed) | none | none named | `page/view.ts:replyForm` | Program and web client. |
| 110 | Reply | "Sign and send" | `reply` | Op `reply`: finds the act it answers on the relays, signs the reply as a long-form document naming it, publishes it, and leaves it in the author's inbox. | makes: a public long-form text act (Text type 0, format naming the long-form cMIP) with a reference to the act answered, sent to the relays acts go to with the identity's chain acts; also left in the author's inbox, unsealed | `cmips/cmip-long-form-draft-1.md`; `clients/barebone/src/post.ts` (`leaveInInbox`) | Text draft 11, type 0 (text act); Envelopes draft 12, rule 20 (references) | `page/ui.ts` submit (`reply`); `ummia.ts:Ummia.reply` | Signed as yourself only: refused while acting for a collective. |
| 111 | Reply | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog (asking first where something was typed). | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Kit. |

*Table 17. Bug reports (Discuss): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 112 | Bug reports | "The reporting identity" (placeholder "Its ID: mid1…") | `reporting` (field `reports`) | Takes the reporting identity's ID. | nothing on MOR (typed) | none | none named | `page/view.ts:reportsPane` | Program and web client. |
| 113 | Bug reports | "Contacts" beside "The reporting identity" | `data-k-pick-for` (`reports`) | Opens the contacts picker to fill the field. | reads: the identity's sealed contacts at its homes (op `contacts`) | kit `contactsButtonFor`; people cMIP | none named | `page/view.ts:reportsPane` | Program and web client. |
| 114 | Bug reports | "Save" | `reporting` | Op `settings`: keeps the reporting identity in this app's settings. | nothing on MOR (this app's settings) | none | none named | `page/ui.ts` submit (`reporting`); `ummia.ts:Ummia.setSettings` | README: "the reporting identity in Discuss › Bug reports". |
| 115 | Bug reports | "The report: its first line is its title" | `report` (field `text`) | Takes the report. | nothing on MOR (typed) | none | none named | `page/view.ts:reportsPane` | Program and web client. |
| 116 | Bug reports | "Sign and send it" | `report` | Op `report send`: signs the report as a public text act addressed to the reporting identity and leaves it in that identity's inbox. | makes: a public text act (Text type 0) naming the reporting identity in `to`, sent to the relays acts go to; left unsealed in the reporting identity's inbox (F287) | `clients/barebone/src/post.ts` (`post`, `leaveInInbox`) | Text draft 11, type 0 (text act) | `page/ui.ts` submit (`report`); `ummia.ts:Ummia.sendReport`; `reports.ts:send` | Refused where the reporting identity declares no inbox. README: "The GitHub mirror is the reports client's". |
| 117 | Bug reports | "?" beside "A report is public, signed by you, left in the reporting identity’s inbox." | `say` (kit) | Opens the explanation. | nothing on MOR | none | none named | `page/view.ts:reportsPane` | Program and web client. |

*Table 18. Publish (its column): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 118 | Publish | "A release" | `data-k-col` (`release`) | Opens A release, with the releases made here (op `releases`). | nothing on MOR (this app's record of its releases) | kit `opened` | none named | `page/view.ts:column`, `releasePane`; `ummia.ts:Ummia.releases` | In the web client the part says releases are made from a folder on a computer, and shows no form. |
| 119 | Publish | "A cMIP or Module" | `data-k-col` (`spec`) | Opens the specification form (op `spec choices` for its tasks). | nothing on MOR (the tasks are the code's own list) | kit `opened` | the MICS document's tasks, as `spec.ts` lists them | `page/view.ts:specPane`; `page/ui.ts:partHtml`; `ummia.ts:Ummia.specChoices` | Program and web client. |
| 120 | Publish | "Anchoring" (with a count) | `data-k-col` (`anchoring`) | Opens Anchoring: the anchors asked and their state. | reads: each anchor's batch publication by its service, from the identity's homes and the relays Look asks (`anchor.ts:standing`); in the program with `--regtest`, the transaction and the headers of the regtest chain (`wasm` `batchAnchorCheck`) | `cmips/cmip-anchoring-draft-7.md` (named in `clients/damgar/src/specs.ts`) | none named (Money and Agreements acts of the service, by their fields) | `page/view.ts:anchoringPane`; `ummia.ts:Ummia.releases`; `anchor.ts` | The web client follows no chain: anchors are shown asked, never checked there. |
| 121 | Publish | "Published here" (with a count) | `data-k-col` (`published`) | Opens Published here (ops `published here` and `releases`). | nothing on MOR (this app's record of what it published) | kit `opened` | none named | `page/ui.ts:partHtml`; `ummia.ts:Ummia.publishedHere` | Program and web client. |

*Table 19. Who acts (chips in Publish): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 122 | Who acts | the identity's own chip (its name) | `data-acting` | Op `acting`: acts as yourself. | nothing on MOR (this app's settings) | none | none named | `page/view.ts:whoActs`; `page/ui.ts` click (`data-acting`); `ummia.ts:Ummia.setActing` | Shown only where there are two actors or more. |
| 123 | Who acts | a collective's chip (its name) | `data-acting` | Op `acting`: acts for that collective with your own key, naming it. | nothing on MOR (this app's settings) | `clients/grants/src/member.ts` | Agreements draft 24, rule 58 (named in `acting.ts` and `releases.ts` for the keyless collective) | `page/view.ts:whoActs`; `ummia.ts:Ummia.setActing` | Disabled where the collective is not available. In Agreements draft 24 rule 58 is headed "Two chains"; rule 56 is headed "A collective is an identity its members act for". |

*Table 20. A release (Publish): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 124 | A release | "The folder" (placeholder "~/code/my-module") | `release` (field `folder`) | Takes a folder as the Terminal or Finder writes a path; on a change, op `release suggest` fills its name and the release before it. | nothing on MOR (reads the folder on this computer) | `clients/desk/src/folders.ts` (`folderOf`) | none named | `page/view.ts:releasePane`; `page/ui.ts` change, `useFolder`; `ummia.ts:Ummia.suggestRelease` | Program only. |
| 125 | A release | "Choose a folder…" | `folders` | Op `folders`: lists places and folders on this computer, as a picker. | nothing on MOR (folders on this computer) | `clients/desk/src/folders.ts` (`listFolders`) | none named | `page/ui.ts` click (`folders`); `server.ts` api `folders` | Program only: answered by the program's server, not by `ops.ts`. |
| 126 | A release | a place in the picker (its name) | `folders` (`data-path`) | Lists that place's folders. | nothing on MOR | `clients/desk/src/folders.ts` | none named | `page/view.ts:picker` | Program only. |
| 127 | A release | "Up" (in the picker) | `folders` (`data-path`) | Lists the folder above. | nothing on MOR | `clients/desk/src/folders.ts` | none named | `page/view.ts:picker` | Program only. |
| 128 | A release | a folder in the picker ("· git" where it is a git folder) | `folders` (`data-path`) | Lists that folder's folders. | nothing on MOR | `clients/desk/src/folders.ts` | none named | `page/view.ts:picker` | Program only. |
| 129 | A release | "Use this folder" | `folder use` | Puts the folder in the form and asks `release suggest`. | nothing on MOR | none | none named | `page/ui.ts` click (`folder use`), `useFolder` | Program only. |
| 130 | A release | "Its name (the folder’s, by default)" | `release` (field `name`) | Takes the release's name. | nothing on MOR (typed) | none | none named | `page/view.ts:releasePane` | Program only. |
| 131 | A release | "Its version" (placeholder "1.0") | `release` (field `version`) | Takes its version. | nothing on MOR (typed) | none | none named | `page/view.ts:releasePane` | Program only. |
| 132 | A release | "The release before it" ("None: a new release line", or a release made here) | `release` (field `previous`) | Chooses the release it follows. | nothing on MOR (chosen) | none | none named | `page/view.ts:releasePane` | Pre-set by name; chosen by hand. |
| 133 | A release | "Specifications it implements (optional): their publications’ act ids, one per line" | `release` (field `implements`) | Takes the specifications it implements. | nothing on MOR (typed; read at Read it back) | none | none named | `page/view.ts:releasePane` | Program only. |
| 134 | A release | "Read it back" | `release` | Op `release prepare`: lists every file with its size and fingerprint and the libraries from its lock files, reads the specifications it implements by their publications, and shows the release read back. | reads: the folder on this computer; the implemented specifications' publications from the relays; makes: nothing yet (a review, 15 minutes) | release manifest cMIP (`cmips/cmip-release-manifest-draft-4.md`, named in `kit/src/engine/rules.ts`); `clients/repo/src/release.ts` (`prepareRelease`, `resolveImplements`); `clients/collective/src/explain.ts` (`readRelease`) | Envelopes draft 12, type 0 (publication) | `page/ui.ts` submit (`release`); `ummia.ts:Ummia.prepareRelease`; `releases.ts:Releases.prepare` | Program only. `cmips/` also holds release manifest draft 5. |
| 135 | A release | "Its files (n), each with its size and fingerprint" (in the read-back) | `details` (files) | Shows or hides the file list. | nothing on MOR | none | none named | `page/view.ts:review` | Program only. Open at first. |
| 136 | A release | "The libraries it depends on (n)" (in the read-back) | `details` (libraries) | Shows or hides the libraries. | nothing on MOR | none | none named | `page/view.ts:review` | Program only. |
| 137 | A release | "Sign and publish" (in the release's read-back) | `release confirm` (built at run time: `${e(confirmAction)}`) | Op `release confirm`: checks the review and the key, then publishes the release; for a collective, signs as a member naming the collective, publishes it, and asks the area's other holders to sign where more signatures are needed. | makes: a public publication (Envelopes type 0) of the release manifest and its files, sent to the relays acts go to; for a collective, the same signed with your own key naming the collective, and a negotiation message sealed to each other holder, left in their inbox | release manifest cMIP; `clients/repo/src/release.ts` (`publishPrepared`); `clients/grants/src/member.ts` (`signAsMember`, `publishAt`, `judgeCollective`); `clients/repo/src/proposals.ts` (`negotiate`) | Envelopes draft 12, type 0 (publication); Agreements draft 24, rules 58 and 60 (named in `releases.ts` and `ummia.ts`) | `page/ui.ts` click (`release confirm`); `ummia.ts:Ummia.confirmRelease`; `releases.ts:Releases.confirm` | Program only. A specification is refused as a collective (README, round 2). |
| 138 | A release | "Leave it" (in the release's read-back) | `cancel` | Op `cancel`: forgets the review. | nothing on MOR | none | none named | `page/ui.ts` click (`cancel`) | Program only. |
| 139 | A release | "Check it as anyone would" (on a release made here) | `release check` | Op `release check`: reads the release back from the relays and checks it as any reader would. | reads: the release's publication, manifest and files from the relays | `clients/repo/src/release.ts` (`verifyRelease`) | Envelopes draft 12, type 0 (publication) | `page/ui.ts` click (`release check`); `ummia.ts:Ummia.checkRelease`; `releases.ts:Releases.check` | Program only. |
| 140 | A release | "Does it count for the collective?" (on a collective's release) | `release standing` | Op `collective release standing`: asks whether the release counts for the collective, with enough of the area's holders. | reads: the collective's agreement in force and the members' signatures at its places | `clients/grants/src/member.ts` (`judgeCollective`) | Agreements draft 24, rule 60 (named in `ummia.ts`: the area reaching bakes) | `page/ui.ts` click (`release standing`); `ummia.ts:Ummia.collectiveReleaseStanding` | Program only; only on a collective's release. |
| 141 | A release | "Anchor it on Bitcoin (optional)" (on a release made here) | `anchor open` | Reads the anchoring lines (op `releases`) and opens the anchor form under that release. | nothing on MOR | none | none named | `page/ui.ts` click (`anchor open`) | Program only. |

*Table 21. Anchor it on Bitcoin (optional) (the anchor form under a release): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 142 | Anchor it on Bitcoin (optional) | "The anchoring service’s ID" | `form.anchor` (field `service`) | Takes the anchoring service's ID. | nothing on MOR (typed) | none | none named | `page/view.ts:anchorForm` | The form has no id: the page finds it by its class. |
| 143 | Anchor it on Bitcoin (optional) | "Contacts" beside it | `data-k-pick-for` (`service`) | Opens the contacts picker to fill the field. | reads: the identity's sealed contacts at its homes (op `contacts`) | kit `contactsButtonFor`; people cMIP | none named | `page/view.ts:anchorForm` | Program only (releases are made in the program). |
| 144 | Anchor it on Bitcoin (optional) | "Read its offer" | `form.anchor` (no tier chosen) | Op `anchor offers`: reads the service's standing offer and its price tags, one per tier, keeping only the latest of each. | reads: the service's Agreements publications and Money type 5 acts (its price tags) at its places | `cmips/cmip-anchoring-draft-7.md` (`anchor.ts:offers`; `wasm` `anchoringReadOffer`, `agreementsPublicationTip`) | Money draft 14, type 5 (a price tag, as the code reads it); Agreements draft 24 (a publication) | `page/ui.ts` submit (`anchor`); `ummia.ts:Ummia.anchorOffers`; `anchor.ts:offers` | README, round 9: "The tip, always". Says where no standing offer is found. |
| 145 | Anchor it on Bitcoin (optional) | "Its standing offer, and a tier" ("offer n, tier i: within b blocks, price (its unit)") | `form.anchor` (field `choice`) | Chooses the offer and the tier. | nothing on MOR (chosen) | none | none named | `page/view.ts:anchorForm` | Program only. |
| 146 | Anchor it on Bitcoin (optional) | "Prepare the payment for Damgar" | `form.anchor` (a tier chosen) | Op `anchor ask`: makes the release's leaf with a blind kept here, and prepares the payment of the chosen tier's tag as a draft for Damgar, sealed to yourself. | makes: a private money message (a draft for Damgar, app "Ummia"), sealed to the identity itself and left at its homes; nothing is paid here | `cmips/cmip-anchoring-draft-7.md` (`wasm` `anchoringLeaf`); money messages cMIP (`clients/damgar/src/messages.ts`, `sendDraft`, `tagFor`; `cmips/cmip-money-messages-draft-5.md` named in `clients/damgar/src/specs.ts`) | none named (a Money layer message, by its fields) | `page/ui.ts` submit (`anchor`); `ummia.ts:Ummia.anchorRelease`; `anchor.ts:ask` | It waits in Damgar, in To sign (F409). `cmips/` also holds anchoring draft 8. |
| 147 | Anchor it on Bitcoin (optional) | "?" beside "Anchoring is optional: offered by a service, its tier chosen here, prepared for Damgar and paid there." | `say` (kit) | Opens the explanation. | nothing on MOR | none | none named | `page/view.ts:anchorForm` | Program only here; also in the "Anchor it" dialog (Table 55). |

*Table 22. A cMIP or Module (Publish): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 148 | A cMIP or Module | "Its kind": "cMIP: a specification for a task, an extension, or new act types (an xtype)" / "Module: an implementation or extension under a cMIP, or under a MIR" | `spec` (field `kind`) | Chooses a cMIP (0) or a Module (1). | nothing on MOR (chosen) | none | none named | `page/view.ts:specPane` | Program and web client. |
| 149 | A cMIP or Module | "Its text (canonical text: no space at the end of a line, no final line break)" | `spec` (field `text`) | Takes the specification's text. | nothing on MOR (typed) | none | Text draft 11 (canonical text, as the form says; no rule named; checked by `wasm` `checkText`) | `page/view.ts:specPane`; `spec.ts:prepareSpec` | Program and web client. |
| 150 | A cMIP or Module | "or load it from a file" | `spec-file` | Loads a file's text into the text field. | nothing on MOR (a file on disk, read in the browser) | none | none named | `page/ui.ts` change (`spec-file`) | Program and web client. `spec-file` is an input's id, not a form's. |
| 151 | A cMIP or Module | "A cMIP: the tasks it fills (field 2) ›" | `fold` (kit) | Opens the tasks. | nothing on MOR | none | none named | `page/view.ts:specPane` | Program and web client. |
| 152 | A cMIP or Module | a task's tick: "n. name (layer)" | `spec` (field `tasks`) | Names a task it fills. | nothing on MOR (chosen) | none | the MICS document's tasks, as `spec.ts` lists them (`TASKS`) | `page/view.ts:TASK_TICKS` | One tick per task. |
| 153 | A cMIP or Module | "Act types it defines (field 3): one per line, “number name schema” ›" | `fold` (kit) | Opens the act types. | nothing on MOR | none | none named | `page/view.ts:specPane` | Program and web client. |
| 154 | A cMIP or Module | field with placeholder "0 note note = tstr" | `spec` (field `types`) | Takes the act types it defines. | nothing on MOR (typed) | none | Development draft 12, rule 18 (named in the read-back: act types and no task is an xtype) | `page/view.ts:specPane`; `ummia.ts:Ummia.prepareSpec` | Program and web client. |
| 155 | A cMIP or Module | "A Module: the cMIP it implements, or the MIR it works under (field 5) ›" | `fold` (kit) | Opens the field. | nothing on MOR | none | none named | `page/view.ts:specPane` | Program and web client. |
| 156 | A cMIP or Module | field "a spec hash" | `spec` (field `implements`) | Takes the cMIP or MIR it works under. | nothing on MOR (typed) | none | none named | `page/view.ts:specPane` | Program and web client. |
| 157 | A cMIP or Module | "A rail Module: its kind and what its proof binds (fields 11 and 13) ›" | `fold` (kit) | Opens the rail fields. | nothing on MOR | none | none named | `page/view.ts:specPane` | Program and web client. |
| 158 | A cMIP or Module | "Not a rail" / "a request rail" / "a push rail" | `spec` (field `railKind`) | Chooses the rail's kind. | nothing on MOR (chosen) | none | none named | `page/view.ts:specPane` | Program and web client. |
| 159 | A cMIP or Module | tick "the payee" | `spec` (field `railBinds`, 0) | Says its proof binds the payee. | nothing on MOR (chosen) | none | none named | `page/view.ts:specPane` | Program and web client. |
| 160 | A cMIP or Module | tick "the purpose" | `spec` (field `railBinds`, 1) | Says its proof binds the purpose. | nothing on MOR (chosen) | none | none named | `page/view.ts:specPane` | Program and web client. |
| 161 | A cMIP or Module | tick "the previous hop" | `spec` (field `railBinds`, 2) | Says its proof binds the previous hop. | nothing on MOR (chosen) | none | none named | `page/view.ts:specPane` | Program and web client. |
| 162 | A cMIP or Module | "As an extension, the layers it acts on (field 10) ›" | `fold` (kit) | Opens the layer ticks. | nothing on MOR | none | none named | `page/view.ts:specPane` | Program and web client. |
| 163 | A cMIP or Module | tick "Identity" | `spec` (field `layers`, 0) | Names a layer it acts on. | nothing on MOR (chosen) | none | none named | `page/view.ts:specPane` | See Open, item 3: the ticks are four, valued 0 to 3. |
| 164 | A cMIP or Module | tick "Envelopes and Text" | `spec` (field `layers`, 1) | Names a layer it acts on. | nothing on MOR (chosen) | none | none named | `page/view.ts:specPane` | README, round 8: "an extension's layers are read in the new numbers" (Text 1, Envelopes 2, …). |
| 165 | A cMIP or Module | tick "Money" | `spec` (field `layers`, 2) | Names a layer it acts on. | nothing on MOR (chosen) | none | none named | `page/view.ts:specPane` | Program and web client. |
| 166 | A cMIP or Module | tick "Agreements" | `spec` (field `layers`, 3) | Names a layer it acts on. | nothing on MOR (chosen) | none | none named | `page/view.ts:specPane` | Program and web client. |
| 167 | A cMIP or Module | "Its predecessor (field 8), dependencies (field 4), a proof-of-delivery checker (field 12) ›" | `fold` (kit) | Opens these fields. | nothing on MOR | none | none named | `page/view.ts:specPane` | Program and web client. |
| 168 | A cMIP or Module | "The specification it replaces, for its users" | `spec` (field `predecessor`) | Takes its predecessor's hash. | nothing on MOR (typed) | none | none named | `page/view.ts:specPane` | Program and web client. |
| 169 | A cMIP or Module | "Specifications it depends on, one per line" | `spec` (field `dependencies`) | Takes its dependencies. | nothing on MOR (typed) | none | none named | `page/view.ts:specPane` | Program and web client. |
| 170 | A cMIP or Module | tick "It checks proofs of delivery of proven offers" | `spec` (field `checker`) | Says it is a proof-of-delivery checker. | nothing on MOR (chosen) | none | none named | `page/view.ts:specPane` | Program and web client. |
| 171 | A cMIP or Module | "Read it back, with its hash" | `spec` | Op `spec prepare`: builds the specification's content from the text and the fields filled, checks the text is canonical and that the core reads it as a specification, and shows it read back, its spec hash first. | nothing on MOR yet (a review: plan and digest, kept 15 minutes) | `src/spec.ts` (`specContent`, `prepareSpec`; `wasm` `checkText`); the website cMIP's listing code (`decodeSpec`, as read in `spec.ts`) | Development draft 12, rule 4 (named in the read-back); F322, F323 | `page/ui.ts` submit (`spec`); `ummia.ts:Ummia.prepareSpec`; `spec.ts:prepareSpec` | Program and web client. Refused, saying why, where the text is not canonical or the content is not a specification (F323), and while acting for a collective ("A specification is published as yourself"). The digest's domain line: "MOR Ummia specification, version 1". |
| 172 | A cMIP or Module | "Sign and publish" (in the specification's read-back) | `confirm` (built at run time: `${e(confirmAction)}`) | Op `confirm`: checks the review and the key, then publishes the specification; then offers its card. | makes: a public publication (Envelopes type 0) whose media is the specification's content, its media spec the Development MIR's, the media locked and put on the relays acts go to | `src/spec.ts` (`publishSpec`; `wasm` `lockMedia`) | Envelopes draft 12, type 0 (publication); Development draft 12 ("Part three", quoted in `spec.ts`); F290 | `page/ui.ts` click (`confirm`); `ummia.ts:Ummia.confirm`; `spec.ts:publishSpec` | Program and web client. |
| 173 | A cMIP or Module | "Leave it" (in the specification's read-back) | `cancel` | Op `cancel`: forgets the review. | nothing on MOR | none | none named | `page/ui.ts` click (`cancel`) | Program and web client. |
| 174 | A cMIP or Module | "Its title" (the card offered after publishing) | `card` (field `title`) | Takes the card's title (filled from the specification's). | nothing on MOR (typed) | none | none named | `page/view.ts:cardForm`; `page/ui.ts` (`#spec-review`) | The same form as the "Its card" dialog (Table 23), drawn in place. |
| 175 | A cMIP or Module | "A short summary: what it is for, in plain words" (the card offered) | `card` (field `summary`) | Takes its summary. | nothing on MOR (typed) | none | none named | `page/view.ts:cardForm` | Program and web client. |
| 176 | A cMIP or Module | "Releases implementing it: their act IDs, one per line (optional)" (the card offered) | `card` (field `releases`) | Takes the releases to name. | nothing on MOR (typed) | none | none named | `page/view.ts:cardForm` | Program and web client. |
| 177 | A cMIP or Module | "Its test vectors: act IDs or https addresses, one per line (optional)" (the card offered) | `card` (field `vectors`) | Takes its test vectors. | nothing on MOR (typed) | none | none named | `page/view.ts:cardForm` | Program and web client. |
| 178 | A cMIP or Module | tick "Start a discussion thread naming it, signed just before the card" (the card offered) | `card` (field `thread`) | Asks for a discussion thread as well. | nothing on MOR (chosen) | none | none named | `page/view.ts:cardForm` | Program and web client. |
| 179 | A cMIP or Module | "Read it back" (the card offered) | `card` | Op `card prepare`: the card read back. | makes: nothing yet (a review) | `cmips/cmip-specification-card-draft-1.md` | none named | `page/ui.ts` submit (`card`); `ummia.ts:Ummia.prepareCard` | Its "Sign and publish" and "Leave it" are as in rows 189 and 190. |
| 180 | A cMIP or Module | "Not now" (the card offered) | `card-skip` | Takes the card offer away. | nothing on MOR | none | none named | `page/ui.ts` click (`card-skip`) | Only in the offer drawn after publishing. |
| 181 | A cMIP or Module | "?" beside "Its hash first: read back before anything is signed. Published for good." | `say` (kit) | Opens the explanation. | nothing on MOR | none | none named | `page/view.ts:specPane` | Program and web client. |

*Table 23. Its card / A later card (dialog, opened by "Its card", "A later card", "Sign a later card" or "Write a card of your own"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 182 | Its card | "Its title" | `card` (field `title`) | Takes the card's title (up to 120 characters). | nothing on MOR (typed) | none | none named | `page/view.ts:cardForm` | The dialog is titled "A later card" where a card of yours exists. |
| 183 | Its card | "A short summary: what it is for, in plain words" | `card` (field `summary`) | Takes its summary (up to 600 characters). | nothing on MOR (typed) | none | none named | `page/view.ts:cardForm` | Program and web client. |
| 184 | Its card | "Releases implementing it: their act IDs, one per line (optional)" | `card` (field `releases`) | Takes the releases to name. | nothing on MOR (typed) | none | none named | `page/view.ts:cardForm` | Program and web client. |
| 185 | Its card | "Its test vectors: act IDs or https addresses, one per line (optional)" | `card` (field `vectors`) | Takes its test vectors. | nothing on MOR (typed) | none | none named | `page/view.ts:cardForm` | Program and web client. |
| 186 | Its card | tick "Start a discussion thread naming it, signed just before the card" | `card` (field `thread`) | Asks for a discussion thread as well. | nothing on MOR (chosen) | none | none named | `page/view.ts:cardForm` | Where a discussion exists, a hidden field (`discussion`) names it instead. |
| 187 | Its card | "?" beside "A card says what it is for and where to go next: a plain post, signed by you." | `say` (kit) | Opens the explanation. | nothing on MOR | none | none named | `page/view.ts:cardForm` | Program and web client. |
| 188 | Its card | "Read it back" | `card` | Op `card prepare`: the card (and the thread, if asked) read back. | makes: nothing yet (a review, 15 minutes) | `cmips/cmip-specification-card-draft-1.md` (`cards.ts:cardText`) | none named | `page/ui.ts` submit (`card`); `ummia.ts:Ummia.prepareCard` | Program and web client. |
| 189 | Its card | "Sign and publish" (in the card's read-back) | `confirm` (built at run time: `${e(confirmAction)}`) | Op `confirm`: signs the discussion thread first, if asked, then the card. | makes: public text acts (Text type 0, no format): the thread, then the card, each naming the specification's publication in its references, sent to the relays acts go to | `cmips/cmip-specification-card-draft-1.md` (`cards.ts:publishDiscussion`, `publishCard`; `clients/barebone/src/post.ts`, `post`) | Text draft 11, type 0 (text act); Envelopes draft 12, rule 20 (references, named in `cards.ts`) | `page/ui.ts` click (`confirm`); `ummia.ts:Ummia.confirm`; `cards.ts:publishCard` | Program and web client. The creator's latest card counts; anyone else's is their word. |
| 190 | Its card | "Leave it" (in the card's read-back) | `cancel` | Op `cancel`: forgets the review. | nothing on MOR | none | none named | `page/ui.ts` click (`cancel`) | Program and web client. |
| 191 | Its card | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog (asking first where something was typed). | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Kit. |

*Table 24. Anchoring (Publish): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 192 | Anchoring | "?" beside "Optional: a release’s fingerprint on Bitcoin, through a pooled anchoring service, paid in Damgar." | `say` (kit) | Opens the explanation. | nothing on MOR | none | none named | `page/view.ts:anchoringPane` | Says where to ask one: A release › Anchor it on Bitcoin, or a card's act menu, Anchor it. |
| 193 | Anchoring | each anchor asked: its label, its state ("anchored", "invalid", …), its act's short ID | `actId` (kit) | Shows the state; the short ID shows whole on a tap and copies on a second (Table 46). | reads: as row 120 | `cmips/cmip-anchoring-draft-7.md` | none named | `page/view.ts:anchoringPane`; `anchor.ts` | The state is checked against a chain in the program with `--regtest` only. |

*Table 25. Published here (Publish): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 194 | Published here | "?" beside "What this identity published from Ummia: specifications with their cards, releases." | `say` (kit) | Opens the explanation. | nothing on MOR | none | none named | `page/ui.ts:partHtml` | Program and web client. |
| 195 | Published here | "Its page" (on a specification) | `data-spec` | Opens that specification's page. | reads: as row 73 | none | none named | `page/ui.ts:partHtml`, click (`data-spec`) | Program and web client. |
| 196 | Published here | "Its card" / "A later card" (on a specification) | `card-new` | Opens the card dialog for it (Table 23). | nothing on MOR (opens a dialog) | `cmips/cmip-specification-card-draft-1.md` | none named | `page/ui.ts:partHtml`, click (`card-new`) | "Its card" where it has none yet. |

*Table 26. Choose (its column): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 197 | Choose | "Every layer" | `data-k-col` (`every`) | Opens Rules I follow, whole (op `accepted`). | reads: the identity's accepted list, sealed to it at its homes (opened with its own keys); each entry's layer from the relays | `cmips/cmip-accepted-draft-1.md` (`clients/damgar/src/accepted.ts`, `readAccepted`) | none named (F340) | `page/view.ts:choosePane`; `ummia.ts:Ummia.accepted` | Program and web client. |
| 198 | Choose | "Identity" | `data-k-col` (`layer:Identity`) | Opens Rules I follow, its Identity entries only. | reads: as row 197 | `cmips/cmip-accepted-draft-1.md` | none named | `page/view.ts:column`, `choosePane` | Program and web client. |
| 199 | Choose | "Text" | `data-k-col` (`layer:Text`) | Opens Rules I follow, its Text entries only. | reads: as row 197 | `cmips/cmip-accepted-draft-1.md` | none named | `page/view.ts:column`, `choosePane` | Program and web client. |
| 200 | Choose | "Envelopes" | `data-k-col` (`layer:Envelopes`) | Opens Rules I follow, its Envelopes entries only. | reads: as row 197 | `cmips/cmip-accepted-draft-1.md` | none named | `page/view.ts:column`, `choosePane` | Program and web client. |
| 201 | Choose | "Money" | `data-k-col` (`layer:Money`) | Opens Rules I follow, its Money entries only. | reads: as row 197 | `cmips/cmip-accepted-draft-1.md` | none named | `page/view.ts:column`, `choosePane` | Program and web client. |
| 202 | Choose | "Agreements" | `data-k-col` (`layer:Agreements`) | Opens Rules I follow, its Agreements entries only. | reads: as row 197 | `cmips/cmip-accepted-draft-1.md` | none named | `page/view.ts:column`, `choosePane` | Program and web client. |
| 203 | Choose | "Development" | `data-k-col` (`layer:Development`) | Opens Rules I follow, its Development entries only. | reads: as row 197 | `cmips/cmip-accepted-draft-1.md` | none named | `page/view.ts:column`, `choosePane` | Program and web client. |
| 204 | Choose | "+ Accept by hash" | `data-k-col` (`accept-hash`) | Opens the part Accept by hash (Table 29). | nothing on MOR | kit `opened` | none named | `page/view.ts:column`; `page/ui.ts:partHtml` | Program and web client. The same word, `accept-hash`, is also a `data-action` (row 77). |
| 205 | Choose | "Ummia’s own rules" (with the count of rules not followed) | `data-k-col` (`ummia-rules`) | Opens Ummia’s own rules (Table 31). | reads: as row 197 (the rules are held against the same list) | `kit/src/engine/rules.ts` (`readRules`) | Development draft 12, rule 10 (named in `rules.ts`) | `page/ui.ts:rulesHtml` | Program and web client. |

*Table 27. Rules I follow (Choose, every layer or one): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 206 | Rules I follow | "?" beside "Sealed to you, read by every app" | `say` (kit) | Opens the explanation. | nothing on MOR | none | none named | `page/view.ts:choosePane` | README, fix round 7 (H93): the list "is now named so (“Rules I follow”)"; README's section heading for it is still "Accepted". |
| 207 | Rules I follow | "Remove" (on an entry) | `accepted remove` | Op `accepted change`: writes the list's next version without that entry. | makes: a private act (the accepted list, a sealed list) to the identity itself, sealed to its own encryption key and put at its homes | `cmips/cmip-accepted-draft-1.md` (`clients/damgar/src/accepted.ts`, `changeAccepted`) | none named (F340) | `page/ui.ts` click (`accepted remove`); `ummia.ts:Ummia.changeAccepted` | Refused where the identity has no encryption key (`NO_KEY_SAY`). Where two apps changed the list at once, the fork is shown merged and the next change writes the merge. |
| 208 | Rules I follow | "Its page" (on an entry) | `data-spec` | Opens that specification's page. | reads: as row 73 | none | none named | `page/view.ts:choosePane`; `page/ui.ts` click (`data-spec`) | Program and web client. |
| 209 | Rules I follow | "+ Accept by hash" | `accept-hash-open` | Opens the dialog Accept by hash (Table 28). | nothing on MOR | none | none named | `page/view.ts:choosePane`; `page/ui.ts` click (`accept-hash-open`) | Program and web client. |
| 210 | Rules I follow | "Publish it" / "Make it private again" | `accepted publish` | Op `accepted publish`: publishes the list for anyone to read, or withdraws it by publishing a version with no entries. | makes: a public act (the accepted list, a published list) sent to the relays acts go to; "Make it private again" signs a later public version with no entries | `cmips/cmip-accepted-draft-1.md` (`clients/damgar/src/accepted.ts`, `publishAccepted`) | none named (F59) | `page/ui.ts` click (`accepted publish`); `ummia.ts:Ummia.publishList` | Private by default ("Private: sealed to yourself (the default)"). |

*Table 28. Accept by hash (dialog, opened by "+ Accept by hash"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 211 | Accept by hash (dialog) | "Its spec hash" | `accept-add` (field `hash`) | Takes the specification's hash. | nothing on MOR (typed) | none | none named | `page/view.ts:acceptForm` | Program and web client. |
| 212 | Accept by hash (dialog) | "Its label (its name and draft)" | `accept-add` (field `label`) | Takes a label for the entry. | nothing on MOR (typed) | none | none named | `page/view.ts:acceptForm` | Program and web client. |
| 213 | Accept by hash (dialog) | "Accept it" | `accept-add` | Op `accepted change`: writes the list's next version with that entry. | makes: a private act (the accepted list, a sealed list) to the identity itself, sealed to its own encryption key and put at its homes | `cmips/cmip-accepted-draft-1.md` (`changeAccepted`) | none named (F340) | `page/ui.ts` submit (`accept-add`); `ummia.ts:Ummia.changeAccepted` | Program and web client. |
| 214 | Accept by hash (dialog) | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Kit. |

*Table 29. Accept by hash (the part in Choose's column): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 215 | Accept by hash (part) | "Its spec hash" | `accept-add` (field `hash`) | Takes the specification's hash. | nothing on MOR (typed) | none | none named | `page/ui.ts:partHtml`; `page/view.ts:acceptForm` | Program and web client. |
| 216 | Accept by hash (part) | "Its label (its name and draft)" | `accept-add` (field `label`) | Takes a label. | nothing on MOR (typed) | none | none named | `page/view.ts:acceptForm` | Program and web client. |
| 217 | Accept by hash (part) | "Accept it" | `accept-add` | Op `accepted change`, as row 213; then shows Rules I follow. | makes: as row 213 | `cmips/cmip-accepted-draft-1.md` | none named (F340) | `page/ui.ts` submit (`accept-add`) | Program and web client. |

*Table 30. Add to accepted list (dialog, opened by "Add to accepted list" on a specification's page or in an act menu): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 218 | Add to accepted list | "Its spec hash" (filled in) | `accept-add` (field `hash`) | Holds the specification's hash. | nothing on MOR | none | none named | `page/view.ts:acceptForm` | Program and web client. |
| 219 | Add to accepted list | "Its label (its name and draft)" (filled with its name) | `accept-add` (field `label`) | Takes a label. | nothing on MOR (typed) | none | none named | `page/view.ts:acceptForm` | Program and web client. |
| 220 | Add to accepted list | "Accept it" | `accept-add` | Op `accepted change`, as row 213. | makes: as row 213 | `cmips/cmip-accepted-draft-1.md` | none named (F340) | `page/ui.ts` submit (`accept-add`) | README calls it "**Accept it** from a card"; the button that opens the dialog says "Add to accepted list". |
| 221 | Add to accepted list | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Kit. |

*Table 31. Ummia’s own rules (Choose): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 222 | Ummia’s own rules | "?" beside "The rules Ummia runs, and whether you follow them." | `say` (kit) | Opens the explanation (Add to my list; In Ummia only; until followed, acts under a rule are unknown here). | nothing on MOR | kit `rulesPart` | Development draft 12, rule 10 (named in the explanation) | `kit/src/html.ts:rulesPart` | The rules: Long form, Release manifest, Naming (`UMMIA_RULES`). |
| 223 | Ummia’s own rules | "Add to my list" (on a rule not followed, or followed in Ummia only) | `data-k-rule` (`data-k-rule-where` `list`) | Op `rules approve` (list): adds the rule's hashes to the identity's accepted list. | makes: a private act (the accepted list, a sealed list) to the identity itself, sealed to its own encryption key and put at its homes | `kit/src/engine/rules.ts` (`approveRules`); `cmips/cmip-accepted-draft-1.md` (`changeAccepted`) | Development draft 12, rule 10 | `page/ui.ts:rulesChosen` (`attachRules`); `ummia.ts:Ummia.approveRules` | Kit `rulesPart`. Says where two apps had changed the list at once. |
| 224 | Ummia’s own rules | "In Ummia only" (on a rule not followed) | `data-k-rule` (`data-k-rule-where` `here`) | Op `rules approve` (here): keeps the rule as approved in Ummia only; the list is unchanged, so the other apps still ask. | nothing on MOR (this app's settings) | `kit/src/engine/rules.ts` (`approveRules`) | Development draft 12, rule 10 | `page/ui.ts:rulesChosen`; `ummia.ts:Ummia.approveRules` | Kit `rulesPart`. |
| 225 | Ummia’s own rules | "Stop following in Ummia" (on a rule followed in Ummia only) | `data-k-rule-stop` | Op `rules approve` (here, remove): no longer followed in Ummia. | nothing on MOR (this app's settings) | `kit/src/engine/rules.ts` (`approveRules`) | Development draft 12, rule 10 | `page/ui.ts:rulesChosen`; `kit/src/dom.ts:attachRules` | Kit `rulesPart`. A rule on the list has no button here: it is removed in Rules I follow. |
| 226 | Ummia’s own rules | "Add to my list" / "In Ummia only" beside "n not followed yet:" | `data-k-rule` (`*`) | The same, for every rule not followed, at once. | makes: as row 223 (list), or nothing on MOR (here) | `kit/src/engine/rules.ts` | Development draft 12, rule 10 | `kit/src/html.ts:rulesPart` | Shown only where two rules or more are not followed. |

*Table 32. identity panel (kit, opened by the identity button, top right): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 227 | identity panel | an identity held (its names and short ID) | `data-k-use` | Op `use`: makes it the identity Ummia works with (or, for the one in use, op `acting`: acts as itself again). | nothing on MOR (this app's store) | kit `identityPanel` | none named | `page/ui.ts` click (`data-k-use`); `ummia.ts:Ummia.use`, `Ummia.setActing` | Program and web client. |
| 228 | identity panel | a collective under it | `data-k-use` (with `data-k-under`) | Op `acting`: acts for that collective, or as yourself again. | nothing on MOR (this app's settings) | kit `identityPanel`; `clients/grants/src/member.ts` | Agreements draft 24, rule 58 (named in `acting.ts`) | `page/ui.ts` click (`data-k-use`); `ummia.ts:Ummia.setActing` | Disabled where it cannot be used (the kit's `why`). |
| 229 | identity panel | the gear "Its settings" | `data-k-idmenu` | Opens the identity's menu (Table 33). | nothing on MOR | kit `identityPanel` | none named | `page/ui.ts:identityMenu` | Program and web client. |
| 230 | identity panel | "Copy ID" | `data-k-copy-id` | Copies the identity's ID whole. | nothing on MOR (clipboard) | kit `ownId`, `attachClosing` | none named | `kit/src/html.ts:ownId`; `kit/src/dom.ts` | Kit. README, fix round 7 (H88). |
| 231 | identity panel | "Share your ID link" | `data-k-share` | Shares the ID link (or copies it). | nothing on MOR | kit `ownId` | none named | `kit/src/html.ts:ownId`; `kit/src/dom.ts` | Kit. |
| 232 | identity panel | "+ Add" | `data-k-add` (`toggle`) | Shows or hides the two ways to add an identity. | nothing on MOR | kit `identityPanel` | none named | `page/ui.ts` click (`data-k-add`) | Program and web client. |
| 233 | identity panel | "Bring one" (under + Add) | `data-k-add` (`bring`) | Opens "Bring an identity" (Table 40). | nothing on MOR | kit `identityPanel` | none named | `page/ui.ts:addPart` | Program and web client. |
| 234 | identity panel | "Use one from Kišib" (under + Add) | `data-k-add` (`kishib`) | Opens "Use one from Kišib" (Table 41). | reads: Kišib's runner on this computer (op `runner`) | `clients/dub/src/runner.ts` | none named | `page/ui.ts:addPart`, `runnerPart` | Disabled in the web client. |
| 235 | identity panel | "Relays" (the panel's foot) | `relays-open` | Opens "Relays" (Table 39). | nothing on MOR | none | none named | `page/ui.ts:panelHtml`, click (`relays-open`) | README: "Settings. Since the kit: … in the identity panel's foot (**Relays**)". |
| 236 | identity panel | "×" (Close) | `data-k-close` | Closes the panel. | nothing on MOR | kit `identityPanel` | none named | `kit/src/dom.ts` (`closePanel`) | Kit. |

*Table 33. Its settings (the identity's menu, opened by the gear): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 237 | Its settings | "Words" | `words` (`data-k-item`) | Op `carry`: opens "The signing key’s words" (Table 34). | nothing on MOR (the identity file kept here) | `modules/carry/src/english.ts`, `string.ts` (`toWords`, `toKeyString`) | none named | `page/ui.ts:identityMenu`; `ummia.ts:Ummia.carry` | Not offered for an identity Kišib holds. Choosing an item for another identity first makes it the one in use (op `use`). |
| 238 | Its settings | "Line and homes" | `line` (`data-k-item`) | Opens "Line and homes" (Table 35). | nothing on MOR (what the state read) | none | none named | `page/ui.ts:identityMenu`; `page/view.ts:lineShown` | Program and web client. |
| 239 | Its settings | "New words from Kišib" ("after a change of keys") | `renew` (`data-k-item`) | Opens "New words from Kišib" (Table 36). | nothing on MOR | none | none named | `page/ui.ts:identityMenu`; `page/view.ts:renewForm` | Not offered for an identity Kišib holds. |
| 240 | Its settings | "A collective under it" | `collective` (`data-k-item`) | Opens "A collective under it" (Table 37). | nothing on MOR | none | none named | `page/ui.ts:identityMenu`; `page/view.ts:collectiveForm` | Program and web client. |
| 241 | Its settings | "Remove from Ummia…" | `remove` (`data-k-item`) | Opens the question "Remove … from Ummia?" (Table 38). | nothing on MOR | kit `removeSaid`, `openConfirm` | none named | `page/ui.ts:identityMenu`; `kit/src/html.ts:removeSaid` | Below the line. |

*Table 34. The signing key’s words (dialog, opened by "Words"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 242 | The signing key’s words | "Show the same key as a string" (under the 24 words, grouped) | `data-key-string` | Unfolds the same key as a `morsk1…` string. | nothing on MOR | `modules/carry/src/key-html.ts` (`keyStringHtml`) | none named | `page/ui.ts:identityMenu`; `page/view.ts:wordsShown` | README, round 9 (F411). The chain key stays words only, and Ummia holds none. |
| 243 | The signing key’s words | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Kit. |

*Table 35. Line and homes (dialog, opened by "Line and homes"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 244 | Line and homes | "Copy ID" | `data-k-copy-id` | Copies the ID whole. | nothing on MOR (clipboard) | kit `ownId` | none named | `page/view.ts:lineShown`; `kit/src/html.ts:ownId` | Kit. |
| 245 | Line and homes | "Share your ID link" | `data-k-share` | Shares or copies the ID link. | nothing on MOR | kit `ownId` | none named | `page/view.ts:lineShown` | Kit. |
| 246 | Line and homes | "?" beside "Give Kišib this card at a change of keys." | `say` (kit) | Opens what Ummia's line card is: its latest act and how many of its acts Kišib cannot read (F373). | reads (when the app's state is read): this app's line at the identity's homes, after sending acts that waited unsent (`lineNow`, `sendWaiting`) | `clients/genesis/src/card-words.ts` (`cardWords`) | Identity draft 16 (the code names rule 35 in `LINE_SAY`) | `page/view.ts:lineShown`; `ummia.ts:Ummia.state` | The dialog also lists the identity's homes and relays. |
| 247 | Line and homes | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Kit. |

*Table 36. New words from Kišib (dialog, opened by "New words from Kišib"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 248 | New words from Kišib | "The new signing key: its 24 words, or its string (morsk1…)" | `renew` (field `words`) | Takes the new signing key. | nothing on MOR (typed) | `modules/carry/src/string.ts` (`fromCarried`) | none named | `page/view.ts:renewForm` | Program and web client. |
| 249 | New words from Kišib | "Use the new words" | `renew` | Op `renew`, as row 24. | reads: the identity's chain acts at its homes; writes the local store | `modules/carry/src/string.ts` | Identity draft 16 (a rotation of the signing key) | `page/ui.ts` submit (`renew`); `ummia.ts:Ummia.renew` | Program and web client. |
| 250 | New words from Kišib | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Kit. |

*Table 37. A collective under it (dialog, opened by "A collective under it"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 251 | A collective under it | field "A collective’s ID (mid1… or hex)" | `collective-add` (field `collective`) | Takes the collective's ID. | nothing on MOR (typed) | none | none named | `page/view.ts:collectiveForm` | Program and web client. |
| 252 | A collective under it | "Contacts" beside it | `data-k-pick-for` (`collective`) | Opens the contacts picker to fill the field. | reads: the identity's sealed contacts at its homes (op `contacts`) | kit `contactsButtonFor`; people cMIP | none named | `page/view.ts:collectiveForm` | Program and web client. |
| 253 | A collective under it | "Act for it" | `collective-add` | Op `collective add`: reads the collective's agreement in force and the area reaching its releases; keeps it where this identity holds a box there. | reads: the collective's chain and agreement at its places (`releaseArea`, `areaReaching`); makes: nothing; writes this app's settings | `clients/grants/src/member.ts` (`areaReaching`, `chainFor`) | Envelopes draft 12, type 0 (a release is a bake); Agreements draft 24, rules 58 and 60 (named in `ummia.ts`) | `page/ui.ts` submit (`collective-add`); `ummia.ts:Ummia.collectiveAdd` | Says why where it is refused ("You hold no box in the area reaching its releases"). |
| 254 | A collective under it | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Kit. |

*Table 38. Remove from Ummia… (question, opened by "Remove from Ummia…"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 255 | Remove from Ummia… | "Remove it" | `data-k-remove-yes` | Op `forget`: Ummia forgets the identity's signing words and what it kept about it, on this device. | nothing on MOR (the identity itself, its acts and homes are not touched) | kit `removeSaid` | none named | `page/ui.ts` click (`data-k-remove-yes`); `ummia.ts:Ummia.forget` | Program and web client. |
| 256 | Remove from Ummia… | "Keep it" | `data-k-remove-no` | Closes the question; nothing changes. | nothing on MOR | kit `removeSaid` | none named | `page/ui.ts` click (`data-k-remove-no`) | Kit. |
| 257 | Remove from Ummia… | "×" (Close) | `data-k-close` | Closes the question. | nothing on MOR | kit `openConfirm` | none named | `kit/src/dom.ts:openConfirm` | Kit. |

*Table 39. Relays (dialog, opened by "Relays"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 258 | Relays | "Relays your acts go to (specifications, releases, cards, drafts, reports), one per line" | `relays` (field `relays`) | Takes the relays acts go to. | nothing on MOR (typed) | none | none named | `page/view.ts:relaysForm` | Program and web client. |
| 259 | Relays | "Public relays Look asks, one per line" | `relays` (field `track`) | Takes the relays Look asks. | nothing on MOR (typed) | none | none named | `page/view.ts:relaysForm` | Program and web client. |
| 260 | Relays | "Save" | `relays` | Op `settings`: keeps both lists in this app's settings. | nothing on MOR (this app's settings) | none | none named | `page/ui.ts` submit (`relays`); `ummia.ts:Ummia.setSettings` | Program and web client. |
| 261 | Relays | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Kit. |

*Table 40. Bring an identity (dialog, opened by "Bring one" in the identity panel): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 262 | Bring an identity | "Its ID (mid1…, or its hexadecimal)" | `bring` (field `id`) | Takes the identity's ID. | nothing on MOR (typed) | none | none named | `page/view.ts:bringForm` | Program and web client. |
| 263 | Bring an identity | "Its signing key: its 24 words, or its string (morsk1…), as you wrote it down" | `bring` (field `words`) | Takes the signing key. | nothing on MOR (typed) | `modules/carry/src/string.ts` (`fromCarried`) | none named | `page/view.ts:bringForm` | Program and web client. |
| 264 | Bring an identity | "An address where it is found (one of its homes)" | `bring` (field `address`) | Takes one of its homes. | nothing on MOR (typed) | none | none named | `page/view.ts:bringForm` | Program and web client. |
| 265 | Bring an identity | "Relays, one per line, if it names none" | `bring` (field `relays`) | Takes relays to use. | nothing on MOR (typed) | none | none named | `page/view.ts:bringForm` | Program and web client. |
| 266 | Bring an identity | "Bring it" | `bring` | Op `bring`, as row 15. | reads: the identity's chain acts at the home given; writes the local store | `modules/carry/src/string.ts`; `clients/dub/src/carryin.ts` | Identity draft 16 (the identity chain) | `page/ui.ts` submit (`bring`); `ummia.ts:Ummia.bring` | Program and web client. |
| 267 | Bring an identity | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Kit. |

*Table 41. Use one from Kišib (dialog, opened by "Use one from Kišib" in the identity panel): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 268 | Use one from Kišib | "Ask Kišib to pair" | `runner-pair` | Op `runner pair`, as row 16. | nothing on MOR (a link to Kišib's runner on this computer) | `clients/dub/src/runner.ts`; the runner cMIP | none named | `page/view.ts:runnerForm`; `ummia.ts:Ummia.runnerPair` | Program only. |
| 269 | Use one from Kišib | "I approved it in Kišib" | `runner-look` | Reads the runner again, as row 17. | reads: Kišib's runner on this computer | `clients/dub/src/runner.ts` | none named | `page/ui.ts:runnerPart` | Program only. |
| 270 | Use one from Kišib | "Use it" / "Use it here" | `data-runner-take` | Op `runner take`, as row 18. | reads: the identity's chain acts at its homes; writes the local store | `clients/dub/src/runner.ts` | Identity draft 16 (the identity chain) | `page/ui.ts` click (`data-runner-take`); `ummia.ts:Ummia.runnerTake` | Program only. |
| 271 | Use one from Kišib | "?" beside "Kišib keeps the identity’s signing key on this Mac; Ummia holds none." | `say` (kit) | Opens the explanation. | nothing on MOR | none | none named | `page/view.ts:runnerForm` | Program only. |
| 272 | Use one from Kišib | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Kit. |

*Table 42. Contacts (kit panel, top left): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 273 | Contacts | "Find by nickname or name…" | `data-k-find` | Narrows the list as one types. | nothing on MOR | kit `contactsPanel` | none named | `kit/src/dom.ts` (`data-k-find`) | Kit. Opening the panel reads the list (op `contacts`): the identity's sealed contacts at its homes. |
| 274 | Contacts | a contact (its names) | `data-k-contact-open` | Opens its profile (Table 52). | nothing on MOR | kit `attachContacts` | none named | `kit/src/ids.ts:attachContacts`; `page/ui.ts:profileOf` | Kit. |
| 275 | Contacts | "Nickname…" | `data-k-nick` | Opens "Nickname for …" (Table 43). | nothing on MOR | kit `askNick` | none named | `kit/src/ids.ts:attachContacts` | Kit. |
| 276 | Contacts | "Remove" | `data-k-contact-do` | Opens "Remove … from your contacts?" (Table 44). | nothing on MOR | kit `ask` | none named | `kit/src/ids.ts:attachContacts` | Kit. |
| 277 | Contacts | "+ Add by ID (mid1…, or an ID link)" | `data-k-contact-add` (field `contact-id`) | Takes an ID or an ID link. | nothing on MOR (typed) | none | none named | `kit/src/ids.ts:attachContacts` | Kit. |
| 278 | Contacts | "Your nickname for it (only you see it)" | `data-k-contact-add` (field `contact-nick`) | Takes a nickname. | nothing on MOR (typed) | none | none named | `kit/src/ids.ts:attachContacts` | Kit. |
| 279 | Contacts | "Add to contacts" | `data-k-contact-add` | Op `contact add`: writes the contacts list's next version with that person. | makes: a private act (the people cMIP's sealed list) to the identity itself, sealed to its own encryption key and put at each of its homes | `cmips/cmip-people-draft-2.md` (`kit/src/engine/people.ts`, `changeContacts`; `kit/src/engine/known.ts`, `Known.change`) | none named | `kit/src/ids.ts:attachContacts`; `ummia.ts:Ummia.contactChange` | The one list every app reads (README, fix round 7, H100). |
| 280 | Contacts | "×" (Close) | `data-k-close` | Closes the panel. | nothing on MOR | kit panel | none named | `kit/src/dom.ts` (`closePanel`) | Kit. |

*Table 43. Nickname for … (kit dialog, opened by "Nickname…"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 281 | Nickname for … | "A nickname (optional): only you see it, sealed to you" | `data-k-nick-form` (field `nick`) | Takes the nickname. | nothing on MOR (typed) | none | none named | `kit/src/dom.ts:askNick` | Kit. |
| 282 | Nickname for … | "Save" | `data-k-nick-form` | Op `contact nick`: writes the contacts list's next version with the nickname (or without it, where emptied). | makes: as row 279 (a sealed list to oneself, at the homes) | `cmips/cmip-people-draft-2.md` | none named | `kit/src/ids.ts:attachContacts`; `ummia.ts:Ummia.contactChange` | Kit. |
| 283 | Nickname for … | "Keep it as it is" | `data-k-nick-skip` | Closes it; nothing changes. | nothing on MOR | none | none named | `kit/src/dom.ts:askNick` | Kit. |
| 284 | Nickname for … | "×" (Close) | `data-k-close` | Closes it. | nothing on MOR | kit `openConfirm` | none named | `kit/src/dom.ts:openConfirm` | Kit. |

*Table 44. Remove … from your contacts? (kit question, opened by "Remove"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 285 | Remove … from your contacts? | "Remove" | `data-k-ask-yes` | Op `contact remove`: writes the list's next version without that person. | makes: as row 279 (a sealed list to oneself, at the homes) | `cmips/cmip-people-draft-2.md` | none named | `kit/src/ids.ts:attachContacts`; `ummia.ts:Ummia.contactChange` | "Taken out of the one list, in every app holding this identity. Nobody is told." |
| 286 | Remove … from your contacts? | "Keep it" | `data-k-ask-no` | Closes it; nothing changes. | nothing on MOR | kit `ask` | none named | `kit/src/dom.ts:ask` | Kit. |
| 287 | Remove … from your contacts? | "×" (Close) | `data-k-close` | Closes it. | nothing on MOR | kit `openConfirm` | none named | `kit/src/dom.ts:openConfirm` | Kit. |

*Table 45. Contacts picker (kit, opened by "Contacts" beside a field taking an ID): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 288 | Contacts picker | "Find by nickname or name…" | `data-k-pick-find` | Narrows the list. | nothing on MOR | kit `attachContactsButtons` | none named | `kit/src/ids.ts:attachContactsButtons` | Kit. Opened from rows 64, 87, 113, 143, 252, 329. |
| 289 | Contacts picker | a contact (its names) | `data-k-picked` | Fills the field with its ID; the field shows the name. | nothing on MOR | kit `attachContactsButtons` | none named | `kit/src/ids.ts:attachContactsButtons` | Kit (H119). |

*Table 46. ID and hash buttons (kit, wherever an ID, act ID or hash is shown short): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 290 | ID and hash buttons | a short ID, act ID or hash | `data-k-idform` | First tap shows it whole, a second copies it. | nothing on MOR (clipboard) | kit `idButton`, `hashButton`, `actId`, `attachIds` | none named | `kit/src/ids.ts:idButton`, `attachIds`; `page/view.ts:hashCopy`, `actCopy`, `idCopy` | Kit (README, fix round 7, H121). |
| 291 | ID and hash buttons | "Open profile" (beside a person's ID shown whole) | `data-k-open-profile` | Opens that identity's profile (Table 52). | nothing on MOR | kit `attachIds` | none named | `kit/src/ids.ts:attachIds`; `page/ui.ts:profileOf` | Kit. |
| 292 | ID and hash buttons | "Ask again" (beside a name that could not be read) | `data-k-name-retry` | Op `names` (fresh): reads the identity's names again. | reads: the name the identity publishes for itself (naming cMIP) where its acts are found; nicknames from the sealed contacts | `cmips/cmip-naming-draft-1.md` (`clients/dub/src/names.ts`, `namesOf`; kit `Known`) | none named | `kit/src/ids.ts:attachIds`; `ummia.ts:Ummia.names` | Kit (H96, H106). Every identity shown has its names asked for. |

*Table 47. act card (kit): the card, its signer's menu and its act's menu: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 293 | act card (kit) | the signer's names, at the top of a card | `data-k-menu` (`signer`) | Opens the signer's menu. | nothing on MOR | kit `signerMenu`, `attachCards` | none named | `kit/src/html.ts:signerMenu`; `kit/src/dom.ts:attachCards` | Every card in Look's feed is a kit act card. |
| 294 | act card (kit) | the act's short ID, at the top right of a card | `data-k-menu` (`act`) | Opens the act's menu. | nothing on MOR | kit `actMenu` | none named | `kit/src/html.ts:actMenu` | Kit. |
| 295 | act card (kit) | "Copy ID" (signer's menu) | `copy-id` (`data-k-item`) | Copies the signer's ID. | nothing on MOR (clipboard) | kit | none named | `kit/src/dom.ts:attachCards` | Handled by the kit itself. |
| 296 | act card (kit) | "Copy ID link" (signer's menu) | `copy-link` (`data-k-item`) | Copies the signer's ID link. | nothing on MOR (clipboard) | kit | none named | `kit/src/dom.ts:attachCards` | Handled by the kit itself. |
| 297 | act card (kit) | "Open profile" (signer's menu) | `profile` (`data-k-item`) | Opens the signer's profile (Table 52). | nothing on MOR | none | none named | `page/ui.ts` (`choose`, `profile`), `profileOf` | Kit menu; Ummia's handling. |
| 298 | act card (kit) | "Follow: add to contacts" (signer's menu) | `follow` (`data-k-item`) | Opens "Follow: add to contacts" (Table 48). | nothing on MOR | none | none named | `page/ui.ts` (`choose`, `follow`) | Not on one's own acts. |
| 299 | act card (kit) | "Following: remove from contacts" (signer's menu) | `unfollow` (`data-k-item`) | Opens Contacts, where Nickname… and Remove are. | nothing on MOR | kit `attachContacts` | none named | `page/ui.ts` (`choose`, `unfollow`) | H100: the one list. |
| 300 | act card (kit) | "Follow their releases" (signer's menu, Ummia's own) | `follow-releases` (`data-k-item`) | Opens "Follow their releases" (Table 49). | nothing on MOR | none | none named | `page/ui.ts` (`signerItems`, `choose`) | Not on one's own acts. |
| 301 | act card (kit) | "Mute" (signer's menu) | `mute` (`data-k-item`) | Opens "Muting is Dub’s" (Table 50). | nothing on MOR | none | none named | `page/ui.ts` (`choose`, `mute`) | Ummia does not mute: it says muting is done in Dub. |
| 302 | act card (kit) | "Unmute" (signer's menu) | `unmute` (`data-k-item`) | Opens "Muting is Dub’s". | nothing on MOR | none | none named | `page/ui.ts` (`choose`, `unmute`) | As row 301. |
| 303 | act card (kit) | "Copy act ID" (act's menu) | `copy-act` (`data-k-item`) | Copies the act's ID. | nothing on MOR (clipboard) | kit | none named | `kit/src/dom.ts:attachCards` | Handled by the kit itself. |
| 304 | act card (kit) | "Open what it answers" / "Open what it corrects" (act's menu) | `open` (`data-k-item`) | Opens "What it answers" (Table 51). | nothing on MOR | none | none named | `page/ui.ts` (`choose`, `open`) | Disabled, with "nothing", where the act answers and corrects nothing; Ummia's cards give neither, so it is always disabled here (as read). |
| 305 | act card (kit) | "Why it’s valid" (act's menu) | `why` (`data-k-item`) | Opens "Why it’s valid" (Table 53). | nothing on MOR (what the core library judged when the feed was read) | none | none named | `page/ui.ts` (`choose`, `why`) | Kit menu; Ummia's text. |
| 306 | act card (kit) | "Add to accepted list" (act's menu, Ummia's own) | `accept` (`data-k-item`) | Opens "Add to accepted list" (Table 30) with the specification's hash and title. | nothing on MOR | none | none named | `page/ui.ts` (`actItems`, `choose`) | Disabled, with "not a specification", on a card that is no specification. |
| 307 | act card (kit) | "Rely on it" (act's menu) | `rely` (`data-k-item`) | Opens "Rely on it" (Table 54). | nothing on MOR | none | none named | `page/ui.ts` (`choose`, `rely`) | Kit menu. |
| 308 | act card (kit) | "Anchor it" (act's menu) | `anchor` (`data-k-item`) | Reads the anchoring lines (op `releases`) and opens "Anchor it" (Table 55). | nothing on MOR | none | none named | `page/ui.ts` (`choose`, `anchor`) | Kit menu. |
| 309 | act card (kit) | "Correct it" (act's menu, on one's own acts) | `correct` (`data-k-item`) | Opens "Correct it" (Table 56). | nothing on MOR | none | none named | `page/ui.ts` (`choose`, `correct`) | Only on one's own acts. |
| 310 | act card (kit) | "Corrected" (a fold on a corrected act) | `data-k-corrected` | Would show the earlier version beneath a correction. | nothing on MOR | kit `attachCards` | none named | `kit/src/dom.ts:attachCards` | Not reached in Ummia: its cards carry no earlier version (as read). |

*Table 48. Follow: add to contacts (dialog, opened by "Follow: add to contacts"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 311 | Follow: add to contacts | "Your nickname for it (optional: only you see it)" | `follow` (field `name`) | Takes a nickname. | nothing on MOR (typed) | none | none named | `page/ui.ts:followForm` | The form's id is built at run time (`follow` or `follow-releases`). |
| 312 | Follow: add to contacts | "Add to contacts" | `follow` | Op `follow`: adds the signer to the one contacts list. | makes: as row 279 (the people cMIP's sealed list to oneself, at the homes) | `cmips/cmip-people-draft-2.md` | none named | `page/ui.ts` submit (`follow`); `ummia.ts:Ummia.follow` | Program and web client. |
| 313 | Follow: add to contacts | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Kit. |

*Table 49. Follow their releases (dialog, opened by "Follow their releases"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 314 | Follow their releases | "Your nickname for it (optional: only you see it)" | `follow-releases` (field `name`) | Takes a nickname. | nothing on MOR (typed) | none | none named | `page/ui.ts:followForm` | The form's id is built at run time. |
| 315 | Follow their releases | "Follow their releases" | `follow-releases` | Op `follow releases`: adds the signer to the contacts list and saves a point in Look for their releases. | makes: as row 279 (the sealed contacts list); and a saved point in this app's settings | `cmips/cmip-people-draft-2.md` | none named | `page/ui.ts` submit (`follow-releases`); `ummia.ts:Ummia.followReleases` | "Their releases, in Look’s saved points: the one contacts list, here it filters." |
| 316 | Follow their releases | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Kit. |

*Table 50. Muting is Dub’s (dialog, opened by "Mute" or "Unmute"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 317 | Muting is Dub’s | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `page/ui.ts` (`choose`, `mute`) | Its only text: Ummia shares the one contacts list; muting is done in Dub. |

*Table 51. What it answers (dialog, opened by "Open what it answers"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 318 | What it answers | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `page/ui.ts` (`choose`, `open`) | Its only text: "It answers nothing." See row 304: not reached as read. |

*Table 52. You / Their profile (dialog, opened by "Open profile" or a contact): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 319 | Their profile | "Point Look at them" | `data-point-id` | Points Look's feed at that identity. | reads: as Look (row 66) | none | none named | `page/ui.ts:profileOf`, click (`data-point-id`) | Titled "You" for one's own identity, else by its name or "Their profile". |
| 320 | Their profile | "Follow their releases" | `data-follow-releases` | Opens "Follow their releases" (Table 49). | nothing on MOR | none | none named | `page/ui.ts:profileOf`, click (`data-follow-releases`) | Program and web client. |
| 321 | Their profile | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Its ID is shown with the kit's ID button (row 290). |

*Table 53. Why it’s valid (dialog, opened by "Why it’s valid"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 322 | Why it’s valid | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `page/ui.ts` (`choose`, `why`) | Its text: "Its signature and its place in its signer’s sequence hold, judged through its signer’s chain by the core library", or the card's alarm. |

*Table 54. Rely on it (dialog, opened by "Rely on it"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 323 | Rely on it | "?" beside "Relying on an act keeps it visible as disputed should its author ever disown it." | `say` (kit) | Opens the explanation (a witness act). | nothing on MOR | none | Identity draft 16, type 15 (named in the explanation) | `page/view.ts:relyForm` | Program and web client. |
| 324 | Rely on it | "Type RELY to sign the witness act" | `rely` (field `typed`) | Takes the word RELY. | nothing on MOR (typed) | none | none named | `page/view.ts:relyForm` | Anything else is refused: nothing is signed. |
| 325 | Rely on it | "Sign the witness act" | `rely` | Op `rely`: signs a witness act naming that act, with the core's fixed explanation. | makes: a public witness act (Identity type 15) naming the act, sent to the identity's homes and the relays acts go to | `clients/genesis/src/identity.ts` (`witness`, `WITNESS_EXPLANATION`) | Identity draft 16, type 15 (named in `ummia.ts` and `view.ts`; F110) | `page/ui.ts` submit (`rely`); `ummia.ts:Ummia.rely` | Refused on one's own act. Says where no home took it. |
| 326 | Rely on it | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Kit. |

*Table 55. Anchor it (dialog, opened by "Anchor it"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 327 | Anchor it | "?" beside "Anchoring is optional: offered by a service, its tier chosen here, prepared for Damgar and paid there." | `say` (kit) | Opens the explanation. | nothing on MOR | none | none named | `page/view.ts:anchorForm` | The same form as Table 21, for any act. |
| 328 | Anchor it | "The anchoring service’s ID" | `form.anchor` (field `service`) | Takes the service's ID. | nothing on MOR (typed) | none | none named | `page/view.ts:anchorForm` | Program and web client (as read). |
| 329 | Anchor it | "Contacts" beside it | `data-k-pick-for` (`service`) | Opens the contacts picker. | reads: the identity's sealed contacts at its homes (op `contacts`) | kit `contactsButtonFor`; people cMIP | none named | `page/view.ts:anchorForm` | Kit. |
| 330 | Anchor it | "Read its offer" | `form.anchor` (no tier chosen) | Op `anchor offers`, as row 144. | reads: the service's Agreements publications and Money type 5 acts (price tags) at its places | `cmips/cmip-anchoring-draft-7.md` | Money draft 14, type 5; Agreements draft 24 (a publication) | `page/ui.ts` submit (`anchor`); `anchor.ts:offers` | Program and web client (as read). |
| 331 | Anchor it | "Its standing offer, and a tier" | `form.anchor` (field `choice`) | Chooses the offer and tier. | nothing on MOR (chosen) | none | none named | `page/view.ts:anchorForm` | Program and web client (as read). |
| 332 | Anchor it | "Prepare the payment for Damgar" | `form.anchor` (a tier chosen) | Op `anchor ask`, as row 146, for this act. | makes: a private money message (a draft for Damgar), sealed to the identity itself and left at its homes | `cmips/cmip-anchoring-draft-7.md`; money messages cMIP (`clients/damgar/src/messages.ts`) | none named (a Money layer message, by its fields) | `page/ui.ts` submit (`anchor`); `ummia.ts:Ummia.anchorRelease` | The web client checks no anchor afterwards: it follows no chain. |
| 333 | Anchor it | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Kit. |

*Table 56. Correct it (dialog, opened by "Correct it"): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 334 | Correct it | "Sign a later card" (on a specification) | `card-new` | Opens the card dialog for it (Table 23). | nothing on MOR | `cmips/cmip-specification-card-draft-1.md` | Development draft 12, rule 4 (named in the dialog: "A specification is never corrected") | `page/ui.ts` (`choose`, `correct`), click (`card-new`) | On a release the dialog says to publish the next one, with no button. |
| 335 | Correct it | "×" (Close) | `data-k-popup` (`close`) | Closes the dialog. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Kit. |

*Table 57. pop-up frame (kit, around every dialog): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 336 | pop-up frame | "←" (Back) | `data-k-popup` (`back`) | Goes back to the dialog this one was opened from. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (pop-up) | Shown only where one dialog was opened from another (a profile, then Follow their releases). |
| 337 | pop-up frame | "Close it" (in "Close it?", where something was typed) | `data-k-leave-yes` | Closes the dialog; what was typed is not kept. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (leave question) | Kit. |
| 338 | pop-up frame | "Keep writing" (in "Close it?") | `data-k-leave-no` | Keeps the dialog open. | nothing on MOR | kit pop-up | none named | `kit/src/dom.ts` (leave question) | Kit. |

*Table 58. Kišib’s panel (program only, while an operation waits on Kišib for an identity it holds): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 339 | Kišib’s panel | Kišib's own panel, framed in Ummia's page (by Kišib, for Ummia) | `openSlot` (kit) | Shows what Kišib asks to approve (op `runner asking`); what is approved there is Kišib's, not Ummia's. | nothing on MOR from Ummia's side; Kišib signs what the person approves there | the runner cMIP; kit `openSlot` | none named | `page/ui.ts` (`b.ask` watch); `ummia.ts:Ummia.runnerAsking` | Program only; never in the web client. What the panel holds is Kišib's own page, not listed here. |
| 340 | Kišib’s panel | "×" (Close) | `openSlot` (kit; its close button) | Closes the frame and drops the request (op `runner drop`). | nothing on MOR | kit `openSlot` | none named | `page/ui.ts` (`closed`); `ummia.ts:Ummia.runnerDrop` | Program only. |

*Table 59. web client (`static/web.html` and `src/web/`, for testing only): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 341 | web client | "For testing only. … ?" (the banner on every page) | `for-testing-only` (`details`) | Opens the risks in plain words: whoever serves the page could copy the signing key; the browser's storage can be lost or read; what is published is public and for good, and this page makes no release and checks no anchor. "Never bring a real identity here." | nothing on MOR | none | none named | `page/view.ts:WEB_BANNER`; `static/web.html` | In the page's HTML itself, so it shows even where the script does not run. |
| 342 | web client | "What is MOR?" (in the banner) | `data-k-mor` | Opens dubsar.org's front page in a new tab. | nothing on MOR | kit `whatIsMor` | none named | `page/view.ts:WEB_BANNER` | A link. |

## Counts

The script fetched from branch `claude/dubweb-prep-prompts` at commit `2fc24cd4e15a579e58112ca6d899b2ed50f166b5` (not committed here), run as `python3 -I ../count.py reports/dubweb/prep/inventory-ummia.md clients/ummia`. Its whole output:

```text
inventory: reports/dubweb/prep/inventory-ummia.md
rows: 342
     5  command line
     3  Pair this browser
    11  First, an identity
     2  status note
     5  a signing key changed elsewhere
     1  rules line
    12  the four tiles
     5  Look
    27  The feed
    12  A specification’s page
     5  One specification’s acts
     4  Discuss
     9  MIP drafts
     4  Start a MIP
     3  Discussions
     3  Reply
     6  Bug reports
     4  Publish
     2  Who acts
    18  A release
     6  Anchor it on Bitcoin (optional)
    34  A cMIP or Module
    10  Its card
     2  Anchoring
     3  Published here
     9  Choose
     5  Rules I follow
     4  Accept by hash (dialog)
     3  Accept by hash (part)
     4  Add to accepted list
     5  Ummia’s own rules
    10  identity panel
     5  Its settings
     2  The signing key’s words
     4  Line and homes
     3  New words from Kišib
     4  A collective under it
     3  Remove from Ummia…
     4  Relays
     6  Bring an identity
     5  Use one from Kišib
     8  Contacts
     4  Nickname for …
     3  Remove … from your contacts?
     2  Contacts picker
     3  ID and hash buttons
    18  act card (kit)
     3  Follow: add to contacts
     3  Follow their releases
     1  Muting is Dub’s
     1  What it answers
     3  Their profile
     1  Why it’s valid
     4  Rely on it
     7  Anchor it
     2  Correct it
     3  pop-up frame
     2  Kišib’s panel
     2  web client

code: clients/ummia/src/page/*.ts, read as text, never run
<button occurrences: 69
distinct data-action values: 23; built at run time: 1
distinct <form id> values: 17
commands in src/cli.ts: 4
data-* attribute names (occurrences): acting (1), action (30), add (1), card (1), copy (2), digest (1), discussion (1), follow-releases (1), hash (7), id (6), k-col (1), k-item (1), k-open (1), key (5), label (1), on (1), path (4), plan (3), point-id (1), point-release (2), release (2), runner-take (1), saved-remove (1), spec (6), tab (1), thread (1), title (4), to (3)

data-action: 23 in the code, 23 named in the inventory

<form id>: 17 in the code, 17 named in the inventory

cli commands: 4 in the code, 4 named in the inventory

data-action built at run time (list each in a row by hand):
  ${e(confirmAction)}

hyphenated names in backticks in the inventory that are no data-action, form id, command or data-* name of the code (look again, or they are something else):
  contact-id
  contact-nick
  copy-act
  copy-id
  copy-link
  data-acting
  data-action
  data-add
  data-copy
  data-follow-releases
  data-k-add
  data-k-ask-no
  data-k-ask-yes
  data-k-back
  data-k-close
  data-k-col
  data-k-contact-add
  data-k-contact-do
  data-k-contact-open
  data-k-copy-id
  data-k-corrected
  data-k-filter
  data-k-find
  data-k-id-field
  data-k-idform
  data-k-idmenu
  data-k-item
  data-k-keychanged
  data-k-layer
  data-k-leave-no
  data-k-leave-yes
  data-k-menu
  data-k-mor
  data-k-name-retry
  data-k-nick
  data-k-nick-form
  data-k-nick-skip
  data-k-open
  data-k-open-profile
  data-k-pick-find
  data-k-pick-for
  data-k-picked
  data-k-point
  data-k-popup
  data-k-remove-no
  data-k-remove-yes
  data-k-rule
  data-k-rule-stop
  data-k-rule-where
  data-k-rules-ask
  data-k-share
  data-k-status-close
  data-k-tile
  data-k-under
  data-k-use
  data-key
  data-key-string
  data-path
  data-point-id
  data-point-release
  data-runner-take
  data-saved-remove
  data-spec
  data-tab
  for-testing-only
  mip-text
  pair-code
  saved-none
  spec-file
  ummia-rules
```

a count is not a check: it says how much was looked at, never that a row is right.

**Not named in the inventory.** The script reports none: 23 of 23 `data-action` values, 17 of 17 form ids and 4 of 4 commands are named.

**Built at run time.** The one `data-action` built at run time, `${e(confirmAction)}` (`page/view.ts:review`), takes two values, each listed by hand: confirm (rows 99, 172 and 189) and release confirm (row 137). Two form ids are built at run time too, so the script cannot see them: follow and follow-releases (`page/ui.ts:followForm`), rows 311 to 316.

**The data-* names the script lists.** Those that are handlers are in rows: action (every `data-action` row), add (9, 10), runner-take (18, 270), saved-remove (68), spec (69, 82, 106, 195, 208), point-release (70, 79), point-id (319), follow-releases (320), copy (75, 80), acting (122, 123), tab (30), k-col (the column rows 40 to 44, 89 to 92, 118 to 121, 197 to 205), k-item (the menu rows 237 to 241 and 295 to 309), k-open (28, 31). The others carry a value for a control already in a row, and have no row of their own: digest and plan (the read-back's buttons), hash, label, title, discussion, to, key, path, id, on, release. Two mark a box and no handler reads them in the page, as read: card (a card on a specification's page) and thread (a thread in Discussions).

**The hyphenated names the script asks to look at again.** None is a handler the code lacks. They are, by kind:

- attributes written as the HTML writes them, with their data- prefix, where the script keeps names without it: those of Ummia's page (data-acting, data-add, data-copy, data-follow-releases, data-key, data-path, data-point-id, data-point-release, data-runner-take, data-saved-remove, data-spec, data-tab, data-action), the kit's (every data-k- name in the list: drawn by the kit, or written in Ummia's page for the kit to read, as data-k-col, data-k-id-field, data-k-item and data-k-open are), and data-key-string, drawn by `modules/carry/src/key-html.ts`;
- the kit's own menu keys on the act card, copy-id, copy-link and copy-act, handled by the kit itself (rows 295, 296, 303);
- the field names of the kit's add-a-contact form, contact-id and contact-nick (rows 277, 278);
- ids and classes that are no form id: pair-code and spec-file (two inputs, rows 7 and 150), for-testing-only (the web client's banner, row 341), mip-text (a form's class, rows 94 and 95);
- the column keys saved-none and ummia-rules, values of data-k-col (rows 44 and 205).

**Buttons.** The script counts 69 `<button` in Ummia's page files; the kit draws the rest (its menus, panels, pop-ups and their frames), which is why the inventory holds more rows than that.

## Open

The rows whose act, cMIP or core rule I could not tell, each with what I looked at.

1. **Agreements rule 58** (rows 123, 137, 228, 253). The code names "Agreements rule 58" for the keyless collective: a member acts for a collective with their own key, naming it (`acting.ts`, `releases.ts`, `ummia.ts`, `kit/src/engine/rules.ts`). In the placed `spec/MIR-agreements-draft-24.md`, rule 58 is headed "Two chains" and rule 56 "A collective is an identity its members act for". I looked at the code's comments and the rule headings only; I could not tell whether the number comes from an earlier draft. Rule 60, "Layers: who acts for the collective", fits the code's use (rows 137, 140, 253).
2. **Two act types not followed** (rows 137, 146, 332). The negotiation message sent to a collective's other holders (`clients/repo/src/proposals.ts`, `negotiate`: sealed to each holder, left in their inbox, under the repo's Agreements spec) and the anchor's payment prepared for Damgar (`clients/damgar/src/messages.ts`, `sendDraft`: sealed to oneself, left at the homes): I read both only at the call and at the head of the function, so the layer is given and the act type is not.
3. **An extension's layer ticks** (rows 163 to 166). The form offers four ticks, "Identity", "Envelopes and Text", "Money", "Agreements", valued 0 to 3, and `spec.ts:specContent` writes the values ticked into field 10 as they are. README, round 8, says the layers are numbered anew (Text 1, Envelopes 2, Money 3, Agreements 4, Development 5) and that "an extension's layers are read in the new numbers". README says one thing, the form writes another; I did not follow how Look reads field 10 back, so I could not tell which numbering an act published here ends up in.
4. **Which draft of a cMIP** (rows 16 to 18, 66, 134, 137, 144, 146). The code names one draft where `cmips/` holds later ones: the runner cMIP, `cmips/cmip-runner-draft-2.md` at the head of `clients/dub/src/runner.ts` and "draft 4" further on, drafts 1 to 6 in `cmips/`; the release manifest cMIP, draft 4 in `kit/src/engine/rules.ts`, draft 5 also in `cmips/`; the anchoring cMIP, draft 7 in `clients/damgar/src/specs.ts` and the README, draft 8 also in `cmips/`; the money messages cMIP, draft 5 in `clients/damgar/src/specs.ts`, draft 1 at the head of `clients/damgar/src/messages.ts`; the website cMIP, whose listing code (`clients/site/src/listing.ts`) names no draft, drafts 2 to 12 in `cmips/`. The rows give the draft the code names; none was checked against its text.
5. **Paths that seem never reached** (rows 304, 310, 318). "Open what it answers" is disabled where an act answers and corrects nothing, and Ummia's cards give neither, so the dialog "What it answers" (which always says "It answers nothing.") and the kit's "Corrected" fold seem never reached. Read from `page/ui.ts` (`cardOf`, `itemCard`) and `kit/src/html.ts:actMenu`; only running would confirm it.
6. **The web client** (rows 10, 118 to 141, 234, 339 to 342). Its differences are read from `src/web/app.ts` (no releases, no chain, no runner), the page's web flags and the banner's words. Which other operations fail there, if any (`folders` is answered only by the program's server), only running would tell.
7. **When the key check runs** (row 22). Op `check` is asked by the page (`page/ui.ts`); on which events beyond the first drawing I did not follow.
8. **The contacts read** (rows 28, 64, 87, 113, 143, 252, 329). The kit asks op `contacts` when the list or a picker opens; whether each opening reads the homes again or uses what was read (its `fresh` argument) I did not follow.
