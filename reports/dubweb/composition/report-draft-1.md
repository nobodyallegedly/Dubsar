# The composition cMIP and the chapter-forking Module, draft 1: the session's report

*DubWeb, a session, 2 January 2027, from the Dubsar Suite lead's prompt of that day. Built on the MIR as pinned at MOR main `dcde58a7` (whole `dcde58a7150de1757c5a1a4db41133a91279ad3e`), `docs/mir/next/MIR.md`, sha256 `f2360d96…` (whole `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`), 1,946 lines, 357,411 bytes in the file: a draft, not a frozen core. Fetched by the full commit id into a folder outside the repository's tracked files, as `reports/dubweb/standard/check_layers.py`'s docstring has it; the sha256 COUNTED by `sha256sum` and by the checker, the line count by `wc -l` and by the checker. Licence: CC BY 4.0 (`LICENSE-DOCS`) for the texts, MIT or Apache 2.0 for the checker. Marks: TRACED, COUNTED, INFERRED. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And, on this design (30 December 2026, 11:41): "Credit by signature alone. The core takes nothing". Nothing here is decided. Author: Nobody, allegedly.*

## 1. What was built

All under `reports/dubweb/composition/`, on the branch `claude/tender-cerf-1c585i`, a draft pull request, not merged by this session:

| file | what it is |
| --- | --- |
| `cmip-composition-draft-1.md` | the composition cMIP, draft 1: the thirteen parts of `docs/dubs/cmip-form.md` adapted to a Text cMIP (its sources Text's §5, §7, §8 and the frame's Appendices A and B, said under Sources), opening with the warning box, then the task (4, field 1 of a Text act's payload, "how is this text displayed to a person?"), parameters (none), accepts and produces as the row has them, nine rules, what it never does under his word, the header lines (none of a Text act's), the six stand-ins by name, the vectors, the suite steps (none name a Text format), and twelve items of friction with the other reading and a lean marked INFERRED |
| `module-chapter-forking-draft-1.md` | the Module's text, reached through the cMIP (Development, rule 9): what it computes (M1 the root and the seven names; M2 the byte-exact cut and the reverse; M3 the credit table; M4 the difference; M5 the errors), what it is handed and by whom, what it never does, and the checker as its reference |
| `vectors.json` | sixteen cases with eight made-up identities and twenty acts, the rules each case tests, and the root and the seven names of the pinned text stored as COUNTED values; the pinned text itself never in the file |
| `check.mjs` | the checker, plain Node, no dependency; its first lines say it checks that the texts and their vectors agree and is not a verifier of the core; the pinned text reaches it only by a path on its command line |
| `stand-ins/S-C1-act-ids.md` to `S-C6-line-diff.md` | six stand-ins, one file each, labelled with what each waits for |
| `report-draft-1.md` | this report |

## 2. The checker's output, COUNTED

Run from the repository's root as `node reports/dubweb/composition/check.mjs <path to MIR.md>` with the pinned text fetched outside the repository, twice, on 2 January 2027 with Node v22.24.0; the two outputs are byte-identical (`cmp`). Exit code 0. The output of the first run, whole, the path replaced by a placeholder:

