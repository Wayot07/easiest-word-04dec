import fs from "node:fs";

// The Easiest Bounty in the World: say one word.
// "Kummerspeck" — German "grief-bacon": the weight gained from emotional eating.
// One word, funny and strange and sad at once, with a charge everyone already knows.
const entry = "Kummerspeck";

// Gate guard: 1-280 chars, exactly one word, no whitespace at all.
if (
  entry.length < 1 ||
  entry.length > 280 ||
  entry.split(/\s+/).length !== 1 ||
  /\s/.test(entry)
) {
  throw new Error("entry violates the gate");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
