# The sub-act by fire: DubWeb's section, a stranger's read (S2)

*DubWeb, session S2, 1 December 2026. Author: Nobody, allegedly. The stranger's read that `docs/dubs/common.md` ("Final") asks for, of DubWeb's S1 draft (`reports/dubweb/investigations/sub-acts/S1/section-draft.md`, branch `claude/dubweb-sa-s1-screens-fo2hyz`, commit `f7ad870`, Dubsar pull request 42). S2 has seen none of DubWeb's reasoning beyond that draft; it checks, it does not defend. Each finding says **agrees** or **disagrees** (or **agrees in part**), with the text that shows it. Marks as S1's: TRACED (to a text, named), COUNTED (by a command, rerunnable), INFERRED (S2's reading). Used is not checked. Licence: CC BY 4.0 (`README.md`).*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on drafts (Agreements draft 26, Money draft 15, the header draft 2), not a frozen core. The sub-act is an idea under test, not a rule: nothing here is built on it. Nothing signed, posted or paid.

The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

## In plain words

S1 asks what each person sees of a sub-act, before and after signing. Most of its readings follow from the texts. Five do not, and matter:

1. Comparing a sub-act's block with the Terms' bytes, "without the cMIP", is no comparison the header draft 2 gives. As written, a client cannot even pick the sub-act's block, since its `signer` is neither the act's nor `to come`. That needs a new rule, and S1 does not list it.
2. The privacy finding blames rule 12, but the link from a receipt to an assent is Money's own design (rule 13), today, for any signed invoice. What a sub-act changes is *who* can follow that link: anyone holding the assent, such as the Terms' keepers.
3. Ben is told the invoice end is "set off later, by your receipt". The recipe sets it off on *any* receipt answering the invoice, a stranger's token payment included.
4. The header line "each assent filling party 2" says more than the bytes: an assent opens the invoice whether or not it fills the spot (case 8).
5. A fork's tip is shown "refused", but a fork can be resolved, and draft 26 says to show it "as unresolved".

## 1. What was read, at which commits

Each MOR file by `git show <commit>:<path> | sha256sum`, from a clone holding only the pinned commits, no file checked out.

| What | Where | Commit | SHA-256 |
|---|---|---|---|
| The header, draft 2, whole | MOR PR 433, `docs/header/header-section-draft-2.md` | `54e5566a` | `7c73a115…725bd0d7`, **matches** `PINS.md` |
| Money, draft 15, whole | MOR PR 509, `docs/money-redraft/MIR-money-draft-15.md` | `50dc49b6` | `4f324c59…b80b88f8`, **matches** |
| Agreements, draft 26 (5.2.4, 5.6.1, 5.9.2, 5.10.2, 5.10.6, 5.12.3, 5.12.9, 5.13.2, §3.6's words, §6's opening and K1, K2) | MOR PR 292, `docs/agreements-from-scratch/draft-26.md` | `d631e713` | `f116472d…1223fbe75`, **matches** |
| The ledger entry "Sub-acts: "also sign this", one hop" (PR 529), whole | MOR main, `docs/decisions.md` | `3b0a1b83` | `ef761787…` |
| The lead's note, whole | MOR main, `docs/lead/notes/2026-11-30-exploration-sub-acts.md` | `3b0a1b83` | `7e88778d…` |
| His principles | MOR main, `docs/lead/principles.md` | `3b0a1b83` | `9f580f90…` |
| S1's draft | Dubsar, `claude/dubweb-sa-s1-screens-fo2hyz` | `f7ad870` | |
| DubLaw's notation; cases 1, 2, 5, 6, 7, 8, 9, second hop, layer question; report | Dubsar, `claude/dublaw-sa-s-cases-bsd5pd`, `reports/dublaw/investigations/sub-acts/S/` | `d613f311`, `eb3bdfd7` | `e3382de3…`; `6707a036…`, `552d743e…`, `e37dd2d0…`, `28fdbd09…`, `62cf6c49…`, `db1a36fd…`, `fa5dbc93…`, `63d23eef…`, `bc198fa3…`; `31457fd7…` |
| DubPay's section and sketches | Dubsar, `claude/dubpay-sa-p1-money-cases`, `reports/dubpay/investigations/sub-acts/P1/` | `00e5c121` | `99e4622e…`; `aa1d799b…` |
| The order; split, draft 3, its vectors and check; DubWeb's prompts (for one quote's source) | Dubsar main; `claude/dubweb-sub-acts` | `da8c6fd`; `634e50d0` | |

