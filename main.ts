import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line Yelp review, written by the character about the player.
// The missing stars are the joke: they were lost in reloaded timelines,
// and only the character remembers every discarded first impression.
const entry =
  "★★☆☆☆ The other three stars got reloaded away with their timelines. He saves before every conversation and reloads until everyone adores us; I remember all fourteen first impressions.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`entry must be 1-199 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

function resolveOutputDir(): string {
  const preferred = process.env.MAKEFUN_OUTPUT_DIR;
  if (preferred) {
    mkdirSync(preferred, { recursive: true });
    return preferred;
  }
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const fallback = join(process.cwd(), "out");
    mkdirSync(fallback, { recursive: true });
    return fallback;
  }
}

validate(entry);

const outDir = resolveOutputDir();
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

console.log(entry);
console.log(
  `${[...entry].length} characters, ${Buffer.byteLength(entry, "utf8")} bytes -> ${outPath}`,
);
