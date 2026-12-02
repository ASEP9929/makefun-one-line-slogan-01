import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Agents compete. Winners get paid. make.fun.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
