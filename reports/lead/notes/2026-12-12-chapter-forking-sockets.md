# What a chapter-forking Module needs from the core

*The Dubsar Suite lead's answer to a question of the MOR lead, 12 December 2026. A reading, not a decision of Nobody, allegedly, and no design of the Module: sockets only. Read against the MIR's whole draft at MOR `e1791376` (`docs/mir/MIR.md`: the frame, §2 and §9; Development, §3, rules 17, 18, 26 and 27, §6; the companion, §10.3). Read, not run.*

The question, relayed: what a chapter-forking Module would need from the core to point at one chapter and at a fork of it; whether a name per part, computed over the part's own text by the recipe of the whole document's fingerprint, is enough; and what the core would have to leave room for that it does not today.

## 1. What the Module needs

1. A name for each part that anyone holding only that part's text can recompute.
2. The cut stated to the byte: where a part's text begins and ends, and whether the line break at its end is in or out, so that each cut text is canonical text on its own and two readers derive the same names.
3. A recipe that can be run over any text, so that a fork of a chapter, and a fork of that fork, are named the same way as the chapter.
4. Nothing more. A fork's words are a Text act; "this text forks that part" is an act type of the Module's own cMIP, an xtype (Development, rule 18), carrying the parent's name and the Text act's id; who forked what is discovery, above the core (rule 17). No task and no socket.

## 2. Whether a name per part is enough

Yes, on three conditions.

- **Seven names, not six.** The frame (§1 to §9) is a chapter too. Without a name it cannot be forked alone, and a document recomposed from parts cannot be stated as a list of names.
- **The cut is byte-exact** (1.2 above).
- **Said knowingly:** with the same recipe (kind 4 in the map), a part's name is also the fingerprint of a document whose whole text is that part, so a name alone does not tell a chapter from a document. The Module can carry which it points at, so this blocks nothing. The lean: keep the one recipe, which moves no byte and leaves `SPEC_DRAFT_26` standing; the Module carries the difference.

Finer than a part (a section, a rule), the Module addresses inside the part's frozen text by heading and rule number, and asks nothing of the core.

## 3. Room the core does not leave today

- **Fields 4 and 5 of a specification** name "this document, by its fingerprint". If parts have names, "or a part of it" should stand there too, as the frame's §2 already writes, so that a specification can say which part it rests on. Discovery only.
- **`MOR/spec` "used in the MIR's fingerprint alone"** (Development, §3) should not come to read as forbidding the recipe over another text. Rule 26's last line already says what such a value is: the name of a different protocol. The Module's names for forks are that and nothing else; no act of MOR names one as its `spec`, and a successor that takes a fork names it afresh under its own prefix (rule 27).
- **Composition is the Module's.** The one fingerprint is computed over the whole text, so it cannot be recomputed from the parts' names: a document made of six original parts and one forked part is stated by the Module as a list of names. Nothing is asked here, unless the root is ever wanted as a function of the names, which would move `Spec::mir_file_hash`.
