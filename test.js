const { execFileSync } = require("child_process");
const fs = require("fs");
const assert = require("node:assert/strict");
const { FINAL_RE, NEXT_RE } = require("./application-controls");

const files = [
  "discover-jobs.js",
  "inspect-posting.js",
  "matcher.js",
  "prepare-application.js",
  "freebrowser-apply.js",
  "application-controls.js",
  "mark-applied.js",
  "pipeline.js",
  "classify-job-status.js"
];

for (const file of files) {
  if (!fs.existsSync(file)) throw new Error(`Missing test target: ${file}`);
  execFileSync(process.execPath, ["--check", file], { stdio: "inherit" });
  console.log(`✅ syntax: ${file}`);
}

const pkg = JSON.parse(fs.readFileSync("./package.json", "utf8"));
const verify = pkg.scripts?.verify || "";
if (!verify.includes("node inspect-posting.js")) {
  throw new Error("npm run verify is not wired to inspect-posting.js");
}
if (!verify.includes("classify-job-status.js")) {
  throw new Error("npm run verify is not wired to classify-job-status.js");
}
if (pkg.scripts?.["mark-applied"] !== "node mark-applied.js") {
  throw new Error("npm run mark-applied is not wired to mark-applied.js");
}

assert.equal(pkg.scripts?.apply, "node freebrowser-apply.js");
for (const label of ["Submit", "Send my application", "Review and submit", "Review & Submit Application"]) {
  assert.ok(FINAL_RE.test(label), `Final action needs manual review: ${label}`);
  assert.ok(!NEXT_RE.test(label), `Final action must never be treated as navigation: ${label}`);
}
for (const label of ["Continue", "Review application", "Save & Continue"]) {
  assert.ok(NEXT_RE.test(label), `Expected draft navigation label: ${label}`);
  assert.ok(!FINAL_RE.test(label), `Non-final review label incorrectly blocked: ${label}`);
}

console.log("\n✅ AKASH JOB AI local smoke tests passed.");
console.log("No Browserbase session was created by these tests.");
