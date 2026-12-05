# Case 7: shown one text, signed over another (DubWeb's question)

*DubLaw, session S, 1 December 2026. Author: Nobody, allegedly. DubWeb's extra case (its seams, Dubsar draft pull request 37), taken by DubLaw. A sketch in the notation (`../notation.md`, commit d613f31), never a rule. What a person sees is DubWeb's; this file says what the bytes bind. TRACED, INFERRED.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Built on drafts, not a frozen core. Test identities only.

**The question.** The header shows one sub-act text; the act above is signed over another. Is "shown before signing" bound by the signature, by the bytes alone?

**In plain words.** Both are signed, the picture and the recipe. Nothing in the bytes makes them agree. What counts is what the recipe computes. A careful app compares them and warns; an app without the recipe cannot.

## The acts

As case 1, with one change. X's header, block 2, shows `amount: 10 <unit>`. T's entry names a cMIP whose parameters make the invoice 12 (or names another cMIP than X's D1 for it). Ana signs X and T; Ben assents to T.

## What the signature binds

- **The shown text is signed.** The header is lines inside the Text act (header draft 2, "The bytes of the words' header", TRACED); T names that act by its act id in `body` (5.2.2, TRACED); an act id commits to the whole act (E5's table). So Ana's signature on T binds X's header, and Ben's assent binds it too, through `terms`.
- **The recipe is signed.** T's `sub_acts`, socket and parameters are T's own bytes; Ben agrees to them (5.13.2).
- **Nothing binds the one to the other.** "The header is the client's, never the verifier's … no verifier reads it, and no answer of any MIR rests on it" (header draft 2, TRACED). The MICS: "what you sign is what you saw" is "marked as conformance, not validity: no verifier can check them" (MICS v37, "Client conformance", TRACED).

So: **by the bytes alone, no.** The signature binds both texts; it does not make them one. S is what the cMIP computes: 12. The header's 10 is a signed claim that is wrong.

## What a verifier answers

S **shown**, under the cMIP named, amount 12. It says nothing of the header. Ben's client, holding the cMIP, compares (header draft 2, "Client conformance: matching"): the A6 line `not matching`. Without the cMIP: S **unchecked**, and the header is the only thing Ben's client can show.

## Is there anything in the notation that makes them one?

DubLaw looked for four ways (INFERRED):

1. **The tool writes block 2 from the cMIP's output.** It is the rule already ("A header MUST NOT be written by hand: a tool writes it, from bytes", TRACED). It binds an honest tool, not a dishonest one; and a block written before any taker exists can only hold a template.
2. **Ben's client computes S before Ben signs.** Possible: A's act id, and so S's name and bytes, are known before the signature (E5: "the signature is not part of it"). This makes the shown act **the** act for Ben, exactly; but it is client conformance, not bytes.
3. **A fingerprint of the expected output in the socket.** For `opens: self` it works: T could carry the hash of S's bytes, and a verifier refuses a mismatch. For a per-taker sub-act it cannot: S depends on A, which does not exist when T is signed.
4. **The verifier reads the header.** It would contradict "The client's, never the verifier's" (MOR's `what-stands-now.md`, on the ledger's "The header is the client's"). Not proposed.

**DubLaw's answer:** nothing in the notation makes the shown text and the signed text one by the bytes, except way 3, and only for sub-acts opened by the act itself. For a per-taker sub-act, honesty rests on the client that computes (way 2) and on the header's matching.

## One signature, both acts?

For Ben, with a computing client: yes, he saw 12 before signing. With a client that only reads the header: no; he signed a recipe whose result he was shown wrong. For Ana: her own tool's fault, or her intent.

## One hop, by the bytes alone?

Yes, as case 1. This case is about honesty, not hops.

## What breaks

1. **A client without the cMIP.** It must not show block 2 as the sub-act: S is unchecked, and the header may lie. Lean (INFERRED): such a client shows "unchecked" beside block 2 and refuses to treat it as what Ben signs for. DubWeb's to word.
2. **Way 3 changes the sketch.** If kept, `sub_acts` gains, for `opens: self`, a NEW optional field, the expected output's fingerprint. Listed in the report.

## The cost, by his measure

No act more. The cost is in clients: Ben's must hold the cMIP and compute S before he signs, or say it cannot.
