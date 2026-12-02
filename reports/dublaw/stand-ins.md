# DubLaw: every stand-in its drafts still rest on

*DubLaw, 2 December 2026, in its own window, no session. Author: Nobody, allegedly. CC BY 4.0 (`README.md`). Asked by the Dubsar Suite lead (19:42): the map for MOR's remaining rewrites. A list, not a decision; every "what we need" is DubLaw's reading of its own drafts.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

**How it was made** (rerunnable): `git ls-tree -r` for `stand-in` under `reports/dublaw/` on main (`cbb7d21`) and on DubLaw's open branches (C3 `d621458`, J2 `11429d2`, BV `3f7d82c`, V `e6b1f50`): 57 files. The head of each was read, not each file whole. Grouped below by the text that would have to say it; a stand-in used by several drafts is one row. Ground: Agreements draft 26 at `d6bc1337`, Money draft 15 at `dd767d96`, the header draft 2 at `833b5755`.

**Where the drafts are:** `wave-4/B` to `I` on main; `wave-4/V` (PR 23); `wave-5/C3` (PR 68), `J2` (PR 56), `BV` (PR 55).

## Development (the most used)

| # | Stands in for | Used by | What we need the text to give |
|---|---|---|---|
| D1 | **How a cMIP declares what it needs** (a clock, a keeper) | every cMIP text: B, C, D, E, F, H, I, V, C3, J2, BV (`declaration-form.md` in each) | A form a verifier reads from the cMIP's own published act. It must carry a need that depends on a parameter ("a clock where `until` is set"), a count of keepers, and a need for another task's answer. Draft 26, 5.8.4 and §7 hand it here. |
| D2 | **A cMIP's name**: its specification published and hashed; a K7 kind's fingerprint | every text (`spec-hash.md`, `cmip-fingerprint.md`, `working-names.md`, `kinds.md`) | How a cMIP's text becomes a Text act with an id; how a draft and its next draft are told apart; what a Terms act writes in a socket. Until then every working name is **invalid** in real Terms (5.2.1). |
| D3 | **How a cMIP names a part** of a body (K1) | E's open-obligation part, C's milestones, H's legs and calls, I's filling term, C3's and J2's `obligation-part.md` | One socket takes one cMIP, and several authors write parts of a body (DubLaw's contest obligation beside DubPay's split). How a body's cMIP carries parts, how a part is named and versioned, and whose rule ids its answers name. |
| D4 | **A cMIP's own act type** | D's ordered record (`record-act-type.md`) | How a cMIP defines an act type, its number, and its route to a text in the header's table. |

## The MICS

| # | Stands in for | Used by | What we need |
|---|---|---|---|
| M1 | **The report block** | F's resolver (`mics-report.md`, the report of a resolve, 5.12.5), H's leg report (`report-block.md`) | The report's fields, whom a report rests on, how a call asks for one. H wrote a report as a K7 Statement meanwhile. |
| M2 | **The data path's gate** (K8 as it left Agreements) | H's disclosure (`data-path-gate.md`) | Who may read a report beyond its own leg, and what a relay does with that answer. H answers **unchecked** today. |
| M3 | **What a fetch answers** (the three verbs) | D's keepers' cMIPs (`reaching-a-keeper.md`) | "Holds", "does not hold", "cannot be reached" told apart: whether "does not hold" is a signed answer, how long a verifier waits, what "lodged, not yet relayed" is. Every K9 answer turns on it. |
| M4 | **How any reader answers**, other tasks' answers handed in | C (`verifier-inputs.md`) | The order in which a reader asks the tasks, and how one task's answer reaches another's cMIP. |

## Identity

| # | Stands in for | Used by | What we need |
|---|---|---|---|
| I1 | **A signer's identifier** (an identity, not one key) | every vector file (`test-identities.md`, `identity.md`) | What the identifier is the hash of; what a key change does to acts already signed, and Identity's own "disputed" beside draft 26's. |
| I2 | **A keeper's identifier as a relay** (with Envelopes) | D (`keeper-identifier.md`) | What it is the hash of (encoding 3, open item 7). |
| I3 | **A service's identity** | D's ordered record | That a service signs as an identity like any other, or how it differs. |

