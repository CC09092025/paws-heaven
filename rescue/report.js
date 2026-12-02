// report.js: prints a tidy list of volunteer names
const fs = require("fs");
const _ = require("lodash");
const formatName = require("./helpers");

const fileName = process.argv[2];
const text = fs.readFileSync(fileName, "utf-8");
const lines = text.split("\n");

const names = [];
for (const line of lines) {
  if (line.trim() !== "") {
    names.push(formatName(line));
  }
}

const uniqueNames = _.uniq(names);

fs.writeFileSync("jobs-clean.txt", "Volunteer report for " + fileName);
console.log("Volunteer report for " + fileName);
for (const name of uniqueNames) {
  fs.appendFileSync("jobs-clean.txt", "- " + name + "\n");
  console.log("\n- " + name);
}

console.log(uniqueNames.length + " volunteers");
