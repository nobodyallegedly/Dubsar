# Routing by unit limits, draft 3: the session's report

*DubPay, wave 1 H, 30 December 2026, for DubPay's reread and the lead's. Nothing here is decided. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Marks: TRACED, the words of the pin or of the payment cMIP's draft 1 give it; COUNTED, by a script that can be rerun; INFERRED, this session's. Chapter and rule numbers are the pin's; R, F and C numbers are draft 3's rules, friction items and cases. Texts CC BY 4.0; the two checkers MIT or Apache 2.0.*

**In short.** Draft 2's routing stands on the new core. Of its 40 cases, 39 give the same entry, or the same want of one; the one that changed, C21, is money sent back to someone who declared no routing, which the core now lets land where their receipt says (COUNTED). What is new is at the edges: what is answered when something is missing, when money is sent back, and when the one paid is an agreement. Seven of the ten stand-ins fell, because the core now says what they stood for; three are down to one open point each. Of the six findings for the MOR lead (§6), the first matters most: the core leaves to routing how large a refund may be, and never asks it. And there are two drafts 3: another session handed one back first, under the name this one was given (§10).

## 1. The ground, checked (COUNTED)

- **The pin.** MOR main `dcde58a7`, `docs/mir/next/MIR.md`, sha256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, 1,946 lines. A draft, not a frozen core.
- **After the pin.** MOR main at `51cb6b58` differs from it in two lines and no more, both the MOR lead's, both of 30 December:
  1. Agreements, task 18's row (`21b5e29a`, 15:07): "the payer is the identity the invoice names in `to`" now reads "the payer is the identity, or the agreement by its root, that the invoice names in `payer`". Read as main has it; this cMIP reads the payer from Money, never from that row.
  2. Money, §3, the `rail` line (`f5858da0`, 15:14). This one touches routing: a pointer with a rail twice is not a Money act; a vault with an entry twice is read as none. The text follows main's wording, quotes the pin's beside it and says why (R1; C55, C56).
- **The payment cMIP's draft 1**, Dubsar main `dafd075`: its files are the same at this branch's base, `09d06d2`.
- **The freeze suite v38**, MOR `c894ab4c`, sha256 `18d5f16bb4e44bbcf82f0219a41f86afbf0a6703dcd37539cccd11e99123517d`, 541 lines.

## 2. What was placed, by item of the prompt

| Item | What changed in the words | What did not | Label |
| --- | --- | --- | --- |
| 1. Title, ground, warning | the ground line; the core's own line on Agreements now stands beside his two | his words, exact | TRACED |
| 2. Names, numbers | `payer`, `for`, "the payer's receipt", the baker; types and kinds written once, in part 3. Money's old 1 to 17 fall on the same subjects at the pin, each re-found by its words; Identity's old 31 is now Identity, rule 14, its old 33 Identity, rules 16 and 17; Envelopes' old 23 is Money, rule 2, for this text's use; the old amount line A6 is M4. Draft 2 held no K-number | what each rule says | TRACED |
| 3. The socket | `[ cmip, params ]`, kind 2, no `for`. A broken declaration is read as none, so the flow by default (C44, C45); broken parameters are this cMIP's own answer, not shown (R2) | the owner's `limits` | TRACED; the word not shown, INFERRED |
| 4. Needs | no field 14, on Development's sentence quoted whole; part 6 is two short paragraphs | | TRACED |
| 5. What it reads, who asks | task 16's accepts, word for word, are the vectors' question and nothing else (R1, R12) | nothing rests on what the invoice serves | TRACED |
| 6. The payer's client | Money, rule 3's client conformance quoted whole in part 9, with what the client says each time it does not pay | what it shows a person | TRACED; what it shows, INFERRED |
| 7. The payer | read from the invoice's `payer`, an identity or an agreement by its root; none named, no route counts (R10; C53) | who pays changes nothing of where a payment lands (C51) | TRACED |
| 8. The refund | R10 stands on Money, rule 16, quoted whole: the refund's payee is the payer of the receipt refunded, no longer the receipt's signer; no routing declared, no bound (C21) | within the payer's limit the route, above it the payer's vault (C17, C18) | the question TRACED; the answer DubPay's ground, to check |
| 9. The entry | `paid` in its three cases, positions from 0. R11 lists what Money and the payment cMIP answer first, then runs the routing again | R6 and R7 | TRACED |
| 10. The unit | a limit never meets an amount in another unit (R3; C61); a vault entry of another unit is not valid before this cMIP is asked (C48) | the larger of the two amounts (R4) | TRACED |
| 11. An agreement as payee | no longer "never asked": its Terms may name this cMIP (C46, C47); Terms that are silent, the flow by default (C25); Terms not held, unchecked (C80) | | TRACED; the default INFERRED |
| 12. As the chain stood | Money, rule 5(b), with no anchoring behind it; the fork of R9 re-found in Money, rule 1, quoted | custody is task 17's | TRACED |
| 13. An entry twice | main's wording (C55, C56) | | TRACED |
| 14. The header | M1 to M4 as pinned. M1 now shows which pot was paid, which draft 2 found lacking; no line is added | what a client shows beside the header | TRACED |
| 15. The suite | fifteen rows: ten pass, five do not fit, none fails; one step draft 2 did not list is named below them | nothing of it rewritten | INFERRED, by reading |
| 16. Part 13 | of draft 2's sixteen, six answered, three answered in part, seven kept; F17 to F26 new; what left, in nine lines | | INFERRED |
| 17. Stand-ins | §4 | their old text, whole, below the new | TRACED |

