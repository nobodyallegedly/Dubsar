# S-R9. stand-in: money sent to a bare bake, routed on its uploader's chain, waits for the MOR lead

*Stand-in of "Routing by unit limits, draft 2" (`../routing-draft-2.md`), DubPay W5-A2, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: a bare bake's money routed by the uploader's routing declaration; DubPay's reading of Money rule 2 against rule 3; waits for the MOR lead.

**What it stands for:** Money draft 15, rule 2: "A bake has no pointer of its own: money sent to a bare bake goes to its uploader's pointer (Envelopes rule 23)." Rule 3: "Where the payee's chain declares a routing cMIP, the entry to pay is that cMIP's answer". Read alone, rule 2 sends a bake's money to the flow, whatever its size; read with rule 3, the uploader's routing decides. Draft 15 does not say which.

**How it is run here:** R12 asks this cMIP of the uploader's chain, as of any payment to the uploader. Case C32: 150,000 sent to a bake, the uploader's limit 100,000: the uploader's vault. The case carries `reading`, labelling the answer DubPay's.

**Why this reading meanwhile (INFERRED):** the other reading opens the door the limit exists to close: anyone holding the phone could have a large payment sent through a bake to the flow. Fail closed is the safer wait.

**On the swap:** if the MOR lead reads rule 2 as written, R12's bake sentence goes: this cMIP is not asked of a bake, and C32's answer becomes the uploader's flow by Money rule 2.
