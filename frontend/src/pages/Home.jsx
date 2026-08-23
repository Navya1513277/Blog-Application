import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import api from "../services/api";
import BlogCard from "../components/BlogCard";

function Home() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await api.get("/blogs");
        setBlogs(response.data);
      } catch (error) {
        console.error("Unable to load blogs:", error);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-800 px-6 py-20 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-5 flex justify-center">
            <span className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm backdrop-blur">
              <Sparkles size={16} />
              Share your thoughts
            </span>
          </div>

          <h1 className="text-4xl font-extrabold md:text-6xl">
            Welcome to{" "}
            <span className="text-blue-200">My Blog</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-blue-100">
            A simple and beautiful place to write, share and discover
            interesting ideas.
          </p>

          <Link
            to="/create"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-purple-700 shadow-lg transition hover:scale-105"
          >
            Create New Blog
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <h2 className="mb-7 text-2xl font-bold">
          All Blog Posts
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>

        {blogs.length === 0 && (
          <p className="text-gray-500">
            No blogs available yet.
          </p>
        )}
      </section>
    </div>
  );
}

export default Home;