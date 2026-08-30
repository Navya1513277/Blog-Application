import {
  Eye,
  Heart,
  UserCircle,
  Pencil,
  Trash2,
} from "lucide-react";

import {
  getBlogs,
  updateBlog,
} from "../services/api";

import { useState } from "react";

export default function BlogCard({
  blog,
  onEdit,
  onDelete,
}) {
  const [likes, setLikes] = useState(
    blog.likes || 0
  );

  const handleLike = () => {
    const newLikes = likes + 1;

    setLikes(newLikes);

    updateBlog(blog.id, {
      likes: newLikes,
    });
  };

  const date = new Date(blog.createdAt);

  const formattedDate =
    date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const formattedTime =
    date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

      {blog.image ? (
        <img
          src={blog.image}
          alt={blog.title}
          className="h-52 w-full object-cover"
        />
      ) : (
        <div className="flex h-52 items-center justify-center bg-slate-100 text-slate-400">
          No Image
        </div>
      )}

      <div className="p-5">

        <h2 className="line-clamp-2 text-xl font-bold text-slate-800">
          {blog.title}
        </h2>

        <p className="mt-3 line-clamp-3 whitespace-pre-line text-sm leading-6 text-slate-500">
          {blog.content}
        </p>

        <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-blue-600">
          <UserCircle size={17} />
          by {blog.authorName}
        </div>

        <div className="mt-4 border-t border-slate-200 pt-4">

          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">

            <span>
              {formattedDate}
            </span>

            <span>
              {formattedTime}
            </span>

          </div>

          <div className="mt-3 flex items-center justify-between">

            <div className="flex items-center gap-4 text-sm text-slate-500">

              <span className="flex items-center gap-1">
                <Eye size={17} />
                {blog.views || 0}
              </span>

              <button
                onClick={handleLike}
                className="flex items-center gap-1 transition hover:text-red-500"
              >
                <Heart
                  size={17}
                  className={
                    likes > (blog.likes || 0)
                      ? "fill-red-500 text-red-500"
                      : ""
                  }
                />
                {likes}
              </button>

            </div>

          </div>

        </div>

        {onEdit && onDelete && (
          <div className="mt-5 flex gap-3">

            <button
              onClick={() => onEdit(blog.id)}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-purple-600 px-3 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
            >
              <Pencil size={16} />
              Edit
            </button>

            <button
              onClick={() => onDelete(blog)}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-3 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
            >
              <Trash2 size={16} />
              Delete
            </button>

          </div>
        )}

      </div>

    </article>
  );
}