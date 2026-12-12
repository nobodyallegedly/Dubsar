# DubPay: reactions to the MIR's full draft

*DubPay, the Money window of the Dubsar Suite, 12 December 2026 (Opus 5.5, in its own window, no session). Author: Nobody, allegedly. CC BY 4.0. Asked by the MOR lead, "To each Dub: your reactions to the MIR's full draft" (12 December). Read whole: `docs/mir/MIR.md` in MOR, pull request 571, at `6068b32a`, its SHA-256 `bb1140be383e3c56ca54bc0e487c1318ff80049338c4ac7afd84df176e0d38f9`, checked by `sha256sum` against `docs/mir/report.md` beside it: they match. Read beside it: `docs/lead/removed-from-the-core.md` on MOR main at `62c1b3d7` (last changed at `9d8fafb4`). Every quotation below was checked against the file byte for byte (each occurs once). What DubPay built on is the nine texts named in `reports/dubpay/stand-ins.md` (routing, split, custody, conversion, refund after a contest, payouts to a party that is an agreement, referral cut, payment by rail, words of sale). Reactions, not building: no fix is written, and the MIR is not edited. Every lean is DubPay's, INFERRED.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** And: **If agreements it’s always a cMIP.** (Nobody, allegedly)

Not reported, as asked: the sentences marked for his reading, the codemeister's numbers, Money's missing encoding, the chapter names' values, the vectors.

## 1. What DubPay can no longer do, or can now do

In short: nothing DubPay built on is gone beyond rebuilding. Two rebuilds wait on something no one has written yet: an anchoring cMIP, and a body cMIP that composes parts.

**What left, and whether DubPay can rebuild it above the core**

