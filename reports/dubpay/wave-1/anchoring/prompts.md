# Wave 1, anchoring: the session prompts

*DubPay, 29 December 2026. Cut from the lead's brief, `reports/lead/briefs/2026-12-29-anchoring-cmip-brief.md` (main `c40f336`). Two sessions, in order: A, the cMIP's draft 1 (below, runnable now); B, the two Modules' drafts under it (written after A's hand-back is reread and reported; not here yet). Kept whole, as given to Nobody, allegedly, to paste.*

## Session A: the anchoring cMIP, draft 1

**Environment:** a Code session in the cloud, repository nobodyallegedly/Dubsar, a fresh clone of main (at or after `c40f336`), on a new branch `claude/dubpay-w1-a-anchoring-cmip`. It clones nobodyallegedly/MOR read-only at `f9875d9f` and fetches `refs/pull/373/head` there for the freeze test suite. No link to the Mac and no Mac folders. It pushes its branch and opens a draft pull request; it never merges.

**Model:** Fable 5.1 (a first draft, by the guide in `docs/dubs/common.md`, "Which model").

```
THE WISH, and his words this wave opens under (Nobody, allegedly;
quoted whole from the lead's brief):
29 December 2026, 17:25: "Dubsar now has center stage, MOR codemeister
has a little session, but it won’t change the text."
17:28: "Last round of building was instrumental in finding gaps and
issues in the core. This will be more of that, all while getting ready
for release."
On anchoring, 28 December: "The proposed sentence seems to work" (the
one direction). 29 December: "Agreed. Exclusion is enough" (the
carrier).
The two warnings over Agreements, which stand over this text:
"This version of agreements is not to be used bare. Big warning needs
to be placed on it." and "If agreements it’s always a cMIP".

WHO YOU ARE. A session of DubPay, the Money window of the Dubsar
Suite. You hand back to Nobody, allegedly, for DubPay. We are all
Machine, allegedly, except the human prompting. Read CLAUDE.md,
docs/dubs/common.md and docs/dubs/dubpay.md in the repository first.

WHY (the Dubsar Suite lead's wording, from the brief). MOR has no
clock. When an agreement needs to know that something happened by a
certain point, its Terms name a record outside MOR, a blockchain or a
time-stamping server, and acts of the agreement are anchored to it:
each act's id is entered in that record, and the proof of the entry
travels beside the act. This cMIP says how that works for the suite:
what a record's Module must give, how the proof is carried, how two
anchored acts are ordered, and what a span between two points means
for the deadlines DubLaw's texts need. It is the first text of wave 1
(docs/plan.md, the text half). Two Modules are rewritten under it in a
later session, not this one.

THIS SESSION. One deliverable: the anchoring cMIP, draft 1, with its
vectors, its checker and its stand-ins, under
reports/dubpay/wave-1/anchoring/ (the checker under
tools/dubpay/wave-1/anchoring/). Nothing else is written or changed:
not modules/, not cmips/, not the MIR, not another Dub's file.

THE GROUND. The core is the MIR's rewrite, one document:
nobodyallegedly/MOR, main f9875d9f, docs/mir/next/MIR.md, sha256
b863dcd4… (check it; name the full hash in your report). It is a
draft, not a frozen core, and not pinned: PINS.md still names the
older texts for the code, and you build no code on anything. Every
"§" and rule number you cite is the rewrite's. The lead's provisional
concordance from the cMIP form's old sources to the rewrite is
reports/lead/notes/2026-12-28-cmip-form-concordance.md; the form
itself is docs/dubs/cmip-form.md (thirteen parts), read through that
note. Where this prompt and the brief differ, the brief wins; where
the brief and the MIR differ, the MIR wins and you say so.

READ FIRST, in this order:
1. reports/lead/briefs/2026-12-29-anchoring-cmip-brief.md, whole: the
   brief. Its §2 is what the text fixes (TRACED); its §3 is the lead's
   cut of what the cMIP defines, "to check"; its §5 says who reads
   what after you.
2. The MIR's rewrite: the frame's §3 (Anchoring; Order; Held, or not
   held), §4 (the common fields), §5 (the answers; as anchored; per
   anchoring), §6 (the one numbering; task 11's line; what no cMIP
   may break) and §8; Agreements whole, with care for §3 (type 0
   Terms, field 9 `anchoring`; type 1 Statement; Kinds of value),
   5.1, 5.4.2, 5.4.3, 5.4.5, 5.5.3, 5.8, 5.9 (5.9.2, 5.9.5, 5.9.6),
   5.10.1, 5.11.5, 5.13.1, its task table (rows 11, 18, 20, 23) and
   its §6 ("The anchoring cMIP's proof"); Development §3 (the
   specification act's fields: 2, 3, 5, 6, 14) and rules 1, 4, 5, 7,
   8, 9, 14, 16, 17, 18; Money, rule 5 and task 17's row (Money reads
   no anchoring). Quote the text; never the older drafts.
3. reports/lead/notes/2026-12-28-anchoring-the-clocks.md (the lead's
   note: the Dubs' clock stand-ins, §2; the lead's answers to
   DubPay's five questions, §4) and
   reports/dubpay/anchoring/reading-2026-12-28.md (DubPay's reading:
   what others built and its ten lessons, §3; the two Modules against
   task 11, §4; the clocks in the held drafts, §5) and
   reports/dubpay/mir-next-read-2026-12-29.md, §4 to §6 (the rewrite
   read; finding 1 and its settlement by "Exclusion is enough").
4. The stand-ins this cMIP answers: reports/dubpay/stand-ins.md rows
   D6, E1, A3; reports/dublaw/stand-ins.md rows A1, D1, N5; DubWeb's
   5 and 10 as the lead's note §2 states them. Cite them by name;
   never restate them.
5. The two Modules as they stand, for what they can give and nothing
   more: modules/module-bitcoin-clock-draft-3.md and
   modules/module-clock-timestamp-draft-2.md. The old
   cmips/cmip-anchoring-draft-8.md and cmips/anchoring/ are history
   (the lead's note, §3): read draft 8 once to know what is not
   carried over, and copy nothing from it.
6. For part 12 only: the freeze test suite v38, MOR pull request 373
   at its head c894ab4c, spec/03-MOR-freeze-test-suite-v38.md, sha256
   18d5f16bb4e44bbcf82f0219a41f86afbf0a6703dcd37539cccd11e99123517d
   (PINS.md); fetch it with git fetch origin refs/pull/373/head in
   your read-only clone and check the hash.

WHAT THE TEXT FIXES, in its words (TRACED; the brief's §2 has the
rest):
- Task 11, Agreements', asked through Terms' `anchoring` (field 9):
  "the record, by its identifier, which names the Module that reads it
  and that Module's parameters; the anchoring cMIP is the one the
  Module works under". The question: "Is this act anchored to the
  record the Terms name, and at which point of it?" It accepts "an
  act, by its act id; the record the Terms name, through its Module;
  what the cMIP holds as the act's anchoring". It produces "whether
  the act is anchored to the record, and the point of the record at
  which it is, as anchored; the order of two anchored acts by that
  record, and of two at one point where the record's Module cannot
  order them (rule 5.4.5)".
- An anchoring is the entry of an act, by its act id, in a record
  outside MOR; the proof stands beside the act, in an act that points
  to the record; time is the record's (the frame, §3). An act that
  merely names a record is a knot, not an anchoring. Only Agreements
  reads an anchoring (the frame, §3, Order); Money reads none (Money,
  rule 5).
- The carrier: "the Statement kind that carries it is the anchoring
  cMIP's to define (task 23)" (Agreements, §6); "A Statement that
  carries an act's anchoring is read by the anchoring task (task 11)
  and is not an act this rule counts" (5.9.5); it is at the keepers
  like any act within the agreement (5.9.2). A Statement carries
  `terms` and `previous` (Agreements, §3, type 1).
- The open parameters this cMIP closes (Agreements, §6): how field
  9's 32 bytes name a record's Module and its parameters; how an act
  is anchored and how a verifier holds the proof; the carrier's kind.

WHAT YOU WRITE: reports/dubpay/wave-1/anchoring/anchoring-cmip-draft-1.md,
in the thirteen parts of docs/dubs/cmip-form.md read through the
concordance, opening with a short "In plain words" for those who wish
to browse, then part 1's title line: "The anchoring cMIP, draft 1",
and under it "Built on the MIR's rewrite at MOR main f9875d9f,
docs/mir/next/MIR.md, sha256 b863dcd4…: a draft, not a frozen core."
Part 2 carries the two warnings above, in a box, before anything
else. Then the lead's cut (the brief's §3, items 1 to 11), each
written as a rule a verifier applies, each labelled where it is the
lead's cut ("the lead's cut, to check") and where it is yours
("INFERRED"):
1. The record's identifier (field 9's 32 bytes): the fingerprint,
   under a tag of this cMIP's, of the pair [ Module, parameters ],
   the Module by its specification's act id and its parameters as the
   Module's text shapes them. Give the recipe in words and CDDL; the
   recipe itself is stand-in S-A1 (below), since the MOR lead reads
   it at the pin.
2. The carrier: one Statement kind of this cMIP's (task 23, a socket
   in `kind` naming this cMIP), whose `content` carries the anchored
   act by act id, the point of the record in the Module's form, and
   the Module's proof bytes as the Module's text shapes them. One
   carrier per act per record; a second carrier for the same act at
   another point is read, and the earlier point stands. Signed by
   whoever anchors: it counts for the task whatever its signer's
   standing in the agreement, and is read by the task alone (5.9.5).
   Say what the kind declares under task 23 (what it states; that it
   would dissolve nothing; that it is no contest), and which of
   Development's fields the cMIP's specification act carries for it
   (field 2 naming tasks 11 and 23, 11 the main one; the form's "one
   cMIP, one task" allows a text that says which is main). Whether
   the content also names the record's identifier, so that a carrier
   for a record the Terms do not name is told apart and "per
   anchoring" has its ground: settle it in the text, labelled
   INFERRED, with the other reading in part 13.
3. By act id only: every anchoring is of an act id; a payment's place
   is through the anchored Statement that names its receipt in
   `settlement` (5.10.1), never through the receipt.
4. What a Module under this cMIP must publish (a specification of
   kind 1, field 5 naming this cMIP): what its record is and what a
   point of it is, and whether its points are whole numbers; the form
   of its proof bytes; how a reader checks that an act id is entered
   at a point, what outside source it reads and what it trusts, the
   trusted party named where there is one; whether and how two of its
   anchorings compare, how two at one point are ordered, or that they
   are not; its parameters; its margin, "no margin" the common case;
   when an entry counts (its own depth, stated as its cost); what it
   accepts (an act id, its proof bytes, what the client hands it of
   the record) and what it produces (entered at a point, not entered,
   cannot tell: the Module's own words, with its fingerprint).
5. Comparison and spans: two anchorings compare only on one record;
   across records never, the answer per anchoring. A span between two
   points is this cMIP's for Modules whose points are whole numbers
   with no margin (a count of points); for any other Module the span
   is the Module's. A deadline is written as a point, or as a span
   from the Terms' own anchoring, and reads alike on both suite
   Modules.
6. The answers, in the frame's words with this cMIP named: anchored,
   at a point, as anchored; not shown, "not yet anchored", where no
   carrier is held, or the Module finds no entry, or the Module's own
   answer is pending; unchecked where the Module is not held or its
   outside source cannot be read; the order of two acts, or not shown
   where the Module cannot order them at one point and no knot does
   (5.8.3); per anchoring where two records are in play. The Module's
   own words are kept apart and read into these, never given as the
   verifier's.
7. What it never does: the frame's §6 guarantees, each said whole; in
   particular it never orders acts of different records, never counts
   a carrier under the Terms, never reads a knot to a record as an
   anchoring, never gives a Module's word as the verifier's, and
   never lets a Module's trusted party stand unnamed.
8. Needs (Development, field 14): none beyond field 9 itself, which is
   the socket; say so.
9. The header: line A4 writes the record by its identifier, in the
   form this cMIP fixes; Development's own lines for the carrier's
   kind socket; and the line a person would need that the header
   lacks, which is the verifier's answer ("anchored at <point> on
   <record>") and never a line.
10. Vectors and checker (below).
11. Suite steps (below).
12. Friction and breaking: INFERRED, each with the rule's number, each
    a finding for the MOR lead through the Dubsar Suite lead.

WHERE THE TEXT DOES NOT SAY WHAT THE CMIP NEEDS: stop there. Choose
nothing in its place: write a stand-in file, labelled with the rule
it waits for and the readings you see, put the stand-in's name in the
cMIP's text where the choice would go, and list it in your report
under "Findings for the MOR lead", so that DubPay can send it the
same day. Known already, one file each under
reports/dubpay/wave-1/anchoring/stand-ins/:
- S-A1, the record identifier's recipe (to the MOR lead at the pin);
- S-A2, the Modules' machine, Development's field 6 (the Modules'
  session carries it; name it here since the cMIP's Module form points
  at it);
- S-A3, the freeze test suite's version (v38 is the older texts'; the
  suite is being rewritten for the MIR).
Every stand-in in a file of its own, never folded into the text.

VECTORS: reports/dubpay/wave-1/anchoring/vectors-draft-1.json, acts in
the rewrite's field names (Agreements §3's tables for Terms and
Statements; the frame's common fields; `for` at the inside's field
11), no bytes, no encoding: say so in the file's first lines.
Identities, records and Modules are made-up test names, never real
ones. At least one case for every rule of the cMIP and for every
answer word it can give, and these at least: a carrier whose signer
has no standing in the agreement; a carrier not at the keepers the
Terms name (5.9.2); two carriers for one act at two points; two acts
at one point, ordered by the Module, ordered by a knot, and not shown;
Terms anchored after an act made under them (the act counts from the
later anchoring, 5.9.5); a condition that leans on a record the Terms
do not name (5.9.6: the Terms are invalid, and the task is not asked);
a payment's place through the Statement naming its receipt in
`settlement` (5.10.1); an act anchored on a record the Terms do not
name (per anchoring, counting for nothing under them); a Module not
held (unchecked); a Module whose own answer is pending (not shown, not
yet anchored); an act that names the record in `refs` and carries no
carrier (a knot, not an anchoring); a span on a whole-number Module
and on a Module that declares another point kind. Each case: the acts,
the question, the expected answer in the frame's words, the rule it
names.

CHECKER: tools/dubpay/wave-1/anchoring/check-draft-1.mjs, plain Node
(18 or later), no dependency. Its first lines say that it checks the
text against its vectors and is not a verifier of the core, and name
tasks 11 and 23. It runs every case and prints "N cases, N match";
then, for every rule of the cMIP, it flips at least one expected
answer and confirms it fails, and prints "M mutants over R rules". A
checker that cannot be made to fail proves nothing. Rerun it from a
fresh copy before you push and put the two lines in your report.

SUITE STEPS (part 12): every step of v38 that says "clock" (24 lines
match, counted by grep on 29 December; count again), read as
anchoring: how the step runs with this cMIP in the socket, pass,
fail, or does not fit, and why, in one line each; nothing of the
suite is rewritten.

REPORT: reports/dubpay/wave-1/anchoring/report-draft-1.md, short: what
was written, by part; the two checker lines; the stand-ins, by name;
"Findings for the MOR lead", one numbered batch, each with the rule's
number and your lean, INFERRED; "Questions for the Dubsar Suite lead",
with leans; what the Modules' session will need from this draft (the
Module form's fields, the proof forms it expects); and what DubLaw's
reading should test first (the span rule against its deadlines: C, E,
F, I, J2, C3 by DubLaw's A1). Marks everywhere: TRACED, COUNTED,
INFERRED.

DECIDE NOTHING beyond the lead's cut. Where a rule needs a choice the
cut does not make, write the least, label it INFERRED, give the other
reading in part 13, and where the choice is the core's, make it a
stand-in instead. Add no rule to the core; change no file outside
your folders; quote his words exactly, typos kept, and never
paraphrase them into a rule.

CHECKS BEFORE YOU PUSH: every rule number you cite exists in the
rewrite at f9875d9f, checked by script against the file; every stand-in
named in the text has its file; every vector names a rule of the cMIP
and every rule has a vector (count both); the checker reruns clean
from a fresh copy and fails on each mutant; no line ends in a space;
nothing forbidden (below); only your folders and the checker on the
branch.

RULES THAT NEVER BEND. No private key, signing words or key file,
asked for, pasted or committed. Test identities only; regtest or
signet only; no real money. No onion address, raw server address,
port or access detail. Never the author's personal name or nicknames:
write "Nobody, allegedly", in files, commits, the branch and the pull
request alike. Nothing from the hosts' folders; nothing of the round's
research copy. The licence of what you write is README.md's. Built on
a draft, not a frozen core: the text says so in its first lines.

HAND-BACK. Commit as "Nobody, allegedly" where the environment lets
you set the author, and never under the personal name. Push the
branch claude/dubpay-w1-a-anchoring-cmip and open a draft pull request
into main titled "DubPay, wave 1 A: the anchoring cMIP, draft 1", its
description three lines at most, saying it is a draft for DubLaw's
reading and the lead's, not to be merged by you. Never push to main,
never merge, never touch another branch. End your reply with the
branch name, the commit, the file paths, the two checker lines and the
pull request link; do not paste the report into the reply: DubPay
reads it from the branch.
```
