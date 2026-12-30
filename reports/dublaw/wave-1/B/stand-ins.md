# The three endings, draft 2: every stand-in, in one file

*DubLaw, wave 1, session B, 29 December 2026; folded into one file by DubLaw at its check the same evening, on the lead's condition of 17:48 (one stand-ins file per session, one labelled section per stand-in). Built on the MIR's rewrite (MOR main dcde58a7, `docs/mir/next/MIR.md`, sha256 f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d), a draft, not a frozen core. "Agreements is not to be used bare." (the rewrite, Agreements, its opening line.) Each section is kept apart from the texts and never folded into one; each says what it waits for and how it is swapped. Author: Nobody, allegedly. Licence: CC BY 4.0 (`LICENSE-DOCS`).*

*What was checked when: written on 29 December 2026 at MOR `1fd7fd55` (sha256 1e887822…) and checked that evening at MOR main `f9875d9f` (sha256 b863dcd4…); its quotations of the core looked up at `dcde58a7` on 30 December, by the last touch, which added the sections on the completion and the keepers (`report.md`, "The last touch, 30 December 2026").*

## F2, the default's wording: struck

The session wrote this stand-in on 5.4.2(e) as the rewrite read at `1fd7fd55` ("an act of its own that names this agreement"), which read strictly left out a party's assent to Terms whose closing pointer names the agreement: DubLaw's finding F2 of its read of 29 December. His word of 29 December, 17:57, settled it as the texts read it (MOR's ledger, "Dubsar's reads of the rewrite"; MOR's `docs/mir/next/decided-edits.md`): "I think it works. New terms point to the old one, so the chain is there. What matters is that the new terms answer the conditions of the old one regarding signatures". The rule now reads: "… an act of its own: a Statement that would dissolve this agreement, or its assent to Terms whose `closing_pointer` names it (rule 5.4.4); …". Nothing rests on this section: the ten cases of `the-default-ending-condition-read` once marked F2 (EK-01, EK-02, EK-03, EK-09, EK-10, EK-17, EK-21, EK-22, EK-28, EK-29) and KN-07 are TRACED to 5.4.2(e) as it now reads; the `F2` tag is gone from the vectors and the checker. Kept as a record of what was waited for, and for how long: one evening.

## The spec hash: a cMIP's name, waits for the one re-signing (Development, rules 1 and 21)

**The rule it waits for.** TRACED. Development, rule 1: "A specification published on MOR is named by the act id of its specification act, and by nothing else: not by the hash of its words, not by a word in them, not by where it is found". Rule 21: the root and the seven chapters are named by "the tagged hash, tag `MOR/spec`, of the deterministic CBOR encoding of the map `{ 0 => 4, 9 => text }`"; "The values are fixed at the freeze (§6)". Agreements, 5.1.1: "every cMIP named anywhere in a Terms act, a role's spot socket among them, MUST be named by fingerprint (Kinds of value). Terms whose `body` names the words, or a socket of which names its cMIP, by anything but a fingerprint are invalid, naming this rule"; a kind's socket in a Statement "names its cMIP as a hash by the bytes, or the Statement is not an Agreements act". Agreements, §6: "The vectors' stand-ins for it are spec hashes, labelled so, until the one re-signing. *Stated cost:* until then, rule 5.1.6 finds no held act in real use, and every pair is unchecked as to it."

**What changed from wave four.** Draft 1 waited for "Development's redraft" to say how a specification is published and hashed. The rewrite says it: a cMIP is a specification act of kind 0 (Development, §3), named by that act's id; its text is a Text act named in field 9. What is not yet there is the acts themselves: no specification act of these texts has been signed, and the frozen text whose root every specification names is not frozen. The stand-in now waits for the one re-signing, not for a rule.

**What stands in.** Each cMIP is named, in its text, its vectors and its checker, by a working name: `ending-k-of-n-named`, `ending-majority-known-parties`. The default is no cMIP and has no name but the rule's, 5.4.2(e). The test cMIPs the vectors name are working names too: `test-kind-ends` and `test-kind-note` (task 23; the section "The dissolving kinds"), `test-power` (task 20), `test-spot` (task 22), `test-ending-cmip` (task 21, a cMIP the verifier does not hold, EK-14), `test-completion` (task 19; the section "The completion"), `test-keepers` (task 24; the section "The keepers"). In an act, a working name in a socket's `cmip` is no fingerprint: the Terms are invalid under 5.1.1, and a Statement whose kind's socket carries one is not an Agreements act. No case depends on the bytes of a name: the checker compares names for sameness only.

**To swap**: once the frozen text is fixed and each text is published as a Text act with its specification act, replace each working name by that act's id, in the vectors, in the header lines (D1's `mspec`, D3, D5) and in the texts, and delete this section.

## The test identities: identities as test names, waits for vectors with bytes

**The rule it waits for.** TRACED. Agreements, §3: a party named as a signer is the form `[0, hash]`, the identity's hash (Identity); as an agreement, `[2, root]`, an act id; by role, `[1, map]` with its spot socket. Agreements, 5.9.1: a keeper is "named in `keeper` by its operator's identity (Envelopes, rule 12)". `for` names an agreement's root, an act id (the frame, §4). Wave four waited for Identity's rewrite; Identity is in the rewrite now, so the stand-in waits only for vectors written in bytes, which this session does not write ("no bytes", every vectors file).

