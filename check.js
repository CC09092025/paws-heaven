const validateTaskName = require("./validateTaskName");

const tests = ["Buy groceries", "", "  ", undefined];

for (const test of tests) {
  console.log(JSON.stringify(test) + " -> " + validateTaskName(test));
}
