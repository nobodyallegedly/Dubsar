# 1. What others built, and what MOR can take

*DubLaw, 28 December 2026. Author: Nobody, allegedly. CC BY 4.0. His line: "A whole lot of work has been done on other protocols and I don’t want to reinvent the wheel." This file is the wheel, surveyed on 28 December: what each system records (its data), how it turns the data into a number (its score), who computes and who chooses, what it taught, and what MOR can take. Sources at the end; a claim with no source is DubLaw's reading, marked INFERRED.*

## 0. Two families, and three more shapes

Every system below belongs to one of two families, or borrows from both.

- **Transaction-bound reputation.** A rating is allowed only where a deal happened, and the score is an aggregate of ratings: eBay and Taobao, OpenBazaar, and the newest, ERC-8004's reputation registry. Its strength is that a rating names a deal; its weaknesses, found again and again, are retaliation, silence, and cheap names.
- **Graph trust (web of trust).** Trust is an edge from one party to another, and a score is computed over the graph: PGP's web of trust, Advogato, EigenTrust and PageRank, Nostr's web of trust with GrapeRank, OpenRank on Farcaster and Lens. Its strength is that it is personal and needs no deal; its weakness is sybils and the seeds it starts from.

Three more shapes matter for MOR: **labels** (the AT Protocol's labelers: third-party assertions a client chooses to read), **attestations** (the Ethereum Attestation Service: schema'd, signed claims, with everything else built above), and **trust as money at risk** (Trust is Risk, trustlines: trust expressed as what you would lose).

## 1. One by one

### 1.1 Online marketplaces (the evidence, from MOR's own research)

MOR's prior art on the unproven liar (pull request 204) already read the marketplace evidence; it is summarised here because every later system reacts to it.

