const express = require("express");
const jwt = require("jsonwebtoken");
const { SECRET } = require("../middleware/auth");

const router = express.Router();

const USER = {
  username: process.env.AUTH_USER,
  password: process.env.AUTH_PASS,
};

// POST /auth/login
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (username !== USER.username || password !== USER.password) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  const payload = { username };
  const token = jwt.sign(payload, SECRET, { expiresIn: "1h" });
  res.json({ token });
});

module.exports = router;
