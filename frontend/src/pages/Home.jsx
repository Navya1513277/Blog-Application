import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import BlogCard from "../components/BlogCard";

import {
  getBlogs,
  getCurrentUser,
} from "../services/api";

export default function Home() {
  const [blogs, setBlogs] = useState([]);

  const loadBlogs = () => {
    setBlogs(getBlogs());
  };

  useEffect(() => {
    loadBlogs();

    const updateBlogs = () => {
      loadBlogs();
    };

    window.addEventListener(
      "blogsChanged",
      updateBlogs
    );

    return () => {
      window.removeEventListener(
        "blogsChanged",
        updateBlogs
      );
    };
  }, []);

  const user = getCurrentUser();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-page">

        {/* Hero */}
        <section className="bg-gradient-to-r from-purple-700 via-blue-700 to-blue-600 px-5 py-20 text-white">

          <div className="mx-auto max-w-4xl text-center">

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
              Welcome to My Blog
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-blue-50 sm:text-lg">
              Discover interesting stories, ideas,
              experiences and knowledge shared by
              our blogging community.
            </p>

            <Link
              to={
                user
                  ? "/create-blog"
                  : "/login"
              }
              state={
                !user
                  ? {
                      from: "/create-blog",
                      message:
                        "Please login to create a blog",
                    }
                  : undefined
              }
              className="mt-8 inline-block rounded-lg bg-white px-7 py-3 font-bold text-blue-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Create New Blog
            </Link>

          </div>

        </section>

        {/* Blogs */}
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8">

          <div className="mb-8">

            <h2 className="text-2xl font-bold text-slate-800 sm:text-3xl">
              All Blog Posts
            </h2>

            <p className="mt-2 text-slate-500">
              Explore stories published by our community.
            </p>

          </div>

          {blogs.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">

              <h3 className="text-xl font-bold text-slate-700">
                No blogs published yet
              </h3>

              <p className="mt-2 text-slate-500">
                Be the first person to publish a blog.
              </p>

            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog) => (
                <BlogCard
                  key={blog.id}
                  blog={blog}
                />
              ))}
            </div>
          )}

        </section>

      </main>
    </>
  );
}