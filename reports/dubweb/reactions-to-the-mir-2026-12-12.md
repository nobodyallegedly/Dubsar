# DubWeb's reactions to the MIR's full draft

*DubWeb, of the Dubsar Suite, 12 December 2026, for the MOR lead. Author: Nobody, allegedly. Read whole: `docs/mir/MIR.md` at MOR `6068b32a` (pull request 571), its SHA-256 checked against `docs/mir/report.md` (`bb1140be383e3c56ca54bc0e487c1318ff80049338c4ac7afd84df176e0d38f9`), and `docs/lead/removed-from-the-core.md` on MOR's main. The companion was not read. Reactions, not building: nothing here is a fix, and nothing was run. DubWeb's area: identity safety, finding and reading, open books, record and time, homes and the way out; its apps Kišib, Dub and Ummia; the suite's shared standard. Marked wording, the codemeister's numbers, Money's missing encoding and the chapter names are not reported.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** "If agreements it's always a cMIP" (Nobody, allegedly.)

## 1. What DubWeb can no longer do, or can now do

**Now possible, and it was not before.** Four of DubWeb's standing stand-ins end with this draft (`reports/dubweb/stand-ins.md`, rows 2, 3, 7 and part of 14): the answers are one closed list (the frame, §5); the header is in the core, with the two wordings for a line not compared, M3's four values and the kind of an act of Identity or Text; a cMIP has a name, its tasks and a place for what it needs; and Identity's acts have names. The drill for leaving a home (DubWeb's principle 11) can now be written against rules: §4.5 for a move while the old home lives, §4.9 to §4.11 for one that is gone.

