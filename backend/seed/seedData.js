const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

const User = require("../models/User");
const Blog = require("../models/Blog");

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await User.deleteMany({});
    await Blog.deleteMany({});

    const password = await bcrypt.hash(
      "password123",
      10
    );

    const user = await User.create({
      username: "Navya",
      email: "navya@example.com",
      password,
    });

    await Blog.insertMany([
      {
        title: "Getting Started with Node.js",
        content:
          "Node.js is a JavaScript runtime that allows us to build fast and scalable backend applications.",
        author: user._id,
        views: 320,
        likes: 28,
      },

      {
        title: "Why REST APIs Are Important",
        content:
          "REST APIs allow frontend applications to communicate with backend services in a simple and reliable way.",
        author: user._id,
        views: 450,
        likes: 35,
      },

      {
        title: "Express.js for Beginners",
        content:
          "Express.js is a lightweight Node.js framework that makes building APIs easier.",
        author: user._id,
        views: 180,
        likes: 15,
      },
    ]);

    console.log("Demo data inserted successfully");

    console.log("\nDemo Login:");
    console.log("Email: navya@example.com");
    console.log("Password: password123");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();