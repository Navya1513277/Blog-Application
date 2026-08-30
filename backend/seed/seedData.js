const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");

const User = require("../models/User");
const Blog = require("../models/Blog");

dotenv.config({
  path: require("path").join(
    __dirname,
    "../.env"
  ),
});

const seedData = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error(
        "MONGO_URI is missing from .env"
      );
    }

    await mongoose.connect(
      process.env.MONGO_URI
    );

    console.log("MongoDB connected");

    await Blog.deleteMany({});
    await User.deleteMany({});

    const password = await bcrypt.hash(
      "123456",
      10
    );

    const users = await User.insertMany([
      {
        username: "Navya",
        email: "navya@gmail.com",
        password,
        bio: "Passionate blogger and developer.",
      },
      {
        username: "Rahul",
        email: "rahul@gmail.com",
        password,
        bio: "Technology enthusiast.",
      },
    ]);

    await Blog.insertMany([
      {
        title: "Getting Started with React",
        content:
          "React is a powerful JavaScript library for building modern user interfaces.",
        author: users[0]._id,
        views: 120,
        likes: 35,
      },
      {
        title: "Understanding Node.js",
        content:
          "Node.js allows developers to build fast and scalable backend applications using JavaScript.",
        author: users[1]._id,
        views: 98,
        likes: 28,
      },
      {
        title: "MongoDB for Beginners",
        content:
          "MongoDB is a popular NoSQL database that stores data in flexible JSON-like documents.",
        author: users[0]._id,
        views: 150,
        likes: 42,
      },
    ]);

    console.log("✅ Seed data inserted successfully");

    await mongoose.connection.close();

    process.exit(0);
  } catch (error) {
    console.error(
      "❌ Seed error:",
      error.message
    );

    process.exit(1);
  }
};

seedData();