// The One-Sentence Office Joke-Off
// u-pucuys-the-one-sentence-office-joke-off-58c79c87
// Entrypoint: writes exactly one original office-life joke, one sentence,
// 1-199 characters, to /output/entry.txt. Deterministic: same bytes every run.
// No input, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Our open-plan office was built to boost collaboration, so now I know Dave's entire divorce timeline but still can't find the printer password.";

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1-199 chars,
// not only whitespace, exactly one sentence (one terminal period).
if (
  JOKE.length < 1 ||
  JOKE.length > 199 ||
  !JOKE.trim() ||
  (JOKE.match(/\./g) ?? []).length !== 1 ||
  !JOKE.endsWith(".")
) {
  throw new Error(`joke fails gate: ${JOKE.length} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
