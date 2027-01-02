# The buyer's spot, draft 2: every stand-in, in one file

*DubLaw, wave 1, session P1, 2 January 2027. Author: Nobody, allegedly. CC BY 4.0. One labelled section per stand-in; the text (`buyer-spot-draft-2.md`) points to these sections and folds none of them in. Each says what it stands in for, what the core fixes, what the vectors do meanwhile, and what replaces it. Built on the MIR's rewrite (`docs/mir/next/MIR.md` in MOR's repository at main `dcde58a7`, sha256 `f2360d9632eebc0d248657861a5296f1a95ee023f18f2a11169678932efec74d`, with task 18's row at `21b5e29a`), a draft, not a frozen core. Marks as the text uses them: TRACED, COUNTED, INFERRED.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) "If agreements it’s always a cMIP"

**In plain words.** A stand-in is a made-up answer, put where a real one will come from a text or a program that is not finished. Nothing here is a rule, and a case that passes on a stand-in proves only that the text and the case agree.

## 1. This cMIP's fingerprint and specification act

**Label:** stand-in: the test name `fp:buyer-spot-draft-2`, in place of this cMIP's act id. Waits for its specification act (Development, §3).

**What the core fixes** (TRACED): every cMIP a Terms act names, "a role's spot socket among them, MUST be named by fingerprint" (5.1.1), and "A specification published on MOR is named by the act id of its specification act" (Development, rule 1). Terms that write a test name there are invalid in real bytes.

**What the vectors do meanwhile.** Every role's socket writes the test name. `env.cmips_held` says whether the verifier implements this cMIP; `env.spec` gives what its specification act declares in field 2 (`bs-cmip-without-task-22`). What the act will say is in the text, part 3.

**What replaces it.** The act id, once the text is final by `docs/dubs/common.md` and the act is made. It then stands in place of three names for one cMIP: this one, `cmip-spot-test` in DubPay's order vectors (`S-C3-payer-spot.md`), and `fp:buyer-spot-draft-1` in the contests' vectors, which give this spot's answers by hand (`env.spot`).

## 2. The anchoring: points and reach

