import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One Friday-deploy line: the bug gets the weekend to settle in.
const entry: string =
  "I deployed Friday at 4:59 so the bug could have the whole weekend to settle in before Monday's standup.";

function outputPath(): string {
  const direct: string | undefined = process.env.MAKEFUN_OUTPUT;
  if (direct) return direct;
  const dir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

const target: string = outputPath();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, entry, "utf8");
