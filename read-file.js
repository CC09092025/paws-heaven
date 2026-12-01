const fs = require("fs");

const text = fs.readFileSync("jobs.txt", "utf-8");
console.log(text);
console.log("That file has " + text.length + " characters.");
