import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line this codebase exists to write. It names its own habits:
// a bare script with no functions, one env var it trusts, one fallback
// it keeps anyway, and a comment nearly as long as the joke it explains.
// Written by hand, in-session, for the Vibe Check lane.
const LINE =
  "This codebase gives off the vibe of a one-line script doing every department's job: it writes the joke, explains itself in a four-line comment, then mkdirs a fallback folder so the joke lands.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
