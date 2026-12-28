# The relay program, surveyed for his personal fetch-relay

*DubWeb, of the Dubsar Suite, in the preparation wave of 27 December 2026 (`docs/plan.md`, wave 0, and wave 1's item 17). Author: Nobody, allegedly. **Read, not run:** nothing was built, started or tested. **Sockets and shape only:** no code is designed here, and nothing is chosen where the choice is his or the leads'. Nothing here is built on the MIR, and the MIR was not read. No address of any running service is written here: where one would stand, `<address>`.*

*Read at Dubsar's main, `279603705aae5c26fe1e18ef9580a5b1c8620d5a`: `relay/` whole (its README, `src/`, `tests/`, the management page in `relay/manage/` and its source in `clients/manage/src/`); the relay transport cMIP, draft 7, whole, and drafts 2 to 6 where they changed; the people cMIP, draft 2; `CLAUDE.md`, `docs/dubs/common.md`, `docs/dubs/dubweb.md`, `docs/decisions.md`, `docs/plan.md`; and `clients/genesis/src/transport.ts`, for the phone's side of one socket. MOR's core at the commit `MOR-REV` names, `1b9776242118dbbe368f9700e48461d80e878997` (`PINS.md`), placed by `scripts/place-mor.sh`, for `spec/MIR-envelopes-draft-12.md` (relays, sealed containers) and `spec/MIR-identity-draft-16.md` (homes, routes, receipts): the drafts before the MIR. At MOR's latest main, `f27e7c9535f73a5ef62c4410af6be261534e7aec` (28 December 2026, 00:48 +0100): `docs/lead/removed-from-the-core.md`, last changed at `0ae1ed7576d1dbceda13b403b458cea566c45891`, for part 3 only; and `docs/lead/principles.md`, last changed at `fe9823b7c97e48181594f519069589cd6aede74f`, for part 5's gate.*

> The wish, his words (10 December 2026): "We’re working towards a final draft."
>
> His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."
>
> His words on this item (`docs/decisions.md`, "27 December 2026, 23:37: for his own use, the suite and a personal fetch-relay"): "For personal use… I am most interested in the suite of course, but also a personal fetch-relay that I can access with my smartphone. The public relay is one thing, this one is just for me to reduce traffic and processing on my phone, and is a nice piece of demo."
>
> The lines under his there are the lead's, not his: that it starts from a list of relays and homes he gives it, that it serves only his identity, and that its address never enters this repository.

## 1. Plain words first

**What the program is today.** `relay/` is one program, `mor-relay`, that runs either a relay or a home. A relay is a web server that keeps what anyone hands it: signed acts, sealed containers (deliveries only their recipients can open), and the locked bytes of pictures and files. It gives them back to anyone who asks, one at a time or as a feed ("everything new from this identity", "everything addressed to this identity"), numbered in the order it happened to receive them. Before keeping an act it checks what it can check alone: the shape, the lock, the signature, and which key signed it. It is never trusted: whatever matters comes back as a signed act the reader checks itself, and "I don't have it" proves nothing. A home is a relay with more work. It holds the chains of the identities that name it (their first act and their key changes), signs a receipt for each under its operator's identity, keeps a log of its receipts with signed summaries and proofs, and answers "everything you hold about this identity". Who may write is a policy the operator sets: anyone, or only the identities on a list. Who may read is anyone: no request asks who is asking. The one place that does is the management page, where the operator's browser, paired once with a printed code, signs each request with a key of its own, never an identity's. Everything runs on test values, for test acts only.

**What a personal fetch-relay would be.** A relay he runs for himself alone, apart from the public relay. He gives it the relays and homes to read from and the identities he follows. It goes out to them, fetches what those identities publish and what is addressed to him, and keeps the copies. His phone then asks it alone, instead of every relay and home, so the phone carries less traffic and does less work; and it shows what MOR allows. It holds no key of his, signs nothing in his name, opens nothing sealed to him, and is nobody's home or keeper. The phone still checks every act with the core library as if it came from a stranger, so the relay saves the phone trips, never judgement. When it cannot say it saw everything, it says which sources it reached, where each stopped and which it could not reach; and of anything it does not have, it says "as far as I can see".

**What could not be told.** Whether any of it runs: this survey read and ran nothing. Which draft of the transport cMIP the code meets as a whole: its own texts name drafts 1, 2, 3 and 5; against draft 7 it agrees on the binding's cases, answers one of them with another code, lacks one request, and its README and one comment keep a sentence draft 7 withdrew (part 5, item 2). How whom he follows reaches the relay: the people cMIP seals that list to him, so the relay cannot read it; part 3 names five ways and their costs, and chooses none. Where it would run and how his phone would reach it: his to say. Whether today's program could serve his phone without change: for feeds, acts, media and sealed containers, yes; for identity records only as a home, which it must refuse to be; and nothing in it refuses a stranger's read.

## 2. What `relay/` does today

Every table here is read, not run: what the code says, not what it was seen to do. Paths are under `relay/src/` unless written whole. Each row names the `file:function` where the code says it. "The cMIP" is the relay transport cMIP, draft 7, unless another draft is named.

**Table 1. Roles, and what each adds.** *Read, not run.*

| Role | What it adds | `file:function` |
|---|---|---|
| Relay (`init --role relay`) | Keeps acts, sealed containers and media, and serves them by id and in a feed. `/info` names roles 0 and 2 (relay, inbox) and no operator. No key file, and no signature of its own: "a relay without an operator signs nothing". A genesis or a rotation is kept as an ordinary act, with no chain checks. | `node.rs:Node::init`, `node.rs:info`, `node.rs:sign_and_store` |
| Home (`init --role home`) | Everything a relay does, and: holds identity chains, each rotation checked against the act before, and serves and receipts those whose homes name its operator; a receipt log with a signed summary after every receipt; objections to homeless rotations of the identities it serves; identity records; log proofs; carried proofs; a limit on new identities. `/info` names roles 0, 1 and 2. | `node.rs:put_act`, `node.rs:plan_rotation`, `node.rs:identity_record`, `node.rs:home_only` |
| Operator, of a home | An ordinary identity in a role (README, reading 4). The home keeps its everyday signing key and the act that bound it in `operator.key` (mode 0600); its chain key stays elsewhere. Its receipts, summaries and objections are everyday acts in a sequence of the home's own, each naming the one before. Its own chain acts are held without a receipt. | `operator.rs:Keys::save`, `operator.rs:Operator::sign`, `node.rs:check_operator`, `node.rs:put_act_tx` |
| Test operator (`init --new-test-operator`) | The stopgap: a new test identity, self-hosted at the home, its chain key in the key file, and a routes act naming the home's addresses. It can rotate the operator and close the home by itself, and sign the next routes when an address changes. | `operator.rs:create`, `node.rs:rotate_operator`, `node.rs:next_routes` |
| Strict home, per identity | A rotation of a strict identity is held only once the operator has approved its act id, standing in for "proof from a registered device"; otherwise error 5, and the rotation waits in `pending` (8 per identity, the oldest pushed off) for the page to show. | `node.rs:plan_rotation`, `node.rs:set_strict`, `node.rs:approve`, `store.rs:pending_insert` |
| Closed home | After its operator's rotation declares closure: no new identity-chain act for an identity whose homes name it (error 5), no receipt, no objection, nothing signed. What it held is still served, so the closure can be checked; `/info` says so. | `node.rs:closed`, `node.rs:plan_rotation`, `node.rs:info` |
| Allowlist policy, either role | Keeps only what concerns the identities on the list: their acts, evidence about them, deliveries to them, media for the bakes it holds (Table 3). | `node.rs:check_policy`, `node.rs:put_sealed`, `node.rs:put_media` |
| The management page's pairing | Outside the protocol. The browser makes an Ed25519 key it cannot export, and keeps it. The operator pairs it once with a one-time code (100 random bits, valid an hour, stored hashed). Every request is then signed over a fixed domain string and the body, carries a time within five minutes of the relay's clock and a nonce used once, and names this relay's management id; only paired keys are answered. The operator's identity keys are never used. | `manage.rs:handle`, `manage.rs:pair`, `manage.rs:new_code`, `clients/manage/src/api.ts:newKey`, `clients/manage/src/keystore.ts:loadKey` |

**Table 2. Requests served.** *Read, not run.* Every protocol route answers with `Access-Control-Allow-Origin: *` (`http.rs:router`). Its error code maps to an HTTP status as README reading 8 says (`wire.rs:WireError::http_status`). A fault of the relay's own is answered HTTP 500 with code 10 (`http.rs:fail`). A body over the cap is answered code 6 with `Connection: close` (`http.rs:body`, `http.rs:too_large`). Who may call any protocol route: anyone. What is kept depends on the policy, never on who calls.

| Route | The cMIP's message | Who may call | Checked before answering | Answered | Codes | `file:function` |
|---|---|---|---|---|---|---|
| `GET /info` | Discovery | anyone | nothing | `info`: the operator (null at a relay), the base addresses, the roles, the limits, a policy text (fixed per role and policy, all saying "Test acts only"; the closure text once closed) | none | `http.rs:info`, `node.rs:info` |
| `POST /acts` | Publishing an act; at a home, Asking for a receipt | anyone | the body's size; the act's checks on arrival, its binding and the policy (Table 3); at a home, the chain's checks and the limit on new identities | `put-result`: the act id, its arrival number, the receipt (a home serving the identity), the objection (a homeless rotation of an identity whose old homes name it); for an act already held, the same answer again | 0, 1, 3, 4, 5, 6, 7, 9, 10 | `http.rs:put_act`, `node.rs:put_act`, `node.rs:put_act_tx` |
| `POST /acts/get` | Fetching | anyone | the ids decode; at most `limits.2` (500) ids | one entry per id, the act's bytes or null | 0, 6, 10 | `http.rs:get_acts`, `node.rs:get_acts` |
| `GET /acts/{id}` | Fetching | anyone | the id is 64 lowercase hexadecimal characters | the act's bytes, marked cacheable for a year and immutable | 0, 8, 10 | `http.rs:get_act`, `node.rs:get_act` |
| `POST /sealed` | Publishing a sealed container; Delivering to an inbox | anyone | the body's and the container's size; both decode; under the allowlist, a listed recipient | `put-result`: the sealed id and the arrival number; the same again if held | 0, 6, 7, 10 | `http.rs:put_sealed`, `node.rs:put_sealed` |
| `GET /sealed/{id}` | Fetching | anyone | the id's form | the container's bytes, immutable | 0, 8, 10 | `http.rs:get_sealed`, `node.rs:get_sealed` |
| `POST /media` | Publishing media | anyone | the size; under the allowlist, a held bake naming the hash | `[locked-hash, size]` | 0, 6, 7, 10 | `http.rs:put_media`, `node.rs:put_media` |
| `GET /media/{hash}` | Fetching (ranges are a MUST) | anyone | the hash's form; one range, `bytes=a-b`, `a-` or `-n` | the bytes, whole or one range, immutable; HTTP 416, with no cMIP body, for a range it cannot serve | 0, 8, 10 | `http.rs:get_media`, `http.rs:parse_range`, `node.rs:media` |
| `GET /feed` | Following: the feed | anyone | only the nine parameters (`signer`, `to`, `pickup`, `unaddressed`, `spec`, `type`, `after`, `limit`, `wait`), none twice; hashes in hexadecimal; numbers in decimal without leading zeros; `type` only with `spec`; `unaddressed` 0 or 1; `limit` held to 1 to 500; `wait` to 60 seconds | `feed-page`: items `[arrival, kind, bytes]` (kind 0 an act, 1 a sealed container) after `after`, in arrival order, and `next`; an empty page waits for an arrival until `wait` runs out | 0, 10 | `http.rs:feed`, `node.rs:feed`, `store.rs:feed` |
| `GET /commitment` | Commitments | anyone | nothing | always error 8: "this relay publishes no commitment" | 8 | `http.rs:commitment` |
| `GET /identity/{id}` | Querying an identity (homes) | anyone | the id's form; `parts` only 1 to 8; that this is a home; that it serves the identity | `identity-record`: the parts asked, all ten without `parts` (Table 4) | 0, 2, 9, 10 | `http.rs:identity`, `node.rs:identity_record` |
| `GET /log/summary` | Log summaries and proofs | anyone | `size` in decimal, if given; a home | the summary, latest or of that size, and every cosignature of it held | 0, 8, 9, 10 | `http.rs:log_summary`, `node.rs:log_summary` |
| `GET /log/receipt` | Log summaries and proofs | anyone | `position` given; a home | the receipt at that log position | 0, 8, 9, 10 | `http.rs:log_receipt`, `node.rs:log_receipt` |
| `GET /log/inclusion` | Log summaries and proofs | anyone | `position` and `size` given; the position inside the tree; the size within the log; a home | the inclusion path | 0, 8, 9, 10 | `http.rs:log_inclusion`, `node.rs:log_inclusion` |
| `GET /log/consistency` | Log summaries and proofs | anyone | `from` and `to` given; from a smaller, non-empty tree to a larger; within the log; a home | the consistency path | 0, 8, 9, 10 | `http.rs:log_consistency`, `node.rs:log_consistency` |
| `POST /probe` | Probes | anyone | it decodes; at most 8 addresses; it carries a homeless rotation | every signed act the addresses sent back (receipts, objections, the acts of errors and of identity records), sorted, without repeats, and kept here as if published; error 8 if no address answered | 0, 6, 8 | `http.rs:probe` |
| `POST /proofs` | Querying an identity, 6: carried proofs (F101) | anyone | a home; the list decodes; for each proof, that the summary and receipt are held and signed by one operator, that the receipt names the proof's index and an identity served here, and that the path leads to the summary's root; a proof that fails is skipped without a word | the number kept | 0, 6, 9, 10 | `http.rs:put_proofs`, `node.rs:put_proofs` |
| any other path | none | anyone | none | error 9, "not a request of the relay transport cMIP"; draft 3's `POST /delivery-record` lands here | 9 | `http.rs:router` |
| `/manage`, `/manage/`, `/manage/manage.js`, `/manage/manage.css` | none: outside the protocol | anyone | none | the page itself (a redirect to `/manage/` from `/manage`), under a content security policy that lets it talk to this relay only; no CORS | none | `manage.rs:routes`, `manage.rs:page` |
| `GET /manage/hello` | none | anyone | none | JSON: the relay's management id, its clock, its role | HTTP 500 on a fault | `manage.rs:hello` |
| `POST /manage/api` | none | a paired browser; for `pair`, anyone holding a code the relay printed | Table 1's pairing checks; a body of at most 1 MiB | JSON `{"ok": …}` | HTTP 400, 401, 409, 429, 500 with JSON `{"error": …}`, never a cMIP code | `manage.rs:api`, `manage.rs:handle`, `manage.rs:run` |

**Table 3. Who may write.** *Read, not run.* Codes are the cMIP's.

| What arrives | Open policy | Allowlist policy | Checked always | `file:function` |
|---|---|---|---|---|
| Any act | kept once the checks pass | as for open, then the rows below | at most the act limit, 256 KiB by default (6); decodes as an act (0); its locked hash (1); the signature, where the relay implements the scheme (1 if invalid; an act under a scheme it does not implement is kept unverified); a public act opens (1); a public Identity act passes the checks that need no other act (1); an act signed with a chain key is a rotation, a chain signature or a collective's genesis without a signing key (1); the binding (next two rows). It never refuses an act for its specification. A copy already held is answered again, and replaced if its signature could not be verified and the new one's can (Envelopes rule 27, E4). | `node.rs:put_act`, `node.rs:identity_payload` |
| The binding | (as always) | (as always) | At a home serving the signer: one of the signer's identity-chain acts, whose signing key made the signature (1 if not); else a grant (next row); with neither held, 3. Anywhere else (a relay, or a home not serving the signer): a grant held; else the binding act if held, which must be an identity-chain act of the signer whose key made the signature (1 if not); else unchecked. | `node.rs:check_binding` |
| Grants and scoped acts (draft 5, F346; draft 7) | (as always) | (as always) | Where the binding names an Agreements grant held here: the grant must be the signer's, and the signature made by the key the grant bound (1 if not). The act is kept as scoped; whether the grant backs it is never judged here. | `node.rs:grant_binding` |
| Genesis | kept; at a home, held at position 0 of its chain, and, where it names the home, served, receipted (not the operator's own) and counted as a newcomer | only a listed identity's, or the operator's (5) | at a home it names: closed (5); past the limit on new identities (10) | `node.rs:put_act`, `node.rs:check_policy`, `node.rs:check_newcomers` |
| Rotation, chain signature | kept as an act at a relay; checked against the chain at a home | only a listed signer's (5) | At a home: the act before is held (3), and named (1); the scheme is implemented (9); the revealed chain key matches the commitment (1); the change applies (1); closed (5); first held wins (4, the error carrying the act held and its receipt); strict and not approved (5, kept waiting); a homeless rotation objected to where its old homes name this home (at a self-hosted home, its owner's kept as evidence). At any relay, a homeless rotation is forwarded to at most 8 old homes it can name. | `node.rs:plan_rotation`, `node.rs:plan_chain_signature`, `http.rs:forward_homeless` |
| Everyday acts, public or private | kept | kept if signed by a listed identity or the operator, or if it is Identity evidence (receipt, link confirmation, link termination, cosignature, objection, absence, escape endorsement) about a listed identity; else 7. An act addressed (`to`) to a listed identity but signed by someone else is refused: acts are judged by their signer. | a private act is kept unopened, indexed by its outside only | `node.rs:check_policy`, `node.rs:about`, `node.rs:store_act` |
| Sealed containers | kept, addressed or not | only if one recipient in `to` is listed (7); a container with no recipient is refused (README reading 12's stated cost) | the body at most the act limit and 1 KiB, the container at most the act limit (6); it decodes as a sealed container (0); held once by its sealed id; indexed by `to` and by pickup tag | `node.rs:put_sealed` |
| Media | kept | only if a held bake names its hash (7) | at most the media limit, 64 MiB by default (6); its hash computed; held once | `node.rs:put_media`, `store.rs:any_about` |
| Acts other relays hand back (answers to a probe; objections to a forwarded rotation) | taken exactly as if published here; refusals ignored | as for open | as for any act | `http.rs:keep` |

**Table 4. Who may read.** *Read, not run.*

| Who, or what | What it gets | `file:function` |
|---|---|---|
| Anyone | every act, sealed container and media object held, by id; the feed under any filter; `/info`; at a home, the record of any identity it serves, its receipt log, summaries, receipts and proofs. No route asks who is asking. | `http.rs:router`, `node.rs:get_act`, `node.rs:get_sealed`, `node.rs:media` |
| Anything private to a reader? | Nothing. A private act's content is locked and a sealed container is sealed, but both are served to anyone, and the feed by `to` lists every delivery to an identity to whoever names it. The cMIP's Q8 records reading an inbox as "open in V1, with the cost stated": "Reading an inbox needs no login". | `store.rs:feed`, `http.rs:feed` |
| A paired browser | what the page shows and does: status and counts, recent arrivals (arrival, kind, id, size, signer, spec, type), the identities served with their chains, the allowlist, rotations waiting, the paired browsers; and the operator's operations | `manage.rs:run` |
| The operator at the machine | the same from the command line (`show`, `list`, `managers`), and the database file itself | `main.rs:main` |
| What a feed returns | acts and sealed containers only (kinds 0 and 1), never media; after `after`, in arrival order, at most a page; a private act under its signer and under its `to`, never under a spec filter; `next`, the last arrival of a full page, else the highest arrival this relay holds | `store.rs:feed`, `node.rs:feed` |
| What an identity record returns | the parts asked: 1, the chain; 2, its receipts; 3, routes; 4, encryption keys; 5, names; 6, links, with every private act the identity signed, served opaque "so that its owner sees any it did not write"; 7, evidence (objections and absence statements about it, homeless rotations refused, escape endorsements, cosignatures of this home's summaries by the auditors it declared); 8, other homes' receipts; 9, carried proofs; 10, the acts carried with them. `parts` can name 1 to 8 only; without it, all ten. A relay answers 9; a home that does not serve the identity, 2. | `node.rs:identity_record`, `http.rs:identity` |
| What a bundle returns | No route serves one. A bundle is a file of acts, sealed containers and proofs (`.mor`), "so evidence can cross a border by any means"; the program reads one at `init --operator-chain`, at `rotated`, and from the page's `rotated`. | `wire.rs:Bundle::decode`, `main.rs:main`, `manage.rs:run` |
| What a probe returns | every signed act the addresses sent back, sorted and without repeats, also kept here; error 8 if none answered | `http.rs:probe` |

**Table 5. What it stores.** *Read, not run.* One SQLite file, `relay.db`, in WAL mode with `synchronous=FULL` ("Every write reaches the disk before it is answered"), and the media files beside it.

| Table, or kind of item | What | Byte for byte, or index | `file:function` |
|---|---|---|---|
| `items`, kind 0: acts | the bytes, the size, the signer, and for a public act its spec and type; an arrival number, "a counter increasing by one with every item stored, local to this relay, never a time" | byte for byte; indexed by signer, and by spec and type | `store.rs:insert_item`, `node.rs:store_act` |
| `items`, kind 1: sealed containers | the bytes, the size, whether it has no recipient | byte for byte | `node.rs:put_sealed` |
| `items`, kind 2: media | the size; the bytes in a file named by the locked hash, under `media/`, written beside it and renamed into place | the file, byte for byte | `node.rs:put_media`, `node.rs:media_file` |
| `item_to`, `item_pickup` | each recipient of an act or container; each pickup tag of a container | index | `store.rs:insert_item` |
| `about` | what a public act concerns: its `objects`; a receipt's identity and act; the identity an objection or absence statement names; a link claim's MOR identity; the media a bake describes | index | `node.rs:about` |
| `chain`, `served` (home) | per identity and position, the act held and its receipt; the identities served | index; a list | `store.rs:chain_insert`, `store.rs:chain_set_receipt`, `store.rs:serve` |
| `log`, `summaries`, `objections`, `own` (home) | receipts by log position; summaries by log size; the objection to each rotation; the operator's own acts by position in its sequence | index | `store.rs:log_push`, `store.rs:summary_insert`, `store.rs:objection_insert`, `store.rs:own_push` |
| `proofs` (home) | carried inclusion proofs: identity, summary, receipt, index, path | values, as carried | `store.rs:proof_insert` |
| `strict`, `approved`, `pending` (home) | strict identities; approved rotations; rotations waiting, with their bytes, position, and the machine's time when last sent | lists; `pending` byte for byte | `store.rs:set_strict`, `store.rs:approve`, `store.rs:pending_insert` |
| `newcomers` (home) | the identities taken, with the machine's time, for the 24-hour limit | a list | `store.rs:newcomer` |
| `allow` | the allowlist | a list | `store.rs:allow` |
| `settings` | the configuration (role, base addresses, policy, limits), the limit on new identities, the management id | values | `store.rs:set_setting` |
| `managers`, `pairing` | paired browser keys, with a label and the time; pairing codes, hashed, with their expiry | values | `store.rs:manager_insert`, `store.rs:pairing_insert` |
| `operator.key`, a file (home) | the operator's identity, the binding act, the signing key, and a test operator's chain key; mode 0600 | the file | `operator.rs:Keys::save` |
| What a home adds | `chain`, `served`, `log`, `summaries`, `objections`, `own`, `proofs`, `strict`, `approved`, `pending`, `newcomers`, and the key file; a relay creates every table but uses none of these | | `node.rs:Node::init`, `node.rs:Node::open` |
| What is flushed before an answer | An act and everything it leads to (the chain row, the receipt, the summary, the objection) in one transaction, rolled back whole on any refusal, on disk before the answer. A sealed container is one write, and a media object a file then a row, neither in an explicit transaction; the media file is renamed into place without an explicit sync. | | `node.rs:put_act`, `node.rs:put_sealed`, `node.rs:put_media` |
| What is never stored | where an item came from (no source is recorded), any time for an item, who asked for it. Nothing in `items` is ever deleted; an act's bytes are replaced only by a copy of the same act whose signature can be verified. | | `store.rs:replace_act_bytes` |

**Table 6. What it serves back signed.** *Read, not run.*

| What | Signed by | Under which key | When | `file:function` |
|---|---|---|---|---|
| Receipt | the home's operator | its everyday signing key, from `operator.key`, as the next act in the home's own sequence | for each identity-chain act held at a position of an identity it serves, never for the operator's own; it names the identity, the act, the position and the log position | `node.rs:sign_receipt`, `node.rs:sign_and_store`, `operator.rs:Operator::sign` |
| Log summary | the home's operator | the same | after every receipt: the log's size, its Merkle root, the summary before | `node.rs:sign_receipt` |
| Objection | the home's operator | the same | to a homeless rotation of an identity whose old homes name this one | `node.rs:put_act_tx` |
| Routes | a test operator only | the same | at `init --new-test-operator`, and when an address is added or removed while the chain key is held here | `node.rs:Node::init`, `node.rs:next_routes` |
| The operator's rotation, or closure | a test operator only | its chain key, from the key file | at `rotate` or `rotate --closure`; after any rotation the home signs nothing more under the old key | `node.rs:rotate_operator` |
| Absence statements, cosignatures | not signed here: served when held (as evidence; beside a summary) | none | none | `node.rs:identity_record`, `node.rs:log_summary` |
| Inclusion and consistency proofs | unsigned: paths the reader checks against a signed summary | none | on request | `node.rs:log_inclusion`, `node.rs:log_consistency` |
| Delivery records (draft 3 onward) | not implemented: the request answers 9 | none | none | `http.rs:router` |
| Anything, at a basic relay | nothing: it has no operator | none | none | `node.rs:sign_and_store` |
| The management page | nothing signed by the relay; the browser signs its requests with its own key | none | none | `manage.rs:handle` |

**Table 7. The client in it.** *Read, not run.* `client.rs` is a client of the cMIP, in its own words "what a relay uses to probe a home and forward homeless rotations, and what the tests and the freeze-suite harness use to talk to relays".

| What | How it checks | `file:function` |
|---|---|---|
| Which addresses it reaches | `https` directly; an onion address, `http` or `https`, only through Tor; other plain `http` for local tests only; an address with a query, a fragment or a user part is no base address | `client.rs:reach`, `http.rs:Net::client` |
| How long it waits | 20 seconds to connect, 120 for a whole request; a SOCKS proxy for Tor | `client.rs:http_client` |
| Limits | reads `/info` once, and sends no body past the stated act or media limit | `client.rs:Client::fits` |
| Acts | one act: decoded and its id recomputed, an error if it differs; several: each answer whose id differs is dropped | `client.rs:check_act`, `client.rs:Client::get_acts` |
| Sealed containers | the sealed id recomputed | `client.rs:Client::get_sealed` |
| Media | whole: SHA-256 against the locked hash; a range: unchecked, "the caller checks the whole once assembled"; sent: the answered hash and size against the bytes | `client.rs:Client::get_media`, `client.rs:Client::get_media_range`, `client.rs:Client::put_media` |
| Feeds | a page is decoded, no id recomputed; `acts_by` pages by signer until an empty page, and keeps the acts | `client.rs:Client::feed`, `client.rs:Client::acts_by` |
| Identity records | only that the record names the identity asked for; what its acts mean is for the core's verifier | `client.rs:Client::identity` |
| Log answers, probes, the commitment | decoded at most; not checked | `client.rs:Client::log_receipt`, `client.rs:Client::probe`, `client.rs:Client::commitment` |
| Where the program uses it | only to forward a homeless rotation to the old homes it can name, and to answer a probe | `http.rs:forward_homeless`, `http.rs:probe` |
| Where the tests use it | every relay and home is reached through it, and the core library's verifier is built from what the homes answered (the identity records, the operators' records, each operator's whole sequence): no test takes a relay's word | `relay/tests/common/mod.rs:verifier_from` |

**Table 8. Limits and defaults.** *Read, not run.*

| Limit | Default | Changed by | `file:function` |
|---|---|---|---|
| Largest act or sealed container | 256 KiB | `init --max-act` | `wire.rs:Limits::default` |
| Largest media object | 64 MiB | `init --max-media` | `wire.rs:Limits::default` |
| Items per feed page; ids per `/acts/get` | 500 | fixed | `wire.rs:Limits::default`, `node.rs:get_acts` |
| Longest feed wait | 60 seconds | fixed | `http.rs:feed` |
| Body read | the larger limit and 64 KiB; past it, read and thrown away up to 16 MiB more, then code 6 and the connection closed | fixed | `http.rs:body_cap`, `http.rs:body` |
| A sealed container's body | the act limit and 1 KiB | fixed | `node.rs:put_sealed` |
| Addresses per probe; old homes per forwarded rotation | 8 | fixed | `http.rs:probe`, `http.rs:forward_homeless` |
| Plain `http` | off; `run --allow-http` reaches it; `init --local-test` and `address --local-test` allow it as a base address | per run, per setup | `http.rs:Net::client`, `main.rs:check_base` |
| Onion addresses | reached only with `run --tor-proxy <address>` | per run | `http.rs:Net::new` |
| The client's waits | 20 seconds to connect, 120 for a request | fixed | `client.rs:http_client` |
| New identities, at a home | no limit; `limit N` takes at most N in 24 hours | command, page | `node.rs:check_newcomers` |
| Rotations waiting, at a strict home | 8 per identity | fixed | `store.rs:pending_insert` |
| The page | a code lives an hour; a request within 300 seconds of the relay's clock; 10 failed pairings a minute; bodies up to 1 MiB; 50 arrivals a page | fixed | `manage.rs:pair`, `manage.rs:handle`, `manage.rs:routes` |
| Specifications | test values only (the `IDENTITY`, `ENVELOPE` and `LAW` test strings), with no setting to change them | fixed until the freeze | `node.rs:Specs::test`, `main.rs:open` |

**Table 9. The command line.** *Read, not run.* Every command takes `--dir`, the data directory.

| Command | What it does | Needs on disk | `file:function` |
|---|---|---|---|
| `init --role relay` or `--role home`, `--base <address>` (once per address; the first is the operator's home), `--allowlist`, `--local-test`, `--operator-key` with `--operator-chain`, or `--new-test-operator`, `--max-act`, `--max-media` | checks each base address (`https` or an onion address; plain `http` only with `--local-test`; canonical text); writes the configuration; for a home, checks the operator's key file against its chain and takes the chain, or makes a test operator with its genesis and routes; prints a pairing code | a directory that holds no relay yet; for a home under an existing operator, its key file and a bundle of its chain acts | `main.rs:main`, `main.rs:check_base`, `node.rs:Node::init` |
| `run --listen <address>`, `--tor-proxy <address>`, `--allow-http` | serves the cMIP and the page | `relay.db`, `media/`, and for a home `operator.key` | `main.rs:main`, `http.rs:serve` |
| `allow IDENTITY`, `disallow IDENTITY` | adds an identity (64 lowercase hexadecimal characters) to the allowlist, or takes it off | `relay.db` | `node.rs:allow`, `node.rs:disallow` |
| `list` | prints the allowlist | `relay.db` | `node.rs:allow_list` |
| `show` | prints the role, base addresses, policy, limits, operator, the limit on new identities, and whether closed | `relay.db` | `main.rs:main` |
| `strict IDENTITY` | a home holds that identity's rotations only once approved | `relay.db` | `node.rs:set_strict` |
| `approve ROTATION` | approves one rotation, by its act id | `relay.db` | `node.rs:approve` |
| `rotate`, `rotate --closure` | rotates a test operator, whose chain key is in the key file: new keys, the home's own acts kept; with `--closure`, the home closes for good | a home with a test operator, stopped | `node.rs:rotate_operator` |
| `rotated --operator-key FILE --rotation FILE` | holds the operator's rotation made where its chain key is kept, and takes the new key file | the new key file; a bundle holding that one act; the home stopped | `node.rs:operator_rotated` |
| `pair` | prints a one-time pairing code, valid an hour | `relay.db` | `manage.rs:new_code` |
| `managers` | lists the paired browsers | `relay.db` | `node.rs:managers` |
| `unpair KEY` | unpairs a browser by its management key | `relay.db` | `node.rs:unpair` |
| `limit N`, or `limit` | at most N new identities in 24 hours; without N, no limit | `relay.db` | `node.rs:set_newcomer_limit` |
| `address`, `--add <address>` or `--remove <address>`, `--local-test` | lists the base addresses, or adds or removes one; where a test operator is held here, also signs its next routes; otherwise only the settings change, and the answer says to publish the routes where the operator is kept; it takes effect at the next start | `relay.db`, the relay stopped | `node.rs:add_base`, `node.rs:remove_base` |

## 3. The personal fetch-relay: shape and sockets

A relay he runs for himself alone, apart from the public relay, that **fetches** from a list of relays and homes he gives it, **keeps** what he follows, and **serves one identity's phone** (Dub on the phone, pointed at it). Under each heading: what today's program gives, what would be added, what it must refuse, and the part of the program each touches. These are sockets and shape, never code; where this session's prompt says to choose none, none is chosen.

### 3.1 What it is given

**Today.** `init --base` takes the relay's own addresses. `allow` takes identities by their hash, as the list of whose acts to keep. Nothing takes a list of other relays and homes to read from. `Net` can reach `https`, onion addresses through Tor, and plain `http` for local tests. A relay with role relay holds no key file at all (`node.rs:Node::open`).

**Would be added.** Three lists, all public facts, nothing secret: the relays and homes to read from, by base address; the identities he follows, by hash; and his own identity's hash, to fetch what is addressed to him. No key file, no signing words, no encryption key.

**How whom he follows reaches it.** The people cMIP (draft 2) keeps the follow list as a private act "sealed to oneself": the container's one recipient is his identity, sealed to "its current encryption key", left at "every home of the identity" (3.2), and opened by "any app holding the identity's signing key's words" (3.3). Its test line says the list is "never in the clear at a home or relay". The relay cannot open it, so it can learn whom to fetch only in one of these ways. Each has a cost; none is chosen.

| Way | Its cost |
|---|---|
| 1. He gives it a plain list of identity hashes, at setup or from a page | Whom he follows sits in the clear on the relay's disk: the hashes, never the names. It is a second list beside the sealed one, kept in step by hand, and it drifts. It goes against the people cMIP's plain words, "Nobody else can read it", unless a machine of his own counts as his and not as a relay. |
| 2. The published option (people cMIP, section 4): the relay reads his public list like any reader | Whom he follows becomes public: "A published list is public for good, versions included" (Costs, stated). It is chosen for a machine's convenience, not for his reasons. |
| 3. The phone opens the sealed list and hands the hashes to the relay | The same cost on the relay's disk as way 1, but kept in step by the phone. It needs a way in from the phone that the transport cMIP does not have: a request like the management page's. |
| 4. A second copy, sealed to an encryption key of the relay's own, never his | A new act or container the people cMIP does not define (its list is sealed to the identity itself). A secret on the relay that opens whom he follows, and the list in the clear there once opened. One more act at every change. |
| 5. No list kept: the phone names the identities as it asks (the feed already filters by one signer) | The relay learns the set from the requests anyway. It fetches nothing ahead while the phone is off unless it remembers what it was asked, which is way 3 by another road. |

Whatever the way, the relay can carry the sealed list itself, unopened, from his homes to his phone, as it carries any container addressed to him; that needs nothing new.

**Refused.** Any key of his; his signing words; an encryption key of his identity; the names he gives the people he follows.

**Touches.** `main.rs:main` and `node.rs:Config` (a list of sources beside the base addresses); `store.rs` (`allow`, `settings`); `manage.rs:run`, for way 3.

### 3.2 Fetching

**Today.** The program fetches nothing on its own. It reaches other relays only to forward a homeless rotation and to answer a probe (`http.rs:forward_homeless`, `http.rs:probe`), through `http.rs:Net::client`. Its client already makes every fetch a fetch-relay needs (Table 7), and recomputes ids on single fetches, not on feed pages.

**How it finds each followed identity's acts, with today's requests.**

1. The genesis, by `GET /acts/{identity hash}` at any source: "A genesis has no signer on its outside, and is fetched by its act id, which is the identity hash" (the cMIP, "Following an identity"). It names the identity's homes.
2. The identity record at those homes, `GET /identity/{id}`: the chain, its receipts, the routes act (whose routes name, per spec, the outbox relays, and the inbox), the encryption keys, the names, the links, the evidence.
3. Its acts: `GET /feed?signer={id}&after=n` at its homes and at the relays its routes name, a request that may wait up to the source's stated `wait`.
4. Media: `GET /media/{hash}` for the locked hashes its bakes name, in ranges if large.
5. For him: `GET /feed?to={his id}` at his homes and at the relays his routes name as inbox, for key deliveries and sealed containers addressed to him, his sealed follow list among them; and `GET /feed?pickup={tag}` for the bare keys he handed out, if the phone gives the tags. A tag is made from a public key and is no secret; the pickup tag's stated cost ("A relay that serves a pickup request can connect the connection that asked with the container it collected") moves from the phone's connection to the relay's.
6. Acts the fetched acts refer to: `POST /acts/get`.

What it polls, and how often, is not the core's, and is his to set.

**Would be added.** A loop over sources and identities. A record, per source, of the `next` each last gave. A rule for which sources to ask for which identity: his list first, then the homes and routes the fetched acts name.

**Refused.** Holding a key; signing anything for him; opening his sealed acts or containers (it holds no key that could); answering as his home or keeper (no receipt, no log); forwarding what it fetched to other relays, as a public relay forwards a homeless rotation or answers a probe; writing anything at a source, except his own acts if writing goes through it (3.5).

**Touches.** `http.rs:Net` and all of `client.rs`; `http.rs:keep`, today's way to store what another relay hands back ("exactly as if published here", refusals ignored); a new fetching part beside them.

### 3.3 Keeping

**Today.** Every item is kept byte for byte with an arrival number local to this relay, "never a time" (`store.rs:insert_item`). What it can read is indexed. Where an item came from is not recorded. Nothing in `items` is ever deleted.

**Would be added.** For each item, the sources it was fetched from, each with that source's own arrival number for it (the `arrival` of the source's feed item); for each source, where it stopped and whether its last request answered. These stay one source at a time, never merged into one order. What it drops, and when, is his policy (Envelopes rule 29: what a relay keeps, and "for how long", "is the relay market's business"; here the market is one person).

**Principle 7.** *A copy proves what it saw, never what was absent … "Before" another signer's act is shown only from a keeper's record or an anchor, never a feed's numbering.* An arrival number at this relay orders nothing for anyone. It records the order in which this relay happened to fetch, which depends on which source answered first. The phone may use it only as at any relay, to ask "what came after number n here"; never to show one act before another. The same holds for a source's numbers: by Envelopes rule 16, every "before" in the core "is judged inside one named chain".

**Refused.** Re-signing, re-wrapping, merging or correcting what it fetched; keeping what it was not asked to fetch.

**Touches.** `store.rs` (`items`, `item_to`, and a table of sources beside them); `node.rs:store_act`; `node.rs:put_act`, whose checks on arrival would apply to a fetched act as to a published one, as `http.rs:keep` does today.

### 3.4 Serving the phone

**Today.** The routes the phone needs are served by any relay: `GET /info`; `GET /feed` (by signer for each identity he follows, by `to` and by pickup tag for him, with `after` and `wait`); `GET /acts/{id}` and `POST /acts/get`; `GET /media/{hash}`, with ranges; `GET /sealed/{id}`. One is not. `GET /identity/{id}` is a home's request: a relay answers 9, and a home that does not serve the identity answers 2 (`node.rs:home_only`, `node.rs:identity_record`).

**Would be added.** For identity records, one of two sockets, neither chosen: the relay serves copies of the records it fetched, as a relay that is not a home (today's code ties the record to being a home); or the phone asks the homes for records itself, rarely, since chains change rarely, and asks the relay for the rest. Either way the receipts are the homes' own signatures, checkable wherever they are found.

**Checked on the phone.** Everything it serves is checked on the phone by the core library, as `relay/tests/common/mod.rs:verifier_from` builds the core's verifier from what homes answered, and never from a relay's word. The cMIP's Clients, 1: "A client MUST verify every act it receives as the MICS requires before relying on it, and MUST treat every unsigned answer as a hint." Envelopes rule 25: "Nothing a relay says is trusted unless it is signed."

**Gaps (principle 6).** *"Caught up" is said only to a named keeper and position; unproven continuity is shown, reading or sending.* So the phone says "caught up with this relay at arrival n", a named relay and position, never caught up with a person. To say more, the relay would state, for each source: whether it reached it, where it stopped (the source's own `next`), and whether it failed; and, for each identity he follows, which sources it asks. Nothing today carries such a statement: the feed's `next` and an empty page "say only what this relay answered once" (the cMIP, "Silence is not evidence"). Its form is Dubsar's, outside today's cMIP; it is a hint if the relay signs nothing, and a signed statement under the other shape (3.7).

**Absence (principle 7).** Today "not held" is error 8, "not held here (this proves nothing)" (`wire.rs:WireError::not_held`). The relay would add how many sources it asked and how many answered, so the phone can say "as far as I can see, from k of n sources", and never "it does not exist". Naming exactly a set of acts follows "one byte form for a set of acts", a cMIP's: principle 7's provisional mark.

**Refused.** Answering anyone but his phone (3.6); saying "caught up" without naming sources and positions; filling a gap with a guess.

**Touches.** `http.rs:router`, `http.rs:feed`, `node.rs:identity_record`, `node.rs:home_only`, `wire.rs:WireError::not_held`, and `wire.rs` for any statement of sources.

### 3.5 Writing from the phone

**Today.** `POST /acts`, `/sealed` and `/media` keep what arrives. The program sends nothing on, except a homeless rotation to the old homes it can name (`http.rs:forward_homeless`), and keeps no record of "send this on". Dub's transport today lodges acts at each relay and home itself (`clients/genesis/src/transport.ts`).

There are two shapes, and the two could be mixed by kind of act. None is chosen.

| Shape | What it is | Its cost |
|---|---|---|
| A. Through the relay | The phone sends each of his acts once to the fetch-relay, which lodges it at his homes and at the relays his routes name, and hands back what they answered (a receipt, for a chain act), for the phone to check. | A new outgoing part: a queue, retries, and a record per act and destination of where it was held and what was answered. The relay becomes a place where his acts can stall unseen, so the phone must still learn, act by act, which homes and relays hold each ("unproven continuity is shown, reading or sending"): "An act counts for a verifier only once the verifier holds it", and "delivery is the signer's interest" (Envelopes, 7). The relay holds his acts before anyone else does. In return: one connection for sending too, and the phone can go quiet after one upload. |
| B. Straight | The phone lodges at his homes and relays itself, as Dub does today; the fetch-relay is for reading only. | The phone keeps the connections it needs for writing: his own homes and outbox relays, fewer than for reading. Nothing new in the relay; nothing of his writing depends on it; the way out stays clean. |

**Refused, in both shapes.** Signing for him; changing an act; lodging his act anywhere he did not name.

**Touches.** `http.rs:put_act`; `http.rs:forward_homeless`, today's one outgoing lodging and the model of the socket shape A needs; `client.rs:Client::put_act`.

### 3.6 What it refuses

*Read, not run, for the "Today" column.*

| It refuses | Today | Where today's policy code would carry it |
|---|---|---|
| Lodges from anyone else | The open policy keeps anyone's. The allowlist keeps listed identities' acts, evidence about them, containers addressed to them, and media for bakes held (README, reading 12; errors 5 and 7). | `node.rs:check_policy`, `node.rs:put_sealed` and `node.rs:put_media`, with him (and, for fetched copies, those he follows) as the listed set. If his phone alone can reach the relay (3.8), no stranger reaches the routes that write. Note: today's allowlist refuses an act addressed to a listed identity but signed by someone else (Table 3), so whether strangers' acts to him are carried is a choice for the build (part 5, item 9). |
| Reads by anyone but his phone | No route checks who reads (`http.rs:router`). The cMIP asks `Access-Control-Allow-Origin: *` on every answer (Clients, 4), says "A client never signs anything for the transport" (Clients, 3), and left reading an inbox open in V1 (Q8: "Recipient-only reading would need a signature on something other than an act, which the core does not allow"). | In front of the routes, at the transport (who can reach the address at all), or with a pairing like the management page's, a device key that is no identity's key (`manage.rs:handle`), applied to the read routes. Either sits outside today's cMIP; for the leads (part 5). |
| Being named as a home or keeper by anyone | A home holds a genesis or rotation that names its operator, and receipts it (`node.rs:names_us`). A relay with no operator is never "us" to that check: a home entry names an operator, or none for a self-hosted home with an address as its hint, and a relay holds no chain and signs no receipt whatever names it. | With no operator (3.7, shape one), there is nothing to name. With an operator identity (shape two), `node.rs:put_act`'s plan for a genesis or rotation naming it would refuse (5), and no receipt would be signed. The program has no keeper's record to refuse. |
| Genesis and rotations as a home | A relay keeps them as ordinary acts, with no chain checks; a home checks and holds them. | Kept as ordinary acts, copies of what the identities' homes hold (the phone needs them to check chains), never in `chain`, never receipted: today's relay path in `node.rs:put_act`, where no plan is made. |
| Probes and forwarding on others' behalf | `POST /probe` contacts up to 8 addresses for anyone; a homeless rotation published here is forwarded to old homes. The cMIP: "A relay MAY refuse probes (policy)". | `http.rs:probe` refuses (5, or 9); `node.rs:put_act` makes no `forward`, and `http.rs:forward_homeless` is never started. |
| Serving a second identity | The allowlist can list many identities; nothing ties a relay to one reader. | One setting, his identity, beside the allowlist (`node.rs:Config`, `store.rs:settings`), read by every socket above. A second phone of his is the same identity; another person's identity is refused at each of them. |

### 3.7 The operator question

Whether it is a relay in the core's sense, operated by an identity with a signing key on the machine, or signs nothing at all. Two shapes; none is chosen.

| Shape | What it is | Its cost |
|---|---|---|
| One: it signs nothing | Like today's relay role: `/info` names no operator ("null if it declares none", the cMIP's Discovery); no key file; no receipt, no delivery record, no signed statement. | Its gap and absence statements are hints only, which the cMIP and Envelopes rule 25 already make of every unsigned answer. Envelopes' word for a relay is a server "operated by an identity", and "A relay's statements are signed by its operator's identity" (rule 26): with no operator, it makes no statements in that sense. Today's code already runs it: `node.rs:Node::init` gives a relay no operator. |
| Two: a separate operator identity | An identity made for the relay, never his own: its everyday signing key on the machine, its chain key kept off it (README, reading 4: "The chain key never goes on the server"). It can sign its statements of what it reached. | README reading 4's stated cost: "the signing key sits on the server, since the home signs around the clock; someone running a home under their main identity puts that key there, so many will prefer a separate identity, which is their choice." A second identity to keep, rotate and one day close. A routes act naming the relay would make its address public, so it would publish none. A link to his main identity would make visible that he runs it (reading 4: a link "would make visible that one person runs them"). Today's code ties an operator to the home role (`node.rs:Node::open` loads keys for a home only): a socket. |

### 3.8 Transport

How the phone reaches the relay, and how the relay reaches the relays and homes, is not the core's. Every line below is labelled.

- *Dubsar's choice, not the core's.* Plain HTTPS, with a pairing like the management page's: the phone makes a device key it cannot export, pairs it once with a code the relay prints, and signs each request; the relay answers only paired keys. Cost: a certificate and a reachable name for the machine; requests signed by a key that is no identity's, which the management page does outside the protocol and which, for the read routes, departs from the cMIP's Clients 3 unless kept outside it.
- *Dubsar's choice, not the core's.* An onion service, as README's "Running a home" describes for a home on the author's own machine: nothing opened on the router, and the machine's address hidden. Tor's own client authorization can keep anyone else from reaching the service at all, with no signature in MOR's sense. Cost: Tor on the phone; slower; more battery.
- *Dubsar's choice, not the core's.* A private network between the phone and the machine: the relay listens only there, and who can reach it is the network's business. Cost: a network app on the phone, always on; for some such networks, a third party that coordinates them.
- *Dubsar's choice, not the core's.* On the phone's side, Dub's transport can already reach an address "another way": in `clients/genesis/src/transport.ts:Relay`, `via` stands beside `base`, and "the address written in acts stays the hint". The fetch-relay's address need never be written in an act.
- *Dubsar's choice, not the core's.* From the relay outward, today's `Net`: `https` directly, onion addresses through a Tor proxy (`run --tor-proxy <address>`), plain `http` only with `--allow-http`. Asking directly shows the sources the machine's own address; asking through Tor does not.
- *Dubsar's choice, not the core's.* No address of any running service is written in this repository: the lead's line under his words, and `CLAUDE.md`'s "What never enters this repository".

### 3.9 The way out (principle 11)

"Rehearse the way out; name the step only the owner signs."

**When the relay is off or gone,** the phone reads as Dub reads today: from his homes and from the relays their routes name, directly. For that the phone keeps its own copy of the sources and of whom he follows; for whom he follows, the sealed list at his homes already is that copy. Nothing of his depends on the relay: it holds no key, signs nothing for him, is nobody's home or keeper, and every act it served proves itself wherever else it is found.

**What the phone would lose.** The saving in traffic and processing, which is the reason it exists. What was fetched ahead while the phone was off. The relay's record of where each source stopped: the phone keeps its own positions per source. Copies the sources have dropped meanwhile (storage is policy, Envelopes rule 29), unless the relay's holdings are carried out as a bundle, a file "so evidence can cross a border by any means" (`wire.rs:Bundle`), which any relay or app takes "checked, never trusted" (`relay/tests/relay.rs:bundles_carry_acts_across_any_border`). Under writing shape A, the acts sent to the relay and not yet lodged: so the phone keeps every act it signed until it sees it held elsewhere.

**The step only the owner signs.** With no operator (3.7, shape one): none; pointing the phone back is a setting, not an act. With an operator identity (shape two): its closure, a rotation signed with the chain key kept off the machine.

**Rehearsed.** The phone reads with the relay switched off, and it is tested so, as DubWeb's release gate tests the reader on an empty page.

### 3.10 Touched by the MIR

These rows rest on something MOR's `docs/lead/removed-from-the-core.md` names, and so are read again at the pin. Read at MOR's main `f27e7c95…`; the file was last changed at `0ae1ed75…` (17 December 2026). Nothing here says what the MIR decides.

1. 3.1 and 3.2, a list of sources he gives, then from a genesis to its homes and routes: "The first hop from an identity to its home; indexers".
2. All of part 3: "Relief for a device that must keep many connections open" ("A relay a user runs or chooses, which gathers what they follow; every act proving itself").
3. 3.3 and 3.4 on order, where an arrival number orders nothing and "before" comes from a keeper's record or an anchor: "The keeper's ordered record", and "A clock, and time". So does today's use of the machine's clock for its own housekeeping (Table 5: `pending`, `newcomers`, `managers`, `pairing`; the page's five minutes), never given as an order.
4. 3.4's absence, naming exactly a set of acts: "The byte form for a set of acts".
5. Table 3's grants and scoped acts: "The grant"; Tables 1 and 3's chain signatures and a collective's genesis without a signing key: "The chain signature" and "The collective's identity".
6. All of `relay/`: "The relay program; the gauntlet; clients and their sites", already Dubsar's.

## 4. Counts

Each from a command over `relay/src` that can be rerun at Dubsar's main `27960370…`, pasted with what it printed.

```
$ grep -c '\.route(' relay/src/http.rs relay/src/manage.rs
relay/src/http.rs:17
relay/src/manage.rs:6
$ sed -n '/^enum Cmd {/,/^}/p' relay/src/main.rs | grep -cE '^    [A-Z][a-z]+ \{'
15
$ grep -c 'CREATE TABLE' relay/src/store.rs
19
$ grep -c 'CREATE INDEX' relay/src/store.rs
5
$ sed -n '/^pub mod code {/,/^}/p' relay/src/wire.rs | grep -c 'pub const'
11
$ sed -n '/^fn run(/,/^}/p' relay/src/manage.rs | grep -cE '^        "[a-z]+" =>'
15
$ grep -oh 'code::[A-Z_]*' relay/src/*.rs | sort | uniq -c
      3 code::CONFLICT
     14 code::INVALID
      5 code::MALFORMED
      4 code::MISSING_PREDECESSOR
      4 code::NOT_ACCEPTED
      4 code::NOT_HELD
      2 code::NOT_SERVED
      5 code::NOT_SUPPORTED
      7 code::REFUSED
      3 code::SLOW_DOWN
      8 code::TOO_LARGE
```

So: 17 protocol routes, all in Table 2, with the fallback beside them; 6 management routes, in Table 2's last three rows; 15 commands, all in Table 9; 19 store tables, all named in Table 5, and 5 indexes; 11 error codes, 0 to 10, each named somewhere in the source; 15 management operations, and `pair` handled before them. The last count includes `wire.rs`'s own mapping of codes to HTTP statuses: it shows that each code is named, not where each is answered.

A count is not a check.

## 5. Open

### What could not be told from the code

1. Whether it builds and whether its tests pass at this commit: read, not run.
2. Which draft of the transport cMIP the code meets as a whole. Its own texts name four: "draft 1" (`main.rs`'s `about`), draft 2 (`lib.rs`), draft 3 (the README), draft 5 (the comments on F346). None names draft 7. Read against draft 7:
   - It agrees with draft 7 on the binding's cases: no member key, and only a person's grant binds a key (`node.rs:grant_binding` checks the grant's signer and the key it bound, with no exception).
   - A home serving the signer answers a binding that names a signature act with error 3, in draft 6's words ("for a member's key, the signature naming it"); draft 7 says such a home answers error 1, "a binding names a signature act: there are no member keys" (`node.rs:check_binding`).
   - The README's "On arrival" paragraph and `grant_binding`'s own comment still describe a collective's founding grant whose key alone is checked; draft 7 withdrew it, and the code makes no such exception.
   - Delivery records (draft 3 onward) are not implemented: `POST /delivery-record` falls through to error 9.

   Which draft the program follows is for its own next step, not for this survey.
3. Why `parts` 9 and 10 cannot be asked for by name: `http.rs:identity` takes 1 to 8 only, while all ten are served when `parts` is absent. Nothing says whether that is meant.
4. Whether a power cut can leave a media row whose file is short: the file is renamed into place without an explicit sync, before its row is written (`node.rs:put_media`). Reading cannot tell; running could.
5. When real specifications replace the test values (`node.rs:Specs::test`): no setting changes them, so a fetch-relay reading real acts waits for that, whatever its shape.
6. Whether fetched copies should pass every check on arrival (`node.rs:put_act`), as acts handed back do today (`http.rs:keep`), or a lighter one: there is no fetching code to read.
7. What the phone app is. Dub on the phone is the picture this session was given. Whether it exists on a phone, and whether it can read through one relay while keeping its own list of sources, is not in `relay/`; its transport has the `via` socket (`clients/genesis/src/transport.ts:Relay`).
8. How many unaddressed sealed containers there are to carry. The relay cannot tell which are his, so carrying them all costs the phone the traffic it was meant to save.
9. Whether strangers' acts addressed to him (his inbox) are carried. Today's allowlist keeps containers addressed to a listed identity, but judges an act by its signer only (`node.rs:check_policy`), so a stranger's key delivery to him is refused under it. A socket, settled with the read gate (leads, 3).

### Questions for him

Each passed through `docs/lead/principles.md` at MOR's main `f27e7c95…` (the file last changed at `fe9823b7…`). Each reaches him because no line there answers it; the line it fails on is named. None is needed before the build starts.

1. **How should whom he follows reach the relay?** One of part 3.1's ways (a plain list he gives it; the published option; the phone hands the hashes over; a copy sealed to a key of the relay's own; no list kept), each with its cost. It fails on every line. The nearest, "“Who am I to decide?” Is the feeling that dictated it I’d say", gives the choice to the person it concerns, and here that person is him: what a machine of his may hold in the clear.
2. **Where will it run, and how should the phone reach it?** His machine at home, a server he rents, behind Tor or a private network: the kind only, never an address. It fails on every line: none speaks of his machines, and "MOR used to specify all this, not anymore. It gives the language for others to chose the specs they operate under." says only that the core does not say.
3. **How long should it keep what it fetched, and what may it drop?** Envelopes rule 29 makes it policy, and this session's prompt makes it his. It fails on every line: "Nothing is ever updated, it’s new acts." speaks of acts, not of a copy kept for one reader. Today's program drops nothing, so nothing is needed before the build.

### For the leads

These the principles answer, so they go to the leads, to settle and record as theirs, for him to overrule.

1. **The operator shape (3.7).** "Agreed. Whatever the verifier can do alone is always best.": the phone checks every act itself, so nothing the relay could sign is needed to check. And "Should every relay… is rarely a yes. Should every relay be able to show that they…": a personal relay need not do all that a public relay does.
2. **Writing through the relay or straight (3.5).** "Agreed. Whatever the verifier can do alone is always best.", read beside his words on its purpose ("to reduce traffic and processing on my phone"), and principle 6 on sending.
3. **The read gate (3.6, 3.8).** At the transport, by a pairing like the management page's, or none; and how each sits with the cMIP's Clients 3 and 4 and its Q8. "MOR used to specify all this, not anymore. It gives the language for others to chose the specs they operate under.": a personal relay may run under a statement of its own. And "The language serves this purpose: this relay code does this, and where possible, does this this way": that statement says what it does.
4. **Statements of gaps and absence (3.4).** Signed (only under the second operator shape) or hints, and their form, which is Dubsar's. "Agreed. Whatever the verifier can do alone is always best.", with principles 6 and 7.
5. **Identity records for the phone (3.4).** Served as copies by a relay that is not a home, or asked of the homes by the phone. "Agreed. Whatever the verifier can do alone is always best.": the receipts in a copied record are the homes' own signatures, checkable wherever they are found. And "Should every relay… is rarely a yes. Should every relay be able to show that they…"