**Two words moved with the pin.** An entry is now *shown*, where draft 2 said valid (F18). And what is not held is always *unchecked*, by name, never the flow: an invoice, a Module's specification, a chain, an agreement's Terms, another cMIP. Draft 2 never used the word (COUNTED).

## 3. The checkers (COUNTED)

From a fresh copy of the branch's files:

```
node tools/dubpay/wave-5/routing/check-draft-3.mjs
85 cases, 85 match
64 mutants over 12 rules

node tools/dubpay/wave-5/routing/check-citations.mjs <the MIR at the pin>
217 distinct citations, 217 found
```

The first exits 1 under each of the 64 mutants run alone. It checks that the text and its vectors agree, and is no verifier of the core. The second checks that what is cited exists, not what is said of it; it also holds the vectors' names and numbers against the pin's own tables (26 of 26). With `--quotes` it looks up every quotation of three words or more, 205 of them; the 12 found in none of the pin, the payment cMIP and draft 2 were read by eye against their own sources.

**The vectors.** Draft 2's 40 cases kept by id, none fallen; 45 new. In them 114 payee pointers, 45 receipts, 36 invoices, 77 vaults and 78 routing declarations; every pointer, receipt and invoice reaches a text. The answers: 48 shown, 9 not shown, 14 unchecked; of receipts, 6 valid and 8 not valid. Twelve cases rest on a stand-in and five on a reading no text gives, and each says so. Every rule has a case, and every case names a rule.

## 4. Stand-ins

- **Fallen (7):** S-R1, S-R2, S-R3, S-R7, S-R8, S-R9, S-R10. S-R2 falls rather than narrows: the one thing left of it, key 0, is this cMIP's own form.
- **Narrowed (3):** **S-R4**, to which routing declaration stood for a payment already made; **S-R5**, to what bounding a refund means and whether the payer's vault stands in above the limit; **S-R6**, to the form in which an agreement's Terms name a routing cMIP and its parameters.
- **Standing whole:** none.

## 5. Findings for the payment cMIP's draft 2

1. **A Module's answer has no place for the order of a payment** (the payment cMIP, rule 4(j)). Money, rule 5, says what would show it: "the rail Module's answer under task 6 (rule 9), and no anchoring". The list in 4(j) holds no order, so a receipt to a pointer since replaced is always not shown (C58). *Lean:* the Module states what its proof shows of the order, or says that it shows none. It falls if item B4 of the MOR lead's list is taken (§6). TRACED.
2. **A refund that does not land on the route** (the payment cMIP, rules 15 and 16). Rule 15 quotes Money, rule 16, up to "(c) does not apply" and leaves out how the sentence ends: "the routing answer of rule 3 not bounding it; whether anything bounds it is the payer's routing cMIP's (task 16)". Nor does it say how a refund paid into the payer's vault is receipted. *Lean:* quote it whole; one line that such a refund's `paid` is `[ 1, chain-act, entry ]`, read as any payment to that identity (C42). TRACED; the line INFERRED.
3. **Whether the receipt refunded must itself be valid** (the payment cMIP, rule 15). It asks that the receipt be held, the payer's, and carry a route; a receipt whose proof fails passes all three. *Lean:* its route counts only where the receipt is itself valid. No case here rests on it: the checker refuses one. INFERRED.
4. **The units a Module carries decide whether a payer has anywhere to pay** (the payment cMIP, rule 4(c); here R6, R8). *Lean:* say that the list is closed, and read before paying. INFERRED.
5. **A citation** (the payment cMIP, rule 10 and part 9): positions displayed from 1 are cited to the frame, §2; the line stands in the frame's "How to read this document" and its Appendix B. TRACED.

