# Open-offer invoices, DubWeb B: what a taker's client can show, under each shape

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) And: "If agreements it’s always a cMIP". Built on Agreements draft 26, a draft, not a frozen core. Every shape read here is DubPay's or DubLaw's **sketch, never a cMIP**, and what DubWeb writes beside them is a sketch too: no bytes, no vectors, nothing anyone may build on. Nothing here is built on Money's form, which is being redrafted: Money's acts appear only as **invoice (M)**, **receipt (M)**, **invoice end (M)**, where (M) = "Money's, to check with the redraft".

*DubWeb, of the Dubsar Suite, session B, 30 November 2026. Author: Nobody, allegedly. A record of work and a proposal, DubWeb's; it decides nothing. Written for DubPay's report, to be quoted whole beside DubLaw's section, once a stranger session (C) has read it: until then a draft. It rewrites neither DubPay's text nor DubLaw's; where it quotes a reading, it names the Dub and does not judge it.*

The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

His words above everything in this investigation: "Keep in mind. We’re doing this exploration to see if the core is missing something to make it elegant"

His answer to DubLaw (30 November 2026, via the lead), whole: "From a money layer point of view, no it is not the invoice. It is a condition that points to or creates one I believe"

**Marks.** TRACED: to a rule, a field, a header line, a line of his, or a Dub's text, cited. COUNTED: a figure of session A or of DubPay's I1, cited by name and never recounted here; used is not checked. CHECK: as A uses it (the core library's verifier judged, or two byte strings were compared). INFERRED: DubWeb's reading. Every number about a shape below is **counted in the sketch, by hand**, as DubPay's `measure.md` does: it counts nothing in the round.

**The naming rule** (settled among the three, `seams.md`): Agreements' side in draft 26's §4 field names; Money's side in the three labels above; any other field **NEW**. DubPay's NEW names are used unchanged (`invoice`, `receipt`, `proof`, `module`, `amount`, `payee`, `rail_request`, `instance`, `derive`, `for`, `under`, `serves`; I2 `new-fields.md`, I2b `shapes.md`). DubWeb adds one, in §10. A name in angle brackets is a stand-in for a cMIP or a Module no one has written.

**Who is who.** As DubPay has it: the *seller* signs the offer's Terms, *T*; a *taker* fills its spot; a *holder* signs under a power of T (the seller, a *service*, or the payee's *node*); *S* is a standing invoice (M). **The client** here is the taker's: what it shows before the taker signs or pays, and after. Where a client pays, when it stops is DubPay's (Damgar); how it stops is principle 4's; here only what it shows.

**The shapes tested**, by DubPay's names (I2b `measure.md`, 16 rows), so that C can map every claim to a row:

