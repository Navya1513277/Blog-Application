import {
  useEffect,
  useState,
} from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

import {
  getBlogs,
  getCurrentUser,
} from "../services/api";

export default function BlogOverview() {
  const [blogs, setBlogs] =
    useState([]);

  const user = getCurrentUser();

  useEffect(() => {
    const allBlogs = getBlogs();

    setBlogs(
      allBlogs.filter(
        (blog) =>
          blog.authorId === user?.id
      )
    );
  }, []);

  const chartData = blogs.map(
    (blog) => ({
      name:
        blog.title.length > 14
          ? blog.title.substring(0, 14) +
            "..."
          : blog.title,
      views: blog.views || 0,
    })
  );

  const colors = [
    "#eab308",
    "#ef4444",
    "#2563eb",
    "#16a34a",
  ];

  const totalViews = blogs.reduce(
    (sum, blog) =>
      sum + (blog.views || 0),
    0
  );

  const totalLikes = blogs.reduce(
    (sum, blog) =>
      sum + (blog.likes || 0),
    0
  );

  return (
    <div className="min-h-full bg-page px-5 py-8 sm:px-8 lg:px-10">

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Blog Overview
        </h1>

        <p className="mt-1 text-slate-500">
          View your blog performance and statistics.
        </p>
      </div>

      {/* Stats */}
      <div className="mb-8 grid gap-5 sm:grid-cols-3">

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Total Blogs
          </p>

          <p className="mt-2 text-3xl font-bold text-blue-600">
            {blogs.length}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Total Views
          </p>

          <p className="mt-2 text-3xl font-bold text-green-600">
            {totalViews}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Total Likes
          </p>

          <p className="mt-2 text-3xl font-bold text-red-500">
            {totalLikes}
          </p>
        </div>

      </div>

      {/* Chart */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

        <h2 className="mb-6 text-xl font-bold text-slate-800">
          Blog Views
        </h2>

        {chartData.length === 0 ? (
          <div className="flex h-80 items-center justify-center text-slate-400">
            No blog data available yet.
          </div>
        ) : (
          <div className="h-80 w-full">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <BarChart
                data={chartData}
                margin={{
                  top: 10,
                  right: 20,
                  left: 0,
                  bottom: 10,
                }}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis dataKey="name" />

                <YAxis allowDecimals={false} />

                <Tooltip />

                <Bar
                  dataKey="views"
                  radius={[6, 6, 0, 0]}
                >
                  {chartData.map(
                    (_, index) => (
                      <Cell
                        key={index}
                        fill={
                          colors[
                            index %
                              colors.length
                          ]
                        }
                      />
                    )
                  )}
                </Bar>

              </BarChart>
            </ResponsiveContainer>

          </div>
        )}

      </div>

    </div>
  );
}