## 6. Findings for the MOR lead

All INFERRED, the words quoted TRACED. "The list" is `docs/lead/notes/2026-12-31-money-second-coffee.md` at MOR main; each finding names the item it joins, where there is one, and says only what that item does not.

1. **How large a refund may be is left to routing, and never asked of it** (Money, rule 16; task 16's row; joins B11). In plain words: a person's receipt says where money sent back to them should go, and it is signed with the key on their phone. Whoever steals the phone can name their own place, for a refund of any size. Money, rule 16, says of a bound: "whether anything bounds it is the payer's routing cMIP's (task 16)". But the row asks only where a payment lands, through the payee's chain; and "a cMIP's answer to a question the core did not put is no answer of the core" (Development, rule 7). B11 says whose the bound is, not what it does. Two points are open: does a bound say where the refund lands, so that a receipt to the route above the limit is not valid, or does it bind the client alone; and does the payer's vault stand in above the limit? *Lean:* the first, and yes (R10, R11; S-R5; C18, C43). The row would then add, to what it accepts, "for a refund, the receipt refunded, asked through the payer's chain", and to what it produces, "or its refund route".
2. **An agreement whose Terms say nothing of where to pay** (Money, rules 3 and 4; joins B13). The default of rule 3 is read from a chain, and an agreement has none; rule 4 sends the question to its Terms and "specifies no single way". B13 answers a receipt already paid, not the payer who asks where to pay. *Lean:* the same default, the `rails` of the agreement's counting pointer, in order (R12; C25). Should B13's clause be taken, no answer here moves: no case asks of a receipt paid to an agreement.
3. **The third condition needs a point in the chain as the second does** (Money, rule 5(b) and (c); joins B4). B4 mends (b): the pointer or vault counted "at a point of the chain the verifier holds". Left as it is, (c) may then undo the mending: read on the chain as it stands now, Money's rule 3 gives the newer entry, so a receipt to a pointer since replaced, or within a limit since lowered, would pass (b) and fail (c). Nor does the sentence of rule 5 on the order name a rotation that changed only the routing declaration, though the table in Money, §7, says "a later pointer or a rotation". *Lean:* B4's words for (c) too: the entry rule 3 gives at a point of the chain where that pointer or vault counted (R11; S-R4; F24, F26; C58, C70).
4. **"One entry"** (task 16's row; Money, rules 5(c) and 17; joins B2). Money, rule 17, knows a payer "that finds nowhere to pay", and the row has no word for it. And a payment within the limit that went to the vault, the safer pot, counts for nothing (C40). *Lean:* the row reads "one entry of the payee's pointer or vault, or none", and (c) "an entry rule 3 admits". B2's lean, any rail by default, moves only the default.
5. **One wrong hash in a routing declaration** (Development, rule 8; the frame, §2). Development, rule 8, says of a cMIP named in a socket of a task it does not declare: "the act that so names it is invalid". Here that act is a genesis or a rotation, and "An act of Identity is checked in Identity alone, by Identity's rules, whatever rests on it" (the frame, §2). *Lean:* the frame's line decides: the socket is filled with nothing, the default answers and the chain act stands; one clause in Development, rule 8, for tasks 16 and 17 (F25).
6. **The word for the entry itself** (Money, §7). The table has rows for a routing cMIP not held and for a receipt to the wrong entry, and none for the answer. *Lean:* a row: shown, as shown, the entry a payment lands in, or that there is none (F18).

Of the list's other items: its C11, on the amount the rows accept, is enough for R4 as leaned; its B8, a check that fails decides over one left unchecked, moves no answer here but, on one reading, that of case C58.

## 7. Questions for the Dubsar Suite lead

1. **The word for what a cMIP works out.** Shown here, valid in draft 2 (F18); the other three finals meet the same choice. *Lean:* one habit for the four: valid of an act or a proof, shown of what is worked out from them.
2. **This cMIP's own act id** does not exist yet; the text says so in part 6, and the vectors write a test name. *Lean:* the payment cMIP's S-P3 widened to every specification of DubPay's, rather than one more stand-in here.
3. **Which draft 3 is reread** (§10). *Lean:* this one, since it follows the prompt as it was last given; the other's table in its R11 is worth taking into the text.
4. **The suite's rows that do not fit**, five here. *Lean:* DubPay hands them over in one list, once the four finals' passes are in.

None of these is for Nobody, allegedly. One thing is, and goes to him with the hand-back: which branch this work should stand on (§10).

## 8. What conversion's pass can take

- **The vectors' shapes:** a declaration's value bare, the vault as its list, `paid` in its three cases, a rail Module's answer as the payment cMIP writes it, one act to a line. The checker refuses an act outside its form or with no route to a text, unless the case names it.
- **The name-to-number table:** `numbers` and `field_names` in the vectors; `check-citations.mjs` holds them against the pin's own tables.
- **The unit line:** units are compared as act ids and never converted; a receipt's unit is the Module's (Money, rule 9) and, for a vault entry, the entry's (Money, rule 5(a)); "An amount in one unit meets no amount in another" (Money, rule 15). Cases C48 and C61.
- **`check-citations.mjs`**, with its paths changed. It reads a rule number with no chapter beside it as missing, which found several here.

## 9. Where the prompt, or draft 2, and the files differ

The files were followed each time.

1. The prompt writes the declaration `[ routing, params ]`; the pin's table names its items `[ cmip, params ]`.
2. It puts the `rail` line in Money, §2; the line stands in Money, §3.
3. It reads the title of S-R10, "telling the payer", as what a client tells the payer; the file was about telling who the payer is. Both are placed: the first in part 9, the second in R10.
4. It lists a fingerprint in a Module's answer in test form; the payment cMIP's vectors write none, the Module being the receipt's field 0. These follow them.
5. It counts 51 vault-shaped objects in draft 2's vectors: they are 38 vaults, 12 expected entries and one `paid` (COUNTED). The first became lists, the others `[ 1, chain-act, entry ]`.
6. Draft 2 quoted v38's refund bound as a sum "over every payment"; those words were Money draft 14's, and v38 at this commit does not hold them (COUNTED). The row now says so.
7. It names the branch `claude/dubpay-w1-h-routing-pass`, which another session had already pushed: §10.

## 10. Beside pull request 117

Another session handed back a draft 3 earlier the same day, on the branch and under the title this prompt gives. Its report quotes a prompt worded otherwise on refunds, so it seems to follow an earlier wording. Nothing on its branch was touched; this pass is on `claude/brave-goldberg-agh3gf`. Its report was read before this text was written, and its text after.

- **Where they differ.** A refund: there this cMIP is "not asked" and S-R5 falls; here R10 answers it (item 8). An agreement as payee: there never asked; here its Terms may name this cMIP (item 11). There 75 cases and 52 mutants; here 85 and 64.
- **What this one took from it.** Its report named first most of what stands in §5 (1, 2, 4, 5) and §6 (3, 4, 5, and part of 1); each was read again on the pin before it was written here. Reading its text against this one found two faults here, now mended: "nowhere to pay" was said while a rail's Module was not held (R8; C85), and an invoice not held stopped an answer it could not change (R4; C84). It also gave the reading of C58 its item (F26), and found the step of the suite draft 2 had missed.
- **What only this one has.** The refund's bound and its cases; an agreement's Terms naming the routing; the answers where a chain, an agreement's Terms or the specification of the Module paid on is not held; findings 3 of §5 and 6 of §6.

## 11. Limits

- Used is not checked. That the text and its vectors agree shows that they say the same thing, not that the routing is right.
- Every rail Module's answer in the vectors is written by hand; no case runs a Module, a chain, a signature or a byte.
- No case asks of a receipt paid to an agreement: whether such a pointer is the agreement's own is Agreements' answer, and is taken as given.
- The suite's verdicts are one session's reading, not a run.
