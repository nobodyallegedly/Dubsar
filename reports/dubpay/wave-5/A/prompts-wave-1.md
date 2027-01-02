# Routing: the wave 1 pass, session prompt

*DubPay, 30 December 2026. Cut by DubPay on the Dubsar Suite lead's word of 17:22 ("Routing's pass tonight, Opus 5.5, beside E; conversion's after it. They rest on draft 1 and the pin, as you say; name both, and the two mechanical lines."), his word of 17:19 lifting the one-pass-a-day wait ("We have holiday budget (double tokens until the 4th) no need to wait tomorrow"). One session, H; kept whole, as given to Nobody, allegedly, to paste, with the Dubsar Suite lead's two corrections of 17:36 placed in items 8 and 11 (the refund bounded by the payer's routing cMIP, rule 16's second half; an agreement payee's routing set by its Terms, rule 4).*

## Session H: the routing cMIP, draft 3, on the pin and the payment cMIP's draft 1

**Environment:** a Code session in the cloud, repository nobodyallegedly/Dubsar, a fresh clone of main (at or after `dafd075`), on a new branch `claude/dubpay-w1-h-routing-pass`. It clones nobodyallegedly/MOR read-only at `dcde58a7`. No link to the Mac and no Mac folders. It pushes its branch and opens a draft pull request; it never merges.

**Model:** Opus 5.5 (a pass that places a text already written onto the pinned core and answers already given, by the guide in `docs/dubs/common.md`, "Which model").

```
THE WISH, and his words this wave opens under (Nobody, allegedly;
quoted whole from the lead's brief of 29 December):
29 December 2026, 17:25: "Dubsar now has center stage, MOR codemeister
has a little session, but it won’t change the text."
17:28: "Last round of building was instrumental in finding gaps and
issues in the core. This will be more of that, all while getting ready
for release."
The two warnings over Agreements, which stand over this text
wherever a receipt counts in an agreement:
"This version of agreements is not to be used bare. Big warning needs
to be placed on it." and "If agreements it’s always a cMIP".
On the two pots, as draft 2 quotes him (29 November): keep the quote
exactly as draft 2 carries it, and nothing of it paraphrased.

WHO YOU ARE. A session of DubPay, the Money window of the Dubsar
Suite. You hand back to Nobody, allegedly, for DubPay. We are all
Machine, allegedly, except the human prompting. Read CLAUDE.md,
docs/dubs/common.md and docs/dubs/dubpay.md in the repository first.

WHY (DubPay's wording; the plan's, docs/plan.md, wave 1). "Routing by
unit limits", draft 2 (reports/dubpay/wave-5/A/routing-draft-2.md,
30 November), is DubPay's final of the routing cMIP, task 16, written
on Money draft 15 and Agreements draft 26. The core has since been
rewritten into one document, the MIR, pinned on 30 December with
Money's bytes in it, and the payment cMIP's draft 1 is in, fixing
how a receipt names its entry, who the payer is, what a rail
Module's answer states and how a refund is read. Nothing in routing's
answers is known to change (DubPay's pin read, §2: INFERRED); its
text and vectors must be placed on the new text, rule by rule and
field by field, with every sentence the pin contradicts rewritten
and every number re-found. This is that pass: draft 3.

THIS SESSION. One deliverable: reports/dubpay/wave-5/A/
routing-draft-3.md beside draft 2 (drafts 1 and 2 stay), with
vectors-draft-3.json, report-draft-3.md, the stand-ins S-R1 to S-R10
updated in place (fallen ones marked fallen in their first line,
kept for the record) and the checker tools/dubpay/wave-5/routing/
check-draft-3.mjs with check-citations.mjs beside it. Nothing else
is written or changed: not the payment cMIP's draft 1, not the other
finals, not the Modules, not another Dub's file.

THE GROUND. Two texts, both named in the title line. The core is the
MIR's rewrite as the MOR lead pinned it: nobodyallegedly/MOR, main
dcde58a7, docs/mir/next/MIR.md, sha256
f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d,
1,946 lines (check both; name them in your report). It is pinned,
still a draft under his read, not frozen; Dubsar's PINS.md names it.
Every "§" and rule number you cite is this text's; "Money rule N" of
draft 2 is draft 15's and is re-found in the pin by its words, never
carried by its number. Two mechanical lines moved on MOR's main after
the pin, by the MOR lead; you read the pin, and you name both in your
report, the second where routing touches it: (1) Agreements, task
18's row (21b5e29a, 15:07): the pin reads "the payer is the identity
the invoice names in `to`", main now reads "the payer is the
identity, or the agreement by its root, that the invoice names in
`payer`", which is what Money's §2 and rule 12 already say in the
pin, so read the row as main has it; (2) Money, §2, the `rail` line
(f5858da0, 15:14): the pin reads "A list of `rails`, or of a vault's
entries, with an entry twice is outside the format: not a Money
act.", main now reads "A list of `rails` with an entry twice is
outside the format: not a Money act; of a vault's entries, Outside a
declaration's form, above.": a pointer's rails twice is the format's,
a vault's entry twice is the declaration's, read as none from that
chain act on; routing's uniqueness cases follow the main wording, and
the text says that it does and why. The second text is the payment
cMIP's draft 1, main dafd075, reports/dubpay/wave-1/payment/
payment-cmip-draft-1.md, with its report (§8, "What the four finals'
passes take": the payer; paid's positions; the unit line; the refund
case) and its stand-ins; "the payment cMIP, rule N" means its rules.
Where this prompt and the MIR differ, the MIR wins and you say so in
your report; where this prompt and the payment cMIP's draft 1
differ, the draft wins and you say so; where draft 1 and the MIR
differ, stop and write it as a finding for the payment cMIP's draft
2, placing the MIR's reading.

READ FIRST, in this order:
1. The MIR at dcde58a7: Money whole, with care for §2 (Payer; Entry;
   the Routing declaration; Rail Module), §3 (the declarations'
   table, the routing declaration kind 2 as `[ routing, params ]`,
   "with no map around it"; "Outside a declaration's form", a value
   read as none; vault-entry; rail; paid's three cases; the four
   types with their fields; the route to a text), rules 1, 3 (and
   its client conformance), 4, 5 (all three conditions answer not
   valid; the unit condition), 9, 11, 12, 15 ("an amount in one unit
   meets no amount in another"), 16 (the refund: "conditions (a) and
   (b) are met by the route, and (c) does not apply"), §5 (task 16's
   row: "Asked through the routing declaration of the payee's
   identity chain"; accepts "the declaration's parameters and the
   bytes the payer sees: the amount and its unit, the rail, the
   invoice and what it serves; nothing a payer cannot see"; produces
   "one entry of the payee's pointer or vault"; the socket empty, the
   flow by default; the cMIP not held, unchecked), §7, §8 (M1 to M4);
   the frame's §4 (the common fields; for), §5 (the answers; not
   asked is not among them), §6; Development §3 (field 14's last
   sentence: "A cMIP whose socket is a declaration (Money, tasks 16
   and 17) does not carry field 14: a declaration has no numbered
   fields, and what such a cMIP needs is in its parameters, in its
   own form") and rules 5, 8, 9, 10; Agreements 5.12.1 and 5.12.2 (an
   agreement's acts), the task table's row 18. Quote the text; never
   the older drafts.
2. The payment cMIP's draft 1: rules 2, 9, 10 (the entry resolved
   to bytes; positions from 0, displayed from 1), 11, 12, 14 (the
   payer; the payer's receipt; a receipt made for an agreement; no
   payer in MOR), 15 (the refund case), 16 (what it never answers:
   "where to pay (task 16)" is this cMIP's); its report, §8; its
   vectors' module_answers (the shape a rail Module's answer takes in
   test form: word, fingerprint, trusted party or none, amount as
   [ unit, value ], entry as bytes, payment).
3. The routing texts as they stand: routing-draft-2.md whole,
   answers.md (the stranger's findings answered: what draft 2 settled
   and why), report-draft-2.md, the ten stand-ins, vectors-draft-2.json
   (40 cases), check-draft-2.mjs (its mutants, in plain words).
4. DubPay's ground: reports/dubpay/money-pin-read-2026-12-30.md, §1
   and §2 (routing's paragraph: the list this pass places, with its
   counts), §5; reports/dubpay/mir-next-read-2026-12-29.md, §2 (the
   renumbering: under → for; K-numbers → tasks 18 to 24; Money's and
   Agreements' numbers) and its routing line ("stands; renumber;
   write rule 3's new client conformance into its client section ...
   its 'as the chain stood' line keeps rule 5, now with no anchoring
   behind it"); reports/dubpay/money-encoding-read-2026-12-29.md
   (the vectors' shapes); reports/dubpay/stand-ins.md (the Money
   rows; cite by name); docs/dubs/dubpay.md (principles 1, 4, 7, 8,
   9, 10, 13).

WHAT YOU PLACE, each with its label, TRACED to the pin or the
payment cMIP's rule, "DubPay's ground, to check" where it is the pin
read's or the rewrite read's, INFERRED where it is yours:
1. The title and ground line: "Routing by unit limits, draft 3",
   "Built on the MIR's rewrite as pinned at MOR main dcde58a7,
   docs/mir/next/MIR.md, sha256 f2360d96…, and the payment cMIP's
   draft 1 (main dafd075): a draft on a draft, not a frozen core";
   the warning box kept whole, his words exactly.
2. Names and numbers, everywhere: `to` → `payer`; `under` → `for`;
   "claim" → "the payer's receipt"; every "Money rule N" and
   "Agreements rule N" of drafts 15 and 26 re-found in the pin by its
   words and cited by the pin's number or 5.x.y, and where the pin
   has no counterpart the sentence falls, said in part 13; K-numbers
   → tasks 18 to 24; the types' numbers (payee pointer 0, receipt 2,
   invoice 6, invoice end 7) and the declarations' kinds (vault 0,
   routing 2, custody 3) written beside the names once, in part 3.
3. The socket (part 3; part 4): the routing declaration is
   `[ routing, params ]`, kind 2 of Money's fingerprint, carried by a
   genesis or a rotation, made and changed by the chain key alone, no
   `for`; a value outside its form (not two items, or the first not a
   hash) is read as none, the payee having no routing declaration
   until a later chain act, and "what the parameters hold is never
   outside the form, since only the cMIP reads them": so R2's grammar
   is this cMIP's own answer on its parameters, never a fault of the
   chain act; S-R1 falls; S-R2 (the parameters' keys) is re-read on
   the encoding (deterministic CBOR; the frame, §3) and falls or
   narrows, say which.
4. Needs (part 6): no field 14, on Development's sentence quoted
   whole; what this cMIP needs is in its parameters, in its own form;
   the part rewritten on that, short.
5. What it reads (R1) and who asks (R12): task 16's accepts, word
   for word, "nothing a payer cannot see"; the question form in the
   vectors is the accepts (the amount and its unit, the rail, the
   invoice and what it serves) and nothing else; the socket empty →
   the flow by default, Money's rule 3, this cMIP not asked; the cMIP
   named not held → unchecked for the entry.
6. Rule 3's client conformance, into the client section (part 9 or
   where draft 2 keeps it): the payer's client works out the entry
   before it pays, on a request rail and a push rail alike, from the
   pointer, vault and routing declaration as the chain stands, and
   pays there and nowhere else; what it says where it cannot run the
   cMIP (S-R10's "telling the payer" re-read here; the words of the
   pin's client conformance, quoted).
7. The payer (R10 to R12; part 7): read from the invoice's `payer`,
   an identity or an agreement by its root (Money, rule 12; the
   payment cMIP, rule 14); the payer's receipt told by its signer or
   by `for` where the payer is an agreement, Agreements' answer named
   and waited on; where the invoice names no `payer`, or the receipt
   answers none, no payer in MOR and no rule that reads the payer
   applies (Money, rule 12).
8. The refund route (R10; R11's mention; S-R5, S-R10): Money's rule
   16 as pinned, its sentence quoted whole: "A payment to a refund
   route is read by rule 5 as if the payer had named the route as its
   own entry, the payer standing, for the refund, as payee of the
   refund: conditions (a) and (b) are met by the route, and (c) does
   not apply, the routing answer of rule 3 not bounding it; whether
   anything bounds it is the payer's routing cMIP's (task 16)." So a
   routing cMIP is asked of a refund, a different question (the
   Dubsar Suite lead, 30 December, 17:36, to check): not which entry,
   but whether its limits bound a refund to the route the payer's
   receipt names. R10 is re-grounded on that sentence, one rule with
   its case and its stand-in, and does not fall. DubPay's lean, to
   check, as the answer: the chain read is the payer's, the payer
   standing as payee of the refund; the route the payer's receipt
   names stands as the flow's entry for the refund; the amount
   compared is the refund's, in its unit (R4), against the payer's
   limits (R3); within the limit the refund lands on the route;
   above it, in the payer's vault, the first entry of the payer's
   vault whose unit is the refund's and whose rail Module is the
   route's (R7), and where the payer's vault has none, fail closed
   (R8); where the payer's chain holds no routing declaration, the
   socket is empty and nothing bounds the refund, the route standing
   as the flow by default. Draft 2's "the refund goes to the
   receipt's signer" falls: the refund's payee is the payer of the
   receipt refunded, read from its invoice's `payer` (the payment
   cMIP, rule 15). S-R5 becomes this rule's stand-in, narrowed to
   what the pin leaves open: what bounding a refund means, and
   whether the payer's vault stands in for a refund above the limit;
   list it as a finding for the MOR lead, worded that narrowly. Give
   the other reading (a refund never bounded, the route alone) in
   part 13, not taken.
9. The entry (R6, R7, R11): a receipt's `paid` is `[ 0, pointer,
   rail position ]` or `[ 1, chain act, entry position ]`, positions
   from 0 in the bytes and displayed from 1 (M1); rule 5's three
   conditions each answer not valid, "since each is read from acts
   beyond the receipt's own bytes"; a position the list lacks not
   valid; an act `paid` names that is not held, unchecked (the
   payment cMIP, rule 10); R11 reruns R1 to R10 with the receipt's
   `rail module` (field 0) and the Module's entry as the payment
   cMIP's rule 10 resolves it; the rail Module's answer in the
   vectors takes the payment cMIP's shape, S-R7 falls.
10. The unit line (R4, R5, R7): the amount compared is in the unit
    paid, the unit the Module's answer states, the receipt's `amount`
    being that or not valid (Money, rule 9; the payment cMIP, rule
    11); a vault entry's unit is the receipt's or the receipt is not
    valid (rule 5(a)); "an amount in one unit meets no amount in
    another" (Money, rule 15): a limit in one unit is never compared
    with an amount in another, said in R3 or R4; S-R3 (which units a
    rail carries) now points at the payment cMIP's rule 4(c) and
    S-P2, and falls as a stand-in of this text.
11. The agreement as payee (R12; S-R6): not a missing socket (the
    Dubsar Suite lead, 30 December, 17:36, to check). Rule 3 ends
    "For an agreement, rule 4", and rule 4 says: "the three
    declarations are an identity's (§2), and what stands in their
    place for an agreement is its Terms'. Where a payment to an
    agreement lands is set by the rules that agreement designs,
    through its Terms and the cMIPs they name: this part specifies no
    single way." Cite that, whole. For an agreement payee this cMIP
    says what it needs named, its parameters (the limits, in their
    own form), and leaves the naming to the Terms: how Terms name a
    routing cMIP and its parameters in a declaration's place is the
    Terms' body cMIP's and Agreements', not this text's, and S-R6
    narrows to exactly that (the form of the naming), waiting on
    Agreements and the composing body cMIP. A pointer made for an
    agreement carries `for` naming the root (Money, rule 1) and its
    `payee` is that root (rule 4), as before. The only open edge: the
    default where an agreement's Terms name no routing; that alone is
    placed INFERRED (the counting pointer's `rails` in order, as rule
    3's empty socket) and listed as a finding for the MOR lead,
    worded that narrowly.
12. "As the chain stood" (R1, R9; S-R4): rule 5(b) as pinned, with no
    anchoring behind it (Money reads no anchoring); custody is task
    17's and this cMIP names it and decides nothing of it; R9's fork
    re-found in Money's rule 1 as pinned, quoted.
13. The entry twice: a pointer's `rails` with an entry twice is not a
    Money act (the format's), a vault's entry twice is outside the
    declaration's form, read as none (main's wording of the second
    mechanical line; the pin's quoted beside it); routing's
    uniqueness cases, if any, become those and say so.
14. The header lines (part 9): Money's §8 as pinned, M1 to M4, and
    what this cMIP shows for a person as client conformance, as
    draft 2 has it, re-read.
15. Suite steps (part 12): the v38 steps draft 2 read, re-read on the
    pin, one line each: pass, fail, or does not fit; nothing of the
    suite is rewritten (the anchoring cMIP's stand-in S-A3 named for
    the suite's version).
16. Part 13: every item of draft 2 kept, struck or answered with the
    pin's words; what left since draft 2, by name, one line each
    (the refund to the receipt's signer; the declaration's old form;
    the claim; the old numbers); the two mechanical lines named here
    too.
17. Stand-ins (part 10): S-R1 to S-R10 as above, each file's first
    line saying fallen, narrowed or standing and on what; S-R8 (the
    vault's order) and S-R9 (the bare bake) re-read on the pin and
    the Text chapter, standing unless the pin answers them, say
    which.

VECTORS: reports/dubpay/wave-5/A/vectors-draft-3.json, from draft
2's 40 cases, every case kept by id or marked fallen with the line
that fell it; acts in the rewrite's field names AND the encoding's
numbers beside the names, as the payment cMIP's vectors do: the
declarations as `[ cmip, params ]` and the vault as its list of
`[ unit, module, source ]` entries (the 51 vault-shaped objects); the
pointers' fields 0 to 4 with `text` (the 53 pointers, a test name
each); the receipts' fields by number with `paid` as its three cases
and positions from 0 (the 12 receipts), each receipt reaching a text
through `answers` or `text` and each invoice through `serves` or
`text` (11 receipts and 4 invoices, a test name each, or the case
rewritten to expect not valid where a missing route is what it
tests; never a case that passes on a missing field); the one `to`
becomes `payer`; the rail Module's answer in the payment cMIP's
shape; the question in task 16's accepts. Added, at least: a refund
within the payer's limit, landing on the route; a refund above it,
in the payer's vault entry of that unit and rail Module; a refund
whose payer's chain holds no routing declaration, unbounded; a
routing declaration outside its form, read as none, the flow by
default; an agreement payee whose Terms name this cMIP and its
parameters (the naming a test name, S-R6), and one whose Terms name
no routing, the default (item 11); a vault entry of another unit than
the receipt's, not valid by rule 5(a) before this cMIP is asked; a
`paid` position the list lacks, not valid; a `paid` naming an act not
held, unchecked; a payer that is an agreement, the routing answer
the same. Identities, Modules, units and addresses are made-up test
names; regtest and signet by number; no real money; no address of
any service.

CHECKER: tools/dubpay/wave-5/routing/check-draft-3.mjs, from draft
2's, plain Node (18 or later), no dependency; its first lines as
draft 2's, with the ground changed to the pin and the payment cMIP's
draft 1 and a name-to-number table for the types and kinds; every
rule of draft 3 with at least one mutant in plain words; it prints
"N cases, N match" and "M mutants over R rules", and fails on each
mutant. Rerun it from a fresh copy before you push and put the two
lines in your report. Beside it, check-citations.mjs, from
tools/dubpay/wave-1/payment/check-citations.mjs: every "Money, rule
N", "Development, rule N", "Agreements, 5.x.y", "the frame, §N",
"task N" and "field N" in the text, the stand-ins, the vectors and
the report exists in the pin, every "the payment cMIP, rule N" in
draft 1, and every "R N" in the text; put its line in your report.

REPORT: reports/dubpay/wave-5/A/report-draft-3.md, short: what was
placed, by item of the list above, with what changed in the text's
words and what did not; the checker's two lines and the citations
line; the stand-ins, fallen, narrowed and standing; "Findings for the
payment cMIP's draft 2" (where draft 1 does not say what this cMIP
needs of it), numbered, each with the rule and your lean; "Findings
for the MOR lead" (where the pin is the gap: item 8's and item 11's
narrow edges at least), numbered, the same way; "Questions for the Dubsar
Suite lead", with leans; what conversion's pass, next, can take from
this one (the vectors' shapes; the name-to-number table; the unit
line). Marks: TRACED, COUNTED, INFERRED.

DECIDE NOTHING beyond the pin, the payment cMIP's draft 1 and
DubPay's ground as READ FIRST 4 gives it. Where a rule needs a choice
none makes, write the least, label it INFERRED, give the other
reading in part 13, and where the choice is the core's or the payment
cMIP's, make it a stand-in instead. Add no rule to the core; change
no file outside your folders; quote his words exactly, typos kept,
and never paraphrase them into a rule.

CHECKS BEFORE YOU PUSH: every citation exists, the pin's and draft
1's, checked by script; every stand-in named has its file; every
vector names a rule of draft 3 and every rule has a vector (count
both); the checker reruns clean from a fresh copy and fails on each
mutant; no line ends in a space; nothing forbidden (below); only
reports/dubpay/wave-5/A/routing-draft-3.md, vectors-draft-3.json,
report-draft-3.md, the stand-ins' files and tools/dubpay/wave-5/
routing/check-draft-3.mjs and check-citations.mjs on the branch.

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
branch claude/dubpay-w1-h-routing-pass and open a draft pull request
into main titled "DubPay, wave 1 H: the routing cMIP, draft 3, on the
pin and the payment cMIP's draft 1", its description three lines at
most, saying it is a pass for DubPay's reread and the lead's, not to
be merged by you. Never push to main, never merge, never touch
another branch. End your reply with the branch name, the commit, the
file paths, the two checker lines, the citations line and the pull
request link; do not paste the report into the reply: DubPay reads it
from the branch.
```
