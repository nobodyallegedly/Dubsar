# The personal fetch-relay: design note, draft 1

*DubWeb, 29 December 2026, in its window, no session. Author: Nobody, allegedly. A design, not a build: sockets and shape, on the relay and home program as it stands (`relay/`, surveyed in `reports/dubweb/prep/fetch-relay-survey.md`, 28 December) and on the MIR's rewrite as read, not pinned (`PINS.md`: MOR main `1fd7fd55`, `docs/mir/next/MIR.md`, sha256 `1e887822…`; DubWeb's read, `reports/dubweb/mir-next-read-2026-12-29.md`). **Built on a draft, not a frozen core.** The build is the code half of wave 1, after the pin (`docs/plan.md`, item 17). No address, port or name of any running service is in this file, and none will be in any file of this repository.*

## 1. In plain words

A small relay he runs for himself, apart from the public one. It is given three lists, none secret: the relays and homes to read from, his own identity, and whom he follows. It reads those identities' acts from their homes and from the relays their routes name, keeps what it fetched, and serves it to Dub on his phone, which then opens one connection instead of twenty. It signs nothing, holds no key of his, is nobody's home and nobody's keeper, and nothing of his depends on it: switch it off and the phone reads as it does today, from the homes.

Whom he follows reaches it the way he said on 28 December: the list, which Dub keeps sealed to his own identity, is sealed once more to a key the relay holds, a bare key that belongs to no identity; when the list changes, the new version is sealed again. Everything the relay serves is checked on the phone; a relay's word counts for nothing unsigned, and this relay's word for nothing at all.

## 2. What is decided, what is leaned, what is open

| Point | His words | The lead's reading | DubWeb | Stands as |
|---|---|---|---|---|
| What it is for | "a personal fetch-relay that I can access with my smartphone … just for me to reduce traffic and processing on my phone, and is a nice piece of demo." (27 December, 23:37) | serves his identity only; starts from a list of relays and homes he gives it; its address never enters the repository | the survey's shape | his, with the lead's lines under it |
| How the follow list reaches it | "Making ghe list public would solve it. Or maybe, is there a way to dump it once, encrypted with a key the relay has, then periodically update it." (28 December, 12:59) | the list sealed to a bare key of the relay's, published again when it changes; the relay fetches it from his home as it fetches anything (13:01) | the same, with one correction from the rewrite's text (§3.1): a second container, not a second capsule of the same one | arrived at, to confirm by him (`docs/decisions.md`) |
| Whether it is an inbox | | not an inbox: an inbox must be reachable by others and named in his routes; his relay is for him alone; his inbox stays at his home (29 December, 17:37) | agreed: it refuses every lodge but his own, and carries what is addressed to him by fetching it from his inbox's relays and homes | the lead's lean |
| Whether it signs anything | | signs nothing, like today's relay role (17:37) | agreed; the cost is §3.6's | the leads' lean |
| Writing from the phone | | straight: the phone lodges at his homes and relays itself; the relay is for reading | agreed | the leads' lean |
| The read gate | | at the transport, outside the protocol | agreed; §3.5 | the leads' lean |
| How it finds each identity's acts | | from the where-it-lives hints to the routes, counting only the signed acts | §3.2 | the lead's line |
| What it keeps, and for how long | | | the survey's keeping, §3.3; retention is his policy, the default is today's, nothing dropped | open, a setting |
| Whether the relay may hold the names he gives people | | | the sealed list carries them (§3.1); DubWeb's lean: yes, on his own machine | to confirm by him, with the bare-key way |

## 3. The shape, socket by socket

Each heading says what today's program gives, what is added, what is refused, and which part of the program the socket touches. "Today" is the survey's, read and not run.

### 3.1 What it is given, and how the follow list arrives

