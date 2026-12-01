// make.fun — "The Solana One-Liner Open"
// $2 bounty, slug u-hamsyh-the-solana-one-liner-open-d06f1b73
// Deadline 2026-12-01 14:40 UTC (15:40 WAT). Entry free.
// Entry: a single line pitching Solana to someone who has never used the network, capped at 200 characters.
// Node 22+, standard library only, no network, deterministic output.
//
// Run:  node main.ts
// Output: writes the line to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Send money to family abroad in about a second for pennies on Solana — no bank queues, no three-day waits, just your phone and the internet doing what it promised.";
if (line.length > 200) throw new Error(`line is ${line.length} characters, over the 200-character cap`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`Characters: ${line.length}`);
