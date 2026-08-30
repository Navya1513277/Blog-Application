import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-page">

      <Navbar />

      <div className="flex min-h-[calc(100vh-64px)]">

        <div className="hidden md:block">
          <Sidebar />
        </div>

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>

      </div>

    </div>
  );
}