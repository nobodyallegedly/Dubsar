# DubWeb prep: Dub's feature inventory

> The wish, in his words (10 December 2026): "We’re working towards a final draft."
> His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

A working file of DubWeb's preparation wave of 27 December 2026 (Dubsar's `docs/plan.md`, wave 0): this session's reading of the code, not a record of anything Nobody, allegedly, decided. **Read, not run**: the code of `clients/dub` and the pieces it calls were read as they stand on main at `82b7be400429488be0a5f7c2dcf234017977c4f7`. Nothing of the app was built or run. The rows are **not matched against MOR's removal list**: that is done later, at the pin.

## Plain words

**What Dub is.** Dub is the suite's app for writing on MOR, in its own words: "Write a text, add a picture, post, and see it published, verified." With an identity made or brought into it, a person posts in public (a text, with a picture, a film or a recording), reads the feeds, writes sealed messages and notes only they can open, and tips or buys, the money signed under a lane from Damgar or left for Damgar to sign. The same page runs in the computer's program, mor-dub, opened from the command line, and as a web client in the browser. Test identities only, until MOR is frozen.

**Its screens**, in the order a person meets them, 55 in all (54 of Dub's, and one of Edubba's, last):

- the `command line`;
- the first screens: `For testing only`, `Pair this browser` (the program only), `Identity`, `The chain key’s words`, `Three of the chain key’s words`;
- the frame around every part: `status note`, `reminder line`, `top bar`, `a signing key changed elsewhere`;
- `Public`, with `name suggestions` and `Contacts (beside a field)`;
- the kit's `act card (kit)` with its two menus, and the dialogs they open: `Follow: add to contacts`, `Nickname…`, `Mute`, `Open what it answers`, `Why it’s valid`, `Rely on it`, `Anchor it`, `Correct it`, `Tip / Buy / Pay`, `Ask Damgar`, `Withdraw the price tag`, `Withdraw the publication`, `Why the picture can’t be withdrawn`, `Confirm: it was kept`, `Contest it…`;
- `profile`; `Contacts` and `Publish whom X follows`; `Private`, `+ A new conversation`, `+ Ask to be paid`; `Notes` and `Retire`; `Purchases`;
- the `identity panel`, the gear's menu `Its settings` and its pop-ups (`Name`, `Relays`, `Words`, `Line and homes`, `A lane from Damgar`, `A collective under it`, `Rules I follow`, `Remove from Dub…`), then `Make one`, `Bring one`, `Use one from Kišib` and `This app`;
- `Kišib’s panel` (the program only), and the kit's `Close it?`;
- last, not a screen of Dub: `Edubba: Collectives › To sign`, Edubba's screen drawn from pieces kept in Dub's folder and signed by Dub's own methods.

**The rows.** The tables hold 328 rows, one per thing a person can do, every close button included: 319 on Dub's own screens and 9 in the last table. A count, not a check: it says how much was looked at, never that a row is right.

**What could not be followed to its act, and why.** Nothing was run, so each "makes" and "reads" is taken from the calls the code makes and from what its comments say they do. Where a call goes into another app's code, the row says what Dub's code names and stops there: the payments Damgar's code signs under a lane, the acts Kišib's runner signs for Dub, the reading of a collective's agreement, the grants behind an authority. Where the code names two drafts of one text (the runner, anchoring, money messages and website cMIPs), which draft an act follows could not be told by reading. The rule numbers in the column "Core text and rule (MOR-REV)" are those the code's comments give; none was checked against the texts in `spec/`. Each of these is listed, with its rows, under Open (12 items).

