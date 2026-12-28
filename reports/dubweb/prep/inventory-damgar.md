# Damgar: the feature inventory, screen by screen

DubWeb, of the Dubsar Suite, preparation wave of 27 December 2026 (`docs/plan.md`, wave 0). Read from the code of this repository's `main` at `82b7be4`, which builds on MOR's core at the commit `MOR-REV` names (`1b977624`). **Read, not run**: nothing of the app was built or started. The rows are not matched against MOR's removal list: that is done later, at the pin.

## Plain words first

**What Damgar is.** Damgar is the suite's money app that holds no wallet. It reads the money acts that people and other apps send an identity, says each one in plain words, signs what the person approves (a request to be paid, an invoice request, a payment claim, a receipt, a debt, a lane, a payee pointer) and keeps the account; the money itself moves only in the person's own wallet, on test networks only. It runs as a program on the person's computer, its page paired to it (`src/server.ts`, `src/cli.ts`), and as a web client for testing only (`src/web/`), which keeps its keys in the browser and has no pairing, no node link, no chain and no Kišib.

**Its screens**, in the order a person meets them:

- the command line, then Pair this browser (program only);
- First, an identity, with its three ways in, then Rules I follow (first use);
- the four tiles, with the top bar on every screen after them;
- Waiting: To pay, To receive, For a collective, + Paste an act to sign, To the vault;
- Account: Summary, Payments, Shared deals, Under the lanes, Anchors;
- Lanes: Asked, In force, Damgar’s own, Ended;
- Settings: Where you are paid, Rules I follow, Homes and relays, Every step by hand;
- the identity panel, its menu, and each pop-up these open;
- Contacts, and the contacts list beside a field that takes an ID;
- the act card (kit), its two menus, and each pop-up they open;
- the kit's pieces found on every screen: short IDs, names, layers, notes, and the warning when a signing key changed elsewhere;
- Kišib’s panel and Damgar's panel inside another app's window (program only);
- the web client's banner (web client only).

**How many rows.** The tables hold 236 rows, on 51 screens, one table each. The script's own count is under Counts.

**What could not be followed to its act, and why.**

- What Kišib's panel shows and signs, for an identity used through Kišib's runner: the panel is Kišib's own page, in a frame Damgar cannot read, and Kišib is not inventoried here. The act asked for is the one in the row that asked; who signs it, and what the person sees then, is Kišib's.
- What the app that wakes Damgar shows around Damgar's panel (Ask Damgar): that app's code, not Damgar's.
- What the browser's own wallet does (Pay with your browser’s wallet), and the wallet that Open in wallet opens: outside MOR.
- Which timestamp text judges the clock for lanes: the code names the grant limits cMIP, 3.1, with no draft, and the stamps are judged in `clients/grants/`, not followed.
- The core rules the code names in older drafts (Agreements drafts 15 and 17; Money drafts 8, 9 and 10) were looked up at `MOR-REV` by their numbers only.
- Six operations that no page button reaches: `pay tag`, `confirm purchase`, `leave` and `runner unpair` (in `ops.ts`), and the program's own `code` and `unpair` (in `server.ts`). Dub calls `confirmPurchase` on Damgar's engine, Damgar's tests call `pay tag` and `confirm purchase`, and nothing found calls the other four. They have no row.

Each is in Open, with what was looked at.

**What happens without a button.** After most actions the page asks for the state (`state`), which reads Damgar's line at the identity's homes and first sends again any private act still waiting to reach them (`sendWaiting`). While To pay or To receive is open and nothing is being typed, the page looks for what arrived every 20 seconds (`look`); a look may answer and sign by itself, under Damgar's own lanes (rows #38 and #108). Every identity drawn without its names has them asked (`names`).

### How to read the tables

- **Code.** Paths are under `clients/damgar/src/` unless they begin with `clients/`, `modules/` or `wasm/`. `damgar.ts:bring` is the method `bring` of the class `Damgar`. `page/ui.ts:mount (click)` is the click listener inside `mount` (likewise `(submit)`, `(change)`); it sends an operation by its name (`'bring'`, `'sign draft'`) through `ops.ts:run`: in the program to `server.ts`, the request signed by the paired browser; in the web client within the page (`web/app.ts`).
- **Places.** “The homes” are the identity's homes; “the relays” are those of Settings › Homes and relays; “the inbox” is the one the recipient's routes name; “the local store” is the program's folder (`~/mor-damgar`: `identity.json`, `settings.json`, `keys.json`, `book.json` for each identity), or the browser's IndexedDB in the web client. Private means sealed; public means in the clear.
- **Types**, as the code names them: Identity genesis 0, rotation 1, routes 3, witness 15; Envelopes keyDelivery 1, encryptionKey 4; Money pointer 0, obligation 1, receipt 2, claim 3, price tag 5; Agreements signature 1, split 8, grant 9, revocation 10, negotiation 18; the money messages cMIP's draft 1, request 2, invoiceRequest 3, answer 4, laneRequest 5, sale 6; the accepted cMIP's published list 0 and sealed list 1; the people cMIP's sealed list.
- **Core text and rule (MOR-REV).** `spec/` holds Identity draft 16 (`spec/MIR-identity-draft-16.md`), Envelopes draft 12 (`spec/MIR-envelopes-draft-12.md`), Money draft 14 (`spec/MIR-money-draft-14.md`), Agreements draft 24 (`spec/MIR-agreements-draft-24.md`) and Development draft 12 (`spec/MIR-development-draft-12.md`). A rule the code names with no draft is given at the draft `spec/` holds, marked “named” with where; a rule the code names in an older draft is given as the code names it. Each number was looked up in `spec/` and its heading fits what the code does there: Identity rules 4, 10, 11 and 35; Money rules 1, 2, 3, 5, 7, 11, 15, 17, 18, 20, 24 and 29; Agreements rules 13, 15, 16, 56 to 60, 73, 76 and 80; Development rule 10. Nothing more was checked. Where the code names no rule, the layer and type of the act are given.
- **Notes.** “Program only” marks what the web client lacks; everything else is in both. `<address>` stands for every address or port the code or the README shows.

## The screens

### command line

