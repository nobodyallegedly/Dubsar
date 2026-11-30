# DubPay W5-B2: the split cMIP, draft 2: report

*DubPay's session W5-B2, 30 November 2026. A record of work and a proposal, DubPay's; nothing here is decided. CC BY 4.0. The stint's wish (Nobody, allegedly, 26 November 2026): "We need to change the current wish to updating the core after the findings". His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it." Marks: TRACED, COUNTED, INFERRED. Used is not checked.*

## What changed from draft 1, and why

- **The task is K1** (the MOR lead, MOR PR 513: "the split cMIP plugs into K1, the words' task"). Part 3 quotes K1's row of draft 26 §6. The plan sits in K1's socket, the parameters of the cMIP in `body`. `split_socket` is gone; `stand-ins/task.md` is marked "answered: K1 (the MOR lead, 30 November)", nothing deleted.
- **What K1 changes** (§3.1): the plan is read from `body`'s socket, never from the words; by 5.10.7 a role line is filled only by a filling whose proof names the split's own Terms (S7, c85), and this cMIP, as K1, answers whether what a filling gave still applies (new S20: c82, c83, c84, c86); 5.9.2 gives the split its home and holds the price once. Draft 1's reading of Money's rule 6 is corrected: it concerns the payment cMIP only.
- **Part 8, DubLaw's addition:** §8.1, Money draft 15's guarantees beneath (rules 8, 15, 12 first); §8.2, draft 26's §6 guarantees, only where an act counts in an agreement.
- **The header** lists `body`'s socket, so the cMIP has a D group; the plan's numbers still have no line.
- **New stand-in:** `stand-ins/words.md`.

Draft 1's files are unchanged but for `task.md`'s mark.

## The checker, and the flip

```
node tools/dubpay/wave-5/split/check-draft-2.mjs
```

**86 cases, 86 match; 30 must fail; 20 of 20 rules and 10 of 10 answer words covered; 12 Terms acts, none carrying `split_socket`, each `body` naming a Text act held; no act naming `cmip-split-d1`.** Exit 0. COUNTED. Draft 1's 81 cases give the same answers under both checkers (COUNTED, by `diff` of the two outputs).

**Flips**, on scratch copies of the vectors (COUNTED): c82's answer set to `not valid`: `MISMATCH c82`, exit 1. c85's lines set to keep the referrer's 50: `MISMATCH c85`, exit 1. `split_socket` put back on `T-film`: 41 mismatches, exit 1. Unflipped: exit 0.

A match says the text and its vectors agree, not that the cMIP works.

## The friction (text, §13)

- **F1 and F2, answered:** K1; the plan in `body`'s socket.
- **F3 stands, a finding** (TRACED): Money's rule 4 sends a Money act made for an agreement to K3, but K3 accepts only "a Statement of that kind". K1 does not change it.
- **F4 to F12 carried;** F8 has the MOR lead's "a fork, shown"; F9 partly answered.
- **New from K1:** F13, one socket reads the whole words, this cMIP only the plan; F14, K1 accepts no other task's answer (TRACED); F15, K1's trust "none: format only" does not fit (TRACED); F16, whether "valid" may be said of a split under K1; F17, words and parameters may state different plans, unchecked; F18, a filling after the ending, held.

## Questions for the MOR lead (one batch, each with DubPay's lean)

1. **F3:** how does a power cover a Money act made for an agreement? *Lean:* a sort for acts of other layers, with the MICS's `for` and `under`.
2. **F13:** may the cMIP in `body` name others in its parameters? *Lean:* yes, a cMIP's matter.
3. **F14:** may K1 accept other sockets' answers, as K2 may? *Lean:* yes.
4. **F15:** may K1's trust read as K3's? *Lean:* yes.
5. **F16:** is a split's match a check under K1's socket, answered valid or not valid? *Lean:* yes.
6. **F17:** should a line show a K1 cMIP's parameters? *Lean:* yes.
7. **F4:** does `refs` suffice for a payout to name its split, shown in C5? *Lean:* yes.

**For Nobody, allegedly: none.** Each asks how the core's sockets carry a cMIP, which his lines answer: "In agreements, everything is a cMIP. Never to be used bare"; "simple rulebook becomes complicated if cMIP ends up in it. it's all so simple... ingrdients for cMIPs that is it". No question fails every line.

## Before calling it final

A session that has not seen this reasoning reads `split-draft-2.md` against `vectors-draft-2.json` and the acts (`docs/dubs/common.md`, "Final").
