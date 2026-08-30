import { useEffect, useState } from "react";

import {
  ArrowLeft,
  Plus,
} from "lucide-react";

import {
  useNavigate,
} from "react-router-dom";

import toast from "react-hot-toast";

import BlogCard from "../components/BlogCard";
import ConfirmModal from "../components/ConfirmModal";

import {
  deleteBlog,
  getBlogs,
  getCurrentUser,
} from "../services/api";

export default function DashboardPosts() {
  const navigate = useNavigate();

  const [blogs, setBlogs] =
    useState([]);

  const [deleteTarget, setDeleteTarget] =
    useState(null);

  const user = getCurrentUser();

  const loadBlogs = () => {
    const allBlogs = getBlogs();

    setBlogs(
      allBlogs.filter(
        (blog) =>
          blog.authorId === user?.id
      )
    );
  };

  useEffect(() => {
    loadBlogs();

    const update = () => {
      loadBlogs();
    };

    window.addEventListener(
      "blogsChanged",
      update
    );

    return () => {
      window.removeEventListener(
        "blogsChanged",
        update
      );
    };
  }, []);

  const handleDelete = () => {
    if (!deleteTarget) {
      return;
    }

    deleteBlog(deleteTarget.id);

    setDeleteTarget(null);

    toast.success(
      "Blog deleted successfully!"
    );
  };

  return (
    <div className="min-h-full bg-page px-5 py-8 sm:px-8 lg:px-10">

      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            My Blogs
          </h1>

          <p className="mt-1 text-slate-500">
            Manage the blogs you have published.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">

          {/* BLACK */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <ArrowLeft size={17} />
            Back to Home
          </button>

          {/* GREEN */}
          <button
            onClick={() =>
              navigate("/create-blog")
            }
            className="flex items-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
          >
            <Plus size={18} />
            New Blog
          </button>

        </div>

      </div>

      {blogs.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">

          <h2 className="text-xl font-bold text-slate-700">
            You haven't published any blogs yet.
          </h2>

          <p className="mt-2 text-slate-500">
            Create your first blog and share your ideas.
          </p>

          <button
            onClick={() =>
              navigate("/create-blog")
            }
            className="mt-5 rounded-lg bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
          >
            Create Your First Blog
          </button>

        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">

          {blogs.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
              onEdit={(id) =>
                navigate(`/edit-blog/${id}`)
              }
              onDelete={(item) =>
                setDeleteTarget(item)
              }
            />
          ))}

        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Blog?"
        message="Are you sure you want to delete this blog?"
        confirmText="Delete"
        cancelText="Cancel"
        confirmClass="bg-red-600 hover:bg-red-700"
        onConfirm={handleDelete}
        onCancel={() =>
          setDeleteTarget(null)
        }
      />

    </div>
  );
}