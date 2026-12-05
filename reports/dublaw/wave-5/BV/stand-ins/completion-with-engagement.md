# stand-in: the deal's completion with the band's engagement (K2), waits for a completion cMIP

*DubLaw, wave 5, BV, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A stand-in, kept apart; never folded into a cMIP's text. Built on Agreements draft 26 at MOR `bbcdb0a0` (SHA-256 `8f542923…`), a draft, not a frozen core. Not written here: the spec says "Do not write … a completion cMIP", and this file is all of it.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) "Agreements is not to be used bare." (draft 26, §0)

**The rule it waits for.** Draft 26, 5.4.1: "Where they carry no `completion`, they are complete when there is an assent to them in the name of every party they name as a signer, the Terms act itself being its signer's (§4.3), and a party named as an agreement is not counted"; §6, K2's row: "it may ask whether an assent in a given name counts (5.4.1, 5.4.5, 5.1.2)"; scenario 8.42: "by default, a party named as an agreement is not counted, so W's own act would complete V without B: the venue names a completion". TRACED.

**What stands in.** `test-completion-with-engagement`, in the deal's `completion` socket, no parameters. It answers **valid** where both are held: the venue's assent (the deal's Terms act, W's, §4.3, **An author's first act**); and the band's assent to the deal, counted in the band's name (5.1.2: under the band's power of sort `assent`, or one act by every member), whose `relies_on` names an engagement that names the deal and counts (EG-1, EG-2, EG-6). One lacking: **not shown** (the missing act may exist); the band's assent not naming such an engagement: **not valid**. In the vectors its answer is given (`given.complete`), never computed.

**Why.** It is what makes the record a condition of the deal: without it, the venue signs a deal the band can leave while engaged (the page, "What it does not give").

**To swap**: when a completion cMIP is written that asks this, name it in the deal's `completion`, and delete this file.