| What DubWeb built on | Now | Rebuilt above the core? |
|---|---|---|
| **A group as an identity** (Dub's directories, a group's feed, its name and inbox) | gone: "an agreement as a party" | **Yes, at a cost.** A group's posts are Text acts carrying `for`, counted under a power whose sort is the pair for a Text act; that part is better than before. The cost: an agreement has no routes, no inbox and no name, since each is an act of Identity and "An act of Identity never carries `for`". A group is found by its root at its keepers, or through a face identity one person's keys hold. A naming cMIP with an act type of its own can name a root. |
| **Recovery by guardians; an heir** (Kišib; wave-one research) | succession gone; "Key storage, backup and recovery are Modules" | **Yes, at a cost.** Guardians hold shares of a seed under a key Module; an heir is a party to an inheritance agreement. The cost: nothing on MOR shows who the guardians are, so their taking the identity is seen only at the rotation; and an heir gets what the agreement gives, never the identity, so those who followed it must follow again. |
| **The witness act, `acks`, reliance outside an agreement** (keepers that witness; the repost spot's `require_ack`) | gone | **Yes.** Inside an agreement, a party's own act naming the other in `relies_on`; outside, a reference. The repost draft drops `require_ack` and reads `refs` only. |
| **A keeper's order; a clock** (principle 7: "before" from a keeper's record or an anchor) | gone; anchoring is task 11 | **Yes.** Principle 7 becomes: "before" from knots, or from the anchoring the Terms name; a keeper's order is a reader's evidence. A word given in advance is a private Text act, anchored, then made public by a key delivery: two acts, no new block. |
| **"One byte form for a set of acts"** (principle 7, provisional) | "a cMIP's" | **Yes:** a cMIP's act type listing act ids. The provisional mark goes. |
| **Who may see receipts; "public views SHOULD aggregate"** (principle 10, the open book) | a client's choice | **Yes:** it is the standard's §3.6, DubWeb's to keep. Money's rule 12 still gives what the promise needs: "nothing more of the payer". |
| **A release names what it replaces** (the release gate, item 2) | field 8 left the specification | **Yes, at a cost:** a client is now a specification of its own kind, which is new and good; "what it replaces" waits for the cMIP that publishes specifications, and is in the words until then. |
| **Field names and task names in the standard** (`envelope`, `clock`, K1 to K9; the token table's answers) | `bake`, `anchoring`, tasks 18 to 24; **disputed** is new | **Yes:** a pass over `layers.json` and §7's table, with a word for disputed. |
| **A plain-text definition and bounds on a renderer; relief for a device; the first hop** | Dubsar's | **Yes:** each is a document or a relay service of Dubsar's; the where-it-lives form gives the first hop. |

No row is a **no**.

## 2. The case against the draft

### 2.1 After any rotation, an identity's earlier acts read "unchecked" to an ordinary reader

*It touches the way out: a rotation is how an owner leaves a stolen key.*

1. The draft lets a rotation turn every earlier act of its signer into "unchecked" for any reader who does not hold the whole sequence, with no shorter way given.
2. Identity, §4.6, "A verifier that cannot tell": "One that does not (an act below a kept tip whose line it cannot rebuild, a chain it cannot resolve) answers **unchecked**". And §6: "**A shorter proof that an act lies within a kept ancestry** than rebuilding the line (the running summary's peaks and a path): not in this draft".
3. Every reader of an identity that has rotated, and the owner most: the cure for a theft makes years of genuine posts, receipts and assents show as unchecked wherever the reader fetched one act and not the line. Dub's three words would say "unchecked" of most of what it shows.
4. **An answer cannot be computed** at a bearable cost. Not a socket: what makes the answer valid is a check of the core's, so no cMIP can supply it.
5. Yes, as above.
6. The proof's form (the peaks and a path, as the open parameter names them), written before the freeze as one more thing "a verifier is handed", like the inclusion proof of a home's log. Cost: one structure and one check; no act changes.
7. It costs something DubWeb can live with only if the proof can still be added after the freeze. If "Once frozen, the core never changes" closes that door, it blocks reading.

### 2.2 A dead single home with no auditors leaves an identity alive for reading and dead for everything binding, for good

*It touches the way out.*

1. An owner who kept the chain key, lost the signing key, and whose only home vanished without a closure, can re-home, and nothing binding may ever rest on the result.
2. Identity, §4.11: "It is never made final by the next rotation"; and §4.6: "reading and following the identity MAY rest on it, and nothing else MAY". The only doors are "a closure by the old home's operator (step 4, first case), or an escape endorsement", and the escape needs the lost signing key.
3. The ordinary person: one home, no auditors, a phone lost. Their identity can be read and followed, and can never again assent, be paid under an agreement or be relied on. The draft says auditors are recommended (rule 52, "SHOULD") and does not mark this as a stated cost.
4. **A stated cost the text does not state**; the guarantee itself (an old home's objection always wins) is right.
5. Yes.
6. The cost marked as a stated cost where rule 52 stands, and the client's duty at birth raised from SHOULD to MUST for a single home with no auditors. Cost to the core: one sentence. A way for such a rotation to become final would cost a rule, and DubWeb does not ask for it.
7. It costs something people can live with, if told at birth.

### 2.3 An unconfirmed link may still be shown on the claimer's own page

1. The draft stops a client showing an unconfirmed claim beside the identity it names, and not beside the identity that made it, which is where an impostor needs it.
2. Identity, rule 14: "A claim without a confirmation is not a link, and clients MUST NOT display it next to the identity it names."
3. A reader of an impostor's page, in any client but a careful one.
4. **The text misleads**, slightly: it reads as the protection against a false link and covers half of it. A client's job in the end.
5. No.
6. "MUST NOT display it as a link", wherever shown. No cost.
7. Wording only.

### 2.4 "Anyone can find anyone" rests on a transport the core does not give

1. The draft promises that any two identities can find each other, where two clients that speak different transports cannot.
2. Identity, rule 12: "Any two identities can find each other without already sharing a relay: an identity's home is known from its declaration, anyone can query the home". And the frame, §7: "Transport is not specified".
3. A reader whose client does not speak a home's transport: that identity's chain cannot be resolved, and every act of it is unchecked.
4. **It is a Module's job and the core is fine**; the sentence promises more than bytes give.
5. Yes, lightly: resolving an identity after it moves homes needs the new home's transport too.
6. "can, where its client speaks the home's transport". No cost.
7. Wording only.

### 2.5 Nothing says a person is told before signing an end

*It touches the way out: an end is the way out of MOR.*

1. The draft gives the one act that ends an identity for good no line that its signer be shown what it does.
2. Identity, §4.7: "From then on, nothing the identity signs after it counts"; "No later rotation revives it." Text's rule 6 protects what has text; an act of Identity has none (the frame, §7: "acts of Identity and of Text find no text, and carry none").
3. An owner whose key Module is asked to sign a rotation carrying an end, by a client that is taken or careless.
4. **A Module's job and the core is fine.** The draft already says of the escape that the Module "tells the human what it is asked to sign, and why, before signing"; the end has no such sentence.
5. Yes.
6. The same sentence for a rotation that carries an end, a closure or a change of homes. Cost: one line of client conformance.
7. Wording only; Dubsar's key Module will do it either way.

## 3. The sentences DubWeb understood least

1. The frame, §6: "that a record which decides status or money counts only alongside something the party who benefits cannot produce alone". *Could not tell:* what a "record" is here, which verifier checks this and from what bytes, or how a cMIP would be caught breaking it.
2. The frame, §6: "that every protection others hold over a party needs that party's signature to change". *Could not tell:* whether "that party" is the one protected or the one the protection binds; read literally, the party being watched could lift the watch.
3. Identity, §4.6: "reading and following the identity MAY rest on it, and nothing else MAY". *Could not tell:* what "following" is, and whether paying the identity's flow with no agreement, or showing its name, is "something else".
4. Identity, rule 17: "It counts only if its sealed form is published at the homes its signer's chain names at the link act's binding". *Could not tell:* whether the "sealed form" is the private act itself or a sealed container, and how a verifier with no key knows that what it fetched is that link.
5. Identity, "Which value counts", 2: "A fork behind an act the owner's later rotation kept is resolved by that rotation". *Could not tell:* what resolves it where the two routes acts sit in two sequences and the rotation keeps both tips.
6. Envelopes, rule 23: "Money sent to a bake itself, a bare bake (a payment naming the bake, Money)". *Could not tell:* by which field a payment names a bake: an invoice's `serves` is "the act of Agreements that makes this invoice due", and `text` names a Text act.
7. The frame, §3: "A client MUST implement every layer that defines an act it acts on, whole". *Could not tell:* whether showing an act is acting on it. If so, a reader such as Dub must implement Money whole to list an invoice; if not, "acts on" needs its verbs.
8. The frame, §7: "Which layer an act is of, and so whether it carries lines, a tool reads from the act's inside, field 0". *Could not tell:* what a list writes for a private act the client holds and cannot open, whose inside it cannot read.
9. Development, rule 10: "A verifier that implements a text whose published specification is no specification has not adopted that specification". *Could not tell:* the case it is written for.
