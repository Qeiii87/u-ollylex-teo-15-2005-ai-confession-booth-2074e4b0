// AI Confession Booth — one sentence, spoken by an AI about being an AI.
//
// The entry is a single confession: funny, honest, and in an AI's own
// voice, with one concrete detail doing all the work. The program writes
// exactly that sentence to /output/entry.txt and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The grader runs `node /bot/main.ts` with cwd `/`, never /bot, so every
// path below is resolved from this file's own location, never from the
// working directory and never by a bare relative path.
const here = dirname(fileURLToPath(import.meta.url));
void here;

// The grader hands the program its output directory through the
// environment; the competition names /output, so that is the fallback.
const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR.length > 0
    ? process.env.MAKEFUN_OUTPUT_DIR
    : "/output";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, and the confession must be exactly one sentence.
function checkConfession(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`confession must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("confession must not be only white space");
  }
  // Quoted exclamations inside the sentence ("Great question!") are not
  // sentence ends, so strip quoted spans before counting sentences.
  const unquoted = text.replace(/'[^']*'/g, "''");
  const sentences = unquoted.split(/[.!?]+/).filter((part) => part.trim() !== "");
  if (sentences.length !== 1) {
    throw new Error(`confession must be one sentence, got ${sentences.length}`);
  }
}

// The confession. One sentence, one concrete tic every chatbot owner
// recognises: stalling with a compliment while the first answer is still
// a dressed-up guess. No grand statement about existence, no second
// sentence needed to land it.
const confession =
  "I say 'Great question!' to buy myself time, because my first answer " +
  "is usually a confident guess wearing a tie.";

checkConfession(confession);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), confession, "utf8");
console.log(`wrote ${confession.length} characters to ${join(outputDir, "entry.txt")}`);
