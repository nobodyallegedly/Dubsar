# S-A2. stand-in: the Modules' machine, waits for Development's field 6 to be filled by the Modules' session

*Stand-in of "The anchoring cMIP, draft 1" (`../anchoring-cmip-draft-1.md`, rules 7 and 10), DubPay wave 1 A, 29 December 2026. Built on the MIR's rewrite at MOR main `f9875d9f` (`b863dcd4…`), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: the Modules' machine, waits for Development's field 6 (rule 18, "A rule names its machine") and for the Modules' session of wave 1.

**What the core fixes (TRACED):** a specification MAY publish any of its rules as a verification rule: an entry of field 6 is `rule-ref = [ bytes-hash: hash, machine: hash ]`, the rule's bytes by their work hash and the machine by its fingerprint (Development, §3; rule 18). "A machine is named as any Module is (rule 9), and no machine is written in the core." A verifier that has not adopted the machine answers unchecked for what the rule computes (rule 18). The rule decides and the text explains (rule 19); a mismatch is a bug (rule 20).

**What this cMIP does with it:** nothing in draft 1. This cMIP's specification act carries no field 6 (rule 7): its rules are words a client implements by adopting them (Development, rule 11). The two Modules under it, the Bitcoin clock and the timestamp clock, will each carry a field 6 naming the binary that checks an entry and the machine it runs on; the brief's §4 says "field 6 its rule's binary and machine, a labelled stand-in until the machine is named". The Modules' session writes those; this file only names the gap where rule 10 points at it.

**Readings this session sees (INFERRED):** the machine is a Module of its own, a specification of kind 1 whose field 5 names the core's root or a chapter (Development, rule 9), published once and named by every rule that runs on it; no such specification exists in the suite yet. Until it does, a Module's words are its whole rule, and a verifier implements them by adoption.

**Rests on:** Development, §3 (`rule-ref`, field 6), rules 9, 11, 18, 19 and 20; the brief's §4 and §5.

**On the swap:** when the machine is named, each Module's specification gains its field 6 and this cMIP's rule 10 says "its field 6 names its rule's bytes and the machine" with the machine's name; no rule of this cMIP changes.
