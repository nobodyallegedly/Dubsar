# Findings: a stranger's read of "Custody by the owner's clock, draft 1"

*DubPay session W5-C-check, 30 November 2026. A reading by a session that has not seen DubPay's reasoning, as `docs/dubs/common.md`, "Final", asks. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Every sentence here is this session's, a proposal for DubPay to answer in writing; nothing is decided. Marks: TRACED (to a rule, a line or a case), COUNTED (by the checker, rerunnable), INFERRED (this session's). Used is not checked. Licence: CC BY 4.0.*

Written before reading the session's `report.md`; where this reading differs from it, see `report.md` here.

## What was read

- **The text:** Dubsar, branch `claude/dubpay-w5-c-custody` at `0858a50`: `reports/dubpay/wave-5/C/custody-cmip.md`, `vectors.json`, `stand-ins/` (S-C1 to S-C7), `tools/dubpay/wave-5/custody/check.mjs`.
- **The ground (MOR):** Money draft 15 at `d0f77ae1` (MIR, companion, report; the MIR's SHA-256 `1994a93f…` matches `PINS.md`, TRACED); Agreements draft 26 at `6b058a9a` (SHA-256 `58ad8a2f…` matches `PINS.md`, TRACED); the header, draft 1, at `96bd525e`; on MOR main `16e8a6b` (30 November, 18:19): `spec/MIR-money-draft-14.md` (rules 6, 17, 29, "The clock"), `spec/MIR-identity-draft-16.md` (rules 4, 28, 31, 33, 34, "Evidence counts only while its signer's chain keeps it"), `docs/lead/notes/2026-11-30-answers-mo1.md` (first written in MOR pull request 513, `bc1a46e3`), `docs/lead/principles.md`, `docs/lead/what-stands-now.md`.
- **Dubsar main** `b9a7f6f`: `docs/dubs/common.md`, `docs/dubs/cmip-form.md`, `docs/dubs/dubpay.md`.

"Rule N" is Money draft 15's; "d14 rule N" is Money draft 14's; "Identity rule N" is draft 16's; "the lead's sentence" is "The payer's good faith stays the core's sentence: a receipt to the entry the receiver's chain showed at payment counts."

## 1. The checker (COUNTED)

On a fresh copy (`git archive 0858a50`): 38 cases, 38 match, 0 mismatch, exit 0; 33 mutants over 13 rules, none left unkilled; answer words given: valid, as shown, fork, shown. SHA-256 of `vectors.json` `66569101…`, of `check.mjs` `cf319ea6…`.

- **Flipped answer:** K12's `expected.stood` from `false` to `true`, in a copy passed as the checker's argument: "MISMATCH K12", 37 match, 1 mismatch, exit 1.
- **Flipped rule:** K10's `expected.rule` from `C8` to `C6`, in another copy: "MISMATCH K10 [named C6: DID NOT decide it]", 37 match, 1 mismatch, exit 1.

Both fail as they should. Four probe cases (below, P1 to P4), written as vectors in a scratch copy and run through the unchanged checker, show where the checker and the text part (COUNTED: 4 cases, 4 mismatch against the answer the text gives, as this session reads it). The probes are not added to the text; they are offered to DubPay.

## 2. Findings

Severity: **breaks** (the text gives an answer a rule it rests on does not allow, or takes away what the core keeps), **misleads** (two honest readers, or the text and its checker, part), **wording**.

### Breaks

**B1. A routing declaration replaced is a lock change whatever the new one gives.** *Where:* definitions ("a routing declaration it replaces"), C5's last sentence, K21, K22; friction F10. *Rules:* d14 rule 29 defines a lock change as a rotation "after which a payment that followed the payee's chain as uploaded before it no longer follows the chain as uploaded after it", and an affected payment as "one that followed the chain as uploaded immediately before it and no longer follows it after"; its examples are "a voided pointer, a vault limit lowered or removed, an entry or source replaced" (TRACED). Draft 15 rule 3: the entry is the routing cMIP's answer "read from the bytes the payer sees" (TRACED). The cMIP makes every replacement of the routing declaration a lock change for every payment that followed it, even where the new declaration would give the same entry: in K22 the payer paid `ana-p2`, the owner's own pointer, never voided, and the answer is "did not stand" because the owner replaced its routing declaration and the payer anchored after (TRACED, K22; checker output). Draft 14 never let a raised limit or an unchanged answer put a payment out; this reading takes good faith from a payer who paid the owner's live pointer. *Fix:* a routing replacement is a lock change for a payment only where the routing cMIP named after it, run on the bytes the payer saw, gives another entry; where it cannot be run, C10 (shown). Rewrite K22 with the new declaration's answer; rebase K21 on a voided pointer so that C9 is tested apart from this reading.

**B2. C12's fork message sends the payer to the vault.** *Where:* C12, third bullet ("pay only the last pointer before the fork or the vault"), K35. *Rules:* rule 3: "Where the payee's chain declares a routing cMIP, the entry to pay is that cMIP's answer …; with none declared, the flow"; rule 5's third condition: the entry must be "the one rule 3 gives"; "A receipt that fails any of them counts for nothing" (TRACED). Paying the vault where rule 3 gives the flow makes a receipt that counts for nothing. *Fix:* "pay only the last pointer before the fork, or the entry rule 3 gives where that is no side of the fork".

**B3. Identity rule 34's rescue is not read, and draft 14's clause closing it is dropped.** *Where:* definitions (a pointer "it leaves out or disowns (void, Identity rule 34)"), C3 ("never through an act a rotation that counts voided"), C7 (a); S-C4 ("Acts that Identity rule 34 keeps as disputed (relied on) are not modelled; the vectors hold none"). *Rules:* Identity rule 34: a left-out act is void "unless another identity acknowledged it (… by an act of a type the Identity, Money or Agreements MIR defines …); then it is valid and shown as disputed" (TRACED). D14 rule 29 closed this for money: "an act the rotation did not keep holds no pointer, signs no receipt and selects no version, whatever acknowledgement keeps it visible as disputed (Identity rule 34)" (TRACED). The cMIP quotes the first half in C3's italic and drops "whatever acknowledgement keeps it visible as disputed". A payer's receipt names the thief's pointer in `paid`: one reader takes that as an acknowledgement, so the pointer is valid and disputed, never void, no lock change exists by the cMIP's definition, and K12's payment stands forever (C3); another reader answers "did not stand". The gap sits in a stand-in's note, not in the rule text, which the form forbids in spirit ("never folded"; here, a rule's gap is hidden in a stand-in). *Fix:* carry d14's clause into the definition of a lock change, into C3 and into C7 (a); add a vector with an acknowledged thief pointer and a thief-signed receipt a third party acknowledged.

### Misleads

**M1. "Never takes away" the payer's good faith overstates what C7 does.** *Where:* plain words, part 3 ("What the core keeps"), part 8 (first row), C7, K12, F12; S-C7. *Rules:* the lead's sentence (TRACED); companion 2.1: "a payer who paid the entry the receiver's chain showed has done right" (TRACED); d14 rule 29: "after it, a payer whose client did not anchor bears the loss" (TRACED). In K12 a payer who may have paid while the chain showed the thief's pointer, but anchored after the point, gets "did not stand", and rule 5 then counts the receipt for nothing. The cMIP reads "showed at payment" as "shown by an anchor at payment", draft 14's choice; the lead's sentence read alone asks for no anchor. That is a narrowing, not "leaving it whole"; F12 calls the other reading "not a clash with a rule". *Fix:* say plainly in part 3 and part 8 that this cMIP reads "showed at payment" as provable by the owner's receipt or the payer's anchor, and that a payer without either bears the loss after an anchored lock change; ask the MOR lead whether the core's sentence allows that (questions, `report.md`).

**M2. Draft 14's stated costs to payers are dropped.** *Where:* C7, C8, C9. *Rule:* d14 rule 29's italic: "the owner, by a lock change after receiving payments, can put in doubt every payment it affects whose receipt the rotation did not keep (disowning its own receipt included) and whose claim is not anchored by the point"; "An old payment never anchored and never receipted can be put in doubt by a later lock change"; and after C8's quoted cost, "Another transaction for the same commitment is another payment, and is not protected" (TRACED). The cMIP keeps "anchor or bear" but not what it costs an honest payer, the side the core protects. *Fix:* carry the three sentences as stated costs under C7 and C8.

**M3. Which clock, where several lock changes affect a payment.** *Where:* C1, C5, C6, C9. *Text:* C5 compares anchors "on the clock the owner's chain named before the lock change"; C1 reads the declaration "before the first lock change". The checker reads one clock, the one before the first lock change, for every lock change (check.mjs, `declSeq`, `clockDecl`). *Probe P2* (COUNTED): no clock at genesis; rotation 1, never anchored, voids the thief's pointer and names clock a; rotation 2, anchored on clock a at 120, replaces the routing declaration the payment followed; the payer's anchor at 130. Read per lock change, rotation 2 decides: did not stand. The checker: stood, before rotation 1 (C6, no clock). *Fix:* say which; add P2 as a vector.

**M4. "Earlier" across a fork.** *Where:* C3, first bullet; C4. *Probe P4* (COUNTED): a fork at p1 (p2a, p2b), p3a after p2a, an invoice holding p3a, a payment to p2b. C4: "a payment … to either side, stood … fork"; the checker compares version numbers and answers "did not stand", no fork. *Fix:* define "earlier" as "an ancestor through `previous`", and say what C3 does with a pointer on the other side; add P4.

**M5. C10 and C7 (a): the owner's own receipt decides without the point.** *Where:* C10 ("Where the verifier lacks what it needs to decide C7 or C8"). *Probe P1* (COUNTED): K24 plus a receipt of the owner's, on a kept line. C7 (a) decides it, the point unread: valid, as shown. The checker answers shown (it tests the point before C7 (a)). *Fix:* the checker reads C7 (a) first, or C10 says it comes first; add P1.

**M6. "Cannot tell" written as `stood: true`.** *Where:* K19, K24, K25; part 5, output 2. Part 5: where it cannot tell, the answer is "shown, … then naming the chain the payment followed". The vectors write `"stood": true` beside `"words": ["shown"]`, and the checker prints "stood: yes". Routing's S-R4, or any reader of the field, reads a yes the text never gives. *Fix:* `"stood": null` with `"chain": "before …"`.

**M7. C11 against rule 16.** *Where:* C11, K26. *Rule:* rule 16: "A payment to the refund route a payer's receipt names meets rule 5's first two conditions as a payment to a rail of the payer's own naming" (TRACED). Rule 5's second condition is the one this cMIP answers ("as the chain stood for that payment"); for a refund route draft 15 deems it met, so C11 has no question to answer under rule 5. What takes the route away in K26 is Identity's "Evidence counts only while its signer's chain keeps it" (the route's receipt voided by the payer's rotation), and the question whether it was voided before or after the refund was paid. The MOR lead's answer 7 also changes rule 16's third condition. *Fix:* C11 says it answers when the receipt naming the route stopped being "a receipt the payer brings in" (Identity's evidence rule), not rule 5's second condition; ask the MOR lead.

**M8. Vault payments with no routing declaration.** *Where:* K17, K18. *Rule:* rule 3, "with none declared, the flow" (TRACED). Both cases pay a vault entry on a chain that declares no routing; by rule 5's third condition such a receipt counts for nothing before custody is reached. C8's proof-clock reading is tested on a payment the core rejects. *Fix:* add a routing declaration the payment followed.

**M9. C12's "No clock" reaches chains that do not name this cMIP.** *Where:* C12, first bullet ("or naming no custody cMIP"); C1. *Rules:* d14 rule 6, "No clock"; companion 2.1: rule 6's "No clock": "the custody cMIP" (TRACED). C1 says this cMIP answers only for chains naming it; C12 lays a duty on clients of owners that never named it. With no custody named, no text then carries draft 14's warning. *Fix:* keep the bullet for chains naming this cMIP; send "with no custody named, the owner is told" to Money's next pass (S-C7) as a finding.

**M10. No default after C2.** *Where:* C2, K30; S-C7. S-C7 gives a default only where no custody cMIP is named. Where the chain names this cMIP with parameters outside its grammar, the answer is shown, and rule 5's "as the chain stood" has none. *Fix:* S-C7's default covers C2's case too, or friction says it is open.

**M11. Part 12 reads a suite `PINS.md` does not name.** *Where:* part 12 (v38, MOR branch `claude/freeze-suite-v38-rewrite-n7xipv`, `c894ab4c`). *Rule:* `docs/dubs/cmip-form.md`, part 12: "at the version `PINS.md` names"; `PINS.md` names no suite (TRACED). *Fix:* the Dubsar Suite lead names a suite in `PINS.md`, or part 12 says it reads one off-pin.

### Wording

**W1. Fork word on older pointers.** *Probe P3* (COUNTED): a fork after p2, a payment to p1. C4 gives "fork" for "the last pointer before the fork, or … either side"; the checker adds "fork" to every payment once any fork exists. *Fix:* one or the other, said.

**W2. "The payer's receipts" undefined.** C7 (b) and C8; the checker counts every receipt of the payment not signed by the owner (check.mjs, `payers`). Rule 12's stated cost: "anyone holding a push rail's public proof can bring it in as a receipt" (TRACED). *Fix:* define them so, and say a third party's anchored receipt protects the payment.

**W3. K37 passes on a rule the text does not state.** C13 says "the latest of the owner's pointers it can find"; K37 expects the voided thief pointer skipped; d14 rule 17's italic says such a client "can cite a thief's pointer" during the window (TRACED). D14's "where the payee's routes act says its Money acts are found, whichever device uploaded it" is dropped. *Fix:* write "not voided by a rotation that counts" into C13, or change K37.

**W4. The homeless rotation's point.** D14 rule 29: "For a rotation that moves to new homes (a homeless rotation), the point is read from the new homes' quorum under the new home rule", and "counts from when the homes … publicly hold it" (TRACED). The definition of the point drops both. *Fix:* carry them.

**W5. Grant keys in C7 (a).** D14 rule 29 (a) also saved a receipt "signed with a grant key of the payee's whose grant still stands"; grants left Money (companion 2.1, rule 7). *Fix:* one sentence saying the clause went with grants, to Agreements.

**W6. Part 8 and part 9 rows.** Part 8 lacks rule 4 (C1 rests on it), rule 7 (C3 rests on who signs an invoice) and the purpose's "passes nothing to anyone new: what is paid to someone stays theirs". Part 9 lacks M2 `refund route` (C11 reads it; header draft 1, M2). *Fix:* add the rows.

**W7. "Moved here whole."** Part 4: d14's clock is `[ main, ? backup ]`, an array; the cMIP writes a map `{ main, ? backup }`. *Fix:* "its content moved here, its form the encoding's".

## 3. Part by part (item 4 of the task)

The thirteen parts are all there (TRACED): title and "built on" with the tagged hash; the warning in a box, first after the title, with draft 26 §0's line and both of his lines, quoted exactly; part 3 states the task (custody, number pending, S-C2) and says plainly there is no row to quote (F1); part 8 names rule 8, rule 15 and rule 12 among Money's guarantees, with rules 1, 2, 5, 9, 11 and 16 (W6 for what is missing). Seven stand-ins, each in its own file, each labelled "stand-in: … waits for …" (COUNTED by listing: 7 files, 7 labels). None is folded into the text; but S-C4 carries a gap of the rule text (B3).

## 4. The friction (part 13)

F1 to F11 are real (F1's count reran: `grep -c -i custody` on the MIR at `d0f77ae1` gives 0, COUNTED; "good faith" also 0). F10 is real, its lean is not (B1). F12 is a clash with the lead's sentence as written, not only another reading (M1). Missing: Identity rule 34's rescue (B3); rule 16 against C11 (M7); C12's fork message and rule 3 (B2); the "No clock" warning with no custody named (M9); a payment to an agreement's pointer has no custody at all, though an actor's stolen key can sign it (C1, rule 4: whose is it, Agreements §5.6?); the suite off-pin (M11).

## 5. Count

3 breaks, 11 misleads, 7 wording: 21 findings (COUNTED: `grep -c '^\*\*B[0-9]'`, and the same for `M` and `W`, on this file).
