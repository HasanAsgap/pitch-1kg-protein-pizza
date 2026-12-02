// Pitch the 1 kg High-Protein Pizza — make.fun entry.
// Reads entry.txt, validates it (1-600 characters, not whitespace-only),
// and copies it byte-for-byte to the output directory.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(botDir, "output");
const text = readFileSync(join(botDir, "entry.txt"), "utf8");
if (text.length < 1 || text.length > 600) {
  throw new Error(`entry must be 1-600 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(text);
