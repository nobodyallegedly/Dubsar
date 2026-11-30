# Custody by the owner's clock, draft 1

*Built on Money draft 15 (MOR pull request 509, `docs/money-redraft/MIR-money-draft-15.md` at d0f77ae1; tagged hash `155a8f84516981f39f87d3ff149a27d4d1d3dbb4360c384095aff0f861ccc267`, as draft 15's report gives it; plain SHA-256 `1994a93f…`, checked against `PINS.md`), a draft, not a frozen core.*

> **WARNING.** Agreements draft 26 says of itself that it "is not to be used bare" (§0). In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP".
>
> This cMIP is built on a draft, not a frozen core: Money draft 15 (d0f77ae1) is under review, not LATEST; Agreements draft 26 (6b058a9a). Every stand-in it rests on is in `stand-ins/`, labelled with what it waits for. It is a proposal, DubPay's, not a decision. Where a receipt it reads counts in an agreement, the agreement's cMIPs answer for that, never this one.

*DubPay's session W5-C, 30 November 2026. The stint's wish, his words (26 November 2026): "We need to change the current wish to updating the core after the findings". Every sentence not quoted from him is DubPay's, or the MOR lead's where labelled so. Marks: TRACED (read at source, named), COUNTED (by code that can be rerun), INFERRED (DubPay's reading). Rules of this cMIP are C1 to C13; "Money rule N" is draft 15's at d0f77ae1; "draft 14 rule N" is `spec/MIR-money-draft-14.md` on MOR main. Licence: CC BY 4.0.*

## In plain words

Your identity has two keys: an everyday signing key, which a phone can hold, and a chain key, kept safe. If a thief steals the phone, they can sign a new payee pointer and send your payers' money to themselves, until you use the chain key to change the locks (a rotation) and throw the thief's acts out.

Then a question is left: someone paid the thief's pointer. Was that a fair payment to you, or not? Nothing in MOR has a clock, so nobody can tell from the acts alone whether they paid before you changed the locks or after. This cMIP answers it for an owner who names it, with the chain key, beside a clock of the owner's own choosing:

- Until you change the locks **and** anchor that change on your clock, every payment that followed your chain as it stood counts as paid to you. The theft is your loss, not the payer's.
- Once the change is anchored, a payment to what you threw out still counts if you yourself brought in a receipt of it, or if the payer anchored their receipt on your clock no later than your change. Otherwise it did not land where your chain stood.
- Where it cannot tell (a clock it cannot read, a rail that has not answered yet), it says so and never takes the payer's payment away on that ground.

It also keeps, from draft 14, one clockless rule: a payment answering your invoice cannot count on a pointer older than the one your invoice itself holds. And it tells you, before you sign, when you have chosen no clock, so that the loss of a theft would be yours.

It holds no money, moves none, signs nothing, decides nobody's obligation. The core keeps the payer's good faith; this cMIP only says, for one owner, how "the chain as it stood for that payment" is read after the chain changed.

*Parts 1 and 2 of the wave's form are the title and the warning, above; parts 3 to 13 follow.*

## 3. The task it plugs into

- **Task:** Custody, a task of its own, "next free number, pending Development's table" (the MOR lead's answer, 30 November 2026, MOR pull request 513, `docs/lead/notes/2026-11-30-answers-mo1.md`). In `stand-ins/S-C2-task-number.md`, labelled "stand-in: custody's task number, waits for Development's table". TRACED. (Since then, MOR main b2f917e's same note gives "custody 17", still not written in Development's table: S-C2.)
- **Socket:** a custody declaration in the identity's declarations slot, the chain key's slot, changed only with the chain key, in genesis or a rotation that counts (Identity rule 31; Money rule 2, as for the routing declaration). Draft 15 names no such field: `stand-ins/S-C3-custody-declaration.md`. Draft 15's report and companion send rule 29 and the clock declaration to "the custody cMIP, named in the chain key's slot" (companion 2.1). TRACED.
- **Its one question.** Draft 15's table has no row for it, so there is nothing to quote: a finding (part 13, F1). The MOR lead's words on what it produces: "which receipt counts after a change of the chain key". DubPay's proposed question, in S-C3: "As the payee's chain stood for this payment, did the entry it paid stand?"
- **What the core keeps.** The MOR lead's answer keeps the payer's good faith in the core: "a receipt to the entry the receiver's chain showed at payment counts". This cMIP never takes it away: it says how "showed at payment" is read for an owner who names it, and it never answers that a receipt counts for nothing (that is Money rule 5's). Draft 15 does not yet carry the sentence: `stand-ins/S-C7-core-good-faith.md`.
- **The way out.** This cMIP is about an identity, not an agreement. The owner leaves it by a rotation naming another custody cMIP or null, with the chain key, and needs no one's permission (`docs/dubs/common.md`, "The way out"). A lock change is still read on the clock named before it (C5), so leaving in the same rotation changes nothing for the payments that rotation affects.

One cMIP, one task, one socket. Routing (task 16) is a separate cMIP; routing's stand-in S-R4 ("the chain as it stood for a payment") waits for this one (part 5).

## 4. Parameters

The custody declaration's field holds the cMIP filling the custody task, by fingerprint, and its parameters, which only that cMIP reads (S-C3, written as draft 15 writes the routing declaration). This cMIP's parameters:

```cddl
custody-by-the-owners-clock = {
  ? clock: { main: [ hash, any ], ? backup: [ hash, any ] }   ; keys are the encoding's (S-C3)
}
```

| Parameter | Type | Meaning |
| --- | --- | --- |
| `clock` | optional | the owner's clock: draft 14's clock declaration (kind 1), moved here whole. Draft 14's words: "the main anchoring reference and, optionally, a backup, each a clock Module under the anchoring cMIP and its parameters, naming one clock (Envelopes, task "Anchoring"), in that order" |
| `main` | a clock Module (hash) and its parameters | the reference a lock change and the payer's receipts are anchored on first |
| `backup` | the same, optional | the reference used where the lock change is not anchored on the main one |

No `clock`: the owner names no clock, and every lock change counts as not anchored (C6). Draft 14's reason for who names the clock, kept: "Name your services, name your clock. An anchor is compared with another party's anchor, so somebody must name the reference, and it must be the party a thief cannot be: the owner, with the chain key." Since the parameters sit in the chain key's slot, the stolen signing key cannot change them.

The checker's vectors write a clock Module as a test name in place of `[hash, any]` (`stand-ins/S-C5-clock-answers.md`).

## 5. Accepts and produces

**Accepts** (S-C3's proposed row): the parameters; the owner's chain: its genesis and its rotations that count (Identity rule 28), what each keeps and voids (Identity rules 33 and 34; S-C4), and its declarations; the payee pointers (Money rule 1); the receipt asked about, and every receipt of the same payment (Money rule 11; S-C6), with the rail Module's answer to each (Money rule 9) and their anchors; the invoice the receipt `answers`, and what it cites; the clock Modules' answers (S-C5). For a payment to a refund route, the receipt naming the route (Money rule 16).

It never reads `serves`, an agreement's Terms or words, or whether anyone owes anything.

**Produces:** for one payment, two things.

1. **The chain that stood for it**: `kept` (no lock change touches what the payment followed: the chain as it stands, with C3's walk and C4's fork), or `before` a named lock change, or `after` it.
2. **Whether the entry its receipt's `paid` names stood in that chain**: yes or no, with Money's words: **valid, as shown**, with **fork** where C4 says; or **shown** where it cannot tell (C10), then naming the chain the payment followed; or **shown**, no answer, where it is not asked (C1, C2).

**For routing's S-R4** (DubPay W5-A, `reports/dubpay/wave-5/A/stand-ins/S-R4-chain-as-it-stood.md`): routing's R1 and R11 read "the chain as it stood for that payment" from this cMIP's first output. `kept`: the chain as it stands. `before` a lock change: the pointer, vault and routing declaration as they stood before that rotation. `after`: as they stand after it. Where this cMIP is not asked, the default of S-C7. Nothing in routing's rules changes; DubPay swaps S-R4 when this text is final.

**What more it needs, named:** a field for the custody declaration and a row for the task (S-C3); a declaration form (S-C1); a clock Module's statement that it reads a rail's proof (S-C5).

## 6. What it declares it needs

A clock: the owner's own, named in its parameters; with none, it still answers (C6). No keeper of its own: the rotations it reads count by the owner's homes' receipts (Identity rule 28), which are Identity's. No anchoring service of its own: anyone may anchor any act (Envelopes, "Anchoring"). In `stand-ins/S-C1-declaration-form.md`, labelled "stand-in: declaration form, waits for Development".

## 7. The rules

Each answer is in Money's words: **valid** (the bytes and the rules agree), **shown** (an act is held and its bytes are read, the rules giving no further answer), **as shown** (resting on the acts the verifier holds), **fork**. Every answer names this cMIP. "Stood" and "did not stand" are what the answer says of the entry; they are not new answer words. The rail's four words are the rail Module's (Money rule 9), never this cMIP's.

**Definitions.** The **owner** is the payee whose entry a receipt's `paid` names (for a refund route, C11). An **entry the payment followed** is the payee pointer or vault entry its `paid` names, and the routing declaration standing when the payer applied it (Money rule 3). A **lock change** is a rotation that counts (Identity rule 28) after which an entry a payment followed no longer stands: a pointer it leaves out or disowns (void, Identity rule 34), a vault entry it removes or replaces, a routing declaration it replaces (draft 14 rule 29's definition, in draft 15's labels). Its **point** is when the home receipts its quorum needs are all anchored (Identity rule 28; draft 14 rule 29); for a self-hosted identity, its rotation's own anchor.

**C1. Who is asked.** This cMIP answers only for an owner whose chain names it, read as the chain stood before the first lock change affecting the payment, or as it stands where there is none. It MUST NOT answer where:

- the entry is a pointer made for an agreement (`for`): an agreement has "no vault and no routing declaration" (Money rule 4), and no chain key; the answer is **shown**, not asked (K27);
- the chain names no custody cMIP: **shown**, not asked; Money's default applies (S-C7) (K28);
- the chain names another custody cMIP: **shown**, not asked (K29).

**C2. The grammar.** Parameters with any field but `clock`, or a `clock` with any field but `main` and `backup`, or without `main`, are not this cMIP's grammar: the answer is **shown**, no answer from it (K30). A payer's client MUST then say before paying that it cannot run the custody the payee declared (as Money rule 3 says of routing).

**C3. The walk: what the payee's own acts saw.** For a payment to the flow, with no lock change touching what it followed:

- Where the receipt `answers` an invoice, the pointer that stood is no earlier than the latest of the owner's pointers the invoice holds. An act holds what is reachable through its citations (`prev`, `objects`, `acks`, `refs`, directly or through what they cite), never a hash merely written in its payload (draft 14 rule 17). The walk passes only through acts the owner signed, never through another identity's act, and never through an act a rotation that counts voided (Identity rule 34). A receipt whose `paid` names an earlier pointer of the chain: did not stand, **valid, as shown** (K02, K03, K04).
- Otherwise, any pointer of the unbroken chain (Money rule 1) stood: a payment to an older flow stood (K01). Draft 14's stated cost, kept: "without a clock nothing can tell whether it came after the payee left that wallet, so a payee who abandons a wallet keeps it able to receive or moves what arrives there".

*Why only the owner's own acts* (draft 14 rule 17, kept): "The pointer is judged by the act of the one it pays, never by the act of the one who pays or drafts". In draft 15 the invoice is the payee's own act (Money rule 7), so the walk starts there. *Why not through voided acts* (INFERRED): an invoice the stolen key signed, which the rotation voided, would otherwise pull the floor up to the thief's pointer and put out a payment that reached the owner's own latest pointer (K04); draft 14 rule 29: "an act the rotation did not keep holds no pointer".

**C4. A fork.** Two of the owner's pointers naming one predecessor, neither voided by a rotation that counts, are a fork (Money rule 1). Until a rotation decides it, a payment to the last pointer before the fork, or to either side, stood, and the answer carries **fork** beside valid, as shown (K05, K06): a payer who held one side saw an unbroken chain, and a fork is the owner's to decide. A rotation that keeps one side decides it (Money rule 1; Identity rule 33): the side kept stood, with no fork shown (K07); for a payment to the side left out, that rotation is a lock change (C5 to C10).

**C5. The lock change, and its clock.** A payment a lock change affects is read by C6 to C10. Anchors are compared on the clock the owner's chain named before the lock change, never on one the lock change itself names (K23; draft 14 rule 29: "Anchors are compared on the clock the payee's chain declared before the lock change"). A rotation that replaces the routing declaration a payment followed is a lock change for it (K22), as a lowered vault limit was in draft 14.

**C6. Not anchored: it stood.** Where the owner named no clock, or no lock change affecting the payment is anchored on the main or backup clock, the payment stood, as the chain stood before the first of them: **valid, as shown** (K08, K09). Draft 14 rule 29, kept: "Until the change is anchored, the owner bears the loss", and "A payee that declared no clock has chosen no protection, as with no vault".

**C7. Anchored: what keeps it standing.** Where a lock change affecting the payment is anchored (C9 says which), the payment stood, as the chain stood before it, only where:

- (a) **the owner's own receipt shows it**: a receipt of the same payment (S-C6), signed by the owner on a line the rotation kept, or with a key the chain binds after it (K13); a receipt in the owner's name that the rotation voided does not (K14); or
- (b) **the payer's receipt is anchored at or before the lock change's point** (C8).

Otherwise it did not stand: **valid, as shown**, as the chain stood after the lock change (K12). This is draft 14 rule 29's "counts as made only if", in draft 15's labels: the claim is a receipt the payer brings in (Money rule 11).

**C8. Which anchors.** The anchors of the payer's receipts of the same payment (Money rule 11, "One payment, one count"; S-C6), counted only once one of those receipts is valid by its rail Module's answer (Money rule 9):

- On a clock whose Module reads the rail's own proof as the payment's anchor (S-C5; draft 14's example, "the Bitcoin clock Module and the on-chain rail"), the payment's point is the block that holds it, read through the payer's valid receipts; the receipts' own anchors do not count there (K17, K18).
- On any other clock, the earliest anchor among them counts (K10); an anchor at the point counts (K11).
- Where the lock change is anchored on the main clock, anchors on the main clock are compared. Where it is anchored only on the backup, anchors on the backup are compared, and a receipt anchored on the main clock also stands, "whatever its point" (draft 14 rule 29) (K15). An anchor on neither is no anchor for this (K16): "anchors on clocks that cannot be compared order nothing" (Envelopes, "Anchoring").
- Where no receipt of the payment is valid and none can become so (the rail Module answers invalid), anchors count for nothing (K20).

*Stated cost, draft 14's, kept:* "a thief and a payer together can anchor a pending claim in the window for a signed transaction they hold back, broadcast that very transaction after the lock change, and be protected; the owner bears, having accepted on-chain payments under a clock that cannot see them, and closes it by declaring Bitcoin as its clock."

**C9. Several lock changes.** Where several anchored lock changes affect a payment, the first of them decides (K21). A payment a lock change affects stays affected, even if a later rotation would let it follow the chain again (draft 14 rule 29).

**C10. Where it cannot tell.** Where the verifier lacks what it needs to decide C7 or C8, it answers **shown**, says what it lacks, and names the chain the payment followed (before the lock change); it MUST NOT answer that the payment did not stand. The cases: the clock Module's answer to the lock change's anchor is not held (K24); the clock Module's answer to a payer's anchor that would decide it is not held (K25); the payment's receipts are pending or unknown on their rail, so no anchor counts yet (K19; draft 14: "a claim written and anchored at payment, while the rail still answered pending, protects the payment once it is proven"). What it cannot read takes nothing from the payer.

**C11. A refund route.** For a payment to the refund route a receipt names (Money rule 16), the owner is that receipt's signer, and the entry followed is that receipt: the route stands as that receipt stands in its signer's chain, by C5 to C10 (K26). Draft 14 rule 17: "Money owed back follows this rule exactly". Whether anything is owed back is never Money's, nor this cMIP's (Money rule 16); whether a refund route counts at all, and any bound on it, is Money's and the routing cMIP's.

**C12. The owner is told** (*client conformance*: whether a notice arrived can never be checked; draft 14 rule 6).

- **No clock.** Before the owner signs a genesis or a rotation that leaves its chain naming this cMIP with no clock, or naming no custody cMIP, its client SHOULD say plainly, before it signs: a theft's loss will be the owner's, whatever it anchors (K31). Not when the chain names a clock (K32). It is said by the owner's own client: no message, no act (a rotation carries no header lines).
- **After a lock change.** The owner's client MUST obtain the home receipts that make up its quorum and anchor them on the main clock, and on the backup only where it cannot use the main one (K33, K38); it SHOULD anchor them through two independent anchoring services, or by its own transaction, at an urgent tier (draft 14 rule 29). With no clock, the client SHOULD tell the owner that what was paid to the chain before the rotation stands, the window's loss being the owner's (K34).
- **A fork seen by a payer.** A payer's wallet that finds the owner's pointer chain forked SHOULD send the owner an ordinary message to its inbox route (Identity; Envelopes), saying it saw a fork and which pointer it paid, and pay only the last pointer before the fork or the vault (K35). The message is a text act like any other: no Money act, as Money rule 17's "nowhere to pay" message.

**C13. The payer's and the payee's clients** (*client conformance*).

- A payer's client MUST read the payee's custody declaration and its clock before paying, as it reads the vault and the routing declaration (Money rule 3).
- **A payer's client that cannot anchor on any reference the payee's clock names MUST say so before paying: the payment will not be protected against a lock change** (draft 14 rule 29, kept) (K36).
- A payer's client SHOULD bring in its receipt at the moment it pays and anchor it promptly on the payee's main clock, and, on a rail whose proof is pending at payment, bring in a second once the rail answers valid. Draft 14 said MUST; here it is SHOULD, the payer's choice: a receipt is the payer's to bring in (Money rule 11), and "Giving without being named skips MOR" (draft 15's companion). A payer that brings no receipt keeps C6 and C7 (a), and may sign its receipt as a fresh identity hosted by itself (Identity rule 4).
- A payee's client signing an invoice SHOULD cite in `refs` the latest of the owner's pointers it can find (draft 14 rule 17's client conformance, from "an act that can pay its signer" to the invoice) (K37), so that C3's walk reaches it from any device.

## 8. What it never does

| Money keeps (draft 15) | How this cMIP leaves it whole |
| --- | --- |
| The payer's good faith, the core's sentence (the MOR lead's answer; S-C7) | it never answers that a receipt counts for nothing; it says which chain stood, and rule 5 decides. Where it cannot tell, it names the chain the payer followed (C10) |
| Rule 1, the pointer that counts, its fork, the rotation that decides it | C3 and C4 read rule 1 whole; a fork is shown, never decided by this cMIP |
| Rule 2, which pot by which key | it reads its own parameters from the chain key's slot only; the signing key can change no clock |
| Rule 5, the payee accepts its rails | it answers its second condition's "as the chain stood for that payment", and gives routing the chain for its third; whether a receipt counts is rule 5's |
| Rule 8, an invoice binds nobody | it reads an invoice only for the pointers it holds (C3); never its `serves`, never whether anyone owes it |
| Rule 9, the rail's proof | it reads the rail Module's answer as given and judges no proof |
| Rule 11, one payment, one count | which receipts are of one payment is the rail Module's answer (S-C6); it adds no count |
| Rule 12, nothing more of the payer | it adds nothing to a receipt; anchoring a receipt is the payer's choice (C13), and a fresh identity may sign it |
| Rule 15, settled or not, Money does no sums | it compares one anchor's point with another's, never amounts; settled or not settled is never its answer |
| Rule 16, whether anything is owed back | C11 reads where a route stands, never whether a refund is owed |

**Agreements draft 26 §6's guarantees** (who signed, what names what, a fork, the stated where, an anchoring, the unknown party's protection) are not reached: this cMIP answers for no agreement (C1). Where a receipt it reads counts in an agreement, the agreement's own clock (5.8.5) and its cMIPs answer for time and for the obligation, which is the agreement's; this cMIP's "stood" is never the Terms' answer (5.8.5: an anchoring the parties never signed "gives an answer only as that reader's").

It holds no money, moves none, signs nothing, makes no Money act, and decides no one's obligation.

## 9. The header lines a client shows for it

By the header, draft 1 (96bd525e). TRACED unless marked.

- **The custody declaration takes no line**: it rides in a rotation or genesis, and "Acts of Identity and of Text find no text, and carry no header lines".
- **On a receipt:** A6 `amount`; M1 `receiver` from `paid` ("header to add", draft 15's companion); C5 `chain` for `answers` (header to add). None says which chain stood.
- **D group** (where a client shows the custody declaration): D1 `cmip`, the fingerprint; D3 `tasks`, custody and its number (S-C2); D4: none, this cMIP states no fee.
- **A4 `clock`** is Agreements' Terms' clock; the owner's custody clock is not it.

**Lines a person would need that the header lacks** (INFERRED): (a) on a receipt, "stood as the chain stood before / after the rotation [id], on clock [id]", or "cannot tell: [what is lacking]"; (b) before paying, the payee's custody clock, and whether the payer's client can anchor on it (C13); (c) on the owner's side, every receipt that stands only because a lock change is not yet anchored (C6), so the owner sees money landing where it no longer points. Part 13, F7.

## 10. Stand-ins

Each in its own file under `stand-ins/`, labelled with what it waits for; none folded into this text.

| File | What | Waits for |
| --- | --- | --- |
| `S-C1-declaration-form.md` | what this cMIP declares it needs | Development's declaration form |
| `S-C2-task-number.md` | custody's task number | Development's table |
| `S-C3-custody-declaration.md` | the custody declaration's field and kind; custody's row | Money's next pass; the encoding |
| `S-C4-kept-and-followed.md` | what a rotation voids, and what a payment followed, by hand | the encoding (Identity's rotation format) |
| `S-C5-clock-answers.md` | anchors and points by hand; a clock Module that reads a rail's proof | Development; the anchoring cMIP |
| `S-C6-one-payment.md` | the receipts of one payment, and the rail's answer, by hand | the payment cMIP and its rail Modules |
| `S-C7-core-good-faith.md` | the core's good-faith sentence and the default with no custody named | Money's next pass |

This cMIP fills routing's S-R4 (part 5).

## 11. Vectors

`vectors.json`: 38 cases (COUNTED by the checker). Each holds acts in draft 15's field names (and Identity's genesis and rotation, written by hand: S-C4), the question, and the expected answer with its words and the rule that decides it. No bytes: keys are the encoding's. Identities (`ana`, `ben`, `cy`) are made-up test names; rails and units are regtest or signet test names; clocks are test names. Checker: `tools/dubpay/wave-5/custody/check.mjs`.

Each rule has mutants: the rule removed, or changed into another reading (33 in all, each named in plain words in the checker). A case matches only where its answer is the expected one and at least one mutant of its named rule changes that answer. Every mutant changes at least one case (COUNTED). Which cases decide which rule (COUNTED):

| Rule | Cases |
| --- | --- |
| C1 | K27, K28, K29 |
| C2 | K30 |
| C3 | K01, K02, K03, K04 |
| C4 | K05, K06, K07 |
| C5 | K22, K23 |
| C6 | K08, K09 |
| C7 | K12, K13, K14 |
| C8 | K10, K11, K15, K16, K17, K18, K20 |
| C9 | K21 |
| C10 | K19, K24, K25 |
| C11 | K26 |
| C12 | K31, K32, K33, K34, K35, K38 |
| C13 | K36, K37 |

Answer words given (COUNTED): valid, as shown, fork, shown. Ten cases answer that the entry did not stand (K02, K12, K14, K16, K18, K20, K21, K22, K23, K26); three cannot tell (K19, K24, K25); four are not asked or not this grammar (K27 to K30); eight are client conformance (K31 to K38). Used is not checked: the vectors agreeing with the checker shows that the text and the code say the same, not that custody is right.

## 12. Suite steps

The freeze test suite v38 (MOR branch `claude/freeze-suite-v38-rewrite-n7xipv`, c894ab4c, `spec/03-MOR-freeze-test-suite-v38.md`), every step touching good faith, the walk or "no clock". v38 is written on Money draft 14, so its rule numbers and words (obligation, claim, tip, price tag) are draft 14's. Reasoned, not run: each verdict is INFERRED, the cases cited COUNTED.

| Step (v38 line) | What it asks | With this cMIP | Result |
| --- | --- | --- | --- |
| Core, Envelopes (83): "Hash-linked ordering; provable forks ... no clock" | order without a clock | C3 orders by citations only (K02); C4 shows a fork (K05) | fits; not this cMIP's step |
| Core, Money (110): "a re-signed obligation naming a pointer the payee's acts never saw counting only as Money rule 17 selects" | rule 17's walk | C3 (K02, K03); draft 15 has no act the payer signs: the invoice is the payee's, and one the stolen key signs is voided by the rotation (K04) | half fits: the walk passes; "re-signed obligation" has no draft 15 act |
| Core, Money (114): "a thief changing the flow pointer cannot collect older obligations" | rules 17, 29 | after an anchored lock change, a payment to the thief's pointer stands only by C7 (K12); during the window, the owner's cost (K08, K09) | pass after the anchored lock change; as v38 says, not before |
| Core, Money (115): "Good-faith payment to an invalidated pointer counts as made; a payment that ignored the vault is not protected" | rule 29 | first half: C6, C7, C8 (K08 to K13); second half: the entry rule 3 gives is routing's (R11), so this cMIP is not reached | pass; half routing's |
| Core, Money (116): a payer's client that cannot anchor on the payee's clock says so before paying | rule 29's conformance | C13 (K36) | pass |
| 1.5c (254): a fan tips the thief's pointer; the contributor declared a clock and anchored the lock change: counts only if the fan's claim was anchored by the point; no clock or not anchored: counts | rule 29 | C6, C7, C8 (K08, K09, K10, K11, K12) | pass |
| 1.5c (254): "Accumulated royalties ... never to the thief's once the rotation is anchored"; "the thief ... re-issues an old obligation naming the new pointer, and it is invalid as an obligation" | rule 17 | the first: C7 (K12); the second: in draft 15 an invoice the stolen key signs is no invalid act (Money rule 7: signed by its payee), but void after the rotation (Identity rule 34), and holds no pointer (C3, K04) | half fits: "invalid" fails as written in draft 15's labels (F6) |
| 1.5c (254): the thief's pointer in a unit the vault lacks; two vault rails, one dies | rules 3, 29 | routing's (R5 to R8); a wallet that paid outside the entry rule 3 gives is not protected by rule 5, before this cMIP is asked | does not fit: routing's |
| 1.5c (254): "A second fan's client does not implement the clock Module ... says so, the payment unprotected" | rule 29's conformance | C13 (K36) | pass |
| 2.5c (293): a bare bake's seller "rotates to a point before" a sale | rules 29 and Identity 34 | where the rotation voids the pointer the buyer paid, it is a lock change: the buyer's anchored receipt keeps it standing (C7, C8, K10); the seller's own voided receipt saves nothing (K14); the price tag is gone from draft 15 | half fits: the price tag half is not Money's now |
| 9 step 6 (527): a refund owed to an anonymous payer's fresh identity, "paid where its claim names (Money rule 17)" | rule 17's refund | C11 reads the route in its signer's chain (K26); that it is owed is the agreement's | fits for where; "owed back" not this cMIP's |

## 13. Friction and breaking

Each with the rule's number and DubPay's lean. All INFERRED.

- **F1. No row, no field, not named in the MIR** (Money rules 2, 5; task table). Draft 15's MIR names no custody task, no custody declaration, and the word "custody" appears nowhere in it (COUNTED: `grep -c -i custody` on the MIR gives 0); only its companion and report send rule 29 there. Form part 3 asks for the row's one question, quoted: there is none. *Lean:* Money's next pass writes the row and the field as S-C3 proposes, with the number Development's table gives (S-C2).
- **F2. The good-faith sentence is not in draft 15** (rule 5). The MOR lead keeps it in the core; at d0f77ae1 rule 5 says "as the chain stood for that payment" and nothing more, and gives no default where no custody cMIP is named. *Lean:* the sentence in rule 5, and the default "every lock change counts as not anchored" (S-C7), so that an owner naming no custody is read as draft 14 read one naming no clock.
- **F3. "Counts" belongs to rule 5, not to this cMIP** (rules 5, 15). Draft 14 rule 29 said a payment "counts as made"; in draft 15, whether a receipt counts is rule 5's, and settled is rule 15's. This cMIP says only which chain stood and whether the entry stood in it. Another honest reader could have this cMIP answer "counts" directly. *Lean:* as written; it keeps the good faith in the core.
- **F4. The payer's receipt: MUST against Money's "skip MOR"** (rules 11, 12; draft 14 rule 29). Draft 14 made the payer's claim a MUST; draft 15 lets a payer give without being named (companion, "Giving without being named skips MOR"). *Lean:* SHOULD (C13); a payer who brings nothing in rests on C6 and C7 (a). A fresh identity can sign an anchored receipt.
- **F5. The walk has fewer acts to stand on** (rule 7; draft 14 rule 17). Draft 14's walk ran through the payee's signature acts, price tag and publication; draft 15 has the invoice only, and an invoice need cite no pointer. *Lean:* C3 from the invoice, with C13's SHOULD to cite the latest pointer; payments answering no invoice stand on any pointer of the chain, draft 14's stated cost.
- **F6. An invoice the stolen key signs is not invalid** (rule 7; v38's "invalid as an obligation"). In draft 14 the payer signed the obligation, so a thief holding the creditor's key could not; in draft 15 the payee signs the invoice, and the stolen key can. It is void only after the rotation (Identity rule 34), disputed where relied on. *Lean:* C3 skips voided acts in the walk; the suite's next version rewrites the step.
- **F7. The header shows nothing of custody** (part 9). *Lean:* a Money line on a receipt: "stood as the chain stood [before/after] [rotation], on [clock]", with "cannot tell" and its reason.
- **F8. A lock change's point rests on homes' receipts being anchored** (Identity rule 28; draft 14 rule 29). Draft 15 depends on Identity draft 16, which says when a rotation counts, not when its quorum is anchored; the point is draft 14's construction, carried here. *Lean:* stays this cMIP's; Identity need not change.
- **F9. A clock Module that reads a rail's proof has no field** (Development fields; draft 14 rule 29). *Lean:* a clock Module's specification states the rail Modules whose proofs it reads (S-C5), for Development.
- **F10. Routing changes as lock changes** (rules 3, 5). A rotation that replaces the routing declaration puts out payments made under the old one once anchored (K22). An owner who only tightens limits for safety affects payments made in good faith before it. *Lean:* as draft 14 (a lowered limit was a lock change); the payer's anchor protects it.
- **F11. A payment to a fork's side before any rotation stands** (rule 1; C4). Rule 1 tells a client to use the last pointer before the fork; a payer who held only one side did not see it. *Lean:* stands, the fork shown, the owner's to decide; the side the deciding rotation leaves out falls under the lock change rules.
- **F12. Not friction: another honest reading.** Another reader might let a payment stand whatever happens after an anchored lock change (the core's sentence read alone, K12 under mutant C7:anchors-ignored), so that no theft is ever the payer's. That is another custody cMIP of the same task, not a clash with a rule; this one keeps draft 14's "anchor or bear the loss".
