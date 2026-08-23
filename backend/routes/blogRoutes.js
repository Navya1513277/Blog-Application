const express = require("express");

const {
  getBlogs,
  createBlog,
} = require("../controllers/blogController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Public
router.get("/", getBlogs);

// Protected
router.post("/", protect, createBlog);

module.exports = router;