| This section | DubPay's rows | In a line |
|---|---|---|
| **Points to** (§4) | P1, P2-A, P2-B, P3, P-rail push | T names a standing invoice S, signed once by the seller; many takers pay S |
| **Creates** (§5) | C-i seller, C-i service, C-i node, C-ii, C-(i+ii), C-iii, C-ahead, C + a, C + a′ | one invoice (M) per taker, signed for the agreement under a power of T, or ahead |
| **The fifth** (§6) | P-rail pull (I2's candidate 5) | the Terms name a rail Module whose rule computes each taker's destination from the payee's standing key and the assent's act id |

---

## 1. In plain words

1. **What the taker sees is nearly the same in every shape, and most of it is already in the core.** In each, the taker's client fetches the Terms by their act id, the words by the hash the Terms carry, the price from the Terms' own `amount` field, and the payee from what the Terms name by fingerprint. The round had none of that: no price field, the payee tied by words or a memo, the Terms named by a short id (A, COUNTED there). Draft 26 as pinned already mends the round's two largest failures under every candidate; no candidate is needed for that.
2. **Where the shapes differ for the taker is in three things:** how many acts and signers the taker must fetch and check before paying; whether the taker can see, from bytes, that a "pay this" is *theirs*; and who must be there, after the taker has paid, for the taker to see their payment closed.
3. **Points to** is light before paying (one act of the taker's, one signer to check) and dark after: one bill paid by many, so "is mine closed?" is answered only by an invoice end the seller signs after each payment, and the open book of that one bill lists every taker who ever paid it, by their assents. The taker's client must read that whole book to say even "not closed as far as I can see".
4. **Creates** gives the taker a bill of their own that names their own assent, so "is this mine?" and "is it closed?" are answered by acts that name the taker's own act and nothing else. The cost: an act made by someone else between the taker's assent and their payment, which the taker waits for (the round's manual pattern: a median of 943 seconds from ask to invoice, A, COUNTED there), and a second signer to check; or, where the taker signs the bill themselves (DubPay's way (ii)), the taker signs two acts that say one thing, and the big warning comes back for each.
5. **The fifth** is the lightest screen of all on a pull rail: one act of the taker's, one signer to check, nobody else online, and a destination the client works out itself from the Terms and the taker's own assent, which anyone can recompute. Its costs are the rail's (DubPay's) and the taker's privacy: the assent is public before any money moves, and the destination follows from it.
6. **The person who paid is never shown** (principle 10) holds in the *display* under every shape: a client shows the open book by amounts and act ids, never the giver. It cannot hold in the *bytes* wherever the acts of a payment name the taker's assent, which is every shape but one (points to with no invoice end, which then never closes anything). A taker who brings the receipt themselves signs it, and is then named by it; a taker who wants not to be named needs the receiver to bring it, and so needs the receiver online after the payment.
7. **A taker can always pay unnamed, in every shape, by his own word: skip MOR and pay the rail.** What they cannot do unnamed is *take*: under draft 26 the filling rests on an assent (5.10.2), and an assent names its signer. Under the fifth that is sharper: without the assent there is no destination to pay.
8. **A fresh identity made for one purchase** hides the link between that purchase and the taker's other names; it does not hide that an identity took, what the rail shows of the coins, or the home where that identity lives. Whether it is allowed, and what it costs, is Identity's, a stand-in; everything said of it here rests on that stand-in.
9. **Against the round's failures,** the fifth and points to remove the invoice that never reached a home (the biggest of A's invoice failures) by having no per-taker invoice at all; creates turns it into a visible gap. Every shape lets the taker see a wrong payee coming, because the payee is now in bytes the taker fetched. None lets the taker check the signer *as of the moment of paying* once that signer has rotated: that is a missing dated identity record, Identity's and anchoring's, not Agreements'.
10. **On the ingredient, from the taker's side: none.** DubLaw's power sort (K) decides which layer the per-taker "pay this" belongs to; it does not change what the taker sees, and on a pull rail it adds a signing. What the taker's screen needs beyond the pinned core is one thing, and it is already in the MOR lead's plan for Money: a Money act that names the act it serves (the taker's assent). DubWeb does not agree with I2b's lean from the taker's side, and says so in §9.

---

## 2. What was read, at which commits

| What | Where | Commit |
|---|---|---|
| `CLAUDE.md`, `PINS.md`, `docs/decisions.md`, `docs/dubs/common.md`, `docs/dubs/dubweb.md` (principles 1, 4, 5, 7, 10 and 12) | Dubsar main, which this branch is cut from | `23b9078b1b265980ca7b5d31f44fea254e37846f` |
| The lead's order | Dubsar, branch `claude/lead-open-offer-invoices`, `reports/lead/investigations/open-offer-invoices.md` | `26cfcee7ada8ae1b425c78f7e8ed1be7103b2e88` |
| DubWeb's seams, with "DubLaw's answer" and "DubPay's last word", and DubWeb's prompts | branch `claude/dubweb-open-offer-invoices` | `5cb4f6ec7feb1344454f5dcf58d07726907fb4d3` (seams last changed at `d7ea363e…`) |
| DubPay's I2b: `report.md`, `shapes.md`, `measure.md`, `ingredients.md` | branch `claude/dubpay-oo-i2b-shapes-0vdhj0`, PR 14 | `f63b925a76231d1823cfaee680178dc999d93b8a` |
| DubPay's I2: `candidates.md`, `costs.md`, `new-fields.md` | branch `claude/dubpay-oo-i2-candidates-7rp00a`, PR 12 | `bce92cbbfbcb91d547ee456ceb21bfbfc802afe4` |
| DubPay's I1 `report.md`, for the figures A and I2b cite | branch `claude/dubpay-oo-i1-patterns`, PR 13 | `57e48f3c5f3240dc8fc92afabd970b3878ea5b46` |
| DubLaw's A: `section.md`, `sketches.md` | branch `claude/dublaw-oi-a-candidates`, PR 11 | `8f9deca7ecf54710c23e617612d643ef43551dd2` |
| DubLaw's `A-after-his-answer.md`, `I2-recheck.md` | branch `claude/dublaw-open-offer-invoices`, PR 9 | read at `a640ea0d76743b4448580d579f3dd7562d14a3ca`; the branch tip `7118a2a9…` adds only `prompt-B.md` (CHECK: `git diff a640ea0 7118a2a --stat`) |
| Session A: `results.md`, `counts.json` | branch `claude/dubweb-oi-A-count`, PR 15 | `954d941d043d7ae779209fcdfd1578472c34c049` |
| Agreements draft 26 (§3, §4, §5, §6) | MOR, pull request 292, `docs/agreements-from-scratch/draft-26.md` | `6b058a9a`. **CHECK:** SHA-256 `58ad8a2f5e46b6b8013d7961d65bb37a95959417bcc8059604f97df112d8eff3`, as `PINS.md` says |
| The header, draft 1 (the template, the words' header, the routes, client conformance) | MOR, pull request 433, `docs/header/header-section-draft-1.md` | `96bd525e4a4dfd0b10eb2fda573f043d3653cdb4` |
| Everything else of MOR, pinned | MOR main | `13f924bb82affad64940df7fa890ccfa3657ed83` (nothing of it beyond the pins above was needed) |
| `docs/lead/principles.md`, `docs/lead/what-stands-now.md`, `docs/lead/notes/2026-11-29-ground-for-the-money-redraft.md` | MOR main, latest | `8fc5342a2fb982c9eae4d9967ea9a320b6ea05c4` (30 November, 13:37) |

The round's copy was not read: this session ran in the cloud. Every figure of the round below is A's or I1's, COUNTED there.

---

## 3. What the client shows in every shape: the common ground

Before any shape differs, the client does the same things for all of them. Each is TRACED to a principle, a header line or a rule.

**The big warning first** (principle 12; his words). On anything Agreements, one notice before anything else: "This version of agreements is not to be used bare. Big warning needs to be placed on it." It shrinks after reading and comes back before each signing and each payment under Terms. So the number of times a taker sees it is a measure of a shape (§8). An act with no header is shown as such, beside it.

**The Terms, by hash.** The client fetches T by its act id, the words by the act id in `body` (5.2.2: "words that are not those the Terms name are caught"), and every cMIP and Module T names by fingerprint (5.2.1). It shows T's header lines: C2 `signer`, C3 `kind` ("Agreements, Terms"), C4 `text`, C5 `chain` (each `relies_on` entry written "relied on"), A1 `parties` (the seller as signer; the role as a spot "under" its K5 cMIP), A3 `ending`, A6 `amount`, A7 `keepers` where named, M1 `receiver` where the Money rewrite gives Terms a field for it, and one D group (D1 `cmip`, D3 `tasks`, D4 `fee`) per cMIP (the header, draft 1, the template). It compares each with the block of T in the text's header and shows each line as matching or not; a mismatch is the client's call ("a good client refuses the act, labels it 'not matching' and makes it non-actionable", client conformance). The words' reading is the K1 cMIP's, shown as that cMIP's.

**The price and the payee.** The price is A6, from T's `amount` (5.9.2), in Money's form, the unit by its Text act id. The payee is whatever T names by fingerprint for it (the pointer in `relies_on`, or in Money's socket beside `amount`, DubLaw's recheck, point 3): the client fetches that act and shows its signer. Where a later act (an invoice (M), a rail request) also carries an amount or a payee, the client compares it with T's lines: "the Terms' `amount` is compared with what is paid" (the header, client conformance, the lead's answer 3). That comparison is what DubPay calls a′, copy and check, done by the client; the header already asks it of every client.

**The signer, and whether it was checked** (principle 5). For every act shown, its signer by `mid`, and one of three words: checked (against the identity's record, naming how many keepers the record was fetched from), unchecked (the record not held), or refused (the verifier's word, with the rule). "Same name as …" where a name repeats. **What no shape gives:** the check as of the moment the act was made. A found that where a signer had rotated, the homes' word on the rotation is undated, so a dated check answers pending (manual: 77 of 197 valid dated against 125 at the close; CHECK, A §4). That is Identity's record and anchoring, not this investigation's; it is the same under every shape, and it is named once here and not again.

**Absence.** "No invoice for you", "no invoice end yet", "no other assent relies on this invoice": each is "as far as I can see", naming how many keepers (principle 7; 5.5.3 "Answers of absence"). "Before" is said only from a keeper's record or an anchoring, never a feed's numbering.

**For and under.** Where an act carries `for` and `under`, the client shows A2 as the claim ("for the agreement, under T") and the verifier's answer beside it, never in the header: valid or not valid, naming the K3 cMIP, or unchecked without it (the header, A2; 5.1.2, 5.6.1(b)).

**Three words, never silence** (principle 2): every item is checked (naming what), unchecked (why) or refused (why). Nothing below is shown as a verdict (principle 1).

**What no shape lets the client do, and why:**
- Compare a Money act's lines with the text's header. The routes table of the header's draft 1 gives Money's redraft acts no route yet ("Until a layer's rewrite gives an act type its route, this rule is unmet for that type"). An invoice (M), a receipt (M), an invoice end (M) are shown with their common lines and, once Money's rewrite gives the fields, A6, M1 and A2; until then "not in the header". Money's, to check with the redraft.
- Find the acts made *for* the taker. "Is there an invoice serving my assent?", "an invoice end naming my receipt?" are questions of the form "which acts name act X?". The core's three verbs are lodge, relay, fetch (what stands now; 5.8.1); a fetch by what an act names is a relay's service, not a field, and no sketch and no core text gives it. Without it the client reads the keeper's whole feed for the agreement. Named again in §10; it is no NEW field.
- Say that a payment will be accepted: whether the filling is made, and what it gives, is K5's and K1's; the client shows their answers as theirs.
- Prove afterwards what it showed: "what a client showed a person leaves no act" (5.12.9; the header, client conformance).

---

## 4. Points to: T names a standing invoice S that many takers pay

DubPay's sketch (I2b `shapes.md`, §4): S, invoice (M), signed once by the seller in their own name, carrying `amount` NEW and `payee` NEW, naming no T (D2: T names S, so S came first); T carries no `amount` and names S in `relies_on`; each taker signs an assent to T; pays; a receipt (M) names S; what closes each taker's payment is P1 (an end per payment naming S: breaks at the second taker), P2 (an end per taker naming the taker's assent, I-A, or `instance` NEW, I-B), or P3 (no end). On a push rail, P-rail push: S's payee names a BOLT 12 offer and the rail makes each taker's request.

### 4.1 What the client shows before paying

**Shown, from bytes** (TRACED to the fields DubPay sketches and the rules cited):
- T, its words, its header lines, the big warning, as §3.
- **S, as "relied on".** C5's entry for T's `relies_on` is written "relied on" (the header, C5). S's signer (the seller, so the same identity as T's signer, checked once), S's `amount` NEW and `payee` NEW, shown as S's lines, "not in the header" until Money's rewrite gives S a route. The client can show that T names S by fingerprint (5.13.2) and that S names no Terms (D2): "the price is in an act these Terms rely on, not in the Terms you agree to". Whether the taker's assent *agrees* to S or only relies on it is DubLaw's open question (its second batch, question 1; DubLaw's lean: relied on, 5.13.2). The client shows DubLaw's lean as the Dub's and the verifier's answer as unchecked until the MOR lead answers. **DubLaw's answer decides this line.**
- **The price once.** T carries no `amount`, so A6 is absent on T and the price is S's alone: nothing to compare, nothing said twice. INFERRED from the sketch.
- **The payee once.** S's `payee` NEW, by fingerprint; the pointer's signer checked. No second payee to mismatch.
- **The crowd.** Every receipt (M) and every invoice end (M) naming S that the keeper holds: the client can show how many, "as far as I can see". Under P1 it shows whether S is already ended whole: after the first taker, every later taker's client shows "the invoice these Terms point to is ended (invoice end …)". That is the one thing P1 shows well, and it is why P1 breaks (DubPay's reading, TRACED there).

