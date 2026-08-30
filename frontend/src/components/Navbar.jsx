import {
  Home,
  LayoutDashboard,
  PenLine,
  LogIn,
  UserPlus,
  UserCircle,
  Menu,
  X,
} from "lucide-react";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useEffect, useState } from "react";
import { getCurrentUser } from "../services/api";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(
    getCurrentUser()
  );

  const [mobileOpen, setMobileOpen] =
    useState(false);

  useEffect(() => {
    const updateUser = () => {
      setUser(getCurrentUser());
    };

    window.addEventListener(
      "userChanged",
      updateUser
    );

    return () => {
      window.removeEventListener(
        "userChanged",
        updateUser
      );
    };
  }, []);

  const handleCreateBlog = () => {
    setMobileOpen(false);

    if (!user) {
      navigate("/login", {
        state: {
          from: "/create-blog",
          message:
            "Please login to create a blog",
        },
      });

      return;
    }

    navigate("/create-blog");
  };

  const closeMobile = () => {
    setMobileOpen(false);
  };

  const linkClass = (path) => {
    const active =
      location.pathname === path;

    return `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
      active
        ? "bg-blue-50 text-blue-600"
        : "text-slate-600 hover:bg-slate-100 hover:text-blue-600"
    }`;
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-end px-4 sm:px-6 lg:px-8">

        {/* Desktop */}
        <div className="hidden items-center gap-1 md:flex">

          <Link
            to="/"
            className={linkClass("/")}
          >
            <Home size={17} />
            Home
          </Link>

          <Link
            to="/dashboard"
            className={linkClass("/dashboard")}
          >
            <LayoutDashboard size={17} />
            Dashboard
          </Link>

          <button
            onClick={handleCreateBlog}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-blue-600"
          >
            <PenLine size={17} />
            Create Blog
          </button>

          <Link
            to="/login"
            className={linkClass("/login")}
          >
            <LogIn size={17} />
            Login
          </Link>

          {!user ? (
            <Link
              to="/register"
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <UserPlus size={17} />
              Register
            </Link>
          ) : (
            <button
              onClick={() =>
                navigate("/dashboard/profile")
              }
              className="ml-1 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-blue-600 text-white">
                {user.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserCircle size={21} />
                )}
              </div>

              <span className="max-w-24 truncate">
                {user.name}
              </span>
            </button>
          )}

        </div>

        {/* Mobile Button */}
        <button
          onClick={() =>
            setMobileOpen(!mobileOpen)
          }
          className="rounded-lg p-2 text-slate-700 md:hidden"
        >
          {mobileOpen ? (
            <X size={23} />
          ) : (
            <Menu size={23} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">

            <Link
              to="/"
              onClick={closeMobile}
              className={linkClass("/")}
            >
              <Home size={17} />
              Home
            </Link>

            <Link
              to="/dashboard"
              onClick={closeMobile}
              className={linkClass("/dashboard")}
            >
              <LayoutDashboard size={17} />
              Dashboard
            </Link>

            <button
              onClick={handleCreateBlog}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-blue-600"
            >
              <PenLine size={17} />
              Create Blog
            </button>

            <Link
              to="/login"
              onClick={closeMobile}
              className={linkClass("/login")}
            >
              <LogIn size={17} />
              Login
            </Link>

            {!user ? (
              <Link
                to="/register"
                onClick={closeMobile}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white"
              >
                <UserPlus size={17} />
                Register
              </Link>
            ) : (
              <button
                onClick={() => {
                  closeMobile();
                  navigate("/dashboard/profile");
                }}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-700 hover:bg-blue-50"
              >
                <UserCircle size={18} />
                {user.name}
              </button>
            )}

          </div>
        </div>
      )}
    </nav>
  );
}