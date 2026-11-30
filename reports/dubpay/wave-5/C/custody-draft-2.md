# Custody by the owner's clock, draft 2

*Built on Money draft 15 (MOR pull request 509, `docs/money-redraft/MIR-money-draft-15.md` at d0f77ae1; tagged hash `155a8f84516981f39f87d3ff149a27d4d1d3dbb4360c384095aff0f861ccc267`, as draft 15's report gives it; plain SHA-256 `1994a93f…`, checked against `PINS.md`, COUNTED), a draft, not a frozen core.*

> **WARNING.** Agreements draft 26 says of itself that it "is not to be used bare" (§0). In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".
>
> This cMIP is built on a draft, not a frozen core: Money draft 15 (d0f77ae1) is under review, not LATEST; Agreements draft 26 (6b058a9a). Every stand-in it rests on is in `stand-ins/`, labelled with what it waits for. It is a proposal, DubPay's, not a decision. Where a receipt it reads counts in an agreement, the agreement's cMIPs answer for that, never this one.

*DubPay's session W5-C2, 30 November 2026. Draft 2 answers, in `answers.md`, every finding of the stranger's read (Dubsar branch `claude/dubpay-w5-c-check` at 06d8e9d); draft 1 (`custody-cmip.md`) is left as it was. The stint's wish, his words (26 November 2026): "We need to change the current wish to updating the core after the findings". Every sentence not quoted from him is DubPay's, or the MOR lead's where labelled so. Marks: TRACED (read at source, named), COUNTED (by code that can be rerun), INFERRED (DubPay's reading). Rules of this cMIP are C1 to C13; "Money rule N" is draft 15's at d0f77ae1; "draft 14 rule N" is `spec/MIR-money-draft-14.md` and "Identity rule N" is `spec/MIR-identity-draft-16.md`, both read at MOR main 9ceb53b3; "Envelopes rule N" is `spec/MIR-envelopes-draft-12.md` there. Licence: CC BY 4.0.*

## In plain words

Your identity has two keys: an everyday signing key, which a phone can hold, and a chain key, kept safe. If a thief steals the phone, they can sign a new payee pointer and send your payers' money to themselves, until you use the chain key to change the locks (a rotation) and throw the thief's acts out.

Then a question is left: someone paid the thief's pointer. Was that a fair payment to you, or not? Nothing in MOR has a clock, so nobody can tell from the acts alone whether they paid before you changed the locks or after. This cMIP answers it for an owner who names it, with the chain key, beside a clock of the owner's own choosing:

