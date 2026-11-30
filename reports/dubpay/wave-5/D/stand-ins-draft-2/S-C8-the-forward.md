# S-C8. stand-in: the forward named in the order, waits for the MOR lead (no Money field carries it)

*Stand-in of "Conversion by stated rate, draft 2" (`../conversion-draft-2.md`), DubPay W5-D2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0. Draft 1's file is unchanged; this one adds that the order shows what was ordered, never who paid on.*

**Label:** stand-in: the forward (draft 14's receipt fields 6 and 7, claim field 10) carried by the order's parameters `onward` and its `relies_on`, never by a field of Money; waits for the MOR lead's word on Money's knot for routes.

**What it stands for:** draft 15's companion sends receipt fields 6 (the previous hop's receipt) and 7 (the forward) and claim field 10 to "the conversion cMIP" (TRACED, section 2.3), and says "Money keeps the knot: each hop an invoice and a receipt answering it" (section 2.1). A cMIP adds no field to Money. Draft 15's invoice reaches above Money only through `serves` ("Terms, or an assent").

**How it is run here:** the order is Terms; the hop's invoice serves it; the order names the onward invoice in its parameters and in `relies_on` (Agreements draft 26 §4.2: "fingerprints of every other piece the Terms use"). The onward receipt answers the onward invoice. Nothing names a previous receipt: the knot runs invoice to order to invoice, and each receipt answers one invoice. The knot says what the service ordered; it never shows that the service, and not another, paid on (C8, C13; part 13, F11).

**On the swap:** if Money gives the forward a field, C5 reads it there; the answers do not change. Part 13, F2, F3 and F11.
