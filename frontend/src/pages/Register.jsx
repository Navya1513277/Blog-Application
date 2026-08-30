import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import toast from "react-hot-toast";

import Navbar from "../components/Navbar";
import ConfirmModal from "../components/ConfirmModal";

import {
  getUsers,
  saveUsers,
} from "../services/api";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showSuccess, setShowSuccess] =
    useState(false);

  const handleRegister = (e) => {
    e.preventDefault();

    const users = getUsers();

    const exists = users.some(
      (user) =>
        user.email.toLowerCase() ===
        email.trim().toLowerCase()
    );

    if (exists) {
      toast.error("Email already registered");
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.trim(),
      password,
      bio: "",
      profileImage: "",
    };

    saveUsers([...users, newUser]);

    setShowSuccess(true);
  };

  return (
    <>
      <Navbar />

      <main className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-page px-5 py-10">

        <form
          onSubmit={handleRegister}
          className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-lg"
        >

          <h1 className="text-3xl font-bold text-slate-800">
            Create Account
          </h1>

          <p className="mb-7 mt-2 text-slate-500">
            Create your account and start sharing your stories.
          </p>

          <label className="form-label">
            Name
          </label>

          <input
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="form-input mb-5"
            placeholder="Your name"
            required
          />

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
            placeholder="Create password"
            required
          />

          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Register
          </button>

          <p className="mt-5 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-blue-600 hover:underline"
            >
              Login
            </Link>
          </p>

        </form>
      </main>

      <ConfirmModal
        open={showSuccess}
        title="Registration Successful"
        message="Registration successful! Please login to continue."
        confirmText="OK"
        cancelText="Cancel"
        onConfirm={() => {
          setShowSuccess(false);
          navigate("/login");
        }}
        onCancel={() =>
          setShowSuccess(false)
        }
      />
    </>
  );
}