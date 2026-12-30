# The statement of the relay and home program, draft 1

*DubWeb, 29 December 2026, in its window, no session. Author: Nobody, allegedly. The words a relay program publishes, in the form the MIR's rewrite gives them (Development, §3, "The statement of a relay program"; the frame, §7), written for `relay/` as it stands at Dubsar main `6097a9f`, read and not run (`reports/dubweb/prep/fetch-relay-survey.md`; the lead's map, `reports/lead/notes/2026-12-28-relay-program-map.md`). **Built on a draft, not a frozen core**: the rewrite is read, not pinned (`PINS.md`), and the program itself still speaks the transport cMIP's draft 7 on the core of 12 December. Every stand-in is in `stand-ins.md` beside this file, labelled, and none is folded into the text; one, field 16, was settled by his word the same evening and is kept there as settled. When the pin comes, these words are published as the Text act a specification act of kind 9 names at field 9; until then they are a draft in this repository and nothing on MOR.*

*This statement is of a program, not of a relay. It says nothing of any running relay: not its address, not its operator, not its price, not how long it keeps, not whom it serves. A relay's claim to run this program is its operator's signed word; what a running relay keeps, for whom, at what price and for how long is its operator's, in the operator's signed acts and in the Terms it sells under.*

## 1. What this program is

`mor-relay` is one program that runs a server in one of two roles: a **relay**, or a **home**. A relay takes in acts, sealed containers and locked media that anyone lodges, keeps them byte for byte, and serves them to whoever fetches: by act id, by the hash of a container or of locked media, and in a feed ordered by arrival at this server. A home does everything a relay does and, for the identities whose chain acts name its operator, holds their identity chains checked under Identity's rules, signs a home receipt for each chain act it accepts, keeps a log of its receipts with a signed summary after each, signs an objection to a homeless rotation of an identity it serves, and serves identity records and log proofs.

The program reads the outside of every act. It opens a public act to check what can be checked from the bytes alone; it reads nothing of a private act's inside, and need not. Nothing it says is signed but the receipts, summaries, objections and routes its operator signs as everyday acts of its own; a server in the relay role has no operator and signs nothing. What a relay holds is no evidence that an act is valid, what it lacks is no evidence of anything, and the order in which it holds acts is no order of the core.

## 2. The three verbs

- **Lodge:** answered. Anyone lodges an act, a sealed container or locked media, within the limits (§6) and the grounds (§5).
- **Relay:** answered for one thing only. A homeless rotation lodged here is passed on to the old homes it can name, at most eight, and what they answer is kept here as if lodged. Nothing else is passed on; the program keeps no gossip and forwards no other act.
- **Fetch:** answered. Anyone fetches what is held: an act by its act id, a sealed container and locked media by their hashes, locked media in ranges, a feed, and at a home an identity record, its log summaries, receipts and proofs.

## 3. Roles

- **A relay**, with no operator and no key: it keeps and serves, and signs nothing.
- **A home**, declared by its operator's identity: it holds the chains of the identities whose home list names its operator, serves and receipts them, keeps a receipt log with its summaries, objects to homeless rotations of the identities it serves, and serves identity records (the chain, its receipts, the routes, the encryption keys, the names, the links, the evidence about the identity, other homes' receipts, carried proofs) and log proofs. Its operator's own chain acts are held without a receipt. An operator closes its homes by a closure rotation of its own chain; after it this program accepts no new chain act of an identity whose homes name that operator, signs nothing more, and still serves what it held, so that the closure can be checked.
- **An inbox**, in that the feed serves what is addressed to an identity by its `to`, and a sealed container by its address and by a pickup tag; nothing more is done for an inbox than keeping and serving.
- **A keeper:** not played. The program has no keeper's record and answers nothing of an agreement.

## 4. What it keeps

Acts of every layer, kept and indexed by their outside: the signer, the recipients in `to`, and, for a public act, the inside's `spec` and `type`. Public acts and private acts alike, a private act unopened. Sealed containers, by their hash, indexed by their address and by pickup tag. Locked media, by its hash. As a home: the chain acts of the identities it serves, each checked against the chain act before it; its own receipts, log summaries and objections; cosignatures, absence statements and other homes' receipts about the identities it serves, as evidence; carried inclusion proofs, checked against a summary it holds. Every item carries the number of its arrival here, never a time. Nothing is deleted by the program; what a running relay drops, and when, is its operator's policy.

**Of which layers** (field 16 of its specification act): Identity and Envelopes, `[0, 2]`. The rewrite, on his word of 29 December (MOR main `f9875d9f`, sha256 `b863dcd4…`), gives field 16 for a relay program as "the layers whose rules it checks beyond an act's outside, Envelopes' being every relay's". The program checks acts of Identity as a home, chain acts under Identity's rules and an everyday act's `binding` against the chain where it holds it, and checks the forms and hashes of Envelopes' sealed containers and locked media; of every other act it reads the outside and no rule of its layer (`stand-ins.md`, row 1, settled).

