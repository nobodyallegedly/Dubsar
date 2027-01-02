# Wave 1, rails: the session prompts

*DubPay, 30 December 2026. Cut by DubPay on the Dubsar Suite lead's word of 16:58 ("The rail Modules' draft 4: go, your report's §6 as the brief, one session, on the pinned text"), after the payment cMIP's draft 1 was merged (main `dafd075`): the two rail Modules, Lightning and on-chain Bitcoin, rewritten under it. One session, E; kept whole, as given to Nobody, allegedly, to paste.*

## Session E: the two rail Modules under the payment cMIP, draft 1

**Environment:** a Code session in the cloud, repository nobodyallegedly/Dubsar, a fresh clone of main (at or after `dafd075`), on a new branch `claude/dubpay-w1-e-rail-modules`. It clones nobodyallegedly/MOR read-only at `dcde58a7`. No link to the Mac and no Mac folders. It pushes its branch and opens a draft pull request; it never merges.

**Model:** Fable 5.1 (a real rewrite of two texts, by the guide in `docs/dubs/common.md`, "Which model").

```
THE WISH, and his words this wave opens under (Nobody, allegedly;
quoted whole from the lead's brief of 29 December):
29 December 2026, 17:25: "Dubsar now has center stage, MOR codemeister
has a little session, but it won’t change the text."
17:28: "Last round of building was instrumental in finding gaps and
issues in the core. This will be more of that, all while getting ready
for release."
The two warnings over Agreements, which stand over these texts
wherever a receipt on their rails counts in an agreement:
"This version of agreements is not to be used bare. Big warning needs
to be placed on it." and "If agreements it’s always a cMIP".
On Money, 30 December (MOR, docs/decisions.md, "Money's encoding: the
twenty findings, one at a time"), three of his answers the payment
cMIP's draft 1 rests on and quotes whole: item 10 on a vault entry's
unit, item 11 on the amount ("There is an act there is proof,
matching them is key"), item 13 on the commitment ("No need for more
bytes if less can do"). Quote them from the cMIP's text where a line
of a Module rests on one, and never paraphrase them into a rule. The
on-chain draft's header records decisions of 9 October 2026 (a
request rail, pay-to-contract, no OP_RETURN) in the build's wording,
not as his words: carry them as the Module's ground, and do not quote
them as his.

WHO YOU ARE. A session of DubPay, the Money window of the Dubsar
Suite. You hand back to Nobody, allegedly, for DubPay. We are all
Machine, allegedly, except the human prompting. Read CLAUDE.md,
docs/dubs/common.md and docs/dubs/dubpay.md in the repository first.

WHY (DubPay's wording; the plan's, docs/plan.md, wave 1). The payment
cMIP's draft 1 is in (main dafd075, reports/dubpay/wave-1/payment/):
its rule 4 says, in fifteen lines (a) to (o), what a rail Module's
words must say; rules 5 to 7 fix the payment commitment, where it
rides and how a receipt carries the proof; rules 8 to 15 the order a
verifier follows. The suite's two rail Modules, Lightning and on-chain
Bitcoin, were written in October under the old payment cMIP and the
old core: they commit to five items with a salt and a purchase, speak
of claims, tiers, theft windows and an anonymous payer's key, and
read a payment's proof as an anchor. Both are rewritten under draft
1, each saying its rail, its address and source, its proof, where the
commitment rides, how its rule checks a proof and whom it trusts,
which payment a proof is, what its answer states, and its costs. The
rewrite is the second half of one set for the stranger's read: the
payment cMIP and these two Modules.

THIS SESSION. One deliverable in two texts: the Lightning rail,
draft 4, and the on-chain Bitcoin rail, draft 4, under the payment
cMIP's draft 1, with one vectors file, one checker and the stand-ins
they need. Nothing else is written or changed: not the cMIP's draft 1
(a flaw you find in it is a finding for its draft 2, not an edit),
not the clock Modules, not the units Module (a change it needs is a
finding), not the Modules' code (modules/lightning/, modules/onchain/:
the code half of wave 1 comes after the pin), not another Dub's file.
modules/README.md gains the two new rows and nothing else.

THE GROUND. The core is the MIR's rewrite as the MOR lead pinned it:
nobodyallegedly/MOR, main dcde58a7, docs/mir/next/MIR.md, sha256
f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d,
1,946 lines (check both; name them in your report). It is pinned,
still a draft under his read, not frozen; Dubsar's PINS.md names it.
Every "§" and rule number you cite is this text's. Two mechanical
lines moved on MOR's main after the pin, by the MOR lead; you read
the pin, and you name them in your report where a Module touches
them: (1) Agreements, task 18's row (21b5e29a, 15:07): the pin reads
"the payer is the identity the invoice names in `to`", main now
reads "the payer is the identity, or the agreement by its root, that
the invoice names in `payer`", which is what Money's §2 and rule 12
already say in the pin, so read the row as main has it; (2) Money,
§2, the `rail` line (f5858da0, 15:14): the pin reads "A list of
`rails`, or of a vault's entries, with an entry twice is outside the
format: not a Money act.", main now reads "A list of `rails` with an
entry twice is outside the format: not a Money act; of a vault's
entries, Outside a declaration's form, above.": the same rule, its
vault half moved to the declaration's form. Nothing else differs.
The second ground is the payment cMIP's draft 1, main dafd075,
reports/dubpay/wave-1/payment/payment-cmip-draft-1.md, with its
report, its three stand-ins and its vectors; "the cMIP, rule N" means
its rules. The third is the Dubsar Suite lead's answers of 30
December, 16:58, to DubPay's eight questions on that draft, each to
be labelled "the Dubsar Suite lead's answer, 30 December, to check"
where a line rests on it: (1) the commitment is over Money's four
items and nothing more, the rail not among them; (2) freshness is
the Module's, in its proof form, never in the commitment; (3) the
entry the Module states is the address or source bytes, which the
cMIP matches against paid's position; (4) a third party's receipt
shows that money arrived and decides nothing; (5) the hand-back's
shapes stay in words, no standard named in a rule; (6) the display
shape for a person is client conformance; (7) one line for the
suite's rewrite; (8) "not asked" stays the checker's own word. And
one correction of DubPay's the lead took: where the cMIP's rule 3
grounds "the fields decide over the words" on Development's rule 20,
the ground is Money's §2, "the payment cMIP reads them from the
specification, never from the Module's code"; cite Money's §2 for it,
not rule 20. Where this prompt and the MIR differ, the MIR wins and
you say so in your report; where this prompt and the cMIP's draft 1
differ, the draft wins and you say so.

READ FIRST, in this order:
1. The MIR at dcde58a7: Money whole, with care for §2 (Rail; Rail
   Module, quoted above; request rail and push rail; the rail's four
   words; Unit; Amount; Entry; Payer; Receipt), §3 (rail = [ module,
   address ]; vault-entry = [ unit, module, source ], "what the rail
   Module needs to obtain a fresh receiving address for each payment"
   and what a published source reveals; paid's three cases; type 2's
   fields 0, 1, 4, 10, 11, 12, 13; "No tag"), rules 5, 6, 9, 10, 11,
   12, 15, 16, §5 (task 6's row: "Each rail Module defines how a
   fresh receiving address is obtained from a vault entry's source"),
   §6 (the payment commitment), §7, §8 (M1 to M4); the frame's §3
   (Hashes in an act, the tagged hash; Formats are written in CDDL;
   Encoding; A signature inside a payload), §5 (the answers; "MUST
   report who stated it"; "A verifier MUST answer alike for the same
   acts held, whoever runs it"; "An act a verifier does not hold
   decides nothing"), §6 ("A record of status or of money counts only
   with something the one it benefits could not have produced
   alone"); Development §3 (a specification's fields 0, 2, 3, 5, 6, 9,
   11, 13, 14) and rules 2 (a format is read from the words), 9, 11,
   16, 18, 20, 22 (every tag begins MOR/), §7. Quote the text; never
   the older drafts.
2. In this repository, the payment cMIP's draft 1 whole: rules 1 to
   16, rule 4's lines (a) to (o) above all, rules 5 to 7, 9 to 13 and
   15; part 8 (the guarantees), part 9 (the display shape), part 13
   (friction: items on the Modules); its report, §6 ("What the rail
   Modules' session needs from this draft": your brief, line by line)
   and §4 (findings 1, 4, 6, 7 sent to the MOR lead, 3, 5, 8, 9, 10
   DubPay's leans); its stand-ins S-P1 (the commitment's bytes and
   tag; the freshness question, now answered by the lead as above),
   S-P2 (the units' act ids: test names), S-P3 (the Modules' and the
   cMIP's act ids: test names); its vectors' module_answers, the
   answer's shape in test form.
3. The two Modules as they stand, the ground where the cMIP is
   silent: modules/module-lightning-rail-draft-3.md and
   modules/module-onchain-rail-draft-3.md, whole; their README rows;
   the crates' names only (modules/lightning/, modules/onchain/), no
   code read into a text.
4. The two clock Modules in their current drafts,
   modules/module-bitcoin-clock-draft-5.md and
   modules/module-clock-timestamp-draft-4.md, for the shape of a
   Module text written under a cMIP's Module form (sections in the
   form's order, TRACED marks, "what left" at the end) and for the
   lines the on-chain rail shares with the Bitcoin clock: the
   networks by number; the chain followed, from the genesis block,
   regtest any start; the header source named by its role and the
   trusted party given by the client (rule B5; stand-in S-B1, shared:
   name it, never duplicate it); the Taproot tweak, a batch root and
   a payment commitment told apart by their tags; "the on-chain
   payment read as an anchor" in its "what left".
5. modules/units-bitcoin-draft-1.md: four units, whole satoshis, a
   test network's satoshi never a satoshi; with S-P2 the act ids
   are test names.
6. DubPay's ground: reports/dubpay/outside/wallet-end-2026-12-28.md
   (what a wallet has, rail by rail; the hand-back; what never leaves
   the wallet; §5 the commitment carried by the wallet);
   reports/dubpay/money-pin-read-2026-12-30.md, §3 (the rail
   Modules on the pin); reports/dubpay/fees/rails-fees-2026-12-28.md
   (fees, dust, exact amounts); reports/dubpay/stand-ins.md (the
   Money rows; cite by name, never restate); docs/dubs/dubpay.md
   (principles 1, 4, 7, 8, 9, 10, 13); docs/dubs/dubweb.md, principle
   10 (the payment hash in an open book).

WHAT THE CMIP FIXES, which you place and do not re-derive: rule 2
(what a rail Module is to a verifier: held, naming this cMIP in field
5, a specification); rule 3 (kind and binds from fields 11 and 13,
the fields deciding over the words: Money, §2); rule 4 (the fifteen
lines, each a line of the Module's words; a Module lacking (c), (d),
(f), (g), (i) or (j) is adopted by none; an answer stating no amount
or no entry is no rail Module, Money, rule 9); rule 5 (the commitment:
one tagged hash over payee, amount, answers or null, paid, no salt, no
field added, its bytes and tag S-P1; a verifier recomputes it from
the receipt and hands it to the Module); rule 6 (where it rides is
the Module's to say; a request rail's field 13 holds 0 and 1 only
where the Module's rule refuses a proof whose carried commitment is
not the one handed); rule 7 (field 1 is the deterministic CBOR of the
Module's proof form, one byte string; a proof that does not decode
is answered in the Module's word invalid; the hand-back is client
conformance; a client holds no wallet key, a wallet no MOR key); rule
9 (the four words read by Money, rule 9; the trusted party carried;
the Module named as the one that stated the payment); rule 10 (the
entry: the bytes the Module states equal the entry's address or
source; the unit for a vault entry); rule 11 (the amount, value and
unit, never converted); rule 12 (one payment, one count, by the
Module's identity of the payment); rule 13 (two receipts that
disagree, entry by entry of field 13, the commitment deciding where
bound); rule 15 (a refund route is a rail of the Module; the refund's
payee is the payer of the receipt refunded); rule 16 (what no Module
answers either: settled, met, the price, a sale, where to pay, which
receipt counts after a rotation).

WHAT YOU WRITE. Two Module texts, each a specification act of
Development that a verifier reads under the cMIP's rule 2, in this
shape: "In plain words" first, for those who wish to browse; then the
title line with "Built on the payment cMIP, draft 1 (main dafd075,
reports/dubpay/wave-1/payment/payment-cmip-draft-1.md), on the MIR's
rewrite at MOR main dcde58a7, sha256 f2360d96…: a draft on a draft,
not a frozen core"; the two warnings in a box; then, in this order,
each as its own section, each marked TRACED to the cMIP's rule or
the MIR, "DubPay's ground, to check" where it is the cMIP's report's
§6 or the lead's answers above, INFERRED where it is yours:
(a) its rail, its networks by number (0 Bitcoin, 1 testnet, 2 signet,
    3 regtest, as the Bitcoin clock numbers them), and that this
    round runs on regtest and signet alone, the main network never;
(b) its kind and what its proof binds: field 11 is 0, field 13 is
    [0, 1], in words agreeing, the fields deciding (Money, §2);
(c) its units, by act id (S-P2's test names), one per network, whole
    satoshis as draft 3 and the units Module have it; for Lightning,
    an invoice's amount is the value times 1,000 millisatoshis and a
    fraction of a satoshi is no MOR payment, a millisatoshi unit
    being a reading the Module does not take (INFERRED, say why);
(d) the address form, in CDDL: draft 3's ln-address and
    onchain-address, re-read: the endpoint a hint and never
    load-bearing, its test values plain test names, never a host, a
    port or a URL, in any text or vector;
(e) the source form: the same bytes as the address on both rails, as
    draft 3 has it, said again; how a fresh receiving address is
    obtained from it for each payment: on Lightning an invoice the
    node named issues, with a payment hash never used before; on the
    chain, pay-to-contract over the declared key by a contract hash
    that is the Module's tagged hash over the commitment and a nonce
    of the Module's (the lead's answer 2: freshness is the Module's,
    in its proof; the salt leaves the commitment), the nonce chosen by
    the payer's client from 128 bits of a cryptographically secure
    random source (client conformance, as draft 3 said of the salt),
    and carried in the proof; and what a published source reveals of
    the payee's receipts on that rail, the vault's stated cost (Money,
    §3), each in a line;
(f) the proof form, in CDDL, as field 1 carries it (the cMIP, rule
    7): ln-proof, the invoice and its preimage, the preimage absent
    pending; onchain-proof, the nonce, the request, paid with its
    transaction and output, block with its index, branch and headers,
    each absent while the payment is not yet made, mined or deep
    enough; Bitcoin's byte order said;
(g) how its rule checks a proof, in numbered steps as draft 3 gives
    them, re-read to the cMIP: what it reads (the proof; the address
    or source bytes of the entry; the amount as [ unit, value ]; the
    commitment the verifier hands it, rule 5); what the client hands
    it of the rail: on Lightning nothing, the invoice and preimage
    proving themselves; on the chain the headers of the chain the
    verifier follows, from the genesis block, regtest any start, as
    the Bitcoin clock's rule B5 reads them; what it trusts: on
    Lightning the node's signature and the preimage, no party; on the
    chain the proof of work, and either the reader's own node, no
    party, or the header source, named by its role, the party the
    client names and the answer carries (the cMIP, rule 9; Money,
    rule 10; stand-in S-B1, shared); the request's confirmations
    (draft 3's N = 6 and k) kept as the rail's own;
(h) where the commitment rides and what the proof therefore binds:
    BOLT 11's description hash h, a plain description d refused; the
    pay-to-contract tweak by the contract hash of (e), the request
    signed by the request key over that hash (and the confirmations
    where named), so that a proof whose carried commitment is not the
    one handed is invalid (the cMIP, rule 6); the other reading, the
    commitment alone as the contract and one address for two payments
    alike, given in the "what left" or friction section, not taken;
(i) which payment a proof is: the payment hash once the preimage is
    held; the output the transaction created, [ txid, output ], one
    canonical index (draft 3, CVE-2012-2459 kept); a proof without a
    preimage, or without paid, shows no payment;
(j) what its answer states, in the shape the cMIP's vectors give in
    test form: its word, its fingerprint, the trusted party or none,
    the amount as [ unit, value ], the entry as the address or source
    bytes it matched (the lead's answer 3), the payment under (i);
(k) its depth, stated as a cost: a settled preimage, and pending
    without it for as long as none is shown, the invoice's expiry
    never read (no clock); six confirmations or the request's more,
    "j of k" pending, a block not on the chain followed unknown; and
    after a rewrite deeper than k, a verifier holding only the new
    chain answers unknown, since "A verifier MUST answer alike for the
    same acts held, whoever runs it" (the frame, §5) and the core
    keeps no earlier answer: the rewrite is the rail's stated cost,
    what follows from it is Agreements' and never the Module's, and
    draft 3's "a payment counted stays counted" (F205) and its open
    question Q1 leave the text, said in "what left" (INFERRED; give
    the other reading);
(l) its margin, stated as a cost: the invoice's amount alone counts,
    an overpayment on Lightning showing the invoice's amount only;
    the network fee from the payer's change, the 330-satoshi floor
    for a Taproot output, an over- or underpayment no payment under
    the Module though the coins reach the key;
(m) the refund route's form: a rail of this Module, nothing more; a
    refund an ordinary payment on the rail to the route's address,
    under the commitment the cMIP's rule 5 gives for the refund case,
    the payer of the receipt refunded its payee;
(n) what the rail reveals, as costs, from draft 3's "Costs, stated"
    and "What the chain shows", re-said under the pin: of the payee,
    a public node, a public key and, once a commitment is known, its
    payment's output; of the payer, its coins, its node, its timing;
    of the purpose, an amount in the clear naming a published price
    (DubWeb's principle 10); whether a proof can be checked without
    data that identifies the payer, rail by rail, the cost Money's
    rule 12 requires where it cannot: a proof names no MOR identity
    on either rail, but the chain's proof carries the transaction
    and so the payer's coins, and a Lightning proof carries nothing
    of the payer; say which, and what follows for the receipt's
    sealing; a hosted endpoint learning every commitment and holding
    the request key; a public explorer or Electrum server asked by
    address;
(o) its field 5, the payment cMIP by S-P3's test name, and its field
    6, the anchoring cMIP's stand-in S-A2, named and never filled;
then: what it proves and what it does not (draft 3's "What a verifier
ties together", re-read: the payer is read from the invoice's payer
and never from the proof, so a receipt names no payer and the old
"X paid me" case is read again under Money, rules 11 and 12 and the
frame's §6 guarantee; the payer alone cannot produce a valid proof;
what a node on the route, or anyone watching the chain, can and
cannot do; what a thief with the request key can do, as a cost);
costs, stated, each in a line, the ones Money requires named as such
(the source's reveal; the payer's identifying data; pending with no
clock; fees, floor, exact amounts); client conformance in one list
(the hand-back in words, the lead's answer 5; the nonce; headers
truncated to k; never sweep to the declared key; a header service
said so; a watcher asking its own node); the reference
implementation: the crates as they stand are draft 3's under the old
cMIP, say so, no code in the text, the code half after the pin
rewrites them; open, short; and what left since draft 3, by name, one
line each: claims (the payer's receipt now, Money, rule 11); the
purchase's claim and the salt in the commitment (the cMIP, rule 5;
the nonce the Module's); the old cMIP's items (now the cMIP's rules by
number); the theft window and Money rule 15 of the old core (custody
is task 17's, not the Module's); the anonymous payer's bare key (F113;
the payer is the invoice's payer); the Bitcoin clock reading a
payment's proof as an anchor (F201 to F203; the clock's draft 5 says
so); "a payment counted stays counted" (F205); split services, tiers,
lanes, pooled anything; every Money and Agreements number of the
older drafts; F-numbers kept only here. Formats in words and CDDL
(the frame, §3; Development, rule 2), never as code.

WHERE THE CMIP OR THE TEXT DOES NOT SAY WHAT A MODULE NEEDS: stop
there. Choose nothing in its place: write a stand-in file, labelled
with the rule it waits for and the readings you see, put the
stand-in's name in the Module's text where the choice would go, and
list it in your report under "Findings", split into findings for the
cMIP's draft 2 (DubPay's) and findings for the MOR lead (through the
Dubsar Suite lead), so that DubPay can send them the same day. Known
already and shared, named and never duplicated: S-P1 (the
commitment's bytes and tag), S-P2 (the units' act ids), S-P3 (the
Modules' and the cMIP's act ids), S-A2 (the machine), S-B1 (the
trusted party by role). Yours, one file each under
reports/dubpay/wave-1/rails/stand-ins/, S-R1 onwards: at least the
on-chain contract hash's tag and bytes (the Module's own tag under
MOR/module/, fixed with S-P1 at the test by fire; the nonce's size
and place), and the request message's bytes under the new contract
hash; testnet's successor where a text names testnet. Every stand-in
in a file of its own, never folded into a text.

VECTORS: reports/dubpay/wave-1/rails/vectors-draft-1.json, one file
for both Modules, in field names, test names for every byte string
(invoices, preimages, node keys, request keys, nonces, txids,
headers, block hashes), said in its first lines; what the Module
"reads" of the rail given in the case (an invoice's decoded fields:
network, amount in millisatoshis, h or d, the recovered node key, the
feature bits; a transaction's output and value; the block's index
and headers' count; the chain handed, by network, and whether the
block is on it; the header source named or own node); the commitment
the verifier hands given as a test name, with whether the proof
carries it; regtest and signet by number; made-up identities,
entries, amounts in test units; no real money; no address of any
node, endpoint, explorer, server or wallet. At least one case for
every rule of each Module and for every word each produces, and these
at least: on Lightning, a proof valid (h the commitment, signed by
the pointer's node, the preimage matching); no preimage, pending; h
not the commitment, invalid; a plain description, invalid; signed by
another node, invalid; the invoice's millisatoshis not the value
times 1,000, invalid; another network than the address's, invalid;
an unknown feature bit, unknown; a keysend payment, no MOR payment;
two proofs of one payment hash, one payment; a vault entry's node; a
refund to a route, the payer's node issuing; a signet address with a
regtest unit, invalid. On the chain, a request valid and no paid,
pending; paid without block, pending; j of k, pending; k, valid; the
output not paying the key tweaked by the contract hash (another
commitment, another nonce), invalid; the value not the amount,
invalid; a twin index, invalid; a block not on the chain followed,
unknown; no chain handed, unknown; a header source named, the answer
carrying it; own node, no party; more than k headers, invalid; a
request naming twenty confirmations, counted at twenty; a request
naming fewer than six, invalid; mined again after a reorganisation
before k, the same payment once; a rewrite deeper than k, unknown on
the chain followed now; an address with a tree; an amount below the
floor, no payment; an overpayment, no payment; the refund case; a
second transaction paying the same commitment with another nonce,
another payment; two payments with one nonce reused, two payments
and one address, the stated cost. Each case: what the client hands
the Module, the commitment handed, the question, the expected answer
in the Module's shape (j), the rule it names.

CHECKER: tools/dubpay/wave-1/rails/check-draft-1.mjs, plain Node (18
or later), no dependency, one checker for both Modules. Its first
lines say that it checks the two texts against their vectors and is
not a verifier of the core, decodes no invoice, checks no signature,
no chain, no tweak and no proof bytes (what the Module reads of the
rail is a stand-in the case states), and name task 6 and the cMIP's
rule 9 as what the Modules serve. Each Module's rules numbered on
their own (L1 onwards, O1 onwards) so that a mutant names its rule.
It prints "N cases, N match"; then, for every rule of each Module,
flips at least one expected answer and confirms it fails, and prints
"M mutants over R rules". A checker that cannot be made to fail
proves nothing. Rerun it from a fresh copy before you push and put
the two lines in your report. Beside it, check-citations.mjs, from
tools/dubpay/wave-1/payment/check-citations.mjs: every "the cMIP,
rule N" and "rule 4(x)" in the texts exists in the cMIP's draft 1,
every MIR citation in the pin, every shared stand-in's file on main;
put its line in your report.

README: modules/README.md gains one row for each new draft, in the
style of the clock Modules' rows (draft, session, date, built on,
what changed, where the vectors and checker are), above the draft 3
rows, which stay.

REPORT: reports/dubpay/wave-1/rails/report-draft-1.md, short: what
was written, by section, for each Module; the two checker lines and
the citations line; the stand-ins, by name, shared and yours;
"Findings for the cMIP's draft 2" (where rule 4's lines, the
commitment or the proof's reading do not fit a rail, or fit it only
with a choice), numbered, each with the rule and your lean; "Findings
for the MOR lead" (where the rewrite is the gap), numbered, the same
way; "Questions for the Dubsar Suite lead", with leans; what the code
half after the pin must build for each Module (one list each, no
code); what DubWeb's standard needs from each (what a person is shown
of a rail, its word, its trusted party, the amount and unit, the
entry); what the stranger's read of the set, the cMIP's draft 1 with
these two, should look at first. Marks: TRACED, COUNTED, INFERRED.

DECIDE NOTHING beyond the cMIP's draft 1, the lead's answers above
and draft 3 where both are silent. Where a Module's rule needs a
choice none makes, write the least, label it INFERRED, give the other
reading in the text's last section, and where the choice is the
cMIP's or the core's, make it a stand-in instead. Change nothing in
the cMIP's draft 1 or in the clock Modules: a flaw you find is a
finding, named in your report, not an edit. Quote his words exactly,
typos kept, and never paraphrase them into a rule.

CHECKS BEFORE YOU PUSH: every rule you cite exists, the cMIP's at
dafd075 and the rewrite's at dcde58a7, checked by script; every
stand-in named has its file, yours on the branch and the shared ones
on main; every vector names a rule and every rule of each Module has
a vector (count both); the checker reruns clean from a fresh copy and
fails on each mutant; no line ends in a space; nothing forbidden
(below); only modules/module-lightning-rail-draft-4.md,
modules/module-onchain-rail-draft-4.md, the two README rows,
reports/dubpay/wave-1/rails/ and tools/dubpay/wave-1/rails/ on the
branch.

RULES THAT NEVER BEND. No private key, signing words or key file,
asked for, pasted or committed. Test identities only; regtest or
signet only; no real money: every amount in the vectors is a test
amount in a test unit. No onion address, raw server address, port or
access detail, and no address of any node, endpoint, explorer,
Electrum server, header service or wallet, test or not: a node by a
test key name, an endpoint by a test name, a network by its number.
Never the author's personal name or nicknames: write "Nobody,
allegedly", in files, commits, the branch and the pull request alike.
Nothing from the hosts' folders; nothing of the round's research
copy. The licence of what you write is README.md's (texts CC BY 4.0;
the checker MIT or Apache 2.0). Built on a draft, not a frozen core:
each text says so in its first lines.

HAND-BACK. Commit as "Nobody, allegedly" where the environment lets
you set the author, and never under the personal name. Push the
branch claude/dubpay-w1-e-rail-modules and open a draft pull request
into main titled "DubPay, wave 1 E: the two rail Modules under the
payment cMIP, draft 1", its description three lines at most, saying
it is a draft on the cMIP's draft 1 (main dafd075) for DubPay's
reread and the lead's, not to be merged by you. Never push to main,
never merge, never touch another branch. End your reply with the
branch name, the commit, the file paths, the two checker lines, the
citations line and the pull request link; do not paste the report
into the reply: DubPay reads it from the branch.
```
