import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function CreateBlog() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    content: "",
  });

  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/blogs", form);

      setMessage("Blog published successfully!");

      setForm({
        title: "",
        content: "",
      });

      setTimeout(() => {
        navigate("/dashboard/posts");
      }, 1000);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to create blog"
      );
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-blue-50 to-purple-100 px-5 py-12">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-xl md:p-10">
        
        <h1 className="mb-2 text-3xl font-bold">
          Create New Blog
        </h1>

        <p className="mb-8 text-gray-500">
          Share something interesting with the world.
        </p>

        {message && (
          <div className="mb-5 rounded-xl bg-green-50 p-3 text-green-700">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label className="mb-2 block font-medium">
            Title
          </label>

          <input
            required
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value,
              })
            }
            placeholder="Write your blog title here..."
            className="mb-6 w-full rounded-xl border px-4 py-3 outline-none focus:border-purple-500"
          />

          <label className="mb-2 block font-medium">
            Content
          </label>

          <textarea
            required
            rows="10"
            value={form.content}
            onChange={(e) =>
              setForm({
                ...form,
                content: e.target.value,
              })
            }
            placeholder="Write your blog content here..."
            className="mb-6 w-full resize-none rounded-xl border px-4 py-3 outline-none focus:border-purple-500"
          />

          <button className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 py-3 font-semibold text-white shadow-lg">
            Publish Blog
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateBlog;