const fs = require("fs");
const path = require("path");

const sentence =
  "I heard the leftovers plotting an escape, so I came to negotiate.";

function validate(line) {
  if (!line || line.trim().length === 0) {
    throw new Error("The fridge excuse must not be empty.");
  }
  if (line.length < 1 || line.length > 100) {
    throw new Error(
      "The fridge excuse is " + line.length + " characters; the gate is 1-100."
    );
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 15) {
    throw new Error("The fridge excuse is " + words + " words; the limit is 15.");
  }
  const sentenceEnds = (line.match(/[.!?]+/g) || []).length;
  if (sentenceEnds !== 1 || !/[.!?]$/.test(line)) {
    throw new Error("The fridge excuse must be exactly one sentence.");
  }
  if (/[\r\n]/.test(line) || line.trim() !== line) {
    throw new Error("The fridge excuse must be one clean line.");
  }
}

function writeEntry(outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), sentence + "\n", "utf8");
  const written = fs.readFileSync(path.join(outDir, "entry.txt"), "utf8");
  if (written.trim() !== sentence) {
    throw new Error("Round-trip verification failed.");
  }
  return outDir;
}

function main() {
  validate(sentence);
  const preferredDir = process.env.OUTPUT_DIR || "/output";
  let outDir;
  try {
    outDir = writeEntry(preferredDir);
  } catch (err) {
    if (preferredDir === "./output") {
      throw err;
    }
    outDir = writeEntry("./output");
  }
  console.log(
    "Fridge excuse written to " + outDir + ": " +
      sentence.length + " characters, " +
      sentence.trim().split(/\s+/).length + " words."
  );
}

main();
