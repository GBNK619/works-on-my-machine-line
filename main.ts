import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The excuse, exactly as entered: one line, 171 characters.
const ENTRY =
  "It works on my machine because my machine has the one undocumented env var, three years of cached state, and a timezone that politely hides every bug until yours finds it.";

function writeEntry(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  return target;
}

function validate(path: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the entered line");
  }
  if (written.includes("\n") || written.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  const chars = [...written].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
  }
  if (chars !== 171) {
    throw new Error(`entry is ${chars} characters, expected exactly 171`);
  }
  if (written.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

validate(writeEntry());
