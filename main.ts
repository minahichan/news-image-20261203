// news-image-20261203: copy the entry image to the output directory.
// Node 22, standard library only. No network. Deterministic: a byte-for-byte
// copy, so two runs always write identical bytes.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The grader runs the program with /output as the working output directory;
// locally, MAKEFUN_OUTPUT_DIR overrides it (e.g. MAKEFUN_OUTPUT_DIR=/tmp/out).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL("./entry.png", import.meta.url), join(outDir, "entry.png"));
