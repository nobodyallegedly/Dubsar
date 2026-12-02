# The build's stand-ins

*DubWeb's build session, 2 December 2026. Author: Nobody, allegedly. What the spec (`reports/dubweb/standard/layers-and-items.md`, draft 4, read at commit `2c55288` on branch `claude/dubweb-standard-after-build`; first built to draft 3 at Dubsar main `5deb41c`) leaves to the build, each a stand-in, kept here and nowhere in the code's names. Built on drafts, not a frozen core: Agreements draft 26 (`bbcdb0a0`), Money draft 15's third pass (`31cdcbf0`), the header draft 2 (`833b5755`), each file's SHA-256 checked against `PINS.md`.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

Each stand-in goes when what it stands for is pinned. Until then, nothing the library prints is checked against real acts: it is checked only against these shapes. Changed since `4408f30`: stand-ins 2 and 3 take §8.1's new inputs; 4 and 5 are new.

## 1. Acts come in decoded, not as bytes

The build prompt's words (draft 3): "Acts come in decoded, not as bytes: the encoding's bytes are not pinned. An act is a JSON object: its act id, its signer, `spec`, `type`, and its fields by the names the drafts' tables give them. Decoding bytes is added when the encoding is pinned."

The shapes this build reads, where the drafts give a field's meaning but not its form:

