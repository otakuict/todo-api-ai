const express = require("express");
const router = express.Router();
const todoService = require("../services/todoService");

// GET /todos
router.get("/", (req, res) => {
  try {
    const todos = todoService.getAllTodos();
    res.json(todos);
  } catch (err) {
    console.error("Error in GET /todos:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// GET /todos/:id
router.get("/:id", (req, res) => {
  try {
    const todo = todoService.getTodoById(Number(req.params.id));
    if (!todo) return res.status(404).json({ error: "Not found" });
    res.json(todo);
  } catch (err) {
    console.error(`Error in GET /todos/${req.params.id}:`, err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// POST /todos
router.post("/", (req, res) => {
  try {
    const { title } = req.body;
    if (!title) return res.status(400).json({ error: "Title required" });
    const todo = todoService.createTodo(title);
    res.status(201).json(todo);
  } catch (err) {
    console.error("Error in POST /todos:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// PUT /todos/:id
router.put("/:id", (req, res) => {
  try {
    const updates = req.body;
    const todo = todoService.updateTodo(Number(req.params.id), updates);
    if (!todo) return res.status(404).json({ error: "Not found" });
    res.json(todo);
  } catch (err) {
    console.error(`Error in PUT /todos/${req.params.id}:`, err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// DELETE /todos/:id
router.delete("/:id", (req, res) => {
  try {
    const deleted = todoService.deleteTodo(Number(req.params.id));
    if (!deleted) return res.status(404).json({ error: "Not found" });
    res.json({ success: true });
  } catch (err) {
    console.error(`Error in DELETE /todos/${req.params.id}:`, err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
