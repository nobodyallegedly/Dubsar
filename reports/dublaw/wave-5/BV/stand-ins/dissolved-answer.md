# stand-in: the dissolved answer given to a condition, waits for the MOR lead (K4's row)

*DubLaw, wave 5, BV, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A stand-in, kept apart; never folded into a cMIP's text. Built on Agreements draft 26 at MOR `bbcdb0a0` (SHA-256 `8f542923…`), a draft, not a frozen core. **This is the breaking point of `ending-not-while-engaged`, draft 1 (NE-3): the condition is built on it, and the report names it first.***

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) "Agreements is not to be used bare." (draft 26, §0)

**The rule it waits for.** Draft 26, §6, K4's row, "Accepts": "the Terms that name it, and the acts that would dissolve the agreement, with the signatures counted on them (5.5.2(a)); it may ask, from the acts held, whether another agreement's ending condition is met". TRACED. A condition may ask whether another agreement's **ending condition is met**; nothing lets it ask whether another agreement is **dissolved**. The two differ (5.5.3): "It is dissolved once its ending condition answers valid and no open obligation under it is not met."

**Why NE-3 needs the dissolution, not the condition** (DubLaw's spec, INFERRED). The deal's condition names the venue alone (`ending-k-of-n-named`, k 1). The venue can meet it while it still owes the band. Were NE-3 to ask only whether the deal's condition is met, it would free the band to dissolve while owed, and acts for the band would then count for nothing (5.1.2, "not dissolved"), the band unable to sign the release that pays it.

**What stands in.** The verifier's own 5.5.3 answer for the agreement an engagement names, given to the condition as an input, in 5.5.3's own words:

| Given to the condition | When (5.5.3, as the verifier answers it) | What NE-3 then answers |
|---|---|---|
| **dissolved** | the deal's ending condition answers valid and K1 shows no open obligation not met | that engagement holds nothing |
| **not dissolved** | K1 answers not met ("an open obligation is not met"), whatever the condition answers; or the condition answers not valid | **not valid**, "an engagement is open" |
| **not shown** | the condition is not shown as met; or the body gives no part about obligations; or the acts held do not show that no open obligation is not met ("never a yes") | **not valid**, "not shown as dissolved" |
| **unchecked** | the deal's Terms, its condition's cMIP or its K1 cMIP lacking | **unchecked** |

**How the checker computes it** (`tools/dublaw/wave-5/band-venue/check.mjs`, `dissolvedAnswer`): from a direct answer where a vector gives one (`given.dissolved`); otherwise from the deal's Terms held, its condition evaluated as `ending-k-of-n-named` on `for` alone, and K1's met or not met given (`given.k1`). It reads no words and computes no obligation: K1's answer is always given (NE-6).

**The question it waits on** (the report's question 1, for the MOR lead): may K4 ask, from the acts held, whether another agreement is dissolved? *DubLaw's lean:* yes; one phrase in K4's row ("whether another agreement's ending condition is met, or whether it is dissolved (5.5.3)"). Gate: his line "if openobligations are not met, agreement cannot be disolved" says what dissolved means, not what a condition may ask.

**To swap**: if K4's row is widened, NE-3 cites it and this file goes; if it is not, NE-3 can ask only the deal's condition, and the band's protection is lost where the venue can meet that condition alone (the report says so).
