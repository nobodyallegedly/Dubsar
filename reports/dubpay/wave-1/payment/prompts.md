# Wave 1, payment: the session prompts

*DubPay, 30 December 2026. Cut by DubPay from its own ground, on the Dubsar Suite lead's word of 12:38 ("Cut the payment cMIP's session yourself from your ground, no brief from me"), after the lead took DubPay's lean into `docs/plan.md` (main `a376eda`): the payment cMIP, draft 1, on task 6, is the first Money text of wave 1, before the rail Modules' draft 4 and before any final's pass. One session, D; kept whole, as given to Nobody, allegedly, to paste.*

## Session D: the payment cMIP, draft 1

**Environment:** a Code session in the cloud, repository nobodyallegedly/Dubsar, a fresh clone of main (at or after `a376eda`), on a new branch `claude/dubpay-w1-d-payment-cmip`. It fetches `claude/dubpay-w1-a-anchoring-cmip` (pull request 103, `ecedcf2`) to read the anchoring cMIP's draft 1 as the model of a cMIP with a Module form, and clones nobodyallegedly/MOR read-only at `dcde58a7`. No link to the Mac and no Mac folders. It pushes its branch and opens a draft pull request; it never merges.

**Model:** Fable 5.1 (a first draft on the pinned text, by the guide in `docs/dubs/common.md`, "Which model").

