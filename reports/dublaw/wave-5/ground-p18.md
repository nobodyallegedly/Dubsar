# The ground after P18, as DubLaw's wave-5 specs use it

*DubLaw, 2 December 2026 (Fable 5.2). Author: Nobody, allegedly. CC BY 4.0. One page the three specs cite, so the ground is said once.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

**PINS.md, Dubsar main `3a924d7`.** In MOR, each hash to be checked before reading (stop if one does not match):
- Agreements draft 26 at `bbcdb0a0`: `docs/agreements-from-scratch/draft-26.md`, SHA-256 `8f54292397f8d93c811a17e4a6c83e2faac96cc76a9544d18c03a59cbe157d7a`; beside it `draft-26-companion.md` ("For the Dubsar Suite (P18, 2 December)", scenarios 8.41 to 8.45, 7.4) and `encoding-3.md`.
- Money draft 15, third pass, at `31cdcbf0`: `docs/money-redraft/MIR-money-draft-15.md`, SHA-256 `36779977bb6a741fd99b8ce068256df5dfab044733fb21af6d105f194605170d`.
- The header draft 2 at `54e5566a`: `docs/header/header-section-draft-2.md`, SHA-256 `7c73a115a2894451f38029a870b572ee367d51cc8876fab5e92aa974725bd0d7`.
- The freeze test suite v38 at `c894ab4c`: `spec/03-MOR-freeze-test-suite-v38.md`, SHA-256 `18d5f16bb4e44bbcf82f0219a41f86afbf0a6703dcd37539cccd11e99123517d`.
- MOR main `a6ef4e61`: `docs/decisions.md`, `docs/lead/principles.md`, `docs/lead/what-stands-now.md`, `docs/lead/notes/2026-12-02-answers-dubsar-two-reports.md`.

**What P18 changed that every text here follows** (TRACED to draft 26 at `bbcdb0a0`):
1. `under` is gone. An act made for an agreement carries `for`, the root, alone; the power is read from that agreement's own Terms (§4.3; 5.1.2). `for` never names a signer: an identifier there is "not an Agreements act" (§4.1; scenario 8.43). His words: "Agreed. Grants can be built with safer mechanics elsewhere".
2. An act with `for` counts in the agreement's name and its known parties', "never in its signer's own name" (5.6.3). Who holds a power is the power's cMIP's; no holder need be a party (the companion, "For the Dubsar Suite (P18)"; scenario 8.42).
3. K3's row now reads "For a power whose acts answer a matter: the matter's state, per clock", and K3 "may ask whether an assent in a given name counts".
4. 5.6.4 places an act against the dissolution: "acts enough for the agreement to be dissolved (5.5.3)".
5. 5.5.5 holds the sentence "Two attempts ordered both ways by their signers' own lines are a fork, unless a clock orders them."
6. 5.14.1: a contest counts where "its signer or the agreement its `for` names" is a known party or holds a valid filling.
7. 5.8.2: an act of another layer made for the agreement counts in its name only at the where the Terms state.
8. By default a party named as an agreement is not counted for completion: Terms that need its assent name a completion (scenario 8.42).

**Coming, not at the pin, to be labelled "coming" wherever used:** a known party's fork will not reach a filling (5.10.6; the lead, 2 December, 15:23).
