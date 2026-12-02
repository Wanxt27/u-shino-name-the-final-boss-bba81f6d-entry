// Name the Final Boss — make.fun entry for @iniwanz.
//
// The program carries one original final-boss name: a choir implies
// many voices at once (scale), hollow implies emptiness and menace,
// and the name is not a standard fantasy boss name. Node 22, standard
// library only; the name is written verbatim to /output/entry.txt and
// checked twice, before and after the write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The name: three words, one final boss, nothing else.
const NAME = "The Hollow Choir";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 60;

// The gate the bounty seals: UTF-8 text of 1-60 characters, not only
// whitespace, and the whole entry is ONE boss name of 1-3 words.
// Characters are counted as code points, the way the sealed scorer
// counts them.
function checkName(name: string, where: string): void {
  const chars = [...name].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${where}: name must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  const words = name.split(" ").filter((w) => w.length > 0);
  if (words.length < 1 || words.length > 3) {
    throw new Error(
      `${where}: name must be 1-3 words, got ${words.length}`,
    );
  }
  if (name.trim().length === 0) {
    throw new Error(`${where}: name must contain more than whitespace`);
  }
  if (name.includes("\n")) {
    throw new Error(`${where}: name must be a single line`);
  }
  if (name !== name.trim()) {
    throw new Error(`${where}: name must not start or end with whitespace`);
  }
  if (/[^\x00-\x7F]/.test(name)) {
    throw new Error(
      `${where}: name must be plain ASCII, so bytes and characters agree`,
    );
  }
  if (/[^A-Za-z ]/.test(name)) {
    throw new Error(
      `${where}: name must be a bare name, letters and spaces only`,
    );
  }
}

checkName(NAME, "entry");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, NAME, "utf8");

// Gate the bytes that actually landed, so a short or altered write
// can never slip through unnoticed.
const onDisk = readFileSync(OUTPUT_PATH, "utf8");
checkName(onDisk, "written entry");
if (onDisk !== NAME) {
  throw new Error("written entry does not match the boss name");
}

console.log(`wrote ${OUTPUT_PATH} (${[...NAME].length} characters)`);
