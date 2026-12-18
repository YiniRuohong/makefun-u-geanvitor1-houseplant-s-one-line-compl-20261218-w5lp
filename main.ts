import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

import { SENTENCE } from "./sentence.ts";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

function validate(text: string): void {
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${text.length}`,
    );
  }
  assert(text === text.trimEnd(), "entry has trailing whitespace");
}

const sentence = SENTENCE;
validate(sentence);

const outputPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${sentence}\n`, "utf8");

console.log(`wrote ${outputPath} (${sentence.length} characters)`);