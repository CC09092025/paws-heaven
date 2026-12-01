// report.js: prints a tidy list of volunteer names
const fs = require("fs");
const _ = require("./lodash");
const formatName = require("./helpers");

const fileName = process.argv[1];
const text = fs.readFileSync(fileName);
const lines = text.split("\n");

const names = [];
for (const line of lines) {
  if (line.trim() !== "") {
    names.push(formatName(line));
  }
}

const uniqueNames = _.uniq(names);

console.log("Volunteer report for " + fileName);
for (const name of uniqueNames) {
  console.log("- " + name);
}

document.getElementById("total").textContent = uniqueNames.length + " volunteers";
