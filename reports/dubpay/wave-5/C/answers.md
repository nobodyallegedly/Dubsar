# Answers to the stranger's read of the custody cMIP, draft 1

*DubPay's session W5-C2, 30 November 2026, answering in writing, as `docs/dubs/common.md`, "Final", asks ("every disagreement is answered in writing"), the twenty-one findings of the stranger's read: Dubsar branch `claude/dubpay-w5-c-check` at 06d8e9d, `reports/dubpay/wave-5/C-check/findings.md` and `report.md`. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Every sentence here is DubPay's unless quoted. Marks: TRACED, COUNTED, INFERRED. Used is not checked. Licence: CC BY 4.0.*

"Draft 2" is `custody-draft-2.md`; "the checker" is `tools/dubpay/wave-5/custody/check-draft-2.mjs` with `vectors-draft-2.json`. Draft 1's files and the stranger's are unchanged. Rule numbers as in draft 2's header; MOR main read at 9ceb53b3.

**Count** (COUNTED, by heading in this file): 21 findings; 19 accepted, 2 accepted in part (M7, M11), 0 not accepted. Two of them (B3, M1) and one in part (M7) also go to the MOR lead as questions, with what draft 2 does meanwhile. The four probes P1 to P4 are now vectors (K39, K40, K41, K42), each matching the answer the stranger gave for the text (COUNTED, checker run).

## Breaks

### B1. A routing declaration replaced is a lock change whatever the new one gives: **accepted**

*Traced.* Draft 14 rule 29: a lock change is "a rotation after which a payment that followed the payee's chain as uploaded before it no longer follows the chain as uploaded after it". Draft 15 rule 3: the entry is the routing cMIP's answer "read from the bytes the payer sees". Draft 1's K22 put out a payment to `ana-p2`, the owner's own live pointer, never voided. The stranger is right; draft 1's F10 lean was wrong.

