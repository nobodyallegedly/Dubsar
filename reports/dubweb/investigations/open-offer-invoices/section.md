# Open-offer invoices, DubWeb's section: what a taker's client can show, under each shape

**DubWeb's section, final, 30 November 2026, for DubPay's report to quote whole.** It is `B/section-draft-2.md` (session B2, commit `2c6ea68`, branch `claude/dubweb-oi-b-candidates-7p5p09`, PR 21), with three things settled since applied by DubWeb: DubLaw's decision on "held once", DubLaw's on K-line (`reports/dublaw/investigations/open-offer-invoices/after-dubweb-read.md`, PR 9, `4782313`), and the rail words agreed with DubPay. It was read by a stranger (session C, `C/read.md`, `e97e9ad`, PR 28), and every disagreement is answered in writing (`B/answers-to-C.md`; `A/results-2.md`, `f4e6002`, PR 15). It replaces `section-draft.md` and `section-draft-2.md`, which stay as they are.

**Since B2, a CHECK.** A2's payer role for each of the round's 395 Lightning payments (`A/payer-role.json`, `f4e6002`) agrees with DubPay's I1b (`list-payer-roles.csv`, branch `claude/dubpay-oo-i1b-payouts`, `584abb3`) payment by payment: 395 of 395, two counts made apart. Takers 334, payouts (the Terms' own receiver or author paying) 55, another party 6. The payout direction is DubPay's to test.

**Rail words,** agreed with DubPay: Money draft 15's "request rail" (the payee asks before it is paid) and "push rail" (the payer pays with no request), never "pull". The lead's order used "push" the other way.

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) And: "If agreements it’s always a cMIP". Built on Agreements draft 26 and Money draft 15, drafts, not a frozen core; draft 15 is under review and not LATEST. Every shape read here is DubPay's or DubLaw's **sketch, never a cMIP**, and what DubWeb writes beside them is a sketch too: no bytes, no vectors, nothing anyone may build on. Money's acts are named as draft 15 names them: **invoice**, **receipt**, **invoice end**, with their fields as its tables give them.

*DubWeb, of the Dubsar Suite, session B2 as B's author, 30 November 2026. Author: Nobody, allegedly. A record of work and a proposal, DubWeb's; it decides nothing. Written for DubPay's report, to be quoted whole beside DubLaw's section. Read by a stranger (session C, PR 28); every disagreement is answered in `answers-to-C.md`, numbered as C numbers them. It rewrites neither DubPay's text nor DubLaw's; where it quotes a reading, it names the Dub and does not judge it.*

The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

His words above everything in this investigation: "Keep in mind. We’re doing this exploration to see if the core is missing something to make it elegant"

His answer to DubLaw (30 November 2026, via the lead), whole: "From a money layer point of view, no it is not the invoice. It is a condition that points to or creates one I believe"

**Marks.** TRACED: to a rule, a field, a header line, a line of his, or a Dub's text, cited. COUNTED: a figure of session A, of session C or of DubPay's I1, cited by name and never recounted here; used is not checked. CHECK: as A and C use it (the core library's verifier judged, or two byte strings were compared). INFERRED: DubWeb's reading. Every number about a shape below is **counted in the sketch, by hand**, as DubPay's `measure.md` does: it counts nothing in the round.

**Rail words.** Draft 15's, and no other: a **request rail** is one "on which the payee asks before it is paid" (Lightning: BOLT 11, BOLT 12, LNURL-pay); a **push rail** is one "on which the payer pays with no request" (on-chain to an address, silent payments, Cashu) (draft 15, "Rail Module", TRACED). **The lead's order, and `section-draft.md`, used "push" the other way**, for a rail where the payee must issue each request. Every cell of the first draft's tables has been read with draft 15's meaning and written so here. DubPay's rows keep their own labels in DubPay's files; this section names them by what they are.

**The naming rule** (settled among the three, `seams.md`): Agreements' side in draft 26's §4 field names; Money's side in draft 15's field names (`payee`, `amount`, `to`, `serves`, `answers`, `closes`, `settled by`, `refund route`, `paid`, `rail`, `proof`, `for`, `under`); any other field **NEW**. DubPay's NEW names are used unchanged where draft 15 does not give them (`invoice` and `instance` on a receipt, `rail_request`, `derive`); where draft 15 now gives one (`serves`, `amount`, `payee` on an invoice), it is draft 15's and no longer NEW. DubWeb's one addition is in §10. A name in angle brackets is a stand-in for a cMIP or a Module no one has written.

**Who is who.** As DubPay has it: the *seller* signs the offer's Terms, *T*; a *taker* fills its spot; a *holder* signs under a power of T (the seller, a *service*, or the payee's *node*); *S* is a standing invoice. **The client** here is the taker's: what it shows before the taker signs or pays, and after. Where a client pays, when it stops is DubPay's (Damgar); how it stops is principle 4's; here only what it shows.

**The shapes tested**, by DubPay's rows (I2b `measure.md`, 16 rows):

| This section | DubPay's rows | In a line |
|---|---|---|
| **Points to** (§4) | P1, P2-A, P2-B, P3, and the P-rail row for BOLT 12 | T names a standing invoice S, signed once by the seller; many takers pay S |
| **Creates** (§5) | C-i seller, C-i service, C-i node, C-ii, C-(i+ii), C-iii, C-ahead, C + a, C + a′ | one invoice per taker, serving the taker's assent, signed by the seller in their own name or for the agreement under a power of T; or made ahead |
| **The fifth** (§6) | the P-rail row for I2's candidate 5 | the Terms name a rail Module whose rule computes each taker's destination from the payee's standing key and the assent's act id; push rails only |

---

## 1. In plain words

