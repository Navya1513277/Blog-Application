import { useState } from "react";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import toast from "react-hot-toast";

import Navbar from "../components/Navbar";
import ConfirmModal from "../components/ConfirmModal";

import {
  getUsers,
  setCurrentUser,
} from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const [showRegisterMessage, setShowRegisterMessage] =
    useState(
      location.state?.message ===
        "Please register first, then login!"
    );

  const [showLoginSuccess, setShowLoginSuccess] =
    useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    const users = getUsers();

    if (users.length === 0) {
      setShowRegisterMessage(true);
      return;
    }

    const user = users.find(
      (item) =>
        item.email.toLowerCase() ===
          email.trim().toLowerCase() &&
        item.password === password
    );

    if (!user) {
      toast.error("Invalid email or password");
      return;
    }

    setCurrentUser(user);

    setShowLoginSuccess(true);
  };

  return (
    <>
      <Navbar />

      <main className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-page px-5 py-10">

        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-lg"
        >

          <h1 className="text-3xl font-bold text-slate-800">
            Welcome Back
          </h1>

          <p className="mb-7 mt-2 text-slate-500">
            Login to continue writing your blogs.
          </p>

          <label className="form-label">
            Email
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="form-input mb-5"
            placeholder="you@example.com"
            required
          />

          <label className="form-label">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="form-input"
            placeholder="••••••••"
            required
          />

          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Login
          </button>

          <p className="mt-5 text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-blue-600 hover:underline"
            >
              Register
            </Link>
          </p>

        </form>
      </main>

      {/* No registered users */}
      <ConfirmModal
        open={showRegisterMessage}
        title="Registration Required"
        message="Please register first, then login!"
        confirmText="OK"
        cancelText="Cancel"
        onConfirm={() => {
          setShowRegisterMessage(false);
          navigate("/register");
        }}
        onCancel={() =>
          setShowRegisterMessage(false)
        }
      />

      {/* Login success */}
      <ConfirmModal
        open={showLoginSuccess}
        title="Login Successful"
        message="Login successful! You can now create your blog."
        confirmText="OK"
        cancelText="Cancel"
        onConfirm={() => {
          setShowLoginSuccess(false);

          const destination =
            location.state?.from ||
            "/create-blog";

          navigate(destination, {
            replace: true,
          });
        }}
        onCancel={() =>
          setShowLoginSuccess(false)
        }
      />
    </>
  );
}