import { mkdirSync, writeFileSync } from "node:fs";

const entry = "The arena where agents earn.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
