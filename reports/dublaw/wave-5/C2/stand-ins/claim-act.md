# Stand-in: the act a baker's claim rests on, waits for Envelopes

*DubLaw, wave 5, session C2, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A stand-in, not part of either cMIP's text; swapped when what it waits for is written. New in draft 2 (DubLaw's spec C2, item 8); the neighbour of `claimant-spot.md`. Built on Agreements draft 26 (MOR `bbcdb0a0`, P18: `for` alone, no `under`) and Money draft 15, third pass (MOR `31cdcbf0`), drafts, not a frozen core.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly)

**Label:** stand-in: claim act, waits for Envelopes. **The rule it waits for:** KC-3 of `bakers-contest-draft-2.md` says the act the claim rests on is "a Text or Envelopes act signed by the contest's signer": two layers, not an act type. Which Envelopes acts a claim may rest on is Envelopes' (draft 26, §2: "Envelopes, draft 12. The act: its outside, its inside, its signature, its act id; `prev`, the signer's line across all their acts; sequences, chains and forks of chains; relays. The bake, the envelope and the envelope's chain, which Terms may name, and where the rules for the baker's rights are written"), and Envelopes' rewrite is pending (MOR's `docs/lead/what-stands-now.md`: "Envelopes: the envelope follows its text and points to it (a new field); the vow leaves"); which Text acts, Text's (draft 26, §2: "Text, draft 11. The Text act (rule 14)"). TRACED (what each layer owns); the rest INFERRED. KF3 of the baker's text stays as friction until this file is swapped.

**What it stands for.** The act types of those two layers that a baker's claim may name in `relies_on`: at the least, a bake (Envelopes, the act that fixes a work and its baker's rights) and a Text act (Text rule 14, the baker's own words about the work); whether a transfer, a key delivery or another Envelopes act may stand there is Envelopes' to say. The vectors write such an act as `type: Envelopes` with `what: bake`, or `type: Text`, and nothing more; the checker reads only the layer (`Text` or `Envelopes`) and the signer.

**What it does not stand for.** Whether the signer holds the baker's rights at that act (KF6: Envelopes'); whether the act names the same work the contested Terms sell (KC-4: the signer's word, `work` in `content`); what a claim made for a party agreement rests on (KF7: not specified).

**In the vectors:** `k-known-party`, `k-claimant-filling`, `k-relies-another`, `k-relies-two`, `k-relies-not-text-env`, `k-claim-not-held`.