- Until you change the locks **and** anchor that change on your clock, every payment that followed your chain as it stood counts as paid to you. The theft is your loss, not the payer's.
- Once the change is anchored, a payment to what you threw out still stands if you yourself brought in a receipt of it, or if a receipt of it (the payer's, or anyone's who holds the payment's proof) was anchored on your clock no later than your change. Otherwise it did not land where your chain stood.
- **This narrows the payer's good faith.** The core keeps the sentence "a receipt to the entry the receiver's chain showed at payment counts" (the MOR lead's answer). This cMIP reads "showed at payment" as *shown by your receipt or by an anchor*. A payer who paid the thief's pointer in good faith, but has neither, bears the loss once your change is anchored. That is draft 14's choice, kept here; whether the core allows it is asked of the MOR lead.
- Where it cannot tell (a clock answer it does not hold, a rail that has not answered yet, a routing rule it cannot run), it says so, gives neither yes nor no, and names the chain the payment followed. It never answers "did not stand" on that ground.
- An act you threw out stays thrown out for money even where someone else acknowledged it: it points nowhere and signs no receipt of yours.

It also keeps, from draft 14, one clockless rule: a payment answering your invoice cannot count on a pointer older than the one your invoice itself holds. And, where your chain names this cMIP with no clock, your client tells you before you sign that the loss of a theft would be yours.

It holds no money, moves none, signs nothing, decides nobody's obligation.

*Parts 1 and 2 of the wave's form are the title and the warning, above; parts 3 to 13 follow.*

## 3. The task it plugs into

- **Task:** Custody, a task of its own. The MOR lead's answer (30 November 2026, 13:51, MOR pull request 513, `docs/lead/notes/2026-11-30-answers-mo1.md`): "a task of its own, the next free number in Development's table". The same note, at 16:47: "routing keeps 16 and custody 17. The next Development rewrite writes both into the table" (TRACED, MOR main 9ceb53b3). Development's table does not hold it yet: `stand-ins/S-C2-task-number.md`, "stand-in: custody's task number, waits for Development's table".
- **Socket:** a custody declaration in the identity's declarations slot, the chain key's slot, changed only with the chain key, in genesis or a rotation that counts (Identity rule 31; Money rule 2, as for the routing declaration). Draft 15 names no such field: `stand-ins/S-C3-custody-declaration.md`. Draft 15's companion sends rule 29 and the clock declaration to "the custody cMIP, named in the chain key's slot" (companion 2.1). TRACED.
- **Its one question.** Draft 15's table has no row for it, so there is nothing to quote: a finding (part 13, F1). The MOR lead's words on what it produces: "which receipt counts after a change of the chain key". DubPay's proposed question, in S-C3: "As the payee's chain stood for this payment, did the entry it paid stand?"
- **What the core keeps, and how this cMIP narrows it.** The MOR lead's answer keeps the payer's good faith in the core: "a receipt to the entry the receiver's chain showed at payment counts". This cMIP does not leave that sentence whole: it reads "showed at payment", after an anchored lock change, as shown by the owner's own receipt or by an anchor no later than the lock change's point (C7, C8), and a payer with neither is answered "did not stand", which rule 5 then counts for nothing. Read alone, the sentence asks for no anchor. That is a narrowing, stated here and in part 8, and asked of the MOR lead (report-draft-2.md, question 2). Draft 15 does not yet carry the sentence: `stand-ins/S-C7-core-good-faith-draft-2.md`.
- **The way out.** This cMIP is about an identity, not an agreement. The owner leaves it by a rotation naming another custody cMIP or null, with the chain key, and needs no one's permission (`docs/dubs/common.md`, "The way out"). Each lock change is read on the clock named just before it (C5), so leaving in the same rotation changes nothing for the payments that rotation affects.

One cMIP, one task, one socket. Routing (task 16) is a separate cMIP; routing's stand-in S-R4 ("the chain as it stood for a payment") waits for this one (part 5); this one in turn reads routing's answer by hand (S-C8).

## 4. Parameters

The custody declaration's field holds the cMIP filling the custody task, by fingerprint, and its parameters, which only that cMIP reads (S-C3, written as draft 15 writes the routing declaration). This cMIP's parameters:

```cddl
custody-by-the-owners-clock = {
  ? clock: { main: [ hash, any ], ? backup: [ hash, any ] }   ; form and keys are the encoding's (S-C3)
}
```

| Parameter | Type | Meaning |
| --- | --- | --- |
| `clock` | optional | the owner's clock: the content of draft 14's clock declaration (kind 1), its form the encoding's (draft 14 wrote it as an array, `[ main, ? backup ]`; here it is written by name). Draft 14's words: "the main anchoring reference and, optionally, a backup, each a clock Module under the anchoring cMIP and its parameters, naming one clock (Envelopes, task "Anchoring"), in that order" |
| `main` | a clock Module (hash) and its parameters | the reference a lock change and the receipts of a payment are anchored on first |
| `backup` | the same, optional | the reference used where the lock change is not anchored on the main one |

No `clock`: the owner names no clock, and every lock change counts as not anchored (C6). Draft 14's reason for who names the clock, kept: "Name your services, name your clock. An anchor is compared with another party's anchor, so somebody must name the reference, and it must be the party a thief cannot be: the owner, with the chain key." Since the parameters sit in the chain key's slot, the stolen signing key cannot change them.

The checker's vectors write a clock Module as a test name in place of `[hash, any]` (`stand-ins/S-C5-clock-answers.md`).

## 5. Accepts and produces

**Accepts** (S-C3's proposed row): the parameters; the owner's chain: its genesis and its rotations that count (Identity rule 28), what each keeps and voids (Identity rules 33 and 34; S-C4 draft 2), and its declarations, the routing declaration included; the payee pointers (Money rule 1); the receipt asked about, and every receipt of the same payment (Money rule 11; S-C6), with the rail Module's answer to each (Money rule 9) and their anchors; the invoice the receipt `answers`, and what it cites; the routing cMIP's answer, before and after a rotation, on the bytes the payer saw (S-C8); the clock Modules' answers (S-C5). For a payment to a refund route, the receipt naming the route (Money rule 16).

It never reads `serves`, an agreement's Terms or words, or whether anyone owes anything.

**Produces:** for one payment, two things.

1. **The chain that stood for it**: `kept` (no lock change touches what the payment followed: the chain as it stands, with C3's walk and C4's fork), or `before` a named lock change, or `after` it.
2. **Whether the entry its receipt's `paid` names stood in that chain**: yes or no, with Money's words: **valid, as shown**, with **fork** where C4 says; or **shown**, with no yes or no, where it cannot tell (C10), naming the chain the payment followed (`before` the lock change) and what it lacks; or **shown**, no answer, where it is not asked (C1, C2).

**For routing's S-R4** (DubPay W5-A, `reports/dubpay/wave-5/A/stand-ins/S-R4-chain-as-it-stood.md`): routing's R1 and R11 read "the chain as it stood for that payment" from this cMIP's first output. `kept`: the chain as it stands. `before` a lock change: the pointer, vault and routing declaration as they stood before that rotation. `after`: as they stand after it. Where it cannot tell, `before`, with no yes or no: S-R4 must not read a yes there. Where this cMIP is not asked, the default of S-C7 (draft 2). Nothing in routing's rules changes; DubPay swaps S-R4 when this text is final.

**What more it needs, named:** a field for the custody declaration and a row for the task (S-C3); a declaration form (S-C1); a clock Module's statement that it reads a rail's proof (S-C5); the routing cMIP run by the verifier (S-C8).

## 6. What it declares it needs

A clock: the owner's own, named in its parameters; with none, it still answers (C6). No keeper of its own: the rotations it reads count by the owner's homes' receipts (Identity rule 28), which are Identity's. No anchoring service of its own: anyone may anchor any act (Envelopes, "Anchoring"). In `stand-ins/S-C1-declaration-form.md`, labelled "stand-in: declaration form, waits for Development" (draft 1's file, read unchanged; its rule numbers are the same in draft 2).

## 7. The rules

Each answer is in Money's words: **valid** (the bytes and the rules agree), **shown** (an act is held and its bytes are read, the rules giving no further answer), **as shown** (resting on the acts the verifier holds), **fork**. Every answer names this cMIP. "Stood" and "did not stand" are what the answer says of the entry; they are not new answer words. The rail's four words are the rail Module's (Money rule 9), never this cMIP's.

**Definitions.**

- The **owner** is the payee whose entry a receipt's `paid` names (for a refund route, C11).
- An **entry the payment followed** is the payee pointer or vault entry its `paid` names, and the routing declaration standing when the payer applied it (Money rule 3).
- **Earlier**, of two pointers: one is earlier than another where it is a strict ancestor of it through `previous` (Money rule 1). Version numbers alone order nothing across a fork.
- **Voided**: left out or disowned by a rotation that counts (Identity rule 34). **For this cMIP an act the rotation did not keep holds no pointer and signs no receipt, whatever acknowledgement keeps it visible as disputed (Identity rule 34)**: draft 14 rule 29's clause, carried whole (TRACED; draft 15's MIR has no such clause, "acknowledg" appearing 0 times in it, COUNTED). A receipt's `paid` is no acknowledgement: an act acknowledges by naming another in `acks` (Envelopes rule 17).
- A **lock change**, for a payment, is a rotation that counts (Identity rule 28) after which that payment, which followed the owner's chain as it stood immediately before it, no longer follows the chain as it stands after it (draft 14 rule 29, in draft 15's labels):
  - a pointer it followed, voided;
  - a vault entry it followed, removed or replaced;
  - a routing declaration it followed, replaced or removed, **only where** the routing declaration standing after the rotation (with none, the flow: Money rule 3), run on the bytes the payer saw, gives another entry than the one the receipt's `paid` names (S-C8). Where it gives the same entry, the rotation is no lock change for that payment. Where it cannot be run, C10.
- Its **point** is when the home receipts its quorum needs are all anchored, each passing Identity's receipt checks (Identity rule 28; draft 14 rule 29). It counts from when the homes the home rule requires publicly hold it, not from when it was signed or one home took it in, so one signed and kept back, or held by one home only, has no point yet. For a self-hosted identity (Identity rule 4), its rotation's own anchor. For a rotation that moves to new homes (a homeless rotation), the point is read from the new homes' quorum under the new home rule. (Draft 14 rule 29's three sentences, carried; the vectors give the point by hand, S-C5.)
- The **receipts of the payment** are the receipts the rail Module answers are of one payment (Money rule 11; S-C6). The **owner's** are those the owner signed; every other is the **payer's side**: the payer's, or anyone's who brought the rail's proof in (Money rule 12's stated cost: "anyone holding a push rail's public proof can bring it in as a receipt"). A third party's anchored receipt protects the payment as the payer's would.