*The commands of `src/cli.ts`, typed once in a terminal to make the app, then used by the app itself (program only): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 1 | command line | “open”, with “[--dir DIR] [--port N] [--regtest RUN_DIR]” | `open` | Starts the program if it is not running, and opens its page in the browser, paired by a one-time link; with `--regtest`, remembers which regtest network to follow for on-chain payments. | nothing on MOR | `clients/desk/src/launch.ts` (`openProgram`); `chain.ts` (`rememberRegtest`) | none named | `cli.ts:main` → `clients/desk/src/launch.ts:openProgram` | Program only. The launcher asks the running program for a pairing code and opens the page at `<address>` with it (row #6). |
| 2 | command line | “run”, with “[--dir DIR] [--port N] [--regtest RUN_DIR]” | `run` | Runs the program in the foreground: it serves the page and answers its requests, each signed by a paired browser under the domain line “MOR Damgar, version 1”. | nothing on MOR | `server.ts` (`serve`); `chain.ts` (`chainFrom`) | none named | `cli.ts:main` → `server.ts:serve` | Program only. The folder is `~/mor-damgar` unless `--dir` names another; the address and port: `<address>`. With `--regtest`, Damgar follows that network's btcd node, trusted and said so (`chain.ts`: the on-chain rail Module's client conformance 6, as the code names it). |
| 3 | command line | “stop”, with “[--dir DIR]” | `stop` | Stops the running program. | nothing on MOR | `clients/desk/src/launch.ts` (`stopProgram`) | none named | `cli.ts:main` → `clients/desk/src/launch.ts:stopProgram` | Program only. |
| 4 | command line | “check URL [--built DIR]” | `check` | Fetches each file of the web client from the address given and compares it, byte for byte, with the release in `built/`; prints “SAME: … serves the release (…)”, or one “DIFFERS” line for each file that is not. | nothing on MOR (reads the web client's files where they are served) | `web/released.ts` (`WEB_FILES`, `BUILT`) | none named | `cli.ts:check` | Program only. It ends with exit code 1 when a file differs. |
| 5 | command line | the help, for no command or any other word | `default` (of the `switch`) | Prints what each command does, under “TEST IDENTITIES AND TEST NETWORKS ONLY, until MOR is frozen. No real money.” | nothing on MOR | none | none named | `cli.ts:main` | Program only. The help names the page's address and its default port: `<address>`. |

### Pair this browser

*The program's page before this browser is paired (`page/app.ts`, `page/view.ts:pairing`; program only): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 6 | Pair this browser | the page, opened by the app with its one-time link | `#pair=` (read by `start`) | Pairs this browser by itself, with the code in the link, then opens Damgar. | nothing on MOR (the pairing is kept by the program, in `access.json`) | `clients/desk/src/page/api.ts` (`Client`); `clients/desk/src/page/keystore.ts` (`loadKey`) | none named | `page/app.ts:start` → `server.ts:serve` (its request `pair`) | Program only. The browser makes and keeps its own Ed25519 key, which signs every request after. Where it cannot (not on the machine itself nor over https; no Ed25519), a note says why and nothing opens. |
| 7 | Pair this browser | “Pair”, beside a code “XXXXX-XXXXX-XXXXX-XXXXX” | `pair` (form), its field `#pair-code` | Pairs this browser with a code the program gave; a refusal is said below it (`#pair-status`). | nothing on MOR | as #6 | none named | `page/app.ts` (its submit listener) → `server.ts:serve` (its request `pair`) | Program only. The page says: “Open it with the app (it pairs by itself), or enter a code the program gave.” |

### First, an identity

*The first screen while no identity is in use (`page/view.ts:firstScreen`, `bringForm`, `makeForm`, `makeWords`, `runnerForm`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 8 | First, an identity | “Make one” | `data-add="make"` | Shows, below, the form to make a new identity. | nothing on MOR | none | none named | `page/ui.ts:mount (click)` → `addPart` → `page/view.ts:firstScreen` | |
| 9 | First, an identity | “Bring one” (the part shown first) | `data-add="bring"` | Shows the form to bring an identity by its ID and its signing key's words. | nothing on MOR | none | none named | as #8 | |
| 10 | First, an identity | “Use one from Kišib” | `data-add="kishib"` | Shows how Damgar stands with Kišib's runner on this computer, and the identities Kišib lets Damgar use. | nothing on MOR (asks Kišib's runner: `runner`) | the Dubsar runner cMIP: `clients/dub/src/runner.ts`, whose header names `cmips/cmip-runner-draft-2.md`; `damgar.ts` names its draft 3 | none named | `page/ui.ts:addPart` → `runnerPart` → `damgar.ts:runnerState` | Program only: disabled in the web client. |
| 11 | First, an identity | “Contacts”, beside “Its ID (mid1…, or its hexadecimal)” | `data-k-pick-for="id"` | Opens the contacts list beside the field, to fill it (row #186). | reads: the contacts list (`contacts`) | `cmips/cmip-people-draft-2.md` | none named | `clients/kit/src/ids.ts:contactsButtonFor`, `attachContactsButtons` | With no identity in use yet the list is empty: `contacts` answers “No identity in use”. |
| 12 | First, an identity | “Bring it”: its ID; “Its signing key: its 24 words, or its string (morsk1…), as you wrote it down”; “An address where it is found (one of its homes)”; relays, if it names none | `bring` (form) | Checks the words against the ID, reads the identity where it is found, and keeps it here with its key; then shows its ID whole, with Copy ID and Share your ID link. | reads: its chain, its routes and its encryption key, at the address given; nothing published | `modules/module-identity-carry-words-draft-2.md` (`modules/carry/src/carry.ts`, `fromWords`); `modules/module-signing-key-string-draft-1.md` (`modules/carry/src/string.ts`); `clients/dub/src/carryin.ts` (`lookCurrent`, `servedChain`, `carriedKey`) | Identity draft 16, rule 35 (named where it is brought: Damgar keeps its own line, `LINE_SAY`) | `page/ui.ts:mount (submit)` → `damgar.ts:bring` | In the web client the key is kept in the browser: the banner's first risk. The address field's placeholder is an address: `<address>`. |
| 13 | First, an identity | “Make it”: “Its homes, one per line”; “Its relays, one per line” | `make` (form) | Checks that each home answers as a home (it declares an operator), makes a new chain key, and shows its 24 words once; nothing is published yet. | reads: each home's own information (its operator), at the addresses typed | `clients/dub/src/chainwords.ts` (`newChainKey`); `clients/genesis/src/identity.ts` (`TestIdentity.create`) | none named | `page/ui.ts:mount (submit)` → `damgar.ts:make` | The chain key is not kept: only its seed, in memory, to check the words typed back. |
| 14 | First, an identity | “Publish it”, under “Its chain key’s words”: three of them typed back | `make-confirm` (form) | Checks the three words, then publishes the new identity and keeps it here; then shows its ID whole. | makes: Identity genesis (0), routes (3) and Envelopes encryptionKey (4), public, at its homes; its chain acts also put at the relays | `clients/genesis/src/identity.ts` (`publishGenesis`, `publishRoutes`, `publishEncryptionKey`) | Identity layer, genesis 0 and routes 3; Envelopes layer, encryptionKey 4 (no rule named) | `page/ui.ts:mount (submit)` → `damgar.ts:makeConfirm` | “Write them on paper, in order, now. They are shown once”. |
| 15 | First, an identity | “Ask Kišib to pair” | `runner-pair` | Asks Kišib's runner on this computer to pair with Damgar, and shows the code to compare when approving it in Kišib (Runner, Apps). | nothing on MOR | the Dubsar runner cMIP, as #10 | none named | `page/ui.ts:mount (click)` → `damgar.ts:runnerPair` | Program only. |
| 16 | First, an identity | “I approved it in Kišib” | `runner-look` | Reads the pairing again, with the identities Kišib lets Damgar use. | nothing on MOR | as #10 | none named | `page/ui.ts:mount (click)` → `runnerPart` → `damgar.ts:runnerState` | Program only; shown while Kišib has not yet approved. |
| 17 | First, an identity | “Use it here” (“Use it”, where Damgar holds it already) | `[data-runner-take]` | Uses an identity Kišib's runner holds, Damgar holding none of its keys: every money act then asks in Kišib's panel (row #231). | reads: its chain, its routes and its encryption key, at its homes (`lookUp`, `servedChain`) | the Dubsar runner cMIP (its 3.2, as the code names it) | Identity draft 16, rule 35 (named, `LINE_SAY`) | `page/ui.ts:mount (click)` → `damgar.ts:runnerTake` | Program only. Refused where its homes disagree about its keys (contested), or where Kišib still holds an older signing key. |
| 18 | First, an identity | “?” beside “Kišib keeps the identity’s signing key on this Mac; Damgar holds none.” | `say` (kit export) | Opens the plain words: pairing starts here, is approved in Kišib, and Kišib's panel appears inside Damgar's window. | nothing on MOR | none | none named | `page/view.ts:runnerForm` | Program only. |

### Rules I follow (first use)

*The first-use step, once an identity is in use (`page/view.ts:acceptScreen`, `acceptList`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 19 | Rules I follow (first use) | one checkbox for each specification: its name, kind and draft, what it does, what Damgar does with it, its text, “not used by Damgar yet” where Damgar does not use it, what it needs | `name="accept"` (checkboxes) | Chooses the rules to follow: Damgar reads, checks and signs only under those. | nothing on MOR until saved | the texts `specs.ts` lists: `cmips/cmip-payment-draft-3.md`, `modules/module-lightning-rail-draft-3.md`, `modules/module-onchain-rail-draft-3.md`, `cmips/cmip-split-draft-3.md`, `cmips/cmip-conversion-draft-3.md`, `cmips/cmip-anchoring-draft-7.md`, `modules/module-bitcoin-clock-draft-3.md`, `cmips/cmip-money-messages-draft-5.md`, `cmips/cmip-grant-limits-draft-1.md`, `modules/units-bitcoin-draft-1.md` | Development draft 12, rule 10 (named: an act under a rule not followed is shown unknown) | `page/view.ts:acceptList` | Some texts listed are not the drafts the code names elsewhere (Open). |
| 20 | Rules I follow (first use) | “Add these to my list” | `accept` (form) | Saves the rules ticked into the identity's own list, which every app holding the identity reads; then opens Damgar. | makes: the accepted cMIP's sealed list (1), private, sealed to the identity itself, left at its homes (`leaveAtHomes`); reads: its latest version at the homes first, merged | `cmips/cmip-accepted-draft-1.md` (`accepted.ts`) | the accepted cMIP's own type 1; Development draft 12, rule 10 (named) | `page/ui.ts:mount (submit)` → `damgar.ts:setAccepted` | Where it cannot be sealed (no encryption key held, or Kišib does not let Damgar open what is sealed to the identity), it is kept in Damgar only, and that is said. |
| 21 | Rules I follow (first use) | “In Damgar only” | `data-in="here"` (a submit of form `accept`) | Keeps the rules ticked in Damgar's own settings only. | nothing on MOR (the local store) | none | Development draft 12, rule 10 (named) | as #20 | |
| 22 | Rules I follow (first use) | “Later” | `accept-later` | Opens Damgar without choosing: every money act under a rule not followed is shown unknown, and Settings › Rules I follow is there at any time. | nothing on MOR | none | Development draft 12, rule 10 (named) | `page/ui.ts:mount (click)` → `damgar.ts:acceptLater` | |
| 23 | Rules I follow (first use) | “← Another identity” | `first-back` | Goes back to the first screen, no identity in use. | nothing on MOR | none | none named | `page/ui.ts:mount (click)` → `damgar.ts:firstBack` | The identity stays held: it is in the identity panel. |
| 24 | Rules I follow (first use) | “?” beside “Damgar signs only under what you accept here; anything else is shown unknown, never signed.” | `say` (kit export) | Opens the plain words: every money act names the specifications it follows; the choice is sealed to the identity and kept at its homes. | nothing on MOR | none | none named | `page/view.ts:acceptScreen` | |

### the four tiles

*Damgar's home, and the top bar that every screen after it carries (`page/view.ts:home`, `topBar`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 25 | the four tiles | “Waiting”, with three danger marks: “Payments to read, sign and pay in your wallet; invoices to make, receipts to sign; one pasted by hand; to the vault.” (when something waits: “To sign: … · to pay: …. Each read in plain words before you sign; paid only in your own wallet.”) | `data-k-tile="waiting"` | Opens Waiting, at To pay. | nothing on MOR by itself (its part reads: row #35) | `clients/kit/src/html.ts` (`tiles`) | none named | `page/ui.ts:mount (click)` → `draw` | |
| 26 | the four tiles | “Account”, with one danger mark: “In, out, pending, owed. Per unit, never summed across units. What other apps paid under their lanes.” | `data-k-tile="account"` | Opens Account, at Summary. | nothing on MOR by itself (row #83) | as #25 | none named | as #25 | |
| 27 | the four tiles | “Lanes”, with two danger marks: “What each app may pay without asking: a cap per act, a cap in all, kinds, an expiry.” | `data-k-tile="lanes"` | Opens Lanes, at In force. | nothing on MOR by itself (row #97) | as #25 | none named | as #25 | |
| 28 | the four tiles | “Settings”, with two danger marks: “Where you are paid (the vault set in Kišib), the rules you follow, homes and relays, every step by hand.” | `data-k-tile="settings"` | Opens Settings, at Where you are paid. | nothing on MOR by itself (row #115) | as #25 | none named | as #25 | |
| 29 | the four tiles | “?” beside “Test identities and test networks only, until MOR is frozen. No real money” | `say` (kit export) | Opens the plain words: in the program, that Damgar holds no wallet and no node and keeps its keys in software in its folder; in the web client, that the banner says its risks. | nothing on MOR | none | none named | `page/view.ts:home` | The words differ between the program and the web client. |
| 30 | the four tiles | “What is MOR?” | `[data-k-mor]` (kit `whatIsMor`) | Opens the suite's front page in a new tab (`<address>`). | nothing on MOR | `clients/kit/src/html.ts` (`whatIsMor`) | none named | `page/view.ts:home` | Also in the web client's banner (row #236). |
| 31 | the four tiles | “Contacts”, top left, on every screen from here on | `data-k-open="contacts"` | Opens the Contacts panel (rows #173 to #178). | reads: the contacts list, the people cMIP's sealed list, at the identity's homes (`contacts`) | `cmips/cmip-people-draft-2.md`, its section 3 (`clients/kit/src/engine/people.ts`) | none named | `clients/kit/src/ids.ts:attachContacts` → `damgar.ts:contacts` | |
| 32 | the four tiles | Damgar's mark, titled “The four tiles” | `home-tiles` | Goes back to the four tiles. | nothing on MOR | none | none named | `page/ui.ts:mount (click)` | |
| 33 | the four tiles | the tabs “Waiting” (with how many wait to sign and to pay), “Account”, “Lanes”, “Settings” | `[data-tab]` | Moves to another tile, at its first part. | nothing on MOR | none | none named | `page/ui.ts:mount (click)` → `draw` | Shown once a tile is open, not on the four tiles themselves. |
| 34 | the four tiles | the identity in use, top right, titled “Identities” (or the collective acted for) | `data-k-open="identity"` | Opens the identity panel (rows #134 on). | nothing on MOR (the state already read) | `clients/kit/src/html.ts` (`meButton`) | none named | `page/ui.ts:mount (click)` → `openIdentityPanel` | |

### Waiting › To pay

*Waiting's first part: each thing waiting is an act card (kit) with its two menus, its acts below it (`page/ui.ts:partHtml`, `itemCard`, `paymentCard`; `page/view.ts:itemActs`, `anonymousOption`, `openInWallet`, `payment`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 35 | Waiting › To pay | “To pay”, in Waiting's column (where Waiting opens) | `data-k-col="to-pay"` | Shows what waits to be signed and paid: drafts other apps put on MOR, sealed to you; what you pasted; requests others sent; payments to pay in your wallet. | reads: the local store (`to sign`, `pay`) | none | none named | `clients/kit/src/dom.ts:attachColumn` → `page/ui.ts:partHtml` → `damgar.ts:toSign`, `damgar.ts:pay` | Each card has the kit's two menus (rows #187 to #201). |
| 36 | Waiting › To pay | “← Back”, on a phone | `data-k-back="column"` | Brings the column back. | nothing on MOR | `clients/kit/src/html.ts` (`opened`) | none named | `clients/kit/src/dom.ts:attachColumn` | The same in every tile's column. |
| 37 | Waiting › To pay | “?” beside “Each payment read in plain words, signed here, paid in your own wallet, its proof pasted back.” | `say` (kit export) | Opens the plain words. | nothing on MOR | none | none named | `page/ui.ts:partHtml` | |
| 38 | Waiting › To pay | “Look again” | `look` | Looks for what arrived for the identity, files each thing, and does by itself what Damgar's own lanes allow (row #108); then reads the state again. | reads: sealed acts at the homes, at the inbox and at the relays: money messages (drafts, requests, invoice requests, answers, lane requests), Money acts (claims, receipts, obligations), Agreements splits (8), Envelopes key deliveries (1); each judged by who may sign it (`reach`, `authorityOf`) | `cmips/cmip-money-messages-draft-5.md` (`messages.ts`); `clients/grants/src/grant.ts` (`authorityOf`) | Agreements draft 24, rule 80, and Money rule 7 (the code names Money draft 9), named for an act signed under a lane | `page/ui.ts:refresh` → `damgar.ts:look` | The same look runs every 20 seconds while To pay or To receive is open and nothing is typed. Nothing is done by itself while Every step by hand is on. |
| 39 | Waiting › To pay | “Sign it”, on “A payment to make” | `sign draft` (built at run time by `btn`) | Signs the payment's invoice request and sends it, sealed, to the payee (or to its split service, or, where a collective's pointer names one member's own wallet, to that member); its invoice or address comes back here, to pay. | makes: money messages invoiceRequest (3), private, sealed to the payee, at its inbox, its locked act also left at one's homes; the commitment and its salt kept in the local store | `cmips/cmip-money-messages-draft-5.md`; `cmips/cmip-payment-draft-3.md` (step 1, the commitment, as `specs.ts` lists it); `wasm` `moneyChoose` (the payment cMIP's “Choosing where to pay”, as `route` names it) | Money draft 14, rules 1, 3 and 5 (named in `route`, for where the payment goes and on which rail); Money draft 14, rules 17, 18 and 24, and Agreements draft 24, rules 15 and 16 (named in `bind`, for who is paid); Money draft 10, rule 7, as `route` names it, for a collective's pointer; Identity draft 16, rule 35 (named in `deliver`, for the locked act left at one's homes) | `page/ui.ts:mount (click)` → `damgar.ts:signDraft` → `bind`, `deliver` | A tip naming a post under a deal between separate people follows the deal itself (the money messages cMIP, draft 5, 8, as the code names it); where the payee's agreement names a split service, that service answers and receives the claim (the money messages cMIP, draft 4, 4.4, as named). |
| 40 | Waiting › To pay | “Sign it”, on “A payment for an anchor” | `sign draft` | Signs the invoice request for an anchoring service's tier; the anchor's ticket comes with its answer. | makes: money messages invoiceRequest (3), private, sealed to the anchoring service, at its inbox, fulfilling the tier's price tag | `cmips/cmip-anchoring-draft-7.md`; `cmips/cmip-money-messages-draft-5.md` | Money draft 14, rule 18 (named: “anchoring draft 7, Money rule 18”) | as #39 | Drafts of this kind come from Edubba, Ummia or Dub, or from Anchor it here (row #217). |
| 41 | Waiting › To pay | “Sign it”, on “A purchase to confirm” | `sign draft` | Signs in public your claim of a payment already made, acknowledging what you bought, so its sale reads confirmed for anyone who looks. | makes: Money claim (3), public, at one's relays and homes and at the payee's route hints (`publishPublic`) | `wasm` `moneyPayload` | Agreements draft 24, rule 13 (named in the card's words for this draft, `readDraftItem`, and where a purchase is confirmed) | as #39 | |
| 42 | Waiting › To pay | “Sign and send the request”, on “A request to send” | `sign draft` | Signs a request to be paid and sends it, sealed, to the one asked; their Damgar offers them to pay it, or to accept it as a debt. | makes: money messages request (2), private, sealed to the payer, at its inbox, naming one's payee pointer in force; reads: that pointer, at one's outbox, homes and relays | `cmips/cmip-money-messages-draft-5.md` | Money layer, pointer 0 (named in it); Identity draft 16, rule 35 (named in `deliver`) | as #39 | Refused while one has no payee pointer: “say where you are paid, in Settings, before asking to be paid.” |
| 43 | Waiting › To pay | “Pay without your name” › “Pay as a fresh identity”, beside “Sign it” on a payment | `[data-anon]` | With “Sign it”, the payment is signed by a fresh identity made for it alone; its keys are kept here, so a refund owed to it can be claimed. | makes: the fresh identity's genesis (Identity 0, naming itself as its home), routes (Identity 3, naming one's relays) and encryption key (Envelopes 4), public, left where it signs; the invoice request (3), signed by it | `cmips/cmip-payment-draft-6.md` (named: its genesis delivered with its claim) | Identity draft 16, rule 4 (named: self-hosted, its own wallet); Money layer, the receipt's field 2 (named) | `page/ui.ts:mount (click)` → `damgar.ts:signDraft` (`anonymous`) → `makeFresh`, `carryFresh` | Its cost is said before and after (`FRESH_COST`). Refused when another app asks for it: done in Damgar, by hand. |
| 44 | Waiting › To pay | “Where a refund goes (optional): a Lightning node key of your wallet, best one not in your own pointer” | `[data-refund]` | Names where a refund to the fresh identity goes. | makes: (in the fresh identity's claim, later) its refund rail, key 7 | none | Money draft 14, rule 17 (named: “key 7”) | as #43 (`refund`) | |
| 45 | Waiting › To pay | “Decline”, on a draft | `decline` (built at run time) | Declines it: nothing signed, nothing sent. | nothing on MOR (its stage, in the local store) | none | none named | `page/ui.ts:mount (click)` → `damgar.ts:decline` | The app that put the draft is not told. |
| 46 | Waiting › To pay | “Accept as a debt”, on “A request to be paid” | `accept debt` | Signs that you owe what was asked, to the one who asked. | makes: Money obligation (1), private, sealed to the creditor, at its inbox; its locked act at one's homes | `wasm` `moneyPayload` | Money draft 14, rules 15 and 17 (named where an obligation is shown, `DEBT_SAY`, whose comment names Money draft 8, rule 15; the README names rule 15 there too); Identity draft 16, rule 35 (named in `deliver`) | `page/ui.ts:mount (click)` → `damgar.ts:acceptDebt` | README: “A request to be paid is not a debt”: accept it as a debt only if one means to owe it. |
| 47 | Waiting › To pay | “Pay it”, on “A request to be paid” | `pay request` | Pays the request: signs an invoice request that fulfils the debt, where one was signed, or else the pointer the request names. | makes: money messages invoiceRequest (3), private, sealed to the payee, at its inbox | `cmips/cmip-money-messages-draft-5.md`; `cmips/cmip-payment-draft-3.md` | Money draft 14, rule 18 (named in `payRequest`); the rules `route` and `bind` name, as #39; Money layer, the obligation (1) or pointer (0) it fulfils; Identity draft 16, rule 35 (named in `deliver`) | `page/ui.ts:mount (click)` → `damgar.ts:payRequest` → `bind` | |
| 48 | Waiting › To pay | “Decline”, on “A request to be paid” | `decline` | Declines the request: nothing signed, nothing sent. | nothing on MOR | none | none named | as #45 | The one who asked is not told. |
| 49 | Waiting › To pay | “Set it aside”, on “A money message Damgar cannot read” | `decline` | Sets it aside, unread: nothing signed, nothing sent. | nothing on MOR | `cmips/cmip-money-messages-draft-5.md` (its section 6, as the README names it) | none named | as #45 | Shown unknown, never guessed: “It may come from a newer app or another draft of the money messages cMIP.” |
| 50 | Waiting › To pay | “Pay with your browser’s wallet” | `webln` | Asks the browser's own wallet to pay the invoice (it asks the person); the preimage it gives back goes into the form below, which is sent as in row #54. | nothing on MOR by itself; then as #54 | none (the browser's wallet, WebLN) | none named | `page/ui.ts:mount (click)` (`window.webln`) | Only where the browser has such a wallet. “Your browser’s wallet did not pay it (…). Nothing was signed.” |
| 51 | Waiting › To pay | “Open in wallet” | `[data-open-wallet]` (a `lightning:` link) | Opens the wallet app with the invoice filled in. | nothing on MOR | none | none named | `page/view.ts:openInWallet` | |
| 52 | Waiting › To pay | “Its QR code, for a wallet on your phone” | `fold` (kit export) | Shows the invoice as a QR code. | nothing on MOR | `clients/kit/src/html.ts` (`fold`); `qrSvg` | none named | `page/view.ts:openInWallet` | |
| 53 | Waiting › To pay | “Copy the invoice” | `copy` | Copies the invoice; the button then says “Copied”, or “Select it and copy it”. | nothing on MOR | none | none named | `page/ui.ts:mount (click)` | |
| 54 | Waiting › To pay | “Check it and sign my claim”: “The proof, from your wallet once paid: the preimage (64 hexadecimal characters)” | `form.paid` | Checks the preimage against the invoice, then signs your payment claim with it and sends it. | makes: Money claim (3), private, sealed to the payee (or its service) and to a purchase's other readers, at their inbox; a claim for a vow bought also published | `modules/module-lightning-rail-draft-3.md` (`wasm` `lightningProof`, `paymentProof`); `cmips/cmip-money-messages-draft-5.md` (its 9, as the code names it, for the purchase's readers) | Money draft 14, rule 29 (named: “client conformance: the claim written at payment”); Money draft 14, rule 7 (named in the README: “The payer signs a claim, the payee a receipt”); Agreements draft 24, rule 13 (named, for the claim published); Money draft 14, rule 24 (named, for a purchase through a conversion service) | `page/ui.ts:mount (submit)` → `damgar.ts:paid` | |
| 55 | Waiting › To pay | “Copy the address” (“Pay exactly … to this address, from your wallet”) | `copy` | Copies the on-chain address. | nothing on MOR | none | none named | as #53 | |
| 56 | Waiting › To pay | “Check it and sign my claim”: the transaction's id (64 hexadecimal characters) | `form.paid` | Reads the transaction on the chain Damgar follows, checks that it pays the address, then signs your claim (pending until it counts). | makes: Money claim (3), private, sealed to the payee, at its inbox; reads: the transaction, from the chain followed | `modules/module-onchain-rail-draft-3.md` (`chain.ts`) | Money draft 14, rule 29 (named, as #54); Money draft 14, rule 7 (named in the README) | `page/ui.ts:mount (submit)` → `damgar.ts:paid` | Program only in effect: the web client refuses it, “This Damgar follows no chain (the web client)”. |
| 57 | Waiting › To pay | “Check the chain again” | `recheck` | Reads the chain again; once the payment counts (six confirmations), signs a second claim. | makes: Money claim (3), private, sealed to the payee; reads: the chain followed | `modules/module-onchain-rail-draft-3.md` (its client conformance 7, as the code names it) | Money draft 14, rule 7 (named in the README) | `page/ui.ts:mount (click)` → `damgar.ts:recheck` | Program only in effect: the web client follows no chain. |

### Waiting › To receive

*Invoices and addresses to give, receipts to sign (`page/ui.ts:partHtml`; `page/view.ts:itemActs`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 58 | Waiting › To receive | “To receive”, in Waiting's column | `data-k-col="to-receive"` | Shows the invoices to make when someone pays you, the addresses asked, and the receipts to sign once a payment to you is proven. | reads: the local store (`to sign`) | none | none named | `clients/kit/src/dom.ts:attachColumn` → `page/ui.ts:partHtml` → `damgar.ts:toSign` | |
| 59 | Waiting › To receive | “?” beside “Invoices to make when someone pays you; receipts to sign once a payment to you is proven.” | `say` (kit export) | Opens: “With Damgar’s own lanes (Lanes), it does both by itself, below their cap.” | nothing on MOR | none | none named | `page/ui.ts:partHtml` | |
| 60 | Waiting › To receive | “Look again” | `look` | As #38. | reads: as #38 | as #38 | as #38 | `page/ui.ts:refresh` → `damgar.ts:look` | |
| 61 | Waiting › To receive | “Copy it”, under “The description hash to give your wallet” | `copy` | Copies the description hash your wallet's invoice must carry. | nothing on MOR | none | none named | `page/ui.ts:mount (click)` | |
| 62 | Waiting › To receive | “Check it and send it”: “The invoice your wallet made (BOLT 11)” | `form.invoice` | Checks the invoice your wallet made (its amount, its description hash, its node), then sends it to the payer. | makes: money messages answer (4) holding the invoice, private, sealed to the payer, at its inbox | `cmips/cmip-money-messages-draft-5.md` (its 5.3, as named); `modules/module-lightning-rail-draft-3.md` | Identity draft 16, rule 35 (named in `deliver`) | `page/ui.ts:mount (submit)` → `damgar.ts:answerInvoice` | |
| 63 | Waiting › To receive | “Refuse”, on an invoice request | `refuse invoice` | Asks why, in the browser's own box (“Why (sent to them, sealed)?”, filled with “not expected”), then refuses. | makes: money messages answer (4) saying it is refused and why, private, sealed to the payer, at its inbox | `cmips/cmip-money-messages-draft-5.md` | Identity draft 16, rule 35 (named in `deliver`) | `page/ui.ts:mount (click)` → `damgar.ts:refuseInvoice` | Cancelling the box still refuses, with no reason given. |
| 64 | Waiting › To receive | “Give an address bound to it”, on an address request | `answer address` | Makes a fresh on-chain address bound to this payment alone, with the request key, and sends it. | makes: money messages answer (4) with the on-chain request's signature, private, sealed to the payer, at its inbox | `modules/module-onchain-rail-draft-3.md` (the request key); `cmips/cmip-money-messages-draft-5.md` | Identity draft 16, rule 35 (named in `deliver`) | `page/ui.ts:mount (click)` → `damgar.ts:answerAddress` | One that arrives through MOR is answered by itself during a look (`REQUEST_KEY_SAY`). |
| 65 | Waiting › To receive | “Refuse”, on an address request | `refuse invoice` | As #63. | makes: as #63 | as #63 | as #63 | as #63 | |
| 66 | Waiting › To receive | “Check it, and sign the receipt”, on a payment to you | `sign receipt` | Checks the payer's claim from the rail's own evidence, then signs the receipt; after a sale under one of your offers, keeps the sale for your own Dub and drafts the referral share your offer promises, if any. | makes: Money receipt (2), private, sealed to the payer (and, for a collective, to its members), at their inbox; after a sale, money messages sale (6), private, sealed to oneself, at one's homes, and a referral share's draft in To pay | `wasm` `moneyJudge`; the rail's Module; `cmips/cmip-money-messages-draft-5.md` (the sale, of its draft 2, as named) | Money draft 14, rule 7 (named); Agreements draft 24, rules 58 and 60 (named, for a collective); Money draft 14, rule 20 (named, for the referral share) | `page/ui.ts:mount (click)` → `damgar.ts:signReceipt` → `receiptOf`, `afterSale` | Offered only where the rail is one you follow. Pay-per-view, on the seller's side, ends here. |
| 67 | Waiting › To receive | “Set it aside”, on “Waiting to count: sent by … under a lane” | `decline` | Sets it aside: nothing answered, nothing signed. | nothing on MOR | none | Development draft 12, rule 10 (named: “unknown, as Development rule 10 says”) | `page/ui.ts:mount (click)` → `damgar.ts:decline` | Until set aside, Damgar looks at it again at each look, until it counts. |

### Waiting › For <collective>

*Shown in Waiting's column while acting as a collective, chosen in the identity panel (`page/view.ts:collectivePane`, `promiseRead`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 68 | Waiting › For <collective> | “For <collective>”, in Waiting's column | `data-k-col="collective"` | Shows the collective as its places show it now, a promise to pay from it, and the promises signed here. | reads: the collective's chain and acts, at its relays and homes (`collectives`) | `clients/grants/src/member.ts` (`collectiveNow`, `collectivePlaces`); `collective.ts` | Agreements draft 17, rules 56 to 60, as `collective.ts` names them | `page/ui.ts:partHtml` → `damgar.ts:collectives` | Opened from the panel (row #136). |
| 69 | Waiting › For <collective> | “?” beside “Damgar acts for it with your own identity’s key, naming the collective.” | `say` (kit export) | Opens the plain words. | nothing on MOR | none | none named | `page/view.ts:collectivePane` | |
| 70 | Waiting › For <collective> | “Contacts”, beside “To whom (an ID)” | `data-k-pick-for="to"` | Fills the ID from the contacts list (row #186). | reads: the contacts list (`contacts`) | `cmips/cmip-people-draft-2.md` | none named | `clients/kit/src/ids.ts:contactsButtonFor` | |
| 71 | Waiting › For <collective> | “Read it back”, under “A promise to pay, from the collective”: to whom; how much (regtest satoshis); what for | `form.collective-promise` | Reads the promise back in plain words, with what the collective's area needs (within its cap, your signature alone; above it, one more holder's); nothing signed. | reads: the collective's pointer, terms and area, at its places (`collective promise read`) | `clients/grants/src/member.ts` (`areaReaching`, `termsAt`); `cmips/cmip-grant-limits-draft-2.md` (its area key 6, as `collective.ts` names it) | Agreements draft 17, rules 56 to 60 (named) | `page/ui.ts:mount (submit)` → `damgar.ts:collectivePromiseRead` | |
| 72 | Waiting › For <collective> | “Sign it for the collective, with my own key” | `collective-promise` | Signs the promise, a debt of the collective, with your own key, naming the collective; it is told to the other holders. | makes: Money obligation (1), public, its debtor the collective, at the collective's places; Agreements negotiation (18), private, sealed to the other holders, at their inbox | `collective.ts` (`signPromise`); `clients/grants/src/member.ts` (`signAndAsk`); `clients/repo/src/proposals.ts` (`negotiate`) | Agreements draft 24, rules 58 and 60 (named) | `page/ui.ts:mount (click)` → `damgar.ts:collectivePromise` | Signed only once read back (its digest). |

### Waiting › + Paste an act to sign

*The first way to pay, by hand (`page/view.ts:pastePane`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 73 | Waiting › + Paste an act to sign | “+ Paste an act to sign”, in Waiting's column | `data-k-col="paste"` | Opens the form to paste a payment another app showed. | nothing on MOR | none | none named | `clients/kit/src/dom.ts:attachColumn` → `page/view.ts:pastePane` | |
| 74 | Waiting › + Paste an act to sign | “?” beside “The first way to pay: by hand.” | `say` (kit export) | Opens the plain words: another app (Dub's “By hand”) shows the payment to copy; pasting signs nothing. | nothing on MOR | none | none named | `page/view.ts:pastePane` | |
| 75 | Waiting › + Paste an act to sign | “Read it”: “The payment, as the other app showed it” | `paste` (form) | Reads the pasted draft and keeps it in To pay, read in plain words, to sign or decline there; nothing signed. | nothing on MOR (kept in the local store, by its hash) | `cmips/cmip-money-messages-draft-5.md` (the draft, its 2.1, as named) | none named | `page/ui.ts:mount (submit)` → `damgar.ts:paste` | Then To pay opens. |

### Waiting › To the vault

*A transfer from your wallet to your vault, and the transfers waiting (`page/view.ts:vaultPane`, `vaultReview`, `payment`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 76 | Waiting › To the vault | “To the vault”, in Waiting's column | `data-k-col="vault"` | Shows the vault as the identity's chain declares it, a transfer to it, and the transfers waiting. | reads: the identity's chain and public acts (its pointer, its vault), at its outbox, homes and relays (`rails`); the local store (`pay`) | `wasm` `moneyPointer`, `moneyVault` | Money draft 14, rule 2 (named) | `page/ui.ts:partHtml` → `damgar.ts:rails`, `damgar.ts:pay` | With no vault: “Your identity’s chain declares no vault … in Kišib (Paper, Change the vault).” |
| 77 | Waiting › To the vault | “?” beside “From your wallet to your vault, one way only.” | `say` (kit export) | Opens the plain words: Damgar binds the payment, you pay it in your wallet and paste the proof back; withdrawing needs the chain key. | nothing on MOR | `cmips/cmip-payment-draft-4.md` (named in its words) | none named | `page/view.ts:vaultPane` | |
| 78 | Waiting › To the vault | “Read it back”: “To” (one of the vault's entries); “Amount (whole units)” | `vault-transfer` (form) | Reads the transfer back with what it costs; nothing signed. | reads: the vault and the pointer in force, as #76 (`vault transfer read`) | `cmips/cmip-payment-draft-4.md` (named) | Money draft 14, rule 2 (named) | `page/ui.ts:mount (submit)` → `damgar.ts:vaultTransferRead` | |
| 79 | Waiting › To the vault | “Bind it, then pay it here”, under “Before you send” | `vault transfer` | Binds the transfer, a payment to yourself naming the act that declared your vault (on-chain, to a fresh address from the request key); it then waits below, to pay in your wallet. | nothing on MOR (the commitment kept in the local store) | `cmips/cmip-payment-draft-4.md` (its item 6 and step 4a, as named); `modules/module-onchain-rail-draft-3.md` | Money draft 14, rule 2 (named) | `page/ui.ts:mount (click)` → `damgar.ts:vaultTransfer` | Signed only once read back (its digest). |
| 80 | Waiting › To the vault | “Check it”: “The invoice your vault’s node made” | `form.vault-invoice` | Checks the invoice your vault's node made, for exactly that amount, with that description hash. | nothing on MOR | `modules/module-lightning-rail-draft-3.md` | none named | `page/ui.ts:mount (submit)` → `damgar.ts:vaultInvoice` | The node's key is a short hash (row #221). |
| 81 | Waiting › To the vault | “Copy the invoice” or “Copy the address”, on a transfer waiting | `copy` | Copies it, as #53. | nothing on MOR | none | none named | `page/ui.ts:mount (click)` | |
| 82 | Waiting › To the vault | “Check it and sign my claim”, on a transfer waiting | `form.paid` | Checks the proof as #54 or #56, then signs the claim of the transfer to yourself. | makes: Money claim (3), private, kept at one's own homes (`keepAtHomes`) | as #54 or #56 | Money draft 14, rule 2 (named) | `page/ui.ts:mount (submit)` → `damgar.ts:paid` | |

### Account › Summary

*Account's first part: per unit, never added across units (`page/view.ts:summaryPane`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 83 | Account › Summary | “Summary”, in Account's column (where Account opens) | `data-k-col="summary"` | Shows, for each unit, what came in, went out, is pending and is owed, and the requests and debts. | reads: the identity's chain at its homes and its acts at its relays and homes; each other party's chain and public acts at its outbox and homes; every claim and receipt in the local store, judged (`account`) | `wasm` `moneyJudge` | Money draft 14, rule 29 (named as not judged here, `ACCOUNT_NOTES`) | `page/ui.ts:partHtml` → `damgar.ts:account` → `judge` | |
| 84 | Account › Summary | “?” beside “Per unit, never summed across units. Each verified from the rail’s evidence.” | `say` (kit export) | Opens what this Money-only app does not judge (`ACCOUNT_NOTES`). | nothing on MOR | none | Money draft 14, rule 29 (named) | `page/view.ts:summaryPane` | |

### Account › Payments

*Each payment a card, with the kit's two menus (`page/ui.ts:partHtml`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 85 | Account › Payments | “Payments”, in Account's column | `data-k-col="payments"` | Shows each payment as a card: its claim and receipt, how each was signed (by hand, by Damgar itself, under a lane), and whether each verifies. | reads: as #83 | `wasm` `moneyJudge` | none named | `page/ui.ts:partHtml` → `damgar.ts:account` | |
| 86 | Account › Payments | “?” beside “Each payment a card: its claim and receipt, how each was signed, and whether each verifies.” | `say` (kit export) | Opens the plain words. | nothing on MOR | none | none named | `page/ui.ts:partHtml` | |

### Account › Shared deals

*The deals this identity shares in with other people (`page/ui.ts:partHtml`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 87 | Account › Shared deals | “Shared deals”, in Account's column | `data-k-col="shared"` | Shows each deal shared with other people: what was paid to it (“a sale”, “a tip”, “a gift”), and what its split service paid you. | reads: as #83, each deal read with it (`readDeal`) | `clients/grants/src/deal.ts` (`readDeal`); `cmips/cmip-split-draft-3.md` | Agreements layer, split 8; Money draft 14, rule 11 (named for a gift, `GIFT_SAY`) | `page/ui.ts:partHtml` → `damgar.ts:account` | README says Account holds Summary, Payments, Under the lanes and Anchors (its line 10); the code also has Shared deals, which the README describes further down. A deal is set up in Edubba. |
| 88 | Account › Shared deals | “?” beside “The deals you share in with other people: what was paid to each, and what its split service paid you.” | `say` (kit export) | Opens the plain words. | nothing on MOR | none | none named | `page/ui.ts:partHtml` | |

### Account › Under the lanes

*What other apps asked and paid under their lanes (`page/ui.ts:partHtml`, `lookThenFill`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 89 | Account › Under the lanes | “Under the lanes”, in Account's column | `data-k-col="under"` | Shows, for each app's lane, what was asked and paid under it, the stage of each, and its tally; then looks for what arrived since, and shows it again. | reads: every lane granted here and every act under it, at the homes and relays (`lanes`); then a look, as #38 | `clients/grants/src/lanes.ts` (`actsUnder`) | Agreements draft 24, rule 80 (named, for an act under a lane); the cap in all, the grant limits cMIP draft 3, section 8 (named in `total.ts`) | `page/ui.ts:partHtml`, `lookThenFill` → `damgar.ts:lanes`, `damgar.ts:look` | |
| 90 | Account › Under the lanes | “?” beside “What other apps asked and paid under their lanes: they finish those payments themselves; the record is kept here.” | `say` (kit export) | Opens the plain words: asked is not paid. | nothing on MOR | none | none named | `page/ui.ts:partHtml` | |

### Account › Anchors

*Payments for anchoring an act on Bitcoin (`page/ui.ts:partHtml`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 91 | Account › Anchors | “Anchors”, in Account's column | `data-k-col="anchors"` | Shows each payment for an anchor: waiting, anchored at its block, its deadline met or missed. | reads: as #83 | `cmips/cmip-anchoring-draft-7.md` | Money draft 14, rule 18 (named) | `page/ui.ts:partHtml` → `damgar.ts:account` | The web client checks no ticket: “Not checked here: this Damgar follows no chain”. |
| 92 | Account › Anchors | “?” beside “Payments for anchoring an act on Bitcoin: each waiting, anchored at its block, its deadline met or missed.” | `say` (kit export) | Opens the plain words: where anchoring is asked (Edubba, Ummia, Dub). | nothing on MOR | none | none named | `page/ui.ts:partHtml` | |

### Lanes › Asked

*Lanes other apps asked for (`page/ui.ts:partHtml`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 93 | Lanes › Asked | “Asked”, in Lanes' column | `data-k-col="asked"` | Shows the lanes other apps asked for, each read in plain words, to grant or decline. | reads: the local store (`to sign`: the lane requests) | `cmips/cmip-money-messages-draft-5.md` (laneRequest, 5) | none named | `page/ui.ts:partHtml` → `damgar.ts:toSign` | README calls the place they wait To sign, in places (its older name). |
| 94 | Lanes › Asked | “?” beside “Lanes other apps asked for, read in plain words, to grant or decline.” | `say` (kit export) | Opens the plain words: granting signs a public grant of the identity to itself, naming the app's key. | nothing on MOR | none | none named | `page/ui.ts:partHtml` | |
| 95 | Lanes › Asked | “Grant this lane” | `grant lane` | Grants the lane the app asked: a grant of your identity to itself naming the app's key, within its cap per act, its kinds and its expiry. | makes: Agreements grant (9) and its acceptance (a signature, 1), public, at the relays and homes | `clients/grants/src/grant.ts` (`personGrantPayload`, `acceptance`); `clients/grants/src/limits.ts` (its header names `cmips/cmip-grant-limits-draft-1.md`) | Agreements draft 15, rule 73, as the code names it (rule 73 of Agreements draft 24 at MOR-REV) | `page/ui.ts:mount (click)` → `damgar.ts:grantLane` → `grantLaneActs` | The cap in all is kept by Damgar, never in the grant (the grant limits cMIP draft 3, section 8, as named). |
| 96 | Lanes › Asked | “Decline” | `decline` | Declines the lane: nothing signed, nothing sent. | nothing on MOR | none | none named | `page/ui.ts:mount (click)` → `damgar.ts:decline` | The app is not told. |

### Lanes › In force

*Each lane in force, and the clock its expiries are judged on (`page/view.ts:inForcePane`, `lane`, `revokeReview`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 97 | Lanes › In force | “In force”, in Lanes' column (where Lanes opens) | `data-k-col="in-force"` | Shows each lane in force, in plain words, with every act signed under it; then looks for what arrived since, and shows it again. | reads: as #89 | `clients/grants/src/lanes.ts` | Agreements draft 24, rule 80 (named) | `page/ui.ts:partHtml`, `lookThenFill` → `damgar.ts:lanes`, `damgar.ts:look` | While Every step by hand is on, a note says the lanes Damgar holds sign nothing. |
| 98 | Lanes › In force | “?” beside “What an app may sign and pay without asking you each time.” | `say` (kit export) | Opens the plain words: a lane is a grant of your identity to itself, its key held by that app; one revocation ends it. | nothing on MOR | none | none named | `page/view.ts:inForcePane` | |
| 99 | Lanes › In force | “?” beside “In plain words”, on each lane | `say` (kit export) | Opens what the lane allows, its cap per act and in all, its kinds and its expiry. | nothing on MOR | `clients/grants/src/grant.ts` (`grantInWords`) | Agreements draft 15, rule 73, as the code names it (`laneWords`) | `page/view.ts:lane` | |
| 100 | Lanes › In force | “Revoke it”, on a lane in force | `revoke lane review` | Reads back what revoking it cites and costs; nothing signed. | reads: the acts under the lane (`actsUnder`) | `clients/grants/src/lanes.ts` | Agreements draft 24, rule 76 (named) | `page/ui.ts:mount (click)` → `damgar.ts:revokeLaneReview` | Its cost is said (`REVOKE_SAY`, `REVOKE_COST`). |
| 101 | Lanes › In force | “Sign the revocation” | `revoke lane` | Revokes the lane: nothing signed under it after that counts. | makes: Agreements revocation (10), public, citing every act under the lane, at the relays and homes | `clients/grants/src/grant.ts` (`revocationPayload`) | Agreements draft 24, rule 76 (named) | `page/ui.ts:mount (click)` → `damgar.ts:revokeLane` | |
| 102 | Lanes › In force | “Contacts”, beside the clock's ID | `data-k-pick-for="clock"` | Fills the clock's ID from the contacts list (row #186). | reads: the contacts list (`contacts`) | `cmips/cmip-people-draft-2.md` | none named | `clients/kit/src/ids.ts:contactsButtonFor` | |
| 103 | Lanes › In force | “Save the clock”, under “The clock for lanes”: its ID | `clock` (form) | Keeps the timestamp clock a lane's expiry is judged on; prefilled with the Dubsar clock, where there is one. | nothing on MOR (the local store) | the grant limits cMIP, its 3.1, as the code names it (no draft) | none named | `page/ui.ts:mount (submit)` → `damgar.ts:setClock` | “until it stamps an act, whether it came before the expiry is unknown.” |

### Lanes › Damgar’s own

*The lanes Damgar itself may be given, and the receive-only node link (`page/view.ts:ownPane`, `laneReview`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 104 | Lanes › Damgar’s own | “Damgar’s own”, in Lanes' column | `data-k-col="own"` | Shows Damgar's own lanes in force, the two lanes it can be given, and the node link. | reads: as #89 (`lanes`) | `clients/grants/src/lanes.ts` | none named | `page/ui.ts:partHtml` → `damgar.ts:lanes` | |
| 105 | Lanes › Damgar’s own | “?” beside “With these, a payment to you needs nothing from you.” | `say` (kit export) | Opens: Damgar answers and signs the receipt by itself, below the cap; without them, everything waits in Waiting. | nothing on MOR | none | none named | `page/view.ts:ownPane` | |
| 106 | Lanes › Damgar’s own | “Read it back”, under “Receipts and invoices, by itself”: “At most, per act”; “Unit”; “Until (optional; judged on the clock for lanes, In force)” | `form.own-lane` (`data-role="receipts"`) | Reads back a lane for Damgar to check payments to you and sign their receipts, and to answer invoice requests, by itself; nothing signed. | nothing on MOR (`own lane review`: a digest) | `clients/grants/src/limits.ts` (the grant limits cMIP) | none named | `page/ui.ts:mount (submit)` → `damgar.ts:ownLaneReview` | |
| 107 | Lanes › Damgar’s own | “Read it back”, under “Referral shares, by itself” | `form.own-lane` (`data-role="payouts"`) | Reads back a lane for Damgar to ask by itself for the share an offer promises a reposter; you still pay it in your wallet, from Waiting. | nothing on MOR (`own lane review`: a digest) | as #106 | none named | as #106 | |
| 108 | Lanes › Damgar’s own | “Sign this lane”, under “The lane, read back” | `own lane` | Gives Damgar the lane: a new grant key, kept here, and a grant naming it. From then on a look answers and signs by itself, below the cap: receipts and invoices (receipts), or asks for referral shares (payouts). | makes: Agreements grant (9) and its acceptance (1), public, at the relays and homes; the grant key kept in `keys.json`; later, under it: Money receipts (2) and money messages answers (4), or invoice requests (3) and Money claims (3) | `clients/grants/src/grant.ts` (`makeGrantKey`, `signUnderGrant`) | Agreements draft 15, rule 73, as the code names it, with F351 (rule 73 of Agreements draft 24 at MOR-REV) | `page/ui.ts:mount (click)` → `damgar.ts:ownLane`; later `damgar.ts:look` → `byItself`, `onInvoiceRequest` | Nothing by itself while Every step by hand is on, nor where another app runs Damgar's engine (`opts.app`). A Lightning invoice made by itself needs the node link (program only). |
| 109 | Lanes › Damgar’s own | “Revoke it”, on one of Damgar's own lanes | `revoke lane review` | As #100. | reads: as #100 | as #100 | Agreements draft 24, rule 76 (named) | as #100 | |
| 110 | Lanes › Damgar’s own | “Sign the revocation”, on one of Damgar's own lanes | `revoke lane` | As #101. | makes: as #101 | as #101 | Agreements draft 24, rule 76 (named) | as #101 | |
| 111 | Lanes › Damgar’s own | “Check it and keep it”, under “The node link (receive-only)”: “Your node’s REST address”; “The receive-only permission’s file (on lnd, the macaroon baked with invoices:write and invoices:read)”; “The node’s certificate file (tls.cert)” | `link` (form) | Reads the two files from this computer, checks that the node answers and that the permission can only receive (it asks the node's balance, which must be refused), and keeps the link. | nothing on MOR (asks your node at its address; reads two files on disk) | `link.ts` (lnd's REST interface, `tooWide`); `link-say.ts` | none named | `page/ui.ts:mount (submit)` → `server.ts:serve` (its request `link`) → `damgar.ts:setLink` | Program only: the web client says “The web client never makes a link to a node”. The address field's placeholder is an address with a port: `<address>`. |
| 112 | Lanes › Damgar’s own | “Remove it”, where “A receive-only link is kept.” | `link remove` | Forgets the node link. | nothing on MOR (the local store) | `link.ts` | none named | `page/ui.ts:mount (click)` → `damgar.ts:setLink` (`remove`) | Program only. |

### Lanes › Ended

*Lanes revoked or past their expiry (`page/ui.ts:partHtml`, `page/view.ts:lane`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 113 | Lanes › Ended | “Ended”, in Lanes' column | `data-k-col="ended"` | Shows the lanes revoked, or past their expiry: nothing signed under them after that counts. | reads: as #89 (`lanes`) | `clients/grants/src/lanes.ts` | Agreements draft 24, rule 76 (named, for the revocation) | `page/ui.ts:partHtml` → `damgar.ts:lanes` | No “Revoke it” here. |
| 114 | Lanes › Ended | “?” beside “In plain words”, on each lane | `say` (kit export) | As #99. | nothing on MOR | as #99 | as #99 | `page/view.ts:lane` | |

### Settings › Where you are paid

*Settings' first part: the payee pointer, the on-chain request key, the vault (`page/view.ts:paidPane`, `railsForm`, `railsReview`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 115 | Settings › Where you are paid | “Where you are paid”, in Settings' column (where Settings opens) | `data-k-col="paid"` | Shows the payee pointer in force and its rails, the on-chain request key, and the vault (changed in Kišib). | reads: the identity's chain and public acts (its pointer, its vault), at its outbox, homes and relays (`rails`); the request key, in `keys.json` | `wasm` `moneyPointer`, `moneyVault` | Money draft 14, rule 2 (named) | `page/ui.ts:partHtml` → `damgar.ts:rails` | The request key is a short hash (row #221). |
| 116 | Settings › Where you are paid | “?” beside “Your payee pointer: where payments to you go, with each rail’s costs.” | `say` (kit export) | Opens the plain words. | nothing on MOR | none | none named | `page/view.ts:paidPane` | |
| 117 | Settings › Where you are paid | “Change it” | `#rails-fold` (a `fold`) | Opens the form for a new payee pointer. | nothing on MOR | `clients/kit/src/html.ts` (`fold`) | none named | `page/view.ts:paidPane` | |
| 118 | Settings › Where you are paid | “Remove”, on a rail's card | `rail-remove` | Takes the rail out of the new pointer; what was typed is kept. | nothing on MOR | none | none named | `page/ui.ts:mount (click)` → `redrawRails` | |
| 119 | Settings › Where you are paid | “+ Add a rail” (“Choose this rail” for the first), with a rail chosen in the list beside it | `rail-add` | Adds the rail chosen to the new pointer. | nothing on MOR | none | none named | `page/ui.ts:mount (click)` → `redrawRails` | Only rails you follow are offered; with none, it says to accept one in Rules I follow. |
| 120 | Settings › Where you are paid | “Make a new on-chain request key (the old one then no longer counts for new payments)” | `name="newRequestKey"` (checkbox) | With the new pointer, makes a new request key and names it. | makes (once published): the new key, kept in `keys.json` first, then named in the pointer | `modules/module-onchain-rail-draft-3.md` (“The request key is online”, as named) | none named | `damgar.ts:railsReview`, `damgar.ts:publishRails` | Its risks are said (`REQUEST_KEY_SAY`). |
| 121 | Settings › Where you are paid | “Read it back”: “Your wallet’s node key (66 hexadecimal characters; the test wallet shows it)”; “A Bitcoin key of your wallet, x-only (64 hexadecimal characters)”; “Network” | `rails` (form) | Reads the new pointer back with what each rail costs you, as its Module states it; nothing signed. | nothing on MOR (`rails review`: a digest) | `modules/module-lightning-rail-draft-3.md` and `modules/module-onchain-rail-draft-3.md`, their stated costs (`LIGHTNING_COSTS`, `ONCHAIN_COSTS`: “a client MUST show them”) | none named | `page/ui.ts:mount (submit)` → `damgar.ts:railsReview` | The network is regtest or signet. |
| 122 | Settings › Where you are paid | “Sign and publish it”, under “Your new payee pointer” | `rails publish` | Publishes the new payee pointer, naming the one it replaces. | makes: Money pointer (0), public, its version one more than the last, naming it, at the relays and homes | `wasm` `moneyPayload` | Money layer, pointer 0 (no rule named here) | `page/ui.ts:mount (click)` → `damgar.ts:publishRails` | Signed only once read back (its digest). |

### Settings › Rules I follow

*The rules followed, on your list or in Damgar only, and whether the list is published (`page/view.ts:acceptPane`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 123 | Settings › Rules I follow | “Rules I follow”, in Settings' column | `data-k-col="accept"` | Shows the rules followed, each kept on your list or in Damgar only. | nothing on MOR (the state already read) | `cmips/cmip-accepted-draft-1.md` | none named | `page/ui.ts:partHtml` → `page/view.ts:acceptPane` | README says “What you accept” (its line 12); the code says “Rules I follow”, as the README's later line on H93 says it was renamed. |
| 124 | Settings › Rules I follow | “?” beside “Sealed to your identity at its homes …” | `say` (kit export) | Opens the plain words on where the list is kept. | nothing on MOR | none | none named | `page/view.ts:acceptPane` | |
| 125 | Settings › Rules I follow | one checkbox for each specification, as #19 | `name="accept"` (checkboxes) | As #19. | nothing on MOR until saved | as #19 | Development draft 12, rule 10 (named) | `page/view.ts:acceptList` | |
| 126 | Settings › Rules I follow | “Save to my list” | `accept` (form) | As #20, from Settings. | makes: as #20 | `cmips/cmip-accepted-draft-1.md` | as #20 | `page/ui.ts:mount (submit)` → `damgar.ts:setAccepted` | |
| 127 | Settings › Rules I follow | “In Damgar only” | `data-in="here"` (a submit of form `accept`) | As #21. | nothing on MOR (the local store) | none | Development draft 12, rule 10 (named) | as #126 | |
| 128 | Settings › Rules I follow | “Publish it” | `publish list` (`data-on="true"`) | Publishes the list, so anyone can read which rules you follow. | makes: the accepted cMIP's published list (0), public, at the outbox relays | `cmips/cmip-accepted-draft-1.md` (its 3.1, as named; `accepted.ts:publishAccepted`) | the accepted cMIP's own type 0 | `page/ui.ts:mount (click)` → `damgar.ts:publishList` | |
| 129 | Settings › Rules I follow | “Make it private again” | `publish list` (`data-on="false"`) | Withdraws the published list. | makes: a new version of the published list (0), public, holding no entry and marked withdrawn (its key 4), at the outbox relays | as #128 | the accepted cMIP's own type 0 | as #128 | |

### Settings › Homes and relays

*The identity's homes and the relays its money acts go to (`page/view.ts:relaysPane`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 130 | Settings › Homes and relays | “Homes and relays”, in Settings' column | `data-k-col="relays"` | Shows the homes (“its chain names them; changed in Kišib”) and the chain followed. | reads: as #115 (`rails`, for the chain followed) | none | none named | `page/ui.ts:partHtml` → `page/view.ts:relaysPane` | |
| 131 | Settings › Homes and relays | “Save the relays”: “Relays its money acts go to, one per line” | `relays` (form) | Keeps the relays. | nothing on MOR (the local store) | none | none named | `page/ui.ts:mount (submit)` → `damgar.ts:setRelays` | Each must begin https:// (or http://), and one at least is needed. |

### Settings › Every step by hand

*The switch that stops Damgar doing anything by itself (`page/view.ts:manualPane`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 132 | Settings › Every step by hand | “Every step by hand”, in Settings' column | `data-k-col="manual"` | Shows whether every step is followed by hand. | reads: as #89 (`lanes`, for the switch) | none | none named | `page/ui.ts:partHtml` → `damgar.ts:lanes` | |
| 133 | Settings › Every step by hand | “Follow every step by hand (a clear demonstration of the real process)” | `#manual` (checkbox; its `change`) | When on, Damgar does nothing by itself: no receipt, invoice or referral share under its own lanes; lanes other apps hold still sign there. | nothing on MOR (the local store) | none | none named | `page/ui.ts:mount (change)` → `damgar.ts:setManual` | |

### identity panel

*The kit's panel of identities, opened top right, and its menu (`clients/kit/src/html.ts:identityPanel`; `page/ui.ts:panelHtml`, `identityMenu`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 134 | identity panel | “×”, beside “Identities” | `[data-k-close]` | Closes the panel. | nothing on MOR | `clients/kit/src/html.ts` (`identityPanel`) | none named | `clients/kit/src/dom.ts` (`closePanel`) | Escape and a tap outside close it too (row #225). |
| 135 | identity panel | an identity's row: its names, its short ID | `[data-k-use]` | Switches to that identity. | nothing on MOR; then the state is read again (as under What happens without a button, above) | none | none named | `page/ui.ts:mount (click)` → `damgar.ts:use`, `damgar.ts:state` | |
| 136 | identity panel | a collective's row, under the identity in use | `[data-k-use]` with `[data-k-under]` | Acts as the collective: Waiting opens at its part (row #68); tapped again, back to the identity. | nothing on MOR | `collective.ts` | Agreements draft 17, rules 56 to 60 (named) | `page/ui.ts:mount (click)` | Added in its menu's “A collective under it” (row #156). |
| 137 | identity panel | the gear beside an identity, titled “Its settings” | `[data-k-idmenu]` | Opens its menu: Words; Line and homes; New words from Kišib (“after a change of keys”); A collective under it; Remove from Damgar…. | nothing on MOR | `clients/kit/src/dom.ts` (`popAt`) | none named | `page/ui.ts:identityMenu` | For an identity not in use, it is first switched to (except for Remove). New words from Kišib is left out for an identity used through Kišib. |
| 138 | identity panel | “Copy ID”, under the identity in use, its ID whole | `[data-k-copy-id]` | Copies its ID. | nothing on MOR | `clients/kit/src/html.ts` (`ownId`) | none named | `clients/kit/src/dom.ts:attachClosing` | Also shown once an identity is brought or made. |
| 139 | identity panel | “Share your ID link” | `[data-k-share]` | Shares its ID link through the system where it can; else copies it (“Copied: paste it where you share it”). | nothing on MOR (the link names one home and one relay) | as #138 | none named | `clients/kit/src/dom.ts:attachClosing` | |
| 140 | identity panel | “+ Add” | `data-k-add="toggle"` | Shows the three ways to add one, or hides them. | nothing on MOR | `clients/kit/src/html.ts` (`identityPanel`) | none named | `page/ui.ts:mount (click)` → `redrawPanel` | |
| 141 | identity panel | “Make one”: “its chain key’s words shown once” | `data-k-add="make"` | Opens the pop-up “Make an identity” (rows #162 to #164). | nothing on MOR | none | none named | `page/ui.ts:addPart` | |
| 142 | identity panel | “Bring one”: “its ID and its signing key’s words” | `data-k-add="bring"` | Opens the pop-up “Bring an identity” (rows #165 to #167). | nothing on MOR | none | none named | `page/ui.ts:addPart` | |
| 143 | identity panel | “Use one from Kišib”: “through Kišib’s runner, on this Mac: Damgar holds no key, and Kišib’s panel asks for every money act” | `data-k-add="kishib"` | Opens the pop-up “Use one from Kišib” (rows #168 to #172). | nothing on MOR (`runner`) | the Dubsar runner cMIP, as #10 | none named | `page/ui.ts:addPart` → `runnerPart` | Program only: disabled in the web client, which says “never in the web client”. |
| 144 | identity panel | “Words”, in an identity's menu | `words` (menu key) | Opens “The signing key’s words”: the 24 words and their group (rows #149 to #150). | nothing on MOR (the words held here: `carry`) | `modules/module-identity-carry-words-draft-2.md` | none named | `page/ui.ts:identityMenu` → `damgar.ts:carry` | For an identity used through Kišib, Damgar holds none (`RUNNER_HOLDS_SAY`). |
| 145 | identity panel | “Line and homes” | `line` (menu key) | Opens “Line and homes”: its ID, homes, relays, and Damgar's line as a card (rows #151 to #152). | reads: Damgar's line at the homes (with the state) | `clients/genesis/src/private.ts` (`lineReader`) | Identity draft 16, rule 35 (named, `LINE_SAY`) | `page/ui.ts:identityMenu` → `page/view.ts:lineShown` | |
| 146 | identity panel | “New words from Kišib”: “after a change of keys” | `renew` (menu key) | Opens “New words from Kišib” (rows #153 to #154). | nothing on MOR | none | none named | `page/ui.ts:identityMenu` | Not offered for an identity used through Kišib. |
| 147 | identity panel | “A collective under it” | `collective` (menu key) | Opens “A collective under it” (rows #155 to #158). | nothing on MOR | none | none named | `page/ui.ts:identityMenu` | |
| 148 | identity panel | “Remove from Damgar…” | `remove` (menu key) | Asks first: “Remove <name> from Damgar?” (rows #159 to #161). | nothing on MOR | `clients/kit/src/html.ts` (`removeSaid`) | none named | `page/ui.ts:identityMenu` → `openConfirm` | |

### Words

*The pop-up “The signing key’s words”, opened by Words (`page/view.ts:wordsShown`; `modules/carry/src/key-html.ts:keyStringHtml`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 149 | Words | “Show the same key as a string” | `[data-key-string]` | Shows the signing key as one string (morsk1…), the same key as the 24 words. | nothing on MOR | `modules/module-signing-key-string-draft-1.md` (`modules/carry/src/key-html.ts`, `modules/carry/src/string.ts`) | none named | `page/ui.ts:identityMenu` | It says who holds them can sign as the identity and open what is sealed to it; they are not the chain key's words. |
| 150 | Words | “×” | `data-k-popup="close"` | Closes the pop-up. | nothing on MOR | `clients/kit/src/dom.ts` (the pop-up) | none named | `clients/kit/src/dom.ts` | |

### Line and homes

*The pop-up opened by Line and homes (`page/view.ts:lineShown`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 151 | Line and homes | “?” beside “Give Kišib this card at a change of keys.” | `say` (kit export) | Opens why: most of Damgar's acts are sealed, so Kišib cannot read its line from the homes; give it this card, or every claim and receipt signed here becomes void. | nothing on MOR | none | Identity draft 16, rule 35 (named, `LINE_SAY`) | `page/view.ts:lineShown` | Where no encryption key is held, it says nothing sealed to it opens here. |
| 152 | Line and homes | “×” | `data-k-popup="close"` | Closes the pop-up. | nothing on MOR | as #150 | none named | `clients/kit/src/dom.ts` | |

### New words from Kišib

*The pop-up opened by New words from Kišib (`page/view.ts:renewForm`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 153 | New words from Kišib | “Use the new words”: “The new signing key: its 24 words, or its string (morsk1…)” | `renew` (form) | Takes the new signing key's words, after its keys were changed elsewhere with its chain key (in Kišib); Damgar then signs with them, in a new line. | reads: its chain at its homes (the rotation that counts) | `modules/module-identity-carry-words-draft-2.md` (its 4.6, as named) | Identity layer, rotation 1 (read; no rule named) | `page/ui.ts:mount (submit)` → `damgar.ts:renew` | The same form is in the warning box (row #228). |
| 154 | New words from Kišib | “×” | `data-k-popup="close"` | Closes the pop-up. | nothing on MOR | as #150 | none named | `clients/kit/src/dom.ts` | |

### A collective under it

*The pop-up opened by A collective under it (`page/view.ts:collectiveForm`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 155 | A collective under it | “Contacts”, beside “A collective’s ID (mid1… or hex)” | `data-k-pick-for="id"` | Fills the ID from the contacts list (row #186). | reads: the contacts list (`contacts`) | `cmips/cmip-people-draft-2.md` | none named | `clients/kit/src/ids.ts:contactsButtonFor` | |
| 156 | A collective under it | “Act for it” | `collective-add` (form) | Adds a collective whose Money area you hold, to act for it with your own key; it is then under the identity in the panel. | reads: the collective's chain and terms at its places, to find your area | `clients/grants/src/member.ts` (`areaReaching`); `cmips/cmip-grant-limits-draft-2.md` (its area key 6, as named) | Agreements draft 17, rules 56 to 60 (named) | `page/ui.ts:mount (submit)` → `damgar.ts:collectiveAdd` | |
| 157 | A collective under it | “Stop acting for it” | `[data-collective-remove]` | Forgets the collective here. | nothing on MOR (the local store) | none | none named | `page/ui.ts:mount (click)` → `damgar.ts:collectiveRemove` | |
| 158 | A collective under it | “×” | `data-k-popup="close"` | Closes the pop-up. | nothing on MOR | as #150 | none named | `clients/kit/src/dom.ts` | |

### Remove from Damgar…

*The box opened by Remove from Damgar… (`clients/kit/src/html.ts:removeSaid`, `clients/kit/src/dom.ts:openConfirm`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 159 | Remove from Damgar… | “Remove it”, under “Remove <name> from Damgar?” | `[data-k-remove-yes]` | Forgets the identity in Damgar. | nothing on MOR (forgotten in the local store) | `clients/kit/src/html.ts` (`removeSaid`) | none named | `page/ui.ts:mount (click)` → `damgar.ts:forget` | Nothing it published is withdrawn. |
| 160 | Remove from Damgar… | “Keep it” | `[data-k-remove-no]` | Keeps it, and shows the panel again. | nothing on MOR | as #159 | none named | `page/ui.ts:mount (click)` → `redrawPanel` | |
| 161 | Remove from Damgar… | “×” | `[data-k-close]` | Closes the box: nothing removed. | nothing on MOR | `clients/kit/src/dom.ts` (`openConfirm`) | none named | `clients/kit/src/dom.ts` | |

### Make one

*The pop-up “Make an identity”, opened from the panel's + Add (`page/view.ts:makeForm`, `makeWords`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 162 | Make one | “Make it” | `make` (form) | As #13. | reads: as #13 | as #13 | none named | as #13 | |
| 163 | Make one | “Publish it”, three words typed back | `make-confirm` (form) | As #14. | makes: as #14 | as #14 | as #14 | as #14 | |
| 164 | Make one | “×” | `data-k-popup="close"` | Closes the pop-up. | nothing on MOR | as #150 | none named | `clients/kit/src/dom.ts` | |

### Bring one

*The pop-up “Bring an identity”, opened from the panel's + Add (`page/view.ts:bringForm`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 165 | Bring one | “Contacts”, beside its ID | `data-k-pick-for="id"` | As #11. | reads: the contacts list (`contacts`) | `cmips/cmip-people-draft-2.md` | none named | `clients/kit/src/ids.ts:contactsButtonFor` | |
| 166 | Bring one | “Bring it” | `bring` (form) | As #12. | reads: as #12 | as #12 | as #12 | as #12 | |
| 167 | Bring one | “×” | `data-k-popup="close"` | Closes the pop-up. | nothing on MOR | as #150 | none named | `clients/kit/src/dom.ts` | |

### Use one from Kišib

*The pop-up opened from the panel's + Add (`page/view.ts:runnerForm`; program only): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 168 | Use one from Kišib | “Ask Kišib to pair” | `runner-pair` | As #15. | nothing on MOR | as #10 | none named | as #15 | Program only. |
| 169 | Use one from Kišib | “I approved it in Kišib” | `runner-look` | As #16. | nothing on MOR | as #10 | none named | as #16 | Program only. |
| 170 | Use one from Kišib | “Use it here” (or “Use it”) | `[data-runner-take]` | As #17. | reads: as #17 | as #17 | as #17 | as #17 | Program only. |
| 171 | Use one from Kišib | “?” beside “Kišib keeps the identity’s signing key on this Mac; Damgar holds none.” | `say` (kit export) | As #18. | nothing on MOR | none | none named | `page/view.ts:runnerForm` | Program only. |
| 172 | Use one from Kišib | “×” | `data-k-popup="close"` | Closes the pop-up. | nothing on MOR | as #150 | none named | `clients/kit/src/dom.ts` | |

### Contacts

*The kit's contacts panel, opened top left (`clients/kit/src/html.ts:contactsPanel`, `clients/kit/src/ids.ts:attachContacts`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 173 | Contacts | the search field | `[data-k-find]` | Narrows the list by nickname or name. | nothing on MOR | `clients/kit/src/html.ts` (`contactsPanel`) | none named | `clients/kit/src/ids.ts:attachContacts` | |
| 174 | Contacts | a contact's row | `[data-k-contact-open]` | Nothing, in Damgar. | nothing on MOR | none | none named | `clients/kit/src/ids.ts:attachContacts` | It opens a profile only where the app gives the kit one; Damgar gives none. |
| 175 | Contacts | “Nickname…” | `[data-k-nick]` | Opens “Nickname for …” (rows #179 to #181). | nothing on MOR | `clients/kit/src/dom.ts` (`askNick`) | none named | `clients/kit/src/ids.ts:attachContacts` | |
| 176 | Contacts | “Remove” | `[data-k-contact-do]` | Asks “Remove … from your contacts?” (rows #182 to #184). | nothing on MOR | `clients/kit/src/dom.ts` (`ask`) | none named | `clients/kit/src/ids.ts:attachContacts` | |
| 177 | Contacts | “Add to contacts”: “+ Add by ID…”, and a nickname | `[data-k-contact-add]` (form) | Adds a contact, with its nickname if one is given. | makes: the people cMIP's sealed list, its next version, private, sealed to the identity itself, left at its homes; reads: its latest version at the homes first | `cmips/cmip-people-draft-2.md`, its section 3 (`clients/kit/src/engine/people.ts`, `addContact`) | none named | `clients/kit/src/ids.ts:attachContacts` → `damgar.ts:contactChange` | Refused where Damgar cannot open what is sealed to the identity: “Nothing was signed.” |
| 178 | Contacts | “×”, beside “Contacts” | `[data-k-close]` | Closes the panel. | nothing on MOR | `clients/kit/src/html.ts` (`contactsPanel`) | none named | `clients/kit/src/dom.ts` (`closePanel`) | |

### Nickname for …

*The kit's dialog opened by Nickname… (`clients/kit/src/dom.ts:askNick`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 179 | Nickname for … | “Save” | `[data-k-nick-form]` | Gives or changes the nickname; left empty, takes it away. | makes: the people cMIP's sealed list, as #177 | `cmips/cmip-people-draft-2.md` (`setNick`) | none named | `clients/kit/src/dom.ts:askNick` → `damgar.ts:contactChange` | |
| 180 | Nickname for … | “Keep it as it is” | `[data-k-nick-skip]` | Changes nothing. | nothing on MOR | none | none named | `clients/kit/src/dom.ts:askNick` | |
| 181 | Nickname for … | “×” | `[data-k-close]` | Closes it: nothing changed. | nothing on MOR | none | none named | `clients/kit/src/dom.ts:openConfirm` | |

### Remove … from your contacts?

*The kit's question opened by Remove, in Contacts (`clients/kit/src/dom.ts:ask`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 182 | Remove … from your contacts? | “Remove” | `[data-k-ask-yes]` | Takes the contact out. | makes: the people cMIP's sealed list, as #177 (`removeContact`) | `cmips/cmip-people-draft-2.md` | none named | `clients/kit/src/dom.ts:ask` → `damgar.ts:contactChange` | |
| 183 | Remove … from your contacts? | “Keep it” | `[data-k-ask-no]` | Keeps it. | nothing on MOR | none | none named | `clients/kit/src/dom.ts:ask` | |
| 184 | Remove … from your contacts? | “×” | `[data-k-close]` | Closes it: nothing removed. | nothing on MOR | none | none named | `clients/kit/src/dom.ts:openConfirm` | |

### Contacts (beside a field)

*The list the kit opens beside any field that takes an ID (`clients/kit/src/ids.ts:attachContactsButtons`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 185 | Contacts (beside a field) | “Find by nickname or name…” | `[data-k-pick-find]` | Narrows the list. | nothing on MOR | `clients/kit/src/ids.ts` (`attachContactsButtons`) | none named | `clients/kit/src/ids.ts:attachContactsButtons` | |
| 186 | Contacts (beside a field) | a contact: its names and short ID | `[data-k-picked]` | Fills the field with its ID (mid1…), on a new line where the field takes several. | reads: the contacts list (`contacts`), as #31 | `cmips/cmip-people-draft-2.md` | none named | `clients/kit/src/ids.ts:attachContactsButtons` | Typing or pasting an ID still works. Escape or a tap outside closes it. |

### act card (kit)

*The kit's card for each act Damgar shows (in Waiting, Account, Lanes and a collective's part), with the signer's menu and the act's menu (`clients/kit/src/html.ts:card`, `signerMenu`, `actMenu`; `clients/kit/src/dom.ts:attachCards`; `page/ui.ts:attachCards`, its `choose`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 187 | act card (kit) | the signer's names, on a card | `data-k-menu="signer"` | Opens the signer's menu. | nothing on MOR | `clients/kit/src/html.ts` (`card`, `signerMenu`) | none named | `clients/kit/src/dom.ts:attachCards` | |
| 188 | act card (kit) | “Copy ID” | `copy-id` (menu key) | Copies the signer's ID. | nothing on MOR | `clients/kit/src/html.ts` (`signerMenu`) | none named | `clients/kit/src/dom.ts:attachCards` | Done by the kit itself. |
| 189 | act card (kit) | “Copy ID link” | `copy-link` (menu key) | Copies the signer's ID link. | nothing on MOR | as #188 | none named | `clients/kit/src/dom.ts:attachCards` | Done by the kit itself. |
| 190 | act card (kit) | “Open profile” | `profile` (menu key) | Opens a pop-up titled “You”, the signer's name, or “Their profile” (rows #202 and #203). | nothing on MOR | as #188 | none named | `page/ui.ts:attachCards` (`choose`) | |
| 191 | act card (kit) | “Follow: add to contacts”, on another's card | `follow` (menu key) | Asks for a nickname, then adds the signer to the contacts list (rows #204 to #206). | makes: the people cMIP's sealed list, as #177 | `cmips/cmip-people-draft-2.md` | none named | `page/ui.ts:attachCards` (`choose`) → `damgar.ts:contactChange` | README says “Follow and Mute say that contacts are Dub's” (its line 14); the code adds the contact here, to the one list every app reads. |
| 192 | act card (kit) | “Following: remove from contacts”, on a contact's card | `unfollow` (menu key) | Takes the signer out of the contacts list, without asking. | makes: the people cMIP's sealed list, as #177 (`removeContact`) | `cmips/cmip-people-draft-2.md` | none named | `page/ui.ts:attachCards` (`choose`) → `damgar.ts:contactChange` | |
| 193 | act card (kit) | “Tip”, Damgar's own item, on another's card | `tip` (menu key) | Opens “Tip <name>” (rows #208 and #209). | nothing on MOR | `page/ui.ts` (`signerItems`) | none named | `page/ui.ts:attachCards` (`choose`) | Not on one's own card. |
| 194 | act card (kit) | “Mute” (or “Unmute”), on another's card | `mute` (`unmute`) (menu keys) | Opens “Muting is Dub’s”: Damgar keeps no muted list (row #207). | nothing on MOR | as #188 | none named | `page/ui.ts:attachCards` (`choose`) | README says Mute says that contacts are Dub's; the code says muting is Dub's. |
| 195 | act card (kit) | the act's short ID, at the card's foot | `data-k-menu="act"` | Opens the act's menu. | nothing on MOR | `clients/kit/src/html.ts` (`card`, `actMenu`) | none named | `clients/kit/src/dom.ts:attachCards` | |
| 196 | act card (kit) | “Copy act ID” | `copy-act` (menu key) | Copies the act's ID. | nothing on MOR | as #195 | none named | `clients/kit/src/dom.ts:attachCards` | Done by the kit itself. |
| 197 | act card (kit) | “Open what it answers”, greyed, with “nothing” | `open` (menu key) | Nothing: always disabled in Damgar. | nothing on MOR | as #195 | none named | `clients/kit/src/html.ts:actMenu` | Damgar gives a card nothing it answers or corrects, and its `choose` has no case for it. The README lists it among the act's menu. |
| 198 | act card (kit) | “Why it’s valid” | `why` (menu key) | Opens “Why it’s valid”: each act judged from the rail's own evidence, with what you follow (row #219). | nothing on MOR (the lines judged when the card was drawn) | `wasm` `moneyJudge` | none named | `page/ui.ts:attachCards` (`choose`) | |
| 199 | act card (kit) | “Rely on it”, below the line | `rely` (menu key) | Opens “Rely on it” (rows #210 to #213). | nothing on MOR | as #195 | none named | `page/ui.ts:attachCards` (`choose`) | On every act (`signs: true`), as the code's comment gives it. |
| 200 | act card (kit) | “Anchor it”, below the line | `anchor` (menu key) | Opens “Anchor it” (rows #214 to #218). | nothing on MOR | as #195 | none named | `page/ui.ts:attachCards` (`choose`) | |
| 201 | act card (kit) | “Correct it”, below the line | `correct` (menu key) | Never shown: the kit shows it only on one's own act, and Damgar never marks one as its own; its pop-up would say “Corrections are Dub’s: Damgar signs no text.” | nothing on MOR | as #195 | none named | `page/ui.ts:attachCards` (`choose`) | README says “Correct it says that corrections are Dub's” (its line 14); in the code it cannot be reached. |

### Open profile

*The pop-up opened by Open profile (`page/ui.ts:attachCards`, its `choose`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 202 | Open profile | “Copy ID”, beside the ID whole | `copy` | Copies the signer's ID. | nothing on MOR | none | none named | `page/ui.ts:mount (click)` | It says: “Full record in Kišib. Their posts and profile are in Dub.” |
| 203 | Open profile | “×” | `data-k-popup="close"` | Closes the pop-up. | nothing on MOR | as #150 | none named | `clients/kit/src/dom.ts` | |

### Follow: add to contacts

*The kit's dialog opened by Follow, titled “Follow <name>: add to contacts” (`clients/kit/src/dom.ts:askNick`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 204 | Follow: add to contacts | “Add to contacts”, with a nickname | `[data-k-nick-form]` | Adds the signer, with the nickname given. | makes: the people cMIP's sealed list, as #177 | `cmips/cmip-people-draft-2.md` (`addContact`) | none named | `clients/kit/src/dom.ts:askNick` → `damgar.ts:contactChange` | |
| 205 | Follow: add to contacts | “Add without a nickname” | `[data-k-nick-skip]` | Adds the signer, without a nickname. | makes: as #204 | as #204 | none named | as #204 | |
| 206 | Follow: add to contacts | “×” | `[data-k-close]` | Closes it: nothing added. | nothing on MOR | none | none named | `clients/kit/src/dom.ts:openConfirm` | |

### Mute

*The pop-up “Muting is Dub’s”, opened by Mute or Unmute: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 207 | Mute | “×”, under “Damgar keeps no muted list: mute in Dub, from their card or profile.” | `data-k-popup="close"` | Closes the pop-up. | nothing on MOR | as #150 | none named | `clients/kit/src/dom.ts` | |

### Tip

*The pop-up “Tip <name>”, opened by Tip (`page/ui.ts:tipForm`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 208 | Tip | “Prepare the tip”: “Amount”; the unit (regtest satoshis chosen first); “What for (optional)”, at most 280 characters | `tip` (form) | Prepares the tip as a payment to make, waiting in To pay to be read and signed there; nothing signed. | nothing on MOR (a draft, kept in the local store) | `cmips/cmip-money-messages-draft-5.md` (the draft) | none named | `page/ui.ts:mount (submit)` → `damgar.ts:tip` | Then Waiting › To pay opens, where it is signed (row #39). |
| 209 | Tip | “×” | `data-k-popup="close"` | Closes the pop-up. | nothing on MOR | as #150 | none named | `clients/kit/src/dom.ts` | |

### Rely on it

*The pop-up opened by Rely on it (`page/view.ts:relyForm`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 210 | Rely on it | “?” beside “Relying on an act keeps it visible as disputed should its author ever disown it.” | `say` (kit export) | Opens the plain words. | nothing on MOR | `clients/genesis/src/witness.ts` (`WITNESS_EXPLANATION`) | none named | `page/view.ts:relyForm` | |
| 211 | Rely on it | the act to rely on: the card's receipts first, then its claims, then its invoice request | `name="act"` (radio) | Chooses which of the card's acts. | nothing on MOR | none | none named | `page/view.ts:relyForm` | With no act to choose, a line says so. |
| 212 | Rely on it | “Sign the witness act”: “Type RELY to sign the witness act” | `rely` (form) | Signs a witness act for the act chosen, and keeps a copy of that act where others look. | makes: Identity witness (15), public, at the homes and relays; the act's copy put at the homes and relays; reads: that copy, from the local store, the relays or the homes | `clients/genesis/src/witness.ts` (`witness`) | Identity draft 16, rules 10 and 11 (named, client conformance) | `page/ui.ts:mount (submit)` → `damgar.ts:rely` | Refuses one's own act. |
| 213 | Rely on it | “×” | `data-k-popup="close"` | Closes the pop-up. | nothing on MOR | as #150 | none named | `clients/kit/src/dom.ts` | |

### Anchor it

*The pop-up opened by Anchor it (`page/view.ts:anchorForm`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 214 | Anchor it | “?” beside “An anchor puts this act’s fingerprint on the Bitcoin chain, through a pooled anchoring service, paid here.” | `say` (kit export) | Opens the plain words. | nothing on MOR | none | none named | `page/view.ts:anchorForm` | |
| 215 | Anchor it | “Contacts”, beside “The anchoring service’s ID” | `data-k-pick-for="service"` | Fills the service's ID from the contacts list (row #186). | reads: the contacts list (`contacts`) | `cmips/cmip-people-draft-2.md` | none named | `clients/kit/src/ids.ts:contactsButtonFor` | |
| 216 | Anchor it | “Read its offer”: the act chosen; the service's ID | `anchor-offers` (form) | Reads the anchoring service's standing offer and its tiers. | reads: the service's public acts (its offers), at the homes and relays | `cmips/cmip-anchoring-draft-7.md` (`clients/ummia/src/anchor.ts`, `offers`) | none named | `page/ui.ts:mount (submit)` → `damgar.ts:anchorOffers` | “No standing offer of that service was found.” |
| 217 | Anchor it | “Anchor it: sign the payment’s request”, a tier chosen | `anchor` (form) | Prepares the anchor (the act's fingerprint, blinded) and signs its payment's invoice request; then Account › Anchors opens. | makes: money messages invoiceRequest (3), private, sealed to the anchoring service, at its inbox, fulfilling the tier's price tag; the blind kept in the local store | `cmips/cmip-anchoring-draft-7.md` (`wasm` `anchoringLeaf`; `tagFor`); `cmips/cmip-money-messages-draft-5.md` | Money draft 14, rule 18 (named) | `page/ui.ts:mount (submit)` → `damgar.ts:anchor` → `damgar.ts:signDraft` | |
| 218 | Anchor it | “×” | `data-k-popup="close"` | Closes the pop-up. | nothing on MOR | as #150 | none named | `clients/kit/src/dom.ts` | |

### Why it’s valid

*The pop-up opened by Why it’s valid: read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 219 | Why it’s valid | “×”, under the act's lines and “Each judged from the rail’s own evidence, with what you accept.” | `data-k-popup="close"` | Closes the pop-up. | nothing on MOR | as #150 | none named | `clients/kit/src/dom.ts` | |

### Correct it

*The pop-up Correct it would open; Correct it is never shown (row #201): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 220 | Correct it | “×”, under “Corrections are Dub’s: Damgar signs no text.” | `data-k-popup="close"` | Would close the pop-up. | nothing on MOR | as #150 | none named | `page/ui.ts:attachCards` (`choose`) | Not reachable. |

### short IDs and names (kit)

*How the kit shows an ID or a hash, and a name, on every screen (`clients/kit/src/ids.ts:who`, `idButton`, `hashButton`, `attachIds`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 221 | short IDs and names (kit) | a short ID or hash as a button: a person's, an act's, the request key's, a vault node's | `.k-idbtn` (kit `idButton`, `hashButton`) | One tap shows it whole; a second copies it (“Copied”). | nothing on MOR | `clients/kit/src/ids.ts` | none named | `clients/kit/src/ids.ts:attachIds` | No “Open profile” appears beside it in Damgar, which gives the kit no profile. |
| 222 | short IDs and names (kit) | “Ask again”, where a name was not reached | `[data-k-name-retry]` | Asks the names again. | reads: the name each identity published, at its homes, the relays its routes name and the places given (`names`) | `cmips/cmip-naming-draft-1.md`, as `clients/kit/src/engine/names.ts` names it (through `clients/dub/src/names.ts`, `namesOf`) | none named | `clients/kit/src/ids.ts:attachIds` → `damgar.ts:names` | Names are asked by themselves for each identity drawn without them. |

### layers and notes (kit)

*What the kit gives every pop-up, panel and note (`clients/kit/src/dom.ts:attachClosing`, the pop-up): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 223 | layers and notes (kit) | “←”, on a pop-up opened over another | `data-k-popup="back"` | Goes back to the pop-up under it. | nothing on MOR | `clients/kit/src/dom.ts` | none named | `clients/kit/src/dom.ts` (the pop-up) | Shown only when one pop-up was opened over another. |
| 224 | layers and notes (kit) | “×”, on a note under the top (“done” or an error) | `[data-k-status-close]` | Takes the note away; nothing else changes. | nothing on MOR | `clients/kit/src/dom.ts` | none named | `clients/kit/src/dom.ts:attachClosing` | |
| 225 | layers and notes (kit) | the Escape key, or a tap outside | `'Escape'` (its `keydown`) | Closes the menu open, else the last layer opened; asks first where typed text would be lost (row #226). | nothing on MOR | `clients/kit/src/dom.ts` | none named | `clients/kit/src/dom.ts:attachClosing` | |
| 226 | layers and notes (kit) | “Close it”, under “Close it?” | `[data-k-leave-yes]` | Closes it, dropping what was typed. | nothing on MOR | `clients/kit/src/dom.ts` | none named | `clients/kit/src/dom.ts:attachClosing` | |
| 227 | layers and notes (kit) | “Keep writing” | `[data-k-leave-no]` | Keeps it open. | nothing on MOR | `clients/kit/src/dom.ts` | none named | `clients/kit/src/dom.ts:attachClosing` | |

### a signing key changed elsewhere

*The kit's warning, titled “<name>: a signing key changed elsewhere”, shown when an act is refused because the key held here no longer counts, or the check finds it not current (`clients/kit/src/dom.ts:keyChanged`; `page/ui.ts:warnKey`, `SPENT_SAY`): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 228 | a signing key changed elsewhere | “Use the new words” | `renew` (form) | As #153; the warning then goes. | reads: as #153 | as #153 | as #153 | `page/ui.ts:mount (submit)` → `damgar.ts:renew` | |
| 229 | a signing key changed elsewhere | “×” | `[data-k-close]` | Closes the box; a line stays under the top: “<name>’s signing key was changed elsewhere: this app signs nothing more with the old one.” | nothing on MOR | `clients/kit/src/dom.ts` (`openConfirm`) | none named | `clients/kit/src/dom.ts:keyChanged` | |
| 230 | a signing key changed elsewhere | “Give the new words”, on that line | `keyChanged` (kit export: a listener on the button) | Opens the box again. | nothing on MOR | `clients/kit/src/dom.ts` | none named | `clients/kit/src/dom.ts:keyChanged` | |

### Kišib’s panel

*Kišib's own panel, inside Damgar's window, for an identity used through Kišib's runner (`clients/kit/src/dom.ts:openSlot`; `page/ui.ts`, its `b.ask`; program only): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 231 | Kišib’s panel | the panel, under “Drawn by Kišib · Damgar cannot read or change this frame”, opened by itself while Damgar asks Kišib to sign a money act | `openSlot` (kit export) | Shows Kišib's own panel, where the person approves or refuses the act, in Kišib. | reads: what Kišib's runner is asking now (`runner asking`, every 300 ms while an act is being signed) | the Dubsar runner cMIP (its section 4, as named) | none named | `page/ui.ts:mount` (`b.ask`) → `damgar.ts:runnerAsking` | Program only. What it shows and signs is Kišib's (Open). Only frames from Kišib's own origin are opened. |
| 232 | Kišib’s panel | “×” | `openSlot` (its close button) | Closes the panel; Damgar drops the request. | nothing on MOR (`runner drop`) | the Dubsar runner cMIP | none named | `clients/kit/src/dom.ts:openSlot` → `damgar.ts:runnerDrop` | Program only. Escape or a tap outside does the same. |

### Damgar, woken by <app>

*Damgar's own panel, inside the window of the app that woke it (Ask Damgar, 2A: `wake.ts`; program only): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 233 | Damgar, woken by <app> | “Authorise and sign”, under “<app> put the draft on MOR, sealed to you. Damgar found it there.” | `name="answer" value="sign"` (a form sent to Damgar's panel door) | Signs the draft the app put on MOR, as “Sign it” would in To pay. | makes: as #39 to #42, by the draft's kind | `cmips/cmip-money-messages-draft-5.md`; `wake.ts` | as #39 to #42 | `wake.ts` (its panel) → `damgar.ts:signDraft` | Program only. Not shown where the draft is unknown. README, “The gap, accepted”: an app could cover the frame. |
| 234 | Damgar, woken by <app> | “Decline” | `name="answer" value="decline"` | Declines it: nothing signed, nothing sent. | nothing on MOR | `wake.ts` | none named | `wake.ts` (its panel) → `damgar.ts:decline` | Program only. |

### web client banner

*The line across the top of every page of the web client (`page/view.ts:WEB_BANNER`, written into `static/web.html`; web client only): read, not run.*

| # | Screen | What the person sees | Handler | What it does | Act made or read | cMIP or Module | Core text and rule (MOR-REV) | Code | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 235 | web client banner | “For testing only. Test identities and test networks only, until MOR is frozen. No real money. Damgar holds no wallet.” and its “?” | `#for-testing-only` | Opens the risks in plain words: whoever serves the page's code could copy the keys brought here; the browser's storage can be lost or read; this page follows no chain. | nothing on MOR | none | none named | `page/view.ts` (`WEB_BANNER`) | Web client only; it shows even where the page's script does not run. |
| 236 | web client banner | “What is MOR?” | `[data-k-mor]` | As #30. | nothing on MOR | as #30 | none named | `page/view.ts` (`WEB_BANNER`) | Web client only. |

## Counts

`count.py` from the branch `claude/dubweb-prep-prompts` at `2fc24cd4e15a579e58112ca6d899b2ed50f166b5` (fetched, not committed), run from the Dubsar clone on this branch, made from `main` at `82b7be4`: `python3 -I ../count.py reports/dubweb/prep/inventory-damgar.md clients/damgar`. Its whole output:

```text
inventory: reports/dubweb/prep/inventory-damgar.md
rows: 236
     5  command line
     2  Pair this browser
    11  First, an identity
     6  Rules I follow (first use)
    10  the four tiles
    23  Waiting › To pay
    10  Waiting › To receive
     5  Waiting › For <collective>
     3  Waiting › + Paste an act to sign
     7  Waiting › To the vault
     2  Account › Summary
     2  Account › Payments
     2  Account › Shared deals
     2  Account › Under the lanes
     2  Account › Anchors
     4  Lanes › Asked
     7  Lanes › In force
     9  Lanes › Damgar’s own
     2  Lanes › Ended
     8  Settings › Where you are paid
     7  Settings › Rules I follow
     2  Settings › Homes and relays
     2  Settings › Every step by hand
    15  identity panel
     2  Words
     2  Line and homes
     2  New words from Kišib
     4  A collective under it
     3  Remove from Damgar…
     3  Make one
     3  Bring one
     5  Use one from Kišib
     6  Contacts
     3  Nickname for …
     3  Remove … from your contacts?
     2  Contacts (beside a field)
    15  act card (kit)
     2  Open profile
     3  Follow: add to contacts
     1  Mute
     2  Tip
     4  Rely on it
     5  Anchor it
     1  Why it’s valid
     1  Correct it
     2  short IDs and names (kit)
     5  layers and notes (kit)
     3  a signing key changed elsewhere
     2  Kišib’s panel
     2  Damgar, woken by <app>
     2  web client banner

code: clients/damgar/src/page/*.ts, read as text, never run
<button occurrences: 55
distinct data-action values: 19; built at run time: 1
distinct <form id> values: 17
commands in src/cli.ts: 4
data-* attribute names (occurrences): act (1), action (24), add (1), anon (2), collective (1), collective-remove (1), digest (4), grant (2), id (2), in (2), invoice (1), k-col (1), k-item (1), k-open (1), key (6), lane (1), on (1), rail (1), rail-card (1), refund (2), revoke (2), role (1), runner-take (1), service (1), tab (1), text (4), to (1), wallet (1)

data-action: 19 in the code, 19 named in the inventory

<form id>: 17 in the code, 17 named in the inventory

cli commands: 4 in the code, 4 named in the inventory

data-action built at run time (list each in a row by hand):
  ${e(action)}

hyphenated names in backticks in the inventory that are no data-action, form id, command or data-* name of the code (look again, or they are something else):
  copy-act
  copy-id
  copy-link
```

a count is not a check: it says how much was looked at, never that a row is right.

**Values not named in the inventory.** None: the script finds every data-action value (19), every `<form id>` (17) and every command (4) of the code named in a row.

**The one built at run time.** `${e(action)}` is `btn()` in `page/view.ts`, which `itemActs` calls with eight actions, each in its rows: `sign draft` (#39 to #42), `decline` (#45, #48, #49, #67, #96), `accept debt` (#46), `pay request` (#47), `sign receipt` (#66), `refuse invoice` (#63, #65), `grant lane` (#95) and `answer address` (#64). In Damgar's panel inside another app's window, a draft is signed or declined by that panel's own two buttons, not by these (rows #233 and #234).

**The three names flagged.** `copy-id`, `copy-link` and `copy-act` are not Damgar's: they are the kit's menu keys (`clients/kit/src/html.ts`, `signerMenu` and `actMenu`), done by the kit itself (`clients/kit/src/dom.ts:attachCards`). Their rows are #188, #189 and #196.

**What the script does not count.** It reads `clients/damgar/src/page/*.ts` only, so no number above counts the kit's own handlers (`clients/kit/src/`: the panels, menus, pop-ups and contacts) or Damgar's panel inside another app's window (`src/wake.ts`); their rows were found by reading. The 55 `<button` occurrences are not 55 rows: one occurrence can draw a button on every card, and some draw only in one branch (through Kišib, in the web client, once something was read back). The `data-*` names that are no action carry what a handler reads, on the button or form of a row: `[data-digest]` (what was read back: signed only if it still matches), `[data-key]`, `[data-id]`, `[data-grant]`, `[data-lane]`, `[data-revoke]`, `[data-role]`, `[data-on]`, `[data-in]`, `[data-text]` (what Copy copies), `[data-invoice]`, `[data-wallet]`, `[data-rail]`, `[data-rail-card]`, `[data-collective]`, `[data-service]`, `[data-act]` and `[data-to]`.

**A handler with no button.** The page's click listener has a `case 'renew'`, but neither the page nor the kit draws a `data-action="renew"`: New words from Kišib is the form `renew` (rows #153 and #228). The six operations that no button reaches are in Open, item 9.

## Open

The rows whose act, cMIP or core rule could not be told, each with what was looked at.

1. **Kišib's panel** (rows #231 and #232). What the panel shows, and the act Kišib signs on the person's word, are Kišib's. Looked at: `page/ui.ts` (its `b.ask` wrapper and its use of `openSlot`), `damgar.ts:runnerAsking`, `runnerDrop`, the `RUNNER_…_SAY` texts, and the header of `clients/dub/src/runner.ts`. Kišib's runner and panel were not read.
2. **The Dubsar runner cMIP's draft** (rows #10, #15, #16, #17, #168 to #171, #231). `clients/dub/src/runner.ts` names `cmips/cmip-runner-draft-2.md`; `damgar.ts` names draft 3 (its 7.5); `cmips/` holds drafts 1 to 6. The sections the code names (3.2, 3.5, 4, 7.4) were not looked up in any of them. Looked at: the comments in `damgar.ts`, `page/ui.ts` and `page/view.ts:runnerForm`.
3. **Damgar, woken by an app** (rows #233 and #234). Which app opens the frame, and what it shows around it, is that app's. Looked at: `wake.ts` (its panel page and its doors) and the README's “The gap, accepted”.
4. **The clock for lanes** (row #103). The code names “the grant limits cMIP, 3.1” with no draft; `specs.ts` lists `cmips/cmip-grant-limits-draft-1.md`, and other places name drafts 2 and 3. Which timestamp text judges the clock's stamps, and where, was not followed into `clients/grants/src/limits.ts`. Looked at: `page/view.ts:inForcePane`, `damgar.ts:setClock`.
5. **The drafts in the list of rules, against the drafts named where acts are made** (rows #19 and #125, with #39, #43, #78, #79, #95, #108, #89). `specs.ts` shows the payment cMIP's draft 3, while the vault names draft 4 and paying without your name draft 6; the grant limits cMIP's draft 1, while lanes name drafts 2 and 3; the money messages cMIP's draft 5, while `MESSAGES_SPEC` is draft 4's test hash and the README says draft 3 (its line 52); the conversion cMIP's draft 3, while a route names draft 5. Which draft each act follows was not settled here: each row gives the draft named where its act is made. Looked at: `specs.ts` (`ACCEPTABLE`), `messages.ts`, `total.ts`, the comments in `damgar.ts`, and `cmips/` for each file named.
6. **Core rules named in older drafts** (rows #95, #108, #99 and #114: Agreements draft 15, rule 73; rows #68, #71, #156 and #136: Agreements draft 17, rules 56 to 60; rows #38 and #60: Money draft 9, rule 7; rows #39 and #47: Money draft 10, rule 7, in `route`; row #46: Money draft 8, rule 15, in a comment). Looked up at `MOR-REV` by number only (`spec/MIR-agreements-draft-24.md`, rules 56 to 60 and 73; `spec/MIR-money-draft-14.md`, rules 7 and 15): the headings fit what the code does; the texts were not compared.
7. **A published name** (row #222). The act a name is published in, and where `names` reads it, were not followed past the kit's engine: `clients/kit/src/engine/names.ts`, whose header names `cmips/cmip-naming-draft-1.md` and says where it reads (the homes, the relays the routes name, the places given), and `clients/dub/src/names.ts` (`namesOf`), which it calls and which was not read.
8. **The browser's wallet** (row #50). What the browser's wallet does is outside MOR. Looked at: `page/ui.ts` (`webln`) only.
9. **Operations with no row.** `pay tag`, `confirm purchase`, `leave` and `runner unpair` are in `ops.ts`, and the program's `code` and `unpair` in `server.ts`, but no page button reaches them: their acts were not inventoried. Looked at: `ops.ts` (`OPS`), `server.ts`, a search of `src/page/`, `src/web/` and the kit for each, and a search of `clients/` for their callers. Dub calls `confirmPurchase` on Damgar's engine (`clients/dub/src/money.ts`); Damgar's tests call `pay tag` and `confirm purchase` (`test/route.test.ts`, `test/anonymous.test.ts`); nothing found calls `leave`, `runner unpair`, `code` or `unpair`. The launcher (`clients/desk/src/launch.ts`) gets its pairing code at the program's local door (`/local/code`, `clients/desk/src/local.ts`), not through `code`.
