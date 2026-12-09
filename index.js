const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Task Tracker API is running with nodemon.");
});

app.listen(3000, (error) => {
  if (error) {
    console.log("Could not start: " + error.message);
    return;
  }
  console.log("Server listening on port 3000");
});
