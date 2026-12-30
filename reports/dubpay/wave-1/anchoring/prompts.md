# Wave 1, anchoring: the session prompts

*DubPay, 29 December 2026. Cut from the lead's brief, `reports/lead/briefs/2026-12-29-anchoring-cmip-brief.md` (main `c40f336`). Three sessions, in order: A, the cMIP's draft 1 (given 29 December; handed back as pull request 103, commit ecedcf2, rerun by DubPay on 30 December: 43 cases, 43 match; 39 mutants over 23 rules); B, the two clock Modules' drafts under it (given 30 December, after A's reread; handed back as pull request 104, commit e32b3b8, rerun by DubPay: 50 cases, 50 match; 63 mutants over 24 rules); C, the two Modules' draft 2 on his four answers of 30 December (given 30 December, 12:30). Kept whole, as given to Nobody, allegedly, to paste.*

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

## Session B: the two clock Modules under the anchoring cMIP, draft 1

**Environment:** a Code session in the cloud, repository nobodyallegedly/Dubsar, a fresh clone of main (at or after `1c8032c`), on a new branch `claude/dubpay-w1-b-clock-modules`. It fetches the branch `claude/dubpay-w1-a-anchoring-cmip` (pull request 103, commit `ecedcf2`) to read the cMIP's draft 1 there, and clones nobodyallegedly/MOR read-only at `f9875d9f`. No link to the Mac and no Mac folders. It pushes its branch and opens a draft pull request; it never merges.

**Model:** Fable 5.1 (a real rewrite of two texts, by the guide in `docs/dubs/common.md`, "Which model").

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
On the timestamp clock, 13 October 2026: "A feed like the public feed
could easily rely on a dumb anchoring." and "Anchoring precision and
probability only matter when there is something to protect."

WHO YOU ARE. A session of DubPay, the Money window of the Dubsar
Suite. You hand back to Nobody, allegedly, for DubPay. We are all
Machine, allegedly, except the human prompting. Read CLAUDE.md,
docs/dubs/common.md and docs/dubs/dubpay.md in the repository first.

WHY (the Dubsar Suite lead's brief, §4). The anchoring cMIP's draft 1
exists (session A, pull request 103): it says what a record's Module
must publish, what it accepts and produces, how points compare and
how a span is read. The suite's two clock Modules were written in
October under an older cMIP and an older core; both are rewritten
under draft 1, each saying what its record is, what its point is,
what its proof looks like, how a reader checks an entry and whom it
trusts. The old drafts' tiers, tickets, pooled service and visible
custody go; a payment's proof read as an anchor goes, since Money
reads no anchoring in the rewrite.

THIS SESSION. One deliverable in two texts: the Bitcoin clock, draft
4, and the timestamp clock, draft 3, under the anchoring cMIP's draft
1, with one vectors file, one checker and the stand-ins they need.
Nothing else is written or changed: not the cMIP's draft 1 (its
questions are the lead's, not yours), not the rail Modules, not the
Modules' code (modules/onchain/, modules/timestamp/: the code half of
wave 1 comes after the pin), not another Dub's file. modules/README.md
gains the two new rows and nothing else.

THE GROUND. The core is the MIR's rewrite, one document:
nobodyallegedly/MOR, main f9875d9f, docs/mir/next/MIR.md, sha256
b863dcd4… (check it; name the full hash in your report): a draft, not
a frozen core, not pinned. The cMIP you write under is the anchoring
cMIP, draft 1, on the branch claude/dubpay-w1-a-anchoring-cmip at
ecedcf2 (fetch the branch; read its files with git show or a worktree;
copy nothing into your branch): a draft on a draft, and your texts say
so. Where this prompt and draft 1 differ, draft 1 wins; where draft 1
and the MIR differ, the MIR wins and you say so in your report, since
that is a finding for the cMIP's next draft.

