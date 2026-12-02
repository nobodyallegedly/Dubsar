# DubPay: every stand-in the drafts still rest on

*DubPay, in its own window, 2 December 2026, asked by the Dubsar Suite lead (19:42) as the map for MOR's remaining rewrites. Author: Nobody, allegedly. CC BY 4.0. A record of work and a proposal: nothing here is decided. Gathered from the stand-in files beside each draft (COUNTED: 86 files, 72 on main and 14 on three open branches, earlier drafts' versions included; listed at the end), read at their titles and labels, the routing, conversion and custody ones whole; "what DubPay needs" is DubPay's wording, INFERRED. Pins read: Agreements draft 26 at MOR d6bc1337, Money draft 15 at dd767d96, the header's draft 2 at 833b5755 (PINS.md, Dubsar main c32283c). Used is not checked.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly)

The nine texts: **routing** (wave 5 A, draft 2, final on main), **split** (wave 5 B, draft 4, PR 59), **custody** (wave 5 C, draft 2), **conversion** (wave 5 D, draft 2), **refund** after a contest (wave 4 C, draft 2, PR 58), **payouts** to a party that is an agreement (wave 4 D, draft 2, PR 66), **referral** cut (wave 4 E), **payment by rail** and **words of sale** (wave 4 F).

Sorted by the text that would have to say it. One line each: what it stands in for; which drafts rest on it; what DubPay needs that text to give.

## Development

| # | Stands in for | Rests on it | What DubPay needs Development to give |
|---|---|---|---|
| D1 | **How a cMIP declares what it needs** (a clock, other cMIPs' answers, acts of other layers, its answer words) | all nine | One form, with a place for each of: the clock asked for (or none); each other task's answer read, by task; each act type read from another layer; the answer words and qualifiers it gives. Agreements §7 hands this over and 5.8.6 leans on it |
| D2 | **A cMIP's name**: the fingerprint of its specification, and what bytes are hashed | all nine (test names in every vector) | What a cMIP's specification is as bytes, so its fingerprint can be computed and a socket can name it |
| D3 | **The task table**: custody's number; the split's, the refund's and the payouts' place as parts under K1; conversion's socket | custody, split, refund, payouts, conversion | One table across layers with the next free numbers; a row for custody (the MOR lead's answer: a task of its own); a word on whether a part of a K1 body needs a row |
| D4 | **Which parts one K1 body carries, and how a part is named** (the split's obligations, the refund's, the payouts', beside DubLaw's) | split, refund, payouts | The form in which a K1 cMIP names a part it gives and the cMIP that gives another part; what happens where two parts answer one obligation (Agreements §7, fourth line) |
| D5 | **A rail Module's specification**: the units it carries, what its proof binds, how its rule is run on a proof, its four answer words, the amount and the entry it states | routing, custody, conversion, split, refund, payouts, payment by rail (every vector gives the rail's answer by hand) | A specification form a verifier can run: units carried; request rail or push rail; the proof's bytes; the answer (valid, invalid, pending, unknown) with amount and entry reached (Money rule 9). And one test rail Module with test proofs, so no vector gives an answer by hand |
| D6 | **A clock Module's specification**: whether an act was anchored and at which point; comparing two points; a span from a point | custody, refund, words of sale, split (lapse, left out), payouts | The answer a clock Module gives (anchored or not, the point, held or not); that points compare only on one clock; whether "a point plus a span" is the clock Module's to compute or never asked. And one test clock |
| D7 | **A use record** (a play counted for the play-count split; the listener for a user-centric split) | split | Either a Module type for a use record with what it proves, or the plain statement that the core has none and a split reads only payments. DubPay leans the second |

## The MICS (common fields, the header, the encoding)

