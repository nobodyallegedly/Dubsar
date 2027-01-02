# S-C2. stand-in: the markers, DubWeb's choice, which the core does not give

*Stand-in of "The composition cMIP, draft 1" (`../cmip-composition-draft-1.md`, rules 2, 3 and 7), DubWeb, 2 January 2027. Built on the MIR as pinned at MOR main `dcde58a7` (`f2360d96…`), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubWeb's; nothing here is decided.*

**Label:** stand-in: the markers of the format, DubWeb's choice; the core gives a format its bound and its floor and no marker (Text, §5, "What a format may hide": "only those its specification declares, in the positions it declares").

**What the core fixes (TRACED):** a format hides "only characters that are its own markup, and only those its specification declares, in the positions it declares; its specification says which of its hidden characters end a block" (Text, §5); the floor lists what is never hidden, "a letter, a digit or a combining mark, the general categories L, N and M" and the rest (Text, §5, "The floor"); "Where the floor forbids hiding a character the format declared as markup, the format displays it as text; it does not refuse the text" (Text, §5). A client lacking the format displays the text as plain text (Text, rule 4), so the markers are read as characters by whoever lacks the format.

**What is chosen here, and why (DubWeb's, to check):**

| marker | code point | category | where | hidden under the format |
| --- | --- | --- | --- | --- |
| the pilcrow `¶` | U+00B6 | Po | the first character of a parent line, followed by one space | yes, with its space |
| the section sign `§` | U+00A7 | Po | the first character of a section line, followed by one space | yes, with its space |
| the word `forks` | U+0066 U+006F U+0072 U+006B U+0073 | L | after the pilcrow's space | no: letters, the floor |
| the cut's brackets `[` `]` and dots `..` | U+005B, U+005D, U+002E U+002E | Ps, Pe, Po | after the name's space | no: the floor's "any run of markup between two digits" and "a bracket directly around an amount" (the cMIP, part 13, item 2) |
| the cut's digits | U+0030 to U+0039 | Nd | inside the brackets | no: digits, the floor |
| the title's ` : ` | U+0020 U+003A U+0020 | Po between spaces | after the name or the cut | no: DubWeb's choice, so that the title is displayed as written |

Both markers are read by a person who lacks the format: a pilcrow before "forks <name>" and a section sign before a name read as what they are. Neither is a letter, a digit, a mark, a currency or mathematical sign, a question or exclamation mark; each stands at a line's start, so it is never between two digits, never beside a digit, never between two letters. The floor forbids nothing of them, so no other marker had to be chosen, and nothing here is marked INFERRED for that reason; the checker's floor test (C-l) is the count.

**Readings this session sees (INFERRED):** a marker followed by anything but one space, or standing anywhere but at a line's start, is a character like any other, so that a text may speak of "§ 5" or of a pilcrow without being read under the grammar; a line that opens with a marker and one space and does not parse is ill-formed, and the whole text displays as plain text (the cMIP, rule 3), the safe side, since nothing is then hidden. The other reading: such a line is words and the rest of the text is read under the format; against it, a reader would then see a half-hidden text.

**Rests on:** Text, §2, §5 and rules 3, 4 and 6; the cMIP's rules 2, 3 and 7; the checker's `display` and `floorTest`.

**On the swap:** there is nothing to swap for: the core will not name a marker. If DubWeb or the leads choose other markers, rules 2 and 7 of the cMIP and the checker's two constants change, and this file records the change.