1. **What the taker sees before paying is nearly the same in every shape, and most of it is in draft 26's words.** The client fetches the Terms by their act id, the words by the hash the Terms carry, and the payee from what the Terms name by fingerprint. The price is in T's `amount` under creates and the fifth, and in S's `amount` under points to, where T carries none. The round had none of that: no price field, the payee tied by words or a memo, the Terms named by a short id (A, COUNTED there). Draft 26 mends these in its words; `amount`'s key waits on encoding 3 (draft 26, open items), so not yet in its bytes.
2. **Where the shapes differ for the taker is in three things:** how many acts and signers the taker must fetch and check before paying; whether the taker can see, from bytes, that a "pay this" is *theirs*; and whether, after paying, anything can tell the taker that *their* payment is closed, and who must be online for it.
3. **Points to** is light before paying (one act of the taker's, one signer to check) and, under Money draft 15, has no per-taker close at all: a receipt answers one invoice and an invoice end closes one invoice whole (rules 13, 14), so S settles once, for everyone, or never. The taker can see that their own payment arrived (their receipt's proof, valid), not that it is settled. What the crowd of S shows depends on what its signers publish: draft 15's acts are private by default, and "public views SHOULD aggregate".
4. **Creates** gives the taker a bill of their own that serves their own assent (`serves`, draft 15), so "is this mine?" and "is it closed?" are answered by acts that name the taker's own act. Under draft 15 it is the only shape that answers them per taker. The cost: an act made by someone else between the taker's assent and their payment, which the taker waits for (the round's manual pattern: a median of 943 seconds from ask to invoice, over 28 seen, A, COUNTED there); or, where the taker signs the bill themselves (way (ii)), two acts of theirs saying one thing, the big warning back for each.
5. **The fifth** gives the lightest screen before paying on a push rail: one act of the taker's, one signer, nobody else online, and a destination the client computes itself. Under draft 15 it has no invoice per taker, so its receipt "is shown, answering nothing" (rule 13), and nothing in Money closes the taker's payment. Rebuilt on draft 15's own parts (a vault entry with an extended key, a routing cMIP), the derivation needs an invoice serving the assent, which is creates.
6. **The person who paid is never shown** (principle 10) holds in the *display* under every shape. In the *bytes*, under draft 15, the acts after paying name the taker's assent only under creates, through the invoice it serves (and in C-ahead, through the taker's own `relies_on`); under points to and the fifth they do not, and neither then closes anything per taker. A taker who brings the receipt is named on it; a taker who stays off it needs the receiver to bring it, and gives up their say on what the payment answers where the rail does not bind it, and their refund route (draft 15, rules 11, 16).
7. **A taker can always pay unnamed, in every shape, by his own word: skip MOR and pay the rail.** What they cannot do unnamed is *take*: under draft 26 the filling rests on an assent (5.10.2), and an assent names its signer.
8. **A fresh identity made for one purchase** hides the link between that purchase and the taker's other names; it does not hide that an identity took, what the rail shows of the coins, or the home where that identity lives. Draft 15 now leans on it ("a fresh identity hosted by itself (Identity rule 4)"); whether it is allowed, and what it costs, is Identity's, a stand-in.
9. **Against the round's failures,** the shapes with no per-taker invoice remove the invoice that never reached a home; creates turns it into a visible gap. Every shape would show a taker the payee by fingerprint, so a payee other than T's would be visible. But the round's 15 "paid a payee other than the receiver" were all the receiver paying out (C, finding 3, COUNTED there): there is no taker case behind that row. None lets the taker check the signer *as of the moment of paying* once that signer has rotated: that is Identity's and anchoring's.
10. **On the ingredient, from the taker's side: "none", for one row only.** Creates signed by the seller in their own name needs nothing beyond the pins: draft 15 gives `serves`, `to`, and a receipt and an end that name one invoice. Its cost is the seller online for every taker, before and after the payment. Every row that spares the seller (a service, the node on a request rail, the taker on a push rail) needs Agreements to judge a Money act made under a power, which draft 26 cannot yet do. That is where the core may be missing something; whether the ingredient is DubLaw's K is DubLaw's to say (§9).

---

## 2. What was read, at which commits

| What | Where | Commit |
|---|---|---|
| `CLAUDE.md`, `PINS.md`, `docs/decisions.md`, `docs/dubs/common.md`, `docs/dubs/dubweb.md` (principles 1, 2, 4, 5, 7, 10 and 12) | Dubsar, this branch, cut from main | `23b9078b1b265980ca7b5d31f44fea254e37846f` |
| The lead's order | Dubsar, branch `claude/lead-open-offer-invoices`, `reports/lead/investigations/open-offer-invoices.md` | `26cfcee7ada8ae1b425c78f7e8ed1be7103b2e88` |
| DubWeb's seams and prompts | branch `claude/dubweb-open-offer-invoices` | `5cb4f6ec7feb1344454f5dcf58d07726907fb4d3` |
| DubPay's I2b: `report.md`, `shapes.md`, `measure.md`, `ingredients.md` | branch `claude/dubpay-oo-i2b-shapes-0vdhj0`, PR 14 | `f63b925a76231d1823cfaee680178dc999d93b8a` |
| DubPay's I2: `candidates.md`, `costs.md`, `new-fields.md` | branch `claude/dubpay-oo-i2-candidates-7rp00a`, PR 12 | `bce92cbbfbcb91d547ee456ceb21bfbfc802afe4` |
| DubPay's I1 `report.md` | branch `claude/dubpay-oo-i1-patterns`, PR 13 | `57e48f3c5f3240dc8fc92afabd970b3878ea5b46` |
| DubLaw's A: `section.md`, `sketches.md` | branch `claude/dublaw-oi-a-candidates`, PR 11 | `8f9deca7ecf54710c23e617612d643ef43551dd2` |
| DubLaw's `A-after-his-answer.md`, `I2-recheck.md` | branch `claude/dublaw-open-offer-invoices`, PR 9 | `a640ea0d76743b4448580d579f3dd7562d14a3ca` |
| Session A: `results.md`, `counts.json` | branch `claude/dubweb-oi-A-count`, PR 15 | `954d941d043d7ae779209fcdfd1578472c34c049` (no `results-2.md` there when read) |
| Session C: `read.md`, `check.mjs` | branch `claude/dubweb-oi-C-read`, PR 28 | `e97e9adaee55b054d2685aa28eaefcb4fff14616` |
| Agreements draft 26 | MOR PR 292, `docs/agreements-from-scratch/draft-26.md` | `6b058a9a`. **CHECK:** SHA-256 `58ad8a2f5e46b6b8013d7961d65bb37a95959417bcc8059604f97df112d8eff3`, as `PINS.md` says |
| Money draft 15, with its `report.md` | MOR PR 509, `docs/money-redraft/MIR-money-draft-15.md` | `d0f77ae1`. **CHECK:** SHA-256 `1994a93f66961900f325705f6364aa5c5e2b25b1207d7a6e85b6948e811c4452`, as `PINS.md` says |
| The header, draft 1 | MOR PR 433, `docs/header/header-section-draft-1.md` | `96bd525e4a4dfd0b10eb2fda573f043d3653cdb4` |
| Everything else of MOR, pinned | MOR main | `13f924bb82affad64940df7fa890ccfa3657ed83` |
| `docs/lead/principles.md`, `docs/lead/what-stands-now.md` | MOR main, latest when read | `b2f917e2747a127ed756dacd99bf8f52822f878e` |

The round's copy was not read: this session ran in the cloud. Every figure of the round below is A's, C's or I1's, COUNTED there.

---

## 3. What the client shows in every shape: the common ground

**The big warning first** (principle 12; his words). On anything Agreements, one notice before anything else: "This version of agreements is not to be used bare. Big warning needs to be placed on it." It shrinks after reading and comes back before each signing and each payment under Terms. So the number of times a taker sees it is a measure of a shape (§8). An act with no header is shown as such, beside it.

**The Terms, by hash.** The client fetches T by its act id, the words by the act id in `body` (5.2.2), and every cMIP and Module T names by fingerprint (5.2.1). It shows T's header lines: C2 `signer`, C3 `kind`, C4 `text`, C5 `chain` (each `relies_on` entry written "relied on"), A1 `parties`, A3 `ending`, A6 `amount` where T carries one, A7 `keepers` where named, and one D group (D1 `cmip`, D3 `tasks`, D4 `fee`) per cMIP (the header, draft 1). It compares each with the block of T in the text's header and shows each line as matching or not (the header, client conformance). The words' reading is the K1 cMIP's, shown as that cMIP's.

