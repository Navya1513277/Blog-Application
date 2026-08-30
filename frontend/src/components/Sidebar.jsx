import {
  FileText,
  BarChart3,
  User,
  LogOut,
} from "lucide-react";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  logoutUser,
} from "../services/api";

export default function Sidebar({
  closeSidebar,
}) {
  const navigate = useNavigate();

  const links = [
    {
      name: "My Blogs",
      path: "/dashboard/posts",
      icon: FileText,
    },
    {
      name: "Blog Overview",
      path: "/dashboard/overview",
      icon: BarChart3,
    },
    {
      name: "User Profile",
      path: "/dashboard/profile",
      icon: User,
    },
  ];

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  return (
    <aside className="flex min-h-[calc(100vh-64px)] w-64 flex-col bg-blue-700 text-white">

      <div className="border-b border-blue-500 px-5 py-5">
        <h2 className="text-xl font-bold">
          Dashboard
        </h2>
      </div>

      <div className="flex-1 px-3 py-5">

        <div className="space-y-2">
          {links.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? "bg-white text-blue-700"
                      : "text-white hover:bg-blue-600"
                  }`
                }
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            );
          })}
        </div>

      </div>

      <div className="border-t border-blue-500 p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>

    </aside>
  );
}