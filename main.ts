// Entry for make.fun's "Indonesia in One Line"
// (u-rainaaprilia-indonesia-in-one-line-13ce195d), Node 22,
// standard library only.
//
// The task: one line, at most 280 characters, promoting Indonesia to the
// world — its beaches, mountains, food, culture or people — that makes a
// reader who has never been there want to book a flight. A house judge
// compares lines two at a time and weighs vividness, persuasiveness and
// how badly the reader wants to visit.
//
// The line below bets everything on one concrete morning: a black-sand
// beach at dawn, Mount Bromo breathing smoke into a pink sky, then
// rendang eaten with your hands in a Padang warung. Two senses, two
// places, no adjectives stacked for their own sake — and it ends by
// turning the reader's own photos into the reason to go: the trip your
// camera will never do justice is the trip you have to see yourself.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 280 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = `Stand on a black-sand beach at dawn while Mount Bromo breathes smoke into a pink sky, then eat rendang with your hands in a Padang warung — Indonesia is the trip your photos will never do justice, so book the flight and see it for yourself.`;

const MAX_CHARS = 280;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function checkGate(line: string): string[] {
  const problems: string[] = [];
  if (line.trim().length === 0) {
    problems.push('empty: the line is only whitespace');
  }
  if (line.length > MAX_CHARS) {
    problems.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) {
    problems.push('not one line: the text contains a newline');
  }
  return problems;
}

const problems = checkGate(LINE);
if (problems.length > 0) {
  for (const p of problems) console.error(p);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);
