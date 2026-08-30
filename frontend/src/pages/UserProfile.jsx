import {
  useEffect,
  useState,
} from "react";

import {
  UserCircle,
  Camera,
  Save,
} from "lucide-react";

import {
  useNavigate,
} from "react-router-dom";

import toast from "react-hot-toast";

import Navbar from "../components/Navbar";

import {
  getCurrentUser,
  getUsers,
  saveUsers,
  setCurrentUser,
  logoutUser,
} from "../services/api";

export default function UserProfile() {
  const navigate = useNavigate();

  const currentUser =
    getCurrentUser();

  const [name, setName] = useState(
    currentUser?.name || ""
  );

  const [email, setEmail] = useState(
    currentUser?.email || ""
  );

  const [bio, setBio] = useState(
    currentUser?.bio || ""
  );

  const [profileImage, setProfileImage] =
    useState(
      currentUser?.profileImage || ""
    );

  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
    }
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setProfileImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();

    const users = getUsers();

    const updatedUser = {
      ...currentUser,
      name: name.trim(),
      email: email.trim(),
      bio,
      profileImage,
    };

    const updatedUsers =
      users.map((user) =>
        user.id === currentUser.id
          ? updatedUser
          : user
      );

    saveUsers(updatedUsers);
    setCurrentUser(updatedUser);

    toast.success(
      "Profile updated successfully!"
    );
  };

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  if (!currentUser) {
    return null;
  }

  return (
    <>
      <Navbar />

      <main className="min-h-[calc(100vh-64px)] bg-page px-5 py-10">

        <div className="mx-auto max-w-3xl">

          <h1 className="mb-7 text-3xl font-bold text-slate-800">
            User Profile
          </h1>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

            {/* Profile Image */}
            <div className="mb-8 flex justify-center">

              <label className="relative cursor-pointer">

                <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-blue-50 text-blue-600 ring-4 ring-blue-100">

                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <UserCircle size={65} />
                  )}

                </div>

                <div className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white shadow-md">
                  <Camera size={17} />
                </div>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />

              </label>

            </div>

            <form onSubmit={handleSave}>

              <label className="form-label">
                Username
              </label>

              <input
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                className="form-input mb-5"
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
                required
              />

              <label className="form-label">
                Bio
              </label>

              <textarea
                value={bio}
                onChange={(e) =>
                  setBio(e.target.value)
                }
                className="form-textarea min-h-[130px]"
                placeholder="Tell something about yourself..."
              />

              <div className="mt-6 flex flex-wrap gap-3">

                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  <Save size={18} />
                  Save Profile
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
                >
                  Logout
                </button>

              </div>

            </form>

          </div>

        </div>

      </main>
    </>
  );
}