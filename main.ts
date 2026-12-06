import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One bold, checkable call about Bitcoin and AI in 2027.
const line =
  "Bitcoin hits $250,000 in 2027 when the first AI-run fund puts half its treasury in BTC and publishes the trade on-chain.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (line.length > 180) {
  throw new Error(`entry line is ${line.length} characters, over the 180-character gate`);
}
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
