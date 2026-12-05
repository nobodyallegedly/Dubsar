# Stand-in: the clock and an act's anchoring, waits for the clock's layer

*DubLaw, wave 5, session J2, 2 December 2026. Author: Nobody, allegedly. CC BY 4.0. A stand-in. **Waits for** Agreements draft 26 (MOR `bbcdb0a0`), §7, its first two lines: "How Terms name their clock" and "How an act is anchored to a clock" (5.8.5, 5.6.4). TRACED. Not part of the cMIP's text. Carried from draft 1's `reports/dublaw/wave-4/I/stand-ins/clock-and-anchoring.md`, unchanged in substance.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly)

**Wave one's C governs**: `reports/dublaw/wave-4/C/stand-ins/clock-and-anchoring.md` (as the move placed it; `claude/dublaw-w4-c-clock`, `b58c0422`, MOR #454): whole-number points, one anchoring per act per clock, the clock's latest point held as "now", "by the deadline" including the deadline, a Statement anchored to its Terms' clock. Nothing is restated here. What the judge's vectors add, in their own names:

- `env.clock_now`: the clock's latest point held; `env.anchor[actId]`: an act's anchoring, absent where it is not anchored; `env.clock_answers_held: false`: "holds no answer, or two that contradict" (5.8.5).
- **A period's end is not inside it** (INFERRED): a period of 30 from point 100 runs at 100 to 129 and has run at 130 (`j-decide-at-edge`). A window "within" a length includes its last point (the obligation part's `contest_window`, read from the assent's anchoring: `obligation-part.md`). Where C's "by the deadline includes the deadline" reads otherwise for a period, C's governs and these vectors change.
- **The dissolution** (5.6.4 at the pin: "acts enough for the agreement to be dissolved (5.5.3)") is given by hand in `env.ended`: `after`, the acts shown after acts enough for it; `none`, the acts whose order against them nothing shows. It stands for the ending condition's **valid** answer (K4) and the order shown by knots (5.13.3); the body's part (K1), which 5.5.3 joins to it, is read by the checker as `obligation-part.md` says. Nothing here computes an ending condition.
- **The stated where** (5.8.2) is given by hand in `env.not_at_where`: the acts fetched at the where the Terms state and not there (the MICS's fetch answer, §2). It is read only where the Terms name a `keeper`.