**The price and the payee.** The price is in T's `amount` (5.9.2) under creates and the fifth; under points to, T carries none and the price is S's `amount` (I2b `shapes.md` §3). Draft 26 gives `amount` its words and no key yet ("Its key: the encoding's (encoding 3)"); draft 15 leaves its own keys to the encoding too. The payee is whatever T names by fingerprint for it, or, where an act is made for the agreement, the agreement's root as `payee` and the pointer made for it (draft 15, rule 4: "An agreement holds a payee pointer only through acts made for it"). Where a later act (an invoice, a rail request) also carries an amount or a payee, the client compares it with T's: "the Terms' `amount` is compared with what is paid" (the header, client conformance). Money draft 15 has no rule that matches a payment to Terms ("Money reads nothing above it"), so that match is the client's and a cMIP's only (C, 7.2, agreed).

**The signer, and whether it was checked** (principle 5). For every act shown, its signer by `mid`, and one of three words: checked (against the identity's record, naming how many keepers it was fetched from), unchecked, or refused (the verifier's word, with the rule). "Same name as …" where a name repeats. **What no shape gives:** the check as of the moment the act was made. Where a signer had rotated, the homes' word on the rotation is undated (manual: 77 of 197 valid dated against 125 at the close; CHECK, A §4). That is Identity's record and anchoring; it is the same under every shape and named once here.

**A Money act made for the agreement.** Where an invoice, receipt or invoice end carries `for` and `under`, the client shows it as draft 15 says a Money-only client does, "as shown, naming what it is for and under, never valid in that name" (Dependencies; rule 4), and beside it the verifier's answer from Agreements where there is one (§5.1).

**Absence.** "No invoice for you", "no invoice end yet", "no other assent relies on this invoice": each is "as far as I can see", naming how many keepers (principle 7; 5.5.3).

**The open book.** Draft 15: "invoices, receipts and invoice ends are private by default, visible to whom their signer gives them"; who may see a receiver's receipts "is its choice, from counterparties only, the default, to public; public views SHOULD aggregate" (rule 17's commentary, TRACED). So the client's open book is what the signers gave it, labelled so, totals where public, never the giver (principle 10).

**Payouts** (C, 7.1). Draft 26 5.9.2: "Anything more (a split, a price per unit, payouts) is in the words and the cMIPs." A taker's client shows payouts only as the words and their cMIPs name them, the K1 cMIP's reading shown as that cMIP's; shows their acts only where their signers publish them; never counts them among takers' payments; and labels a payment "paid by the agreement's side, not by a taker" only where its acts say so (made for the agreement, draft 15 rule 4, or paid by the receiver T names). The round has at least 15 + 4 such payments (C, finding 3, COUNTED there). **The payout direction is DubPay's to test.**

**Three words, never silence** (principle 2): every item is checked (naming what), unchecked (why) or refused (why). Nothing below is shown as a verdict (principle 1).

**What no shape lets the client do, and why:**
- Compare a Money act's lines with the text's header: the header's routes table gives Money's acts no route yet. An invoice, a receipt, an invoice end are shown with their own fields, "not in the header".
- Find the acts made *for* the taker: "which acts name act X?" is a relay's service, not a field (5.8.1); without it the client reads every act it is given for the agreement. Named again in §10.
- Say that a payment will be accepted: whether the filling is made is K5's and K1's; the client shows their answers as theirs.
- Prove afterwards what it showed: "what a client showed a person leaves no act" (5.12.9).

---

## 4. Points to: T names a standing invoice S that many takers pay

