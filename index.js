// index.js: the Job List Checker
const fs = require("fs");

let fileName = process.argv[2];
if (fileName === undefined) {
  fileName = "jobs.txt";
}

const text = fs.readFileSync(fileName, "utf-8");
const lines = text.trim().split("\n");

let goodCount = 0;
let blankCount = 0;

for (const line of lines) {
  const job = line.trim();
  if (job === "") {
    blankCount = blankCount + 1;
  } else {
    goodCount = goodCount + 1;
    console.log("OK: " + job);
  }
}

console.log("Checked " + fileName);
console.log(
  goodCount + " jobs accepted, " + blankCount + " blank lines rejected.",
);
