# The relay program and what left the core: a map for the mending

*The Dubsar Suite lead, 28 December 2026; wave 0 of `docs/plan.md`, prepared for wave 1's relay mending, which his personal fetch-relay (item 17) rides on. Read over `relay/` at Dubsar main `dd6cf79` (6,581 lines of Rust in `relay/src`, five test files), against MOR's removal list (`docs/lead/removed-from-the-core.md`, 48 rows) and the MIR at MOR main `c3a90b71`. A reading with line numbers, not a change: nothing in `relay/` moves before the pin. DubWeb's survey of the program for the fetch-relay (`reports/dubweb/prep/`) is the other half; this note is the removal side.*

## 1. In plain words

The relay program is mostly untouched by what left the core. It keeps acts, serves feeds, and as a home checks identity chains: that work is Identity's and Envelopes', and both chapters kept their shape. Four things it does rest on features that are gone, and each is a bounded cut: it accepts a signing key bound by a **grant** (gone with the grant); it holds and receipts the **chain signature**, Identity's type 16 (gone); it knows a **collective's genesis**, a genesis with no signing key (gone with the collective); and it builds acts with two fields the MIR removed, `acks` and a rotation's `successor` (compile fixes at the pin). Nothing the fetch-relay needs, the fetch verb and the feed, stands on any of the four.

## 2. The places, row by row

| Row | What left | Where in `relay/` | At the pin |
|---|---|---|---|
| 4 | The grant | `src/node.rs` 39 (the Agreements specification held "for grants"); 1362–1392 (the binding check's fallback: a binding that names no chain act is tried as a grant); 1420–1442 `grant_binding` (draft 5's second case, F346: the grant must be the signer's, the key the one it bound; "the act is stored as scoped"); `tests/grants.rs`, the whole file (39 mentions) | **cut.** Identity, rule 5: a binding names an act of the signer's identity chain that bound the key, nothing else. `grant_binding` and the scoped storage go; `tests/grants.rs` is retired; the Agreements specification is no longer held by the relay for anything. A mandate is an agreement whose acts the mandatee signs with their own key |
| 13 | The chain signature (type 16) | `src/node.rs` 19 (imports), 962 (a chain-key signature allowed for it), 988–989 and 1096 (dispatch and shape), 1204–1250 `plan_chain_signature` (held and receipted as a rotation is), 1262 (the receipt), 1468 | **cut.** Type 16 is not an Identity type in the MIR (its types: 0 to 10, 12, 13, 14); the program answers "not an Identity act". The rule at 962 becomes: an act signed with a chain key must be a rotation (Identity, rule 7) |
| 1 | The collective | `src/node.rs` 955–961 (a collective's genesis declares no signing key and is signed by its first chain key: `keyless_genesis`), 1382 ("a collective has no signing key"), 1422 and 1439 (a collective's founding grant) | **cut** with rows 4 and 13: a genesis declares a signing key (Identity, §4.1); the keyless branch goes |
| 16 | Succession | `src/node.rs` 829 (`successor: None`, a rotation's field) | the field goes with the pin's core: a compile fix. What stays is Identity's: homeless rotations and the escape (§4.9, §4.10), which `http.rs` 602–672 (probes, forwarding to the old homes) and the operator's endorsements serve |
| 22 | Acknowledgement (`acks`) | `src/node.rs` 842, `src/operator.rs` 200 and 257 (`acks: None` when the home builds its own acts): the same three places as `2026-12-28-the-pin-prepared.md`, §1 | the field goes: a compile fix, done with `for_: None` on the same lines |
| 15 | The witness act (type 15) | none: the program never read it | nothing |
| 6 | Versions, updates, the clone | none: the 28 and 19 counts of the keyword scan were `.cloned()` | nothing |
| 8 | The keeper's ordered record | none: the program has no keeper role | **wave 1 or later, not the mending**: Agreements 5.8 names a keeper as a relay in a role, "the stated where"; whether the suite's first agreements name one decides when the role is written (task 24 is DubLaw's; the role is DubWeb's). The fetch-relay needs none |
| 24 | Whether a reply is delivered to the one replied to | `src/http.rs` 446–510 (`/feed`), 342–361 (sealed containers, addressed) | a line of the program's own specification (Development, kind 9: "where an act that names, in `refs`, an act it holds is delivered"), stated, not a core rule |
| 35 | The first hop; indexers | `src/http.rs` 602–672 and `src/client.rs` (probes and forwarding, reading 11: at most 8 addresses) | stays as the program's own behaviour; the pointer to a home is item 18's cMIP, after the release |
| 37 | Relief for a device with many connections | nothing of its own | the fetch-relay (DubWeb's survey) |
| 38 | The relay program itself | all of `relay/` | here since the move; its specification (kind 9) is written in wave 2 with the apps' |

Rows not in this table touch no line of the relay.

## 3. What the MIR asks of a relay program's text, and where the program already answers it

Development (kind 9) makes the program publish what it does, in the core's names and no other. The program's README and code answer most of it today; the mending renames where the words differ:

| The specification must say | Where the program says it now |
|---|---|
| which of the three verbs it answers: lodge, relay, fetch | `POST /acts`, `/sealed`, `/media` (lodge); `/feed`, `/acts/{id}`, `/acts/get`, `/sealed/{id}`, `/media/{hash}` (fetch); forwarding (`/probe`, the old homes) is its relaying. The README's words are the relay-transport cMIP's (publish, fetch, follow): the text uses the MIR's |
| what it keeps: acts, sealed containers, media; public acts or private too; of which layers (field 16) | `store.rs`: all three, byte for byte, with arrival numbers; public and private; every layer's acts (it reads Identity's and, until the pin, the grant) |
| the roles it can play: relay, home, inbox, keeper | relay and home (`operator.rs`, the home's duties); an inbox by its sealed delivery; no keeper (row 8) |
| where an act that names a held act in `refs` is delivered | the feed; to be stated (row 24) |
| the grounds on which it refuses a lodge on its own account | reading 12, the allowlist policy; the size limits (reading 9); the error codes (reading 8) |
| the limits the program fixes | reading 9's defaults, and what an operator may change at setup |
| nothing of a running relay: address, operator, price, how long, for whom | kept apart already: the operator's acts and the setup; the README's "Running a home" section moves to the relays' document (`2026-12-28-four-documents-outlines.md`, §3.6), the addresses never |

## 4. The twelve confirmed readings, at the pin

The README's readings 1 to 12 were confirmed by him on the drafts of September and October. Nine stand on behaviour the MIR did not move (1, 3, 4, 5, 7, 8, 9, 11, 12). Three cite rule numbers of the old Identity drafts and are re-read against the MIR's Identity, §4.5 to §4.12, at the pin, not rewritten now: reading 2 (an outvoted home, "rule 22", "rule 11"), reading 6 (cosignatures and the audit requirement, "rule 10e"), reading 10 (refusals of a rotation, "rule 9"). Where the MIR's rule says the same thing under another number, the reading keeps his confirmation and the number changes; where it says otherwise, the reading goes to him as a finding, through the MOR lead's gate.

## 5. For wave 1

The mending of `relay/` is one bounded job: the cuts of §2 (rows 4, 13, 1), the two compile fixes (rows 16, 22), the three readings of §4, the renaming of §3, and the tests that follow (`tests/grants.rs` retired; `tests/home.rs` and `tests/relay.rs` re-run, their chain-signature cases removed). The fetch-relay is built on the mended program, or, if he wants it earlier, on the program as it stands: none of the four cuts touches the fetch verb or the feed, so the lead's lean is that the fetch-relay need not wait for the mending, only for the pin's core to build.
