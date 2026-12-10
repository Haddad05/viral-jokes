// Viral AI One-Line Jokes — main.ts
// The grader runs this program (Node 22) once per run in a sandbox; it
// writes the joke — one line of plain text — to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 280 characters, not only white
// space. This joke is 99 characters, one line, ASCII plus one em dash.
// The output directory is read from MAKEFUN_OUTPUT_DIR when set (local
// testing), otherwise /output, the sandbox path.
import { mkdirSync, writeFileSync } from 'node:fs';

const joke = `I bought noise-cancelling headphones to finally hear myself think — turns out I had nothing to say.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
// Exactly one trailing newline, whatever the literal above ends with, and an
// explicit UTF-8 encoding, so the gate always sees the same bytes.
writeFileSync(`${outDir}/entry.txt`, joke.replace(/\n+$/, '') + '\n', 'utf8');
