# The band and the venue: what we offer

*A page, not a cMIP. DubLaw, wave 5, BV, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0 (`README.md`). Built to DubLaw's spec, `reports/dublaw/wave-5/spec-band-venue.md` (`c02ab78`), section 3, in its order. Built on Agreements draft 26 at MOR `bbcdb0a0` (SHA-256 `8f542923…`, checked), a draft, not a frozen core; Money draft 15 at `31cdcbf0`; the header draft 2 at `54e5566a`. It puts two agreements together from texts that exist, each named by its file, and says what is still a stand-in. "We offer" is MOR's ledger's word ("We are, we use, we offer", 28 November): a template a band and a venue may take, never the core's.*

> **WARNING.** **"Agreements is not to be used bare."** (draft 26, §0)
>
> His words: **"This version of agreements is not to be used bare. Big warning needs to be placed on it."** and **"If agreements it’s always a cMIP"**
>
> Two drafts and four stand-ins. Do not put anything of value before it. Test identities only.

**In plain words.** A band (B) is an agreement among its members. A venue (W) makes a deal (V) with the band. Two things can go wrong at the end. The band dissolves and can sign nothing more, so the venue could never end the deal: the deal's own condition lets the venue end it alone. The band dissolves while the venue still owes it: the band's own condition keeps it from dissolving while a deal it recorded is not dissolved, and a deal is not dissolved while anything under it is owed.

## B, the band's Terms

