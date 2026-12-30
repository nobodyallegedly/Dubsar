# S-R6. narrowed: the form in which an agreement's Terms name a routing cMIP and its parameters, waits for Agreements and the composing body cMIP

*Stand-in of "Routing by unit limits", re-read for draft 3 (`../routing-draft-3.md`, R12), DubPay, wave 1 H, 30 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** narrowed. It was how to tell an agreement's root from an identity, and it held an agreement payee to be asked nothing. Both are gone.

**What the pin gives (TRACED):** an act made for an agreement carries `for`, the inside's field, naming the root (the frame, §4; Money, rules 1 and 4); `under` is not written. And an agreement as payee is no missing socket (the Dubsar Suite lead, 30 December, 17:36, to check): "the three declarations are an identity's (§2), and what stands in their place for an agreement is its Terms'. Where a payment to an agreement lands is set by the rules that agreement designs, through its Terms and the cMIPs they name: this part specifies no single way" (Money, rule 4).

**What is left open, exactly this:** how Terms *name* a routing cMIP and its parameters in a declaration's place. No socket of Terms asks task 16: each of theirs asks a task of Agreements' own table (Agreements, §5), and a cMIP named in the socket of a task it does not declare fills it with nothing (Development, rule 8). The naming would be read from the Terms' body: "A cMIP that reads parts names them in its own parameters; the core gives no form" (Agreements, §5, task 18), and what the Terms use is named in `relies_on` (Agreements, 5.1.3). Its form is the composing body cMIP's, with Agreements', and not this text's.

**What this cMIP says it needs named:** its parameters, the limits, in the form of part 4. Nothing else.

**How it is run here:** the vectors' `agreements` give, under `routing_by_terms`, a test name for the naming: the pair a declaration would hold, this cMIP and its parameters. Cases C46, C47 and C81.

**What does not rest on it:** Terms not held, which are unchecked (C80); and Terms that name no routing, whose default is INFERRED and a finding for the MOR lead (R12; part 13, F23; C25, C66).

**On the swap:** the checker reads the naming where the body cMIP puts it. No rule here changes.

His second line stands over it: "If agreements it’s always a cMIP".

## Kept for the record: this file as draft 2 had it

*Unchanged but for its heading's level. The drafts and the rule numbers it names are those of its day (Money draft 15, Development draft 12), not the pin's.*

### S-R6. stand-in: an agreement as payee, waits for the MICS's common fields

*Stand-in of "Routing by unit limits, draft 1" (`../routing-cmip.md`), DubPay W5-A, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: telling an agreement's root from an identity, waits for the MICS's common fields (`for` and `under`; draft 15, "Open technical parameters").

**What it stands for:** an invoice's `payee` is "the identity to be paid ... or, for an invoice made for an agreement (rule 4), that agreement's root". R12 tells them apart by `for`: an invoice carrying `for` is made for an agreement, which has no routing declaration (Money rule 4), so this cMIP is not asked.

**How it is run here:** the vectors carry `for` and `under` as named fields (case C25).

**On the swap:** the MICS's form of the two fields replaces Money's own; R12 reads the same thing.
