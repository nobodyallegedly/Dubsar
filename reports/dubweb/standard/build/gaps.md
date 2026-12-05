# The build's gaps

*DubWeb's build session, 2 December 2026. Author: Nobody, allegedly. Where the spec (`reports/dubweb/standard/layers-and-items.md`, draft 4, read at commit `2c55288` on branch `claude/dubweb-standard-after-build`) does not say what to do, the build does not choose: it stops that part, and a test named for the gap fails (`test/gap-tests.json`). Built on drafts, not a frozen core. For DubWeb to answer; none is a question for Nobody, allegedly, until it has passed the MOR lead's gate.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

**Where it stands.** The build at `4408f30` listed 22 gaps and 14 readings. Draft 4's §8 answers all 22, confirms 11 readings and corrects 3 (4, 8, 13); the library now follows it, and each gap's failing test is replaced by one that passes on the answer (`test/answers.json`). Carrying §8 out found **9 places it still does not say** (23 to 31, below): **9 gaps remain**, each with a test that fails on purpose. One of them (29) stood in the code at `4408f30` without a line here.

**How the build stops.** The function throws `Gap`, naming the gap; no text is printed for that input. No slot of the spec is left unfilled in any output any more.

## Open: what §8 still does not say, 9

| # | Gap test | The spec's line | What is not said | What the build does |
|---|---|---|---|---|
| 23 | `gap-answer-is-the-word-with-more` | §8.2: "Where the answer is the word itself, it is not said twice: `unchecked: rail Module not held`" | Its one example has a reason alone. Where the answer is the word (`unchecked`) and carries what it rests on (`under <mspec>`, `by default`) or a qualifier, or no reason at all, what follows the word's colon is not given. | `listRows` throws `Gap` |
| 24 | `gap-several-labels-on-a-row` | §8.2's row: "[  <time>, per clock] … [  this reader's evidence, <source>: <what it says>]" | One place for an anchoring to the Terms' clock, one for this reader's evidence. Where two anchorings, or two pieces of evidence, name one act: not given. | `listRows` throws `Gap` |
| 25 | `gap-clock-order-beyond-two-attempts` | §8.2: "Two attempts to dissolve that the Terms' clock orders stand in that order where naming proves none between them" | Where the clock's order is given otherwise: on more or fewer than two acts, on two acts in different sections, on two acts naming proves an order between, or where the clock's order would put an act before one it names. | `itemOf` throws `Gap` |
| 26 | `gap-no-header-in-its-text` | §8.2's row: "[  text: none: no route \| no header in its text]" | No input of §8.1 says whether an act's text carries a header, and the library reads no text. `text: none: no route` is printed (the header's routes table, "none today"); `no header in its text` never is. | never printed; the test fails with no input to give |
| 27 | `gap-open-book-several-units` | §8.6: "for each unit, `received: <value> <unit's mact>, in <r> receipts, summed by <app> <version>`" | With two units or more, their order. (§8.4 orders K7 cMIPs by their fingerprints' bytes; it says it of those only.) | `openBook` throws `Gap` |
| 28 | `gap-root-not-held-acts-held` | §8.5: "The empty page (a root asked for, no act held)" | A root asked for, not held, while acts naming it are (an assent held, its Terms not): neither the empty page nor §3.3's summary, which both need what they say. | `itemOf` throws `Gap` |
| 29 | `gap-what-is-lacking` | §3.3: "[; of the not settled, <q> this app could not check: <what is lacking>]"; §8.4: "Several things lacking: each distinct reason once" | An answer `pending`, `unknown` or `unchecked` that comes with no reason: nothing to print as what is lacking. In the code at `4408f30`, untested and not listed. | `summaryText` throws `Gap` |
| 30 | `gap-kind-of-a-text-act` | §8.2: "For an act of Identity or Text, … the layer's name, `, `, and the type's name as its MIR names it (both from `layers.json`'s first table)" | The first table names the three declarations Money draft 15 puts in Identity's slot (stand-in 1), and no type of Text's or of Identity's own: no pinned draft gives one. A Text act held on a list (a Terms' body text, a unit) has no kind to show. | `listRows` throws `Gap` |
| 31 | `gap-open-book-of-an-empty-page` | §8.5 (the empty page's summary and list) and §8.6 (the open book, "whole") | An open book asked for where no act is held. | `openBook` throws `Gap` |

## Answered by §8: the build's 22 gaps

Each was a test failing on purpose at `4408f30`; each is now an answer test (`test/answers.json`) that passes where every text carrying the answer matches, in both dot forms. Those texts were written by hand from §8 before the code changed (commit `127efd4`).

| # | Gap at `4408f30` | §8's answer | The test that replaced it | Passes |
|---|---|---|---|---|
| 1 | `gap-app-and-version` | §8.1, `app` | `answer-01-app-and-version`: case 01's summary, case 19's open book (every summary carries `test-app 0.0.0`) | yes |
| 2 | `gap-root-row-tied-by` | §8.2, "`tied by` is left out on the root's row" | `answer-02-root-row-tied-by`: case 01's list | yes |
| 3 | `gap-gap-row-fingerprint-form` | §8.3, `mact` or `mspec` by the field's row in `layers.json` | `answer-03-gap-row-fingerprint-form`: cases 01 and 03's lists | yes |
| 4 | `gap-kind-of-an-identity-or-text-act` | §8.2, `<kind>` for Identity and Text | `answer-04-…`: case 11's list (`Identity, Vault`) | yes |
| 5 | `gap-kind-of-a-cmip-act-type` | §8.2, `<mspec>, type <n>`, a stand-in (`stand-ins.md`, 5) | `answer-05-…`: case 31's list | yes |
| 6 | `gap-short-form-after-reading` | §8.1 `reader`, §8.4 the short form's counts | `answer-06-…`: cases 32 (short form) and 33 (bare Terms: the full form stays) | yes |
| 7 | `gap-empty-page` | §8.5, whole | `answer-07-empty-page`: case 20's summary and list | yes |
| 8 | `gap-open-book` | §8.6, whole | `answer-08-open-book`: case 19's open book | yes |
| 9 | `gap-no-keeper-read` | §8.4, `0 keepers read`, no brackets | `answer-09-no-keeper-read`: case 34's summary and list | yes |
| 10 | `gap-held-here-only` | §8.1 keepers' act ids; §8.2 `held here only` | `answer-10-held-here-only`: cases 21 and 30's lists | yes |
| 11 | `gap-clock-on-a-row` | §8.2, `<time>, per clock`, `first, per clock`, the clock's order | `answer-11-clock-on-a-row`: case 29's list | yes |
| 12 | `gap-evidence-label` | §8.2, `this reader's evidence, <source>: <what it says>` | `answer-12-evidence-label`: case 35's list | yes |
| 13 | `gap-two-answers-on-a-row` | §8.2, `Money's: <answer>; Agreements': <answer>` | `answer-13-…`: case 22's list | yes |
| 14 | `gap-qualifier-on-a-row` | §8.2, `[, <qualifier>]` | `answer-14-qualifier-on-a-row`: case 36's list | yes |
| 15 | `gap-agreement-named-in-an-item` | §8.3, the agreement row | `answer-15-…`: case 37's summary and list | yes |
| 16 | `gap-two-k7-cmips` | §8.4, the fingerprints' bytes | `answer-16-two-k7-cmips`: case 38's summary | yes |
| 17 | `gap-several-things-lacking` | §8.4, each distinct reason once, list order, `; ` | `answer-17-…`: case 39's summary | yes |
| 18 | `gap-development-fields-2-and-7` | §8.7, nothing | `answer-18-…`: case 40's dots | yes |
| 19 | `gap-bake-field-9` | §8.7, nothing | `answer-19-bake-field-9`: case 40's dots | yes |
| 20 | `gap-powers-sort-a-word` | §8.7, nothing | `answer-20-…`: case 41's dots | yes |
| 21 | `gap-powers-sort-a-k7-fingerprint` | §8.7, Development | `answer-21-…`: case 41's dots | yes |
| 22 | the colour comparison, exit 1 | §8.8, agree within 0.01 | `answer-22-colour-comparison`: `src/colours.ts --compare`, exit 0 | yes: 98 of 120 the same, 22 differ by 0.01, 0 by more |

## The build's readings at `4408f30`

§8.9: confirmed as made, 1, 2, 3, 5, 6, 7, 9, 10, 11, 12, 14; corrected, 4 (the word is not said twice), 8 (a summary row is left out only where every count on it is 0), 13 (`1 keeper read`). The library follows the corrections; `results.md` lists the texts each touched.

## Readings of this pass, for DubWeb to confirm

Where §8's words were read one way and another reading is possible. Each is this build's reading, not the spec's; the tests encode it.

1. **Two answers on a row** (case 22): each is written whole, `Agreements': unchecked: no power …`. §8.2's "not said twice" is read as said of one answer following the word directly, as its example is.
2. **The clock's order** (case 29): the two attempts take, in clock order, the two places that act id order gave them; every other row keeps its place. Both keep `order not proven`: naming still proves none between them (§3.5: proof and the clock "never mixed").
3. **The short form's `<m>`** ("lines not matching"): counted from R's socket answers whose answer is "a header line not matching", since §8.4 takes the short form's counts from those answers. No test has one.
4. **Plurals kept as written** where §8 and the entry write them: `in 1 receipts` (§8.6), `1 sockets empty, by default` (the entry). §8.4's singular is said of keepers only.
5. **"Acts of Agreements and Money"** (§8.7) are read by `spec`, as the header reads which layer an act is of (from field 0). A vault declaration (`spec` `Identity`, a type Money defines) takes the rule for other layers.
6. **Agreement rows are rows of section 3** for `order not proven`, as gap rows are (reading 6, confirmed: "gap rows included"). Case 37 has no held row in section 3, so no test shows it.
7. **`held here only` with no keeper read** (case 34): every held row, since no keeper read holds any act.
8. **Each field's gap-row form** in `layers.json` follows what the field names: an act `mact`, a cMIP or Module `mspec`. A specification's predecessor (field 8) and a key delivery's field 0 are `mact`, as the header's C5 and V5 write them.
9. **The open book's rows** with every count 0 are left out, by §8.4's rule for the summary.
10. **The order of several things lacking** is the list's order of the receipts whose answers give them.
11. **`--ascii`** stays the last, optional argument of `summaryText`, `listRows` and `openBook`, as at `4408f30`. §8.1's signatures do not name it; §2.3 asks for both forms.