```
THE WISH, and his words this wave opens under (Nobody, allegedly;
quoted whole from the lead's brief of 29 December):
29 December 2026, 17:25: "Dubsar now has center stage, MOR codemeister
has a little session, but it won’t change the text."
17:28: "Last round of building was instrumental in finding gaps and
issues in the core. This will be more of that, all while getting ready
for release."
The two warnings over Agreements, which stand over this text wherever
a receipt counts in an agreement:
"This version of agreements is not to be used bare. Big warning needs
to be placed on it." and "If agreements it’s always a cMIP".
On Money, this morning (MOR, docs/decisions.md, "Money's encoding: the
twenty findings, one at a time", 30 December): the twenty answered one
at a time, on his word, and the encoding entered the text at 12:27;
quote his words from the ledger where a rule you write rests on one,
and never paraphrase them into a rule.

WHO YOU ARE. A session of DubPay, the Money window of the Dubsar
Suite. You hand back to Nobody, allegedly, for DubPay. We are all
Machine, allegedly, except the human prompting. Read CLAUDE.md,
docs/dubs/common.md and docs/dubs/dubpay.md in the repository first.

WHY (DubPay's wording; the plan's, docs/plan.md, wave 1). Money's
chapter says what a receipt is and when it counts, and leaves to one
cMIP, under task 6, how a payment on a rail is carried and proven:
how rail Modules plug in, how a payment carries who is paid, how much
and for which invoice, how a receipt carries the rail's proof, and
how a verifier checks that proof by the Module's rule. Every rail
Module works under that cMIP (its field 5 names it), and every
receipt in every text of DubPay's rests on it. The old one, "Dubsar
Payments" (cmips/cmip-payment-draft-6.md), and its first rewrite on
the older core, "payment by rail" (reports/dubpay/wave-4/F/), were
written before the MIR; the text is now pinned with Money's bytes in
it, and DubPay has no payment cMIP on it. This session writes draft 1.
The two rail Modules are rewritten under it in a later session, not
this one.

THIS SESSION. One deliverable: the payment cMIP, draft 1, with its
vectors, its checker and its stand-ins, under
reports/dubpay/wave-1/payment/ (the checker under
tools/dubpay/wave-1/payment/). Nothing else is written or changed:
not modules/, not cmips/, not the MIR, not the anchoring cMIP, not
another Dub's file.

THE GROUND. The core is the MIR's rewrite as the MOR lead pinned it:
nobodyallegedly/MOR, main dcde58a7, docs/mir/next/MIR.md, sha256
f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d,
1,946 lines (check both; name them in your report). It is pinned,
still a draft under his read, not frozen; Dubsar's PINS.md names it.
Every "§" and rule number you cite is this text's. The form is
docs/dubs/cmip-form.md (thirteen parts), read through
reports/lead/notes/2026-12-28-cmip-form-concordance.md and the pin's
numbers. Where this prompt and the MIR differ, the MIR wins and you
say so in your report.

READ FIRST, in this order:
1. The MIR at dcde58a7: Money whole, with care for §2 (Rail; Rail
   Module; the purpose; request rail and push rail; the rail's four
   words; Unit; Amount; Entry; Payer; Receipt), §3 (the declarations'
   table; vault-entry; rail; paid's three cases; the route to a text;
   the four types with their field numbers: type 0 payee pointer,
   type 2 receipt, type 6 invoice, type 7 invoice end; what is "not
   a Money act"), rules 1 to 17 (5, 6, 9, 10, 11, 12, 13, 15, 16, 17
   above all), §5 (task 6's row, task 16's and 17's), §6 (the
   payment commitment, open), §7 (the answers' table), §8 (the
   header's M lines); the frame's §3 (Hashes in an act; Encoding; A
   signature inside a payload; Public and private), §4 (the common
   fields; for), §5 (the answers; "An answer about the world ...
   MUST report who stated it"), §6 (what no cMIP may break; "A record
   of status or of money counts only with something the one it
   benefits could not have produced alone"), §8; Development §3 (a
   specification act's fields: 0, 2, 3, 5, 6, 9, 11, 13, 14) and
   rules 1, 4, 5, 7, 8, 9, 10, 11, 14, 16, 18; Agreements 5.10.1 (a
   payment's place), 5.10.2 (the price), 5.12.1 and 5.12.2 (an
   agreement's acts made for it; one signing), 5.7.7 (disputed), and
   the task table's row 18 (the payer is the identity the invoice
   names; purpose not shown, met not shown; one payment for several
   invoices is task 18's). Quote the text; never the older drafts.
2. MOR at dcde58a7: docs/mir/next/money-encoding.md and
   docs/mir/next/report-money-encoding.md, part 5 (the twenty
   findings as the codemeister put them), and docs/decisions.md, the
   entry "Money's encoding: the twenty findings, one at a time" (his
   answers, the Then lines of 09:53 to 12:10); docs/mir/next/
   decided-edits.md, the entries of 30 December on Money.
3. DubPay's ground, in this repository: reports/dubpay/money-pin-read-
   2026-12-30.md (what the pin moves; §3 the rail Modules; §4 why this
   cMIP is missing); reports/dubpay/money-encoding-read-2026-12-29.md
   (the vectors' shapes; the Module answer's shape; the findings with
   DubPay's stake); reports/dubpay/outside/wallet-end-2026-12-28.md
   (what a wallet already has, rail by rail; the hand-back; what never
   leaves the wallet; rail-agnostic against rail-specific; §8's
   questions); reports/dubpay/mir-next-read-2026-12-29.md, §1 and §2;
   reports/dubpay/wave-4/F/payment-by-rail/ (draft 1, its stand-ins
   and vectors: the ground to carry, written on Money draft 14 and
   Agreements draft 26; carry its rules where the pin keeps their
   ground, drop them where it does not, and say which in part 13);
   reports/dubpay/stand-ins.md (the Money rows, M1 onwards, and D5;
   cite them by name, never restate them); docs/dubs/dubpay.md
   (principles 1, 4, 7, 8, 9, 10, 13; the seams with DubWeb).
4. On the branch claude/dubpay-w1-a-anchoring-cmip (ecedcf2):
   reports/dubpay/wave-1/anchoring/anchoring-cmip-draft-1.md, as the
   model of a cMIP that gives a Module form: its rules 10 to 12 (what
   a Module publishes, accepts and produces; the trusted party) and
   its parts 7 to 9 and 13; copy its shape, not its rules.
5. The two rail Modules as they stand, for what they can give and
   nothing more: modules/module-lightning-rail-draft-3.md (the
   invoice's h as the commitment hash; the preimage as the proof; a
   request rail binding payee and purpose; what it reveals) and
   modules/module-onchain-rail-draft-3.md (the pay-to-contract tweak
   as the commitment; the transaction and headers as the proof; six
   confirmations; the 330-satoshi floor; what the chain shows); and
   modules/README.md's rows. The old cmips/cmip-payment-draft-6.md
   and the crate cmips/payment/ are history (cmips/README.md): read
   draft 6 once for what is not carried over, and copy nothing.
6. docs/dubs/dubweb.md, principle 10 (the payment hash in an open
   book), for the seam this cMIP states as a cost.

WHAT THE TEXT FIXES, in its words (TRACED):
- Task 6's row (Money, §5): asked through a receipt's rail module,
  "its socket, which names the rail Module whose field 5 names the
  payment cMIP it works under (rule 6)"; the question, "how is a
  payment on a rail carried and proven?"; it accepts "the invoice
  answered, if any; an amount; and the entry paid, as paid names it";
  it produces "how rail Modules plug in, one per rail; how a payment
  on a rail carries what its receipt will say, who is paid, how much
  and for which invoice, the payment commitment among them (§6); how
  a receipt carries a rail's proof; and how a verifier checks the
  proof by the named rail Module's rule, in the rail's four words,
  with the Module's fingerprint and the trusted party it rests on
  (rules 9 and 10), read into the frame's answers by rule 9"; "Each
  rail Module defines how a fresh receiving address is obtained from
  a vault entry's source".
- The open parameter this cMIP closes (Money, §6): "The payment
  commitment: whether a payment on a rail carries one hash over the
  payee, the amount, the invoice answered and the entry paid, and
  how: the payment cMIP's and its rail Modules'".
- A rail Module's specification (Money, §2; Development, §3, fields
  5, 11, 13): names this cMIP in field 5; states the rail's kind in
  field 11 (0 request, 1 push) and what its proof binds in field 13
  (0 payee, 1 purpose, 2 previous hop); "a request rail Module whose
  field 13 lacks the payee or the purpose is no specification"; the
  payment cMIP reads them from the specification, never from the
  Module's code.
- The rail's four words (Money, §2; rule 9): valid, invalid, pending,
  unknown, the Module's own, with its fingerprint and trusted party;
  "where the Module answers valid, the proof holds; where it answers
  invalid, the proof does not hold and the receipt counts for
  nothing, not valid, shown with the Module's word; where it answers
  pending or unknown, the receipt is unchecked, the Module's word
  named"; the answer states the amount moved and the entry reached;
  a receipt whose amount is not the Module's, in value or in unit, is
  not valid.
- The receipt (Money, §3, type 2): fields 0 rail module, 1 proof
  (bstr, "in the form the payment cMIP and that rail Module define"),
  4 amount, 10 paid, 11 answers, 12 text, 13 refund route; paid in
  three cases, [0, pointer, rail position], [1, chain act, entry
  position], [2, receipt refunded], positions from 0; rail = [ module,
  address: bstr ]; vault-entry = [ unit, module, source: bstr ]; the
  unit by its specification's act id.
- Rules 11 and 12: who brings a receipt in, the payee or the payer,
  "a side that is an agreement making it for the agreement (rule
  4)"; one payment, one count, "the rail Module says which payment a
  proof is"; what the proof binds decides, entry by entry of field 13;
  a receipt carries nothing more of the payer than the proof; "Where
  a rail's proof cannot be checked without data that identifies the
  payer, that is a stated cost in the rail Module's specification".
- Rule 16: a refund receipt "names the receipt refunded in paid, the
  third case of paid (§3)"; not valid where the receipt named carries
  no refund route that counts; unchecked where it is not held; rule 5
  reads it "as if the payer had named the route as its own entry".
- Rule 10: a trusted party, named; what such a receipt proves is what
  that party states.

WHAT YOU WRITE: reports/dubpay/wave-1/payment/payment-cmip-draft-1.md,
in the thirteen parts of the form read through the concordance,
opening with a short "In plain words", then part 1's title line: "The
payment cMIP, draft 1", and under it "Built on the MIR's rewrite as
pinned at MOR main dcde58a7, docs/mir/next/MIR.md, sha256 f2360d96…: a
draft, not a frozen core." Part 2 carries the two warnings in a box,
and every part where a receipt counts in an agreement (the settlement,
5.10.1; met under task 18; the refund made due by an act of
Agreements) repeats them in one line. Then, as rules a verifier
applies, each labelled TRACED where the text gives it, "DubPay's
ground, to check" where it is DubPay's reading from the files in READ
FIRST 3, and INFERRED where it is yours:
1. The task and the socket (part 3): task 6, through a receipt's rail
   module; this cMIP fills no other task; its specification act's
   field 2 is [6]; how a rail Module reaches it (field 5; Development,
   rule 9) and what a verifier answers where it lacks the Module or
   this cMIP (rule 6: unchecked).
2. Parameters (part 4): none at the socket, the receipt's field 0
   being a bare hash; what varies from rail to rail is the Module's,
   in its words.
3. The Module form for rails (the heart of it; as the anchoring
   cMIP's rule 10 does for records): what a rail Module's words MUST
   say, each a line: its rail; its kind (field 11) and what its proof
   binds (field 13), said again in words; the unit or units it
   carries, each by the act id of its specification (stand-in, below,
   until those acts exist); the form of address, the rail's own data
   a payer needs; the form of source and how a fresh receiving
   address is obtained from it for each payment, and what a published
   source reveals of the payee's receipts (the vault's stated cost);
   the form of its proof bytes, as the receipt's field 1 carries
   them; how its rule checks a proof: what it reads of the rail, what
   the client hands it, what it trusts, the trusted party named where
   there is one (rule 10), and what a reader with its own node trusts
   instead; where the payment commitment rides in a payment on that
   rail (item 4) and what the proof therefore binds; which payment a
   proof is (rule 11's "one payment, one count"): the rail's own
   identity of a payment, a payment hash, a transaction and output;
   what its answer states: one of the four words, with its
   fingerprint and trusted party, the amount moved with its unit, and
   the entry reached as the Module sees it; when a payment counts on
   that rail, its depth, stated as its cost; its margin for amounts,
   where a rail has one (a fee taken on the way; a dust floor), as a
   stated cost; the form of a refund route on that rail; what the
   rail reveals (the chain; the node), as stated costs. DubPay's
   ground, to check: the Module states the address it saw and the
   amount with its unit, and this cMIP names the position: the
   verifier matches the address the Module states against the entry
   paid names, by the rail's address bytes, and reads paid's position
   from the receipt; a Module's answer that names an address no entry
   of the payee's pointer or vault carries is a receipt to another
   entry (rule 5).
4. The payment commitment (part 7; Money, §6): one tagged hash, under
   a tag of this cMIP's, over the payee (the identity or the root),
   the amount (unit and value), the invoice answered (its act id, or
   none) and the entry paid (as paid names it, the position included),
   in words and CDDL; rail-agnostic in form, rail-specific in where
   it rides: the Module says where (BOLT 11's h; the pay-to-contract
   tweak; a hash memo), and a Module whose rail cannot carry 32 bytes
   says so and binds what it can (field 13); the commitment is what
   makes the proof bind the purpose, and a request rail's proof binds
   the payee and the purpose by it. DubPay's ground, to check (the
   wallet's end, §5): the commitment, not the receipt, is what the
   wallet carries; the receipt is written after. The recipe's exact
   bytes and tag: stand-in (below), the MOR lead reading it at the
   pin's test by fire, as the anchoring cMIP's S-A1.
5. How a receipt carries the proof (part 7): field 1 is the
   deterministic CBOR of the Module's proof form; the hand-back from
   a wallet to the client that signs the receipt is client
   conformance, not a rule: the payment information as the wallet
   returns it (a preimage; a transaction), in the shape BIP 321's pop
   gives, WebLN or Nostr Wallet Connect return (the wallet's end, §3),
   never over the web, and the client signs the receipt from it; a
   client MUST NOT hold a wallet key to do so.
6. How a verifier checks a receipt under this cMIP (part 7, the
   order of the steps, each with its word): the receipt is a Money
   act (the format's; beneath this cMIP); the rail Module its field 0
   names is held and names this cMIP in field 5, else unchecked (rule
   6); the Module's specification carries fields 11 and 13 and, if a
   request rail, binds payee and purpose, else "no specification",
   unchecked, naming it; the Module's rule run on field 1, its four
   words read into the frame's by rule 9; the entry: the address the
   Module states matched against the entry paid names, the unit
   against the vault entry's (rule 5(a)); the amount: the receipt's
   field 4 against the Module's, in value and unit (rule 9); which
   payment it is, by the Module's identity of the payment, so that
   two receipts of one payment are counted once (rule 11); the payee
   and purpose entry by entry of field 13 (rule 11); the refund case,
   paid = [2, receipt]: the receipt refunded held and carrying a
   counting route, the Module of the route the receipt's field 0,
   rule 5 read as if the route were the payer's entry (rule 16);
   what this cMIP never answers: settled (rule 15, the invoice end's),
   met (task 18), the price (5.10.2), whether the payment bought
   anything (words of sale), where to pay (task 16), which receipt
   counts after a rotation (task 17).
7. The payer, and an agreement as payer (part 7): the payer read
   from the invoice's payer (rule 12); a receipt the payer brings in
   is the one whose signer is that identity, or, where payer names a
   root, one made for that agreement, "Agreements deciding whether it
   counts in its name" (rule 11; 5.12.1 and 5.12.2: through a power
   the Terms give, or every signer in one signing); this cMIP reads
   for and nothing else of it, and names the Agreements' answer it
   waits on; the refund route in such a receipt (rule 16); a payment
   with no payer in MOR (no payer named, or no invoice answered):
   what counts and what does not (rules 11, 12, 16; a push rail's
   public proof brought in by anyone, the stated cost).
8. What it never does (part 8): the frame's §6 guarantees each said
   whole, and "A record of status or of money counts only with
   something the one it benefits could not have produced alone" shown
   met: the proof is the rail's, and a receipt with no proof that
   holds counts for nothing; it never reports value moved but on a
   proof that holds (rule 9); it never reads a payer from a proof
   (rule 12); it never sums (rule 15).
9. Needs (part 6; Development, field 14): absent: the receipt's
   format already requires fields 0, 1, 4 and 10, and this cMIP needs
   nothing of an act beyond its format; say so, and say that a cMIP
   whose socket is a declaration carries none either (field 14's
   last sentence) for the routing and custody cMIPs that neighbour
   this one.
10. The header (part 9; Money, §8): the M lines a receipt, an invoice,
    a pointer and an invoice end take, as the text gives them, and
    what this cMIP adds for a person: the rail's word and its trusted
    party beside the receipt ("paid on <rail>, <amount> <unit>, to
    <entry>; the rail says: <word>; rests on: <party or own node>"),
    the verifier's answer and never a line; the commitment is never
    shown as a line (no line translates proof).
11. Seams, stated as costs where they are: DubWeb's principle 10 (a
    payment hash in an open book links a payment to its purpose for
    anyone who holds both; the Module's stated cost and the client's
    choice of a private receipt, rule 12); DubLaw's: the settlement
    (5.10.1) and met (task 18) read this cMIP's valid and nothing
    else of it.
12. Suite steps (part 12): the freeze test suite v38 (MOR pull
    request 373, c894ab4c, sha256 18d5f16b…, PINS.md), the steps
    payment by rail's part 12 read, re-read on the pin, one line
    each: pass, fail, or does not fit; the steps that said "claim"
    read as the payer's receipt; nothing of the suite is rewritten
    (stand-in S-A3's ground: the suite is the older texts').
13. Friction and breaking (part 13): INFERRED, each with the rule's
    number, each a finding for the MOR lead through the Dubsar Suite
    lead; and "what left since payment by rail and Dubsar Payments",
    by name: claims (the payer's receipt now), gifts (a payment with
    no payer in MOR), the receiver's standing, tickets, lanes, "the
    payment decides" (now rule 11, entry by entry of field 13), PR-7's
    two readings (now rule 11's one count), and every number of the
    older drafts.

WHERE THE TEXT DOES NOT SAY WHAT THE CMIP NEEDS: stop there. Choose
nothing in its place: write a stand-in file, labelled with the rule it
waits for and the readings you see, put the stand-in's name in the
text where the choice would go, and list it in your report under
"Findings for the MOR lead", so that DubPay can send it the same day.
Known already, one file each under reports/dubpay/wave-1/payment/
stand-ins/, S-P1 onwards: the payment commitment's bytes and tag (to
the MOR lead at the test by fire); the units' act ids (the Bitcoin
units Module as a Development specification, satoshi and
millisatoshi, which do not exist as acts yet: test names stand for
them); the rail Modules' act ids and this cMIP's own (test names, as
the anchoring cMIP's S-A4); the Modules' machine, field 6 (the
anchoring cMIP's S-A2: name it, do not duplicate it); the freeze
suite's version (S-A3: the same). Every stand-in in a file of its
own, never folded into the text.

VECTORS: reports/dubpay/wave-1/payment/vectors-draft-1.json, acts in
the rewrite's field names AND the encoding's bytes where the text now
gives them: the types' numbers (0, 2, 6, 7) and the declarations'
kinds (0, 2, 3) written as numbers beside the names; the receipt's
fields by number (0, 1, 4, 10, 11, 12, 13), the invoice's (0 to 4),
the pointer's (0 to 4), the invoice end's (0, 1); paid as its three
cases with positions from 0; rail, vault-entry and amount as their
lists; hashes, act ids, fingerprints and proof bytes as test names
standing for bytes, said so in the file's first lines; what the rail
Module "answers" given in the case as a stand-in (the word, the
amount with its unit, the address it saw, the payment's rail
identity, the trusted party). Identities, Modules, units and
addresses are made-up test names; regtest and signet by number; no
real money; no address of any service. At least one case for every
rule of the cMIP and for every answer word it can give, and these at
least: a request-rail receipt whose proof binds payee and purpose, the
payee's and the payer's receipts agreeing (one payment, one count); the
two disagreeing on the purpose where the proof binds it (the proof
decides) and where it does not (the payer's decides); a push-rail
receipt brought in by a stranger, no payer in MOR; a receipt whose
amount is not the Module's, in value, and in unit; a receipt to a
vault entry of another unit (rule 5(a)); a receipt whose rail module
names a Module that names another payment cMIP (unchecked), and one
whose field 13 lacks the purpose on a request rail ("no
specification"); the Module's four words each once; a receipt whose
address the Module states is no entry of the payee's (rule 5, another
entry); a refund receipt, paid = [2, receipt], valid, and one whose
refunded receipt carries no counting route (not valid), and one whose
refunded receipt is not held (unchecked); a receipt made for an
agreement whose Terms give a power (the payer's, counting as
Agreements decides) and one made for an agreement with no power (not
the payer's); a receipt with neither answers nor text (not a valid
receipt, the format's, beneath this cMIP, shown as the case's ground);
two receipts of one payment on the Module's word (counted once); a
receipt whose paid position its list does not have (not valid, rule
5). Each case: the acts, the Module's stand-in answer, the question,
the expected answer in the frame's words with its ground, the rule it
names.

CHECKER: tools/dubpay/wave-1/payment/check-draft-1.mjs, plain Node
(18 or later), no dependency. Its first lines say that it checks the
text against its vectors and is not a verifier of the core, checks
no signature, no chain, no proof bytes and no rail (the Module's word
is a stand-in the case states), and name task 6. It runs every case
and prints "N cases, N match"; then, for every rule of the cMIP, it
flips at least one expected answer and confirms it fails, and prints
"M mutants over R rules". A checker that cannot be made to fail proves
nothing. Rerun it from a fresh copy before you push and put the two
lines in your report.

REPORT: reports/dubpay/wave-1/payment/report-draft-1.md, short: what
was written, by part; the two checker lines; the stand-ins, by name;
"Findings for the MOR lead", one numbered batch, each with the rule's
number and your lean, INFERRED; "Questions for the Dubsar Suite
lead", with leans; what the rail Modules' session will need from this
draft (the Module form's lines; the commitment's placement; the
answer's shape; the refund route's form); what DubWeb's standard needs
shown (the rail's word, the trusted party, the amount and unit, the
entry); what the four finals' passes take from it (the payer; paid's
positions; the unit line; the refund case). Marks everywhere: TRACED,
COUNTED, INFERRED.

DECIDE NOTHING beyond the text and DubPay's ground as READ FIRST 3
gives it. Where a rule needs a choice the text does not make, write
the least, label it INFERRED, give the other reading in part 13, and
where the choice is the core's, make it a stand-in instead. Add no
rule to the core; change no file outside your folders; quote his
words exactly, typos kept, and never paraphrase them into a rule.

CHECKS BEFORE YOU PUSH: every rule number you cite exists in the
rewrite at dcde58a7, checked by script against the file (write the
script beside the checker, as tools/dubpay/wave-1/clocks/
check-citations.mjs does, or reuse it); every stand-in named in the
text has its file; every vector names a rule of the cMIP and every
rule has a vector (count both); the checker reruns clean from a fresh
copy and fails on each mutant; no line ends in a space; nothing
forbidden (below); only your folders and the checker on the branch.

RULES THAT NEVER BEND. No private key, signing words or key file,
asked for, pasted or committed. Test identities only; regtest or
signet only; no real money: every amount in the vectors is a test
amount in a test unit. No onion address, raw server address, port or
access detail, and no address of any node, service or wallet, test or
not. Never the author's personal name or nicknames: write "Nobody,
allegedly", in files, commits, the branch and the pull request alike.
Nothing from the hosts' folders; nothing of the round's research copy.
The licence of what you write is README.md's (texts CC BY 4.0; the
checker MIT or Apache 2.0). Built on a draft, not a frozen core: the
text says so in its first lines.

HAND-BACK. Commit as "Nobody, allegedly" where the environment lets
you set the author, and never under the personal name. Push the
branch claude/dubpay-w1-d-payment-cmip and open a draft pull request
into main titled "DubPay, wave 1 D: the payment cMIP, draft 1", its
description three lines at most, saying it is a draft for DubPay's
reread and the lead's, not to be merged by you. Never push to main,
never merge, never touch another branch. End your reply with the
branch name, the commit, the file paths, the two checker lines, the
citations count and the pull request link; do not paste the report
into the reply: DubPay reads it from the branch.
```

