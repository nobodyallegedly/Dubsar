# cMIP texts moved from MOR

**This version of Agreements is not to be used bare.** These texts are older than that warning, and older than the core they would now plug into.

The files here came from MOR's repository on 2 December 2026 (step 2 of the move, `docs/move/step-2.md`), read at MOR main `8e3de0a5`, byte for byte. MOR's own index of them, as it stood then, is `README-from-MOR.md`. The five crates beside them (`anchoring/`, `control/`, `conversion/`, `payment/`, `split/`) came in step 3 (`docs/move/step-3.md`).

They were written between September and November 2026 on drafts of the core that have since been rewritten twice (the eight separate texts, then the MIR). None has been reread against the MIR. Treat each as history and as a starting point, never as a cMIP that fits today's core: where it names a field, a task or a rule, check it against the commits `PINS.md` names. The cMIPs written since on the later drafts are under `reports/<dub>/` (the four Money cMIPs final on 30 November and 1 December: routing, split, custody, conversion, under `reports/dubpay/wave-5/`; DubLaw's under `reports/dublaw/wave-4/` and `wave-5/`).

## The catalogue (the Dubsar Suite lead, 28 December 2026)

88 texts in 25 families. Counted by code (`tools/lead/cmip-catalogue.py`, rerun from the repository's root) over the files' own words: a family is the file name without its draft number; "Last" is the latest date any of its texts names; "Words" is the last draft's; "Core drafts cited" is every draft of the core any of its texts names. "Rows" are the rows of MOR's `docs/lead/removed-from-the-core.md` the family touches, the lead's reading, to check at the pin. Where the Dubs wrote a later text on the same job, it is named.

| Family | Drafts | Last | Words | Core drafts cited | What it did | Rows | Later text |
|---|---|---|---|---|---|---|---|
| anchoring | 1–8 | 2 Nov | 5,010 | Agreements 11; Development 10; Envelopes 7 | the anchoring task: a proof that an act existed by a moment, through a Module | 10 | the crate `anchoring/`; a new anchoring cMIP is wave 1's (DubPay's reactions, part 1) |
| collective-control | 1–6 | 6 Nov | 11,338 | Agreements 17, 18, 19, 20, 21, 22, 23 | who may act for a collective on what, by what rule of signatures | 1, 2, 12 | none; the collective left the core, rebuilt as an agreement as a party |
| appended-collective | 1 | 21 Oct | 774 | Agreements 16; Envelopes 10; Text 10 | a collective's record appended act by act | 1 | none |
| member-keys | 1–2 | 30 Oct | 937 | Agreements 16; Envelopes 10; Identity 14 | a collective's members' keys and shares | 1, 12 | none; the shares' functions in `wasm/` (`2026-12-28-the-pin-prepared.md`, §2) |
| grant-limits | 1–4 | 30 Oct | 3,192 | Agreements 14, 16, 17; Money 8 | what a granted voice may spend, per lane | 4 | none; the grant is a mandate now |
| conversion | 1–5 | 2 Nov | 3,242 | Agreements 11; Development 10; Money 7, 11 | pricing a conversion between units, hop by hop | 29 | `reports/dubpay/wave-5/D/` (final); the crate `conversion/` |
| split | 1–4 | 30 Oct | 3,271 | Agreements 10, 12, 17; Development 10; Money 6, 11 | dividing one payment among owners by their shares | 7, 28 | `reports/dubpay/wave-5/B/` (draft 3 final; drafts 4 and 5 held); the crate `split/` |
| payment | 2–6 | 2 Nov | 6,917 | Agreements 10; Development 6, 9, 10; Envelopes 7; Identity 11; Money 6, 7, 8; Text 6 | Dubsar Payments: commitments, claims, the payer, gifts | 26, 28 | `reports/dubpay/wave-5/A/` (routing, final) and `C/` (custody, final); the crate `payment/` |
| money-messages | 1–6 | 30 Oct | 3,793 | Agreements 15, 17; Envelopes 10, 11; MICS v30; Money 8, 9, 11; Text 11 | the messages between apps about money: requests, answers, amounts, deals between people | 26 | DubPay's investigation of open-offer invoices (`reports/lead/investigations/open-offer-invoices.md`) |
| relay-transport | 2–7 | 30 Oct | 10,208 | Agreements 12, 16, 17; Development 4; Envelopes 4, 9; Identity 7, 13; Text 5 | how a client and a relay speak: binding, media checked against a bake | 24, 35, 37 | the relay program `relay/`; DubWeb's fetch-relay survey (prep wave) |
| release-manifest | 1–5 | 30 Oct | 4,606 | Agreements 7, 17; Development 5, 10, 11; Envelopes 6, 11; Identity 10, 15; Law 6; MICS v30; Text 6, 11 | a program's release as a bake of a manifest, counting for a collective | 40, 41, 44 | none; a specification's publication is Development's now |
| specification-card | 1–2 | 30 Oct | 2,460 | Development 11; Envelopes 11; Text 11 | how a specification is shown to a person (Ummia) | 40, 41, 44, 45 | the fourth overarching document (roadmap, item 22) |
| accepted | 1 | 17 Oct | 1,495 | Development 10; Envelopes 10; Identity 13 | which specifications a client accepts | 44 | none |
| website | 2–12 | 30 Oct | 16,476 | Agreements 7; Development 10; Law 7 | a site as a bake, versions, a collective's site, the gateway | 38 | `clients/site/`, `docs/dubsar.org/`; the site is roadmap item 16 |
| long-form | 1 | 7 Oct | 3,444 | Development 4; Envelopes 6; Text 6 | the long-form text format: a strict subset of Markdown over canonical text | 20 | `clients/longform/`; the reader and the editions cMIP (roadmap, items 8 and 9) |
| long-form-corrections | 1 | 17 Oct | 520 | Text 10 | a correction to a published long text | 20 | the editions cMIP (item 9) |
| corrections | 1–2 | 17 Oct | 1,343 | Envelopes 10; Text 10 | a correction to a published act, by its author | — | the editions cMIP (item 9) |
| live-media | 1 | 10 Oct | 1,931 | Agreements 10; Envelopes 7 | a stream: segments under an opening act | 21 | none |
| runner | 1–6 | 2 Nov | 9,103 | Agreements 17; Envelopes 11; Identity 15; Money 11 | the Dubsar runner: Kišib signing for the other apps on one device | — | `clients/kishib/` (the runner); Kišib's mending (wave 1) |
| rotation-notice | 1 | 29 Oct | 1,124 | Agreements 17; Identity 15; Text 11 | telling one's contacts of a rotation | 13 | none; re-read with Identity's chapter |
| naming | 1 | 16 Oct | 1,052 | Identity 13; Text 8 | a display name | — | none |
| people | 1–2 | 17 Oct | 2,204 | Envelopes 10; Identity 13 | follow and mute, the follow list sealed to oneself | 35, 37 | the fetch-relay's list of what he follows (roadmap, item 17) |
| nudge | 1–4 | 30 Oct | 7,785 | Development 7, 8; Envelopes 8, 9; Identity 12; MICS v22, v30; Text 7 | a nudge: one app telling another what to do next | — | `clients/nudge/` |
| notes | 1 | 29 Oct | 966 | Envelopes 11; Identity 15; Text 11 | private notes to oneself | — | none |
| agent-memory | 1–2 | 22 Oct | 2,230 | Envelopes 10; Identity 13; Text 10 | an agent's memory as sealed acts | — | Machine, allegedly's diary (roadmap, item 21) |

What the table says in one line: the families that implemented what left the core (collective-control, appended-collective, member-keys, grant-limits, release-manifest, accepted) have no successor and are history; the Money families have their successors in DubPay's wave five; the reading families (long-form, corrections, people, agent-memory) are the ground of wave 2's reader and editions; relay-transport and runner are the ground of wave 1's fetch-relay and Kišib.

Documents: CC BY 4.0, as in MOR (`LICENSE-DOCS`).
