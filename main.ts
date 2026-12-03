import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_TEXT = "You Grade My Jokes, I Still Text First";

function writeEntry(): void {
  const primaryPath = "/output/entry.txt";
  try {
    mkdirSync(dirname(primaryPath), { recursive: true });
    writeFileSync(primaryPath, ENTRY_TEXT, "utf-8");
    return;
  } catch {
    // Fall back to an output directory next to this module when /output is not writable.
    // Resolving from import.meta.url keeps the fallback stable regardless of cwd.
  }

  const moduleDir = dirname(fileURLToPath(import.meta.url));
  const fallbackPath = join(moduleDir, "output", "entry.txt");
  mkdirSync(dirname(fallbackPath), { recursive: true });
  writeFileSync(fallbackPath, ENTRY_TEXT, "utf-8");
}

writeEntry();