```
The composition cMIP, draft 1, and the chapter-forking Module, draft 1: the checker. Not a verifier of the core.
pinned text: <path to MIR.md, outside the repository>, sha256 f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d, 357411 bytes in the file
  the text: 357410 bytes, 1946 lines; seven chapters cut, round trip equal
28 test identities and acts, each derived from its label as the vectors state
C-a match: the root and the seven names of the pinned text, by rule 21’s recipe and byte-exact cut, and the round trip: the seven cuts rejoined with two line breaks equal the document’s text
    root mspec1pfk6gwd6...; the frame mspec1dyrdr8r8... (bytes 0..55322, 315 lines); Identity mspec1qsx0arac... (bytes 55324..118930, 386 lines); Text mspec1kccls6pu... (bytes 118932..133754, 107 lines); Envelopes mspec19nrzsx2w... (bytes 133756..166645, 189 lines); Money mspec185y66uxh... (bytes 166647..213485, 259 lines); Agreements mspec13k7h0lz6... (bytes 213487..308443, 433 lines); Development mspec1fzc9z3gv... (bytes 308445..357410, 251 lines); round trip equal
C-b match: a fork of Identity’s chapter with one rule’s line changed: parent IDENTITY’s name, the MIR no creator, a difference of one line changed, the words credited to the forker
    displayed under the format; forks mspec1qsx0ar... (a chapter; +0 -0 ~1)
    line 2: own words, mid1djd9glv9..., 386 lines
C-c match: a composition of three sections by three made-up signers: the credit table names the three in order, the composer’s own words between and after credited to the composer; the third section cut to its heading, 14 characters
    displayed under the format
    line 1: a section, mid1ljfmk4sq...
    line 2: own words, mid1z67phs9c..., 1 lines
    line 3: a section, mid19pgmdyrd...
    line 4: a section, mid1za9fe5ey..., cut 0..14
    line 5: own words, mid1z67phs9c..., 1 lines
C-d match: a fork of a fork: the parent chain two deep, each step with its signer and its difference
    displayed under the format; forks mact18hhknet... (a fork; +1 -0 ~0)
    line 2: own words, mid1y08ymtau..., 4 lines
C-e match: a composition naming a section the app does not hold: a gap, "not held", and the rest checked; no error
    displayed under the format
    line 1: a section, mid1ljfmk4sq...
    line 2: not held
    line 3: a section, mid1za9fe5ey...
    line 4: own words, mid1z67phs9c..., 1 lines
C-f match: a cut past the end: an error on that section, the other section checked
    displayed under the format; errors: line 1: a cut past the end: end 9999, the text has 145 characters
    line 1: an error, mid1ljfmk4sq...: a cut past the end: end 9999, the text has 145 characters
    line 2: a section, mid19pgmdyrd...
C-g match: a cut by character count on a text holding two-byte characters: code points, not bytes; the same numbers read as bytes give another text, and a byte cut inside a character is not at a character boundary
    27 characters, 29 bytes; by code points: "Über"; the same numbers as bytes: "Übe"
C-h1 match: a cycle: comp-a names comp-b, which names comp-a; the second naming is refused, the rest checked, nothing displayed as endless
    displayed under the format; errors: in mact1ly9nm9xj57g6t674yc3ekmlg0wh3xpwhcghvcwsp33wrj0nwnceshh6ewq, line 1: a cycle: mact156w27mmt9yqeelrddgl3685tlnahd9azaztyn46n793q0cw74rlsmvgwvs is already being followed
    line 1: a composition followed, mid19pgmdyrd...
  line 1: an error: a cycle: mact156w27mmt9yqeelrddgl3685tlnahd9azaztyn46n793q0cw74rlsmvgwvs is already being followed
      line 2: own words, mid19pgmdyrd..., 1 lines
    line 2: own words, mid1ljfmk4sq..., 1 lines
C-h2 match: a composition naming itself: refused on that line
    displayed under the format; errors: line 1: a composition naming itself
    line 1: an error: a composition naming itself
    line 2: own words, mid1za9fe5ey..., 1 lines
C-i match: the shape of a MIP for MOR 2: a composition naming the chapter Money by its name and a fork of it with two lines changed; the difference shown, nothing else claimed
    displayed under the format
    line 1: own words, mid16cfvq949..., 1 lines
    line 2: a chapter, the MIR: no creator
    line 3: a fork, mid1saauwja5..., forks mspec185y66u... (a chapter; +0 -0 ~2)
    line 4: own words, mid16cfvq949..., 1 lines
C-j match: a Text act with neither a parent line nor a section line: the signer’s own words, nothing else
    displayed under the format
    line 1: own words, mid1ljfmk4sq..., 3 lines
C-k match: a parent line not first: an error; the text is displayed as plain text; no table
    displayed as plain text; errors: line 2: a parent line not first
C-l match: the floor: over the grammar, the characters the format hides are only the two markers and the space after each, never a letter, a digit, a name, a title or a cut; a line that opens with a marker and is not well formed hides nothing
    16 texts, 47 lines, 18 marker lines; hidden: U+0020 U+00A7 U+00B6; faults: none
C-m match: names that are neither a chapter’s nor a Text act’s (an identity’s mid; a held act of Money), each an error; and a cut on a composition, which shows characters and follows nothing
    displayed under the format; errors: line 1: a name that is neither a chapter's nor a Text act's: the label mid | line 2: a name that is neither a chapter's nor a Text act's: the act held is of Money
    line 1: an error: a name that is neither a chapter's nor a Text act's: the label mid
    line 2: an error: a name that is neither a chapter's nor a Text act's: the act held is of Money
    line 3: a composition, cut, mid1z67phs9c..., cut 0..5
C-o match: a section naming the document’s root: an mspec that is none of the seven chapter names, an error
    displayed under the format; errors: line 1: a name that is neither a chapter's nor a Text act's: an mspec that is none of the seven
    line 1: an error: a name that is neither a chapter's nor a Text act's: an mspec that is none of the seven
    line 2: own words, mid1z67phs9c..., 1 lines
C-p match: a fork of a cut of Text’s chapter, its heading line of six characters: the cut applied to the parent, the difference one line changed
    displayed under the format; forks mspec1kccls6... (a chapter; +0 -0 ~1)
    line 2: own words, mid1djd9glv9..., 1 lines

cases per rule: R2 5, R3 1, R4 4, R5 7, R6 4, R7 1, M1 1, M2 4, M3 5, M4 4, M5 6
rules with no case: R1 (none: the checker models no act’s bytes and no socket; the socket’s shape is Text’s (section 3, type 0) and no verifier checks what a format reads); R8 (none: client conformance; no verifier and no checker can check what a client displays); R9 (every credit case runs the Module’s table, which is the checker’s); M6 (none: a negative; the checker displays, fetches and ranks nothing, and no case asks it to)

16 cases: 16 match, 0 mismatch, 0 skipped
```

