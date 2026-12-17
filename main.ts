// The Funniest Three-Word Production Outage Alert —
// the database as a self-deleting actor scared of the migration.
// Exactly three words before the parenthesis + a brief, migration-specific
// parenthetical. Avoids the brief's own examples ("Deploy Broke Prod",
// "Pager Going Off") and every recycled outage meme.
// Gate check: 46 characters, under the 140 cap; three words + parenthetical.
import * as fs from "node:fs";

const LINE = "Database Deleted Itself (it saw the migration)";
const WORDS = LINE.split(" (")[0].split(" ");
if (WORDS.length !== 3) throw new Error("alert must be exactly three words");
if (LINE.length < 1 || LINE.length > 140) throw new Error("entry must be 1-140 chars");
if (LINE.includes("\n")) throw new Error("entry must be a single line");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
