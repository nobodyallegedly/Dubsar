# S-C6. stand-in: the line diff of the Module, one algorithm fixed in its text, nothing of the core's

*Stand-in of "The chapter-forking Module, draft 1" (`../module-chapter-forking-draft-1.md`, M4) and of the cMIP's rule 6 (`../cmip-composition-draft-1.md`), DubWeb, 2 January 2027. Built on the MIR as pinned at MOR main `dcde58a7` (`f2360d96…`), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubWeb's; nothing here is decided.*

**Label:** stand-in: the counting of a fork's difference, the Module's own; the core gives no diff, no count and no word for one, and nothing of the core rests on it (Development, rule 21, last sentences; Text, rule 4).

**What the core fixes (TRACED):** nothing of a difference. A fork under the format is a Text act named by its act id; "The same recipe over any other text yields that text's fingerprint and not this document's: a text presenting another fingerprint is a different protocol" (Development, rule 21); a format's reading "is in the format's own words, kept apart from the core's (the frame, §5): no answer of this part rests on it" (Text, §5).

**What stands in:** one algorithm, written in the Module's M4 and implemented in `check.mjs` (`lineDiff`): a longest common subsequence over canonical lines, each line compared whole; the lines outside it removed or added; in each stretch between two common lines the smaller of the two counts `changed`, the rest `removed` or `added`; the tie among several longest common subsequences broken as M4 says. The count is a reader's help and claims nothing. A Rust Module implementing M4 must count alike on every case (C-b `changed 1`; C-d `added 1` and, one step up, `changed 1`; C-i `changed 2`; C-p `changed 1`), or M4 is to be mended.

**Readings this session sees (INFERRED):** the count as display, not a claim, so that two Modules that count a stretch differently disagree about nothing of the core; the other reading, in the cMIP's part 13, item 11, no count at all and the lines shown side by side, which is a client's choice beside the count and not instead of it.

**Rests on:** Development, rule 21; Text, §5 and rule 4; the Module's M4; the cMIP's rule 6.

**On the swap:** nothing of the core will give a diff. If DubWeb fixes another algorithm, M4 and `lineDiff` change together and the vectors' counts are recomputed and re-read, and this file records it.
