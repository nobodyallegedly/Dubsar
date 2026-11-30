# S-R2. stand-in: the parameters' keys, waits for the encoding

*Stand-in of "Routing by unit limits, draft 1" (`../routing-cmip.md`), DubPay W5-A, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: parameter keys and the routing declaration's kind, waits for the encoding (Money draft 15, "Open technical parameters": "The routing declaration's kind in the declarations slot: the encoding's").

**What it stands for:** the cMIP's parameters are written by name, `limits`, a list of pairs `[unit, limit]`. Their bytes (map keys, the order of a pair, how the list is encoded) are not given. The vectors write them as JSON by name and carry no bytes.

**Also waiting:** the vault entry's form without its limit (draft 15, the same section), which the vectors write as `{unit, module, source}`.

**On the swap:** the encoding's keys replace the names; the rules read the same fields.
