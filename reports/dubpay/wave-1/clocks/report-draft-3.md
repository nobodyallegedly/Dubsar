# The two clock Modules, the stamp act's format and the on-chain rail's draft 4 placed: the session's report, draft 3

*DubPay, wave 1 G, 30 December 2026. Built on the anchoring cMIP, draft 1 (claude/dubpay-w1-a-anchoring-cmip, ecedcf2), on the MIR's rewrite at MOR main `dcde58a7150de1757c5a1a4db41133a91279ad3e`, `docs/mir/next/MIR.md`, sha256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, 1,946 lines, both checked: a draft on a draft, not a frozen core. Licence: CC BY 4.0 (`LICENSE-DOCS`); the checker and the citations script MIT or Apache 2.0. Marks: TRACED (to a rule or a line), COUNTED (by a script that can be rerun), INFERRED (this session's). Nothing here is decided. For Nobody, allegedly, through DubPay's reread and the Dubsar Suite lead's.*

**In plain words.** The two clock texts were brought up to date. No rule is new, and no old answer changed. A timestamp server may publish a list of what it has stamped. Until now our text only pointed at an older draft for the form of that list, and the older form held no signatures, so a reader could check nothing with it. The form is now written out, with the server's own signature beside each line. The Bitcoin clock leans in five places on the text for payments made on the chain, and that text has a new draft. All five now point at it, and three of them had to change what they said. Two questions are left for the Dubsar Suite lead, in §7.

## 1. What was placed

**The stamp act's format** (timestamp clock, rule T3; the lead's answer 1 of 14:59). A stamp act is a list of entries, each an act id or null, a time in whole seconds, and the stamp's signature as rule T4 gives the proof. A reader handed the act takes the server's reach from it, each entry on its own signature. An entry that lacks one, or whose signature does not check, is not read, and the act is still the server's publication. "in draft 2's form" left the text. Rule T5 now says that a stamp may be handed as an entry; rule T7 did not change.

