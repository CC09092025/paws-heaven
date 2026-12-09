const validateTaskName = require("./validateTaskName");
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
let nextId = 4;

app.get("/tasks", (req, res) => {
  if (req.query.completed === "true") {
    return res.json(tasks.filter((task) => task.completed));
  }
  res.json(tasks);
});

app.patch("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find((item) => item.id === id);

  if (task === undefined) {
    return res.status(404).json({ error: "Task not found." });
  }

  if (typeof req.body.completed !== "boolean") {
    return res
      .status(400)
      .json({ error: "Completed status must be true or false." });
  }

  task.completed = req.body.completed;
  res.json(task);
});

app.post("/tasks", (req, res) => {
  const title = req.body.title;
  if (!validateTaskName(title)) {
    return res.status(400).json({ error: "Task name cannot be empty." });
  }
  const newTask = { id: nextId, title, completed: false };
  nextId = nextId + 1;
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  tasks = tasks.filter((task) => task.id !== id);
  res.status(204).send();
});

app.listen(3000, (error) => {
  if (error) {
    console.log("Could not start: " + error.message);
    return;
  }
  console.log("Server listening on port 3000");
});