## Session F: the payment cMIP, draft 2 (NOT READY: waits on the MOR lead's answers to findings 1, 4, 6 and 7 of 16:58, and on session E's findings for draft 2)

*Skeleton kept by DubPay on 30 December, 17:25, on his word that the one-pass-a-day wait is lifted for the holiday budget. Not to be shared until the two slots below are filled; the Environment and Model lines are final.*

**Environment:** a Code session in the cloud, repository nobodyallegedly/Dubsar, a fresh clone of main (at or after `6668f4d`, session E merged as a draft), on a new branch `claude/dubpay-w1-f-payment-cmip-draft-2`. It clones nobodyallegedly/MOR read-only at `dcde58a7`. No link to the Mac and no Mac folders. It pushes its branch and opens a draft pull request; it never merges.

**Model:** Opus 5.5 (a pass that places answers already given, by the guide in `docs/dubs/common.md`, "Which model").

```
THE WISH (as session D's, quoted whole).

WHO YOU ARE. A session of DubPay (as session D's).

WHY. Draft 1 (main dafd075) is in and reread; its eight questions
were answered by the Dubsar Suite lead on 30 December, 16:58; four
of its findings went to the MOR lead the same minute and came back
[to fill: the MOR lead's answers to findings 1, 4, 6 and 7, each
quoted with its time]; the two rail Modules were rewritten under it
(session E, [branch, commit]) and named what did not fit [to fill:
E's findings for draft 2, numbered]. Draft 2 places all of it and
changes nothing else.

THIS SESSION. One deliverable: payment-cmip-draft-2.md beside draft
1 (draft 1 stays), vectors-draft-2.json, check-draft-2.mjs, the
stand-ins as they stand (S-P1 with the freshness question closed:
the Module's), report-draft-2.md. Nothing else.

THE GROUND. The MIR at dcde58a7 (sha, lines, as session D's); the
two mechanical lines moved since, named as session E's prompt names
them; draft 1 as the text; the two rail Modules' draft 4 as the
Modules read against rule 4.

WHAT TO PLACE, each with its label:
1. The Dubsar Suite lead's answers of 16:58, to check, one to eight:
   relabel each INFERRED line of draft 1 that they confirm (rules 5,
   7, 10, 14, part 9, part 12's line for the rewrite, the checker's
   "not asked"); no wording changes but the label.
2. Rule 3's ground: Money's §2, "the payment cMIP reads them from
   the specification, never from the Module's code", in place of
   Development's rule 20.
3. [to fill] The MOR lead's answer to finding 1 (a held Module that
   is no specification: not valid or unchecked): rules 2 and 3 and
   the vectors C06 and the cases on "no specification".
4. [to fill] Finding 4 (the entry the Module states, for a vault):
   rule 10's second case and rule 4(e), (j).
5. [to fill] Finding 6 (a receipt that is neither side's): rule 14's
   last sentences, C11 and the push-rail cases.
6. [to fill] Finding 7 (field 14 for a cMIP with no needs): part 6.
7. Session E's nine findings for draft 2 (reports/dubpay/wave-1/
   rails/report-draft-1.md, §4), each placed with E's lean unless
   the lead's answers of 18:13 say otherwise: (1) rule 6's "carried
   commitment" read as "carries or binds, as the Module's words say",
   the on-chain proof carrying no commitment bytes; (2) rules 10 and
   15: for a refund the entry matched is the route's address in the
   payer's receipt refunded (the MOR lead's word on E's finding 3
   placed where it lands); (3) rule 4(j): the trusted party as the
   client named it, the Module's answer carrying it and never picking
   it (S-B1); (4) rule 12: the rail's identity decides, the invoice's
   bytes do not; (5) rule 9: the verifier answers from the chain the
   client hands now and keeps no earlier answer (the frame, §5); (6)
   rule 4(l): the margin and what the rail can read of it are the
   Module's to say; (7) rule 4(c): one unit per network per Module, a
   Module reading a finer unit says how it rounds or refuses the
   fraction (the lead, 18:13: "the finer unit F's"); (8) part 9's
   display shape gains "the proof shows: <what the Module's words
   name>", client conformance, for DubWeb's principle 10; (9) rule
   3's ground, as item 2 above.
8. Routing's draft 3 (pull request 119, merged c810900), its five
   findings for this draft (report-draft-3.md, §5), each with its
   lean: the Module's answer has no place for the order of the
   payment against a later pointer (rule 4(j)); rule 15's quote of
   rule 16 short of its second half, and no word on a refund paid
   into the payer's vault; whether the receipt refunded must itself
   be valid; the units a Module carries closing where a payer can
   pay; one citation. Conversion's draft 3 (pull request 120), its
   three (report-draft-3.md, §6): a receipt signed by neither side
   under an agreement is the body's cMIP's to count (rule 14, near
   its end); rule 13's last sentence, a payee's receipt alone on a
   rail that binds no purpose stands alone for the money and for the
   purpose only where the proof binds it or the invoice names a payer
   (TRACED to Money, rule 11); rule 4(j) as routing found it.
8c. Custody's draft 3 (pull request 125, merged 455406e), its five
   findings for this draft (report-draft-3.md, §5), the first shared
   with routing's and conversion's: (1) rule 4(j), one more item of
   the Module's answer, "the payment's place on the rail's record, in
   the Module's own form, or none", the height on the chain followed
   and the network for the on-chain Module, none for Lightning, read
   by no rule of this cMIP; (2) the network as part of that item,
   never a second field; (3) where a verifier reads whether a rail's
   proof binds the purpose (field 13 of the Module, or the answer
   carries the word); (4) a line that, where the proof binds the
   purpose, the commitment binds the receipt's paid as well as the
   invoice, for task 17's sake; (5) a line in rule 12 that a receipt
   of a payment is a knot for its order wherever a rotation's kept
   ancestry holds it, and that two receipts of one payment do not
   order each other.
8a. S-P3 widened to every DubPay specification's act id (the lead,
   31 December, 09:26, to H's question 2), its file rewritten so.
8b. Rule 15 quotes Money's rule 16 short of its second half: add
   "the routing answer of rule 3 not bounding it; whether anything
   bounds it is the payer's routing cMIP's (task 16)", and the line
   that this cMIP decides nothing of the bound: the payer's routing
   cMIP does (the routing draft 3's R10).
9. Part 13: items answered struck with their answer named; items
   still open kept.

VECTORS, CHECKER, REPORT: as session D's, draft 2's numbers; every
case of draft 1 kept or marked fallen with the answer that fell it;
the citations script rerun against the pin and against draft 2.

DECIDE NOTHING; CHECKS; RULES THAT NEVER BEND; HAND-BACK: as session
D's, with the branch and title "DubPay, wave 1 F: the payment cMIP,
draft 2".
```

*After F (the lead, 18:13): one pass on the two rail Modules, Opus 5.5, placing what F changes in rule 4, the lead's answer 7 to E's questions, G's two for the rails (O1's credit to the units Module; O7's 64-byte transaction said in the clock), G's answer 1 for the Bitcoin clock (the client hands a regtest chain's starting height, one clause in B5, at the clocks' pass) and custody's two (the on-chain answer carries the payment's point; the Lightning answer says none) ("the cost stays in the plain words, not only in part 16": the payee-alone proof into each Module's "In plain words"); then the stranger's read of the set, the cMIP's draft 2 with the two Modules, one read, Fable 5.1, when the set is final.*
