
import { Outlet } from "react-router-dom";
import Sidebar from "../component/layout/Sidebar";

export default function UserLayout() {
  return (
    <div className="min-h-screen bg-[#101713] text-white">
      <Sidebar />

      <main className="min-h-screen w-full pt-16 md:ml-64 md:w-[calc(100%-16rem)] md:pt-0">
        <Outlet />
      </main>
    </div>
  );
}
