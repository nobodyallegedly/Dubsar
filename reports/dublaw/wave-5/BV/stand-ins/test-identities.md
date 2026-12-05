# stand-in: identities as test names, waits for Identity

*DubLaw, wave 5, BV, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A stand-in, kept apart; never folded into a cMIP's text. Built on Agreements draft 26 at MOR `bbcdb0a0` (SHA-256 `8f542923…`), a draft, not a frozen core.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) "Agreements is not to be used bare." (draft 26, §0)

**The rule it waits for.** Draft 26, §3.2, **Party**: a signer is named "by the identifier the Sign layer gives them (an identity, not one key: Identity)"; encoding 3, E11: `who = [0, signer: hash] / [2, root: hash]`. Identity's rewrite is not ready. TRACED.

**What stands in.** Every signer in the vectors is a made-up test name: `test-m1`, `test-m2`, `test-m3` (the band's members), `test-venue` (the venue, W), `test-manager` (the band's manager, G, who is no party), `test-stranger`, `test-fan`. Every keeper is a test name (`test-keeper-1`), standing for a relay's identifier; the one clock is `test-clock`, its anchorings plain numbers. Every act and root is a label (`B`, `V`, `V2`, `E`, `T3`, `T-A` …), standing for an act id. No real identity, key, relay, clock or server stands behind any of them, and no money: the fee is never an amount here, only K1's "met" or "not met" (given). The rules applied compare identities only for sameness, so names are enough for the checker.

**To swap**: when vectors with bytes are written, replace each name by the hash of a test identity made for the purpose, never a real one.