**Not shown, with why:**
- **Which of S's payments is yours, before paying: none is.** Before the assent there is nothing of the taker's; after it, the assent names T, not S, and S names nobody. "Is my payment closed?" has no act to rest on until P2's end exists (INFERRED).
- **On a push rail, that the node's request is S's**, unless the rail binds it (BOLT 12 copies the offer's fields; BOLT 11's `h` may carry the assent's act id; DubPay I2 `costs.md`, TRACED there). From MOR's bytes alone, nothing ties the request the taker is about to pay to S or to the assent. Named in §10.
- **Whether S is only this offer's.** S cannot name T (D2), so S is for whichever Terms rely on it: the client can show "these Terms rely on S; so may others, as far as I can see". The round's "invoice tied to more than one Terms" (manual 10, other 17; A §5, COUNTED there) does not go away under points to; it moves from the memo to `relies_on` (INFERRED).

### 4.2 What the taker exposes, before and after

DubLaw's answer on the taker's act, quoted: for points to, "the question is only how the Terms name it (in the words, `relies_on`, or a socket's parameters) and whether a taker's assent then agrees to it or only relies on it (5.13.2)" (`A-after-his-answer.md`); the invoice S does not rest on any act of the taker's: it was made first. The taker's act is the assent, the instance (5.10.2).

- **Before paying:** the assent, lodged at the keeper for the filling to count (5.8.2), names T and is signed by the taker's identity. So "identity X took offer T" is public before any money moves. The same in every shape; said once here.
- **After paying, P2 (I-A or I-B):** the receipt (M) and the invoice end (M) name the assent, and so the taker. The open book of S is a list of every taker's assent (INFERRED from the sketch). The client's display never names the giver (principle 10); the bytes do, by one knot.
- **After paying, P3:** the receipt names S only. The one shape in which the acts after payment need not name the taker, where the receiver brings the receipt. Its cost is DubPay's and his: S is never settled (H3, H4; I2b `measure.md`, P3).
- **Who signs the receipt decides the rest.** "Signed by whoever brings it in, the receiver or the payer" (the ground note, the MOR lead's reading, to check). A taker who brings it is named on its outside (field 0, `signer`), which no client can leave out of an open book. A taker who wants the receipt not to name them needs the receiver online after the payment to bring it, or the receipt sealed (the ground note: "the receiver may also seal the receipt (Envelopes)"), and a sealed receipt is in no open book at all. INFERRED.
- **The rail's proof cost:** DubPay's common table (I2 `costs.md`, "What each rail's proof costs the payer's privacy"), not redone: BOLT 11 shows nothing of the payer's coins but the preimage alone ties no payment to *this* taker; BOLT 12 the lowest cost; LNURL-pay at the service's discretion (LUD-18 may ask name, key or email); on-chain the payer's inputs; silent payments the inputs on proof; Cashu a bearer proof. Under points to on a pull rail with one standing destination, two equal payments are told apart only by what the taker adds (DubPay, candidate 3, "Pull rail", TRACED there): to be told apart the taker must add something, and what they add names them.
- **Unnamed:** a taker can pay S from the rail with no assent; the receipt then answers S and the payer may assent later naming it in `settlement` (DubLaw, candidate 3, "Receipt with no assent"). Until they do, they hold no filling: they gave, they did not take (his decision 5: "skip MOR, straight to wathever payment rail").

### 4.3 Against A's failures (the table in §7)

Seen coming: a wrong payee (the payee is S's, by fingerprint, once); an invoice tied by words only (T names S by fingerprint); an invoice that reached no home (there is no per-taker invoice to miss); a double payment, under P2 only (two receipts naming one assent). Not seen coming: a rotated signer (common); one of N (under P3 every payment of S is "one of N" forever); the tie of the node's request to the taker on a push rail (the rail's); S relied on by other Terms.

### 4.4 Beside the sketch, what the client needs that it lacks

Nothing NEW before paying. After paying, I-A or I-B (DubPay's, already NEW) is what the client needs to answer "closed?"; without one of them the answer is never given. On a push rail, the rail request's commitment to the assent (§10, `commits` NEW, a Module's parameter).

### 4.5 Elegance, from the taker's side (the table in §8)

Before paying, the fewest acts of any shape but the fifth: T and S, one signer. After paying, the most: to say "not closed, as far as I can see", the client reads every invoice end naming S, a set that grows with every taker; to say "closed", it waits for the seller, who must be online after every payment (only S's signer can end S: DubPay, TRACED to G2 and D2). Not the same on push and pull rails (DubPay, P2-A).

---

## 5. Creates: one invoice (M) per taker, made under the Terms' condition

DubPay's sketch (I2b `shapes.md`, §5): T carries `amount` and two powers (invoice, invoice end), their sorts naming Money's act types (DubLaw's ingredient K); each taker signs an assent; an invoice (M) is signed for the agreement (`for` = T's root, `under` = T) serving that assent (`serves` NEW), carrying `amount` NEW, on a push rail `rail_request` NEW; a receipt names the invoice; an invoice end names both. Who signs the invoice: way (i) a holder (seller, service or node); way (ii) the taker, under T's power; way (i + ii) either, as the rail asks; way (iii) the rail itself (BOLT 12), no MOR invoice; C-ahead, invoices made before any taker is known.

### 5.1 What the client shows before paying

**Shown, from bytes, in ways (i), (ii) and (i + ii):**
- T, its words, its lines, the warning, as §3; among T's D groups, the invoice power's K3 cMIP (D1) and its tasks (D3): the taker reads, before assenting, that someone will sign an invoice for the agreement, and under which cMIP.
- **The invoice (M) made for this taker.** Its signer, checked; its A2 claim, "for the agreement, under T"; beside it the verifier's answer on the power. **Whether that answer can be given at all is DubLaw's finding and decides this line:** under draft 26 as written, "a power's sort is a Statement kind (§4.2), and K3 accepts a Statement (§6)", so a Money act "is not an Agreements act under draft 26 as written" (DubLaw, `A/sketches.md`, candidate 1's variant). So, **at the pinned commit, the client can show the claim and no check.** With K (DubLaw's ingredient, restated by DubPay in I2b `ingredients.md`), the verifier answers valid or not valid naming the cMIP, or unchecked without it. The taker can then check the power of whoever signed, before paying, from T, the cMIP and the acts the cMIP reads, "as shown".
- **That it is yours:** `serves` NEW names the taker's own assent; the client compares the fingerprint with the assent it signed (a byte comparison the client makes itself). Under I2's candidate 1, which had no `serves`, DubPay found this not checkable ("Not checkable: that this invoice was made for this taker and no other", I2 `costs.md`); I2b's `serves` mends it. TRACED to the sketches.
- **The price twice, compared:** T's `amount` (A6) and the invoice's `amount` NEW; the client shows matching or not (the header's conformance). With a′, the power's cMIP also refuses a difference; with a, the invoice carries none and the client reads T's through `under`. From the taker's side the three look the same: one price line, matching. INFERRED.
- **The payee:** the agreement's own pointer by its root, or T's (DubPay); by fingerprint; once.
- **On a push rail:** `rail_request` NEW inside the invoice: the rail's own request, bound to the MOR act by being carried in it; the client shows the request's amount against A6 and its signing key against the pointer's declaration, where the pointer declares the node key (Money's, to check; DubPay, candidate 3).

**Shown in way (ii) only:** the taker's own invoice before they sign it: "you are about to sign an invoice to yourself, for the agreement, under T's power; your assent is what it serves". The client computes K3 on the taker's own act before signing, so that the taker is not left with an act that counts for nothing; without the cMIP, "unchecked: it may not count". Then the receipt, then the end under T's second power: four signings for one purchase on a pull rail, the warning back before each (§8).

**Shown in C-ahead:** T; the invoice the taker picks (which one is told outside MOR: a message, a page); its signer (the seller); that it names no taker (`serves` NEW empty); and how many assents already rely on it, "as far as I can see" (principle 6). The taker's assent then names it in `relies_on`.

**Shown in way (iii), BOLT 12:** T and the assent; the rail's offer, reached through the pointer; the rail's invoice, which "MUST copy all fields from the offer" (DubPay, TRACED at source): the client can check the copy by the rail's rule, outside MOR; no MOR "pay this" per taker.

**Not shown, with why:**
- **In way (i): that the invoice will come.** Between the assent and the invoice the taker has an act that counts and no bill. The client shows "asked; no invoice as far as I can see (n keepers)": a gap made visible (principle 6), as the round's 23 Statements that got no invoice (I1, COUNTED there), and its 28 manual payments where the issuer had to come back after the ask (A §6, COUNTED there).
- **In way (i): whether the holder's line is forked, without the whole line.** If an invoice made for the agreement sits in its signer's line (DubPay's K-line, open: its question 1 to the MOR lead; DubPay's lean: in no line), two invoices at once fork it, both stop, and every assent that relies on one stops with them (5.7.2, 5.12.3; DubLaw, candidate 1, "Many at once"). A client that holds both tips MUST NOT show either as resolved (5.12.9). To say "no fork as shown", the client fetches the holder's every invoice in T. Under "in no line", none of this. **DubPay's K-line answer decides what the taker must fetch.**
- **In way (ii) on a push rail:** that the taker's invoice and the node's request are one payment (DubPay: "two 'pay this' for one payment"); the client shows both and cannot tie them from bytes unless the request commits to the assent (§10).
- **In C-ahead:** that no other taker relies on the same invoice: an answer of absence only; the round's batches paid "with no taker that can be told" (2; I1, COUNTED there).
- **At the pinned commit, in every way (i) or (ii):** the power's check, as above (DubLaw's).

### 5.2 What the taker exposes, before and after

DubLaw's answer, quoted: creates is "one invoice per taker, made for the agreement after and naming the taker's assent: the same ingredient, with the knot's direction the section gives (the taker's assent first, so a fork in the issuer's line stops no taker's assent, 5.12.3)" (`A-after-his-answer.md`). The invoice rests on the taker's assent, which is the taker's own act in their own name (5.6.1(a)).

- **Before paying, way (i):** the assent (common); then the holder's invoice names it in `serves`: the taker's identity now stands in a known party's act too (DubPay: "puts the taker's identity in the seller's act as well as in their own assent", I2 `costs.md`, candidate 1). INFERRED.
- **Before paying, way (ii):** two acts of the taker's, the invoice "carrying the amount next to their identity" (DubPay, candidate 2's reading, which I2b moves to way (ii)).
- **After paying:** the receipt names the invoice, the invoice names the assent: one knot further than points to, the same end. The receipt's signer as §4.2. The invoice end under T's second power, in way (ii) signed by the taker: a fourth act of theirs.
- **C-ahead:** the invoice names no taker; the receipt names the invoice; only the taker's assent, by `relies_on`, links them: a stranger follows "which assents rely on this invoice". Where two do, the link is ambiguous, which is also C-ahead's failure (DubLaw, candidate 1, "Open spot").
- **The rail's proof cost:** DubPay's common table, as §4.2; on a push rail the holder is the node, so the rail's request and the MOR act are made by the same party and the taker's identity reaches the node through `serves` (INFERRED; the rail's own cost unchanged).
- **Unnamed:** an unnamed payer can pay a C-ahead invoice's string, as the round's batches allowed ("anyone holding the string can pay", I1), and holds no filling; in ways (i) and (ii) there is no invoice without an assent, so there is nothing to pay unnamed but the pointer itself, a gift.

### 5.3 Against A's failures (§7)

Seen coming: a wrong payee (the invoice's payee against T's, by fingerprint); a signer who signed no carrier (the invoice's signer is the holder, under a power the client checks, with K); an invoice carried by two signers or in two acts (the invoice is one Money act, the rail string inside it); an invoice tied to two Terms (`under` names one); one of N (the receipt names the taker's invoice, which serves the taker's assent); a double payment (a second payment with no second invoice is a receipt answering nothing). Turned into a visible gap, not removed: the invoice that reached no home (way (i)); the wait for it. Not seen coming: a rotated signer; in C-ahead, another taker on the same invoice.

### 5.4 Beside the sketch, what the client needs that it lacks

Nothing NEW in ways (i), (ii) and (i + ii): `serves`, `amount`, `payee` and `rail_request` are DubPay's. The power check needs K (DubLaw's), which is not a field a client reads but a rule a verifier applies; without it the line is "unchecked". The fetch by knot (§3). On a push rail in way (ii) and in C-iii, `commits` NEW (§10).

### 5.5 Elegance, from the taker's side (§8)

One more act to fetch and one more signer to check than points to before paying (way (i)), or one more act to sign (way (ii)); after paying, the fewest reads of any shape: the acts naming the taker's own invoice, and no crowd. Way (i) puts the holder online between every assent and its payment; way (ii) nobody, on a pull rail; (i + ii) the same six acts and the same T on both rails, but not the same screen: on a pull rail the taker signs the invoice and the end, on a push rail the node does (INFERRED).

---

## 6. The fifth: the request derived from the assent

DubPay's sketch (I2 `candidates.md`, candidate 5; I2b `shapes.md`, P-rail pull): T, signed once, names the payee's standing key and a rail Module whose parameter `derive` NEW says "the destination of an instance is computed from the payee's standing key and the act id of the taker's assent"; the taker signs an assent; pays the destination computed from it; a receipt (M) names the assent; an invoice end as in points to (P2). Nobody signs per taker before payment. DubLaw's recheck places the Module in Money's socket beside `amount` (5.9.2), so it is in T's own bytes (point 3), and finds "the invoice, as 'pay this, here', rests on the taker's own act, the assent". DubPay places it under points to; on a push rail it does not apply (BOLT 11's payee must make the request) and falls back to creates.

Tested the same way as the others; nothing stops the test from the taker's side. Where it is not sketched (BOLT 11), there is nothing to show, and the taker is in creates (i, node) there.

### 6.1 What the client shows before paying

**Shown, from bytes:**
- T, its words, its lines, the warning, as §3; A6 once; the standing key and the rail Module by fingerprint, each fetched, the key's signer checked (the seller, or the agreement under a power, for its own pointer); the Module's D group (D1, D3, D4): the taker reads, before assenting, by which rule their destination will be made.
- **The destination, computed by the client itself**, after the taker signs the assent and before it is lodged or paid: from the standing key, the assent's act id and the Module's rule. Shown as the client's own computation, labelled: "checked: recomputed by this client from T (signer X, checked) and your assent, under Module M (fetched by hash)". It is no header line (a line needs a field behind it: the header's test); it is the one thing in all five shapes that the client shows *without* trusting any act made for the taker, because none exists ("Whatever the verifier can do alone is always best", his principles). TRACED to the sketch and the principle; the display INFERRED.
- **That the destination is the payee's**, which the prompt asks: the client can show that the standing key is the one T names by fingerprint (5.2.1), that the rule is the one T names, and that the destination is what that rule gives. On BIP 32 the client can further check that the child key descends from the extended key, as anyone can (DubPay, TRACED at source). What it cannot show is that the rule *holds*: the Module is a stand-in no one has written; the Module's answer is "unchecked" until it exists. And on silent payments, DubPay finds the tweak comes from the payer's inputs, not the assent, so no per-assent destination can be derived: there the client shows "the payee's standing address; not tied to your assent by bytes", which is points to with no instance (I2 `costs.md`, candidate 5, "Pull rail"). **DubPay's rail reading decides this line.**
- **The price once, the payee once, one signer.** Nothing to compare but the receipt's amount later.

**Not shown, with why:**
- **The destination before signing.** The destination needs the assent's act id, which exists only once the assent is signed: the taker commits to T before seeing where to pay. The price and the payee were in T; what the taker has not seen is only the leaf. A client shows that order plainly: "sign, then this client shows you where; nothing else can" (INFERRED).
- **A per-taker "pay this" signed by anyone.** DubLaw: "Whether a computed 'pay this', signed by nobody, is an invoice in his labels is Money's". The client shows no invoice (M) line, because there is no act; it shows the computation. Whether that meets "MOR still asks: pay this" (H2) is Money's, to check with the redraft; from the taker's side the question does not arise.
- **When the payment is closed:** as points to (P2): an invoice end naming the assent, signed by the seller after payment (DubPay: "closing by P2"); and the payee must first *find* the payment, by deriving from every assent held at the keeper (DubPay: the payee "later, to find payments"). So the taker's "closed" waits on two things of the payee's: a scan and a signature. INFERRED.

### 6.2 What the taker exposes, before and after

DubLaw's answer, quoted: "The assent must be made before the payment, since its act id makes the destination; so K5 fills on the assent, with the receipt as its proof of payment"; the invoice "rests on the taker's own act, the assent: DubWeb's to show what that exposes" (`I2-recheck.md`).

- **Before paying:** the assent, public, names T and the taker's identity; the destination follows from it by a rule anyone holding T can run. So, before any money moves, anyone can compute where this identity will pay. On BIP 32 that is the rail's "highest of the five" (DubPay, TRACED there): once paid, the on-chain output is linked to the taker's MOR identity by arithmetic, no one's word needed. On Cashu, low, "if the lock derivation holds (unchecked)" (DubPay). The client must show this before the assent is signed, not after: "signing this assent fixes a destination anyone can compute from it" (principle 4 governs how it stops; principle 12 that the warning is back). INFERRED.
- **After paying:** the receipt names the assent (one knot). The receipt's signer as §4.2: the taker who brings it is named on its outside; the receiver who brings it names the assent, not the payer, and is online after.
- **Unnamed:** not as a taking. His word, "skip MOR, straight to wathever payment rail", gives an unnamed giver the standing key itself, and a receipt answering nothing; under the fifth there is no destination of the taker's without the taker's assent, so an unnamed payment is a gift to the standing key, never a filling (K5 fills on the assent; 5.10.2). The fifth is the shape where "pay unnamed" and "take" are furthest apart (INFERRED).
- **A fresh identity**, DubLaw's addition, under this shape and the others: see §6.3.

### 6.3 A fresh identity made for one purchase (resting on Identity's stand-in)

DubLaw's note, quoted: "the assent names its taker by an identity, and draft 26 does not forbid a fresh identity made for that one purchase (5.6.1(a) asks only that the taker sign in their own name); whether that is allowed, and what it costs, is Identity's, still a stand-in." Everything in this subsection rests on that stand-in and is INFERRED.

What it would hide: the link between this purchase and the taker's other identities, names, rings and acts; under the fifth, the link between the derived destination and anyone the taker is known as; under creates (i), the name the holder's invoice serves. What it would not hide: that an identity took (the assent is public either way); the rail's cost (on-chain inputs are the coins', not the name's; a fresh identity does not make a fresh coin); the home that holds the fresh identity's record, and its operator's acts; a second purchase with the same fresh identity, which links the two; and, for the seller's client, that this signer has no history: principle 5's "checked" against an empty record, and "same name as …" where the fresh identity reuses a name. What it costs: an identity record of its own (Identity's), lodged somewhere, and the taker's way out for it (principle 11: an app holding an identity shows from day one its second copy and how to leave): one more identity to keep or to abandon. A client that offers it must say all of this before making one, and stop once, where a key would be made (principle 4).

### 6.4 Against A's failures (§7)

Seen coming: a wrong payee (none to pay but the computed one); a signer who signed no carrier (no carrier); an invoice that reached no home, signed and never lodged, carried twice, tied to two Terms (no per-taker invoice); one of N (one destination per assent); a double payment (two receipts to one destination, from one assent); an on-chain send to no address (the destination is derivable, so a log that names none can be checked against what it should have been). Not seen coming: a rotated signer; whether the payee has found and closed the payment.

### 6.5 Beside the sketch, what the client needs that it lacks

Nothing NEW before paying: `derive` is DubPay's. The scan the payee makes to find payments is the payee's client's, not the taker's. After paying, I-A or I-B as under points to. The fetch by knot (§3).

### 6.6 Elegance, from the taker's side (§8)

Before paying, the fewest of all: T and what it names, one signer, one act of the taker's, nothing fetched that was made for them, one computation. After paying, as points to: the payee's scan and the seller's end. Pull rails only: on Lightning the taker is in creates, way (i), node.

---

## 7. Against A's failures, by pattern: which each shape would have let the taker see coming

A's failures (results.md §5, COUNTED there, CHECK where A marks it), and for each shape: **seen** (the client shows it from bytes before paying), **gap** (the client shows that something is missing, as far as it can see, and the taker decides), or **not** (nothing in the shape's bytes shows it). INFERRED throughout; the figures are A's and I1's.

| A's failure (pattern, figure) | Points to | Creates (i) | Creates (ii) | C-ahead | The fifth |
|---|---|---|---|---|---|
| Paid with nothing shown before (manual 31, other 112, "as far as I can see", 9 keepers) | gap: T and S must be fetched, or the client pays under no Terms (DubPay's stop) | gap, and a second gap: the invoice may not have come | gap | gap | gap: T must be fetched; after that nothing else can be missing |
| Paid a payee other than the receiver the Terms name (15 by field or memo; 27 by words only) | seen: one payee, S's, by fingerprint | seen: the invoice's payee against T's, matching or not; the person decides (the round's 15 may have been meant: the bytes do not say) | seen | seen | seen: the destination is computed from T's key; another payee is impossible, not merely visible |
| Paid a payee who signed none of the acts that showed the invoice (3) | seen: S's signer is T's | seen, with K: the holder's power checked; at the pinned commit, the claim only | seen: the taker signed it | seen: the seller signed it | seen: no carrier exists |
| Signer shown but not valid dated (CHECK: manual 29, batch 4, answerer 1, other 1) | not | not; and one more signer to check | not | not | not; and only one signer to check |
| Matched no single invoice (316: 273 "one of N", 15 nothing, 28 on-chain) | P2: seen, by the assent the end names; P3: not, ever | seen: one invoice serves one assent | seen | not: the invoice names no taker | seen: one destination per assent |
| One payer, same payee, same amount, twice (4) | P2: seen (two receipts, one assent); P3: not | seen: a second payment with no second invoice answers nothing | seen | not: two takers may rely on one invoice | seen: two receipts, one destination |
| A pay order that paid nothing (15: failed 7, not enough 6, unreadable 2) | not: the rail's | gap: the rail request's amount and bytes are shown before the order (push) | gap | gap | not: the rail's; nothing to misread on a pull rail |
| An on-chain send tied to no address (28) | not | not | not | not | seen: the address follows from the assent; a log naming none is checked against it |
| Invoice in no public act, reached no home (manual 37, batch 10, other 156) | removed: no per-taker invoice | gap: "no invoice as far as I can see" | removed: the taker makes it | gap: the batch is fetched or it is not | removed |
| Invoice carried by more than one signer or act (manual 4 and 2, other 13 and 2) | removed: S is one act | removed: one Money act, the string inside | removed | removed | removed |
| Invoice tied to more than one Terms (manual 10, other 17) | not: S cannot name T; other Terms may rely on S | seen: `under` names one T | seen | not: an invoice made ahead names no T unless it carries `under` | seen: the assent names one T |
| Price not in any field (0 of 438, COUNT); Terms by short id | mended by draft 26 under every shape: `amount` (5.9.2), `body` by act id (5.2.2), `relies_on` by fingerprint (5.2.1) | same | same | same | same |

What the table says in one line: the failures that were about *bytes missing* (price, payee, Terms, the invoice's tie) are mended by draft 26 as pinned, under every shape; the failures that were about *an act that did not come* are removed by the shapes with no per-taker act (points to, the fifth) and made visible by creates; the failure that was about *the signer's moment* is mended by none.

---

## 8. Elegance, from the taker's side

Counted in the sketches, by hand; no act of the round is counted. "Fetched once" is what every taker's client fetches and that is made once for the offer; "per taker" is what is made for, or by, this taker before they pay. The signer check is of an identity, so the seller signing T and S is one check. "Warning" is the number of times the big warning comes back: once before each signing under Terms and once before the payment (principle 12), with the receipt counted where the taker brings it. INFERRED throughout.

| Shape, way | Fetched once | Per taker before paying: signed / fetched | Signers checked before paying | Read after paying, to answer "closed?" | Shown twice | Online for the taker to see it | Same on push and pull? | Warning |
|---|---|---|---|---|---|---|---|---|
| Points to, P2 | T, the words, K1, K5, S, S's pointer, the rail Module: 7 | 1 (assent) / 0; push: the node's request, outside MOR | 1 (seller) | the taker's receipt, 1; the end naming the assent, 1; to say "S not ended whole": every end naming S, n | nothing; S shown as "relied on", not agreed to (DubLaw's open question) | before: keepers only; after: the seller, per payment; push: the node before | no (DubPay) | 2, or 3 with the receipt |
| Points to, P3 | 7 | 1 / 0 | 1 | the receipt, 1; "closed" never shown | nothing | before: keepers; after: nobody, and nothing closes | no | 2 or 3 |
| P-rail push (BOLT 12) | 7 | 1 / 0, and the rail's offer and invoice outside MOR | 1 | as P2 | the price in T (none) and in the rail's offer and invoice: on the rail only | the node before; the seller after | push only | 2 or 3 |
| Creates (i), seller or service | T, the words, K1, K5, K3 (two powers: 2), the pointer, the rail Module: 8 | 1 (assent) / 1 (the invoice); and the holder's line in T, n, if K-line says in line | 2 (seller; holder, with K) | the receipt, 1; the end naming the invoice, 1 | the price (T, the invoice), compared; with a, once | the holder, between assent and payment (the round: 943 s median, A; 1,074 s, I1) | same acts; on a pull rail the holder is online for nothing the rail needs | 2 or 3 |
| Creates (i), node | 8 | 1 / 1, the rail request inside | 2 | 1 + 1 | the price; the rail request's amount again, on the rail | the node, which the rail asks anyway | push only, by choice of signer | 2 or 3 |
| Creates (ii) | 8 | 2 (assent, invoice) / 0 | 1 (seller); K3 on the taker's own acts | the receipt, 1, signed by the taker; the end, 1, signed by the taker | the taker signs two acts saying one thing; the price twice | pull: nobody; push: the node, and two "pay this" | no | 4, or 5 with the receipt |
| Creates (i + ii) | 8 | pull: as (ii); push: as (i), node | pull 1; push 2 | 1 + 1 | as the rail's way | pull: nobody; push: the node | same acts and T; not the same screen: the taker signs on pull only | pull 4 or 5; push 2 or 3 |
| Creates (iii), BOLT 12 | 7 | 1 / 0, the rail's offer and invoice outside | 1 | the receipt, answering no MOR invoice, 1 | the price in T and in the rail's invoice | the node | push only | 2 or 3 |
| C-ahead | 7, and the batch | 1 (assent relying on one invoice) / 1, and the other assents relying on it, n | 1 | 1 + 1, and whether another receipt names the same invoice | the price in T and in every invoice made; the taker never named by the invoice | before: nobody; after: the seller to end | same | 2 or 3 |
| The fifth | T, the words, K1, K5, the pointer or standing key, the rail Module: 6 | 1 / 0, and one computation | 1 | the receipt, 1; the end naming the assent, 1 (P2), after the payee's scan | nothing | before: keepers only; after: the payee to find it and the seller to end it | pull only | 2 or 3 |

**What is shown twice, from the taker's side, is not only the price.** It is the taker's own act: under creates (ii) the taker is shown, and signs, their assent and then an invoice that says what the assent and T already say; under creates (i) the taker is shown their own assent twice, once as theirs and once as what the holder's invoice serves. Under points to and the fifth the taker is shown their assent once.

**Who must be online, from the taker's side,** is two questions, before and after. Before paying: nobody but the keepers under points to, the fifth, creates (ii) and C-ahead; the holder under creates (i); the node on every push rail (the rail's). After paying, for "closed?": the seller under points to and the fifth (and the payee's scan, under the fifth); the taker alone under creates (ii); the holder under creates (i). The shapes trade the wait before for the wait after.

**Same on push and pull rails?** For the taker's screen, no shape is. Points to and the fifth change what ties the request to the taker (the rail's `h` or BOLT 12's copy on push; the assent's act id on pull). Creates (i + ii) keeps the acts and T the same and changes who signs, which changes what the taker signs and how many times the warning comes back. DubPay's "yes in acts and in T" (I2b `measure.md`, C-(i+ii)) holds as it says; from the taker's side the screen differs by rail. **This is where DubWeb's reading and I2b's lean part, and it is DubWeb's finding, not a judgment of DubPay's row.**

---

## 9. The ingredient, from the taker's side

**The finding: none in Agreements' core.** DubWeb's, INFERRED, on these grounds:

1. **What the taker's screen needs is already in the pinned core.** The price in T (`amount`, 5.9.2); the payee and the rail by fingerprint, part of T (5.2.1, 5.2.3; Money's socket beside the price, 5.9.2); the words by hash (5.2.2); the taker's own assent as the instance (5.10.2); a knot from any later act to T (5.13.1). The round lacked all of it (A, COUNTED there); every shape has it.
2. **The one thing the taker's screen needs beyond the pinned core is Money's, and already planned.** "Is this mine?" and "is it closed?" are answered only where a Money act names the taker's own act: `serves` on the invoice (creates), `invoice` or `instance` on the receipt and the end (points to, the fifth). The MOR lead's ground note already plans the invoice to carry "the act it serves (Terms, an assent, or nothing)" (TRACED to the lead, to check with the redraft). DubWeb names no byte beyond that plan.
3. **K (DubLaw's power sort) does not make the taker's screen simpler.** It makes the per-taker "pay this" a Money act signed for the agreement rather than a Statement signed for it (DubLaw's fourth, a K7 kind under a K3 power, which draft 26 as written allows) or a service's act in its own name (the round's hosts' bank, which signed every invoice: I1). From the taker's side the three show the same lines: a signer, checked; "for the agreement, under T", with the verifier's answer beside it; "serves your assent", matching; the price, matching. K moves that act into Money so that his H2 holds ("MOR still asks: pay this even to the push rails"), which is a reason of Money's form, not of the taker's screen. On a pull rail K's best row (C-ii) has the taker sign two acts saying one thing and see the warning four times.
4. **a and a′ change nothing the taker sees.** The client compares the Terms' `amount` with what is paid under the header's own conformance rule already; a′ is that comparison done once more by the power's cMIP; a removes the line to compare. One price line, matching, either way.
5. **I-A and I-B make points to answerable, not simpler.** They give the taker's client the knot it needs to say "closed?" under a standing invoice; the crowd of S stays, and the seller after every payment.
6. **The byte that would make the taker's screen simpler on a push rail is the rail's, not the core's:** the node's request committing to the assent's act id, so that the client can show "this request is yours" from the request's own bytes (§10, `commits` NEW, a Module's parameter). On a pull rail the fifth already does its work with `derive`, a Module's parameter.

**So DubWeb does not agree with I2b's lean from the taker's side.** I2b's lean ("One ingredient, K, with its K-line rule, makes the open offer most elegant") rests on the acts and on Money's three statements staying as he gave them; it may be right on Money's side and on Agreements', which are DubPay's and DubLaw's to say. From the taker's side, the simplest screen is the fifth's on a pull rail and creates (i, node) on a push rail, and neither needs a core ingredient for what the taker sees; and the one row I2b calls the same on both rails is not the same screen. "None" is DubWeb's finding, with one line for the report: **the elegance the taker sees comes from the Money act naming the taker's act, and the rail's request naming it too; both are fields of Money's redraft or a Module's rule, not of Agreements.**

What this finding does not say: whether Money's redraft must carry `serves` as core (Money's); whether a computed "pay this" is an invoice in his labels (Money's, DubLaw's open point); whether the assent agrees to or relies on what T names in `relies_on` (DubLaw's question to the MOR lead); K-line (DubPay's question).

---

## 10. Beside the sketches: what a taker's client would need that they lack

Only what the client needs and no sketch gives; each a sketch, never a cMIP.

| # | What | Marked | Where it sits | Why the client needs it | Whose |
|---|---|---|---|---|---|
| 1 | `commits`: a parameter of the rail Module for push rails, saying what the rail's request commits to (the assent's act id, in BOLT 11's `h`, or in BOLT 12's request fields) | **NEW**, a Module's parameter, never the core's | the rail Module T names, beside DubPay's `derive` | On a push rail under points to, P-rail push and creates (ii) and (iii), nothing in MOR's bytes ties the node's request to this taker; DubPay reads the tie as riding on the rail (`h`; BOLT 12's copy, I2 `costs.md`). A stated rule lets the client show "this request is yours: checked", instead of "unchecked" | DubWeb's, for DubPay to test on the rails |
| 2 | A fetch by knot: "which acts name act X?" | no field; a relay's service (transport, Development's) | the keeper | Every "is this mine?", "is it closed?", "does another assent rely on this invoice?" is this question. Without it the client reads the agreement's whole feed. Not NEW in any sketch; named so that it is not forgotten | DubWeb's, for the leads |