## Envelopes

| # | Stands in for | Used by | What we need |
|---|---|---|---|
| V1 | **`prev` as a knot**, the signer's line across all their acts | F (`envelopes.md`) | That `prev` orders two acts of one signer across layers, as 5.13.1 reads it. |
| V2 | **A delivery** | E's open-obligation part (`delivery.md`) | Whether a key delivery can name an Agreements assent or a receipt; otherwise a delivery to one buyer cannot be told from a delivery to another. |
| V3 | **The act a claim of rights rests on** | C3's baker's contest (`claim-act.md`) | Which act types show that a work is its signer's, and how Terms' `envelope` relates to the work it wraps. |

## Text

| # | Stands in for | Used by | What we need |
|---|---|---|---|
| T1 | **The Text act** (the words a body names; a specification) | F (`text.md`), every `body` in the vectors, a contest's `words` | The act's form and id; with D2, a specification as a Text act. |

## Money

| # | Stands in for | Used by | What we need |
|---|---|---|---|
| N1 | **Money's acts in bytes and the amount form** | C3 and V (`money-draft-15.md`), J2 (`money-amount.md`), G (SG1) | The keys of the three statements and the payee pointer; an amount's value form and unit; draft 15 taken as LATEST. |
| N2 | **A payment's proof** | E's buyer's spot (`payment-proof.md`) | Answered in substance by draft 15 (a receipt `answers` an invoice that `serves` the assent). Left: E's own rewrite on it, DubLaw's. |
| N3 | **What is owed back** | E (`owed-back.md`) | Rule 16's refund route stands; the rest is DubPay's refund cMIP, not Money's. |
| N4 | **The Control socket's lines** (`received`, `passed_on`) | H's leg report (`leg-report-money-lines.md`) | Whether Money keeps a Control socket after draft 15 (DubLaw found none named in it), and what a report of money received and passed on may state. |
| N5 | **A money decision's limits; a deposit held by a third party** | G (`stand-ins-money-g.md`, SG1, SG2) | A cap per period on the Terms' clock; what "holdings last published" are; whether a held deposit is Money's or a cMIP's. |

## Agreements

| # | Stands in for | Used by | What we need |
|---|---|---|---|
| A1 | **The clock and an act's anchoring** (§7's first two lines) | C, E, F, I, J2, C3 (`clock-and-anchoring.md`, `anchoring.md`) | Draft 26 leaves it to "the clock's layer", which no text yet claims: **say which text it is.** Then: what identifies a clock; what an anchoring is and how a verifier holds it; how points are written; the clock's latest point; whether a period includes its last point. |
| A2 | **K4 asking whether another agreement is dissolved** | BV (`dissolved-answer.md`) | Answered by the MOR lead (2 December, 16:16), riding in the next pass: K4's and K1's rows. The stand-in goes when it is pinned. |
| A3 | **A power for another layer's act (K)** | V (`K-power-for-another-layers-act.md`) | Written in P18 (the pair; 5.2.6). The stand-in goes at V's next draft. |
| A4 | **Where the keepers' socket sits** | D, F (`stated-where.md`) | Encoding 3, open item 15: inside key 8 or a key of its own. |
| A5 | **Acts and fingerprints as bytes** | every vector file (test names) | Encoding 3's open items 14, 15 and 21, so that vectors can be bytes. |

## Not MOR's: stand-ins that wait for Dubsar's own cMIPs

Listed so the map is whole; no MOR text is asked for them. K7 kinds still test names: notice, ending, delivery (C), decision and withdrawal (I, J2), release (DubPay's). A spot for claimants (K5; C3). The deal's completion with the band's engagement (K2; BV). Who may sign for the band (K3; BV). F's three (`ending-condition.md`, `spot-filling.md`, `stated-where.md`) wait for B's, E's and D's texts, which exist as drafts.

## What the list shows, in three lines

1. Development carries the most: four rows touch every text DubLaw has written, and D3 (parts of a body) is where two Dubs' work meets in one socket.
2. One row has no owner: the clock and anchoring (A1).
3. Three rows are already answered and only wait for a pin or a redraft (A2, A3, N2).
