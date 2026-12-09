# Design notes

The goal is a game a 12-year-old *wants* to open for 3–5 minutes a day, and that actually improves decisions on the court. Two books shaped the design.

## 1. Octalysis (Yu-kai Chou, *Actionable Gamification*)

Octalysis describes eight “core drives” of motivation. **White-hat** drives (meaning, accomplishment, creativity) make people feel in control and good about the time they spent. **Black-hat** drives (scarcity, unpredictability, fear of loss) are strong but can feel obsessive. For a child we lean on white hat and use black hat only lightly.

| Core drive | How the game uses it | Hat |
|---|---|---|
| 1. Epic meaning & calling | “Road to legend” — 20 levels named after a player's career (Rookie → National team → Legend) | white |
| 2. Development & accomplishment | XP, levels, 5 skill bars, badges, perfect-round badge | white |
| 3. Creativity & feedback | Every answer gets an explanation right away. Planned: the player builds their own situations | white |
| 4. Ownership & possession | Own jersey colour and number, collection of wisdom cards | both |
| 5. Social influence | Thanking-teammates lessons. A leaderboard is left out on purpose (privacy, a child's app) | — |
| 6. Scarcity | One daily practice. Harder situations and the championship game unlock with levels | light black |
| 7. Unpredictability & curiosity | Surprise reward after the daily practice. Locked cards show only a hint | light black |
| 8. Loss & avoidance | Day streak, but softened: one rest day per week is saved, so one missed day never wipes the streak | light black |

Chou's four player-journey phases:

- **Discovery:** the title and the home screen show the level and the next goal.
- **Onboarding:** 3 short screens on how to read the court. The first situations are difficulty 1 only.
- **Scaffolding:** daily practice and spaced repetition. Difficulty 2 opens at level 3, difficulty 3 at level 6, the championship game at level 4.
- **Endgame:** levels up to 3,648 XP, the Professor badge (all situations solved), the Legend badge. Planned next: coach-made situations and seasonal challenges.

## 2. Learning design (Karl M. Kapp, *The Gamification of Learning and Instruction*)

- **Immediate, explanatory feedback.** The player learns *why*, not just whether they were right.
- **Freedom to fail.** A wrong answer still gives 1 XP and no penalty, and the situation returns later.
- **Spaced repetition (Leitner boxes).** A correct answer moves a situation up a box (back after 1 → 3 → 7 → 14 days). A wrong one sends it back to box 0 and it comes first next time.
- **Challenge that grows with skill.** Three difficulty tiers and a time-pressure mode for players who are ready.
- **Short sessions.** 5 questions ≈ 3 minutes, so it fits before practice.
- **Context like the real game.** Decisions on a top-down court with the score and the clock, not abstract quiz questions.

## Content principles

- Situations retell ideas from the source books in our own simple words, with the source shown under each explanation.
- Explanations are 1–3 short sentences, kid language.
- Safety: anything involving contact (taking a charge) tells the player to practise only with a coach.
- The coach's system wins. Parents should check answers with the coach.

## Ideas for next versions

- Coach mode: a simple editor to add the team's own plays (JSON export/import).
- Animated plays (the play runs 2 seconds, then freezes).
- Optional family leaderboard on one device (no accounts).
- Sound effects with a mute switch.