READ FIRST, in this order:
1. On the branch claude/dubpay-w1-a-anchoring-cmip:
   reports/dubpay/wave-1/anchoring/anchoring-cmip-draft-1.md, whole,
   with care for rules 1 (the record's identifier and the Module's
   params), 3 (the carrier's content: record pair, act id, point,
   proof bytes), 9 (act id only), 10 (what a Module publishes), 11
   (what it accepts and produces, and the reach), 12 (the trusted
   party), 13 to 15 (comparison, the span, deadlines and the reach),
   17 and 21 (pending, cannot tell), 19 (the order within a point),
   23 (a knot is not an anchoring); its report-draft-1.md, §6 ("What
   the Modules' session will need from this draft"); its stand-ins
   S-A1 (the identifier's recipe), S-A2 (the Modules' machine) and
   S-A4 (the cMIP's act id, the test name cmip-anchoring-draft-1);
   its vectors' Module descriptors (point_kind, margin, compares,
   orders_within_point, span, span_words, trusted_party), which are
   the Module form in test shape.
2. reports/lead/briefs/2026-12-29-anchoring-cmip-brief.md, §4 (the
   two Modules, the lead's cut, to check) and §2.
3. The MIR's rewrite: the frame's §3 (Anchoring; Order; Public and
   private; Encoding), §5 (the answers; "An answer about the world …
   MUST report who stated it"), §6 (what no cMIP may break), §8;
   Agreements 5.9.5, 5.4.5, 5.8.3, §3 (Kinds of value: a record's
   identifier), §6 (the anchoring cMIP's proof); Development §3 (a
   specification act's fields: 0 kind 1, 5 the cMIP, 6 the rule and
   its machine, 9 the words), rules 1, 4, 5 (formats in words, never
   in code), 9 (Modules within cMIPs), 10, 11 (adoption), 14 (usage
   evidenced by a party, never by the Module), 18 (a rule names its
   machine); Money, rule 5 (Money reads no anchoring). Quote the text;
   never the older drafts.
4. The two Modules as they stand: modules/module-bitcoin-clock-draft-3.md
   and modules/module-clock-timestamp-draft-2.md, whole, and
   modules/README.md's rows for them; then
   reports/dubpay/anchoring/reading-2026-12-28.md, §2 (what others
   built: OpenTimestamps, RFC 3161, Roughtime, the block-time facts),
   §3 (the ten lessons) and §4 (each Module against task 11: what it
   keeps, what changes), and reports/dubpay/mir-next-read-2026-12-29.md,
   §4 (the two clock Modules). The old cmips/cmip-anchoring-draft-8.md
   is history: read it once for what is not carried over; copy
   nothing.

WHAT YOU WRITE. Two Module texts, each a specification of kind 1
under draft 1's rule 10, in this shape: "In plain words" first, for
those who wish to browse; then the title line with "Built on the
anchoring cMIP, draft 1 (claude/dubpay-w1-a-anchoring-cmip, ecedcf2),
on the MIR's rewrite at MOR main f9875d9f, sha256 b863dcd4…: a draft
on a draft, not a frozen core"; the two warnings in a box; then, in
this order, each as its own section, each marked TRACED to draft 1's
rule or the MIR, "the lead's cut, to check" where it is the brief's,
INFERRED where it is yours: what it implements (field 5: the
anchoring cMIP, by S-A4's test name until the act exists); its record,
and what a point is, and whether its points are whole numbers; its
parameters, as rule 1's params, written in CDDL and in words (no
address of any service, ever: a network by number, a server by its
identity hash); the entry: what it means for an act id to be entered
in the record, and the form of the commitment; the proof bytes, in
CDDL, as the carrier's content carries them; how a reader checks an
entry: what it reads of the record, what the client hands it, what it
trusts, the trusted party named where there is one (rule 12), and
what a reader that runs its own node trusts instead; what it accepts
and produces (rule 11): entered at a point, not entered, cannot tell,
pending below its depth, in its own words with its fingerprint, and
its reach, the latest point it has read from what the client handed
it, labelled INFERRED as draft 1 has it; comparison: how two of its
points compare, how two at one point are ordered or that they are
not (rule 19); the span, where its points are whole numbers (rule
14), or its own words for it; the depth, when an entry counts, stated
as its cost; its margin, or "no margin"; what it proves and what it
does not, and that an act that merely names a block, a stamp or the
record is a knot and not an anchoring (rule 23); costs, stated, each
in a line, including what a reader must hold or trust; its rule's
binary and machine, field 6: stand-in S-A2, named, never filled; what
left the text since the last draft, by name, and why, in one line
each. Formats in words and CDDL, never as code (Development, rule 5).

The Bitcoin clock, modules/module-bitcoin-clock-draft-4.md (the
lead's cut, to check; draft 3 is the ground where the cut is silent):
the record is a chain of blocks, by network, regtest and signet the
only networks the suite tests on; a point is a height with its block
hash; the entry is a commitment to the act id in a transaction of
that block, in the form the Module fixes: carry draft 3's batch
anchor (a leaf of the act id with a blind, a Merkle root committed by
pay-to-contract in a Taproot output), said again in draft 1's terms
and with the blind's reason stated (the reading's lesson 6); the
proof is the commitment's path to the block and the block's place in
the chain, read against a header source the Module names and trusts
as a trusted party where it is not the reader's own node; two
anchorings order by height, then by the transaction's position in the
block, and two acts committed in one transaction are at one point the
Module does not order (rule 19: knots, else not shown); no margin; a
span is a count of blocks; the depth stays at six, stated as a cost,
with the rewrite's facts (a deeper rewrite; blocks whose times go
backwards, which is why the point is the height and never the block's
time); the identifier's params are the network. What goes: the
payment's proof read as an anchor (F201; Money reads no anchoring),
the tiers, tickets, pooled service and custody of the old cMIP, the
owner's remedy of two services written as a cost instead, and every
Money and Agreements number of the older drafts. What a block "says"
of an act that merely names it is a knot: the Module says so.

The timestamp clock, modules/module-clock-timestamp-draft-3.md (the
lead's cut, to check; draft 2 the ground where the cut is silent): the
record is one server's log, outside MOR; a point is a time in whole
seconds; the proof is the stamp, the server's signature over the act
id and its time, in a form you give in CDDL; the server is the trusted
party, named in the params by its identity hash, and the Module says
in so many words that the server's word is the record; two stamps of
one server order by time; two at one second the Module does not order
(knots, else not shown); across servers never; no margin in draft 3,
a radius per stamp named as a reading the Module could take later
(INFERRED, the reading's §4.2); the span is a count of seconds; no
depth: an entry counts once the stamp is checked, and a server whose
identity is ended or rotated past the stamp is the Module's stated
cost; the reach is the server's latest stamp the client handed, or a
stamp over no act that the server signs for that purpose (INFERRED);
the old stamp act, a public act of the clock identity naming up to 256
act ids, is no longer the carrier (the carrier is the cMIP's
Statement, draft 1 rule 3): say what becomes of it, your lean being
that it stays as the server's own publication of its log, which a
reader may fetch, and that the proof in the carrier is the signature
over one act id and one time, or the stamp and the act's place in it;
label the lean and give the other reading. His words of 13 October
stand in the text: this Module is for what protects nothing much; the
Module says that a feed's use of its stamps outside an agreement is
the client's own ordering and never an answer of the core (the frame,
§3, Order: only Agreements reads an anchoring).

WHERE DRAFT 1 OR THE TEXT DOES NOT SAY WHAT A MODULE NEEDS: stop
there. Choose nothing in its place: write a stand-in file, labelled
with the rule it waits for and the readings you see, put the
stand-in's name in the Module's text where the choice would go, and
list it in your report under "Findings", split into findings for the
cMIP's draft 2 (DubPay's) and findings for the MOR lead (through the
Dubsar Suite lead), so that DubPay can send them the same day. Known
already: S-A2, the machine (field 6), shared with the cMIP: name it,
do not duplicate its file. Yours, one file each under
reports/dubpay/wave-1/clocks/stand-ins/, S-B1 onwards: at least the
header source's trust (what a reader with no node of its own trusts,
and how the Module names it without naming any service), and the
stamp's form where the old stamp act and the new proof part ways.
Every stand-in in a file of its own, never folded into a text.

VECTORS: reports/dubpay/wave-1/clocks/vectors-draft-1.json, one file
for both Modules, in field names, no bytes, no encoding, said in its
first lines; made-up test names for identities, servers, networks
(regtest and signet by number), transactions and blocks; a proof is a
test name standing for the bytes, and what the Module "reads" of the
record is given in the case (heights, block hashes, positions,
depths; a server's stamps and its latest). At least one case for
every rule of each Module and for every word it produces (entered,
not entered, cannot tell, pending; the reach), and these at least:
two acts in two blocks ordered by height; two in one block ordered by
position; two in one transaction, not ordered; a span of blocks; an
entry below the depth, pending; a header source the client did not
hand, cannot tell; a reorg deeper than the depth, as the stated cost
says; a block whose time is earlier than its parent's, the point
still the height; a knot (an act naming a block hash) with no
carrier, not an anchoring; for the timestamp clock, two stamps at two
seconds ordered, two at one second not ordered, a stamp by another
server (another record: not this Module's answer), a stamp whose
signer is not the params' identity, not entered, a server ended past
the stamp, the stated cost, a reach from a stamp over no act, a span
of seconds. Each case: what the client hands the Module, the question
(as draft 1 rule 11 asks it), the expected answer in the Module's
words, the rule it names.

CHECKER: tools/dubpay/wave-1/clocks/check-draft-1.mjs, plain Node (18
or later), no dependency, one checker for both Modules. Its first
lines say that it checks the two texts against their vectors and is
not a verifier of the core and checks no signature, no chain, no
proof bytes (a proof's truth is a stand-in the case states), and name
the anchoring cMIP's tasks 11 and 23 as what the Modules serve. It
prints "N cases, N match"; then, for every rule of each Module, flips
at least one expected answer and confirms it fails, and prints "M
mutants over R rules". Rerun it from a fresh copy before you push and
put the two lines in your report.

REPORT: reports/dubpay/wave-1/clocks/report-draft-1.md, short: what
was written, by section, for each Module; the two checker lines; the
stand-ins, by name; "Findings for the cMIP's draft 2" (where draft 1
did not say what a Module needs, or said it in a way a Module cannot
meet), numbered, each with the rule and your lean; "Findings for the
MOR lead" (where the rewrite is the gap), numbered, the same way;
"Questions for the Dubsar Suite lead", with leans; what the code half
after the pin must build for each Module (one list each, no code);
what DubWeb's standard needs from each (what a person is shown of a
point, a record and a trusted party). Marks: TRACED, COUNTED,
INFERRED.

DECIDE NOTHING beyond the lead's cut and draft 1. Where a Module's
rule needs a choice neither makes, write the least, label it INFERRED,
give the other reading in the text's last section, and where the
choice is the cMIP's or the core's, make it a stand-in instead. Change
nothing in draft 1: a flaw you find in it is a finding for its draft
2, named in your report, not an edit. Quote his words exactly, typos
kept, and never paraphrase them into a rule.

CHECKS BEFORE YOU PUSH: every rule you cite exists, draft 1's at
ecedcf2 and the rewrite's at f9875d9f, checked by script; every
stand-in named has its file; every vector names a rule and every rule
of each Module has a vector (count both); the checker reruns clean
from a fresh copy and fails on each mutant; no line ends in a space;
nothing forbidden (below); only modules/module-bitcoin-clock-draft-4.md,
modules/module-clock-timestamp-draft-3.md, the two README rows,
reports/dubpay/wave-1/clocks/ and tools/dubpay/wave-1/clocks/ on the
branch.

RULES THAT NEVER BEND. No private key, signing words or key file,
asked for, pasted or committed. Test identities only; regtest or
signet only; no real money. No onion address, raw server address,
port or access detail, and no address of any header service or stamp
server, test or not: a server is named by an identity hash's test
name, a network by its number. Never the author's personal name or
nicknames: write "Nobody, allegedly", in files, commits, the branch
and the pull request alike. Nothing from the hosts' folders; nothing
of the round's research copy. The licence of what you write is
README.md's (texts CC BY 4.0; the checker MIT or Apache 2.0). Built on
a draft, not a frozen core: each text says so in its first lines.

HAND-BACK. Commit as "Nobody, allegedly" where the environment lets
you set the author, and never under the personal name. Push the
branch claude/dubpay-w1-b-clock-modules and open a draft pull request
into main titled "DubPay, wave 1 B: the two clock Modules under the
anchoring cMIP, draft 1", its description three lines at most, saying
it is a draft on the cMIP's draft 1 (pull request 103) for DubPay's
reread and the lead's, not to be merged by you. Never push to main,
never merge, never touch another branch. End your reply with the
branch name, the commit, the file paths, the two checker lines and the
pull request link; do not paste the report into the reply: DubPay
reads it from the branch.
```

## Session C: the two clock Modules, draft 2, on his four answers of 30 December

**Environment:** a Code session in the cloud, repository nobodyallegedly/Dubsar, a fresh clone, on a new branch `claude/dubpay-w1-c-clock-modules-2` cut from `origin/claude/dubpay-w1-b-clock-modules` at `574387d` (pull request 104, session B's hand-back with DubPay's reread note), so that the two drafts it rewrites are in its tree; it fetches `claude/dubpay-w1-a-anchoring-cmip` (pull request 103, `ecedcf2`) to read the cMIP's draft 1, and clones nobodyallegedly/MOR read-only at `53c5ada3`. No link to the Mac and no Mac folders. It pushes its branch and opens a draft pull request into main, saying it stacks on pull request 104; it never merges.

**Model:** Opus 5.5: a pass that places answers already given, by the guide in `docs/dubs/common.md` ("Which model"); Fable drafted B this morning.

```
THE WISH, and his words this wave opens under (Nobody, allegedly;
quoted whole from the lead's brief):
29 December 2026, 17:25: "Dubsar now has center stage, MOR codemeister
has a little session, but it won’t change the text."
17:28: "Last round of building was instrumental in finding gaps and
issues in the core. This will be more of that, all while getting ready
for release."
The two warnings over Agreements, which stand over these texts:
"This version of agreements is not to be used bare. Big warning needs
to be placed on it." and "If agreements it’s always a cMIP".
His four answers of 30 December to the clock Modules' findings (MOR,
docs/decisions.md, "DubLaw's answers to the strangers' reads …", the
Then lines of 12:03 to 12:18; docs/mir/next/decided-edits.md, 30
December): K1, a confirmation needing nothing; "K2 yes, the module is
the link, gotta trust the module. / K3 agreed. / K4 can you walk me
through it slower pls?" and, after the walk, "Understood. Thanks. And
agreed".
On the timestamp clock, 13 October 2026: "A feed like the public feed
could easily rely on a dumb anchoring." and "Anchoring precision and
probability only matter when there is something to protect."

WHO YOU ARE. A session of DubPay, the Money window of the Dubsar
Suite. You hand back to Nobody, allegedly, for DubPay. We are all
Machine, allegedly, except the human prompting. Read CLAUDE.md,
docs/dubs/common.md and docs/dubs/dubpay.md in the repository first.

WHY. Session B wrote the two clock Modules under the anchoring cMIP's
draft 1 (pull request 104) and sent four findings to the MOR lead. All
four are settled on his word, and the text has moved: MOR main
53c5ada3, docs/mir/next/MIR.md, sha256 c8d255fd9848782c765c13bb2a15450d
3828250774c212117e927869637d4fc2 (one hash, broken here for the line).
The Dubsar Suite lead has answered DubPay's eight questions on B as
DubPay leaned (its message of 12:21: "your eight answers of 11:14
standing, S-B2 falling with K1"). This session places those answers
into the two texts and nothing else: a pass, not a rewrite.

THIS SESSION. One deliverable in two texts: the Bitcoin clock, draft
5 (from draft 4), and the timestamp clock, draft 4 (from draft 3),
with their vectors, checker and stand-ins brought to the same state,
and the session's report. Nothing else is written or changed: not the
cMIP's draft 1 (its draft 2 is queued behind Money, on the Dubsar
Suite lead's list), not the rail Modules, not the Modules' code, not
another Dub's file. modules/README.md gains two rows and nothing else.

THE GROUND. The core: the MIR's rewrite at MOR main 53c5ada3 (check
the hash; name it whole in your report), a draft, not a frozen core,
not pinned. The cMIP: draft 1 at ecedcf2, with two things on its
draft 2 list that you name where they bear and do not apply: rule 5's
last sentences and rule 17's "a copy held from elsewhere than the
keepers" fall (this morning's text, 5.9.2: where Terms name a record
the keepers condition nothing; nothing in the Modules rests on a
keeper); rule 12's naming of a party the reader chooses is still
draft 1's (S-B1 stays). Where this prompt and the texts differ, the
MIR at 53c5ada3 wins, then draft 1, then the brief, then this prompt;
say so in the report where you had to choose.

READ FIRST, in this order:
1. In your tree (B's branch): modules/module-bitcoin-clock-draft-4.md,
   modules/module-clock-timestamp-draft-3.md, whole;
   reports/dubpay/wave-1/clocks/report-draft-1.md (its §4, §5 with
   DubPay's reread note on finding 1, §6 the eight questions);
   reports/dubpay/wave-1/clocks/stand-ins/S-B1, S-B2, S-B3;
   reports/dubpay/wave-1/clocks/vectors-draft-1.json and
   tools/dubpay/wave-1/clocks/check-draft-1.mjs.
2. MOR at 53c5ada3: docs/mir/next/decided-edits.md, the entries of 30
   December headed '"a record outside MOR" said, and a Module may
   define act types' (K2, K3) and 'anchored, then not' (K4), whole;
   docs/decisions.md, the Then lines of 12:03 to 12:18 (K1 to K4,
   his words); docs/mir/next/MIR.md: the frame's §3, Anchoring (the
   new definition: "a record outside MOR, one the core neither
   defines nor reads, a chain, a log or a service read through its
   Module (§6)"), §3 "A signature inside a payload", §5, §6;
   Identity §2 (Signing key), rules 1, 8, 10, 11, 14 (with "The end"
   under it), 16, 17, 18; Agreements 5.9.2 and 5.9.5 (the new
   sentence: "An act is anchored as the task answers from the record
   as the verifier now holds it: where that record no longer carries
   the act, the act is unanchored from then, and every answer that
   rested on its anchoring is read again; at what depth of its record
   a Module answers anchored is the Module's, and its stated cost.");
   Development §3 (fields 0, 3, 5, 6, 9), rules 1, 5, 9, 11, 16 (now
   "A cMIP or a Module MAY define act types of its own, listed in
   field 3 for discovery"), 18, 22. Quote the text at 53c5ada3.
3. On the branch claude/dubpay-w1-a-anchoring-cmip (ecedcf2): the
   cMIP's draft 1, rules 1, 3, 10, 11, 12, 13, 14, 15, 17, 19, 21,
   23; its stand-ins S-A1, S-A2, S-A4.
4. reports/dubpay/wave-1/anchoring/prompts.md, session B, for the
   shape and order of the sixteen sections, which you keep.

WHAT YOU PLACE, and where. Each a labelled change; the label says
whose it is ("his word, 30 December, K2"; "the Dubsar Suite lead,
30 December, on DubPay's question 3"; "the MIR at 53c5ada3, 5.9.5")
and INFERRED only where it is yours. Nothing of B's text changes
that no answer touches; the sixteen sections keep their order and
names, the rule numbers B1 to B12 and T1 to T12 stay, and "what left
the text" gains a short "since draft 4" / "since draft 3" list.

Both Modules:
- The title line and the warning box name the ground: "Built on the
  anchoring cMIP, draft 1 (claude/dubpay-w1-a-anchoring-cmip, ecedcf2),
  on the MIR's rewrite at MOR main 53c5ada3, sha256 c8d255fd…: a draft
  on a draft, not a frozen core"; every "f9875d9f" becomes "53c5ada3";
  the report names the whole hash.
- K2, the record (rule B1, rule T1): cite the frame's new definition
  and his words, "the module is the link, gotta trust the module.";
  rule T1's question to the MOR lead is closed and its line rewritten
  as settled; part 16's item 1 of the timestamp clock falls.
- K4 (rule B10, the rewrite cost; rule T10 where it speaks of what
  can change): cite 5.9.5's new sentence; the Bitcoin clock's cost
  line says that an act whose block the chain followed no longer
  carries is unanchored from then and what rested on it is read
  again, the verifier's, and that the depth at which this Module
  answers is its own and its stated cost; part 16's item 9 of the
  Bitcoin clock falls, its question answered by the text (what draft
  1's rule 4 says of a point whose block is gone stays a finding for
  the cMIP's draft 2, named in the report).
- The Dubsar Suite lead's answers of 12:21 to DubPay's eight
  questions, each placed and labelled "the Dubsar Suite lead, 30
  December, on DubPay's question N, to check": 1, the stamp's form
  is the bare signature, the stamp act kept as the publication (with
  K1); 2, the header source named by role, the client naming the
  party (rule B5 stays; S-B1 stays, since the cMIP's rule 12 is
  draft 2's); 3, a proof not in its form answers not entered (rules
  B6 and T6 keep the word; the INFERRED mark becomes the lead's);
  4, the tags as written; 5, the depth six and the reach as the tip,
  as written; 6, every bound key counts (rule T10); 7, moot; 8, the
  stamp act kept as the server's publication (rule T3). Where a part
  16 item was only this question, it falls; where another reading
  remains worth recording, it stays, marked as the lead's answer
  standing.
- Field 6 (part 14): unchanged, S-A2 named.

The Bitcoin clock, draft 5: beyond the above, nothing: rules B1 to
B12 stand as B wrote them, with the labels moved; "what left since
draft 4" lists the lines that fell (the f9875d9f ground; part 16's
item 9).

The timestamp clock, draft 4: beyond the above: K1 (rule T3, T4, T6,
T10; part 1's field 3; stand-in S-B2): the bare signature over the
tagged stamp hash stands as the proof, confirmed as the frame reads it
("A signature inside a payload signs what its format says it signs");
the key that signs it, what the signature binds, and a rotation's and
the end's effect on it are this Module's to state, with its cost: rule
T10 already states them (every signing key the chain bound counts; a
rotation or an end does not end a stamp) and is relabelled from
INFERRED to the Module's statement under K1, the cost kept in so many
words; S-B2 falls: its file stays, with a first line "Fallen, 30
December 2026, on K1 and the Dubsar Suite lead's answer 1: form (a)
stands", its forms (b) and (c) kept below for the record, and no text
names it as a stand-in any more. K3 (part 1, rule T3; part 16's item
8): field 3 lists the stamp act, the server's publication of its log,
as this Module's own act type under Development's rule 16 as it now
reads; part 16's item 8 falls. The feed's line (rule T12) and his
words of 13 October stay.

STAND-INS after this pass, under reports/dubpay/wave-1/clocks/stand-ins/:
S-B1 (stays; waits for the cMIP's draft 2 on rule 12), S-B2 (fallen,
marked), S-B3 (stays; the act ids), S-A2 (the cMIP's, named). No new
stand-in unless the text at 53c5ada3 fails to say something a Module
needs; then one file, labelled, and a line in the report's findings.

VECTORS: reports/dubpay/wave-1/clocks/vectors-draft-2.json, from
vectors-draft-1.json with every case id kept and the expected answers
unchanged unless an answer above changes one (say which, in the
file's first lines and in the report); the ground line in its first
lines moved to 53c5ada3; cases added, at least: a stamp under a
signing key the server has since rotated away from, entered, with
the chain's fact beside it (rule T10 under K1); a server ended after
the stamp, entered, the end beside it; an act whose block the chain
followed no longer carries, not entered, with the sentence of 5.9.5
named as what the verifier does next (rule B10 under K4); the stamp
act as a type of this Module (field 3), a reader's publication case,
not a proof. Field names, no bytes, no encoding, test names only,
networks by number, no address of any service.

CHECKER: tools/dubpay/wave-1/clocks/check-draft-2.mjs, from
check-draft-1.mjs: the same first lines (checks the two texts against
their vectors; no verifier of the core; checks no signature, chain or
proof bytes; tasks 11 and 23), the rules' mutants kept and the new
cases covered, printing "N cases, N match" and "M mutants over R
rules" as before, every rule still told apart by some case. Rerun it
from a fresh copy before you push; put the two lines in your report.
Leave check-draft-1.mjs and vectors-draft-1.json as they are.

README: modules/README.md gains one row for each new draft, in the
table's form, naming what changed (K1 to K4, the lead's eight) and
the ground (53c5ada3; the cMIP's draft 1 at ecedcf2).

REPORT: reports/dubpay/wave-1/clocks/report-draft-2.md, short: what
was placed, answer by answer (K1 to K4; the lead's 1 to 8), each with
the section it landed in; the two checker lines; the stand-ins'
state; "Findings for the cMIP's draft 2" (B's eight, kept or struck
by this pass, each in a line, plus any new); "Findings for the MOR
lead" (none expected; any new one with the rule and your lean);
"Questions for the Dubsar Suite lead" (none expected); what remains
for the texts' final (the cMIP's draft 2; the pin; the Opus read).
Marks: TRACED, COUNTED, INFERRED.

DECIDE NOTHING. You place his four answers and the lead's eight as
they were given; you add no rule, you reopen no question they closed,
and where a line of B's needs a choice none of them makes, you leave
it as B wrote it and name it in the report. Quote his words exactly,
typos kept, and never paraphrase them into a rule. Change nothing in
the cMIP's draft 1.

CHECKS BEFORE YOU PUSH: every rule you cite exists, the rewrite's at
53c5ada3 and draft 1's at ecedcf2, checked by script (run
tools/dubpay/wave-1/clocks/check-citations.mjs with the MIR at
53c5ada3 and draft 1 as its inputs over the new texts, the stand-ins,
the vectors and the report, and put its count in the report); no
"f9875d9f" remains in the two new texts, the vectors or the report
except in a line that says what changed; every stand-in named has its
file and S-B2 is named by no text as a stand-in; every vector names a
rule and every rule has a vector (count both); the checker reruns
clean from a fresh copy and fails on each mutant; no line ends in a
space; nothing forbidden (below); only the two new Module texts, the
two README rows, reports/dubpay/wave-1/clocks/ (vectors-draft-2.json,
report-draft-2.md, the stand-ins' changes) and
tools/dubpay/wave-1/clocks/check-draft-2.mjs on the branch beyond
what B's branch holds.

RULES THAT NEVER BEND. No private key, signing words or key file,
asked for, pasted or committed. Test identities only; regtest or
signet only; no real money. No onion address, raw server address,
port or access detail, and no address of any header service or stamp
server, test or not: a server is named by an identity hash's test
name, a network by its number. Never the author's personal name or
nicknames: write "Nobody, allegedly", in files, commits, the branch
and the pull request alike. Nothing from the hosts' folders; nothing
of the round's research copy. The licence of what you write is
README.md's (texts CC BY 4.0; the checker MIT or Apache 2.0). Built on
a draft, not a frozen core: each text says so in its first lines.

HAND-BACK. Commit as "Nobody, allegedly" where the environment lets
you set the author, and never under the personal name. Push the
branch claude/dubpay-w1-c-clock-modules-2 and open a draft pull
request into main titled "DubPay, wave 1 C: the two clock Modules,
draft 2, on his four answers of 30 December", its description three
lines at most, saying it stacks on pull request 104 and places his
four answers and the lead's eight, for DubPay's reread and the lead's,
not to be merged by you. Never push to main, never merge, never touch
another branch. End your reply with the branch name, the commit, the
file paths, the two checker lines, the citations count and the pull
request link; do not paste the report into the reply: DubPay reads it
from the branch.
```

## Session G: the two clock Modules' pass on the stamp format and the on-chain rail's draft 4

*Cut by DubPay on 30 December, 17:40, on the Dubsar Suite lead's word of 17:22 ("The timestamp clock's draft 3 on the stamp format (my answer 1 of 14:59, S-B2 fallen) and the Bitcoin clock's citations may run tonight, Opus 5.5, a pass, since nothing of them waits on the nine"). The Bitcoin clock's citations are its five lines naming the on-chain rail Module, which session E rewrites, so this session runs after E's hand-back is reread (E handed back as pull request 116, reread and completed by DubPay at 18:20, commit `3588518`; its stand-ins are S-E1 to S-E3). In file terms the timestamp clock's next draft is draft 5 and the Bitcoin clock's draft 6.*

**Environment:** a Code session in the cloud, repository nobodyallegedly/Dubsar, a fresh clone of main (at or after `dafd075`), on a new branch `claude/dubpay-w1-g-clocks-pass`. It fetches the branch `claude/dubpay-w1-e-rail-modules` (session E, pull request 116, commit `3588518`) to read the on-chain rail Module's draft 4 there, and clones nobodyallegedly/MOR read-only at `dcde58a7`. No link to the Mac and no Mac folders. It pushes its branch and opens a draft pull request; it never merges.

**Model:** Opus 5.5 (a pass that places answers already given, by the guide in `docs/dubs/common.md`, "Which model").

```
THE WISH, and his words this wave opens under (Nobody, allegedly;
quoted whole from the lead's brief of 29 December):
29 December 2026, 17:25: "Dubsar now has center stage, MOR codemeister
has a little session, but it won’t change the text."
17:28: "Last round of building was instrumental in finding gaps and
issues in the core. This will be more of that, all while getting ready
for release."
On anchoring, 28 December: "The proposed sentence seems to work" (the
one direction). 29 December: "Agreed. Exclusion is enough" (the
carrier). On the timestamp clock, 13 October 2026: "A feed like the
public feed could easily rely on a dumb anchoring." and "Anchoring
precision and probability only matter when there is something to
protect."
The two warnings over Agreements, which stand over these texts:
"This version of agreements is not to be used bare. Big warning needs
to be placed on it." and "If agreements it’s always a cMIP".

WHO YOU ARE. A session of DubPay, the Money window of the Dubsar
Suite. You hand back to Nobody, allegedly, for DubPay. We are all
Machine, allegedly, except the human prompting. Read CLAUDE.md,
docs/dubs/common.md and docs/dubs/dubpay.md in the repository first.

WHY. Session C's pass (modules/module-bitcoin-clock-draft-5.md,
modules/module-clock-timestamp-draft-4.md, merged 1dbf782) left two
things for the next pass, in its report's §7 and §8: the stamp act's
format, which the timestamp clock's rule T3 gives only "in draft 2's
form" (C's question 1; the Dubsar Suite lead's answer 1 of 30
December, 14:59: yes to C's lean, write the format in rule T3, each
entry with its stamp's signature, null allowed); and whether answer 6
stands (C's question 2; the lead's answer 2 of 14:59: yes). Since
then the on-chain rail Module was rewritten under the payment cMIP's
draft 1 (session E, pull request 116, commit 3588518): the Bitcoin clock names that Module
in five lines (the networks' numbers; the canonical position; the
tweak; the chain followed; "why six"), which now point at its draft
3. This pass places the two answers and re-points the five lines.
Nothing else: the anchoring cMIP's draft 2 waits on the MOR lead's
nine, and both texts are reread on it then.

THIS SESSION. One deliverable in two texts: the timestamp clock,
draft 5, and the Bitcoin clock, draft 6, with vectors-draft-3.json,
check-draft-3.mjs, check-citations.mjs (made to take the texts' file
names as arguments, since C's script knew the Modules by the old
drafts' names), the stand-ins as they stand and report-draft-3.md,
under reports/dubpay/wave-1/clocks/ and tools/dubpay/wave-1/clocks/.
modules/README.md gains the two new rows and nothing else. Nothing
else is written or changed: not the anchoring cMIP's draft 1, not the
rail Modules, not the Modules' code, not another Dub's file.

THE GROUND. The MIR's rewrite at MOR main dcde58a7, docs/mir/next/
MIR.md, sha256 f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d,
1,946 lines (check both; name them); the anchoring cMIP's draft 1
(main, reports/dubpay/wave-1/anchoring/anchoring-cmip-draft-1.md,
merged ecedcf2) as the texts' cMIP; the two clock texts as they
stand, with C's report; the on-chain rail Module's draft 4 on E's
branch, [commit], for the five lines; the Dubsar Suite lead's two
answers of 14:59, each labelled "the Dubsar Suite lead's answer, 30
December, to check" where a line rests on it. Two mechanical lines
moved on MOR's main after the pin (Agreements, task 18's row,
21b5e29a; Money, §2, the rail line, f5858da0); neither touches the
clocks; name them in your report and read the pin.

READ FIRST: C's report (reports/dubpay/wave-1/clocks/report-draft-2.md,
§7 and §8 above all) and its vectors and checker; the two clock
texts whole; S-B1, S-B2 (fallen; forms (b) and (c) kept for the
record), S-B3; the anchoring cMIP's draft 1, rules 3 (the carrier),
10 to 12, 19, 23; the MIR's frame §3 (Formats are written in CDDL; A
signature inside a payload: his K1, a confirmation), Development
rules 2, 5 ("A format is defined in a specification's words, never
in a Module's code") and 16 (a Module MAY define act types of its
own, listed in field 3); Identity on a key's standing under a
rotation (C's rule T10 correction); the on-chain rail Module's draft
4, its lines (a), (e), (g), (h), (i), (k) as E wrote them, and the
Bitcoin clock's five lines beside them.

WHAT YOU PLACE:
1. The timestamp clock, rule T3: the stamp act's format in the
   Module's own words and CDDL, an act type of the clock's own
   (Development, rule 16; field 3): the server's publication of its
   log, a list of entries, each entry the act id stamped (or null,
   for a stamp over no act that the server signs for the reach, rule
   T7), the time in whole seconds, and the stamp's signature over
   that act id and time as rule T4 gives the proof; so that a reader
   handed the stamp act reads from it the stamps the reach needs,
   each checked by its own signature; what a stamp act whose entry
   lacks a signature, or whose signature does not check, is to this
   Module (the entry not read; the act still the server's
   publication); "in draft 2's form" leaves the text; S-B2 stays
   fallen and its file says this pass wrote the format.
2. Answer 6 (every bound key counts, as T10 corrected it against
   Identity) marked as standing on the lead's answer 2 of 14:59, with
   C's reason kept.
3. The Bitcoin clock's five lines naming the on-chain rail Module,
   each re-pointed to draft 4 and re-read against its words: the
   networks' numbers (draft 4's (a)); the canonical position ((i));
   the tweak: draft 4 tweaks the payee's key by a contract hash over
   the payment commitment and a nonce, under the Module's own tag,
   and the clock's batch root under the anchoring's: say again that
   the two are told apart by their tags, in draft 4's words; the
   chain followed ((g), as the clock's rule B5 reads it); "why six"
   ((k)). Where draft 4's words no longer say what the clock cites,
   the clock's line is rewritten to what draft 4 says, and the
   difference is a finding for DubPay's reread of E, not an edit of
   draft 4.
4. The two texts' headers: draft 5 and draft 6, this pass named,
   "a pass and not a rewrite", the ground unchanged; the README rows.
5. Nothing else moves: no rule renumbered, no expected answer of the
   56 cases changed; cases added for the stamp format only (a stamp
   act read for the reach; an entry whose signature does not check,
   not read; a null entry; an entry under a key the server's chain
   no longer counts, T10's case).

VECTORS, CHECKER, CITATIONS: from C's draft-2 files, every case kept
by id; the checker's first lines as C's with "draft 3"; the citations
script rerun against the pin, the anchoring cMIP's draft 1 and the
on-chain rail Module's draft 4 (its file name passed as an argument);
the lines in the report.

REPORT: reports/dubpay/wave-1/clocks/report-draft-3.md, short: what
was placed, by item; the checker's two lines and the citations line;
the stand-ins; "Findings for the cMIP's draft 2" and "Findings for
the MOR lead", if any, numbered; "Questions for the Dubsar Suite
lead", with leans; what the stranger's read of the anchoring set
should look at first. Marks: TRACED, COUNTED, INFERRED.

DECIDE NOTHING beyond the two answers, draft 4's words and the pin.
Quote his words exactly, typos kept, and never paraphrase them into a
rule.

CHECKS BEFORE YOU PUSH: every citation exists, by script; every
stand-in named has its file; every vector names a rule and every rule
has a vector; the checker reruns clean from a fresh copy and fails on
each mutant; no line ends in a space; nothing forbidden (below); only
modules/module-clock-timestamp-draft-5.md,
modules/module-bitcoin-clock-draft-6.md, the two README rows,
reports/dubpay/wave-1/clocks/ and tools/dubpay/wave-1/clocks/ on the
branch.

RULES THAT NEVER BEND. No private key, signing words or key file,
asked for, pasted or committed. Test identities only; regtest or
signet only; no real money. No onion address, raw server address,
port or access detail, and no address of any header service or stamp
server, test or not: a server is named by an identity hash's test
name, a network by its number. Never the author's personal name or
nicknames: write "Nobody, allegedly", in files, commits, the branch
and the pull request alike. Nothing from the hosts' folders; nothing
of the round's research copy. The licence of what you write is
README.md's (texts CC BY 4.0; the checker MIT or Apache 2.0). Built
on a draft, not a frozen core: each text says so in its first lines.

HAND-BACK. Commit as "Nobody, allegedly" where the environment lets
you set the author, and never under the personal name. Push the
branch claude/dubpay-w1-g-clocks-pass and open a draft pull request
into main titled "DubPay, wave 1 G: the two clock Modules, the stamp
format and the on-chain rail's draft 4 placed", its description three
lines at most, saying it is a pass for DubPay's reread and the lead's,
not to be merged by you. Never push to main, never merge, never touch
another branch. End your reply with the branch name, the commit, the
file paths, the two checker lines, the citations line and the pull
request link; do not paste the report into the reply: DubPay reads it
from the branch.
```
