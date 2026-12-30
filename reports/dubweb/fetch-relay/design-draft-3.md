# The personal fetch-relay: design note, draft 3

*DubWeb, 30 December 2026, in its window, no session. Author: Nobody, allegedly. Draft 3 takes in his word of 12:04 ("Agreed", to the smaller way the lead put to him: the follow list's bare-key copy goes straight from the phone to the fetch-relay over the pairing, and nothing changes at his home; `docs/decisions.md`, "30 December 2026, 12:01–12:04"), on top of draft 2's four answers of 11:51–11:53 ("30 December 2026, 11:49–11:51: the three answers for DubWeb"); drafts 1 and 2 (`design-draft-1.md`, `design-draft-2.md`, each merged as a draft) are kept beside it as the record, and §9 lists what moved. A design, not a build: sockets and shape, on the relay and home program as it stands (`relay/`, surveyed in `reports/dubweb/prep/fetch-relay-survey.md`, 28 December) and on the MIR's rewrite as read, not pinned (`PINS.md`: the text is moving; this draft was written on MOR main `3d51c14c`, 30 December 11:53, `docs/mir/next/MIR.md`, sha256 `3bff853f…`, every sentence quoted from the rewrite found again there; draft 1 was written on `1fd7fd55`; DubWeb's read, `reports/dubweb/mir-next-read-2026-12-29.md`). **Built on a draft, not a frozen core.** Merged as a draft, labelled so, under the common file's line of 30 December (`docs/dubs/common.md`); final is one stranger's read away. The build is the code half of wave 1, after the pin (`docs/plan.md`, item 17). No address, port or name of any running service is in this file, and none will be in any file of this repository.*

## 0. The rule this design is built under

His words, 30 December, 11:51: "The less the better as long as it”s all safe." DubWeb reads them so, and the reading is DubWeb's, not his: safety is decided first, and where two shapes are both safe the one with less is taken, fewer acts, fewer keys, fewer settings, fewer programs, fewer machines. Each of his answers of that day takes the smaller of two shapes that were both safe: the names stay where the bare-key way puts them, with no second act of hashes only (§3.1); the home and the fetch-relay share one server, two programs and no second machine (§3.7); and, by his word of 12:04 on draft 2's finding, the follow list's bare-key copy goes straight from the phone to the fetch-relay over the pairing that gates reading, so that nothing changes at his home, no allowlist entry, no pickup tag, no second container there, the copy sealed to himself reaching his home as today (§3.1). The rule's one cost, stated with it: **the fetch-relay accepts one lodge, the list's container, from the paired phone, and nothing else from anyone**; its statement says so (§3.8). Where this draft still leaves a choice open (§7), the rule is the tie-break, and the choice is his.

## 1. In plain words

A small relay he runs for himself, apart from the public one. It is given three lists, none secret: the relays and homes to read from, his own identity, and whom he follows. It reads those identities' acts from their homes and from the relays their routes name, keeps what it fetched, and serves it to Dub on his phone, which then opens one connection instead of twenty. It signs nothing, holds no key of his, is nobody's home and nobody's keeper, and nothing of his depends on it: switch it off and the phone reads as it does today, from the homes.

Whom he follows reaches it the way he said on 28 December and settled on 30 December: the list, which Dub keeps sealed to his own identity, is sealed once more to a key the relay holds, a bare key that belongs to no identity; the second container goes from the phone to the relay over the pairing that gates reading, and his home is untouched; when the list changes, the new version is sealed again and handed over the same way. The relay keeps the list as the phone wrote it, the names he gave people beside their identities, on a machine of his own; the same machine runs his home, as two programs, the home reachable by anyone and the relay by his phone alone. Everything the relay serves is checked on the phone; a relay's word counts for nothing unsigned, and this relay's word for nothing at all.

## 2. What is decided, what is leaned, what is open

