import { useEffect, useRef, useState } from "react";

import {
  ImagePlus,
  Minus,
  Plus,
} from "lucide-react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import toast from "react-hot-toast";

import Navbar from "../components/Navbar";

import {
  getBlogs,
  getCurrentUser,
  updateBlog,
} from "../services/api";

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = getCurrentUser();

  const [blog, setBlog] = useState(null);

  const [title, setTitle] = useState("");
  const [content, setContent] =
    useState("");
  const [image, setImage] = useState("");

  const [fontSize, setFontSize] =
    useState(17);

  const textareaRef = useRef(null);

  useEffect(() => {
    const blogs = getBlogs();

    const found = blogs.find(
      (item) => item.id === id
    );

    if (!found) {
      navigate("/dashboard/posts");
      return;
    }

    if (found.authorId !== user?.id) {
      toast.error(
        "You can edit only your own blogs"
      );
      navigate("/dashboard/posts");
      return;
    }

    setBlog(found);
    setTitle(found.title);
    setContent(found.content);
    setImage(found.image || "");
  }, [id]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height =
        "auto";

      textareaRef.current.style.height =
        textareaRef.current.scrollHeight +
        "px";
    }
  }, [content]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    updateBlog(id, {
      title: title.trim(),
      content: content.trim(),
      image,
    });

    toast.success(
      "Blog updated successfully!"
    );

    navigate("/dashboard/posts");
  };

  if (!blog) {
    return null;
  }

  return (
    <>
      <Navbar />

      <main className="min-h-[calc(100vh-64px)] bg-page px-5 py-10">

        <div className="mx-auto max-w-4xl">

          <h1 className="mb-7 text-3xl font-bold text-slate-800">
            Edit Blog
          </h1>

          <form
            onSubmit={handleUpdate}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >

            <label className="form-label">
              Blog Title
            </label>

            <input
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              className="form-input mb-6"
              required
            />

            <label className="form-label">
              Blog Image
            </label>

            <label className="mb-6 flex h-48 cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-slate-50">

              {image ? (
                <img
                  src={image}
                  alt="Blog"
                  className="h-full w-full object-cover"
                />
              ) : (
                <ImagePlus
                  size={35}
                  className="text-blue-600"
                />
              )}

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />

            </label>

            <div className="mb-3 flex items-center justify-between">

              <label className="form-label mb-0">
                Blog Content
              </label>

              <div className="flex items-center gap-2">

                <button
                  type="button"
                  onClick={() =>
                    setFontSize((size) =>
                      Math.max(12, size - 1)
                    )
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100"
                >
                  <Minus size={17} />
                </button>

                <span className="min-w-12 text-center text-sm font-semibold text-slate-500">
                  {fontSize}px
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setFontSize((size) =>
                      Math.min(30, size + 1)
                    )
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100"
                >
                  <Plus size={17} />
                </button>

              </div>

            </div>

            <textarea
              ref={textareaRef}
              value={content}
              onChange={(e) =>
                setContent(e.target.value)
              }
              style={{
                fontSize: `${fontSize}px`,
              }}
              className="form-textarea"
              required
            />

            <button
              type="submit"
              className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Update Blog
            </button>

          </form>

        </div>

      </main>
    </>
  );
}