**What stands in.** Every signer in the vectors is a made-up test name (`test-ana`, `test-ben`, `test-cy`, `test-dee`, `test-eve`, `test-dana`, `test-xa`, `test-xb`, `test-venue`, `test-stranger`), standing for an identity hash; every keeper a test name (`test-keeper-1`, `test-keeper-2`), standing for a relay operator's identity; every act and root a label (`R`, `T2`, `T3`, `R4`, `agr-x`, `agr-p`, `act-not-held`, `a-ben-T2`, `e-ana` …), standing for an act id; every record a label (`rec-1`), standing for the identifier `anchoring` holds (task 11). No real identity, key, relay, server or record stands behind any of them. The rules counted (5.5.1, 5.12.2, 5.6.2, 5.3.2) compare identities only for sameness, so names are enough for the checker. Nothing here is a private key, signing words or a key file; no test identity has a key at all.

**To swap**: when vectors with bytes are written, replace each name by the hash of a test identity made for the purpose, on regtest or signet only, never a real one; each label by the act id of the act built for the case; each record label by the identifier the anchoring cMIP defines.

## The dissolving kinds: the Statement kinds the vectors name, waits for a kind's cMIP (task 23)

**The rule it waits for.** TRACED. Agreements, 5.4.2(a): the attempts are, first, "the Statements within the agreement whose kind's cMIP declares that they would dissolve it (task 23), read together"; and "These rules name no Statement kind that would dissolve an agreement: which kinds do is the kinds' cMIPs' and the condition's." Task 23, Kind, asked through a Statement's `kind` where it is a socket `[cmip, params]`, produces "the meaning of `content`, and how cMIPs may read it; among them, whether a Statement of this kind would dissolve the agreement it is made within (rule 5.4.2(a)), and whether it is a contest (rule 5.13.1)"; "Where the Terms the Statement is made within do not supply what the cMIP needs, the answer is not shown, naming the need (rule 5.9.4)". The core's own kinds are `assent` (0), `contest` (2) and `resolve` (3); kind 1 "is not written, and never reused" (§3): the counter signature's number.

**What stands in.** No cMIP of a Statement kind that would dissolve an agreement has been written in Dubsar. The vectors name two working names, each a labelled stand-in kind, and take task 23's answer for each as given in `given.kind`, never computed:

| working name | task 23's answer the vectors give | used where |
|---|---|---|
| `test-kind-ends` | "would dissolve": a Statement of this kind would dissolve the agreement it is made within; not a contest | the "ending Statement" cases (EK-04, KN-10, MJ-06 and the rest); as the sort of a power (`[sort: test-kind-ends, rule: test-power]`) in EK-27, KN-46, MJ-29 |
| `test-kind-note` | "would not dissolve": a note; not a contest | the cases where a signer's second act forks or follows its line (EK-11, EK-20, KN-17, KN-18, MJ-12, MJ-21, and the resolves EK-32, KN-45, MJ-30); KN-11 |

Where `given.kind` gives no answer for a kind, the vectors read the kind's cMIP as not held, and the attempt as unchecked (EK-18, KN-12, MJ-14).

**What a kind's cMIP must declare, when one is written** (TRACED to Development, §3 and §5; INFERRED where marked):

