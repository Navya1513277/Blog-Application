import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", views: 120 },
  { month: "Feb", views: 180 },
  { month: "Mar", views: 240 },
  { month: "Apr", views: 310 },
  { month: "May", views: 420 },
  { month: "Jun", views: 380 },
  { month: "Jul", views: 520 },
  { month: "Aug", views: 650 },
];

function BlogOverview() {
  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-semibold text-purple-600">
          ANALYTICS
        </p>

        <h1 className="text-3xl font-bold">
          Blog Overview
        </h1>

        <p className="mt-1 text-gray-500">
          Track how your blog is performing.
        </p>
      </div>

      <div className="rounded-3xl bg-white p-5 shadow-sm md:p-8">
        <h2 className="mb-6 text-xl font-bold">
          Blog Views Per Month
        </h2>

        <div className="h-[450px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="views"
                fill="#6366f1"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default BlogOverview;