*What changed.* Definitions (a lock change): a routing declaration replaced or removed is a lock change for a payment only where the declaration after it (with none, the flow) gives another entry, run on the bytes that payer saw; same entry, no lock change; cannot be run, C10. C5's second bullet; C10 (a new case); F10 rewritten. New stand-in `S-C8-routing-answer.md` (the routing cMIP's answer, given by hand). Vectors: K22 rewritten (the new declaration gives the vault entry: did not stand); K44 new (the same entry: stood, `kept`); K45 new (cannot be run: shown, no yes or no); K21 rebased on the thief's pointer, the routing replacement giving another entry, so C9 is tested apart from draft 1's reading. Mutant C5:routing-any-replace (draft 1's reading) changes K44 (COUNTED).

### B2. C12's fork message sends the payer to the vault: **accepted**

*Traced.* Rule 3 ("with none declared, the flow"); rule 5's third condition; "A receipt that fails any of them counts for nothing".

*What changed.* C12, third bullet: the wallet pays only the entry rule 3 gives, reading the flow, where rule 3 gives it, as the last pointer before the fork (rule 1), and MUST NOT pay the vault where rule 3 does not give it. K35 now has a vault and no routing declaration: the message says it paid `ana-p1`; K50 new: a routing declaration gives the vault entry, the message says it paid `ana-v-e1`. Mutants C12:fork-vault (draft 1's "or the vault") and C12:fork-last-always each change one of them (COUNTED). F15 added: rule 1's fork sentence against rule 3.

### B3. Identity rule 34's rescue not read, draft 14's closing clause dropped: **accepted; also question 4 for the MOR lead**

*Traced.* Identity rule 34 (an act left out is "valid and shown as disputed" where another identity acknowledged it); draft 14 rule 29: "an act the rotation did not keep holds no pointer, signs no receipt and selects no version, whatever acknowledgement keeps it visible as disputed (Identity rule 34)"; draft 15's MIR has no such clause ("acknowledg" 0 times, COUNTED). Envelopes rule 17: "An act acknowledges another identity's act by naming it in `acks`", so a receipt's `paid` is no acknowledgement, but anyone may acknowledge a thief's pointer in `acks`. The gap sat in draft 1's S-C4 note; the stranger is right that a rule's gap does not belong in a stand-in.

*What changed.* Definitions ("Voided", the clause carried whole, "selects no version" left out since draft 15 selects none); C3 ("never through a voided act, acknowledged or not"); C5, third bullet; C7 (a) ("acknowledged or not"); C13 (the client cites no voided pointer, acknowledged or not); part 1; F13. S-C4 replaced for draft 2 by `S-C4-kept-and-followed-draft-2.md`, which models `acks`. Vectors: K46 (an acknowledged thief pointer: the lock change stands, did not stand), K47 (a voided receipt in the owner's name, acknowledged by a third party: saves nothing), K48 (an acknowledged voided invoice and pointer raise no floor), K52 (the client cites `ana-p2`, not the acknowledged thief pointer). Each has its mutant (C5:ack-rescues, C7:acked-receipt-saves, C3:walk-acked, C13:cite-acked), and each changes its case (COUNTED).

*Meanwhile.* The clause is a narrowing of Identity rule 34 for money, which draft 14 made in the core and draft 15 does not. Draft 2 carries it as its own reading, labelled; whether the next Money pass keeps it in the core is question 4.

## Misleads

### M1. "Never takes away" overstates what C7 does: **accepted; also question 2 for the MOR lead**

*Traced.* The lead's sentence: "a receipt to the entry the receiver's chain showed at payment counts"; draft 14 rule 29: "after it, a payer whose client did not anchor bears the loss". K12: a payer who may have paid while the chain showed the thief's pointer, anchored after the point, is answered "did not stand".

*What changed.* Draft 2 says plainly, in the plain words, part 3 ("What the core keeps, and how this cMIP narrows it"), C7 ("This is where the payer's good faith is narrowed") and part 8's first row ("Narrowed, not left whole"), that it reads "showed at payment" as shown by the owner's receipt or an anchor no later than the point, and that a payer with neither bears the loss after an anchored lock change. "never takes" and "leaves it whole" no longer describe the good faith anywhere in draft 2 (COUNTED: `grep -c -i 'never takes away'` on `custody-draft-2.md` gives 0). S-C7 replaced for draft 2 by `S-C7-core-good-faith-draft-2.md`. F12 rewritten as a clash to be asked, not "another honest reading".

*Meanwhile.* Draft 2 keeps draft 14's reading until the MOR lead answers question 2.

### M2. Draft 14's stated costs to payers dropped: **accepted**

*What changed.* C7 carries draft 14 rule 29's two stated costs ("the owner, by a lock change after receiving payments, can put in doubt ...", and "An old payment never anchored and never receipted can be put in doubt by a later lock change"), quoted whole; C8's stated cost now ends with "Another transaction for the same commitment is another payment, and is not protected." Text only: stated costs decide no case.

### M3. Which clock, where several lock changes affect a payment: **accepted**

*Which.* Each lock change is read on the clock this cMIP's parameters named just before it. *Traced:* draft 14 rule 29 speaks of each lock change in the singular: "Anchors are compared on the clock the payee's chain declared before the lock change". Draft 1's checker read one clock, the one before the first lock change; its text did not say.

*What changed.* C5, first bullet; C6 ("on the clock C5 reads it on"); C9 ("each anchored on its own clock"). Probe P2 is K40: did not stand, `after ana-rot2`. Mutant C5:clock-first (draft 1's checker) changes it (COUNTED). Found while answering: a lock change made after the chain stopped naming this cMIP has no clock of it before it, and counts here as not anchored (C5; F20). No vector holds that case yet (INFERRED from the code, not COUNTED).

### M4. "Earlier" across a fork: **accepted**

*What changed.* Definitions: "earlier" is a strict ancestor through `previous`; version numbers order nothing across a fork. C3: a pointer the walk finds on a side of an undecided fork is read only up to the fork, as draft 14 rule 17 says ("A forked pointer chain counts only up to the fork"). Probe P4 is K42: stood, `fork`. K43 new: an invoice holding one side does not put out a payment to the last pointer before the fork. Mutants C3:version-compare (draft 1's checker) and C3:no-fork-cap change them (COUNTED).

### M5. C10 and C7 (a): the owner's own receipt decides without the point: **accepted**

*What changed.* C7 (a) "needs no point: it is read before C10"; C10: "C7 (a) is read first". The checker reads C7 (a) before testing whether the point is held. Probe P1 is K39: stood, valid, as shown, `before ana-rot1`. Mutant C10:point-first (draft 1's order) changes it (COUNTED).

### M6. "Cannot tell" written as `stood: true`: **accepted**

*What changed.* Part 5, output 2, and C10: "shown, with no yes or no", naming the chain `before` the lock change. K19, K24, K25 (and the new K45) expect `"stood": null` with `"chain": "before …"`; the checker prints "stood: no answer" (COUNTED). Part 5 tells routing's S-R4 not to read a yes there.

### M7. C11 against rule 16: **accepted in part; also question 5 for the MOR lead**

*Accepted.* Rule 16 deems a payment to a payer's refund route to meet rule 5's first two conditions; the MOR lead's answer 7 (MOR pull request 513, to check) lifts the third. So C11 no longer claims to answer rule 5's second condition. C11 now names what it answers: the lead's "which receipt counts after a change of the chain key", read through Identity's "Evidence counts only while its signer's chain keeps it valid". Part 12's step 9.6 is now "open", not "fits for where"; F14 added.

*Not accepted: dropping C11's reading.* The stranger proposes saying C11 answers "when the receipt naming the route stopped being a receipt the payer brings in". Draft 2 says that, and keeps C5 to C10 as how "while" is read. *Why, traced:* Identity's evidence rule says evidence counts "only while its signer's chain keeps it valid", and nothing in MOR has a clock to say when a rotation came. Without a reading of "while", a refund paid in good faith before the payer's rotation would be put out by it. K26 is unchanged in its answer.

*Meanwhile.* C11 reads as above until question 5 is answered.

### M8. Vault payments with no routing declaration: **accepted**

*What changed.* K17 and K18 now hold a routing declaration whose answer is the vault entry paid, and the receipt follows it; answers unchanged (COUNTED).

### M9. C12's "No clock" reaches chains that do not name this cMIP: **accepted**

*What changed.* C12, first bullet: only chains naming this cMIP with no clock; "This cMIP lays no duty on the client of a chain that names no custody cMIP". K49 new: a genesis naming no custody cMIP, nothing said; mutant C12:tell-unnamed (draft 1's bullet) changes it (COUNTED). The warning for that owner goes to Money's next pass: S-C7 draft 2, F16, question 3.

### M10. No default after C2: **accepted**

*What changed.* C2 says what "as the chain stood" is then is not this cMIP's, and that S-C7 draft 2 proposes the same default as where none is named; F17 says it is open; question 3. Text only.

### M11. Part 12 reads a suite `PINS.md` does not name: **accepted in part**

*Accepted.* Part 12 now opens "Read off-pin", says `PINS.md` names no suite, and that MOR main 9ceb53b3 holds v37 (TRACED). F19 added; the Dubsar Suite lead is asked to name one.

*Not done here:* naming a suite in `PINS.md`. *Why:* `PINS.md` moves "on the Dubsar Suite lead's word after the MOR lead's" (`PINS.md`, TRACED); this session's task changes only files under `reports/dubpay/wave-5/C/` and the checker.

## Wording

### W1. Fork word on older pointers: **accepted**

*Which.* The text's: the fork word goes with a payment to the last pointer before the fork or to a side; an earlier pointer stands on the unbroken part of the chain, with no fork word. *Why, traced:* Money rule 1 calls a fork "two pointers naming the same predecessor"; a pointer older than that predecessor is no part of it. C4 says so; probe P3 is K41. Mutant C4:fork-word-any (draft 1's checker) changes it (COUNTED).

### W2. "The payer's receipts" undefined: **accepted**

*What changed.* Definitions ("receipts of the payment", the owner's, and the payer's side: every other, "the payer's, or anyone's who brought the rail's proof in", rule 12's stated cost); C7 (b) and C8 use it; "a third party's anchored receipt protects the payment as the payer's would". K51 new; mutant C8:payer-only changes it (COUNTED).

### W3. K37 passes on a rule the text does not state: **accepted**

*What changed.* C13: "the latest of the owner's pointers not voided by a rotation that counts, acknowledged or not, that it can find where the owner's routes act says its Money acts are found, whichever device uploaded it", with draft 14 rule 17's stated cost quoted ("During a theft window this can cite a thief's pointer ..."). K37 unchanged; K52 new (B3).

### W4. The homeless rotation's point: **accepted**

*What changed.* Definitions ("Its point"): "counts from when the homes the home rule requires publicly hold it ...", the self-hosted sentence, and "For a rotation that moves to new homes (a homeless rotation), the point is read from the new homes' quorum under the new home rule", draft 14 rule 29's, carried. Text only: the vectors give the point by hand (S-C5).

### W5. Grant keys in C7 (a): **accepted**

*What changed.* C7 (a): "Draft 14's (a) also saved a receipt 'signed with a grant key of the payee's whose grant still stands'; grants left Money for Agreements (draft 15's companion, rule 7), and the clause went with them."

### W6. Part 8 and part 9 rows: **accepted**

*What changed.* Part 8 adds the purpose ("passes nothing to anyone new"), rule 3, rule 4 and rule 7. Part 9 adds M2 `refund route`, with the header's own caveat, "never that a refund will be made" (header draft 1 at 96bd525e, TRACED), and a fourth missing line (d), "disputed: ... holds no pointer for money".

### W7. "Moved here whole": **accepted**

*What changed.* Part 4: "the content of draft 14's clock declaration (kind 1), its form the encoding's (draft 14 wrote it as an array, `[ main, ? backup ]`; here it is written by name)".

## Where the stranger and draft 1's report differ

The stranger's report, "Where I differ", names six points. Draft 2 takes:

1. **Good faith "stays the core's" against "a narrowing".** The stranger's reading: draft 2 says it narrows (M1), because under C7 a payer who paid what the chain showed can lose, and the sentence read alone asks for no anchor.
2. **F10's lean against a break.** The stranger's reading (B1), traced to draft 14 rule 29's "no longer follows".
3. **Suite step 9.6, "fits for where", against "unsettled".** The stranger's: the step is now "open", pending question 5 (M7); C11's reading kept meanwhile.
4. **"Not carried" omits the acknowledgement clause and draft 14's stated costs.** The stranger's: both carried (B3, M2).
5. **Agreed points** (F1 to F9 and F11 real; `grep -c -i custody` on the MIR gives 0): agreed again; the count reran at d0f77ae1 gives 0 (COUNTED).
6. **Draft 1's MUST-or-SHOULD question.** The stranger's: dropped as a question. *Why, traced:* Money rule 11 says a receipt "is signed by whoever brings it in: the payee that received, or the payer that paid", and lays no duty to bring one; so SHOULD is this cMIP's own choice (C13, F4), not a gap in the core.

## The questions

The session's five and the stranger's four, merged into one batch for the MOR lead, are in `report-draft-2.md`: B3 is question 4, M1 is question 2, M7 is question 5, M9 and M10 are question 3. Draft 1's question 5 (the number) is dropped: the lead's note gives 17, and only Development's table waits (S-C2).
