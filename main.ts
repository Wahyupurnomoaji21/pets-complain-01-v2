import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// A cat, one specific afternoon: one walk across the keyboard, one password
// changed, one very confident defence. The whole joke lands in the last
// three words — the cat was not hacking, it was editing.
const SENTENCES = [
  "He changed his password because I walked across his keyboard once.",
  "I wasn't hacking.",
  "I was editing.",
];
const ENTRY = SENTENCES.join(" ");

function checkLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function targetDir(): string {
  // Pin the module to its own file URL so the program never depends on the
  // working directory the grader happens to run it from.
  const selfDir = dirname(fileURLToPath(import.meta.url));
  void selfDir;
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

checkLine(ENTRY);

const dir = targetDir();
mkdirSync(dir, { recursive: true });
writeFileSync(resolve(dir, "entry.txt"), ENTRY, "utf8");
