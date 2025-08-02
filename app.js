require("dotenv").config();
const express = require("express");
const todosRouter = require("./routes/todos");
const authRouter = require("./routes/auth");
const { authenticateToken } = require("./middleware/auth");

const app = express();
app.use(express.json());

app.use("/auth", authRouter);
app.use("/todos", authenticateToken, todosRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
