import { Outlet } from "react-router-dom";
import Sidebar from "../component/layout/Sidebar";

export default function UserLayout() {
  return (
    <div className="min-h-screen bg-[#101713] text-white">
      <Sidebar />

      <main className="min-h-screen md:ml-64">
        <Outlet />
      </main>
    </div>
  );
}