# stand-in: other sockets' and layers' answers as inputs, for draft 2, waits for their cMIPs and the MICS

> **Not to be used bare.** Nobody, allegedly: "This version of agreements is not to be used bare. Big warning needs to be placed on it." And: "If agreements it’s always a cMIP"
>
> **A stand-in, not a rule.** Kept apart in its own file so it can be swapped when what it waits for lands; never folded into `party-agreement-payouts-draft-2.md`, which cites it. DubPay's session W6-C, 2 December 2026: a proposal, DubPay's. CC BY 4.0. Built on Agreements draft 26 (bbcdb0a0) and Money draft 15, third pass (31cdcbf0), drafts, not a frozen core. Replaces draft 1's `stand-ins/verifier-inputs.md` for draft 2.

**The rule it waits for.** Draft 26 §3.1, **Task**: "These grammar rules take a task's output and use it where they need it; they never compute it themselves"; §6, K1's "Accepts", which lists K5's answers and none of the others below (part 13, F9); the cMIPs that fill K2, K3, K4, K5, K7, K9; Money's rail Modules (rule 9); the MICS's rules on how a reader answers. TRACED.

**What this cMIP is given, and never computes** (each a field of a case's `given`; nothing absent is a yes):

| Given | Whose answer | Absent means |
|---|---|---|
| `complete[Terms id]` | K2 (DubLaw's `completion-with-engagement.md`, cited), or 5.4.1 | valid |
| `condition[Terms id]` | K4's answer on V (DubLaw's `ending-k-of-n-named`): read by no rule here, carried so a reader sees that the condition alone dissolves nothing (5.5.3) | not given |
| `dissolved[root]` | the verifier's 5.5.3 answer: dissolved, not dissolved, not shown, unchecked; for B, `stand-ins/dissolved-answer-for-k1.md` | not dissolved, **as shown** |
| `after_dissolution[act id]`, `before_dissolution[act id]`, `order_not_shown[act id]` | the verifier's: roots whose dissolution the act is shown after, or before (5.6.4, 5.13.3), or against which no order is shown | where the root is dissolved and nothing is given: **not shown** (5.6.4) |
| `k3[act id]` | K3, under the power of the agreement the act is made for: valid, not valid (`stand-ins/power-for-money-acts-draft-2.md`; DubLaw's `who-may-sign.md`) | **unchecked**, never a yes |
| `k3_held` | the K3 cMIPs the verifier holds | the cMIP lacking: unchecked |
| `kinds_held` | the K7 kinds' cMIPs held (the performed kind; `release_kind`) | lacking: unchecked |
| `at_where[act id]` | 5.8.2, 5.8.3 (K9), for an act made for an agreement whose Terms name keepers: valid, not valid, unchecked | where no keeper is named: counts wherever held (5.8.2); else unchecked |
| `rail[receipt id]` | the rail Module's answer (Money rule 9): `{ answer: valid, invalid, pending, unknown; moved }` | **unchecked**, never a default |
| `forked_tips` | 5.7.2, 5.12.3 | none |
| `rests_on_set_aside` | 5.12.6 | none |
| `fillings` | K5: an unknown party's filling of V answered valid, with its signer | none |
| `cmip_held` | whether the verifier holds this cMIP | held |

**No defaults, but two of absence**: `complete` absent reads valid (every case but PA-08 and PA-11 is complete, and the completion is K2's), and `dissolved` absent reads not dissolved as shown (5.5.3's answer of absence). Both are the grammar's own defaults, not this cMIP's.

**To swap**: when those cMIPs exist, the verifier computes each row under them; the vectors keep the same answers or change where those cMIPs answer otherwise.
