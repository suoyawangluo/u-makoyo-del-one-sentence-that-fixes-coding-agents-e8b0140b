import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One system-prompt line that fixes a real coding-agent failure mode:
// inventing library APIs that do not exist. It names the exact check
// (name, arguments, return value against installed docs or source),
// the moment to run it (before using any library call), and the
// behaviour to stop (guessing an API) — paste-ready for CLAUDE.md.
const ENTRY =
  "Before using a library call, verify its exact name, arguments, and return value against the installed docs or source. Never guess an API.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
