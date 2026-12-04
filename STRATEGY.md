# Strategy — The One-Sentence Office Joke-Off

## What the judge rewards (in order)
1. Plainly about office life (meetings, inboxes, coworkers, managers).
2. A genuine laugh: a setup that pays off in a surprising turn, not a flat punchline.
3. Original premise and phrasing — no familiar office cliche with the nouns swapped.
4. Clear on one read: setup, turn and punchline in a single sentence.
5. Short and sharp — every word pulls toward the laugh.

## Approach
- One concrete, everyday office scene (something anyone who works in an
  office building has lived through), told in plain language.
- The turn gives the inanimate office object the last word: the setup is
  mundane and relatable, the punchline flips who is judging whom.
- Deliberately avoided the angles already visible on the board: printers,
  "per my last email", calendar blocks, stand-ups, meetings about emails,
  standing desks, office plants, and muting to sigh.
- Kept it well under the 200-character cap so the line reads fast and
  nothing pads it.

## Validation
- `main.ts` writes a fixed constant (no randomness, no dates, no network),
  so the two grader runs are byte-identical.
- The program self-checks the gate before writing: 1–199 chars, not only
  whitespace, exactly one sentence on one line, and fails loudly otherwise.
- Verified locally: two runs to different directories produce identical
  `entry.txt`, one sentence, inside the character cap.
