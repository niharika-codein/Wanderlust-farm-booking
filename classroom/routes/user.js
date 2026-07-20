const express = require("express");
const router = express.Router();

// Example route: Get all users
router.get("/", (req, res) => {
  res.send("All users listed here");
});

// Example route: Create a new user
router.post("/", (req, res) => {
  res.send("New user created!");
});

module.exports = router;