**Given, at setup or from its page:** the sources to read from, relays and homes by base address (today `init --base` takes only the relay's own addresses: a list of sources is added beside it, `node.rs:Config`, `store.rs:settings`); his identity's hash; nothing else. No key of his, no signing words, no encryption key of his identity.

**The relay's bare key.** At `init` the relay draws a key-exchange key of the form Envelopes gives an encryption key (`enc-key`, scheme 4, X-Wing as the rewrite pins it) and keeps its private half on its disk, mode 0600, as today's home keeps `operator.key`. It is a **bare key** in the rewrite's sense: "a key of the same form handed out by a recipient without its identity; a container sealed to a bare key names no recipient" (Envelopes, §2). It is no identity's key, is published in no act, and opens only what is sealed to it. The relay prints its public half once, in the human form `mkey` (the frame, Appendix A), for the phone to take over the pairing; "how the bare key reached the sender is not the core's" (Envelopes, rule 6).

**The list, sealed to it.** Dub keeps the follow list as the people cMIP's private act, type 1, sealed to his own identity and left at his homes (`cmips/cmip-people-draft-2.md`, §3). To give the relay the same act, the phone seals it once more, **in a second container**: the rewrite says a container is sealed "either to one or more identities, listed in `to`, or to one bare key, with `to` empty, never to both", and "no recipient can be added to a sealed container … To give the act to one more recipient, its key is delivered by a key delivery or in a new container" (Envelopes, §3; rule 6). So the lead's reading of 13:01, "one more capsule of the same sealed container", becomes two containers of one act: the same list act, its act id unchanged, its content key inside each container's contents. No second act, no second list; when the list changes the phone writes the next version as the cMIP says and seals it twice. The relay opens its container with the bare key, checks the inner act as any act (its signature, its place in his sequence, its chain from version 1, the cMIP's own reading in §3.4 and §3.5), and takes the latest version that counts.

**Where the container is left.** Two placements, the lead's reading first. *At his home*, which the relay reads as it reads anything: a container sealed to a bare key carries no `to`, so the home must accept a container with no recipient, which today's allowlist policy refuses (survey, Table 3, "a container with no recipient is refused"); the relay finds it by the transport cMIP's pickup tag, made from the bare key's public half, no secret. *At the relay itself*, lodged by the phone over the pairing: one lodge, his phone's, the only one the relay accepts (§3.6); nothing at the home changes. DubWeb's lean is the home: it keeps the relay lodge-less, keeps the list where his other things are, and survives the relay's loss. The cost is one setting at his home, which is his own.

**The names.** The list's entries are `[hash, ? tstr]`: an identity and the name he gave it (the people cMIP, 3.1). Opened on the relay, the names are on his machine's disk, in the clear, beside the hashes. The survey refused the relay "the names he gives the people he follows"; the bare-key way gives them to it unless the phone seals a different act for the relay, hashes only, which no cMIP defines (the survey's way 4's cost: one more act per change). DubWeb's lean: the machine is his, the names stay; his to confirm with the way itself.

