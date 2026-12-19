// The excuse, delivered deadpan, the way you would actually say it while
// holding a coffee you do not deserve yet.
// Gate: one English sentence, at most 20 words, 1..150 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 150;
const MAX_WORDS = 20;

// The joke turns on one small promotion: the reminder was snoozed so
// confidently that it apparently took over the calendar, and the meeting
// with it. Eighteen words, one breath, no grovelling.
const EXCUSE =
  "Sorry I missed it — my calendar reminder popped up, I clicked snooze, " +
  "and apparently promoted it to manager.";

function checkExcuse(text: string): string {
  if (text.trim() !== text) throw new Error("excuse must not carry padding");
  if (/[\r\n]/.test(text)) throw new Error("excuse must stay on one line");
  if (/https?:\/\//i.test(text)) throw new Error("excuse must not contain a link");
  const sentences = text.split(/[.!?]+/).filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) throw new Error("excuse must be a single sentence");
  // Count words the way a boss hears them: punctuation rides along with
  // its word, and the dash is a pause, not a word of its own.
  const words = text.replace(/[—–]/g, " ").split(/\s+/).filter(Boolean);
  if (words.length > MAX_WORDS) {
    throw new Error(`excuse is ${words.length} words, gate allows at most ${MAX_WORDS}`);
  }
  const count = Array.from(text).length;
  if (count === 0 || count > MAX_CHARS) {
    throw new Error(`excuse is ${count} characters, gate allows 1..${MAX_CHARS}`);
  }
  return text;
}

function main(): void {
  const line = checkExcuse(EXCUSE);
  const dir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${line}\n`, { encoding: "utf8" });
  console.log(`missing-meeting excuse written (${Array.from(line).length} chars)`);
}

main();
