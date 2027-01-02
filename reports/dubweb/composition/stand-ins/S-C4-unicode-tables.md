# S-C4. stand-in: the Unicode tables the checker reads rule 12 by, not the pinned 17.0.0

*Stand-in of "The chapter-forking Module, draft 1" (`../module-chapter-forking-draft-1.md`, M1) and of the checker (`../check.mjs`, `canonicalBreak`), DubWeb, 2 January 2027. Built on the MIR as pinned at MOR main `dcde58a7` (`f2360d96…`), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubWeb's; nothing here is decided.*

**Label:** stand-in: the normalization tables, Node's in place of Unicode 17.0.0's; waits for a Module built in Rust with the pinned tables (Text, rules 12 and 13).

**What the core fixes (TRACED):** "Rule 12. NFC. A verifier MUST refuse a text string that is not in Unicode Normalization Form C under the pinned tables (rule 13)." "Rule 13. Exactly, with the pinned tables. The pinned Unicode version is 17.0.0. A verifier MUST read rule 12 by that version's normalization tables and by no other, whatever its system offers, and MUST read rules 7 to 11 by the code points they list, under no table." Rule 21 asks that the frozen text be canonical and that "a file whose text so read is not canonical text is refused".

**What stands in:** the checker checks the pinned text and each chapter against rules 7 to 11 by the code points they list, under no table, as rule 13 asks; for rule 12 it calls the running program's `normalize('NFC')`, whose tables are the ICU version Node ships (Node v22.24.0 on 2 January 2027), not 17.0.0. The pinned text passes under those tables (COUNTED: the checker refuses nothing of it). A code point assigned in 17.0.0 and not in Node's tables "has no decomposition in those tables and stands as it is" (rule 12) on both sides, so the two readings can differ only over such a code point with a decomposition, which the pinned text has no reason to hold; the checker does not prove that, it states it.

**Readings this session sees (INFERRED):** a Module in Rust under `docs/dubs/common.md` ("Rust for Modules") ships the 17.0.0 tables and drops this stand-in; the checker stays plain Node with no dependency, as the form asks, and keeps this note.

**Rests on:** Text, rules 7 to 13; Development, rule 21; `check.mjs`, `canonicalBreak`.

**On the swap:** the Rust Module's rule 12 check with the pinned tables replaces the call; the checker's output over the pinned text does not change unless a code point of the kind above is in it.
