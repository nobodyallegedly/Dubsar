# Edubba: its feature inventory, screen by screen

The wish, in his words (10 December 2026): "We’re working towards a final draft."

His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

A record of work by DubWeb, of the Dubsar Suite, in its preparation wave of 27 December 2026 (`docs/plan.md`, wave 0). Read, not run: nothing of the app was built or run. Not matched against MOR's removal list: that is done later, at the pin. A proposal and a record of work, not a decision.

Ground: Dubsar `main` at `2796037`; MOR core at `MOR-REV`, `1b977624` (`1b9776242118dbbe368f9700e48461d80e878997`), placed by `scripts/place-mor.sh`. Folder `clients/desk`; README `clients/desk/README.md`.

## Plain words first

**What Edubba is.** Edubba is the tablet house: a program on the owner's computer, with its page in a browser paired to it, that holds identities, agents and its part of real collectives in its own folders. In it a person makes or brings identities; runs agents that answer on MOR with Claude under terms they sign; founds collectives and runs their members, money and keepers; publishes files under price tags, claims, ownership agreements and publications; and makes and tracks vows. It signs no money act: whatever touches money is prepared as a draft that Damgar reads and signs or not. A web client, for testing only, runs most of the same page in the browser alone, without Agents.

**Its folders.** The task names `~/mor-desk` and `~/mor-collective`. The code's default is `~/edubba`, or `~/mor-desk` where an earlier install keeps it; the collectives' folder is `~/mor-collective`, else `~/edubba/collective` (`src/cli.ts`).