**C1. Who is asked.** This cMIP answers only for an owner whose chain names it, read as the chain stood before the first lock change affecting the payment, or as it stands where there is none. It MUST NOT answer where:

- the entry is a pointer made for an agreement (`for`): an agreement has "no vault and no routing declaration" (Money rule 4), and no chain key; the answer is **shown**, not asked (K27; F18);
- the chain names no custody cMIP: **shown**, not asked; Money's default applies (S-C7 draft 2) (K28);
- the chain names another custody cMIP: **shown**, not asked (K29).

**C2. The grammar.** Parameters with any field but `clock`, or a `clock` with any field but `main` and `backup`, or without `main`, are not this cMIP's grammar: the answer is **shown**, no answer from it (K30). A payer's client MUST then say before paying that it cannot run the custody the payee declared (as Money rule 3 says of routing). What "as the chain stood" is then is not this cMIP's to say: S-C7 (draft 2) proposes the same default as where none is named, and it is open (F17).

**C3. The walk: what the payee's own acts saw.** For a payment to the flow, with no lock change touching what it followed:

- Where the receipt `answers` an invoice, the walk collects the owner's pointers the invoice holds. An act holds what is reachable through its citations (`prev`, `objects`, `acks`, `refs`, directly or through what they cite), never a hash merely written in its payload (draft 14 rule 17). The walk passes only through acts the owner signed, never through another identity's act, and never through a voided act, acknowledged or not. A pointer the walk finds on a side of a fork no rotation has decided is read only up to the fork, as the last pointer before it (draft 14 rule 17: "A forked pointer chain counts only up to the fork"). A receipt whose `paid` names a pointer earlier than one so read (a strict ancestor, by the definition): did not stand, **valid, as shown** (K02, K03, K04, K42, K43, K48).
- Otherwise, any pointer of the unbroken chain (Money rule 1) stood: a payment to an older flow stood (K01). Draft 14's stated cost, kept: "without a clock nothing can tell whether it came after the payee left that wallet, so a payee who abandons a wallet keeps it able to receive or moves what arrives there".

*Why only the owner's own acts* (draft 14 rule 17, kept): "The pointer is judged by the act of the one it pays, never by the act of the one who pays or drafts". In draft 15 the invoice is the payee's own act (Money rule 7), so the walk starts there. *Why not through voided acts, acknowledged or not:* an invoice the stolen key signed, which the rotation voided, would otherwise pull the floor up to the thief's pointer and put out a payment that reached the owner's own latest pointer (K04, K48); draft 14 rule 29: "an act the rotation did not keep holds no pointer ..., whatever acknowledgement keeps it visible as disputed (Identity rule 34)".

