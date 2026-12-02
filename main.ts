// Name the Final Boss — entry: Mara Nine-Teeth.
// Two words: a proper name, then a number pinned to a body part. Spoken
// aloud it lands like a last-encounter title, and the nine teeth are the
// one image a player still repeats days later.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const BOSS_NAME = "Mara Nine-Teeth";
const OUT_PATH = "/output/entry.txt";

// Gate: /output/entry.txt must hold UTF-8 text, 1-60 chars, not blank.
const bytes = Buffer.from(BOSS_NAME, "utf8");
if (bytes.length < 1 || bytes.length > 60 || BOSS_NAME.trim() === "") {
  throw new Error("entry.txt fails the gate: length/blank");
}

mkdirSync("/output", { recursive: true }); // the grader reads /output
writeFileSync(OUT_PATH, bytes);
chmodSync(OUT_PATH, 0o644);

// Confirm what landed on disk matches the name exactly.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== BOSS_NAME) throw new Error("entry.txt mismatch after write");
console.log(`wrote ${BOSS_NAME.length} chars to ${OUT_PATH}`);
