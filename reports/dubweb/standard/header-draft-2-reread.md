# The header, draft 2: DubWeb's reread

*DubWeb, 2 December 2026, as the Dubsar Suite lead asked (14:06). Read whole: MOR PR 433, `docs/header/header-section-draft-2.md` at `54e5566a`, SHA-256 `7c73a115…725bd0d7`, matching `PINS.md`; its companion was not read. A reread against DubWeb's principles (`docs/dubs/dubweb.md`), its two investigations (open-offer invoices; the sub-act by fire) and the shared standard's new spec (`layers-and-items.md`, beside this file). Not a third walk of the cases: walks 1 and 2 (`reports/dubweb/wave-4/`) were on draft 1. Findings for the MOR lead, through the Dubsar Suite lead; none is a question for him. DubWeb's reading throughout; each finding quotes the line it rests on.*

## In plain words

The draft holds for what DubWeb shows: it names no payer, counts from 1, and keeps every verifier's answer out of the header. Eight points, the first three the ones that would mislead a person on screen.

## Findings

1. **A short or converted receipt reads "not matching".** Matching compares "the Terms' `amount` … with what an invoice asks and a receipt states was received", and "a good client refuses the act, labels it "not matching" and makes it non-actionable". A receipt for less than the price is a true record of what arrived; whether the invoice is settled is Money's answer ("settled or not settled"), not a mismatch. And A6 gives a receipt's unit "as the rail's": where the Terms price in another unit, every honest receipt mismatches. *Lean:* A6 on a receipt is shown, not compared; settled or not settled stands beside it as the verifier's.

2. **M3 says "you agreed to this" of an invoice anyone can write.** M3: "`you agreed to this`, where the act `serves` names is signed by the reader". `serves` is any signer's to write, so a stranger's invoice naming my assent tells me I agreed to it. Found in the sub-act test (DubLaw's `on-dubweb-s2.md`, point 25, already sent). The reverse also misleads: a payee who assented to Terms another published reads `nothing you signed` on an invoice that `serves` those Terms. *Lean:* the words say what the bytes say: "serves an act you signed", "serves Terms you assented to", "serves nothing you signed". **Taken by the MOR lead** (MOR main, `docs/lead/notes/2026-12-02-answers-dubsar-two-reports.md`, PR 539, §3): the line reads "serves your assent", never that the reader agreed to the invoice; for the header's next pass. The reverse case (an invoice that `serves` Terms the reader assented to but did not publish) is not in that answer, and stays open here.

3. **M1's comparison stops one step short of the taker's case.** It is written "on an invoice whose `serves` names Terms". In an open offer the invoice serves the taker's assent, so the one check that says whether the payee is a party of the Terms is not shown to the person about to pay. *Lean:* where `serves` names an assent, compare with the Terms that assent's `terms` names.

4. **C4 has no value for an act with no route.** C4 is carried "always", and a row carried always gives "the value the row gives for its absence"; C4's row gives none, while the routes table has a bake and a specification at "none today". *Lean:* `none`, as A4 writes it. (The standard's Text dot stays unlit for such an act.)

5. **`under`, the field, goes; "under", the word, stays in three forms.** A2's form ends "then `under` and the Terms' `mact`", which MOR PR 536 removes. C3 ("or `under` and the cMIP of a K7 kind"), A1 ("`spot`, and `under` and the cMIP") and A3 ("`conditions exist under`") use the same word for a cMIP. *Lean:* once the field is gone, keep the word for cMIPs only, so a reader never takes it for the old field.

6. **A2 after PR 536 shows a claim with nothing beside it to weigh.** "It states the claim only". With mandates as agreements of their own, the line names the agreement acted for, and what gives the signer standing is another agreement the line does not name. *Lean:* the client shows the verifier's answer beside it, as now, and the standard's item links the mandate's own item; no new line.

7. **Acts of Identity carry no lines.** "Acts of Identity and of Text find no text, and carry no header lines." So a succession, a recovery or a change of key, the acts where a person can lose an identity, have no human translation by rule. Not a flaw of this section, by his "don't mess with identity"; a note for Identity's writing, and until then the Dubsar standard carries those screens (principle 4).

8. **The layer of an act is not always in C3.** C3 names the layer for the four layers that carry lines; an act of Identity or Text has no C3. The standard's layer dots therefore read the layer from the act's inside field 0, not from the header. No change asked.

## What holds, for the record

- "No line … the payer, or a gift": principle 10 holds in the header.
- "MUST be shown to people counted from 1."
- "any answer of a verifier" is never a line, and a client "MAY show beside a line the verifier's answer … marked as the verifier's": Dubsar's three words sit there, and Dubsar makes that MAY a must for its own apps.
- "A header MUST NOT be written by hand."