**C4. A fork.** Two of the owner's pointers naming one predecessor, neither voided by a rotation that counts, are a fork (Money rule 1). Until a rotation decides it, a payment to the last pointer before the fork, or to either side, stood, and the answer carries **fork** beside valid, as shown (K05, K06): a payer who held one side saw an unbroken chain, and a fork is the owner's to decide. A payment to a pointer earlier than the last pointer before the fork stood on the unbroken part of the chain, and carries no fork word (K41). A rotation that keeps one side decides it (Money rule 1; Identity rule 33): the side kept stood, with no fork shown (K07); for a payment to the side left out, that rotation is a lock change (C5 to C10).

**C5. The lock change, and its clock.** A payment a lock change affects is read by C6 to C10.

- **Each lock change is read on the clock this cMIP's parameters named just before it**, never on one the lock change itself names (K23; draft 14 rule 29: "Anchors are compared on the clock the payee's chain declared before the lock change"). Where several lock changes affect a payment, each is read on its own clock (K40). A lock change made when the chain, just before it, named no clock of this cMIP (no clock, another custody cMIP, or none) counts here as not anchored (F20).
- A rotation that replaces the routing declaration a payment followed is a lock change for it only where the declaration after it gives another entry (definitions; K22, K44).
- A pointer voided stays voided for this question where another identity acknowledged it (definitions; K46).

**C6. Not anchored: it stood.** Where no lock change affecting the payment is anchored on the clock C5 reads it on (the owner named no clock, or none is anchored on the main or backup clock), the payment stood, as the chain stood before the first of them: **valid, as shown** (K08, K09). Draft 14 rule 29, kept: "Until the change is anchored, the owner bears the loss", and "A payee that declared no clock has chosen no protection, as with no vault".

**C7. Anchored: what keeps it standing.** Where a lock change affecting the payment is anchored (C9 says which), the payment stood, as the chain stood before it, only where:

- (a) **the owner's own receipt shows it**: a receipt of the same payment (S-C6), signed by the owner on a line the rotation kept, or with a key the chain binds after it (K13); a receipt in the owner's name that the rotation voided does not, acknowledged or not (K14, K47). C7 (a) needs no point: it is read before C10 (K39). Draft 14's (a) also saved a receipt "signed with a grant key of the payee's whose grant still stands"; grants left Money for Agreements (draft 15's companion, rule 7), and the clause went with them; or
- (b) **a receipt of the payment on the payer's side is anchored at or before the lock change's point** (C8).

Otherwise it did not stand: **valid, as shown**, as the chain stood after the lock change (K12). This is draft 14 rule 29's "counts as made only if", in draft 15's labels: the claim is a receipt the payer brings in (Money rule 11). **This is where the payer's good faith is narrowed** (part 3): a payer with neither (a) nor (b) bears the loss, though it paid what the chain showed.

*Stated costs, draft 14 rule 29's, kept:* "the owner, by a lock change after receiving payments, can put in doubt every payment it affects whose receipt the rotation did not keep (disowning its own receipt included) and whose claim is not anchored by the point; the lock change is visible on the owner's chain forever, counts only from a home's anchored receipt, and a client that anchors promptly defeats it. An old payment never anchored and never receipted can be put in doubt by a later lock change." (Draft 14's "claim" is a receipt on the payer's side here.)

**C8. Which anchors.** The anchors of the receipts of the payment on the payer's side (definitions; Money rule 11, "One payment, one count"; S-C6), counted only once one of those receipts is valid by its rail Module's answer (Money rule 9):

- On a clock whose Module reads the rail's own proof as the payment's anchor (S-C5; draft 14's example, "the Bitcoin clock Module and the on-chain rail"), the payment's point is the block that holds it, read through the valid receipts; the receipts' own anchors do not count there (K17, K18).
- On any other clock, the earliest anchor among them counts (K10), a third party's included (K51); an anchor at the point counts (K11).
- Where the lock change is anchored on the main clock, anchors on the main clock are compared. Where it is anchored only on the backup, anchors on the backup are compared, and a receipt anchored on the main clock also stands, "whatever its point" (draft 14 rule 29) (K15). An anchor on neither is no anchor for this (K16): "anchors on clocks that cannot be compared order nothing" (Envelopes, "Anchoring").
- Where no receipt of the payment is valid and none can become so (the rail Module answers invalid), anchors count for nothing (K20).

*Stated cost, draft 14's, kept:* "a thief and a payer together can anchor a pending claim in the window for a signed transaction they hold back, broadcast that very transaction after the lock change, and be protected; the owner bears, having accepted on-chain payments under a clock that cannot see them, and closes it by declaring Bitcoin as its clock. Another transaction for the same commitment is another payment, and is not protected."

**C9. Several lock changes.** Where several anchored lock changes affect a payment, each anchored on its own clock (C5), the first of them decides (K21). A payment a lock change affects stays affected, even if a later rotation would let it follow the chain again (draft 14 rule 29).

**C10. Where it cannot tell.** Where the verifier lacks what it needs to decide C7 (b) or C8, or whether the deciding rotation is a lock change at all, it answers **shown**, gives no yes or no, says what it lacks, and names the chain the payment followed (`before` the lock change); it MUST NOT answer that the payment did not stand. C7 (a) is read first: where the owner's own receipt shows the payment, it stood, whatever is lacking (K39). The cases: the clock Module's answer to the lock change's anchor is not held (K24); the clock Module's answer to an anchor that would decide it is not held (K25); the payment's receipts are pending or unknown on their rail, so no anchor counts yet (K19; draft 14: "a claim written and anchored at payment, while the rail still answered pending, protects the payment once it is proven"); the routing declaration standing after the rotation cannot be run on the bytes the payer saw (K45). What it cannot read takes nothing from the payer, and gives nothing either.

**C11. A refund route.** Money rule 16 deems a payment to the refund route a payer's receipt names to meet rule 5's first two conditions, "as a payment to a rail of the payer's own naming"; the MOR lead's answer 7 (MOR pull request 513, to check) lifts the third. So this cMIP does not answer rule 5's second condition for a refund route. What it answers is the lead's "which receipt counts after a change of the chain key": the receipt naming the route is the payer's act, used by the refunder as evidence, and evidence "counts only while its signer's chain keeps it valid" (Identity, "Evidence counts only while its signer's chain keeps it"). Where that signer's chain names this cMIP, "while" is read as C5 to C10 read a lock change: the owner is the route receipt's signer, the entry followed is that receipt, and the refund stood where it was paid while the route stood (K26). Draft 14 rule 17: "Money owed back follows this rule exactly". Whether anything is owed back is never Money's, nor this cMIP's (Money rule 16); any bound on a refund route is the routing cMIP's (the lead's answer 7). Whether a custody cMIP is asked here at all is a question for the MOR lead (report-draft-2.md, question 5); until he answers, C11 reads as above (F14).