**Its screens**, in the order a person meets them: the command line; "Pair this browser"; "First, an identity"; the frame around every screen (the top bar, the tiles, the kit's pieces, the lines under the top); Identities (the identity panel and its pop-ups: make, bring, use one from Kišib, name, words, line, new words, remove); "This app" (the settings that were a tab once), with "Choose a folder", "Rules I follow" and Contacts; Agents (the first-use window, the API key, each agent's Talk, Queue, Mind and Terms, its grants); Collectives (found, the grid "Who decides what", a founding in progress, the shares, bring, To sign, each collective's Act, Members, Money, Keepers); the read-back before every signature; Publishing (who acts, the four ways in, what was published, its To sign, its sales); Vows (Track, a new vow, those published here); and the act card with its two menus and the pop-ups they open. **73 screens, 327 rows.** The task's list names "Identities" and "Settings": in the code they are the identity panel and its foot, "This app" (README: round 4), and are inventoried under those names. "Drafts from Claude" are gone from the page (README: round 4); what Claude does now is the agents' answers.

**What could not be followed to its act, and why.**

- **Kišib's panel.** Where an identity is used through Kišib's runner, Kišib draws its own panel in a frame Edubba cannot read: what is signed there is Kišib's, not counted here.
- **Code that is never drawn, or never reached.** The test collectives are gone from Edubba (README: fix round 7), and the code that served them stays: the tab "Members, money and endings", the post box's picture and "Review", the read-back of a collective's correction, and "Correct it", which the kit offers only on an act marked one's own and which Edubba marks so only on a test collective's posts. Some controls exist only in code no screen draws: the read-back's "Close" (`dismiss`), the modal's × (`modal-close`), "← Back to NAME" (`agent-back`, taken out of the pop-up), the constitution's own "Close". Some page functions are defined and never called: `history` ("Send again", `resend`), `diaryAsk` (`diary-read`), `diary`, `memoryCard`, `permissions`, `posts`, `vowSalesShown` (`pub-confirm-sale`), `notifiedItem` (`src/page/parts.ts`) and `modal` (`src/page/view.ts`). Those a screen still holds a place for have their row, marked as never seen or not reachable; those no screen draws at all are answered under Counts.
- **Operations no button calls**: `machine terms`, `runner unpair`, `record`, `identity posts`, `identity correct`, `real contacts`, `real contact add`, `real contact remove`, `real to show`; and `real release prepare`, refused ("A collective’s release is made in Ummia…"). They have no row: nothing on a screen reaches them.
- **The core texts.** As asked, `spec/` was not read. The column names the text of the layer the code names, with the rule as the code or the README names it; the code often cites an earlier draft than the file at MOR-REV (Agreements 14 to 17, Envelopes 11, Money 10 and 11), said in the row where it does. No rule number here was checked against its text.

**How to read the tables.** One numbering runs across the file. A row is one thing a person can do, or, marked "(shown)" or "(cards…)", one thing shown that reads from MOR or says what a person needs before they act. A handler in backticks is exactly as in the code: a bare word is a `data-action` value, a form's id, a menu key or a command; `data-x="value"` is a data-* attribute with its value; "a form's class" says so where a form has no id. Code is `file:function`, the file relative to `clients/desk/` unless it starts `clients/` or `modules/`. Everything under Agents, and every row marked "Program only", is the program's alone; every other row is in the web client too, as far as its operation is in the web client's list (`WEB_OPS`, `src/ops.ts`). Where the code uses the browser's own dialogs (`confirm()` six times, `prompt()` twice, `src/page/ui.ts`), the row says so: the kit's own `ask` says the browser's own dialog is never used (H90).

## Starting Edubba

### command line

*The command line (`src/cli.ts`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 1 | command line | `open [--dir DIR] [--collective DIR] [--port N] [--regtest RUN_DIR]`: "Start the program if it is not running, and open its page in the browser, paired by a one-time link." | `open` | Stops the collective client's program if one was left running on the collectives' folder ("so two programs never sign from one file"), remembers the regtest run folder if given, starts the program in the background and opens the page with a one-time pairing link | nothing on MOR | none | none named | `src/cli.ts:main` → `src/launch.ts:stopProgram`, `openProgram`; `rememberRegtest` (Damgar's `chain.ts`) | Program only. With `--regtest`, Edubba follows that regtest chain to check Bitcoin anchors. The help names the port and the page's address on this machine: written here `<port>` and `<address>`. README says "a page in the browser, no command line", and the help's own first line "with no command line": these commands are the one there is |
| 2 | command line | `run [--dir DIR] [--collective DIR] [--port N]`: "Run the program here, in the foreground." | `run` | Serves the page and every operation in the foreground until stopped (SIGTERM or SIGINT) | nothing on MOR by itself; the program it runs makes acts with no button pressed: each agent's answers to its owner's acts, picks and nudges (see Agents) | none | none named | `src/cli.ts:main` → `src/server.ts:serve` | Program only. The help gives `run` no `--regtest`, but `main` passes `--regtest` to `chainFrom` for `run` too |
| 3 | command line | `stop [--dir DIR]`: "Stop the running program." | `stop` | Stops the program running on that folder | nothing on MOR | none | none named | `src/cli.ts:main` → `src/launch.ts:stopProgram` | Program only |
| 4 | command line | `check URL [--built DIR]`: "Compare Edubba's web client (testing only) as a server serves it with the release in built/, byte for byte." | `check` | Fetches each of the web client's files from URL and compares it with `built/`: prints `SAME: …`, or one `DIFFERS …` line per file and exits with 1 | nothing on MOR | none | none named | `src/cli.ts:check`; the files are `WEB_FILES` (`src/released.ts`) | Program only. The one command that reaches a server other than the program |
| 5 | command line | No command, or any other word: the help text | `default` (the `switch` of `main`) | Prints the help | nothing on MOR | none | none named | `src/cli.ts:main` | Program only. The folder defaults to `~/edubba`, or `~/mor-desk` where an install from before keeps it; the collectives' folder to `~/mor-collective`, else `~/edubba/collective` |

### Pair this browser

*Shown by the program's page to a browser it does not know: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 6 | Pair this browser | "Pair this browser": a code, and "Pair" | `pair` | Pairs this browser's own key with the program; from then on the page's requests, each signed by that key, are answered | nothing on MOR | none | none named | `src/page/ui.ts:submit` (form `pair`) → `src/ops.ts` op `pair` → `clients/collective/src/access.ts:pair` | Program only. The browser's key is an Ed25519 key made in the browser, its private half not extractable, kept in IndexedDB (`src/page/keystore.ts`); each request is signed over the line "MOR desk, version 1" (`src/page/api.ts:Client`) |
| 7 | Pair this browser | The page opened by `open`, its address ending `#pair=` and a code: nothing to press | `#pair=` (read by `start`) | Pairs at once with the code in the link, then reads the program's state | nothing on MOR | none | none named | `src/page/ui.ts:start` → op `pair` | Program only |

### First, an identity

*Shown while Edubba holds no identity: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 8 | First, an identity | "Make one" | `data-add="make"` | Opens "Make an identity" | nothing on MOR | none | none named | `src/page/view.ts:firstScreen`, `ADD`; `src/page/ui.ts:click` → `addPart` | Disabled on the web client ("in Dub, or in Edubba on a computer") |
| 9 | First, an identity | "Bring one" (the primary button) | `data-add="bring"` | Opens "Bring an identity" | nothing on MOR | none | none named | `src/page/view.ts:firstScreen`; `src/page/ui.ts:click` → `addPart` | Web client too |
| 10 | First, an identity | "Use one from Kišib" | `data-add="kishib"` | Opens "Use one from Kišib" | nothing on MOR | none | none named | `src/page/view.ts:firstScreen`; `src/page/ui.ts:click` → `addPart` | Disabled on the web client |

## The frame around every screen

### top bar

*The line at the top of every screen: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 11 | top bar | "Contacts", top left | `data-k-open="contacts"` | Opens the Contacts panel, the list read afresh | reads: the contacts list sealed to the identity in use, at its homes | `cmip-people-draft-2.md` | none named | `clients/kit/src/html.ts:contactsButton`; `clients/kit/src/ids.ts:attachContacts` → op `contacts` → `src/known.ts` | Web client too. The screen is "Contacts" below |
| 12 | top bar | Edubba's mark (its title: "The tiles") | `home-tiles` | Back to the tiles | nothing on MOR | none | none named | `src/page/view.ts:topBar`; `src/page/ui.ts:click` | |
| 13 | top bar | The "Agents" tab | `data-tab="agents"` | Opens Agents at its first agent, or at "+ Add an agent" | nothing on MOR | none | none named | `src/page/view.ts:topBar`, `firstPart`; `src/page/ui.ts:click` | Program only: not drawn on the web client (`tabsHere`) |
| 14 | top bar | The "Collectives" tab, with a count of what waits to be signed | `data-tab="collectives"` | Opens Collectives at its first collective, or at "+ Found a collective" | nothing on MOR | none | none named | `src/page/view.ts:topBar`, `firstPart`; `src/page/ui.ts:click`, `counts` | Web client too |
| 15 | top bar | The "Publishing" tab | `data-tab="publishing"` | Opens Publishing at "1 · Upload" | reads: Publishing's own record (op `publishing`) | none | none named | `src/page/view.ts:topBar`; `src/page/ui.ts:click`, `readPublishing` | Web client too |
| 16 | top bar | The "Vows" tab | `data-tab="vows"` | Opens Vows at "Track" | reads: as "Track" does | none | none named | `src/page/view.ts:topBar`; `src/page/ui.ts:click` | Web client too |
| 17 | top bar | The identity in use, top right: its name, or a collective under it, or "No identity yet" | `data-k-open="identity"` | Opens the identity panel | nothing on MOR | none | none named | `src/page/view.ts:me`; `clients/kit/src/html.ts:meButton`; `src/page/ui.ts:click` → `openIdentityPanel` | |
| 18 | top bar | On the web client, a line above everything: "For testing only. Test identities only, until MOR is frozen; regtest or signet only." and its "?" | `<details id="for-testing-only">` | Unfolds the risks in plain words, four of them, then "Never bring a real identity here." | nothing on MOR | none | none named | `src/page/view.ts:WEB_BANNER` | Web client only; written into the page's HTML by the build, so it shows even when the script does not run. Carries "What is MOR?" too |

### home

*The tiles: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 19 | home | "Agents" (danger 2 of 3): each agent "answering" or "off", then "Its talk, its queue, its mind, its terms. Mac only." | `data-k-tile="agents"` | Opens Agents | nothing on MOR | none | none named | `src/page/view.ts:home`; `clients/kit/src/html.ts:tiles`; `src/page/ui.ts:click` | Program only: three tiles on the web client |
| 20 | home | "Collectives" (danger 3 of 3): its collectives, the foundings "n of m signed", then "Agreements are born here." | `data-k-tile="collectives"` | Opens Collectives | nothing on MOR | none | none named | `src/page/view.ts:home`; `src/page/ui.ts:click` | |
| 21 | home | "Publishing" (danger 2 of 3): "Protected files under terms: text, pictures, video, audio." | `data-k-tile="publishing"` | Opens Publishing | nothing on MOR | none | none named | `src/page/view.ts:home`; `src/page/ui.ts:click` | |
| 22 | home | "Vows" (danger 2 of 3): "Simple vows; track contests by pointing at people, collectives or relays." | `data-k-tile="vows"` | Opens Vows | nothing on MOR | none | none named | `src/page/view.ts:home`; `src/page/ui.ts:click` | |
| 23 | home | The foot: "Test identities only, until MOR is frozen", and its "?" | kit `say` | Unfolds: "Every key is held in software in this program’s folders: a prototype, never for a real identity." (the web client: "the banner above says its risks") | nothing on MOR | none | none named | `src/page/view.ts:home`, `TEST_ONLY`; `clients/kit/src/html.ts:say` | |
| 24 | home | "What is MOR?", in the foot | `<a data-k-mor>` | Opens the suite's site's front page in a new tab, the app left as it was | nothing on MOR | none | none named | `clients/kit/src/html.ts:whatIsMor` | The address is written here `<address>` |

### every screen (kit)

*Pieces the kit adds wherever they are drawn: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 25 | every screen (kit) | A note under the top (what was done, or a refusal), and its × | `status-close` | The note goes; nothing else changes | nothing on MOR | none | none named | `src/page/ui.ts:say`, `click` | The kit gives a × (`data-k-status-close`) to any other note under the top that has none (`clients/kit/src/dom.ts:attachClosing`) |
| 26 | every screen (kit) | Escape | `keydown` Escape (kit) | Closes the menu open, else the top layer (asking first where something typed would be lost), else the notes under the top | nothing on MOR | none | none named | `clients/kit/src/dom.ts:attachClosing` | |
| 27 | every screen (kit) | "Close it? What you typed there is not kept.": "Close it", "Keep writing" | `data-k-leave-yes`, `data-k-leave-no` | Asked when a layer with typing in it is closed by Escape or a tap outside: closes it, or keeps it | nothing on MOR | none | none named | `clients/kit/src/dom.ts:askLeave` | |
| 28 | every screen (kit) | A pop-up's × top right | `data-k-popup="close"` | Closes the pop-up, back where you were | nothing on MOR | none | none named | `clients/kit/src/dom.ts:Popup` | Every pop-up below has it: each pop-up's own row for it is not repeated |
| 29 | every screen (kit) | A pop-up's ← top left, where one pop-up was opened from another | `data-k-popup="back"` | Back one step | nothing on MOR | none | none named | `clients/kit/src/dom.ts:Popup` | |
| 30 | every screen (kit) | The × of a panel or of a confirmation | `data-k-close` | Closes what it is in | nothing on MOR | none | none named | `clients/kit/src/html.ts:CLOSE_X`; `clients/kit/src/dom.ts:openConfirm` | The identity panel, Contacts, Remove…, a key changed elsewhere |
| 31 | every screen (kit) | A short ID (`mid1…`, `mact1…`, a fingerprint) | `.k-idbtn` (`data-k-idform`) | Tapped, shown whole in place; tapped again, copied ("Copied"); for a person, "Open profile" beside it | nothing on MOR | none | none named | `clients/kit/src/ids.ts:attachIds`; `src/page/ui.ts:tapIds` | |
| 32 | every screen (kit) | "Open profile", beside an ID shown whole | `data-k-open-profile` | Opens Edubba's profile pop-up for it | nothing on MOR | none | none named | `clients/kit/src/ids.ts:attachIds` → `src/page/ui.ts:profileOf` | The screen is "Open profile", under the act card |
| 33 | every screen (kit) | Beside a name that could not be read: "Ask again" | `data-k-name-retry` | Asks for its names once more | reads: the display name it published (an Identity name act), and its nickname from your contacts | `cmip-naming-draft-1.md`, `cmip-people-draft-2.md` | none named | `clients/kit/src/ids.ts:fillNames` → op `names` → `src/known.ts` | Every ID drawn asks its names by itself, as it is drawn |
| 34 | every screen (kit) | "Contacts", beside every field that takes an ID, and its list with "Find by nickname or name…" | `data-k-pick-for` | Fills the field with the contact's `mid1…` (a new line where the field takes several) | reads: the contacts list, as Contacts | `cmip-people-draft-2.md` | none named | `clients/kit/src/ids.ts:attachContactsButtons` | Typing or pasting an ID still works |
| 35 | every screen (kit) | A card or a fold that opens and closes | `data-fold` (`toggle`) | The fold is drawn again as the person left it, remembered by the program | nothing on MOR | none | none named | `src/page/ui.ts` (`toggle` listener) → op `fold` → `src/desk.ts:fold` | Also Dub's "What was proposed, in plain words" in To sign |
| 36 | every screen (kit) | A "?" beside a line | kit `say` | Unfolds the line's explanation | nothing on MOR | none | none named | `clients/kit/src/html.ts:say` | Many: each is said in the row of what it explains |
| 37 | every screen (kit) | On a phone, "← Back" above a part | `data-k-back="column"` | Back to the tile's column | nothing on MOR | none | none named | `clients/kit/src/html.ts:opened`; `clients/kit/src/dom.ts:attachColumn` | |
| 38 | every screen (kit) | Each part in a tile's column (on the left) | `data-k-col` | Opens that part on the right | reads: what the part opened shows (its own rows) | none | none named | `clients/kit/src/dom.ts:attachColumn` → `src/page/ui.ts` (`attachColumn`), `fill` | Each part is its own row in its tile's column below |
| 39 | every screen (kit) | A time on a card, faint, "by the Dubsar clock", or the signer's own hint, labelled as the signer's | (drawn, nothing to press) | The cards are stamped as they are drawn | reads: the Dubsar timestamp clock's stamps of the acts shown | the timestamp clock Module (`modules/module-clock-timestamp-draft-2.md`); `clients/barebone/src/clock.ts:clockWords` | none named | `src/page/ui.ts:timeCards` → op `clock words` | Web client too. Listed because it reads: no control |

### under the top

*Lines shown under the top bar on any screen: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 40 | under the top | A red line: an identity held here "received a payment" for a bare bake sold, and "Seen: hide until Edubba opens again" | `alarms-seen` | Hides these alarms until Edubba opens again (kept in this tab's session storage) | nothing on MOR; the alarm itself comes from what each identity received, read as Edubba opens (op `refresh`) | none | `spec/MIR-agreements-draft-24.md`; rule 45b as the README names it (client conformance) | `src/page/ui.ts:alarmsHtml`, `click`, `opened`; `src/page/view.ts:sellerAlarms`; op `refresh` → `src/desk.ts:refresh` | The seller's alarm the README keeps when the received-items piles went |
| 41 | under the top | A collective whose own key held here no longer counts: "Take Kišib’s rotation" | `real-renew` | Reads the collective's chain from its homes, checks its latest rotation counts, declares the member change that waited, and follows it here | reads: the collective's chain and its latest rotation, at its homes | none | `spec/MIR-identity-draft-16.md`; rule 1 and "rotation check 4" as the code names them | `src/page/parts.ts:renewCollectiveForm`; `src/page/ui.ts:submit` → op `real collective renew` → `src/kishib.ts:renewCollective` | Web client too. Asks no words: "a collective has no signing key"; an older page's words are ignored. Also in a member change's status |
| 42 | under the top | "NAME’s signing key was changed elsewhere: this app signs nothing more with the old one." and "Give the new words" | (kit button, no attribute) | Opens again the box "NAME: a signing key changed elsewhere" | nothing on MOR | none | none named | `clients/kit/src/dom.ts:keyChanged` | Shown once that box was closed unanswered. The key's change is found on opening (op `keys check`, `src/desk.ts:keyChanged`) and before acts |
| 43 | under the top | "Edubba runs a rule (or n rules) you have not approved: …. Until then, what was done under it is unknown here." and "Rules I follow" | (kit button, no attribute) | Opens "Rules I follow" | nothing on MOR | none | `spec/MIR-development-draft-12.md`; rule 10 as the kit names it | `clients/kit/src/dom.ts:rulesAsk` → `src/page/ui.ts:openRules` | |

### NAME: a signing key changed elsewhere

*The kit's box, opened over everything when a key held here no longer counts: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 44 | NAME: a signing key changed elsewhere | The words Kišib showed once (24 words, or the `morsk1…` string), and "Take the new words" | `identity-renew` | Checks the words give the identity's current signing key, then signs with them in a new line under the new binding, keeping what Edubba held; renews the encryption key only where Edubba published its last version | makes: the identity's acts of a new line (and an encryption key version where Edubba published the last), at its homes and relays; reads: its chain at its homes | the identity carry Module, 4.2, 4.6 (`modules/module-identity-carry-words-draft-2.md`); `src/kishib.ts` | none named | `src/page/parts.ts:renewIdentityForm`; `src/page/ui.ts:submit` → op `identity renew` → `src/kishib.ts:renewIdentity` | Web client too. The same form is the pop-up "New words from Kišib" |
| 45 | NAME: a signing key changed elsewhere | The box's × | `data-k-close` | Closes it; a reminder line stays under the top | nothing on MOR | none | none named | `clients/kit/src/dom.ts:keyChanged`, `openConfirm` | |

## Identities

### identity panel

*The kit's identity panel, opened from the identity top right: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 46 | identity panel | "Identities": each identity held, the one in use marked | `data-k-use="ID"` | Uses that identity: Collectives, Publishing and Vows act as it | nothing on MOR | none | none named | `clients/kit/src/html.ts:identityPanel`; `src/page/ui.ts:click` → `useIdentity` → ops `acting as`, `publishing act as` → `src/member.ts:actAs`, `src/publishing.ts:actAs` | Agents are not listed: they are the Agents tile's |
| 47 | identity panel | Under each identity, the collectives it acts for, tagged "collective" (greyed, with why, where it cannot) | `data-k-use="ID"` with `data-k-under` | Acts for that collective, with your own key, naming it; opens the collective's Act tab unless you are in Publishing or Vows | nothing on MOR | none | `spec/MIR-agreements-draft-24.md`; rules 56 to 60 as the code names them | `src/page/ui.ts:click` → ops `acting as`, `publishing act as` → `src/publishing.ts:actAs` | |
| 48 | identity panel | On the one in use: its ID whole and "Copy ID" | `data-k-copy-id` | Copies the ID ("Copied") | nothing on MOR | none | none named | `clients/kit/src/html.ts:ownId`; `clients/kit/src/dom.ts:attachClosing` | |
| 49 | identity panel | "Share your ID link" | `data-k-share` | The system's sharing where there is one, else copied ("Copied: paste it where you share it") | nothing on MOR | none | none named | `clients/kit/src/html.ts:ownId`; `clients/kit/src/dom.ts:attachClosing` | The link is the ID with where it lives |
| 50 | identity panel | "+ Add" | `data-k-add="toggle"` | Shows or hides the three ways to add one | nothing on MOR | none | none named | `src/page/ui.ts:click` | |
| 51 | identity panel | "Make one": "born at the homes in “This app”, its words kept here" | `data-k-add="make"` | Opens "Make an identity" | nothing on MOR | none | none named | `src/page/view.ts:ADD`; `src/page/ui.ts:addPart` | Disabled on the web client: "in Dub, or in Edubba on a computer" |
| 52 | identity panel | "Bring one": "its ID and its signing key’s words" | `data-k-add="bring"` | Opens "Bring an identity" | nothing on MOR | none | none named | `src/page/ui.ts:addPart` | |
| 53 | identity panel | "Use one from Kišib" | `data-k-add="kishib"` | Opens "Use one from Kišib" | nothing on MOR | none | none named | `src/page/ui.ts:addPart` | Disabled on the web client |
| 54 | identity panel | The gear beside each identity ("Its settings") | `data-k-idmenu` | Opens its menu | nothing on MOR | none | none named | `src/page/ui.ts:click` → `identityMenu` | |
| 55 | identity panel | The panel's foot: "This app: paired browsers, homes and relays, the collective client’s settings" (web: "This app: homes and relays") | `this-app` | Closes the panel and opens "This app" | nothing on MOR | none | none named | `src/page/view.ts:panel`; `src/page/ui.ts:click` | README: "Settings became the identity panel's foot". The task's list calls it Settings |
| 56 | identity panel | The panel's × | `data-k-close` | Closes the panel | nothing on MOR | none | none named | `clients/kit/src/html.ts:CLOSE_X` | |

### Its settings

*The gear's menu, beside an identity in the panel: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 57 | Its settings | "Name" | `data-k-item="name"` | Opens the pop-up "Name" | nothing on MOR | none | none named | `src/page/view.ts:idMenu`; `src/page/ui.ts:identityMenu` | |
| 58 | Its settings | "Words" | `data-k-item="words"` | Uses the identity if it is not in use, reads its signing key's words, and opens the pop-up "Words" | nothing on MOR | the identity carry Module (`modules/module-identity-carry-words-draft-2.md`), through Dub's code | none named | `src/page/ui.ts:identityMenu` → ops `acting as`, `words` → `src/member.ts:as` → `clients/dub/src/dub.ts:carry` | Not for an identity used through Kišib's runner (Edubba holds no key of it) |
| 59 | Its settings | "Line and homes" | `data-k-item="line"` | Opens the pop-up "Line and homes" | nothing on MOR | none | none named | `src/page/ui.ts:identityMenu` | |
| 60 | Its settings | "New words from Kišib" | `data-k-item="renew"` | Opens the pop-up "New words from Kišib" | nothing on MOR | none | none named | `src/page/ui.ts:identityMenu` | Not for an identity used through Kišib's runner |
| 61 | Its settings | "Remove from Edubba…" | `data-k-item="remove"` | Opens "Remove NAME from Edubba?" over the panel | nothing on MOR | none | none named | `src/page/ui.ts:identityMenu` → `clients/kit/src/dom.ts:openConfirm` | |

### Name

*Pop-up from "Name": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 62 | Name | "Its name in Edubba", "never published", and "Save" | `rename` | Keeps the new name in Edubba's own record | nothing on MOR | none | none named | `src/page/view.ts:nameForm`; `src/page/ui.ts:submit` → op `rename` → `src/desk.ts:rename` | Web client too |

### Words

*Pop-up from "Words": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 63 | Words | The signing key's 24 words, grouped, with what to do with them | (shown, nothing to press) | Shows them; nothing is kept on the page | nothing on MOR | the identity carry Module (`modules/module-identity-carry-words-draft-2.md`) | none named | `src/page/view.ts:wordsShown` | Web client too. Its only control is the pop-up's × |

### Line and homes

*Pop-up from "Line and homes": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 64 | Line and homes | Its card (where it lives, its kind) and the releases made here before | (shown, nothing to press) | Shows what Edubba holds of it | nothing on MOR | none | none named | `src/page/view.ts:lineShown`; `clients/genesis/src/card-words.ts:cardWords` | Its only control is the pop-up's × |

### New words from Kišib

*Pop-up from "New words from Kišib": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 65 | New words from Kišib | The words Kišib showed once, and "Take the new words" | `identity-renew` | As in "NAME: a signing key changed elsewhere" | makes: as there | the identity carry Module, 4.6 | none named | `src/page/parts.ts:renewIdentityForm` → op `identity renew` → `src/kishib.ts:renewIdentity` | Web client too |

### Remove NAME from Edubba?

*The kit's confirmation, from "Remove from Edubba…": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 66 | Remove NAME from Edubba? | "Edubba forgets NAME’s signing words, and what it kept about it, on this device. NAME itself is not touched…", and "Remove it" | `data-k-remove-yes` | Forgets its file and its entry here | nothing on MOR | none | none named | `clients/kit/src/html.ts:removeSaid`; `src/page/ui.ts:click` → op `forget` → `src/desk.ts:forget` | Refused for an agent, or an agent's owner |
| 67 | Remove NAME from Edubba? | "Keep it" | `data-k-remove-no` | Closes the confirmation, back to the panel | nothing on MOR | none | none named | `src/page/ui.ts:click`; `clients/kit/src/dom.ts:pushLayer` | |
| 68 | Remove NAME from Edubba? | Its × | `data-k-close` | Closes it | nothing on MOR | none | none named | `clients/kit/src/dom.ts:openConfirm` | |

### Make an identity

*Pop-up from "Make one": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 69 | Make an identity | With no homes named yet, first "First: its homes and relays": homes, relays, other ways to reach an address, and "Save settings" | `desk-settings` | Asks each home who runs it and keeps the homes, relays and ways in the program's settings | reads: each home's operator, as the home declares it | none | none named | `src/page/parts.ts:settings`; `src/page/ui.ts:addPart`, `submit` → op `settings` → `src/desk.ts:setSettings` | The example in the field's label (an onion home at its local port) is not copied here: `<address>`, `<port>`. Also in "Bring an identity" and "This app" |
| 70 | Make an identity | "Make a new identity": its name ("kept on this Mac") and "Make it" | `new-identity` | Makes a test identity: its genesis at the homes, its routes (acts and an inbox at the relays) and an encryption key; uses it; shows its ID whole | makes: Identity, the genesis, the routes and the encryption key: public, at its homes and relays | none | `spec/MIR-identity-draft-16.md`; layer Identity | `src/page/parts.ts:newIdentity`; `src/page/ui.ts:submit` → op `identity` → `src/desk.ts:createIdentity` | Program only. "Pressing Create is the owner's word" (code). After it, Copy ID and Share your ID link (`ownIdNow`), as in the panel |
| 71 | Make an identity | "Bring an identity you have", below it | `bring-identity` | As in "Bring an identity" | reads: as in "Bring an identity" | as in "Bring an identity" | as in "Bring an identity" | `src/page/parts.ts:newIdentity` | The pop-up "Make an identity" shows both sections |

### Bring an identity

*Pop-up from "Bring one": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 72 | Bring an identity | With no homes named yet, "First: its homes and relays" and "Save settings" | `desk-settings` | As in "Make an identity" | reads: each home's operator | none | none named | `src/page/ui.ts:addPart` | On the web client, homes and relays only |
| 73 | Bring an identity | Its name, its ID (with Contacts), its signing key ("its 24 words in order, or its string (morsk1…)"), an address where it is found, and "Bring it" | `bring-identity` | Reads the identity from its homes, starting at the address, and keeps it only if the words give its current signing key; uses it; shows its ID whole | reads: its chain and acts at its homes; makes: nothing ("Nothing is signed or published by bringing it") | the identity carry Module, draft 2, section 4 (`modules/module-identity-carry-words-draft-2.md`) | none named | `src/page/parts.ts:newIdentity`, `bringIdentityWeb`; `src/page/ui.ts:submit` → op `bring` → `src/setup.ts:bring` | Web client too ("kept in this browser"). Edubba starts its own line; it publishes no routes and no encryption key |

### Use one from Kišib

*Pop-up from "Use one from Kišib": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 74 | Use one from Kišib | "Pair with Kišib" | `runner-pair` | Asks Kišib's runner to pair; a code is shown to compare in Kišib (Runner, Apps) | nothing on MOR (Edubba and Kišib on the same computer) | the Dubsar runner cMIP (Dub's code cites drafts 2 to 4; `cmips/` holds drafts 1 to 6); Dub's code (`clients/dub/src/runner.ts`) | none named | `src/page/view.ts:runnerForm`; `src/page/ui.ts:click` → op `runner pair` → Dub's `runnerPair` | Program only: "Kišib’s runner is in Edubba on a computer only, never the web client" |
| 75 | Use one from Kišib | "Look again" | `runner-look` | Reads the runner's state again | nothing on MOR | as above | none named | `src/page/ui.ts:click` → `runnerPart` → op `runner` | Program only |
| 76 | Use one from Kišib | Each identity Kišib lets Edubba use, "Use it here" ("held here" where it is) | `runner-take` | Takes it, Dub's own taking over Edubba's folder; its name here is Kišib's | reads: it from its homes ("Reading it from its homes…") | as above | none named | `src/page/ui.ts:click` → op `runner take` → `src/member.ts:runnerTake` | Program only. Edubba holds no key of it: it signs for it only through Kišib's panel |

### Kišib’s panel

*Kišib's own panel, opened in a frame Edubba cannot read or change, when an act is signed for an identity used through Kišib's runner: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 77 | Kišib’s panel | "Drawn by Kišib · Edubba cannot read or change this frame", Kišib's controls inside | (Kišib's) | Kišib asks its owner and signs, or not | makes: the act asked for, signed by Kišib | the Dubsar runner cMIP | none named | `src/page/ui.ts:ask` → op `runner asking`; `clients/kit/src/dom.ts:openSlot` | Program only. What is inside is Kišib's, not counted here |
| 78 | Kišib’s panel | Its × | (the slot's ×, no attribute) | Closes the frame: the request is dropped | nothing on MOR | the Dubsar runner cMIP | none named | `clients/kit/src/dom.ts:openSlot` (`closed`) → op `runner drop` | Program only |

### This app

*Pop-up from the identity panel's foot: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 79 | This app | "Rules I follow": how many rules are not approved yet for this identity, and "Rules I follow" | `rules` | Opens the pop-up "Rules I follow" | nothing on MOR | none | none named | `src/page/view.ts:thisApp`; `src/page/ui.ts:click` → `openRules` | Shown only while an identity is in use |
| 80 | This app | "Homes and relays": homes, relays, other ways to reach an address (not on the web client), and "Save settings" | `desk-settings` | Asks each home who runs it, then keeps the homes, relays and ways ("Settings saved.") | reads: each home's operator, as the home declares it | none | none named | `src/page/parts.ts:settings`; `src/page/ui.ts:submit` → op `settings` → `src/desk.ts:setSettings` | Web client too, homes and relays only. The field's example (an onion home at its local port) is written here `<address>`, `<port>` |
| 81 | This app | "For test collectives: The collective client’s own settings, kept in its folder": homes, relays, other ways, the folder a release publishes, and "Save settings" | `settings` (the collective client's form) | Saves the collective client's settings in its own folder (`~/mor-collective`) | reads: each home's operator | none | none named | `clients/collective/src/page/mount.ts:mount` (form `settings`) → op `collective settings` → `src/collectives.ts:api` | Program only. Mounted from the collective client's page. The test collectives it served are gone from Edubba (README, fix round 7); the settings stay |
| 82 | This app | Beside the folder: "Choose a folder…" | `pick-folder` | Opens "Choose a folder", for that field | nothing on MOR | none | none named | `clients/collective/src/page/view.ts:settings`; `src/page/ui.ts:click` → `picker` | Program only. Edubba answers this button itself, not the collective client |
| 83 | This app | "Browsers paired with this program": each browser, "this browser" marked, and "Unpair" | `unpair` | Asks in the browser's own dialog ("Unpair this browser? It will need a new link from the Edubba app."), then unpairs it; for this browser, forgets its key and starts again | nothing on MOR | none | none named | `src/page/parts.ts:browsers`; `src/page/ui.ts:click` → op `unpair` → `clients/collective/src/access.ts:unpair`; `src/page/keystore.ts:forgetKey` | Program only. The browser's own `confirm()`, where the kit's `ask` says the browser's own dialog is never used (H90) |
| 84 | This app | "A code for another browser on this Mac" | `code` | Makes a code: "Code for another browser, valid ten minutes, once" | nothing on MOR | none | none named | `src/page/parts.ts:browsers`; `src/page/ui.ts:click` → op `code` → `clients/collective/src/access.ts:newCode` | Program only |

### Choose a folder

*Pop-up from "Choose a folder…" in "This app" (H31): the computer's folders, browsed by the program for the page; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 85 | Choose a folder | The places (home and the like), each a button | `folder-open` | Lists that place's folders | nothing on MOR | none | none named | `src/page/parts.ts:folderPicker`; `src/page/ui.ts:click` → `picker` → op `folders` → `src/folders.ts:listFolders` | Program only, as all of this pop-up. Hidden folders (a name starting with a dot) are counted, not listed |
| 86 | Choose a folder | The path shown, and "↑ Up" | `folder-open` | Lists the folder above | nothing on MOR | none | none named | as above | |
| 87 | Choose a folder | Each folder inside ("git" where it is a repository; a name with a space at its end shown in quotes), or "No folder inside." | `folder-open` | Opens it | nothing on MOR | none | none named | as above | |
| 88 | Choose a folder | "Use this folder" (greyed where it cannot be read) | `folder-use` | Puts the path in the field that asked, and closes | nothing on MOR | none | none named | `src/page/parts.ts:folderPicker`; `src/page/ui.ts:click` | |
| 89 | Choose a folder | "Close" | `dialog-close` | Closes the pop-up | nothing on MOR | none | none named | `src/page/parts.ts:folderPicker`; `src/page/ui.ts:click` | Besides the pop-up's × |

### Rules I follow

*Pop-up from "Rules I follow": the kit's list of the rules Edubba runs, read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 90 | Rules I follow | "The rules Edubba runs, and whether you follow them." and its "?" | kit `say` | Unfolds what a rule is, the two ways to approve one, and "Until you follow a rule, what others did under it is shown unknown here" | nothing on MOR; the list shown was read with the state | the accepted cMIP (`cmips/cmip-accepted-draft-1.md`), as the kit names it (F340) | `spec/MIR-development-draft-12.md`; rule 10 as the kit names it | `clients/kit/src/html.ts:rulesPart`; `src/page/ui.ts:rulesHtml` | Edubba runs eight: Payment (`cmip-payment-draft-3.md`), Money messages (`cmip-money-messages-draft-5.md`), Grant limits (`cmip-grant-limits-draft-1.md`), People (`cmip-people-draft-2.md`), Naming (`cmip-naming-draft-1.md`), Corrections (`cmip-corrections-draft-2.md`), Appended collective (`cmip-appended-collective-draft-1.md`), Agent memory (`cmip-agent-memory-draft-2.md`) (`src/member.ts:EDUBBA_RULES`; the money three are Damgar's entries) |
| 91 | Rules I follow | "n not followed yet:" and "Add to my list" | `data-k-rule="*"` with `data-k-rule-where="list"` | Adds every rule not followed to the identity's list | makes: the identity's list of rules, sealed to itself at its homes ("Sealing your list to this identity at its homes…") | the accepted cMIP | none named | `clients/kit/src/dom.ts:attachRules` → `src/page/ui.ts:rulesChosen` → op `rules approve` → `src/member.ts:approveRules` → `clients/kit/src/engine/rules.ts` | Web client too |
| 92 | Rules I follow | "n not followed yet:" and "In Edubba only" | `data-k-rule="*"` with `data-k-rule-where="here"` | Approves them in Edubba only; the list is unchanged, so the other apps still ask | nothing on MOR (kept in `member/ID.rules.json`) | the accepted cMIP | none named | as above | |
| 93 | Rules I follow | A rule not followed: its name, kind, what it does, its text's file, "Not followed yet…", and "Add to my list" | `data-k-rule="KEY"` with `data-k-rule-where="list"` | Adds that rule to the identity's list | makes: the list, sealed to itself at its homes | the rule's own text, and the accepted cMIP | none named | as above | Also on a rule followed in Edubba only |
| 94 | Rules I follow | The same rule: "In Edubba only" | `data-k-rule="KEY"` with `data-k-rule-where="here"` | Approves it in Edubba only | nothing on MOR | as above | none named | as above | |
| 95 | Rules I follow | A rule followed in Edubba only: "Stop following in Edubba" | `data-k-rule-stop="KEY"` | Stops following it here | nothing on MOR | as above | none named | `clients/kit/src/dom.ts:attachRules` → `rulesChosen` (remove) → op `rules approve` | |

### Contacts

*The kit's contacts panel, top left: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 96 | Contacts | "Find by nickname or name…" | `data-k-find` | Filters the list as you type | nothing on MOR | none | none named | `clients/kit/src/dom.ts:openPanel` | |
| 97 | Contacts | Each contact: its names (the nickname, the name it published, faint), its short ID | `data-k-contact-open` | Opens Edubba's profile pop-up for it | nothing on MOR | none | none named | `clients/kit/src/ids.ts:attachContacts` → `src/page/ui.ts:profileOf` | The screen is "Open profile", under the act card |
| 98 | Contacts | "Nickname…" ("Your own name for it, sealed: only you see it") | `data-k-nick` | Opens "Nickname for NAME" | nothing on MOR | none | none named | `clients/kit/src/ids.ts:attachContacts` → `clients/kit/src/dom.ts:askNick` | |
| 99 | Contacts | "Remove" | `data-k-contact-do` | Asks in the page "Remove NAME from your contacts? Taken out of the one list, in every app holding this identity. Nobody is told." | nothing on MOR until answered | none | none named | `clients/kit/src/ids.ts:attachContacts` → `clients/kit/src/dom.ts:ask` | |
| 100 | Contacts | "+ Add by ID (mid1…, or an ID link)", "Your nickname for it (only you see it)", and "Add to contacts" | `data-k-contact-add` | Adds it to the one list ("Added to your contacts.") | makes: the contacts list, sealed to the identity in use at its homes; reads: the list first | `cmip-people-draft-2.md` | none named | `clients/kit/src/ids.ts:attachContacts` → op `contact add` → `src/known.ts` | Web client too. "Sealed to you at your homes: every app holding this identity reads the same list." |
| 101 | Contacts | The panel's × | `data-k-close` | Closes it | nothing on MOR | none | none named | `clients/kit/src/html.ts:contactsPanel` | |

### Nickname for NAME

*The kit's question, from "Nickname…": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 102 | Nickname for NAME | "A nickname (optional): only you see it, sealed to you", and "Save" | `data-k-nick-form` | Saves the nickname, or takes it away when emptied | makes: the contacts list, sealed to the identity in use at its homes | `cmip-people-draft-2.md` | none named | `clients/kit/src/dom.ts:askNick` → op `contact nick` → `src/known.ts` | Web client too |
| 103 | Nickname for NAME | "Keep it as it is" | `data-k-nick-skip` | Closes it; nothing changes | nothing on MOR | none | none named | `clients/kit/src/dom.ts:askNick` | |

### Remove NAME from your contacts?

*The kit's question, from "Remove" in Contacts: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 104 | Remove NAME from your contacts? | "Remove" | `data-k-ask-yes` | Takes it out of the one list ("Removed from your contacts.") | makes: the contacts list, sealed to the identity in use at its homes | `cmip-people-draft-2.md` | none named | `clients/kit/src/dom.ts:ask` → op `contact remove` → `src/known.ts` | Web client too |
| 105 | Remove NAME from your contacts? | "Keep it" | `data-k-ask-no` | Closes it | nothing on MOR | none | none named | `clients/kit/src/dom.ts:ask` | |

## Agents

*Everything under Agents is the program's only: the web client has no Agents tile, and its operations are refused there ("This needs Edubba on a computer…").*

### Agents

*The Agents tile's column: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 106 | Agents | Each agent of the identity in use, "on" or "off" ("No agents for NAME yet" where none) | `data-k-col="agent:ID"` | Opens the agent: its head, its four tabs | reads: what Edubba holds of it (op `agent`) | none | none named | `src/page/view.ts:column`; `src/page/ui.ts:agentsPart` → op `agent` → `src/agents.ts:details` | |
| 107 | Agents | "+ Add an agent" | `data-k-col="add"` | Opens the first-use window ("Add an agent") | nothing on MOR | none | none named | `src/page/ui.ts:agentsPart` → `src/page/parts.ts:agentWindow` | |
| 108 | Agents | "The API key", with its last four characters or "none" | `data-k-col="key"` | Opens "The API key" | nothing on MOR | none | none named | `src/page/view.ts:keyPane` | |

### Plug in your first agent

*The first-use window ("Plug in your first agent"; "Add an agent" after the first): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 109 | Plug in your first agent | "This window shows once. An agent is an identity held here that answers on MOR with Claude, under terms it signs. You choose what it answers, never what it says." With no homes named yet: homes and relays first | `agent-add` (its homes and relays fields) | Saves the homes and relays first, as "This app" does | reads: each home's operator | none | none named | `src/page/parts.ts:agentWindow`; `src/page/ui.ts:submit` → op `settings` | |
| 110 | Plug in your first agent | The Anthropic API key, "This key is for this agent alone (otherwise all agents share it)", "Its identity" (a new one, or one held here), "Its name", "Its owner" (or "A new identity of mine…" and its name), and "Make its identity" | `agent-add` | Makes the owner's identity if a new one is asked; makes the agent's identity (or takes the one held); publishes its display name; keeps the key; then shows its terms, nothing signed yet | makes: Identity, the genesis, routes and encryption key of each new identity, at its homes and relays; an Identity name act (type 4) naming the naming cMIP, public, signed by the agent | `cmip-naming-draft-1.md` | `spec/MIR-identity-draft-16.md`; type 4 as the code names it | `src/page/parts.ts:agentWindow`; `src/page/ui.ts:submit` → op `agent add` → `src/agents.ts:add` → `src/desk.ts:createIdentity`, `publishName` | The key lives in an owner-only file on this machine; the page is shown its last four characters only |
| 111 | Plug in your first agent | "Cancel" | `add-cancel` | Back to the first agent, or to "+ Add an agent" | nothing on MOR | none | none named | `src/page/ui.ts:click` | Not in the first window ("This window shows once") |
| 112 | Plug in your first agent | "Its agency terms, to be signed": the terms in lines, "Digest of exactly what is signed", and "Sign and publish these terms" | `machine-publish` | Signs the terms shown, by their digest, with the agent's key, and publishes them; the agent then answers | makes: the agency terms (nudge cMIP type 0), public, signed by the agent | the nudge cMIP: its acts carry draft 2's value (`cmips/cmip-nudge-draft-2.md`), read as draft 3 (`cmips/cmip-nudge-draft-3.md`); `clients/nudge` | none named | `src/page/parts.ts:termsShown`; `src/page/ui.ts:click` → op `machine publish` → `src/agents.ts:publishTerms` → `src/machine.ts:publishTerms` | `cmips/` holds draft 4 too |

### The API key

*The Agents column's "The API key": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 113 | The API key | "A shared key is in place (…last four)…", or "No key is in place yet"; "The Anthropic API key" and "Keep this key" | `shared-key` | Keeps the key as the shared one, used by every agent without its own | nothing on MOR | none | none named | `src/page/view.ts:keyPane`; `src/page/ui.ts:submit` → op `shared key` → `src/agents.ts:saveKey` | Kept in an owner-only file; never in the browser beyond the moment it is typed |
| 114 | The API key | "Kept on this Mac only" and its "?" | kit `say` | Unfolds where the key is kept | nothing on MOR | none | none named | `src/page/view.ts:keyPane` | |

### NAME (an agent)

*An agent's head and its four tabs: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 115 | NAME (an agent) | Its name, its short ID, "answering", "off" or "stopped" | `.k-idbtn` with `data-k-person` | The ID, tapped, is shown whole, with "Open profile" beside it; again, copied | nothing on MOR | none | none named | `src/page/view.ts:head`; `clients/kit/src/ids.ts:idButton`, `attachIds` | As every short ID (every screen (kit)) |
| 116 | NAME (an agent) | "Talk" | `data-sub="talk"` | Opens Talk | reads: what Talk shows (its rows below) | none | none named | `src/page/view.ts:agentHead`, `innerTabs` | |
| 117 | NAME (an agent) | "Queue", with "· n" waiting | `data-sub="queue"` | Opens Queue | reads: what Queue shows (its rows below) | none | none named | as above | |
| 118 | NAME (an agent) | "Mind" | `data-sub="mind"` | Opens Mind | reads: what Mind shows (its rows below) | none | none named | as above | |
| 119 | NAME (an agent) | "Terms" | `data-sub="terms"` | Opens Terms | reads: what Terms shows (its rows below) | none | none named | as above | |

### Talk

*An agent's Talk: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 120 | Talk | What it did and the conversation, as cards ("Stopped: …" in red where answering stopped) | (cards; their menus are the act card's) | Shows its owner's prompts, its answers, and each verdict of its history ("what it did", "because") | reads: what Edubba keeps of the conversation and the history | none | none named | `src/page/ui.ts:agentsPart`; `src/page/view.ts:talkPane` | |
| 121 | Talk | "Write to NAME… (a sealed private act, answered at once)" and "Send" | `agent-prompt` (the typing box's form) | Signs the prompt, seals it to the agent and keeps it; the agent looks at once and answers privately under its terms, its words drafted with Claude | makes: a private Text act (type 0) signed by the owner, sealed to the agent; then the agent's answer, a private Text act sealed to the owner | the nudge cMIP (the agent's terms; its owner's own message is free); Claude through Anthropic's API (`src/claude.ts`) | `spec/MIR-text-draft-11.md`; type 0 as the code writes it | `src/page/view.ts:talkPane` (kit `typingBox`); `src/page/ui.ts:submit` → op `agent prompt` → `src/agents.ts:prompt` → `src/desk.ts:signAndSend` | The form's id is given to the kit's `typingBox`, not written `<form id="…">` in the page: the counting script does not list it |

### Queue

*An agent's Queue: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 122 | Queue | "Look now for what it received" | `machine-look` | Looks for what the agent received and answers what it answers on its own: its owner's acts, picks and nudges; others' acts are only shown here | reads: the acts sent to it or naming it; makes: its answers, Text acts of the agent naming what caused them | the nudge cMIP; Claude through Anthropic's API | none named | `src/page/view.ts:queuePane`; `src/page/ui.ts:click` → op `machine look` → `src/machine.ts:tick` | The program also runs this every so often, with no button |
| 123 | Queue | "Nudge it…" | `nudge-open` | Shows the nudge's form | nothing on MOR | none | none named | `src/page/ui.ts:click` → `src/page/view.ts:nudgeForm` | |
| 124 | Queue | Each act waiting (others' acts to it), with "Select" | `pick-select` (a checkbox's name) | Marks it for "Pick the selected" | nothing on MOR | none | none named | `src/page/ui.ts:agentsPart` | A checkbox's name, no data-* attribute |
| 125 | Queue | The same act: "Pick: it answers now" | `machine-pick` | Signs the owner's pick naming the act; the agent answers it at once, its answer naming the pick and the act | makes: a pick (nudge cMIP type 2), public, signed by the owner, addressed to the agent; then the agent's answer | the nudge cMIP | none named | `src/page/ui.ts:agentsPart`, `click` → op `machine pick` → `src/machine.ts:pick` | "I censor only what interactions it does so with" (the code's comment, quoting a decision) |
| 126 | Queue | "Pick the selected: show them together first" (where more than one waits) | `machine-picks` | Reads the picks selected back together, nothing signed ("Select the acts to pick first." where none is) | nothing on MOR | the nudge cMIP | none named | `src/page/view.ts:queuePane`; `src/page/ui.ts:click` → op `machine picks` → `src/machine.ts:previewPicks` | |
| 127 | Queue | "Not answered (n)": each cause, why, and "Try again" | `machine-retry` | Forgets the cause and handles it anew | makes: the answer, where it is answered this time | the nudge cMIP | none named | `src/page/view.ts:queuePane`; `src/page/ui.ts:click` → op `machine retry` → `src/machine.ts:retry` | |
| 128 | Queue | "picked, waiting for the cap: n" | (shown) | Says how many picks wait for the daily cap | nothing on MOR | none | none named | `src/page/view.ts:queuePane` | No control |

### Nudge it…

*The nudge's form, opened by "Nudge it…": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 129 | Nudge it… | "A public act of yours naming it, with a number of actions…": Actions (1 to 20), "Your words with the nudge (optional, public)", and "Nudge" | `machine-nudge` | Signs the owner's nudge; the agent chooses what to do within the number: a post, an answer to anyone, a message to its owner, each naming the nudge | makes: a nudge (nudge cMIP type 1), public, signed by the owner, addressed to the agent; then each action, a Text act of the agent naming the nudge | the nudge cMIP; Claude through Anthropic's API | none named | `src/page/view.ts:nudgeForm`; `src/page/ui.ts:submit` → op `machine nudge` → `src/machine.ts:nudge` | Under a live grant for posts, a nudged action may be a post in its owner's name, signed with the grant key (Agreements rule 73 and F343, as `src/machine.ts` names them); without one, "A post in its owner’s name was left out" |
| 130 | Nudge it… | "Not now" | `nudge-close` | Hides the form | nothing on MOR | none | none named | `src/page/ui.ts:click` | |

### Pick the selected

*The picks read back together, from "Pick the selected: show them together first": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 131 | Pick the selected | "n picks, to be signed together", the lines, "Digest of exactly what is signed", and "Sign these picks; it answers each" | `machine-pick-many` | Signs one pick per act, by the digest shown; the agent answers each | makes: one pick (nudge cMIP type 2) per act, public, signed by the owner, addressed to the agent; then its answers | the nudge cMIP | none named | `src/page/parts.ts:picksShown`; `src/page/ui.ts:click` → op `machine pick many` → `src/machine.ts:pickMany` | |
| 132 | Pick the selected | "Cancel" | `machine-picks-cancel` | Clears the read-back | nothing on MOR | none | none named | `src/page/ui.ts:click` | |

### Mind

*An agent's Mind: its notes, "MOR as seen by it", its diary; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 133 | Mind | Its notes: each with its kind, whom it is about, its words; the ones dropped folded away; the stated cost beside them | (shown) | Shows the notes as its homes hold them | reads: the agent's notes, sealed to itself at its homes, opened with the keys Edubba holds for it | the agent memory cMIP (`src/memory.ts` names draft 1, `cmips/cmip-agent-memory-draft-1.md`; Rules I follow names draft 2) | none named | `src/page/ui.ts:agentsPart` → op `agent notes` → `src/agents.ts:notes` → `src/memory.ts` | |
| 134 | Mind | A note: "Retire" | `note-retire` | Asks why in the browser's own dialog ("Why retire this note? (optional, kept with it)"), then signs a later act marking it dropped; the note stays, signed | makes: a retirement (agent memory cMIP), signed by the agent, sealed to itself at its homes | the agent memory cMIP | none named | `src/page/ui.ts:agentsPart`, `click` → op `agent note retire` → `src/agents.ts:retireNote` → `src/memory.ts:retire` | The browser's own `prompt()` (H90: the kit asks in the page) |
| 135 | Mind | "MOR as seen by it: its follows (n), its feed, its inbox →" | `agent-view` | Opens the pop-up "MOR as seen by NAME" | reads: as there | none | none named | `src/page/view.ts:mindPane`; `src/page/ui.ts:click` → op `agent view` | |
| 136 | Mind | "Its diary": "A reflection it writes for itself every day, sealed to itself…", and "Read it…" | `diary-ask` | Shows the public act to sign first; nothing signed | nothing on MOR | the agent memory cMIP | none named | `src/page/view.ts:diaryShut`; `src/page/ui.ts:click` → op `agent diary act` → `src/agents.ts:diaryAct` | |
| 137 | Mind | The act shown: its words, "to NAME · public", and "Sign it, then open the diary" | `diary-sign` | Signs the act shown (by its digest), publishes it at the relays and the owner's homes, a copy in the agent's inbox; opens the diary only once one of the owner's homes accepted it | makes: a public Text post of the owner, addressed to the agent; reads: the diary's entries, sealed to the agent at its homes | the agent memory cMIP | `spec/MIR-text-draft-11.md`; layer Text ("an ordinary public post… no new format") | `src/page/view.ts:diaryAct`; `src/page/ui.ts:click` → op `agent diary` → `src/agents.ts:diary` | Asked through Kišib's panel where the owner is used through Kišib's runner |
| 138 | Mind | "Not now", beside it | `diary-close` | Back to the diary shut | nothing on MOR | none | none named | `src/page/ui.ts:click` | |
| 139 | Mind | "The rule is the app’s, not the cryptography’s" and its "?" | kit `say` | Unfolds the rule and what it says | nothing on MOR | none | none named | `src/page/view.ts:diaryAct` | |
| 140 | Mind | The diary open: each day, and "Close the diary" | `diary-close` | Closes the diary | nothing on MOR | none | none named | `src/page/view.ts:diaryOpen`; `src/page/ui.ts:click` | |

### MOR as seen by NAME

*Pop-up from "MOR as seen by it…": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 141 | MOR as seen by NAME | "← Back to NAME" | `agent-back` | Would close the pop-up | nothing on MOR | none | none named | `src/page/parts.ts:agentView`; `src/page/ui.ts:click` | Taken out by the page before the pop-up is shown: never seen |
| 142 | MOR as seen by NAME | "Those it follows (n)", "Kept here, private (the people cMIP): never published"; each with "Unfollow" | `agent-unfollow` | Takes it out of the agent's follows, then reads the view again | nothing on MOR | `cmip-people-draft-2.md`, as the code names it | none named | `src/page/parts.ts:agentView`; `src/page/ui.ts:click` → op `agent unfollow` → `src/agents.ts:unfollow` | |
| 143 | MOR as seen by NAME | "An identity's ID" (with Contacts), "A name for it (kept here)", and "Follow for it" | `agent-follow` | Adds it to the agent's follows, then reads the view again | nothing on MOR | `cmip-people-draft-2.md`, as the code names it | none named | `src/page/parts.ts:agentView`; `src/page/ui.ts:submit` → op `agent follow` → `src/agents.ts:follow` | |
| 144 | MOR as seen by NAME | "Its feed" (its own posts and those it follows, "In signed order: MOR has no clock, so this is not a time") and "Its inbox (n)" | (shown) | Shows what the agent reads | reads: its posts and its follows' posts at the relays; what was sent to it | none | none named | `src/page/parts.ts:agentView` → op `agent view` → `src/agents.ts:view` | The line "MOR has no clock" sits beside cards elsewhere stamped "by the Dubsar clock" |

### Terms

*An agent's Terms: answering, its terms, its cap and its key, its grants, the keepers noted; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 145 | Terms | "Its agency terms": "Signed · act", or "Not signed."; where none was published from here, "Publish its display name" | `agent-name` | Signs and publishes its display name | makes: an Identity name act (type 4) naming the naming cMIP, public, at its homes and the relays, signed by the agent | `cmip-naming-draft-1.md` | `spec/MIR-identity-draft-16.md`; type 4 as the code names it | `src/page/view.ts:termsPane`; `src/page/ui.ts:click` → op `agent name` → `src/agents.ts:name` → `src/desk.ts:publishName` | "Not unique: always shown beside the fingerprint, never instead of it" |
| 146 | Terms | "Answering" | `machine-on` with `data-on="true"` | Answering on | nothing on MOR | none | none named | `src/page/view.ts:termsPane`; `src/page/ui.ts:click` → op `machine on` → `src/machine.ts:setOn` | |
| 147 | Terms | "Off" | `machine-on` with `data-on="false"` | Answering off: "Nothing is answered and no call is made." | nothing on MOR | none | none named | as above | |
| 148 | Terms | "Its terms in words" and its "?" | (a fold) | Unfolds the terms in words | nothing on MOR | the nudge cMIP | none named | `src/page/view.ts:termsPane` | |
| 149 | Terms | "Change them": "Calls a day", "Each answer at most", and "Save the cap" | `machine-cap` | Keeps the daily cap on calls to Claude and each answer's length | nothing on MOR | none | none named | `src/page/view.ts:termsPane`; `src/page/ui.ts:submit` → op `machine cap` → `src/machine.ts:setCap` | |
| 150 | Terms | "The shared key" or "A key of its own", the key, and "Save its key" | `agent-key` | Keeps which key it uses | nothing on MOR | none | none named | `src/page/view.ts:termsPane`; `src/page/ui.ts:submit` → op `agent key` → `src/agents.ts:setKey` | "The key is never shown here beyond its last four characters." |
| 151 | Terms | "Its grants from you (n in force)", folded, with what a grant is | `data-fold="agent-grants"` | Opens or closes the card, remembered | reads: the grants Edubba holds and their answers (op `agent grants`) | `clients/grants` | none named | `src/page/parts.ts:grantsCard`; `src/page/ui.ts:agentsPart` → op `agent grants` → `src/grants.ts:list` | |
| 152 | Terms | A grant: "Revoke it" | `grant-revoke` | Asks in the browser's own dialog ("Revoke this grant? Its key backs nothing signed after the revocation."), then revokes it | makes: a revocation (Agreements type 10), public, signed with the owner's own key | `clients/grants` | `spec/MIR-agreements-draft-24.md`; rules 73 and 76 as the code names them | `src/page/parts.ts:grantsCard`; `src/page/ui.ts:click` → op `agent grant revoke` → `src/grants.ts:revoke` | The browser's own `confirm()` (H90) |
| 153 | Terms | A grant not answered: "Ask it again" | `grant-ask` | Asks the agent again whether it accepts: one call to Claude under its cap, with who it is and the grant in plain words | makes: its acceptance, a signature act (Agreements type 1) of the agent naming the grant, if it accepts | `clients/grants`; Claude through Anthropic's API | `spec/MIR-agreements-draft-24.md`; type 1 as the code names it | `src/page/ui.ts:click` → op `agent grant ask` → `src/agents.ts:grantAsk` → `src/grants.ts:askAgain` | |
| 154 | Terms | "Grant it authority": "Posts and messages", "Publications", "Money acts (promises to pay, claims, receipts)"; "At most per act … regtest satoshis"; "Until …" "by the timestamp clock" (its ID, with Contacts); "Read the grant back" | `grant-form` | Reads the grant back in plain words with its digest; nothing signed | nothing on MOR | the grant limits cMIP (`cmips/cmip-grant-limits-draft-1.md`); `clients/grants` | none named | `src/page/parts.ts:grantsCard`; `src/page/ui.ts:submit` → op `agent grant preview` → `src/agents.ts:grantPreview` → `src/grants.ts:preview` | "Publications" reaches a bake (Envelopes type 0), per the grant piece's comment |
| 155 | Terms | "Keeper for": each collective that names it as a keeper | (shown) | Says where to record what arrived (Collectives › NAME › Keepers) | reads: each real collective's keepers (op `real keepers`) | none | `spec/MIR-agreements-draft-24.md`; rules 36 to 44 as the code names them | `src/page/view.ts:termsPane`; `src/page/ui.ts:agentsPart` | |

### The grant, before you sign it

*The grant read back, from "Read the grant back": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 156 | The grant, before you sign it | The grant in lines, "Digest of exactly what you sign", and "Sign and publish this grant" | `grant-sign` | Signs the grant, by its digest, and publishes it; the agent is then asked whether it accepts (one call to Claude under its cap) and signs its acceptance if it does | makes: a grant (Agreements type 9), public, signed with the owner's key, naming the agent, what it reaches (field 6), its limits (fields 3 and 4) and a grant key the agent made (field 9); then the agent's acceptance (type 1) | the grant limits cMIP; `clients/grants`; Claude through Anthropic's API | `spec/MIR-agreements-draft-24.md`; rules 73 to 80 as the code names them (code: Agreements draft 14) | `src/page/parts.ts:grantShown`; `src/page/ui.ts:click` → op `agent grant publish` → `src/agents.ts:grantPublish` → `src/grants.ts:publish` | The grant key's secret is kept beside the agent's file, owner-only, never published |
| 157 | The grant, before you sign it | "Cancel" | `grant-cancel` | Clears the read-back | nothing on MOR | none | none named | `src/page/ui.ts:click` | |

## Collectives

### Collectives

*The Collectives tile's column: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 158 | Collectives | Each collective of the identity in use: its name, and "brought" or how many members ("No collectives for NAME yet" where none) | `data-k-col="c:ID"` | Opens it: its head, its tabs | reads: what Edubba holds of it; its agreement in force, for the tab drawn | none | none named | `src/page/view.ts:column`; `src/page/ui.ts:collectivesPart` | Web client too. The list holds the collectives brought and the real ones the identity is a member of; "ended" and "test" are drawn for test collectives, gone from Edubba (README: fix round 7) |
| 159 | Collectives | Each founding in progress the identity signs in: its name, "n of m signed" | `data-k-col="p:ACT"` | Opens the founding in progress | reads: the proposal Edubba holds and its answers | none | none named | `src/page/view.ts:column` (H125); `src/page/ui.ts:collectivesPart` → `src/page/parts.ts:realProposalDetails` | Web client too |
| 160 | Collectives | "To sign", with how many wait | `data-k-col="sign"` | Opens "To sign" for every collective | reads: as To sign | none | none named | `src/page/view.ts:column`; `src/page/ui.ts:readSign` | Web client too |
| 161 | Collectives | "+ Found a collective" | `data-k-col="found"` | Opens "Found a real collective" | nothing on MOR | none | none named | `src/page/view.ts:column`; `src/page/parts.ts:realFound` | Web client too, with the warning of the next screen |
| 162 | Collectives | "+ Bring a collective" | `data-k-col="bring"` | Opens "Bring an existing collective" | nothing on MOR | none | none named | `src/page/view.ts:column`; `src/page/parts.ts:bringCollective` | Web client too |

### Found a real collective

*From "+ Found a collective": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 163 | Found a real collective | "Real, not a test." and how: each member reads the founding terms in plain words and signs in their own app; the chain key dealt as one share per member, on paper | (shown) | Says what founding is and costs | nothing on MOR | none | none named | `src/page/parts.ts:realFound` | The page says each member signs "in their own Edubba (Collectives, To sign…)"; the founding's own screen says "Each member signs in their own Dub"; the message the members are sent says "read them in Dub’s Signing tab, in plain words, then sign or decline." (`src/real.ts:prepareFounding`) |
| 164 | Found a real collective | On the web client: "This is a web page." Founding deals the chain key in this page, from code a server sent; "A collective that is to hold anything is founded in Edubba on a computer." | (shown) | Warns | nothing on MOR | none | none named | `src/page/parts.ts:WEB_FOUNDING_SAY` (F337) | Web client only |
| 165 | Found a real collective | Its name, kept here; "You: the founder…" (an identity held here, not an agent); "Its members: you, and at least one other"; "Who decides what" (the grid); "The words everyone signs (empty: the grid’s sentences)"; "Review the founding" | `real-found` | Makes the founding terms from the grid and reads them back in plain words with the deal-assessment tool's reading; nothing signed | nothing on MOR (read back first); reads: each member's identity | the deal-assessment tool (`clients/assess`) | `spec/MIR-agreements-draft-24.md`; rules 60 and 62 as the page names them | `src/page/parts.ts:realFound`; `src/page/ui.ts:submit` → op `real found prepare` → `src/real.ts:prepareFounding` | Web client too. Signed from the read-back's "Sign" (screen "Read it back") |
| 166 | Found a real collective | "+ Add a member" | `member-add` | Adds a member's row; the grid gains a column | nothing on MOR | none | none named | `src/page/parts.ts:memberRows`; `src/page/ui.ts:click` → `memberRowsChanged` | The founder's row and one other stay (H118) |
| 167 | Found a real collective | A member's row: "mid1…, or a contact", with Contacts beside it, and "Remove" | `member-remove` | Takes the row away; the grid loses its column | nothing on MOR | none | none named | `src/page/parts.ts:memberRow`; `src/page/ui.ts:click` → `memberRowsChanged` | "Remove" is not drawn on the two rows a collective needs |
| 168 | Found a real collective | "Your contacts are the one list, top left…" and "Read the follow lists again" | `real-lists` | Reads again the follow lists sealed to the identities held here | reads: the follow lists sealed to each identity at its homes | `cmip-people-draft-2.md` (its section 3, as `src/real.ts` names it) | none named | `src/page/parts.ts:realFound`; `src/page/ui.ts:click` → op `real lists` → `src/real.ts:readLists` | Web client too. Also run as Edubba opens (`src/page/ui.ts:opened`) |

### Who decides what

*The grid, in "Found a real collective" and in "Change its members": nothing is signed until its form's review; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 169 | Who decides what | "What one member may do alone, layer by layer, Money first:" its sentences | `data-alone` (shown) | Says, as the grid stands, what one member may do alone | nothing on MOR | none | `spec/MIR-agreements-draft-24.md`; rule 60 as the code names it (client conformance) | `src/page/grid-view.ts:aloneBox` | No control |
| 170 | Who decides what | "The constitution": "Change members and areas", a box per member | `data-grid-cell="const"` (with `data-m`) | Gives or takes that member's power over the constitution | nothing on MOR | none | `spec/MIR-agreements-draft-24.md`; rules 60 and 62 as the page names them | `src/page/grid-view.ts:gridTable`; `src/page/ui.ts:gridEvent` | The grid is in the page's memory until its form is reviewed |
| 171 | Who decides what | "How many" of those holding it | `data-grid-num="const"` | Sets how many of them must sign | nothing on MOR | none | as above | as above | |
| 172 | Who decides what | "Rebuild the chain key": every member's box, locked ("Each member’s share"), and how many | `data-grid-num="chain"` | Sets how many shares rebuild the chain key | nothing on MOR | none | as above | as above | Its boxes cannot be changed |
| 173 | Who decides what | "The judges": "Judge absence", and how many | `data-grid-num="absence"` | Sets how many judge an absence | nothing on MOR | none | as above | as above | |
| 174 | Who decides what | "Change the judges": "Always every member: one version of the judges for everyone (rule 67)" | (locked) | Shown, never changed | nothing on MOR | none | `spec/MIR-agreements-draft-24.md`; rule 67 as the page names it | `src/page/grid-view.ts:gridTable` | No control |
| 175 | Who decides what | "Who acts for the collective, layer by layer": Money, Text, Envelopes, Agreements, Development, a box per member | `data-grid-cell="layer:N"` | Gives or takes that member's power in that layer | nothing on MOR | none | as above; each layer's own text (`spec/MIR-money-draft-14.md`, `spec/MIR-text-draft-11.md`, `spec/MIR-envelopes-draft-12.md`, `spec/MIR-agreements-draft-24.md`, `spec/MIR-development-draft-12.md`) | `src/page/grid-view.ts:gridTable`; `src/grid.ts:LAYERS`; `src/page/ui.ts:gridEvent` | |
| 176 | Who decides what | A layer's "How many" | `data-grid-num="layer:N"` | Sets how many of its holders must sign | nothing on MOR | none | as above | as above | |
| 177 | Who decides what | "Finer areas (optional): some kinds of act within a layer": "+ Add a finer area" | `data-grid-add` | Adds an area | nothing on MOR | none | `spec/MIR-agreements-draft-24.md`; rule 60 (`[1, spec, type]`) as the code names it | `src/page/grid-view.ts:gridTable`; `src/page/ui.ts:gridEvent` | |
| 178 | Who decides what | An area: its name | `data-grid-name` | Names it | nothing on MOR | none | as above | as above | |
| 179 | Who decides what | An area: "Within which layer" | `data-grid-layer` | Chooses its layer | nothing on MOR | none | as above | as above | |
| 180 | Who decides what | An area: the kinds of act it reaches, one checkbox each | `data-grid-kind` | Chooses the kinds of act (the core's own types of that layer) | nothing on MOR | none | as above | `src/page/grid-view.ts:gridTable`; `src/grid.ts` | "This layer’s MIR defines no kind of act of its own: it is chosen whole, in its row above." where none |
| 181 | Who decides what | An area of Money: "Above … regtest sats, one more" | `data-grid-cap` | Sets the amount above which one more member signs | nothing on MOR | none | as above | as above | Regtest only |
| 182 | Who decides what | An area: a box per member | `data-grid-cell="area:i"` | Gives or takes that member's power in the area | nothing on MOR | none | as above | `src/page/ui.ts:gridEvent` | |
| 183 | Who decides what | An area's "How many" | `data-grid-num="area:i"` | Sets how many of its holders must sign | nothing on MOR | none | as above | as above | |
| 184 | Who decides what | "Remove this area" | `data-grid-remove` | Takes the area away | nothing on MOR | none | as above | as above | |
| 185 | Who decides what | "Other operations": "Changes no layer or area reaches: any n of the m members (the clone rule)" | `data-grid-num="clone"` | Sets the clone rule's number | nothing on MOR | none | `spec/MIR-agreements-draft-24.md`; the clone rule as the code names it | as above | |
| 186 | Who decides what | "Shares: who owns the collective": each member's share, in %, and the total | `data-grid-share` | Sets that member's share | nothing on MOR | none | `spec/MIR-agreements-draft-24.md`; rule 62 as the page names it | as above | A joining member's share must be given |

### NAME (a founding in progress)

*From the column's founding in progress: who signed, the shares, the founding; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 187 | NAME (a founding in progress) | "Proposed by NAME. Each member signs in their own Dub; once all have, found it here." and "n of m signed; every one must sign": each member, "Signed", "Declined" or "waiting", "one-time key received" | (shown) | Shows the answers read so far | reads: the answers in the founder's inbox (looked for every 20 seconds while the page is open) | none | `spec/MIR-agreements-draft-24.md`; rule 1 as the code names it (every party signs a founding) | `src/page/parts.ts:realProposalDetails`, `proposalStatus`; `src/page/ui.ts:gatherAll` | Web client too |
| 188 | NAME (a founding in progress) | Beside each other member: "hand to hand" | `real-byhand` (a checkbox) | Marks that member's share to be shown here, on the founder's screen, rather than sealed to their one-time key | nothing on MOR | none | none named | `src/page/parts.ts:proposalStatus`; `src/page/ui.ts:change` → op `real by hand` → `src/real.ts:byHand` | |
| 189 | NAME (a founding in progress) | "Look for answers" | `real-gather` | Reads the answers in the founder's inbox; a signature counts only where its act is found, signed by that member and naming the act proposed | reads: the members' negotiation messages (Agreements type 18) sealed to the founder; their signature acts (type 1) at the relays | none | `spec/MIR-agreements-draft-24.md` | `src/page/ui.ts:click` → op `real gather` → `src/real.ts:gather` | The same button on a member change, its money and its keepers below |
| 190 | NAME (a founding in progress) | "Before you found: what this device will hold" and "I have read what this device will hold, and found on it knowingly" | `real-found-read-ACT` (a checkbox's id) | Must be ticked before "Found it" does anything | nothing on MOR | none | none named (F337) | `src/page/parts.ts:proposalStatus`, `FOUNDING_SAY`; `src/page/ui.ts:click` | The id carries the act's first twelve characters |
| 191 | NAME (a founding in progress) | "Found it: deal the shares" (greyed until every member signed and none declined) | `real-found` | Deals the chain key here; signs the genesis declaring the agreement; seals each share to its member's one-time key (or holds it in memory, to be shown here once); holds the founder's own to be shown once; nothing of a share is written | makes: the collective's genesis (Identity), declaring the agreement; each share sealed to its member's one-time key, sent in a negotiation message (Agreements type 18) | the air-gapped signer Module, its 5.1, as the code names it (no draft named; `modules/` holds the chain key signer's drafts 4 to 6); `clients/repo/src/collective.ts` (`TestCollective`) | `spec/MIR-identity-draft-16.md`; `spec/MIR-agreements-draft-24.md` | `src/page/parts.ts:proposalStatus`; `src/page/ui.ts:click` → op `real found` → `src/real.ts:found` | A button and a form share the name `real-found`. The trusted-dealer weakness, "the air-gapped signer Module’s stated price", is said before (`src/real.ts`, `FOUNDING_SAY`). Then Members, for the shares to show |

### Shares to show here, once

*In a real collective's Members, after its founding: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 192 | Shares to show here, once | "Each is shown once, to its member, here…" and "Show NAME’s share" | `real-show-share` | Shows that share: its number, the holders, how many rebuild the key, its 24 words, the dealing's fingerprint | nothing on MOR (held in the program's memory only) | `modules/carry/src/carry.ts` (the words, three typed back) | none named | `src/page/parts.ts:sharesHere`, `shareHere`; `src/page/ui.ts:click` → op `real show share` → `src/real.ts:showShare` | "If it stops, they are lost"; on the web, a reload or a closed tab loses them |
| 193 | Shares to show here, once | "It is written down" | `real-share-written` | Asks for three of its words | nothing on MOR | none | none named | `src/page/parts.ts:shareHere`, `shareBackHere`; `src/page/ui.ts:click` | |
| 194 | Shares to show here, once | "Three words of the share: From the paper. Then it is forgotten here." and "Check them" | `real-share-back` | Checks the three words, then forgets the share | nothing on MOR | none | none named | `src/page/parts.ts:shareBackHere`; `src/page/ui.ts:submit` → op `real share back` → `src/real.ts:confirmShare` | |

### Bring an existing collective

*From "+ Bring a collective": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 195 | Bring an existing collective | Its ID (with Contacts), a name kept here, and "Bring it" | `bring-collective` | Reads the collective from its homes and relays; holds it here, with none of its keys | reads: the collective's chain and its agreement in force; nothing signed | none | `spec/MIR-identity-draft-16.md` | `src/page/parts.ts:bringCollective`; `src/page/ui.ts:submit` → op `collective bring` → `src/collectives.ts:bring` | Web client too. "Brought here: Edubba holds none of its keys, so nothing can be signed for it here." |

### To sign

*A member's proposals, drawn by Dub's code: in Collectives' "To sign" and in each collective's; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 196 | To sign | "To sign, as NAME" and "Even more experimental than Dub itself…"; each proposal read in plain words from the exact bytes of the act it names | (shown) | Shows each proposal: from whom, for which collective, the words with it, its reading, what blocks signing | reads: the negotiation messages (Agreements type 18) sealed to the identity, from its inbox; the acts they name | the deal-assessment tool (`clients/assess`); Dub's code (`clients/dub/src/dub.ts`) | `spec/MIR-agreements-draft-24.md` | `src/page/parts.ts:memberSigning`; `clients/dub/src/page/family.ts:proposal`; `src/page/ui.ts:readSign` → op `member proposals` | Web client too. Looked for again every 20 seconds while it waits for something |
| 197 | To sign | "Look for proposals and shares now" | `member-look` | Reads the inbox again | reads: as above | as above | none named | `src/page/parts.ts:memberSigning`; `src/page/ui.ts:click` → `readMember` | |
| 198 | To sign | "Sign it" | `accept` | Asks in the browser's own dialog ("Sign it? Your signature is public…"), then signs what the proposal names, as read; answers the proposer; for a founding or a member change, the answer carries the public half of a one-time key made for this share alone | makes: the member's signature act (Agreements type 1), public, with their own key, at the identity's relays (and, for a collective's clone or release, at its homes); a negotiation message (type 18) sealed to the proposer, left in their inbox | Dub's code; the deal-assessment tool | `spec/MIR-agreements-draft-24.md`; rule 4 as Dub's code names it | `clients/dub/src/page/family.ts:proposal`; `src/page/ui.ts:memberAction` → op `member accept` → `src/member.ts` → `clients/dub/src/dub.ts:signProposal` | Dub's handler name, not in Edubba's page files. The browser's own `confirm()` (H90). Not drawn where the reading blocks signing |
| 199 | To sign | "Decline" | `decline` | Asks the reason in the browser's own dialog ("Decline it. Your reason, if you like (sent to the proposer, sealed):"), then declines; nothing is signed for it | makes: a negotiation message (Agreements type 18) sealed to the proposer, saying so | Dub's code | `spec/MIR-agreements-draft-24.md` | `src/page/ui.ts:memberAction` → op `member decline` → `clients/dub/src/dub.ts:declineProposal` | The browser's own `prompt()` (H90) |
| 200 | To sign | Once answered: "What was proposed, in plain words" | `data-fold="proposal:THREAD"` | Opens or closes the reading, remembered | nothing on MOR | none | none named | `clients/dub/src/page/family.ts:proposal` (H34); `src/page/ui.ts:toggle` → op `fold` | |
| 201 | To sign | "Your share of the collective’s chain key will arrive once every member has signed…" and "Look for my share" | `lookshare` | Reads the inbox for the share | reads: the share sealed to the one-time key | Dub's code | none named | `clients/dub/src/page/family.ts:proposal`; `src/page/ui.ts:memberAction` → `readMember` | |
| 202 | To sign | "I received my share by hand" | `sharehand` | Asks in the browser's own dialog ("The share came by hand…? The one-time key is destroyed…"), then destroys the one-time key | nothing on MOR | Dub's code | none named | `src/page/ui.ts:memberAction` → op `member sharehand` → `clients/dub/src/dub.ts:shareByHand` | The browser's own `confirm()` (H90) |
| 203 | To sign | "Show my share of the chain key, once" | `share` | Opens the share with its one-time key, checks it against the dealing, and shows it once | reads: the share sealed to the one-time key | Dub's code | none named | `src/page/ui.ts:memberAction` → op `member share` → `clients/dub/src/dub.ts:shareShow` | Shown once; a reload asks for three of its words instead |
| 204 | To sign | The share shown, and "I have written share x and its 24 words down" | `share-written` | Asks for three of its words | nothing on MOR | Dub's code | none named | `clients/dub/src/page/family.ts`; `src/page/ui.ts:memberAction` | |
| 205 | To sign | "Three words of your share" and "Check them" | `share-back` (a form's class) | Checks the three words; only then is the one-time key destroyed | nothing on MOR | Dub's code | none named | `clients/dub/src/page/family.ts:shareTypeBack`; `src/page/ui.ts:submit` → op `member shareback` → `clients/dub/src/dub.ts:shareConfirm` | A form's class, not its id |
| 206 | To sign | In a collective's To sign, a release proposal Edubba holds: "n of m signed; it counts with n", "Look for answers", and "Check it as anyone would" | `real-release-standing` | Checks the release as a fresh verifier would | reads: the release and its signatures at the collective's places | none | `spec/MIR-agreements-draft-24.md` (a release, type 5) | `src/page/parts.ts:proposalStatus`; `src/page/ui.ts:click` → op `real release standing` → `src/real.ts:releaseStanding` | Web client too. No release is proposed here any more: op `real release prepare` is refused ("A collective’s release is made in Ummia…", round 3, F339); `real-gather` beside it as above |
| 207 | To sign | Once the collective is founded and the share received: "Leave this collective…" | `leave-read` | Reads the collective's agreement in force and what leaving means (the last voice, the stake kept); nothing signed | reads: the collective's agreement in force and the resignations published | Dub's code | `spec/MIR-agreements-draft-24.md`; rules 68 and 70 as Dub's code names them | `src/page/ui.ts:memberAction` → op `member leave read` → `clients/dub/src/dub.ts:leaveRead` | |
| 208 | To sign | "Sign my resignation" | `leave-collective` | Asks in the browser's own dialog ("Resign from this collective? Your resignation is public, and needs nobody else."), then signs it and tells the founder | makes: a resignation (Agreements type 16), public, signed by the member alone, at the collective's places; a negotiation message (type 18) sealed to the founder | Dub's code (`clients/repo/src/agreements.ts:resign`) | `spec/MIR-agreements-draft-24.md`; rule 70 as Dub's code names it (rule 37a in `clients/repo/src/agreements.ts`) | `src/page/ui.ts:memberAction` → op `member leave` → `clients/dub/src/dub.ts:leaveCollective` | The browser's own `confirm()` (H90). Two rule numbers for one act in the code |

### NAME (a collective)

*A collective's head and tabs: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 209 | NAME (a collective) | Its name, its short ID, its badge, and "Its constitution, in plain words" | `constitution` | Opens "Its constitution, in plain words" | reads: its agreement in force | the deal-assessment tool (`clients/assess`) | `spec/MIR-agreements-draft-24.md` | `src/page/view.ts:collectiveHead`; `src/page/ui.ts:click` → op `collective constitution` → `src/collectives.ts:constitution` | Web client too |
| 210 | NAME (a collective) | "Act" | `data-sub="act"` | Opens Act | reads: what Act shows (its rows below) | none | none named | `src/page/view.ts:collectiveHead`, `COLLECTIVE_TABS` | |
| 211 | NAME (a collective) | "Members" | `data-sub="members"` | Opens Members | reads: what Members shows (its rows below) | none | none named | as above | Not for a collective brought |
| 212 | NAME (a collective) | "Money" | `data-sub="money"` | Opens Money | reads: what Money shows (its rows below) | none | none named | as above | Not for a collective brought |
| 213 | NAME (a collective) | "Keepers" | `data-sub="keepers"` | Opens Keepers | reads: what Keepers shows (its rows below) | none | none named | as above | Not for a collective brought |
| 214 | NAME (a collective) | "To sign" | `data-sub="sign"` | Opens its To sign: its proposals, and the release proposals Edubba holds | reads: what To sign shows (its rows below) | none | none named | `src/page/ui.ts:collectivesPart` | |
| 215 | NAME (a collective) | (a test collective's) "Members, money and endings" | `data-sub="members"` | Would open the collective client's own page | nothing on MOR | none | none named | `src/page/view.ts:collectiveHead` | Not reachable: no test collective is listed any more |

### Its constitution, in plain words

*Pop-up from "Its constitution, in plain words": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 216 | Its constitution, in plain words | "The constitution of NAME", its agreement in force (or held here), its summary, sections, plain texts, and "Risks to read (n)" with the rule each rests on | (shown) | Reads it to the person | reads: as above | the deal-assessment tool | `spec/MIR-agreements-draft-24.md` | `src/page/parts.ts:constitution` | |
| 217 | Its constitution, in plain words | "Close" | `dialog-close` | Would close it | nothing on MOR | none | none named | `src/page/parts.ts:constitution`; `src/page/ui.ts:constitution` case | Taken out before the pop-up is shown: the pop-up's × closes it |

### Act

*A collective's Act: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 218 | Act | "Acting as NAME, for COLLECTIVE. What you may do, from its agreement:" chips, each "· with others’ keys" or "· not now", each with its reason | (shown) | Says what the identity may do for the collective | reads: its agreement in force | none | `spec/MIR-agreements-draft-24.md` | `src/page/view.ts:actPane`, `chip`; `src/page/ui.ts:collectivesPart` → op `collective permissions` → `src/collectives.ts:permissions` | Web client too |
| 219 | Act | Its posts, as cards (pictures, corrections labelled) | (cards; their menus are the act card's) | Shows them | reads: the collective's posts at the relays | none | `spec/MIR-text-draft-11.md` | `src/page/ui.ts:collectivesPart` → op `collective posts` → `src/collectives.ts:posts` | |
| 220 | Act | "Post for NAME…" and "Post" | `collective-post` (the typing box's form) | Signs the post as the collective, with the member's own key for it | makes: a public Text post (type 0) naming the collective, signed by the member under the area reaching public posts | Dub's code (post as a collective) | `spec/MIR-text-draft-11.md`; `spec/MIR-agreements-draft-24.md`, rule 58 as the code names it (F353) | `src/page/view.ts:postBox` (kit `typingBox`); `src/page/ui.ts:submit` → op `real collective post` → `src/member.ts:postAs` | Web client too. Not for a collective brought. The form's id is given to the kit's `typingBox`: the counting script does not list it. "▣ Picture" and "Review" are drawn for a test collective only: not reachable |

### Members

*A real collective's Members: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 221 | Members | "Its members (n)", its chain key ("one share per member, kept on paper, any n rebuilding it"), the dealing's fingerprint, "No app holds a share." | (shown) | Shows them | reads: the collective as Edubba holds it and its agreement in force | none | none named | `src/page/ui.ts:collectivesPart` → op `real collective` | Web client too |
| 222 | Members | "Leaving alone (rule 70)": each resignation, and "Register a resignation: at the collective’s line" | `real-register-resignation` | Registers it: a record of the collective drawn by a member held here, with their own key; from that line on, the signature counts in no rule and no area | makes: a record (Agreements type 17) of the collective at its line, naming the resignation (record field 3), signed by the member | none | `spec/MIR-agreements-draft-24.md`; rules 58 and 70 as the code names them | `src/page/ui.ts:collectivesPart`, `click` → op `real register resignation` → `src/real.ts:registerResignation` | Then the change of members without them is proposed, below |
| 223 | Members | "Change its members", folded | `data-fold="collective-change"` | Opens or closes the card, remembered | nothing on MOR | none | none named | `src/page/ui.ts:collectivesPart` (`foldCard`); `src/page/ui.ts:toggle` → op `fold` | |
| 224 | Members | Who is a member after the change (the rows, "+ Add a member", "Remove"), "Who decides what, after the change" (the grid), and "Review the change" | `real-change` | Reads the grid of its agreement in force for these members, makes the change, and reads it back; nothing signed | nothing on MOR (read back first); reads: its agreement in force (op `real grid`) | the deal-assessment tool | `spec/MIR-agreements-draft-24.md` (a clone) | `src/page/ui.ts:collectivesPart`, `submit` → op `real change prepare` → `src/real.ts:prepareChange` | The rows and the grid are those of "Found a real collective" and "Who decides what". Signed from "Read it back", then each member signs in their own app |
| 225 | Members | A member change: "n of m signed", "Look for answers"; once all signed: "Every signature is in. The rotation that declares this change needs the chain key… that is Kišib’s work, not Edubba’s." | `real-gather` | As in a founding | reads: as in a founding: the answers in the proposer's inbox, the signature acts at the relays | none | `spec/MIR-agreements-draft-24.md` | `src/page/parts.ts:proposalStatus`, `WAIT_FOR_KISIB` | |
| 226 | Members | Then: "Take Kišib’s rotation" | `real-renew` | As under the top: takes the rotation from the collective's homes | reads: the collective's chain and its latest rotation, at its homes | none | `spec/MIR-identity-draft-16.md`; rule 1 and "rotation check 4" as the code names them | `src/page/parts.ts:renewCollectiveForm` | The same form as under the top |
| 227 | Members | "Leaving it yourself: “Leave this collective…” in its To sign" | (shown) | Says where | nothing on MOR | none | none named | `src/page/ui.ts:collectivesPart` | |

### Money

*A real collective's Money: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 228 | Money | "Its money: where its payments land", open | `data-fold="collective-money"` | Opens or closes the card, remembered | nothing on MOR | none | none named | `src/page/parts.ts:moneyCard`; `src/page/ui.ts:toggle` → op `fold` | |
| 229 | Money | "Where its payments land": "A split service, dividing each payment by the shares" (its ID, with Contacts; a referral share off the top, in %) or "One trusted pointer: one member’s own wallet" (whose); "Review it" | `real-money` | Makes it and reads it back; nothing signed | nothing on MOR (read back first) | the deal-assessment tool | `spec/MIR-agreements-draft-24.md`; rules 8, 12 and 16 to 23 as the code names them (a split agreement: type 6 selling nothing, field 1, the service field 3); `spec/MIR-money-draft-14.md` (the payee pointer) | `src/page/parts.ts:moneyCard`; `src/page/ui.ts:submit` → op `real money prepare` → `src/real.ts:prepareMoney` | Web client too. Signed from "Read it back": for a split service, a member signs the split agreement for the collective, and the service signs it, a party |
| 230 | Money | Its money proposal: "n of m signed", "Look for answers", and "Record it once the service signed" (greyed until enough) | `real-money-record` | Checks the split agreement counts (every party signed it), then points the collective's payee pointer at the service's own rails | makes: a new version of the collective's payee pointer (Money type 0) naming the service's rails, signed by a member with their own key under the rule of Money or of the finer area reaching payee pointers (the others its rule needs asked in their own app) | none | `spec/MIR-money-draft-14.md`; rule 7 as the code names it (code: Money draft 10); `spec/MIR-agreements-draft-24.md`, rule 60; H101 | `src/page/parts.ts:proposalStatus`; `src/page/ui.ts:click` → op `real money record` → `src/real.ts:recordMoney`, `pointTo` | The busy line says "Recording it on the collective’s line, and pointing its payee pointer at the service…": the code signs no record of the line here; it marks the proposal recorded in Edubba's own file |
| 231 | Money | "Its keepers": "Keepers: their IDs, one per line" (with Contacts), "How many keepers must record an act", "Review it" | `real-keepers` | Makes a clone of its agreement naming its keepers, and reads it back; nothing signed | nothing on MOR (read back first) | the deal-assessment tool | `spec/MIR-agreements-draft-24.md`; terms field 3, rules 36 to 44 and 67 as the code names them | `src/page/parts.ts:moneyCard`; `src/page/ui.ts:submit` → op `real keepers prepare` → `src/real.ts:prepareKeepers` | Web client too. Every member signs it in their own app |
| 232 | Money | Its keepers proposal: "Look for answers" and "Record it" (greyed until all signed) | `real-keepers-record` | Records it on the collective's line: its keepers are in force | makes: a record (Agreements type 17) on the collective's line | none | `spec/MIR-agreements-draft-24.md`; rule 72 as the code names it | `src/page/parts.ts:proposalStatus`; `src/page/ui.ts:click` → op `real keepers record` → `src/real.ts:recordKeepers` | |
| 233 | Money | "Pay a member (prepared for Damgar)", folded | `data-fold="collective-pay"` | Opens or closes the card, remembered | nothing on MOR | none | none named | `src/page/parts.ts:realMoney`; `src/page/ui.ts:toggle` → op `fold` | Program only, as the two cards below |
| 234 | Money | "From NAME: your own payment, never the collective’s": a button per other member | `pay-member` (buttons) | Puts that member in "To" | nothing on MOR | none | none named | `src/page/parts.ts:realMoney`; `src/page/ui.ts:click` | |
| 235 | Money | "To", "Amount, in the unit’s smallest part", "Unit", "What for (optional)", "Prepared here, not signed here…", and "Prepare it for Damgar" | `pay-member` (the form) | Seals a draft of the payment to the identity at its homes; Damgar, holding the same identity, reads it and signs it or not | makes: a draft (money messages cMIP) sealed to the identity itself at its homes; no money act is signed here | `cmip-money-messages-draft-5.md` (Edubba's rule list); Damgar | none named (F338) | `src/page/parts.ts:payForm`; `src/page/ui.ts:submit` → op `money pay` → `src/money.ts:pay` | A button and a form share the name `pay-member`. The units come from op `money units` |
| 236 | Money | "Anchor one of its acts on Bitcoin (optional)", folded, with what an anchor is ("Round 1 runs on regtest, with a test anchoring service of ours, labelled: its coins are worth nothing.") | `data-fold="collective-anchor"` | Opens or closes the card, remembered | nothing on MOR | none | none named | `src/page/parts.ts:realMoney`, `ANCHOR_SAY`; `src/page/ui.ts:toggle` → op `fold` | |
| 237 | Money | "The act" (its genesis, an agreement in force, a member change), "The anchoring service: its ID" (with Contacts), and "Read its offer" | `anchor-offers` | Reads the service's standing offers | reads: the service's standing offers at the relays | the anchoring cMIP (draft 7, as `src/money.ts` names it; `cmips/cmip-anchoring-draft-7.md`) | none named | `src/page/parts.ts:realMoney`; `src/page/ui.ts:submit` → op `money offers` → `src/money.ts:offers` | The acts offered come from op `money anchorable`: never its releases (F339). `src/money.ts` also says "the anchoring cMIP draft 5 has no such field" of a field its offer lacks |
| 238 | Money | "Its standing offer": each tier "Within n blocks, for p UNIT", and "Prepare the payment for Damgar" | `anchor-ask` (a form's class) | Makes the blind (32 random bytes) and the leaf, and seals a draft of the payment to the identity at its homes, for Damgar | makes: a draft (money messages cMIP) sealed to the identity itself at its homes; the service is sent the leaf only, never the act | the anchoring cMIP; the Bitcoin clock Module (its draft 3, as `src/money.ts` names its depth), by which an anchor is judged | `spec/MIR-agreements-draft-24.md`; rule 33 as the code names it (never a clock Edubba does not follow) | `src/page/parts.ts:anchorOffers`; `src/page/ui.ts:submit` → op `money anchor` → `src/money.ts:ask` | A form's class, not its id. "A lost blind loses the anchor’s use." |
| 239 | Money | "Anchors asked": each, its state, its service, its tier | (shown) | Shows them | reads: the anchors asked and what the services answered | the anchoring cMIP | none named | `src/page/parts.ts:anchors`; `src/page/ui.ts:drawMoney` → op `money anchors` | |
| 240 | Money | "A collective’s releases are made in Ummia (and signed here, in To sign); anchoring its founding and agreements is here until Ummia’s round takes it." | (shown) | Says where | nothing on MOR | none | none named | `src/page/ui.ts:collectivesPart` | |

### Keepers

*A real collective's Keepers: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 241 | Keepers | "Its keepers (n)", open: what a keeper is; each keeper, "agent here" or "here", how many records of this collective's acts; when an act counts as recorded | `data-fold="collective-keepers"` | Opens or closes the card, remembered | reads: each keeper's records at the relays (op `real keepers`) | `clients/grants/src/keeper.ts` | `spec/MIR-agreements-draft-24.md`; rules 36 to 44 as the code names them | `src/page/parts.ts:keepersShown`; `src/page/ui.ts:collectivesPart` → op `real keepers` → `src/real.ts:keepers` | "Its agreement in force names no keepers: set them under its Money tab." where none |
| 242 | Keepers | A keeper held here: "Record what arrived" | `real-keep` | Records every act around the collective found now that its log does not hold, its signers' chains checked first, a rotation before its signer's other acts | makes: one record per act (Agreements type 2, `{ 0 => [act, signer] }`), public, signed by the keeper | `clients/grants/src/keeper.ts` | `spec/MIR-agreements-draft-24.md`; rules 40, 41 and 43 as the code names them | `src/page/parts.ts:keepersShown`; `src/page/ui.ts:click` → op `real keep` → `src/real.ts:keep` → `clients/grants/src/keeper.ts:keep` | Web client too, where the keeper is held here. The record's format is "decided in text" (OF21) per the code's comment |
| 243 | Keepers | "Disputes, not voids": a signature disowned by its signer's own rotation, shown as a dispute where the line or a keeper placed it before | (shown) | Shows them | reads: the collective's line, the keepers' logs, the rotations | `clients/grants/src/keeper.ts` | `spec/MIR-identity-draft-16.md`; `spec/MIR-agreements-draft-24.md`; C5, rule 41 as the code names them | `src/page/parts.ts:keepersShown` | |

## Reading back before signing

### Read it back

*The read-back drawn by the collective client's view, under every form that ends in "Review…" or "Read it back": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 244 | Read it back | Its title, summary, "This cannot be signed:" and why (where so), its sections, each text "As plain text, character for character; any invisible control is shown as U+…", and "Digest of exactly what is signed" | (shown) | Shows exactly what would be signed | nothing on MOR | the deal-assessment tool (`clients/assess`), for agreements | none named | `clients/collective/src/page/view.ts:reading`; `src/page/ui.ts:reviewIn` | Web client too |
| 245 | Read it back | "Sign" (greyed where it cannot be signed) | `confirm` | Signs what was read back, by its digest, and publishes or sends it: under Publishing and Vows through op `publishing confirm`; under Collectives through op `real confirm` | makes: what the form read back (each form's row says which) | as the form's row | as the form's row | `clients/collective/src/page/view.ts:reading`; `src/page/ui.ts:click` → op `publishing confirm` → `src/publishing.ts:confirm`, or op `real confirm` → `src/real.ts:confirm` | A third path, op `collective confirm`, serves a test collective's post: not reachable. "This review has expired or was already used…" where it is old |
| 246 | Read it back | "Cancel" | `cancel` | Forgets the plan: "Nothing was signed." | nothing on MOR | none | none named | `src/page/ui.ts:click` → op `real cancel` (Collectives) | |
| 247 | Read it back | (a read-back with no review) "Close" | `dismiss` | Would clear it, as "Cancel" | nothing on MOR | none | none named | `clients/collective/src/page/view.ts:reading`; `src/page/ui.ts:click` | Not drawn in Edubba: every read-back Edubba draws is a review |

## Publishing

### Publishing

*The Publishing tile's column: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 248 | Publishing | "1 · Upload" | `data-k-col="upload"` | Opens Upload; keys owed to buyers are delivered as it opens | makes: where keys are owed, a key delivery (Envelopes type 1) sealed to each buyer, as "Deliver keys to buyers" | `cmip-money-messages-draft-5.md` (Edubba's list); Dub's code (`clients/dub/src/delivery.ts`) | `spec/MIR-envelopes-draft-12.md` | `src/page/view.ts:column`; `src/page/ui.ts:publishingPart` → op `publishing deliver` | Web client too, as all of Publishing. Not told on the screen |
| 249 | Publishing | "2 · Claim" | `data-k-col="claim"` | Opens Claim | nothing on MOR | none | none named | as above | |
| 250 | Publishing | "3 · Ownership agreement" | `data-k-col="ownership"` | Opens Ownership agreement | nothing on MOR | none | none named | as above | |
| 251 | Publishing | "4 · Publication" | `data-k-col="publication"` | Opens Publication | nothing on MOR | none | none named | as above | |
| 252 | Publishing | "Published here", with how many wait | `data-k-col="here"` | Opens Published here | reads: as there | none | none named | as above | |
| 253 | Publishing | "To sign", with how many deals wait | `data-k-col="sign"` | Opens To sign for deals: what others ask this identity to sign | reads: as To sign | none | none named | `src/page/ui.ts:readSign` (deals) | The handler shares its value with Collectives' "To sign" |
| 254 | Publishing | "Sales" | `data-k-col="sales"` | Opens Sales | reads: as there | none | none named | as above | |

### Who acts

*Above every Publishing and Vows form: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 255 | Who acts | "Who acts": the identity in use and each collective it may act for (greyed, with why, where it may not) | `data-actor="ID"` | Chooses who signs: the identity, or a member for the collective ("Choosing who acts…") | nothing on MOR | none | `spec/MIR-agreements-draft-24.md`; rules 56 to 60 as the code names them (acting for a collective) | `src/page/view.ts:whoActs`; `src/page/ui.ts:click` → op `publishing act as` → `src/publishing.ts:actAs` | |
| 256 | Who acts | "+ a collective by its ID": its ID (with Contacts) and "Add it" | `collective-add` | Reads the collective from its relays and homes, with the member's key for it | reads: the collective's chain and agreement in force | none | `spec/MIR-identity-draft-16.md` | `src/page/view.ts:whoActs`; `src/page/ui.ts:submit` → op `publishing collective add` → `src/publishing.ts:collectiveAdd` | |

### 1 · Upload

*Upload, way 1: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 257 | 1 · Upload | "Locked, uploaded; then, if you want, a price tag or a claim" and its "?" | kit `say` | Unfolds what upload does | nothing on MOR | none | none named | `src/page/view.ts:uploadPane` | |
| 258 | 1 · Upload | "What": "A text" | `data-media="text"` | Chooses a text: "The text to upload (opened by each buyer once paid)" | nothing on MOR | none | none named | `src/page/view.ts:uploadPane`, `MEDIA`; `src/page/ui.ts:click` | |
| 259 | 1 · Upload | "A picture" | `data-media="picture"` | Chooses a picture: a JPEG file | nothing on MOR | the JPEG Module (`modules/jpeg`) | none named | as above | |
| 260 | 1 · Upload | "A video" | `data-media="video"` | Chooses a film: an MP4 file, "Checked by the video Module, then stripped to the film" | nothing on MOR | the video Module (`modules/video`; `modules/module-video-draft-1.md`) | none named | as above | |
| 261 | 1 · Upload | "An audio (M4A)" | `data-media="audio"` | Chooses a recording: an M4A file, checked by the audio Module, then stripped to the sound | nothing on MOR | the audio Module (`modules/audio`; `modules/module-audio-draft-1.md`) | none named | as above | |
| 262 | 1 · Upload | The text or the file, "Title", "Then": "Nothing more for now", "A price tag on it: whoever pays it pays you, the uploader, unsplit" (its price), or "A claim: you made it (with others, if so)…" (made with); "Read it back" | `pub-upload` | Checks the file with its Module and strips it, locks it, and reads back what would be signed; nothing signed | nothing on MOR (read back first) | the media's Module; `clients/barebone/src/tag.ts` (a price tag) | `spec/MIR-envelopes-draft-12.md`; `spec/MIR-money-draft-14.md`; `spec/MIR-agreements-draft-24.md` (code: Envelopes draft 11, Money draft 11, Agreements draft 17) | `src/page/view.ts:uploadPane`; `src/page/ui.ts:submit` → op `publishing upload read` → `src/publishing.ts:prepareUpload` | Signed from "Read it back": a bake (Envelopes type 0), public, its locked bytes at the relays, its media key absent; a public Text post (type 0) showing it; where chosen, a price tag (Money type 5, rule 18) or a claim (Agreements type 3, rule 7), the others it names asked as in Claim; acting for a collective, the member signs naming it and the key is sealed to every member (Envelopes type 1, rule 57 as the code names it). "A bake is never withdrawn by the protocol" (the file's header) |
| 263 | 1 · Upload | "Made with…": "+ Add a person" | `people-add` | Adds a person's row | nothing on MOR | none | none named | `src/page/view.ts:peopleRows`; `src/page/ui.ts:click` | The first two rows stay (H98) |
| 264 | 1 · Upload | A person's row: a name in your contacts (with Contacts), and "Remove" | `people-remove` | Takes the row away | nothing on MOR | none | none named | `src/page/view.ts:personRow`; `src/page/ui.ts:click` | |

### 2 · Claim

*Claim, way 2: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 265 | 2 · Claim | "“I made this”: a work already uploaded": "A claim binds a work’s fingerprint to its creators (Agreements rule 7). It records who said it first on MOR, never who truly made it, and sells nothing" | kit `say` | Unfolds it | nothing on MOR | none | `spec/MIR-agreements-draft-24.md`; rule 7 as the page names it | `src/page/view.ts:claimPane` | |
| 266 | 2 · Claim | "The work: an upload here, or a bake’s ID, a vow’s name, or a work’s fingerprint" (with Contacts), "Title", its creators (the people's rows), "Read it back" | `pub-claim` | Makes the claim and reads it back; nothing signed | nothing on MOR (read back first) | none | `spec/MIR-agreements-draft-24.md`; rule 7 as the code names it | `src/page/view.ts:claimPane`; `src/page/ui.ts:submit` → op `publishing claim read` → `src/publishing.ts:prepareClaim` | Signed from "Read it back": a claim (Agreements type 3), public; each other creator asked by a negotiation message (type 18) sealed to them, left in their inbox, a copy sealed to oneself at one's homes; bound once each signs (a signature act, type 1) in their own Edubba; a collective asked once, under its constitution (rules 52, 58 and 60 as the code names them) |
| 267 | 2 · Claim | "+ Add a person", and each row's "Remove" | `people-add`, `people-remove` | As in Upload | nothing on MOR | none | none named | as above | Counted once, in Upload |

### 3 · Ownership agreement

*Ownership agreement, way 3: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 268 | 3 · Ownership agreement | "From the claim" (or "No claim made here yet: claim a work first"), "Title", "Who owns it" with each share in % (even until one is touched), "Read it back" | `pub-ownership` | Makes the ownership agreement and reads it back; nothing signed | nothing on MOR (read back first) | the deal-assessment tool | `spec/MIR-agreements-draft-24.md`; terms field 33 (`[0, claim]`), stake field 7 as the code names them | `src/page/view.ts:ownershipPane`; `src/page/ui.ts:submit` → op `publishing ownership read` → `src/publishing.ts:prepareOwnership` | Signed from "Read it back": terms (Agreements type 0) whose target is the claim; the other owners asked as in Claim, each signing in their own Edubba (To sign). "Ownership only: no split, no fees, no split service." |
| 269 | 3 · Ownership agreement | A share, typed | `data-even` (until touched) | Shares stay even until one is typed | nothing on MOR | none | none named | `src/page/view.ts:peopleRows`; `src/page/ui.ts:evenShares` (H98) | |

### 4 · Publication

*Publication, way 4: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 270 | 4 · Publication | "How it is sold: what, with which partners, through which split service, at what price" and its "?" | kit `say` | Unfolds it: every payment goes to its split service, which pays everyone | nothing on MOR | none | none named | `src/page/view.ts:publicationPane` | |
| 271 | 4 · Publication | "Its owners" (an ownership agreement, "(not every owner has signed yet)", or "You alone: a lone seller’s publication"), "What it sells" (uploads here, or "a bake’s ID, or a vow’s name"), "Title", "Price", "Referral off the top, %", "The split service…" (with Contacts), "With partners…", "Its price tag, signed by": "Its split service, in its own app" or "You, the party it designates…", "Its words (optional): its terms of delivery, refund and contest", "Read it back" | `pub-publication` | Makes the publication and reads it back; nothing signed | nothing on MOR (read back first) | the deal-assessment tool | `spec/MIR-agreements-draft-24.md`; type 6, the split service field 3, the designated party field 10, rules 15, 58 and 60 as the code names them; `spec/MIR-money-draft-14.md` (its price tag, Money type 5) | `src/page/view.ts:publicationPane`; `src/page/ui.ts:submit` → op `publishing publication read` → `src/publishing.ts:preparePublication` | Signed from "Read it back": a publication (Agreements type 6), naming the ownership agreement by its founding version, its partners, its split service and its plan; every party signs it, each asked as in Claim; its price tag signed by the service or by oneself as designated party |
| 272 | 4 · Publication | "+ Add a partner", and each row's label ("publisher", "client", "relay", "split service": suggested), share off the top, "Remove" | `people-add`, `people-remove` | As in Upload | nothing on MOR | none | none named | as above | Counted once, in Upload |

### Published here

*What was uploaded, claimed, owned and published here: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 273 | Published here | "Look for signatures · n waiting" | `pub-gather` | Looks for everyone's signatures on what waits; a publication every party signed is published, an ending ends it | reads: the signature acts (Agreements type 1) and the answers to the negotiation messages sent; makes: where every party has signed, the publication published | none | `spec/MIR-agreements-draft-24.md` | `src/page/view.ts:herePane`; `src/page/ui.ts:click` → op `publishing gather` → `src/publishing.ts:gather` | Through Kišib's panel where the identity is used through Kišib's runner, as every signing |
| 274 | Published here | "Deliver keys to buyers": "Keys go to each buyer your Damgar, or a publication’s split service, told of." | `pub-deliver` | Looks for sales and delivers each key | makes: a key delivery (Envelopes type 1) sealed to each buyer; for a collective's work, by a member with their own key, sealed to the buyer and every member (rule 57 as the code names it); reads: the sales Damgar told of (money messages cMIP), and those a publication's split service told of | `cmip-money-messages-draft-5.md` (Edubba's list); Dub's code (`clients/dub/src/delivery.ts`) | `spec/MIR-envelopes-draft-12.md` | `src/page/view.ts:herePane`; `src/page/ui.ts:click` → op `publishing deliver` → `src/publishing.ts:deliver` | |
| 275 | Published here | Each card: an upload ("upload · text", picture, film, recording), a claim, an ownership agreement, a publication ("selling", "waiting for signatures", "its ending waits for signatures", "ended"), with its price, its holders, its key sealed or delivered | (cards; their menus are the act card's) | Shows them | reads: what Edubba published and what it gathered | none | none named | `src/page/ui.ts:publishingPart` | |
| 276 | Published here | A card priced by the identity in use: "Withdraw the price tag" | `pub-tag-withdraw` | Reads back the next version of the tag, with no price; nothing signed | nothing on MOR (read back first) | `clients/barebone/src/tag.ts` | `spec/MIR-money-draft-14.md`; rule 18 as the code names it | `src/page/ui.ts:publishingPart`, `click` → op `publishing tag withdraw read` → `src/publishing.ts:prepareTagWithdrawal` | Signed from "Read it back": a price tag (Money type 5) with no price, by its signer alone |
| 277 | Published here | A publication selling or waiting: "Withdraw the publication" | `pub-end` | Reads back a later version that sells nothing; nothing signed | nothing on MOR (read back first) | the deal-assessment tool | `spec/MIR-agreements-draft-24.md`; rule 11 as the code names it | `src/page/ui.ts:publishingPart`, `click` → op `publishing publication end read` → `src/publishing.ts:preparePublicationEnd` | Signed from "Read it back", then by every party |
| 278 | Published here | An upload of one's own with no price: "A price (UNIT)" and "Read a price tag back" | `pub-tag` (a form's class) | Reads back a price tag on the bare bake; nothing signed | nothing on MOR (read back first) | `clients/barebone/src/tag.ts` | `spec/MIR-money-draft-14.md`; rule 18 as the code names it | `src/page/ui.ts:publishingPart`, `submit` → op `publishing tag read` → `src/publishing.ts:prepareTag` | A form's class, not its id. Not on a collective's upload. Signed from "Read it back": a price tag (Money type 5), the uploader paid unsplit |

### To sign (deals)

*Publishing's To sign: the deals others ask this identity to sign, drawn as Collectives' To sign; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 279 | To sign (deals) | Each deal (a claim, an ownership agreement, a publication, its ending) read in plain words, with "Sign it" and "Decline" | `accept`, `decline` | As in Collectives' To sign | makes: as in Collectives' To sign | as in Collectives' To sign | as in Collectives' To sign | `src/page/ui.ts:readSign` (deals only) | Counted once, in To sign |

### Sales

*Sales: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 280 | Sales | "Each buyer whose key was delivered from here: a sale your Damgar signed the receipt for." Each, with its buyer's contests beside it ("Contested by its buyer: “…”", or "unknown") | (shown) | Shows them | reads: the sales Edubba delivered; the buyers' claims sealed to the seller, and their contests (Agreements type 14) | `cmip-money-messages-draft-5.md` (Edubba's list) | `spec/MIR-agreements-draft-24.md` (F386) | `src/page/view.ts:salesPane`, `contestsBeside`; `src/page/ui.ts:publishingPart` → op `publishing sales contests` → `src/publishing.ts:salesContests` | "A buyer’s contest of their purchase is shown beside it: it undoes nothing." |
| 281 | Sales | "Shared works": sales of a work shared with others, or of a collective one is a member of, as its split service told | (shown) | Shows them | reads: the buyer's claims sealed to every owner | the money messages cMIP (draft 4, 7.2.3, as the code names it) | none named | `src/page/ui.ts:publishingPart` → op `publishing shared sales` → `src/publishing.ts:sharedSales` | |

## Vows

### Vows

*The Vows tile's column: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 282 | Vows | "Track" | `data-k-col="track"` | Opens Track | reads: as there | none | none named | `src/page/view.ts:column`; `src/page/ui.ts:vowsPart` | Web client too, as all of Vows |
| 283 | Vows | "A new vow" | `data-k-col="new"` | Opens A new vow | nothing on MOR | none | none named | as above | |
| 284 | Vows | "Vows published here" | `data-k-col="mine"` | Opens Vows published here | reads: as there | none | none named | as above | |

### Track

*Track: point at people, collectives or relays; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 285 | Track | "Point at": each chip and its "×" ("Not this one") | `data-unpoint` | Stops pointing at it | nothing on MOR | none | none named | `src/page/view.ts:trackPane`; `src/page/ui.ts:click` → `keepPoints` | Kept in this tab's session storage only; at first, the identity in use |
| 286 | Track | "+ a person, a collective, a relay" (with Contacts), Enter | `point-add` | Points at it: a relay by its address, an identity by its ID or name | nothing on MOR | none | none named | `src/page/view.ts:trackPane`; `src/page/ui.ts:submit` | No button; no operation |
| 287 | Track | "Show": all | `data-show="all"` | Shows every kind | nothing on MOR | none | none named | `src/page/view.ts:trackPane`; `src/page/ui.ts:click` | |
| 288 | Track | vows | `data-show="vows"` | Shows the vows only | nothing on MOR | none | none named | as above | |
| 289 | Track | sales | `data-show="sales"` | Shows the sales only | nothing on MOR | none | none named | as above | |
| 290 | Track | confirmed | `data-show="confirmed"` | Shows the sales confirmed | nothing on MOR | none | none named | as above | |
| 291 | Track | contested | `data-show="contested"` | Shows the sales contested | nothing on MOR | none | none named | as above | |
| 292 | Track | The feed: each vow ("void" where so), each sale and its state, its contests beside it; "unknown: …" where a payment it rests on is not verified here. "Asked of the relays pointed at (or Edubba’s own): only what they hold is seen; nothing is indexed." | (cards; their menus are the act card's) | Shows them; a sale bought by an identity held here, pending, has "Confirm: it was kept" and "Contest it…" in its act menu | reads: the vows (Envelopes type 5), their sales, confirmations and contests at the relays pointed at | `cmip-money-messages-draft-5.md` (Edubba's list) | `spec/MIR-envelopes-draft-12.md`; `spec/MIR-agreements-draft-24.md` (S7e as the code names it) | `src/page/ui.ts:vowsPart` → op `publishing vow sales` → `src/publishing.ts:vowSales`; `src/page/view.ts:saleUnknown` | A sale reading unknown is never shown pending or paid |

### A new vow

*A new vow: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 293 | A new vow | "Something MOR cannot hash, or not yet" and its "?": each purchase is a sale its buyer confirms (kept) or contests (not kept), in their own app | kit `say` | Unfolds it | nothing on MOR | none | none named | `src/page/view.ts:newVowPane` | |
| 294 | A new vow | "What is vowed, in words: what the buyer gets", "Title", "Price", "Read it back" | `pub-vow` | Makes the vow and reads it back; nothing signed | nothing on MOR (read back first) | Dub's code (`clients/dub/src/vows.ts`); `clients/barebone/src/tag.ts` | `spec/MIR-envelopes-draft-12.md`; `spec/MIR-agreements-draft-24.md`, rule 13 as the code names it; `spec/MIR-money-draft-14.md` | `src/page/view.ts:newVowPane`; `src/page/ui.ts:submit` → op `publishing vow read` → `src/publishing.ts:prepareVow` | Signed from "Read it back": a vow (Envelopes type 5), its publication (Agreements type 6, its seller its own split service), its price tag (Money type 5) and a public Text post |

### Vows published here

*Vows published here: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 295 | Vows published here | Each vow published here ("No vow published here yet.") | (cards; their menus are the act card's) | Shows them | reads: what Edubba published | none | none named | `src/page/view.ts:minePane`; `src/page/ui.ts:vowsPart` | |

## The act card

### act card (kit)

*Every act shown as a card (Talk, Queue, Act, Published here, Track, Vows published here): the kit's card, its two menus and Edubba's own items; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 296 | act card (kit) | The signer: names, "of COLLECTIVE", "you", the short ID | `data-k-menu="signer"` | Opens the signer's menu | nothing on MOR | none | none named | `clients/kit/src/html.ts:card`; `clients/kit/src/dom.ts:attachCards` | Web client too, as the whole card |
| 297 | act card (kit) | The act's short ID, at the card's foot, "✓" where verified | `data-k-menu="act"` | Opens the act's menu | nothing on MOR | none | none named | as above | |
| 298 | act card (kit) | "Corrected" | `data-k-corrected` | Unfolds the earlier versions above, and folds them again | nothing on MOR | `cmip-corrections-draft-2.md` (Edubba's list) | none named | `clients/kit/src/dom.ts:attachCards` (H103) | |
| 299 | act card (kit) | Signer's menu: "Copy ID" | `data-k-item="copy-id"` | Copies the signer's ID | nothing on MOR | none | none named | `clients/kit/src/html.ts:signerMenu`; `clients/kit/src/dom.ts:attachCards` | |
| 300 | act card (kit) | Signer's menu: "Copy ID link" | `data-k-item="copy-link"` | Copies the signer's ID link | nothing on MOR | none | none named | as above | |
| 301 | act card (kit) | Signer's menu: "Open profile" | `data-k-item="profile"` | Opens the profile pop-up | nothing on MOR | none | none named | as above → `src/page/ui.ts:choose` → `profileOf` | |
| 302 | act card (kit) | Signer's menu, under "Edubba’s own": "Follow: add to contacts" | `data-k-item="follow"` | Asks "Follow NAME: add to contacts" | nothing on MOR until answered | none | none named | as above → `src/page/ui.ts:choose` → `follow` | Not on one's own acts |
| 303 | act card (kit) | "Following: remove from contacts" | `data-k-item="unfollow"` | Takes it out of the contacts at once ("Removing…") | makes: the contacts list, sealed to the identity in use at its homes | `cmip-people-draft-2.md` | none named | as above → `src/page/ui.ts:choose` → op `contact remove` → `src/known.ts` | No question first, where Contacts' "Remove" asks one |
| 304 | act card (kit) | "Mute" | `data-k-item="mute"` | Says "Muting is Dub’s: whom you read and whom you mute live in Dub’s contacts." | nothing on MOR | none | none named | as above → `src/page/ui.ts:choose` | Offered, then not done here |
| 305 | act card (kit) | "Unmute" | `data-k-item="unmute"` | Says the same | nothing on MOR | none | none named | as above | |
| 306 | act card (kit) | Act's menu: "Copy act ID" | `data-k-item="copy-act"` | Copies the act's ID | nothing on MOR | none | none named | `clients/kit/src/html.ts:actMenu`; `clients/kit/src/dom.ts:attachCards` | |
| 307 | act card (kit) | "Open what it answers" (or "Open what it corrects"); greyed, "nothing", where it answers nothing | `data-k-item="open"` | Opens "What it answers": the act it names, read back | reads: that act, from the relays | none | none named | as above → `src/page/ui.ts:choose` → op `read act` → `src/setup.ts:readAct` | The pop-up is titled "What it answers" for a correction too |
| 308 | act card (kit) | "Why it’s valid" | `data-k-item="why"` | Opens "Why it’s valid" | reads: the act and what makes it valid (or the lines Edubba drew for it) | none | none named | as above → op `read act` | |
| 309 | act card (kit) | Under "Edubba’s own": "Rely on it" | `data-k-item="rely"` | Opens "Rely on it" | reads: the act | none | none named | as above → `src/page/ui.ts:choose` → op `read act` → `src/page/parts.ts:relyShown` | |
| 310 | act card (kit) | "Anchor it" | `data-k-item="anchor"` | Opens "Anchor it" | nothing on MOR | none | none named | as above → `src/page/ui.ts:choose` | |
| 311 | act card (kit) | On one's own act: "Correct it" | `data-k-item="correct"` | Opens "Correct it" | nothing on MOR | none | none named | as above → `src/page/ui.ts:choose` | The kit offers it on an act marked one's own; Edubba marks only a test collective's posts so (`src/page/ui.ts`, `own: test`): not reachable as the code stands |
| 312 | act card (kit) | On a sale bought by an identity held here, pending: "Confirm: it was kept" (greyed without an amount) | `data-k-item="confirm-sale"` | Asks in the browser's own dialog ("Confirm that this vow was kept? Edubba prepares your claim of its payment, acknowledging the vow, for Damgar to sign (a Money act): it waits in Damgar."), then prepares it | makes: a draft of the buyer's claim (money messages cMIP) sealed to the identity itself at its homes, for Damgar; no Money act is signed here | the money messages cMIP (its draft 4, as the code names it; Edubba's list names `cmip-money-messages-draft-5.md`) | none named (F357) | `src/page/ui.ts:actItems`, `choose` → op `publishing confirm sale` → `src/publishing.ts:confirmSale` | Edubba's own item. The browser's own `confirm()` (H90) |
| 313 | act card (kit) | The same sale: "Contest it…" | `data-k-item="contest-sale"` | Opens "Contest it" | nothing on MOR | none | none named | `src/page/ui.ts:actItems`, `choose` | Edubba's own item |

### Open profile

*The profile pop-up (titled with the name), from "Open profile", a contact, or a short ID: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 314 | Open profile | Its names, "An identity" or "A collective", its ID whole, and "Copy ID" | `copy` | Copies the ID ("Copied", or "Select it and copy it") | nothing on MOR | none | none named | `src/page/ui.ts:profileOf`, `click` | Web client too |
| 315 | Open profile | "Follow: add to contacts" (not where followed, nor for oneself) | `contact-add-from` | Asks "Follow NAME: add to contacts" | nothing on MOR until answered | none | none named | `src/page/ui.ts:profileOf`, `click` → `follow` | |
| 316 | Open profile | "Its feed and messages are in Dub; its full record is in Kišib." | (shown) | Says where | nothing on MOR | none | none named | `src/page/ui.ts:profileOf` | |

### Follow NAME: add to contacts

*The kit's question, from "Follow: add to contacts": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 317 | Follow NAME: add to contacts | A nickname (optional, only you see it), and "Add to contacts" | `data-k-nick-form` | Adds it, with the nickname ("Sealing your contacts at your homes…") | makes: the contacts list, sealed to the identity in use at its homes | `cmip-people-draft-2.md` | none named | `clients/kit/src/dom.ts:askNick`; `src/page/ui.ts:follow` → op `contact add` → `src/known.ts` | Web client too |
| 318 | Follow NAME: add to contacts | "Add without a nickname" | `data-k-nick-skip` | Adds it with no nickname | makes: as above | as above | none named | as above | Here the second button adds; in "Nickname for NAME" it changes nothing |

### What it answers

*Pop-up from "Open what it answers": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 319 | What it answers | "Reading it back…", then the act's lines and its words as plain text | (shown) | Shows the act it answers or corrects | reads: that act | none | none named | `src/page/ui.ts:choose` → op `read act` → `src/setup.ts:readAct` | Closed with the pop-up's × |

### Why it’s valid

*Pop-up from "Why it’s valid": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 320 | Why it’s valid | Why it is valid, in lines | (shown) | Shows it | reads: the act, its signer's chain | none | none named | `src/page/ui.ts:choose` → op `read act` | Closed with the pop-up's × |

### Rely on it

*Pop-up from "Rely on it": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 321 | Rely on it | "The act ID", its lines, its words "as plain text, character for character", "What signing does", or "It cannot be relied on from here:" and why | (shown) | Reads it back before a witness act | reads: the act | none | none named | `src/page/parts.ts:relyShown` | |
| 322 | Rely on it | "Type RELY to sign the witness act" and "Sign the witness act" | `rely-sign` | Signs the witness act, once RELY is typed | makes: a witness act (Identity type 15), public, at the identity's homes and relays | none | `spec/MIR-identity-draft-16.md`; rule 18c as the code names it (F110) | `src/page/parts.ts:relyShown`; `src/page/ui.ts:submit` → op `witness` → `src/setup.ts:witness` | Web client too. Through Kišib's panel where the identity is used through Kišib's runner |
| 323 | Rely on it | "Cancel", or "Close" where it cannot be relied on | `rely-cancel` | Closes the pop-up | nothing on MOR | none | none named | `src/page/parts.ts:relyShown`; `src/page/ui.ts:click` | |

### Anchor it

*Pop-up from "Anchor it": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 324 | Anchor it | What an anchor is (as in a collective's Money), "The anchoring service: its ID" (with Contacts), and "Read its offer" | `anchor-any` | Reads the service's standing offers | reads: the service's offers at the relays | the anchoring cMIP (draft 5, as Dub's code names it); Dub's code (`clients/dub/src/dub.ts`) | none named | `src/page/ui.ts:choose`, `submit` → op `anchor offers` → `src/member.ts` → Dub's `anchorOffers` | Program only |
| 325 | Anchor it | Each standing offer, its tiers, and "Prepare the payment for Damgar" | `anchor-pick` (a form's class) | Prepares the payment, its blind kept here: "The payment is prepared, not signed: sealed to you at your homes…, it waits in Damgar" | makes: a draft (money messages cMIP) sealed to the identity itself at its homes, for Damgar | the anchoring cMIP; Dub's code | none named | `src/page/ui.ts:submit` → op `anchor` → Dub's `anchor` | Program only. A form's class, not its id. The same act anchored from a collective's Money cites the anchoring cMIP draft 7 (`src/money.ts`) |

### Correct it

*Pop-up from "Correct it": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 326 | Correct it | "A correction is a new post naming the old one, labelled “Correction”…", its words, and "Sign the correction" | `correct-any` | Signs the correction | makes: a public Text post naming the old one first, labelled "Correction"; the old one stays as signed | `cmip-corrections-draft-2.md` (Dub's code: "the corrections cMIP, draft 2") | `spec/MIR-text-draft-11.md` | `src/page/ui.ts:choose`, `submit` → op `correct` → Dub's `correct` (`clients/dub/src/dub.ts`) | Not reachable as the code stands ("Correct it" is not offered). For a collective's post, the form would read the correction back first (op `collective prepare`), a test collective's path |

### Contest it

*Pop-up from "Contest it…": read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 327 | Contest it | "What was not kept (optional, public)" and "Contest it, as BUYER" | `pub-contest` (a form's class) | Signs the buyer's contest of the sale ("Signing the contest…") | makes: a contest (Agreements type 14), public, signed by the buyer | none | `spec/MIR-agreements-draft-24.md`; F253 as the code names it | `src/page/ui.ts:choose`, `submit` → op `publishing contest` → `src/publishing.ts:contestSale` | Web client too. A form's class, not its id. Through Kišib's panel where the identity is used through Kišib's runner |

## Counts

Counted by `count.py`, fetched from branch `claude/dubweb-prep-prompts` at commit `2fc24cd4e15a579e58112ca6d899b2ed50f166b5`, kept outside this repository and not committed, run from the clone's root as `python3 -I ../count.py reports/dubweb/prep/inventory-desk.md clients/desk`. Its whole output, for this file as committed (this section's own words included: run again, it says the same):

a count is not a check: it says how much was looked at, never that a row is right.

```
inventory: reports/dubweb/prep/inventory-desk.md
rows: 327
     5  command line
     2  Pair this browser
     3  First, an identity
     8  top bar
     6  home
    15  every screen (kit)
     4  under the top
     2  NAME: a signing key changed elsewhere
    11  identity panel
     5  Its settings
     1  Name
     1  Words
     1  Line and homes
     1  New words from Kišib
     3  Remove NAME from Edubba?
     3  Make an identity
     2  Bring an identity
     3  Use one from Kišib
     2  Kišib’s panel
     6  This app
     5  Choose a folder
     6  Rules I follow
     6  Contacts
     2  Nickname for NAME
     2  Remove NAME from your contacts?
     3  Agents
     4  Plug in your first agent
     2  The API key
     5  NAME (an agent)
     2  Talk
     7  Queue
     2  Nudge it…
     2  Pick the selected
     8  Mind
     4  MOR as seen by NAME
    11  Terms
     2  The grant, before you sign it
     5  Collectives
     6  Found a real collective
    18  Who decides what
     5  NAME (a founding in progress)
     3  Shares to show here, once
     1  Bring an existing collective
    13  To sign
     7  NAME (a collective)
     2  Its constitution, in plain words
     3  Act
     7  Members
    13  Money
     3  Keepers
     4  Read it back
     7  Publishing
     2  Who acts
     8  1 · Upload
     3  2 · Claim
     2  3 · Ownership agreement
     3  4 · Publication
     6  Published here
     1  To sign (deals)
     2  Sales
     3  Vows
     8  Track
     2  A new vow
     1  Vows published here
    18  act card (kit)
     3  Open profile
     2  Follow NAME: add to contacts
     1  What it answers
     1  Why it’s valid
     3  Rely on it
     2  Anchor it
     1  Correct it
     1  Contest it

code: clients/desk/src/page/*.ts, read as text, never run
<button occurrences: 136
distinct data-action values: 65; built at run time: 0
distinct <form id> values: 31
commands in src/cli.ts: 4
data-* attribute names (occurrences): act (18), action (86), actor (1), add (1), agent (1), anchorable (2), area (1), bake (1), buyer (3), collective (13), contest (1), digest (5), fold (2), form (1), grant (2), grid-add (1), grid-cap (1), grid-cell (1), grid-form (1), grid-kind (1), grid-layer (1), grid-name (1), grid-num (1), grid-remove (1), grid-share (1), here-proposal (1), id (6), identity (4), k-col (1), k-item (1), k-open (2), keeper (1), key (3), keys (2), kind (1), layer (1), leave (1), m (1), may (1), media (2), member (6), member-row (2), member-rows (3), note (2), notified (1), offer (2), on (3), own (1), owner (1), path (4), people (3), people-for (1), person (1), positions (1), post (1), proposal (2), publication (1), sale (3), seller (1), service (2), show (1), sub (1), tab (1), target (1), text (1), thread (2), unit (1), unpoint (1), value (1), vow (3), you (1)

data-action: 65 in the code, 65 named in the inventory

<form id>: 31 in the code, 31 named in the inventory

cli commands: 4 in the code, 4 named in the inventory

hyphenated names in backticks in the inventory that are no data-action, form id, command or data-* name of the code (look again, or they are something else):
  agent-prompt
  anchor-ask
  anchor-pick
  collective-post
  data-action
  data-alone
  data-even
  data-fold
  data-grid-add
  data-grid-cap
  data-grid-kind
  data-grid-layer
  data-grid-name
  data-grid-remove
  data-grid-share
  data-k-ask-no
  data-k-ask-yes
  data-k-close
  data-k-col
  data-k-contact-add
  data-k-contact-do
  data-k-contact-open
  data-k-copy-id
  data-k-corrected
  data-k-find
  data-k-idform
  data-k-idmenu
  data-k-leave-no
  data-k-leave-yes
  data-k-name-retry
  data-k-nick
  data-k-nick-form
  data-k-nick-skip
  data-k-open-profile
  data-k-person
  data-k-pick-for
  data-k-remove-no
  data-k-remove-yes
  data-k-share
  data-k-status-close
  data-k-under
  data-m
  data-unpoint
  leave-collective
  leave-read
  pick-folder
  pick-select
  pub-contest
  pub-tag
  share-back
  share-written
```

**"Not named in the inventory": nothing.** Every `data-action` value (65), every `<form id>` (31) and every command (4) the script finds is named. Four `data-action` values are named in "Plain words first" only, with no row, because no screen draws them:

- `resend` ("Send again"), in `history` (`src/page/parts.ts`): the function is never called, and no case of `src/page/ui.ts` answers it. A dead handler, left from the drafts from Claude (README: round 4).
- `diary-read` ("Yes, read…"), in `diaryAsk` (`src/page/parts.ts`): never called, no case answers it. Dead: the diary opens with `diary-ask` and `diary-sign` instead (rows 136 and 137).
- `pub-confirm-sale` ("Confirm: it was kept, as BUYER"), in `vowSalesShown` (`src/page/parts.ts`): never called, no case answers it. Dead: a sale is confirmed from the act's menu instead (row 312).
- `modal-close` (the ×), in `modal` (`src/page/view.ts`): never called, though `src/page/ui.ts` still answers it by closing the pop-up. Dead.

Other page functions are defined and never called, their controls drawn elsewhere and counted there: `diary` and `memoryCard` (Mind's notes and diary are drawn by `src/page/ui.ts` and `src/page/view.ts`), `permissions` (a fold "What you may do for it"; the Act tab draws chips instead), `posts` (a "Copy act ID" and a correction form; the Act tab draws cards instead), `notifiedItem` (the Queue's checkbox and "Pick: it answers now", drawn instead by `src/page/ui.ts`). No test hook was found in the page files: the one thing named for testing is the web client's banner (`<details id="for-testing-only">`, row 18).

**Names the script asks to look at again** (in backticks, hyphenated, and no name of the page files it knows), each something else:

- `agent-prompt` and `collective-post`: the ids of the typing boxes' forms, given to the kit's `typingBox`, so never written `<form id="…">` in the page files (rows 121 and 220).
- `anchor-ask`, `anchor-pick`, `pub-contest`, `pub-tag` and `share-back`: forms named by their class, having no id (rows 205, 238, 278, 325 and 327).
- `leave-collective`, `leave-read` and `share-written`: `data-action` values of Dub's page (`clients/dub/src/page/family.ts`), drawn in Edubba's To sign and answered by `src/page/ui.ts:memberAction`; Dub's `accept`, `decline`, `share`, `sharehand` and `lookshare` are such too, single words the script does not list (rows 198, 199, 201, 202, 203, 204, 207 and 208).
- `pick-folder`: the collective client's button (`clients/collective/src/page/view.ts`), answered by Edubba (row 82).
- `pick-select`: the name of a checkbox in Queue (row 124).
- `data-action`: the word itself, in "Plain words first".
- `data-fold`, `data-grid-add`, `data-grid-cap`, `data-grid-kind`, `data-grid-layer`, `data-grid-name`, `data-grid-remove`, `data-grid-share`, `data-k-col`, `data-m` and `data-unpoint`: attributes of the page files, written with their prefix as the code writes them; the script lists data-* names without it. `data-alone` and `data-even` are attributes of the page files too, carrying no value, so the script's list, which reads `data-…=`, does not hold them.
- `data-k-ask-no`, `data-k-ask-yes`, `data-k-close`, `data-k-contact-add`, `data-k-contact-do`, `data-k-contact-open`, `data-k-copy-id`, `data-k-corrected`, `data-k-find`, `data-k-idform`, `data-k-idmenu`, `data-k-leave-no`, `data-k-leave-yes`, `data-k-name-retry`, `data-k-nick`, `data-k-nick-form`, `data-k-nick-skip`, `data-k-open-profile`, `data-k-person`, `data-k-pick-for`, `data-k-remove-no`, `data-k-remove-yes`, `data-k-share`, `data-k-status-close` and `data-k-under`: the kit's attributes, drawn by `clients/kit/src`, outside the folder the script reads; Edubba's page only listens for three of them (`data-k-idmenu`, `data-k-remove-no`, `data-k-remove-yes`).

**What the script does not count.** It counts `<button` occurrences (136) and does not match them to rows; it does not read the kit's, Dub's or the collective client's pages, whose controls in Edubba are rows here all the same; and a row it counts may still be wrong.

## Open

Rows whose act, cMIP or core rule could not be told from the code as read, each with what was looked at. Row numbers are this file's.

1. **Every "Core text and rule" cell.** The `spec/` files at MOR-REV were not read, as asked; each cell names the layer's file and the rule as the code or the README names it. Where the code cites a draft, it is earlier than the file placed (Agreements draft 14 in `clients/grants`, 16 in `clients/grants/src/keeper.ts`, 17 in `src/publishing.ts`; Envelopes draft 11; Money drafts 10 and 11). Whether each rule number still says the same at MOR-REV is open. Looked at: the comments of each operation followed.
2. **Rows 207 and 208 (a member's resignation).** Dub's code says Agreements rule 70; `clients/repo/src/agreements.ts:resign` says rule 37a, for the same act (Agreements type 16). Which is current could not be told without the text. Looked at: `clients/dub/src/dub.ts:leaveRead`, `leaveCollective`; `clients/repo/src/agreements.ts:resign`.
3. **Row 112 and the agent rows after it (the nudge cMIP's draft).** The terms carry draft 2's value (`NUDGE_SPECS`); `clients/nudge` reads them as draft 3; `cmips/` holds draft 4 too. Which draft an agent's terms are under could not be told. Looked at: `src/machine.ts:publishTerms`, `clients/nudge/src/specs.ts`.
4. **Rows 133 and 134 (an agent's notes).** `src/memory.ts` names the agent memory cMIP draft 1; Edubba's rule list ("Rules I follow") names draft 2 (`cmip-agent-memory-draft-2.md`). Looked at: `src/memory.ts`, `src/member.ts:EDUBBA_RULES`.
5. **Rows 237, 238, 324 and 325 (anchoring).** Edubba's own anchoring of a collective's act cites the anchoring cMIP draft 7, and says in one line "the anchoring cMIP draft 5 has no such field"; the act menu's "Anchor it" runs Dub's code, which cites draft 5. Looked at: `src/money.ts:offers`, `ask`, `anchors`; `clients/dub/src/dub.ts:anchorOffers`, `anchor`.
6. **Rows 235, 274, 280, 281 and 312 (drafts for Damgar).** "Confirm: it was kept" cites the money messages cMIP draft 4 (F357), and the shared sales its 7.2.3; Edubba's rule list names draft 5. Which draft the drafts sealed for Damgar follow could not be told. Looked at: `src/publishing.ts:confirmSale`, `sharedSales`; `src/money.ts:pay`; `src/member.ts:EDUBBA_RULES`.
7. **Row 191 (found it: deal the shares).** The genesis of the collective and the dealing are made by `TestCollective` (`clients/repo/src/collective.ts`), which was not read: which Identity acts its genesis holds, and where they are published, could not be told beyond `src/real.ts:found`'s comment ("the genesis declaring the agreement"). The air-gapped signer Module is cited as "5.1" with no draft named.
8. **Rows 222 and 232 (a record on the collective's line).** `clients/repo/src/collective.ts:recordSigned` passes the collective's own id to `record`, while its comment says any member draws the record; who signs the record (a member's key, or a key of the collective's held here) was not followed. The page says a collective holds no signing key (`COLLECTIVE_RENEW_SAY`, Identity rule 1), yet the program can say "This collective’s signing key was changed elsewhere" (`KEY_CHANGED_START`). Looked at: `src/real.ts:recordKeepers`, `registerResignation`; `src/page/parts.ts`.
9. **Rows 121, 122, 125, 129 and 131 (what an agent signs when it answers).** Its answers are drawn as "sealed note", "public reply" or "public note", each naming what caused it; which layer and type each takes was not followed into `src/machine.ts` beyond `tick`, `pick`, `nudge` and their comments, nor into `src/claude.ts`.
10. **Row 81 (the collective client's settings).** What its `settings` operation writes in `~/mor-collective` was not followed past `src/collectives.ts:api`; the test collectives it served are gone from Edubba.
11. **Rows 11, 100, 102, 104, 303, 317 and 318 (the contacts list).** The list is sealed to the identity at its homes under the people cMIP draft 2; which act type carries it was not followed into `src/known.ts`.
12. **Row 77 (Kišib's panel).** What is signed there is Kišib's; Edubba sees only that the request was answered or dropped.
