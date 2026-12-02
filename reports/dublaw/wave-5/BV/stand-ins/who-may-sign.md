# stand-in: who may sign for the band (K3), waits for DubLaw's power cMIP

*DubLaw, wave 5, BV, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A stand-in, kept apart; never folded into a cMIP's text. Built on Agreements draft 26 at MOR `bbcdb0a0` (SHA-256 `8f542923…`), a draft, not a frozen core. Not written here: the spec names it a stand-in, and this file is all of it.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) "Agreements is not to be used bare." (draft 26, §0)

**The rule it waits for.** Draft 26, §6, K3's row: "Does this act, of the kind or type this power's sort names, count in the agreement's name, and in its parties' names: was it made by those who may?"; 5.1.2: an act is signed by agreement x when its `for` names x, x's Terms are complete and not dissolved, "and give a power for acts of that kind … and the cMIP in that power's socket (K3), applied to the acts held, answers valid"; scenario 8.42 (the companion at `bbcdb0a0`): "G is no party of B: who holds a power is the cMIP's". TRACED. DubLaw has no K3 cMIP for this on `for` alone: the wave-4 `power-to-assent` (`reports/dublaw/wave-4/I/power-to-assent-draft-1.md`, PA-1) asks "`for` naming a signer and `under` naming the Terms", both gone at P18.

**What stands in.** `test-who-may-sign`, its parameters `{holder: <an identity>}`, in two entries of the band's `powers`: one of sort `assent`, one whose sort is the engagement kind (`kind:test-engagement`). It answers **valid** of an act of its entry's sort (an assent; or a Statement of the engagement kind) whose `for` names the band's root, and whose signer is the identity `holder` names; **not valid** otherwise. In the vectors its answer is given (`given.power`), never computed.

**Or none.** Where the band's Terms give no power for a kind, the band signs by every member: "one act by each of them, its `for` naming x … the same act but for their signer and their place in that signer's own line" (5.1.2). Vector EG-02 runs so, EG-03 with one member missing.

**What it never does.** It gives no power to act in a member's own name: `for` names an agreement, never a person (5.6.1(b); his words, "Agreed. Grants can be built with safer mechanics elsewhere"). The manager's act counts in the band's name and its members', never in the manager's own (5.6.3).

**To swap**: when DubLaw writes a K3 cMIP on `for` alone, name it in both entries, and delete this file.
