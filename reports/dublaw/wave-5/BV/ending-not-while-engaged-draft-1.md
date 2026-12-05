# Ending not while engaged, draft 1

*Built on Agreements draft 26 at MOR `bbcdb0a0` (pull request 292, P18; SHA-256 `8f54292397f8d93c811a17e4a6c83e2faac96cc76a9544d18c03a59cbe157d7a`, checked), a draft, not a frozen core. NE-3 is built on a stand-in (`stand-ins/dissolved-answer.md`): K4's row, as pinned, does not let a condition ask what NE-3 asks (§13, B1).*

*DubLaw, wave 5, BV, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0 (`README.md`). Built to DubLaw's spec, `reports/dublaw/wave-5/spec-band-venue.md` (branch `claude/dublaw-w5-endings`, `c02ab78`), section 2; ground `ground-p18.md` beside it. Also read: `reports/dublaw/wave-4/B/ending-k-of-n-named.md` (rules KN-R1 to KN-R12; written before P18, its `under` read as gone), Money draft 15 at `31cdcbf0`, the header draft 2 at `54e5566a`, v38 at `c894ab4c` (each SHA-256 checked), MOR main `a6ef4e61`. Marks: TRACED, COUNTED, INFERRED, as in `engagement-draft-1.md`. Every rule below is the spec's, as it gives it; nothing is chosen here.*