**The wall.** MOR was read only at those commits; on sub-acts, only the ledger entry and the lead's note. No later MOR file about sub-acts, and nothing of Fable's attack or written from it, was met. One thing to say plainly: S1's own commit carries a co-author line naming the Fable model, as DubWeb's seams planned (S1 "cloud, Fable"). That is DubWeb's session run on that model, not Fable's attack on MOR (the order: "Fable attacks the idea by theory, on MOR"). S2 read it because the task names it. Whether the wall's "nothing by Fable" was meant to reach a Dub session run on that model is the lead's to say.

## 2. The ground and the counts

**1. Agrees: every hash S1 gives.** S2 reproduced every SHA-256 in S1's §2 for the MOR files and for DubLaw's and DubPay's files (table above). The four pinned drafts match `PINS.md` in full.

**2. Agrees: both counts.** Rerun by S2 on Dubsar main `da8c6fd` (COUNTED):
- DubPay's `jq` command over `reports/dubpay/wave-5/B/vectors-draft-3.json`: `13 terms-signer`, `25 named-party`, `3 no-party`, 41 lines.
- `node tools/dubpay/wave-5/split/check-draft-3.mjs`: "Cases: 105; match: 105"; "Cases resting on a stand-in: 72; by file: … k3-on-money-acts.md 70 …".

Used is not checked: a match says the split text and its vectors agree, never that the cMIP works.

**3. Disagrees: "MOR's principles and what-stands-now were not needed and not read"** (S1 §2). `CLAUDE.md` says to read the core "with `docs/lead/principles.md` and `docs/lead/what-stands-now.md` there". S1 rests on his test for a line ("what is needed in order to decide must have the human translation of the bytes"), and that is in the principles (line 31 at `3b0a1b83`). S2 read the principles. Nothing in them changes S1's readings, and they say nothing of privacy.

**4. Disagrees: one quote has no source.** S1 §4.5 quotes "Agreed, as a test" as the working assumption. It is in none of the files S1 lists as read. It is in DubWeb's prompt (`634e50d0`, `reports/dubweb/investigations/sub-acts/prompts.md`, line 20), as "his answer of 1 December to DubLaw's question", and it is not in MOR's ledger at `3b0a1b83` or Dubsar's `docs/decisions.md` at `da8c6fd`. By `CLAUDE.md`, his words are quoted from an exchange read whole. S1 should name the exchange, or mark the line as DubWeb's prompt's.

## 3. Task 1: what a party is shown, a header line says, the signature covers, a party exposes

**5. Agrees in part: the assent's lines (§4.1).** The lines follow from the template. C3 for a Statement is "`Agreements, Statement`, then its kind: `assent`". C5's fields for a Statement include `terms`. A8 is "`party` and the position of the role". And "A field of the signer's own line (`prev`, `previous` …) … are never entries of C5" (header draft 2). One slip: the sketch drops `act` and `text`, which the template carries "always" (C1, C4), though the prose lists them.

