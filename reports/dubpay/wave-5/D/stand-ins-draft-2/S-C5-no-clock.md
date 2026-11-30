# S-C5. stand-in: no clock, waits for the custody cMIP or a clock the order names

*Stand-in of "Conversion by stated rate, draft 2" (`../conversion-draft-2.md`), DubPay W5-D2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0. Draft 1's file is unchanged; this one says "onward not paid" where draft 1 said "not forwarded".*

**Label:** stand-in: an onward payment has no deadline here, and "onward not paid" is always "as shown"; waits for the custody cMIP (draft 15's companion, rule 29's line) or a clock the order's Terms name (Agreements §5.8).

**What it stands for:** draft 14, rule 27: "A forward still being paid shows as owed at once: the order's deadline is the conversion cMIP's." A deadline needs a clock. Money draft 15 has none; the custody cMIP is not written.

**How it is run here:** C8 answers "onward not paid, as shown" whenever no receipt meeting the onward invoice is held, early or late; a rate statement stays readable for ever, and which rate applies is the one the order names (C5). The vectors carry no time.

**On the swap:** an order MAY carry a deadline on a named clock; "onward not paid" becomes "onward not paid by the deadline, per clock" once the clock has passed it. Part 13, F6.
