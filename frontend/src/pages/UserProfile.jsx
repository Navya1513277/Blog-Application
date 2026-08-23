import { useNavigate } from "react-router-dom";
import { User, Mail, LogOut } from "lucide-react";

function UserProfile() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-semibold text-purple-600">
          ACCOUNT
        </p>

        <h1 className="text-3xl font-bold">
          User Profile
        </h1>
      </div>

      <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl bg-white shadow-sm">
        
        <div className="h-32 bg-gradient-to-r from-blue-600 to-purple-700" />

        <div className="-mt-14 px-6 pb-8 md:px-10">
          <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-blue-500 to-purple-600 text-4xl font-bold text-white shadow-lg">
            {user.username?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <h2 className="mt-5 text-2xl font-bold">
            {user.username || "User"}
          </h2>

          <div className="mt-6 space-y-5">
            <div className="flex items-center gap-4 rounded-xl bg-gray-50 p-4">
              <User className="text-purple-600" />
              <div>
                <p className="text-xs text-gray-500">
                  Name
                </p>
                <p className="font-medium">
                  {user.username || "User"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-xl bg-gray-50 p-4">
              <Mail className="text-purple-600" />
              <div>
                <p className="text-xs text-gray-500">
                  Email
                </p>
                <p className="font-medium">
                  {user.email || "Not available"}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-xs text-gray-500">
                Bio
              </p>

              <p className="mt-2 text-gray-700">
                Passionate blogger who enjoys sharing
                ideas, technology and experiences.
              </p>
            </div>
          </div>

          <button
            onClick={logout}
            className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-red-500 px-6 py-3 font-semibold text-white hover:bg-red-600"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;