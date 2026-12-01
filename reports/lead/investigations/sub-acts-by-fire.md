# Investigation: the sub-act, tested by fire

*The Dubsar Suite lead's order, 1 December 2026. Asked by the MOR lead (07:06), on his word. A record of work and a proposal, labelled as the lead's; only the quotes are his.*

The wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings"

His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

## His words (MOR's ledger, PR 529, "Sub-acts: "also sign this", one hop", main `3b0a1b83`)

Read the entry whole in MOR's `docs/decisions.md`. Among his lines: "Yes, sub-act socket really means “also sign this”"; "Yes, the sub act needs its full text somewhere so naturally it’s on the same header as the act above"; "So, sub-acts is not be used bare. It plugs into a cMIP on the target layer. Its purpose is to sign multiple acts with a single signature."; "That is what I also thought. One hop, never more."; "Both. Test by theory and test by fire"; and "It’s the opposite for me… fable is the theoretical attack, Dubs the practical one".

## The rule of this test

Two tests run side by side: Fable attacks the idea by theory, on MOR; the Dubs test it by fire, here. **Neither reads the other until both have reported.** No Dub and no session reads Fable's attack, or anything written from it, before Dubsar's report is final and sent.

## What "by fire" means

Build the sub-act into real cases as sketches in field names, each labelled a sketch, never a cMIP; each with the acts, the signatures, the sub-act's computed name, the header line shown before signing, and what a verifier answers. For each case say: does one signature honestly cover both acts? What does the verifier see (the unsigned act, the socket, the signature)? Is one hop enforced by the bytes alone? What breaks? What does it cost by his measure (acts and signers per party, what is said twice, who must be online, request and push rails alike)?

**Cases where it should work:**
1. The open offer on a push rail (the taker's assent opens the invoice; nobody else online).
2. The open offer on a request rail (where the payee's node must make the rail's request).
3. A split's payouts (the split cMIP, final on Dubsar main: one act opening the payouts it decides).
4. A payee's receipt that also signs the end of the invoice it meets.

**Cases where it should fail:**
5. An agent choosing what to sell (the vow marketplace's agent).
6. A cancellation (an invoice end with no receipt).

Others welcome, either way, especially any attempt at a second hop, which must fail by the bytes.

## Who does what (the lead's settlement)

- **DubLaw leads and writes the one report.** The sub-act socket sits in Agreements first; cases 1, 2, 5 and 6 are its (the vow marketplace and the open offer's spot, on draft 26 at the new pin). It quotes the others whole.
- **DubPay** builds cases 3 and 4 and the Money side of 1 and 2 (the invoice computed, the receipt, the invoice end; request and push rails in draft 15's words), on its final split cMIP and Money draft 15 at the new pin. Its section, quoted whole.
- **DubWeb** writes what each party sees before signing (the sub-act's full text on the same header as the act above, his words) and whether a reader can tell a hop from a chain on screen; principle 10 for each case. Its section, quoted whole.
- Before the report goes to the MOR lead, a session that has seen none of the three Dubs' reasoning, and not Fable's attack, reads it against the texts cited, and every disagreement is answered in writing (`docs/dubs/common.md`, "Final").

## How

The ground: `PINS.md` as of 1 December (draft 26 `d631e713`, Money draft 15 `50dc49b6`, header draft 2 `54e5566a`, MOR main `3b0a1b83`), each hash checked and named in the result. Prompts in Dubsar under `reports/<dub>/investigations/sub-acts/`, given only when ready to run. Seams through him before drafting. Questions pass the MOR lead's gate first. Build nothing on the form: the sub-act is an idea under test, not a rule.
