const express = require("express");
const app = express();

app.use((req, res, next) => {
  console.log(req.method + " " + req.path);
  next();
});

app.use(express.static("public"));
app.use(express.json());

app.listen(3000, (error) => {
  if (error) {
    console.log("Could not start: " + error.message);
    return;
  }
  console.log("Server listening on port 3000");
});
