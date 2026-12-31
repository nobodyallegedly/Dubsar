Pin: MOR commit dcde58a7, docs/mir/next/MIR.md, sha256 f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d. Date: 2026-12-31 (UTC). Command: `python3 reports/dubweb/standard/check_layers.py /tmp/claude-0/s/146568284546/scratchpad/pin/MIR.md`

# layers.json against the pinned MIR

**Mismatches: 0.** Field names worded differently: 6, listed at the end; a difference of wording is not a fault.

Checked: that each type, field and task of the text has its row in `layers.json`, and each row its place in the text. Not checked: what a row says about its field, including what it lights. The MIR is a draft, not a frozen core. On Agreements, his words: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

## Counts

| part | lines of the MIR | types, pin | rows in `types` | fields, pin | rows in `fields` |
| --- | --- | --- | --- | --- | --- |
| frame | 1 to 316 | 0 | 0 | 18 | 18 |
| Identity | 317 to 703 | 14 | 14 | 36 | 40 |
| Text | 704 to 811 | 1 | 1 | 2 | 2 |
| Envelopes | 812 to 1001 | 3 | 3 | 14 | 14 |
| Money | 1002 to 1261 | 4 | 4 | 19 | 19 |
| Agreements | 1262 to 1695 | 2 | 2 | 24 | 24 |
| Development | 1696 to 1946 | 1 | 1 | 12 | 12 |
| all | 1 to 1946 | 25 | 25 | 125 | 129 |

`fields` has 129 rows (129 expected): 125 with a field number, 4 with none. They are 129 distinct (layer, type, field); no field has more than one row.

No mismatch: `fields` has the rows expected.

## Types

The pin has 25 type headings (25 expected); `types` has 25 rows.

No mismatch: every type heading has its one row, under the same number and name, and every row its heading.

## Payload fields

The pin gives 107 fields; `fields` has 107 numbered rows.

Not counted, since the pin says these numbers are not written, or not given: Identity, type 1: 9 (MIR line 412); Envelopes, type 0: 7, 8 (MIR line 863); Money, type 2: 2, 3 (MIR line 1094); Money, type 2: 5, 6, 7, 8, 9 (MIR line 1096).

No mismatch: every field of the pin has its row, under the same number, and every row is a field of the pin.

## Types with no payload field

4 rows of `fields` have no field number: each says its type has no payload field. The pin says so of 4 types.

- Identity, type 5, Name withdrawal: "The payload is an empty map" (MIR line 451).
- Identity, type 7, Link confirmation: "The payload is an empty map" (MIR line 462).
- Identity, type 8, Link termination: "The payload is an empty map" (MIR line 466).
- Identity, type 10, Cosignature: "The payload is an empty map" (MIR line 487).

No mismatch: the pin gives none of these types a payload field, and gives one to every other type.

## The frame: an act's outside and inside

The pin gives 18 fields; `fields` has 18 numbered rows. The outside: 7 and 7. The inside: 11 and 11.

Not counted, since the pin says these numbers are not written, or not given: Frame, inside: 7 (MIR line 133).

No mismatch: every field of the pin has its row, under the same number, and every row is a field of the pin.

## Tasks

The pin's table gives 16 tasks (16 expected); `tasks` has 16 rows.

Not counted, since the pin says these numbers are not written, or not given: Task: 7, 8, 9, 10 (MIR line 249); Task: 12, 13, 14, 15 (MIR line 251).

No mismatch: every task has its one row, under the same number, layer and name, and every row is a task of the pin.

## Field names worded differently

The pin's name is the field's cell in its table. In Agreements and Development it is the first word of the comment beside the field, even where that word is only "the" or "its"; the comment is then given whole.

- Agreements, type 0, field 20 (MIR line 1373): "the" in the pin, "keepers' socket" in the file. The comment there: "the keepers' socket (task 24), only beside key 8"
- Development, type 0, field 3 (MIR line 1738): "the" in the pin, "types" in the file. The comment there: "the act types it defines, for discovery (below)"
- Development, type 0, field 6 (MIR line 1741): "its" in the pin, "rules" in the file. The comment there: "its verification rules (rule 18)"
- Development, type 0, field 11 (MIR line 1743): "a" in the pin, "rail kind" in the file. The comment there: "a rail Module's kind: 0 a request rail, 1 a push rail (Money, §2)"
- Development, type 0, field 13 (MIR line 1744): "what" in the pin, "binds" in the file. The comment there: "what a rail Module's proof binds: ascending, without repeats, from 0 the payee,"
- Development, type 0, field 15 (MIR line 1748): "the" in the pin, "declaration kinds" in the file. The comment there: "the declaration kinds it defines (Identity, rule 14), for discovery (below)"
