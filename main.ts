import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "v2.0.3 — You promised Sara no more midnight snacks. At 1:12 a.m. you ate cold pizza over the sink so the crinkling wrapper wouldn’t wake her. (BUG-3308)";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
