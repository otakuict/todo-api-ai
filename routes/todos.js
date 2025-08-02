const express = require("express");
const router = express.Router();
const todoService = require("../services/todoService");

// GET /todos
router.get("/", (req, res) => {
  res.json(todoService.getAllTodos());
});

// GET /todos/:id
router.get("/:id", (req, res) => {
  const todo = todoService.getTodoById(Number(req.params.id));
  if (!todo) return res.status(404).json({ error: "Not found" });
  res.json(todo);
});

// POST /todos
router.post("/", (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "Title required" });
  const todo = todoService.createTodo(title);
  res.status(201).json(todo);
});

// PUT /todos/:id
router.put("/:id", (req, res) => {
  const updates = req.body;
  const todo = todoService.updateTodo(Number(req.params.id), updates);
  if (!todo) return res.status(404).json({ error: "Not found" });
  res.json(todo);
});

// DELETE /todos/:id
router.delete("/:id", (req, res) => {
  const deleted = todoService.deleteTodo(Number(req.params.id));
  if (!deleted) return res.status(404).json({ error: "Not found" });
  res.json({ success: true });
});

module.exports = router;
