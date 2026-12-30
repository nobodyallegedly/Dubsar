# S-R2. fallen: the parameters' keys and the declaration's kind; the pin gives the encoding and the kind (the frame, §3; Money, §3)

*Stand-in of "Routing by unit limits", re-read for draft 3 (`../routing-draft-3.md`, parts 3 and 4), DubPay, wave 1 H, 30 December 2026. Built on the MIR's rewrite as pinned at MOR main `dcde58a7` (`f2360d96…`) and the payment cMIP's draft 1 (Dubsar main `dafd075`), a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

**State:** fallen. Nothing waits on the encoding any more.

**What answered it (TRACED):**

- the encoding: an act "is one CBOR data item in the core deterministic encoding of RFC 8949, section 4.2.1" (the frame, §3, Encoding), and the declaration's value stands inside one;
- the kind: the routing declaration is kind 2 under Money's fingerprint, its value `routing = [ cmip: hash, params: any ]` (Money, §3);
- the vault entry's form, without its limit: `vault-entry = [ unit: hash, module: hash, source: bstr ]` (Money, §3).

**What is left is no stand-in.** What the parameters hold is "the parameters only that cMIP reads" (Money, §3), so their form is this cMIP's own to give, and part 4 gives it: a map whose key 0 holds `limits`, a list of pairs `[ unit, limit ]`. That one number is INFERRED, with its other reading, the bare list of pairs, in part 13 (F17). It waits on nobody.

## Kept for the record: this file as draft 2 had it

*Unchanged but for its heading's level. The drafts and the rule numbers it names are those of its day (Money draft 15, Development draft 12), not the pin's.*

### S-R2. stand-in: the parameters' keys, waits for the encoding

*Stand-in of "Routing by unit limits, draft 1" (`../routing-cmip.md`), DubPay W5-A, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: parameter keys and the routing declaration's kind, waits for the encoding (Money draft 15, "Open technical parameters": "The routing declaration's kind in the declarations slot: the encoding's").

**What it stands for:** the cMIP's parameters are written by name, `limits`, a list of pairs `[unit, limit]`. Their bytes (map keys, the order of a pair, how the list is encoded) are not given. The vectors write them as JSON by name and carry no bytes.

**Also waiting:** the vault entry's form without its limit (draft 15, the same section), which the vectors write as `{unit, module, source}`.

**On the swap:** the encoding's keys replace the names; the rules read the same fields.