| Field | What it holds | From |
|---|---|---|
| `parties` | the members, each named as a signer: `test-m1`, `test-m2`, `test-m3` | draft 26, §4.2 |
| `authors` | the members' positions; the Terms act is its signer's assent, the others assent after (§4.3, **An author's first act**) | draft 26, §4.2, 5.3.1 |
| `condition` | `ending-not-while-engaged` (`ending-not-while-engaged-draft-1.md`), its parameters `named` (the members' positions), `k` (as the band chooses, say 2), `engagement` (the engagement kind's fingerprint) | this folder; the engagement kind's fingerprint a stand-in (`stand-ins/kinds.md`) |
| `powers` | one entry of sort `assent`, and one whose sort is the engagement kind (§4.2, "a K7 fingerprint"); each with a K3 cMIP saying who may sign for the band: a manager who is no party (`test-manager`, as scenario 8.42), or no entry at all, and then every member signs, one act each, the same act (5.1.2) | the K3 cMIP a stand-in: `stand-ins/who-may-sign.md` |
| `body` | the band's own words and their reader; not this page's | the band's |

## V, the deal

| Field | What it holds | From |
|---|---|---|
| `parties` | W, the venue, named as a signer; B, named as an agreement, by its root (§4.2, "or an agreement (its root)") | draft 26, §4.2, 5.1.1 |
| `authors` | W; its Terms act is its assent | draft 26, 5.3.1 |
| `completion` | a cMIP asking W's assent and B's, B's assent naming in `relies_on` an engagement that names V. By default a party named as an agreement is not counted (5.4.1; scenario 8.42: "W's own act would complete V without B"), so the venue names one | a stand-in: `stand-ins/completion-with-engagement.md` |
| `condition` | `ending-k-of-n-named`, `named` the venue alone (position 0), `k` 1 | DubLaw, wave 4, `reports/dublaw/wave-4/B/ending-k-of-n-named.md` (its KN-29), read on `for` alone |
| `body` | DubPay's payouts to a party that is an agreement, and its obligations part: cited, not written here | DubPay, `reports/dubpay/wave-4/D/party-agreement-payouts/party-agreement-payouts-draft-1.md`, and its next session (`reports/dubpay/wave-6/plan.md`, session C, held) |

## The order of signing

Act by act, as the walked vectors (W-01 to W-05) run it. `for` is on each act made for B, and on no other.

| # | Act | Signer | Fields that matter | `for` |
|---|---|---|---|---|
| 1 | B's Terms | `test-m1` | `parties`, `authors`, `condition`, `powers`; `previous` none | none |
| 2 | `test-m2`'s and `test-m3`'s assents to B | each member | `terms` B; `previous` none | none |
| 3 | V's Terms | `test-venue` | `parties` [W; B by its root], `completion`, `condition`, `body`; `previous` none | none |
| 4 | The engagement (E) | `test-manager` under B's power for the engagement kind, or each member (one signing) | `terms` B; `kind` the engagement kind; `relies_on` [V]; no `content`; `previous` the signer's previous act within B | **B** |
| 5 | B's assent to V | `test-manager` under B's power of sort `assent`, or each member (one signing) | `terms` V; `kind` `assent`; `relies_on` [E]; `previous` the signer's previous act within V (none) | **B** |
| 6 | V complete | none: the completion stand-in answers valid once 3 and 5 are held, 5 naming E | | |

At the end: the venue ends V alone, by Terms of its own whose `closing_pointer` names V (W-02, **valid**); V is **dissolved** once K1 shows nothing owed under it is not met (W-01, **not dissolved** while the fee is held; W-04, **dissolved** once released); then the members can dissolve B (W-03, **not valid** before; W-05, **valid** after). No act is ever made `for` a member: "`for` names an agreement, never a person" (5.6.1(b)); a manager who signs, signs with the manager's own key, for B.

## What each side reads before signing

**The venue, before act 3** (the header's lines by id, draft 2 at `54e5566a`):
- B's **A1** (the members), **A3** (`conditions exist under` `ending-not-while-engaged`), **D1**/**D3** for that cMIP (`in condition`, `Agreements K4`), **D5** (its parameters, "as the cMIP's own specification gives" them; until Development's form, `no translation given`), and **D1** for each entry of `powers` (`in powers, entry 1, sort` …): who may sign for the band.
- That the band's condition holds the band open while V is not dissolved: no line says so; it is in the condition's text (NE-3), which the venue's client checks the band names.
- Before relying on the band's signature (act 5): the engagement E itself, fetched at B's keepers (**A7** of B's Terms), its **C3** (the engagement kind), **C5** (`relied on` V), **A2** (B).
- **What the header lacks**: a line on V or B saying which engagements B holds; D5's translation; and A2 still names `under`, which no act may now carry (`engagement-draft-1.md`, H1).

**The band, before acts 4 and 5:**
- V's **A1** (W a signer; B, `agreement` and its root), **A3** (`conditions exist under` `ending-k-of-n-named`), **D5** (`named` [0], `k` 1: the venue alone), **D1** for `completion` and for `body`.
- That 5.5.3 keeps V open while the band is owed: the verifier's answer, which a client MAY show beside A3 "in those words" (dissolved or not dissolved, "an open obligation is not met"), never a line.
- **What the header lacks**: D5's translation (that the venue alone can end V); and that V's dissolution waits on K1's met or not met, which shows only beside D1 of the body's socket, as the verifier's answer.

## The four points of DubPay's text

From `party-agreement-payouts-draft-1.md`, §5, each answered with the rule that answers it.

| Point (DubPay's) | The answer | Rule |
|---|---|---|
| **1. B signed.** | The band signs V by its own signature: act 5, `for` B, under B's power of sort `assent`, or by every member. It counts in B's name and the members' names, never in the manager's own. It records the engagement first (act 4), and V is complete only with both (the completion stand-in). | 5.1.2; 5.6.1(b); 5.6.3; EG-1, EG-2; `stand-ins/completion-with-engagement.md` |
| **2. A payment due under B** (V here). | An obligation under V, as V's body reads it (DubPay's payouts, cited). While it is not met, V is not dissolved, whatever V's condition answers. | 5.5.3 ("If open obligations are not met, the agreement cannot be dissolved"); K1 |
| **3. The band dissolves while a party to V.** | It cannot while its engagement under V is open: B's condition answers **not valid**, "an engagement is open", until V is dissolved (W-03). So B can still sign a release, or anything V needs of it, while V lives. Where the band recorded no engagement, it is held by nothing here (below). | NE-3 (on `stand-ins/dissolved-answer.md`); 5.1.2 ("not dissolved") |
| **4. The venue unable to end V by default.** | V names its own condition, the venue alone (KN-29): the venue can end V without the band (W-02). The band is protected by 5.5.3, not by a signature: V is not dissolved while a sum owed to the band is not met (W-01). | `ending-k-of-n-named`, KN-R7; 5.5.2(e) replaced (5.5.2: "The parties' own ending condition … replaces this default"); 5.5.3 |

## DubPay's five questions

From `party-agreement-payouts-draft-1.md`, §11, each answered as DubLaw's `seams.md` section C answers it (`c02ab78`), corrected where NE-3 changes it.

1. **A condition a venue can accept.** DubLaw has written one, for the band's own Terms: `ending-not-while-engaged`, which answers **not valid** while an engagement the band recorded is open. *Corrected*: section C cited K4's "may ask, from the acts held, whether another agreement's ending condition is met"; NE-3 needs more, whether that agreement is **dissolved** (5.5.3), since the venue alone can meet V's condition while it still owes the band. So NE-3 is built on a stand-in (`stand-ins/dissolved-answer.md`), and the question goes to the MOR lead (the report's question 1). Its limit, stated: a band that records no engagement is not held by it; the venue's client checks the record before the venue signs, and the completion stand-in makes it a condition of the deal.
2. **The order of the deal's ending and its releases.** Not by K4: by 5.5.3. A sum held is an open obligation under the deal; while the body's K1 part answers **not met**, the deal is **not dissolved**, whatever its ending condition answers. A release made before the dissolution stands counts; PA-R10 then never bites on a sum still held. *Unchanged*; and now the band too is not dissolved while the deal is not (NE-3), so the band can still sign that release.
3. **"Not shown" from a K4.** Yes, DubLaw's reading too: not dissolved, **as shown** (5.5.2(e); 5.5.3, "Answers of absence"). *Unchanged.*
4. **The band's signature.** Yes: one signing of a party agreement is 5.1.2's, every signer, the same act, for a release kind as for any other; or one act under a power the band's Terms give for that kind. *Corrected for P18*: the act carries `for`, the band's root, alone; no `under` (draft 26, §1); and the power's holder need be no party (scenario 8.42).
5. **KN-29 as the venue's foresight.** Yes, as "we offer": the deal names `ending-k-of-n-named` with the venue alone. The band is protected by 5.5.3, not by a signature: the venue cannot dissolve the deal while the fee is held and not released. *Unchanged*; NE-3 adds the band's side: the band cannot dissolve while the deal is not dissolved.

## What it does not give

- **A band that records no engagement is held by nothing.** NE-3 reads only engagements held; "no open engagement is held" is an answer of absence, **as shown** (5.5.3). The completion stand-in is what makes the record a condition of the deal: without it, V completes on the venue's act alone (5.4.1) and the band may never record one.
- **The band waits on the venue.** V ends only by the venue's act; until V is dissolved, the band cannot be. A band that wants a way out not in the venue's hands needs a deal that also ends otherwise (a clock, say): not offered here (`ending-not-while-engaged-draft-1.md`, F1).
- **NE-3 rests on a stand-in** until K4 may ask whether another agreement is dissolved. If the answer is no, the band's protection is lost wherever the venue can meet the deal's condition alone.
- **Money is not here.** Who is paid for a band, the hold and its release are DubPay's (cited); this page writes no payout and no obligation part.
- **No grant.** No one acts in a member's name; a manager acts for the band (his words, "Agreed. Grants can be built with safer mechanics elsewhere").
