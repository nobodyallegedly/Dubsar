# Engagement, draft 1

*Built on Agreements draft 26 at MOR `bbcdb0a0` (pull request 292, P18; SHA-256 `8f54292397f8d93c811a17e4a6c83e2faac96cc76a9544d18c03a59cbe157d7a`, checked), a draft, not a frozen core.*

*DubLaw, wave 5, BV, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0 (`README.md`). Built to DubLaw's spec, `reports/dublaw/wave-5/spec-band-venue.md` (branch `claude/dublaw-w5-endings`, `c02ab78`), section 1; ground `ground-p18.md` beside it. Also read: Money draft 15 at `31cdcbf0` (SHA-256 `36779977…`, checked), the header draft 2 at `54e5566a` (`7c73a115…`, checked), the freeze test suite v38 at `c894ab4c` (`18d5f16b…`, checked), MOR main `a6ef4e61`. Marks: TRACED (to a numbered rule of a pinned text, quoted short), COUNTED (by the checker, rerunnable), INFERRED (DubLaw's proposal). Every rule below is the spec's, as it gives it; nothing is chosen here.*

> **WARNING.** **"Agreements is not to be used bare."** (draft 26, §0)
>
> His words (MOR's ledger, `docs/decisions.md`): **"This version of agreements is not to be used bare. Big warning needs to be placed on it."** and **"If agreements it’s always a cMIP"**
>
> This cMIP is a draft, built on a draft. Nothing here is a rule of the core. Test identities only; no real money.

**In plain words.** A band is an agreement among its members. When it makes a deal with a venue, the band can also write, inside its own agreement, one short act: "we are engaged under that deal, from now until it is dissolved." That act is an engagement. It names the deal, nothing more; it opens no debt, pays nothing, and says nothing about how the deal stands. It counts only if it is truly the band's act: made for the band, by whoever the band's own terms let sign for it, or by every member. Other texts read it: the band's ending condition (`ending-not-while-engaged`), which keeps the band from dissolving while an engagement is open, and the deal's completion, which can ask for it before the deal is complete.

## 3. The task it plugs into

- **Task**: K7, Kind (draft 26, §6). **Socket**: a Statement's `kind` (§4.3: "a socket (task K7): the fingerprint of the cMIP that says what a Statement of this kind states"). One cMIP, one task, one socket. TRACED.
- **Its one question** (§6, K7's row): "What does a Statement of this kind state, and which cMIPs read it?" TRACED.
- **Where it is made**: within the band's agreement B: its `terms` names B's Terms (§3.1, **Agreement**: "every Statement whose `terms` names it"). TRACED.
- Read by the K3 power whose sort is this kind (§4.2, `powers`: "A power whose sort is a K7 kind is for every Statement whose kind names that cMIP, whatever parameters that Statement's kind carries"). TRACED.

## 4. Parameters

**None.** The spec gives this kind no parameter, and this text adds none. A Statement of this kind carries **no `content`**: the kind requires none (§4.3, `content`: "as the kind requires"). A `content` present is out of form (the spec); what answer that gets is not given: see §13, F1.

## 5. Accepts and produces

As §6's K7 row (TRACED): it **accepts** "the `kind` fingerprint, the Statement's `content`", with its own parameters, the acts held and the clock's answers (§6, opening); it **produces** "the meaning of `content`, and how cMIPs may read it; among them, whether a Statement of this kind would dissolve the agreement it is made within (5.5.2), whether it is a contest (5.14.1), or gives a power (5.10.7). Acts it relies on are named in a field (§5.13), never in `content` alone".

**What more it needs, named** (INFERRED), each given and never computed (§3.1, **Task**: "These grammar rules take a task's output and use it where they need it; they never compute it themselves"): the completion of B's Terms (K2, or 5.4.1's default); the K3 answer of B's power for this kind (`stand-ins/who-may-sign.md`); K9's answer for the act (5.8.2); whether B is dissolved, and the act's place against that (5.5.3, 5.6.4).

## 6. What it declares it needs

**Nothing**: no clock and no keeper (5.8.4). The form of the declaration is Development's and not yet written (§7): `stand-ins/declaration-form.md`, labelled "stand-in: declaration form, waits for Development".

## 7. The rules a verifier applies under it

Every answer names this cMIP, `engagement` (a working name for its fingerprint, `kind:test-engagement`: `stand-ins/kinds.md`), as what it was checked under (§3.6, **Valid**). Answer words are draft 26's (§3.6): **valid**, **not valid**, **not shown**, **unchecked**, with the qualifier **as shown** where the answer rests on the acts held ("Where the check rests on the acts held, its answer is given **as shown**", §3.6, *A task's output*); and, for bytes at fault in their form, **not an Agreements act**, which "never reach[es] these grammar rules" (§3.6). This kind never answers **per clock** (it reads no time), **fork** (a fork of B's lines is the grammar's, 5.7.2) or **relied on, set aside** (the grammar's, 5.12.6).

- **EG-1** (MUST) `relies_on` names exactly one act: a Terms act that names B, by its root, among its parties. Otherwise **not valid**, "no deal named". That Terms act not held: **unchecked**.
  - TRACED for the field: K7's row, "Acts it relies on are named in a field (§5.13), never in `content` alone"; §4.3, `relies_on`, "fingerprints of every act, of this agreement or another, that this act relied on". TRACED for the party: §4.2, `parties`, "or an agreement (its root)". TRACED for **unchecked**: §3.6, "an act named in a field that it does not hold". Which act, and that it is one: INFERRED (the spec).
  - The faults, each a vector: `relies_on` absent (EG-10), naming two acts (EG-07), naming a Terms act that does not name B (EG-08): **not valid**; naming an act not held (EG-09): **unchecked**.
- **EG-2** (MUST) It counts only as B's signature (5.1.2): `for` names B's root, and B's Terms give a power whose sort is this kind and whose cMIP answers valid, or every signer of B signed the same act. Made in a signer's own name, with no `for`: shown as that signer's act, **not valid** as an engagement.
  - TRACED: 5.1.2, "An act is signed by an agreement x when its `for` names x, by its root; x's Terms … are complete (5.4.1) and not dissolved (5.5.3), and give a power for acts of that kind … and the cMIP in that power's socket (K3), applied to the acts held, answers valid", and "Where x's Terms give no such power, x signs by every one of its signers: one act by each of them, its `for` naming x"; 5.6.3, "An act with no `for` is made in its signer's own name only. It MUST NOT later be counted as made for anyone else."
  - **`for` holding a signer's identifier**: **not an Agreements act** (§4.3, `for`: "the root of the agreement the act is made for … never a signer"; §4.1's table, "a field holding another kind than its own"; scenario 8.43). TRACED (EG-05).
  - **`under` present**: **not an Agreements act** (§1: "One field is no longer given: `under`"; §4.1's table, "a field these tables do not give"). TRACED (EG-06).
  - The answer words where B's signature fails, each applied from 5.1.2 and §3.6 (TRACED): the power's cMIP answering not valid (EG-11), the signer none of B's signers where B gives no such power (EG-13: 5.1.2, **One level**, "Its signers are the parties its own Terms name as signers"), or `for` naming another root (EG-16): **not valid**; the power's K3 answer not held (EG-12): **unchecked** (§3.6, "A missing act never becomes a yes, and never a no"); no power and a member's matching act not held (EG-03), or B's Terms not shown as complete (EG-17): **not shown** (§3.6, **Not shown**: "that an act not held, and named by none held, might establish it"; 5.1.2, "x has signed once an act so matched is held from every one of its signers").
  - Counted: under the power, by a manager who is no party (EG-01; scenario 8.42: "who holds a power is the cMIP's"); with no power, by every member (EG-02). **valid**, **as shown**, naming this cMIP.
- **EG-3** (MUST) It states one thing: B is engaged under the Terms it names, from this act on, until that agreement is dissolved. It declares that it is no contest, would not dissolve B, and gives no power (K7's three questions, §6).
  - TRACED for the three declarations: K7's row, "whether a Statement of this kind would dissolve the agreement it is made within (5.5.2), whether it is a contest (5.14.1), or gives a power (5.10.7)". What it states: INFERRED (the spec). So: it is never among "Statements made within it of a kind that would dissolve it" (5.5.2(a)); never read under 5.14.1's standing; and gives no power (5.10.7). (EG-18, EG-19.)
- **EG-4** (MUST) Readers: an ending condition (K4), a completion (K2), clients. Each reads the Terms it names, by fingerprint, never anything else.
  - TRACED: 5.13.2, "A verifier MUST NOT read an act as having relied on an act it does not name"; §3.1, **Fingerprint**, "referred to by that identifier and nothing else". Which readers: INFERRED (the spec). The K4 reader is `ending-not-while-engaged`, draft 1 (NE-3); the K2 reader a stand-in (`stand-ins/completion-with-engagement.md`). (EG-18.)
- **EG-5** (MUST NOT) Open, meet or move any obligation; say anything of the deal's own state.
  - TRACED for whose obligations are: §3.3, **Obligation**, "by its Terms' words as the body's cMIP reads them (task K1)"; 5.5.3, "as the body's cMIP answers (task K1)". INFERRED: the rest (the spec). Whether the deal is dissolved is the verifier's 5.5.3 answer for the deal, which a reader asks of the deal; the engagement never carries it. (EG-18, EG-19: the deal dissolved, the engagement still says nothing of it.)
- **EG-6** (MUST) It counts only at the where B's Terms state (5.8.2), and not if made after B is dissolved (5.5.3).
  - TRACED: 5.8.2, "An act that is not there is no act of the agreement: it counts for no answer"; 5.5.3, "Nothing made within an agreement after it is dissolved counts under it"; 5.6.4, the act's place against the dissolution, "from knots (§5.13), **as shown**". Not at the where (EG-15), or shown after the acts that dissolve B (EG-14): **not valid**. Where nothing shows its order against B's dissolution: **not shown**, as shown (5.6.4: "the act is **not shown** as counting through those Terms, and nothing more"); no vector.

**The order the faults are named in.** A form at fault first (§4.4, case 1: "None of these reaches the grammar rules"); then EG-1, EG-2, EG-6, as numbered. The spec gives no other order; each vector holds one fault.

## 8. What it never does

Draft 26 keeps, beneath every cMIP (§6): "who signed (§5.1, §5.4, §5.6, §5.7), what names what (§5.13), a fork (§5.12), the stated where (§5.8), an anchoring (§5.8), dissolved or not dissolved, and met or not met (5.5.3), and the unknown party's protection (5.10.6)". TRACED. How this kind leaves each whole (INFERRED):

- **Who signed.** It counts only as B's signature, in the names 5.1.2 and 5.6.1(b) give, never in its signer's own (5.6.3); a manager who signs it signs with the manager's own key and acts for B, never for a member (5.6.1(b): "`for` names an agreement, never a person").
- **What names what.** The deal is named in `relies_on`, by fingerprint; nothing in `content`.
- **A fork.** Two engagements by one signer from one `previous` are the grammar's fork (5.7.2), and neither counts while it stands (5.12.3); this kind adds no fork of its own.
- **The stated where.** EG-6.
- **An anchoring.** It reads no time; on Terms naming a clock, the grammar places it (5.8.5).
- **Dissolved or not dissolved, met or not met.** It states neither of the deal nor of B (EG-5); it would not dissolve B (EG-3).
- **The unknown party's protection.** It names no filling and reaches none (5.10.6); a filling's holder can make no engagement for B, a filling giving no power (5.10.7).

## 9. The header lines a client shows for it

The header, draft 2 at `54e5566a` (TRACED to its template):

- **C2 `signer`**: the manager, or each member.
- **C3 `kind`**: `Agreements, Statement`, then `under` and this cMIP (the header's own word for a K7 kind, not the field).
- **C4 `text`**: through B's Terms, by `terms`.
- **C5 `chain`**: the deal, `relied on`.
- **A2 `for`**: B's root. The header's A2 still reads "Agreements, Statement, `for` and `under`" and its value "then `under` and the Terms' `mact`": written before P18; no act of draft 26 now carries `under` (§13, H1).
- **D1 `cmip`**: this kind's `mspec` `in kind`; D3 `Agreements K7`.

**Lines a person needs to decide, which the header lacks** (INFERRED): on the deal's own header, nothing shows that the band has recorded an engagement naming it: the venue's client must look for it within B, at B's keepers (§13, H2).

## 10. Stand-ins

Nothing here rests on Money. Each in its own file:

- `stand-ins/declaration-form.md`: **stand-in: declaration form, waits for Development** (5.8.4, §7).
- `stand-ins/kinds.md`: **stand-in: kinds and cMIP names, waits for Development** (5.2.1; `kind:test-engagement`).
- `stand-ins/who-may-sign.md`: **stand-in: who may sign for the band (K3)**, waits for DubLaw's power cMIP on `for` alone.
- `stand-ins/test-identities.md`: **stand-in: identities as test names, waits for Identity**.

## 11. Vectors

`vectors/engagement.json`: **19 cases** (COUNTED by the checker), each a set of acts in draft 26's field names, what the cMIP is given, the question, and the answer expected with its word, qualifier and rule. Every rule EG-1 to EG-6 is named by at least one case; the words given are **valid** 4, **not valid** 9, **not shown** 2, **unchecked** 2, **not an Agreements act** 2 (COUNTED). **No bytes**: encoding 3's E11 still writes `[0, signer: hash]` and its key 5 is `under`, both resting on no rule of draft 26 since P18 (encoding 3, E11's and E20's P18 notes), so no case is written as bytes. Identities are test names. The checker: `tools/dublaw/wave-5/band-venue/check.mjs`, which says in its first lines that it checks the text against the vectors and is not a verifier of the core.

## 12. Suite steps

v38 names no stand-in this kind fills (its fourteen, "Stand-ins"). The steps in which a band or a venue deals as an agreement, run with this kind recorded within the band's agreement (the report gives the four steps whole):

| Step | How it runs | Result |
|---|---|---|
| 3.9al, a band that changes its singer | the old band records an engagement naming the venue's deal and one naming the merchandiser's; the venue's renewal is a new deal, and the new band records its own | **fits in part**: v38 writes no such record; nothing in the step conflicts with one, and `cmip-collective-control` would hold the power for it |
| 3.9am, a collective cut in three | the engagement is made within "we are", the party the venue's deal names, never within "we use" | **fits in part**: the cut keeps it where the deal names the band; v38 writes no such record |

## 13. Friction and breaking

Each with the rule's number and a lean, INFERRED.

- **F1. A `content` present: the spec cannot be built here as pinned.** The spec says "a `content` present is out of form" and gives no answer word. Draft 26's §4.1 table lists as not an Agreements act only "`resolves` or `continues` on a Statement of another kind than `resolve`; `role` on a Statement of another kind than `assent`" among fields a kind does not carry; §4.3 gives `content` "as the kind requires"; encoding 3 (E20) accepts it for a K7 kind, "optional, any value". So no pinned text says what a reader answers. **Stopped here**: no rule word is written for it, no vector, and the checker reads no `content`. *Lean*: for DubLaw's spec (not the MOR lead's): either **not valid**, naming EG-3 (the kind states one thing), or the K7 row's own "the meaning of `content`" read as "none".
- **F2. One signing lets `relies_on` differ** (5.1.2, **Which acts are one signing**: "their `previous` and `relies_on` may differ"). Where B gives no power and its members sign, each member's act names the deal in `relies_on` (EG-1), the only field K7's row leaves for it ("Acts it relies on are named in a field"). Two members naming two different deals are one signing by 5.1.2, and no text says which deal B is engaged under. The vectors' members all name the same deal; no case is written for different deals. **Breaking** for an engagement signed by every member, as the core stands. *Lean*: a question for the MOR lead (the report's question 2): may a K7 cMIP require that `relies_on` match across one signing, or does 5.1.2 name the fields that must?
- **F3. The faults' order.** The spec gives EG-1, EG-2, EG-6 and no order where several fail; §4.4 orders only the grammar's cases. Each vector has one fault. *Lean*: as numbered.
- **F4. An engagement whose count is not shown.** EG-2 answers **not shown** where a member's act is lacking; NE-3 reads only an engagement "that counts", so a reader may treat such an engagement as nothing yet (the condition's text says how it reads it, NE-3). Another honest reader could hold the band open on it.
- **H1. The header's A2 still names `under`** (header draft 2, A2, "`for` and `under`"; value "then `under` and the Terms' `mact`"). Draft 26 at P18 has no `under`. **Where the header misleads**: a client following A2 looks for a field no act may carry (an act carrying it is not an Agreements act, EG-06). For the header's next pass.
- **H2. No line ties the deal to the band's engagement.** The engagement names the deal; the deal names nothing of the engagement (unless the completion stand-in asks for it, and then only in the band's assent's `relies_on`, C5). A venue reading only the deal's header cannot see whether the band recorded one. *Lean*: the venue's client fetches B's acts at B's keepers before signing (the page).
