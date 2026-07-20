const express = require("express");
const router = express.Router();

// Example route: Get all posts
router.get("/", (req, res) => {
  res.send("All posts listed here");
});

// Example route: Add a new post
router.post("/", (req, res) => {
  res.send("Post added successfully!");
});

module.exports = router;