> **WARNING.** **"Agreements is not to be used bare."** (draft 26, §0)
>
> His words (MOR's ledger, `docs/decisions.md`): **"This version of agreements is not to be used bare. Big warning needs to be placed on it."** and **"If agreements it’s always a cMIP"**
>
> This cMIP is a draft, built on a draft, and its central rule rests on a stand-in. Nothing here is a rule of the core. Test identities only; no real money.

**In plain words.** This is an ending condition a band writes into its own agreement. It says two things. First, as usual: the band ends when enough of the named members sign to end it (say, two of three). Second: not while the band is engaged. If the band has recorded an engagement in a deal (with a venue, say), the band cannot be dissolved until that deal is dissolved; and a deal is not dissolved while anything owed under it, the band's fee included, is unpaid. So the band stays able to sign for itself, a release that pays it among other things, for as long as the deal lives. A band that records no engagement is held by nothing here. One part cannot yet be built on the core as written: a condition may ask whether another agreement's ending condition is met, not whether it is dissolved.

## 3. The task it plugs into

- **Task**: K4, Ending condition (draft 26, §6). **Socket**: the Terms field `condition` (§4.2). One cMIP, one task, one socket. TRACED.
- **Its one question** (§6, K4's row): "Do these acts meet the ending condition?" TRACED.
- **Whose Terms**: the band's (B). It answers about B's ending, never about the deal's.

## 4. Parameters

The socket is a cMIP with its parameters, "which only that cMIP reads" (§4). TRACED. The parameters:

| Parameter | Type | Meaning |
|---|---|---|
| `named` | exactly as `ending-k-of-n-named` gives it (its §2): "a list of one or more positions in the Terms' `parties`, each an unsigned integer counting from 0, as encoding 3 counts `authors` (E13)" | "the parties whose signatures count: each a party named **as a signer** or **as an agreement** (§3.2), never one named by role; no position twice" |
| `k` | exactly as `ending-k-of-n-named` gives it (its §2): "an unsigned integer, `1 ≤ k ≤` the number of positions in `named`" | "how many of the named parties must sign one ending" |
| `engagement` | a fingerprint (§4.1, "a fingerprint") | the K7 fingerprint of the engagement kind (`engagement-draft-1.md`; `kind:test-engagement` stands in for it, `stand-ins/kinds.md`) |

`params` is a map of exactly these three keys; anything else is out of form (NE-1), as `ending-k-of-n-named`'s §2 holds its two.

## 5. Accepts and produces

As §6's K4 row (TRACED): it **accepts** "the Terms that name it, and the acts that would dissolve the agreement, with the signatures counted on them (5.5.2(a)); it may ask, from the acts held, whether another agreement's ending condition is met"; it **produces** "valid or not valid, with its ground: an act, or a time per the clock the Terms name; which acts meet it, and whose signatures they need, is part of that one answer (5.5.2); the same output for the same inputs, for anyone".

**What more it needs, named** (INFERRED), each given and never computed: the answers of other sockets (K2 for a pointer's Terms, K3 for an act made for an agreement, K7 for a kind that would dissolve, K9 for the stated where, K5 for a filling); the engagement kind's answer for each engagement held (EG-1, EG-2, EG-6); and, **beyond K4's row**, the verifier's own 5.5.3 answer for each deal an engagement names (`stand-ins/dissolved-answer.md`; §13, B1).

## 6. What it declares it needs

**Nothing**: no clock and no keeper (5.8.4). Where B's Terms name a clock, the ending acts are read on it (5.5.5, NE-5), but the condition does not need one. `stand-ins/declaration-form.md`, labelled "stand-in: declaration form, waits for Development".

## 7. The rules a verifier applies under it

Every answer names this cMIP, `ending-not-while-engaged` (a working name: `stand-ins/kinds.md`), as what it was checked under (§3.6, **Valid**). Answer words (§3.6): **valid**, **not valid**, **not shown**, **unchecked**, **fork**, with **as shown** where the answer rests on the acts held, and **per clock** never as a word of its own (a clock's order is the clock's answer, NE-5). It never answers **invalid** (no case of §4.4 is its) or **relied on, set aside** (the grammar's, 5.12.6).

- **NE-1** (MUST) Parameters out of form: as KN-R3, cited; an `engagement` that is no fingerprint likewise.
  - Restated: where `params` is not as §4 says (a position out of range, naming a role, or named twice; `k` outside `1..n`; another key; an `engagement` that is no fingerprint), a verifier MUST answer **not valid** for every ending, naming this rule, with the ground "parameters out of form". Cited: `ending-k-of-n-named`, KN-R3. INFERRED (the spec; KN-R3 was DubLaw's proposal). (NE-09, NE-10, NE-11.)
- **NE-2** (MUST) The signatures: at least `k` of the parties `named` have a signature counted on one ending, read exactly as KN-R1, KN-R2 and KN-R4 to KN-R6 read it, restated here on `for` alone (no `under`). Not met and an act not held could still meet it: **not shown**, as KN-R9.
  - **Who is counted** (as KN-R1). Only the parties at the positions `named`: each a signer, or an agreement by its root. A signature in any other name (a known party not named, one who is no party, a filling's holder) is not counted. A known party who also fills a spot is counted once, as a known party.
  - **How many** (as KN-R2). An ending is met where at least `k` distinct named parties have a signature counted on it. Each party counts once per ending, however many of its acts are on it.
  - **Which acts would dissolve B** (as KN-R4). (a) Each closing pointer: Terms whose `closing_pointer` names B's root, one ending each, judged by its own signatures, the assents to the Terms that carry it, the Terms act being its signer's; counting only once those Terms are complete (5.4.1); two pointers' signatures never add up (5.5.4, "Each pointer meets its own agreement's ending condition"). (b) Statements made within B of a kind whose K7 cMIP answers that it would dissolve B, all such Statements held read together as one ending (5.5.2(a): "Statements of every kind that would dissolve it are read together"). A pointer's signatures and Statements are never added together. An engagement is never among (b): its kind would not dissolve B (EG-3).
  - **In whose name a signature counts** (as KN-R5, on `for` alone). In the name 5.6.1 gives it: its signer's own, where it has no `for`; the agreement its `for` names, where that agreement's Terms give a power for that kind (sort `assent` for a pointer, the kind's fingerprint for a Statement) and the power's cMIP (K3) answers valid, or, with no such power, where every signer of that agreement signed the same act, its `for` naming it (5.1.2); and then never in its signer's own name (5.6.3). Where the K3 answer is not held: **unchecked**; where it answers not valid: in no name. That agreement's Terms must be held (else **unchecked**), complete and not dissolved (5.1.2). On a pointer, a signature counts only in the name of a party the pointer's own Terms name as a signer or an agreement (5.6.1(c): "Terms that carry a closing pointer count only in their own signers' names"). `for` naming a signer is not an Agreements act (§4.3, scenario 8.43), and never reaches this count.
  - **What is never counted** (as KN-R6). (a) A filling's holder, as such (5.6.1(c), 5.10.6). (b) An act not at its stated where (5.8.2): for a pointer, the where of the Terms that carry it (5.5.4); for a Statement, B's. (c) A tip of a signer's forked line, nor anything built on it, while the fork stands (5.7.2, 5.12.3); a fork made after the ending does not reach back (5.12.3). (d) An assent cancelled by a counter signature (5.4.5). And, where B's Terms name a clock, an act not yet anchored to it (5.5.2(a), 5.5.5).
  - **Not met** (as KN-R9). Where no ending is met by the acts held and an act not held could still meet it: **not shown**, **as shown**, with its reason, and never **not valid**: the missing act may exist (5.5.2(e)'s reasoning). Where a count needs something the verifier lacks and the signatures counted without it do not settle the answer: **unchecked** (as KN-R11; §3.6).
  - TRACED as cited in each line; restating KN on `for` alone: INFERRED (the spec). (NE-01, NE-08, NE-15; every case counts signatures.)
- **NE-3** (MUST) The engagements: for every Statement of the `engagement` kind held that counts (EG-1, EG-2, EG-6), the agreement it names is **dissolved** (5.5.3). One that is not dissolved: **not valid**, the ground that engagement act, "an engagement is open". One whose dissolution is **not shown**: **not valid**, the same ground, "not shown as dissolved". One whose Terms, or whose answer, the verifier lacks: **unchecked**.
  - TRACED for **dissolved**: 5.5.3, "It is dissolved once its ending condition answers valid and no open obligation under it is not met". **Built on a stand-in**: the verifier's 5.5.3 answer for the named agreement, given to the condition (`stand-ins/dissolved-answer.md`), since K4's row lets a condition ask only "whether another agreement's ending condition is met" (§13, B1). INFERRED (the spec).
  - An engagement that does not count (made in a member's own name; not at B's where; for another root) is not read (NE-6). An engagement whose own count is **unchecked** (its deal's Terms not held, EG-1; its K3 answer lacking, EG-2) makes this rule **unchecked**: "A missing act never becomes a yes" (§3.6). TRACED to §3.6; that it reaches here: INFERRED. An engagement whose count is **not shown** (a member's act lacking, EG-2) is read as not counting, as far as the acts held show (§13, F4).
  - The qualifier: **as shown** on **not valid**, since "That an agreement is not dissolved … is given as far as the acts held show, **as shown**" (5.5.3, **Answers of absence**). TRACED.
  - (NE-02 to NE-07, NE-16, W-03, W-05.)
- **NE-4** (MUST) Valid: NE-2 met and NE-3 met for every engagement held: **valid**, naming this cMIP, **as shown**: "no open engagement is held" is an answer of absence, never a proof that none exists (5.5.3, "Answers of absence").
  - TRACED: 5.5.3, "**Answers of absence.** … each is given as far as the acts held show, **as shown**, naming how many keepers it rests on, and never as a proof that nothing came after (§3.6)"; 5.5.2(d). Its ground: the act that carries the ending (the pointer's Terms, or the Statements) and who signed. (NE-01, NE-03, NE-07, NE-13, NE-16, W-05.)
- **NE-5** (MUST) Two endings: as KN-R8, with 5.5.5's sentence now pinned: two attempts ordered both ways by their signers' own lines are a **fork**, unless a clock orders them.
  - Restated: where two endings are each met with the other left out, a verifier reads their order from knots alone where B's Terms name no clock (5.5.5, 5.13.4): ending E2 comes after ending E1 where E2 cannot meet the condition counting only those of its signatures not shown after acts of E1 enough to meet it (as KN-R8). Then E1 is the official one: **valid**, naming it. Where neither comes after the other, among them two attempts ordered both ways by their signers' own lines: **fork**, both shown, neither chosen (5.5.5: "Two attempts ordered both ways by their signers' own lines are a fork, unless a clock orders them"; 5.12.1). Where B's Terms name a clock, the clock orders them, and they are no fork (5.5.5: "An anchored agreement dissolves anchored"); each ending is placed at the later of its acts (5.5.3, **Where a dissolution stands**, "at the later of the acts that meet the ending condition"; INFERRED that this places an ending against another). "Two anchored at the same point are the clock's to order; where it cannot, that clock's layer's to answer" (5.5.5): its order is given; where it gives none, **unchecked**. Where the order needs an act named and not held: **unchecked** (5.13.3).
  - TRACED as quoted; KN-R8's reading of "after": INFERRED (DubLaw's, wave 4). (NE-12 fork; NE-13 ordered by the clock; NE-14 at one point, the clock's order given.)
- **NE-6** (MUST NOT) Reach a filling (KN-R12, cited); count an engagement made in a signer's own name; read the deal's obligations itself.
  - Restated from KN-R12: this cMIP is never asked about a filling, and no answer it gives reaches one: an unknown party's filling stays under the Terms its proof names (5.10.6: "A verifier MUST NOT read any ending condition's answer as reaching an unknown party's filling"). TRACED.
  - An engagement with no `for` is its signer's act and counts for nothing as B's (EG-2; 5.6.3). TRACED.
  - Whether an obligation under the deal is met is K1's, the deal's body's (5.5.3: "as the body's cMIP answers (task K1)"); this cMIP takes the 5.5.3 answer whole and never reads the deal's words, payments or parts. TRACED. (NE-07, NE-15.)

**Where the spec gives no answer, and none is written here** (§13): NE-2 not met while NE-3 finds an open engagement (F2: the checker answers "no answer"; no vector); a pointer that can never meet the condition, KN-R10's case, which NE-2 does not carry (F3; no vector).

## 8. What it never does

Draft 26 keeps, beneath every cMIP (§6): "who signed (§5.1, §5.4, §5.6, §5.7), what names what (§5.13), a fork (§5.12), the stated where (§5.8), an anchoring (§5.8), dissolved or not dissolved, and met or not met (5.5.3), and the unknown party's protection (5.10.6)". TRACED. How this cMIP leaves each whole (INFERRED):

- **Who signed.** It counts signatures only in the names 5.6.1 and 5.1.2 give, on `for` alone; never an act made for B in its signer's name (5.6.3). The band's members are bound by its ending as the scheme they signed says (5.6.1(c); his words, "The known parties are protected by their signatures, or the signature scheme they agreed to.").
- **What names what.** It reads the deal only as the engagement names it, by fingerprint, in `relies_on` (EG-1); order only from knots in fields (5.13.3).
- **A fork.** It answers fork and never chooses (NE-5); it counts no stopped tip (NE-2).
- **The stated where.** It counts no act, and no engagement, that is not at B's where (NE-2, EG-6).
- **An anchoring.** It reads time only as the clock B's Terms name orders the ending acts (NE-5).
- **Dissolved or not dissolved, met or not met.** It answers only whether B's ending condition is met; whether B is then dissolved stays 5.5.3's (5.5.2(d)). The deal's dissolution it takes as the verifier gives it (the stand-in), never computing an obligation (NE-6).
- **The unknown party's protection.** NE-6, and NE-2's (a).

## 9. The header lines a client shows for it

The header, draft 2 at `54e5566a` (TRACED to its template):

- On B's Terms: **A3 `ending`**: "`conditions exist under` and the cMIP's `mspec`" … "Never what the conditions are"; **D1 `cmip`**, `in condition`; **D3 `tasks`**, `Agreements K4`; **D5 `parameters`**: "`as` the cMIP's `mspec` `reads them:`, then the translation of those bytes that the cMIP's own specification gives; where it gives none, `no translation given`"; **A1 `parties`**, the positions `named` points into.
- Beside A3, a client MAY show the verifier's answers "in those words": dissolved or not dissolved, with its reason (A3's note, citing 5.5.3); never in the header.
- On each engagement: C3, C5 (`relied on` the deal), A2 (`engagement-draft-1.md`, §9).

**Lines a person needs to decide, which the header lacks** (INFERRED; §13, H1 and H2): which engagements B holds, and whether each deal is dissolved; and, until Development gives the form for D5, what `named`, `k` and `engagement` say.

## 10. Stand-ins

Each in its own file, labelled with the rule it waits for:

- `stand-ins/dissolved-answer.md`: **stand-in: the dissolved answer given to a condition, waits for the MOR lead (K4's row)**. NE-3 rests on it.
- `stand-ins/declaration-form.md`: **stand-in: declaration form, waits for Development**.
- `stand-ins/kinds.md`: **stand-in: kinds and cMIP names, waits for Development** (`kind:test-engagement`, `kind:test-ends`, the working names).
- `stand-ins/who-may-sign.md`: the K3 cMIP the vectors' band names (it signs engagements by it).
- `stand-ins/test-identities.md`: **stand-in: identities as test names, waits for Identity**.

## 11. Vectors

`vectors/ending-not-while-engaged.json`: **21 cases** (COUNTED by the checker): 16 on the band's condition, and the companion's scenario 8.42 walked whole in five (W-01 to W-05: the venue ends V while the fee is held, **not dissolved**; V's own condition, **valid**; the band's condition, **not valid**; the fee released, **dissolved**; the band's condition, **valid**). Every rule NE-1 to NE-6 is named by at least one case; the words given on the band's condition are **valid** 7, **not valid** 7, **not shown** 2, **unchecked** 1, **fork** 1, and on the stand-in **not dissolved** 1, **dissolved** 1, with one **valid** under `ending-k-of-n-named` (COUNTED). **No bytes** (encoding 3 leaves the closing pointer's key open, and E11 and key 5 rest on no rule since P18). Identities are test names. The checker: `tools/dublaw/wave-5/band-venue/check.mjs`. Its code applies KN-R6 (a) and (b) and the clock's exclusion; KN-R6 (c) and (d), forked lines and counter signatures, are restated here and neither coded nor exercised by a vector (COUNTED: no case holds a forked line or a counter signature).

## 12. Suite steps

v38 names no stand-in this cMIP fills: `stand-in: ending by two of three signatures` is `ending-k-of-n-named`'s, and `stand-in: open obligation check` answers about "an unknown party's filling", not a deal. The steps that name the band, the venue or an ownership agreement as a party, with this cMIP in the band's (or owner's) `condition` (the report gives each whole):

| Step | How it runs | Result |
|---|---|---|
| 3.9al, a band that changes its singer | the old band, engaged under the venue's deal and the merchandiser's, cannot be dissolved by the new band's pointer while either deal is not dissolved; the venue renews (its deal ended and dissolved), the merchandiser exits (its deal runs on) | **fits in part**: the band's condition in v38 is `cmip-collective-control`'s tiers, which `named` and `k` cannot express (one socket, one cMIP); and v38's "The pointer closes the old band's agreement" becomes **not valid** while the merchandiser's deal lives, which is what v38's "runs on while that deal has standing obligations" asks, by another road |
| 3.9am, a collective cut in three | in "we are", the party the venue's deal names; a change to "we use" asks nothing of the venue; a new "we are" pointing to the old is **not valid** while the venue's deal is not dissolved | **fits in part**: as 3.9al for the tiers; the cut and this condition agree |
| 3.9aj, a publication over an ended owner | an owner agreement that recorded an engagement naming the publication cannot be dissolved while the publication is not dissolved | **fits in part**: the step's premise (the owner dissolves while the publication stands) cannot arise for an owner that recorded an engagement; for one that did not, the step runs as v38 writes it |
| 7.1, a subscription service | the publication names each group's ownership agreement as owners; nothing in the step asks an ending | **does not fit**: nothing in it plugs into this socket |

## 13. Friction and breaking

Each with the rule's number and a lean, INFERRED. The breaking point first.

- **B1. K4 cannot ask whether another agreement is dissolved (§6, K4's row; 5.5.2(a)). Breaking; built on a stand-in.** K4's row lets a condition ask only "whether another agreement's ending condition is met", and 5.5.2(a) lists what a condition is given without another agreement's dissolution. The deal's condition names the venue alone (`ending-k-of-n-named`, k 1): the venue can meet it while it still owes the band. A condition that could ask only that would free the band to dissolve while owed, and acts for the band would then count for nothing (5.1.2: "not dissolved"), the band unable to sign the release that pays it (DubPay's finding; `party-agreement-payouts-draft-1.md`, §5, point 3). NE-3 needs the deal's dissolution (5.5.3: condition valid and no open obligation not met), so it is built on `stand-ins/dissolved-answer.md`, the verifier's own 5.5.3 answer for the named agreement, given to the condition. **The question for the MOR lead** (the report's question 1): may K4 ask, from the acts held, whether another agreement is dissolved? *DubLaw's lean:* yes; one phrase in K4's row. *Gate:* his line "if openobligations are not met, agreement cannot be disolved" says what dissolved means, not what a condition may ask.
- **F1. The band held by the venue's act alone.** V's condition names the venue alone; V is never dissolved until the venue signs an ending of it, and while V is not dissolved NE-3 holds B open. The band's way out waits on the venue. This is "leaving an agreement follows the agreement" (`docs/dubs/common.md`, "The way out"): the band signed this condition. *Lean*: a deal offered with this condition also ends on a clock (DubLaw's ending by clock, wave 4), so that neither side holds the other for ever; the page says so as what it does not give.
- **F2. NE-2 not met and NE-3 not valid at once: the spec gives no order.** Where too few members have signed and an engagement is open, NE-2 says **not shown** and NE-3 says **not valid**; no rule says which answer stands. **Stopped here**: the checker answers "no answer" and names both rules; no vector is written. *Lean*, for DubLaw's spec: **not valid**, since no act not held can dissolve the deal from within B's acts; another reader may give NE-2's **not shown** first, by number.
- **F3. KN-R10 is not carried.** NE-2 cites KN-R1, R2, R4 to R6 and R9; KN-R10 (a pointer whose Terms name fewer than `k` of the named, which can never meet the condition: **not valid**) is not among them, and NE-2's **not shown** asks that "an act not held could still meet it". For such a pointer the spec gives no answer. **Stopped here**: no vector; the checker gives **not shown**, which the text does not strictly give. *Lean*: carry KN-R10, cited, in draft 2.
- **F4. An engagement whose count is not shown.** A member's act lacking (EG-2, **not shown**): NE-3 reads it as not counting, as shown. Another honest reader holds the band open on it, since the missing act may exist. *Lean*: as written, since the band has not yet engaged; the venue's client checks the engagement counts before the venue signs (the page).
- **F5. Reading another agreement's K1.** Through the stand-in, the band's condition depends on the deal's body's K1 answer, which K4's "Accepts" does not list (part of B1). A verifier lacking the deal's K1 cMIP answers the band's condition **unchecked** (NE-05's kind of case). *Lean*: as B1.
- **F6. Two endings on a clock: where each stands** (5.5.5, 5.5.3). 5.5.5 says the clock orders two attempts; an ending by several acts has no one anchoring. NE-5 places each ending at the later of its acts, reading 5.5.3's **Where a dissolution stands**. Another honest reader places it at its pointer's Terms act. *Lean*: as written; for the companion to say.
- **H1. The header shows no engagement.** B's A3 shows only that conditions exist; D5 shows the parameters only as the cMIP's own specification translates them, and the form for that is Development's ("no translation given" until then). Nothing shows which deals hold B open. **Where the header misleads**, by silence. *Lean*: a client shows, beside A3, each engagement B holds and the verifier's 5.5.3 answer for its deal, in those words (A3's note allows answers beside the line).
- **H2. The header's A2 still names `under`**: as `engagement-draft-1.md`, H1. For the header's next pass.