- *Data:* rater, rated, a mark (plus, zero, minus), a line of text, a date; from 2000, eBay allowed feedback only where the two had a recorded sale.
- *What it measured:* buyers left feedback on about half of sales, 99 in 100 of it positive; it did predict, a newcomer having about ten times the problem rate of a seller with 100 clean positives.
- *Where it failed:* retaliation (sellers answered a buyer's negative with a negative far more often than otherwise); **the truth was in the silence** (positives divided by all sales averaged 64 in 100, against 99 divided by ratings left, and only the platform could see the denominator; ranking by it brought buyers back); the last deal (sellers who left had nearly three times the negatives in their last 25 comments); a cheap new name undid reputation; for claims nobody could check, reputation raised trade and did not reduce cheating, while liability did.
- *Takes for MOR:* bind every rating to a deal both signed; publish the denominator or say it is unknown; treat open obligations and recency as signal; make a name cost something, or score its age; where a claim cannot be checked, pair the score with a stake or a liability rule, since the score alone will not stop the lie.

### 1.2 OpenBazaar (2015 to 2020)

- *Data:* pseudonymous identities (a key, a GUID made with about thirty seconds of proof of work "to deter sock puppets"); a trade flow in which the vendor signs the order before anything else, so a vendor cannot later disown a negative rating; a rating only with evidence of a transaction; vendors rated on five criteria (feedback, quality, listing accuracy, delivery time, customer service), moderators on four, each one to five stars with defined meanings, plus 80 characters of text.
- *Score:* the average of transaction ratings, per criterion viewable; moderators' averages kept apart by the winning and the losing side of disputes; a buyer who lost a dispute may have their rating excluded. The authors said third parties could compute other measures, a Bayesian average among them, from the published data.
- *Who computes, who chooses:* anyone, from summaries the vendor serves (vendor signature, transaction id, receipt hash, rating, buyer signature); moderators could keep summaries too, as a check on vendors who omit negatives.
- *It taught:* "context is king, aggregation is the enemy": per-transaction, per-criterion, no goodwill points; explicitly not a web of trust and not a global reputation; buyer ratings left undecided for fear of a "negative rating Mexican standoff"; long-term storage and vendors omitting negatives unresolved.
- *Takes for MOR:* the vendor's prior signature is already in MOR's bytes (an invoice is signed by its payee and serves the buyer's assent), so a seller cannot disown a sale without disowning its own acts, which the core answers **disputed** where the buyer relied on them; the omitted-negatives problem is what a keeper, the stated where, answers; keep judges' ratings split by side.

### 1.3 ERC-8004, "Trustless Agents", and what happened to it (2025 to 2026)

- *Data:* an identity registry (agents as transferable tokens), a reputation registry ("a standard interface for posting and fetching feedback signals") and a validation registry. Each feedback item is a signed integer with decimals, two free-form tags and a URI to an off-chain file; the file may carry a payment proof or a task link, but nothing requires or checks them; the contract computes no score, and the reference aggregation is a plain mean over chosen clients and tags.
- *What happened* (an empirical study of the deployed registries): on Base, 122,798 feedback records from 3,073 reviewers; reviewers flagged as sybils by shared funding made up 90.6 in 100 on Base, 73.5 on Ethereum; flagged feedback was 92.6 in 100 of scored feedback on Base; 99 in 100 of feedback carried neither a payment proof nor a task link; the arithmetic mean has a breakdown point of zero, and the median cost of moving an agent across the 90 threshold was one feedback, about a quarter of a cent on Base, about 259 times cheaper than the median value at risk.
- *Its recommendations:* a liveness test for identities; a tag registry fixing units and ranges; robust aggregation (median or trimmed mean, caps per reviewer, weight by distinct evidence-backed reviewers); require feedback to reference a verifiable interaction, or at least report backed and unbacked counts; make the cost of influence scale with stakes; cluster reviewers by funding provenance and cap each cluster.
- *Takes for MOR:* the clearest lesson of the year: a registry that records opinions without binding them to a settled payment is flooded within months. MOR's data cMIP is bound to receipts by construction; its records report backed and unbacked counts; its scores use robust aggregates and caps; and MOR's bytes give better provenance than a first funder: the home, the keeper, the payee pointer's rail, the anchoring, and who dealt only with whom.

### 1.4 The Ethereum Attestation Service, and scores above it

- *Data:* "attestations", signed structured claims under a registered schema, on-chain or off-chain, by an attester about a recipient, able to reference another attestation and to be revoked; about nine million of them by 2026. The service computes nothing; reputation systems, Coinbase's verifications and Gitcoin Passport's sybil scores are built above it.
- *Takes for MOR:* a schema is what a cMIP's declared act type is (Development, rule 18); a reference is a knot; a revocation is a later act that names the first, since nothing on MOR is updated. The division of labour is MOR's own: the record below, every score above.

### 1.5 Nostr: NIP-85 "Trusted Assertions", and the web of trust behind it

- *Data:* a follow graph, mutes, reports and zaps, read by services (Vertex, Brainstorm, relatr, npub.world) that compute trust because "virtually impossible to perform them directly on clients". NIP-85 is the publishing format: a provider publishes, per subject, an addressable event (kind 30382 for a user, 30383 for an event, 30384 for an addressable event, 30385 for an outside identifier), carrying a `rank` normalised to 0 to 100 and raw counts beside it (`followers`, `first_created_at`, posts, replies, reactions, zaps sent and received, reports sent and received, active hours). A user publishes a kind 10040 event naming which provider and relay to use for each result type, openly or encrypted; providers use a separate key per algorithm and, where results are personalised, per user. The spec defines no meaning for `rank`: "each provider sets its own algorithm".
- *Score:* GrapeRank, the Grapevine's algorithm: influence is "the product of two numbers", an average of the ratings by trusted users and a certainty between 0 and 1 that grows with the number of trusted ratings by an exponential decay, never recapitulating raw follower counts; an attenuation factor multiplies the weight of each hop from the reader; a default score and a confidence in the default decide how strangers are treated; scores are contextual and inherit down a context tree. PageRank is the older alternative, linear and exact.
- *It taught:* separate the computation from the client ("Separation of Trust and Client"); make the result portable by publishing it as a signed, addressable assertion; let the user choose providers per result type; publish the counts beside the rank; answer the "social credit score" fear by the choice being the user's; personalised beats global.
- *Takes for MOR:* the publishing shape, with one correction MOR's grammar forces: a score act is never replaced, it is published again and names the one before, "latest" being as shown; two numbers, a score and a certainty; the user's own choice of providers; the counts beside the rank. GrapeRank's certainty is the right shape for "scores begin in a neutral position".

### 1.6 The AT Protocol's labelers

- *Data:* "labels are assertions made about content or accounts. They don't enforce anything on their own; clients decide how to interpret them"; a label names its target, a value, a creator and a time, and may be negated later; a labeler is a service a user subscribes to, up to ten at once, the application's own among them; self-labels exist; moderation is "multiple, stackable systems". Two months after launch, operators other than the platform were issuing a majority of labels.
- *Takes for MOR:* a label is the exact shape of a trust statement by a third party: signed, about a subject, interpreted by the reader's client, never by the protocol. MOR's verifier answers in its closed list of words; everything a labeler says is shown beside, marked as that labeler's. A client that lets the user stack several scorers is the labelers' model.

### 1.7 EigenTrust, PageRank, Advogato, and their critics

- *EigenTrust* (2003): each peer's local trust from its own satisfactory and unsatisfactory transactions, normalised so a malicious peer cannot assign arbitrary values, then aggregated transitively into one global value per peer, seeded by a static set of pre-trusted peers; in simulation it cut bad downloads even with up to 70 in 100 malicious peers. Its critics: the static seeds marginalise honest newcomers (HonestPeer picks seeds dynamically); its sybil and collusion resistance claims "are false" under relative-rank attacks, so the damage must be bounded per edge.
- *Advogato* (1999): an attack-resistant trust metric as a maximum flow from a seed, so the damage an attacker can do is bounded by how many trusted nodes certified the attacker's nodes, not by how many nodes the attacker makes; "fundamentally very similar" to PageRank; it worked, "but for good results it is important to match the assumptions of the abstract trust metric computation to the real-world implementation".
- *Takes for MOR:* global scores are attackable; personalised scores from the reader's own seeds are the safe default; a score should bound what one edge, or one counterparty, can move; a bot ring that only deals with itself must stay at the default.

### 1.8 Trust as money at risk

- *Trust is Risk* (2017): "the trust each user gives to the other users is quantifiable and expressed in monetary terms": a shared one-of-two account where the trusted party can take the money; indirect trust is transitive, computed as a flow; risk stays invariant under a redistribution followed by a purchase. Trustlines and Ripple's lines of credit are the older cousins.
- *Takes for MOR:* a vouch with something at stake is an agreement two people sign, built by a cMIP; it makes one kind of trust a number nobody can fake, the money the voucher would lose. It is the stake the marketplace evidence asked for where claims cannot be checked.

## 2. The lessons, in one list

1. **Bind a rating to a deal both sides signed**, or it is noise within months (eBay 2000; OpenBazaar; ERC-8004's flood).
2. **Publish the denominator**: ratings over all deals, or say the denominator is unknown and from where it was counted (the silence; ERC-8004's "backed and unbacked counts").
3. **Expect retaliation** where both sides rate in the open; sealing until both have rated cut it, and dropping sellers' negatives changed conduct (eBay 2008; Airbnb).
4. **A cheap new name undoes reputation**: either a name costs something (proof of work, a fee, a credential, a stake), or newcomers are treated as newcomers; cluster names by provenance and cap each cluster (ERC-8004's R6).
5. **Aggregate robustly**: medians or trimmed means, caps per rater and per cluster, weights by distinct evidence-backed raters; a plain mean has a breakdown point of zero.
6. **Compute outside the client, publish the result as a signed assertion the user chose to read**, with the raw counts beside the rank, one key per algorithm, and no meaning for the number fixed by the protocol (NIP-85; labelers).
7. **Two numbers, not one**: an average and a certainty that grows with the evidence; strangers get the default (GrapeRank).
8. **Context, not one number**: per criterion (OpenBazaar), per matter (the academic study's "by matter"), per trade; scores inherit down a context tree.
9. **Personalise from the reader's own seeds** and attenuate by hop; bound what one edge can move (Advogato; EigenTrust's critics).
10. **Recency and the last deal**: an exit scam shows in the last deals and in open obligations; weight recent evidence and unmet obligations.
11. **For claims nobody can check, reputation did not reduce cheating; liability and stakes did**: pair the score with something at risk, or with a rule fixed in advance for the case nothing can prove.
12. **Who chose and paid the witness** predicted its lie; a judge's record is read by side, and by who named it.
13. **Revocation is a new act**, and a correction is not a contradiction (EAS; the learning case study's "changing one's mind is not a contradiction").

## 3. What MOR already gives of these, and what stays Dubsar's

| Lesson | MOR's piece (the MIR as it stands) | Dubsar's part |
|---|---|---|
| 1 bound to a deal | an invoice is signed by its payee and `serves` the buyer's assent; a receipt `answers` the invoice; a contest counts only with standing (5.14.1); a rating made within the agreement names the Terms | the rating kind, and the data cMIP that reads only sales with a receipt |
| 2 the denominator | the keeper, the stated where (5.8.2); a receipt brought in by the payer counts as much as the payee's (Money, rule 11); answers of absence name the keepers (5.5.3) | the data cMIP states its denominator and source on every record |
| 3 retaliation | private acts count only once opened; anchoring proves an act existed by a point | a rating kind sealed until both are anchored |
| 4 cheap names | an identity's genesis, its home receipts and log positions, rotations, the escape, credentials (task 1), outside links (task 3); payment rails that cost | the data cMIP clusters by provenance; the score caps a cluster; a stake cMIP |
| 5 robust aggregation | nothing: the core computes no score | the score cMIPs |
| 6 compute outside, publish signed | a Module signs nothing, a party does (Development, rule 15); an act type a cMIP defines (rule 18); no core registry (rule 17) | the score act's form; the client's list of chosen scorers |
| 7 two numbers | nothing | the score cMIPs |
| 8 context | the Terms' words and the kind's parameters say what was sold and judged | records by kind of vow; scores by context |
| 9 personalise, bound | `for`, the parties, who paid whom: the graph is in the acts | the score cMIP's seeds and caps |
| 10 recency, the last deal | anchoring (task 11); met or not met (5.5.3); dissolved or not | the data record carries anchoring points and open obligations |
| 11 stakes and liability | an agreement; a receipt; a judge's power; "disputed" | a stake cMIP; a liability rule in the Terms' words |
| 12 who chose the witness | the power that names the judge is in the Terms; the receipt that paid the judge names the invoice | the judge's record kept by side and by who named it |
| 13 revocation is a new act | nothing in MOR is updated; `disputed` where a disowned act was relied on (5.12.10) | the "keep" act the ratee signs; the correction kind |

What stays Dubsar's is everything above the record: the kinds, the data cMIP, the score cMIPs, the client's choices. Nothing in the list asks the core for a line: his "I don't see anything the core can do" holds against the survey.

## Sources

- MOR, `docs/research/the-unproven-liar-prior-art.md` (pull request 204), sections 2.5 and "The smallest set of things these arrangements needed from a record".
- OpenBazaar, "Decentralized Reputation in OpenBazaar" (OB1, October 2015): https://medium.com/openbazaarproject/decentralized-reputation-in-openbazaar-1a577fac5175; the slides "OpenBazaar: ratings, reviews and reputation".
- ERC-8004, "Trustless Agents": https://eips.ethereum.org/EIPS/eip-8004; the contracts: https://github.com/erc-8004/erc-8004-contracts; the empirical study, "Can Trustless Agents Be Trusted? An Empirical Study of the ERC-8004 Decentralized AI Agent Ecosystem": https://arxiv.org/pdf/2606.26028 (its sections 3, 7 and 8).
- Ethereum Attestation Service: https://ethereum.org/developers/tools/ethereum-attestation-service-eas/; its use by Gitcoin Passport and Coinbase: https://checker.gitcoin.co/public/project/show/ethereum-attestation-service-eas-1.
- NIP-85, Trusted Assertions: https://nips.4rs.nl/nips/85; OpenSats on the web of trust: https://opensats.org/topics/web-of-trust; "Separation of Trust and Client" and "Trust Without Ceremonies" (Damus articles, linked from the search); GrapeRank: https://nostr.at/nevent1qqsglj0jd6dqgxeazjkkulurkr60euzu8dlham63vssm8yr6np4zzegpzpmhxue69uhkztnwdaejumr0dshs6mvckm and https://prettygoodproject.substack.com/p/context; the ORLY web-of-trust data model: https://git.imwald.eu/silberengel/next.orly.dev/raw/branch/main/pkg/neo4j/WOT_SPEC.md.
- The AT Protocol: "Bluesky's Moderation Architecture": https://docs.bsky.app/blog/blueskys-moderation-architecture; labels: https://atproto.com/specs/label and https://www.docs.bsky.app/docs/advanced-guides/moderation; the measurement paper: https://arxiv.org/html/2408.12449v2.
- EigenTrust (Kamvar, Schlosser, Garcia-Molina, 2003): https://www.csd.uwo.ca/~hlutfiyy/610/papers/eigentrust.pdf; its critics: "Relative Rank" and RAW (Springer, 2007): https://rd.springer.com/content/pdf/10.1007/978-0-387-73655-6_18.pdf; HonestPeer, in "The Universal Trust Machine" survey: https://arxiv.org/pdf/2301.06938.
- Advogato and attack-resistant trust metrics (Levien): https://en.wikipedia.org/wiki/Advogato; https://rd.springer.com/chapter/10.1007/978-1-84800-356-9_5.
- Trust Is Risk (Thyfronitis Litos, Zindros, 2017): https://eprint.iacr.org/2017/156; the Trustlines whitepaper: https://trustlines-protocol.github.io/tl-docs/assets/pdf/Trustlines_Network_Whitepaper_2021.pdf.