**Label:** stand-in: the answers of task 11, by hand. The rules are written (DubPay's anchoring cMIP, draft 1, on main; a draft); what is lacking is a record's Module under it.

**What is fixed** (TRACED): "An act made under unanchored Terms counts from the later of its own anchoring and theirs" (5.9.5). By the anchoring cMIP, an act meets a deadline "where its own point, as rule 16 gives it, is not after the deadline's point, by the Module's comparison" (its rule 15); the record's reach is "the latest point the Module has read from what the client handed it" (rule 15); and at one point the Module's order decides, or else knots (rule 19).

**What the vectors do meanwhile.** Terms that name a record name `record:test-chain`. `env.anchor` gives an act's point as a whole number, and an act missing from it is not anchored; `env.reach` gives the reach, and nothing where the Module gives none; `env.anchoring_module_held`, false, is a Module that gives no answer. The made-up Module behind the numbers declares no margin and orders nothing within one point. COUNTED: 46 cases use the first, 3 the second, 1 the third.

**What replaces it.** That cMIP once it is final, and a Module under it: the numbers become the proofs held in each case.

## 3. What Money still leaves by hand

**Label:** stand-in: the three things about a payment that no field of the acts held shows. Waits for DubPay's payment cMIP (draft 1, on main; a draft) and a rail's Module under it.

**What is read from the acts and no longer stood in for** (TRACED): the receipt the assent names (5.10.1); the invoice it answers (Money, rule 13); what that invoice serves, who signed it, its payee and its payer (Money, §3, rules 4, 7 and 12); whose pointer was paid (rule 5(b)); the amount and its unit.

**What is by hand**, in `env.money`, by receipt:

- `proof`: the rail Module's word, `valid`, `invalid`, `pending` or `unknown` (Money, rule 9). The amount is taken as the receipt states it.
- `rule5`: whether the entry paid is the one that counted for that payment, `counts`, `not valid` or `not shown` (Money, rules 1 to 3 and 5). A pointer its payee disowned is not given by hand: it is read from the rotation held (the text's BS-11). One a rotation left out is read alike, and has no case.
- `purpose`: `shown` or `not shown`, where receipts of one payment disagree (Money, rule 11).

*Which payment a proof is* is also the Module's word (rule 11). Here, two receipts are of one payment where they carry the same `rail` and the same `proof`.

COUNTED: 11 cases set one of the three words; every other takes the defaults, `valid`, `counts` and `shown`.

**What replaces it.** The payment cMIP's answers, from a Module that reads real proofs on a test network.

## 4. Words that allow a payment with no invoice

**Label:** stand-in: an answer of the body's cMIP (task 18), that the Terms' words allow a payment with no invoice, and to which payee. Waits for a body's cMIP with such a part; none is written.

**What the core fixes** (TRACED): "Anything of money beyond the price, shares, parts and what follows a payment, is in the words and the cMIPs" (5.10.2); a receipt that answers no invoice carries `text` (Money, §3), and its payment "has no payer in MOR" (Money, rule 12).

**What the vectors do meanwhile.** `env.body`, under the body's cMIP, gives `no_invoice` with the payee the words name. Where it is absent the words allow none, and such a receipt proves nothing here. COUNTED: 5 cases (`bs-no-invoice-allowed`, `bs-no-invoice-other-pointer`, `bs-receipt-no-route`, `bs-one-payment-two-holders`, `bs-one-payment-two-terms`).

**What replaces it.** That part, once a body's cMIP has one. Nothing an order or a contest needs rests on this section.

## 5. The answers of the other tasks

**Label:** stand-in: other cMIPs' answers, each an input to this one, by hand.

| Task | In the vectors | What is computed instead, and when | Waits for |
|---|---|---|---|
| 19, completion | `env.completion`, by Terms | 5.3.1's default, where the socket is empty | DubLaw's completions |
| 20, powers | `env.power`, by cMIP and act | one signing by every signer, where the agreement gives no power of the sort (5.12.2) | DubLaw's holders' power cMIP (the lead's brief of 2 January 2027) |
| 21, ending | `env.ending`, by Terms: the answer; `by`, the acts that met the condition or would; `dissolved`, whether 5.4.3 then allows it | 5.4.2(e)'s default, in the four cases that ask it | DubLaw's endings |
| 18, body | `env.body`: `own`, a holder's obligation answered not met, for a contest's standing | nothing | a body's cMIP carrying the buyer's contest's part 8a |
| 24, keepers | `env.keepers_unreachable` | nothing | a relay that is a keeper |

**Not modelled, and so not tested:** the dissolution of an agreement that fills the spot, which is read as not dissolved; an act held at some of the keepers and not at others (5.9.3); and an agreement that fills the spot while its own Terms name another record. INFERRED that none changes a rule of the text.

**What replaces it.** Each cMIP in the last column, its answers computed from the acts.

## 6. The test identities

**Label:** stand-in: test names in place of identities, act ids, fingerprints, records, rails and proofs. Waits for the encoding (the frame, §3).

- **Identities** end in `.test`: `seller.test`; `buyer-a.test`, `buyer-b.test` and `buyer-c.test`; `partner.test`, a second party; `member-1.test` and `member-2.test`, who sign for an agreement that buys; `service.test` and `payer.test`, of an order; `stranger.test` and `mallory.test`. None is a real person or key. The file lists them in `identifiers`, so that a `for` naming one is read as the frame's §4 reads it, and never by the form of the name.
- **Act ids** are short names (`T1`, `a1`, `I1`, `R1`). `fp:`, `kind:test-`, `record:`, `relay:`, `pointer:` and `proof:` begin the other made-up names. One case (`bs-role-not-fp`) names a spot's cMIP by a web address, `https://example.test/spot`, which no one can hold: `.test` is reserved for tests.
- **Acts** are JSON, not bytes. The file's `fields` gives each field's number in the core's formats.

**What replaces it.** Acts in real bytes, signed by test identities.

## 7. What became of draft 1's three stand-ins

They stay in `reports/dublaw/wave-4/E/stand-ins/`, unchanged.

| Draft 1's file | Now |
|---|---|
| `payment-proof.md` | **Retired.** Its three questions are answered: the payer is the one the invoice names (Money, rule 12; task 18's row); this cMIP matches the amount, from the receipt against the Terms (BS-3); the assent names the receipt (5.10.1). What is left is section 3. |
| `clock-and-anchoring.md` | **Replaced** by section 2. The rewrite has no clock. |
| `declaration-form.md` | **Settled for this cMIP.** Development gives the form, and keeps a need that depends on parameters out of it (Development, §3, field 14; 5.9.4): the text's part 6 states the need. A need for another task's answer still has no form (the text's N10). |
