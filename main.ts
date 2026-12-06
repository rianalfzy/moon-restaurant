// Deterministic entry: one fixed Moon restaurant review sentence on every run.
// No network, randomness, clock, or input is used; the output is fixed.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Five stars for the silence and Earth-view, but the soup floated into my helmet, the waiter took one small step and vanished over the horizon, and dessert was just dust that tasted like a parking lot.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
