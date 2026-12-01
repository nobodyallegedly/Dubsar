# The sub-act by fire: DubWeb's section, the screens

**DubWeb's section, final, 1 December 2026, for DubLaw's report to quote whole.** It is `S1/section-draft-2.md` (session S3, commit `bdaddee`, branch `claude/dubweb-sa-s1-screens-fo2hyz`, PR 42), with DubLaw's reading of three points applied below by DubWeb. It was read by a stranger (S2, `S2/read.md`, branch `claude/dubweb-sa-s2-read-s3pzx7`, `76c8f8c`), and every disagreement is answered in writing (`S1/answers-to-S2.md`, `bdaddee`). It replaces `S1/section-draft.md` and `S1/section-draft-2.md`, which stay as they are.

**Since S3: DubLaw's reading of S2's points 23, 25 and 27** (`reports/dublaw/investigations/sub-acts/on-dubweb-s2.md`, branch `claude/dublaw-sub-acts`, `83fa373`), which S3 did not see. Where the text below sends these to DubLaw as open, read them as DubLaw answered:
- **23, the opener when its sub-act is refused:** a gap in the texts read. DubLaw's lean: the opener stands or falls by its own rules; a refused sub-act is "not shown" with its rule, and reaches back to nothing. DubWeb's line "your agreement would stand, and open nothing" rests on that lean, labelled DubLaw's.
- **27, "filling":** a correction to DubLaw's notation. `opened by` reads "each assent naming party 2's role"; whether it fills stays K5's. The block lines below already say "naming", not "filling".
- **25, an invoice serving another's assent:** a finding, not the sub-act's. `serves` is any signer's to write (Money rule 13), and an invoice binds nobody alone (rule 8). The header says "serves your assent", never "agreed". For the MOR lead, through DubLaw.

*DubWeb, session S3 (S1's author, answering the stranger's read), 1 December 2026, for DubLaw's report, to be quoted whole once it is final by `docs/dubs/common.md`. Author: Nobody, allegedly. Under the lead's order and the three Dubs' seams. It replaces `section-draft.md` (commit `f7ad870`), which is left as it was; every change answers a finding of S2's read (`reports/dubweb/investigations/sub-acts/S2/read.md`, commit `76c8f8c3`), and is tagged "(S2 n)" where it is made. DubWeb's wording unless quoted. **Sketches only, never a cMIP, never a rule**: the sub-act is an idea under test, and nothing here is built on it. Marks: TRACED (to a text, named), COUNTED (by a command, rerunnable), INFERRED (DubWeb's reading). NEW: lacking in the drafts and in the other Dubs' sketches, listed once in §3. A line that rests on a NEW says which, in square brackets: `[W11]` is DubWeb's, `[DubLaw's NEW]` and `[DubPay's NEW 4]` are theirs. Used is not checked. Licence: CC BY 4.0 (`README.md`).*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on drafts (Agreements draft 26, Money draft 15, the header draft 2), not a frozen core. Test identities only; nothing signed, posted or paid.

The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

## 1. In plain words

A sub-act is a second act that appears when someone signs a first one. DubWeb's question: what does each person see of that second act, before and after, and can they tell it from an ordinary signed act.

1. **The act a person signs says nothing about what it sets off.** Ben's agreement, taken alone, reads "I agree to these Terms". The recipe sits in Ana's Terms, not in Ben's act. So the screen must add a line the act's own bytes do not give: "signing this also signs…". Without that line, the sub-act is invisible at the one moment it matters.
2. **The text on the header is a forecast, not the thing signed.** Ana's tool wrote "an invoice of 10 to Ana" into the header before any taker existed. What Ben's signature really covers is the recipe. The two agree only if Ben's app runs the recipe itself, before he signs, and compares. An app that cannot run it must say "unchecked". And today's header rules give an app no way even to find the sub-act's block, or to compare it with the recipe: both must be added (S2 6, 7).
3. **Someone who signs a receipt can set off a recipe in Terms they never read.** A receipt names the Terms only through the invoice it answers. With a sub-act, that invoice is a name only someone holding the taker's agreement can trace back (S2 11). And any receipt answering the invoice closes it, whoever brings it in, whatever it paid (S2 22).
4. **Hop or chain can be told on screen, by three things, all new:** the signer line reading "none: carried by…", the "opened by" line, and a written form for a sub-act's name that does not look like an act id. They tell the truth only where the reader's own app wrote them from the bytes (S2 18).
5. **A sub-act's name can be worked out by anyone who holds the taker's agreement,** and the keepers of the Terms hold every one. A signed invoice's id cannot be guessed; this name can. So a receipt, an invoice end or an open book that shows the name tells them whose invoice was paid (S2 12, 29). Principle 10 holds only if open books never show it.
6. **An app can never say "this signature sets off nothing else".** It can say "as far as I can see", naming the Terms it read (S2 30).
7. **By his measure**, the taker signs the same two acts as today and the seller none; the cost moves into the taker's app, which must hold the recipe and run it, and into what is shown twice on screen (the price, up to four times).

## 2. What was read, at which commits

Each MOR file by `git show <commit>:<path> | sha256sum`, from a clone with no file checked out; the three pinned drafts match `PINS.md` in full. Read again by S3 for this draft.

| What | Where | Commit | SHA-256 |
|---|---|---|---|
| The header, draft 2, whole | MOR PR 433, `docs/header/header-section-draft-2.md` | `54e5566a` | `7c73a115…725bd0d7`, **matches** |
| Money, draft 15, whole | MOR PR 509, `docs/money-redraft/MIR-money-draft-15.md` | `50dc49b6` | `4f324c59…b80b88f8`, **matches** |
| Agreements, draft 26 (only the lines cited here and by the two Dubs: §3.6's answers, 5.2.4, 5.3.1, 5.8.2, 5.9.2, 5.10.2, 5.10.6, 5.12.3, 5.12.4, 5.12.9, 5.13.2, §6's opening; not the whole draft) | MOR PR 292, `docs/agreements-from-scratch/draft-26.md` | `d631e713` | `f116472d…1223fbe75`, **matches** |
| The ledger entry "Sub-acts: "also sign this", one hop" (PR 529), whole, with its Arrived at; that entry only | MOR main, `docs/decisions.md` | `3b0a1b83` | `ef761787…` |
| The lead's note, whole | MOR main, `docs/lead/notes/2026-11-30-exploration-sub-acts.md` | `3b0a1b83` | `7e88778d…` |
| His principles; what stands now (S2 3) | MOR main, `docs/lead/principles.md`, `docs/lead/what-stands-now.md` | `3b0a1b83` | `9f580f90…`; `923fc936…` |
| `CLAUDE.md`; `PINS.md`; `docs/dubs/common.md`, `dubweb.md`; `docs/decisions.md` | Dubsar main | `da8c6fd` | |
| DubWeb's seams | `claude/dubweb-sub-acts` | `635689ac` | `b3a28a25…` |
| DubLaw's notation | `claude/dublaw-sa-s-cases-bsd5pd`, `reports/dublaw/investigations/sub-acts/S/notation.md` | `d613f311` (unchanged at `eb3bdfd7`) | `e3382de3…` |
| DubLaw's cases 1, 2, 5, 6, 7, 8, 9, second hop, layer question; its report | same branch, `S/cases/`, `S/report.md` | `eb3bdfd7` | `6707a036…`, `552d743e…`, `e37dd2d0…`, `28fdbd09…`, `62cf6c49…`, `db1a36fd…`, `fa5dbc93…`, `63d23eef…`, `bc198fa3…`; `31457fd7…` |
| DubLaw's record of his answer (S2 4) | `claude/dublaw-sub-acts`, `reports/dublaw/investigations/sub-acts/answers-him.md` | `48b33b54` | `61fdb503…` |
| DubPay's section and sketches (M1, M3, M4, M7) | `claude/dubpay-sa-p1-money-cases`, `reports/dubpay/investigations/sub-acts/P1/` | `00e5c121` | `99e4622e…`; `aa1d799b…` |
| S1's draft; S2's read | `claude/dubweb-sa-s1-screens-fo2hyz`; `claude/dubweb-sa-s2-read-s3pzx7` | `f7ad870`; `76c8f8c3` | `dc4f4530…`; `fb7b2c9b…` |
| Split, draft 3, its vectors and check (for two counts rerun, §5 case 3) | Dubsar main | `da8c6fd` | |

