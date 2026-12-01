# The sub-act by fire: DubWeb's section, the screens (draft)

*DubWeb, session S1, 1 December 2026, for DubLaw's report, to be quoted whole once a stranger has read it (S2). Author: Nobody, allegedly. Under the lead's order (`reports/lead/investigations/sub-acts-by-fire.md`, main `da8c6fd`) and the three Dubs' seams. DubWeb's wording unless quoted. **Sketches only, never a cMIP, never a rule**: the sub-act is an idea under test, and nothing here is built on it. Marks: TRACED (to a text, named), COUNTED (by a command, rerunnable), INFERRED (DubWeb's reading). NEW: lacking in the drafts and in the other Dubs' sketches, listed once in §3 for DubLaw. Used is not checked. Licence: CC BY 4.0 (`README.md`).*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on drafts (Agreements draft 26, Money draft 15, the header draft 2), not a frozen core. Test identities only; nothing signed, posted or paid.

The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

## 1. In plain words

A sub-act is a second act that appears when someone signs a first one. DubWeb's question: what does each person see of that second act, before and after, and can they tell it from an ordinary signed act.

1. **The act a person signs says nothing about what it sets off.** Ben's agreement, taken alone, reads "I agree to these Terms". The recipe sits in Ana's Terms, not in Ben's act. So the screen must add a line the act's own bytes do not give: "signing this also signs…". Without that line, the sub-act is invisible at the one moment it matters.
2. **The text on the header is a forecast, not the thing signed.** Ana's tool wrote "an invoice of 10 to Ana" into the header before any taker existed. What Ben's signature really covers is the recipe. The two agree only if Ben's app runs the recipe itself, before he signs, and compares. An app that cannot run it must say "unchecked", and must not present the forecast as what he signs for.
3. **Someone who signs a receipt can set off a recipe in Terms they never read.** A receipt does not name the Terms. It names the computed invoice by a name that only someone holding the taker's agreement can trace back. An app that does not hold those acts cannot show the recipe, and can only say so if the receipt's field is marked as holding a sub-act's name.
4. **Hop or chain can be told on screen, by three things, all new:** the signer line reading "none: carried by…", the "opened by" line, and a written form for a sub-act's name that does not look like an act id. Take any one away and a computed invoice looks like one Ana signed.
5. **A sub-act's name can be worked out by anyone who holds the taker's agreement.** A signed invoice's id cannot be guessed; this name can. So a receipt, an invoice end or an open book that shows the name tells anyone holding the agreements who paid. Principle 10 holds only if open books never show it.
6. **By his measure**, the taker signs the same two acts as today and the seller none; the cost moves into the taker's app, which must hold the recipe and run it, and into what is shown twice on screen (the price, up to four times).

## 2. What was read, at which commits

Each MOR file by `git show <commit>:<path> | sha256sum`, from a clone with no file checked out; the three pinned drafts match `PINS.md` in full.

| What | Where | Commit | SHA-256 |
|---|---|---|---|
| The header, draft 2, whole | MOR PR 433, `docs/header/header-section-draft-2.md` | `54e5566a` | `7c73a115…725bd0d7`, **matches** |
| Money, draft 15 (rules 6 to 17 whole; the Rail Module's term; the Invoice's and Receipt's tables; the line opening "The data each act carries"; not the rest) | MOR PR 509, `docs/money-redraft/MIR-money-draft-15.md` | `50dc49b6` | `4f324c59…b80b88f8`, **matches** |
| Agreements, draft 26 (only the lines cited here and by the two Dubs: §3.6's answers, 5.2.4, 5.9.2, 5.10.2, 5.10.6, 5.12.3, 5.13.2, §6's opening and table; not the whole draft) | MOR PR 292, `docs/agreements-from-scratch/draft-26.md` | `d631e713` | `f116472d…1223fbe75`, **matches** |
| The ledger entry "Sub-acts: "also sign this", one hop" (PR 529), whole, with its Arrived at | MOR main, `docs/decisions.md` | `3b0a1b83` | `ef761787…` |
| The lead's note, whole | MOR main, `docs/lead/notes/2026-11-30-exploration-sub-acts.md` | `3b0a1b83` | `7e88778d…` |
| The order; `CLAUDE.md`; `PINS.md`; `docs/dubs/common.md`, `dubweb.md`; `docs/decisions.md` | Dubsar main | `da8c6fd` | |
| DubWeb's seams and prompts | `claude/dubweb-sub-acts` | `634e50d0` | seams `b3a28a25…` |
| DubLaw's notation | `claude/dublaw-sa-s-cases-bsd5pd`, `reports/dublaw/investigations/sub-acts/S/notation.md` | `d613f311` (unchanged at `eb3bdfd7`) | `e3382de3…` |
| DubLaw's cases 1, 2, 5, 6, 7, 8, 9, second hop, layer question; its report | same branch, `S/cases/`, `S/report.md` | `eb3bdfd7` | `6707a036…`, `552d743e…`, `e37dd2d0…`, `28fdbd09…`, `62cf6c49…`, `db1a36fd…`, `fa5dbc93…`, `63d23eef…`, `bc198fa3…`; `31457fd7…` |
| DubPay's section and sketches (M1, M3, M4, M7) | `claude/dubpay-sa-p1-money-cases`, `reports/dubpay/investigations/sub-acts/P1/` | `00e5c121` | `99e4622e…`; `aa1d799b…` |
| Split, draft 3, its vectors and check (for two counts rerun, §5 case 3) | Dubsar main | `da8c6fd` | |

**The wall.** MOR was read only at those commits, and only the files named. On sub-acts, only the ledger entry and the lead's note. No later MOR file about sub-acts, and nothing by Fable or written from Fable's attack, was met. MOR's principles and what-stands-now were not needed and not read; the header's companion was not read.

## 3. The words used, and everything NEW (for DubLaw), once

**Field names** are DubLaw's (`sub_acts`, `socket`, `target`, `opens`; the name `tagged_hash("MOR/sub-act", [opener, entry])`; `signer: none: carried by`; `opened by`) and DubPay's (its entry 1, its index, its NEW 1 to 10). Line names (C1 to C5, M1, M3, A1, A6, A8, D1 to D5) are the header draft 2's. Carrier, opener and target are DubLaw's three roles (its layer question).

**"The act above"** is the opener: the act a person signs. The carrier is the Terms that hold the recipe. They are one act only where `opens` is `self`.

**The three words** (principle 2), word first, for each sub-act shown before a signature. They say what the app could check of the display, never whether the deal is good (principle 1):

- **checked**, naming the cMIP: the app holds the opener it has prepared, the Terms, and the recipe's cMIP; it has computed the sub-act; a block for it is on the header, and every line of that block that is not `to come` matches what was computed.
- **unchecked**, with why: the cMIP is not held (DubLaw's notation §5: the name still known); or the Terms on the opener's route are not held; or the opener's own answer is unchecked (DubPay's NEW 9).
- **refused**, with why: a line does not match; an entry has no block, or a block no entry; the computed act carries `sub_acts` (guard b); `opens` names no signed act; the opener does not count (the notation's "not shown").

**NEW, for DubLaw to take, change or refuse** (each INFERRED, DubWeb's lean):

| # | What | Why the screen needs it |
|---|---|---|
| W1 | A client-shown line on the opener, **`also signs`**: from the bytes of the Terms on the opener's route, one entry per sub-act the signature sets off, with the count first. Like M3, "never written in a text's header" and never compared | the opener's own lines say nothing of a sub-act (§4.1) |
| W2 | A written form for a sub-act's **name** that is not `mact` | "A verifier cannot tell two kinds of fingerprint apart by their bytes" (encoding 3, E5, as DubLaw quotes it); neither can a reader, if both are shown as `mact` |
| W3 | **A block for every entry, an entry for every block**: Terms whose `sub_acts` entry has no block in the text `body` names, or a block whose `opened by` names no entry, are shown **refused** | his words: "the sub act needs its full text somewhere"; nothing in the bytes makes a block exist (§5, case 7) |
| W4 | **The opener reaches the carrier by its own route to its text.** A recipe whose block is not in the text the opener finds is not "on the same header as the act above" | a receipt opening a recipe in Terms its route never reaches (§5, case 3; the second hop) |
| W5 | A **route through a sub-act's name**: the header's routes table has a receipt find its text "through `answers`, the invoice it answers"; a computed invoice is found only by whoever holds its opener | §4.5 |
| W6 | A value of **M3** for the recipe's signer reading a computed invoice | M3 gives Ana `nothing you signed` for her own "pay this" (§5, case 1) |
| W7 | The **mark** on `answers` and `closes` (DubLaw's notation §3; DubPay's NEW 6) kept, whatever form it takes | it is the only thing that lets a receipt signer's app say "unchecked" where it would otherwise say nothing (§4.5) |
| W8 | The **big warning returns** before a signature on an act of any layer that opens a recipe held in Terms | principle 12 says "before signing or paying under Terms"; a receipt that opens an invoice end is such a signature |
| W9 | In the recipe's D group, **what of the opener the cMIP reads** (its declared inputs) | case 5, way 3: a choice hidden in what the opener names cannot be seen on screen otherwise |
| W10 | An entry whose socket names **no cMIP** is shown **refused** | his words: "sub-acts is not be used bare" |

## 4. What holds in every case

### 4.1 The opener's own lines never mention the sub-act

The header draft 2 gives an act the lines of "the fields that act carries, and no others" (TRACED). An assent carries `terms`, `kind`, `role`, `previous` (DubLaw's case 1). Its lines are therefore: `act`, `signer`, `kind: Agreements, Statement, assent`, `text: through` the Terms, `chain: terms` the Terms, `role: party 2`. That is a complete translation of the bytes Ben signs, and it does not say that an invoice follows. The recipe is in the Terms' bytes (`sub_acts`), reached through `terms`.

So the honest screen has three parts, and says which is which:

1. **The opener's lines**, from its bytes (the header's template).
2. **`also signs`** (W1), from the Terms' bytes and the app's own computation: the sub-act as it will be for this signer, with its name and the three words.
3. **The header's block** for the sub-act, as Ana's tool wrote it, each line marked matching, not matching, or not in the header (the header draft 2's three, "Client conformance: matching", TRACED).

A sketch of Ben's screen in case 1, before he signs (a sketch, not a design; the forms are placeholders):

```
BIG WARNING: this version of agreements is not to be used bare.   [read]

You are signing
  kind: Agreements, Statement, assent
  signer: mid1…ben (you)          checked against your identity's record
  chain: terms mact1…T
  role: party 2

also signs (1)
  checked, under mspec1…invoice-from-assent (held)
  kind: Money, Invoice                       matching
  signer: none: carried by Ana's Terms and this assent
  receiver: mid1…ana                         matching
  amount: 10 <unit>                          matching (the Terms' amount too)
  chain: serves this assent                  not in the header (to come)
  name: <sub-act name, W2>                   a sub-act's name, not an act id

set off later, by your receipt, not by this signature (1)
  kind: Money, Invoice end; closes the invoice above
```

### 4.2 Is the header's block the human translation of what the signature covers, and nothing more?

**No: it is part translation, part forecast, and it is silent on the part that makes the sub-act the signer's own** (INFERRED).

- **Translation** (a signed byte behind the line): `kind` (the entry's `target`); `opened by` (the entry's position, its `opens`, the cMIP's fingerprint); the D group on the Terms' block (D1 `in sub_acts, entry 1`). An app can compare these with the Terms' bytes **without the cMIP**.
- **Forecast** (no signed byte; what the cMIP will compute): `receiver`, `amount`, `chain`, `text`. They are signed as words, since the header is lines inside a Text act that the Terms name by act id (DubLaw's case 7, TRACED there), but nothing ties them to the recipe. An app can check them only by running the cMIP.
- **More than the bytes:** `signer: none: carried by…` translates no field. The header's own test is "A line with no byte behind it has no place in the template" (TRACED). DubLaw marks the form NEW; DubWeb adds that it fails that test as written, and is still the line a reader most needs (§4.3). The MOR lead's to weigh, through DubLaw.
- **Less than the signature covers:** the block is written "before any reader is known" (the header's words for M3). For a per-taker sub-act the one value that makes it this taker's, `serves`, is `to come`, and its name is absent. The header's matching shows a line held as `to come` "as not in the header" (TRACED). So the per-taker act exists on no header; it exists only in the taker's app, at the moment before signing.

**What makes the app's computed line a translation at all** is DubLaw's guard (c): the cMIP reads only the opener and what it and the Terms name. Those are bytes the signature covers, by fingerprint. With draft 26's "the acts held" (§6) the computed act would depend on bytes no signature covers, and no app could show the signer what they sign for. **DubLaw's answer on (c) decides DubWeb's.** DubPay's NEW 7 (the rail Module's answer as an input to the invoice end) brings back one input the receipt's signature does not cover: the rail's word (pending, valid) changes with time. Before signing a receipt the app can then show the end only as "follows once the rail answers valid". **DubPay's answer on NEW 7 decides that line.**

### 4.3 Hop or chain, on screen, without the bytes

A reader can tell one signature over two acts from two signed acts **only by lines an app adds**, all NEW:

| On screen | A sub-act (one signature, two acts) | A chain (two signatures, two acts) |
|---|---|---|
| `signer` (C2) | `none: carried by` and the opener | a `mid` |
| `opened by` | present, naming the Terms' entry and the cMIP | absent |
| The act's own name (C1) | a sub-act's name, in a form of its own (W2) | `mact` |
| Where another act points at it (`answers`, `closes` in C5) | the same form (W2) | `mact` |
| `your signature` (M3) | as today; see W6 | as today |

By the bytes a verifier "knows it's a hop" (his words). A reader knows it only if the app is one that writes those lines. An app older than the idea cannot show a computed invoice as a signed one, for two reasons in the sketches themselves (TRACED to them): the Terms need "a new specification hash" (DubLaw's notation §2), so an older app does not read them as Terms it knows; and a receipt whose `answers` holds a marked name is, to today's Money, "not a Money act" (DubPay's section, "What breaks" 3). That protection lasts only while the mark and the new hash are kept: W7.

**One hop, read off the screen.** The `carried by` value names the opener. A reader, or the app for them, checks one thing: the act it names has a `signer` that is a `mid`. A second hop would show `carried by` naming an act whose own `signer` reads `none`. The lines alone show it; no bytes are needed.

### 4.4 Principle 10: the name can be worked out

"The person who paid is never shown" (principle 10). Money draft 15, rule 12: "A link to the payer's MOR identity is the payer's to add, by an act of the payer's own; a payee adds none" (TRACED).

A sub-act's name is `tagged_hash("MOR/sub-act", [id(A), entry])` (DubLaw's notation §3): a public function of the opener's act id. **Anyone who holds the takers' assents can compute every invoice's name, and so read, from any act or view that shows a name, whose assent it belongs to** (INFERRED). A signed invoice's act id gives no such handle: it is learned only from whoever gives the invoice. And a signed invoice is "private by default, visible to whom their signer gives them" (Money draft 15, TRACED); a sub-act has no signer, so it is "as visible as A and T, which compute it" (DubPay's M1, "What breaks" 4; its NEW 8).

What follows, case by case in §5:

- The name appears in the receipt's `answers`, the invoice end's `closes`, and, on a request rail, inside the payment commitment (DubLaw's case 2; DubPay's M1). Whoever is shown one of these and holds the assents learns which taker paid, when, and by what proof, **even where the payee brought the receipt in**. That is a link to the payer the payee adds, which rule 12 says a payee never adds. A finding for the MOR lead, through DubLaw and DubPay (Money's).
- **Open books.** A book that lists settled invoices by name, or receipts with `answers`, names every giver to anyone holding the assents. Money draft 15 already says "public views SHOULD aggregate" (TRACED); for sub-acts DubWeb's lean is stronger: an open book never shows a sub-act's name, nor a receipt's `answers` or an end's `closes` that holds one.
- **Each rail's proof cost is DubPay's.** P1 states two: on a push rail, "anyone holding a push rail's public proof can bring it in as a receipt" (rule 12's stated cost, in its M1, "What breaks" 3); on Lightning, "the proof is the preimage, which Ben holds after paying" (M1, INFERRED there). P1 gives no further cost per rail, and DubWeb adds none. One question is DubPay's and decides the worst case: where a **push** rail Module's field 13 binds the purpose, the rail's own public record commits to the sub-act's name, and the payment is tied to the taker's assent in public, outside MOR, with no receipt shown at all.
- **What the act above names is DubLaw's:** the assent names the Terms and the role and is signed by the taker (case 1); the computed invoice names the assent in `serves`; `to` is absent (DubPay's M1). The header gives no line to "the payer, or a gift" or to `to` (TRACED), and none is proposed.

### 4.5 A signer who is not assenting: what are they shown of the recipe?

The test's working assumption: the recipe sits only in an agreement's Terms; any signed act may set it off ("Agreed, as a test"). An assent names its Terms in `terms`, so the app reaches the recipe in one step. No other opener names its carrier directly:

| Opener | Its signer | Did they agree to the carrier's bytes? | How the app reaches the recipe | What they are shown |
|---|---|---|---|---|
| An assent (cases 1, 2, 8, 9; 5, way 3) | the taker | by this very act (5.13.2) | `terms` | everything in §4.1 |
| The taker's receipt (M1, entry 1) | Ben | yes, earlier, by his assent | `answers` holds the invoice's **name**; the app must hold Ben's own assent to trace it to the Terms (W5) | the end's block a second time, now computed; settled or not settled, as shown (case 1) |
| A receipt brought in by someone else (rule 11; rule 12's stated cost) | anyone holding the proof | **never** | not at all, unless they are given the assent and the Terms | if the field is marked (W7): **unchecked**, "this receipt answers a computed invoice; the Terms that compute it are not held; signing may also close it, and may open other acts this app cannot show". If it is not marked: nothing, and the app cannot know there is anything to say |
| The payee's own receipt (M4) | Ana | she wrote the Terms | `answers` names a signed invoice, by act id; its `serves` names the Terms | the end, computed; and, where the receipt is short, that signing closes the invoice not settled |
| A split (M3) | the service | it acts "for T, under T" | `terms` | every payout it opens, the count first (case 3) |
| A cancel Statement (case 6, way 3) | Ana | she wrote the Terms | `terms` | the end it opens (case 6) |
| A payout's receipt opening a recipe in the **payee agreement's** own Terms (M3, second hop, "allowed") | the service, or the payee | **never**, for the service | only through the invoice's `payee`, the other agreement's root; not on the receipt's route to its text | W4: the block is on another header than the act above's. Shown **unchecked** at best; DubWeb's lean, **refused** as a sub-act |

**The finding** (INFERRED): under the working assumption, an app can tell a signer "this signature sets off nothing else" only when it holds every Terms that the act's namings reach. Otherwise the true word is **unchecked**, on every receipt, for good. W4 bounds the search to the act's own route to its text, which is also where his sentence puts the sub-act's text: "on the same header as the act above". **Whether W4 is taken is DubLaw's answer, and it decides what a receipt's signer can be told.**

## 5. Case by case

For each: (1) the parties; (2) what each is shown, and when; (3) the line for the act above, in plain words, and whether it is the translation of what the signature covers; (4) hop or chain; (5) principle 10; (6) his measure, from each side. Where a case repeats case 1, only the difference is written.

### Case 1 (DubLaw) with M1, push rail (DubPay): the open offer

1. **Parties.** Signers of the acts above: Ben (his assent A; later his receipt R). Named and not signing: Ana, the payee of the invoice S and, by carry, the one whose word the invoice end E is. She signed the Terms T and the words X once, before any taker.
2. **Shown, and when.**
   - *Ben, before signing A:* the big warning; A's lines; `also signs (1)`: S, computed, with its name; the block for S on X, line by line; the Terms' D group for the recipe's cMIP (`cmip: mspec… in sub_acts, entry 1`), and whether the app holds that cMIP. The word: **checked**, under invoice-from-assent, where all of it holds; **unchecked**, "the recipe is not held: the lines below are what the seller's tool wrote, not what this app computed", where the cMIP is missing; **refused**, naming the line, where one does not match. Also shown, apart: the block for E, as something a later signature of his will set off.
   - *Ben, before paying:* the big warning again (principle 12); the computed S, never the header's block, as what the wallet pays (DubPay's M7, rule 5). Whether a wallet may pay an unchecked sub-act is DubPay's stop (principle 4: "DubPay says when it stops").
   - *Ben, before signing R:* the big warning (W8); R's lines; `also signs (1)`: E, computed, `closes` S, `settled by` this receipt; beside it Money's answer as shown, settled or not settled. If the payment fell short, the screen says so in words before he signs: "this closes the invoice, not settled; a second end would be a fork" (rule 14, as DubPay's M1, "What breaks" 3, reads it).
   - *Ana, after:* nothing until A reaches her app, from the Terms' keepers or wherever Ben's assent is kept. Then: "an invoice in your name, signed by nobody, carried by your Terms and Ben's assent", with `opened by`. M3 as written gives her `nothing you signed`, since `serves` names Ben's assent, not an act of hers (TRACED to M3's form): wrong for her own recipe's result. W6. She sees E, and that she was paid, only once Ben's receipt is given to her: a receipt is "visible to whom their signer gives" it.
3. **The line for the act above, in plain words.** "You agree to Ana's Terms, as party 2. Signing this also signs one thing: a request to pay Ana 10, signed by nobody, worked out by the recipe named in her Terms." Its first sentence translates A's bytes. Its second translates bytes A's signature covers through `terms` (the entry), and a computed consequence of them: §4.2. The header's block for S is DubLaw's, as written; it holds two lines the signer cannot check without the cMIP (`receiver`, `amount`) and leaves out the one that is his (`serves`).
4. **Hop or chain.** S shows `signer: none: carried by` T and A; a signed invoice would show Ana's `mid`. E shows `carried by` T and R. Each names a signed act: one hop each (§4.3).
5. **Principle 10.** A is Ben's and names T (DubLaw's). S's name is computable from A. R, signed by Ben, is "the payer's own choice of disclosure" (Money draft 15) in form; but with entry 1, R is the only way the invoice closes while Ana is away, so the choice becomes the price of "nobody else online" (INFERRED). A friend who pays for Ben stays unshown only if Ben, not the friend, brings the receipt in; on a push rail anyone holding the proof can (rule 12's stated cost, DubPay's). Ana learns that Ben paid: she must, to deliver. Anyone else holding A learns it wherever R, E or their names are shown (§4.4).
6. **His measure.**

| | Ben (taker) | Ana (payee) |
|---|---|---|
| Acts and signatures | A, R; two signatures (DubLaw's, DubPay's tables) | none per taker |
| Shown twice | the price: T's block, S's block, the computed S, the wallet (four showings of one value held once, 5.9.2); the big warning, before A, before paying, before R; E's block, at A and at R | S's template, when she wrote T, and S computed, per taker |
| Who must be online for them to see it | nobody, once T, X and the cMIP are fetched; not Ana | whoever holds A must give it to her; Ben, or his home, must give her R |
| Rail | push: no request | |

### Case 2 (DubLaw) with M1, request rail (DubPay)

As case 1, with the rail's request Q made by Ana's node, outside MOR.

2. **Shown.** Q "has no line: the header translates MOR's bytes only" (DubLaw, TRACED to the header's test). So what Ben sees of Q is his wallet's, not the header's. The app can do one comparison of its own: recompute the payment commitment from the computed S (Money draft 15: "one hash over the payee, the amount, the invoice answered and the entry paid") and compare it with what Q carries. **checked**, naming the rail Module, where they agree; **unchecked**, where the rail Module gives no commitment; **refused**, where Q's amount or commitment differs. This is DubPay's "second look" (M7, item 4), given its three words.
3. **The line.** As case 1. Q is a third thing, "not covered by Ana's MOR signature and not claimed to be" (DubLaw); the screen keeps it apart, under the wallet, never under `also signs`.
4. **Hop or chain.** As case 1. Q opens nothing in MOR.
5. **Principle 10.** The commitment holds S's name. Q is seen by Ben and by Ana's node. Ana's node learns, at the moment it is asked, which assent is about to be paid; on a push rail she learns only after. The rail's own cost is DubPay's.
6. **His measure.** As case 1, plus: the amount shown a fifth time, in Q; **Ana's node must be online for Ben to be shown Q at all**, and so for him to pay.

### Case 3 (DubPay's M3): a split's payouts

1. **Parties.** Signer of the act above: the service, Svc (the split Sp). Named and not signing: each payee of a line (DubPay's Lea, Dee, and others). The person who paid the incoming money is behind R0, the receipt Sp names in `settlement`.
2. **Shown, and when.**
   - *A payee, before, once:* when they assent to T (those who do). The block reads `receiver: to come, by line` and `amount: to come, by line` (DubPay's). By DubLaw's test in case 5, `to come` stands here for **what** is asked in their name, not only for who or which. They are shown that the service's splits will ask in their name, and no amount. What bounds the amount is the plan, in the split cMIP's parameters (the D5 line of `body`'s socket), if that cMIP's specification gives a translation; else `no translation given` (the header's D5, TRACED).
   - *Svc, before signing Sp:* `also signs (N)`, N the number of lines, the count first, then each payout computed: payee, amount, name with its index (DubPay's NEW 3). **refused** beside any line whose payee signed no recipe (rule 7 with DubPay's NEW 4), saying "this payee signed nothing: the invoice is not theirs". Fan-out "is not bounded by the bytes" (DubPay): the count is the reader's only guard.
   - *A payee, after:* once Sp reaches them, "an invoice in your name, signed by nobody, carried by the Terms you agreed to and the service's split", with the opener's own answer beside it. Under guard (c) a split that is not valid or unchecked "still opens invoices" (DubPay's M3; its section, "What breaks" 6): the payee's screen must say **unchecked** where the split is, never checked (DubPay's NEW 9; DubPay's answer decides). Rerun on main `da8c6fd`: 41 lines, 13 to the Terms' signer, 25 to another named party, 3 to no party (COUNTED, DubPay's `jq` command, rerun by S1: same); 70 of 105 cases rest on K3 for a Money act (COUNTED, `node tools/dubpay/wave-5/split/check-draft-3.mjs`, rerun by S1: "k3-on-money-acts.md 70"). Used is not checked.
   - *A payee who signed nothing* (the 3, or a stranger): an invoice naming them, **refused**, "you signed no recipe; this asks nothing in your name".
3. **The line for the act above.** "You sign a split of R0. Signing this also signs N requests to be paid, one per line, each in its payee's name, none signed by them." For Svc it translates Sp's own lines and T's entry. It says something the payees' signatures cover only as a template. Not the human translation of what **their** signatures cover: they signed `to come`.
4. **Hop or chain.** Each P_i: `signer: none: carried by` T and Sp. Today's payout shows its payee's `mid`. A reader of an open book of payouts could not tell which the payee asked for and which the service's split asked for, without those lines.
5. **Principle 10.** The payer of a payout is the agreement, through its service: not a person giving. The giver is behind R0. Each P_i names Sp (`refs`), and Sp names R0. Where the incoming invoice was itself a sub-act (case 1 feeding case 3), R0's `answers` holds a computable name, and **every payee who holds R0 and the assents can work out who paid** (§4.4, INFERRED). The split cMIP "never reads who paid" (its S15, TRACED on main); the sub-act's name lets a payee read it anyway. DubPay's to weigh.
6. **His measure.**

| | Svc | A payee who signed T | 
|---|---|---|
| Acts and signatures | Sp, R_i (DubPay's table) | none, where the end is computed too |
| Shown twice | each due: in Sp's line and in the computed payout | nothing: shown once, after |
| Who must be online for them to see it | nobody | whoever holds Sp must give it to them; on a request rail their node, to be paid |

### Case 4 (DubPay's M4): the payee's receipt closes its invoice

1. **Parties.** Ana signs the invoice I, the receipt R, and wrote T. Named and not signing: the payer, in nothing (I's `to` may name them; no line).
2. **Shown.** *Ana, before signing R:* `also signs (1)`: E, computed, `closes` I, `settled by` R; settled or not settled, as shown. Where R is short: "this closes your invoice, not settled; it is your choice to close" (DubPay: "her header block must say so before she signs"). The header's block cannot say it, since it is written before any receipt; only the computed line can. *The payer, after:* E, when Ana gives it; `signer: none: carried by` Ana's R.
3. **The line.** "You record that I was paid. Signing this also closes I." A full translation: Ana signed the recipe, the invoice and the opener; nothing is forecast by anyone else.
4. **Hop or chain.** The one difference from today's chain is E's `signer` line. DubPay: "a sub-act only in name". On screen: a reader sees the same two facts, with `none: carried by` where Ana's `mid` stood.
5. **Principle 10.** Nothing new: R is the payee's, and "a payee adds none" of the payer; I is a signed act with an act id nobody can compute.
6. **His measure.** Ana: one signature in place of two, shown E once in place of signing it; online once, either way; rails alike (DubPay's table). **Bare Money** has no carrier, so no sub-act and no screen for one (DubPay).

### Case 5 (DubLaw): an agent choosing what to sell

1. **Parties.** Way 1 is case 1, the maker in Ana's place. Way 3: the maker signs the vow's Terms V; the marketplace signs the opener (its assent, with the buyer in `relies_on`); the buyer signs their own assent B, and is named by the computed invoice without having opened it.
2. **Shown.** *The maker, before signing V:* a block whose `chain` and `opened by` are `to come` for **whether** and **which**: "the header shows the maker nothing to decide on" (DubLaw). *The marketplace, before its assent:* `also signs (1)`, computed, naming the buyer it picked: for the marketplace the screen is complete. *The buyer, after:* an invoice in the maker's name, opened by the marketplace's act. M3, from the bytes: `nothing you signed`, where `serves` names the marketplace's assent. That line is right, and is the buyer's one warning.
3. **The line.** For the marketplace it translates what its signature covers. For the maker, whose "pay this" it is, it translates nothing she saw. **On screen, way 3 and way 1 look alike**: both read `opened by: act 1, entry 1, each assent filling party n`. The verifier "cannot see that a choice was made" (DubLaw); neither can a reader, unless the recipe's D group says what the cMIP reads of its opener (W9). DubLaw's lean (declared inputs never beyond the Terms, or `opens` on the buyer's role only) removes the case; **DubLaw's answer decides.**
4. **Hop or chain.** One hop in all three ways (DubLaw). The lines show a hop; they do not show a power used.
5. **Principle 10.** The buyer is named by the marketplace's act, not their own: the payer is exposed by another's signature, to anyone holding that assent.
6. **His measure.** As DubLaw's table; from the buyer's side: B and R, and an invoice shown once, after, that they did not open.

### Case 6 (DubLaw): a cancellation

1. **Parties.** Way 3: Ana signs the cancel Statement C. Named and not signing: Ben, whose invoice S the computed end E closes.
2. **Shown.** *Ben, before signing A:* the block for E, `opened by: act 1, entry k, a cancel by party 1`: he is shown, once, that Ana may close his invoice by one act. *Ana, before signing C:* `also signs (1)`: E, computed, `closes` S, no `settled by`: "closed, not settled". *Ben, after:* E, once C reaches him; `signer: none: carried by` C. *Way 1* (opened by T or A at once): Ben's app, computing before he signs, shows S and E together, the invoice "closed, not settled, at birth". The word is **checked**, since the display is true; Money's answer beside it is what warns him. An app that reads only the header shows two blocks and no warning: DubLaw's "a trap if the header hides it". *Way 2* (a time): **refused**, "this entry names no signed act: nothing opens it".
3. **The line (way 3).** "You cancel Ben's purchase. Signing this also closes his invoice, not settled." A translation: the choice is in the act Ana signs.
4. **Hop or chain.** E names S, itself computed: on screen E's `chain: closes` shows a sub-act's name (W2), and its `carried by` shows C, signed. A naming, not a hop (DubLaw's attempt 4).
5. **Principle 10.** Nobody paid. E's `closes` holds S's name: anyone holding the assents learns whose purchase was cancelled.
6. **His measure.** Ana: one act, online when she cancels (DubLaw). Ben: nothing to sign; shown the possibility once, before, and the fact once, after; someone must give him C.

### Case 7 (DubLaw) with M7 (DubPay): shown one text, signed over another

DubWeb's own question. DubLaw's answer: "by the bytes alone, no". DubPay's: "what was computed binds". DubWeb's part: what a signer could be shown that differs, and what stops each.

| What the header shows | What the signature covers | Stopped by the bytes? | Stopped by the header's lines? |
|---|---|---|---|
| `amount: 10` | a recipe computing 12 | no (DubLaw) | only by an app that computes: the block's `amount`, and the Terms' own A6, `not matching` |
| `receiver:` Ana | a recipe computing Carol, who signed nothing | yes: invalid under rule 7 with DubPay's NEW 4 | and `receiver` `not matching`, if computed |
| `receiver:` Ana | a recipe computing Carol, a co-author of T | no (DubPay) | only `receiver` `not matching`, if computed. M1's comparison does not help: the header writes it for "an invoice whose `serves` names Terms", and S serves an assent (TRACED) |
| D1 names one cMIP | the socket names another | no | **yes, without the cMIP**: D1 and `opened by` are compared with the Terms' bytes |
| `kind: Money, Invoice` | a `target` of another type | no | **yes, without the cMIP** |
| no block at all | an entry in `sub_acts` | no | by nothing in the header draft 2: matching compares "each line the act's bytes give", and a computed act has no bytes until an app computes it. W3 |
| a block | no entry | no | W3: `opened by` names an entry that is not there |
| `to come` | whatever the cMIP gives | no | never: "not in the header" |

**DubWeb's answer.** Three kinds of difference. Where the header disagrees with the **socket** (rows 4, 5, 7), any app holding the Terms catches it. Where it disagrees with the **output** (rows 1 to 3), only an app holding and running the cMIP does. Where the header is **silent** (rows 6, 8), nothing compares, and W1 and W3 are the only guard. An app without the cMIP shows the block under the word **unchecked**, labelled "written by the seller's tool", and does not put it under `also signs` (DubLaw's lean in its "What breaks" 1, worded). The header draft 2 says of all matching: "No verifier can check this: what a client showed a person leaves no act" (TRACED). The sub-act does not change that; it raises the stake, since what is unshown is now a whole act.

DubLaw's way 3 (a fingerprint of the expected output, for `opens: self`) would let the header's block be compared with a signed byte: the one place the block would be a translation whole. Per taker it cannot be (DubLaw). On a request rail Q gives a second look (case 2); on a push rail nothing does (DubPay).

1. **Parties, 2. shown:** as case 1; Carol, where computed as payee, is shown after, a computed invoice naming her: **refused** where she signed nothing.
5. **Principle 10.** Ben, shown 10 and computed 12, pays 10 and is "not settled" (DubPay): a short receipt answering S's name marks him, to anyone holding the assents, as the taker who did not pay in full.
6. **His measure.** "No act more. The cost is in clients" (DubLaw).

### Case 8 (DubLaw): an assent past the spot's close

2. **Shown.** *The 101st taker, before signing:* two answers, kept apart. The invoice: **checked**, under the recipe's cMIP; it will be computed whatever the spot says. The place: the spot's cMIP's answer (K5), "as shown", or **unchecked** where the app lacks it; and, by principle 7, "as far as I can see", naming how many keepers were read. In plain words: "your agreement will open a request to pay 10 even if no place is left; this app sees 100 of 100 taken". *Ana, after:* 101 computed invoices, one with no filling.
3. **The line.** A true translation: "each assent" is what Ana signed. The screen's fault would be showing "checked" alone and letting it read as "you have a place".
4. **Hop or chain.** As case 1.
5. **Principle 10.** As case 1; a payment for no filling is owed back by the refund route, which only "a receipt the payer brings in" may name (rule 16): the taker must sign a receipt to be refunded.
6. **His measure.** As case 1, plus the app's question to K5 before signing (DubLaw).

### Case 9 (DubLaw): the taker's own fork

2. **Shown.** *Ben, before signing a second first assent:* his own app holds the first; it says "you already agreed (act A); a second first act is a fork: both stop, and both invoices with them". After the fork is seen: both S and S′ **refused**, "not shown: opened by a tip of a fork" (the notation §5), each with its opener beside it. A receipt already made answers "an invoice that never counted" (DubLaw): shown as a receipt answering nothing.
3. **The line.** As case 1 for each assent; neither tells Ben of the other. Only an app that holds both can.
4. **Hop or chain.** Two sub-acts, each one hop from a signed act of Ben's.
5. **Principle 10.** Two names, both from Ben's acts; the fork itself is public wherever his assents are.
6. **His measure.** Ben: A, A′, a resolve, R; shown the fork once it is seen; DubLaw's NEW line on "built on a tip" **decides** whether the app may say "not shown" for S.

### The second hop: DubLaw's six attempts and DubPay's tries

What a reader sees of each; why it fails is theirs.

| Attempt | Their answer | On screen |
|---|---|---|
| DubLaw 1: a sub-act carrying a socket | fails by (b), 5.3.1, closed maps | before the opener is signed, the app computes and shows **refused**: "the computed act carries a recipe of its own; a computed act opens nothing". The opener itself still counts: the screen says "your agreement would stand, and open nothing" |
| DubLaw 2: a computed assent that would open another | fails by (a) | a line `kind: Agreements, Statement, assent` with `signer: none`: principle 5's line, showing that nobody agreed. Beside it, "counts in nobody's name" (5.6.1, as DubLaw reads it). Under T2, nothing opened. The danger is a list of T2's assents that drops the `signer` line |
| DubLaw 3: two sub-acts naming each other | fails by (c), in one direction at most | nothing refused to show: one sub-act's `chain` names the other, a naming |
| DubLaw 4: R names S and opens E | no second hop | DubLaw asks whether it "reads as a hop or as a chain on screen". **As neither, unless drawn so** (INFERRED): listed in time, A, S, R, E reads as a chain of four from Ana's one signature. Drawn under their openers, it reads true: Ana's Terms hold two recipes; under Ben's assent, S; under Ben's receipt, E. Lean: a sub-act is shown under its opener, never under another sub-act; E's `closes` S is an entry of `chain` |
| DubLaw 5: Carol re-signs S's bytes | no hop; invalid by rule 7 | a signed invoice with Carol's `mid`: a chain. With `payee` changed to Carol it is simply her invoice serving Ben's assent, and **M3 shows Ben `you agreed to this`**, since `serves` names his own assent (TRACED to M3's form). A look-alike beside the true one. The app's guard: it computed S's name before Ben signed; any other invoice serving that assent is shown "not the one your agreement opened". Principle 3: judged by what it asks him to do (pay Carol), not by its words |
| DubLaw 6: an opener on the Terms' own line | fails by (a) | nothing to show |
| DubPay: S opening its own end; E opening a next invoice; P_i opening its end | refused by (a) | the entry's block is on the header; the app computes nothing for it: **refused**, "its opener has no signature" |
| DubPay: S or P_i carrying `sub_acts` | "not a Money act" | **refused**, with Money's own words |
| DubPay: R opening both E and a next invoice | allowed: "one hop from a signed act, twice" | `also signs (2)`: the count first (W1). The signer sees both before signing |
| DubPay: the workflow, receipt to split to payouts | refused, twice | the computed split shows `signer: none`; the split cMIP asks the service's signature: nothing under it |
| DubPay: the payee agreement's Terms opening on R_i | allowed | §4.5's last row: the signer never read those Terms, and their block is on another header. W4 |
| DubPay (M4): I as the opener of E | "a recipe that cannot run" | **refused**, "nothing to compute" |

**What a reader sees of a refused second hop, in one line:** the word refused, the entry it came from, and the reason in the rule's own words; and, each time, that the signed opener still stands. That last part is DubWeb's addition: a refused sub-act does not undo the act above, and a signer should know it before signing.

### The layer question (DubLaw)

DubLaw's reading: carrier in Terms only; opener any signed act the Terms name; target another layer. From the screen's side (INFERRED):

- **Carrier in Terms only:** one place for the block, the text `body` names; the taker has agreed to every recipe that touches them. Good for the screen.
- **Any signed act as opener:** this is §4.5. It is what makes "nobody else online" true, and it is where a signer can set off a recipe they never read. W4 and W7 are the screen's price for it.
- **Agreements as a target:** a computed assent on screen (attempt 2) is the one sub-act that can be mistaken for a person's agreement. DubLaw calls it the riskier half; so does the screen.

## 6. Where another Dub's answer decides DubWeb's

| Question | Whose | What it decides here |
|---|---|---|
| Guard (c), against "the acts held" | DubLaw | whether `also signs` can be a translation at all (§4.2) |
| W4, the opener reaches the carrier by its own route | DubLaw | what a receipt's signer can be told (§4.5) |
| Declared inputs of a recipe's cMIP; `opens` on the buyer's role only | DubLaw | whether case 5, way 3 can be seen (W9) |
| "Built on a tip" reaching computed acts | DubLaw | "not shown" for S in case 9 |
| The form of the mark on `answers` and `closes` | DubLaw, DubPay (NEW 6) | W2, W7 |
| Rule 7's and rule 14's carried signer (NEW 4, 5) | DubPay, then the MOR lead | **refused** for a payee who signed nothing (cases 3, 7) |
| The rail's answer as a recipe input (NEW 7) | DubPay | what is shown of E before a receipt is signed (case 1) |
| A sub-act answered no better than its opener (NEW 9) | DubPay | the payee's word in case 3 |
| A sub-act's visibility (NEW 8); whether a push rail's proof binds the purpose | DubPay | principle 10's worst case (§4.4) |
| Whether a wallet pays an unchecked sub-act | DubPay (principle 4) | the stop before paying (case 1) |

## 7. Questions

**For the MOR lead, through DubLaw's batch** (each DubWeb's lean; none for Nobody, allegedly):

1. `signer: none: carried by` has no byte behind it, against the header's test for a line. Is a sub-act's block a block of the template, or a kind of its own? *Lean:* its own kind, since it translates a recipe and a forecast, not an act's fields.
2. May an open book show a sub-act's name? Money draft 15 says only "public views SHOULD aggregate". *Lean:* never, and a receipt's `answers` or an end's `closes` that holds one with it (§4.4).

**For S2** (the stranger's read): every line marked INFERRED; above all §4.2 (part translation, part forecast), §4.4 (the name can be worked out, and what follows for rule 12), §4.5's table, the M3 readings in cases 1 and 5 and in attempt 5, and case 7's table.

*Nothing was signed, posted or paid; no core text and no other Dub's file was changed.*