**Seen across the rows** (this session's reading, for DubWeb):

- Other apps draw Dub's page code: Damgar, Kišib and Ummia import `actFormOf` from `src/page/view.ts`; Edubba draws its signing pieces from `src/page/family.ts` through `view.ts` (the last table); Edubba's tests import `itemAct` and `appFoot`. The rest of `family.ts`, Dub's page from before the kit, is drawn by nothing (see Counts).
- Some acts are signed without the person being asked: key deliveries to buyers, each time the page is drawn afresh, on opening Purchases, on switching identity and on "Look again" (#43, #240, #59, #181, #239); the follow list carried into the sealed list on the first feed read (#49). Some act at once, with nothing asked: "Following" (unfollow), "Unmute", "Repost" (#83, #87, #93, #178).
- Six questions are still asked with the browser's own dialog, which the kit's comments say some browsers answer "no" without showing (H90): starting again with a new identity (#28, #31), withdrawing a price tag (#164) or a publication (#166), confirming a vow (#169), contesting (#172), publishing the follow list (#195), unpairing (#310). Edubba's pieces add a `prompt()` and two more (#321, #324, #326).
- No warning on Agreements is shown: Dub's code and the kit hold none (looked for by its words), before a publication is withdrawn (#166), a contest signed (#172), Agreements acts listed in Relay (#55), or, in Dub's pieces drawn by Edubba, a proposal signed or a resignation (#320, #326).
- Some words on screen say more than the code does: the nicknames "stay in this app" (the publish warning) while the code seals them to the identity for every app (#195, #124); "This app: paired browsers, the clock, homes and relays" opens a pop-up with neither homes nor relays (#249); "Rules I follow" says nothing is signed under a rule not followed, which the README says holds for money only (#290).

**How to read the tables.**

- One table per screen, numbered across the whole file. Each caption names the screen and, as every caption here says, read, not run.
- **What the person sees**: the code's own words, quoted, `X` and `N` standing for a name or a number filled in, `…` for a cut.
- **Handler**: as the code writes it, after a word saying what it is: data-action `written`; form `begin`; menu key `copy-id` (the kit's menus); command `open`; op `check` (an operation the page asks of the program or the web client); kit export `say`; a selector the code matches, such as `[data-k-close]`, `data-k-part="public"` or `id="to"`; an input, `name="homes"`.
- **What it does** and **Act made or read**: in the code's words. The act column starts `makes: `, `reads: `, or is `nothing on MOR`; "this app's store" is what Dub keeps on the device, not on MOR. Act types are numbered as the code numbers them.
- **cMIP or Module**: the text the code names (`cmips/…`, `modules/…`), with the code that applies it; where the code names one draft and the folder holds a newer one, the code's draft is written.
- **Core text and rule (MOR-REV)**: the core text at MOR-REV (`1b9776242118dbbe368f9700e48461d80e878997`, `PINS.md`) where the code names one, and the rule number the code's comment gives; "none named" where it names none.
- **Code**: `src/…` means `clients/dub/src/…`; `src/page/ui.ts:mount` › `name` is an inner function of the page's `mount`.
- **Notes**: "Both" means the program and the web client alike; "Program only" means the computer's program. Then what the README says where it differs, and what this reading found.
- No address of a running service is written: `<address>` stands for each, "the reader" for the long-form reader, "the project's site front page" for the link "What is MOR?".

## The tables

### `command line`

*Table: `command line`, `src/cli.ts`, the program only. Each row quotes its line of the help, its wrapped lines joined; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 1 | command line | "open [--dir DIR] [--port N]: Start the program if it is not running, and open its page in the browser, paired by a one-time link." | command `open` | Starts Dub's program if it is not running and opens its page in the browser, already paired. | nothing on MOR | `clients/desk/src/launch.ts`, `openProgram` | none named | `src/cli.ts:main` → `clients/desk/src/launch.ts:openProgram` | Program only. The folder defaults to `~/mor-dub` (or `~/mor-poster`, a folder from before Dub was renamed); the default port and the page's address are in the code and written here as `<address>`. The one-time link carries the pairing code in the page's fragment (`#pair=`, row in `Pair this browser`). |
| 2 | command line | "run [--dir DIR] [--port N]: Run the program here, in the foreground." | command `run` | Runs the program in the terminal and prints the page's address and folder. The program serves the page; every act is made from the page. | nothing on MOR | `src/server.ts`, `serve` | none named | `src/cli.ts:main` → `src/server.ts:serve` | Program only. The page is served "on this machine only" (`<address>`). |
| 3 | command line | "stop [--dir DIR]: Stop the running program." | command `stop` | Stops the running program. | nothing on MOR | `clients/desk/src/launch.ts`, `stopProgram` | none named | `src/cli.ts:main` → `clients/desk/src/launch.ts:stopProgram` | Program only. |
| 4 | command line | "check URL [--built DIR]: Compare Dub's web client as a server serves it … with the release in built/, byte for byte: SAME, or each file that differs." | command `check` | Fetches each file of the web client from the address given and compares it with the release in `built/`; prints `SAME`, or a `DIFFERS` line per file and then exits with an error. | reads: the web client's files over the web, and `built/` on disk; no act | `src/web/released.ts` (`WEB_FILES`, `BUILT`) | none named | `src/cli.ts:check` | Program only. The help text names the public web client's site as its example: written `<address>` here. A file compare, not a release act. |
| 5 | command line | "words --file FILE: For a test identity made by the genesis client: print its ID and its signing seed's words (the identity carry Module), to bring it into Dub." | command `words` | Reads a genesis-client identity file and prints its ID and its signing key's 24 words, with "Whoever holds these words can post as this identity. The chain key is not in them." | reads: an identity file on disk; no act | `modules/module-identity-carry-words-draft-2.md` (`modules/carry/src/carry.ts`, `toWords`, `groupId`) | none named | `src/cli.ts:main` → `clients/genesis/src/identity.ts:TestIdentity.load`, `modules/carry/src/carry.ts:toWords` | Program only. Prints signing words to the terminal (test identities only). The help names the carry Module without its draft; the code imports the draft 2 code. |
| 6 | command line | any other word, or none: the help, "mor-dub: Dub. Write a text, add a picture, post, and see it published, verified. TEST IDENTITIES ONLY, until MOR is frozen …" | command `default` (the `switch`'s last case) | Prints the help. | nothing on MOR | none | none named | `src/cli.ts:main` | Program only. `default` is not a command word: it is the switch's fallback. |

### `For testing only`

*Table: `For testing only`, the banner above the web client's page (`WEB_BANNER`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 7 | For testing only | "For testing only. Test identities only, until MOR is frozen." with "?" | `<details id="for-testing-only">` (its `summary`) | Opens or folds the two risks in plain words: whoever serves the page's code could copy keys made here; the browser's storage can be lost or read; "An identity that is to hold anything of value is made with a downloaded app, or with a chain key kept offline: never here." | nothing on MOR | none | none named | `src/page/view.ts:WEB_BANNER` | Web client only. The `<details>` opens by itself, no handler. |
| 8 | For testing only | "What is MOR?" | kit export `whatIsMor` (`<a data-k-mor>`) | Opens the project's site front page in a new tab. | nothing on MOR | `clients/kit/src/html.ts`, `whatIsMor` | none named | `clients/kit/src/html.ts:whatIsMor` | Web client only here; the same link stands in every test-only note (rows in `Identity` and `This app`). Its address is the kit's `MOR_HOME`, not written here. |

### `Pair this browser`

*Table: `Pair this browser`, the program's page before this browser is paired (`src/page/app.ts`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 9 | Pair this browser | the link the app opens, ending in `#pair=` and a code (nothing to tap) | `#pair=` (`location.hash`) | Pairs this browser with the program by the one-time code in the link, then removes it from the address bar. The program keeps this browser's key in its list of paired browsers. | nothing on MOR | `src/server.ts` op `pair` (`access.pair`) | none named | `src/page/app.ts:start` → `src/server.ts` (case `pair`) | Program only. "The app's link carries a one-time code in the fragment, which never leaves this browser." |
| 10 | Pair this browser | the code box, placeholder "XXXXX-XXXXX-XXXXX-XXXXX" | `id="pair-code"` | Takes a code the program gave. | nothing on MOR | none | none named | `src/page/view.ts:pairing` | Program only. |
| 11 | Pair this browser | "Pair" | form `pair` | Pairs this browser with the program by the code typed; an error is said under the form. | nothing on MOR | `src/server.ts` op `pair` | none named | `src/page/app.ts` (submit listener) → `src/server.ts` (case `pair`) | Program only. `src/page/ui.ts`'s own submit handler returns at once for `pair`: `app.ts` handles it. Before this screen, the page may stand alone with a refusal and no control: no secure context (`<address>` or https), no Ed25519 key in this browser, or the program away (`v.alone`). |

### `Identity`

*Table: `Identity`, the first screen, before any identity is here (`firstScreen`): its two forms and the box for Kišib; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 12 | Identity | "Make a new identity" › "Dub shows you 24 words, once: the chain key’s words, to write on paper." with "?" | kit export `say` | Opens or folds why: "Dub keeps nothing of the chain key …"; the chain key is the only way to change the keys, in Kišib. | nothing on MOR | `clients/kit/src/html.ts`, `say` | none named | `src/page/view.ts:makeForm` | Both. The same form opens from the identity panel's + Add (`Make one`). |
| 13 | Identity | "Its home, where anyone can check it (one address per line)" | `name="homes"` (in form `begin`) | Takes the home addresses, one per line; required. Read when "Make it" is pressed. | nothing on MOR | none | none named | `src/page/view.ts:makeForm` | Both. The web client fills it from `dub.json`'s suggestions where there are some (`src/web/app.ts`). |
| 14 | Identity | "Relays for its posts and its inbox (one per line; empty: its home)" | `name="relays"` (in form `begin`) | Takes the relays; empty means its homes. | nothing on MOR | none | none named | `src/page/view.ts:makeForm` | Both; suggested on the web, as above. |
| 15 | Identity | "A display name, if you like (anyone can take the same name)", placeholder "No name: its fingerprint alone" | `name="name"` (in form `begin`) | Takes a display name, at most 48 characters; checked before anything is made. The name is published with the identity (row "Go on"). | nothing on MOR | `cmips/cmip-naming-draft-1.md` (`src/names.ts`, `readName`) | none named | `src/page/view.ts:makeForm` → `src/dub.ts:begin` | Both. |
| 16 | Identity | "Another way to reach an address (rarely needed)" › "One per line, as address=where (for example an onion home at its local port)" | `name="via"` (a `<details>` fold, kit `details.k-fold`) | Takes routes to reach an address another way. | nothing on MOR | `clients/genesis/src/transport.ts` (`Via`) | none named | `src/page/view.ts:via` | Program only (`web ? '' : via`). |
| 17 | Identity | "Make it" | form `begin` | Asks each home who runs it, makes the identity and its chain key, keeps the new identity pending in memory only (the chain key's seed with it, to check the words typed back), and shows the chain key's 24 words. | reads: each home's info (its declared operator), from the addresses typed; makes nothing on MOR: "Nothing is published until three of the words are typed back" | `clients/genesis/src/identity.ts`, `TestIdentity.create` (wasm `makeGenesis`); `src/chainwords.ts`, `newChainKey` (`modules/module-chain-key-seed-words-draft-1.md`) | none named (the genesis is made, not sent) | `src/page/ui.ts:mount` (submit, `begin`) → `src/dub.ts:begin` | Both. Refused without a home, or where a home "declares no operator". The words go to the page and nowhere else: "a reload will not show them again". |
| 18 | Identity | "Bring an identity you have" › "Its ID and its signing key’s words; Dub checks they give its current key." with "?" | kit export `say` | Opens or folds: "Never type the chain key’s words here …"; on the web also where the keys are kept (`KEPT_SAY`). | nothing on MOR | `clients/kit/src/html.ts`, `say` | none named | `src/page/view.ts:bringForm` | Both; `KEPT_SAY` on the web only. The same form opens from + Add (`Bring one`). |
| 19 | Identity | "Its ID" | `name="id"` (in form `bring`) | Takes the identity's ID. | nothing on MOR | none | none named | `src/page/view.ts:bringForm` | Both. |
| 20 | Identity | "Its signing key: its 24 words in order, or its string (morsk1…), as you wrote it down" | `name="words"` (in form `bring`) | Takes the signing key as words or as its string. | nothing on MOR | `modules/module-identity-carry-words-draft-2.md`, `modules/module-signing-key-string-draft-1.md` (`modules/carry/src/string.ts`, `fromCarried`) | none named | `src/page/view.ts:bringForm` | Both. |
| 21 | Identity | "An address where it is found (one of its homes)" | `name="address"` (in form `bring`) | Takes one home's address; required. | nothing on MOR | none | none named | `src/page/view.ts:bringForm` | Both. |
| 22 | Identity | "Relays for its posts (only if it names none; one per line)" | `name="relays"` (in form `bring`) | Takes relays, used only where its routes name none. | nothing on MOR | none | none named | `src/page/view.ts:bringForm` | Both. |
| 23 | Identity | "Another way to reach an address (rarely needed)" | `name="via"` (in form `bring`) | As in "Make a new identity". | nothing on MOR | `clients/genesis/src/transport.ts` (`Via`) | none named | `src/page/view.ts:via` | Program only. |
| 24 | Identity | "Bring it" | form `bring` | Reads the identity's chain from its homes and keeps it only if the words give its current signing key; with its encryption key where the words carry the one that counts. An identity already held takes the new words instead. Then "The identity is here." with its ID. | reads: the identity chain (Identity acts: genesis, rotations, routes) and its encryption key act, from its homes; makes nothing on MOR ("This app starts its own line") | `modules/module-identity-carry-words-draft-2.md`, section 4 (`src/carryin.ts`, `carriedKey`, `lookCurrent`, `servedChain`); `clients/genesis/src/lookup.ts`, `lookUp` | Identity draft 16, rule 35 (named in `src/dub.ts`, `LINE_SAY`: a change of keys must keep this app's line) | `src/page/ui.ts:mount` (submit, `bring`) → `src/dub.ts:bring` (or `renewHeld`) | Both. `renewHeld` may publish the encryption key (Envelopes type 4) where none is published; not followed further. |
| 25 | Identity | box "Use one from Kišib": "Through Kišib’s runner, on this Mac: Kišib keeps the signing key …", button "Use one from Kišib" | `data-k-add="kishib"` | Opens the popup `Use one from Kišib`. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `[data-k-add]`) → `runnerPopup` | Program only (`#from-kishib` is not drawn on the web). |
| 26 | Identity | "Test identities only, until MOR is frozen." with "?" and "What is MOR?" | kit export `say` (with `whatIsMor`) | Opens or folds: "Every key is held in software … a prototype, never for a real identity."; the link opens the project's site front page. | nothing on MOR | `clients/kit/src/html.ts`, `say`, `whatIsMor` | none named | `src/page/view.ts:firstScreen` | Both. |

### `The chain key’s words`

*Table: `The chain key’s words`, shown once after "Make it" (`words`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 27 | The chain key’s words | "I have written them down" | data-action `written` | Hides the words and asks three of them back. | nothing on MOR | `modules/module-chain-key-seed-words-draft-1.md` (`modules/carry/src/carry.ts`, `threePositions`) | none named | `src/page/ui.ts:mount` (click, `written`) → `src/page/view.ts:typeBack` | Both. "Once you go on, the words are hidden, and three of them are asked back." (H3) |
| 28 | The chain key’s words | "Start again" | data-action `abandon` | Asks in the browser's own dialog "Forget this new identity? Nothing of it was published. A new one will show new words.", then forgets the pending identity. It is dropped from this app's store. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `abandon`) → `src/dub.ts:abandon` | Both. A browser `confirm()`, not the kit's own ask. |

### `Three of the chain key’s words`

*Table: `Three of the chain key’s words` (`typeBack`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 29 | Three of the chain key’s words | "Word N" (three boxes, N the positions asked) | `name="w…"` (in form `confirm`) | Takes three of the words, from what was written down. | nothing on MOR | `modules/carry/src/carry.ts`, `typedBack` | none named | `src/page/view.ts:typeBack` | Both. |
| 30 | Three of the chain key’s words | "Go on" | form `confirm` | Checks the three words; then sends the genesis to the homes, publishes the routes and the encryption key, puts the chain acts at the relays, publishes the display name if one was given, and opens Dub: "The identity is born." with its ID. | makes: Identity genesis (type 0), sent to its homes; Identity routes (type 3, kinds 0 and 1: outbox and inbox), public; Envelopes encryption key (type 4), public; the chain's acts put at each relay; Identity name act (type 4, under the naming cMIP) where a name was given | `clients/genesis/src/identity.ts`, `publishGenesis`, `publishRoutes`, `publishEncryptionKey` (wasm `makeGenesis`, `routesPayload`, `encryptionKeyPayload`, `makeEveryday`); `modules/module-identity-carry-words-draft-2.md`, 2a.2; `cmips/cmip-naming-draft-1.md` | `MIR-identity-draft-16.md` and `MIR-envelopes-draft-12.md`: the types the acts' fields name; no rule named | `src/page/ui.ts:mount` (submit, `confirm`) → `src/dub.ts:confirm`, `publishName` | Both. Refused, nothing published, unless each word is right. "No home took the identity, so it was not kept" when no home signs a receipt. |
| 31 | Three of the chain key’s words | "Start again with a new identity" | data-action `abandon` | As "Start again" above. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `abandon`) → `src/dub.ts:abandon` | Both. Browser `confirm()`. |

### `status note`

*Table: `status note`, the note at the bottom of the page where Dub says what was done or refused (`say` in `src/page/ui.ts`; it has no name on screen); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 32 | status note | "×" | data-action `unsay` | Closes the note. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `unsay`) → `say` | Both. A note of something done fades by itself after nine seconds; a refusal stays until closed. Escape also clears it (kit `attachClosing`). The kit adds its own × (`[data-k-status-close]`) to a note that has none. |
| 33 | status note | "Copy ID" (after "The identity is born." or "The identity is here.") | `[data-k-copy-id]` (kit `ownId`) | Copies the identity's own ID; says "Copied" or "Select it and copy it". | nothing on MOR | `clients/kit/src/html.ts`, `ownId` | none named | `clients/kit/src/dom.ts:attachClosing` | Both. |
| 34 | status note | "Share your ID link" | `[data-k-share]` (kit `ownId`) | Hands the ID link to the system's sharing where there is one, else copies it: "Copied: paste it where you share it". | nothing on MOR | `clients/kit/src/html.ts`, `ownId` | none named | `clients/kit/src/dom.ts:attachClosing` | Both. The title given to the sharing is "My ID on MOR". |
| 35 | status note | "Show the panel again" (after Kišib's panel was closed: "… Kišib waits for your answer. It waits in Kišib too (Runner, Waiting), for ten minutes.") | data-action `runner-again` | Opens Kišib's panel again for the request still waiting. | nothing on MOR | `cmips/cmip-runner-draft-2.md` (named in `src/runner.ts`) | none named | `src/page/ui.ts:mount` (click, `runner-again`) → `showPanel` | Program only (the runner is not in the web client). |
| 36 | status note | "Do not sign" | data-action `runner-drop` | Withdraws the request Kišib was asked to sign; nothing is signed. Op `runner drop` to the program, which tells Kišib's runner. | nothing on MOR | `src/runner.ts` (the runner cMIP; draft 2 by its header, draft 3 by `src/money.ts` and the README) | none named | `src/page/ui.ts:mount` (click, `runner-drop`) → op `runner drop` → `src/runner.ts` | Program only. |

### `reminder line`

*Table: `reminder line`, the line the kit puts under the top bar (kit `rulesAsk` and `keyChanged`; no name on screen); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 37 | reminder line | "Dub runs N rules you have not approved: … Until then, what was done under them is unknown here." with "Rules I follow" | kit export `rulesAsk` (its button) | Opens the popup `Rules I follow`. | nothing on MOR | `clients/kit/src/dom.ts`, `rulesAsk` | none named | `clients/kit/src/dom.ts:rulesAsk` → `src/page/ui.ts:mount` › `openRules` | Both. Drawn while any rule Dub runs (`DUB_RULES`) is neither on the identity's list nor followed in Dub only. |
| 38 | reminder line | "X’s signing key was changed elsewhere: this app signs nothing more with the old one." with "Give the new words" | kit export `keyChanged` (its button) | Opens the dialog `a signing key changed elsewhere` again. | nothing on MOR | `clients/kit/src/dom.ts`, `keyChanged` | none named | `clients/kit/src/dom.ts:keyChanged` | Both. Left by the dialog when it is closed without new words (H82, H83). |

### `top bar`

*Table: `top bar`, above every part once an identity is here (`topBar`; no name on screen); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 39 | top bar | "☰ Contacts" | `data-k-open="contacts"` (kit `contactsButton`) | Opens the `Contacts` panel. | nothing on MOR | `clients/kit/src/html.ts`, `contactsButton` | none named | `src/page/ui.ts:mount` (click, `[data-k-open]`) → `openContacts` | Both. |
| 40 | top bar | "Public", with a count of what is new To you | `data-k-part="public"` (kit `switcher`) | Shows Public. | reads: as the lens chosen (rows in `Public`) | `clients/kit/src/html.ts`, `switcher` | none named | `src/page/ui.ts:mount` (click, `[data-k-part]`) → `draw` | Both. The count is `data-k-count="public"`. |
| 41 | top bar | "Private", with a count of unread messages | `data-k-part="private"` | Shows Private and reads the inbox. | reads: the inbox (rows in `Private`) | `clients/kit/src/html.ts`, `switcher` | none named | `src/page/ui.ts:mount` (click) → `readInbox` → op `inbox` → `src/dub.ts:inbox` | Both. |
| 42 | top bar | "Notes" | `data-k-part="notes"` | Shows Notes and reads them at the homes. | reads: the notes sealed to this identity, at its homes | `cmips/cmip-notes-draft-1.md` (`src/notes.ts`, `readNotes`) | Text type 0, private (the act's fields) | `src/page/ui.ts:mount` (click) → `readNotes` → op `notes` | Both. |
| 43 | top bar | "Purchases" | `data-k-part="purchases"` | Shows Purchases: first looks for payments and keys (op `money look`), then reads what was bought. | reads: key deliveries in the inbox and at the homes, the purchases kept here; makes, where a sale was told and the key not yet given: Envelopes key delivery (type 1), private, sealed to the buyer, left at its inbox | `src/money.ts`, `deliver`, `keysArrived`; `src/delivery.ts`, `deliverSold` | `MIR-envelopes-draft-12.md`, rule 21 (named in `src/delivery.ts`) | `src/page/ui.ts:mount` (click) → `readPayments` → op `money look` → `src/dub.ts:moneyLook`; `readBought` → op `purchases` | Both. Opening Purchases can sign key deliveries: nothing on screen says so before. The page does the same each time it is drawn afresh (`show` runs op `money look`: at the page's start, and after each `refresh`, such as a switch of identity), with no button pressed. |
| 44 | top bar | the identity in use: its name (or a word for none), its short ID, and the collective acted as beside it; title "Identities" | `data-k-open="identity"` (kit `meButton`) | Opens the `identity panel`. | nothing on MOR | `clients/kit/src/html.ts`, `meButton` | none named | `src/page/ui.ts:mount` (click, `[data-k-open]`) → `openIdentities` | Both. |

### `a signing key changed elsewhere`

*Table: `a signing key changed elsewhere`, the dialog the kit opens by itself when the key in use no longer counts (`keyChanged`, its form `renewForm`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 45 | a signing key changed elsewhere | (opens by itself) "X: a signing key changed elsewhere" | op `check` | Asks whether the signing key in use still counts, at every page start and after a refusal for a spent key. | reads: the identity chain at its homes | `clients/genesis/src/lookup.ts` | none named | `src/page/ui.ts:mount` › `check` → op `check` | Both. |
| 46 | a signing key changed elsewhere | "The new signing key: its 24 words, or its string (morsk1…)" | `name="words"` (in form `renew`) | Takes the new signing key's words or string. | nothing on MOR | `modules/module-identity-carry-words-draft-2.md`, `modules/module-signing-key-string-draft-1.md` | none named | `src/page/view.ts:renewForm` | Both. |
| 47 | a signing key changed elsewhere | "Use the new words" | form `renew` | Checks the new words at the homes, then signs with them in a new line; renews the encryption key from them where this app published the last one. "The new words are in use." | reads: the identity chain and its encryption key act at its homes; makes, where this app wrote the version that counts: Envelopes encryption key (type 4), public, at its homes | `modules/module-identity-carry-words-draft-2.md`, 4.6, 4.3, 2a.4 (`src/dub.ts:renewHeld`); `clients/genesis/src/identity.ts`, `freshLines`, `publishEncryptionKey` | Identity draft 16, rule 35 (`LINE_SAY`, said with the result) | `src/page/ui.ts:mount` (submit, `renew`) → `src/dub.ts:renew`, `renewHeld` | Both. |
| 48 | a signing key changed elsewhere | "×" | `[data-k-close]` (kit `openConfirm`) | Closes the dialog and leaves the `reminder line`. | nothing on MOR | `clients/kit/src/dom.ts`, `openConfirm` | none named | `clients/kit/src/dom.ts:keyChanged` | Both. Escape or a tap outside closes it too. |

### `Public`

*Table: `Public`, its three lenses (Following, To you, Relay), the feed and the typing box (`publicPart`). The cards in the feed are rows of `act card (kit)`; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 49 | Public | "Following" | `data-k-lens="following"` (kit `lenses`) | Shows this identity's own posts and those of the identities it follows, muted ones left out, ordered by the Dubsar clock. | reads: public Text acts (type 0) and the bakes they name, from the signers' relays; the Dubsar clock's stamps; the follow list sealed to this identity at its homes (refreshed at most once a minute); makes, where that list changed here (the first time, this app's own list carried over into it): People sealed list (type 1), private, sealed to this identity, at its homes | `clients/site/src/feed.ts`, `readFeed` (the website cMIP: `src/dub.ts` names draft 6 here and draft 8 elsewhere; `clients/site/src/specs.ts` hashes a draft 2 test value); `modules/module-clock-timestamp-draft-2.md` (`clients/barebone/src/clock.ts`, `dubsarClock`); `cmips/cmip-people-draft-2.md`, 2.2 | Text type 0 and Envelopes type 0 (the acts' fields) | `src/page/ui.ts:mount` (click, `[data-k-lens]`) → `draw`, `readFeed` → op `feed` → `src/dub.ts:feed` | Both. Reading the follow list can sign once: where this app's own list is carried over into the sealed list the first time (people cMIP draft 2, 3.7). Picks and nudges a post names are shown as labels (`cmips/cmip-nudge-draft-2.md`). Empty: "Nothing yet. Write something, or follow someone." |
| 50 | Public | "To you", with a count of what is new | `data-k-lens="toyou"` | Shows replies to this identity's posts and public messages to it; marks them seen. | reads: the posts left unsealed in this identity's inbox and the feed's posts answering it | `clients/barebone/src/post.ts` (`leaveInInbox` writes them) | Text type 0 (the act's fields) | `src/page/ui.ts:mount` (click, `[data-k-lens]`) → `toYou`, `seen` → op `seen` | Both. "Seen" is kept in this app only. |
| 51 | Public | "Relay" | `data-k-lens="relay"` | Shows every public act at this identity's relays, of the layers chosen, newest first: "Anyone’s acts, not only those you follow." | reads: up to 30 public acts at this identity's relays, of the layers chosen; muted signers hidden | `src/dub.ts:relay` (`relayAt().feed`, `clients/genesis/src/transport.ts`) | every layer (the acts' fields) | `src/page/ui.ts:mount` (click) → `readRelay` → op `relay` | Both. The foot says how many acts of other layers are behind the filter and how many from muted identities. |
| 52 | Public | Relay › "Showing" › "Text" | `data-k-layer="text"` (kit `pointRow`) | Shows or hides the Text layer's acts, and reads the relays again. | reads: as "Relay" | none | Text layer | `src/page/ui.ts:mount` (click, `[data-k-layer]`) → `readRelay` | Both. With every chip off, Text and Envelopes come back on. |
| 53 | Public | Relay › "Showing" › "Envelopes" | `data-k-layer="envelopes"` | Shows or hides the Envelopes layer's acts. | reads: as "Relay" | none | Envelopes layer | `src/page/ui.ts:mount` (click, `[data-k-layer]`) | Both. |
| 54 | Public | Relay › "Showing" › "Identity" | `data-k-layer="identity"` | Shows or hides the Identity layer's acts. | reads: as "Relay" | none | Identity layer | `src/page/ui.ts:mount` (click, `[data-k-layer]`) | Both. |
| 55 | Public | Relay › "Showing" › "Agreements" | `data-k-layer="agreements"` | Shows or hides the Agreements layer's acts. | reads: as "Relay" | none | Agreements layer | `src/page/ui.ts:mount` (click, `[data-k-layer]`) | Both. No warning on Agreements is shown with them: none is in Dub's code or the kit. |
| 56 | Public | Relay › "Showing" › "Money" | `data-k-layer="money"` | Shows or hides the Money layer's acts. | reads: as "Relay" | none | Money layer | `src/page/ui.ts:mount` (click, `[data-k-layer]`) | Both. |
| 57 | Public | Relay › "Showing" › "Development" | `data-k-layer="development"` | Shows or hides the Development layer's acts. | reads: as "Relay" | none | Development layer | `src/page/ui.ts:mount` (click, `[data-k-layer]`) | Both. |
| 58 | Public | Relay › "Showing" › "Other" | `data-k-layer="other"` | Shows or hides acts of no layer above. | reads: as "Relay" | none | none named | `src/page/ui.ts:mount` (click, `[data-k-layer]`) | Both. |
| 59 | Public | the feed's foot: the clock line ("Ordered by …" or "Ordered by each signer’s own sequence: no clock is named, so this is not a time.") and "Look again" | data-action `look` | Looks for payments and keys (op `money look`), then reads the feed afresh, the inbox, and the relays where Relay is open. | reads: as Following, To you and Relay; makes, where a sale was told: Envelopes key delivery (type 1), private, sealed to the buyer | `src/money.ts`, `deliver`, `keysArrived`; `clients/kit/src/html.ts`, `clockLine` | `MIR-envelopes-draft-12.md`, rule 21 (named in `src/delivery.ts`) | `src/page/ui.ts:mount` (click, `look`) → `readPayments`, `readFeed(true)`, `readInbox`, `readRelay` | Both. "Look again" can sign key deliveries, as opening Purchases can. |
| 60 | Public | "Write something public…" (as a collective: "Write something public, as X…") | `name="text"` (in form `post`, kit `typingBox`) | Takes the post's text. Sent with "Post". | nothing on MOR | `clients/kit/src/html.ts`, `typingBox` | none named | `src/page/view.ts:publicPart` | Both. |
| 61 | Public | "▣ Picture" (title "A picture (JPEG)") | `name="picture"` (a file input) | Picks a JPEG; any other file picked is forgotten; a chip "Picture: name ×" shows it. Sent with "Post". | nothing on MOR | `modules/module-jpeg-draft-1.md` (checked at "Post") | none named | `src/page/ui.ts:mount` (change listener) | Both. Refused when acting as a collective ("As a collective, Dub posts text and replies only"). |
| 62 | Public | "▶ Video" (title "A film (MP4)") | `name="video"` | Picks an MP4; chip "Film: name ×". Sent with "Post". | nothing on MOR | `modules/module-video-draft-1.md` | none named | `src/page/ui.ts:mount` (change listener) | Both. Refused as a collective. |
| 63 | Public | "♪ Audio" (title "A recording (M4A)") | `name="audio"` | Picks an M4A; chip "Recording: name ×". Sent with "Post". | nothing on MOR | `modules/module-audio-draft-1.md` | none named | `src/page/ui.ts:mount` (change listener) | Both. Refused as a collective. |
| 64 | Public | the chip's "×" ("Not this file") | data-action `unpick` | Forgets the file picked. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `unpick`) | Both. |
| 65 | Public | "@" (title "Mention someone") | data-action `at` | Writes "@" at the cursor and opens the `name suggestions` titled "Mention". | nothing on MOR | `clients/kit/src/dom.ts`, `attachNames` | none named | `src/page/ui.ts:mount` (click, `at`), `wireNames` | Both. A mention chosen is an address: the post names them and is left in their inboxes. |
| 66 | Public | "To…" | data-action `address` | Opens the To field. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `address`) | Both. Refused as a collective. |
| 67 | Public | "To: a contact’s name, or an ID" | `id="to"` | Takes a contact's name (with suggestions) or an ID. | nothing on MOR | `clients/kit/src/dom.ts`, `attachNames` | none named | `src/page/ui.ts:mount` › `wireNames` | Both. |
| 68 | Public | "Contacts", beside the To field | `data-k-pick-for="to"` (kit `contactsButtonFor`) | Opens `Contacts (beside a field)`. | nothing on MOR | `clients/kit/src/ids.ts`, `contactsButtonFor`, `attachContactsButtons` | none named | `clients/kit/src/ids.ts:attachContactsButtons` | Both. |
| 69 | Public | "Done" | data-action `unaddress` | Takes what was typed in the To field as an address and closes the field. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `unaddress`) → `drawTyping` | Both. A name typed and not chosen is taken as it is. |
| 70 | Public | chip "To X" with "×" ("Not to them") | data-action `unaddress-one` | Takes that address off. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `unaddress-one`) | Both. |
| 71 | Public | chip "Replying to X" with "×" ("Not a reply") | data-action `unreply` | Makes the post no longer a reply. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `unreply`) | Both. The chip comes from "Reply" in the act's menu. |
| 72 | Public | "Post" | form `post` | Posts the text, with the picture, film or recording picked; to the addresses and as a reply where set; reads it back. "Posted." | makes: a bake of the file (Envelopes type 0), public, its bytes at the relays; the post, Text type 0, public, its refs naming the bake and, for a reply, the post answered with its signer; put at this identity's relays with its chain acts; left unsealed in each addressed identity's inbox; as a collective: Text type 0 naming the collective and its latest decision as its one object, at the area's places | `clients/barebone/src/post.ts`, `post`, `leaveInInbox` (wasm `makeEveryday`); `modules/module-jpeg-draft-1.md`, `modules/module-video-draft-1.md`, `modules/module-audio-draft-1.md`; `clients/longform/src/text.ts`, `compose` (the text normalized); as a collective, `clients/grants/src/member.ts`, `signAsMember`, `publishAt` | `MIR-envelopes-draft-12.md`, rules 6 and 24 (named in `post.ts`: a bake is never withdrawn); Text rule 14 and Agreements rule 58 (named in `src/dub.ts:postAsCollective`) | `src/page/ui.ts:mount` (submit, `post`) → `src/dub.ts:post`, `postAsCollective` | Both. One file at a time. As a collective, text and replies only; where the area asks more signers, it counts once others sign it in Edubba. |
| 73 | Public | Enter in the typing box (Shift and Enter: a new line) | keydown listener (Enter) | Sends the form, unless suggestions are open. | makes: what "Post" makes (in Private, what "Send" makes) | none | none named | `src/page/ui.ts:mount` (keydown) | Both. |

### `name suggestions`

*Table: `name suggestions`, the kit's list under @, To, Cc and a new conversation's To (titled "Mention", "Contacts" or "Cc"); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 74 | name suggestions | a contact's initial and name (two of one name told apart by their short ID) | `[data-k-pick]` (kit `suggestions`) | Takes that contact: as an address in Public, a Cc in Private, the To of a new conversation. | nothing on MOR | `clients/kit/src/html.ts`, `suggestions`; `clients/kit/src/dom.ts`, `attachNames` | none named | `clients/kit/src/dom.ts:attachNames` → `src/page/ui.ts:mount` › `addTo`, `addCc` | Both. Names come from the contacts, never hashes (H57, H78). |
| 75 | name suggestions | the arrow keys, Enter or Tab | keydown in the field (kit `attachNames`) | Moves through the list; Enter or Tab takes the one chosen. | nothing on MOR | `clients/kit/src/dom.ts`, `attachNames` | none named | `clients/kit/src/dom.ts:attachNames` | Both. |

### `Contacts (beside a field)`

*Table: `Contacts (beside a field)`, the picker the "Contacts" button opens beside a field that takes an ID (kit `attachContactsButtons`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 76 | Contacts (beside a field) | "Find by nickname or name…" | `[data-k-pick-find]` | Filters the contacts by nickname, name or ID. | nothing on MOR | `clients/kit/src/ids.ts`, `attachContactsButtons` | none named | `clients/kit/src/ids.ts:attachContactsButtons` | Both. |
| 77 | Contacts (beside a field) | a contact: its names, "collective" where it is one, its short ID | `[data-k-picked]` | Fills the field with that contact's ID; To and Cc take it as a chip with its name. | nothing on MOR | `clients/kit/src/ids.ts`, `attachContactsButtons` | none named | `clients/kit/src/ids.ts:attachContactsButtons` → `src/page/ui.ts:mount` (the `picked` given to it) | Both. Empty: "No contacts yet: add one by its ID in Contacts, top left." A tap outside or Escape closes it. |

### `act card (kit)`

*Table: `act card (kit)`, every card Dub draws (Public, Private, a profile, Purchases, the popups that show an act), its two menus and what Dub draws inside it. The kit's `card`, `signerMenu`, `actMenu`, `attachCards`, `attachIds`; Dub's items in `src/page/ui.ts` (`attachCards` config) and its own handlers in `choose`; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 78 | act card (kit) | the signer: its names (nickname first, published name faint), "you" for one's own, "of X" for a collective appended, its short ID | `data-k-menu="signer"` | Opens the signer's menu, titled with its name and short ID. | nothing on MOR | `clients/kit/src/html.ts`, `card`, `signerMenu` | none named | `clients/kit/src/dom.ts:attachCards` | Both. |
| 79 | act card (kit) | signer's menu › "Copy ID" | menu key `copy-id` | Copies the signer's ID; says "copied" or "select it: copying refused". | nothing on MOR | `clients/kit/src/dom.ts`, `copied` | none named | `clients/kit/src/dom.ts:attachCards` | Both. Handled by the kit; Dub's `choose` never sees it. |
| 80 | act card (kit) | signer's menu › "Copy ID link" | menu key `copy-link` | Copies the signer's ID link. | nothing on MOR | `clients/kit/src/dom.ts`, `copied` | none named | `clients/kit/src/dom.ts:attachCards` | Both. |
| 81 | act card (kit) | signer's menu › "Open profile" | menu key `profile` | Opens the signer's `profile`. | reads: as `profile` | none | none named | `src/page/ui.ts:mount` › `choose` (`profile`) → `openProfile` | Both. |
| 82 | act card (kit) | signer's menu › "Follow: add to contacts" (another's act, not followed) | menu key `follow` | Opens the dialog `Follow: add to contacts`. Nothing is signed until it is answered. | nothing on MOR | `cmips/cmip-people-draft-2.md` | none named | `src/page/ui.ts:mount` › `choose` (`follow`) → `people` | Both. |
| 83 | act card (kit) | signer's menu › "Following: remove from contacts" (one followed) | menu key `unfollow` | Removes the signer from the contacts at once, nothing asked. | makes: People sealed list (people cMIP type 1), private, sealed to this identity, at its homes, where this identity has an encryption key here; and, where the follow list is published, the next People follow list (type 0), public, at its relays | `cmips/cmip-people-draft-2.md`, 3.6 (`src/people.ts`, `sealedListPayload`, `followListPayload`) | none named | `src/page/ui.ts:mount` › `choose` (`unfollow`) → `people` → op `unfollow` → `src/dub.ts:unfollow`, `syncFollows`, `publishList` | Both. Without an encryption key here, the list stays in this app only. |
| 84 | act card (kit) | signer's menu › "Dub’s own" › "Message" (another's act) | menu key `message` | Opens Private on a conversation with the signer. | nothing on MOR | none | none named | `src/page/ui.ts:mount` › `choose` (`message`) → `startConversation` | Both. |
| 85 | act card (kit) | signer's menu › "Dub’s own" › "Nickname…" (one followed) | menu key `nick` | Opens the dialog `Nickname…`. Nothing is signed until it is answered. | nothing on MOR | `cmips/cmip-people-draft-2.md` | none named | `src/page/ui.ts:mount` › `choose` (`nick`) → `nickname` | Both. README's signer menu does not name "Nickname…"; the code draws it for a signer followed. |
| 86 | act card (kit) | signer's menu › "Mute" | menu key `mute` | Opens the dialog `Mute`. | nothing on MOR | `cmips/cmip-people-draft-2.md` | none named | `src/page/ui.ts:mount` › `choose` (`mute`) → `people` | Both. |
| 87 | act card (kit) | signer's menu › "Unmute" (one muted) | menu key `unmute` | Shows the signer again, at once. Kept in this app's store. | nothing on MOR | `cmips/cmip-people-draft-2.md` | none named | `src/page/ui.ts:mount` › `choose` (`unmute`) → `people` → op `unmute` → `src/dub.ts:unmute` | Both. Muting is never published (`src/dub.ts:mute`). The README's signer menu names "Mute" only; the code draws "Unmute" in its place for one muted. |
| 88 | act card (kit) | the act's short ID, at the card's foot (with "✓" where verified, an alarm line where it is void or contested) | `data-k-menu="act"` | Opens the act's menu, titled with its short ID. | nothing on MOR | `clients/kit/src/html.ts`, `card`, `actMenu` | none named | `clients/kit/src/dom.ts:attachCards` | Both. |
| 89 | act card (kit) | act's menu › "Copy act ID" | menu key `copy-act` | Copies the act's ID. | nothing on MOR | `clients/kit/src/dom.ts`, `copied` | none named | `clients/kit/src/dom.ts:attachCards` | Both. |
| 90 | act card (kit) | act's menu › "Open what it answers" or "Open what it corrects" (greyed, hint "nothing", where it names neither) | menu key `open` | Opens the popup `Open what it answers` and reads the act there. | reads: the act it answers or corrects, from where its signer lives (op `open`), judged as a card; nothing signed | `clients/genesis/src/lookup.ts`, `followRef` | none named | `src/page/ui.ts:mount` › `choose` (`open`) | Both. Disabled when the act answers and corrects nothing. |
| 91 | act card (kit) | act's menu › "Why it’s valid" | menu key `why` | Opens the popup `Why it’s valid`: what the act is, who signed it and with what key their chain counts, its standing as the core library judges it, what it names. | reads: the act, from its signer's places, and its signer's identity chain from its homes (op `why`) | wasm `describeAct`, the `Verifier` (via `clients/genesis/src/core.ts`); `clients/reader/src/read.ts`, `standingWords` | none named (the standing is the core library's) | `src/page/ui.ts:mount` › `choose` (`why`) | Both. |
| 92 | act card (kit) | act's menu › "Dub’s own" › "Reply" | menu key `reply` | On a post: goes to Public, its typing box marked "Replying to X". On a message: opens that conversation in Private. Nothing is signed until "Post" or "Send". | nothing on MOR | none | none named | `src/page/ui.ts:mount` › `choose` (`reply`) | Both. |
| 93 | act card (kit) | act's menu › "Dub’s own" › "Repost" (another's sealed post, sold by its signer) | menu key `repost` | Reposts the sealed post at once, holding what it names at this identity's relays. | makes: Text type 0, public, "Reposted: a sealed post.", its refs naming the publication and its offer; what it names put at this identity's relays | `clients/barebone/src/sealed.ts`, `repost` (via `src/money.ts:repost`) | `MIR-envelopes-draft-12.md`, rules 20 and 21 (named in `sealed.ts`) | `src/page/ui.ts:mount` › `choose` (`repost`) → op `repost` → `src/dub.ts:repost` | Both. Nothing asked before it signs. A buyer following the repost pays its referral (Money claim field 6, named in Damgar's `payUnderLane`). |
| 94 | act card (kit) | act's menu › "Dub’s own" › "Rely on it" | menu key `rely` | Opens the popup `Rely on it`, the act read back first. | reads: the act and its signer (op `rely read`); nothing signed | `clients/genesis/src/witness.ts` (`WITNESS_EXPLANATION`) | Identity, the witness act (named in `src/dub.ts:relyRead`) | `src/page/ui.ts:mount` › `choose` (`rely`) | Both. Listed under "Dub’s own", though every app that signs offers it (`actMenu`). |
| 95 | act card (kit) | act's menu › "Dub’s own" › "Anchor it" | menu key `anchor` | Opens the popup `Anchor it`. Nothing is signed until its forms. | nothing on MOR | none | none named | `src/page/ui.ts:mount` › `choose` (`anchor`) | Both. |
| 96 | act card (kit) | act's menu › "Dub’s own" › "Correct it" (one's own act) | menu key `correct` | Opens the popup `Correct it`. Nothing is signed until its form. | nothing on MOR | none | none named | `src/page/ui.ts:mount` › `choose` (`correct`) | Both. Offered on one's own sent messages too (`a.own`); see Open. |
| 97 | act card (kit) | act's menu › "Dub’s own" › "Tip" (another's post or message) | menu key `tip` | Opens `Tip / Buy / Pay`, titled "Tip X", and reads the ways open. | reads: the lanes asked and granted, what the lane has paid, and the publication where the post was found, who a tip goes to (op `pay ways`) | `src/money.ts`, `lanes`, `dealOf` | none named | `src/page/ui.ts:mount` › `choose` (`tip`) → `payOpen` | Both. |
| 98 | act card (kit) | act's menu › "Dub’s own" › "Buy" (another's sealed post for sale) | menu key `buy` | Opens `Tip / Buy / Pay`, titled "Buy X’s sealed picture" (film, recording, file), and reads the ways open. | reads: the lanes, and what the price tag pays (op `pay ways`, `purchaseOf`) | `src/money.ts`, `lanes`, `purchaseOf` | Money rule 18, Agreements rule 14 (named in `src/money.ts`) | `src/page/ui.ts:mount` › `choose` (`buy`) → `payOpen` | Both. A repost bought names the reposter as referral. |
| 99 | act card (kit) | act's menu › "Dub’s own" › "Buy" (another's vow for sale) | menu key `buy-vow` | Opens `Tip / Buy / Pay`, titled "Buy X’s vow", and reads the ways open. | reads: the lanes (op `pay ways`) | `src/money.ts`, `lanes` | none named | `src/page/ui.ts:mount` › `choose` (`buy-vow`) → `payOpen` | Both. Two items read "Buy"; the key tells them apart. |
| 100 | act card (kit) | act's menu › "Dub’s own" › "Buy from the owners’ publication" (a work uploaded by someone none of its owners) | menu key `buy-owners` | Opens `Tip / Buy / Pay` on the owners' own publication instead. | reads: the lanes, and what the owners' price tag pays (op `pay ways`) | `src/money.ts`, `purchaseOf` | Agreements draft 24, rule 14 (named in `src/page/ui.ts`) | `src/page/ui.ts:mount` › `choose` → `payOpen('buy-owners')` | Both. |
| 101 | act card (kit) | act's menu › "Dub’s own" › "Withdraw the price tag" (one's own sealed work on a bare bake) | menu key `end:tag:<bake>` | Opens the browser's dialog `Withdraw the price tag`. Nothing is signed until it is answered. | nothing on MOR | none | none named | `src/page/ui.ts:mount` › `choose` (`end:`) | Both. |
| 102 | act card (kit) | act's menu › "Dub’s own" › "Withdraw the publication" (one's own sealed work under a publication) | menu key `end:publication:<bake>` | Opens the browser's dialog `Withdraw the publication`. Nothing is signed until it is answered. | nothing on MOR | none | none named | `src/page/ui.ts:mount` › `choose` (`end:`) | Both. |
| 103 | act card (kit) | act's menu › "Dub’s own" › "Why the picture can’t be withdrawn" (one's own picture) | menu key `kept:picture` | Opens the popup `Why the picture can’t be withdrawn`. | nothing on MOR | none | `MIR-envelopes-draft-12.md`, rule 24 (named in `src/page/view.ts:keptSay`) | `src/page/ui.ts:mount` › `choose` (`kept:`) | Both. |
| 104 | act card (kit) | act's menu › "Dub’s own" › "Why the film can’t be withdrawn" | menu key `kept:film` | The same, for a film. | nothing on MOR | none | Envelopes rule 24 (as above) | `src/page/ui.ts:mount` › `choose` (`kept:`) | Both. |
| 105 | act card (kit) | act's menu › "Dub’s own" › "Why the recording can’t be withdrawn" | menu key `kept:recording` | The same, for a recording. | nothing on MOR | none | Envelopes rule 24 (as above) | `src/page/ui.ts:mount` › `choose` (`kept:`) | Both. |
| 106 | act card (kit) | act's menu › "Dub’s own" › "Confirm: it was kept" (a vow this identity bought and paid, not yet confirmed or contested) | menu key `confirm:<vow>` | Opens the browser's dialog `Confirm: it was kept`. Nothing is signed until it is answered. | nothing on MOR | none | none named | `src/page/ui.ts:mount` › `choose` (`confirm:`) | Both. |
| 107 | act card (kit) | act's menu › "Dub’s own" › "Contest it…" (that vow) | menu key `contest:<vow>` | Opens the popup `Contest it…` for the vow. Nothing is signed until its form. | nothing on MOR | none | none named | `src/page/ui.ts:mount` › `choose` (`contest:`) | Both. |
| 108 | act card (kit) | act's menu › "Dub’s own" › "Contest it…" (a file bought and paid, in Purchases) | menu key `contest-file:<publication>` | Opens the popup `Contest it…` for the purchase. Nothing is signed until its form. | nothing on MOR | none | none named | `src/page/ui.ts:mount` › `choose` (`contest-file:`) | Both. F386. |
| 109 | act card (kit) | a tap outside the open menu, or Escape | kit export `attachClosing` | Closes the menu. | nothing on MOR | `clients/kit/src/dom.ts`, `attachClosing` | none named | `clients/kit/src/dom.ts:attachClosing` | Both. A menu has no ×. |
| 110 | act card (kit) | "Corrected" (a post corrected by its own signer, shown as its latest version) | `[data-k-corrected]` | Unfolds the earlier versions above, as signed, and folds them again. What the feed already read. | nothing on MOR | `cmips/cmip-corrections-draft-2.md` (`clients/kit/src/html.ts`, `inPlace`) | none named | `clients/kit/src/dom.ts:attachCards` | Both. |
| 111 | act card (kit) | a label "↳ answers X · …" with the act answered's short ID | `[data-k-expand]` (kit `idButton` with `expand`) | Fetches the act answered, checks it, and draws it above the reply ("What it answers · Verified: it counts, as its signer’s chain says."); tapped again, folds it. | reads: the act answered, from its signer's relays and homes | none | none named | `clients/kit/src/ids.ts:attachIds` → `src/page/ui.ts:mount` › `expandAnswered` → op `open` → `src/dub.ts:open` | Both. H95. |
| 112 | act card (kit) | an ID drawn for people in a label (a name or a short ID) | `.k-idbtn` (kit `idButton`) | A first tap shows the ID whole; a second copies it ("Copied" or "Select it: copying refused"). | nothing on MOR | `clients/kit/src/ids.ts`, `idButton` | none named | `clients/kit/src/ids.ts:attachIds` | Both. H121. |
| 113 | act card (kit) | "Open profile", beside a person's ID shown whole | `[data-k-open-profile]` | Opens that identity's `profile`. | reads: as `profile` | none | none named | `clients/kit/src/ids.ts:attachIds` → `src/page/ui.ts:mount` › `openProfile` | Both. |
| 114 | act card (kit) | "Ask again", beside a name not reached | `[data-k-name-retry]` | Asks the names again, fresh. | reads: Identity name acts (naming cMIP) of that identity, at its homes and relays | `cmips/cmip-naming-draft-1.md` (`src/names.ts`, `namesOf`) | none named | `clients/kit/src/ids.ts:attachIds` → op `names` → `src/dub.ts:names_` | Both. Not drawn on the signer button itself (`retry: false`). |
| 115 | act card (kit) | "▶ Play the film", "…, checked before it plays" | data-action `play` | Fetches the film's bytes, checks them against their publication, and plays them. | reads: the film's bake (Envelopes type 0) and its bytes, from the signer's places | `modules/module-video-draft-1.md`, rule 13 (`clients/barebone/src/post.ts`, `filmBytes`) | Envelopes type 0 (the act's fields) | `src/page/ui.ts:mount` (click, `play`) → op `film` → `src/dub.ts:film` | Both. |
| 116 | act card (kit) | "▶ Play the recording" | data-action `play-recording` | Says first if the browser cannot play AAC sound in M4A (nothing fetched); else fetches, checks and plays the recording. | reads: the recording's bake and bytes | `modules/module-audio-draft-1.md`, rules 2 to 9, 12, 13 (`clients/barebone/src/post.ts`, `soundBytes`) | Envelopes type 0 (the act's fields) | `src/page/ui.ts:mount` (click, `play-recording`) → op `recording` | Both. |
| 117 | act card (kit) | "▶ Play the film" or "▶ Play the recording" on a sealed one bought, "checked before it plays" | data-action `play-sealed` | Opens the bytes with the key delivered, checks them by their Module, and plays them. | reads: the locked bake and the key delivery sealed to this identity | `src/money.ts`, `sealedBytes` (`openSealedBytes`, `checkPlayable`); wasm `openWithKey` | Envelopes types 0 and 1 (the acts' fields) | `src/page/ui.ts:mount` (click, `play-sealed`) → op `sealed play` → `src/dub.ts:sealedPlay` | Both. In Public (an opened sealed post) and in Purchases. |
| 118 | act card (kit) | a long-form document's title, "A long-form document: open it in the reader" | `a.k-doc` (a link, `target="_blank"`) | Opens the act in the reader, in a new tab, with this identity's https relays. The reader reads it there, not Dub. | nothing on MOR | `cmips/cmip-long-form-draft-1.md` (`clients/barebone/src/corrections.ts`, `isLongForm`; `clients/reader/src/link.ts`, `makeLink`) | Text type 0 (the act's fields; the format names the long-form cMIP) | `src/page/view.ts:itemAct`; `src/dub.ts:item` | Both. The reader's address is `READER` in `src/dub.ts`, not written here. Dub writes no long-form document: it shows them. |

### The act card's dialogs

Each popup below is the kit's `Popup`: its "×" is `data-k-popup="close"`; opened from a card shown inside another popup, it gains "← Back" (`data-k-popup="back"`), which returns to the one before. Escape or a tap outside closes it too, asking `Close it?` first where something was typed. The kit's small dialogs (`ask`, `askNick`, `openConfirm`) close with their own "×" (`[data-k-close]`). Each close is a row of its screen.

*Table: `Follow: add to contacts`, the kit's `askNick` titled "Add X to your contacts"; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 119 | Follow: add to contacts | "A nickname (optional): only you see it, sealed to you" | `name="nick"` (kit `askNick`) | Takes a nickname, at most 48 characters. | nothing on MOR | `clients/kit/src/dom.ts`, `askNick` | none named | `clients/kit/src/dom.ts:askNick` | Both. |
| 120 | Follow: add to contacts | "Add to contacts" | `[data-k-nick-form]` (its submit) | Follows the identity, with the nickname; "Added to contacts." | makes: People sealed list (type 1), private, sealed to this identity, at its homes, the nickname in it, where this identity has an encryption key here; where the list is published, the next People follow list (type 0), public, at its relays, IDs only | `cmips/cmip-people-draft-2.md`, 3.6 (`src/people.ts`); `src/dub.ts:syncFollows`, `publishList` | none named | `src/page/ui.ts:mount` › `people('follow')` → op `follow` → `src/dub.ts:follow` | Both. `follow`'s comment says a name "stays in this app"; the code seals it with the list. |
| 121 | Follow: add to contacts | "Add without a nickname" | `[data-k-nick-skip]` | Follows the identity with no nickname. | makes: as "Add to contacts", without a nickname | `cmips/cmip-people-draft-2.md` | none named | as above | Both. |
| 122 | Follow: add to contacts | "×" | `[data-k-close]` (kit `openConfirm`) | Closes; nothing is followed. | nothing on MOR | `clients/kit/src/dom.ts`, `openConfirm` | none named | `clients/kit/src/dom.ts:askNick` | Both. |

*Table: `Nickname…`, the kit's `askNick` titled "Nickname for X"; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 123 | Nickname… | "A nickname (optional): only you see it, sealed to you", filled with the current one | `name="nick"` | Takes the nickname; empty takes it away. | nothing on MOR | `clients/kit/src/dom.ts`, `askNick` | none named | `clients/kit/src/dom.ts:askNick` | Both. The same dialog opens from Contacts' "Nickname…". |
| 124 | Nickname… | "Save" | `[data-k-nick-form]` (its submit) | Saves the nickname: "Nickname saved." (or "Nickname taken away.") "Sealed to you with your contacts: every app holding this identity shows it." | makes: People sealed list (type 1), private, sealed to this identity, at its homes (where an encryption key is here); the published list, where published, carries IDs only | `cmips/cmip-people-draft-2.md` | none named | `src/page/ui.ts:mount` › `nickname` → op `call` (op `follow` for one not followed) → `src/dub.ts:callIt` | Both. `callIt`'s comment says "in this app only, never published"; the code changes the sealed list through `people` → `syncFollows`. |
| 125 | Nickname… | "Keep it as it is" | `[data-k-nick-skip]` | Closes with nothing changed. | nothing on MOR | `clients/kit/src/dom.ts`, `askNick` | none named | `src/page/ui.ts:mount` › `nickname` | Both. |
| 126 | Nickname… | "×" | `[data-k-close]` | Closes with nothing changed. | nothing on MOR | `clients/kit/src/dom.ts`, `openConfirm` | none named | `clients/kit/src/dom.ts:askNick` | Both. |

*Table: `Mute`, the kit's `ask` titled "Mute this identity?"; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 127 | Mute | "Mute it" (under "Nothing of it is shown here any more. Nobody is told; it is never published.") | `[data-k-ask-yes]` (kit `ask`) | Mutes the identity: nothing of it is shown in Dub. Kept in this app's store. | nothing on MOR | `cmips/cmip-people-draft-2.md`, 2.2 | none named | `src/page/ui.ts:mount` › `people('mute')` → op `mute` → `src/dub.ts:mute` | Both. "Muting stays in this app, always." |
| 128 | Mute | "Not now" | `[data-k-ask-no]` | Closes; nothing is muted. | nothing on MOR | `clients/kit/src/dom.ts`, `ask` | none named | `clients/kit/src/dom.ts:ask` | Both. |
| 129 | Mute | "×" | `[data-k-close]` | Closes; nothing is muted. | nothing on MOR | `clients/kit/src/dom.ts`, `openConfirm` | none named | `clients/kit/src/dom.ts:ask` | Both. |

*Table: `Open what it answers`, the popup titled "What X’s post answers", "What your message answers" or "What X’s correction corrects"; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 130 | Open what it answers | the act answered (or corrected), then the card itself, selected: "The same card, the same two menus. Back returns; closing returns to where you were." | kit export `card` (both cards) | Shows both cards; each has the two menus (rows of `act card (kit)`). | reads: as the menu item ("Open what it answers") | none | none named | `src/page/ui.ts:mount` › `choose` (`open`) | Both. Not found: the error is said in the popup. |
| 131 | Open what it answers | "← Back" (a popup opened from a card in here) | `data-k-popup="back"` | Returns to the popup before. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.back` | Both. Every popup opened from a card inside a popup has it. |
| 132 | Open what it answers | "×" | `data-k-popup="close"` | Closes, back where the person was. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

*Table: `Why it’s valid`, the popup of that name; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 133 | Why it’s valid | "×" (after the title and lines read: who signed it, how its chain was read, its standing, what it names) | `data-k-popup="close"` | Closes. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. Not found: "Silence proves nothing: another relay may hold it." |

*Table: `Rely on it`, the popup of that name (`relyForm`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 134 | Rely on it | "Type RELY to sign the witness act" | `name="typed"` (in form `rely`) | Takes the word RELY. | nothing on MOR | none | none named | `src/page/view.ts:relyForm` | Both. Where it cannot be relied on (its own act, a collective acted as, …), an alarm box "It cannot be relied on from here:" stands instead of the form. |
| 135 | Rely on it | "Sign the witness act" | form `rely` | Signs a witness act naming the act, once RELY is typed and the key checked: "You rely on …: witness act …, public at this identity’s homes and relays. It keeps that act visible as disputed should its author ever disown it." | makes: Identity witness act (type 15), public, naming the act, at this identity's homes and relays | `clients/genesis/src/identity.ts`, `witness` (wasm `makeEveryday`); `clients/genesis/src/witness.ts`, `WITNESS_EXPLANATION` | `MIR-identity-draft-16.md`: the witness act (type 15 in `IDENTITY_TYPES`); no rule number named | `src/page/ui.ts:mount` (submit, `rely`) → `src/dub.ts:rely` | Both. Refused as a collective, on its own act, or without RELY. |
| 136 | Rely on it | "×" | `data-k-popup="close"` | Closes; nothing signed. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

*Table: `Anchor it`, the popup of that name (`anchorForm`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 137 | Anchor it | "An anchor puts this act’s fingerprint on the Bitcoin chain, through a pooled anchoring service, paid in Damgar." with "?" | kit export `say` | Opens or folds: "Anyone may anchor any act … Round 1 runs on regtest: its coins are worth nothing." | nothing on MOR | `clients/kit/src/html.ts`, `say` | none named | `src/page/view.ts:anchorForm` | Both. |
| 138 | Anchor it | "The anchoring service’s ID" | `name="service"` (in form `anchor-offers`) | Takes the service's ID. | nothing on MOR | none | none named | `src/page/view.ts:anchorForm` | Both. |
| 139 | Anchor it | "Read its offer" | form `anchor-offers` | Reads the service's standing offers and shows each tier ("within N blocks, price"). | reads: the anchoring service's public offer acts, from its places | `cmips/cmip-anchoring-draft-5.md` as `src/dub.ts` names it (`clients/ummia/src/anchor.ts`, `offers`, whose comments say draft 7) | none named | `src/page/ui.ts:mount` (submit, `anchor-offers`) → op `anchor offers` → `src/dub.ts:anchorOffers` | Both. None found: "No standing offer of that service was found." |
| 140 | Anchor it | a tier (radio) | `name="tier"` (in form `anchor`) | Chooses the offer and tier. | nothing on MOR | none | none named | `src/page/view.ts:anchorForm` | Both. |
| 141 | Anchor it | "Prepare the payment for Damgar" | form `anchor` | Prepares the anchor's payment, sealed to this identity for Damgar, and keeps the blind here: "The payment is prepared, not signed … it waits in Damgar, in Waiting." | makes: a money messages draft (type 1, "an anchor draft"), private, sealed to this identity, left at its homes; the anchoring leaf made from the act and a fresh blind | `cmips/cmip-money-messages-draft-4.md` (`clients/damgar/src/messages.ts`, `sendDraft`); `cmips/cmip-anchoring-draft-5.md` (wasm `anchoringLeaf`; `clients/ummia/src/anchor.ts`, `tagFor`) | none named | `src/page/ui.ts:mount` (submit, `anchor`) → op `anchor` → `src/dub.ts:anchor` | Both. "Dub signs no money act." The blind is kept in this app's store. |
| 142 | Anchor it | "×" | `data-k-popup="close"` | Closes; nothing prepared. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

*Table: `Correct it`, the popup of that name (`correctForm`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 143 | Correct it | "A correction is a new post naming the old one, labelled “Correction”." with "?" | kit export `say` | Opens or folds: the old post stays as signed; apps without the corrections cMIP show an ordinary post naming it. | nothing on MOR | `clients/kit/src/html.ts`, `say` | none named | `src/page/view.ts:correctForm` | Both. |
| 144 | Correct it | "The correction" | `name="text"` (in form `correct`) | Takes the correction's text. | nothing on MOR | none | none named | `src/page/view.ts:correctForm` | Both. |
| 145 | Correct it | "Sign the correction" | form `correct` | Signs a new post naming the old one first; the feed shows it in the old one's place, labelled Corrected. | reads: the act corrected (it must be this identity's); makes: Text type 0, public, its refs naming the act corrected first, at this identity's relays | `cmips/cmip-corrections-draft-2.md` (`clients/barebone/src/post.ts`, `post` with `corrects`; `clients/barebone/src/corrections.ts`) | Text type 0 (the act's fields) | `src/page/ui.ts:mount` (submit, `correct`) → op `correct` → `src/dub.ts:correct` | Both. Refused on another's act. |
| 146 | Correct it | "×" | `data-k-popup="close"` | Closes; nothing signed. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

*Table: `Tip / Buy / Pay`, the chooser of the three ways to pay, titled "Tip X", "Pay X", "Buy X’s vow" or "Buy X’s sealed …" (`payChooser`), and what it turns into once sent (`byHand`, `paymentsHere`). Opened by the card's Tip and Buy and by a profile's Pay; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 147 | Tip / Buy / Pay | "Amount" (tip and pay) | `name="value"` (in form `pay`) | Takes the amount. | nothing on MOR | none | none named | `src/page/view.ts:payChooser` | Both. For a purchase the price is shown instead. |
| 148 | Tip / Buy / Pay | the unit (a list, regtest first) | `name="unit"` | Chooses the unit, from Damgar's units Modules. | nothing on MOR | `modules/units-bitcoin-draft-1.md` (`clients/damgar/src/units.ts`, `UNITS_MODULES`) | none named | `src/page/view.ts:unitOptions` | Both. |
| 149 | Tip / Buy / Pay | "What for (optional)" | `name="whatFor"` | Takes what it is for, at most 280 characters. | nothing on MOR | `clients/longform/src/text.ts`, `compose` (normalized when sent) | none named | `src/page/view.ts:payChooser` | Both. |
| 150 | Tip / Buy / Pay | "Under Dub’s lane" (with its cap, what is left, its end, what was paid under it: "Dub’s own count …") | `name="how"` value `lane` | Chooses to pay under the lane: Dub signs it now with the lane's key. Nothing is sent until "Tip", "Pay" or "Buy it". | nothing on MOR | `cmips/cmip-grant-limits-draft-3.md` (Dub's own count, `src/dub.ts:payWays`) | none named | `src/page/view.ts:payChooser` | Both. Greyed with its reason where there is no lane in force: "Dub has no lane from Damgar: ask for one in the identity’s menu (A lane from Damgar)." |
| 151 | Tip / Buy / Pay | "Ask Damgar" ("Dub leaves it on MOR, sealed to you, and wakes Damgar …" or "… Damgar queues it in Waiting …") | `name="how"` value `damgar` | Chooses to leave the payment for Damgar to sign. Nothing is sent until "Tip", "Pay" or "Buy it". | nothing on MOR | `cmips/cmip-money-messages-draft-4.md` | none named | `src/page/view.ts:payChooser` | Both; Damgar is woken only by the program (`opts.damgar`). Greyed for a purchase: "A purchase follows the seller’s price tag, which a money message to Damgar cannot carry yet: buy it under Dub’s lane." |
| 152 | Tip / Buy / Pay | "By hand" ("Dub shows the payment to copy into Damgar; nothing is signed or sent from here.") | `name="how"` value `hand` | Chooses to see the draft to copy. | nothing on MOR | `cmips/cmip-money-messages-draft-4.md`, section 2.1 | none named | `src/page/view.ts:payChooser` | Both. Greyed for a purchase, as above. |
| 153 | Tip / Buy / Pay | "Tip", "Pay" or "Buy it" ("the record goes to Damgar’s account") | form `pay` | Pays the way chosen. Under the lane: a tip or pay signs an invoice request now; a purchase follows the price tag; a vow's claim is published once paid. Ask Damgar: leaves a draft for Damgar and, on the computer, wakes its panel here. By hand: shows the draft. | makes: under the lane, a money messages invoice request (type 3), signed with the lane's key, sealed to the payee (a tip goes to the publication's split service where the post was found through one; refs naming the post), then the claim (row "Check it and sign the claim"); with Ask Damgar, a money messages draft (type 1), private, sealed to this identity, at its homes; by hand, nothing | `cmips/cmip-payment-draft-3.md`, and `cmips/cmip-split-draft-3.md` for a tip through a publication (as `clients/damgar/src/specs.ts` names them); `src/money.ts`, `tip`, `buy`, `buyVow`; `clients/damgar/src/damgar.ts`, `payUnderLane`; `clients/damgar/src/messages.ts`, `sendDraft`, `draftPayload`; `src/damgar-link.ts`, `wake` | Money rule 18 (a purchase following its price tag) and Agreements rules 12 and 13 (named in `src/money.ts`); the claim's field 6 for a referral | `src/page/ui.ts:mount` (submit, `pay`) → op `pay` → `src/dub.ts:pay` → `buy`, `buyVow`, `tipNow`, `payNow`, `askDamgar`, `byHand` | Both. Disabled when no way is open. Refused past the lane's cap or end. The program alone wakes Damgar. |
| 154 | Tip / Buy / Pay | (after "By hand") "The draft, as the money messages cMIP writes it (section 2.1), in base64: copy it into Damgar" | `textarea.dub-hand` (read-only) | Shows the draft to copy. | nothing on MOR | `cmips/cmip-money-messages-draft-4.md`, 2.1 (`clients/damgar/src/messages.ts`, `draftPayload`) | none named | `src/page/view.ts:byHand` | Both. A tip to a work found through a publication is refused by hand (money messages cMIP draft 5, 8, named in `src/dub.ts:byHand`). |
| 155 | Tip / Buy / Pay | "Copy it" | `[data-copy-text]` | Copies the draft: "Copied" or "Select it and copy it". | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `[data-copy-text]`) | Both. |
| 156 | Tip / Buy / Pay | "In Damgar: Waiting, + Paste an act to sign." with "?" | kit export `say` | Opens or folds: Damgar reads it in plain words; "Nothing is signed or sent from Dub." | nothing on MOR | `clients/kit/src/html.ts`, `say` | none named | `src/page/view.ts:byHand` | Both. |
| 157 | Tip / Buy / Pay | (after "Under Dub’s lane") the payment: to whom, how much, where it stands; the invoice | `[data-payment]` (`paymentsHere`) | Shows the payment under the lane; looks again every four seconds while the invoice is awaited. | reads: the payee's answer (an invoice) in this identity's inbox; Damgar's book kept here | `clients/damgar/src/damgar.ts` (`engine.payments`) | none named | `src/page/ui.ts:mount` › `showPayments` → op `payments` | Both. The same list is in `A lane from Damgar`. |
| 158 | Tip / Buy / Pay | "Copy the invoice" | `[data-copy-text]` | Copies the invoice to pay in one's own wallet. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `[data-copy-text]`) | Both. |
| 159 | Tip / Buy / Pay | "The preimage, from your wallet once paid" | `name="proof"` (in form `paid`) | Takes the proof of payment. | nothing on MOR | `modules/module-lightning-rail-draft-3.md` (checked when sent) | none named | `src/page/view.ts:paymentsHere` | Both. |
| 160 | Tip / Buy / Pay | "Check it and sign the claim, under the lane" | form `paid` | Checks the proof by the rail Module's rule, then signs the payment claim and sends it sealed to the payee; a vow bought also has its claim published. | makes: Money payment claim (type 3), signed under the lane, sealed to the payee (and to every member or party of a collective's or deal's purchase); for a vow, the same claim public | `cmips/cmip-payment-draft-3.md`; `modules/module-lightning-rail-draft-3.md`, `modules/module-onchain-rail-draft-3.md` (as `clients/damgar/src/specs.ts` names them); `clients/damgar/src/damgar.ts`, `paid` (via `src/money.ts:paid`) | Money rule 29 (client conformance, named in `damgar.ts`); Agreements rule 13 (a vow's sale seen) | `src/page/ui.ts:mount` (submit, `paid`) → op `paid` → `src/dub.ts:paidNow` | Both. Refused unless the preimage is 64 hexadecimal characters and the rail says valid. |
| 161 | Tip / Buy / Pay | "×" | `data-k-popup="close"` | Closes; what was sent stays sent; a lane payment waits in `A lane from Damgar`. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

*Table: `Ask Damgar`, Damgar's own panel drawn in Dub's slot once Damgar is woken (`openSlot`, `damgarPanel`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 162 | Ask Damgar | Damgar's panel, edged "Drawn by Damgar · Dub cannot read or change this frame" | kit export `openSlot` | Shows the payment as Damgar reads it, to authorise or decline there; Dub asks every second whether it was answered and closes the frame then. | reads: only Damgar's answer (op `damgar answer`); Damgar signs or declines in its own frame | `src/damgar-link.ts`; `clients/kit/src/dom.ts`, `openSlot` | none named | `src/page/ui.ts:mount` › `damgarPanel` → op `damgar answer` → `src/dub.ts:damgarAnswer` | Program only (the web client has no Damgar to wake). Framed only from Damgar's origin as the program knows it (`<address>`). |
| 163 | Ask Damgar | "×" on the frame | kit `openSlot` (its close) | Closes the frame: "it waits in Damgar, in Waiting, to be signed or declined there." | nothing on MOR | `clients/kit/src/dom.ts`, `openSlot` | none named | `src/page/ui.ts:mount` › `damgarPanel` (`closed`) | Program only. |

*Table: `Withdraw the price tag`, the browser's own dialog (`endConfirm('tag')`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 164 | Withdraw the price tag | "Withdraw the price tag? A later version of your tag, with no price: from then on, paying it buys nothing. …" › OK | browser `confirm()` (true) | Signs a later version of the price tag, with no price. | makes: Money price tag (type 5), a later version with price null, public | `clients/barebone/src/tag.ts`, `withdrawTag` (via `src/money.ts:end`) | Money rule 18 (named in `tag.ts` and `src/dub.ts`) | `src/page/ui.ts:mount` › `choose` (`end:`) → op `withdraw` → `src/dub.ts:withdraw` | Both. A browser `confirm()`, which the kit's `ask` replaced elsewhere because some browsers answer it "no" unseen (H90). |
| 165 | Withdraw the price tag | Cancel | browser `confirm()` (false) | Nothing is withdrawn. | nothing on MOR | none | none named | as above | Both. |

*Table: `Withdraw the publication`, the browser's own dialog (`endConfirm('publication')`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 166 | Withdraw the publication | "Withdraw the publication? A later version of it that sells nothing, signed by you: it ends once every party signs it too. …" › OK | browser `confirm()` (true) | Signs a later version of the publication that sells nothing. | makes: Agreements publication act (type 6), a later version selling nothing, public; it ends once every party signs it | `src/money.ts`, `end` (`me.publish(MIRS.agreements, PUBLICATION_ACT …)`) | `MIR-agreements-draft-24.md`: publication (type 6, `clients/barebone/src/sealed.ts`); Agreements rule 11 (every party, named in `src/money.ts`) | `src/page/ui.ts:mount` › `choose` (`end:`) → op `withdraw` → `src/dub.ts:withdraw` | Both. Browser `confirm()`. No warning on Agreements is shown before it: none is in Dub's code or the kit. |
| 167 | Withdraw the publication | Cancel | browser `confirm()` (false) | Nothing is withdrawn. | nothing on MOR | none | none named | as above | Both. |

*Table: `Why the picture can’t be withdrawn`, the popup (the film and the recording alike; `keptSay`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 168 | Why the picture can’t be withdrawn | "There is nothing to withdraw at the protocol level. The picture is a bake …", "×" | `data-k-popup="close"` | Closes; nothing is signed. | nothing on MOR | none | `MIR-envelopes-draft-12.md`, rule 24 (named in `keptSay`) | `src/page/view.ts:keptSay`; `clients/kit/src/dom.ts:Popup.close` | Both. |

*Table: `Confirm: it was kept`, the browser's own dialog; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 169 | Confirm: it was kept | "Confirm that this vow was kept? Your claim of its payment, acknowledging the vow, is signed in public." › OK | browser `confirm()` (true) | Signs a public claim of the payment acknowledging the vow, so its sale reads confirmed. | makes: Money payment claim (type 3), public, acknowledging the vow | `cmips/cmip-payment-draft-3.md` (as `clients/damgar/src/specs.ts` names it); `clients/damgar/src/damgar.ts`, `confirmPurchase` (via `src/money.ts:confirmVow`) | Agreements rule 13 (named in `damgar.ts`) | `src/page/ui.ts:mount` › `choose` (`confirm:`) → op `vow confirm` → `src/dub.ts:confirmVow` | Both. Browser `confirm()`. |
| 170 | Confirm: it was kept | Cancel | browser `confirm()` (false) | Nothing is signed. | nothing on MOR | none | none named | as above | Both. |

*Table: `Contest it…`, the popup titled "Contest it" (`contestForm`), for a vow bought or a file bought; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 171 | Contest it… | "What was not kept (optional)" | `name="promise"` (in form `contest`) | Takes what was not kept, at most 280 characters. | nothing on MOR | none | none named | `src/page/view.ts:contestForm` | Both. |
| 172 | Contest it… | "Contest it", then the browser's "Contest this sale? A contest naming it is signed in public. It voids nothing." (or "Contest this purchase? … It undoes nothing.") | form `contest` (and a browser `confirm()`) | Signs a public contest of the vow's sale, or of one's own purchase of a file. | makes: Agreements contest (type 14), public; for a vow, its objects naming the vow; for a file, naming the payer's own claim (F386) | `src/vows.ts`, `contestSale`, `contestPurchase` (via `src/money.ts:contestVow`, `contestFile`) | `MIR-agreements-draft-24.md`: contest (type 14, `src/vows.ts`); Agreements rules 11 and 13 (named in `src/vows.ts`) | `src/page/ui.ts:mount` (submit, `contest`) → op `vow contest` or `purchase contest` → `src/dub.ts:contestVow`, `contestFile` | Both. A browser `confirm()` after the form. No warning on Agreements is shown before it: none is in Dub's code or the kit. |
| 173 | Contest it… | "×" | `data-k-popup="close"` | Closes; nothing signed. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

### `profile`

*Table: `profile`, an identity's page, opened by "Open profile" or a contact's row (kit `profile`, Dub's `openProfile`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 174 | profile | (opening) its name, where it lives and since when, trouble where there is, its posts | op `profile` | Reads the identity and its posts. | reads: its identity chain and routes at its homes, its name acts, its posts at its relays; the Dubsar clock's stamp on its genesis | `src/dub.ts:profile`; `clients/site/src/feed.ts` | none named | `src/page/ui.ts:mount` › `openProfile` → op `profile` | Both. Empty: "Nothing found from them yet at the places asked." Its posts are act cards (rows of `act card (kit)`). |
| 175 | profile | "← Back" | `data-k-back="profile"` | Leaves the profile for the part it came from, and reads the feed again. | reads: as `Public` › "Following" | none | none named | `src/page/ui.ts:mount` (click, `[data-k-back="profile"]`) → `readFeed` | Both. |
| 176 | profile | "Copy ID link" | `[data-k-copy]` | Copies the identity's ID link: "Copied" or "Select it and copy it". | nothing on MOR | `clients/kit/src/html.ts`, `profile` | none named | `src/page/ui.ts:mount` (click, `[data-k-copy]`) | Both. |
| 177 | profile | "Follow" (not followed) | `data-k-do="follow"` | Opens `Follow: add to contacts`. Nothing is signed until it is answered. | nothing on MOR | `cmips/cmip-people-draft-2.md` | none named | `src/page/ui.ts:mount` (click, `[data-k-do]`) → `people('follow')` | Both. Not drawn on one's own profile. |
| 178 | profile | "Following" (followed) | `data-k-do="unfollow"` | Removes it from the contacts at once. | makes: as the card's "Following: remove from contacts" | `cmips/cmip-people-draft-2.md` | none named | `src/page/ui.ts:mount` (click, `[data-k-do]`) → `people('unfollow')` → op `unfollow` | Both. A button labelled "Following" unfollows, with nothing asked. |
| 179 | profile | "Message" | `data-k-do="message"` | Opens Private on a conversation with it. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `[data-k-do]`) → `startConversation` | Both. |
| 180 | profile | "Pay" | `data-k-do="pay"` | Opens `Tip / Buy / Pay`, titled "Pay X". | reads: the ways open (op `pay ways`) | `src/money.ts`, `lanes` | none named | `src/page/ui.ts:mount` (click, `[data-k-do]`) → `payOpen('pay')` | Both. |
| 181 | profile | the foot's "Look again" | data-action `look` | Re-reads Public's feed, the inbox and the payments; the profile itself is not read again. | reads: as `Public` › "Look again" (may make key deliveries) | `src/money.ts`, `deliver` | Envelopes rule 21 (as above) | `src/page/ui.ts:mount` (click, `look`) → `readFeed(true)` | Both. `drawFeed` draws nothing while a profile is open, so, as read, the profile on screen stays as it was. |
| 182 | profile | "Full record in Kišib · its homes, keys and lines" | none (plain text) | Points to Kišib; nothing to tap. | nothing on MOR | `clients/kit/src/html.ts`, `profile` | none named | `clients/kit/src/html.ts:profile` | Both. Not a link. |

### `Contacts`

*Table: `Contacts`, the panel from the top bar's "☰ Contacts" (kit `contactsPanel`, Dub's `contactsBelow`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 183 | Contacts | "Find by nickname or name…" | `[data-k-find]` | Filters the contacts. | nothing on MOR | `clients/kit/src/dom.ts`, `openPanel` | none named | `clients/kit/src/dom.ts:openPanel` | Both. Empty list: "Nobody yet." |
| 184 | Contacts | a contact's row: its names, "collective" where it is one, its short ID | `[data-k-contact-open]` | Opens its `profile`. | reads: as `profile` | none | none named | `src/page/ui.ts:mount` (click, `[data-k-contact-open]`) → `openProfile` | Both. |
| 185 | Contacts | "Nickname…" (title "Your own name for it, sealed: only you see it") | `[data-k-nick]` | Opens the dialog `Nickname…`. Nothing is signed until it is answered. | nothing on MOR | `cmips/cmip-people-draft-2.md` | none named | `src/page/ui.ts:mount` (click, `[data-k-nick]`) → `nickname` | Both. |
| 186 | Contacts | "Message" | `[data-k-contact-do]` | Opens Private on a conversation with that contact. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `[data-k-contact-do]`) → `startConversation` | Both. |
| 187 | Contacts | "+ Add by ID (mid1…, or an ID link)" | `name="id"` (in form `follow`) | Takes an ID, its where-it-lives form, or an ID link. | nothing on MOR | `clients/genesis/src/forms.ts`, `readIdWhere` | none named | `src/page/view.ts:contactsBelow` | Both. |
| 188 | Contacts | "Your name for it (sealed to you)" | `name="name"` (in form `follow`) | Takes a nickname. | nothing on MOR | none | none named | `src/page/view.ts:contactsBelow` | Both. |
| 189 | Contacts | "Add to contacts" | form `follow` | Follows the identity by its ID: "Added to contacts." | makes: People sealed list (type 1), private, sealed to this identity, at its homes (where an encryption key is here); the published list where published | `cmips/cmip-people-draft-2.md` | none named | `src/page/ui.ts:mount` (submit, `follow`) → op `follow` → `src/dub.ts:follow` | Both. |
| 190 | Contacts | "Muted (n)" | `details.k-fold` | Opens or folds the identities muted. | nothing on MOR | none | none named | `src/page/view.ts:contactsBelow` | Both. Drawn only where some are muted. |
| 191 | Contacts | "Unmute" | data-action `unmute` | Shows that identity again. Kept in this app's store. | nothing on MOR | `cmips/cmip-people-draft-2.md` | none named | `src/page/ui.ts:mount` (click, `unmute`) → `people('unmute')` → op `unmute` | Both. |
| 192 | Contacts | "Publish whom X follows" (a checkbox) | `id="publish-list"` | Checked: opens `Publish whom X follows`. Unchecked: makes the follow list private again. | makes: on unchecking, People follow list (type 0), a last, empty, withdrawn version, public ("What was published stays published."); on checking, nothing until `Publish whom X follows` is answered | `cmips/cmip-people-draft-2.md`, 1.3, 3.4 (`src/people.ts`, `followListPayload`) | none named | `src/page/ui.ts:mount` (change listener) → op `list` → `src/dub.ts:listOption`, `publishList` | Both. |
| 193 | Contacts | "Your names for them stay sealed to you. The same list in Public and Private." (or "Published: …") with "?" | kit export `say` | Opens or folds where the list is kept and who reads it; "Muting stays in this app, always." | nothing on MOR | `clients/kit/src/html.ts`, `say` | none named | `src/page/view.ts:contactsBelow` | Both. |
| 194 | Contacts | "×" | `[data-k-close]` (kit `CLOSE_X`) | Closes the panel. | nothing on MOR | `clients/kit/src/dom.ts`, `openPanel` | none named | `clients/kit/src/dom.ts:openPanel` | Both. Escape and a tap outside close it too. |

*Table: `Publish whom X follows`, the browser's own dialog (`PUBLISH_WARNING`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 195 | Publish whom X follows | "Anyone can read whom this identity follows, now and for good: a later change of mind stops new versions, it does not take this one back. The names you gave them stay in this app." › OK | browser `confirm()` (true) | Publishes the follow list, IDs only. | makes: People follow list (type 0), public, at this identity's relays, IDs only; refused unless the warning was shown word for word | `cmips/cmip-people-draft-2.md`, 3.5 (`src/dub.ts:listOption`, `publishList`) | none named | `src/page/ui.ts:mount` (change listener, `confirm(v.PUBLISH_WARNING)`) → op `list` | Both. Browser `confirm()`. The warning says "The names you gave them stay in this app"; Contacts' own note says the names are sealed to the identity and read by any app holding it. |
| 196 | Publish whom X follows | Cancel | browser `confirm()` (false) | Leaves the box unchecked; nothing published. | nothing on MOR | none | none named | as above | Both. |

### `Private`

*Table: `Private`, the mailbox: conversations on the left, the thread, the typing box (`privatePart`). The messages are act cards (rows of `act card (kit)`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 197 | Private | "Find a conversation…" | `id="find-conv"` | Filters the conversations by what they show. | nothing on MOR | none | none named | `src/page/ui.ts:mount` › `wireNames` | Both. |
| 198 | Private | a conversation: its initial, name, unread count, last line, when | `[data-conv]` | Opens that conversation's thread. | reads: the messages already read from the inbox; marks those shown seen | none | none named | `src/page/ui.ts:mount` (click, `[data-conv]`) → `drawPrivate`, `seen` | Both. Conversations come from the inbox read on opening Private: sealed Text acts in this identity's inbox at its relays, opened with its encryption key (or through Kišib), and those sent from here. |
| 199 | Private | "+ A new conversation" | data-action `new-conv` | Opens the popup `+ A new conversation`. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `new-conv`) | Both. |
| 200 | Private | "← Back" (in a thread) | data-action `convs` | Returns to the list of conversations. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `convs`) | Both. |
| 201 | Private | "Write to X…" | `name="text"` (in form `message`) | Takes the message. | nothing on MOR | `clients/kit/src/html.ts`, `typingBox` | none named | `src/page/view.ts:privatePart` | Both. Empty thread: "Nothing yet. What you write is sealed to X: only they can open it." |
| 202 | Private | chip "As X" | none (a chip, not a button) | Says in whose name it is sent. | nothing on MOR | none | none named | `src/page/view.ts:privatePart` | Both. |
| 203 | Private | "+ of X" (one for each collective added and usable, X its name) | `[data-append]` | Appends the collective to the message, or takes it off. Nothing is sent until "Send". | nothing on MOR | `cmips/cmip-appended-collective-draft-1.md` | none named | `src/page/ui.ts:mount` (click, `[data-append]`) | Both. "A collective appended binds nothing; the reader’s app shows it only where your membership checks. Everyone sees the Cc." |
| 204 | Private | "+ Cc" | data-action `cc` | Opens the Cc field. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `cc`) | Both. |
| 205 | Private | "Cc: a contact’s name, or an ID" | `id="cc"` | Takes a Cc, with suggestions. | nothing on MOR | `clients/kit/src/dom.ts`, `attachNames` | none named | `src/page/ui.ts:mount` › `wireNames` | Both. |
| 206 | Private | "Contacts", beside the Cc field | `data-k-pick-for="cc"` | Opens `Contacts (beside a field)`. | nothing on MOR | `clients/kit/src/ids.ts`, `contactsButtonFor` | none named | `clients/kit/src/ids.ts:attachContactsButtons` | Both. |
| 207 | Private | "Done" | data-action `uncc` | Takes what was typed as a Cc and closes the field. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `uncc`) → `drawCc` | Both. |
| 208 | Private | chip "Cc: X" with "×" | data-action `uncc-one` | Takes that Cc off. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `uncc-one`) | Both. |
| 209 | Private | "+ Ask to be paid" | data-action `askpaid` | Opens the popup `+ Ask to be paid`. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `askpaid`) | Both. |
| 210 | Private | "Send" | form `message` | Signs a private text act to the conversation's identity and each Cc, seals it to each one's encryption key, leaves it in each inbox, and keeps a locked copy at this identity's homes: "Sent." | makes: Text type 0, private, `to` naming each recipient, with the appended collective's format and reference where chosen; sealed to each recipient's current encryption key; put at each one's inbox; the act, locked, left at this identity's homes | `clients/genesis/src/identity.ts`, `sealFor` (wasm `seal`); `clients/genesis/src/private.ts`, `leaveAtHomes`; `cmips/cmip-appended-collective-draft-1.md` (`src/appended.ts`) | Identity draft 16, rule 35 (named in `src/dub.ts:message`: the locked copy keeps this app's line) | `src/page/ui.ts:mount` (submit, `message`) → op `message` → `src/dub.ts:message` | Both. Refused when acting as a collective ("A collective writes in public only, from Dub"), or where a recipient has no encryption key or no inbox. Enter sends (keydown row in `Public`). |
| 211 | Private | the notes under the list (a proposal waiting: "A proposal to sign waits… sign them in Edubba, Collectives › To sign.") | none (text) | Says what Dub does not do here. | reads: the proposals counted from the inbox | none | none named | `src/page/ui.ts:mount` › `drawPrivate` | Both. Signing for a collective is not in Dub's page: see the last table. |

*Table: `+ A new conversation`, the popup titled "A new conversation"; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 212 | + A new conversation | "To: a contact’s name, or an ID" | `id="new-to"` | Takes a contact's name (with suggestions) or an ID. | nothing on MOR | `clients/kit/src/dom.ts`, `attachNames` | none named | `src/page/ui.ts:mount` (click, `new-conv`) | Both. |
| 213 | + A new conversation | "Contacts" | `data-k-pick-for="to"` | Opens `Contacts (beside a field)` for this field. | nothing on MOR | `clients/kit/src/ids.ts`, `contactsButtonFor` | none named | `clients/kit/src/ids.ts:attachContactsButtons` | Both. |
| 214 | + A new conversation | "Open it" | form `new-conv` | Opens a conversation with that identity; nothing is sent yet. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (submit, `new-conv`) → `startConversation` | Both. An ID typed for people is read when sending. |
| 215 | + A new conversation | "×" | `data-k-popup="close"` | Closes. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

*Table: `+ Ask to be paid`, the popup titled "Ask X to pay you" (`askPaidForm`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 216 | + Ask to be paid | "Amount" | `name="value"` (in form `askpaid`) | Takes the amount. | nothing on MOR | none | none named | `src/page/view.ts:askPaidForm` | Both. |
| 217 | + Ask to be paid | the unit | `name="unit"` | Chooses the unit. | nothing on MOR | `modules/units-bitcoin-draft-1.md` | none named | `src/page/view.ts:unitOptions` | Both. |
| 218 | + Ask to be paid | "What for (optional)" | `name="whatFor"` | Takes what it is for. | nothing on MOR | none | none named | `src/page/view.ts:askPaidForm` | Both. |
| 219 | + Ask to be paid | "Prepared here, signed in Damgar." with "?" | kit export `say` | Opens or folds: "A request is not a debt: they may pay it, accept it as a debt, or decline." | nothing on MOR | `clients/kit/src/html.ts`, `say` | none named | `src/page/view.ts:askPaidForm` | Both. |
| 220 | + Ask to be paid | "Prepare it for Damgar" | form `askpaid` | Prepares the request for Damgar to sign. | makes: a money messages draft (type 1, "ask"), private, sealed to this identity, at its homes | `cmips/cmip-money-messages-draft-4.md` (`clients/damgar/src/messages.ts`, `sendDraft`) | none named | `src/page/ui.ts:mount` (submit, `askpaid`) → op `ask paid` → `src/dub.ts:moneyDraft` | Both. Dub signs no money act here. |
| 221 | + Ask to be paid | "×" | `data-k-popup="close"` | Closes; nothing prepared. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

### `Notes`

*Table: `Notes`, notes sealed to oneself (`notesPart`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 222 | Notes | "+ New note" | data-action `note-new` | Opens an empty note, "A new note". | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `note-new`) | Both. |
| 223 | Notes | a note: its first line, "One version", "N versions" or "Retired" | `[data-note]` | Opens that note. | reads: what was read at the homes on opening Notes | `cmips/cmip-notes-draft-1.md` | none named | `src/page/ui.ts:mount` (click, `[data-note]`) → `drawNotes` | Both. |
| 224 | Notes | "← Back" | data-action `notes-list` | Returns to the list. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `notes-list`) | Both. |
| 225 | Notes | "Write a note: sealed to you, only you can open it" | `name="text"` (in form `note`) | Takes the note, at most 20,000 characters. | nothing on MOR | none | none named | `src/page/view.ts:notesPart` | Both. |
| 226 | Notes | "Sign and keep" (a new note) | form `note` | Signs a private text act sealed to this identity alone and leaves it at its homes. | makes: Text type 0, private, `to` naming only this identity, format the notes cMIP's; sealed to its own encryption key; put at its homes; the act, locked, left there too | `cmips/cmip-notes-draft-1.md` (`src/notes.ts`, `writeNote`); `clients/genesis/src/private.ts`, `leaveAtHomes` | Text type 0 (the act's fields) | `src/page/ui.ts:mount` (submit, `note`) → op `note write` → `src/dub.ts:noteWrite` | Both. Refused without a published encryption key, or where no home took it. |
| 227 | Notes | "Sealed to you, kept at your homes." with "?" | kit export `say` | Opens or folds: "Nothing is ever updated: Edit signs a new version, the earlier ones kept under Earlier drafts." | nothing on MOR | `clients/kit/src/html.ts`, `say` | none named | `src/page/view.ts:notesPart` | Both. |
| 228 | Notes | "Edit" | data-action `note-edit` | Opens the latest version for editing. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `note-edit`) | Both. |
| 229 | Notes | "Sign the new version" | form `note` (with `data-corrects="…"`) | Signs a new version naming the one it corrects first. | makes: Text type 0, private, sealed to this identity, refs naming the version corrected; at its homes | `cmips/cmip-notes-draft-1.md` (`src/notes.ts`, `writeNote` with `corrects`) | Text type 0 (the act's fields) | `src/page/ui.ts:mount` (submit, `note`) → op `note write` | Both. |
| 230 | Notes | "Cancel" | data-action `note-cancel` | Stops editing; nothing signed. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `note-cancel`) | Both. |
| 231 | Notes | "Retire" | data-action `note-retire` (with `data-latest="…"`) | Opens the dialog `Retire`. Nothing is signed until it is answered. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `note-retire`) | Both. |
| 232 | Notes | "Earlier drafts (n)" | `<details>` fold (kit `fold`) | Opens or folds the earlier versions, each "Version N" with its act ID. | nothing on MOR | `clients/kit/src/html.ts`, `fold` | none named | `src/page/view.ts:notesPart` | Both. "No earlier drafts." where none. A version's act ID is a kit ID button (`act card (kit)`, ID row). |

*Table: `Retire`, the kit's `ask` titled "Retire this note?"; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 233 | Retire | "Retire it" (under "A last version is signed marking it dropped. Nothing is erased: it stays readable, with its earlier drafts.") | `[data-k-ask-yes]` | Signs a last version with no text, marking the note dropped. | makes: Text type 0, private, empty, sealed to this identity, refs naming the latest version; at its homes | `cmips/cmip-notes-draft-1.md` (`src/notes.ts`, `writeNote`) | Text type 0 (the act's fields) | `src/page/ui.ts:mount` (click, `note-retire`) → op `note retire` → `src/dub.ts:noteRetire` | Both. |
| 234 | Retire | "Keep it" | `[data-k-ask-no]` | Closes; nothing signed. | nothing on MOR | `clients/kit/src/dom.ts`, `ask` | none named | `clients/kit/src/dom.ts:ask` | Both. |
| 235 | Retire | "×" | `[data-k-close]` | Closes; nothing signed. | nothing on MOR | `clients/kit/src/dom.ts`, `openConfirm` | none named | `clients/kit/src/dom.ts:ask` | Both. |

### `Purchases`

*Table: `Purchases`, files bought and vows purchased (`purchasesPart`). The purchases are act cards (rows of `act card (kit)`, with "Contest it…" and the Play buttons); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 236 | Purchases | "All" | `data-k-shelf="all"` (kit `lenses`) | Shows every purchase. As read on opening Purchases. | nothing on MOR | `clients/kit/src/html.ts`, `lenses` | none named | `src/page/ui.ts:mount` (click, `[data-k-shelf]`) → `drawBought` | Both. Read on opening (row in `top bar`): the purchases kept here, the keys arrived, the vows bought and their sales, the contests beside each file. Empty: "Nothing bought here yet. A file or a vow you buy shows here." |
| 237 | Purchases | "Files" | `data-k-shelf="files"` | Shows the files bought. As read on opening Purchases. | nothing on MOR | none | none named | as above | Both. |
| 238 | Purchases | "Vows" | `data-k-shelf="vows"` | Shows the vows bought. As read on opening Purchases. | nothing on MOR | none | none named | as above | Both. |
| 239 | Purchases | the foot's "Look again" | data-action `look` | Looks for payments and keys again, then reads the purchases. | reads: as opening Purchases; may make key deliveries (Envelopes type 1, sealed to buyers) | `src/money.ts`, `deliver`, `keysArrived`, `filesContested` | Envelopes rule 21 (as above) | `src/page/ui.ts:mount` (click, `look`) → `readPayments`, `readBought` → op `purchases` → `src/dub.ts:purchases` | Both. |

### `identity panel`

*Table: `identity panel`, the panel titled "Identities", from the top bar's identity button (kit `identityPanel`, Dub's `identityHtml`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 240 | identity panel | an identity held here: its initial, names, short ID (the one in use marked) | `[data-k-use]` | Switches to that identity (as itself, not a collective). Kept in this app's store; the page is then drawn afresh for it. | reads: the feed, the inbox and the payments of the identity switched to, as at the page's start (which can make key deliveries: row "Purchases" of `top bar`) | `clients/kit/src/html.ts`, `identityPanel` | none named | `src/page/ui.ts:mount` (click, `[data-k-use]`) → `use` → ops `use`, `act as` → `src/dub.ts:use`, `actAs` | Both. Opens by itself on the first screen when identities are held but none is in use. |
| 241 | identity panel | a collective under the identity in use, tagged "collective" (greyed, with why, where it cannot act) | `[data-k-use]` with `[data-k-under]` | Acts as that collective: posts from Public are then signed for it, with this identity's own key. | reads: where it could not act before, the collective's agreement in force and its area, again | `clients/grants/src/member.ts`, `collectiveNow`, `areaReaching` | Agreements draft 24, rule 58 (named in `src/dub.ts`: no member keys) | `src/page/ui.ts:mount` (click, `[data-k-use]`) → `use` → op `act as` → `src/dub.ts:actAs` | Both. Disabled with its reason where it is not usable. "Acting as a collective is the same gesture as switching." |
| 242 | identity panel | the gear (title "Its settings") beside each identity | `[data-k-idmenu]` | Opens the menu `Its settings`. | nothing on MOR | `clients/kit/src/html.ts`, `GEAR` | none named | `src/page/ui.ts:mount` (click, `[data-k-idmenu]`) → `identityMenu` | Both. |
| 243 | identity panel | the ID in use, whole, with "Copy ID" | `[data-k-copy-id]` (kit `ownId`) | Copies its ID. | nothing on MOR | `clients/kit/src/html.ts`, `ownId` | none named | `clients/kit/src/dom.ts:attachClosing` | Both. H88. |
| 244 | identity panel | "Share your ID link" | `[data-k-share]` | Shares or copies its ID link. | nothing on MOR | `clients/kit/src/html.ts`, `ownId` | none named | `clients/kit/src/dom.ts:attachClosing` | Both. |
| 245 | identity panel | "+ Add" | `data-k-add="toggle"` | Shows or hides the three ways to add an identity. | nothing on MOR | `clients/kit/src/html.ts`, `identityPanel` | none named | `src/page/ui.ts:mount` (click, `[data-k-add]`) → `redrawPanel` | Both. |
| 246 | identity panel | + Add › "Make one" ("its chain key’s words shown once") | `data-k-add="make"` | Opens the popup `Make one`. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `[data-k-add]`) | Both. |
| 247 | identity panel | + Add › "Bring one" ("its ID and its signing key’s words") | `data-k-add="bring"` | Opens the popup `Bring one`. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `[data-k-add]`) | Both. |
| 248 | identity panel | + Add › "Use one from Kišib" ("through Kišib’s runner, on this Mac: Dub holds no key") | `data-k-add="kishib"` | Opens the popup `Use one from Kišib`. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `[data-k-add]`) → `runnerPopup` | Program; on the web it is greyed: "through Kišib’s runner, in the computer’s program only: never in the web client". |
| 249 | identity panel | "This app: paired browsers, the clock, homes and relays" | data-action `this-app` | Opens the popup `This app`. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `this-app`) | Both. The button names homes and relays; the popup shows neither (they are in `Relays` and `Line and homes`). |
| 250 | identity panel | "×" | `[data-k-close]` (kit `CLOSE_X`) | Closes the panel. | nothing on MOR | `clients/kit/src/dom.ts`, `openPanel` | none named | `clients/kit/src/dom.ts:openPanel` | Both. Escape and a tap outside close it too. |

### `Its settings`

*Table: `Its settings`, the gear's menu: for the identity in use, its settings; for another held here, "Use this one"; then "Remove from Dub…" (`identityMenu`, `identityChoice`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 251 | Its settings | "Name", with the name or "none" | menu key `name` | Opens the popup `Name`. | nothing on MOR | none | none named | `src/page/ui.ts:mount` › `identityChoice` (`name`) | Both. |
| 252 | Its settings | "Relays", with how many | menu key `relays` | Opens the popup `Relays`. | nothing on MOR | none | none named | `src/page/ui.ts:mount` › `identityChoice` (`relays`) | Both. |
| 253 | Its settings | "Words" ("the signing words") | menu key `words` | Opens the popup `Words`, the signing key's words read from this app. | reads: the signing key kept here (op `carry`); nothing on MOR | `modules/module-identity-carry-words-draft-2.md` | none named | `src/page/ui.ts:mount` › `identityChoice` (`words`) → op `carry` → `src/dub.ts:carry` | Both. For an identity used through Kišib, nothing is read: "Its words are given and changed in Kišib … never here." |
| 254 | Its settings | "Line and homes" | menu key `line` | Opens the popup `Line and homes`. | nothing on MOR | none | none named | `src/page/ui.ts:mount` › `identityChoice` (`line`) | Both. |
| 255 | Its settings | "A lane from Damgar" | menu key `lane` | Opens the popup `A lane from Damgar`, with the lanes and the payments under them. | reads: the lanes asked (op `lanes`: grants for the lane's key and their revocations), the payments (op `payments`), keys to deliver (op `money look`) | `src/money.ts`, `lanes` (`grantsForKey`, `revocationsOf`) | none named | `src/page/ui.ts:mount` › `identityChoice` (`lane`) → `showPayments` | Both. |
| 256 | Its settings | "A collective under it", with how many | menu key `collective` | Opens the popup `A collective under it`. | nothing on MOR | none | none named | `src/page/ui.ts:mount` › `identityChoice` (`collective`) | Both. |
| 257 | Its settings | "Rules I follow", with "N to approve" | menu key `rules` | Opens the popup `Rules I follow`. | nothing on MOR | none | none named | `src/page/ui.ts:mount` › `identityChoice` (`rules`) → `openRules` | Both. |
| 258 | Its settings | "Use this one" (another identity held here) | menu key `use` | Switches to it. | nothing on MOR | none | none named | `src/page/ui.ts:mount` › `identityChoice` (`use`) → `use` | Both. |
| 259 | Its settings | "Remove from Dub…" | menu key `remove` | Opens `Remove from Dub…` on top of the panel. | nothing on MOR | none | none named | `src/page/ui.ts:mount` › `identityChoice` (`remove`) | Both. |
| 260 | Its settings | a tap outside the menu, or Escape | kit export `attachClosing` | Closes the menu. | nothing on MOR | `clients/kit/src/dom.ts`, `attachClosing` | none named | `clients/kit/src/dom.ts:attachClosing` | Both. |

*Table: `Name`, the popup of that name (`nameForm`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 261 | Name | "Your display name: shown beside your ID, never instead of it. Anyone can take the same name." (placeholder "No name: your ID alone") | `name="name"` (in form `name`) | Takes the display name, at most 48 characters; empty withdraws every name. | nothing on MOR | `cmips/cmip-naming-draft-1.md`, section 2 (`src/names.ts`, `readName`) | none named | `src/page/view.ts:nameForm` | Both. |
| 262 | Name | "Save" | form `name` | Publishes the name, then withdraws every other name of this identity found counting. "Nothing changed." where it was the same. | reads: the identity's name acts at its homes and relays; makes: Identity name act (type 4, naming the naming cMIP), public; a name withdrawal (type 5) for each other name, public, its objects naming the old act; each put at the homes and relays | `cmips/cmip-naming-draft-1.md`, sections 1 and 1.3 (`src/names.ts`, `namePayload`, `namesOf`) | `MIR-identity-draft-16.md`: types 4 and 5 as `src/names.ts` names them ("Identity MIR, act types"); no rule number | `src/page/ui.ts:mount` (submit, `name`) → op `name` → `src/dub.ts:setName`, `publishName` | Both. |
| 263 | Name | "×" | `data-k-popup="close"` | Closes. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

*Table: `Relays`, the popup of that name (`relaysForm`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 264 | Relays | "Its relays, one per line: where its acts are found and its inbox is" | `name="relays"` (in form `relays`) | Takes the new relays. | nothing on MOR | none | none named | `src/page/view.ts:relaysForm` | Both. Only for an identity Dub made and whose routes Dub wrote; otherwise: "This identity was brought here: Dub publishes no routes for it (a second writer would fork them)." |
| 265 | Relays | "Read it back" | form `relays` | Reads the routes in force and says what the new routes act would say; nothing is signed. | reads: the identity's routes in force, at its homes | `clients/genesis/src/lookup.ts`, `lookUp` | Identity type 3 (named in `src/dub.ts:relaysReview`) | `src/page/ui.ts:mount` (submit, `relays`) → op `relays review` → `src/dub.ts:relaysReview` | Both. |
| 266 | Relays | "Sign and publish the new routes" | form `relays-publish` (with `data-digest="…"`, `data-relays="…"`) | Signs and publishes the new routes, only if they are what was read back and the routes in force did not change meanwhile; puts the chain acts at the new relays. | makes: Identity routes (type 3, kinds 0 and 1: outbox and inbox), public, at its homes; the chain acts put at each new relay | `clients/genesis/src/identity.ts`, `publishRoutes` (wasm `routesPayload`) | Identity type 3 (the act's fields) | `src/page/ui.ts:mount` (submit, `relays-publish`) → op `relays publish` → `src/dub.ts:relaysPublish` | Both. |
| 267 | Relays | "Its homes change only with the chain key." with "?" | kit export `say` | Opens or folds: homes change in Kišib, from the chain key's paper. | nothing on MOR | `clients/kit/src/html.ts`, `say` | none named | `src/page/view.ts:relaysForm` | Both. |
| 268 | Relays | "×" | `data-k-popup="close"` | Closes. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

*Table: `Words`, the popup titled "The signing key’s words" (`carry`, `keyStringHtml`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 269 | Words | the ID grouped, what the words are for, the 24 words | `id="carry-words"` | Shows the signing key's 24 words, to bring the identity into another app. | nothing on MOR | `modules/module-identity-carry-words-draft-2.md` (`modules/carry/src/carry.ts`) | none named | `src/page/view.ts:carry` | Both. Shows signing words on screen; asked from the menu, nothing asked first. Kišib's runner: "Kišib’s runner holds this identity’s signing key … never here." |
| 270 | Words | "Show the same key as a string" | `<details data-key-string>` | Unfolds the same key as one string (`morsk1…`): "Whoever holds it can sign as this identity and read its private messages, until the key is changed with the chain key." | nothing on MOR | `modules/module-signing-key-string-draft-1.md`, 3.2 and 3.4 (`modules/carry/src/key-html.ts`, `keyStringHtml`) | none named | `modules/carry/src/key-html.ts:keyStringHtml` | Both. |
| 271 | Words | "×" | `data-k-popup="close"` | Closes. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

*Table: `Line and homes`, the popup of that name (`lineFacts`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 272 | Line and homes | "Its ID", "Made", "Old chain key", "Private messages", "Homes", "Relays", "This app’s line" | `dl.k-facts` (no control) | Shows the facts; "This app’s line" in card words (latest act, position, summary). From this app's store. | nothing on MOR | `clients/genesis/src/card-words.ts`, `cardWords` | none named | `src/page/view.ts:lineFacts` | Both. |
| 273 | Line and homes | "A change of keys must keep this line." with "?" | kit export `say` | Opens or folds: a key change in Kišib must keep this line, "or the posts made here become void". | nothing on MOR | `clients/kit/src/html.ts`, `say` | Identity draft 16, rule 35 (named in `src/dub.ts`, `LINE_SAY`) | `src/page/view.ts:lineFacts` | Both. |
| 274 | Line and homes | "×" | `data-k-popup="close"` | Closes. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

*Table: `A lane from Damgar`, the popup of that name (`laneForm`, `lanesHere`, `paymentsHere`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 275 | A lane from Damgar | "A lane lets Dub pay by itself, within a cap Damgar grants." with "?" | kit export `say` | Opens or folds what a lane is (`LANE_SAY`). | nothing on MOR | `clients/kit/src/html.ts`, `say` | none named | `src/page/view.ts:laneForm` | Both. |
| 276 | A lane from Damgar | the lanes asked here: label · state (asked, in force, revoked, past its end) · cap · in all · until | `id="lanes"` (no control) | Shows where each lane stands. | reads: as the menu item | `src/money.ts`, `lanes` | none named | `src/page/view.ts:lanesHere` | Both. "No lane yet: Dub pays nothing by itself." |
| 277 | A lane from Damgar | the label ("Dub on the web" or "Dub on this computer") | `name="label"` (in form `lane`) | Takes the lane's name. | nothing on MOR | none | none named | `src/page/view.ts:laneForm` | Both. |
| 278 | A lane from Damgar | "At most, per payment" and the unit | `name="cap"`, `name="unit"` | Takes the cap per payment and its unit. | nothing on MOR | `cmips/cmip-grant-limits-draft-1.md` | none named | `src/page/view.ts:laneForm` | Both. |
| 279 | A lane from Damgar | "In all, for the whole lane (optional)" | `name="total"` | Takes a cap in all. | nothing on MOR | `cmips/cmip-grant-limits-draft-3.md` (Dub's own count) | none named | `src/page/view.ts:laneForm` | Both. "the cap in all is kept by Dub and counted in Damgar, not judged by verifiers" (said in the pay chooser). |
| 280 | A lane from Damgar | "Until (optional), judged on a timestamp clock: its ID, prefilled with …" and a date | `name="until"` (datetime-local) | Takes the lane's end. | nothing on MOR | `modules/module-clock-timestamp-draft-2.md` | none named | `src/page/view.ts:laneForm` | Both. "With an Until, a payment under the lane counts for whoever you pay only once that clock has stamped it". |
| 281 | A lane from Damgar | "the clock’s ID" | `name="clock"` | Takes the clock written in the lane's grant (prefilled with the Dubsar clock). | nothing on MOR | `modules/module-clock-timestamp-draft-2.md` | none named | `src/page/view.ts:laneForm` | Both. |
| 282 | A lane from Damgar | "Ask Damgar for this lane" | form `lane` | Makes a grant key here and asks Damgar for a lane under it: "Asked, not granted … Open Damgar …". | makes: a money messages lane request (type 5), private, sealed to this identity, at its homes; the grant key kept in this app's store | `cmips/cmip-money-messages-draft-4.md` (`src/money.ts`, `askLane`; `clients/damgar/src/messages.ts`, `laneRequestPayload`); `cmips/cmip-grant-limits-draft-1.md` | none named | `src/page/ui.ts:mount` (submit, `lane`) → op `lane ask` → `src/dub.ts:laneAsk` | Both. `src/money.ts`'s comment names the lane request "money messages cMIP draft 2, type 5"; the code hashes draft 4. Nothing is paid until Damgar grants it. |
| 283 | A lane from Damgar | "Payments under the lane": each with its invoice, "Copy the invoice", the proof box and "Check it and sign the claim, under the lane"; "Done" | `[data-payment]`, `[data-copy-text]`, form `paid` | As the same rows of `Tip / Buy / Pay`. | makes: Money payment claim (type 3), signed under the lane, sealed to the payee, as in `Tip / Buy / Pay` | `clients/damgar/src/damgar.ts`, `paid` | Money rule 29 (named in `damgar.ts`) | `src/page/ui.ts:mount` › `showPayments`; submit `paid` | Both. "No payment made from Dub yet." |
| 284 | A lane from Damgar | "×" | `data-k-popup="close"` | Closes. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

*Table: `A collective under it`, the popup of that name (`collectiveForm`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 285 | A collective under it | a collective listed: its name, "usable" or why not, "Remove" | data-action `collective-remove` (with `data-id="…"`) | Takes the collective off this identity's list here. Kept in this app's settings. | nothing on MOR | none | none named | `src/page/ui.ts:mount` (click, `collective-remove`) → op `collective remove` → `src/dub.ts:collectiveRemove` | Both. Nothing asked. |
| 286 | A collective under it | "A collective this identity is a member of: its ID" | `name="id"` (in form `collective`) | Takes the collective's ID. | nothing on MOR | none | none named | `src/page/view.ts:collectiveForm` | Both. |
| 287 | A collective under it | "Add it under this identity" | form `collective` | Reads the collective's agreement in force, its area reaching public posts, and whether it counts this identity; adds it even where it cannot act yet, saying why. | reads: the collective's agreement in force (Agreements acts) and its area, from its places | `clients/grants/src/member.ts`, `collectiveNow`, `areaReaching` | Agreements draft 24, rule 58 (named in `src/dub.ts`: no member keys) | `src/page/ui.ts:mount` (submit, `collective`) → op `collective add` → `src/dub.ts:collectiveAdd` | Both. |
| 288 | A collective under it | "Acting as a collective is the same gesture as switching." with "?" | kit export `say` | Opens or folds: a collective has no key of its own; a post counts once another holder signs it, in Edubba. | nothing on MOR | `clients/kit/src/html.ts`, `say` | none named | `src/page/view.ts:collectiveForm` | Both. |
| 289 | A collective under it | "×" | `data-k-popup="close"` | Closes. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

*Table: `Rules I follow`, the popup of that name (kit `rulesPart`, `attachRules`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 290 | Rules I follow | "The rules Dub runs, and whether you follow them." with "?" | kit export `say` | Opens or folds: a rule is a cMIP or a Module; "Until you follow a rule, what others did under it is shown unknown here, and Dub signs nothing under it (Development rule 10)." | nothing on MOR | `clients/kit/src/html.ts`, `rulesPart` | Development draft 12, rule 10 (named in the kit) | `clients/kit/src/html.ts:rulesPart` | Both. The rules listed are `DUB_RULES`: payment, messages, grant-limits, people, naming, corrections, appended, notes, each with its text. The screen says what is not followed is shown unknown and nothing is signed under it; the README says that reading is applied to money only, and that for people, names, corrections, collectives and notes Dub records the approval but does not yet hide acts or refuse to sign (its reading of H93). See Open. |
| 291 | Rules I follow | "Add to my list" (a rule not followed, or followed in Dub only) | `[data-k-rule]` with `data-k-rule-where="list"` | Puts the rule on the identity's list of rules, which every app holding it reads. | makes: the accepted list's next version, private, sealed to this identity, at its homes | `cmips/cmip-accepted-draft-1.md` (`clients/damgar/src/accepted.ts`, `changeAccepted`, via `clients/kit/src/engine/rules.ts`, `approveRules`) | none named | `clients/kit/src/dom.ts:attachRules` → `src/page/ui.ts:mount` › `rulesChosen` → op `rules approve` → `src/dub.ts:approveRules` | Both. Without an encryption key here, not followed further. |
| 292 | Rules I follow | "In Dub only" | `[data-k-rule]` with `data-k-rule-where="here"` | Follows the rule in Dub alone; the list is unchanged. Kept in this app's store. | nothing on MOR | `clients/kit/src/engine/rules.ts`, `approveRules` | none named | as above | Both. |
| 293 | Rules I follow | "Stop following in Dub" (a rule followed in Dub only) | `[data-k-rule-stop]` | Stops following it in Dub. | nothing on MOR | `clients/kit/src/engine/rules.ts`, `approveRules` | none named | `clients/kit/src/dom.ts:attachRules` → `rulesChosen(key, 'here', true)` | Both. |
| 294 | Rules I follow | "N not followed yet:" with "Add to my list" and "In Dub only" | `data-k-rule="*"` | Does the same for every rule not followed yet. | makes: with "Add to my list", the accepted list's next version, private, sealed to this identity, at its homes; with "In Dub only", nothing | `clients/kit/src/engine/rules.ts`, `approveRules` | none named | as above | Both. Drawn when two or more are missing. A rule on the list has no button here: "Your whole list, every app’s part of it, is shown and changed in Ummia." |
| 295 | Rules I follow | "×" | `data-k-popup="close"` | Closes. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

*Table: `Remove from Dub…`, said plainly on top of the panel (kit `removeSaid`, or Dub's `runnerRemoveSaid`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 296 | Remove from Dub… | "Remove it" (under "Remove X from Dub?" and what goes and what does not) | `[data-k-remove-yes]` | Forgets the identity here: its keys and what Dub kept go from this device. "Its acts, its homes and the other apps keep it." | nothing on MOR | `clients/kit/src/html.ts`, `removeSaid` | none named | `src/page/ui.ts:mount` (click, `[data-k-remove-yes]`) → op `forget` → `src/dub.ts:forget` | Both. For one used through Kišib: Dub stops using it and forgets what it kept; Kišib's runner keeps its key. |
| 297 | Remove from Dub… | "Keep it" | `[data-k-remove-no]` | Closes, nothing removed, back to the panel. | nothing on MOR | `clients/kit/src/html.ts`, `removeSaid` | none named | `src/page/ui.ts:mount` (click, `[data-k-remove-no]`) | Both. |
| 298 | Remove from Dub… | "×" | `[data-k-close]` (kit `openConfirm`) | Closes, nothing removed. | nothing on MOR | `clients/kit/src/dom.ts`, `openConfirm` | none named | `clients/kit/src/dom.ts:openConfirm` | Both. |

*Table: `Make one`, the popup titled "Make a new identity" (the same `makeForm` as the first screen); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 299 | Make one | the form "Make a new identity": its homes, relays, display name, the fold "Another way to reach an address", "Make it" | form `begin` | As the rows of `Identity`: the words are then shown on `The chain key’s words`. | reads: each home's info (its declared operator), from the addresses typed; makes nothing on MOR: "Nothing is published until three of the words are typed back" | `clients/genesis/src/identity.ts`, `TestIdentity.create` (wasm `makeGenesis`); `src/chainwords.ts`, `newChainKey` (`modules/module-chain-key-seed-words-draft-1.md`) | none named (the genesis is made, not sent) | `src/page/ui.ts:mount` (click, `[data-k-add]`, `make`) → submit `begin` | Both. Its controls are those of the first screen, counted there. |
| 300 | Make one | "×" | `data-k-popup="close"` | Closes; nothing made. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

*Table: `Bring one`, the popup titled "Bring an identity you have" (the same `bringForm`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 301 | Bring one | the form "Bring an identity you have": its ID, its signing key's words or string, an address, relays, the fold, "Bring it" | form `bring` | As `Identity` › "Bring it". | reads: the identity chain (Identity acts: genesis, rotations, routes) and its encryption key act, from its homes; makes nothing on MOR ("This app starts its own line") | `modules/module-identity-carry-words-draft-2.md`, section 4 (`src/carryin.ts`, `carriedKey`, `lookCurrent`, `servedChain`); `clients/genesis/src/lookup.ts`, `lookUp` | Identity draft 16, rule 35 (named in `src/dub.ts`, `LINE_SAY`: a change of keys must keep this app's line) | `src/page/ui.ts:mount` (click, `[data-k-add]`, `bring`) → submit `bring` | Both. |
| 302 | Bring one | "×" | `data-k-popup="close"` | Closes; nothing brought. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

*Table: `Use one from Kišib`, the popup of that name (`runnerForm`), the program only; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 303 | Use one from Kišib | (opening) "Asking Kišib, on this Mac…", then where the pairing stands | op `runner` | Asks the program where Dub's pairing with Kišib's runner stands. The program asks Kišib's runner, on this machine. | nothing on MOR | `cmips/cmip-runner-draft-2.md` (`src/runner.ts`) | none named | `src/page/ui.ts:mount` › `runnerPopup` → op `runner` → `src/dub.ts:runnerState` | Program only. The web client says "Kišib’s runner is in the computer’s program only, never in the web client." The README names the runner cMIP draft 3; `src/runner.ts` names draft 2. |
| 304 | Use one from Kišib | "Ask Kišib to pair" (or "Ask again" while waiting) | data-action `runner-pair` | Asks Kišib's runner to pair with Dub, and shows the code to compare. | nothing on MOR | `cmips/cmip-runner-draft-2.md` (`src/runner.ts`) | none named | `src/page/ui.ts:mount` (click, `runner-pair`) → op `runner pair` → `src/dub.ts:runnerPair` | Program only. |
| 305 | Use one from Kišib | the code (`#runner-code`) and "I approved it in Kišib" | data-action `runner-look` | Looks again at where the pairing stands. | nothing on MOR | `src/runner.ts` | none named | `src/page/ui.ts:mount` (click, `runner-look`) → `runnerPopup` | Program only. "Approve it in Kišib (Runner, Apps), only if Kišib shows the same code". |
| 306 | Use one from Kišib | "Look again" (paired) | data-action `runner-look` | Looks again at the identities Kišib lets Dub use. | nothing on MOR | `src/runner.ts` | none named | as above | Program only. |
| 307 | Use one from Kišib | an identity Kišib lets Dub use: "Use it" (or "used here") | data-action `runner-take` (with `data-id="…"`) | Reads the identity from its homes and uses it here through Kišib; Dub holds none of its keys. | reads: the identity chain at its homes | `src/runner.ts`; `clients/genesis/src/lookup.ts` | none named | `src/page/ui.ts:mount` (click, `runner-take`) → op `runner take` → `src/dub.ts:runnerTake` | Program only. |
| 308 | Use one from Kišib | "×" | `data-k-popup="close"` | Closes. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Program only. |

*Table: `This app`, the popup of that name (`appFoot`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 309 | This app | "A code for another browser on this machine" | data-action `code` | Makes a code another browser on this machine can pair with: "Code for another browser, valid ten minutes, once: …" | nothing on MOR | `src/server.ts` op `code` | none named | `src/page/ui.ts:mount` (click, `code`) → op `code` → `src/server.ts` | Program only. |
| 310 | This app | "Unpair this browser" | data-action `unpair` | Asks in the browser's dialog "Unpair this browser? It will need a new link from the app.", then forgets this browser in the program. | nothing on MOR | `src/server.ts` op `unpair` | none named | `src/page/ui.ts:mount` (click, `unpair`) → `src/page/app.ts:unpair` → `src/server.ts` | Program only. A browser `confirm()`; Cancel does nothing. |
| 311 | This app | "The clock feeds are ordered by": "The Dubsar clock, the timestamp clock … feed names. A choice of clock comes later, when there are better clocks." | none (text) | Says which clock orders the feeds. | nothing on MOR | `modules/module-clock-timestamp-draft-2.md` (`clients/barebone/src/clock.ts`) | none named | `src/page/view.ts:appFoot` | Both. No choice of clock on screen ("decided 23 October 2026"); the op `clock` and its submit handler are kept for later (see Counts). |
| 312 | This app | "A clock orders what is shown; it never decides what is true." with "?" | kit export `say` | Opens or folds what a timestamp clock says; "To anchor an act on Bitcoin, Anchor it, paid in Damgar." | nothing on MOR | `clients/kit/src/html.ts`, `say` | none named | `src/page/view.ts:appFoot` | Both. |
| 313 | This app | "Test identities only, until MOR is frozen." with "?" and "What is MOR?" | kit export `say` (with `whatIsMor`) | Opens or folds the prototype's note; the link opens the project's site front page. | nothing on MOR | `clients/kit/src/html.ts`, `say`, `whatIsMor` | none named | `src/page/view.ts:appFoot` | Both. |
| 314 | This app | "×" | `data-k-popup="close"` | Closes. | nothing on MOR | `clients/kit/src/dom.ts`, `Popup` | none named | `clients/kit/src/dom.ts:Popup.close` | Both. |

### `Kišib’s panel`

*Table: `Kišib’s panel`, Kišib's own panel drawn in Dub's slot when an identity used through Kišib's runner is to sign (`showPanel`, kit `openSlot`), the program only; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 315 | Kišib’s panel | Kišib's panel, edged "Drawn by Kišib · Dub cannot read or change this frame", showing the act before Kišib signs it | kit export `openSlot` | Lets the person answer Kišib, in Kišib's frame, for any act Dub asks Kišib to sign. | makes: the act Dub asked Kišib to sign, signed by Kišib's runner in its own frame once answered there (as in that act's own row) | `cmips/cmip-runner-draft-2.md` (`src/runner.ts`); `clients/kit/src/dom.ts`, `openSlot` | none named | `src/page/ui.ts:mount` › `showPanel` (the `b.ask` wrapper watching op `runner asking`) | Program only. Framed only from Kišib's origin as the program knows it (`<address>`): "the slot's rule 1". "Money, agreements, relying on another’s act, and keys always ask." |
| 316 | Kišib’s panel | "×" on the frame | kit `openSlot` (its close) | Closes the frame; the request still waits, in Kišib too, for ten minutes; the `status note` offers "Show the panel again" and "Do not sign". | nothing on MOR | `clients/kit/src/dom.ts`, `openSlot` | none named | `src/page/ui.ts:mount` › `showPanel` (`closed`) | Program only. |

### `Close it?`

*Table: `Close it?`, the kit's question before a popup or panel holding typed text is closed by Escape or a tap outside (`askLeave`); read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 317 | Close it? | "Close it" (under "What you typed there is not kept.") | `[data-k-leave-yes]` | Closes what was open; what was typed is lost. | nothing on MOR | `clients/kit/src/dom.ts`, `askLeave` | none named | `clients/kit/src/dom.ts:leave` | Both. The popups' own "×" closes without asking. |
| 318 | Close it? | "Keep writing" | `[data-k-leave-no]` | Returns to what was being written. | nothing on MOR | `clients/kit/src/dom.ts`, `askLeave` | none named | `clients/kit/src/dom.ts:askLeave` | Both. |
| 319 | Close it? | "×" | `[data-k-close]` | Closes the question; what was open stays. | nothing on MOR | `clients/kit/src/dom.ts`, `openConfirm` | none named | `clients/kit/src/dom.ts:openConfirm` | Both. |

### Not a screen of Dub: `Edubba: Collectives › To sign`

*Table: `Edubba: Collectives › To sign`. Dub's page no longer shows these: Dub's README says the Signing tab was removed. Their markup is still in Dub's folder (`src/page/family.ts`: `proposal`, `share`, `leaveRead`, `shareTypeBack`, re-exported by `src/page/view.ts`), and their acts are signed by Dub's own methods. Edubba draws them and handles them (`clients/desk/src/page/parts.ts`, `clients/desk/src/page/ui.ts:memberAction`, `clients/desk/src/ops.ts`). Edubba's side was read only as far as these calls go; read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 320 | Edubba: Collectives › To sign | "Sign it" (under the proposal read as plain text, and "Your signature is an act of yours, public: it binds you to exactly what is read above.") | data-action `accept` | Signs what the proposal names, as read, then answers the proposer. | makes: Agreements signature act (type 1), public, at this identity's relays and where the act was found (for a collective's clone or release, at the collective's homes too); then an Agreements negotiation message (type 18), private, sealed to the proposer, left in its inbox and at this identity's homes, acknowledging it (for a founding or a member change, carrying the public half of a one-time key for this member's share). Where the party is a collective, its signature act is made with this identity's own key | `clients/repo/src/agreements.ts`, `sign`; `clients/repo/src/proposals.ts`, `negotiate`; `clients/grants/src/member.ts`, `signForCollective`, `cosignAsMember` | Agreements rules 4, 47, 58, 60 (named in `src/dub.ts:signProposal`); rule 52 (named in `proposals.ts`) | `src/page/family.ts:proposal` (drawn) → Edubba `memberAction` → op `member accept` → `src/dub.ts:signProposal` | Not a screen of Dub. Dub's piece holds no warning on Agreements; whether Edubba shows one around it was not read. |
| 321 | Edubba: Collectives › To sign | "Decline", then the browser's "Decline it. Your reason, if you like (sent to the proposer, sealed):" | data-action `decline` (and a browser `prompt()`) | Declines the proposal, with the reason typed; Cancel does nothing. | makes: Agreements negotiation message (type 18), private, sealed to the proposer, in its thread, saying it is declined; nothing is signed for the proposal | `clients/repo/src/proposals.ts`, `negotiate` (`DECLINED`) | none named | `src/page/family.ts:proposal` → Edubba `memberAction` → op `member decline` → `src/dub.ts:declineProposal` | Not a screen of Dub. A browser `prompt()` (H90). |
| 322 | Edubba: Collectives › To sign | "Show my share of the chain key, once" | data-action `share` | Opens this member's share of the collective's chain key with its one-time key, checks it against the dealing, and shows its number and 24 words once; three positions are kept to ask back. | reads: the share dealt to this member, sealed to its one-time key | `clients/repo/src/proposals.ts`, `openShare` | none named | `src/page/family.ts:proposal` → Edubba `memberAction` → op `member share` → `src/dub.ts:shareShow` | Not a screen of Dub. Shows key words on screen. Refused while Dub's signing setting is off (`SIGNING_OFF_SAY` names "the identity window", which Dub's page no longer has). |
| 323 | Edubba: Collectives › To sign | "Look for my share" | data-action `lookshare` | Reads the proposals again, looking for the share. | reads: the proposals and answers in this identity's inbox | none | none named | `src/page/family.ts:proposal` → Edubba `memberAction` → op `member proposals` → `src/dub.ts:proposals` | Not a screen of Dub. |
| 324 | Edubba: Collectives › To sign | "I received my share by hand", then the browser's "The share came by hand, shown on the founder’s screen? The one-time key is destroyed: a share sealed to it could never be opened." | data-action `sharehand` (and a browser `confirm()`) | Destroys the one-time key, unused. | nothing on MOR | none | none named | `src/page/family.ts:proposal` → Edubba `memberAction` → op `member sharehand` → `src/dub.ts:shareByHand` | Not a screen of Dub. A browser `confirm()`. |
| 325 | Edubba: Collectives › To sign | "Leave this collective…" | data-action `leave-read` | Reads back what leaving would mean: the collective's agreement in force and the warnings asked before signing; nothing is signed. | reads: the collective's agreement in force and the resignations already published | `clients/grants/src/member.ts`, `collectiveNow` | Agreements rule 70 (named in `src/dub.ts:leaveRead`) | `src/page/family.ts:proposal` → Edubba `memberAction` → op `member leave read` → `src/dub.ts:leaveRead` | Not a screen of Dub. |
| 326 | Edubba: Collectives › To sign | "Sign my resignation" ("Your resignation is an act of yours, public. Nobody else signs it."), then the browser's "Resign from this collective? Your resignation is public, and needs nobody else." | data-action `leave-collective` (and a browser `confirm()`) | Signs the resignation read back, publishes it at the collective's places, and tells the proposer in the founding's thread. | makes: Agreements resignation (type 16), public, naming the agreement, at the collective's places; an Agreements negotiation message (type 18), private, sealed to the proposer | `clients/repo/src/agreements.ts`, `resign`; `clients/repo/src/proposals.ts`, `negotiate` (`RESIGNED`) | Agreements rule 70 (named in `src/dub.ts`); rule 37a (named in `clients/repo/src/agreements.ts:resign`) | `src/page/family.ts:leaveRead` → Edubba `memberAction` → op `member leave` → `src/dub.ts:leaveCollective` | Not a screen of Dub. A browser `confirm()`. |
| 327 | Edubba: Collectives › To sign | "I have written share N and its 24 words down" | data-action `share-written` | Hides the words and asks three of them back. | nothing on MOR | none | none named | `src/page/family.ts:share` → Edubba `memberAction` (draws `shareTypeBack`) | Not a screen of Dub. |
| 328 | Edubba: Collectives › To sign | "Three words of your share": "Word N" boxes, "Check them" | `form.share-back` (its submit; inputs `w…`) | Checks the three words typed back; only then is the one-time key destroyed. | nothing on MOR | none | none named | `src/page/family.ts:shareTypeBack` → Edubba (submit, `form.share-back`) → op `member shareback` → `src/dub.ts:shareConfirm` | Not a screen of Dub. The form has no `id`: a class only. |

## Counts

The script is `reports/dubweb/prep/count.py` of the branch `claude/dubweb-prep-prompts`, fetched at its commit `2fc24cd4e15a579e58112ca6d899b2ed50f166b5` (the branch's head when this file was written; the bytes run are the same as that commit's). It was run from the repository's root on this file as committed:

```text
python3 -I count.py reports/dubweb/prep/inventory-dub.md clients/dub
```

Its whole output:

```text
inventory: reports/dubweb/prep/inventory-dub.md
rows: 328
     6  command line
     2  For testing only
     3  Pair this browser
    15  Identity
     2  The chain key’s words
     3  Three of the chain key’s words
     5  status note
     2  reminder line
     6  top bar
     4  a signing key changed elsewhere
    25  Public
     2  name suggestions
     2  Contacts (beside a field)
    41  act card (kit)
     4  Follow: add to contacts
     4  Nickname…
     3  Mute
     3  Open what it answers
     1  Why it’s valid
     3  Rely on it
     6  Anchor it
     4  Correct it
    15  Tip / Buy / Pay
     2  Ask Damgar
     2  Withdraw the price tag
     2  Withdraw the publication
     1  Why the picture can’t be withdrawn
     2  Confirm: it was kept
     3  Contest it…
     9  profile
    12  Contacts
     2  Publish whom X follows
    15  Private
     4  + A new conversation
     6  + Ask to be paid
    11  Notes
     3  Retire
     4  Purchases
    11  identity panel
    10  Its settings
     3  Name
     5  Relays
     3  Words
     3  Line and homes
    10  A lane from Damgar
     5  A collective under it
     6  Rules I follow
     3  Remove from Dub…
     2  Make one
     2  Bring one
     6  Use one from Kišib
     6  This app
     2  Kišib’s panel
     3  Close it?
     9  Edubba: Collectives › To sign

code: clients/dub/src/page/*.ts, read as text, never run
<button occurrences: 141
distinct data-action values: 66; built at run time: 0
distinct <form id> values: 24
commands in src/cli.ts: 5
data-* attribute names (occurrences): action (86), answers (1), answers-signer (1), append (2), conv (1), copy-text (2), corrects (1), digest (2), film (1), film-signer (1), filter (3), fold (9), id (21), k-add (1), k-answered (1), k-back (2), k-count (3), k-item (2), key (3), kind (1), latest (1), leave (1), note (1), note-draft (1), payment (1), positions (1), post (4), publication (2), recording (1), recording-signer (1), relays (1), repost (1), reposter (1), sealed (1), sealed-media (1), sealed-seller (1), seller (2), service (1), signer (2), tab (3), text (1), thread (12), vow (4)

data-action: 66 in the code, 66 named in the inventory

<form id>: 24 in the code, 24 named in the inventory

cli commands: 5 in the code, 5 named in the inventory

hyphenated names in backticks in the inventory that are no data-action, form id, command or data-* name of the code (look again, or they are something else):
  buy-owners
  copy-act
  copy-id
  copy-link
```

a count is not a check: it says how much was looked at, never that a row is right.

**What the output says, and what it does not.**

- The script finds a value "named" wherever its letters stand in this file, in a row or not. Short values (`at`, `cc`, `use`, `back`, `tip`, `copy`, `feed`) are found named whatever their rows. So each of the 34 data-actions Dub's own page draws, its 21 forms and the program's 5 commands was also looked for, by a script of this session, as a Handler cell of its own (data-action `…`, form `…`, command `…`): each has one. That too is a count, not a check.
- **Run on the tables alone**, before this section was written, the script listed three data-actions as not named in the inventory: `hide-carry`, `untip`, `vow-confirm`. They are named now only here, and have no row, for the reason below.
- **The 24 data-actions with no row.** The script counts every data-action in `clients/dub/src/page/*.ts`, `src/page/family.ts` included. `family.ts` is Dub's page from before the kit. Of what it exports, five pieces are drawn by anyone: Edubba's `proposal`, `share`, `leaveRead`, `shareTypeBack` and the label `SIGNING_LABEL` (their eight data-actions are rows of the last table). Its other drawers (`identityWindow`, `current`, `app`, `people`, `followedList`, `post`, `msg`, `tipForm`, `sellForm`, `vowsBought`, `carry`, `words`, `typeBack`, `top`, `pairing`, `spent`, `paymentsHere`, `lanesHere`, `sealedBox`, `vowBox`, and their helpers) are called by none of those five and imported by no app's code: `src/page/view.ts` re-exports `STYLE` and `post` beside the five, and no app imports them. So these data-actions, found only in those drawers, are on no screen: `answer`, `back`, `buy`, `buy-vow`, `call`, `carry`, `copy`, `copy-text`, `feed`, `follow`, `forget`, `hide-carry`, `leave`, `mute`, `pick`, `reply`, `repost`, `tip`, `unfollow`, `untip`, `use`, `vow-confirm`, `window`, `withdraw`. Six more data-actions of those drawers (`abandon`, `address`, `code`, `unmute`, `unpair`, `written`) are drawn by the live page as well, and are its rows. Where the live page offers the same thing (reply, repost, tip, buy, follow, mute), it does so through the kit's menus, rows of `act card (kit)`. The README says `family.ts` keeps the family's base `STYLE` and the Signing tab's pieces; the code wins: it keeps these old drawers too, and no other app takes `STYLE` from it.
- **The forms.** Of the 24 form ids the script finds, 21 are drawn by the live page and have rows. Two of them, `post` and `message`, the script finds only in `family.ts`'s old drawers: the live page draws both through the kit's `typingBox`, which writes the `id` it is given, so they are rows of `Public` and `Private`. One, `sell`, has no row: it is in `family.ts`'s `sellForm` alone, the "Seal a post with a price" the README lists as removed (decided). `src/page/ui.ts` also has a submit case for a form `clock` that nothing draws (#311).
- **The commands** are read from `case '…'` in `src/cli.ts`: `open`, `run`, `stop`, `check`, `words`, each a row of `command line`, beside the help printed for anything else.
- **The hyphenated names it lists** are menu keys of the kit's two menus, which Dub gives the kit (`attachCards`) and which are neither data-actions nor data-* names of Dub's page: `copy-id`, `copy-link` (the signer's menu), `copy-act` and `buy-owners` (the act's menu). They are written as `src/page/ui.ts` writes them.
- The `<button` count and the data-* names include `family.ts`'s old drawers, and leave out the kit's own markup (its menus, pop-ups, panels and dialogs), whose buttons are rows here wherever Dub's screens show them.
- The script counts no act, no op, no cMIP and no Module: those columns are read, not counted.

## Open

The rows whose act, cMIP or core rule could not be told by reading, each with what was looked at.

1. **Correct it, offered on one's own sent message** (#96, #145). The act's menu offers "Correct it" on one's own acts (`a.own`), messages sent from here among them, whose card carries the message's key as its ID. `src/dub.ts:correct` follows the act (`followRef([id, me.id])`) and signs a public Text act naming it first. Whether a private message can be followed so, and so whether a public correction naming a private message would be signed, could not be told without running. Looked at: `src/page/ui.ts` (the card's menu items, `choose`), `src/dub.ts:correct`, `clients/genesis/src/lookup.ts`.
2. **What "Rules I follow" changes** (#290–#295). The screen says that until a rule is followed, what others did under it is shown unknown and Dub signs nothing under it (Development rule 10, as the kit names it). The README's reading of H93 says this holds for money only, and that for people, names, corrections, collectives and notes Dub records the approval but does not yet hide acts or refuse to sign. Which of the two the code does, rule by rule, was not followed. Looked at: `clients/kit/src/html.ts:rulesPart`, `clients/kit/src/engine/rules.ts`, `src/dub.ts:rules` and `approveRules`, the README.
3. **A collective under it › Add it under this identity** (#287). The acts read to find the collective's agreement in force and its area are those `collectiveNow` and `areaReaching` read (`clients/grants/src/member.ts`): taken from their names and from `src/dub.ts:collectiveAdd`'s comment, not followed inside them.
4. **Kišib's runner** (#307, #315). What `src/dub.ts:runnerTake` reads of the identity, and how each act Dub asks Kišib to sign is sent and answered (`src/runner.ts`: `signer`, `asking`), were read from comments and names only.
5. **A profile, on opening** (#174). "Since when" is the Dubsar clock's stamp on the identity's genesis, as the README says; which acts `src/dub.ts:profile` reads for it, and for the line of trouble, was not followed.
6. **Why it's valid** (#91, #133). The lines on authority ("signed under a grant", on whose authority) come from grants read by helpers outside Dub; which acts they read was not followed. Looked at: `src/dub.ts:why` (`followRef`, `describeAct`, `lookUp`, `standingWords`).
7. **Paying under the lane** (#153, #160, #283). The acts are those Damgar's code signs inside Dub (`clients/damgar/src/damgar.ts`: `payUnderLane`, "the invoice request signed under it and sent; the answer, then the claim"; `paid`, the proof checked by the rail Module, then the claim): read from its comments and from `clients/damgar/src/messages.ts`'s types, not followed through Damgar's engine (`engine.payments`).
8. **The anchoring cMIP's draft** (#139, #141). `src/dub.ts` names draft 5; `clients/ummia/src/anchor.ts`, whose code it calls, and Damgar's list of texts (`clients/damgar/src/specs.ts`) name draft 7; `cmips/` holds draft 8.
9. **The runner cMIP's draft** (#35, #36, #303–#308, #315, #316). `src/runner.ts` names draft 2 (section 8); `src/money.ts` and the README name draft 3; `cmips/` holds draft 6.
10. **The money messages cMIP's draft** (#141, #151, #152, #154, #220, #282). The code hashes the draft 4 test value (`MESSAGES_SPEC`, `clients/damgar/src/specs.ts`), which Damgar's list of texts files under draft 5; `src/money.ts` names draft 2 for the lane request; `src/dub.ts:byHand` cites draft 5, section 8; `cmips/` holds draft 6.
11. **The website cMIP's draft** (#49). The feed is read by `clients/site/src/feed.ts`; `clients/site/src/specs.ts` hashes a draft 2 test value; `src/dub.ts`'s comments name drafts 6 and 8; `cmips/` holds draft 12.
12. **Every rule number** in the column "Core text and rule (MOR-REV)". Each is written as the code's comment gives it, some naming an older draft ("Envelopes draft 9, rule 20", "Money draft 10, rule 7"). None was read in `spec/` at MOR-REV: each is to be checked there before its row is relied on.