**The wall.** MOR was read only at those commits, and only the files named. On sub-acts, only the ledger entry and the lead's note. No later MOR file about sub-acts was met; nothing of Fable's attack, or written from it, was met. S1's draft and S2's read are DubWeb's own sessions' work, read because the task names them (S2's note on this, in its §1, stands; whether the wall reaches a Dub's own session is the lead's to say). The header's companion, DubWeb's `prompts.md` and the lead's order were not read by S3.

## 3. The words used, and everything NEW (for DubLaw), once

**Field names** are DubLaw's (`sub_acts`, `socket`, `target`, `opens`; the name `tagged_hash("MOR/sub-act", [opener, entry])`; `signer: none: carried by`; `opened by`) and DubPay's (its entry 1, its index, its NEW 1 to 10). Every one of them is NEW to the drafts, theirs: every line below about a sub-act rests on them, said here once. Line names (C1 to C5, M1, M3, A1, A6, A7, A8, D1 to D5) are the header draft 2's. Carrier, opener and target are DubLaw's three roles (its layer question).

**"The act above"** is the opener: the act a person signs. The carrier is the Terms that hold the recipe. They are one act only where `opens` is `self`.

**The three words** (principle 2), word first, for each sub-act shown before a signature. They say what the app could check of the display, never whether the deal is good (principle 1). The line between **refused** and **unchecked** is draft 26's own test for a final answer: "If an act the verifier does not hold could change the answer, the answer is never invalid" (§3.6, TRACED) (S2 16).

- **checked**, naming the cMIP: the app holds the opener it has prepared, the Terms, and the recipe's cMIP; it has computed the sub-act; a block for it is on the header `[W12]`, and every line of that block that is not `to come` matches what was computed and the Terms' entry `[W11]`.
- **unchecked**, with why, for what may change:
  - a cMIP is not held (DubLaw's notation §5: the name still known);
  - the Terms on the opener's route are not held;
  - the opener is a tip of an unresolved fork (5.12.3; 5.12.9: "shows the fork as unresolved, until 5.12.4 resolves it");
  - the opener was not found at the keepers read: "as far as I can see", naming how many (draft 26's **not shown**; principle 7);
  - the opener's own answer is unchecked `[DubPay's NEW 9]`;
  - no act of the computed payee agreeing to the Terms is held, "as far as I can see" `[DubPay's NEW 4]`;
  - the rail's answer on a receipt is pending or unknown `[DubPay's NEW 7]`;
  - whether anything else opens on this act (§4.5).
- **refused**, with why, only for what is final: no act the app does not hold could change it.
  - the opener is invalid;
  - a line does not match: what the header's block shows against what was computed, or against the Terms' entry `[W11]`; a block that shows an act where the recipe gives none (S2 26);
  - an entry has no block, or a block no entry `[W3]`;
  - the computed act carries `sub_acts` `[DubLaw's guard (b)]`, or is, in Money's words, "not a Money act";
  - `opens` names no signed act `[DubLaw's guard (a)]`;
  - an entry's socket names no cMIP `[W10]`.

The verifier's own words (DubLaw's: shown, unchecked, not shown; Money's: settled, not settled) are shown beside these, marked as the verifier's, never in their place.

**NEW, for DubLaw to take, change or refuse** (each INFERRED, DubWeb's lean). W1 to W10 are S1's; W6 is changed; W11 to W13 are added after S2's read.

| # | What | Why the screen needs it |
|---|---|---|
| W1 | A client-shown line on the opener, **`also signs`**: from the bytes of the Terms on the opener's route, one entry per sub-act the signature sets off, with the count first. Like M3, "never written in a text's header" and never compared | the opener's own lines say nothing of a sub-act (§4.1) |
| W2 | A written form for a sub-act's **name** that is not `mact` | "A verifier cannot tell two kinds of fingerprint apart by their bytes" (encoding 3, E5, as DubLaw quotes it); neither can a reader, if both are shown as `mact` |
| W3 | **A block for every entry, an entry for every block**: Terms whose `sub_acts` entry has no block in the text `body` names, or a block whose `opened by` names no entry, are shown **refused** | his words: "the sub act needs its full text somewhere"; nothing in the bytes makes a block exist (§5, case 7) |
| W4 | **The opener reaches the carrier by its own route to its text.** A recipe whose block is not in the text the opener finds is not "on the same header as the act above" | a receipt opening a recipe in Terms its route never reaches (§4.5; the second hop). The only bound in any text read on what a signature may set off (S2 30) |
| W5 | A **route through a sub-act's name**: the header's routes table has a receipt find its text "through `answers`, the invoice it answers"; a computed invoice is found only by whoever holds its opener | §4.5 |
| W6 | *Changed (S2 14).* **Not** a value of M3, which stays as written. A note the client shows beside `carried by`, where the reader signed the carrier: "Terms you signed". Client-shown, never in a header, never compared | M3 gives Ana `nothing you signed` for her own recipe's result, and that is what its form gives (§5, case 1) |
| W7 | The **mark** on `answers` and `closes` (DubLaw's notation §3; DubPay's NEW 6) kept, whatever form it takes | it is the only thing that lets a receipt signer's app say "unchecked" where it would otherwise say nothing (§4.5) |
| W8 | The **big warning returns** before a signature on an act of any layer that opens a recipe held in Terms | principle 12 says "before signing or paying under Terms"; a receipt that opens an invoice end is such a signature |
| W9 | In the recipe's D group, **what of the opener the cMIP reads** (its declared inputs) | case 5, way 3: a choice hidden in what the opener names cannot be seen on screen otherwise |
| W10 | An entry whose socket names **no cMIP** is shown **refused** | his words: "sub-acts is not be used bare" |
| W11 | *Added (S2 6).* **A sub-act's block is compared with its entry in the Terms' `sub_acts`**: its `kind` with the entry's `target`; its `opened by` with the entry's position, its `opens` and the cMIP's fingerprint | the header draft 2's matching compares an act's lines with that act's own block, never one act's block with another act's field. Without it nothing ties the block to the recipe (§4.2; case 7, rows 4, 5, 7) |
| W12 | *Added (S2 7).* **A sub-act's block is picked by `opened by`**: the Terms its opener's route reaches, and the entry's position. Never by `signer`; two blocks of one kind under one Terms are told apart the same way | the header picks "the block whose `kind` is the act's, whose `signer` is the act's or written `to come`"; a computed act has no signer, and its block reads `none`: as written it has no block (§4.1) |
| W13 | *Added (S2 18).* **`carried by` names two things only: the carrier and the opener**, each a signed act. What the opener answers or names is written in `opened by`, apart | DubPay's block for the end reads `carried by act 1 and each receipt answering act 2`; act 2 is unsigned, and a reader takes it for a second hop (§4.3) |

## 4. What holds in every case

### 4.1 The opener's own lines never mention the sub-act

The header draft 2 gives an act the lines of "the fields that act carries, and no others" (TRACED). An assent carries `terms`, `kind`, `role`, `previous` (DubLaw's case 1). Its lines are therefore: `act`, `signer`, `kind: Agreements, Statement, assent`, `text: through` the Terms, `chain: terms` the Terms, `role: party 2`. That is a complete translation of the bytes Ben signs, and it does not say that an invoice follows. The recipe is in the Terms' bytes (`sub_acts`), reached through `terms`.

So the honest screen has three parts, and says which is which:

1. **The opener's lines**, from its bytes (the header's template).
2. **`also signs`** `[W1]`, from the Terms' bytes and the app's own computation: the sub-act as it will be for this signer, with its name and the three words.
3. **The header's block** for the sub-act, as Ana's tool wrote it, each line marked matching, not matching, or not in the header (the header draft 2's three, "Client conformance: matching", TRACED).

**What part 3 gives under the header draft 2 as written, and what it needs** (S2 6, 7). As written, the computed invoice S has no block: no block's `signer` is its own or `to come`. It falls to "the block of the nearest act on its route that has one": through `serves` to the assent (no block), through its `terms` to the Terms' block. Then (TRACED to the matching):

- `amount` is compared, with the **Terms' own** A6: "so the Terms' `amount` is compared with what an invoice asks". **This is the one `matching` that follows as written.**
- `receiver` is "not in the header": the Terms' block holds no M1.
- `kind`, `signer`, `text`, `chain` are common lines: "shown, not compared".
- Nothing is compared with the sub-act's own block, and nothing compares that block with the Terms' entry.

With W12 the app finds the sub-act's block; with W11 it compares that block with the entry. Only then are the marks below more than the amount's.

A sketch of Ben's screen in case 1, before he signs (a sketch, not a design; the forms are placeholders):

```
BIG WARNING: this version of agreements is not to be used bare.   [read]

You are signing
  act: mact1…A                      known before you sign
  signer: mid1…ben (you)            checked against your identity's record
  kind: Agreements, Statement, assent
  text: through mact1…T, by terms
  chain: terms mact1…T
  role: party 2                     the header's party 2 is a spot: matching

also signs (1)                                                        [W1]
  checked, under mspec1…invoice-from-assent (held): worked out by this app
  kind: Money, Invoice              matching its block and the Terms' entry   [W12, W11]
  signer: none: carried by Terms mact1…T (signer mid1…ana) and this assent
                                                    [DubLaw's NEW form; W13]
  receiver: mid1…ana                matching its block            [W12]
                                    (without W12: not in the header)
  amount: 10 <unit>                 matching the Terms' amount (the header as
                                    written); and its block       [W12]
  chain: serves this assent         not in the header (to come)
  name: <sub-act name>              a sub-act's name, not an act id   [W2]
  cmip: mspec1… in sub_acts, entry 1                [DubLaw's NEW D group]
  fee: <rate>, paid to <who>        only where the recipe's specification
                                    states one (D4)
  your place: the spot's own answer, shown apart (case 8)

set off later, not by this signature (1)
  kind: Money, Invoice end; closes the invoice above
  opened by any receipt answering that invoice, brought in by anyone;
  if it pays short, it closes the invoice not settled
                                  [until DubPay's NEW 7 is answered]

who can work out this invoice's name
  anyone holding your assent; the Terms' keepers (<n>, the Terms' A7) hold it
```

Changed from S1's sketch: `act` and `text` restored (S2 5); each `matching` says against what, and which NEW it rests on (S2 6, 7); the fee line (S2 29); "by your receipt" gone (S2 22); the keepers named (S2 29).

### 4.2 Is the header's block the human translation of what the signature covers, and nothing more?

**No: it is part translation, part forecast, and it is silent on the part that makes the sub-act the signer's own** (INFERRED).

- **Translation** (a signed byte behind the line): `kind` (the entry's `target`); `opened by` (the entry's position, its `opens`, the cMIP's fingerprint); the D group on the Terms' block (D1 `in sub_acts, entry 1`). The bytes are in the Terms, so no cMIP is needed to compare them. **But no rule of the header draft 2 makes the comparison** (S2 6): the D group is listed for `body`, `completion`, `powers`, `condition`, the spots and the keepers' socket, not for `sub_acts` `[DubLaw's NEW D group]`; and a block is never compared with another act's field `[W11]`.
- **Forecast** (no signed byte; what the cMIP will compute): `receiver`, `amount`, `chain`, `text`. They are signed as words, since the header is lines inside a Text act that the Terms name by act id (DubLaw's case 7, TRACED there), but nothing ties them to the recipe. An app can check them only by running the cMIP. **And they meet a rule of the header S1 did not test them against** (S2 8): "A header MUST NOT be written by hand: a tool writes it, from bytes, and from nothing else" (TRACED). For a sub-act the Terms open themselves (`opens: self`), the tool can compute the act whole and write its lines from those bytes. For a per-taker sub-act no bytes of it exist when the text is written, and the header's own form for "A value the tool cannot know from bytes when it writes the text" is `to come`. By the header as written, then, a per-taker block's `receiver` and `amount` are `to come`, and the block shows of the sub-act only its `kind` and `opened by`. His sentence asks more: "the sub act needs its full text somewhere so naturally it’s on the same header as the act above". The two meet here; the MOR lead's to weigh, through DubLaw (§7, question 2).
- **More than the bytes:** `signer: none: carried by…` translates no field. The header's own test is "A line with no byte behind it has no place in the template" (TRACED). DubLaw marks the form NEW; DubWeb adds that it fails that test as written, and is still the line a reader most needs (§4.3). And "each assent **filling** party 2" says more than the entry's bytes: `opens` reads the assent's `role`; whether it fills is K5's (5.10.2) (S2 27; case 8). DubWeb's sketches read "each assent naming party 2 in `role`". The form is DubLaw's; the correction is sent, not made in its files.
- **Less than the signature covers:** the block is written "before any reader is known" (the header's words for M3). For a per-taker sub-act the one value that makes it this taker's, `serves`, is `to come`, and its name is absent. The header's matching shows a line held as `to come` "as not in the header" (TRACED). So the per-taker act exists on no header; it exists only in the taker's app, at the moment before signing.

**What makes the app's computed line a translation at all** is DubLaw's guard (c): the cMIP reads only the opener and what it and the Terms name. Those are bytes the signature covers, by fingerprint. With draft 26's "the acts held" (§6) the computed act would depend on bytes no signature covers, and no app could show the signer what they sign for. **DubLaw's answer on (c) decides DubWeb's.** DubPay's NEW 7 (the rail Module's answer as an input to the invoice end) brings back one input the receipt's signature does not cover: the rail's word (pending, valid) changes with time. Before signing a receipt the app can then show the end only as "follows once the rail answers valid". **DubPay's answer on NEW 7 decides that line.**

### 4.3 Hop or chain, on screen, without the bytes

A reader can tell one signature over two acts from two signed acts **only by lines an app adds**, all NEW:

| On screen | A sub-act (one signature, two acts) | A chain (two signatures, two acts) |
|---|---|---|
| `signer` (C2) | `none: carried by` the carrier and the opener `[DubLaw's NEW form; W13]` | a `mid` |
| `opened by` `[DubLaw's NEW line]` | present, naming the Terms' entry and the cMIP | absent |
| The act's own name (C1) | a sub-act's name, in a form of its own `[W2]` | `mact` |
| Where another act points at it (`answers`, `closes` in C5) | the same form `[W2; DubPay's NEW 6]` | `mact` |
| `your signature` (M3) | as today, by its form; the reader's tie to the carrier is W6's note | as today |

By the bytes a verifier "knows it's a hop" (his words). A reader knows it only if the app is one that writes those lines. An app older than the idea cannot show a computed invoice as a signed one, for two reasons in the sketches themselves (TRACED to them): the Terms need "a new specification hash" (DubLaw's notation §2), so an older app does not read them as Terms it knows; and a receipt whose `answers` holds a marked name is, to today's Money, "not a Money act" (DubPay's section, "What breaks" 3). That protection lasts only while the mark and the new hash are kept: W7.

**One hop, read off the screen** (S2 18, both halves). The test reads **the opener alone**: the one act `carried by` names beside the carrier has a `signer` that is a `mid`. What that opener answers does not enter the test: DubPay's block for the end reads `carried by act 1 and each receipt answering act 2`, and act 2 is the computed invoice, unsigned; read word by word it looks like a second hop, and is none, since the opener is the receipt. Hence W13. And lines show a hop **only where the reader's own app wrote them from the bytes**. A header's lines are the seller's tool's; a reader who trusts those alone trusts that tool (case 7). S1's "The lines alone show it; no bytes are needed" is withdrawn.

### 4.4 Principle 10: the name can be worked out

"The person who paid is never shown" (principle 10). Rewritten after S2 11, 12, 13, 29 and 31.

**What Money already links, by design.** Rule 13: "A receipt that answers an invoice names it in `answers`; through that invoice it names the act the invoice serves. That is how a payment names the Terms it read" (TRACED). An invoice's `serves` may name "Terms, or an assent". So a receipt answering a signed invoice that serves an assent is linked to that assent today, for anyone who holds the invoice. That is not a link to the payer, and not one a payee adds against rule 12: rule 12 is about "the payer's MOR identity", and an assent names the **taker**, who may not be the one who paid. S1's sentence "That is a link to the payer the payee adds, which rule 12 says a payee never adds" is withdrawn, with the finding built on it.

**What a sub-act changes: who can follow the link** (INFERRED). A signed invoice's act id is learned only from whoever gives the invoice, and a signed invoice is "private by default, visible to whom their signer gives them" (Money draft 15, TRACED). A sub-act's name is `tagged_hash("MOR/sub-act", [id(A), entry])` (DubLaw's notation §3): a public function of the opener's act id. Anyone who holds the assent works it out. A sub-act has no signer to give it, so it is "as visible as A and T, which compute it" (DubPay's M1, "What breaks" 4; its NEW 8).

**Who holds the assents.** First, **the Terms' keepers** (S2 29): where Terms name keepers, an act counts "where it is at the where they state" (5.8.2, TRACED), so every assent that counts is at them, and each keeper can work out every taker's invoice name. They are shown on the Terms' block (A7). Then anyone the assents are given to, or any reader, where they are public.

What follows, case by case in §5:

- The name appears in the receipt's `answers` and the invoice end's `closes` `[DubPay's NEW 6]`. Where a rail Module uses a payment commitment, the name is **committed in** it, not shown by it: the commitment is a hash, and it is commentary in Money draft 15, "one such way" among the open technical parameters (S2 13). Whoever is shown a receipt or an end and holds the assents learns **whose invoice was paid**, when, and by what proof, whoever brought the receipt in. Whether that person paid, the name does not say.
- **Open books DubWeb ships.** A book that lists settled invoices by name, or receipts with `answers`, tells the Terms' keepers, and anyone else holding the assents, whose invoice each payment answered. Money draft 15 says "public views SHOULD aggregate" (TRACED); DubWeb's lean is stronger for its own books: an open book never shows a sub-act's name, nor a receipt's `answers` or an end's `closes` that holds one.
- **A payee's own public view** (S2 31) is not covered by that lean. Money: "Who may see its receipts is its choice, from counterparties only, the default, to public". Where a payee chooses public, each receipt's `answers` holds a computed name, and each end's name follows from the receipt's own id (`tagged_hash("MOR/sub-act", [id(R), 1])`, DubPay's M1). With the assents, every taker's invoice is linked to its payment, by the payee's choice under a "SHOULD", not the taker's. **DubPay's, with its NEW 8; not decided here.**
- **Each rail's proof cost is DubPay's.** P1 states two: on a push rail, "anyone holding a push rail's public proof can bring it in as a receipt" (rule 12's stated cost, in its M1, "What breaks" 3); on Lightning, "the proof is the preimage, which Ben holds after paying" (M1, INFERRED there). DubWeb adds none. One question is DubPay's and decides the worst case: where a **push** rail Module's field 13 binds the purpose, the rail's own public record commits to the sub-act's name, and the payment is tied to the taker's assent in public, outside MOR, with no receipt shown at all.
- **What the act above names is DubLaw's:** the assent names the Terms and the role and is signed by the taker (case 1); the computed invoice names the assent in `serves`; `to` is absent (DubPay's M1). The header gives no line to "the payer, or a gift" or to `to` (TRACED), and none is proposed.

### 4.5 A signer who is not assenting: what are they shown of the recipe?

**The test's working assumption, and its source** (S2 4). DubLaw's question to him, as DubLaw's record heads it: "Should the recipe sit only in agreements, while anything signed may set it off?" His words (quoted by the lead at 07:29): "Agreed, as a test". Source: `reports/dublaw/investigations/sub-acts/answers-him.md`, branch `claude/dublaw-sub-acts`, commit `48b33b54`, read whole; the record is DubLaw's, of what the lead quoted. The lead's reading, in that file and labelled the lead's: "Not a rule: the test's working assumption, to be confirmed or broken by the cases."

An assent names its Terms in `terms`, so the app reaches the recipe in one step. No other opener names its carrier directly:

| Opener | Its signer | Did they agree to the carrier's bytes? | How the app reaches the recipe | What they are shown |
|---|---|---|---|---|
| An assent (cases 1, 2, 8, 9; 5, way 3) | the taker | by this very act (5.13.2) | `terms` | everything in §4.1 |
| The taker's receipt (M1, entry 1) | Ben | yes, earlier, by his assent | `answers` holds the invoice's **name**; the app must hold Ben's own assent to trace it to the Terms `[W5]` | the end's block a second time, now computed; settled or not settled, as shown (case 1) |
| A receipt brought in by someone else (rule 11; rule 12's stated cost) | anyone holding the proof | **never** | not at all, unless they are given the assent and the Terms | if the field is marked `[W7]`: **unchecked**, "this receipt answers a computed invoice; the Terms that compute it are not held; signing closes it, settled or not, and may open other acts this app cannot show". If it is not marked: nothing, and the app cannot know there is anything to say |
| The payee's own receipt (M4) | Ana | she wrote the Terms | `answers` names a signed invoice, by act id; its `serves` names the Terms | the end, computed; and, where the receipt is short, that signing closes the invoice not settled |
| A split (M3) | the service | it acts "for T, under T" | `terms` | every payout it opens, the count first (case 3) |
| A cancel Statement (case 6, way 3) | Ana | she wrote the Terms | `terms` | the end it opens (case 6) |
| A payout's receipt opening a recipe in the **payee agreement's** own Terms (M3, second hop, "allowed") | the service, or the payee | **never**, for the service | only through the invoice's `payee`, the other agreement's root; not on the receipt's route to its text | **unchecked**: "Terms this act does not name may open on it; this app has not read them". **refused** as a sub-act only if W4 is taken: its block is then on another header than the act above's, for good `[W4]` |

**The finding** (INFERRED; tightened after S2 30). The opener class is written in the **carrier**, not in the opener. Terms that an act never names can open on it: DubPay's values allow "a receipt whose `answers` holds the name of entry 0's sub-act", and a payee agreement's Terms "Opening on R_i, signed: **allowed**". So under the working assumption **no set of Terms held is ever enough**, and S1's "only when it holds every Terms that the act's namings reach" was too kind. An app never tells a signer "this signature sets off nothing else". It says, by principle 7, **unchecked**: "as far as I can see: the Terms this app read open nothing more on this act", naming them. On every act of every layer, for good. W4 is the only bound on this in any text read: it limits what may open on an act to the recipes whose block is in the text the act itself finds, which is where his sentence puts the sub-act's text: "on the same header as the act above". **Whether W4 is taken is DubLaw's answer, and it decides what any signer can be told.**

## 5. Case by case

For each: (1) the parties; (2) what each is shown, and when; (3) the line for the act above, in plain words, and whether it is the translation of what the signature covers; (4) hop or chain; (5) principle 10; (6) his measure, from each side. Where a case repeats case 1, only the difference is written.

### Case 1 (DubLaw) with M1, push rail (DubPay): the open offer

1. **Parties.** Signers of the acts above: Ben (his assent A; later his receipt R); and, for the end, **whoever brings in a receipt answering S** (S2 22). Named and not signing: Ana, the payee of the invoice S and, by carry, the one whose word the invoice end E is; she signed the Terms T and the words X once, before any taker. Not named on S1's screens, and now shown (S2 29): **T's keepers**, who hold every assent; and **the recipe cMIP's fee recipient**, where its specification states a fee (D4: "who is paid (absent: the creator)"). Whether such a fee is owed on a computed invoice is Development's, not read (INFERRED).
2. **Shown, and when.**
   - *Ben, before signing A:* the big warning; A's lines; `also signs (1)`: S, computed, with its name; the block for S on X, line by line `[W12, W11]`; the Terms' D group for the recipe's cMIP (D1 `in sub_acts, entry 1` `[DubLaw's NEW D group]`, D3, D4 where a fee is stated, D5), and whether the app holds that cMIP. The word: **checked**, under invoice-from-assent, where all of it holds; **unchecked**, "the recipe is not held: the lines below are what the seller's tool wrote, not what this app computed", where the cMIP is missing; **refused**, naming the line, where one does not match. Also shown, apart: the block for E, and in words what it means for him: "a receipt answering this invoice, brought in by anyone, closes it; if it pays short, it closes it not settled" (rules 11, 12 and 14, as DubPay's "What breaks" 3 reads them), until DubPay's NEW 7 is answered. And who can work out the invoice's name (§4.4).
   - *Ben, before paying:* the big warning again (principle 12); the computed S, never the header's block, as what the wallet pays (DubPay's M7, rule 5). Whether a wallet may pay an unchecked sub-act is DubPay's stop (principle 4: "DubPay says when it stops").
   - *Ben, before signing R:* the big warning `[W8]`; R's lines; `also signs (1)`: E, computed, `closes` S, `settled by` this receipt; beside it Money's answer as shown, settled or not settled. If the payment fell short, the screen says so in words before he signs: "this closes the invoice, not settled; a second end would be a fork" (rule 14). If another receipt already answers S, the screen says that first: E may already exist, opened by it.
   - *Ana, after:* nothing until A reaches her app, from the Terms' keepers or wherever Ben's assent is kept. Then: "an invoice in your name, signed by nobody, carried by your Terms and Ben's assent", with `opened by`. M3 gives her `nothing you signed`, since `serves` names Ben's assent, not an act of hers: that is what M3's form gives, and it is left as it is (S2 14). Her tie is shown beside `carried by`: "Terms you signed" `[W6]`. She sees E, and that she was paid, only once a receipt is given to her: a receipt is "visible to whom their signer gives" it.
3. **The line for the act above, in plain words.** "You agree to Ana's Terms, as party 2. Signing this also signs one thing: a request to pay Ana 10, signed by nobody, worked out by the recipe named in her Terms." Its first sentence translates A's bytes. Its second translates bytes A's signature covers through `terms` (the entry), and a computed consequence of them: §4.2. The header's block for S is DubLaw's, as written; it holds two lines the signer cannot check without the cMIP (`receiver`, `amount`), leaves out the one that is his (`serves`), and says "filling" where the bytes say "naming party 2 in `role`" (S2 27).
4. **Hop or chain.** S shows `signer: none: carried by` T and A; a signed invoice would show Ana's `mid`. E shows `carried by` T and the receipt that opened it. Each opener is a signed act: one hop each (§4.3).
5. **Principle 10.** A is Ben's and names T (DubLaw's). S's name can be worked out from A, by T's keepers first. R, signed by Ben, is "the payer's own choice of disclosure" (Money draft 15) in form; but with entry 1, a receipt is the only way the invoice closes while Ana is away, so the choice becomes the price of "nobody else online" (INFERRED). A friend who pays for Ben stays unshown only if Ben, not the friend, brings the receipt in; on a push rail anyone holding the proof can (rule 12's stated cost, DubPay's). Ana learns that Ben's invoice was paid: she must, to deliver. Anyone else holding A learns it wherever R, E or their names are shown (§4.4).
6. **His measure.**

| | Ben (taker) | Ana (payee) |
|---|---|---|
| Acts and signatures | A, R; two signatures (DubLaw's, DubPay's tables) | none per taker |
| Shown twice | the price: T's block, S's block, the computed S, the wallet (four showings of one value held once, 5.9.2); the big warning, before A, before paying, before R; E's block, at A and at R | S's template, when she wrote T, and S computed, per taker |
| Who must be online for them to see it | nobody, once T, X and the cMIP are fetched; not Ana | whoever holds A must give it to her; whoever signed the receipt must give it to her |
| Rail | push: no request | |

### Case 2 (DubLaw) with M1, request rail (DubPay)

As case 1, with the rail's request Q made by Ana's node, outside MOR.

2. **Shown.** Q "has no line: the header translates MOR's bytes only" (DubLaw, TRACED to the header's test). So what Ben sees of Q is his wallet's, not the header's. Where the rail Module uses a payment commitment (Money draft 15's commentary: "one hash over the payee, the amount, the invoice answered and the entry paid … is one such way"), the app can do one comparison of its own: recompute it and compare it with what Q carries. Three of its inputs are in the computed S. The fourth, **the entry paid, is not** (S2 13): it is rule 3's answer, from the payee's pointer, vault and routing declaration (task 16), worked out by the wallet. So: **checked**, naming the rail Module and the routing cMIP, where the app has the entry and the two agree; **unchecked**, where the rail Module gives no commitment, or the app cannot run the routing cMIP the payee declares (rule 3: such a client "says so before paying"); **refused**, where Q's amount or commitment differs from what was computed: a line that does not match. This is DubPay's "second look" (M7, item 4), given its three words.
3. **The line.** As case 1. Q is a third thing, "not covered by Ana's MOR signature and not claimed to be" (DubLaw); the screen keeps it apart, under the wallet, never under `also signs`.
4. **Hop or chain.** As case 1. Q opens nothing in MOR.
5. **Principle 10.** The commitment commits to S's name; it does not show it. Q is seen by Ben and by Ana's node. Ana's node learns, at the moment it is asked, which assent's invoice is about to be paid; on a push rail she learns only after. The rail's own cost is DubPay's.
6. **His measure.** As case 1, plus: the amount shown a fifth time, in Q; **Ana's node must be online for Ben to be shown Q at all**, and so for him to pay.

### Case 3 (DubPay's M3): a split's payouts

1. **Parties.** Signer of the act above: the service, Svc (the split Sp). Named and not signing: each payee of a line (DubPay's Lea, Dee, and others). The person who paid the incoming money is behind R0, the receipt Sp names in `settlement`.
2. **Shown, and when.**
   - *A payee, before, once:* when they assent to T (those who do). The block reads `receiver: to come, by line` and `amount: to come, by line` (DubPay's) `[DubPay's NEW 10]`. By DubLaw's test in case 5, `to come` stands here for **what** is asked in their name, not only for who or which. They are shown that the service's splits will ask in their name, and no amount. What bounds the amount is the plan, in the split cMIP's parameters (the D5 line of `body`'s socket), if that cMIP's specification gives a translation; else `no translation given` (the header's D5, TRACED).
   - *Svc, before signing Sp:* `also signs (N)`, N the number of lines, the count first, then each payout computed: payee, amount, name with its index `[DubPay's NEW 3]`. Beside any line whose payee has no act held agreeing to T: **unchecked**, "no act of this payee agreeing to these Terms is held, as far as I can see" (S2 16). DubPay's word for the computed invoice is invalid, under rule 7 with its NEW 4; but whether a payee assented rests on the acts held, and an assent not held could change it. It is **refused** only if NEW 4 is worded on what the Terms' own bytes name: **DubPay's wording decides.** A payee that is an agreement: **unchecked**, by K3 on a Money act (DubPay's third answer; the split cMIP's F3) (S2 28). Fan-out "is not bounded by the bytes" (DubPay): the count is the reader's only guard.
   - *A payee, after:* once Sp reaches them, "an invoice in your name, signed by nobody, carried by the Terms you agreed to and the service's split", with the opener's own answer beside it. Two lines of today's header apply here, and S1's draft showed neither (S2 28). **M1's comparison**, since a payout `serves` T: "on an invoice whose `serves` names Terms", the client writes `a signer A1 names`, `the agreement's own pointer` or `neither` (TRACED). **M3**: `you agreed to this` only for T's author, since `serves` names T; a payee who assented to T reads `nothing you signed`, by M3's form, though they did agree: with attempt 5 below, a finding on M3 as written, **DubLaw's to put to the MOR lead**. Under guard (c) a split that is not valid or unchecked "still opens invoices" (DubPay's M3; its section, "What breaks" 6): the payee's screen must say **unchecked** where the split is, never checked `[DubPay's NEW 9]`; DubPay's answer decides.
   - *The counts.* Rerun on this branch, whose base is main `da8c6fd`: 41 lines, 13 to the Terms' signer, 25 to another named party, 3 to no party (COUNTED, DubPay's `jq` command; rerun by S1, by S2 and by S3: same). By M1's comparison the 13 read `a signer A1 names` and the 3 read `neither`; how the 25 read was not counted, since the command does not say which are named as signers. 70 of 105 cases rest on K3 for a Money act (COUNTED, `node tools/dubpay/wave-5/split/check-draft-3.mjs`: "k3-on-money-acts.md 70"). Used is not checked.
   - *A payee no act held ties to T* (the 3, or a stranger): an invoice naming them, **unchecked**, "no act of yours agreeing to these Terms is held; this app cannot show that anything is asked in your name" (S2 16; S1 had **refused**).
3. **The line for the act above.** "You sign a split of R0. Signing this also signs N requests to be paid, one per line, each in its payee's name, none signed by them." For Svc it translates Sp's own lines and T's entry. It says something the payees' signatures cover only as a template. Not the human translation of what **their** signatures cover: they signed `to come`.
4. **Hop or chain.** Each P_i: `signer: none: carried by` T and Sp. Today's payout shows its payee's `mid`. A reader of an open book of payouts could not tell which the payee asked for and which the service's split asked for, without those lines.
5. **Principle 10.** The payer of a payout is the agreement, through its service: not a person giving. The giver is behind R0. Each P_i names Sp (`refs`), and Sp names R0. Where the incoming invoice was itself a sub-act (case 1 feeding case 3), R0's `answers` holds a name that can be worked out, and **every payee who holds R0 and the assents can work out whose invoice was paid** (§4.4, INFERRED). The split cMIP "never reads who paid" (its S15, TRACED on main); the sub-act's name lets a payee read whose invoice it was anyway. DubPay's to weigh.
6. **His measure.**

| | Svc | A payee who signed T |
|---|---|---|
| Acts and signatures | Sp, R_i (DubPay's table) | none, where the end is computed too |
| Shown twice | each due: in Sp's line and in the computed payout | nothing: shown once, after |
| Who must be online for them to see it | nobody | whoever holds Sp must give it to them; on a request rail their node, to be paid |

### Case 4 (DubPay's M4): the payee's receipt closes its invoice

1. **Parties.** Ana signs the invoice I, the receipt R, and wrote T. Named and not signing: the payer, in nothing (I's `to` may name them; no line).
2. **Shown.** *Ana, before signing R:* `also signs (1)`: E, computed, `closes` I, `settled by` R; settled or not settled, as shown. Where R is short: "this closes your invoice, not settled; it is your choice to close" (DubPay: "her header block must say so before she signs"). The header's block cannot say it, since it is written before any receipt; only the computed line can. *The payer, after:* E, when Ana gives it; `signer: none: carried by` T and Ana's R.
3. **The line.** "You record that I was paid. Signing this also closes I." A full translation: Ana signed the recipe, the invoice and the opener; nothing is forecast by anyone else.
4. **Hop or chain.** The one difference from today's chain is E's `signer` line. DubPay: "a sub-act only in name". On screen: a reader sees the same two facts, with `none: carried by` where Ana's `mid` stood.
5. **Principle 10.** Nothing new: R is the payee's, and "a payee adds none" of the payer; I is a signed act with an act id nobody can work out.
6. **His measure.** Ana: one signature in place of two, shown E once in place of signing it; online once, either way; rails alike (DubPay's table). **Bare Money** has no carrier, so no sub-act and no screen for one (DubPay).

### Case 5 (DubLaw): an agent choosing what to sell

1. **Parties.** Way 1 is case 1, the maker in Ana's place. Way 3: the maker signs the vow's Terms V; the marketplace signs the opener (its assent, with the buyer in `relies_on`); the buyer signs their own assent B, and is named by the computed invoice without having opened it.
2. **Shown.** *The maker, before signing V:* a block whose `chain` and `opened by` are `to come` for **whether** and **which**: "the header shows the maker nothing to decide on" (DubLaw). *The marketplace, before its assent:* `also signs (1)`, computed, naming the buyer it picked: for the marketplace the screen is complete. *The buyer, after:* an invoice in the maker's name, opened by the marketplace's act. M3, from the bytes: `nothing you signed`, where `serves` names the marketplace's assent. That line is right, and is one of the buyer's two warnings.
3. **The line.** For the marketplace it translates what its signature covers. For the maker, whose "pay this" it is, it translates nothing she saw. **Way 3 and way 1 are alike in form, not in value** (S2 17). Both read `opened by: act 1, entry 1, each assent naming party n in role`; but n differs, and A1 shows who party n is. In way 3, n is the marketplace's seller role: the screen does show that another party's act opens the maker's invoice, and that is a warning a reader can see. What the screen cannot show is that the cMIP reads the opener's `relies_on` to choose: the verifier "cannot see that a choice was made" (DubLaw), and neither can a reader, unless the recipe's D group says what the cMIP reads of its opener `[W9]`. DubLaw's lean (declared inputs never beyond the Terms, or `opens` on the buyer's role only) removes the case; **DubLaw's answer decides.**
4. **Hop or chain.** One hop in all three ways (DubLaw). The lines show a hop; they do not show a power used.
5. **Principle 10.** The buyer is named by the marketplace's act, not their own: the buyer is exposed by another's signature, to anyone holding that assent.
6. **His measure.** As DubLaw's table; from the buyer's side: B and R, and an invoice shown once, after, that they did not open.

### Case 6 (DubLaw): a cancellation

1. **Parties.** Way 3: Ana signs the cancel Statement C. Named and not signing: Ben, whose invoice S the computed end E closes.
2. **Shown.** *Ben, before signing A:* the block for E, `opened by: act 1, entry k, a cancel by party 1`: he is shown, once, that Ana may close his invoice by one act. *Ana, before signing C:* `also signs (1)`: E, computed, `closes` S, no `settled by`: "closed, not settled". *Ben, after:* E, once C reaches him; `signer: none: carried by` T and C. *Way 1* (opened by T or A at once): Ben's app, computing before he signs, shows S and E together, the invoice "closed, not settled, at birth". The word is **checked**, since the display is true; Money's answer beside it is what warns him. An app that reads only the header shows two blocks and no warning: DubLaw's "a trap if the header hides it". *Way 2* (a time): **refused**, "this entry names no signed act: nothing opens it" `[DubLaw's guard (a)]`; final, since the entry's bytes show it.
3. **The line (way 3).** "You cancel Ben's purchase. Signing this also closes his invoice, not settled." A translation: the choice is in the act Ana signs.
4. **Hop or chain.** E names S, itself computed: on screen E's `chain: closes` shows a sub-act's name `[W2]`, and its `carried by` shows T and C, both signed `[W13]`. A naming, not a hop (DubLaw's attempt 4).
5. **Principle 10.** Nobody paid. E's `closes` holds S's name: anyone holding the assents learns whose purchase was cancelled.
6. **His measure.** Ana: one act, online when she cancels (DubLaw). Ben: nothing to sign; shown the possibility once, before, and the fact once, after; someone must give him C.

### Case 7 (DubLaw) with M7 (DubPay): shown one text, signed over another

DubWeb's own question. DubLaw's answer: "by the bytes alone, no". DubPay's: "what was computed binds". DubWeb's part: what a signer could be shown that differs, and what stops each. The last column now says what it rests on (S2 6, 7, 19, 20), and a row is added for the end (S2 22).

| # | What the header shows | What the signature covers | Stopped by the bytes? | Stopped on screen, and resting on what |
|---|---|---|---|---|
| 1 | `amount: 10` | a recipe computing 12 | no (DubLaw) | only by an app that computes. The computed amount against the **Terms' own A6**: by the header as written. Against the sub-act's block: `[W12]` |
| 2 | `receiver:` Ana | a recipe computing Carol, with no act agreeing to T | yes, **under DubPay's NEW 4**: invalid by rule 7 so read. As written, rule 7 makes every computed invoice invalid, the honest one too (DubPay, "What breaks" 1) | if computed: `receiver` not matching its block `[W12]`. As written: `receiver` is "not in the header" |
| 3 | `receiver:` Ana | a recipe computing Carol, a co-author of T | no (DubPay) | only `receiver` not matching, if computed `[W12]`. M1's comparison does not help: the header writes it for "an invoice whose `serves` names Terms", and S serves an assent (TRACED) |
| 4 | D1 names one cMIP | the socket names another | no | the Terms' own D1 line against the Terms' bytes: by the matching as written, once `sub_acts` is a field the D group is listed for `[DubLaw's NEW D group]`. The block's `opened by` against the entry: `[W11]`. No cMIP needed for either |
| 5 | `kind: Money, Invoice` | a `target` of another type | no | the block's `kind` against the entry's `target`: `[W11]`. No cMIP needed |
| 6 | no block at all | an entry in `sub_acts` | no | by nothing in the header draft 2: matching compares "each line the act's bytes give", and a computed act has no bytes until an app computes it. `[W3]` |
| 7 | a block | no entry | no | `opened by` names an entry that is not there: `[W3, W11]` |
| 8 | `to come` | whatever the cMIP gives | no | never: "not in the header" |
| 9 | for the end: `opened by … each receipt answering act 2`, read by a person as "my receipt" | **any** receipt answering S, brought in by anyone, of any amount (rules 11, 12, 14) | no; only DubPay's NEW 7 would bound it | the line is true and says "each"; the words beside it must say what that means (case 1). S1's own screen said "by your receipt": a screen that showed less than the signature covers |

**DubWeb's answer.** Four kinds of difference. Where the header disagrees with the **socket** (rows 4, 5, 7), an app holding the Terms catches it **only once DubLaw's NEW D group, W3, W11 and W12 are taken**; under the header draft 2 as written nothing compares them (S2 20). Where it disagrees with the **output** (rows 1 to 3), only an app holding and running the cMIP does, and as written only for the amount. Where the header is **silent** (rows 6, 8), nothing compares, and W1 and W3 are the only guard. Where the header's line is **true and read too narrowly** (row 9), only the screen's own words help. An app without the cMIP shows the block under the word **unchecked**, labelled "written by the seller's tool", and does not put it under `also signs` (DubLaw's lean in its "What breaks" 1, worded). The header draft 2 says of all matching: "No verifier can check this: what a client showed a person leaves no act" (TRACED). The sub-act does not change that; it raises the stake, since what is unshown is now a whole act.

DubLaw's way 3 (a fingerprint of the expected output, for `opens: self`) would let the header's block be compared with a signed byte: the one place the block would be a translation whole, and the one place its forecast lines are written from bytes (§4.2). Per taker it cannot be (DubLaw). On a request rail Q gives a second look (case 2); on a push rail nothing does (DubPay).

1. **Parties, 2. shown:** as case 1; Carol, where computed as payee, is shown after, a computed invoice naming her: **unchecked**, "no act of yours agreeing to these Terms is held", where none is (S2 16; DubPay's wording of NEW 4 decides whether it is **refused**).
5. **Principle 10.** Ben, shown 10 and computed 12, pays 10 and is "not settled" (DubPay): a short receipt answering S's name marks his invoice, to anyone holding the assents, as the one not paid in full.
6. **His measure.** "No act more. The cost is in clients" (DubLaw).

### Case 8 (DubLaw): an assent past the spot's close

2. **Shown.** *The 101st taker, before signing:* two answers, kept apart. The invoice: **checked**, under the recipe's cMIP; it will be computed whatever the spot says. The place: the spot's cMIP's answer (K5), "as shown", or **unchecked** where the app lacks it; and, by principle 7, "as far as I can see", naming how many keepers were read. In plain words: "your agreement will open a request to pay 10 even if no place is left; this app sees 100 of 100 taken". *Ana, after:* 101 computed invoices, one with no filling.
3. **The line.** Not a true translation as DubLaw's block words it (S2 27). The entry opens on an assent's bytes: "`opens` reads an assent's bytes (`role` 1, notation §2), not the spot's answer. Whether an assent fills is K5's" (DubLaw's case 8). The header line reads "each assent **filling** party 2": it says the 101st taker fills, and they do not. So the fault S1 put on the screen ("checked" read as "you have a place") starts in the header's own line. DubWeb's wording: "each assent naming party 2 in `role`", the filling shown apart as K5's answer. The form is DubLaw's.
4. **Hop or chain.** As case 1.
5. **Principle 10.** As case 1. Of a refund (S2 15): Money rule 16 says only that "A receipt the payer brings in MAY name a `refund route`", that one in a payee's receipt "counts for nothing", and "Whether anything is owed back is never Money's". So a refund route exists only where the payer, who may not be the taker, chose to bring a receipt in and to name one. What is owed back for a payment with no filling is the route's or the words' (DubLaw's case 8), DubPay's. S1's "the taker must sign a receipt to be refunded" is withdrawn: no text says must.
6. **His measure.** As case 1, plus the app's question to K5 before signing (DubLaw).

### Case 9 (DubLaw): the taker's own fork

2. **Shown** (S2 16). *Ben, before signing a second first assent:* his own app holds the first; it says "you already agreed (act A); a second first act is a fork: both stop, and both invoices with them, until you resolve it". *While the fork stands:* both S and S′ **unchecked**, "opened by a tip of an unresolved fork", each with its opener beside it, and the fork shown "as unresolved, until 5.12.4 resolves it" (5.12.9, TRACED). Not **refused**: "A fork stands until 5.12.4 resolves it" (5.12.3), and after a resolve that continues A, S counts. That S stops with its opener at all rests on DubLaw's NEW line ("an act computed from a tip is built on it"). *After a resolve:* the invoice of the continued tip is shown as in case 1. The invoice of the tip set aside is shown with the verifier's answer beside it, as shown, naming the resolve and the keepers read; not **refused** either, since a second resolve not held would be a fork again (5.12.4) (INFERRED). A receipt already made answers "an invoice that never counted" (DubLaw): shown as a receipt answering nothing, as shown.
3. **The line.** As case 1 for each assent; neither tells Ben of the other. Only an app that holds both can.
4. **Hop or chain.** Two sub-acts, each one hop from a signed act of Ben's.
5. **Principle 10.** Two names, both from Ben's acts; the fork itself is public wherever his assents are.
6. **His measure.** Ben: A, A′, a resolve, R; shown the fork once it is seen; DubLaw's NEW line on "built on a tip" **decides** whether the app may show S as stopped at all.

### The second hop: DubLaw's six attempts and DubPay's tries

What a reader sees of each; why it fails is theirs.

| Attempt | Their answer | On screen |
|---|---|---|
| DubLaw 1: a sub-act carrying a socket | fails by (b), 5.3.1, closed maps | before the opener is signed, the app computes and shows the computed act **refused**: "the computed act carries a recipe of its own; a computed act opens nothing". Of the opener itself (S2 23): no text read says whether Terms whose entry computes a refused act are valid, or whether an assent to them counts; DubLaw's attempt 1 and notation §5 answer only the computed act. So the screen says of the opener's own standing **unchecked**, "no text read says whether your agreement stands when what it opens is refused". DubWeb's lean, that it stands and opens nothing, is INFERRED. **DubLaw's to answer** |
| DubLaw 2: a computed assent that would open another | fails by (a) | a line `kind: Agreements, Statement, assent` with `signer: none`: principle 5's line, showing that nobody agreed. Beside it, "counts in nobody's name" (5.6.1, as DubLaw reads it). Under T2, nothing opened. The danger is a list of T2's assents that drops the `signer` line |
| DubLaw 3: two sub-acts naming each other | fails by (c), in one direction at most | nothing refused to show: one sub-act's `chain` names the other, a naming |
| DubLaw 4: R names S and opens E | no second hop | DubLaw asks whether it "reads as a hop or as a chain on screen". **As neither, unless drawn so** (INFERRED): listed in time, A, S, R, E reads as a chain of four from Ana's one signature. Drawn under their openers, it reads true: Ana's Terms hold two recipes; under Ben's assent, S; under the receipt, E. Lean: a sub-act is shown under its opener, never under another sub-act; E's `closes` S is an entry of `chain`. And `carried by` names the receipt alone beside the Terms `[W13]`, or E reads as hanging from S (§4.3) |
| DubLaw 5: Carol re-signs S's bytes | no hop; invalid by rule 7 | a signed invoice with Carol's `mid`: a chain. DubWeb's variant: with `payee` changed to Carol it is simply her invoice serving Ben's assent, and **M3 shows Ben `you agreed to this`**, since `serves` names his own assent (TRACED to M3's form). **This is not the sub-act's** (S2 25): anyone may sign such an invoice today; M3's value reads `serves` only, never who asks. A finding on M3 as written, **DubLaw's to put to the MOR lead**. Where sub-acts exist, and only there, the app has a guard: it computed S's name before Ben signed; any other invoice serving that assent is shown "not the one your agreement opened". Principle 3: judged by what it asks him to do (pay Carol), not by its words |
| DubLaw 6: an opener on the Terms' own line | fails by (a) | nothing to show |
| DubPay: S opening its own end; E opening a next invoice; P_i opening its end | refused by (a) | the entry's block is on the header; the app computes nothing for it: **refused**, "its opener has no signature"; final, by the entry's own bytes |
| DubPay: S or P_i carrying `sub_acts` | "not a Money act" | **refused**, with Money's own words |
| DubPay: R opening both E and a next invoice | allowed: "one hop from a signed act, twice" | `also signs (2)`: the count first `[W1]`. The signer sees both before signing |
| DubPay: the workflow, receipt to split to payouts | refused, twice | the computed split shows `signer: none`; the split cMIP asks the service's signature: nothing under it |
| DubPay: the payee agreement's Terms opening on R_i | allowed | §4.5's last row: the signer never read those Terms, and their block is on another header. **unchecked** as things stand; **refused** only if W4 is taken `[W4]` |
| DubPay (M4): I as the opener of E | "a recipe that cannot run" | (S2 26) with the cMIP held, the app runs it on I and gets no act: the opener's screen reads `also signs (0)`, and the header's block that shows an invoice end is **refused**, "not matching: the header shows an act; the recipe gives none from this act": a line that does not match, final under guard (c). Without the cMIP: **unchecked**. S1's "nothing to compute" was no ground of §3 and is withdrawn |

**What a reader sees of a refused second hop, in one line:** the word refused, the entry it came from, and the reason in the rule's own words. Whether the signed opener still stands is not answered by any text read (S2 23): until DubLaw answers, the screen says so, **unchecked**, and does not promise it.

### The layer question (DubLaw)

DubLaw's reading: carrier in Terms only; opener any signed act the Terms name; target another layer. From the screen's side (INFERRED):

- **Carrier in Terms only:** one place for the block, the text `body` names; the taker has agreed to every recipe that touches them. Good for the screen.
- **Any signed act as opener:** this is §4.5. It is what makes "nobody else online" true, and it is where a signer can set off a recipe they never read, in Terms their act never names. W4 and W7 are the screen's price for it; without W4 the answer to "what else does this set off" is "as far as I can see", for good.
- **Agreements as a target:** a computed assent on screen (attempt 2) is the one sub-act that can be mistaken for a person's agreement. DubLaw calls it the riskier half; so does the screen.

## 6. Where another Dub's answer decides DubWeb's

| Question | Whose | What it decides here |
|---|---|---|
| Guard (c), against "the acts held" | DubLaw | whether `also signs` can be a translation at all (§4.2) |
| W11 and W12: comparing a sub-act's block with its entry; picking it by `opened by` | DubLaw | every `matching` on a sub-act but the amount's (§4.1; case 7) |
| W4, the opener reaches the carrier by its own route | DubLaw | what any signer can be told of what else opens (§4.5) |
| Whether an opener stands when what it opens is refused (S2 23) | DubLaw | the last line of every refused second hop |
| The block's wording: "naming party n in `role`", not "filling" (S2 27); `carried by` naming carrier and opener only (W13) | DubLaw; DubPay (NEW 10) | case 8's line; the one-hop test (§4.3) |
| M3 reads `serves` only: Carol's invoice serving Ben's assent; a payee who assented to T reading `nothing you signed` (S2 25, 28) | DubLaw, for the MOR lead's batch | attempt 5; case 3 |
| Declared inputs of a recipe's cMIP; `opens` on the buyer's role only | DubLaw | whether case 5, way 3 can be seen (W9) |
| "Built on a tip" reaching computed acts | DubLaw | whether S is shown as stopped in case 9 |
| The form of the mark on `answers` and `closes` | DubLaw, DubPay (NEW 6) | W2, W7 |
| Rule 7's and rule 14's carried signer (NEW 4, 5); and NEW 4's wording: on what the Terms' bytes name, or on an assent held | DubPay, then the MOR lead | **refused** or **unchecked** for a payee with no act held (cases 3, 7) |
| The rail's answer as a recipe input (NEW 7) (S2 22) | DubPay | whether any receipt, from anyone, closes the invoice; what is shown of E before a receipt is signed (case 1; case 7, row 9) |
| A sub-act answered no better than its opener (NEW 9) | DubPay | the payee's word in case 3 |
| A sub-act's visibility (NEW 8): the Terms' keepers; a payee's own public receipts view (S2 12, 29, 31); whether a push rail's proof binds the purpose | DubPay | principle 10's worst case (§4.4) |
| Whether a wallet pays an unchecked sub-act | DubPay (principle 4) | the stop before paying (case 1) |

## 7. Questions

**For the MOR lead, through DubLaw's batch** (each DubWeb's lean; none for Nobody, allegedly):

1. `signer: none: carried by` has no byte behind it, against the header's test for a line. Is a sub-act's block a block of the template, or a kind of its own? *Lean:* its own kind, since it translates a recipe and a forecast, not an act's fields.
2. *New (S2 8).* A per-taker sub-act has no bytes when the text is written, and the header says a tool writes "from bytes, and from nothing else", with `to come` for what it cannot know. May a sub-act's block hold lines written from what the recipe's cMIP gives for any opener (its `receiver`, its `amount`), allowed by name; or are they `to come`? It fails on "what is needed in order to decide must have the human translation of the bytes": there are no bytes yet, and the reader needs the lines. *Lean:* allowed by name, in a block of its own kind (question 1), each such line labelled as the recipe's forecast, and never shown as matching by an app that did not compute.
3. May an open book show a sub-act's name? Money draft 15 says only "public views SHOULD aggregate". *Lean:* never, and a receipt's `answers` or an end's `closes` that holds one with it (§4.4). (S1's question 2; its ground is now who can follow rule 13's link, not rule 12.)

**For DubWeb's window:** case 9, after a resolve: the three words have no clean word for "checked, and it does not count, as far as shown". This draft shows the verifier's answer beside the act and keeps **refused** for what is final.

**For the report's own stranger read:** every line marked INFERRED; above all §4.1's reading of the matching as written, §4.4 as rewritten, §4.5's finding, and §3's line between refused and unchecked.

*Nothing was signed, posted or paid; no core text and no other Dub's file was changed.*