| Point | His words | The lead's reading | DubWeb | Stands as |
|---|---|---|---|---|
| What it is for | "a personal fetch-relay that I can access with my smartphone … just for me to reduce traffic and processing on my phone, and is a nice piece of demo." (27 December, 23:37) | serves his identity only; starts from a list of relays and homes he gives it; its address never enters the repository | the survey's shape | his, with the lead's lines under it |
| How the follow list reaches it | "Making ghe list public would solve it. Or maybe, is there a way to dump it once, encrypted with a key the relay has, then periodically update it." (28 December, 12:59); "Where… at my home is fine." (30 December, 11:51); "Agreed" (12:04, to the smaller way) | the list sealed to a bare key of the relay's, published again when it changes (28 December, 13:01); on draft 2's finding that the home cannot tell his bare-key container from a stranger's, the smaller way put to him and agreed: the bare-key copy never goes to the home, the phone hands it to the fetch-relay over the pairing, the home untouched, the copy sealed to himself at his home as today; "at my home is fine" of 11:51 superseded for that copy (the record, 12:01–12:04) | a second container, not a second capsule of the same one (§3.1; entered in the record on 29 December); the one lodge, §3.1 and §3.8 | his: straight to the fetch-relay, over the pairing |
| Whether it is an inbox | | not an inbox: an inbox must be reachable by others and named in his routes; his relay is for him alone; his inbox stays at his home (29 December, 17:37) | agreed: it refuses every lodge but his own, and carries what is addressed to him by fetching it from his inbox's relays and homes | the lead's lean |
| Whether it signs anything | | signs nothing, like today's relay role (17:37) | agreed; the cost is §3.6's | the leads' lean |
| Writing from the phone | | straight: the phone lodges at his homes and relays itself; the relay is for reading | agreed | the leads' lean |
| The read gate | | at the transport, outside the protocol | agreed; §3.5 | the leads' lean |
| How it finds each identity's acts | | from the where-it-lives hints to the routes, counting only the signed acts | §3.2 | the lead's line |
| What it keeps, and for how long | | | the survey's keeping, §3.3; retention is his policy, the default is today's, nothing dropped | open, a setting |
| Whether the relay may hold the names he gives people | "Accept the labels." (30 December, 11:51) | the labels stay on the relay, on his machine, no hashes-only act (11:53) | the sealed list carries them as the phone wrote it (§3.1) | his |
| The home and the fetch-relay on one server | "It’s likely to be on the same server is that an issue?" (30 December, 11:51) | no issue in MOR's terms: two programs, the home public, the fetch-relay bound to a private address behind its read gate, its address never written anywhere public; the one cost, a compromise of that server exposes both (11:53) | §3.7: what each program holds, what the relay adds to the exposure, what one outage costs | his question, the lead's answer, entered in the record |
| The rule | "The less the better as long as it”s all safe." (30 December, 11:51) | his rule for the fetch-relay's design | §0, and the tie-break in §7 | his |

## 3. The shape, socket by socket

Each heading says what today's program gives, what is added, what is refused, and which part of the program the socket touches. "Today" is the survey's, read and not run.

### 3.1 What it is given, and how the follow list arrives

**Given, at setup or from its page:** the sources to read from, relays and homes by base address (today `init --base` takes only the relay's own addresses: a list of sources is added beside it, `node.rs:Config`, `store.rs:settings`); his identity's hash; nothing else. No key of his, no signing words, no encryption key of his identity.

**The relay's bare key.** At `init` the relay draws a key-exchange key of the form Envelopes gives an encryption key (`enc-key`, scheme 4, X-Wing as the rewrite pins it) and keeps its private half on its disk, mode 0600, as today's home keeps `operator.key`. It is a **bare key** in the rewrite's sense: "a key of the same form handed out by a recipient without its identity; a container sealed to a bare key names no recipient" (Envelopes, §2). It is no identity's key, is published in no act, and opens only what is sealed to it. The relay prints its public half once, in the human form `mkey` (the frame, Appendix A), for the phone to take over the pairing; "how the bare key reached the sender is not the core's" (Envelopes, rule 6).

**The list, sealed to it.** Dub keeps the follow list as the people cMIP's private act, type 1, sealed to his own identity and left at his homes (`cmips/cmip-people-draft-2.md`, §3). To give the relay the same act, the phone seals it once more, **in a second container**: the rewrite says a container is sealed "either to one or more identities, listed in `to`, or to one bare key, with `to` empty, never to both", and "no recipient can be added to a sealed container … To give the act to one more recipient, its key is delivered by a key delivery or in a new container" (Envelopes, §3; rule 6). So the lead's reading of 13:01, "one more capsule of the same sealed container", becomes two containers of one act: the same list act, its act id unchanged, its content key inside each container's contents. No second act, no second list; when the list changes the phone writes the next version as the cMIP says and seals it twice. The relay opens its container with the bare key, checks the inner act as any act (its signature, its place in his sequence, its chain from version 1, the cMIP's own reading in §3.4 and §3.5), and takes the latest version that counts.

