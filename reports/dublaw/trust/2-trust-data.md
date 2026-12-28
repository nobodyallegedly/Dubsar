# 2. Trust data from MOR's record

*DubLaw, 28 December 2026. Author: Nobody, allegedly. CC BY 4.0. This file is about data and nothing else: what the record gives, what a dataset is, and what the narrowest need's dataset holds. It names no formula; that is `3-trust-scores.md`. Marks: TRACED (to the MIR as it stands at MOR's main, `docs/mir/MIR.md`, not pinned; or to a case study), INFERRED (DubLaw's reading), and his words where quoted.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

## 0. In plain words

Everything on MOR is a signed act, and an act never changes: it is published, or published again. So "trust data" is nothing anyone has to collect: it is what can be read off the acts. Three kinds of thing can be read. **Facts the bytes prove**: who signed what, what names what, which came first, whether a payment landed, whether an agreement is dissolved. **Things people stated**: a buyer saying the job was done, a judge's decision, a rating, an assessor's attestation; the record proves who said it, never that it is true. **Silences**: no contest within the window, no unmet obligation, no act after this one; always "as far as the acts held show".

A **dataset** is a selection of such readings, normalised into records, with its sources and its denominator written on every record. A **data cMIP** says which acts it reads, what a record holds, and how a participant's acts enter it. For the narrowest need, sales by vow, that is one record per sale.

## 1. Three kinds of trust data, and the rule for each

TRACED, the frame:

| Kind | What it is | The rule it carries | Example |
|---|---|---|---|
| **Computed** | what a verifier establishes from acts alone: a signature, a knot, an order, a settled invoice, a dissolution | every verifier answers alike; the answer names the rule and the acts it rests on | this receipt answers that invoice, which serves that assent (Money, rule 13) |
| **Stated** | what someone signed about the world: a confirmation, a rating, a decision, an attestation | "For any answer about the world …, a verifier MUST report who stated it"; the record keeps the word, not the truth | the buyer's Statement of kind `confirmed`; the assessor's attestation |
| **Absence** | nothing found: no contest, no later act, no unmet obligation | given **as shown**, naming what it rests on and, where Terms name keepers, how many of them; "No reader proves that nothing came after" | no contest held within the window, at both keepers named |

Two more rules shape every metric:

- **Who can make it alone.** The frame keeps, beneath every cMIP, "that a record which decides someone's status or money counts only together with something that the party it benefits could not have produced alone". A seller's own "delivered" Statement is theirs alone; a receipt on a rail, a buyer's confirmation, a judge's decision are not. Every metric below says which it is.
- **Only what counts, counts.** An act not at the stated where is no act of the agreement (5.8.2); a tip of a fork, and what is built on it, counts for nothing until resolved (5.12.3); a private act counts only once opened; an act under Terms not yet anchored counts for nothing yet (5.8.5); an act left out or disowned by its signer's rotation is not valid (Identity, rule 34), and **disputed** where another party relied on it (5.12.10). This is also where his line lands: only what someone committed to counts, never what they explored. A draft offer never completed, a message, a sealed act nobody opened, an act in a tip that stopped: none is data.

## 2. The inventory: what each layer's acts yield

TRACED to the MIR's chapters; the trust reading in the right column is INFERRED.

### Identity

| Acts | Trust facts they yield |
|---|---|
| genesis; home receipts with log positions; log summaries and cosignatures | the identity's age and continuity: when it first appeared at a home, how many receipts its homes signed, whether an auditor cosigned the home's log; a rotation's place in the log |
| rotations; what a rotation keeps and leaves out (rule 34) | how often keys changed; which earlier acts the owner left out or disowned, and so which counterparties now hold a disputed act |
| homeless rotations; objections; absence statements; escape endorsements | the home's reliability (absence statements against it), contested control of an identity (objections), and an owner's escape |
| names and withdrawals; link claims, confirmations, terminations (task 3) | outside identities the owner tied to this one, confirmed by both sides, and when they were cut |
| credentials (task 1) | what a third party attested of the identity, by a cMIP the reader adopts: a licence, "one person, one name", a check passed |

### Text

| Acts | Trust facts |
|---|---|
| Text acts | none of their own: the words a body names, an offer's description, a review's text; what they say is a cMIP's reading, never the core's |

### Envelopes

| Acts | Trust facts |
|---|---|
| bakes, their chains and sequences | works and versions bound to their uploader: a maker's body of work, its lineage, who named whom |
| references (`refs`) | "look at this": the only naming that stands on nothing; a rating that merely references a job is weaker data than one made within the job's agreement |
| public and private acts; key deliveries | what the signer chose to show, and to whom; a private act counts only once opened, so consent to be read can be given by delivering the key |
| relays' answers to fetch | whether a home or keeper holds an act, does not, or cannot be reached: the reliability of the places acts live |

### Money

| Acts | Trust facts |
|---|---|
| invoices (`payee`, `to`, `serves`) | who asked whom to pay, under which assent; the payer, where the invoice is addressed (rule 11) |
| receipts (`answers`; brought in by payee or payer, "evidence on equal footing") | that money moved, on which rail, how much, for which invoice; two witnesses of one payment, either side's |
| invoice ends; settled or not settled (rule 15) | how many invoices were closed, how, and how long after the invoice (where anchored) |
| the refund route; `paid` (rule 16) | money that went back, tied to the receipt it refunds |
| payee pointers and their forks; a disowned pointer | where a payee is paid, and payments that landed on a pointer later disowned: **disputed** obligations (5.12.10) |
| the rail Module's four words on a proof | valid, invalid, pending, unknown: a rail's and a payer's reliability over many receipts |

### Agreements

| Acts | Trust facts |
|---|---|
| Terms; assents; the completion (task 19) | who offered what, who agreed, when Terms were complete |
| dissolved, not dissolved, disputed (5.5.3); closing pointers | agreements ended cleanly, ended with a dispute open, or never ended |
| obligations met or not met (task 18) | what was owed and whether it was met, by the body's cMIP; an unmet obligation past its term, where anchored |
| contests, with standing (5.14.1) | who said a sale was not respected, counting only from a party or a filling's holder |
| Statements of a kind a cMIP defines (task 23): confirmations, releases, decisions, delivery statements, ratings, corrections | the stated facts of a sale, each with its signer; a judge's decision naming the contest it decides |
| counter signatures; resolves; forks (5.12) | agreements walked away from before completion; signers whose own line forked, and how the fork was resolved |
| spots and fillings (task 22) | who joined open offers, by which proof; which spots still take new parties |
| powers, and acts made `for` an agreement (5.6) | who acted for whom, under which power; a mandate's use |
| keepers (5.8); the anchoring (5.8.5) | whether an act is at the stated where; when an act existed by (task 11): the only durations the record gives |

### Development

| Acts | Trust facts |
|---|---|
| specifications and their creators; acts that name a cMIP in a socket (rule 15: usage is evidenced by a party) | how widely a cMIP, a Module, a rail, a client is used, by whom, since when; a creator's record |
| a successor specification ("a mismatch is a bug", rule 24) | faults found and fixed, by a new name |
| relay programs and clients published (kinds 9 and 10) | which software a party says it runs; nothing in any act marks the client that made it |

## 3. The catalogue of metrics

A metric is a count, a ratio or a duration over the acts above, for one subject, with its denominator and its source. The columns: the kind (C computed, S stated, A absence); whether the subject could produce it alone (the frame's guard); what faking it costs; which case studies ask for it (by number); whether it belongs to the narrowest need (N). The costs are INFERRED.

| # | Metric | Subject | From | Kind | Denominator and source | Alone? | Cost to fake | Studies | N |
|---|---|---|---|---|---|---|---|---|---|
| 1 | sales settled | seller | invoice ends naming a valid receipt | C | all invoices the seller issued under its offers, from the stated where or the seller's own published acts | no: a receipt on a rail | a real payment, and its rail fee, per sale | 12, 16, 08, 09 | yes |
| 2 | distinct buyers | seller | the invoices' `to` and the assents' signers | C | sales settled | no | one identity per fake buyer, with age and a home | 12, 16 | yes |
| 3 | confirmations received | seller | buyers' Statements of a confirming kind | S | sales settled | no | a colluding buyer per sale | 12, 16, 14 | yes |
| 4 | contests received; upheld; dismissed | seller | contests with standing; decisions | S | sales settled | no | a contest needs standing: a paid sale | 12, 16, 13 | yes |
| 5 | refunds given | seller | receipts to a refund route, `paid` | C | contests upheld, or sales | no | a real refund | 12, 16 | yes |
| 6 | time to settle; time to deliver; time to decide | seller, buyer, judge | anchoring points of invoice, receipt, confirmation, decision | C | sales with every act anchored to the Terms' anchoring | no | anchoring late is the subject's own loss | 12, 16, 15 | yes |
| 7 | open obligations, past term | seller, buyer | the body's cMIP's met or not met; anchoring | C/A | agreements not dissolved, as shown | no | none; it is an absence | 12, 16, 21 | yes |
| 8 | acts disowned that others relied on | anyone | rotations (rule 34); **disputed** (5.12.10) | C | all acts of the subject others relied on | yes, and it costs the subject | self-harm | 12, 14, 21 | yes |
| 9 | identity age and continuity | anyone | genesis; home receipts; log positions | C | one identity | no: a home's receipts | time, and a home that keeps a log | all | yes |
| 10 | forks in the subject's own line | anyone | 5.7.2 | C | the subject's acts within agreements | yes | none; it is a fault | 12, 16 | yes |
| 11 | payments made on time | buyer | invoice to receipt, anchored | C | invoices addressed to the buyer | no | paying | 12, 16 | yes |
| 12 | contests filed; share upheld | buyer | contests with standing; decisions | S | sales the buyer paid | yes for filing; no for upheld | each contest exposes the buyer to a judge | 12, 16, 13 | yes |
| 13 | confirmations given, and how soon | buyer | confirming Statements; anchoring | S | sales the buyer paid | yes | none, but it is a gift to the seller | 12, 16 | yes |
| 14 | ratings given; ratings received | buyer, seller | rating kinds, receipt-bound | S | sales the two share | no (receipt-bound) | a paid sale per rating | 12, 14, 16, 17 | yes, as stated data |
| 15 | reciprocity of ratings | rater | the order of the two sides' ratings, by anchoring or by naming | C | pairs of mutual ratings | no | sealing until both rated removes it | 12 | yes |
| 16 | decisions given; declined; overturned at a later stage | judge | decision kinds; a later stage's decision | S/C | contests assigned to the judge | no | a contest per decision | 12, 16, 21 | later |
| 17 | who named and who paid the judge | judge | the power in the Terms; the receipt paying the judge | C | decisions | no | none; it is on the record | 12, 21 | later |
| 18 | predictions borne out | reviewer, assessor, expert | a review kind naming the work; a later attainment or outcome act | S then C | reviews with a later outcome, by matter | no | a true outcome | 14, 21, 11, 20 | no |
| 19 | attestations given; later contradicted | assessor, authenticator, metric service | attestation kinds; later contests, decisions, other attesters | S/C | attestations | no | a second independent attester | 14, 16, 15, 09 | no |
| 20 | corrections and retractions published | author, outlet | correction kinds naming the original | S | works published | yes, and it costs | none | 11, 21 | no |
| 21 | credits named; works' lineage honoured | maker, aggregator | bakes' chains; receipts to the works named | C | works that name sources | no | paying the lineage | 08, 09, 14, 19, 21 | no |
| 22 | fee share taken | platform, matcher | the split's receipts | C | settlements the platform matched | no | none; it is visible | 12, 15, 16 | later |
| 23 | obligations met before dissolving | collective, agreement as a party | 5.5.3 per agreement | C | agreements the party was in | no | meeting them | 12, 16, 21 | later |
| 24 | log continuity; cosignatures; absence statements | home, relay, keeper | log summaries; cosignatures; absence statements | C/S | summaries published | no | an auditor | all | later |
| 25 | fetch answers: held, not held, unreachable | relay, keeper | the three verbs' answers | C | fetches a reader made | no | none | all | later |
| 26 | rail proofs valid, pending, invalid | rail, payer | the rail Module's words per receipt | C | receipts on that rail | no | none | 12, 16, 18 | later |
| 27 | adoption: acts naming the specification | specification creator | sockets naming it; receipts under it | C | acts held | no | real use | 19, 20 | no |
| 28 | successors published; faults named | specification creator | new specifications naming the old | S/C | specifications | yes | none | 19 | no |
| 29 | counterparty concentration | anyone | who dealt with whom: `to`, assents, `for` | C | sales | no | more identities | 12, 16, 20 | yes, for sybils |
| 30 | provenance clusters | anyone | shared home, shared keeper, shared payee rail, mutual-only dealings | C | identities in a dataset | no | real diversity | 12, 16, 20 | yes, for sybils |
| 31 | stake posted, and lost | anyone | a stake agreement; its receipts | C | stakes | no | money | 16, 20, 12 | later |
| 32 | credentials held | anyone | task 1 | S | one identity | no | an issuer | 12, 14, 18 | later |

Three remarks. First, rows 1 to 15, 29 and 30 are the narrowest need; the rest are the same shapes for other subjects, and a data cMIP for them is the same cMIP with another record form. Second, every "stated" row is weak alone and strong beside a computed one: a confirmation beside a receipt, a rating beside a settled sale, a review beside a later outcome. Third, row 8 is new in MOR and belongs nowhere else: on other systems a disowned statement vanishes; on MOR it becomes **disputed**, both sides named, as long as someone relied on it by an act.

## 4. The narrowest need: a sale by vow, as a record

The vow left the core: it is "a Text act and an agreement's Terms; a cMIP for offers" (the removal list), the plan's item 7, not yet written. So the sale below is written in the MIR's pieces, as the offer cMIP will have to use them; where the offer cMIP names things otherwise, the record follows it. INFERRED throughout; the case study (12, section 1) gives the shape: "a job, a settlement, a rating".

**The sale, act by act.**

1. **The offer**: the seller's Terms, their words a Text act (what is promised), with a spot for the buyer (task 22) or the buyer named; a price (`amount`); an anchoring named, where durations are wanted; keepers named, where a denominator is wanted; in `powers`, the three Money pairs (invoice, receipt, invoice end), without which no Money act counts in the agreement's name; a body cMIP whose parts give the obligations and read the kinds below.
2. **The buyer's assent**, filling the spot or as a named party; the Terms complete.
3. **The invoice**, signed by the seller, `serves` the assent, `to` the buyer where addressed, made `for` the agreement.
4. **The receipt**, brought in by the seller or by the buyer, `answers` the invoice; the rail Module's word on its proof; the invoice end, and **settled** (Money, rule 15), or the obligation met from the receipt alone, as the body's cMIP says it reads it (task 18).
5. **The buyer's word**: a Statement of a confirming kind ("received as promised"), or a contest with standing (the buyer's contest, DubLaw's C3), or nothing.
6. **The seller's word**: a Statement of a delivery kind, with what the kind accepts as evidence; it is the seller's alone and settles nothing.
7. **A decision**, by the judge the Terms name (DubLaw's J2), naming the contest; **a refund**, a receipt to the buyer's refund route naming the refunded receipt in `paid` (DubPay's refund); **a release** by the one owed.
8. **The ratings**, each a Statement of a rating kind made within the agreement, by the buyer about the sale and by the seller about the buyer, where the parties chose a kind that takes both.
9. **The end**: dissolved, not dissolved (an obligation not met), or disputed.

**The record** the data cMIP produces for one sale, every field a fingerprint or a word of the core, nothing of the Text's content:

| Field | Holds | From |
|---|---|---|
| `sale` | the root of the sale's agreement | the Terms |
| `offer` | the Text act of the words, and the offer cMIP, by fingerprint | `body` |
| `seller`, `buyer` | identity hashes; `buyer` only where §5 allows | the Terms' signer; the assent's signer |
| `amount` | Money's form | `amount` |
| `invoice`, `receipts[]`, `settled` | act ids; settled or not settled, with the invoice end | Money |
| `rail_word` | valid, invalid, pending, unknown, per receipt | the rail Module |
| `buyer_word` | confirmed, contested, none, with the act id | the kinds; 5.14.1 |
| `seller_word` | delivery statement's act id, or none | the kind |
| `decision`, `refund`, `release` | act ids, or none | the kinds; Money, rule 16 |
| `obligations` | met, not met, disputed, per obligation | task 18; 5.12.10 |
| `end` | dissolved, not dissolved, disputed, as shown | 5.5.3 |
| `points` | the anchoring point of each act above, where anchored, and the anchoring's identifier | task 11; 5.8.5 |
| `where` | the keepers named, and which of them held each act | 5.8 |
| `ratings[]` | act ids of the ratings, with signer and kind | the kinds |
| `source` | from which acts the record was built: the stated where, the parties' published acts, keys delivered | the data cMIP |
| `as_of` | the latest anchoring point among the acts read, and the set of acts held | the data cMIP |

**What the record refuses:** acts not at the stated where, where keepers are named; tips of unresolved forks and what rests on them; private acts whose key the reader does not hold; acts under provisional Terms; ratings by anyone without standing (shown as their signer's act, not the sale's); a seller's delivery statement as proof of anything but that the seller said it.

**What the record says of absences:** "no contest", "no confirmation", "no later act" are each written with `source` and `where`: as shown, at these keepers, from these acts. A dataset built only from what sellers published says so on every record, and a reader weighs it as the research weighs a platform that hid its denominator.

**What it is in Development's terms** (INFERRED, for the lead): the data cMIP fills no task and is named in no socket; it is a specification with a rule anyone can run over acts (Development, rules 18 and 22), producing records. A record published as an act is signed by whoever ran the rule, a data service, naming its inputs by fingerprint so that anyone can run the rule again and compare; a client may run the rule itself and publish nothing. Either way "reputation computed by anyone, owned by no one" holds, because the rule and the inputs are public and the output names them.

## 5. Willing participants, and the payer private

His line: "cMIPs can be used to gather the data of willing participants, then the client offers the use of the cMIP as an option." The lead's bound: a payer is private. In MOR's bytes, consent has three shapes, and the data cMIP uses all three.

1. **The seller consents by the offer.** An offer whose Terms name the data cMIP (in the body's parameters, which only that cMIP reads) says: sales under these Terms feed this dataset. Publishing the offer is the seller's consent, and the buyer reads it before assenting (the header's D lines show the cMIPs a Terms act names).
2. **The buyer consents to the sale being counted, not to being named.** A receipt carries "nothing more of the payer" than the invoice's `to`; a roaming invoice carries no `to` at all. So the record counts the sale for the seller from the receipt alone, and names the buyer only where the buyer signed a public act within the sale (an assent, a confirmation, a contest, a rating), or delivered its key. A buyer who wants a customer record of their own publishes; a buyer who wants none buys under a one-time identity and gets exactly that: no record. That is the cheap-name trade, chosen by the buyer, and the client says so when it offers the option.
3. **Sales made in private enter a dataset by key delivery.** A private act counts only once opened. A participant who deals in sealed acts and still wants a record delivers the keys of those acts to the data service of their choice, and to no other: consent is the delivery, scoped to one reader, withdrawn by not delivering next time. Nothing in the core needs to change for this; it is Envelopes' private delivery used as consent.

Two consequences the client must show. A dataset's coverage is only as wide as its willing participants, so every score built on it is a score among the willing, and the record's `source` says so. And a customer's score exists only for customers who chose to be seen; "customers of vows" are scored on what they published, never on what sellers published about them without their act.

## 6. Open points of the data

- **A rating that survives its author's rotation.** The case study's witness act is gone. What MOR gives now: a rating disowned by its signer's rotation is not valid (Identity, rule 34), and **disputed** where the rated party relied on it by an act that names it (5.12.10). So the ratee who wants a good rating to outlive the rater's rotation signs a short "keep" Statement naming it; a rating nobody relied on simply falls. INFERRED: the rating kind should say so in its header line, so a seller's client offers the keep.
- **Retaliation.** Both sides rate in sealed acts; each delivers its key only once both ratings are anchored (task 11); a rating kind may refuse a rating anchored after the other side's key delivery. A cMIP's rule, costing the core nothing.
- **The denominator.** Where the offer's Terms name keepers, the data cMIP counts the sale's acts from the stated where and says so; where they name none, it counts from what the parties published and says that instead. The two kinds of record should never be mixed without the mark.
- **Durations need anchoring.** Time to deliver, time to pay, recency: each exists only where the Terms name an anchoring and the acts are anchored to it; an act "anchored late" is placed late, the signer's own loss (5.8.5). A record with no points carries no durations, and a score that wants them says what it does without them.
- **The `to` field.** An invoice addressed `to` the buyer names the buyer in the seller's act; sealed, it is readable by the reader the seller chose. Whether the offer cMIP should prefer roaming invoices for privacy, or sealed addressed ones, is the offer cMIP's (item 7), and the data cMIP follows it.
- **A rating's form.** The gig case study's three answers (receipt-bound only; receipt-bound plus open reports; rater-weighted) are, in the MIR's pieces: a kind within the agreement, counted by 5.14.1's standing; a free act type (Development, rule 18) naming a subject with no sale behind it, shown apart and weighed apart; and a score cMIP's choice. The data cMIP records the first two apart, never summed.

## 7. What the core needs

Nothing found. Every row above is read from acts the MIR already gives, and every open point closes with a cMIP's rule or a client's behaviour. Two things to watch at the pin, neither a request: that the frame's guard ("could not have produced alone") stays, since the whole catalogue leans on it; and that 5.12.10's "rests on" keeps `relies_on`, since the "keep" act depends on it.

## Sources

- The MIR at MOR's main, `docs/mir/MIR.md` (sha256 `eb18dae5…`): the frame §2 to §6; Identity §3 and rules 31, 34; Envelopes §4.2, §4.3, task 11; Money rules 1 to 17; Agreements 5.5.3, 5.6, 5.7.2, 5.8, 5.10, 5.12.3, 5.12.10, 5.14.1, tasks 18 to 24; Development rules 15, 17, 18, 22, 24.
- MOR, `docs/lead/removed-from-the-core.md` (the vow; the witness act; Control's accounting).
- MOR's case studies 12 ("One Reputation, Many Trades", draft 7), 14 ("Shown, Not Listed", draft 6), 16 ("No Firm Required", draft 4), 11 (journalism, draft 3), 21 (academic publishing, draft 3), 15, 19, 20.
- Dubsar: `docs/decisions.md`, 11 December ("trust, the narrowest need") and 28 December; DubLaw's held drafts on their branches, `reports/dublaw/wave-5/C3` (the contests, pull request 68) and `J2` (the judge, pull request 56); DubPay's refund (wave 4 C, draft 2, pull request 58). *(The three locations corrected by the Dubsar Suite lead at the merge, 28 December; the text is DubLaw's.)*
