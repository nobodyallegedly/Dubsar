# 3. Scores derived from the data

*DubLaw, 28 December 2026. Author: Nobody, allegedly. CC BY 4.0. This file is about scores and nothing else: what a score is on MOR, the rules a good one follows, two rival score cMIPs for the narrowest need, and how a score comes back into MOR as an input. It adds no fact to `2-trust-data.md`; every input it names is a row of that file's catalogue or a field of its record. Formulas are given in plain words first, then precisely. Marks: TRACED, INFERRED, and his words where quoted.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.)

## 0. In plain words

A score is a reading of data by a rule. It is an opinion with a method: the method is public, the data is public, and whoever runs the method signs the result. MOR itself computes no score and names no scorer; its verifier answers only its closed list of words. Anyone may run another rule on the same data, and a client may show several scores side by side, each marked with who computed it and from what. That is what "reputation computed by anyone, owned by no one" means in bytes.

His three lines fix the shape: "Scores begin in a neutral position. Good activity makes it climb, bad activity makes it drop." Two cMIPs "compete on how to compute teh score" over one dataset. And only what someone committed to counts.

## 1. What a score act is

A score published on MOR is an act of a type the score cMIP defines (Development, rule 18), signed by the party that ran the rule (rule 15: a Module signs nothing). INFERRED, its fields, each a fingerprint or a number:

| Field | Holds |
|---|---|
| `subject` | the identity scored (or an agreement's root, for a collective or a platform) |
| `dataset` | the data cMIP, and the set of records read, by fingerprint (the records' act ids, or the acts they were built from) |
| `rule` | the score cMIP's rule, published as a program naming its machine (Development, rule 22), by fingerprint; its parameters |
| `as_of` | the dataset's `as_of`: the latest anchoring point among the acts read, and the keepers asked |
| `score` | the number, on the scale the rule fixes |
| `certainty` | how much evidence stands behind it, on the rule's scale |
| `counts` | the records read: backed and unbacked, and per kind of event |
| `prev` | the frame's: the scorer's previous act; a score is never replaced, it is published again, and "latest" is as shown |

Three consequences. A score with a published rule and named inputs is **recomputable**: a client that holds the records runs the rule and compares; a score whose rule is a service's secret is that service's **word**, shown as such. A score is never a header line: the header translates an act's own bytes, and a score is a reading of other acts; a client shows it beside, marked as the scorer's, as it shows a verifier's answer. And a user's choice of scorers is the user's: by default a list in the client; where a user wants every client of theirs to agree, a small act of their own naming the scorers they read, per result type (the shape NIP-85's kind 10040 gives it). Which of the two the suite starts with is a question for the lead (§7).

## 2. The design rules

From the survey's lessons and his lines; each is a rule both rival cMIPs follow, so they compete on the formula and not on the floor.

1. **Neutral start, and two numbers.** A subject with no record scores neutral with zero certainty. Certainty grows with evidence and never exceeds one; a client shows both, or shows the score dimmed by its certainty, never the score alone. (His line; GrapeRank's influence = average × certainty.)
2. **Climbs on good, drops on bad.** Every event is signed good, bad or neutral by the rule's table, and the table is in the specification's words, with the record field each event reads.
3. **Only what counts, counts.** A record enters only through acts that count under the data file's §1: no tips, no acts off the stated where, no unopened private acts, no acts under provisional Terms; explorations never enter.
4. **Backed before said.** An input the subject could have produced alone (its own delivery statement, its own rating of itself through a second identity) never moves the score by itself; a stated input moves it only beside a computed one (a confirmation beside a settled receipt; a rating bound to a receipt). The frame's guard, applied.
5. **Cap what one counterparty can move**, and what one provenance cluster can move (the data file's rows 29 and 30): a ring that deals only with itself stays at neutral.
6. **Aggregate robustly.** Binary events are summed under caps; valued ratings are trimmed or taken by median-of-means once there are enough; no plain mean anywhere (its breakdown point is zero).
7. **Recency, where anchored.** Weight by distance from `as_of` on the Terms' anchoring, with a half-life the rule names in the anchoring Module's units; where acts carry no points, no decay, and the score says so.
8. **Context.** A score is per subject and per kind of thing sold or done, where the records say which; a rule may inherit a general score to a context with lower certainty, never the reverse.
9. **Personal where it matters.** A rule may take the reader's own seeds (whom the reader dealt with, whom the reader trusts) and attenuate by hop; a global score is a personal score from no seed, and says so.
10. **A correction is not a contradiction.** A later act that names and revises an earlier one is read forward; two opposite claims with no order between them count against the claimant's coherence (the learning study's rule, in knots).
11. **Disputed stays disputed.** A record whose obligations are disputed moves no score until settled; it is counted apart and shown.
12. **Show why.** The rule's output names the three records that moved the score most, so a client can show them: a score that cannot be explained by its own inputs is a label, not a score.

## 3. The two rival score cMIPs for the narrowest need

Sketches, INFERRED, to be written as texts once the offer cMIP (item 7) fixes the sale's acts; both read the sale record of `2-trust-data.md` §4 and nothing else, so they compete on the same dataset.

### S1: "Settled" (facts only; no opinion enters)

**In plain words.** Count the sales that ended well and the ones that ended badly, each at most once, each buyer at most a few times; start at zero; climb with the good ones and drop with the bad ones; and the fewer the sales, the closer the score stays to zero, because a score built on three sales is an anecdote.

**The events** (seller's side), from the record's fields:

| Event | Sign | From |
|---|---|---|
| settled, and confirmed by the buyer, or no contest within the kind's window (as shown) | good | `settled`, `buyer_word`, `points`, `where` |
| contest filed and dismissed by the judge | neutral | `buyer_word`, `decision` |
| contest upheld; or a refund made | bad | `decision`, `refund` |
| an obligation not met past its term (as shown, anchored) | bad, until met | `obligations`, `points` |
| an act of the seller disowned that a buyer relied on (`disputed`) | bad | `obligations`, 5.12.10 |
| a fork in the seller's own line within a sale | bad, until resolved | the record's `source` |
| a sale with no receipt, or an unopened one | nothing: not a sale | `receipts[]` |

**Precisely.** Let each sale give a weight `w` of at most 1, multiplied by the decay `d = 2^(−age / half_life)` where `age` is the distance from `as_of` to the sale's last point on the Terms' anchoring (`d = 1` with no points). Let `G` be the sum of good weights and `B` the sum of bad weights, each counted after two caps: at most `c` sales per distinct buyer, and at most `k` per provenance cluster, within one half-life. With a prior weight `m` (the number of sales it takes before the score means much):

- score `s = (G − B) / (G + B + m)`, in `[−1, +1]`, `0` neutral;
- certainty `c = (G + B) / (G + B + m)`, in `[0, 1)`;
- counts: sales read, backed (with a receipt whose rail word is valid), unbacked (pending or unknown), per event.

The customer's side is the same shape with its own table: paid on time (good), confirmation given within the window (good, small), contest upheld (neutral: a careful buyer), contest dismissed (bad), an assent disowned that the seller relied on (bad), payment never made on an addressed invoice the buyer assented to (bad, as shown).

**What it costs to move.** One real settled sale per unit of `G`, at the rail's fee, from a distinct buyer with an age; the caps make a ring of fresh identities worth at most `k` units until their cluster shows. A bad event cannot be bought away: it decays only with time and is outweighed only by more good sales from others.

### S2: "Said, weighted by what settled" (opinions enter, weighed by facts)

**In plain words.** Read the ratings people gave after real sales, but trust each rater as much as the rater's own settled record deserves, cut the extremes, and pull the average toward neutral when there are few ratings. A rater who praised a sale and then had a contest upheld on it is believed less next time.

**Precisely.** For a subject, take every rating `r_i` (on the kind's scale, normalised to `[−1, +1]`) made within a sale that has a receipt (unbacked ratings are counted but carry weight zero). Give each a weight `w_i = c_i × ρ_i × d_i × a_i`, where `c_i` is the rater's own S1 certainty (a rater with no settled record weighs nothing; a rater's own S1 is run by the same rule over the same dataset), `ρ_i` the reciprocity factor (1 where the rating was sealed until both were anchored or stands alone; `ρ < 1` where it followed the other side's rating in the open), `d_i` the decay as in S1, and `a_i` the rater's coherence (reduced by each past rating of theirs that the record later contradicted). Cap the total weight of one rater, and of one cluster. Then, with the prior weight `m` and neutral `0`:

- score `s = Σ w_i r_i / (Σ w_i + m)` after trimming the top and bottom tenth of weighted ratings once there are at least ten;
- certainty `c = Σ w_i / (Σ w_i + m)`;
- counts: ratings read, backed, unbacked, trimmed.

S2 may use S1's events too (a contest upheld is a rating of `−1` by the judge, weighted by the judge's record): whether it does is the first thing the two texts will differ on.

### How the two compete

The competition is a test plan, run on synthetic sales on regtest before any real one, with the same records for both. The measures, INFERRED:

1. **Cost to move**: the price, in rail fees and distinct identities with age, of moving a fresh seller from neutral to a given score, and of moving an established one down by a step.
2. **Breakdown point**: the share of adversarial records needed to flip a score's sign.
3. **Newcomer fairness**: sales needed to reach a given certainty; what an honest newcomer looks like beside a sybil ring of the same size.
4. **Recovery**: how long a good seller takes to recover from one upheld contest, and whether a bad one can recover by volume.
5. **Retaliation and collusion**: a ring rating itself; a buyer retaliating after a seller's rating.
6. **Explainability**: whether the three records the rule names explain the score to a stranger.
7. **Calibration over time**: whether a higher score in one period predicts fewer upheld contests in the next; the one measure that says which rule is right, and it takes real sales and time.
8. **Coverage**: how many sellers and customers get a score with certainty above a floor, at a given rate of willing participants.

His measure for the whole exercise stands over these: "It’s enough to show how trust can be split and how competing solutions can be built from the same dataset, I’m happy."

## 4. Beyond the narrowest need

The same two shapes, S1 over facts and S2 over statements weighed by facts, serve every other subject of the catalogue; one line each, so the family is visible:

- **A judge**: S1 over decisions given, declined, overturned at a later stage, time to decide; kept by side (the winning and the losing parties rate apart, OpenBazaar's lesson) and by who named the judge (the data file's row 17).
- **An assessor, a reviewer, an expert**: calibration by matter: predictions later borne out over predictions made, with the count shown beside, since "a score built on three predictions is an anecdote" (case study 21); a prediction that outcomes contradict costs more than one they confirm earns.
- **A rater**: coherence, as S2's `a_i`, published on its own, so that platforms can weigh raters without rerunning S2.
- **A home, a relay, a keeper**: log continuity and cosignatures (good), absence statements and unreachable fetches (bad); a service score that clients read before choosing a home.
- **A specification's creator**: adoption and time in use (good), successors that name faults (neutral: a fixed fault), acts invalid under the rule's own machine (bad).
- **A collective, a platform, a mandate**: the agreement's obligations met before dissolving; its fee share, visible; contests among the deals it matched.

Each is a later data record and a later pair of rules; none needs a new piece of the core.

## 5. How a score re-enters MOR

A score is an input like any other act, named by fingerprint, where a cMIP's rule asks for it:

- **A spot's cMIP** (task 22) may admit only identities whose score, by a scorer the Terms name, stands above a floor: an open offer that takes only buyers with a record, or a jury spot that takes only judges with one. The Terms then say whom they make you trust: that scorer.
- **A judge-selection or matching cMIP** may draw from a score; **a ranking Module** may order offers by it; **a pricing rule** may price a deposit by it.
- **A stake beside the score**, where a claim cannot be checked: a stake agreement (Trust is Risk's shape) whose receipts the data file's row 31 counts; the survey's lesson 11 says the score alone will not stop the lie there.

The frame's guard reaches into every such use: a score that decides someone's status or money counts only together with something the beneficiary could not have produced alone. S1 passes by construction (receipts, counterparties' acts); S2 passes only for receipt-bound ratings; a score built on open reports alone decides nothing, and a cMIP that lets it is breaking what no cMIP may break.

## 6. What the core needs

Nothing. The score act is Development's rule 18; the rule is rule 22; the signer is rule 15; the user's choice is the client's; the guard is the frame's. The one place a reader might expect the core is the header, and the header is the right place for it to say nothing: a score is never a line.

## 7. For the lead, and nothing for him

Questions, each passed through the gate of MOR's `docs/lead/principles.md` and answered by it or by his lines, so none reaches him:

1. Where the user's choice of scorers lives: client-local, or a small act of the user's own per result type. Lean: client-local first, the act later; the lead's to place on the plan.
2. Whether the data cMIP is one specification with several record forms, or one per subject. Lean: one record form per subject, one rule each, all under one text, since "the data we simply went for what the feature needed".
3. The scale: `[−1, +1]` with `0` neutral, or `0` to `100` with `50`. Lean: the first in the rule, the second on screens, since his "neutral position" is a midpoint either way.
4. The cost-to-move measure needs the rails' fees: DubPay's, when its pause lifts.
5. Whether S2 may read judges' decisions as ratings. Lean: let the two texts differ on it; it is the competition.

## 8. What can be written now, and what waits

Waits for the offer cMIP (item 7): the sale record's exact fields, the kinds (confirmation, rating, the window), and both texts. Can be written now, in a later wave if the lead says so: the record form of `2-trust-data.md` §4 as a specification sketch; S1 and S2 as texts with the thirteen parts of the cMIP form, each with a checker over synthetic records; the test plan of §3 as a harness on regtest. Nothing of this runs while Dubsar is paused.

## Sources

- `1-what-others-built.md` (the lessons, with their sources) and `2-trust-data.md` (the records and the catalogue).
- The MIR at MOR's main: the frame §5 to §7 (the answers, the sockets, the header); Development rules 15, 17, 18, 22; Agreements task 22, 5.12.10, 5.14.1.
- Dubsar, `docs/decisions.md`, 11 December 2026 (his lines on the trust score) and 28 December.
