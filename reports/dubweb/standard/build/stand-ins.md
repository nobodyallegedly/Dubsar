# The build's stand-ins

*DubWeb's build session, 2 December 2026. Author: Nobody, allegedly. The three things the spec (`reports/dubweb/standard/layers-and-items.md`, draft 3, read at Dubsar main `5deb41c`) leaves to the build prompt, each a stand-in, kept here and nowhere in the code's names. Built on drafts, not a frozen core: Agreements draft 26 (`bbcdb0a0`), Money draft 15's third pass (`31cdcbf0`), the header draft 2 (`833b5755`, the commit `PINS.md` names at `5deb41c`; the prompt named `54e5566a`, which `PINS.md` has since replaced).*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

Each stand-in goes when what it stands for is pinned. Until then, nothing the library prints is checked against real acts: it is checked only against these shapes.

## 1. Acts come in decoded, not as bytes

The prompt's words: "Acts come in decoded, not as bytes: the encoding's bytes are not pinned. An act is a JSON object: its act id, its signer, `spec`, `type`, and its fields by the names the drafts' tables give them. Decoding bytes is added when the encoding is pinned."

The shapes this build reads, where the drafts give a field's meaning but not its form:

| What | Decoded as |
|---|---|
| an act id, a fingerprint, an identity | 64 lowercase hexadecimal characters (`id`, `signer`, and every field that names an act, a specification or an identity) |
| `spec` naming a MIR | the MIR's name: `Identity`, `Text`, `Envelopes`, `Money`, `Agreements`, `Development` (its spec hash is not pinned) |
| `spec` naming a cMIP's act type | the cMIP's fingerprint; `type` its number |
| `type` | the name the MIR's table heading gives it: `Terms`, `Statement`; `Payee pointer`, `Invoice`, `Receipt`, `Invoice end`; `Bake`, `Key delivery`, `Encryption key`, `Vow`; for the declarations Money draft 15 puts in Identity's slot (`spec` `Identity`): `Vault`, `Routing declaration`, `Custody declaration` |
| Development's media spec, in a bake's field 0 | the words `Development media spec` (its fingerprint is not pinned); a bake carrying them is a specification |
| a numbered field (a bake's, a key delivery's, a specification's) | its number as the field's name: `"0"`, `"1"`, `"3"`, `"5"`, `"8"`, `"2"` |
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

## 2. The library verifies nothing

The prompt's words: "The library verifies nothing. The verifier's answers come in beside the acts: per act, an answer in the MIR's words with its qualifier and what it rests on; per agreement, the completion and ending answers; per invoice, settled or not settled. The library maps them by §7's table and prints them; an answer the table does not hold throws."

The shape:

```
{
  "acts": { "<act id>": { "signer": "checked" | {"unchecked": "<why>"},
                          "answers": [ { "layer"?: "Money" | "Agreements", "answer": "<the MIR's words>",
                                         "qualifier"?: "…", "under"?: "<cMIP fingerprint>", "byDefault"?: true,
                                         "reason"?: "…" } ] } },
  "agreements": { "<root>": { "completion": { "answer": …, "under" | "byDefault", "reason"? },
                              "ending": { "answer": …, "reason"? } } },
  "invoices": { "<invoice id>": "settled" | "not settled" }
}
```

- `signer`: whether the signer was checked against the identity's record (§4.2's `<checked | unchecked: why>`, principle 5). It is the verifier's answer about the act, so it comes in here; the library checks no signature.
- `answers`: one answer, or two where an act has two (§7, as amended at `5deb41c`: "an act made for an agreement: Money's, and Agreements'"), each with its layer.
- `under` or `byDefault`: what the answer rests on (§7: "under <mspec>", or "by default").

## 3. Keepers read, anchorings, a keeper's records

The prompt's words: "Keepers read, anchorings and a keeper's records come in as §3.5 says, each with its source's name, the Terms' clock marked as such."

- `keepersRead`: `[{"name": "<as the app names the keeper>", "position"?: "<as its service gives one>"}]`.
- `evidence`: `[{"source": "<its source's name>", "termsClock": true | false, "kind": "anchoring" | "record", "act": "<act id>", "time"?: …, "position"?: …}]`; `termsClock: true` marks the clock the Terms name.

The library reads no keeper and no clock itself (§3.5). Where evidence names an act on the list, the list stops on a gap (`gaps.md`, 11 and 12): the spec gives no place on the row for it.

## In the tests only

The test files write an act id or identity as two hexadecimal characters; the test runner reads `xx` as that byte and 31 zero bytes. A shorthand of the tests, never of the library.