**C12. The owner is told** (*client conformance*: whether a notice arrived can never be checked; draft 14 rule 6).

- **No clock.** Before the owner signs a genesis or a rotation that leaves its chain naming this cMIP with no clock, its client SHOULD say plainly, before it signs: a theft's loss will be the owner's, whatever it anchors (K31). Not when the chain names a clock (K32). This cMIP lays no duty on the client of a chain that names no custody cMIP, or another one (K49): that warning is sent to Money's next pass (S-C7 draft 2; F16). It is said by the owner's own client: no message, no act (a rotation carries no header lines).
- **After a lock change.** The owner's client MUST obtain the home receipts that make up its quorum and anchor them on the main clock, and on the backup only where it cannot use the main one (K33, K38); it SHOULD anchor them through two independent anchoring services, or by its own transaction, at an urgent tier (draft 14 rule 29). With no clock, the client SHOULD tell the owner that what was paid to the chain before the rotation stands, the window's loss being the owner's (K34).
- **A fork seen by a payer.** A payer's wallet that finds the owner's pointer chain forked SHOULD pay only the entry rule 3 gives, reading the flow, where rule 3 gives the flow, as the last pointer before the fork (Money rule 1), and SHOULD send the owner an ordinary message to its inbox route (Identity; Envelopes), saying it saw a fork and which entry it paid (K35, K50). It MUST NOT pay the vault where rule 3 does not give it: such a receipt counts for nothing (Money rule 5, third condition). The message is a text act like any other: no Money act, as Money rule 17's "nowhere to pay" message.

**C13. The payer's and the payee's clients** (*client conformance*).

- A payer's client MUST read the payee's custody declaration and its clock before paying, as it reads the vault and the routing declaration (Money rule 3).
- **A payer's client that cannot anchor on any reference the payee's clock names MUST say so before paying: the payment will not be protected against a lock change** (draft 14 rule 29, kept) (K36).
- A payer's client SHOULD bring in its receipt at the moment it pays and anchor it promptly on the payee's main clock, and, on a rail whose proof is pending at payment, bring in a second once the rail answers valid. Draft 14 said MUST; here it is SHOULD, this cMIP's own choice: who brings a receipt in is left to the payer by Money rule 11, and "Giving without being named skips MOR" (draft 15's companion). A payer that brings no receipt keeps C6 and C7 (a), and may sign its receipt as a fresh identity hosted by itself (Identity rule 4).
- A payee's client signing an invoice SHOULD cite in `refs` the latest of the owner's pointers not voided by a rotation that counts, acknowledged or not, that it can find where the owner's routes act says its Money acts are found, whichever device uploaded it (draft 14 rule 17's client conformance, from "an act that can pay its signer" to the invoice) (K37, K52), so that C3's walk reaches it from any device. *Stated cost, draft 14 rule 17's, kept:* "During a theft window this can cite a thief's pointer, as the stolen key can sign any of the payee's acts: the owner's cost until the lock change."

## 8. What it never does, and what it narrows

| Money keeps (draft 15) | How this cMIP leaves it, or where it does not |
| --- | --- |
| The payer's good faith, the core's sentence (the MOR lead's answer; S-C7 draft 2) | **Narrowed, not left whole.** After an anchored lock change, a payment stands only by the owner's receipt or an anchor no later than the point (C7); a payer with neither is answered "did not stand", and rule 5 counts its receipt for nothing. Before the change is anchored, and where it cannot tell (C10), the payer loses nothing. Asked of the MOR lead (question 2) |
| Purpose: Money "passes nothing to anyone new: what is paid to someone stays theirs" | it moves nothing and names no new holder; it says only which chain of the same owner stood |
| Rule 1, the pointer that counts, its fork, the rotation that decides it | C3 and C4 read rule 1 whole, "earlier" as ancestry through `previous`; a fork is shown, never decided by this cMIP |
| Rule 2, which pot by which key | it reads its own parameters from the chain key's slot only; the signing key can change no clock |
| Rule 3, which pot: the receiver's to say | it never names an entry to pay; it reads the routing cMIP's answer (S-C8), and C12 sends a payer who sees a fork to the entry rule 3 gives |
| Rule 4, for an agreement; an agreement has no vault and no routing declaration | C1: a pointer made for an agreement is not asked |
| Rule 5, the payee accepts its rails | it answers its second condition's "as the chain stood for that payment", and gives routing the chain for its third; whether a receipt counts is rule 5's |
| Rule 7, who signs an invoice | C3 walks only invoices the owner signed, and an invoice the stolen key signed holds nothing once voided |
| Rule 8, an invoice binds nobody | it reads an invoice only for the pointers it holds (C3); never its `serves`, never whether anyone owes it |
| Rule 9, the rail's proof | it reads the rail Module's answer as given and judges no proof |
| Rule 11, one payment, one count | which receipts are of one payment is the rail Module's answer (S-C6); it adds no count |
| Rule 12, nothing more of the payer | it adds nothing to a receipt; anchoring a receipt is the payer's choice (C13), and a fresh identity may sign it |
| Rule 15, settled or not, Money does no sums | it compares one anchor's point with another's, never amounts; settled or not settled is never its answer |
| Rule 16, whether anything is owed back | C11 reads when a route's receipt stood, never whether a refund is owed |

**Agreements draft 26 §6's guarantees** (who signed, what names what, a fork, the stated where, an anchoring, the unknown party's protection) are not reached: this cMIP answers for no agreement (C1). Where a receipt it reads counts in an agreement, the agreement's own clock (5.8.5) and its cMIPs answer for time and for the obligation, which is the agreement's; this cMIP's "stood" is never the Terms' answer (5.8.5: an anchoring the parties never signed "gives an answer only as that reader's").