**Where the container goes: straight to the fetch-relay.** His word of 30 December, 11:51, "Where… at my home is fine.", was given before draft 2 found what follows; on that finding the lead put the smaller way to him and he agreed (12:04: "Agreed"). The finding: a sealed container "is not an act: it has no act id, no signer and no signature … it shows a relay its recipients and its size, and never its sender" (Envelopes, §2), and one sealed to a bare key carries no `to`; so his home could not tell his list's container from a stranger's, and keeping it there would have meant a new kind of entry at the home, a pickup tag on the lodge, beside today's allowlist, which refuses a container with no recipient (survey, Table 3; `node.rs:put_sealed`). The smaller way: the bare-key copy never goes to the home. The phone hands the second container to the fetch-relay over the pairing that gates reading (§3.5), the relay keeps it in its own store as the one sealed container it is ever lodged, and opens it with the bare key. Nothing changes at his home: no allowlist entry, no pickup tag, no second container there; the copy sealed to himself reaches his home as today, and his home holds nothing it did not hold before.

**The one lodge.** The fetch-relay accepts one lodge, the list's container, from the paired phone, and nothing else from anyone: no act, no media, no container from any other connection, and from the phone no act or media either, since the phone lodges those at his homes and relays itself (§2, *Writing from the phone*). The lodge is today's `POST /sealed` (survey, Table 2) reached only through the gate, so that no other party reaches the route at all; no pickup tag is given or kept, a tag being for finding a container at a relay where others lodge, and here the relay is handed the one container by the one party that may. *DubWeb's reading of what the relay does with it, for the build:* it keeps the container byte for byte as today's store does (`store.rs:items`, kind 1), opens it with the bare key, and takes the inner act only if it is a private act of his identity, the people cMIP's type 1, checked as any act (above); a container that does not open to the bare key, or opens to anything else, is kept as lodged and counts for nothing, so that the relay never acts on a lodge it cannot read. The relay's store holds every version it was handed, nothing dropped, as today's keeping does (§3.3); the phone's own sequence says which is latest.

**The names: the relay holds them.** His word of 30 December, 11:51: "Accept the labels." The list's entries are `[hash, ? tstr]`: an identity and the name he gave it (the people cMIP, 3.1). Opened on the relay, the names are on his machine's disk, in the clear, beside the hashes, and the survey's refusal of "the names he gives the people he follows" falls: the relay takes the list as the phone wrote it, and no second act of hashes only is defined, sealed or kept (the survey's way 4, one more act per change, is not built). Under his rule (§0) this is the smaller shape; what makes it safe is where the machine is, his, behind the read gate (§3.5), and what §3.7 says of the exposure.

