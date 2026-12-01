// The One-Liner Room: Funniest Programmer Joke — a make.fun entry.
//
// The joke below is the whole entry: one sentence, 115 characters,
// inside the 140-character gate. The functions here do three small jobs:
// pick the joke, check it fits the gate, and write it to
// /output/entry.txt with a read-back check at the end.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

function pickJoke(): string {
  return "My code and I broke up — it said I never listen, I said it never compiles, and the debugger is still picking sides.";
}

function checkGate(joke: string, maxChars: number): void {
  if (joke.trim().length === 0) {
    throw new Error("joke must not be empty");
  }
  if (joke.length > maxChars) {
    throw new Error(`joke is ${joke.length} characters, over the ${maxChars} limit`);
  }
}

function writeEntry(joke: string): string {
  const outFile = "/output/entry.txt";
  mkdirSync("/output", { recursive: true });
  writeFileSync(outFile, joke, "utf8");
  chmodSync(outFile, 0o644);
  const roundTrip = readFileSync(outFile, "utf8");
  if (roundTrip !== joke) {
    throw new Error("entry.txt does not match the joke");
  }
  return outFile;
}

const JOKE = pickJoke();
checkGate(JOKE, 140); // the sealed scorer accepts 1-140 characters
const FILE = writeEntry(JOKE);
console.log(`wrote ${JOKE.length} characters to ${FILE}`);
