import { Eye, Calendar, Heart } from "lucide-react";

function BlogCard({ blog }) {
  return (
    <article className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      
      <div className="mb-4 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" />

      <h3 className="mb-2 text-xl font-bold text-gray-900">
        {blog.title}
      </h3>

      <p className="mb-5 line-clamp-3 text-sm leading-6 text-gray-600">
        {blog.content}
      </p>

      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
        <span className="flex items-center gap-1">
          <Calendar size={15} />
          {new Date(blog.createdAt).toLocaleDateString()}
        </span>

        <span className="flex items-center gap-1">
          <Eye size={15} />
          {blog.views || 0}
        </span>

        <span className="flex items-center gap-1">
          <Heart size={15} />
          {blog.likes || 0}
        </span>
      </div>

      {blog.author && (
        <p className="mt-4 border-t pt-3 text-xs text-gray-500">
          By {blog.author.username}
        </p>
      )}
    </article>
  );
}

export default BlogCard;