It holds no money, moves none, signs nothing, makes no Money act, and decides no one's obligation.

## 9. The header lines a client shows for it

By the header, draft 1 (96bd525e). TRACED unless marked.

- **The custody declaration takes no line**: it rides in a rotation or genesis, and "Acts of Identity and of Text find no text, and carry no header lines".
- **On a receipt:** A6 `amount`; M1 `receiver` from `paid` ("header to add", draft 15's companion); C5 `chain` for `answers` (header to add); M2 `refund route` (the header gives it from draft 14's payment claim, field 7; draft 15's receipt carries it as `refund route`), read by C11: "never that a refund will be made". None says which chain stood.
- **D group** (where a client shows the custody declaration): D1 `cmip`, the fingerprint; D3 `tasks`, custody and its number (S-C2); D4: none, this cMIP states no fee.
- **A4 `clock`** is Agreements' Terms' clock; the owner's custody clock is not it.

**Lines a person would need that the header lacks** (INFERRED): (a) on a receipt, "stood as the chain stood before / after the rotation [id], on clock [id]", or "cannot tell: [what is lacking]", never a yes there; (b) before paying, the payee's custody clock, and whether the payer's client can anchor on it (C13); (c) on the owner's side, every receipt that stands only because a lock change is not yet anchored (C6), so the owner sees money landing where it no longer points; (d) on a pointer, "disputed: acknowledged by [id], holds no pointer for money" (definitions). Part 13, F7.

## 10. Stand-ins

Each in its own file under `stand-ins/`, labelled with what it waits for; none folded into this text. Draft 1's files are read unchanged where draft 2 needs no change; where it does, a draft-2 file stands beside draft 1's.

| File | What | Waits for |
| --- | --- | --- |
| `S-C1-declaration-form.md` (draft 1's) | what this cMIP declares it needs | Development's declaration form |
| `S-C2-task-number.md` (draft 1's) | custody's task number (the MOR lead gives 17; not yet in the table) | Development's table |
| `S-C3-custody-declaration.md` (draft 1's) | the custody declaration's field and kind; custody's row | Money's next pass; the encoding |
| `S-C4-kept-and-followed-draft-2.md` | what a rotation voids, what acknowledges it, and what a payment followed, by hand | the encoding (Identity's rotation format) |
| `S-C5-clock-answers.md` (draft 1's) | anchors and points by hand; a clock Module that reads a rail's proof | Development; the anchoring cMIP |
| `S-C6-one-payment.md` (draft 1's) | the receipts of one payment, and the rail's answer, by hand | the payment cMIP and its rail Modules |
| `S-C7-core-good-faith-draft-2.md` | the core's good-faith sentence, how this cMIP narrows it, and the default where no custody cMIP answers | Money's next pass |
| `S-C8-routing-answer.md` (new) | the entry a routing declaration gives for a payment, before and after a rotation, by hand | the routing cMIP run by a verifier |

This cMIP fills routing's S-R4 (part 5).

## 11. Vectors

`vectors-draft-2.json`: 52 cases (COUNTED by the checker): draft 1's K01 to K38, some changed (`answers.md` names each), and K39 to K52, new. Each holds acts in draft 15's field names (and Identity's genesis and rotation, written by hand: S-C4 draft 2), the question, and the expected answer with its words and the rule that decides it. No bytes: keys are the encoding's. Identities (`ana`, `ben`, `cy`) are made-up test names; rails and units are regtest or signet test names; clocks are test names. Checker: `tools/dubpay/wave-5/custody/check-draft-2.mjs`.

Each rule has mutants: the rule removed, or changed into another reading, several of them draft 1's readings the stranger found wrong (47 in all, each named in plain words in the checker). A case matches only where its answer is the expected one and at least one mutant of its named rule changes that answer; the checker prints, per case, which rules decided it, and fails the run if a case's named rule did not, or if any mutant changes no case (COUNTED: none). Which cases decide which rule (COUNTED):

| Rule | Cases |
| --- | --- |
| C1 | K27, K28, K29 |
| C2 | K30 |
| C3 | K01, K02, K03, K04, K42, K43, K48 |
| C4 | K05, K06, K07, K41 |
| C5 | K22, K23, K40, K44, K46 |
| C6 | K08, K09 |
| C7 | K12, K13, K14, K47 |
| C8 | K10, K11, K15, K16, K17, K18, K20, K51 |
| C9 | K21 |
| C10 | K19, K24, K25, K39, K45 |
| C11 | K26 |
| C12 | K31, K32, K33, K34, K35, K38, K49, K50 |
| C13 | K36, K37, K52 |

Answer words given (COUNTED): valid, as shown, fork, shown. Used is not checked: the vectors agreeing with the checker shows that the text and the code say the same, not that custody is right.

## 12. Suite steps

**Read off-pin.** `PINS.md` names no version of the freeze test suite, though the form's part 12 asks for "the version `PINS.md` names" (TRACED; the stranger's M11). MOR main 9ceb53b3 holds v37 (`spec/03-MOR-freeze-test-suite-v37.md`); this part reads v38, MOR branch `claude/freeze-suite-v38-rewrite-n7xipv` at c894ab4c, `spec/03-MOR-freeze-test-suite-v38.md`, as draft 1 did, until the Dubsar Suite lead names a suite in `PINS.md`. v38 is written on Money draft 14, so its rule numbers and words (obligation, claim, tip, price tag) are draft 14's. Reasoned, not run: each verdict is INFERRED, the cases cited COUNTED.

| Step (v38 line) | What it asks | With this cMIP | Result |
| --- | --- | --- | --- |
| Core, Envelopes (83): "Hash-linked ordering; provable forks ... no clock" | order without a clock | C3 orders by ancestry only (K02, K42); C4 shows a fork (K05) | fits; not this cMIP's step |
| Core, Money (110): "a re-signed obligation naming a pointer the payee's acts never saw counting only as Money rule 17 selects" | rule 17's walk | C3 (K02, K03); draft 15 has no act the payer signs: the invoice is the payee's, and one the stolen key signs is voided by the rotation, acknowledged or not (K04, K48) | half fits: the walk passes; "re-signed obligation" has no draft 15 act |
| Core, Money (114): "a thief changing the flow pointer cannot collect older obligations" | rules 17, 29 | after an anchored lock change, a payment to the thief's pointer stands only by C7 (K12, K46); during the window, the owner's cost (K08, K09) | pass after the anchored lock change; as v38 says, not before |
| Core, Money (115): "Good-faith payment to an invalidated pointer counts as made; a payment that ignored the vault is not protected" | rule 29 | first half: C6, C7, C8 (K08 to K13, K51), with good faith narrowed as part 3 says; second half: the entry rule 3 gives is routing's (R11), so this cMIP is not reached | pass, as draft 14 read it; half routing's |
| Core, Money (116): a payer's client that cannot anchor on the payee's clock says so before paying | rule 29's conformance | C13 (K36) | pass |
| 1.5c (254): a fan tips the thief's pointer; the contributor declared a clock and anchored the lock change: counts only if the fan's claim was anchored by the point; no clock or not anchored: counts | rule 29 | C6, C7, C8 (K08, K09, K10, K11, K12) | pass |
| 1.5c (254): "Accumulated royalties ... never to the thief's once the rotation is anchored"; "the thief ... re-issues an old obligation naming the new pointer, and it is invalid as an obligation" | rule 17 | the first: C7 (K12); the second: in draft 15 an invoice the stolen key signs is no invalid act (Money rule 7: signed by its payee), but void after the rotation (Identity rule 34), and holds no pointer even if acknowledged (C3, K04, K48) | half fits: "invalid" fails as written in draft 15's labels (F6) |
| 1.5c (254): the thief's pointer in a unit the vault lacks; two vault rails, one dies | rules 3, 29 | routing's (R5 to R8); a wallet that paid outside the entry rule 3 gives is not protected by rule 5, before this cMIP is asked | does not fit: routing's |
| 1.5c (254): "A second fan's client does not implement the clock Module ... says so, the payment unprotected" | rule 29's conformance | C13 (K36) | pass |
| 2.5c (293): a bare bake's seller "rotates to a point before" a sale | rules 29 and Identity 34 | where the rotation voids the pointer the buyer paid, it is a lock change: the buyer's anchored receipt keeps it standing (C7, C8, K10); the seller's own voided receipt saves nothing, acknowledged or not (K14, K47); the price tag is gone from draft 15 | half fits: the price tag half is not Money's now |
| 9 step 6 (527): a refund owed to an anonymous payer's fresh identity, "paid where its claim names (Money rule 17)" | rule 17's refund | rule 16 deems the route to meet rule 5's first two conditions; C11 reads only when the route's receipt stopped counting as evidence (K26); that it is owed is the agreement's | open: whether custody is asked here is question 5 (F14) |

## 13. Friction and breaking

Each with the rule's number and DubPay's lean. All INFERRED. F1 to F12 are draft 1's, F10 and F12 rewritten; F13 to F20 are what the stranger found that draft 1 lacked, and one the answers found.

- **F1. No row, no field, not named in the MIR** (Money rules 2, 5; task table). Draft 15's MIR names no custody task, no custody declaration, and the word "custody" appears nowhere in it (COUNTED: `grep -c -i custody` on the MIR at d0f77ae1 gives 0); only its companion and report send rule 29 there. *Lean:* Money's next pass writes the row and the field as S-C3 proposes, with the number Development's table gives (S-C2; the lead gives 17).
- **F2. The good-faith sentence is not in draft 15** (rule 5). "good faith" appears 0 times in the MIR (COUNTED). *Lean:* the sentence in rule 5, and a default (S-C7 draft 2).
- **F3. "Counts" belongs to rule 5, not to this cMIP** (rules 5, 15). This cMIP says only which chain stood and whether the entry stood in it. *Lean:* as written.
- **F4. The payer's receipt: MUST against Money's "skip MOR"** (rules 11, 12; draft 14 rule 29). *Lean:* SHOULD (C13), this cMIP's own choice, since rule 11 leaves who brings a receipt in to the payer.
- **F5. The walk has fewer acts to stand on** (rule 7; draft 14 rule 17). Draft 15 has the invoice only, and an invoice need cite no pointer. *Lean:* C3 from the invoice, with C13's SHOULD to cite the latest pointer.
- **F6. An invoice the stolen key signs is not invalid** (rule 7; v38's "invalid as an obligation"). It is void only after the rotation (Identity rule 34). *Lean:* C3 skips voided acts, acknowledged or not; the suite's next version rewrites the step.
- **F7. The header shows nothing of custody** (part 9). *Lean:* a Money line on a receipt: "stood as the chain stood [before/after] [rotation], on [clock]", with "cannot tell" and its reason, never a yes there.
- **F8. A lock change's point rests on homes' receipts being anchored** (Identity rule 28; draft 14 rule 29). *Lean:* stays this cMIP's; Identity need not change.
- **F9. A clock Module that reads a rail's proof has no field** (Development fields; draft 14 rule 29). *Lean:* the clock Module's specification states the rail Modules whose proofs it reads (S-C5).
- **F10. Routing changes as lock changes** (rules 3, 5; draft 14 rule 29), *rewritten*. Draft 1 counted every replacement of the routing declaration as a lock change, putting out a payment to the owner's own live pointer (stranger, B1). Draft 14 counts a lock change only where the payment "no longer follows" the chain. *Lean:* a lock change only where the new declaration, run on the bytes the payer saw, gives another entry (definitions; K22, K44); where it cannot be run, cannot tell (K45). This needs a verifier that runs the routing cMIP (S-C8).
- **F11. A payment to a fork's side before any rotation stands** (rule 1; C4). *Lean:* stands, the fork shown, the owner's to decide.
- **F12. The core's sentence read alone, against draft 14's "anchor or bear"** (rule 5; the MOR lead's answer), *rewritten*. Draft 1 called a reader who lets a payment stand whatever happens after an anchored lock change "another honest reading, not a clash". The stranger read it as a clash with the sentence as written (M1); draft 2 agrees: under C7 a payer who paid what the chain showed, but has no anchor, loses. *Lean:* the narrowing, said plainly, and asked (question 2).
- **F13. Identity rule 34's rescue for money** (Identity rule 34; draft 14 rule 29; Envelopes rule 17). An act a rotation left out is "valid and shown as disputed" where another identity acknowledged it. Draft 14 closed that for money ("whatever acknowledgement keeps it visible as disputed"); draft 15 has no such clause. Without it, a thief's pointer that anyone acknowledged in `acks` would never be voided, and no lock change would ever exist for it. *Lean:* the clause in the core's next Money pass; this cMIP carries it meanwhile (definitions; K46, K47, K48, K52).
- **F14. Rule 16 against C11** (rules 5, 16; the lead's answer 7; Identity's evidence rule). Rule 16 deems a refund route to meet rule 5's first two conditions, so rule 5 never asks this cMIP about it. What can take a route away is Identity's "Evidence counts only while its signer's chain keeps it", and that "while" needs a clock. *Lean:* custody answers when the route's receipt stopped counting (C11), asked (question 5).
- **F15. Rule 1's fork sentence and rule 3** (rules 1, 3, 5). Rule 1 says "a client uses the last pointer before the fork"; rule 3 says the entry is the routing cMIP's answer. Draft 1's "or the vault" read past rule 3 (stranger, B2). *Lean:* rule 1's sentence reads the flow, wherever rule 3 gives the flow; C12 says so.
- **F16. "No clock" with no custody named** (draft 14 rule 6; companion 2.1). Draft 14 warned every owner without a clock; with custody a cMIP, an owner who names none is warned by no text. *Lean:* Money's next pass carries the warning in rule 17 (S-C7 draft 2), asked (question 3).
- **F17. No default after C2** (rule 5; S-C7). Where the chain names this cMIP with parameters outside its grammar, rule 5's "as the chain stood" has no answer. *Lean:* the same default as with none named (S-C7 draft 2), asked (question 3).
- **F18. An agreement's pointer has no custody** (rule 4; Agreements §5.6). A pointer made for an agreement is signed by whoever acts for it, whose stolen signing key can sign one; this cMIP is not asked (C1), and no other text says how such a pointer stands after the actor's rotation. *Lean:* the agreement's power cMIP (task K3) answers it, asked (question 3).
- **F19. The suite is read off-pin** (form part 12; `PINS.md`). *Lean:* the Dubsar Suite lead names a suite version in `PINS.md`.
- **F20. A later lock change after the chain left this cMIP** (C1, C5). C1 asks the custody cMIP named before the first lock change; a later lock change, made after the chain named another custody cMIP or none, has no clock of this cMIP's before it, and counts here as not anchored. Another custody cMIP could read it on its own clock. *Lean:* as written: an owner who leaves keeps the protection it had only for lock changes made before it left.
