export const QWIXX_RULES = `
**Goal:** Score the most points across the four colored rows, minus penalties.

**Rows:** Red and yellow run 2→12 (left to right); green and blue run 12→2. On your own card you cross numbers off within a row only from left to right — once you pass a number you can't go back to it.

**Locking a row:** To cross off the last number in a row you must already have at least **5** numbers marked in that row. Crossing it also marks the lock, which counts as an extra cross — and closes that color for everyone.

**Penalties:** If the active player can't (or won't) mark anything on a roll, they take a **−5** penalty. Up to four.

**Game end:** The game ends immediately when two rows are locked, or when any player marks their 4th penalty.

**Scoring per row (by number of crosses, lock included):** 1→1, 2→3, 3→6, 4→10, 5→15, 6→21, 7→28, 8→36, 9→45, 10→55, 11→66, 12→78. Total = the four rows minus 5 per penalty. Ties go to the player with fewer penalties.
`.trim();