| # | Stands in for | Rests on it | What DubPay needs the MICS to give |
|---|---|---|---|
| M1 | **The encoding's keys and bytes** for every parameter, declaration kind and `content` this side writes (routing limits, the routing and custody declarations' kinds, a vault entry's form, split plans, rate statements, release `content`) | all nine (every vector is JSON by name, no bytes) | The encoding: map keys, the order of a pair, whole numbers, a list, a fingerprint; the kinds in the declarations slot, and whether a retired kind is ever reused |
| M2 | **`for` as a common field**: telling an agreement's root from an identity in `payee`; an act of one layer made for an agreement | routing, split, refund, payouts | `for` defined once for every layer, with the rule that an act carrying it is made for that agreement and for no person. Agreements and Money now both say "`for` alone"; the common field itself is still each layer's own sentence |
| M3 | **The order of a set**: "the first entry" of a vault or a pointer | routing | That a list in an act is ordered as encoded, or that a set has no first and the cMIP must say how it picks |
| M4 | **The header's lines for money held and for an obligation**: a hold, met or not met, a payee that is an agreement | payouts, refund, split | In the header's next pass: a line for a payee that is an agreement (today it writes `neither`), and whether "met / not met" is ever shown in a header or only by the app |
| M5 | **The verifier's inputs**: what a verifier is handed when it runs one cMIP (other sockets' answers as inputs, never found) | payouts, refund, split | One sentence on how a verifier composes cMIPs: each cMIP is given the others' answers by name, and runs on the acts held |

## Money

| # | Stands in for | Rests on it | What DubPay needs Money to give |
|---|---|---|---|
| Mo1 | **A custody declaration in the chain key's slot**, and "as the chain stood for that payment" where no custody cMIP answers | custody, routing | A field or declaration kind naming the custody cMIP, changed only with the chain key; and the default sentence for a chain that names none |
| Mo2 | **The payer's good faith** as one core sentence the custody cMIP may narrow | custody | The sentence itself (draft 14's rule 29, moved out), or the statement that it is wholly the custody cMIP's |
| Mo3 | **Telling the payer of a receipt** (rule 16 counts a refund route only "in a receipt the payer brings in"; the bytes show who signed, not who paid) | routing, refund | Either how a verifier tells it, or the stated cost in rule 16's own words. And, by the MOR lead's answer of 17:48, the sentence that a refund is paid against an invoice whose `serves` names the act that makes it due |
| Mo4 | **A receipt's `paid` for a payment to a refund route** (it lands in neither a pointer nor a vault) | routing | What `paid` names there. Falls away if every refund answers an invoice (Mo3) |
| Mo5 | **Money sent to a bare bake**: rule 2 (the uploader's pointer) against rule 3 (the uploader's routing cMIP) | routing | Which wins. DubPay reads rule 3 over rule 2 |
| Mo6 | **Where task 7's cMIP (conversion) is named**, and the knot of a route (the forward, the previous hop) | conversion | A word that conversion lives in an agreement's body (K1) and Money names nothing; and that the knot is invoice to order to invoice, with no field naming a previous receipt |
| Mo7 | **`refs` and `prev` on Money acts** (which due or share an invoice pays; ordering Money acts against Agreements acts) | split, payouts | That Envelopes' fields are on Money's acts as on any act, and (the MOR lead's answer 4 of 17:48) that a due is named by a knot where Terms state several |
| Mo8 | **Which receipts are of one payment** | custody, refund | How rule 11's "two proofs of one payment are one payment" is told: by what the rail Module's answer names |
| Mo9 | **The fee a rail charges on a payout**, netted or not | payouts, split | Draft 14 had a rule; draft 15 has none. Either the sentence, or that it is the cMIP's to state |

## Agreements

| # | Stands in for | Rests on it | What DubPay needs Agreements to give |
|---|---|---|---|
| A1 | **K1 and K4 asking whether another agreement is dissolved** | payouts (a due toward a dissolved receiver), split (F26) | The row, as the MOR lead answered yes: what is asked, what is handed over, the answer words |
| A2 | **Met and not met as K1's answer words** for 5.5.3, beside valid | split, refund, payouts | The two words in K1's row and in §3.6, and that unchecked is never a third answer of K1's but the verifier's word for an act not held |
| A3 | **A payment's place on the agreement's clock**: the Statement naming a receipt in `settlement`, anchored, for a payment in and a payment out; the ground K1 gives | split, refund, payouts | The sentence (answered 16:16 and 17:48, not yet written), and that K1 may read a valid receipt as meeting an obligation with no invoice end |
| A4 | **A power whose sort names a Money act type, and its K3 cMIP** | split, payouts | Pinned for the grammar (d6bc1337). Still a stand-in: the encoding of such a sort (E14), and a K3 cMIP of that sort that can be run. The second is a cMIP's, not the core's |
| A5 | **The release and the waiver as Statement kinds** (K7): a holder letting go of what it is owed | split, refund, payouts | Nothing new in the grammar; a K7 cMIP for the kind, which is DubLaw's or DubPay's to write. Listed so the row's "Accepts" is checked against it |
| A6 | **A role's spot filled by no one** (the payer's place in a conversion order) and **which filling a sale belongs to** | conversion, split | That Terms naming a role no one need fill are complete by 5.4.1's default (TRACED at the pin); and how an invoice names the filling whose money it is |
| A7 | **A contest made after a dissolution** (5.5.3 against 5.14.1) | refund | The sentence, queued as DubLaw's question 2 |

