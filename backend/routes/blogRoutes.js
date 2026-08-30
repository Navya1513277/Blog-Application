const express = require("express");

const {
  createBlog,
  getAllBlogs,
  getBlogById,
  getMyBlogs,
  updateBlog,
  deleteBlog,
  likeBlog,
  viewBlog,
} = require("../controllers/blogController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// =====================================
// PUBLIC ROUTES
// =====================================

router.get("/", getAllBlogs);

router.get("/:id", getBlogById);

// =====================================
// PROTECTED ROUTES
// =====================================

// Create
router.post(
  "/",
  authMiddleware,
  createBlog
);

// My blogs
router.get(
  "/user/my",
  authMiddleware,
  getMyBlogs
);

// Update
router.put(
  "/:id",
  authMiddleware,
  updateBlog
);

// Delete
router.delete(
  "/:id",
  authMiddleware,
  deleteBlog
);

// Like
router.patch(
  "/:id/like",
  authMiddleware,
  likeBlog
);

// View
router.patch(
  "/:id/view",
  viewBlog
);

module.exports = router;