## 5. The grounds on which it refuses a lodge

Its own grounds, no answer of the core's; a refusal makes no act not valid. Each is answered with one of the transport cMIP's codes.

- The bytes are not an act, not a sealed container, or not in their form (code 0).
- A size over a limit of §6 (code 6).
- An act whose locked hash does not match its locked bytes, whose signature is invalid under a scheme the program implements, or a public act that does not open with its own key (code 1). An act under a signature scheme the program does not implement is kept unverified.
- An everyday act whose `binding`, where held, is no chain act of its signer whose key made the signature (code 1); a chain act, where the act before it is not held (code 3).
- As a home: a chain act that fails Identity's checks (code 1); a rotation revealing a chain key another held rotation already revealed, the first held winning (code 4, with the act held and its receipt); a chain act for an identity whose homes name a closed operator (code 5); a genesis past the limit on new identities (code 10); a rotation of an identity the operator holds strict, until approved by act id (code 5, the rotation waiting).
- Under the allowlist policy: a genesis not of a listed identity or the operator; an everyday act not signed by a listed identity or the operator and not Identity's evidence about a listed identity, an act addressed to a listed identity but signed by another among them; a sealed container none of whose recipients is listed, and a container with no recipient; locked media no held bake names (codes 5 and 7).
- A request outside the transport (code 9), and a fault of the program's own (code 10).

**Kinds refused:** none by kind. Sealed containers and locked media are accepted within the limits; under the allowlist, as above. An act is never refused for its specification.

**Where an act that names in `refs` an act this program holds is delivered:** under its own signer and its own `to`, as every act is; not under the act it names. The program does not index `refs`, `objects`, `prev`, `for` or any field of a payload.

## 6. The limits the program fixes

| Limit | Default | At setup |
|---|---|---|
| Largest act, and largest sealed container | 256 KiB | `--max-act` |
| Largest locked media | 64 MiB | `--max-media` |
| Items per feed page; act ids per fetch of several | 500 | fixed |
| Longest wait of a feed request | 60 seconds | fixed |
| A sealed container's body | the act limit and 1 KiB | fixed |
| Addresses contacted per probe; old homes per forwarded homeless rotation | 8 | fixed |
| Plain `http` | off; allowed per run, and for local tests | per run |
| New identities at a home | no limit; at most N in 24 hours where set | command |
| Rotations waiting at a strict home | 8 per identity | fixed |

A management page outside the protocol, reached by a device key the operator pairs once with a one-time code, has limits of its own; nothing of the protocol passes through it.

## 7. The five questions

- **`lodge`** (lodge this act, with the sealed containers and the locked media that go with it): **answered**, each on its own request; an act, a container and media are lodged apart, and nothing ties them in the lodging. A home answers a chain act with its receipt where it serves the identity, and a homeless rotation with its objection where the old homes name it.
- **`fetch`** (give me the act with this fingerprint): **answered**, by act id, one or several; a sealed container and locked media by their hashes, media in one range at a time. What is not held is answered "not held here", which proves nothing.
- **`fetch naming`** (give me the public acts that name this fingerprint in a field): **answered for four fields and no other**: the outside's `signer` and `to`, and the inside's `spec` and `type` of public acts, through the feed, which also serves sealed containers by their address and by pickup tag. A private act is served under its signer and its `to`, never under a `spec`. Not answered for `refs`, `objects`, `prev`, `for` or any field of a payload: an act naming a fingerprint there is not found by it here.
- **`keep`** (what do you keep): **answered**, as §4 says: acts of every layer by their outside, sealed containers, locked media; as a home, chains, receipts, summaries, objections, evidence and proofs of the identities it serves; the layers it checks, field 16; the questions above; what it refuses, §5.
- **`end of list`**: a feed page is a list. Where a page is full, the program gives the arrival number of its last item as `next`, and the list says **`more follow`**; where it is not, it gives no `next`, and the list says **`that is all I hold that matches`**, as shown: as far as this server's own store showed at the moment of the answer, which says nothing of what exists elsewhere. A feed request that finds nothing waits for an arrival up to the wait limit, then answers the second word. A list of acts fetched by several ids has one entry per id asked, held or not, and ends with neither word.

## 8. What this statement is not

It is not the transport. The questions travel in the transport the program defines: HTTP, as the relay transport cMIP states it (`stand-ins.md`, row 2), its routes, its codes and its forms; the core defines none of it. It is not a promise of completeness or of freshness: the program decides alike on the same bytes and promises no bytes. It is not a relay: a running relay is named by the identity that operates it, in that identity's acts.

## 9. The specification act that will carry this text

At the pin, a specification act of Development's type 0 is published by the identity that publishes this program's build, with: field 0, kind 9, a relay program; field 9, the Text act whose text is this statement, with its header; field 16, the layers, `[0, 2]` (§4); field 4, the specifications it relies on, `stand-ins.md`, rows 2 and 3. A new build is a new specification. No act carries a mark of the relay that served it, and this program adds none.
