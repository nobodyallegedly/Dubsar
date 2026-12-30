# S-R6. NARROWED on the pin: Money, rule 4, and Agreements, §5.12; waits for the MOR lead. (stand-in: an agreement as payee)

*Narrowed: draft 3 still rests on what stands of it. DubPay, wave 1 H, 30 December 2026, for draft 3 of this cMIP (`../routing-draft-3.md`). Built on the MIR's rewrite as pinned at MOR main dcde58a7 (docs/mir/next/MIR.md) and the payment cMIP's draft 1 (main dafd075): a draft on a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided. Licence: CC BY 4.0.*

**Label:** stand-in: where a payment to an agreement lands when its Terms do not say; waits for the MOR lead.

**What the pin settled.** How an agreement is told from an identity: a payee pointer or an invoice made for one carries `for`, and "names in `payee` that agreement's root" (Money, rule 4); `under` is gone. And that this cMIP is not asked for one: "An agreement has no vault, no routing declaration and no rotation (Identity, Money): it holds no key" (Agreements, §5.12), while task 16 is "Asked through the routing declaration of the payee's identity chain" (Money, §5).

**What still stands.** "Where a payment to an agreement lands is set by the rules that agreement designs, through its Terms and the cMIPs they name: this part specifies no single way" (Money, rule 4). Where those Terms say nothing of it, the pin does not say what answers. Rule 3's default is given "where the payee's chain holds no routing declaration"; an agreement has no chain, and rule 3 ends "For an agreement, rule 4", which says of the three declarations "what stands in their place for an agreement is its Terms'".

**How it is run meanwhile** (INFERRED; part 13, F18). No chain, so no declaration; the socket is empty; the flow by default: the `rails`, in order, of the payee pointer made for the agreement that counts (C25, C67). Which of its pointers counts in its name, and what resolves a fork of them, is Agreements' answer (Money, rule 4). *The other reading:* nothing is given by default, and where the Terms are silent there is no entry.

**His words on an agreement as a party, whole** (Nobody, allegedly, 30 December, item 14 of Money's twenty, as the payment cMIP's rule 14 quotes them): "Agreement as a party means “agreement as an identity not governed by the identity layer directly”. I see it this way: the agreement has a hash, in the case of a collective, the public facing hash becomes the identity hash of collective (there might be other agreements with other hashes used by the collective to govern itself, they do not matter here.) The payment route is specified in that public identity hash. Who can sign for it depends on how the collective setup itself." Whether they answer this is the MOR lead's to say; no rule is drawn from them here. And his line: "If agreements it’s always a cMIP".

**On the swap:** R12's sentence on silent Terms follows the core's. In either reading this cMIP is not asked.

## For the record: the file as drafts 1 and 2 had it

**S-R6. stand-in: an agreement as payee, waits for the MICS's common fields**

*Stand-in of "Routing by unit limits, draft 1" (`../routing-cmip.md`), DubPay W5-A, 30 November 2026. Built on Money draft 15 (d0f77ae1), a draft, not a frozen core. In the words of Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." DubPay's proposal; nothing here is decided.*

**Label:** stand-in: telling an agreement's root from an identity, waits for the MICS's common fields (`for` and `under`; draft 15, "Open technical parameters").

**What it stands for:** an invoice's `payee` is "the identity to be paid ... or, for an invoice made for an agreement (rule 4), that agreement's root". R12 tells them apart by `for`: an invoice carrying `for` is made for an agreement, which has no routing declaration (Money rule 4), so this cMIP is not asked.

**How it is run here:** the vectors carry `for` and `under` as named fields (case C25).

**On the swap:** the MICS's form of the two fields replaces Money's own; R12 reads the same thing.