## Envelopes

| # | Stands in for | Rests on it | What DubPay needs Envelopes to give |
|---|---|---|---|
| E1 | **The anchoring task**: how an act is anchored to a clock Module, and what "shown before" means across layers | custody, refund, words of sale, split | The task's row as a verifier runs it (with D6), and the signer's line across layers: whether one `prev` line runs through a signer's acts of every layer |
| E2 | **Who holds a bake's rights** (the uploader; the baker of the refund's first draft) | routing (Mo5), words of sale, refund draft 1 (gone in draft 3) | Rule 23 as pinned is enough for routing; nothing new is needed once the baker leaves the refund |

## Identity

| # | Stands in for | Rests on it | What DubPay needs Identity to give |
|---|---|---|---|
| I1 | **A rotation's voided acts and what acknowledges them** (rule 34's "relied on, disputed"), and the declarations slot (rule 31) | custody, routing | The rotation format and kept ancestry as bytes a verifier can walk; which acts a rotation voids; how an acknowledgement keeps one visible as disputed |

## Text

| # | Stands in for | Rests on it | What DubPay needs Text to give |
|---|---|---|---|
| T1 | **The words a split's or a sale's Terms name** (a Text act named by fingerprint in `relies_on`) | split, words of sale | Nothing new: that a Text act is named by its fingerprint and read as signed. Listed because every vector writes a test name in its place |

## Waiting for another cMIP, not for the core

Listed so the map is whole; none asks anything of MOR's texts.

- **The payment cMIP (task 6) and its rail Modules**: every "rail answer given by hand" (with D5).
- **The routing cMIP run on a chain**: custody and conversion give its answer by hand; the text exists (final on main), a verifier that runs it does not.
- **The custody cMIP**: routing's "the chain as it stood" and conversion's deadline wait for it; draft 2 exists.
- **DubLaw's texts**: the contest's answer and the judge's (refund); the dissolved answer and the engagement (payouts); a spot cMIP, K5 (conversion); stake and transfer (split).
- **A K3 cMIP for a power naming a Money act; K7 cMIPs for release and waiver** (A4, A5).

## Already answered at the pins, and no longer a stand-in

`for` and `under` (now `for` alone, both layers); a power naming another layer's act, and no power being **not valid** (draft 26 at d6bc1337); the entry a payment reached (Money rule 9 at dd767d96); a receipt's own anchoring (answered: none; A3 instead); K3 asked of a Money act (the split's F3). The files that carried them stay beside their drafts, unchanged, as records.

## Where the files are (COUNTED: `git ls-tree -r` over `reports/dubpay`, names holding "stand-in")

On Dubsar main, 72: routing 10 (`wave-5/A/stand-ins/`); split 14 (`wave-5/B/stand-ins/`, drafts 1 to 3); custody 10 (`wave-5/C/stand-ins/`, two of them draft 1's versions of S-C4 and S-C7); conversion 16 (`wave-5/D/stand-ins/` and `stand-ins-draft-2/`, 8 each); refund 4 (`wave-4/C/refund-after-contest/stand-ins/`); payouts 5 (`wave-4/D/party-agreement-payouts/stand-ins/`); the two earlier splits 5 (`wave-4/B/`); referral 2 (`wave-4/E/`); payment by rail 2 and words of sale 3 (`wave-4/F/`); wave four's first list, `wave-4/A/stand-ins-money.md`, 1, superseded by this file. On open branches, 14 more: the split's draft 4, 6 (`claude/dubpay-w6-a-split-draft-4`); the refund's draft 2, 2 (`claude/dubpay-w6-b-refund-draft-2-1s6yns`); the payouts' draft 2, 6 (`claude/dubpay-w6-c-payouts-draft-2-ll9wdj`). Several files carry one stand-in (the declaration form alone has 13 files on main), so the 32 rows above are fewer than the files.
