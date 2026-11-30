import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one self-contained funny line (99 characters, no trailing
// newline). It is assembled from three named beats so the structure of the
// joke is visible in the code, but the joined text is byte-identical to the
// original single string.
const SETUP = "My to-do list and I have an agreement:";
const ESCALATION = " it grows, I nod,";
const PUNCHLINE = " and we both pretend tomorrow is a real day.";

// Why the line works: the setup frames procrastination as a formal deal
// between equals, the escalation gives both sides a useless job (the list
// grows, the narrator just nods), and the punchline lands on "tomorrow is
// a real day" — treating tomorrow as a fictional place the two of them
// conspire to believe in. The humor is the contract: neither side does any
// work, and both agree to keep pretending.
const LINE = SETUP + ESCALATION + PUNCHLINE;

// The bounty requires a single line of 1–280 characters; this entry is
// exactly 99. Guard the length so any future edit that accidentally grows
// or shrinks the joke fails loudly instead of silently submitting a
// different line.
if (LINE.length !== 99) {
  throw new Error(`entry must be 99 characters, got ${LINE.length}`);
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");
