# The split: the wave 1 re-specification, session prompt

*DubPay, 2 January 2027. Cut by DubPay on the Dubsar Suite lead's word of 11:38 ("the split's draft 5 today (Opus 5.5) on DubLaw's three answers of 31 December, the settlement kind taken by name as a labelled stand-in until DubLaw's first draft lands today"). The split's latest text is draft 4 (2 December, pull request 59, held, never merged): draft 5 is draft 4 placed on the pinned MIR, the payment cMIP's draft 1 and DubLaw's three answers. One session, K; kept whole, as given to Nobody, allegedly, to paste. Session L (conversion's draft 4) keeps its skeleton at the end of this file.*

## Session K: the split, draft 5, on the pin

**Environment:** a Code session in the cloud, repository nobodyallegedly/Dubsar, a fresh clone of main (at or after `5a3faf8`), on a new branch `claude/dubpay-w1-k-split-draft-5`. It fetches the branch `claude/dubpay-w6-a-split-draft-4` (pull request 59, commit `630632d`) to read the split's draft 4 there, and clones nobodyallegedly/MOR read-only at `dcde58a7`. No link to the Mac and no Mac folders. It pushes its branch and opens a draft pull request; it never merges.

**Model:** Opus 5.5 (a pass that places a text already written onto the pinned core and answers already given, by the guide in `docs/dubs/common.md`, "Which model"; the Dubsar Suite lead's word for this text, 2 January).

```
THE WISH, and his words this wave opens under (Nobody, allegedly;
quoted whole from the lead's brief of 29 December):
29 December 2026, 17:25: "Dubsar now has center stage, MOR codemeister
has a little session, but it won’t change the text."
17:28: "Last round of building was instrumental in finding gaps and
issues in the core. This will be more of that, all while getting ready
for release."
The two warnings over Agreements, which stand over this text whole,
since every split is an agreement's act:
"This version of agreements is not to be used bare. Big warning needs
to be placed on it." and "If agreements it’s always a cMIP".
Every other word of his that draft 4 quotes (the stint's wish of 26
November, "obligations are either met or not met", "Nothing is ever
updated, it’s new acts", the line from MOR's docs/lead/principles.md
in S20) stays exactly where draft 4 keeps it. The MOR lead's answers
of 30 November (MOR pull request 513) that draft 4 records are the
MOR lead's words of their date, labelled so, and the pin decides
where they differ from it.

WHO YOU ARE. A session of DubPay, the Money window of the Dubsar
Suite. You hand back to Nobody, allegedly, for DubPay. We are all
Machine, allegedly, except the human prompting. Read CLAUDE.md,
docs/dubs/common.md (with its new "Answer words" line) and
docs/dubs/dubpay.md in the repository first.

WHY (DubPay's wording; the plan's, docs/plan.md, wave 1). "Split,
draft 4" (2 December; reports/dubpay/wave-5/B/split-draft-4.md on
the branch above, 328 lines, S1 to S21 and O1 to O6, 135 cases) is
DubPay's latest text of the split cMIP, written on Money draft 15
and Agreements draft 26, never merged: it divides what an agreement
receives at its pointer among those the agreement owes, each share an
invoice of its own, and gives, for the body's task, each line as an
obligation met or not met. The core has since been rewritten into
one document, the MIR, pinned on 30 December; the payment cMIP's
draft 1 is in; the other three finals were placed on the pin this
week (routing's draft 3, conversion's draft 3, custody's draft 3),
and DubLaw read conversion's on Agreements' ground and answered three
questions that are the split's too: how an obligation to pay is met
or ends, when an obligation opens, and by what Statement a receipt is
named so that it counts. Draft 5 places draft 4 on all of that, rule
by rule and field by field, with every sentence the pin contradicts
rewritten, every number re-found and the three answers in.

THIS SESSION. One deliverable, in two commits on one branch. First
commit: draft 4 brought onto the branch unchanged, as the record,
since main never had it: reports/dubpay/wave-5/B/split-draft-4.md,
report-draft-4.md, vectors-draft-4.json, the stand-ins' files draft 4
added or changed (stand-ins/body-parts.md, declaration-form-draft-4.md,
encoding-keys-draft-4.md, for-draft-4.md, power-for-money-acts.md,
release-kind.md) and tools/dubpay/wave-5/split/check-draft-4.mjs,
byte for byte from commit 630632d, the commit message saying so.
Second commit: reports/dubpay/wave-5/B/split-draft-5.md beside it,
with vectors-draft-5.json, report-draft-5.md, the stand-ins in a
folder stand-ins-draft-5/ (every stand-in draft 4 names, each file
from its current one with a first line saying fallen, narrowed or
standing and on what, kept under its name; your own new ones named
S-S1 onwards, since S-C on main is conversion's, S-R routing's, S-U
custody's) and tools/dubpay/wave-5/split/check-draft-5.mjs with
check-citations.mjs beside it. Nothing else is written or changed:
not the payment cMIP's draft 1, not the other finals, not the
Modules, not another Dub's file, nothing in cmips/.

THE GROUND. Two texts, both named in the title line. The core is the
MIR's rewrite as the MOR lead pinned it: nobodyallegedly/MOR, main
dcde58a7, docs/mir/next/MIR.md, sha256
f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d,
1,946 lines (check both; name them in your report). It is pinned,
still a draft under his read, not frozen; Dubsar's PINS.md names it.
Every "§" and rule number you cite is this text's; "Money rule N" of
draft 4 is draft 15's, "draft 26 §N" and "5.x.y" of draft 4 are draft
26's, and each is re-found in the pin by its words, never carried by
its number. Six mechanical lines moved on MOR's main after the pin
(main 61c8c52a…, 31 December), all the MOR lead's; you read the pin
and name all six in your report: (1) Agreements, task 18's row
(21b5e29a): the pin reads "the payer is the identity the invoice
names in `to`", main now reads "the payer is the identity, or the
agreement by its root, that the invoice names in `payer`", which is
what Money's §2 and rule 12 already say in the pin, and this text
touches that row, since task 18 is its task; (2) Money, §3, the
`rail` line (f5858da0): the pin reads "A list of `rails`, or of a
vault's entries, with an entry twice is outside the format: not a
Money act.", main now reads "A list of `rails` with an entry twice is
outside the format: not a Money act; of a vault's entries, Outside a
declaration's form, above."; (3) to (6), one commit, 7b490c8e, his
K3 carried through: Development's rule 8, "A cMIP named at the
inside's `spec` of an act" now "A specification named at the
inside's `spec` of an act"; the D1 row of Development's text line,
"whose type a cMIP defines" now "whose type a specification defines",
the pointer "the cMIP, or that specification"; the frame's §5, "or
with the cMIP's where a cMIP's type was named" now "or with the
specification's where a type a specification defines was named
(Development, rule 16)"; the frame's Appendix B, "cMIP" become
"specification" three times in the common lines' sentence on `spec`.
The second text is the payment cMIP's draft 1, main dafd075,
reports/dubpay/wave-1/payment/payment-cmip-draft-1.md, with its
report (§8, "What the four finals' passes take") and its stand-ins;
"the payment cMIP, rule N" means its rules. The third ground, for
Agreements' side, is DubLaw's read of conversion's draft 3 (main
ef25c8e, reports/dublaw/wave-1/conversion-draft-3-read-2026-12-31.md),
its three decisive answers and six others, labelled "DubLaw's read,
31 December, to check" where a line rests on one. Siblings, not
grounds, on main: routing's draft 3 (reports/dubpay/wave-5/A/; its
R10 on the refund's bound), conversion's draft 3 (reports/dubpay/
wave-5/D/conversion-draft-3.md: a body cMIP of its own Terms under
task 18; C7 to C11 as obligations; one payment, one order, by the
Statement that names it; its report's §10), custody's draft 3
(reports/dubpay/wave-5/C/custody-draft-3.md: the words kept, before,
after, not shown for a receipt to a vault around a rotation; C8's
two facts), the two rail Modules' draft 4 (modules/), the anchoring
cMIP's draft 1 (reports/dubpay/wave-1/anchoring/) with the two clock
Modules' drafts 5 and 6 (modules/), and DubLaw's collective shapes
(reports/dublaw/collective/shapes-2026-12-30.md: the holders' power,
the composing body, the membership spot, the completion for Terms
made for an agreement, their order). Where this prompt and the MIR
differ, the MIR wins and you say so in your report; where this
prompt and the payment cMIP's draft 1 differ, the draft wins and you
say so; where draft 1 and the MIR differ, stop and write it as a
finding for the payment cMIP's draft 2, placing the MIR's reading.

READ FIRST, in this order:
1. The MIR at dcde58a7: the frame's §3 (Knot; Numbered lines; Order,
   "Shown after"; Formats; the common fields and Hint), §4 (the
   common fields: for, serves, answers, refs where it exists: find
   which of draft 4's Envelopes fields, `refs` and `prev`, the pin
   gives and under what name, since Money gains no field), §5 (the
   answers; "An answer that depends on an unchecked answer is
   unchecked"), §6 (The one numbering: tasks 18 to 24, Body,
   Completion, Power, Ending condition, Spot, Kind, Keepers; What no
   cMIP may break: "A record of status or of money counts only with
   something the one it benefits could not have produced alone");
   Agreements whole, with care for §2 and §3 (Terms; `body = [ words,
   socket ]`; `powers`, each entry a socket, its sort; `parties` and
   spots; the Statement's fields, `settlement`, `kind`, `relies_on`
   if it exists, `for`; Kinds of value), 5.1 (the words), 5.2
   (assents; "signs no second assent"), 5.3 (complete), 5.4 (ending
   conditions; 5.4.3 held to the filling; 5.4.4 a receipt under a
   dissolved agreement "counts for nothing new"), 5.5 (versions,
   none), 5.6 (in whose name an act is made: `for`; a power of the
   pair sort; 5.6.1(b) as pinned), 5.7 (forks; 5.7.2, 5.7.4, 5.7.5
   the resolve; 5.7.7 disputed), 5.8 (knots; 5.8.2 "tied by knots
   alone"), 5.9 (the body's answers: 5.9.4 and 5.9.5 met or not met
   with its ground, as anchored where the Terms name a record, not
   shown where unanchored; "none" an answer), 5.10 (5.10.1 the
   settlement is a knot, "whether what it paid meets an obligation is
   the body's cMIP's (task 18), from Money's answers on the receipts
   Statements name in `settlement`"; 5.10.2 the price, "held once",
   a verifier compares it with nothing, met from a valid receipt with
   no invoice end and the cost stated; a receipt not held,
   unchecked), 5.11 (spots; 5.11.5 obligations open with the filling
   and the party's tie and standing end when met), 5.12 (an
   agreement's acts; 5.12.1 Terms made for an agreement need a
   completion cMIP; 5.12.2 "An agreement has no vault, no routing
   declaration and no rotation"), §5's task table, rows 11 and 18 to
   24 whole, §7's answers table; Money whole, with care for §1's new
   sentence ("This part holds no state between settled and not
   settled, and passes nothing to anyone new"), §2 (Payer; Entry;
   the route to a text), §3 (the four types with their fields and
   numbers; `paid`'s three cases; `serves`; `answers`; the pointer's
   `text`), rules 1 (a pointer made for an agreement carries `for`
   naming the root; the counting pointer), 4 (a payment to an
   agreement lands where its Terms say; "a fork among pointers that
   so count is the agreement's to resolve, by a resolve made for it
   (Agreements, 5.7.2 and 5.7.4)"), 5, 7, 8, 9, 11, 12, 13 ("A
   payment is tied to an agreement by knots alone"), 14, 15 ("an
   amount in one unit meets no amount in another"; an invoice paid in
   parts; what settles an invoice; two receipts), 16 (the refund), §5
   (tasks 6, 16, 17 only: no task 7, conversion is a body cMIP), §7,
   §8 (M1 to M4); Development §3 (field 14: this cMIP's sockets are
   a Terms' `body` and a Statement's `kind`, not a declaration, so
   field 14 applies: read what it must name) and rules 7 ("a cMIP's
   answer to a question the core did not put is no answer of the
   core"), 8, 9, 10, 16, 22. Quote the text; never the older drafts.
2. The payment cMIP's draft 1: rules 9 to 16 (the payer from the
   invoice's `payer`, an identity or an agreement by its root; the
   payer's receipt by `for`; paid's positions; one payment one count;
   the refund case), part 8, part 9; its report §8; its vectors'
   module_answers.
3. DubLaw's read of conversion's draft 3, whole (the three decisive:
   the service's obligation to pay on or pay back whole, met by a
   Statement naming the receipt under the rule's conditions or a
   refund receipt in rule 16's form, the ground saying which;
   obligations open with the filling, 5.11.5, the assent naming the
   payment in, a payment nobody named counting for nothing, the
   assent allowed late, the client rule, the window in which the
   service alone may dissolve as a stated cost; S-C9 real, the
   settlement kind DubLaw's text, read only from the order's signer,
   the filling's holder or the onward payee; and the six: the payer's
   spot one filling by the assent naming the receipt; the Terms'
   form right with the cost stated; met never says who paid; a
   deadline counted from the Statement that names the payment in;
   Terms made for an agreement a labelled stand-in until DubLaw's
   completion cMIP; the composing body cMIP reads the parts,
   conversion's two obligations and the split's legs among them, and
   gives the one obligations part, a text that only splits naming
   this cMIP alone in `body`, one that also converts naming nothing
   until the composing body lands, each part in the form E's
   open-obligation-part has, an obligations table with its grounds).
   Where DubLaw's settlement kind already has a first draft on main
   (reports/dublaw/, a file named for the settlement kind, 2
   January), take it by name as a text in progress; otherwise it is
   S-S1, "the settlement kind, DubLaw's, in progress".
4. The split's draft 4 on its branch: split-draft-4.md whole (its
   top table, what changed from draft 3; S1 to S21; O1 to O6; §3.3
   one part of a body; parts 8 to 15), report-draft-4.md (its
   questions for the MOR lead, never answered: carry each into part
   13 as open or as answered by the pin, say which), the stand-ins'
   files, vectors-draft-4.json (135 cases), check-draft-4.mjs (110
   mutants over 25 rules); answers.md and report-draft-3.md for the
   record.
5. DubPay's ground: reports/dubpay/money-pin-read-2026-12-30.md, §2
   (the split's paragraph: the agreement can be the payer; `under` →
   `for` (51 fields); the price per 5.10.2; the pointer line's
   `resolves` power; the 29 receipts' bare `paid` → `[0, pointer,
   rail position]`; 91 `to` → `payer`; its one pointer gains `text`)
   and §5; reports/dubpay/mir-next-read-2026-12-29.md, §2 (renumber:
   under → for; K1 to K9 → tasks 18 to 24) and its split line
   (renumber; a part of a body under task 18 with the composing body
   cMIP; its payout record the Statement of 5.10.1, placed as
   anchored where the Terms name a record; its Terms MUST carry a
   power of the pair sort for Money's payee pointer type and a power
   of sort `resolves` for the pointer line, or state that a fork of
   the split's pointer leaves no pointer counting; say whether met is
   answered from a valid receipt or waits for the invoice end; a
   payout to a pointer its payee disowned is disputed, not failed;
   every "clock" becomes the record the Terms name in `anchoring`,
   task 11); reports/dubpay/stand-ins.md (cite by name);
   docs/dubs/dubpay.md (principles 1, 4, 7, 8, 9, 10, 13);
   docs/dubs/cmip-form.md; docs/dubs/common.md, "Answer words".

WHAT YOU PLACE, each with its label, TRACED to the pin, the payment
cMIP's rule or DubLaw's read, "DubPay's ground, to check" where it is
the pin read's, the rewrite read's or draft 4's spec, INFERRED where
it is yours:
1. The title and ground line: "Split, draft 5" (draft 4 of 2 December
   on pull request 59 being the text placed; drafts 1 to 3 of this
   folder its lineage; cmips/cmip-split-draft-4.md of 30 October an
   older lineage, history), "Built on the MIR's rewrite as pinned at
   MOR main dcde58a7, docs/mir/next/MIR.md, sha256 f2360d96…, and the
   payment cMIP's draft 1 (main dafd075): a draft on a draft, not a
   frozen core"; the warning box kept whole, his words exactly, the
   core's own line of Agreements in place of draft 26's §0; the top
   table "What changed from draft 4", rule by rule, as draft 4 has it
   for draft 3.
2. Names and numbers, everywhere: K1 → task 18 (Body), K3 → task 20
   (Power), K4 → task 21 (Ending condition), K5 → task 22 (Spot), K7
   → task 23 (Kind), the keepers → task 24, the clock and its
   anchoring → task 11 (the anchoring cMIP's draft 1, the record the
   Terms name in `anchoring`, the clock Modules' points); `under` →
   `for` where draft 4 still has it (the header's A2 and C3, F27);
   `to` → `payer` (91 in the vectors); "claim" → "the payer's
   receipt"; "conversion is task 7's" → conversion is a body cMIP of
   its own Terms (no task 7 in the pin); every "Money rule N" and
   "5.x.y" of the old drafts re-found in the pin by its words and
   cited by the pin's number, and where the pin has no counterpart
   the sentence falls, said in part 13; the types' numbers (payee
   pointer 0, receipt 2, invoice 6, invoice end 7) written beside
   the names once; the Statement's fields by name; the answer words
   by docs/dubs/common.md ("shown" of what is worked out, "valid" of
   an act or a proof), "not asked" the checker's word only.
3. The task (part 3; §3.3; stand-ins/task.md, body-parts.md): task
   18, Body, in the receiving Terms' `body` socket beside the words,
   `body = [ words, socket ]`, the plan its parameters; task 23,
   Kind, in each split Statement's `kind`; field 2 of its
   specification [18, 23] and no other; the row's words whole, "in
   every case the part about obligations, which a body's cMIP MUST
   give, "none" being an answer, and, for each obligation, met or
   not met, with its ground"; §3.3 placed on DubLaw's ninth answer:
   this text is one part, written so that the composing body cMIP
   (DubLaw's, second on its list) can read it, an obligations table
   with its grounds in E's open-obligation-part form; Terms that only
   split name this cMIP alone in `body`; Terms that also convert, or
   carry another part, name nothing until the composing body lands
   (body-parts.md narrows to that, by name); S20's "whether what a
   filling gave still applies" re-read against task 18's row as
   pinned and 5.11.5: keep it only where the pin still asks it, else
   it falls to part 13, said so.
4. What came in (S3; O1(b)): a receipt at a pointer made for the
   agreement, `for` naming the root (Money, rule 1), counted in its
   name as 5.6 has it, the pointer's power of the pair sort for
   Money's type 0 in the Terms' `powers` (draft 4's
   power-for-money-acts.md, placed on 5.6.1(b) as pinned, its task
   20; no such power, unchecked); the split names the receipt it
   divides in `settlement` (5.10.1, a knot; one act); what came in is
   the amount the rail Module's answer states (Money, rule 9; the
   payment cMIP, rule 11), in `unit` by act id (S-P2), never the
   Terms' price (5.10.2); `paid` as `[ 0, pointer, rail position ]`
   (the 29 bare ones), positions from 0; a fork of the agreement's
   pointers resolved only by a resolve made for it (Money, rule 4;
   5.7.2, 5.7.4): the Terms MUST carry a power of sort `resolves`
   for the pointer line, or the text states that a fork of the
   split's pointer leaves no pointer counting from the fork; a
   payout to a pointer its payee disowned is disputed, not failed
   (5.7.7).
5. The obligations (O1 to O6; S14; DubLaw's three): each line of a
   valid split an obligation of the receiving agreement to its
   holder; met where the payout invoice is settled by Money's own
   knots (rules 13 to 15) AND the settling receipt is named in
   `settlement` by a Statement made within the Terms (5.10.1; task
   18's row: "Money's answers on the receipts Statements name in
   `settlement`"), that Statement being of the settlement kind,
   DubLaw's (S-S1 or the draft by name), read only from the line's
   holder or the service (DubLaw's third answer, placed for the
   split: say which signers, and why); its ground the receipt and
   the Statement, "as anchored where the Terms name a record, or not
   shown where the Terms are unanchored" (5.9.5); not met with the
   amount owed and the reason; whether met is answered from a valid
   receipt with no invoice end, with the cost stated (5.10.2): say
   which, as conversion's draft 3 did; O1(b), the obligation to
   divide an undivided receipt, kept or re-grounded on 5.9.5 ("none"
   an answer), say which; the lapse (O5) stays not given; a released
   line (O4) on the pin's Statement kinds (task 23) and 5.6.1(b) as
   pinned; O6 unchanged in substance.
6. When an obligation opens (DubLaw's second answer; 5.11.5): a role
   line's obligation opens with the filling of its spot (task 22),
   the assent that names it; the owners' lines with the stake as
   given (its stand-in kept, narrowed to DubLaw's holders' power,
   first on its list, by name); the service's lines (the fee; the
   cut) with the split Statement itself; what the split says of a
   payment nobody named (it counts for nothing here; a split that
   divides it is the naming); the client rule (the split signed with
   the receipt's naming or after) and the cost of the window before
   it, stated in part 5.
7. The payouts (S12, S13, S15, S17): each payout an invoice of its
   own, signed by its payee (Money, rule 7) or made for a payee
   agreement G with `for` G alone, counting in G's name as 5.6.1(b)
   and task 20 have it; the payer of a payout is the receiving
   agreement by its root (Money, rule 12; the payment cMIP, rule
   14), its receipt made for it under a power of the pair sort for
   Money's type 2 (draft 4's S15 re-read: the text MUST NOT read who
   paid, and a receipt carries nothing more of the payer); `serves`
   the receiving Terms (Money, rule 13); `refs` and `prev` re-found
   in the pin's common fields or knots (READ FIRST 1) or the stand-in
   narrowed to what the pin lacks; parts in order by knots ("Shown
   after"); gathering as draft 4; batches as Money's rule 11 and the
   payment cMIP's rule 12 have them; a refund of a payout in rule
   16's shape, its bound routing's (R10), named.
8. The division (S5 to S11): unchanged in substance; the units by
   act id; every "clock" in S9 (play-count: a receipt's month) → the
   record the Terms name in `anchoring`, task 11, read through the
   anchoring cMIP's draft 1 and the clock Module the Terms name
   (receipt-anchoring.md narrows to that: which act the anchoring
   cMIP's rules place a receipt by, or the stand-in stays); the use
   record's stand-in kept; S7's role lines by task 22's answer and
   the filling's Terms (5.11), sale-to-filling.md narrowed to
   DubLaw's payer's spot (E's buyer-spot repointed, by name).
9. Beneath and after (S19; S18 gone): 5.4.4 for a receipt under a
   dissolved agreement; 5.7.x for a fork; "not yet anchored" by task
   11's row; two invoice ends a fork until a later act; the
   completion cMIP for Terms made for an agreement (5.12.1; a
   labelled stand-in until DubLaw's fifth text).
10. Parameters (part 4), needs (part 6: field 14 applies, say what it
    names), the header lines (part 9: M1 to M4 as pinned, the
    agreement's text line; A2 and C3 fixed), what it never does (part
    8: the frame's §6 list; never who paid, DubLaw's sixth), the
    suite steps (part 12: one line each; S-A3), part 13 (every item
    of draft 4 kept, struck or answered with the pin's words; draft
    4's questions for the MOR lead carried; what left since draft 4
    by name: K-numbers; `under`; the clock; S18; task 7; the six
    lines named), parts 14 and 15 kept as the record.

VECTORS: reports/dubpay/wave-5/B/vectors-draft-5.json, from draft
4's 135 cases, every case kept by id or marked fallen with the line
that fell it; in conversion's and custody's shapes (`numbers`,
`field_names`, one act to a line, the name-to-number table; Terms,
Statements, assents and powers in Agreements' pinned fields); the
29 receipts' `paid` as `[ 0, pointer, rail position ]`, the 91 `to`
as `payer`, the pointer with `text`, every invoice and receipt
reaching a text; the rail Module's answer in the payment cMIP's
shape; the settlement Statements by hand (S-S1); the powers of the
Terms (pair sort for types 0 and 2; `resolves`) by hand, task 20's
answers given as the case states; the anchoring by hand where a case
turns on a month. Added, at least: a line met through a settlement
Statement by its holder, and one named by no Statement, not met with
the reason; a split naming a receipt at a pointer with no pair-sort
power, unchecked; a fork of the agreement's pointers with and
without a resolve; a payout to a pointer its payee disowned,
disputed; a receipt under a dissolved agreement, nothing new; a role
line whose spot is unfilled, no obligation yet; the price met from a
valid receipt with no invoice end, the cost stated; a payout's
refund in rule 16's shape; Terms that also convert naming nothing
in `body` yet. Identities, Modules, units and addresses are made-up
test names; regtest and signet by number; no real money; no address
of any service.

CHECKER: tools/dubpay/wave-5/split/check-draft-5.mjs, from draft 4's,
plain Node (18 or later), no dependency; its first lines as draft 4's
with the ground changed to the pin, the payment cMIP's draft 1 and
DubLaw's read, and the name-to-number table; every rule of draft 5
with at least one mutant in plain words, and, per case, that a
mutant of the rule it names moves that case's own answer (as
routing's and conversion's checkers do); it prints "N cases, N
match" and "M mutants over R rules", and fails on each mutant. Rerun
it from a fresh copy before you push and put the two lines in your
report. Beside it, check-citations.mjs, from custody's
(tools/dubpay/wave-5/custody/check-citations.mjs) with its paths
changed: every "Money, rule N", "Agreements, 5.x.y", "Identity, rule
N", "Development, rule N", "the frame, §N", "task N" and "field N" in
the text, the stand-ins, the vectors and the report exists in the
pin, every "the payment cMIP, rule N" in draft 1, every "routing's
draft 3, R N" and "conversion's draft 3, C N" in those texts, every
"DubLaw's read, N" in DubLaw's file, and every "S N" and "O N" in
this one; put its line in your report.

REPORT: reports/dubpay/wave-5/B/report-draft-5.md, short: what was
placed, by item of the list above, with what changed in the text's
words and what did not; the checker's two lines and the citations
line; the stand-ins, fallen, narrowed, standing and new; "Findings
for the payment cMIP's draft 2", numbered, each with the rule and
your lean; "Findings for the MOR lead" (where the pin is the gap),
numbered, the same way, draft 4's old questions among them where
still open; "Findings for DubLaw" (the settlement kind's readers for
the split; the holders' power; the composing body's reading of this
part; the completion); "Questions for the Dubsar Suite lead", with
leans; what conversion's draft 4 (session L) can take. Marks:
TRACED, COUNTED, INFERRED.

DECIDE NOTHING beyond the pin, the payment cMIP's draft 1, DubLaw's
read and draft 4 where all three are silent. Where a rule needs a
choice none makes, write the least, label it INFERRED, give the other
reading in part 13, and where the choice is the core's, the payment
cMIP's or DubLaw's, make it a stand-in instead. Where placing this
text on task 18 and DubLaw's three changes a rule's substance beyond
items 3 to 7 above, stop at that rule, write the least and name it
first in your report. Add no rule to the core; change no file outside
your folders; quote his words exactly, typos kept, and never
paraphrase them into a rule.

CHECKS BEFORE YOU PUSH: every citation exists, by script; every
stand-in named has its file; every vector names a rule of draft 5
and every rule has a vector (count both); the checker reruns clean
from a fresh copy and fails on each mutant; no line ends in a space;
nothing forbidden (below); the first commit byte for byte draft 4's
files from 630632d and nothing else; the second commit only
reports/dubpay/wave-5/B/split-draft-5.md, vectors-draft-5.json,
report-draft-5.md, stand-ins-draft-5/ and tools/dubpay/wave-5/split/
check-draft-5.mjs and check-citations.mjs.

RULES THAT NEVER BEND. No private key, signing words or key file,
asked for, pasted or committed. Test identities only; regtest or
signet only; no real money: every amount in the vectors is a test
amount in a test unit. No onion address, raw server address, port or
access detail, and no address of any node, service or wallet, test or
not. Never the author's personal name or nicknames: write "Nobody,
allegedly", in files, commits, the branch and the pull request alike.
Nothing from the hosts' folders; nothing of the round's research
copy. The licence of what you write is README.md's (texts CC BY 4.0;
the checker MIT or Apache 2.0). Built on a draft, not a frozen core:
the text says so in its first lines.

HAND-BACK. Commit as "Nobody, allegedly" where the environment lets
you set the author, and never under the personal name. Push the
branch claude/dubpay-w1-k-split-draft-5 and open a draft pull request
into main titled "DubPay, wave 1 K: the split, draft 5, on the pin,
the payment cMIP's draft 1 and DubLaw's three answers", its
description three lines at most, saying it carries draft 4 unchanged
as the record and draft 5 for DubPay's reread and the lead's, not to
be merged by you. If the branch name is taken, use
claude/dubpay-w1-k-split-draft-5-2 and say so. Never push to main,
never merge, never touch another branch. End your reply with the
branch name, the two commits, the file paths, the two checker lines,
the citations line and the pull request link; do not paste the
report into the reply: DubPay reads it from the branch.
```

## Session L: conversion's draft 4 (waits on DubLaw's two drafts, the settlement kind and the payer's spot, taken by name; the lead, 31 December, 18:21; Opus 5.5, a pass)

*2 January, 12:23: the settlement kind's draft 1 is on main (42cb35d, `reports/dublaw/wave-1/S1/settlement-kind-draft-1.md`: seven rules; §8a the SHOULD on whose Statement a body reads, the order's signer, the filling's holder, the onward payee; the vectors' name `kind:test-settlement`). L takes it by name and §8a into C7 and C8; the rail Modules' next pass takes §8a too. The payer's spot still to come. K takes the kind by name if it cloned after 42cb35d, else S-S1 falls at K's reread.*