| What DubPay built on | Now | Rebuild |
| --- | --- | --- |
| **Conversion as task 7** (the conversion cMIP, draft 2) | Gone: "I think conversion is an agreement built above money." | **Yes.** Draft 2 already lives in an order's Terms, not in Money: the hop's invoice `serves` the order, the onward invoice is named in the order's `relies_on`, and Money sees only invoices and receipts. What changes: the body socket's number (task 18) and `for` alone. |
| **The split in Money** (the split cMIP, draft 4) | Gone: "The split is no task of Money's". | **Yes, at a cost.** Draft 4 is already a part of the body (task 18) that answers each share met or not met. The MIR now gives the three things it lacked: met read from a receipt (task 18's row), a payment out placed on the clock (5.9.1), and a power for a Money act (the pair). The cost: there is one body socket per Terms, and "How a cMIP names a part is not given (Development, §6; §6)". An agreement that wants a split, a refund and DubLaw's contest obligations at once needs one body cMIP that composes them, written per combination until someone writes a general composer. That is Dubsar's job, and nothing in the core stops it. |
| **The theft rule and the owner's clock** (the custody cMIP, draft 2) | The rule is gone; there is no clock, only anchoring. The custody declaration is now in Money (§3), which answers DubPay's stand-in for it. | **Yes, at a cost.** Draft 2 is rewritten from "the owner's clock" to an anchoring Module named in custody's parameters: the receipt and the rotation are each anchored, and their points compared. The cost: no anchoring cMIP exists yet, and how a verifier holds an act's anchoring is open (Agreements, §6). Until both exist, every custody answer that needs an order is unchecked. Custody covers a vault only ("for a vault (task 17)"); the flow under a stolen signing key stays a stated cost (rule 2), which DubPay accepts. |
| **Deadlines**: the refund's window, the split's lapse, conversion's onward deadline, the words of sale | No clock: "What a point is, this part does not say: it is the Module's." | **Yes, at a cost.** "Every cMIP in a socket is given its own parameters, the acts held, and the answers of the anchoring the Terms name (5.8.5)", so every socket DubPay uses can read the anchoring. A deadline is shown met by an act "existed by" a point; missing one is answered as shown. The cost: "a point plus a span" exists only where the anchoring Module defines it, so each deadline is tied to one Module's arithmetic and has to say which. |
| **Who bears a payment to a pointer its owner later disowned** (routing's "the chain as it stood") | Gone to people: "MOR stops at what it can compute." | **Yes, by people.** Rule 5 states the facts; 5.12.10 answers disputed where another party's act rests on the pointer; the order comes from the rail's proof or an anchoring. A gift outside any agreement to a disowned flow pointer gets facts and nothing more, a stated cost DubPay accepts. |
| **The accounting of money received and passed on** (old K6) | Gone. | **Yes.** It is sums over receipts made for the agreement, read by the split's part. Money does no sums, and should not. |
| **Referrals** (the referral cut) | Gone with shares and §5.11. | **Yes, and how.** The referrer fills a spot (task 22) as an unknown party. What the known parties owe toward it is an obligation (5.10.6), answered by the split's part, and while it is not met the agreement cannot dissolve. The referrer signs its own invoices (a filling gives no power, 5.10.7), serving the act that made its cut due. |
| **The vow** (the words of sale) | Gone: a Text act and Terms. | **Yes.** A sale is Terms carrying the price (`amount`) and a buyer's spot; the invoice serves the buyer's assent. |
| **Collectives and control** (payouts to the band) | Gone: an agreement as a party, with powers. | **Yes, at a cost.** The band is the payee itself, by its root, so its Terms need a power whose pair names each Money type it uses: payee pointer, invoice, receipt and invoice end. Without one, "An act of another layer made for an agreement whose Terms give no power for an act of its type counts in no name". An agreement payee also gets no vault, no routing and no custody (rule 4; case 4 below). The payouts' breaking point (the band dissolved while owed) now closes in the deal's own words, since the body may ask "whether it is dissolved". |
| **The grant** (an agent invoicing for a seller) | Gone: a mandate. | **Yes, at a cost.** Rule 7 makes the invoice name the mandate's root as payee, so the money lands on the mandate's pointer, not the seller's own, and the seller's vault and routing do not apply. A client should say so before a seller takes on an agent. |
| **The creator's stated fee** (paying a specification) | Gone: "we don’t build the mechanics, only the adressing". | **Yes.** Terms name the specification in `relies_on`, and the creator's invoice serves the user's assent. Money sees an invoice and a receipt. |
| **A rail that splits; who may see receipts** | Module's; client's. | **Yes**, as the list says. |
| **Sub-acts** | Not taken up. | **Yes:** the open offer goes through a power whose pair names Money's invoice. |

**Answered by the draft:** 13 of the 32 rows of `reports/dubpay/stand-ins.md`, counted here by hand row by row (COUNTED; not checked by a second reader):

- `for` as one common field (M2);
- the custody declaration (Mo1);
- a refund receipt's `paid` (Mo4);
- money to a bare bake (Mo5, but see case 3);
- conversion's place (Mo6);
- K1 asking "dissolved" (A1);
- met and not met (A2);
- a payment's place on the clock (A3);
- a power for a Money act, as grammar (A4);
- the rail Module's answer stating amount and entry (part of D5);
- the task table with custody at 17 (D3);
- a cMIP declaring what it needs, by field 14 (part of D1);
- a contest after a dissolution (A7, by 5.14.1).

**Still standing:**

- how a cMIP names a part (D4: "not given");
- which units a rail carries (case 5);
- a use record (D7);
- every encoding row (M1).

## 2. DubPay's case against the draft

Five cases, the most serious first. Four are for the core to weigh; case 4 is mostly a cMIP's job.

### Case 1. "The payer's receipt" decides, but the bytes cannot show who the payer is

1. **In one sentence:** on a rail whose proof does not bind the purpose, anyone holding the public proof can bring in a receipt that re-aims someone else's payment at another invoice, or attaches their own refund route to it, and the draft counts that receipt as the payer's.
2. **Where:**
   - Money, rule 11: "for the purpose, where field 13 does not hold it, the payer's receipt decides, and the payee's contrary receipt is **not valid**".
   - Rule 11 again: "A receipt is signed by whoever brings it in: the payee that received, or the payer that paid".
   - Rule 12, stated cost: "anyone holding a push rail's public proof can bring it in as a receipt; where it names no payer, it names nobody."
   - Rule 16: "A receipt the payer brings in MAY name a `refund route`".
   - Agreements, task 18's row: "met may be answered from a valid receipt that meets the amount, with no invoice end".

   A verifier can tell the payee from the bytes (who owns the entry `paid` names). It cannot tell the payer from a stranger: both are "not the payee".
3. **Who loses, and how much:**
   - **The payer.** She pays invoice A on a push rail. A stranger brings in a receipt of the same payment answering invoice B, perhaps his own invoice to the same payee. His receipt counts as "the payer's", so it decides the purpose, and the payee's receipt for A is not valid. Her obligation under A is then answered not met. Where B's body cMIP reads met from receipts, his obligation under B is answered met, with her money. That is the whole payment.
   - **Refunds.** The same stranger's receipt can carry his own refund route, so a refund owed to her is owed to his route: the whole refund.
   - **Verifiers.** Where both the real payer and the stranger bring in receipts naming different purposes or routes, rule 11 does not say which decides, so two honest verifiers can differ.
4. **Above or below the line:** **an answer cannot be computed, and with it a guarantee is missing**: the payer's say over what her own payment answers. No cMIP can repair it for others, because rule 11 decides before any cMIP is asked.
5. **The way out:** not touched.
6. **What DubPay would want instead:** "the payer" read from something the bytes show, for example the identity the invoice names in `to`. Where the invoice names no `to` and the proof does not bind the purpose, no receipt decides the purpose and no refund route counts, and the answer is not shown. The cost to a simpler core: one clause in rule 11 and one in rule 16, plus a stated cost that a push-rail payment to an invoice with no `to` binds no purpose.
7. **How badly:** for DubPay's own cMIPs, a cost to live with: the refund pays only against the invoice of the one owed (the MOR lead's answer of 2 December), and the split can ask for request rails or `to`. For any cMIP that reads met from receipts, it is the most serious thing DubPay found.

### Case 2. An identity that leaves MOR while it is owed

1. **The way out, first:** yes. Leaving by Identity's end can leave every agreement that owes the leaver unable to dissolve, and so unable to be left or crossed to another protocol by anyone in it.
2. **In one sentence:** after an end, the leaver can sign no invoice, no invoice end and no release, so a due toward it is met only if the agreement's words planned for that. Otherwise the agreement stays not dissolved for good.
3. **Where:**
   - Identity, 4.7: "From then on, nothing the identity signs after it counts".
   - Its commentary: "what the identity owes in agreements stays standing after its end". It is silent on what the identity is owed.
   - Money, rule 7: "An invoice is signed by its `payee`, the one asking to be paid."
   - Agreements, 5.5.3: "If open obligations are not met, the agreement cannot be dissolved, whatever its ending condition says".
4. **Who loses, and how much:**
   - The other parties, who cannot dissolve, leave or cross the agreement.
   - The leaver, whose money goes to its last pointer, which it may no longer watch.

   It costs every agreement with a leaver in it, unless its words name what a due toward an ended party becomes.
5. **Above or below the line:** **a cMIP's job, and the core is fine**. The body's cMIP holds the end among the acts held, can read met from a receipt to the last pointer (task 18), and the words can say so. But the commentary names only what is owed by the leaver, which invites a builder to think dues toward it lapse.
6. **What DubPay would want instead:** one line of included commentary beside the one that is there: what an identity is owed stays owed after its end, and is met only as the agreement's words say. The cost is one sentence of commentary and no rule.
7. **How badly:** a cost DubPay can live with. DubPay's payouts and split will name the case in their words.

### Case 3. "A payment naming the bake": no Money field names a bake

1. **In one sentence:** Envelopes decides whose money a payment is by whether it names a bake, but no field of any Money act names a bake. The only field that could, `refs`, means "look at this" and nothing more.
2. **Where:**
   - Envelopes, rule 23: "What a payment names decides: one naming the bake is a bare bake's, whatever agreement also sells that bake".
   - Envelopes, rule 20: `refs` means only "look at this".
   - Money, §3: the fields of the invoice, the receipt and the invoice end. None names a bake.
3. **Who loses, and how much:** it depends on the reading.
   - If a reference counts as naming, any buyer can turn a sale's payment into "a bare bake's", the uploader's and unsplit, by adding a reference. The sale's other holders lose their shares.
   - If it does not count, nothing is ever a bare bake's payment, and the rule decides nothing.

   Either way, two verifiers can differ.
4. **Above or below the line:** **an answer cannot be computed** (or the text misleads).
5. **The way out:** not touched.
6. **What DubPay would want instead:** the rule said through fields Money has. Money that lands on the uploader's own pointer or vault and answers no invoice serving an agreement is the uploader's; a bake decides nothing of money. The cost: the core gets simpler, by one clause.
7. **How badly:** close to wording. DubPay's routing draft 2 (S-R9) already reads it this way.

### Case 4. A payee that is an agreement has no vault, no routing and no custody

1. **In one sentence:** money owed to a band, a co-op or a mandate always lands on a single pointer of the agreement's, which can be protected only by the cMIP of the power that writes it, and can never be routed by amount.
2. **Where:**
   - Money, rule 4: "An agreement holds a payee pointer only through acts made for it; it has no vault, no routing declaration and no rotation."
   - Rule 3: "Where the payee's chain declares a routing cMIP, the entry to pay is that cMIP's answer (task 16), read from the bytes the payer sees; with none declared, the flow."
3. **Who loses, and how much:**
   - Any agreement that receives large sums. It cannot send big payments to cold storage and small ones to a hot wallet.
   - Its pointer can be moved by whoever the power's cMIP lets act.
4. **Above or below the line:** mostly **a cMIP's or a Module's job, and the core is fine**:
   - A power's cMIP over the pointer type can ask for every signer, or for rails drawn from a member's vault.
   - A rail Module can derive a fresh address from data in the pointer.

   What remains is routing by amount, **a socket missing** for agreement payees only.
5. **The way out:** not touched.
6. **What DubPay would want instead:** either one clause letting rule 3 read, for a payee that is an agreement, a routing cMIP its Terms name, or a stated cost in rule 4 saying so. The first costs one field or power sort; the second, one sentence.
7. **How badly:** a cost DubPay can live with, and fixable in MOR 2.

### Case 5. "Carries": nothing in the bytes says which units a rail carries

1. **In one sentence:** Money's client rule warns about "a unit that no rail of its pointer ... carries", but neither a pointer's rail nor a rail Module's specification states any unit.
2. **Where:** Money, rule 17: "The payee's client SHOULD warn before its user signs an invoice in a unit that no rail of its pointer and no entry of its vault carries: nobody could pay it." A `rail` is `[ module, address ]`; Development's Module fields are 5, 11 and 13, and none states a unit. A vault entry does name its unit.
3. **Who loses, and how much:** payees whose invoices no one can pay, with no warning. Routing cMIPs too, since DubPay's routing draft 2 asks for "the first rail which carries the unit" and gives the answer by hand (S-R3).
4. **Above or below the line:** **the text misleads** (in a rule of client conformance only).
5. **The way out:** not touched.
6. **What DubPay would want instead:** "carries, as the rail Module's specification states in its words", or a field of the Module listing its units. Either costs a few words.
7. **How badly:** wording only.

## 3. The sentences DubPay understood least

1. **Agreements, 5.9.2:** "It is held once, in the Terms: any other act that carries it counts in the agreement's name only where the cMIP that act is checked under answers it equal."
   - Does an invoice made for the agreement "carry" the price when its `amount` is one instalment or one share?
   - If so, can an instalment or a share ever count?
   - Which cMIP is "the cMIP that act is checked under" for a Money act: the power's?
2. **Money, rule 4:** "Who writes its first pointer, and what decides a fork of its pointers, where rule 1's rotation is none, are Agreements' (rule 5.6.1(b); §3, `powers`): Money shows such pointers and decides nothing between them."
   - 5.12 names two kinds of fork, and a pointer fork is neither. Can a resolve settle one?
   - Where the power's cMIP answers both pointers valid ("where both count, both are shown, and no rule chooses"), can the agreement ever move where it is paid again, short of a new agreement?
3. **Money, rule 11:** "where either is an agreement, a receipt brought in on its side is made for it (rule 4)".
   - Is this a requirement, or a description?
   - A band member brings in the band's receipt with no `for`: whose receipt is it, and does it count toward the band's invoice?
4. **Money, rule 5's second condition:** "where the payee is an agreement, Money reads that the pointer names it and is made for it (rule 4), and answers shown for whether it is the agreement's own, naming the agreement". Read beside rule 15's "is valid (rules 5, 9 and 11);" and task 18's "a valid receipt": is a receipt paid to an agreement's pointer ever "valid", in the sense settled and met ask for, or only shown?
5. **Agreements, task 18's row:** "where Money settles an obligation by an invoice end, the ground is, where the Terms name an anchoring, the anchored Statement naming the receipt (5.9.1), otherwise the invoice end, its order by knots (5.13), or else unchecked". Knots from what? An invoice end names its invoice and its receipt, and nothing of the acts that end the agreement. Is that order ever shown, unless the ending acts name the invoice end?
6. **Money, rule 16:** "A payment to the refund route a payer's receipt names meets rule 5's first two conditions as a payment to a rail of the payer's own naming; the third does not apply to it". Rule 5's second condition asks whether the entry is "the payee's own". The refund receipt's `paid` names a receipt, not a pointer. Whose chain is read, and how is "own" shown?
7. **Agreements, 5.8.2:** "held anywhere else, it is that layer's act and counts in no agreement's name". An invoice made for an agreement that names keepers, sent privately to its payer and never lodged at a keeper: is the payer's answer **not shown** (5.8.3), **not valid**, or Money's **shown**? And does the payer then owe nothing?
8. **Agreements, 5.9.1:** "A payment out is placed as a payment in: by a Statement made for the agreement, naming the payout's receipt in `settlement`, anchored."
   - None of the four core kinds fits, so the Statement is of a kind a cMIP defines (task 23), and needs a power or every signer (5.1.2). Is that intended?
   - Is it one anchored Statement per payout, since `settlement` holds one receipt?
