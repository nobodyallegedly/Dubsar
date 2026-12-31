# S-C4. fallen: the keys of the parameters; the pin gives the encoding (the frame, §3), and the keys are this cMIP's own, fixed in part 4

*Stand-in of "Conversion by stated rate, draft 3" (`../conversion-draft-3.md`, part 4), DubPay, wave 1 I, 31 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** fallen. Nothing waits here any more.

**What answered it (TRACED):** the frame, §3, Encoding: every act is deterministic CBOR; and Agreements, §3, Kinds of value: a socket is `[ cmip: any, params: any ]`, "a cMIP and its parameters", whose second item is the cMIP's own.

**What was fixed (INFERRED, part 13, F25):** one map with unsigned whole numbers as keys: a rate statement's 0 to 4, an order's 5 and 6, and 7, its deadline, optional. `num` and `den` are above 0, the millionths at most 1,000,000. A key outside these is outside the form (C2, case C104).

## Kept for the record: this file as draft 2 had it

*Unchanged but for its heading's level. The drafts, the rule numbers and the K-numbers it names are those of its day (Money draft 15, Agreements draft 26), not the pin's, and its C-numbers are draft 2's.*

### S-C4. stand-in: parameter keys, waits for the encoding

*Stand-in of "Conversion by stated rate, draft 2" (`../conversion-draft-2.md`), DubPay W5-D2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0. Draft 1's file is unchanged; this one is the same, for draft 2.*

**Label:** stand-in: the keys of the rate statement's and the order's parameters; waits for the encoding (Money draft 15, open technical parameters; Agreements draft 26 §7).

**What it stands for:** C2 names `from`, `to`, `rate`, `fee`, `range`; C5 names `rate` and `onward`. Their keys and how a fingerprint, a pair and a whole number are written as bytes are the encoding's.

**How it is run here:** the vectors write the names as JSON keys and test names in place of fingerprints. No bytes.

**On the swap:** the keys are written; no rule changes.