Run without the path, twice, byte-identical, exit code 0; the five cases that need the pinned text skip and say so:

```
The composition cMIP, draft 1, and the chapter-forking Module, draft 1: the checker. Not a verifier of the core.
no path to the pinned text given: the cases that need it are skipped
28 test identities and acts, each derived from its label as the vectors state
C-a skipped: the root and the seven names of the pinned text, by rule 21’s recipe and byte-exact cut, and the round trip: the seven cuts rejoined with two line breaks equal the document’s text
    needs the pinned text, no path given (or the file refused)
C-b skipped: a fork of Identity’s chapter with one rule’s line changed: parent IDENTITY’s name, the MIR no creator, a difference of one line changed, the words credited to the forker
    needs the pinned text, no path given (or the file refused)
C-c match: a composition of three sections by three made-up signers: the credit table names the three in order, the composer’s own words between and after credited to the composer; the third section cut to its heading, 14 characters
    displayed under the format
    line 1: a section, mid1ljfmk4sq...
    line 2: own words, mid1z67phs9c..., 1 lines
    line 3: a section, mid19pgmdyrd...
    line 4: a section, mid1za9fe5ey..., cut 0..14
    line 5: own words, mid1z67phs9c..., 1 lines
C-d match: a fork of a fork: the parent chain two deep, each step with its signer and its difference
    displayed under the format; forks mact18hhknet... (a fork; +1 -0 ~0)
    line 2: own words, mid1y08ymtau..., 4 lines
C-e match: a composition naming a section the app does not hold: a gap, "not held", and the rest checked; no error
    displayed under the format
    line 1: a section, mid1ljfmk4sq...
    line 2: not held
    line 3: a section, mid1za9fe5ey...
    line 4: own words, mid1z67phs9c..., 1 lines
C-f match: a cut past the end: an error on that section, the other section checked
    displayed under the format; errors: line 1: a cut past the end: end 9999, the text has 145 characters
    line 1: an error, mid1ljfmk4sq...: a cut past the end: end 9999, the text has 145 characters
    line 2: a section, mid19pgmdyrd...
C-g match: a cut by character count on a text holding two-byte characters: code points, not bytes; the same numbers read as bytes give another text, and a byte cut inside a character is not at a character boundary
    27 characters, 29 bytes; by code points: "Über"; the same numbers as bytes: "Übe"
C-h1 match: a cycle: comp-a names comp-b, which names comp-a; the second naming is refused, the rest checked, nothing displayed as endless
    displayed under the format; errors: in mact1ly9nm9xj57g6t674yc3ekmlg0wh3xpwhcghvcwsp33wrj0nwnceshh6ewq, line 1: a cycle: mact156w27mmt9yqeelrddgl3685tlnahd9azaztyn46n793q0cw74rlsmvgwvs is already being followed
    line 1: a composition followed, mid19pgmdyrd...
  line 1: an error: a cycle: mact156w27mmt9yqeelrddgl3685tlnahd9azaztyn46n793q0cw74rlsmvgwvs is already being followed
      line 2: own words, mid19pgmdyrd..., 1 lines
    line 2: own words, mid1ljfmk4sq..., 1 lines
C-h2 match: a composition naming itself: refused on that line
    displayed under the format; errors: line 1: a composition naming itself
    line 1: an error: a composition naming itself
    line 2: own words, mid1za9fe5ey..., 1 lines
C-i skipped: the shape of a MIP for MOR 2: a composition naming the chapter Money by its name and a fork of it with two lines changed; the difference shown, nothing else claimed
    needs the pinned text, no path given (or the file refused)
C-j match: a Text act with neither a parent line nor a section line: the signer’s own words, nothing else
    displayed under the format
    line 1: own words, mid1ljfmk4sq..., 3 lines
C-k match: a parent line not first: an error; the text is displayed as plain text; no table
    displayed as plain text; errors: line 2: a parent line not first
C-l match: the floor: over the grammar, the characters the format hides are only the two markers and the space after each, never a letter, a digit, a name, a title or a cut; a line that opens with a marker and is not well formed hides nothing
    16 texts, 47 lines, 18 marker lines; hidden: U+0020 U+00A7 U+00B6; faults: none
C-m match: names that are neither a chapter’s nor a Text act’s (an identity’s mid; a held act of Money), each an error; and a cut on a composition, which shows characters and follows nothing
    displayed under the format; errors: line 1: a name that is neither a chapter's nor a Text act's: the label mid | line 2: a name that is neither a chapter's nor a Text act's: the act held is of Money
    line 1: an error: a name that is neither a chapter's nor a Text act's: the label mid
    line 2: an error: a name that is neither a chapter's nor a Text act's: the act held is of Money
    line 3: a composition, cut, mid1z67phs9c..., cut 0..5
C-o skipped: a section naming the document’s root: an mspec that is none of the seven chapter names, an error
    needs the pinned text, no path given (or the file refused)
C-p skipped: a fork of a cut of Text’s chapter, its heading line of six characters: the cut applied to the parent, the difference one line changed
    needs the pinned text, no path given (or the file refused)

cases per rule: R2 5, R3 1, R4 4, R5 7, R6 4, R7 1, M1 1, M2 4, M3 5, M4 4, M5 6
rules with no case: R1 (none: the checker models no act’s bytes and no socket; the socket’s shape is Text’s (section 3, type 0) and no verifier checks what a format reads); R8 (none: client conformance; no verifier and no checker can check what a client displays); R9 (every credit case runs the Module’s table, which is the checker’s); M6 (none: a negative; the checker displays, fetches and ranks nothing, and no case asks it to)

16 cases: 11 match, 0 mismatch, 5 skipped (the pinned text was not given)
```

