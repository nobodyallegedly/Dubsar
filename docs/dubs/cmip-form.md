# The form of every cMIP text

*Proposed by DubLaw in wave four (29 November 2026, in its session prompts, kept on his Mac at `_team/dublaw/wave-4/prompts.md`), adopted for every Dub's cMIPs by `docs/dubs/common.md`, with the sources for Money cMIPs agreed between DubPay and DubLaw on 30 November 2026. Moved here, whole, so that a cloud session can read it.*

Every cMIP a Dub writes in a wave uses this form, so that two sessions never build the same thing two ways.

**Sources.** For an Agreements cMIP: Agreements draft 26 at the commit `PINS.md` names (its task table §6, its answer words §3.6, its field names §4), and the header at the commit `PINS.md` names. For a Money cMIP: the task table, answer words and header lines are Money's (draft 15, MOR pull request 509, until `PINS.md` names a later one), and Agreements draft 26's wherever an act counts in an agreement.

1. **Title**: "<name>, draft 1", and under it: "Built on <the MIR and draft it plugs into, with its tagged hash>, a draft, not a frozen core."
2. **The warning, first, in a box**: draft 26's own line, "Agreements is not to be used bare" (§0), and his two lines: "This version of agreements is not to be used bare. Big warning needs to be placed on it." and "If agreements it’s always a cMIP". A Money cMIP carries them wherever an act it reads or makes counts in an agreement.
3. **The task it plugs into**: the task's number (for Agreements, K1 to K9 of draft 26 §6; for Money, the task table of its draft), its socket (the field), and its one question, quoted from that table. One cMIP, one task, one socket. Where what it does plugs into two tasks, it is two cMIPs, or it says which is the main one. Where no task fits, say so plainly: that is a finding, not something to work around.
4. **Parameters**: each with its type and meaning, in its source's words.
5. **Accepts and produces**: what the task's row says it is given and what it produces; anything more it needs, named.
6. **What it declares it needs** (a clock, a keeper), as Agreements 5.8.6 asks. The form of that declaration is Development's and not yet written: state the need in plain words, in a file under `stand-ins/` labelled "stand-in: declaration form, waits for Development".
7. **The rules a verifier applies under it**: MUST, SHOULD, MAY. Every answer in its source's words (Agreements §3.6: shown, not shown, unchecked, invalid, valid, not valid, fork; the qualifiers as shown, per clock, disputed; Money's own where it is a Money cMIP), naming this cMIP, or the default with the words "by default".
8. **What it never does**: each guarantee its source keeps beneath every cMIP, and how this cMIP leaves it whole. For Agreements, §6's (who signed, what names what, a fork, the stated where, an anchoring, the unknown party's protection). For Money, those of its draft (among them, in draft 15: an invoice binds nobody, rule 8; Money does no sums, rule 15; a receipt carries nothing more of the payer, rule 12), and Agreements §6's only where an act counts in an agreement.
9. **The header lines** a client shows for it, by the header's line ids, and any line a person would need to decide that the header lacks.
10. **Stand-ins**: anything resting on a layer that is not ready, in its own file under `stand-ins/`, labelled with the rule it waits for; never folded into the cMIP's text.
11. **Vectors**: one JSON file of cases, each a set of acts written in its source's field names (Agreements draft 26 §4; Money's tables for Money's acts), the question asked, and the expected answer with its words and the rule it names; at least one case for every rule of the cMIP and one for every answer word it can give. No bytes where the encoding is not settled; say so in the file. Identities are made-up test names, never real ones.
12. **Suite steps**: every step of the freeze test suite (at the version `PINS.md` names) that names the stand-in this cMIP fills: how the step runs with this cMIP in the socket, pass or fail, and where it does not fit.
13. **Friction and breaking**: where the cMIP cannot be built on its source as written; where another honest reader would build it differently because the core is unclear; where the header misleads; what it needed from the core that is not there. Each with the rule's number and a lean, marked INFERRED.

**The checker.** One short TypeScript or plain Node script with no dependency, beside the session's files, that reads the vectors, applies the cMIP's rules as code, and prints each case's answer and whether it matches. It checks that the text and its vectors agree; it is not a verifier of the core, and says so in its first lines.

**Marks**: TRACED (to a rule, a line, a step or an act), COUNTED (by a script, rerunnable), INFERRED (the writer's).