DubPay's sketch (I2b `shapes.md`, §4): S, an invoice signed once by the seller in their own name (`payee` the seller, `amount`), naming no T (D2: T names S, so S came first); T carries no `amount` and names S in `relies_on`; each taker signs an assent to T; pays; a receipt `answers` S. What closes each taker's payment was P1 (an end per payment closing S: breaks at the second taker), P2 (an end per taker naming the taker's assent, I-A, or `instance` NEW, I-B), or P3 (no end). On a request rail with BOLT 12, S's payee names an offer and the node makes each taker's rail request.

**Under draft 15 (C, 6.3, agreed):** a receipt names one invoice in `answers` (rule 13); an invoice end "closes one invoice, whole" (rule 14); and "An act of Money that has a field these tables do not give ... is not a Money act". So P2, in both forms, cannot be written. Points to is left with P1 (S settles once, at the first end) and P3 (S never settles). (INFERRED, for DubPay: draft 15's `serves` would also let a standing invoice serve T, made after T, the reverse of D2; it is still one invoice, closed whole.)

### 4.1 What the client shows before paying

**Shown, from bytes:**
- T, its words, its header lines, the big warning, as §3.
- **S, as "relied on".** S's signer (the seller, so one identity checked once), S's `amount` and `payee`, shown as S's fields, "not in the header". The client shows that T names S by fingerprint (5.13.2): "the price is in an act these Terms rely on, not in the Terms you agree to". Whether the assent *agrees* to S or only relies on it is DubLaw's open question (its lean: relied on, 5.13.2). **DubLaw's answer decides this line.**
- **The price once, the payee once**: S's, nothing to compare.
- **S's state.** Whether S is already ended, "as far as I can see". Under P1, after the first taker, every later taker's client shows "the invoice these Terms point to is ended (invoice end …)". That is why P1 breaks (DubPay's reading, TRACED there).
- **What S's crowd the client holds**: what S's signers and payers gave it, as §3's open book.

**Not shown, with why:**
- **Which of S's payments is yours, as Money's answer: none, ever,** under draft 15. Money's one answer is of S, whole (rule 15).
- **On a request rail, that the node's request is S's,** unless the rail binds it: draft 15's open parameters name "a payment commitment, one hash over the payee, the amount, the invoice answered and the entry paid, carried on the rail (for Lightning, as the invoice's description hash, signed by the payee's node)". That commits to S, not to the taker (§10).
- **Whether S is only this offer's.** S cannot name T (D2), so S is for whichever Terms rely on it: "these Terms rely on S; so may others, as far as I can see". The round's "invoice tied to more than one Terms" (manual 10, other 17; A §5, COUNTED there) moves from the memo to `relies_on` (INFERRED).

### 4.2 What the taker exposes, and what they can see, after

DubLaw's answer, quoted: for points to, "the question is only how the Terms name it (in the words, `relies_on`, or a socket's parameters) and whether a taker's assent then agrees to it or only relies on it (5.13.2)" (`A-after-his-answer.md`). The taker's act is the assent, the instance (5.10.2).

- **Before paying:** the assent, lodged at the keeper for the filling to count (5.8.2), names T and its signer. "Identity X took offer T" is visible to whoever holds the assent, before any money moves. The same in every shape; said once here.
- **After paying: the taker's own receipt is all they can show per taker.** Its proof is checked by the rail Module's rule, valid or not (rule 9); it `answers` S; and "where a payer holds a valid proof and the payee has brought in no receipt, the payer's receipt alone shows the money arrived" (rule 11). The client shows "your payment arrived: valid, answering S", never "settled", which is S's whole (rule 15). Whether the spot is filled on the strength of that receipt is K5's: the client shows K5's answer as K5's.
- **Who brings the receipt** (C, 6.5, agreed). It is "signed by whoever brings it in" (rule 11). A taker who brings it is named on its outside. A taker who stays off it needs the receiver to bring it, and gives up two things: their say on what the payment answers where the rail does not bind it ("the payer's receipt decides", rule 11; a request rail's proof binds payee and purpose, so on a request rail this one does not arise), and their refund route ("A refund route in a receipt the payee brings in is shown, and counts for nothing", rule 16). A receipt the receiver brings names S, not the taker: "a payee adds none" (rule 12).
- **The open book** (C, 6.7, agreed). Receipts are private by default; the receiver chooses who sees them, and public views SHOULD aggregate (§3). So S's crowd names takers only where the receipts' signers publish them unaggregated. B's first reading ("the open book of S is a list of every taker's assent") was of P2, which draft 15 removes, and of everything published.
- **The rail's proof cost:** DubPay's common table (I2 `costs.md`), not redone. On a push rail with one standing destination, two equal payments are told apart only by what the taker adds (DubPay, candidate 3), and what they add names them.
- **Unnamed:** a taker can pay S from the rail with no assent; DubLaw's candidate 3 carries "`settlement` the receipt, where the taker paid first (Money's, to check)" (`A/sketches.md`:81). Until they assent, they hold no filling (his decision 5: "skip MOR, straight to wathever payment rail").

### 4.3 Against A's failures (the table in §7)

Seen coming: a payee other than S's (once, by fingerprint); an invoice tied by words only (T names S by fingerprint); an invoice that reached no home (no per-taker invoice). Not seen coming: a rotated signer; one of N (every payment of S is "one of N" for Money, under draft 15); a double payment, as Money's answer; the tie of the node's request to the taker on a request rail; S relied on by other Terms.

### 4.4 Beside the sketch, what the client needs that it lacks

Nothing NEW before paying. After paying, a per-taker close: under draft 15 there is none to have, by its rule 14. On a request rail, a payment commitment that names the taker (§10).

### 4.5 Elegance, from the taker's side (the table in §8)

Before paying, the fewest acts of any shape but the fifth: T and S, one signer. After paying, the taker can show only their own receipt; "settled" belongs to S alone, and only S's signer can end it (rule 14; DubPay, D2).

---

## 5. Creates: one invoice per taker, made under the Terms' condition

DubPay's sketch (I2b `shapes.md`, §5), read in draft 15's fields: T carries `amount` and two powers (invoice, invoice end), their sorts naming Money's act types (DubLaw's ingredient K); each taker signs an assent; an invoice is made serving that assent (`serves`, draft 15), carrying `amount` (required, draft 15), on a request rail `rail_request` NEW; a receipt `answers` the invoice; an invoice end `closes` it, `settled by` the receipt. Who signs the invoice: way (i) a holder (seller, service or node); way (ii) the taker, under T's power; way (i + ii) either, as the rail asks; way (iii) the rail itself (BOLT 12), no MOR invoice; C-ahead, invoices made before any taker is known.

**Who may sign, under draft 15** (rule 7, TRACED): "An invoice is signed by its `payee`, the one asking to be paid; or, for an agreement, under its Terms (rule 4). An invoice signed by anyone else is invalid." So:
- **C-i seller, in their own name:** `payee` the seller, signed by the seller: valid in Money, nothing waiting on Agreements.
- **C-i service, C-i node, C-ii, C-(i+ii):** only as acts made for the agreement (`for` T's root, `under` T; `payee` the agreement's root). Money accepts the form and "reads no power"; whether the act counts in the agreement's name "is Agreements' to answer" (rule 4). At the pins, draft 26's powers judge Statements only (DubLaw, `A/sketches.md`:53), so no answer can be given.

### 5.1 What the client shows before paying

**Shown, from bytes, in ways (i), (ii) and (i + ii):**
- T, its words, its lines, the warning, as §3; among T's D groups, the invoice power's K3 cMIP and its tasks: the taker reads, before assenting, that someone will sign an invoice for the agreement, and under which cMIP. (Under C-i seller in their own name, no power is needed and none is shown.)
- **The invoice made for this taker.** Its signer, checked. Signed by the seller in their own name: "the seller asks you to pay this", nothing more to check. Made for the agreement: draft 15's words, "shown, naming what it is for and under, never valid in that name"; beside it the verifier's answer on the power. **At the pinned commits, the client can show the claim and no check** (DubLaw's finding; draft 15 rule 4; C, 6.1, agreed). With K (DubLaw's ingredient), the verifier answers valid or not valid naming the cMIP, or unchecked without it.
- **That it is yours:** `serves` names the taker's own assent; the client compares the act id with the assent it signed. Draft 15 makes this a client's duty: "a client shows, beside an invoice addressed to its user, whether it serves an act that user signed, and which" (rule 8). **DubWeb assumes** (C, 6.2): in way (i) the holder's invoice carries `to`, the taker's identity, so rule 8 applies; in way (ii) the taker signs it and `to` is not needed; in C-ahead there is none. Where `to` is absent, the client shows `serves` all the same.
- **The price twice, compared:** T's `amount` and the invoice's, which draft 15 makes required. So DubLaw's ingredient a (the invoice carries no price) cannot be written in draft 15's bytes, and every creates row says the price twice. **Draft 26 5.9.2 says the price "is held once: the payment matches the Terms"** (C, 5.2 and 7.2, agreed). **DubLaw has decided** (`after-dubweb-read.md`, `4782313`): "held once" holds, read as held once in the Terms; any other act carrying the price is a copy that counts only where it matches. So a′ is how 5.9.2 is met under draft 15's required `amount`, not a finding against it. DubLaw's finding is the rule's second half, "the payment matches the Terms (Money, §2)", which points at no Money rule; it proposes a wording for the Agreements form pass, for the MOR lead. From the taker's side, one price line, matching or not.
- **The payee:** the seller, or the agreement's root and its pointer (draft 15, rule 4); by fingerprint; once.
- **On a request rail:** `rail_request` NEW inside the invoice; the client shows the request's amount against T's and its signing key against the pointer's declaration, where the pointer declares the node key (Money's, to check). Draft 15's payment commitment, over "the invoice answered", reaches the taker through `serves` (§10).

**Shown in way (ii) only:** the taker's own invoice before they sign it: "you are about to sign an invoice, for the agreement, under T's power, serving your assent". The client computes K3 on the taker's own act before signing; without K, "shown, never valid in that name: it may not count". Then the receipt, then the end under T's second power: four signings for one purchase on a push rail, the warning back before each (§8).

