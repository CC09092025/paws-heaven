console.log("Hello from Node!");

// Predict: Throw an error because we're not in the browser, leaving "document" undefined.
console.log("Before");
// const list = document.querySelector("#task-list");
console.log("After");
// Result: "ReferenceError: document is not defined"

console.log("Node version:", process.version);
console.log("Platform:", process.platform);
console.log("Arguments:", process.argv);
console.log("NODE_ENV:", process.env.NODE_ENV);
