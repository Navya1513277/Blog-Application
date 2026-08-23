const Blog = require("../models/Blog");

// GET /api/blogs
const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate("author", "username email")
      .sort({ createdAt: -1 });

    res.json(blogs);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Unable to fetch blogs",
    });
  }
};

// POST /api/blogs
const createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required",
      });
    }

    const blog = await Blog.create({
      title,
      content,
      author: req.userId,
    });

    const populatedBlog = await blog.populate(
      "author",
      "username email"
    );

    res.status(201).json(populatedBlog);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Unable to create blog",
    });
  }
};

module.exports = {
  getBlogs,
  createBlog,
};