**Refused:** any key of his; his signing words; an encryption key of his identity; a public follow list (his first thought of 12:59; the people cMIP's cost: "A published list is public for good, versions included").

### 3.2 Fetching

**Today:** the program fetches nothing on its own; its client (`client.rs`) can already fetch a genesis by act id, an identity record at a home, a feed by signer, by `to` and by pickup tag, an act by id, media in ranges (survey, Table 7), and `http.rs:keep` stores what another relay hands back "exactly as if published here".

**Added:** a loop over the sources and the identities; for each source, a record of the `next` it last gave; a rule for which sources are asked for which identity. The first hop follows the lead's line and Appendix A: an identity shared with where-it-lives hints (`mid1…?r=…`) is asked first where the hints say; one with none, at the sources he listed; what comes back "counts only as the signed acts it is, and not because of where it was found" (the frame, Appendix A). From the genesis, the identity's homes are read from the chain's own address hints, "never checked" (Identity, §2, *Home*), the identity record from those homes, and the routes act from the record, whose outbox routes say where the identity's acts of each scope are fetched (Identity, §2, *Route*; rule 51). Every hint leads; only the signed acts count. For him: `to` his identity at his homes and at the relays his routes name as inbox, for key deliveries and sealed containers addressed to him; a pickup feed for the bare keys he handed out to others, if the phone gives the tags (not the relay's own bare key, whose one container comes over the pairing, §3.1).

**How often it polls, and how far back, is his:** not the core's. A feed request waits up to the source's own `wait`; the relay asks each source in turn, never in a burst that a source would read as a probe.

**Refused:** holding a key of his; signing anything; opening his sealed acts or containers, which it cannot, holding no key that could, the bare key opening only what was sealed to it; answering as anyone's home or keeper; forwarding what it fetched anywhere; writing at any source.

**Touches:** `http.rs:Net`, `client.rs` whole, `http.rs:keep`; a fetching part beside them.

### 3.3 Keeping

**Today:** every item byte for byte with an arrival number local to this relay, never a time; nothing deleted.

**Added:** for each item, the sources it was fetched from, each with that source's own arrival number; for each source, where it stopped and whether its last request answered. These stay one source at a time, never merged. An arrival number here orders nothing for anyone: "before" another signer's act is shown only from knots or from the anchoring the Terms name, never a feed's numbering (principle 7; the frame, §3, *Order*). What it drops, and when, is his policy; the default is today's, nothing dropped.

**Refused:** re-signing, re-wrapping, merging or correcting what it fetched; keeping what it was not asked to fetch.

**Touches:** `store.rs` (`items`, `item_to`, a table of sources), `node.rs:store_act`, `node.rs:put_act`.

### 3.4 Serving the phone

**Today:** every route the phone needs is served by any relay: `/info`, `/feed` with `after` and `wait`, `/acts/{id}`, `/acts/get`, `/media/{hash}` with ranges, `/sealed/{id}`. One is not: `/identity/{id}` is a home's, and today's code ties the record to the home role (`node.rs:home_only`).

**Added:** copies of the identity records it fetched, served as what they are: the chain acts, the home receipts, the routes, each a signed act checkable wherever found; never as the home's answer, and never a receipt of its own. The phone asks the homes themselves for anything binding (§4). The `end of list` words of the relay program's statement (the statement, under Development's §3): `more follow` where a page is full, `that is all I hold that matches` otherwise, the second as shown and of this relay's store alone.

**The statement of gaps** (principle 6: "caught up" only to a named keeper and position). For each source: whether it was reached, where it stopped, whether the last request failed; for each identity followed, which sources are asked. A hint, since the relay signs nothing; the phone shows "caught up with this relay at arrival n", never caught up with a person. Its form is Dubsar's, outside the transport cMIP as it stands; where it travels is §3.5.

**Absence** (principle 7): "not held here (this proves nothing)" stays the answer; with it, how many sources were asked and how many answered, so the phone says "as far as I can see, from k of n sources", never "it does not exist".

**Refused:** answering anyone but his phone; "caught up" without a source and a position; filling a gap with a guess.

**Touches:** `http.rs:router`, `http.rs:feed`, `node.rs:identity_record`, `node.rs:home_only`, `wire.rs:WireError::not_held`, and `wire.rs` for the statement of gaps.

### 3.5 The read gate, and the transport

Nothing in today's program checks who reads: the transport cMIP left reading open, by his decision for its first version (Q8). The gate sits outside the protocol, at the transport, as the leads lean. *Dubsar's choice, not the core's,* each: a pairing like the management page's, a device key the phone cannot export, paired once with a code the relay prints, each request signed with it, only paired keys answered; or an onion service with client authorization, so nobody else reaches the address at all; or a private network between the phone and the machine. The bare key's public half, the one lodge of the list's container (§3.1) and the statement of gaps travel over the same pairing. Outward, today's `Net`: `https` directly, onion addresses through a Tor proxy, plain `http` only for local tests; asking through Tor hides the machine's own address from the sources.

The phone reaches the relay "another way": `clients/genesis/src/transport.ts:Relay` already keeps `via` beside `base`, and "the address written in acts stays the hint". The relay's address is written in no act, no routes, no file here; on the one server (§3.7) it is a private address of that machine, behind the gate, while the home's stays the public one his routes name. Of the three gates named above, his rule (§0) takes the one with the least added machinery that is safe for where the relay runs; which that is, is his at build time (§7).

### 3.6 What it is not

**Not an inbox.** An inbox is reachable by others and named in the owner's routes; this relay is reachable by his phone alone and named nowhere. His inbox route stays at his home; the relay fetches from it what is addressed to him (§3.2). So it accepts one lodge, the paired phone's, of the list's container (§3.1), and nothing else from anyone; and the one question of the survey's Open 9, whether strangers' containers to him are carried, is answered: they are, by fetching, never by lodging.

**Not a home, not a keeper.** It holds no chain, signs no receipt, keeps no log; a genesis or a rotation it fetched is an ordinary act in its store, a copy of what the homes hold, which the phone needs to check chains (`node.rs:put_act`, the relay path, where no plan is made). A chain act naming it is refused. The program has no keeper's record to refuse.

**Not an operator.** It signs nothing: `/info` names no operator, there is no key file but the bare key, no receipt, no signed statement. *Stated cost:* in the core's words a relay is "a server running a relay program, operated by an identity, whose identifier the relay's is" (the frame, §7); with no operator this is not a relay in that sense but a cache for one reader, whose every word is a hint. That is the shape wanted: nothing of it is to be trusted, and nothing of his rests on it. Today's code runs it: `node.rs:Node::init` gives a relay no operator.

**Not for a second identity.** One setting, his identity, read by every socket above; a second phone of his is the same identity; another person's is refused everywhere. **No probe, no forwarding:** `http.rs:probe` refuses, and `http.rs:forward_homeless` never starts.

### 3.7 One server, two programs

His question, 30 December, 11:51: "It’s likely to be on the same server is that an issue?" The lead's answer to him, 11:53, entered in the record: no issue in MOR's terms; two programs on it, the home public and the fetch-relay bound to a private address behind its read gate, the fetch-relay's address never written anywhere public; the one cost, a compromise of that server exposes both. The design takes it so.

**Two programs, nothing shared.** Today's binary already runs one directory per program (every command takes `--dir`, the data directory, and `run` takes its own listening address: survey, Table 9; `main.rs`): the home in its directory with its store, its operator key and its public address; the fetch-relay in another, with its own store, the bare key and the private address. They share no store, no key, no address and no setting; the fetch-relay reads his home as it reads every other source, by the home's public address over `Net` like any reader, with no local shortcut (`Net` takes plain `http` for local tests only, §3.5; a shortcut would be one more path to keep safe, and his rule says fewer). In MOR's terms the home is a home, operated by his identity, giving receipts and keeping its log (the frame, §7); the fetch-relay stays what §3.6 says, a cache for one reader; the machine under both is not a term of the core's.

**The stated cost: one compromise exposes both.** What the home already holds is held whether or not the relay runs: its operator key, his identity's chain, the receipts and the log, the allowlist, his inbox's containers, which the home cannot open. What the fetch-relay adds to the exposure of that machine is the bare key's private half, which opens every container sealed to it, that is, the follow list with its names (§3.1); the opened list on disk; and the record of what he reads and when, which his reading pattern is. The fetch-relay holds no key of his (§3.1, *Refused*); the home holds its operator's signing key, whichever identity operates it, as it does today, and neither program holds a chain key (Identity, rule 15). A second machine would keep the list and the reading pattern apart from the home; his word takes the one machine, and the cost is written here so that it is chosen, not met.

**One outage takes both.** If the server is down the home is down with the relay; the phone reads the identities he follows from their own homes and the relays their routes name, as it does today with the relay off (§5), and what it cannot reach is his own home, the single home's own cost, stated by Identity (rule 3, rule 37) and not added by the relay.

### 3.8 Its statement, under the five questions

Every relay program speaks its statement under the five named questions (Development, §3; the public program's is `relay/statement/statement-draft-1.md`). The fetch-relay is the same program in the shape this note gives it, and its answers differ from the public program's where this note says; here they are, `lodge` first, to be carried into the program's statement when the fetch-relay is built, after the pin (the statement's §9).

- **`lodge`:** answered for one thing only: the list's sealed container, from the paired phone, over the gate (§3.1). Every other lodge, from the phone or from anyone, is refused, as is every connection that is not the paired phone's.
- **`fetch`:** answered, to the paired phone and to no one else, over every route the phone reads today (§3.4), and the identity records it fetched served as copies, never as a home's answer.
- **`fetch naming`:** answered for the same four fields as the public program's: the outside's `signer` and `to`, and the inside's `spec` and `type` of public acts; for no other field.
- **`keep`:** what it was asked to fetch, byte for byte, with the sources each item came from and their positions (§3.3), and the one lodge; of the layers whose rules it checks beyond an act's outside (field 16), Identity and Envelopes, `[0, 2]`, as the public program; what it drops is his policy, today's default dropping nothing.
- **`end of list`:** `more follow` where a page carries `next`, `that is all I hold that matches` otherwise, as shown and of this relay's store alone, never of what any source holds.

## 4. What the phone does

Dub on the phone points at the relay as `via` and reads from it what it would read from twenty sources. Three things stay the phone's own, under the rewrite's rules as read:

- **Every act is checked on the phone** by the core library, as today's tests build the verifier from what homes answered and never from a relay's word (`relay/tests/common/mod.rs:verifier_from`; the frame, §7). The relay's copies of chain acts and receipts are checked like any other.
- **Anything binding is read from the homes by the phone itself.** An answer that rests on "the verifier's own attempt to reach a home" is given as shown, and nothing binding rests on it (Identity, rule 26; rule 50); a client that meets a homeless rotation "MUST first try the old homes" (rule 43). The relay's attempt is not the phone's: a relay's failure to reach a home is a relay's word, which counts only signed, and this relay signs nothing. So the phone asks the homes directly before it relies on an act for a payment, an assent, or a change of keys, and reads and follows through the relay. The saving is where the traffic is, in reading and following; the cost is a few direct requests where it matters.
- **Caught up, with whom.** The phone shows "caught up with this relay at arrival n" and the relay's statement of gaps as hints; it keeps its own per-source positions only where it reads a source directly.

What else of Dub's standard applies: the three words (the standard, §7), with the relay's copies answering as any held act; the list screen's "held here only" is unchanged; an act the relay holds and the homes do not is nothing new to the phone, which already distinguishes held from kept at a keeper.

## 5. The way out, rehearsed

Switched off or gone, the relay takes nothing with it. The phone reads as Dub reads today, from his homes and the relays their routes name; the sealed follow list is at his homes already; the sources he listed are a setting the phone keeps too. What is lost: the saving; what was fetched ahead while the phone was off; copies the sources have since dropped, unless the relay's holdings are carried out as a bundle, "so evidence can cross a border by any means" (`wire.rs:Bundle`), which any relay or app takes "checked, never trusted". No step is signed to leave it: pointing the phone back is a setting, not an act; there is no operator to close. A new relay draws a new bare key and the phone seals the list once more, handing the new container over the new pairing (§3.1); his home sees none of it. Moving the relay off the shared server (§3.7), or the home off it, moves nothing of the other: two directories, each carried whole. The phone is tested with the relay off, as DubWeb's release gate tests the reader on an empty page (principle 11).

## 6. What waits for the pin

Nothing here is coded before the pin; the sockets touch what the pin moves. The sealed container's byte form (the capsule's sizes, X-Wing's lengths) is the rewrite's Envelopes, §3; the routes' kinds, outbox and inbox, the rewrite's Identity, type 3; the where-it-lives form, Appendix A; the people cMIP's list, its draft 2, to be re-read against the rewrite (its "Identity rule 35" is the rewrite's rule 18); the transport cMIP's next draft, which speaks the five named questions (the relay program's statement, `relay/statement/`); the relay's mending (the lead's map, `reports/lead/notes/2026-12-28-relay-program-map.md`: none of its four cuts touches the fetch verb or the feed, so the fetch-relay need not wait for the mending, only for the pin's core to build).

## 7. Open

Settled since draft 1, by his words of 30 December: the names (the relay holds them), §3.1; one server, §3.7; and, by his word of 12:04, where the list's bare-key copy goes (straight to the fetch-relay over the pairing, the home untouched), §3.1, which also closes draft 2's open item on the setting's form at his home, there being no setting. Still open, his rule (§0) the tie-break:

1. Retention: his policy; today's default drops nothing. Under the rule, nothing is kept that the phone has not asked for (§3.3, *Refused*); how long the rest stays is his.
2. The statement of gaps' form, and where it travels (§3.4, §3.5): Dubsar's, written with the build's prompt.
3. The transport chosen for the gate (§3.5): his, at build time; no file here will say which. On the one server the choice is among the gates that keep a private address private; the gate now also carries the one lodge, so it must let the phone write one thing as well as read.

## 8. Checks, and what was not done

The quotations of his words are from `docs/decisions.md` as it stands at main `448d91f`, copied character for character; the rewrite's sentences are from `docs/mir/next/MIR.md` at `3d51c14c`, sha256 `3bff853f…`, each of the twelve sentences this note quotes found once there by search, at the lines of Identity's rules 26, 43 and 50, Envelopes' §2, §3 and rules 6 and 14, the frame's §7 and Appendix A; the program's facts are the survey's, read and not run, with `node.rs:put_sealed` read again for §3.1. Nothing was run or built. No stranger's read yet: a draft, merged as a draft under the common file's line; its stranger's read comes when it is final, before the build's prompt is written.

## 9. What moved

**From draft 2 to draft 3** (his word of 12:04):

- §0: the list's bare-key copy goes straight to the fetch-relay; the one lodge as the rule's stated cost.
- §1, §2: the same, in plain words and in the table; "at my home is fine" superseded for that copy, as the record says.
- §3.1: the placement rewritten; the setting's narrowest form, now moot, replaced by the one lodge and what the relay does with it.
- §3.5, §3.6: the pairing carries the one lodge; "no lodge from anyone else" made exact.
- §3.7: unchanged, as the lead said it stands.
- §3.8, new: the fetch-relay's statement under the five questions, `lodge` first.
- §5, §7: the new pairing instead of a tag at the home; draft 2's item 4 closed.

**From draft 1 to draft 2** (his three answers of 11:51 and the lead's of 11:53):

- §0, new: his rule, and how this draft reads it.
- §1: the placement, the names and the one server, in plain words.
- §2: three rows settled on his words, two rows added (one server; the rule).
- §3.1: the placement decided, with the setting's narrowest form, DubWeb's reading; the names decided.
- §3.5: the relay's address on the one server; the gate under the rule.
- §3.7, new: one server, two programs; what is shared (nothing), the stated cost, the outage.
- §5: the new key's tag; moving either program off the server.
- §7: two items settled, four open, the rule as tie-break.
- The rewrite's commit and sha, and the record's, brought to 30 December.