The root and the seven names were recomputed by an independent Python run of rule 21's recipe (hashlib, the CBOR head written by hand) over the same file before they were written into the vectors: the eight values and the seven byte ranges agree with the checker's to the last digit.

**Coverage, from the checker's own lines:** sixteen cases; every rule of the cMIP from 2 to 7 and every part of the Module from M1 to M5 has at least one case (R2 5, R3 1, R4 4, R5 7, R6 4, R7 1, M1 1, M2 4, M3 5, M4 4, M5 6). Three rules and one part have none, each with its reason printed: R1 (the socket's shape; the checker models no act's bytes), R8 (client conformance), R9 (run by every credit case), M6 (a negative). The cases the prompt asked for are all in: (a) C-a, (b) C-b, (c) C-c, (d) C-d, (e) C-e, (f) C-f, (g) C-g, (h) C-h1 and C-h2, (i) C-i, (j) C-j, (k) C-k, (l) C-l; three more were added: C-m (names that are neither a chapter's nor a Text act's; a cut on a composition), C-o (the root named as a section) and C-p (a fork of a cut of a chapter). Used is not checked: the counts say the cases were run and matched what this session wrote as expected; the expected values were written from the design before the run, and the three that did not match at first are corrected in the vectors, not read around: two curly apostrophes in expected error strings where the checker writes straight ones; and the floor case, where the hand count of lines was wrong and the checker's right, and where one extra text had a pilcrow at a line's start, which made it ill-formed and so tested nothing, and was reworded.

## 3. Where this text departs from DubWeb's shape, and why

The prompt gave the format's shape; this session followed it unless the pinned text forbade a piece, and says here where it did otherwise. Each INFERRED.

