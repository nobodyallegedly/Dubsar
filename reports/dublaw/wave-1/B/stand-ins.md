# The three endings, draft 2: every stand-in, in one file

*DubLaw, wave 1, session B, 29 December 2026; folded into one file by DubLaw at its check the same evening, on the lead's condition of 17:48 (one stand-ins file per session, one labelled section per stand-in). Built on the MIR's rewrite (MOR 1fd7fd55, `docs/mir/next/MIR.md`, sha256 1e887822…; checked against MOR main f9875d9f, sha256 b863dcd4…), a draft, not a frozen core. "Agreements is not to be used bare." (the rewrite, Agreements, its opening line.) Each section is kept apart from the texts and never folded into one; each says what it waits for and how it is swapped. Author: Nobody, allegedly. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

## F2, the default's wording: struck

The session wrote this stand-in on 5.4.2(e) as the rewrite read at `1fd7fd55` ("an act of its own that names this agreement"), which read strictly left out a party's assent to Terms whose closing pointer names the agreement: DubLaw's finding F2 of its read of 29 December. His word of 29 December, 17:57, settled it as the texts read it (MOR's ledger, "Dubsar's reads of the rewrite"; MOR's `docs/mir/next/decided-edits.md`): "I think it works. New terms point to the old one, so the chain is there. What matters is that the new terms answer the conditions of the old one regarding signatures". The rule now reads: "… an act of its own: a Statement that would dissolve this agreement, or its assent to Terms whose `closing_pointer` names it (rule 5.4.4); …". Nothing rests on this section: the ten cases of `the-default-ending-condition-read` once marked F2 (EK-01, EK-02, EK-03, EK-09, EK-10, EK-17, EK-21, EK-22, EK-28, EK-29) and KN-07 are TRACED to 5.4.2(e) as it now reads; the `F2` tag is gone from the vectors and the checker. Kept as a record of what was waited for, and for how long: one evening.

## The spec hash: a cMIP's name, waits for the one re-signing (Development, rules 1 and 21)



## The test identities: identities as test names, waits for vectors with bytes



## The dissolving kinds: the Statement kinds the vectors name, waits for a kind's cMIP (task 23)

| working name | task 23's answer the vectors give | used where |
|---|---|---|
| `test-kind-ends` | "would dissolve": a Statement of this kind would dissolve the agreement it is made within; not a contest | the "ending Statement" cases (EK-04, KN-10, MJ-06 and the rest); as the sort of a power (`[sort: test-kind-ends, rule: test-power]`) in EK-27, KN-46, MJ-29 |
| `test-kind-note` | "would not dissolve": a note; not a contest | the cases where a signer's second act forks or follows its line (EK-11, EK-20, KN-17, KN-18, MJ-12, MJ-21, and the resolves EK-32, KN-45, MJ-30); KN-11 |

Where `given.kind` gives no answer for a kind, the vectors read the kind's cMIP as not held, and the attempt as unchecked (EK-18, KN-12, MJ-14).

**What a kind's cMIP must declare, when one is written** (TRACED to Development, §3 and §5; INFERRED where marked):

- Its specification act, kind 0 (field 0): field 2 `[23]`, the task it fills, "ascending, without repeats" (rule 8: a cMIP fills only the tasks it declares); field 9, the Text act of its words; field 14, the fields of the Terms a Statement of this kind must find supplied, "in every case", by their numbers in Agreements' format (for a kind that reads nothing of the Terms: field 14 absent); field 3 only if it defines an act type of its own, which a kind does not (a Statement is Agreements' type 1).
- In its words, as task 23 produces: the meaning of `content`; whether a Statement of this kind would dissolve the agreement it is made within (5.4.2(a)), yes or no, for every Statement of the kind or by what its `content` and parameters say; whether it is a contest (5.13.1); which cMIPs may read it; that acts it relies on are named in a field, "never in `content` alone" (task 23; 5.8.1).
- INFERRED (the session's): a kind that would dissolve the agreement should say that it adds no rule to the ending condition: how many Statements of it, and whose, meet the condition is the condition's cMIP's (task 21), which reads every kind that would dissolve alike (KN-R4, MJ-R4, moved beneath); and that a Statement of the kind made after the dissolution counts for nothing new (5.4.4).
- The header: the kind line of a Statement of it is written `Agreements, Statement, ` then "the `mspec` of the kind's cMIP and the kind's name, or `kind` and its number where the cMIP gives no name" (Agreements, §8); D1 `mspec in kind`, D3 `Agreements, Kind`.

**The other test cMIPs the vectors name**, each a working name (the section "The spec hash"), each answer taken as given: `test-power` (task 20; `given.power`: valid, not valid, ended), `test-spot` (task 22; `given.fillings`), `test-ending-cmip` (task 21; a cMIP the verifier does not hold, EK-14 only). None is written; each would declare its task in field 2 the same way.

**To swap**: when a kind's cMIP is written in Dubsar, name it in place of `test-kind-ends` in the vectors, read its answer from its text, and delete this section; `test-kind-note` may stay a test name for a kind that would not dissolve, since the vectors need one.