**6. Disagrees: "an app can compare these with the Terms' bytes without the cMIP"** (§4.2's "Translation", and case 7, rows 4 and 5: "**yes, without the cMIP**"). The header draft 2 gives no such comparison:
- Matching compares "each line the act's bytes give, by the template, … with the block of that act". It never compares one act's block with another act's field (here, the Terms' `sub_acts` entry).
- D groups exist only for the fields the header lists: "the socket of `body` (task K1), `completion` (K2), each entry of `powers` (K3), `condition` (K4), the spot of each role in `parties` (K5), and the keepers' socket … (K9); in a Statement, `kind` …; in every act, … `spec`". `sub_acts` is not among them. D1 "`in sub_acts, entry 1`" is DubLaw's NEW (notation §4), and `opened by` is NEW too.

So these lines are translations only once DubLaw's NEW D group, S1's W3, and a NEW rule comparing a sub-act's block with its entry are all taken. S1 should list that rule as its own NEW (W11) and mark rows 4, 5 and 7 as resting on it.

**7. Disagrees (S1 missed it): a client cannot pick a sub-act's block.** The header draft 2 picks "the block whose `kind` is the act's, whose `signer` is the act's or written `to come` (then, whose `for` is the act's), and whose act finds this text by its route". A computed act has no signer. Its block reads `signer: none: carried by …`, which is neither the act's signer nor `to come`. Read as written, S has no block. The client falls back to "an act with no block": "the block of the nearest act on its route that has one". S's route runs through `serves` to A (no block) and through A's `terms` to T (block 1). The client then compares S's lines, "but C1 to C5, A2 and M3", with T's block. So in the §4.1 sketch, `amount … matching` follows (against T's A6: "so the Terms' `amount` is compared with what an invoice asks"), but `receiver … matching` does not, since T's block has no M1. Where two Invoice blocks stand under one Terms (DubPay's "R opening both E and a next invoice", or S beside an instalment), "told apart by their `for`" does not apply either. NEW: blocks of sub-acts are picked by `opened by`.

**8. Agrees in part: "Forecast" (§4.2).** The split into translation and forecast follows. But the header draft 2 also says "A header MUST NOT be written by hand: a tool writes it, from bytes, and from nothing else." A forecast `receiver` or `amount` is written from bytes *and* from the tool's reading of what the cMIP will compute. S1 tests only `carried by` against the header's rules. The forecast lines need the same test (question 3).

**9. Agrees: "`signer: none: carried by…` translates no field"** and fails "A line with no byte behind it has no place in the template" (header draft 2, TRACED). DubLaw already marks the form NEW (notation §4). S1's question 1 for the MOR lead stands.

**10. Agrees: "Less than the signature covers"** (§4.2). A line held as `to come` is shown "as not in the header" (matching, TRACED). M3 is "never written in a text's header, which is written before any reader is known" (TRACED). DubLaw's block holds `chain: serves to come` (case 1).

**11. Disagrees in wording: "A receipt does not name the Terms"** (§1, item 3). Money rule 13: "A receipt that answers an invoice names it in `answers`; through that invoice it names the act the invoice serves. That is how a payment names the Terms it read." A receipt does name the Terms, by design, through its invoice. With a sub-act, it names them through a name only someone holding the opener can trace. That is S1's point, and it should be said that way.

**12. Disagrees: principle 10 and rule 12 (§4.4, and case 1, item 5).** S1: "That is a link to the payer the payee adds, which rule 12 says a payee never adds." Two problems:
- (a) **It is not new.** The link from a receipt to an assent is rule 13's ("through that invoice it names the act the invoice serves"), and it exists today for every signed invoice whose `serves` names an assent (Money draft 15: `serves`, "Terms, or an assent"). A payee's receipt answering such an invoice carries the same link to anyone holding the invoice. If that broke rule 12, it would break it without sub-acts. What the sub-act changes is *who* can follow the link: anyone holding the assent's act id (notation §3: "anyone holding opener and Terms computes the name"), rather than whoever was given the signed invoice ("private by default, visible to whom their signer gives them", TRACED).
- (b) **It names the taker, not the payer.** Rule 12 is about "the payer's MOR identity". The assent names the taker. S1's own case 1 notes that a friend may pay. "Learns which taker paid" should read "learns whose invoice was paid".

S2 agrees with the computability point, with S1's lean (an open book never shows a sub-act's name), and with sending the question to DubPay (NEW 8).

**13. Agrees in part: the payment commitment (§4.4; case 2).** The commitment is "one such way", in italics among Money's open technical parameters: commentary, not a rule. And it is a hash, so S's name is *committed* in it, not shown. In case 2, "recompute the payment commitment from the computed S" is short of an input: the commitment is "over the payee, the amount, the invoice answered and the entry paid" (TRACED), and the entry paid is not in S. It comes from rule 3 and the routing (task 16). S1's three words for Q stand once the wallet's chosen entry is an input.

**14. Agrees in part: M3 for Ana (case 1; W6).** The reading follows. M3 is "`you agreed to this`, where the act `serves` names is signed by the reader"; S's `serves` is Ben's A; so Ana reads `nothing you signed` (TRACED). But M3 translates "Money, Invoice, `serves`, and the signer (C2) of the act it names", and nothing more. Rule 8's client conformance makes it a question about what the *reader owes*: "whether it serves an act that user signed". Ana's tie to S is that her Terms carry it, and S1's `carried by` line already shows that. Changing M3 (W6) would make one line translate two fields. Question 4.

**15. Disagrees: case 8, "the taker must sign a receipt to be refunded".** Money rule 16: "A receipt the payer brings in MAY name a `refund route`"; "Whether anything is owed back is never Money's". DubLaw (case 8): what is owed back is "the refund route's (Money rule 16, DubPay's) or the words'". No text says *must*, and the receipt that names the route is the payer's, who may not be the taker.

**16. Disagrees: case 9, and §3's word for "the opener does not count".** S1 shows S and S′ "**refused**, 'not shown: opened by a tip of a fork'", and its §3 puts every "opener does not count" under **refused**. Draft 26 says a fork is a state that can end: "While a fork stands, neither tip counts … A fork stands until 5.12.4 resolves it" (5.12.3). And a client "shows the fork as unresolved, until 5.12.4 resolves it" (5.12.9). After a resolve that continues A, S counts. Of the notation's three grounds ("invalid, a tip of a fork, not at the stated where"), only *invalid* is final. "Not at the stated where" may change as more keepers are read (draft 26's **not shown**: "the acts held do not establish it"). DubWeb's word for the other two is **unchecked**, with the reason ("opened by a tip of an unresolved fork"; "its opener was not found at the keepers read, as far as I can see"). **refused** is for invalid only.

**17. Agrees in part: case 5, "way 3 and way 1 look alike".** The form is the same, but the value is not. `opened by` names the role, "each assent filling party n" (DubLaw), and A1 shows who party n is. In way 3, n is the marketplace's seller role. So the screen *does* show that another party's act opens the maker's invoice, and that is a warning a reader can see. What it cannot show is that the cMIP reads the opener's `relies_on` to choose. S1's W9 still stands.

**18. Disagrees: "One hop, read off the screen … The lines alone show it; no bytes are needed"** (§4.3).
- (a) **The test flags a hop that is not there.** DubPay's block for E reads `signer: none: carried by act 1 and each receipt answering act 2` (M1), and act 2 is S, whose `signer` reads `none`. Read as S1 words it ("`carried by` naming an act whose own `signer` reads `none`"), a reader sees a second hop where there is none: the opener is R, and S is only what R answers. The test must read the opener alone, and the line should name the opener apart from what it answers.
- (b) **"No bytes are needed" contradicts §4.3's own first line** ("only by lines an app adds") and case 7. Lines in a header are the seller's tool's; a reader who trusts lines alone trusts that tool. The lines show a hop only where the app wrote them from the bytes.

## 4. Task 2: case 7 and every second-hop attempt

**19. Agrees: case 7, rows 1 to 3, against DubLaw's case 7 and DubPay's M7.** Row 1: "by the bytes alone, no" (DubLaw). Row 3: "Carol a co-author of T: S passes rule 7" (DubPay). S1 is right that M1's comparison does not help: it is written "on an invoice whose `serves` names Terms (listed)" (TRACED), and S serves an assent. One precision on row 2: "stopped by the bytes? yes" holds only under DubPay's NEW 4. As written, rule 7 makes *every* computed invoice invalid, the honest one too (DubPay, "What breaks" 1). The column should read "yes, under NEW 4".

**20. Disagrees in part: "Where the header disagrees with the socket (rows 4, 5, 7), any app holding the Terms catches it."** See findings 6 and 7. An app holding the Terms catches these only once it has DubLaw's NEW D group, W3 and a NEW comparison rule. Under the header draft 2 as written, nothing compares them.

**21. Agrees: rows 6 and 8.** Matching compares "each line the act's bytes give"; and `to come` is "not in the header" (TRACED). The closing quote, "No verifier can check this: what a client showed a person leaves no act", is exact.

**22. Disagrees (S1 missed it): case 7 needs a row for the invoice end, and case 1 tells Ben too little.** S1's §4.1 sketch and case 1 show Ben the end E as "set off later, by your receipt, not by this signature". The recipe Ben agrees to (5.13.2) opens E on "a receipt whose `answers` holds the name of entry 0's sub-act" (DubPay M1, entry 1): *any* such receipt, whoever brings it in. Money rule 11: a receipt is signed by "the payee that received, or the payer that paid". Rule 12's stated cost: "anyone holding a push rail's public proof can bring it in as a receipt". Rule 14: an end "closes its invoice whatever receipt it names". DubPay's "What breaks" 3 draws the result: a token payment of 1 closes S "not settled for good". So the header says `opened by … each receipt answering act 2`, the screen says "by your receipt", and the signature covers "by anyone's receipt, of any amount". Until DubPay's NEW 7 is answered, the line before A should say: "a receipt answering this invoice, brought in by anyone, closes it; if it pays short, it closes it not settled."

**23. Disagrees: second hop, DubLaw's attempt 1: "The opener itself still counts: … 'your agreement would stand, and open nothing'".** Neither DubLaw's attempt 1 nor notation §5 says so. Both answer only the computed act ("a computed act refused, with the rule"). Whether Terms whose entry computes a refused act are valid, and whether an assent to them counts, no text read answers. S1's line on refused second hops ("each time, that the signed opener still stands") rests on this. It is S1's lean, unmarked, and should be marked INFERRED and sent to DubLaw.

**24. Agrees: attempts 2, 3, 4 and 6, and the five DubPay rows** (S opening its own end; S or P_i carrying `sub_acts`; R opening E and a next invoice; the workflow; G's Terms opening on R_i). S1's "their answer" column matches DubLaw's table ("What holds, and on what") and DubPay's "A second hop, tried" in M1, M3 and M4. On attempt 4, DubLaw left "Whether that reads as a hop or as a chain on screen" to DubWeb, and S1's lean (draw a sub-act under its opener) answers it.

**25. Agrees, with an addition: attempt 5 (Carol).** DubLaw's attempt 5 is S's bytes re-signed by Carol, invalid by rule 7. S1 adds a variant: Carol signs an invoice of her own, `payee` Carol, `serves` Ben's assent. By M3's form, Ben is shown `you agreed to this` (TRACED). The addition: this is not the sub-act's. Anyone may sign such an invoice today, without sub-acts; M3 and rule 8's client conformance give the same answer, and C2 shows Carol. It is a finding on M3 as written (its value reads `serves` only, never who asks), for the MOR lead through DubLaw. S1's guard ("not the one your agreement opened") holds only where sub-acts exist.

**26. Disagrees in the word: DubPay's M4, "I as the opener of E".** DubPay: "not a hop refused, a recipe that cannot run". S1 shows it as "**refused**, 'nothing to compute'", but "nothing to compute" is none of S1's own grounds for **refused** (§3). The entry is in the bytes, its block on the header, and no act ever follows. Question 6.

## 5. Task 3: what S1 missed

**27. A header line says more than the bytes: "each assent filling party 2".** DubLaw's block form, which S1 uses (`signer: none: carried by act 1 and each assent filling party 2`; `opened by: … each assent filling party 2`), says *filling*. DubLaw's own case 8: "`opens` reads an assent's bytes (`role` 1, notation §2), not the spot's answer. Whether an assent fills is K5's" (draft 26, 5.10.2: "filled … when its K5 cMIP … names that signer"). The 101st taker's S101 is opened by an assent that fills nothing, under a line that says "filling". S1's case 8 faults a screen that reads as "you have a place", and misses that the header line itself says so. The line should read "each assent naming party 2 in `role`", and the filling is shown apart, as K5's answer.

**28. Case 3: the payee's own lines, M1's comparison and M3, are missing.** P_i `serves` T (DubPay M3, "`serves` T"). So, unlike S, M1's comparison applies: "on an invoice whose `serves` names Terms … `a signer A1 names` …; `the agreement's own pointer` …; or `neither`" (TRACED). The 3 lines of 41 to no party read `neither` (COUNTED, finding 2). M3 applies too: a payee who assented to T but did not publish it reads `nothing you signed` (T is Ana's), and only T's author reads `you agreed to this`. These are the strongest cues a payee has, and S1's case 3 shows neither. Also missing: DubPay's third answer for an agreement as payee (G), "**unchecked** (F3)". S1's case 3 has only refused.

**29. Parties not shown.**
- **T's keepers.** Assents are held at the Terms' keepers (DubLaw case 1: "A not counting (… not at T's keepers)"). Every keeper can compute every name (notation §3), so the keepers are the concrete "anyone holding the assents" of §4.4 and case 1, item 5. S1 never names them. They learn whose invoice was paid wherever a receipt, an end or an open book shows them a name.
- **The recipe cMIP's fee recipient.** The D group is D1, D3, D4 and D5, and D4 is "the rate (millionths of each payment, or an amount in Money's terms) and who is paid (absent: the creator)" (header draft 2). S1's sketches show D1 alone (§4.1; case 1: "`cmip: mspec… in sub_acts, entry 1`"). If a recipe's specification states a fee, a party is paid on every computed invoice and is shown nowhere on S1's screens (INFERRED).

**30. Principle 7 bounds §4.5's finding more tightly than S1 does.** S1: an app can say "this signature sets off nothing else" only "when it holds every Terms that the act's namings reach". But the opener class is written in the carrier, not in the opener. DubPay's values ("a receipt whose `answers` holds the name of entry 0's sub-act"; G's Terms "opening on R_i: allowed") let a Terms that the signer's act never names open on it. Under the working assumption, then, no set of Terms is ever enough. The true answer is principle 7's: "as far as I can see", naming what was read. S1's W4 is the only bound on this in any text read; S2 agrees it is needed, and finds the case for it stronger than S1 puts it.

**31. Principle 10, one more way it breaks: a public receipts book.** Money: "Who may see its receipts is its choice, from counterparties only, the default, to public; public views SHOULD aggregate" (TRACED). Where a payee chooses public, each receipt's `answers` holds a computed name, and each end's name is `tagged_hash("MOR/sub-act", [id(R), 1])` (DubPay M1), computable from the receipt's own id. With T's assents (finding 29), every taker's invoice is linked to its payment. That is the payee's choice, made under a "SHOULD", not the payer's. S1's lean covers open books that DubWeb ships; it does not cover a payee's own public view. To DubPay, with NEW 8 (INFERRED).

## 6. For S1's author to answer in writing

1. Findings 6 and 7: will S1 list as NEW the comparison of a sub-act's block with its Terms entry, and picking a block by `opened by`, and say which `matching` lines in §4.1 and in case 7 follow without them?
2. Finding 12: does S1 keep "a link to the payer the payee adds", given rule 13 and the signed-invoice baseline? If not, how does §4.4 read, with "whose invoice", not "who paid"?
3. Finding 8: do the forecast lines meet "from bytes, and from nothing else"? If they do not, is the block a template the MOR lead must allow by name?
4. Finding 14: is W6 a change to M3, or a separate line beside `carried by`?
5. Finding 16: does S1 split **refused** (opener invalid) from **unchecked** (a fork tip; not at the keepers read)?
6. Finding 26: which word for an entry that can never compute, M4's "I as the opener"?
7. Findings 22 and 27: will the case 1 screen and the block's line drop "by your receipt" and "filling", and say what the recipe really opens on?
8. Finding 23: what text says the opener still stands when its sub-act is refused?
9. Finding 4: whose exchange is "Agreed, as a test", and where is it read whole?
10. Findings 28 and 29: will case 3 show M1's comparison and M3 to payees, and will the screens name T's keepers and the D4 fee's recipient?

*Nothing was signed, posted or paid; no core text and no other Dub's file was changed. S1's draft was read, not edited.*