- Its specification act, kind 0 (field 0): field 2 `[23]`, the task it fills, "ascending, without repeats" (rule 8; the frame, §6: "a cMIP counts only for the tasks it declares"); field 9, the Text act of its words; field 14, the fields of the Terms a Statement of this kind must find supplied, "in every case", by their numbers in Agreements' format (for a kind that reads nothing of the Terms: field 14 absent); field 3 only if it defines an act type of its own, which a kind does not (a Statement is Agreements' type 1).
- In its words, as task 23 produces: the meaning of `content`; whether a Statement of this kind would dissolve the agreement it is made within (5.4.2(a)), yes or no, for every Statement of the kind or by what its `content` and parameters say; whether it is a contest (5.13.1); which cMIPs may read it; that acts it relies on are named in a field, "never in `content` alone" (task 23; 5.8.1).
- INFERRED (the session's): a kind that would dissolve the agreement should say that it adds no rule to the ending condition: how many Statements of it, and whose, meet the condition is the condition's cMIP's (task 21), which reads every kind that would dissolve alike (KN-R4, MJ-R4, moved beneath); and that a Statement of the kind made after the dissolution counts for nothing new (5.4.4).
- The header: the kind line of a Statement of it is written `Agreements, Statement, ` then "the `mspec` of the kind's cMIP and the kind's name, or `kind` and its number where the cMIP gives no name" (Agreements, §8); D1 `mspec in kind`, D3 `Agreements, Kind`.

**The other test cMIPs the vectors name**, each a working name (the section "The spec hash"), each answer taken as given: `test-power` (task 20; `given.power`: valid, not valid, ended), `test-spot` (task 22; `given.fillings`), `test-ending-cmip` (task 21; a cMIP the verifier does not hold, EK-14 only). None is written; each would declare its task in field 2 the same way. `test-completion` (task 19) and `test-keepers` (task 24) have sections of their own, below.

**To swap**: when a kind's cMIP is written in Dubsar, name it in place of `test-kind-ends` in the vectors, read its answer from its text, and delete this section; `test-kind-note` may stay a test name for a kind that would not dissolve, since the vectors need one.

## The anchoring: the record's answers, given by hand, waits for vectors that carry carriers (task 11)

**The rule it waits for.** TRACED. Agreements, 5.9.5: "Where Terms name a record, a verifier MUST count an act under them only once that act is anchored to it, as the anchoring task answers (task 11)"; "A Statement that carries an act's anchoring is read by the anchoring task (task 11) and is not an act this rule counts". How an act is anchored is the anchoring cMIP's to say, and its draft 1 is in: DubPay's, `reports/dubpay/wave-1/anchoring/anchoring-cmip-draft-1.md` (Dubsar pull request 103), itself a draft on a draft.

**What stands in.** The vectors give task 11's answers by hand, in `given.anchored`: for each act, a plain number, "not anchored" or "unchecked" (EK-28, EK-29, EK-34 to EK-37, EK-40; MJ-25, MJ-26, MJ-32 to MJ-34; KN-40, KN-41, KN-47 to KN-49, KN-51, KN-52). The numbers are points as a Module whose points are whole numbers gives them, no margin declared (that draft's rule 14: "For a Module whose points are whole numbers and that declares no margin, this cMIP defines the span from a point `a` to a point `b`, where `a` is not after `b`, as the count of points `b − a`"). They are read here for their order and for sameness, never as a span.

**To swap**: when the vectors carry the carriers, a Statement of the kind that cMIP defines beside each anchored act, the numbers give way to the Module's answers, and this section falls whole.

## The completion: a completion's cMIP, its answer given by hand, waits for one written on this core (task 19)

**The rule it waits for.** TRACED. Agreements, 5.3.1: "Terms are complete where the completion's cMIP answers valid (task 19): every assent it requires is held, and counts in the name it requires." Task 19, Completion, asked through the Terms' `completion` (key 6): "Are the assents that complete these Terms present?"; it produces "yes or no, and which assents it requires (rule 5.3.1)". Where the socket is empty and the Terms carry no `for`, 5.3.1's default answers, a rule of the core: the checker reads it from the assents held, and nothing stands in for it.

**What stands in.** None is written on this core. The vectors name one working name, `test-completion`, its `params` `null`, in the `completion` of T2, the new Terms that carry the pointer, and take its answer as given in `given.completion`, never computed:

| used where | what it is read as asking | its answer | what 5.3.1's default would answer |
|---|---|---|---|
| EK-02, MJ-02 | the assents of two of the three signers T2 names | valid | not shown: Cy's assent is lacking |
| KN-56 | the assent of T2's own signer, Ana, alone | valid | not shown: Ben's own assent is lacking |
| MJ-35 | not said | none held: unchecked, and the pointer is not put (5.4.4; the frame, §5) | valid: both signers T2 names have assented |

**To swap**: when a completion's cMIP is written on this core, name it in place of `test-completion` in EK-02, MJ-02 and KN-56, with the parameters that ask what the table says, read its answer from its text and the assents held, and delete this section; MJ-35 may keep a test name, since it needs a cMIP that gives no answer.

## The keepers: a keepers' cMIP, its answer given by hand, waits for one written on this core (task 24)

**The rule it waits for.** TRACED. Agreements, 5.9.3: "The keepers' socket (task 24) answers whether an act is at enough of the keepers named, a count or a set, never an order; a verifier MUST take that answer for each act it fetches. Where the socket is empty, the default is every keeper named." Task 24, Keepers, asked through "the keepers' socket beside `keeper`" (key 20), "only under Terms that name keepers and no record (rule 5.9.2)": "Is this act at enough of the keepers named?"; it produces "yes or no: whether the act is at enough of them, a count or a set, never an order (rule 5.9.3)".

**What stands in.** None is written on this core: wave four's two, `keepers-k-of-n` and `keepers-every-named` (`reports/dublaw/wave-4/D/`), were written on Agreements draft 26, where the task was K9. The vectors name one working name, `test-keepers`, its `params` `null`, in one case, KN-53: the deal names two keepers and no record, and the cMIP is read as asking one of the two, whichever it is. Its answer for each act is given in `given.at_keepers`, never computed: "at enough" for the deal and both ending Statements, which are at the first keeper; "unchecked" for Ben's note, which would be fetched from the second, out of reach (5.9.2). In every other case whose Terms name keepers the socket is empty and no cMIP stands in, the default being every keeper named (5.9.3): what is given by hand there is only what the keepers hold.

**To swap**: when a keepers' cMIP is written on this core, name it in place of `test-keepers` in KN-53, with the parameter that asks one of the two, read its answer for each act from its text and from what the keepers hold, and delete this section.
