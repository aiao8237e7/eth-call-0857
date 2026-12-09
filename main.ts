import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "ETH climbs tomorrow after breaking above its $1,466.58 24-hour high, triggering momentum buying. Invalidated if ETH trades below $1,407.04.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
