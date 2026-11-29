
import express from "express";

const app = express();

// 1. Read JSON data from requests
app.use(express.json());

// 2. Home route
app.get("/", (req, res) => {
  res.send("Hello from my server!");
});

// 3. About route
app.get("/about", (req, res) => {
  res.send("This is my first Express server.");
});

// 4. GET tasks route
app.get("/tasks", (req, res) => {
  res.json([
    { title: "Setup Express server", done: true },
    { title: "Create about route", done: false },
    { title: "Create tasks route", done: false }
  ]);
});

// 5. POST tasks route
app.post("/tasks", (req, res) => {
  console.log("New task:", req.body);

  res.status(201).json(req.body);
});

// 6. Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