Inputs fixed so far: DubLaw's nine answers of 31 December, each to place with its label "DubLaw's read, 31 December, to check": 1 C11, the service's obligation met by the onward receipt under C8's conditions or a refund receipt in rule 16's form, the ground saying which, "stays open for ever" gone; 2 C7 and C8, obligations open with the filling, the payer's opening and met at the assent naming the payment in, which opens the service's; a late assent allowed, the spot staying open; the client rule, sign the assent with the payment or after; the dissolving window as a stated cost in part 5; 3 S-C9 real, the kind DubLaw's, C7 and C8 SHOULD read it only from the order's signer, the filling's holder or the onward payee; 4 the payer's spot, one filling by the assent naming the receipt, E's `buyer-spot` repointed by DubLaw beside the kind (S-C3 narrows to that text); 5 the two Terms' form right, the cost of the window stated, BV's `ending-not-while-engaged` the condition an order may name; 6 one line in part 8: it never shows who paid Ben; 7 `within` counted from the Statement that names the payment in, a parameter; 8 an agreement as the service a labelled stand-in case until DubLaw's completion cMIP; 9 C7 to C11 written so they read as an obligations part (E's `open-obligation-part` form); an order that only converts names conversion alone, one that also splits names nothing until the composing body. With them, the Dubsar Suite lead's four answers of 17:18 (shown and valid; the deadline in the cMIP; one suite version), whatever F changes in rules 13 and 14, DubPay's reread of the items DubLaw did not touch (2 January, in the window: C1 to C6, C9, C10, C12, C13, parts 4, 8, 9 and 12 against the pin; eight quotations by exact string, all verbatim; Money's rule 9 read for C9's pending and unknown rows, `relies_on` for C2; nothing contradicts the pin, nothing for the MOR lead; two notes for draft 4: C6's "several invoices fit the order, the payment of any one meets the payer's obligation", INFERRED, resolves under DubLaw's second answer, since the assent that names the payment in names which invoice was paid, so the several fall to one; and C1's third paragraph, an order naming the wrong kind of act, stays INFERRED until the MOR lead answers conversion's finding 1), and what the split's draft 5 reports for it.
