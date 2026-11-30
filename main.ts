import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My to-do list and I have an agreement: it grows, I nod, and we both pretend tomorrow is a real day.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