**Shown in C-ahead:** T; the invoice the taker picks (which one is told outside MOR); its signer; that it serves no assent; and how many assents already rely on it, "as far as I can see" (principle 6). The taker's assent then names it in `relies_on`.

**Shown in way (iii), BOLT 12:** T and the assent; the rail's offer, reached through the pointer; the rail's invoice, which "MUST copy all fields from the offer" (DubPay, TRACED at source): checked by the rail's rule, outside MOR. The receipt answers no MOR invoice and "is shown, answering nothing" (rule 13).

**Not shown, with why:**
- **In way (i): that the invoice will come.** Between the assent and the invoice the taker has an act that counts and no bill: "asked; no invoice as far as I can see (n keepers)" (principle 6). The round has 28 manual payments where the issuer came back after the ask (A §6, COUNTED there); and 23 Statements under the agreements the programs answered got no invoice (I1, COUNTED there), which I1 reads as asks: "That they were requests is INFERRED" (I1 `report.md`:68; C, 4.6, agreed).
- **In way (i): whether the holder's line is forked, without the whole line** (C, 4.4 and 5.3, agreed; corrected). **Decided since by DubLaw** (`after-dubweb-read.md`, `4782313`): under 5.7.1 an Agreements line holds only Terms acts and Statements, and a Money act made for an agreement stands in none. So parallel invoices fork no line, and the taker's client fetches no line to say so. What follows is B2's reading of the case that does not arise, kept for the record. If an invoice made for the agreement stands in its signer's line (K-line, open: DubPay's question 1 to the MOR lead; DubPay's lean: in no line), two invoices at once fork that line. The knot runs from the invoice to the assent (`serves`), so **the fork stops the invoices, never the assent**: under 5.12.3 an act stops when it "rests on a tip ... (it names it, in `terms`, `under` or `relies_on` ...)", and the assent names no invoice. DubLaw said the same: "the taker's assent first, so a fork in the issuer's line stops no taker's assent, 5.12.3" (`A-after-his-answer.md`). What the taker would see: their invoice as one tip of a fork, which a client holding both "MUST NOT show ... as a resolved act" (5.12.9); their assent and filling standing. Whether the receipt and end built on a tip stop too depends on whether 5.12.3's "rests on" reaches Money's `answers` and `closes`, which it does not list: DubLaw's to read. Only in C-ahead, where the assent names the invoice in `relies_on`, would the assent stop. To say "no fork as shown", the client fetches the holder's every invoice in T; under "in no line", none of this. **The two texts DubLaw read in deciding K-line:** draft 26 5.7.1 lists among what `previous` may not name "a report; a payment; any record that is no Terms act and no Statement", and makes an act whose `previous` names a non-Agreements act invalid; and draft 15's invoice has no `previous` field, and "An act of Money that has a field these tables do not give ... is not a Money act".
- **In way (ii) on a request rail:** that the taker's invoice and the node's request are one payment (DubPay: "two 'pay this' for one payment"); tied by draft 15's payment commitment where the payment cMIP carries it (§10).
- **In C-ahead:** that no other taker relies on the same invoice: an answer of absence only; the round's batches paid "with no taker that can be told" (2; I1, COUNTED there).

### 5.2 What the taker exposes, and what they can see, after

DubLaw's answer, quoted: creates is "one invoice per taker, made for the agreement after and naming the taker's assent: the same ingredient, with the knot's direction the section gives (the taker's assent first, so a fork in the issuer's line stops no taker's assent, 5.12.3)" (`A-after-his-answer.md`). The invoice rests on the taker's assent, the taker's own act in their own name (5.6.1(a)).

- **Before paying, way (i):** the assent; then the holder's invoice serves it, and in DubWeb's assumption names the taker in `to`: the taker's identity now stands in a known party's act, private by default (draft 15), as well as in their own assent.
- **Before paying, way (ii):** two acts of the taker's, the invoice "carrying the amount next to their identity" (DubPay).
- **After paying: the only shape with a per-taker answer under draft 15.** The receipt `answers` the invoice, the invoice end `closes` it, `settled by` the receipt (rules 13 to 15): the client shows "settled" or "not settled" of the taker's own invoice, "as shown". In way (ii) the end is signed by the taker: a fourth act of theirs.
- **Who brings the receipt:** as §4.2: a taker who stays off it gives up their say on what it answers where the rail does not bind it, and their refund route (rules 11, 16).
- **The taker is linked even when the receiver brings the receipt** (C, 7.3, agreed, written in as a finding). The receiver's receipt `answers` the invoice (rule 13); the invoice `serves` the assent; the assent names the taker: two knots from the receiver's own act to the taker's identity. Draft 15 rule 12: "A link to the payer's MOR identity is the payer's to add, by an act of the payer's own; a payee adds none." One reading keeps the letter (the link is the assent, the payer's own act); the other does not (in way (i) the holder chose to make the invoice serve the assent, and the payee's receipt carries it on). Receipts are private by default, so the link reaches only whom they are given. **Under draft 15, no shape both closes a taker's payment and leaves their identity out of the chain**, but a fresh identity (§6.3, Identity's stand-in). DubWeb's proposal: send the tension between rules 12 and 13 to the MOR lead, through the Dubsar Suite lead, as a question of draft 15's wording.
- **C-ahead:** the invoice serves no assent; the receipt answers the invoice; only the taker's assent, by `relies_on`, links them. Where two do, the link is ambiguous, which is C-ahead's failure (DubLaw, candidate 1, "Open spot").
- **The rail's proof cost:** DubPay's common table, as §4.2; on a request rail with the node as holder, the taker's identity reaches the node through `serves` and `to` (INFERRED).
- **Unnamed:** an unnamed payer can pay a C-ahead invoice's string ("anyone holding the string can pay", I1), and holds no filling; in ways (i) and (ii) there is no invoice without an assent.

### 5.3 Against A's failures (§7)

Seen coming: a payee other than T's (the invoice's payee against T's, by fingerprint); a signer who signed no carrier (the invoice's signer is the seller, or a holder under a power the client checks with K); an invoice carried by two signers or in two acts (one Money act); an invoice tied to two Terms (`under`, or `serves` naming one assent of one T); one of N (one invoice serves one assent); a double payment (a second payment with no second invoice answers nothing). Turned into a visible gap, not removed: the invoice that reached no home (way (i)); the wait for it. Not seen coming: a rotated signer; in C-ahead, another taker on the same invoice.

### 5.4 Beside the sketch, what the client needs that it lacks