Everything else the client needs is in the sketches (DubPay's NEW fields, unchanged) or in the pinned core and the header's draft 1. Two NEW fields were considered and not added: a "made for" on the invoice (DubPay's `serves` is it) and a taker's "instance" on the receipt (DubPay's `instance` is it).

---

## 11. Where another Dub's answer decides DubWeb's

- **Whether the power of an invoice's signer can be checked at all** (§5.1): DubLaw's finding that draft 26's powers judge Statements only; with K, checkable; at the pinned commit, the claim only. **DubLaw.**
- **What the taker's assent exposes** (§4.2, §5.2, §6.2): DubLaw's answer, per candidate, on which act the invoice rests on: none of the taker's under points to; the assent under creates and the fifth. **DubLaw.**
- **Whether S, the Module or the pointer is agreed to or relied on** (§4.1, §6.1): DubLaw's question 1 of its second batch, and its recheck's point 3 placing the Module in Money's socket. **DubLaw, and the MOR lead's answer.**
- **What the taker must fetch under creates (i)** (§5.1): DubPay's K-line question. **DubPay.**
- **What the rail's proof costs, and whether the fifth's destination can be derived on each rail** (§4.2, §6.1): DubPay's `costs.md`, cited, not redone. **DubPay.**
- **What closes a taker's payment under points to and the fifth** (§4.1, §6.1): DubPay's I-A, I-B; Money's, to check with the redraft. **DubPay, and Money's.**
- **A fresh identity** (§6.3): Identity's stand-in; DubLaw's note names it. **Identity's.**

---

## 12. What was not done, and what is not checked

- No act was signed, lodged or paid; no client was run; no rail was read at source (DubPay's figures are cited as its). Every row of §8 is counted in the sketch, by hand (CHECK: none; COUNTED: none).
- The round's copy was not read: A's and I1's counts are cited, and used is not checked.
- DubWeb's apps (Dub, Kišib, Ummia) were not read; "the client" here is what principles 1 to 12 and the header's draft 1 ask of any client, not what any app does today.
- DubPay's I2b rows C-(i+ii), a′ and K-line, and I2's candidate 5, were tested here from the taker's side only; their Money side and Agreements side are DubPay's and DubLaw's.
- Nothing here was read by a stranger yet: session C's read is next, before DubPay quotes this section.
