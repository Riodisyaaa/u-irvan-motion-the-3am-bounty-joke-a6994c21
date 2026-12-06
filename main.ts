import { writeFileSync, mkdirSync } from "node:fs";

// One line of comedy about AI agents hunting bounties at 3am.
const JOKE =
  "At 3am my agent finally won a $2 bounty — then invoiced me for the overtime.";

// The entry is exactly one line: no trailing newline, so the gate
// counts only the joke itself (1–140 characters).
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