**Answer 6, every bound key counts** (rules T6 and T10, and part 16, item 6; the lead's answer 2). Marked as standing, with wave 1 C's reason quoted.

**The five lines on the on-chain rail Module** (Bitcoin clock; TRACED to its draft 4):

| Line | Draft 4 | What became of it |
|---|---|---|
| the networks' numbers, rule B2 | rule O1 | the same numbers; the Bitcoin units Module is no longer named beside the rail, since it numbers no network |
| the one canonical position, rule B3 | rule O9 | the same in substance; the rail tests the index's bits, the clock tests `count` |
| the tweak, rule B3 | rule O5 | **changed**: the rail tweaks by its contract, a hash over the commitment and a nonce, and no longer by the commitment itself; that the two are told apart by their tags is said in draft 4's words |
| the chain followed, rule B5 | rules O1 and O7 | **changed**: a regtest chain may start anywhere; the line on another network's chain follows, and case B12 stands |
| why six, rule B10 | rule O11 | **changed**: six is the least a payment needs, no longer "one number for payments and entries" |

**The headers and the README's two rows**, as the prompt has them. Part 15 of each text lists what left it in this pass.

**Where this session had to choose** (INFERRED):

- **The form lets an entry go without its signature** (part 16, item 11). The prompt asks that such an entry be not read while the act stays the server's publication. Were the signature required, the whole act would be no stamp act (Development, rule 2).
- **An entry stands on its own signature, whatever becomes of the act that lists it** (part 16, item 12): question 2.
- **`count` and the index's bits refuse the same second place** wherever the tree pairs a node with itself, since that place lies past the end of the row. They can part only where an anchorer puts one leaf in a batch twice: the clock takes both places, and the rail's test may take the first alone. Both show one act at one point, so nothing turns on it.

**The ground.** The lead's two answers of 14:59 are TRACED to this session's prompt alone; they are not in the repository. Two lines of the MIR moved on MOR's main after the pin: Agreements, task 18's row (`21b5e29a`), and Money's rail line (`f5858da0`), which stands in Money, §3, not §2 as the prompt has it. Neither touches the clocks, and the pin was read. The prompt puts the clock's batch root under the anchoring's tag; it is under the clock's own, `MOR/module/bitcoin-clock/root`, as draft 4 of the rail also says. Wave 1 E's pull request was merged while this session ran (`6668f4d`), its on-chain draft 4 byte for byte the one at `3588518`.

## 2. The checks

COUNTED, from a fresh copy of the branch:

- `node tools/dubpay/wave-1/clocks/check-draft-3.mjs`: **63 cases, 63 match**; **76 mutants over 24 rules**; no reading left untold, no flipped expectation missed, exit 0. Wave 1 C's checker still prints its own 56 and 70.
- **Kept and added.** The 56 cases differ from draft 2's in the two Modules' test names alone. Added, for the stamp act's form only: T29, the reach read from a stamp act; T30, a signature that does not check; T31, a null entry; T32, a key the server's chain no longer counts (rule T10); T33 and T34, an entry without its signature, not read, and the act still the publication; T35, the entry of a stamp act that is itself not valid (question 2).
- **From outside the checker**, by a throwaway script that is not in the repository: each of the 48 distinct mutants was forced on as the running rule, each of the 63 expected answers was spoiled, and each stamp act was put out of rule T3's form in five ways. The checker failed every time.
- **Citations.** `check-citations.mjs`, with the pin, the anchoring cMIP's draft 1 and the on-chain rail Module's draft 4, over the two texts, the stand-ins, the vectors and this report: **119 distinct citations, 119 found**. It now takes the five texts as arguments, so a new draft of one needs no change in it, and it reads forms that wave 1 C's patterns passed over, ranges of rules among them. It lists what it cannot check: sections of briefs, notes and other reports, and two older drafts' rule numbers. Those were read by hand.
- **Quotations.** Every passage the two texts quote was found word for word in its source, bold marks and a first capital aside, by a throwaway script as well.

A count says that the texts and the vectors agree, nothing more.

## 3. The stand-ins

- **S-B1**, the header source's trust, and **S-B3**, the two Modules' act ids: both stay, with the new drafts' names.
- **S-B2**, the stamp's form: stays fallen; its file says that this pass wrote the stamp act's format.
- **S-A2**, the Modules' machine, is the cMIP's, named in part 14 of both texts. No new stand-in.

## 4. Findings for DubPay's reread of wave 1 E

On the on-chain rail Module's draft 4, which was not edited:

1. **The three differences of §1.** The contract as what is tweaked, the regtest start, and six as a least: the clock's lines moved to draft 4's words, and nothing in draft 4 has to change for them.
2. **Rules O1 and O7 lean on rule B5 for a regtest chain from any start.** The clock's draft 5 did not say it; it asked the genesis block of every network. Draft 6 does.
3. **Rule O1 credits the Bitcoin units Module with the networks' numbers.** That text has one unit per network and no number (`modules/units-bitcoin-draft-1.md`). Lean: the credit goes.
4. **The two texts cite each other**, rules O1 and B2 for the numbers, rules O7 and B5 for the chain followed. Each writes the words out, so nothing is left undefined.
5. **Rule O7 refuses a transaction 64 bytes long; the clock never says so.** Nothing seems to turn on it: both ask for a Taproot output, and a transaction with one input and one such output is at least 94 bytes (INFERRED). Reported, not placed.
6. **S-E3 names the clock.** Which chain network 1 names is open for rule B2 too, which does not name the stand-in. Only networks 2 and 3 are tested. Lean: rule B2 takes the answer when it comes.
7. **The on-chain rail Module, draft 4, part 21, names the clock's draft 5**, as wave 1 E's citations script does. Both still hold; the rail's next draft would name draft 6.

## 5. Findings for the cMIP's draft 2

None new. The eleven of wave 1 C's report, §4, stand. Its sixth, the reach's form and what the client hands for it, has one more example: a timestamp server's reach can now be read from a stamp act.

## 6. Findings for the MOR lead

INFERRED, read at the pin:

1. **K3 reached Development's rule 16 and not the lines around it.** A Module may now define act types, but five places still speak of a cMIP's alone: Development, rule 2 ("is not an act of that layer, or of that cMIP"); the frame, §5 ("or with the cMIP's where a cMIP's type was named"); the frame's Appendix B, the kind line ("a type a cMIP defines is written as that cMIP's `mspec`"); Development, §8, line D1 ("an act whose type a cMIP defines"); and Development, §5, where a cMIP declares its act types and a Module does not, though the Kinds table lets it carry field 3. So the text does not say what a stamp act out of its form is called, nor how a header names the kind of a Module's act. Lean: "a cMIP or a Module" in each.
2. **The route to a Text act, for an act of a specification's own type.** The frame, §4, asks it of the acts of four layers and excuses those of Identity and of Text; of a cMIP's or a Module's own acts it says nothing. Rule T3 reads that as none needed, so a stamp act carries no `text`. Lean: a clause that says so, unless the specification asks for one.

The MOR lead's proposed sentence on a specification's tags (MOR, `docs/lead/notes/2026-12-31-money-second-coffee.md`, Part G) would change nothing here: the clocks' tags already fit it.

## 7. Questions for the Dubsar Suite lead

1. **Who says at what height a regtest chain begins?** (Bitcoin clock, rule B5.) Draft 4 lets a regtest chain start anywhere, and rule B5 now says the same. The rail only compares places within the chain, but the clock's point is a height, and no text says where the first header's height comes from when it is not the genesis block. Without it the chain cannot be read, and the answer is cannot tell (INFERRED). Lean: the client hands that height with the chain, as the reference code does (`modules/onchain/src/chain.rs`), one clause in rule B5 at the next pass. It is not in draft 6, since draft 4 does not say it, and no case tests it: every chain in the vectors starts at its genesis block.
2. **Does an entry stand where the stamp act that lists it does not?** (Timestamp clock, rule T3; part 16, item 12.) A rotation can leave a stamp act out, and the act is then not valid. Draft 5 reads its entries all the same, since each is checked by its own signature and a stamp is no act (rule T10). Lean: yes, as written. If the answer is no, one bullet of rule T3, item 12, case T35 and one mutant change, and nothing else.

Three lines that wave 1 C's report, §6, left open are still open, no answer placed here touching them: rule B10's "the cMIP reads the Module's pending until then", and rule T10 on a server that has both rotated and ended, and on the key an ending rotation binds.

## 8. What the stranger's read of the anchoring set should look at first

1. **Rule T3 with rules T5, T7 and T10.** From the words alone, can a reader take a server's reach out of a stamp act, and leave the entries it must not read?
2. **Rule B3's output beside the rail's rule O5.** One tweak, two hashes, told apart by their tags; the rail's tag is still stand-in S-E1, so that half of the claim rests on a tag not yet written.
3. **Rule B5 beside rule O7, on regtest**, where this suite's own tests run (question 1).
4. **Rule T10's every bound key**, and its stated cost: a lost or stolen old key stamps on.
5. **Findings 3 and 9 of wave 1 C's report, §4**: a point whose block is gone, and an act once anchored and no longer.
