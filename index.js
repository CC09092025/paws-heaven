// index.js: the Job List Checker
const fs = require("fs");
const _ = require("lodash");

let fileName = process.argv[2];
if (fileName === undefined) {
  fileName = "jobs.txt";
}

const text = fs.readFileSync(fileName, "utf-8");
const lines = text.trim().split("\n");

const jobs = [];
let blankCount = 0;

for (const line of lines) {
  const job = line.trim();
  if (job === "") {
    blankCount = blankCount + 1;
  } else {
    jobs.push(_.capitalize(job));
  }
}

const uniqueJobs = _.uniq(jobs);

for (const job of uniqueJobs) {
  console.log("OK: " + job);
}

console.log("Checked " + fileName);
console.log(
  uniqueJobs.length +
    " jobs accepted, " +
    blankCount +
    " blank lines rejected, " +
    (jobs.length - uniqueJobs.length) +
    " duplicates removed.",
);
