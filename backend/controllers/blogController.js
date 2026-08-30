const Blog = require("../models/Blog");

// =====================================
// CREATE BLOG
// =====================================

const createBlog = async (req, res) => {
  try {
    const {
      title,
      content,
    } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required",
      });
    }

    const blog = await Blog.create({
      title,
      content,
      author: req.user.id,
    });

    const populatedBlog = await Blog.findById(
      blog._id
    ).populate(
      "author",
      "username email profileImage"
    );

    res.status(201).json({
      success: true,
      message: "Blog published successfully!",
      blog: populatedBlog,
    });
  } catch (error) {
    console.error("Create blog error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create blog",
    });
  }
};

// =====================================
// GET ALL BLOGS
// =====================================

const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate(
        "author",
        "username email profileImage"
      )
      .sort({
        createdAt: -1,
      });

    res.json({
      success: true,
      count: blogs.length,
      blogs,
    });
  } catch (error) {
    console.error("Get blogs error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch blogs",
    });
  }
};

// =====================================
// GET SINGLE BLOG
// =====================================

const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(
      req.params.id
    ).populate(
      "author",
      "username email profileImage"
    );

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    res.json({
      success: true,
      blog,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch blog",
    });
  }
};

// =====================================
// GET MY BLOGS
// =====================================

const getMyBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({
      author: req.user.id,
    })
      .populate(
        "author",
        "username email profileImage"
      )
      .sort({
        createdAt: -1,
      });

    res.json({
      success: true,
      count: blogs.length,
      blogs,
    });
  } catch (error) {
    console.error("Get my blogs error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch your blogs",
    });
  }
};

// =====================================
// UPDATE BLOG
// =====================================

const updateBlog = async (req, res) => {
  try {
    const {
      title,
      content,
    } = req.body;

    const blog = await Blog.findById(
      req.params.id
    );

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    // Only owner can update
    if (
      blog.author.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You are not allowed to update this blog",
      });
    }

    if (title !== undefined) {
      blog.title = title;
    }

    if (content !== undefined) {
      blog.content = content;
    }

    await blog.save();

    const updatedBlog = await Blog.findById(
      blog._id
    ).populate(
      "author",
      "username email profileImage"
    );

    res.json({
      success: true,
      message: "Blog updated!",
      blog: updatedBlog,
    });
  } catch (error) {
    console.error("Update blog error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update blog",
    });
  }
};

// =====================================
// DELETE BLOG
// =====================================

const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(
      req.params.id
    );

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    // Only owner can delete
    if (
      blog.author.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You are not allowed to delete this blog",
      });
    }

    await Blog.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (error) {
    console.error("Delete blog error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete blog",
    });
  }
};

// =====================================
// LIKE BLOG
// =====================================

const likeBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(
      req.params.id
    );

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    blog.likes += 1;

    await blog.save();

    res.json({
      success: true,
      likes: blog.likes,
      message: "Blog liked",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to like blog",
    });
  }
};

// =====================================
// VIEW BLOG
// =====================================

const viewBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(
      req.params.id
    );

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    blog.views += 1;

    await blog.save();

    res.json({
      success: true,
      views: blog.views,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update views",
    });
  }
};

module.exports = {
  createBlog,
  getAllBlogs,
  getBlogById,
  getMyBlogs,
  updateBlog,
  deleteBlog,
  likeBlog,
  viewBlog,
};