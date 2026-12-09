// index.js: the Shelter Task API (rescue copy, runs on port 3001)
const express = require("express");
const validateTaskName = require("./validateTaskName");

const app = express();

app.use((req, res, next) => {
  console.log(req.method + " " + req.path);
});

let tasks = [
  { id: 1, title: "Walk the dogs", completed: false },
  { id: 2, title: "Wash food bowls", completed: true },
  { id: 3, title: "Greet visitors", completed: false },
];
let nextId = 4;

app.get("/tasks", (req, res) => {
  res.json(tasks);
});

app.get("/tasks", (req, res) => {
  if (req.query.completed === "true") {
    return res.json(tasks.filter((task) => task.completed));
  }
  res.json(tasks);
});

app.post("/tasks", (req, res) => {
  const title = req.body.title;
  if (!validateTaskName(title)) {
    res.status(400).json({ error: "Task name cannot be empty." });
  }
  const newTask = { id: nextId, title, completed: false };
  nextId = nextId + 1;
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.use(express.json());

app.delete("/task/:id", (req, res) => {
  const id = req.params.id;
  tasks = tasks.filter((task) => task.id !== id);
  res.status(204).send();
});

app.listen(3001, () => {
  console.log("Server listening on port 3001");
});