**Refused:** any key of his; his signing words; an encryption key of his identity; a public follow list (his first thought of 12:59; the people cMIP's cost: "A published list is public for good, versions included").

### 3.2 Fetching

**Today:** the program fetches nothing on its own; its client (`client.rs`) can already fetch a genesis by act id, an identity record at a home, a feed by signer, by `to` and by pickup tag, an act by id, media in ranges (survey, Table 7), and `http.rs:keep` stores what another relay hands back "exactly as if published here".

**Added:** a loop over the sources and the identities; for each source, a record of the `next` it last gave; a rule for which sources are asked for which identity. The first hop follows the lead's line and Appendix A: an identity shared with where-it-lives hints (`mid1…?r=…`) is asked first where the hints say; one with none, at the sources he listed; what comes back "counts only as the signed acts it is, and not because of where it was found" (the frame, Appendix A). From the genesis, the identity's homes are read from the chain's own address hints, "never checked" (Identity, §2, *Home*), the identity record from those homes, and the routes act from the record, whose outbox routes say where the identity's acts of each scope are fetched (Identity, §2, *Route*; rule 51). Every hint leads; only the signed acts count. For him: `to` his identity at his homes and at the relays his routes name as inbox, for key deliveries and sealed containers addressed to him; a pickup feed for the bare keys he handed out, if the phone gives the tags.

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

Nothing in today's program checks who reads: the transport cMIP left reading open, by his decision for its first version (Q8). The gate sits outside the protocol, at the transport, as the leads lean. *Dubsar's choice, not the core's,* each: a pairing like the management page's, a device key the phone cannot export, paired once with a code the relay prints, each request signed with it, only paired keys answered; or an onion service with client authorization, so nobody else reaches the address at all; or a private network between the phone and the machine. The bare key's public half and the statement of gaps travel over the same pairing. Outward, today's `Net`: `https` directly, onion addresses through a Tor proxy, plain `http` only for local tests; asking through Tor hides the machine's own address from the sources.

The phone reaches the relay "another way": `clients/genesis/src/transport.ts:Relay` already keeps `via` beside `base`, and "the address written in acts stays the hint". The relay's address is written in no act, no routes, no file here.

### 3.6 What it is not

**Not an inbox.** An inbox is reachable by others and named in the owner's routes; this relay is reachable by his phone alone and named nowhere. His inbox route stays at his home; the relay fetches from it what is addressed to him (§3.2). So it accepts no lodge from anyone else, and the one question of the survey's Open 9, whether strangers' containers to him are carried, is answered: they are, by fetching, never by lodging.

**Not a home, not a keeper.** It holds no chain, signs no receipt, keeps no log; a genesis or a rotation it fetched is an ordinary act in its store, a copy of what the homes hold, which the phone needs to check chains (`node.rs:put_act`, the relay path, where no plan is made). A chain act naming it is refused. The program has no keeper's record to refuse.

**Not an operator.** It signs nothing: `/info` names no operator, there is no key file but the bare key, no receipt, no signed statement. *Stated cost:* in the core's words a relay is "a server running a relay program, operated by an identity, whose identifier the relay's is" (the frame, §7); with no operator this is not a relay in that sense but a cache for one reader, whose every word is a hint. That is the shape wanted: nothing of it is to be trusted, and nothing of his rests on it. Today's code runs it: `node.rs:Node::init` gives a relay no operator.

**Not for a second identity.** One setting, his identity, read by every socket above; a second phone of his is the same identity; another person's is refused everywhere. **No probe, no forwarding:** `http.rs:probe` refuses, and `http.rs:forward_homeless` never starts.

## 4. What the phone does

Dub on the phone points at the relay as `via` and reads from it what it would read from twenty sources. Three things stay the phone's own, under the rewrite's rules as read:

- **Every act is checked on the phone** by the core library, as today's tests build the verifier from what homes answered and never from a relay's word (`relay/tests/common/mod.rs:verifier_from`; the frame, §7). The relay's copies of chain acts and receipts are checked like any other.
- **Anything binding is read from the homes by the phone itself.** An answer that rests on "the verifier's own attempt to reach a home" is given as shown, and nothing binding rests on it (Identity, rule 26; rule 50); a client that meets a homeless rotation "MUST first try the old homes" (rule 43). The relay's attempt is not the phone's: a relay's failure to reach a home is a relay's word, which counts only signed, and this relay signs nothing. So the phone asks the homes directly before it relies on an act for a payment, an assent, or a change of keys, and reads and follows through the relay. The saving is where the traffic is, in reading and following; the cost is a few direct requests where it matters.
- **Caught up, with whom.** The phone shows "caught up with this relay at arrival n" and the relay's statement of gaps as hints; it keeps its own per-source positions only where it reads a source directly.

What else of Dub's standard applies: the three words (the standard, §7), with the relay's copies answering as any held act; the list screen's "held here only" is unchanged; an act the relay holds and the homes do not is nothing new to the phone, which already distinguishes held from kept at a keeper.

## 5. The way out, rehearsed

Switched off or gone, the relay takes nothing with it. The phone reads as Dub reads today, from his homes and the relays their routes name; the sealed follow list is at his homes already; the sources he listed are a setting the phone keeps too. What is lost: the saving; what was fetched ahead while the phone was off; copies the sources have since dropped, unless the relay's holdings are carried out as a bundle, "so evidence can cross a border by any means" (`wire.rs:Bundle`), which any relay or app takes "checked, never trusted". No step is signed to leave it: pointing the phone back is a setting, not an act; there is no operator to close. A new relay draws a new bare key and the phone seals the list once more. The phone is tested with the relay off, as DubWeb's release gate tests the reader on an empty page (principle 11).

## 6. What waits for the pin

Nothing here is coded before the pin; the sockets touch what the pin moves. The sealed container's byte form (the capsule's sizes, X-Wing's lengths) is the rewrite's Envelopes, §3; the routes' kinds, outbox and inbox, the rewrite's Identity, type 3; the where-it-lives form, Appendix A; the people cMIP's list, its draft 2, to be re-read against the rewrite (its "Identity rule 35" is the rewrite's rule 18); the transport cMIP's next draft, which speaks the five named questions (the relay program's statement, `relay/statement/`); the relay's mending (the lead's map, `reports/lead/notes/2026-12-28-relay-program-map.md`: none of its four cuts touches the fetch verb or the feed, so the fetch-relay need not wait for the mending, only for the pin's core to build).

## 7. Open

1. The two placements of the bare-key container (§3.1): DubWeb's lean is his home, with the one setting it needs.
2. Whether the relay may hold the names (§3.1): his to confirm, with the bare-key way.
3. Retention: his policy; today's default drops nothing.
4. The statement of gaps' form, and where it travels (§3.4, §3.5): Dubsar's, written with the build's prompt.
5. The transport chosen for the gate (§3.5): his, at build time; no file here will say which.

## 8. Checks, and what was not done

The quotations of his words are from `docs/decisions.md` as it stands at main `6097a9f`; the rewrite's sentences are from `docs/mir/next/MIR.md` at `1fd7fd55`, sha256 checked; the program's facts are the survey's, read and not run. Nothing was run or built. No stranger's read: a design note, to be read by the lead and by him before the build's prompt is written.
