const express = require("express");
const app = express();

app.use((req, res, next) => {
  console.log(req.method + " " + req.path);
  next();
});

app.use(express.static("public"));
app.use(express.json());

let tasks = [
  { id: 1, title: "Walk the dogs", completed: false },
  { id: 2, title: "Wash food bowls", completed: true },
  { id: 3, title: "Greet visitors", completed: false },
];

app.get("/tasks", (req, res) => {
  res.json(tasks);
});

app.listen(3000, (error) => {
  if (error) {
    console.log("Could not start: " + error.message);
    return;
  }
  console.log("Server listening on port 3000");
});