1. **The brackets and the two dots of a cut are displayed, not hidden** (the cMIP, rule 7; part 13, item 2). The shape had the format hide "the brackets and the two dots of a cut". Text's floor never hides "any run of markup between two digits" and "a bracket directly around an amount" (Text, §5); the dots of `[12..345]` are a run between two digits, and a client cannot tell a count from an amount. So the format hides exactly the marker and the one space after it, and the checker's floor test shows the hidden set is U+00B6, U+00A7 and U+0020 and nothing else. The pilcrow and the section sign themselves are not forbidden by the floor (both Po, at a line's start), so no other marker had to be chosen (S-C2).
2. **The default of the difference is the parent's words, not its whole text** (the cMIP, rule 6; the Module, M4; part 13, item 4). The shape: "without it, the whole parent". Where the parent is itself a fork, its whole text holds its own parent line, which every fork of a fork would then count as a line removed. Both sides of the diff are words, the parent line left out; a cut, where given, is over the parent's canonical text whole, as the shape says, so that a position is a position in the bytes anyone holds.
3. **A cut on a composition shows characters and follows nothing** (the cMIP, rule 5; part 13, item 9). Not in the shape. A composition is followed where named whole; a cut of one is characters credited to its composer, with the note. The other reading would need a rule for section lines cut in half.
4. **An ill-formed marker line makes the whole text display as plain text** (the cMIP, rule 3). The shape said it of a parent line not first; this text says it of every line that opens with a marker and a space and does not parse, of a name Appendix A refuses, and of a cut whose start is after its end: the safe side, since nothing is then hidden. A marker anywhere else, or followed by anything but one space, is a character like any other.
5. **The parent chain is reported whole** (the Module, M3; C-d). The shape asked for "the parent chain two deep" in a case; the Module reports every step, each with its signer and its difference, and refuses a cycle among parents as among compositions.
6. **A held act that is no Text act is an error, on the app's word** (the cMIP, rule 2; the Module, M3; part 13, item 10). Not in the shape; the error "a name that is neither a chapter's nor a Text act's" needed it.
7. **The root is not a name** (the cMIP, rule 2; part 13, item 5). As the shape had it (chapters and Text acts only), kept, and made a case (C-o) and a question for the leads, since the root is an `mspec` like the seven.
8. **What a client displays at a section line is a rule of its own** (the cMIP, rule 8). The shape described the display in passing; this text makes it a client-conformance rule and names the one reading of task 4's bound it rests on (friction 1, below), since the whole design stands or falls with it.

## 4. Friction, each with the rule's number and a lean marked INFERRED

The cMIP's part 13 has the twelve items in full with the other reading of each; here the list, the rule, and the lean. Three are findings for the MOR lead, through the leads' batch (items 1, 5 and 6); the rest are DubWeb's to settle or the leads'.

1. **Task 4's "MUST NOT add a character, a word or a line"** against displaying a named text at a section line (the cMIP, rule 8; Text, §5). Lean: the bound is over this text's own display; the named texts are other acts, displayed as such and credited to their signers, beside it. One line in task 4 would settle it. For the MOR lead.
2. **The floor on the cut's brackets and dots** (rule 7; Text, §5). Lean: display them (§3, item 1).
3. **Counted from 0 against the frame's "Counted from 1"** (rule 4; the frame's conventions; Appendix B). Lean: from 0, half-open, since a cut is a number a person writes in the text, not a client's display of a byte position.
4. **The parent's words as the default of the difference** (rule 6; M4). Lean: words (§3, item 2).
5. **The root as a name** (rule 2; Development, rule 21). Lean: seven names in draft 1, the root a question: an `mspec` alone does not tell a chapter from a document whose text is that chapter (the lead's note of 12 December). For the leads, and the MOR lead if they wish.
6. **`mspec` as the human form of a chapter's name** (rule 2; S-C3; Appendix A; Development, rule 21 and §6). Lean: `mspec`, by two lines of the frame read together; a half-line in Appendix A or Development's §6 would fix it. For the MOR lead.
7. **Every name dies at the next pin** (rule 2; Development, rule 21 and §6). A stated cost of building on a draft; no fix asked.
8. **The format cannot ask for `refs`** (rule 5; part 8; Text, §5). Lean: a MAY for the composing client, under the frame's client conformance on references.
9. **A cut on a composition follows nothing** (rule 5). Lean: characters.
10. **The app's word on a held act's layer** (rule 2; M3; the frame, §7). Lean: the app's word, as for everything the Module is handed.
11. **Two Modules could count a difference differently** (rule 6; M4; S-C6). Lean: one algorithm fixed in M4, the count a reader's help and no claim.
12. **The lead's reading of 30 December, and the note of 12 December, where this text differs** (part 13, item 12; §5 below).

## 5. Where the cMIP's text and the lead's reading of 30 December differ

`docs/decisions.md`, "30 December 2026, 11:36", the paragraph marked "The lead's, not his". Three differences, none touching his words, which the text keeps whole ("Credit by signature alone. The core takes nothing"):

- The lead's reading had forks alone naming "the chapter's fingerprint or the parent section's act id", and sections named by act id. In this text a section line may name a chapter directly by its name, so that a MIP for MOR 2 shows the chapter as it stands beside the fork of it (C-i), and a section line may carry a cut and a title.
- The lead's reading had "the composed document a Text act whose format lists its sections by act id". In this text the sections are lines among the composer's own words, which stand where they stand and are credited to the composer; there is no list apart from the text.
- The lead's reading: "a MIP for MOR2 is such a document, naming the chapter it would change". This text keeps the shape and drops the claim: the format and the Module name no chapter as changed by a fork ("a fork is a different text with a different name", Development, rule 21, last sentences; rule 22); what a MIP shows is the chapter, the fork and the difference, and the words around them are the proposer's.

The lead's note of 12 December (`reports/lead/notes/2026-12-12-chapter-forking-sockets.md`), which predates his word and called itself "sockets only", had "this text forks that part" as an act type of the Module's own cMIP, an xtype under Development's rule 18. This text defines no act type: a line of the text under a Text format carries the parent, which is why nothing is asked of the core. The note's three conditions stand met by the pinned text: seven names, not six (rule 21 names the frame too); the cut byte-exact (rule 21 states it, and the Module checks the two line breaks and the round trip); and "said knowingly" that a name alone does not tell a chapter from a document, which is friction 5.

## 6. The stand-ins, by name

- **S-C1**, the act ids of the cMIP and of the Module: wait for their specification acts, signed by a test identity; the vectors need neither.
- **S-C2**, the markers: DubWeb's choice; the core gives a format its bound and its floor and no marker; a table of each character, its category and whether it is hidden.
- **S-C3**, `mspec` as the human form of a chapter's name: inferred from the frame's §3 and Appendix A read together; a finding.
- **S-C4**, the Unicode tables: the checker reads rule 12 with Node's tables, not the pinned 17.0.0; a Rust Module drops it.
- **S-C5**, the test identities and acts: made-up names, ids derived from labels and checked by the checker; the app's verification assumed; two acts constructed from the pinned text at run time.
- **S-C6**, the line diff: one algorithm fixed in M4; nothing of the core's.

## 7. What DubWeb should read first

1. **The cMIP's rule 8 and friction 1.** The design rests on one reading of task 4's bound: that a client may display, at a section line, the text of another act it names, as that act and credited to its signer, without "adding" to this text. If the leads or the MOR lead read the bound the other way, a composition under this format is a list of pointers, and the document his word asks for ("merge them in a document that keeps track of who contributed where") is assembled by the reader, not displayed as one. Everything else in the two texts survives either reading; this one decides what a composition looks like.
2. **Rule 2 with S-C3 and friction 5**: how a chapter is named in a text. The two texts write a chapter's name as `mspec` and read only the seven; whether that label is right, and whether the root should be an eighth name, is a half-line of the core and a question for the leads, and it fixes what every composition, fork and MIP writes on its first lines.

Beside these, the departure in §3, item 1 (the cut's brackets and dots displayed) is the one visible change to the shape the prompt gave, and DubWeb may prefer another marker for a cut, which S-C2 leaves open.

## 8. What was not done, and the rules kept

No specification act was signed and no real act was made: the texts are drafts on a pinned draft, and final is one stranger's read per set (`docs/dubs/common.md`, "Final"), which this session is not. Nothing was merged. No private key, signing words or key file; test identities only, made-up; no server address, onion address or port; nothing of the hosts' folders or the round's copy; the pinned text fetched outside the repository and never committed, and no copy of it beyond quoted lines and the two constructed forks' own lines; the diff checked for his personal name before the push. The author everywhere is Nobody, allegedly.
