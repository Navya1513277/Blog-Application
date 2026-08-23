import { NavLink, useNavigate } from "react-router-dom";
import {
  FileText,
  BarChart3,
  User,
  LogOut,
  PenLine,
} from "lucide-react";

function Sidebar({ mobileOpen, setMobileOpen }) {
  const navigate = useNavigate();

  const menuItems = [
    {
      name: "My Blog Posts",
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

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col
        bg-gradient-to-b from-blue-700 via-indigo-700 to-purple-800
        text-white shadow-2xl transition-transform duration-300
        lg:translate-x-0
        ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center gap-2 border-b border-white/20 px-6 py-6">
          <PenLine size={26} />
          <span className="text-xl font-bold">My Blog</span>
        </div>

        <div className="px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-blue-200">
            Dashboard
          </p>

          <div className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-white text-purple-700 shadow-lg"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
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

        <div className="mt-auto border-t border-white/20 p-4">
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/90 hover:bg-white/10"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;