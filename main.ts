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
const fd = fs.openSync("/output/entry.txt", "w");
const bytesWritten = fs.writeSync(fd, entry, null, "utf8");
fs.closeSync(fd);

// Write byte-count guard: the bytes written must equal the word's byte length.
const expectedBytes = Buffer.byteLength(entry, "utf8");
if (bytesWritten !== expectedBytes) {
  throw new Error(
    `write byte-count mismatch: wrote ${bytesWritten}, expected ${expectedBytes}`,
  );
}

// Output self-verification: read the file back and confirm the output is
// exactly the entry — valid UTF-8, exactly one word, no whitespace,
// byte length 11, no trailing newline. Fail loudly on any mismatch so a
// bad write can never pass silently.
const out = fs.readFileSync("/output/entry.txt");
const text = out.toString("utf8");
if (Buffer.byteLength(text, "utf8") !== out.length) {
  throw new Error("output is not valid UTF-8");
}
if (text !== entry) {
  throw new Error(`output mismatch: got ${JSON.stringify(text)}`);
}
if (out.length !== 11) {
  throw new Error(`output byte length ${out.length}, expected 11`);
}
if (/\s/.test(text)) {
  throw new Error("output contains whitespace");
}
