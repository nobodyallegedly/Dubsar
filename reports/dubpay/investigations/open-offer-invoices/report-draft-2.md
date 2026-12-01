# Open-offer invoices: the report to the MOR lead, draft 2

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) And: "If agreements it’s always a cMIP". Built on Agreements draft 26 and Money draft 15, drafts, not a frozen core; draft 15 is under review, not LATEST. Every candidate is **a sketch in field names, never a cMIP**. Nothing is built on Money's form; no core text is changed.

*DubPay, session I5, 30 November 2026, for the Dubsar Suite lead's order (`reports/lead/investigations/open-offer-invoices.md`, branch `claude/lead-open-offer-invoices`, `210dc46`). Draft 1 (`report.md`, session I3, `7d5499c`) stands beside it, unchanged; this draft answers the stranger's read (session I4, `claude/dubpay-oo-i4-read`, `df1c40b`), finding by finding, in `answers.md`. Author: Nobody, allegedly. A record of work and a proposal, DubPay's; it decides nothing. What follows "His" is quoted; DubLaw's and DubWeb's parts, quoted whole in §5, are theirs. Licence: CC BY 4.0.*

*When this report goes to the MOR lead is the Dubsar Suite lead's to settle with it: MOR's ledger now puts a first round of research on cross-layer delegation, in the MICS, before Dubsar's details (§1, "Where it sits").*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

