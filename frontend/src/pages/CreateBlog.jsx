import { useEffect, useRef, useState } from "react";

import {
  ImagePlus,
  Minus,
  Plus,
} from "lucide-react";

import {
  useNavigate,
} from "react-router-dom";

import toast from "react-hot-toast";

import Navbar from "../components/Navbar";

import {
  createBlog,
  getCurrentUser,
} from "../services/api";

export default function CreateBlog() {
  const navigate = useNavigate();

  const user = getCurrentUser();

  const [title, setTitle] = useState("");
  const [content, setContent] =
    useState("");

  const [image, setImage] =
    useState("");

  const [fontSize, setFontSize] =
    useState(17);

  const textareaRef = useRef(null);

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

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handlePublish = (e) => {
    e.preventDefault();

    if (!user) {
      navigate("/login");
      return;
    }

    if (!title.trim()) {
      toast.error("Please enter blog title");
      return;
    }

    if (!content.trim()) {
      toast.error("Please enter blog content");
      return;
    }

    createBlog({
      title: title.trim(),
      content: content.trim(),
      image,
      authorId: user.id,
      authorName: user.name,
      authorEmail: user.email,
    });

    toast.success(
      "Blog published successfully!"
    );

    navigate("/");
  };

  return (
    <>
      <Navbar />

      <main className="min-h-[calc(100vh-64px)] bg-page px-5 py-10">

        <div className="mx-auto max-w-4xl">

          <div className="mb-7">
            <h1 className="text-3xl font-bold text-slate-800">
              Create New Blog
            </h1>

            <p className="mt-2 text-slate-500">
              Share your thoughts, ideas and experiences.
            </p>
          </div>

          <form
            onSubmit={handlePublish}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >

            {/* Title */}
            <label className="form-label">
              Blog Title
            </label>

            <input
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              className="form-input mb-6"
              placeholder="Enter your blog title"
              required
            />

            {/* Image */}
            <label className="form-label">
              Blog Image
            </label>

            <label className="mb-6 flex h-48 w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 transition hover:border-blue-500 hover:bg-blue-50">

              {image ? (
                <img
                  src={image}
                  alt="Blog preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="text-center">

                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    <ImagePlus size={28} />
                  </div>

                  <p className="mt-3 font-semibold text-slate-700">
                    Choose an image
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    Click the + icon area to upload
                  </p>

                </div>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />

            </label>

            {/* Font controls */}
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
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200"
                  title="Decrease font size"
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
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200"
                  title="Increase font size"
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
              className="form-textarea min-h-[200px]"
              placeholder="Write your blog content here..."
              required
            />

            {/* Publish */}
            <button
              type="submit"
              className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Publish Blog
            </button>

          </form>

        </div>

      </main>
    </>
  );
}