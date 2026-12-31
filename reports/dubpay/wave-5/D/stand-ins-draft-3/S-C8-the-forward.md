# S-C8. fallen: the forward named in the order; the order's `relies_on` names the invoice paid on, and its parameters say which it is (Agreements, §3 and 5.1.3); that no field of the core carries a forward stays a finding for the MOR lead

*Stand-in of "Conversion by stated rate, draft 3" (`../conversion-draft-3.md`, C2, C6, C8 and part 13, F2 and F3), DubPay, wave 1 I, 31 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** fallen as a stand-in: nothing in this cMIP waits for a field. The finding stays.

**What answered it (TRACED):** "Where an entry names an act the verifier does not hold, every answer that rests on that act is unchecked" and "Anything referred to in another way, in the words or in a socket's parameters, is not part of those Terms" (Agreements, 5.1.3): the invoice paid on is part of the order's Terms because `relies_on` names it, and the parameter `onward` says that it is the one paid on. INFERRED: that the two together are enough. The onward receipt is tied to the order by the Statement that names it in `settlement` (Agreements, 5.10.1).

**What the pin does not give, still:** a field, of Money or of Agreements, that says "this is the payment made onward". Money's §2 still names "the previous hop" among what a rail Module may say its proof binds, and no rule reads it. Both go to the MOR lead (part 13, F2 and F3; the report's findings).

**What stays true from draft 2:** the knot says what the service ordered; it never shows that the service, and not another, paid on (C8, C13; part 13, F11).

## Kept for the record: this file as draft 2 had it

*Unchanged but for its heading's level. The drafts, the rule numbers and the K-numbers it names are those of its day (Money draft 15, Agreements draft 26), not the pin's, and its C-numbers are draft 2's.*

### S-C8. stand-in: the forward named in the order, waits for the MOR lead (no Money field carries it)

*Stand-in of "Conversion by stated rate, draft 2" (`../conversion-draft-2.md`), DubPay W5-D2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0. Draft 1's file is unchanged; this one adds that the order shows what was ordered, never who paid on.*

**Label:** stand-in: the forward (draft 14's receipt fields 6 and 7, claim field 10) carried by the order's parameters `onward` and its `relies_on`, never by a field of Money; waits for the MOR lead's word on Money's knot for routes.

**What it stands for:** draft 15's companion sends receipt fields 6 (the previous hop's receipt) and 7 (the forward) and claim field 10 to "the conversion cMIP" (TRACED, section 2.3), and says "Money keeps the knot: each hop an invoice and a receipt answering it" (section 2.1). A cMIP adds no field to Money. Draft 15's invoice reaches above Money only through `serves` ("Terms, or an assent").

**How it is run here:** the order is Terms; the hop's invoice serves it; the order names the onward invoice in its parameters and in `relies_on` (Agreements draft 26 §4.2: "fingerprints of every other piece the Terms use"). The onward receipt answers the onward invoice. Nothing names a previous receipt: the knot runs invoice to order to invoice, and each receipt answers one invoice. The knot says what the service ordered; it never shows that the service, and not another, paid on (C8, C13; part 13, F11).

**On the swap:** if Money gives the forward a field, C5 reads it there; the answers do not change. Part 13, F2, F3 and F11.
