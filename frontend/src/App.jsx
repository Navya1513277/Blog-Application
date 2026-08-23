import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./layouts/DashboardLayout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateBlog from "./pages/CreateBlog";
import DashboardPosts from "./pages/DashboardPosts";
import BlogOverview from "./pages/BlogOverview";
import UserProfile from "./pages/UserProfile";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public pages */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Home />
            </>
          }
        />

        <Route
          path="/login"
          element={
            <>
              <Navbar />
              <Login />
            </>
          }
        />

        <Route
          path="/register"
          element={
            <>
              <Navbar />
              <Register />
            </>
          }
        />

        <Route
          path="/create"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <CreateBlog />
              </>
            </ProtectedRoute>
          }
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={
              <Navigate
                to="/dashboard/posts"
                replace
              />
            }
          />

          <Route
            path="posts"
            element={<DashboardPosts />}
          />

          <Route
            path="overview"
            element={<BlogOverview />}
          />

          <Route
            path="profile"
            element={<UserProfile />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;