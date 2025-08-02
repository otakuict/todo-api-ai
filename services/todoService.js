// Fake in-memory "database"
let todos = [];
let idCounter = 1;

function getAllTodos() {
  return todos;
}

function getTodoById(id) {
  return todos.find((todo) => todo.id === id);
}

function createTodo(title) {
  const todo = { id: idCounter++, title, completed: false };
  todos.push(todo);
  return todo;
}

function updateTodo(id, updates) {
  const todo = todos.find((t) => t.id === id);
  if (!todo) return null;
  Object.assign(todo, updates);
  return todo;
}

function deleteTodo(id) {
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return false;
  todos.splice(index, 1);
  return true;
}

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
};
