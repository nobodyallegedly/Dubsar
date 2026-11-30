# S-R4. stand-in: the chain as it stood for that payment, waits for the custody cMIP

*Stand-in of "Routing by unit limits, draft 1" (`../routing-cmip.md`), DubPay W5-A, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: chain state for a payment, waits for the custody cMIP (Money draft 15's report, "For the Dubsar Suite" 5: rule 29's good faith, rule 17's walk, named in the chain key's slot).

**What it stands for:** Money rule 5 counts a receipt against the pointer and vault "as the chain stood for that payment", and rule 3's client conformance reads them "as their chain stands". With no clock in Money, which pointer, vault and routing declaration stood for a payment is not said by draft 15. Draft 14 said it by rule 29 (the clock), which went to the custody cMIP.

**How it is run here:** each vector lists the acts that stood for the payment; the checker takes them as given.

**On the swap:** R1 and R11 read the chain state the custody cMIP gives; no rule changes.
