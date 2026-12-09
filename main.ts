import { mkdirSync, writeFileSync } from "node:fs";

// Long above the 24-hour high: the breakout itself is the one checkable
// catalyst, and the invalidation is a single exact price, no range or
// condition.
const entry =
  "ETH breaks above its $1,466.58 24-hour high tomorrow, and the breakout pulls momentum buyers in behind it. The call is dead if ETH trades below $1,407.04.";

// Fail loudly instead of silently shipping an entry the gate would refuse.
if (entry.length > 240) {
  throw new Error(`entry is ${entry.length} characters, over the 240-character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
