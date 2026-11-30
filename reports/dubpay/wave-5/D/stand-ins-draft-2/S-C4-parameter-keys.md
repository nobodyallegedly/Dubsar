# S-C4. stand-in: parameter keys, waits for the encoding

*Stand-in of "Conversion by stated rate, draft 2" (`../conversion-draft-2.md`), DubPay W5-D2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0. Draft 1's file is unchanged; this one is the same, for draft 2.*

**Label:** stand-in: the keys of the rate statement's and the order's parameters; waits for the encoding (Money draft 15, open technical parameters; Agreements draft 26 §7).

**What it stands for:** C2 names `from`, `to`, `rate`, `fee`, `range`; C5 names `rate` and `onward`. Their keys and how a fingerprint, a pair and a whole number are written as bytes are the encoding's.

**How it is run here:** the vectors write the names as JSON keys and test names in place of fingerprints. No bytes.

**On the swap:** the keys are written; no rule changes.