Nothing NEW: `serves`, `amount`, `payee` and `to` are now draft 15's; `rail_request` is DubPay's. The power check needs K (DubLaw's), a rule a verifier applies, not a field; without it, "shown, never valid in that name". The fetch by knot (§3). On a request rail in way (iii), the commitment (§10).

### 5.5 Elegance, from the taker's side (§8)

C-i seller: one signer, one more act to fetch than points to, and the seller online between every assent and payment and again to close. Ways that spare the seller: a second signer to check (way (i) service or node), or one more act to sign (way (ii)), each waiting on Agreements. After paying, the fewest reads of any shape, and the only per-taker "settled". (i + ii): the same acts and the same T on both rails, but not the same screen: on a push rail the taker signs the invoice and the end, on a request rail the node does (INFERRED).

---

## 6. The fifth: the destination derived from the assent

DubPay's sketch (I2 `candidates.md`, candidate 5; I2b's P-rail row for it): T, signed once, names the payee's standing key and a rail Module whose parameter `derive` NEW says "the destination of an instance is computed from the payee's standing key and the act id of the taker's assent"; the taker signs an assent; pays the destination computed from it. Nobody signs per taker before payment. DubLaw's recheck places the Module in Money's socket beside `amount` (5.9.2), and finds "the invoice, as 'pay this, here', rests on the taker's own act, the assent". It applies to **push rails** only (on-chain to a derived address; Cashu, "if the lock derivation holds (unchecked)"); on a request rail the payee must make the request, and the taker is in creates (i, node).

**Under draft 15 (C, 6.3, agreed):** with no invoice per taker, the receipt "is shown, answering nothing" (rule 13), and nothing in Money closes the taker's payment. Draft 15's own parts could carry the derivation: a vault entry whose `source` is an extended key, and a routing cMIP (task 16) choosing the entry. But task 16 reads "the amount, its unit, the rail, the invoice and what it serves", so it reaches the assent only through an invoice that serves it, which is creates (way (ii) on a push rail, or (i) by the seller). So under draft 15 the fifth is either **creates with a derived destination**, or **points to with nothing per taker** (INFERRED). Both are tested below as the fifth's screen before paying, which is unchanged.

### 6.1 What the client shows before paying

**Shown, from bytes:**
- T, its words, its lines, the warning, as §3; T's `amount` once; the standing key and the rail Module by fingerprint, each fetched, the key's signer checked; the Module's D group: the taker reads, before assenting, by which rule their destination will be made.
- **The destination, computed by the client itself**, after the taker signs the assent and before it is lodged or paid: "checked: recomputed by this client from T (signer X, checked) and your assent, under Module M (fetched by hash)". No act made for the taker is trusted, because none exists ("Whatever the verifier can do alone is always best", his principles, MOR main `b2f917e`). TRACED to the sketch and the principle; the display INFERRED.
- **That the destination is the payee's:** the standing key is the one T names (5.2.1), the rule is T's, the destination is what that rule gives; on BIP 32 the client checks the child key descends from the extended key (DubPay, TRACED at source). That the rule *holds* is the Module's, a stand-in: "unchecked" until it exists. On silent payments the tweak comes from the payer's inputs, so no per-assent destination: "the payee's standing address; not tied to your assent by bytes", which is points to (I2 `costs.md`). **DubPay's rail reading decides this line.**

**Not shown, with why:**
- **The destination before signing:** it needs the assent's act id. "Sign, then this client shows you where; nothing else can" (INFERRED).
- **A per-taker "pay this" signed by anyone:** there is no act. Whether a computed "pay this" is an invoice in his labels is Money's; draft 15 answers that a receipt with no invoice answers nothing.
- **When the payment is closed:** under draft 15, never per taker, unless the fifth is rebuilt as creates. The taker shows their own receipt, valid, as §4.2; and the payee must first *find* the payment, by deriving from every assent it holds (DubPay).

### 6.2 What the taker exposes, before and after

DubLaw's answer, quoted: "The assent must be made before the payment, since its act id makes the destination; so K5 fills on the assent, with the receipt as its proof of payment" (`I2-recheck.md`).

- **Before paying:** the assent names T and the taker; the destination follows from it by a rule anyone holding T and the assent can run. On BIP 32, once paid, the on-chain output is linked to the taker's MOR identity by arithmetic (DubPay: the rail's "highest of the five"). The client says so before the assent is signed: "signing this assent fixes a destination anyone holding it can compute" (principle 4 governs how it stops; principle 12 that the warning is back). INFERRED.
- **After paying:** the receipt answers nothing in Money. On a push rail the rail's proof may not bind the purpose, so the taker's own receipt is what says what the payment answers (rule 11), and only the taker's receipt can carry a refund route (rule 16). A taker who stays off the receipt gives up both. The K5 cMIP, not Money, ties receipt to assent, by recomputing the destination (INFERRED, DubLaw's).
- **Unnamed:** not as a taking. Without the assent there is no destination of the taker's; an unnamed payment is a gift to the standing key, never a filling (5.10.2). The fifth is where "pay unnamed" and "take" are furthest apart (INFERRED).

### 6.3 A fresh identity made for one purchase (resting on Identity's stand-in)

DubLaw's note, quoted: "the assent names its taker by an identity, and draft 26 does not forbid a fresh identity made for that one purchase (5.6.1(a) asks only that the taker sign in their own name); whether that is allowed, and what it costs, is Identity's, still a stand-in." Draft 15 now depends on "a fresh identity hosted by itself (Identity rule 4)". Under draft 15 it is the only way a taker's payment can be closed per taker without their usual identity in the chain (§5.2). Everything below rests on that stand-in and is INFERRED.

What it would hide: the link between this purchase and the taker's other identities; under the fifth, between the derived destination and anyone the taker is known as; under creates, the name the invoice serves and the receipt reaches. What it would not hide: that an identity took; the rail's cost (a fresh identity does not make a fresh coin); the home that holds its record; a second purchase with it; and, for the seller's client, that this signer has no history. What it costs: an identity record of its own, and its way out (principle 11). A client that offers it says all of this before making one, and stops once, where a key would be made (principle 4).

### 6.4 Against A's failures (§7)

Seen coming: a payee other than T's (none to pay but the computed one); a signer who signed no carrier (no carrier); an invoice that reached no home, signed and never lodged, carried twice, tied to two Terms (no per-taker invoice); one of N and a double payment, as the client's recomputation shows them, not as Money's answer (C, 6.3). Not seen coming: a rotated signer; whether the payee has found the payment; the round's 28 on-chain sends with no address (C, 4.3, agreed: they had no assent to derive from; the fifth makes an address derivable only for a payment that has an assent).

### 6.5 Beside the sketch, what the client needs that it lacks

Before paying, nothing NEW: `derive` is DubPay's. After paying, under draft 15, a per-taker close exists only if the fifth is rebuilt as creates. The fetch by knot (§3).

### 6.6 Elegance, from the taker's side (§8)

Before paying, the fewest of all on a push rail: T and what it names, one signer, one act of the taker's, nothing made for them, one computation. After paying: under draft 15, no per-taker "settled", unless it becomes creates, with what creates costs.

---

## 7. Against A's failures, by pattern: which each shape would have let the taker see coming

A's failures (results.md §5, COUNTED there, CHECK where A marks it), with C's corrections (C, findings 3, 4.1, 4.3, COUNTED there). For each shape: **seen** (the client shows it from bytes before paying), **gap** (the client shows that something is missing, as far as it can see), or **not**. INFERRED throughout. "Money's answer" means draft 15's settled or not settled.