| What | Decoded as |
|---|---|
| an act id, a fingerprint, an identity | 64 lowercase hexadecimal characters (`id`, `signer`, and every field that names an act, a specification or an identity) |
| `spec` naming a MIR | the MIR's name: `Identity`, `Text`, `Envelopes`, `Money`, `Agreements`, `Development` (its spec hash is not pinned) |
| `spec` naming a cMIP's act type | the cMIP's fingerprint; `type` its number |
| `type` | the name the MIR's table heading gives it: `Terms`, `Statement`; `Payee pointer`, `Invoice`, `Receipt`, `Invoice end`; `Bake`, `Key delivery`, `Encryption key`, `Vow`; for the declarations Money draft 15 puts in Identity's slot (`spec` `Identity`): `Vault`, `Routing declaration`, `Custody declaration`. No type of Text's or of Identity's own is given: no pinned draft names one (`gaps.md`, 30) |
| Development's media spec, in a bake's field 0 | the words `Development media spec` (its fingerprint is not pinned); a bake carrying them is a specification |
| a numbered field (a bake's, a key delivery's, a specification's) | its number as the field's name: `"0"`, `"1"`, `"2"`, `"3"`, `"5"`, `"7"`, `"8"`, `"9"` |
| a socket | `{"cmip": <fingerprint>, "parameters": <anything>}`; an empty socket: `null`, or the field absent |
| an entry of `parties` | `{"signer": <identity>}`, `{"role": <socket>}` or `{"agreement": <root>}` |
| `body` | `{"text": <Text act id>, "socket": <socket or null>}` |
| an entry of `powers` | `{"sort": …, "socket": <socket>}`; the sort a word, `{"kind": <K7 fingerprint>}`, or `{"specification": <Text act id>, "type": <act type>}` |
| `keeper` | `{"keepers": [<identifier>, …], "socket": <socket or null>}` |
| a Statement's `kind` | one of the four words, or a socket |
| `content` | `{"inline": …}` or `{"fingerprint": <fingerprint>}` |
| an `amount` | `{"unit": <Text act id>, "value": <number>}` (Money's cddl: `[ unit, value ]`) |
| a `rail` in `rails` or `refund route` | `{"module": <fingerprint>, "address": …}` (Money's cddl: `[ module, address ]`); a receipt's `rail`: the rail Module's fingerprint |
| `paid` | `{"act": <fingerprint>, "rail": <position>}` or `{"act": <fingerprint>, "entry": <position>}` |
| a vault's `entries` | `[{"unit": …, "module": …, "source": …}, …]` |

The order of an act's fields is kept as decoded: the list screen's "named by row <m>, in <field>" names the first field, in that order, that names the act.

## 2. The library verifies nothing: the verifier's answers

The build prompt's words (draft 3): "The library verifies nothing. The verifier's answers come in beside the acts: per act, an answer in the MIR's words with its qualifier and what it rests on; per agreement, the completion and ending answers; per invoice, settled or not settled." §8.1 adds: "`answers` also carries, for the Terms act R, one answer per socket, as the warning's entry lists them."

The shape:

```
{
  "acts": { "<act id>": { "signer": "checked" | {"unchecked": "<why>"},
                          "answers": [ { "layer"?: "Money" | "Agreements", "answer": "<the MIR's words>",
                                         "qualifier"?: "…", "under"?: "<cMIP fingerprint>", "byDefault"?: true,
                                         "reason"?: "…" } ] } },
  "agreements": { "<root>": { "completion": { "answer": …, "under" | "byDefault", "reason"? },
                              "ending": { "answer": …, "reason"? },
                              "sockets"?: [ { "socket": "body" | "completion" | "powers" | "condition" | "role" | "keeper",
                                              "cmip"?: "<the cMIP the socket names; absent for an empty socket>",
                                              "answer": "<the MIR's words>", "under"? | "byDefault"?, "reason"? } ] } },
  "invoices": { "<invoice id>": "settled" | "not settled" }
}
```

- `signer`: whether the signer was checked against the identity's record (§8.2's `<checked | unchecked: why>`, principle 5). It is the verifier's answer about the act, so it comes in here; the library checks no signature.
- `answers`: one answer, or two where an act has two (§7: Money's and Agreements'), each with its layer.
- `under` or `byDefault`: what the answer rests on (§7: "under <mspec>", or "by default").
- `sockets` (new, §8.1): one entry per socket the Terms use, in the entry's order (`body` K1, `completion` K2, each entry of `powers` K3, `condition` K4, each role's spot K5, the keepers' socket K9). The short form counts from it (§8.4): rule books named, the entries with `cmip`, by their word; sockets empty, by default, the entries with no `cmip` and `byDefault`; lines not matching, the entries whose answer is "a header line not matching" (`gaps.md`, this pass's reading 3). Required only where the short form is shown.

## 3. Keepers read, anchorings, a keeper's records

The build prompt's words (draft 3): "Keepers read, anchorings and a keeper's records come in as §3.5 says, each with its source's name, the Terms' clock marked as such." §8.1 adds: "Each keeper in `keepersRead` comes with the ids of the acts it holds." §8.2: "`<time>` and an evidence label's two parts are strings the app passes in; the library prints them and reads nothing into them."

- `keepersRead`: `[{"name": "<as the app names the keeper>", "position"?: "<as its service gives one>", "holds": ["<act id>", …]}]`. `holds` (new) gives `held here only` (§8.2): a row whose act no keeper read holds.
- `evidence`: `[{"source": "<its source's name>", "termsClock": true | false, "kind"?: "anchoring" | "record", "act": "<act id>", "time"?: "<string>", "clockOrder"?: "first" | "second", "says"?: "<string>"}]`.
  - `termsClock: true` marks the clock the Terms name; `time` is printed as `<time>, per clock`.
  - `clockOrder` (new): the clock's order of two attempts to dissolve (§3.5, §8.2: "Two attempts to dissolve that the Terms' clock orders stand in that order"). Since the library reads nothing into `time`, the order comes in beside it, on the two anchorings only; the clock is "the verifier's" (§3.5).
  - `says` (new): what a piece of this reader's evidence says, printed as `this reader's evidence, <source>: <says>`.

The library reads no keeper and no clock itself (§3.5).

## 4. The app, and the reader (new, §8.1)

§8.1: "`app` is the app's name and version. `reader` says whether this reader has pressed "I have read this"."

- `app`: `{"name": "<the app's name>", "version": "<its version>"}`, printed `<name> <version>` (§3.3, `assembled by <app> <version>`; §8.6, `summed by <app> <version>`).
- `reader`: `{"hasRead": true | false}`. Kept by the app on the reader's device, per app (the warning's entry, §3: "nothing written on MOR"). The full form stays on bare Terms whatever it says (the entry: "every time on bare Terms").

## 5. A cMIP's act type on the list (new, §8.2's own)

§8.2: "For an act whose `spec` names a cMIP's act type, the cMIP's `mspec`, `, type ` and the number: **a stand-in**, DubWeb's, until the header gives C3's form there (sent to the MOR lead)."

The library writes `<mspec>, type <n>` (`kindText` in `src/standard.ts`; case 31). It goes when the header gives C3's form for a cMIP's act type.

## In the tests only

The test files write an act id or identity as two hexadecimal characters; the test runner reads `xx` as that byte and 31 zero bytes. The tests' app is `test-app 0.0.0`, a name of the tests, not of any Dubsar app. Shorthands of the test files, never of the library.
