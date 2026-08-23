import { useEffect, useState } from "react";
import { Plus, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../services/api";
import BlogCard from "../components/BlogCard";

function DashboardPosts() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        const response = await api.get("/blogs");
        setBlogs(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    loadBlogs();
  }, []);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-purple-600">
            DASHBOARD
          </p>

          <h1 className="text-3xl font-bold">
            My Blog Posts
          </h1>

          <p className="mt-1 text-gray-500">
            Manage and view your published blogs.
          </p>
        </div>

        <Link
          to="/create"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 font-semibold text-white shadow-lg"
        >
          <Plus size={18} />
          Add New Blog
        </Link>
      </div>

      <div className="mb-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl bg-gradient-to-r from-blue-500 to-blue-700 p-6 text-white shadow-lg">
          <FileText size={28} />
          <p className="mt-4 text-sm text-blue-100">
            Total Blogs
          </p>
          <h2 className="text-4xl font-bold">
            {blogs.length}
          </h2>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {blogs.map((blog) => (
          <BlogCard key={blog._id} blog={blog} />
        ))}
      </div>

      {blogs.length === 0 && (
        <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
          <FileText className="mx-auto text-gray-400" size={40} />
          <p className="mt-4 text-gray-500">
            You haven't created any blogs yet.
          </p>
        </div>
      )}
    </div>
  );
}

export default DashboardPosts;