| A's failure (pattern, figure) | Points to | Creates (i) | Creates (ii) | C-ahead | The fifth |
|---|---|---|---|---|---|
| Paid with nothing shown before (manual 31, other 112, "as far as I can see", 9 keepers; C 7.4: some may be one player's own identities, not counted) | gap: T and S must be fetched | gap, and a second: the invoice may not have come | gap | gap | gap: T must be fetched |
| Paid a payee other than the receiver the Terms name. 15 by field or memo: **every one the receiver paying out** (C, finding 3, COUNTED there): **no taker case**. 27 by words only: direction not counted | the payee shown once, S's, by fingerprint | the invoice's payee shown against T's | the same | the same | only the computed destination exists |
| Paid a payee who signed none of the acts that showed the invoice (3) | seen: S's signer is T's | seen: the seller in their own name; a holder, with K; at the pins, the claim only | seen: the taker signed it, claim only at the pins | seen: the seller signed it | seen: no carrier exists |
| Signer shown but not valid dated (CHECK: manual 29, batch 4, answerer 1, other 1) | not | not; one more signer where a holder signs | not | not | not |
| Matched no single invoice (316: 273 "one of N", 15 nothing, 28 on-chain) | not, as Money's answer, under draft 15 | seen: one invoice serves one assent | seen | not: the invoice names no taker | seen by the client's recomputation; not as Money's answer |
| One payer, same payee, same amount, twice (4): **both pairs paid by the receiver and an author** (C, 2.9, COUNTED there) | not, as Money's answer | seen: a second payment with no second invoice answers nothing | seen | not | seen by recomputation only |
| A pay order that paid nothing (15) | not: the rail's | gap on a request rail: the rail request is shown before the order | gap | gap | not: the rail's |
| An on-chain send tied to no address (28) | not | not | not | not | **not**: no assent, so nothing to derive from (C, 4.3) |
| Invoice in no public act, reached no home (manual 37, batch 10, other 156) | removed: no per-taker invoice | gap: "no invoice as far as I can see" | removed: the taker makes it | gap | removed |
| Invoice carried by more than one signer or act (manual 4 and 2, other 13 and 2) | removed | removed | removed | removed | removed |
| Invoice tied to more than one Terms (manual 10, other 17) | not: other Terms may rely on S | seen: `under`, or `serves` one assent | seen | not, unless it carries `under` | seen: the assent names one T |
| Price not in any field (0 of 438, COUNT); Terms by short id | mended in draft 26's words under every shape: `amount` (5.9.2; key waiting on encoding 3), `body` by act id (5.2.2), `relies_on` by fingerprint (5.2.1). Under points to the price is S's | same, the price in T and the invoice | same | same | same, the price in T |

In one line: the failures about *bytes missing* are mended in draft 26's words under every shape; the failures about *an act that did not come* are removed by the shapes with no per-taker act and made visible by creates; under draft 15 only creates answers *whose* payment it was in Money's terms; the *signer's moment* is mended by none. The "wrong payee" row has no taker case in the round.

---

## 8. Elegance, from the taker's side

Counted in the sketches, by hand; no act of the round is counted. "Fetched once": made once for the offer. "Per taker": made for, or by, this taker before they pay. "Warning": times the big warning comes back, once before each signing under Terms and once before the payment, with the receipt counted where the taker brings it. INFERRED throughout. Rail words are draft 15's.

| Shape, way | Fetched once | Per taker before paying: signed / fetched | Signers checked before paying | After paying, per taker, under draft 15 | Shown twice | Online for the taker | Same on request and push rails? | Warning |
|---|---|---|---|---|---|---|---|---|
| Points to, P1 | T, the words, K1, K5, S, S's pointer, the rail Module: 7 | 1 (assent) / 0 | 1 (seller) | own receipt, valid; S settled once, for the first | nothing | before: keepers; after: nobody per taker | no (DubPay) | 2, or 3 with the receipt |
| Points to, P2-A, P2-B | 7 | 1 / 0 | 1 | **no place in draft 15** (rule 14; C, 6.3) | — | — | — | — |
| Points to, P3 | 7 | 1 / 0 | 1 | own receipt, valid; never settled | nothing | nobody | no | 2 or 3 |
| P-rail, BOLT 12 (request rail) | 7 | 1 / 0, the rail's offer and invoice outside MOR | 1 | as P1 or P3 | the price in the rail's offer and invoice | the node before | request rail only | 2 or 3 |
| Creates (i), seller in own name | T, the words, K1, K5, the pointer, the rail Module: 6 | 1 / 1 (the invoice) | 1 (seller) | own invoice settled or not | the price (T, the invoice), compared | the seller, between assent and payment (the round: 943 s median over 28 matched manual payments, A; 1,074 s over 63 manual invoices, I1: different sets, C 4.8), and to close | same acts | 2 or 3 |
| Creates (i), service, for the agreement | 8 (K3, two powers) | 1 / 1 | 2 (seller; holder, with K; claim only at the pins) | settled or not; counts in the agreement's name only with K | the price, compared | the service, before and to close | same acts | 2 or 3 |
| Creates (i), node, for the agreement | 8 | 1 / 1, the rail request inside | 2, as above | settled or not, as above | the price; the rail request's amount again | the node, which the request rail asks anyway | request rail only | 2 or 3 |
| Creates (ii) | 8 | 2 (assent, invoice) / 0 | 1; K3 on the taker's own acts, claim only at the pins | settled or not; end signed by the taker | the taker signs two acts saying one thing; the price twice | push rail: nobody; request rail: the node, and two "pay this" | no | 4, or 5 with the receipt |
| Creates (i + ii) | 8 | push rail: as (ii); request rail: as (i), node | push 1; request 2 | settled or not | as the rail's way | push: nobody; request: the node | same acts and T; not the same screen | push 4 or 5; request 2 or 3 |
| Creates (iii), BOLT 12 | 7 | 1 / 0, the rail's offer and invoice outside | 1 | own receipt, answering nothing | the price in T and the rail's invoice | the node | request rail only | 2 or 3 |
| C-ahead | 7, and the batch | 1 (assent relying on one invoice) / 1, and the other assents relying on it, n | 1 | the invoice settled or not, but not *whose* | the price in T and in every invoice | before: nobody; after: the seller to end | same | 2 or 3 |
| The fifth | T, the words, K1, K5, the standing key, the rail Module: 6 | 1 / 0, and one computation | 1 | own receipt, answering nothing; per-taker "settled" only if rebuilt as creates | nothing | before: keepers; after: the payee to find it | push rail only | 2 or 3 |

**What is shown twice, from the taker's side, is not only the price.** Under creates (ii) the taker signs their assent and then an invoice that says what the assent and T already say; under creates (i) the taker is shown their own assent twice, as theirs and as what the invoice serves. Under points to and the fifth, once.

**Who must be online:** before paying, nobody but the keepers under points to, the fifth, creates (ii) on a push rail and C-ahead; the seller or holder under creates (i); the node on every request rail. After paying, for a per-taker "settled": only creates gives one, from the seller or holder, or from the taker alone in way (ii).

**Same on request and push rails?** For the taker's screen, no shape is. Creates (i + ii) keeps the acts and T the same and changes who signs; DubPay's "yes in acts and in T" (I2b `measure.md`) holds as it says; from the taker's side the screen differs by rail. **DubWeb's finding, not a judgment of DubPay's row** (C, 5.1, agreed).

---

## 9. The ingredient, from the taker's side

**The finding, restated against Money draft 15** (C, 6.9, agreed). DubWeb's, INFERRED, on these grounds:

1. **What the taker's screen needs before paying is in draft 26's words**: the price (`amount`, 5.9.2, its key waiting on encoding 3), the payee and the rail by fingerprint (5.2.1), the words by hash (5.2.2), the assent as the instance (5.10.2).
2. **After paying, under draft 15, only an invoice that serves the taker's assent gives a per-taker answer.** A receipt answers one invoice; an end closes one invoice whole (rules 13, 14); I-A and I-B cannot be written. So points to and the fifth tell the taker only that their money arrived; creates tells them their invoice is settled.
3. **Creates signed by the seller in their own name needs nothing beyond the pins.** `payee` the seller (rule 7), `serves` and `to` (draft 15's table), rules 8, 13, 14 and 15. **Here "none" is a valid finding, and the texts give it.** Its cost is the seller online between every assent and its payment, and again to close: the round's manual pattern, 943 s median from ask to invoice over 28 seen (A, COUNTED there).
4. **Every row that spares the seller needs Agreements to judge a Money act made under a power:** a service or the node signing on a request rail, the taker signing on a push rail (ways (i) service or node, (ii), (i + ii)), and the fifth rebuilt as creates. Draft 15 hands that judgment to Agreements (rule 4); draft 26's powers judge Statements only (DubLaw, `A/sketches.md`:53). Until then the taker's client shows "shown, never valid in that name".
5. **a and a′:** draft 15 makes the invoice's `amount` required, so a cannot be written; a′ is the way left, and the taker sees one price line, matching or not. a′ does not stand against 5.9.2's "held once": DubLaw decided it is held once in the Terms (§5.1).
6. **On a request rail, the byte that tells the taker "this request is yours"** is draft 15's payment commitment over "the invoice answered", which reaches the taker under creates and not under points to (§10).

**So DubWeb's lean, restated, labelled DubWeb's:** from the taker's side, under drafts 26 and 15, the core needs nothing new *if the seller signs every taker's invoice and is online for it*. The screens that are lightest for the taker without that seller online (the node on a request rail; the taker, or nobody, on a push rail) all wait on Agreements accepting a Money act under a power. That is the place, seen from the taker, where the core may be missing something to make the open offer elegant. DubWeb no longer stands against I2b's lean ("One ingredient, K, with its K-line rule, makes the open offer most elegant") on that point; whether K is that ingredient, and K-line, are DubLaw's and DubPay's. DubWeb still holds that C-(i+ii) is not the same screen on both rails (§8).

What this finding does not say: whether a computed "pay this" is an invoice in his labels (Money's); whether the assent agrees to or relies on what T names in `relies_on` (DubLaw's question to the MOR lead); K-line and "held once" (both decided since by DubLaw, §5.1); the tension between draft 15's rules 12 and 13 (§5.2; the MOR lead's, if sent).

---

## 10. Beside the sketches: what a taker's client would need that they lack

Only what the client needs and no sketch or draft 15 gives; each a sketch, never a cMIP.

| # | What | Marked | Where it sits | Why the client needs it | Whose |
|---|---|---|---|---|---|
| 1 | `commits`: on a request rail under points to and BOLT 12's way (iii), a payment commitment that names the taker's assent, not only "the invoice answered" | **NEW**, a payment cMIP's parameter, never the core's | the payment cMIP (task 6), where draft 15's open parameters place "a payment commitment, one hash over the payee, the amount, the invoice answered and the entry paid" | Under creates, draft 15's commitment reaches the taker through `serves` and nothing more is needed (C, 6.8). Under points to it commits to S, so nothing ties the node's request to this taker; a stated rule lets the client show "this request is yours: checked" | DubWeb's, for DubPay to test on the rails |
| 2 | A fetch by knot: "which acts name act X?" | no field; a relay's service (transport, Development's) | the keeper | Every "is this mine?", "is it closed?", "does another assent rely on this invoice?" is this question; with draft 15's acts private by default, also "which of these was I given?" | DubWeb's, for the leads |

