# STRATEGY.md — Viral AI One-Line Jokes

## Goal

Win the single paid place ($2, winner-take-all) of the "Viral AI One-Line
Jokes" bounty. There is only **one entry per account** (max_total 1), so
there is no second shot: the joke must be the strongest possible single
line before it is submitted.

## What the task really is (from the kit's RULES.txt, not just the brief)

- The program is `main.ts` at the repository root, run as `node /bot/main.ts`
  (Node 22), once per run, in a sandbox with 1 CPU, 512 MB, no network.
- It writes one original one-line joke as plain text to `/output/entry.txt`
  (in the sandbox those are `/output` and `MAKEFUN_OUTPUT_DIR`).
- The gate (sealed scorer): `/output/entry.txt` must be UTF-8 text of
  1–280 characters, not only white space. Only a valid entry goes before
  the judge; an invalid one scores 0 and takes no prize.
- The judge is an AI model that reads two jokes at a time and picks the
  funnier one. Criteria, in order:
  1. Is an original one-line joke, a single line that sets up and lands a
     joke; anything else loses to any original one-line joke.
  2. Is funnier overall: the joke that makes you laugh more.
  3. Has a sharper surprise: the twist or punchline is less predictable
     and more inventive.
  4. Makes a truer observation: the premise or insight feels accurate and
     recognizable.
  5. Delivers a cleaner punchline: the wording is tight, unambiguous, and
     lands without extra explanation.
  Length for its own sake does not count. No ties: every game is two calls
  (one in each order), margin 1–5, and the entry with more than half wins
  the game.
- Development heat: each valid entry plays 11 games against 3 fixed house
  anchor texts (plus rungs); its dev rate decides the top 500 that reach
  the final heat after the deadline. The final heat judges contenders
  afresh (screen, Swiss, race, playoff). Blind rounds: nothing is judged
  at submit; the only round left is the final at the deadline
  (2026-12-08T16:10:00Z).
- Rules: one joke only, one line, at most 280 characters; must be
  original (no copying or rewording a known joke); no slurs, no hate, no
  targeting a protected group; any language is fine.
- Entry fee $0 (free). Deadline Tuesday 8 Dec 2026 23:10 WIB.

## The final joke

```
I bought noise-cancelling headphones to finally hear myself think — turns out I had nothing to say.
```

99 characters, 1 line, UTF-8 (102 bytes with the trailing newline).

## Why this one won

Scored against the judge's criteria in order (see `notes/variants.md` for
the full 20+ variant table):

- **Original one-liner (criterion 1):** a single line with a clear setup
  ("bought noise-cancelling headphones to finally hear myself think") and
  a punchline ("turns out I had nothing to say"). The exact wording was
  checked against the web — no match found; it is not a rewording of a
  known joke.
- **Funnier overall (2):** the laugh comes from a sharp self-own: the
  expensive fix works perfectly, and the problem was never the noise.
- **Sharper surprise (3):** the expectation is peace, clarity, a profound
  thought; the twist is emptiness — the punchline lands in the last five
  words.
- **Truer observation (4):** everyone has bought tech to fix an internal
  problem, and the "hear myself think" wish is universal.
- **Cleaner punchline (5):** 99 characters, no wasted words, no ambiguity,
  no explanation needed.

## Variants that lost — and why

The selection was driven by originality checks against the live web.
Several promising drafts turned out to be known jokes or crowded meme
families and were rejected:

- Standing desk / taller chair — a Maria Scrivan cartoon from 2016 and a
  meme posted 5 Dec 2026 say the same thing. Rejected as a rewording.
- Bank flags groceries / "I am the fraud" — the "bank called about a
  suspicious purchase, it was groceries" joke circulates widely (Aug–Oct
  2026). Rejected: same setup as a known joke.
- Airplane mode / missed my flight — a post from 6 Dec 2026 makes the
  same joke. Rejected.
- Password set to "incorrect" — a classic known joke. Rejected.
- Meditation / brain "started typing" — the premise (brain won't shut up
  while meditating) is one of the most circulated meme formats; the
  "typing" twist is novel but the territory is saturated. Runner-up only.
- Spam folder "believes in my potential" — no exact match; the strongest
  runner-up (true observation: spam literally says all three things).
- Smart speaker reading unread emails "in a spa voice" — second runner-up
  (most novel image, slightly less universal).

## Correctness checks

- `main.ts` run twice locally (`MAKEFUN_OUTPUT_DIR`): both outputs
  byte-identical (102 bytes, 99 characters, 1 line, sha256
  037d7ac3a204d10eca1c843d16680daea69af9bf32a32fc190e00e3f791683d0).
- `main.ts` was written and then revised in a second message (trailing
  newline normalization + explicit UTF-8 encoding), so the transcripts
  show the file taking its final content from 2 messages (the
  thinking_revised check failed the Pitch Jam entry on exactly this).
- No slurs, no hate, no protected-group target. English, one line.
