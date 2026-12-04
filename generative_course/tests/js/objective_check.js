// What it does: a developer test, run by the Python test suite. It loads the browser checker (docs/assets/objective-check.js) and compares it with expected
// results given in a cases file: known SHA-256 hashes, known answer normalizations and which sample answers should be marked correct. It prints one line
// of JSON: { problems: [...], graded: points }. An empty problems list means everything passed.
// Usage: node objective_check.js <public-file.json> <cases.json>
// cases.json: { "hashes": [["text", "hex"]...], "normalize": [["in","out"]...], "answers": [{"id","answer","correct"}...] }
// Node built-ins and the module under test.
const fs = require("fs");
const path = require("path");
const O = require(path.resolve(__dirname, "..", "..", "docs", "assets", "objective-check.js"));
// file = the public grading file; cases = the expected results.
const file = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const cases = JSON.parse(fs.readFileSync(process.argv[3], "utf8"));
// problems collects every mismatch found.
const problems = [];
// Hash check: sha256Hex(text) must equal the expected hex string.
for (const [text, hex] of cases.hashes) { const got = O.sha256Hex(text); if (got !== hex) problems.push(`sha256(${JSON.stringify(text)}): got ${got}, want ${hex}`); }
// Normalization check: normalizeAnswer(input) must equal the expected output.
for (const [inp, out] of cases.normalize) { const got = O.normalizeAnswer(inp); if (got !== out) problems.push(`normalize(${JSON.stringify(inp)}): got ${JSON.stringify(got)}, want ${JSON.stringify(out)}`); }
// byId maps each item id to its item in the public file.
const byId = Object.fromEntries(file.items.map((i) => [i.id, i]));
// Answer check: every sample answer must be marked correct or incorrect as expected.
for (const c of cases.answers) {
  const r = O.check(byId[c.id], c.answer);
  if (r.correct !== c.correct) problems.push(`${c.id} answer ${JSON.stringify(c.answer)}: got correct=${r.correct}, want ${c.correct}`);
}
// Grade all the answers that should be correct together; the maximum points must equal the total points of the file's items.
const all = O.gradeAll(file, Object.fromEntries(cases.answers.filter((c) => c.correct).map((c) => [c.id, c.answer])));
if (all.max !== file.items.reduce((a, i) => a + i.points, 0)) problems.push("gradeAll max wrong");
// Print the report as one line of JSON for the calling test to read.
console.log(JSON.stringify({ problems, graded: all.points }));
