# S-R2. FALLEN on the pin: Money, §3, and the frame, §3. (stand-in: the parameters' keys)

*Kept for the record: draft 3 rests on it no more. DubPay, wave 1 H, 30 December 2026, for draft 3 of this cMIP (`../routing-draft-3.md`). Built on the MIR's rewrite as pinned at MOR main dcde58a7 (docs/mir/next/MIR.md) and the payment cMIP's draft 1 (main dafd075): a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**What fell it.** It waited for three things, and the pin gives them. The routing declaration's kind: 2, its value `[ cmip, params ]`, "with no map around it" (Money, §3). The vault entry's form: `[ unit, module, source ]` (the same). The encoding: "the core deterministic encoding of RFC 8949, section 4.2.1" (the frame, §3), in which the parameters are written as the chain act around them is.

What the parameters hold is left to this cMIP, "since only the cMIP reads them" (Money, §3). So the one number still open, key 0 for `limits`, was never the core's to give: draft 3 gives it itself (part 4; INFERRED, part 13, F25). Fallen, not narrowed: nothing in it waits on anyone else.

**In draft 3:** parts 3 and 4, and R2. The vectors write a declaration as `[ cmip, params ]`, the parameters under key 0.

## For the record: the file as drafts 1 and 2 had it

**S-R2. stand-in: the parameters' keys, waits for the encoding**

*Stand-in of "Routing by unit limits, draft 1" (`../routing-cmip.md`), DubPay W5-A, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: parameter keys and the routing declaration's kind, waits for the encoding (Money draft 15, "Open technical parameters": "The routing declaration's kind in the declarations slot: the encoding's").

**What it stands for:** the cMIP's parameters are written by name, `limits`, a list of pairs `[unit, limit]`. Their bytes (map keys, the order of a pair, how the list is encoded) are not given. The vectors write them as JSON by name and carry no bytes.

**Also waiting:** the vault entry's form without its limit (draft 15, the same section), which the vectors write as `{unit, module, source}`.

**On the swap:** the encoding's keys replace the names; the rules read the same fields.