Above everything in this investigation (via the Dubsar Suite lead, 30 November, 07:01; Dubsar's `docs/decisions.md`, "30 November 2026: the open-offer investigation's measure", main `1625d95`): "Keep in mind. We’re doing this exploration to see if the core is missing something to make it elegant"

His answer to DubLaw (via the lead, 30 November, 07:00), whole: "From a money layer point of view, no it is not the invoice. It is a condition that points to or creates one I believe"

His words, as the MOR lead quotes them (MOR's ledger, PRs 501 and 502): "Ah yes, the simulation has issues with this. For a while they did manual invoices, then started to publish batches of invoices… nobody solved it elegantly. I suspect the solution sits in agreement. We have a deal offered to unknown parties, that is what we are dealing with" Then: "The question then becomes, how does the agreement trigger the invoice when requested by the agreement" And: "I think it’s worth investigating now. See if maybe the core is missing something to make it elegant"

His words, MOR's `docs/decisions.md`, "Invoices and receipts" (30 November, 06:03–06:31, at main `9ceb53b3`, read whole), among them: "So, we have acts that request transactions, no matter the rail. MOR still asks: pay this even to the push rails." And: "A request is ended either by executing the transaction or obtaining the other parties cancellation." And: "Receipt is not always matching an invoice, so the case where it does we need the Ended act to close the invoice."

**Marks.** TRACED: to a rule, a line or a Dub's file, cited. COUNTED: by a script named with its command. CHECK: two byte strings compared. INFERRED: DubPay's reading. **Used is not checked.** Acts in a sketch are counted by hand, never in any act.

**Rail words**, Money draft 15's ("Rail Module"): a **request rail**, "on which the payee asks before it is paid (a pull rail)" (Lightning); a **push rail**, "on which the payer pays with no request" (on-chain, Cashu). **I2 and I2b called a request rail "push" and a push rail "pull"**, as the order did before its correction of 18:20; so does **DubLaw's B**, quoted whole in §5.1 (its "pull rails only" for the fifth is draft 15's push rails only; its "Same T on push and pull" reads "on request and push"). Their cells are mapped here; the quotes are not touched.

**Where to read.** What changed from draft 1; §1 the answer (§1.1 the seller's own key on its node); §2 the measure; §3 the round; §4 NEW fields; §5 disagreements, then DubLaw and DubWeb quoted whole; §6 questions.

## What changed from draft 1

Every change answers a finding of I4's, numbered as `answers.md` numbers it; none of DubLaw's or DubWeb's quoted parts changed.

- **§1's answer changes** (B1/A1, M1). Tested here: the seller's own node signing invoices in the seller's own name, with the seller's signing key (Identity draft 16), a candidate of its own (§1.1). By the texts nothing is missing for it, or for the manual row; on a request rail it is as light as C-(i+ii) and the same on both rails. So the ingredient is **missing by his measure, not by the texts**, and narrower: K is needed only for a push rail with nobody but the taker online, and for any signer narrower than the seller's whole key. His "MOR still asks: pay this even to the push rails" is cited in §1 as what removes the rows with no invoice.
- **Candidate 1 as a Statement**: set aside, with I2b's reason, in §1's table and §5.0 (A1).
- **Draft 26 after the form pass** (`6e9f0723`): the K row and question 4 give the pinned reading and the newer one; a seam inside 5.6.4 at `6e9f0723` goes to the MOR lead (M2).
- **MOR's ledger since draft 1**: "Cross-layer delegation, in the MICS" (18:53–18:56); question 1 asks where K sits; Identity's scoped key, with no installer in draft 26, is question 11.
- **The round**: the 55 payouts split by the payee's role (M3); "no push-rail evidence" narrowed (M4); act ids from I4 (W1); column names (W2), "candidates" (W3).
- **Wording**: 70 of 105 (W4); all eight of DubLaw B's places (W5); §4's `rail_request`, `previous`, `serves` (W6); the 07:01 line's ledger (W7); two measure cells (W8); P3's cell and P + a (A5); §5.0 item 1 and its last line (M5, M6); questions 3, 6, 7, 8 and the standing ones (W9, A7).

## In plain words

Money draft 15 already has the bill an open offer needs: one per buyer, serving that buyer's agreement, then closed. If the seller signs every bill, nothing is missing: by hand, as in the round, or by the seller's own payment node holding the seller's own signing key. On a Lightning-like rail that node is online anyway, so that works well, at the price of the seller's whole key sitting on a machine open to the network. What is still missing is narrower than draft 1 said: a way for the offer to let the buyer sign their own bill on a rail that needs no one else online, or to let a node sign with a key that can make bills and nothing more. Both are one change: an offer may give someone the power to sign another layer's act, such as Money's bill, in the offer's name.

## What was read, at which commits

- **Dubsar** (main `b9a7f6f` for draft 1; `1625d95` now): the order `210dc46`; DubPay's prompts `073282f`; I1 `57e48f3`, I1b `584abb3`, I2 `bce92cb`, I2b `f63b925`; DubLaw A `8f9deca`, notes `4782313`, B `ce8aa00`, reread PR 19 `645d37a`; DubWeb section `bf49bd0`, C PR 28 `e97e9ad`, A2 PR 15 `f4e6002`; DubPay's split cMIP draft 3 and its `answers.md` on main (`149ea69`); the stranger's read, I4 `df1c40b`.
- **MOR**: draft 26 at `6b058a9a` and Money draft 15 at `d0f77ae1`, **CHECK**: SHA-256 `58ad8a2f…8eff3` and `1994a93f…4452`, as `PINS.md` gives them (`git show <commit>:<path> | sha256sum`). Draft 26 after the form pass, `6e9f0723` (SHA-256 `62bf3960…311a`), where `what-stands-now.md` says it stands: read for 5.1.2, 5.5.3, 5.6.4, 5.10.6, 5.10.7, §4.2 `powers` and K3; a power's sort is still "a kind of Statement" there (TRACED). Identity draft 16 and MICS v37 at `13f924bb` (`PINS.md`, "everything else"; SHA-256 `46000776…ee0a` and `cdb7c8b3…30c4`, the same at main `9ceb53b3`). At main `16e8a6bb` (draft 1) and `9ceb53b3` (now): principles (the same bytes, `9f580f90…dec5d`), what stands now, the ground note, the ledger.
- **Not read:** the round's copy; its figures are I1's, I1b's, DubWeb A's and I4's.

---

## 1. The answer

**By the texts, nothing is missing; by his measure, the core is missing one ingredient, in Agreements or the MICS, not Money: a power whose sort names an act type of another layer (DubLaw's K).** Nothing is missing wherever the seller's identity signs each taker's invoice: by hand (the round's manual pattern) or from the seller's own node with the seller's signing key (§1.1). What that leaves is the seller, or the seller's machine, online for every taker, and on a push rail online for nothing the rail needs, since "MOR still asks: pay this even to the push rails". K is what removes that, in two places only: **a push rail where nobody but the taker is online**, and **any signer narrower than the seller's whole key** (a service, or the node under its own name). It serves **creates**, best as **C-(i+ii)**: one Terms whose invoice power's K3 cMIP accepts the signer of the assent the invoice serves, or the payee's node, as the rail needs. INFERRED; each ground TRACED.

**In bytes** (DubLaw's B §1, quoted in §5; all eight places):
- **Field:** draft 26 §4.2 `powers`: a sort may also be an act type of another layer, by its specification's Text act id and the type (NEW); **§4.1**, with encoding 3's **E14**: such a sort is named as a pair, never a bare hash.
- **Definition:** **§3.2** Power: "an act of a given kind or type".
- **Rule:** **§4's opening** reads such an act for `for` and `under` only; **5.1.2** and **5.6.1(b)** read "of that kind, or of that type"; **§6, K3** accepts "a Statement of that kind, or an act of that type", and may ask whether an assent counts; **5.8.2**, the stated where, reaches it.
- **Sits on:** the Terms. **Judges:** draft 15's invoice, receipt, invoice end and pointer made for an agreement (rule 4).
- **Its line:** none; draft 26's 5.7.1 already says so (DubLaw, decided).
- **Beside it, no core change:** a′, the invoice's price checked equal to T's `amount` by the power's K3 cMIP.

**Where it sits.** DubLaw's bytes put K in Agreements' text. MOR's ledger since (main `9ceb53b3`, "Cross-layer delegation, in the MICS", 30 November, 18:53–18:56), he: "Yes, in MICS. I’d like a first round of research just on the overarching concept, what it could open both on the positive and the negative, before the details from Dubsar give us too much bias." Arrived at (the MOR lead's, to check): cross-layer delegation "is looked at as a whole, in the MICS, not layer by layer". So the need this report finds may be met by one rule in the MICS rather than eight places of Agreements; that choice is the MOR lead's (§6, question 1). INFERRED.

**Why, by his measure:**
1. **Points to cannot close per taker.** A receipt answers one invoice; an end "closes one invoice, whole"; "two receipts never add up" (draft 15, rules 13 to 15); a Money act with a field the tables lack "is not a Money act". So a standing invoice settles for the first taker (P1) or never (P3), and P2 cannot be written (DubWeb §4). P3 is also against his "we need the Ended act to close the invoice". A standing invoice made before the Terms cannot name them (5.13.4), so only its signer ends it (rule 14; DubLaw B §6).
2. **The fifth becomes creates.** With no invoice per taker its receipt "answers nothing" (rule 13), against his "MOR still asks: pay this even to the push rails"; it needs an invoice serving the assent, signed by the taker on a push rail: K again (DubLaw's reread; DubWeb §6). C-iii, the rail's invoice and no MOR invoice, is against the same line.
3. **Creates is draft 15's own shape**, and rule 4 makes it possible: invoice and end made for the agreement. Whether they count in its name "is Agreements' to answer … (Agreements, §5.6; task K3)"; draft 26's K3 accepts Statements only. Money points through a door Agreements has not built. The split cMIP hit the same door (F3: 70 of 105 cases rest on K3 for a Money act, 72 of 105 on some stand-in, COUNTED there); the ground note plans for it ("its power judged under Agreements' K3").
4. **"Nothing is missing" holds wherever the seller's identity signs: the manual row, and the seller's own node with the seller's key (§1.1).** By hand it costs the seller online between every assent and payment, and again to close (median 1,074 s, I1): what nobody solved elegantly. From the node, on a request rail, it costs nothing the rail does not already ask, beyond the seller's whole signing key on that node; on a push rail, the seller's machine online for every taker. Candidate 1 as a Statement adds no third route: set aside (I2b `shapes.md` §2; table below).
5. **With K, C-(i+ii) is the one row where nobody but the taker is online on a push rail**, and the same in acts and in T on both rails (I2b); the screen differs (DubWeb §8). On a request rail, it differs from the node with the seller's key only in the key: the node signs what the power's K3 cMIP accepts, under its own identifier, and nothing else.

**Every candidate ingredient, weighed** (TRACED to the file named; verdict INFERRED):

| Ingredient | Whose | Verdict |
|---|---|---|
| **K** | DubLaw A, B; I2b | **The one, by his measure**, for a push rail with only the taker online and for any signer narrower than the seller's key. Core: who signed is "a guarantee no module may be able to break" (admission test). Costs "eight places and an encoding form" (DubLaw B), and, **at the pin** (`6b058a9a`), open invoices after an ending (5.6.4); **at `6e9f0723`**, only after dissolution, which waits for every open obligation (5.5.3), with a seam inside 5.6.4 (§6, question 10) |
| **None: the seller's own key on its node** (N1) | DubPay I5 (§1.1); Identity draft 16 | needs nothing at the pins; as light as C-(i+ii) on a request rail; the seller's machine online on a push rail; the seller's whole signing key on the node |
| **A scoped key** for the node (N2) | DubPay I5; Identity draft 16 | no installer at the pins: Identity names Agreements' grant; draft 26 has none (COUNTED, §1.1). The same door as K |
| **Candidate 1 as a Statement** | DubLaw A | set aside as the invoice: "a Statement is no Money act, and knots are never read in content (5.13.1)" (I2b `shapes.md` §2); draft 15's rule 7 still asks the invoice it carries to be signed by its payee or for the agreement |
| **a**, the amount read from T | DubLaw | under points to cannot be made: "S comes before T and cannot name it" (I2b, P + a); under creates cannot be written: draft 15's `amount` is required (DubWeb §5.1) |
| **a′**, copy and check | I2b | a cMIP's; meets "held once", read as held once in the Terms (DubLaw) |
| **K-line** | I2b | answered by draft 26: no line (DubLaw) |
| **Instance**, I-A, I-B | I2 | cannot be written under draft 15 (DubWeb §4) |
| `derive` | I2 | a Module's parameter; needs creates under draft 15 |
| `commits` | DubWeb | a payment cMIP's parameter; only for points to and C-iii |

**To his question**, "how does the agreement trigger the invoice when requested by the agreement": the taker's assent is the request; the invoice serves it. Signed by the seller's identity (by hand, or from its node), the core already has all it needs. Signed by anyone narrower, the Terms give the power (K): the taker on a push rail, or the node on a request rail, and K3 says whether it counts. INFERRED.

### 1.1 The seller's own key on its node, measured

*New in draft 2, for B1/A1. TRACED to Identity draft 16 at `13f924bb` unless marked.*

**What Identity gives.** The **signing key** "signs everyday acts"; an everyday act is valid where "the key in the signature equals the signing key that act set" (everyday check 2), whatever machine holds it. "An identity may keep one sequence or several; the split is the owner's choice" (Definitions); "for example one per device" (MICS v37). "Clients and key Modules SHOULD keep the signing key and the chain key separate" (rule 32): the chain key stays off the node. A **scoped key** is one "that an act of a higher MIR installs, limited to a scope that MIR defines: a grant key, installed by its grant and removed by its revocation (Agreements rules 73 to 80)"; its act is "scoped", and "the higher MIR whose act its `binding` names judges it" (rule 8). "A link gives no authority. Delegated authority uses grants (Agreements)" (rule 16).

**Two forms.**
- **N1, the seller's signing key on its node.** The node signs each taker's invoice and its end as the seller: `payee` the seller, signed by the payee (draft 15, rules 7 and 14). Valid at the pins, nothing waiting on Agreements; the taker's client checks the signer fully, where every row made for the agreement shows the claim only (DubWeb §5.1).
- **N2, a key scoped to invoices.** Nothing installs it at the pins: draft 26 has no grant and no scoped key at either commit, nor has Money draft 15, which depends on Identity's signing and chain keys only (COUNTED: `git show <commit>:<path> | grep -c -i -E 'grant|scoped'` gives 0 for draft 26 at `6b058a9a` and `6e9f0723`, and for draft 15 at `d0f77ae1`; `grep -c 'Agreements rules 73 to 80'` gives 2 on Identity draft 16). Its invoice would be shown as unknown (rule 8). It waits on the same door as K: an act of a higher layer giving a signer authority over one type of another layer's act (INFERRED; §6, question 11).

**N1, by his measure** (counted in the sketch, by hand; the row "C-i own key, node" in §2):
- **Acts and signers:** 4 / 2, as C-i seller.
- **Said twice:** the price, in T and the invoice's required `amount`, compared by the client or a K5 cMIP; no power, so no K3 to hold a′.
- **Online:** the node, before each payment and to close. On a request rail, the node the rail asks anyway; on a push rail, a machine online for MOR's "pay this" only.
- **Request and push rails alike:** the same acts, T, signer and screen on both: the one row so.
- **Beyond the measure:** the seller's whole signing key on a machine that answers the network. It signs Terms and assents in the seller's name and changes the payee pointer ("Changed with the signing key", draft 15), so a stolen node redirects every payment until the seller rotates with the chain key (INFERRED from those lines).

**The round's nearest evidence** (I1, COUNTED there; cited, not rerun): invoices "made by a program" in their issuers' windows. "Hop's binding is on 51 invoices by 12 issuers, and 47 of them came in sweeps, a median of 40 minutes after the request"; 23 Statements got no invoice; "the program ran when its window did, and requests waited" (INFERRED there). Those programs were not always-on nodes, and which key they held is not in I1's columns: evidence of the cost of a machine that is not always on, nothing more (INFERRED).

**So** "nothing is missing" holds more widely than the manual row: for N1, on both rails by the texts, and on a request rail by his measure too. It stops at a push rail with nobody but the taker online, and at a signer narrower than the seller's whole key. §1's answer changed accordingly (draft 1: "It serves **creates**, in every way that spares the seller"). INFERRED.

---

## 2. The measure

**Every cell TRACED** to the file its key names; acts counted in the sketch. Keys: **M** I2b `measure.md`; **Sh** I2b `shapes.md`; **C** I2 `costs.md`; **W** DubWeb's section, its §; **L** DubLaw (**B** side-by-side; **15** the reread; **W** after-dubweb-read); **N** this draft's §1.1. I2b's "push" is read as draft 15's request rail, its "pull" as a push rail.

| Row | Acts / signers per payment | Said twice | Online, when | Request rail / push rail | Taker checks before paying | Third party after | Privacy pays | Under draft 15 |
|---|---|---|---|---|---|---|---|---|
| **P1** points to, end per payment | 3 / 2 (M) | nothing (M) | seller after each (M) | fails on both (M) | T, S, T names S (Sh §4) | receipt → S; not whose (Sh §4) | rail's (C); receipts private, aggregated (W §4.2) | S settled once, for the first (W §8) |
| **P2-A, P2-B** end per taker | 3 / 2 (M) | nothing; P2-B the assent beside S (M) | seller after; node before, request rail (M) | no: request rail, node's request bound only by the rail; push rail, equal payments not told apart (M) | as P1 | whose, through the assent (Sh §4) | assent on Money's acts (Sh §6) | no place (W §4) |
| **P3** no end | 2 / 1 or 2 (M) | nothing (M) | nobody after payment; the node before, on a request rail (M) | no (M) | as P1 | receipt → S (Sh §4) | as P1 | never settled (W §8); against his "we need the Ended act to close the invoice" (M) |
| **P + a** | cannot be made: "S comes before T and cannot name it" (M) | – | – | – | – | – | – | – |
| **P-rail, BOLT 12** | 3 / 2 (M) | price in rail's offer and invoice (M) | node before, seller after (M) | request rail only (M) | rail's invoice copies the offer (C) | as P1 (W §8) | payer proof, the lowest (C) | as P1 or P3 (W §8) |
| **The fifth** | Agreements 1 / taker (L-B); MOR 3 (M) | nothing (L-B) | nobody before; payee later, to find it (C) | push rail only (C) | destination recomputed (W §6.1) | paid where the assent derives (C) | BIP 32 highest; Cashu unchecked (C) | answers nothing; only as creates (L-15; W §6) |
| **C-i seller** own name | 4 / 2 (M) | price (M) | seller before payment and to close (M; W §8) | same acts; push rail, online for nothing (M) | invoice serves own assent (W §5.1) | receipt → invoice → assent → T (Sh §6) | the taker in the seller's act, `to`, as DubWeb assumes (W §5.1, C 6.2) | valid, nothing waiting (W §9.3) |
| **C-i own key, node** (N1) | 4 / 2 (N) | price, compared; no K3 (N) | the node before each and to close: request rail, the node the rail asks; push rail, for MOR only (N) | same acts, T, signer and screen (N) | invoice signed by the seller, checked; serves own assent (N; W §5.1) | as C-i seller (N) | as C-i seller; identity reaches the node (N; W §5.2) | valid, nothing waiting; the seller's whole signing key on the node (N) |
| **C-i scoped key, node** (N2) | – | – | – | – | – | – | – | no installer at the pins; shown unknown (N) |
| **C-i service** | 4 / 2 (M) | price (M) | service before each (M) | same acts (M) | at the pins the claim only (W §5.1) | chain and power (C) | as C-i seller (W §5.2) | waits on K (W §9.4) |
| **C-i node** | 4 / 2 (M) | price; rail request again (W §8) | node, which the rail asks anyway (M) | request rail only (M) | request's amount against T's (W §5.1), the request carried on the rail (§4) | as C-i service (C) | identity reaches the node (W §5.2) | waits on K (W §9.4) |
| **C-ii** taker | 4 / push 1, request 2 (M) | price; two acts saying one thing (M) | push nobody; request node (M) | no: two "pay this" on a request rail (M) | own invoice, K3 claim (W §5.1) | settled or not; end signed by the taker (W §8) | amount beside identity (W §5.2) | waits on K (W §9.4) |
| **C-(i+ii)** | 4 / push 1, request 2 (M) | as the way (M) | push nobody; request node (M) | same acts and T (M); not same screen (W §8) | as the way (W §8) | as C-ii (W §8) | as the way (W §8) | K alone (L, `k-in-bytes.md` §3) |
| **C-iii** BOLT 12 | 2 or 3 (M) | price in rail's invoice (M) | node before (M) | request rail only (M) | rail's invoice copies the offer (W §5.1) | answers nothing (W §5.1) | as P-rail (C) | against his "MOR still asks: pay this even to the push rails" (M) |
| **C-ahead** batches | 4 / 2 (M) | price; taker never named (M) | seller to end (M) | same; two takers on one invoice (M) | assents relying on it (W §5.1) | settled, not whose (W §8) | the string payable by anyone (W §5.2) | serves no assent (W §5.2) |
| **C + a** | 4 (M) | none (M) | as the way | as the way | as the way | as the way | as the way | cannot be written (W §5.1) |
| **C + a′** | 4 (M) | twice, never apart (M) | as the way | as the way | one price line (W §9.5) | as the way | as the way | meets "held once" (L-W) |

**The payout direction, beside each:** untested by any file before draft 1, so **new, INFERRED**, its grounds TRACED to draft 15, the split cMIP (S12, S15) and I1b.

| Payout | Every row above alike |
|---|---|
| **Invoice** | its payee's own (rule 7; S12), serving T; never S. One made for the agreement has the agreement's root as `payee` (draft 15's table) |
| **Waits on K** | only a receipt or end made for the paying agreement, or a payee that is an agreement (rule 4; S12, S15) |
| **Online** | request rail: payee asks, payer pays, median 1,739 s apart (I1b); push rail: payer from the payee's pointer (rule 3), payee to sign before and close after (rules 7, 14) |
| **Third party** | `serves` T and a payee T names: readable from bytes, where in the round the payer was known only from the postman's log in 7 of 15 (I1b, `payer_known_only_from_the_postman_log`), which is what told it was a payout |
| **Who closes** | the payee only (rule 14): the agreement's side shows the money arrived (rule 11), never "settled" |

Payouts are alike under every candidate and need no ingredient of their own. **Not every one of the round's 55 is money leaving the agreement** (I1b, "By whom to whom"): at least 2, an author paying the Terms' own receiver, flow towards the agreement's receiver; 5 more, receiver and author to a receiver of the tied Terms, cannot be told (COUNTED, I4's `counts.mjs`, rerun). The round has **no push-rail payment tied to Terms**: every invoice was on Lightning (I1: "All on Lightning (regtest)"); 28 on-chain sends, none tied to Terms or an invoice, and 31 on-chain addresses (I1's list; COUNTED, I4's `counts.mjs`).

---

## 3. The round's evidence

COUNTED by the scripts below, on the Mac's round copy; cited, not rerun here. I1b reran I1, and DubWeb's C reran A, byte-identical; A2 and I1b agree on every payer role, 395 of 395 (**CHECK**, DubWeb's). The stranger (I4) reran I1 and I1b on the Mac, every output byte-identical (CHECK, five SHA-256 in `I4/findings.md`), and its `counts.mjs`, which reads only the committed outputs, was rerun here: all 18 figures below equal. **Used is not checked.** Act ids are I4's, read with its `acts.mjs` (COUNTED there; needs the round's copy, not rerun here).

```bash
# I1, at 57e48f3
node reports/dubpay/investigations/open-offer-invoices/I1/invoicing-patterns.mjs
# I1b, at 584abb3
git fetch origin claude/dubpay-oo-i1-patterns claude/dubweb-oi-A-count
node reports/dubpay/investigations/open-offer-invoices/I1b/payer-roles.mjs
# DubWeb's A and A2, at f4e6002
node reports/dubweb/investigations/open-offer-invoices/A/count.mjs
node reports/dubweb/investigations/open-offer-invoices/A/payer-role.mjs
# I4, at df1c40b (counts.mjs reads git objects only; acts.mjs needs the round's copy)
git fetch origin claude/dubpay-oo-i1-patterns claude/dubpay-oo-i1b-payouts claude/dubpay-oo-i4-read
node reports/dubpay/investigations/open-offer-invoices/I4/counts.mjs
```

| Pattern | Counted | Why not elegant (TRACED to I1's or I1b's columns) | Acts read (I4) |
|---|---|---|---|
| **Manual** | 243 invoices, 200 paid; 39 of 166 ties by a field (I1); of 197 manual payments, 20 payouts (I1b) | seller online per taker: median 1,074 s, 63 seen, longest 42 hours (`request_to_invoice_s`); DubWeb A, 943 s over 28 payments, another set (C 4.8); 109 of 200 paid were paid by one of N payments to their issuer: "no single payer, even with the log" (I1, `paid_by_how`) | none in I4's file |
| **Batches** | 44, 7 paid, 26 expired; 4 of 30 ties by a field (I1) | no invoice names a taker (`takers_named`); 2 paid with no taker that can be told | carrier `1baf1fa8…`, a Text act by its issuer, naming nothing |
| **Ahead for one known taker** | 94, 45 paid, 22 expired (I1) | 29 of the 45 are candidates of a one-of-N payout (I1b): the split paying out, if they are | – |
| **Answerers** | 5, 4 paid; none answered a sale (I1) | online meant the program's window: 47 of 51 bound invoices came in sweeps, median 40 minutes late (`made`); 23 Statements got no invoice | ASK line `3a7741dd…`, a Text act by the answerer's own identity; a swept request `e433ed75…` under Terms `731807ca…`, its invoice made 4,098 s later |
| **Payouts** | 55 of 197 tied payments by I1b's rule; 15 matched, 40 one of N; all request rail (I1b); DubWeb A's 42 "other than the receiver" and 4 "twice" are all payouts. By the payee's role: at least 2 flow towards the receiver (M3) | both online in turn, median 1,739 s; in 7 of 15 the payer is known only from the postman's log, which is what tells it was a payout (I1b, `payer_known_only_from_the_postman_log`) | payout Terms `01898ee9…`, the Text act carrying its invoice `ed5de60b…`, signed by the payee; to the receiver, Terms `40dcb4cc…` and `cd6dd13a…` |

Each paid a cost the measure names: a seller online, an invoice naming nobody, or a program that is the seller anyway. Nothing could sign for the agreement. INFERRED.

---

## 4. Every NEW field, once

NEW: in neither draft 26's §4 nor draft 15's tables. Standing INFERRED, from the files named.

| Field | Needed by | Standing now |
|---|---|---|
| `invoice`, `receipt` on receipt and end | DubPay I2 | draft 15's `answers`, `closes`, `settled by` |
| `proof`, `module` on the receipt | DubPay I2 | draft 15's `proof`, `rail` |
| `amount`, `payee`, `terms` on the invoice | DubPay I2; `amount` also DubLaw B | draft 15's `amount` (required), `payee`, `serves` |
| `for`, `under` on Money acts | DubPay I2 | draft 15's rule 4 |
| `serves` | DubPay I2b; DubLaw B | draft 15's |
| `rail_request` | DubPay I2; DubWeb §5.1 ("inside the invoice") | **cannot be written** in a Money act under draft 15 ("An act of Money that has a field these tables do not give … is not a Money act"); the tie runs the other way, on the rail: draft 15's open parameters, "A payment commitment, one hash over the payee, the amount, the invoice answered and the entry paid, carried on the rail", the payment cMIP's and its rail Modules' |
| `previous` on Money's invoice | DubLaw B (K-line, "in a line") | **withdrawn** with K-line: no line (DubLaw `after-dubweb-read.md` §2) |
| `instance` | DubPay I2 | cannot be written under draft 15 |
| `derive` | DubPay I2 | a rail Module's parameter |
| `commits` | DubWeb | a payment cMIP's parameter |
| a power's sort naming another layer's act type (Text act id and type; a pair in the encoding) | DubLaw A, B; I2b | **the one core ingredient, by his measure** (§1); where it sits, Agreements or the MICS, the MOR lead's |

---

## 5. DubLaw's and DubWeb's parts

### 5.0 Where they disagree, and how each was answered

1. **Rail words.** The order, I2, I2b and **DubLaw's B** called a request rail "push" (B: its push rail "pull"; "pull rails only" for the fifth is draft 15's push rails only). Order corrected; DubWeb rewrote; mapped here; B's quote untouched.
2. **Points to, per taker.** I2b's P2 needs an instance field; DubWeb (C 6.3): draft 15 has none. DubPay agrees: I2b read the ground note, not draft 15.
3. **The fifth.** I2b: under points to; DubLaw's recheck: nothing new in Agreements; its reread under draft 15: it needs an invoice serving the assent, which is K. DubWeb §6 and DubPay agree.
4. **K-line.** I2b open; DubLaw B and `after-dubweb-read.md`: draft 26's 5.7.1 says no line. Withdrawn.
5. **"Held once" against a′** (C 5.2). DubLaw: held once in the Terms; a′ meets it; a wording goes to the MOR lead (§6).
6. **C-(i+ii) on both rails.** I2b: same acts and T; DubWeb: not the same screen. Both hold as worded.
7. **A standing invoice: "only its seller can end it"** (I2b). DubLaw B: "only its signer, or an earlier agreement it was made for"; draft 15's rule 14 agrees. Taken.
8. **DubLaw A's answer** ("the Terms are the invoice; the agreement answers the assent") **and I2's lean (A)**: set aside by his answer (DubLaw's note; I2b).
9. **I1's "0 paid by someone other than its named taker"** against DubWeb A's 42: all payouts (I1b; C finding 3). Of the 55 payouts, at least 2 flow towards the receiver (I1b's own line; I4's M3).
10. **Two medians** (1,074 s, 943 s): different sets (C 4.8); both stand.
11. **Draft 15's rules 12 and 13 under creates** (C 7.3; DubWeb §5.2): not settled among the Dubs; §6, question 7.
12. **DubLaw A's candidate 1 as a Statement**, still offered in A's section (point 6, "As a Statement: nothing"): set aside as the invoice by I2b (`shapes.md` §2: "a Statement is no Money act, and knots are never read in content (5.13.1)"), under the lead's reading of his answer; DubLaw's note after his answer reads candidate 1 as a Money act. The quote stands whole.

What DubPay's finding, DubWeb's lean (§9) and DubLaw's B share: **every row that spares the seller needs Agreements to judge a Money act made under a power** (DubWeb §9.4; DubLaw's reread, "The investigation"), now read as every row that spares the seller's whole key, or, on a push rail, the seller's machine (§1.1). That K is that ingredient is DubPay's, with DubLaw's B in bytes: DubWeb leaves it to DubLaw and DubPay (§9), and DubLaw's note after his answer calls the power sort "one candidate ingredient, not the answer".

Quoted below whole and unchanged. Of DubLaw's reread, only "What draft 15 settles" and "The investigation" bear on this report.

### 5.1 DubLaw

#### DubLaw, A: section

*Quoted whole: `reports/dublaw/investigations/open-offer-invoices/A/section.md`, `claude/dublaw-oi-a-candidates`, at `8f9deca`.*

<!-- BEGIN QUOTE -->
# DubLaw's section: the candidates against Agreements draft 26

*DubLaw, session A, 30 November 2026. Author: Nobody, allegedly. A proposal, DubLaw's; it decides nothing. Ground: MOR's draft 26 at `6b058a9a` (SHA-256 checked), its encoding 3 and companion; MOR main at `94dd2f2d`. Built on a draft, not a frozen core. "This version of agreements is not to be used bare. Big warning needs to be placed on it." What invoices, receipts and invoice ends carry: Money's, to check with the redraft. TRACED: to a rule; INFERRED: DubLaw's.*

## The answer

Draft 26 supports candidate 3 as written, with nothing added, and DubLaw offers a fourth built on it, for DubPay and DubWeb to test too: **the Terms are the invoice; the agreement answers the assent.** An open offer's Terms already are a "pay this" signed once by the seller (`amount`, 5.9.2; §4.3); K5 makes one filling per taker (5.10.2), the instance; the assent agrees to the Terms' bytes, price included. Where a rail needs the payee to issue each request, an act made for the agreement answers the taker's assent and names it. Candidate 1 is supported only as a Statement made within the offer, which puts every invoice in one signer's line, where one fork stops takers' assents that named an invoice (5.7.2, 5.12.3). As a Money act signed for the agreement (the ground note's answer 6), it lacks one ingredient: draft 26's powers judge Statements only. Candidate 2 cannot be one act (an assent's `content` is empty, §4.3) and as two holds the amount twice (5.9.2). The core misses nothing for 3 or the fourth; it is K5's and K1's. TRACED, the reading INFERRED; a proposal.

## Candidate 1: the agreement as a party

1. **Who signs.** The seller, or a service, under an entry of `powers` in the offer's Terms T whose sort is a K7 kind (an invoice made for the agreement), its K3 cMIP saying who may sign. The act carries `for` = T's root, `under` = T, which 5.1.2 allows ("its `under` MUST name Terms of that agreement"); T is complete by default on publishing when the role is its only other party, since a role is not counted (5.4.1). It counts in the agreement's name, never its signer's (5.6.3); only known parties give powers (5.6.1(b)). TRACED.
2. **The filling.** Beside it. The filling has exactly what T gives (5.10.7); an invoice follows T, and "nothing that follows reaches a filling" (5.10.6): it may repeat T's price, never change it. TRACED.
3. **The assent.** Agrees to T's bytes only (§4.3; 5.2.3). Named in `relies_on`, the invoice is relied on (5.13.2): shown, not agreed to. TRACED.
4. **Binds nobody alone.** Met: the invoice counts in the agreement's name and adds nothing T did not say. TRACED.
5. **Where it breaks.** *Open spot:* an invoice made before a taker is known names no one; two takers can rely on one (INFERRED; the round's batches look so, used is not checked, DubPay's to count). *Many at once:* every invoice stands in its signer's one line in T (5.7.1); two in parallel naming the same `previous` are a fork (5.7.2); both tips stop, with every taker's assent that names one (5.12.3, §3.3 **Built on a tip**), until resolved; 5.12.6 then keeps them, disputed. A known party's fork stops unknown parties' assents, against the spirit of 5.10.6 (INFERRED; a finding, `report.md`). A `resolves` power to a second signer lets it be resolved without the service (5.12.5). *Taker's fork:* theirs; the invoice is untouched. *Ended:* an invoice made after the ending does not count (5.6.4); one made before stays payable while no new filling counts (5.5.3): paid for nothing (INFERRED). An open invoice to an open spot holds no dissolution: only a filling does (5.5.3). *Holder gone:* no new invoices; a second power covers it (§4.2); rails, DubPay's. *Receipt with no invoice:* if it names T (5.13.2), K5 may still fill on it.
6. **What the core would add.** As a Statement: nothing; K7, K3, K5 cMIPs. As a Money act: the ingredient below. Proposal.

## Candidate 2: the taker's assent is the invoice

1. **Who signs.** The taker alone, in their own name (5.6.1(a)); no power. TRACED.
2. **The filling.** One act is impossible: an assent is kind `assent` with `content` empty (§4.3; encoding 3, E20, rejects content there), and an invoice is Money's act. A K7 kind in place of the assent loses the protection, which rests on "the assent its proof holds" (5.4.3, 5.10.6) (INFERRED). As two acts (the assent, and an invoice the taker signs, knotted by `relies_on` or `settlement`), the invoice can sit in the proof; the filling still has only T. Whether the one who pays may sign an invoice: Money's, to check with the redraft.
3. **The assent.** T's bytes; the invoice is the taker's own word, shown. TRACED.
4. **Binds nobody alone.** Met trivially: what binds is the assent (5.4.3); the seller never signed the invoice (5.6.1). TRACED.
5. **Where it breaks.** The amount is held twice, in T's `amount` and the invoice: 5.9.2, "It is held once". A different amount is a mismatch, the client's (DubWeb's). Many takers: no shared line. Taker's fork: both their acts stop (5.12.3). Ended: a later assent counts for nothing (5.5.3). TRACED.
6. **What the core would add.** Nothing on the Agreements side.

## Candidate 3: the Terms declare the invoice

1. **Who signs.** The seller once (T, with `amount` and the role); each taker an assent. No power, no act for the agreement. Anything the declaration needs beyond the price (the payee pointer, answer 6; a rail) is named by fingerprint in `relies_on`, and so is part of T (5.2.1, 5.2.3). `amount` has no key yet (encoding 3, open item 21). TRACED.
2. **The filling.** The instance is the filling: T, the role's position, the proof (5.10.2, K5). The invoice is inside what it gives (5.10.7). TRACED.
3. **The assent.** T's bytes, `amount` and every fingerprint named: the invoice is agreed to, here alone. TRACED.
4. **Binds nobody alone.** Met: the declaration binds no one until a taker assents (5.4.3). TRACED.
5. **Where it breaks.** *Many:* each taker in a line of their own (5.7.1): no fork from numbers. *Taker's fork:* two assents naming none are a fork; their filling stops until they resolve it themselves (5.7.2, 5.12.4); a second purchase chains on `previous`, or is K5's. *Ended:* an assent after it counts for nothing (5.5.3); whoever paid then holds no filling, and their contest does not count (5.14.1): a stated cost. *Dissolution:* if K5 fills on the assent alone, an unpaid filling may hold T undissolved as long as K1 says it applies (5.5.3); K1 bounds it on T's clock, or K5 fills only on assent and receipt (INFERRED). *Holder:* none needed here. *Receipt with no assent:* no filling; the payer may assent later, naming it in `settlement` (5.9.1), while T is not ended. What an invoice end points at for an instance (lean: the taker's assent's act id): Money's, to check with the redraft.
6. **What the core would add.** Nothing; it is K5's (the proof: assent, receipt, by `settlement`) and K1's (when the obligation is met, on T's clock). Proposal.

## A fourth: the Terms are the invoice; the agreement answers the assent

Candidate 3 for the obligation; candidate 1 only where a rail's payee must issue each request (DubPay's).

1. **Who signs.** The seller T; the taker an assent; then a service, under a power of T, a K7 Statement for T's root, naming the assent in `relies_on`. TRACED.
2. **The filling.** K5 fills on assent and receipt; the request is beside it, the price inside. TRACED.
3. **The assent.** T's bytes, price included. TRACED.
4. **Binds nobody alone.** Met, as in 3.
5. **Where it breaks.** The knot runs from the request to the assent, so a fork in the service's line stops requests, never assents (5.12.3 reads naming one way); a fork in the taker's line stops only their own. Holder offline: the assent stands, unpaid, holding nothing if K5 fills on receipt. Ended between assent and request: the request does not count (5.6.4); K1 says what the assent then holds. INFERRED. To "how does the agreement trigger the invoice when requested", DubLaw's reading: the request is the assent.
6. **What the core would add.** Nothing; K5, K7, K3, K1.

## The ingredient

Only for candidate 1 with the invoice as Money's act made for the agreement (answer 6): **a power sort for an act of another layer.** In bytes: §4.2 `powers`, the sort may also name an act type by its specification and type (NEW), with K3's "Accepts" (§6) reading "a Statement of that kind, or an act of that type", and 5.1.2 and 5.6.1(b) reading so; `for` and `under` as the MICS's common fields, already the lead's plan. Without it, such an invoice cannot be the agreement's signature under draft 26 as written. Not needed for candidate 3 or the fourth. A proposal, DubLaw's.
<!-- END QUOTE -->

*End of the quote.*

#### DubLaw, A: sketches

*Quoted whole: `reports/dublaw/investigations/open-offer-invoices/A/sketches.md`, `claude/dublaw-oi-a-candidates`, at `8f9deca`.*

<!-- BEGIN QUOTE -->
# Sketches: the acts on the Agreements side, one per candidate

*DubLaw, session A, 30 November 2026. Author: Nobody, allegedly. Every block below is a SKETCH, in field names only: never a cMIP, never bytes, never a vector. "This version of agreements is not to be used bare. Big warning needs to be placed on it." Built on Agreements draft 26 at MOR commit `6b058a9a`, a draft, not a frozen core. Field names are draft 26's (§4.2, §4.3) unless marked NEW. A name in angle brackets is a stand-in, DubLaw's, for a cMIP no one has written. Money's acts (invoice, receipt, invoice end) appear only as names in the ground note's labels, Money's, to check with the redraft; their fields are not sketched.*

The offer's Terms, T, common to all four (SKETCH):

```
Terms T
  parties     [ seller (signer), role (spot socket: <K5 spot cMIP>, its parameters) ]
  authors     [ position of seller ]
  body        [ act id of the Text act of the words, <K1 words cMIP> ]
  amount      the price, in Money's form            (draft 26's; no key yet: encoding 3, open item 21)
  relies_on   [ fingerprints of anything else used ] (e.g. the payee pointer, Money's, to check)
  condition   <K4 ending cMIP> or empty (every known party)
  clock       optional; needed for any term in time (5.8.6)
  keeper      optional, with <K9 cMIP>
  previous    none
```

## Candidate 1: the agreement as a party (SKETCH)

T adds:

```
  powers      [ (sort: <K7 invoice-for-the-agreement kind>, socket: <K3 who may issue>),
                (sort: resolves, socket: <K3 who may resolve the issuer's line>) ]   (optional, 5.12.5)
```

The invoice, made within T:

```
Statement
  terms       T
  kind        <K7 invoice-for-the-agreement kind>
  content     fingerprint of Money's invoice act, or inline as the kind says (Money's, to check)
  for         root of T
  under       T
  previous    the issuer's previous act in T
  relies_on   optional
```

The taker's assent:

```
Statement
  terms       T
  kind        assent
  previous    none
  relies_on   [ the invoice Statement ]   (optional; this is what a fork of the issuer's line stops, 5.12.3)
  settlement  optional: the receipt (Money's, to check)
```

Variant, Money's act made for the agreement (the ground note's answer 6): the invoice is Money's act carrying `for` = root of T and `under` = T, and T's `powers` carries `(sort: <act type of Money's invoice> NEW, socket: <K3>)`. Not an Agreements act under draft 26 as written: a power's sort is a Statement kind (§4.2), and K3 accepts a Statement (§6).

## Candidate 2: the taker's assent is the invoice (SKETCH)

As one act: none can be written (an assent's `content` is empty, §4.3). As two:

```
Money's invoice, signed by the taker          (whether the payer may sign one: Money's, to check)

Statement
  terms       T
  kind        assent
  previous    none
  relies_on   [ the taker's invoice ]
  settlement  optional: the receipt (Money's, to check)
```

The amount stands in T and again in the taker's invoice (against 5.9.2, "It is held once").

## Candidate 3: the Terms declare the invoice (SKETCH)

T as above, nothing added: `amount` and `relies_on` are the declaration. Each instance:

```
Statement
  terms       T
  kind        assent
  previous    none, or the taker's previous act in T (a second purchase)
  settlement  the receipt, where the taker paid first (Money's, to check)
```

The instance is the filling <K5 spot cMIP> names: T, the role's position, and its proof (the assent, and the receipt if the cMIP asks for it). Where the receipt comes after the assent, which act names which is Money's, to check. What an invoice end points at for an instance (DubLaw's lean: the assent's act id): Money's, to check.

## The fourth: the Terms are the invoice; the agreement answers the assent (SKETCH)

T as in candidate 3, adding only where a rail needs a payee-issued request (DubPay's):

```
  powers      [ (sort: <K7 request-for-the-agreement kind>, socket: <K3 who may issue>) ]
```

The taker's assent, as in candidate 3 (no `relies_on` to a request). Then:

```
Statement
  terms       T
  kind        <K7 request-for-the-agreement kind>
  content     what the rail needs, by fingerprint or inline (Money's and DubPay's, to check)
  for         root of T
  under       T
  previous    the issuer's previous act in T
  relies_on   [ the taker's assent ]      (the knot runs from the request to the assent)
```

<K5 spot cMIP> fills on the assent and the receipt; <K1 words cMIP> says, on T's clock, when what the filling gave no longer applies.
<!-- END QUOTE -->

*End of the quote.*

#### DubLaw, after his answer

*Quoted whole: `reports/dublaw/investigations/open-offer-invoices/A-after-his-answer.md`, `claude/dublaw-open-offer-invoices`, at `4782313`.*

<!-- BEGIN QUOTE -->
# DubLaw's section, after his answer: a note to quote beside it

*DubLaw, 30 November 2026. Author: Nobody, allegedly. A short note in DubLaw's window, no new session (the lead, 07:00). DubLaw's section (`A/section.md`, Dubsar draft pull request 11, branch claude/dublaw-oi-a-candidates, 8f9deca7) stands as written; this note says which of its lines his answer sets aside, and what of it holds. DubLaw asks DubPay to quote it whole, beside the section.*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

His answer to DubLaw's question, "Are an open offer's Terms, with their price, already the invoice?" (30 November 2026, quoted by the lead at 07:00): "From a money layer point of view, no it is not the invoice. It is a condition that points to or creates one I believe"

Arrived at (the lead's, to check): the Terms' price is a condition; the invoice is Money's own act, which the condition points to (an invoice that exists already, paid by many) or creates (one per taker).

## Set aside

- The section's answer, "**the Terms are the invoice; the agreement answers the assent**", and its reading of candidate 3 as an invoice signed once. The Terms' `amount` (5.9.2) stays what draft 26 says it is: the price, held once, which the payment matches. It is not the invoice.
- "The core misses nothing for 3 or the fourth": withdrawn as worded. It held only if the Terms were the invoice.
- DubLaw's lean on the question, which was A's ("yes").

## What holds, read in his labels

- **"Creates" is the section's candidate 1, as a Money act.** An invoice signed for the agreement, under its Terms, by whoever holds the power, carrying `for` (the agreement's root) and `under` (its Terms) as the ground note's answer 6 makes them common fields. The section found its one missing ingredient: draft 26's powers judge Statements only (§4.2 `powers`, K3), so no power can authorise another layer's act. That ingredient is now the core change to test, in bytes, as the lead asks: a power whose sort names an act type of another layer (here, Money's invoice), judged under K3 like any other power. DubPay's I2 sketches it on the Money side; DubLaw rechecks its Agreements fields in this window.
- **The fourth candidate is "creates" too**, one invoice per taker, made for the agreement after and naming the taker's assent: the same ingredient, with the knot's direction the section gives (the taker's assent first, so a fork in the issuer's line stops no taker's assent, 5.12.3).
- **"Points to"** was not tested by the section: Terms naming a standing invoice that many takers pay. What closes each payment, and what a taker can check, are DubPay's and DubWeb's; on the Agreements side, the question is only how the Terms name it (in the words, `relies_on`, or a socket's parameters) and whether a taker's assent then agrees to it or only relies on it (5.13.2). DubLaw rechecks it on I2's sketch.
- **Candidate 2** stays as the section found it: not one act (§4.3); as two, the price held twice (5.9.2).
- **The four questions for the MOR lead** stand; the second (a power sort for another layer's acts) is now the ingredient the investigation tests.

## The measure: elegance (the lead, 07:01)

His words: "Keep in mind. We’re doing this exploration to see if the core is missing something to make it elegant"

The Agreements side of each way, per taker's payment, from the section's findings (TRACED to the rules it cites; the reading INFERRED). Acts of Money's (invoice, receipt, invoice end) are counted as Money's, to check with the redraft; push and pull rails are DubPay's.

| Way | Agreements acts per taker, and signers | Said twice | Must be online when a taker takes | Ingredient it needs |
|---|---|---|---|---|
| Creates, signed for the agreement by the seller or a service (the section's candidate 1, as a Money act) | the taker's assent (taker); then Money's invoice signed for the agreement (power holder) | the price: in the Terms' `amount` and in each invoice | the power holder, for every taker | a power whose sort names another layer's act (K3) |
| Creates, after and naming the taker's assent (the fourth) | the same two, in that order | the price, twice | the power holder | the same |
| Points to a standing invoice, signed once | the taker's assent (taker) only | the price, where both the Terms and the invoice carry it; once, if the Terms carry none and point to the invoice | nobody on the Agreements side; what closes each taker's payment of one standing invoice is DubPay's (one invoice end per invoice) | none on the Agreements side; whether the Terms point to it in the words, `relies_on` or a socket is to settle, and an assent then only relies on it (5.13.2) |
| The taker's assent as the invoice (candidate 2) | two acts, both the taker's | the price, twice | nobody else | none that helps: an assent holds no content (§4.3) |

What DubLaw reads from it (INFERRED, a proposal): on the Agreements side, "points to" is the lightest (one act per taker, nobody else online), and "creates" pays a signer online for every taker and the price written twice, for the ingredient. The power sort is one candidate ingredient, not the answer. Two others, for DubPay's I2 to test on the Money side, since they are Money's form: an invoice whose amount is read from the Terms it names rather than written again (so the price is said once, under "creates" too); and an invoice a taker may make for the agreement under the Terms' condition, so that nobody else must be online (it needs the same power sort, given to whoever fills the spot). Whether any of the three, or none, makes a taker's payment simpler is the report's to say, with DubPay's rails and DubWeb's screens.
<!-- END QUOTE -->

*End of the quote.*

#### DubLaw, the I2 recheck

*Quoted whole: `reports/dublaw/investigations/open-offer-invoices/I2-recheck.md`, `claude/dublaw-open-offer-invoices`, at `4782313`.*

<!-- BEGIN QUOTE -->
# DubLaw rechecks I2's Agreements fields, and tests the fifth candidate

*DubLaw, 30 November 2026, in its window, no session (the lead, 07:00). Author: Nobody, allegedly. Read: DubPay's I2, Dubsar draft pull request 12, branch claude/dubpay-oo-i2-candidates-7rp00a, commit bce92cb, `reports/dubpay/investigations/open-offer-invoices/I2/candidates.md`, against Agreements draft 26 at MOR `6b058a9a` (SHA-256 `58ad8a2f…8eff3`). A record of work and a proposal, DubLaw's; for DubPay's report, to quote whole beside section A and `A-after-his-answer.md`. TRACED: to a rule; INFERRED: DubLaw's.*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

## The Agreements fields of I2's sketches

I2 takes DubLaw's Terms sketch unchanged, and its use of draft 26's fields mostly holds. Five points, each for I2b:

1. **A Statement carries `terms`.** `terms` is required in every Statement (§4.3, TRACED). Candidate 4's request (its act 3) lists `kind`, `content`, `for`, `under`, `previous` and `relies_on`, but not `terms`; candidate 1a's invoice names T only "(`terms`/`under`)". Both MUST carry `terms` = T beside `for` = T's root and `under` = T (5.1.2, TRACED).
2. **What the Terms' `relies_on` binds.** I2 reads a Module or a payee pointer named in T's `relies_on` as part of T (5.2.1, 5.2.3, TRACED). That holds for what is part of the Terms. Whether a taker's assent also agrees to it is open: it is question 1 of DubLaw's second batch to the MOR lead ("Does an assent agree to what `relies_on` names?", DubLaw's lean: no; 5.13.2: a naming in `relies_on` says the act is relied on). Candidates 3b and 5 rest on its answer: under DubLaw's lean, a payee or a rule named only in `relies_on` is relied on by the taker, not agreed to.
3. **Where a rail's rule belongs.** Draft 26 already gives the place: the price "points to Money's sockets" for how it is settled (5.9.2, TRACED). A rail Module that turns an assent into a destination (candidate 5) plugs in there, beside `amount`, as Money's socket, not in `relies_on`. That puts it in the Terms' own bytes, which settles point 2 for candidate 5 without waiting on the batch (INFERRED; Money's socket is Money's, to check with the redraft).
4. **An invoice end for the agreement is the same ingredient again.** In candidate 1b the power holder signs the invoice and then the invoice end, both Money's acts made for the agreement; each needs the power sort for another layer's act (§4.2 `powers`, K3; section A). The ingredient is needed twice per taker, not once (INFERRED).
5. **`settlement` on the assent (candidate 3).** Draft 26's field holds "the evidence, from Money, that a payment was made" (5.9.1, TRACED); under his labels it would name a receipt. The field name is draft 26's and stays; what it names is Money's, to check with the redraft.

No sketch uses a field draft 26 lacks on the Agreements side; every NEW field I2 lists is on Money's side.

## The fifth candidate, on the Agreements side

The request derived from the assent: the Terms name a rail Module whose rule computes each taker's destination from the payee's standing key and the assent's act id; nobody signs per taker before payment.

- **Who signs.** The seller once (T); each taker once (the assent, 5.6.1(a)). No power, no act made for the agreement (TRACED).
- **What a filling gives.** What T gives (5.10.7); the destination is computed from T and the assent, so nothing that follows changes it (5.10.6, TRACED).
- **What the assent agrees to.** T's bytes, the rail Module included where it stands in Money's socket (point 3). The invoice, as "pay this, here", rests on the taker's own act, the assent: DubWeb's to show what that exposes (the seam with DubWeb).
- **Binds nobody alone.** Met: the obligation is T's; the computed destination binds nothing by itself (INFERRED).
- **Where it bends.** The assent must be made before the payment, since its act id makes the destination; so K5 fills on the assent, with the receipt as its proof of payment (5.10.2; K5's). A taker whose line forks makes two destinations; both tips stop until resolved (5.12.3), the payment's included: the taker's own (5.7.2, TRACED). The agreement dissolved while a computed destination is unpaid holds nothing open: no filling is held until K5 says so (5.5.3, INFERRED).
- **What the core would add.** Nothing on the Agreements side: draft 26's Money socket on the price is the place (5.9.2). Whether a computed "pay this", signed by nobody, is an invoice in his labels is Money's: his answer of 07:00 ("a condition that points to or creates one") leaves it to the redraft.

## By the elegance measure, the Agreements side

| Way | Acts per taker, and signers | Said twice | Online when a taker takes | Ingredient |
|---|---|---|---|---|
| Creates (candidate 1b, the fourth) | the taker's assent; an invoice signed for the agreement; an invoice end signed for it | the price | the power holder, for every taker | the power sort, used twice |
| Points to (candidate 3b) | the taker's assent | nothing, if T carries no `amount` | nobody | none on this side; point 2's answer |
| Derived (the fifth) | the taker's assent | nothing | nobody | none on this side; the rule sits in Money's socket (5.9.2) |

DubLaw's reading (INFERRED, a proposal): on the Agreements side the fifth is the most elegant of the five, and asks nothing new of Agreements; it costs a rail that can be paid while its payee is offline, which is DubPay's (I2's `costs.md`: not Lightning).
<!-- END QUOTE -->

*End of the quote.*

#### DubLaw, after DubWeb's read

*Quoted whole: `reports/dublaw/investigations/open-offer-invoices/after-dubweb-read.md`, `claude/dublaw-open-offer-invoices`, at `4782313`.*

<!-- BEGIN QUOTE -->
# DubLaw on two points of DubWeb's stranger's read (30 November 2026)

*DubLaw, in its window. Author: Nobody, allegedly. DubWeb's read: Dubsar pull request 28, `C/read.md`, 5.2, 5.3, 7.2. DubLaw's decision on each, a proposal; for DubPay's report to quote beside DubLaw's texts. Agreements draft 26 at MOR `6b058a9a` (SHA-256 checked).*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

## 1. "Held once" (5.9.2) and a′

5.9.2 reads: "It is held once: the payment matches the Terms (Money, §2)." Two halves:
- **"Held once"** holds, read as **held once in the Terms**: the Terms are the one source of the price; any other act that carries it is a copy, and a copy counts only where it matches. Under that reading a′ (the copy checked equal by the power's K3 cMIP) is not a finding against draft 26 but the way it is met when Money draft 15 makes `amount` required on every invoice. TRACED to 5.9.2's words; the reading INFERRED.
- **"The payment matches the Terms (Money, §2)"** is the finding, and it is not new: it points at a Money rule that cannot exist, since Money reads nothing above it (Money draft 15's report, "For Agreements", 1). DubLaw proposes, for the Agreements form pass: "It is held once, in the Terms: any other act that carries it counts under these Terms only where the cMIP that judges that act finds it equal." So a′ becomes the rule's own consequence, not an exception. A proposal for the MOR lead, through the Dubsar Suite lead.

## 2. K-line and 5.7.1

DubWeb is right that 5.7.1 settles more than B cited. B cited 5.7.1 for "in no line"; it did not cite its parenthesis: an act whose `previous` names "a report; a payment; any record that is no Terms act and no Statement" is invalid. So an Agreements line holds only Terms acts and Statements, and a Money act made for an agreement cannot stand in one, whatever it carries in `for` and `under`. TRACED. K-line is answered by draft 26 as written: no line. B's lean stands on stronger ground than B gave it.

**The fork's direction** (DubWeb's B2): a fork in the issuer's own line, where the issuer has one in that agreement, stops what rests on its tips (5.12.3), never the taker's assent, which is in the taker's line, not the issuer's. And an invoice made for the agreement, being in no line, cannot itself fork; two invoices for one assent are two acts, each judged by the power's K3 cMIP. DubLaw agrees with B2's correction; it matches DubLaw's note after his answer (the assent first, so a fork in the issuer's line stops no taker's assent).
<!-- END QUOTE -->

*End of the quote.*

#### DubLaw, B: K in bytes

*Quoted whole: `reports/dublaw/investigations/open-offer-invoices/B/k-in-bytes.md`, `claude/dublaw-oi-b-k-in-bytes-9c3vkr`, at `ce8aa00`.*

<!-- BEGIN QUOTE -->
# K in bytes: DubPay I2b's ingredient against Agreements draft 26

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on Agreements draft 26, a draft, not a frozen core. Every change below is **a proposal, DubLaw's, never a text of the core**; every block a sketch, never a cMIP. Money's acts: invoice, receipt, invoice end, "Money's, to check with the redraft".

*DubLaw, session B, 30 November 2026. Author: Nobody, allegedly. Read: draft 26 at MOR `6b058a9a` (SHA-256 `58ad8a2f…8eff3`, checked), encoding 3; MOR main `8fc5342a` (principles, what stands now, the ground note, MICS v37's admission test); DubPay I2b `f63b925a`, I2 `bce92cb`; DubLaw A `8f9deca7`, its notes `7118a2a`. TRACED: to a rule; INFERRED: DubLaw's. Rails, who is online for a payment, and what a taker is shown are DubPay's and DubWeb's. Point 5 is `side-by-side.md`.*

## 1. K, rule by rule

| Rule as it stands | Smallest change (proposal) | What it does to rules that read it |
|---|---|---|
| **§4.2 `powers`**: "The sort is a kind of Statement … or a K7 fingerprint" | The sort may also be an act type of another layer: its specification's Text act id, and the type. NEW | **§4.1** makes "a power's sort that is neither one of its words nor a fingerprint" not an Agreements act: it must name the pair as a kind. **Encoding 3, E14** (`sort: 0 / 1 / 2 / 3 / 4 / hash`) needs a pair form, never a bare hash: "A verifier cannot tell two kinds of fingerprint apart by their bytes" (E5). TRACED |
| **§3.2 Power**: "a Statement of a given kind" | "an act of a given kind or type" | Definition only; §3.1 **Signature of an agreement** already says "an act". TRACED |
| **§4's opening** (and §3.6): an act that "lacks a field marked required … is not an Agreements act … never reaches the grammar rules" | One sentence: an act of another layer, of a type a power names, is read under 5.1.2 and §5.6 for its `for` and `under` only | Without it a Money invoice (no `terms`, `kind`, `previous`) gets no answer, and K does nothing. I2b did not name this. TRACED |
| **5.1.2**: "a power for acts of that kind" | "of that kind, or of that type" | Its fallback, x signing "by every one of its signers", matches one signing on Statement fields (E24). Smallest: another layer's act is x's **only under a power**. INFERRED |
| **5.6.1(b)**: "a power for acts of this kind" | "or of this type" | Nothing else. The act counts in the known parties' names, through Terms complete and not ended; T with seller and role is complete on publishing (5.4.1). TRACED |
| **§6, K3**: "of the kind this power's sort names"; Accepts "(a Statement of that kind)" | "kind or type"; "(… or an act of that type)"; and, as K2 has it, "it may ask whether an assent in a given name counts" | Without the last clause a K3 cMIP cannot refuse an invoice serving a forked or cancelled assent but by recomputing the grammar (§6). INFERRED |
| **5.8.2**: the keeper's where "is for the agreement's own acts: the Terms act and the Statements" | One sentence: an act made for x under a power counts where it is at x's stated where | Without it, an invoice for x counts wherever held. INFERRED; open |

**Unchanged, and why.** 5.6.3 reads `for` and `under` by name; on Money's act they are the MICS's common fields, the ground note's plan, not yet written. 5.12.3's "built on a tip" lists `terms`, `under`, `relies_on`: Money's `serves` NEW is not among them, so an invoice serving a stopped assent is not stopped (K3's clause does it). 5.13.1 to 5.13.4 already read knots "whatever layer either act belongs to". 5.6.4, 5.7, 5.9, 5.10, 5.14: below. TRACED.

**Admission test** ("Something belongs in the core only if it is part of the shared language every act is written in, or a guarantee no module may be able to break"): K passes on the **second half**. §6 keeps beneath every cMIP "who signed (§5.1, §5.4, §5.6, §5.7)"; no cMIP can make another layer's act count in x's name where 5.1.2 says no. The common fields pass on the first half, already planned. INFERRED.

## 2. K-line

Draft 26 as written already answers **in no line**: an agreement's acts are "one Terms act, and every Statement made within it … and no others are" (§3.1), and 5.7.1 binds "Every act within an agreement", forbidding `previous` to name "a payment; any record that is no Terms act and no Statement". TRACED.

**In a line** needs §3.1 widened, 5.7.1's list narrowed, and a `previous` NEW on Money's invoice, a third common field. Then a holder signing for many takers at once (a service, or the node) names one `previous` twice: a fork (5.7.2). Both tips stop, and every later act of that holder's line in T with them (5.12.3: "no act that follows a tip in the line"): every later taker's invoice and end, until a resolve (5.12.4, 5.12.5). Assents stand: the knot runs from the invoice. Receipts stand (Money's field is not in 5.12.3's list), but the invoice they answer does not count. A taker signing their own invoice forks only their own line. The gain: with the seller as holder, the seller's ending follows every invoice in the line, and 5.6.4 answers "counts". The line catches parallelism, not duplication: two invoices for one assent fork only if they name the same `previous`. INFERRED.

**In no line** nothing changes. An act made for x is ordered by its knots: invoice → assent (`serves`), receipt → invoice, end → invoice, receipt (5.13.3). Two invoices serving one assent have two act ids, each its own K3 check, both shown naming one assent: a verifier alone tells them apart and checks both; no grammar fork (5.12.2 sees three kinds). The cost is 5.6.4 (§6). INFERRED.

**DubLaw's lean: in no line**, with I2b, on §3.1 and 5.7.1 as they stand, and "Whatever the verifier can do alone is always best".

## 3. Who may hold the power

5.6.1(b) and 5.6.3 say who **gives** a power: "given by their known parties, and counts only in their names". Who **holds** it is the K3 cMIP's answer ("says who may sign it", 5.12.5); draft 26 asks no holder to be a party. TRACED.

So C-(i+ii) needs nothing beyond K. The K3 parameters name two holders: (A) the signer of the assent the invoice's `serves` names, its `terms` T; (B) the payee's node, by identifier. The holder is the assent's signer, **never "the holder of a filling"**: where K5 fills on assent and receipt, the receipt follows the invoice, and the rule would wait for itself. INFERRED.

Nothing breaks. The invoice's `for` is T's root: it counts in x's name, so the seller's, never the taker's (5.6.3). 5.10.6's "no power the Terms carry is used for its holder" speaks of acts made in the filling holder's name; this is not one, and changes nothing the filling has (5.10.7). Holding a power names no one in `parties`: the taker stays unknown (§3.2). TRACED. But what the taker signs for x counts in the seller's name: the price check of §4 is needed where the holder is the payer. INFERRED.

## 4. a′, a K3 cMIP's parameters and rule (SKETCH, never a cMIP)

```
power in T    (sort: <Money's invoice type> NEW, socket: <K3 invoice for T>)
parameters    holders: [ served-assent signer | node: <identifier> ]
rule          valid where, among the acts held:
              1. the act is of the sort's type, its `for` T's root, its `under` T
              2. its signer signed the assent its `serves` NEW names, an assent to T
                 that counts (K3's asked clause); or is the node
              3. its amount NEW equals T's `amount`: same value, same unit by Text act id
```

It reads T's `amount` (Agreements', in Money's form, 5.9.2) and the invoice's amount, `serves` and signer (Money's, to check). A K3 cMIP may read another layer's fields: every cMIP is given "the acts held" (§6); "a verifier reads the fields of every layer of the core" (5.13.1); a K5 filling on payment already reads Money's receipt (5.9.1). The reading runs upward, which "Money reads nothing above it" leaves open, and it is where "the match is Agreements' to state, in Money's form" (the ground note) is stated. TRACED; INFERRED. A line "no other invoice serves the same assent" would, once both are held, pass neither: a fork no rule resolves. Left out. INFERRED.

## 6. What breaks

- **The holder's power ends with the agreement.** An invoice made after the ending does not count (5.6.4). In no line, a taker's or node's invoice is ordered against the seller's ending only by knots or a clock: once T ends, every invoice nothing orders is "not shown" as counting, and an end made for x after it does not count. Open invoices can then be ended only by "the invoice's signer" (the ground note), if Money reads that as the bytes' signer (Money's, to check). Fillings stand (5.10.6). In cMIPs: T states a clock and acts are anchored (5.8.5), or K4 ends only after K5 stops taking new identities and a period passes. INFERRED.
- **A taker's fork.** Two assents naming no `previous` both stop, the filling with them (5.7.2, 5.12.3); an invoice serving one still counts in x's name unless K3 asks. INFERRED.
- **Two invoices for one assent.** No fork; each settled or not, ended whole; the unpaid one ended without a transaction under T's second power (Money's, to check). INFERRED.
- **An invoice made for an ended agreement** counts for nothing (5.6.4); its payer holds no filling, a late assent counting for nothing (5.5.3); an open invoice holds no dissolution, only a filling does (5.5.3). TRACED.
- **A power given by a party who later leaves.** A known party leaves only by the ending (5.5.1, 5.5.2(e)); "No succession of a party" (what stands now); a counter signature cancels before completion only (5.4.5). The power lasts while T is complete and not ended: the first bullet. TRACED.
- **I2b's 5.13.4 finding.** Confirmed for T: no act carries the fingerprint of one not yet made (§3.1, 5.13.4), so a standing invoice S cannot be made for T, nor ended under T's powers. Corrected: "only its seller" is "only its signer, or, with K, an earlier agreement it was made for" (as the seller's own payee agreement, the ground note's item 7), under that agreement's power. Each end still "closes one invoice, whole": points to's per-taker closing cost stands. TRACED; INFERRED.
<!-- END QUOTE -->

*End of the quote.*

#### DubLaw, B: side by side

*Quoted whole: `reports/dublaw/investigations/open-offer-invoices/B/side-by-side.md`, `claude/dublaw-oi-b-k-in-bytes-9c3vkr`, at `ce8aa00`.*

<!-- BEGIN QUOTE -->
# The fifth candidate and K, side by side, the Agreements side only

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on Agreements draft 26, a draft, not a frozen core. Sketches only; Money's acts "Money's, to check with the redraft".

*DubLaw, session B, 30 November 2026. Author: Nobody, allegedly. A proposal, DubLaw's; it chooses nothing for DubPay's report. Compared: DubLaw's `I2-recheck.md` (`7118a2a`) and I2b's C-(i+ii) with K and a′ (`f63b925a`), by the lead's measure. Rails and who is online for a payment are DubPay's; what a taker is shown, DubWeb's.*

| Per taker's payment | The fifth (rule in Money's socket on the price, 5.9.2) | K: C-(i+ii), with a′ |
|---|---|---|
| Acts an Agreements rule judges | 1: the assent | 2 or 3: the assent; the invoice (K3); the invoice end, if made for T |
| Signers | the taker | the taker; the taker or the node |
| Said twice | nothing | the price, never apart (a′) |
| Online, by an Agreements rule | nobody | the power's holder, before payment |
| Same T on push and pull | no: a pull rail's rule (I2: "not Lightning") | yes |
| Change to Agreements | none | eight places and an encoding form (`k-in-bytes.md`, §1) |

## Where they truly differ

1. **A signed "pay this" per taker.** Under K each invoice is made for the agreement, counting in the seller's name (5.6.3). Under the fifth nobody signs one: the destination is computed from T and the assent. Whether that is an invoice in his labels is Money's ("MOR still asks: pay this even to the push rails"). TRACED; INFERRED.
2. **The ending.** The fifth rests on the assent alone, protected whatever the ending (5.4.3, 5.10.6). K's invoices and ends count only where shown before it (5.6.4), which in no line needs a clock or a K4 that waits. INFERRED.
3. **The price:** once, against twice held equal by a cMIP. INFERRED.
4. **The core:** untouched, against K's changes. TRACED.

## Where they differ only because I2b did not read the recheck

1. **Under "points to".** I2b places the fifth there, closing by P2: a standing invoice S, its signer online after each payment, I-A in Money's core. The recheck puts the rule in Money's socket, part of T's bytes the assent agrees to; and I2's own sketch has no S: its receipt and end name the assent in `invoice` NEW. With no S, "the seller online to end S" does not follow. What remains is Money's: Money's acts naming an assent as their invoice (I-A), or a receipt answering no invoice, against "the Ended act to close the invoice". DubPay's.
2. **"Not yet tested by DubLaw."** The recheck tested it: nothing new in Agreements; whether an assent agrees to what `relies_on` names does not arise once the rule is in the socket.
3. **The counts.** I2b's "P-rail, pull" counts 3 MOR acts; the recheck, 1 Agreements act. Both hold; the gap is Money's two acts.

## What each costs

- **The fifth:** nothing in Agreements; on Money's side, I-A or an unclosed invoice; pull rails only.
- **K:** eight places of Agreements and an encoding form; the price twice, checked; 5.6.4 paid by a clock or a waiting K4; one T on both rails, one signed invoice per taker, settled or not, ended whole.

INFERRED, a proposal.
<!-- END QUOTE -->

*End of the quote.*

#### DubLaw, B: report

*Quoted whole: `reports/dublaw/investigations/open-offer-invoices/B/report.md`, `claude/dublaw-oi-b-k-in-bytes-9c3vkr`, at `ce8aa00`.*

<!-- BEGIN QUOTE -->
# DubLaw, open-offer invoices, B: K in bytes, the report

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on Agreements draft 26, a draft, not a frozen core. Proposals only.

*DubLaw, session B, 30 November 2026. Author: Nobody, allegedly. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". Ground: draft 26 at MOR `6b058a9a`, SHA-256 checked; MOR main `8fc5342a`.*

## Found

1. **K holds, and needs more than I2b named.** Also: §4's opening, which today gives an act lacking `terms` and `kind` no answer; §4.1 and the encoding's sort form (a pair); 5.1.2 kept to powers only; K3 asking, as K2 may, whether an assent counts; the stated where (5.8.2). K passes the admission test on its second half (§6: "who signed" is beneath every cMIP).
2. **K-line: draft 26 already says "in no line"** (§3.1, 5.7.1). A line catches parallelism, not duplication, and stops a busy holder's every later invoice at one race. Lean: no line.
3. **C-(i+ii) works with K alone.** Holders are the K3 cMIP's to name; givers are the known parties. The taker holds it as "the signer of the assent served", never as "a filling". It reaches no filling.
4. **a′ is a K3 rule** reading Money's amount upward, as draft 26 lets every cMIP read the acts held. Needed where the taker signs.
5. **New cost:** with no line, an ended offer leaves its open invoices unordered against the ending (5.6.4): not shown as counting, and not endable for the agreement. A clock, or a K4 that waits, pays it.
6. **I2b's 5.13.4 finding** stands for T; "only its seller" becomes "only its signer, or an earlier agreement it was made for".

## Not decided

Whether a computed "pay this" is an invoice (Money's); whether "the invoice's signer" means the bytes' signer (Money's); the fifth against K (DubPay's report).

## Questions for the MOR lead, one batch

None repeats I2b's, DubLaw A's, or what stands now.

1. **§4's opening.** Does K's reading of another layer's act come as one sentence in §4 ("read under 5.1.2 and §5.6 for `for` and `under` only")? Gate: "ingrdients for cMIPs that is it". Lean: yes.
2. **An offer's open invoices after its ending** (5.6.4, no line): a stated cost, paid by a clock or a waiting K4, or a flaw? Gate: "Are you creating rules for exceptions that are covered by logic?" Lean: a stated cost.
3. **K3 asking whether an assent counts**, as K2 may. Gate: "Whatever the verifier can do alone is always best". Lean: yes.
4. **The stated where for acts made for x** (5.8.2): must they be at x's keepers? Gate: "The known parties are protected by their signatures, or the signature scheme they agreed to". Lean: yes.

**For Nobody, allegedly: none.** Each is answered by a line of `principles.md`.
<!-- END QUOTE -->

*End of the quote.*

#### DubLaw, reread against Money draft 15 (PR 19)

*Quoted whole: `reports/dublaw/wave-4/reread-money-15.md`, `claude/dublaw-w4-money-15`, at `645d37a`.*

<!-- BEGIN QUOTE -->
# DubLaw: E, H and I reread against Money draft 15, and the vow marketplace planned

*DubLaw, 30 November 2026, in its window, no session. Author: Nobody, allegedly. A record of work and a proposal, DubLaw's; it decides nothing. Read: Money draft 15, MOR pull request 509, `docs/money-redraft/` at d0f77ae1 (SHA-256 of `MIR-money-draft-15.md`: 1994a93f…4452, checked), a draft under review, not LATEST; its report's "For the Dubsar Suite" (item 2: "DubLaw's E (MOR #457), H (#477) and I (#478): the same reread"; item 3: the vow marketplace) and "For Agreements". DubLaw's E, H and I at their branches in MOR. TRACED: to a rule; INFERRED: DubLaw's.*

The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

Built on Agreements draft 26 and Money draft 15, drafts, not a frozen core. "This version of agreements is not to be used bare. Big warning needs to be placed on it." Nothing here rewrites a cMIP: each change below is for E's, H's and I's next drafts, when the hold on what rests on endings and Money is lifted.

## What draft 15 settles for DubLaw's texts

Three rules carry the weight:
- **Rule 13**: "the receipt names the invoice, the invoice names the Terms or assent". A payment names what it answers only through an invoice's `serves`. TRACED.
- **Rule 12**: a receipt carries "nothing more of the payer"; a link to the payer's identity is the payer's own act. TRACED.
- **Rule 15**: an invoice is settled only where an invoice end names a valid receipt that answers it, for at least its amount; "A receipt never settles an invoice by itself"; "Money does no sums". TRACED.

And for Agreements (its report, "For Agreements", 1 and 3): draft 26's 5.9.2 "the payment matches the Terms" points at a Money rule that cannot exist, and the match is Agreements' to state; the Statement field `settlement` (5.9.1) names a receipt. TRACED.

## E: the buyer's spot and the open-obligation part (MOR #457)

**`stand-in: payment proof`** (rule BS-3). Swapped to draft 15:
- The proof that taker X paid is a **receipt** that `answers` an **invoice** whose `serves` names **X's own assent** (or whose `to` is X), and an **invoice end** that names that receipt in `settled by` (rules 13, 15). The stand-in's test fields `terms_read`, `payer` and `money_answer` go: `terms_read` is reached through `serves`; `money_answer` is rule 15's settled or not settled.
- The stand-in's three questions are answered. 1, the payer: a receipt names none (rule 12); only an invoice serving X's assent ties a payment to X. So an invoice that serves the Terms, paid by many, cannot tell one taker's filling from another's: one receipt could back any filling (INFERRED, from rules 12 and 13). 2, the amount: Money checks the receipt against the invoice (rule 15), never the invoice against the Terms; the match of the invoice's amount to the Terms' `amount` is Agreements' to state (the report's "For Agreements", 1): a K5 or K3 cMIP's check, as DubPay I2b's a′ has it. 3, the direction: Money names Agreements (`serves`), not the reverse; whether the assent's `settlement` field is still needed is the form pass's (INFERRED: the knot runs the other way).
- **Elegance, read here**: "settled" needs an invoice end, signed by the invoice's signer or under the Terms (rule 14). A buyer's filling that waits for "settled" waits for whoever may close the invoice to come online after payment, unless a power under the Terms lets someone else close it (DubPay I2b's question 3, "Who ends a taker's invoice"). INFERRED.

**`stand-in: owed back`** (rule OO-6). Draft 15 gives the route, not what is owed: "Whether anything is owed back is never Money's" (rule 16); the payer's own receipt MAY name a `refund route`, and a payment there counts as to a rail of the payer's naming. So "owed back" is the Terms' words (the K1 part), and "repaid" is a valid receipt paid to the refund route the buyer's receipt names, answering an invoice the buyer signs as payee (rule 7) or one made for the agreement (rule 4). INFERRED; the words of sale remain DubPay's.

**`stand-in: delivery`** and the clock: untouched by draft 15.

## H: legs, sequences, reports (MOR #477)

**`stand-in: the leg report's money lines`** waits for "Money's Control socket (K6)". Draft 15 has no Control socket and no K6: Money "passes nothing to anyone new: what is paid to someone stays theirs, and anything that moves, moves through agreements" (Purpose); payouts are each an invoice of its own for the agreement (its report, "For the Dubsar Suite", 7: the split cMIP, DubPay's). TRACED. So:
- The stand-in now waits for **DubPay's split cMIP**, not a Control socket.
- The leg report's lines can be read, not reported: **received**, the valid receipts made for the agreement (rule 4) or answering its invoices; **passed on**, its payout invoices, settled; **owed**, those not settled; **kept** and **own part**, the Terms' words. A leg report whose money lines are Money acts made for the agreement is checkable by anyone (rule 9), where H's leg report could only answer "unchecked" on amounts (LR-7). INFERRED, a proposal for H's next draft: the leg report becomes a reading of acts, with the doer's report only for what no act shows.
- LR-F2 (a report after the ending) stays held with endings.

## I: the filling's term, the power to assent, the judge (MOR #478)

- **`filling-term`, parameter `from`** ("`assent`" or "`settlement`", rule FT-3): "the settlement" becomes the receipt that settles the taker's invoice; its anchoring is the receipt's, or the invoice end's. Which of the two is "the anchoring of the purchase" is the cMIP's parameter, now with three readings instead of two (the assent, the receipt, the invoice end; I's F5 named three readers already). INFERRED.
- **The judge** reads no Money act; a decision that awards money owed back is read by the open-obligation part (E's), as above. No change.
- **The power to assent**: no Money act; no change.

## The investigation (the lead, 13:45)

Draft 15's rule 4 makes "creates" possible (an invoice, a receipt, an invoice end, or a payee pointer made for an agreement, carrying `for` and `under`), and leaves whether it counts in the agreement's name to Agreements (§5.6, K3): that is DubLaw's ingredient K, the power sort for another layer's act. Read with rules 12, 13 and 15, it also bears on the fifth candidate (the request derived from the assent): with no invoice before payment, the receipt "answers nothing" (rule 13) and no invoice is settled (rule 15), so the fifth needs an invoice serving the assent after all, made by someone; on a rail the payee cannot attend, that someone is the taker under a power of the Terms, which is K again. DubLaw's I2-recheck reading of the fifth ("nothing new on the Agreements side") is set aside under draft 15, a proposal; session B, which reads draft 26 and the ground note but not draft 15, is read with this note beside it. INFERRED.

## The vow marketplace, unheld: the plan

Draft 15 has no vow: a vow is a cMIP (his words: "If agreements it's always a cMIP"). Read against draft 15, the marketplace is three things:
1. **The agency agreement** between the vow's maker and the marketplace (DubLaw's): who may sell, which Terms the buyer's purchase falls under (the maker's, so the agency agreement's ending never reaches a buyer, 5.10.6), what the marketplace may say of the vow, how it ends (held with endings: its K4 is named by reference to B's launch-set cMIPs, not written anew).
2. **The buyer's purchase**: an invoice made for the maker's agreement, serving the buyer's assent, signed under its Terms by the marketplace as power holder (rule 4; K3): DubLaw's ingredient K. Or, without K, an invoice signed by the maker as payee, the marketplace only showing it (rule 7).
3. **The money between them** (the marketplace's fee, the maker's payout): payouts each an invoice for the agreement (the split cMIP, DubPay's).

**The seam with DubPay, to settle through him first:** the "words of sale" stand-in of the suite becomes, in draft 15, what a receipt answering an invoice serving an assent proves. DubLaw proposes that DubPay's words of sale is reread against draft 15 before DubLaw drafts, and that the three points DubLaw asked of it (29 November: a sale by an agent; whose price; a payment when the agent had no right to sell) are answered there in draft 15's labels.

**The session**, written only when the seam is settled and kept in this repository until it can run: one cloud session, V, writing the agency agreement's cMIPs (K2 or K3 for who may sell, K5 for the buyer, the marketplace's K7 statements), in the wave's thirteen-part form, its Money side as invoices, receipts and invoice ends with draft 15's rules cited, the power sort K as a stand-in labelled "waits for Agreements' form pass" (MOR's), and its ending condition held.
<!-- END QUOTE -->

*End of the quote.*

### 5.2 DubWeb

#### DubWeb, its final section

*Quoted whole: `reports/dubweb/investigations/open-offer-invoices/section.md`, `claude/dubweb-open-offer-invoices`, at `bf49bd0`.*

<!-- BEGIN QUOTE -->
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
<!-- END QUOTE -->

*End of the quote.*

---

## 6. Questions for the MOR lead, one batch

Merged from the three Dubs' files and the stranger's read; each with whose, its lean, and the line of `principles.md` (MOR main `9ceb53b3`, the same bytes as at `16e8a6bb`) that answers it. Read on the pinned draft 26 (`6b058a9a`); where `6e9f0723` reads otherwise, the question says so.

1. **K, and where it sits**: in Agreements' form pass, in the eight places DubLaw's B names, or as the one rule of cross-layer delegation the MOR lead now researches in the MICS (MOR's ledger, 30 November, 18:53–18:56)? *DubPay's, with DubLaw (A 2, B 1) and the split cMIP (F3).* Lean: either meets the need found here (§1); one rule in the MICS would also serve question 11. Gate: "simple rulebook becomes complicated if cMIP ends up in it. it's all so simple... ingrdients for cMIPs that is it".
2. **K3 asking whether an assent counts**, as K2 may? *DubLaw's (B 3).* Lean: yes. Gate: "Agreed. Whatever the verifier can do alone is always best."
3. **Acts made for an agreement at its keepers**: does 5.8.2's "A keeper's where is for the agreement's own acts" reach an act made for x under a power? *DubLaw's (B 4).* Lean: yes. Gate: "Agreed. Whatever the verifier can do alone is always best.": the stated where is what lets a verifier alone know where such an act must be found.
4. **Open invoices after an ending**, in no line (5.6.4): a stated cost? *DubLaw's (B 2); the stranger's question (I4) on which draft 26 it reads.* **At the pin** (`6b058a9a`): a power lasts while its Terms are "complete (5.4.1) and not ended" (5.1.2); an invoice made after the ending counts for nothing, one not ordered against it is "not shown" (5.6.4). Lean: a stated cost, paid by a clock or a waiting K4. **At `6e9f0723`**: "not dissolved" (5.1.2); a power counts until "the agreement was dissolved" (5.6.4), and it is dissolved only once "no open obligation under it is not met" (5.5.3), those toward a filling's holder included (5.10.6). The cost narrows to invoices for which K1 reads no obligation open; the question stands only for those. Gate: "where di i say it could? obligations are either met or not met, if openobligations are not met, agreement cannot be disolved."
5. **5.9.2 reworded**: "It is held once, in the Terms: any other act that carries it counts under these Terms only where the cMIP that judges that act finds it equal." *DubLaw's.* Lean: yes. Gate: as in 1.
6. *Withdrawn:* **points to** read as one invoice paid once. Draft 15's rule 14 answers it ("It closes one invoice, whole"); it returns only if draft 15 moves (I4, W9).
7. **Rules 12 and 13 under creates**: is the knot receipt → invoice → assent a link the payee adds? *DubPay's, resting on DubWeb's finding (§5.2); whether DubWeb also sends it is DubWeb's.* Lean (DubPay's): no, the assent is the payer's own act. Gate: "Protect the unknown parties."
8. **A payout's invoice**: its payee's own (rule 7), where the ground note says "issued for the agreement"? *DubPay's, from I1b's question 1 ("what shows the agreement paying?").* Lean: the payee's own, `for` and `under` only on a receipt the agreement's side brings (split S12, S15). Gate: "Are you creating rules for exceptions that are covered by logic?"
9. **Payouts on a push rail**, the payer working out the entry (rule 3)? *DubPay's (I1b 2).* Lean: Money's already. Gate: "Agreed. Whatever the verifier can do alone is always best."
10. **A seam inside 5.6.4 at `6e9f0723`**, a finding, never a change here. Its first sentence orders an act against the dissolution ("it counts if it was made before the agreement was dissolved"); its second, how a verifier answers, against the ending condition alone ("the act counts where acts enough for the ending condition to answer valid are shown after it; it does not count where it is shown after such acts"), where 5.5.3 places a dissolution "at the later of the acts that meet the ending condition and the ground K1 gives for the last obligation met". An invoice made between the two counts by one sentence and not by the other. *DubPay's (I5).* Lean: the second sentence reads "acts enough for the agreement to be dissolved". Gate: "where di i say it could? obligations are either met or not met, if openobligations are not met, agreement cannot be disolved."
11. **Identity's scoped key has no installer in draft 26**, a finding. Identity draft 16 installs a scoped key by "an act of a higher MIR … a grant key, installed by its grant and removed by its revocation (Agreements rules 73 to 80)"; draft 26 has no grant and no scoped key, at either commit, and Money draft 15 none (COUNTED, §1.1). Is the scoped key's installer the same rule as K, or the MICS's cross-layer delegation? *DubPay's (I5).* Lean: one rule for both; until then Identity's lines point at rules draft 26 does not have. Gate: as in 1.

**Standing from earlier batches**, each in a line:
- DubLaw A's 1 (`A/report.md`, `8f9deca`): a known party's fork reaching a filling through a taker's `relies_on`: a flaw for the form pass, or a stated cost?
- DubLaw A's 3: dissolution, "while a filling still applies" against "not dissolved while an open obligation is not met": standing at the pin; **answered at `6e9f0723`** (5.5.3, 5.10.6).
- DubLaw A's 4: whoever pays an ended offer holds no filling, and their contest does not count (5.14.1): a stated cost for the companion?
- DubLaw's second batch, 1 (cited in `I2-recheck.md`, `4782313`): "Does an assent agree to what `relies_on` names?"
- DubPay I1's 1 to 3 (`I1/report.md`, `57e48f3`): whether the 94 invoices made ahead count as batches; whether the investigation may see the bank's payment hash per pay order (through the Dubsar Suite lead; the hosts' folders stay closed); whether 600 s fits "on its own when a request came".

**Withdrawn, answered since:** I2's four (draft 15, the ground note); I2b's 1 (draft 26), 2 and 3 (draft 15, rules 4 and 14); I1's 4 (`serves`); I1b's 3 (A2 agrees); this report's draft 1 question 6 (draft 15, rule 14).

**For Nobody, allegedly: none.** Each is answered by the line it names.

*Nothing was signed, posted or paid; no rail was run; no core text and no Dub's file was changed.*
