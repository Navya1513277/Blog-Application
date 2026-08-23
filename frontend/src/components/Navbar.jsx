import { Link } from "react-router-dom";
import { PenLine, LogIn, UserPlus } from "lucide-react";

function Navbar() {
  const token = localStorage.getItem("token");

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-purple-700"
        >
          <PenLine size={24} />
          My Blog
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/" className="text-gray-700 hover:text-purple-600">
            Home
          </Link>

          <Link to="/create" className="text-gray-700 hover:text-purple-600">
            Create Blog
          </Link>

          {token && (
            <Link
              to="/dashboard"
              className="text-gray-700 hover:text-purple-600"
            >
              Dashboard
            </Link>
          )}

          {!token && (
            <>
              <Link
                to="/login"
                className="text-gray-700 hover:text-purple-600"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-white"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;