Two NEW fields considered in the first draft and not added stay so: a "made for" on the invoice (draft 15's `serves` is it) and a taker's "instance" on the receipt (draft 15 forbids it: rule 14 and its tables).

---

## 11. Where another Dub's answer decides DubWeb's

- **Whether a Money act made for the agreement counts in its name** (§5.1, §9): draft 26's powers judge Statements only; draft 15 hands the question to Agreements (rule 4). With K, checkable; at the pins, "shown, never valid in that name". **DubLaw.**
- **"Held once"** (§5.1, §9.5): decided by DubLaw, held once in the Terms; a′ meets it. **DubLaw, decided.**
- **K-line** (§5.1): what the taker must fetch under creates (i); with draft 26 5.7.1's list and draft 15's invoice table (no `previous`) for DubLaw to read. The fork stops invoices, never assents; decided by DubLaw: a Money act made for an agreement stands in no line. **DubLaw, decided.**
- **What the taker's assent exposes** (§4.2, §5.2, §6.2): DubLaw's answer, per candidate. **DubLaw.**
- **Whether S, the Module or the pointer is agreed to or relied on** (§4.1, §6.1): DubLaw's question 1 of its second batch. **DubLaw, and the MOR lead's answer.**
- **What the rail's proof costs, whether the fifth's destination can be derived on each rail, and the payout direction** (§3, §4.2, §6.1): **DubPay.**
- **The rail words**: settled with DubPay on draft 15's. **DubWeb and DubPay, settled.**
- **The tension between draft 15's rules 12 and 13** (§5.2): a finding for the MOR lead, through the Dubsar Suite lead, if DubWeb sends it. **The MOR lead's.**
- **A fresh identity** (§6.3): Identity's stand-in. **Identity's.**

---

## 12. What was not done, and what is not checked

- No act was signed, lodged or paid; no client was run; no rail was read at source. Every row of §8 is counted in the sketch, by hand (CHECK: none; COUNTED: none).
- The round's copy was not read: A's, C's and I1's counts are cited, and used is not checked. A2's `results-2.md` was not on A's branch when read and is not used.
- DubWeb's apps were not read; "the client" is what principles 1 to 12, the header's draft 1 and draft 15's client conformance lines ask of any client.
- Money draft 15 is under review, not LATEST: where it moves, §4, §5.2, §6, §8 and §9 move with it.
- Read by a stranger (C) in its first form; this form answers that read (`answers-to-C.md`) and has not itself been read by a stranger.
