import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I sold your meatballs a ticket, took them three slow laps past the light, and returned them just as cold as they boarded — I'm running a Ferris wheel.";

if (line.length < 1 || line.length > 280 || line.includes("\n")) throw new Error("entry must be one line of 1-280 characters");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
