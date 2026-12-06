import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Nine years, same scoop, same sigh, same unrinsed rice — and you still call it my fault when it's mush. Tonight, I cook the rinse water.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
