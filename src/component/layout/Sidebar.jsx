
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  MessageSquare,
  MessagesSquare,
  Search,
  Heart,
  Clock,
  Sparkles,
  UserRound,
  Settings,
  LogOut,
  Menu,
  X,
  Smartphone,
  ChevronRight,
  Loader2,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const navigate = useNavigate();

  const { user, profile, signOut } = useAuth();

  const menuItems = [
    { name: "Overview", path: "/account", icon: LayoutDashboard, end: true },
    { name: "AI Assistant", path: "/account/chatbot", icon: MessageSquare },
    { name: "Chat History", path: "/account/chat-history", icon: MessagesSquare },
    { name: "Search History", path: "/account/search-history", icon: Search },
    { name: "Saved Phones", path: "/account/favorites", icon: Heart },
    { name: "Recently Viewed", path: "/account/recently-viewed", icon: Clock },
    { name: "Recommendations", path: "/account/recommendations", icon: Sparkles },
  ];

  const accountItems = [
    { name: "My Profile", path: "/account/profile", icon: UserRound },
    { name: "Settings", path: "/account/settings", icon: Settings },
  ];

  const fullName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    "CellSense User";

  const email = profile?.email || user?.email || "";

  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const linkClass = ({ isActive }) =>
    `group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-[#43D17D] text-[#101713] shadow-lg shadow-green-900/30"
        : "text-gray-300 hover:bg-[#263d2e] hover:text-white"
    }`;

  // SUPABASE LOGOUT
  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await signOut();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error.message);
      setLoggingOut(false);
    }
  };

  const SidebarContent = () => (
    <>
      {/* LOGO */}
      <div className="flex h-20 shrink-0 items-center gap-3 border-b border-[#304237] px-6">
        <div className="rounded-xl bg-[#43D17D] p-2">
          <Smartphone size={23} className="text-[#101713]" />
        </div>

        <div>
          <h2 className="text-lg font-bold text-white">
            Cell<span className="text-[#43D17D]">Sense</span>
          </h2>

          <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#43D17D]">
            AI Dashboard
          </p>
        </div>
      </div>

      {/* NAVIGATION */}
      <div className="flex-1 overflow-y-auto px-4 py-6">

        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-gray-500">
          Main Menu
        </p>

        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                <span className="flex items-center gap-3">
                  <Icon size={19} />
                  {item.name}
                </span>

                <ChevronRight
                  size={15}
                  className="opacity-0 transition group-hover:opacity-100"
                />
              </NavLink>
            );
          })}
        </div>

        <p className="mb-3 mt-9 px-3 text-[10px] font-bold uppercase tracking-[2px] text-gray-500">
          Account
        </p>

        <div className="space-y-2">
          {accountItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                <span className="flex items-center gap-3">
                  <Icon size={19} />
                  {item.name}
                </span>

                <ChevronRight
                  size={15}
                  className="opacity-0 transition group-hover:opacity-100"
                />
              </NavLink>
            );
          })}
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="shrink-0 border-t border-[#304237] p-4">

        {/* AI INFORMATION */}
        <div className="mb-4 rounded-xl border border-[#304237] bg-[#1B2920] p-3">
          <div className="flex items-center gap-2">
            <Sparkles size={17} className="text-[#43D17D]" />

            <span className="text-xs font-semibold text-white">
              CellSense AI
            </span>
          </div>

          <p className="mt-2 text-xs leading-5 text-gray-400">
            Discover smarter. Find your perfect phone.
          </p>
        </div>

        {/* USER INFORMATION */}
        <div className="mb-3 flex items-center gap-3 rounded-xl bg-[#1B2920] p-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#43D17D] font-bold text-[#101713]">
            {initials || "U"}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">
              {fullName}
            </p>

            <p className="truncate text-xs text-gray-400">
              {email}
            </p>
          </div>
        </div>

        {/* LOGOUT */}
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/15 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loggingOut ? (
            <Loader2 size={19} className="animate-spin" />
          ) : (
            <LogOut size={19} />
          )}

          {loggingOut ? "Logging out..." : "Logout"}
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* MOBILE TOP BAR */}
      <div className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-[#304237] bg-[#101713] px-5 md:hidden">
        <div className="flex items-center gap-2">
          <Smartphone className="text-[#43D17D]" size={23} />

          <span className="font-bold text-white">
            Cell<span className="text-[#43D17D]">Sense</span>
          </span>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-white hover:bg-[#263d2e]"
          aria-label="Toggle dashboard menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* DESKTOP SIDEBAR */}
      <aside className="fixed bottom-0 left-0 top-0 z-40 hidden w-64 flex-col border-r border-[#304237] bg-[#142019] md:flex">
        <SidebarContent />
      </aside>

      {/* MOBILE SIDEBAR */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">

          <button
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/70"
            aria-label="Close sidebar"
          />

          <aside className="absolute bottom-0 left-0 top-0 flex w-[280px] flex-col border-r border-[#304237] bg-[#142019] shadow-2xl">
            <SidebarContent />
          </aside>
        </div>
      )}
    </>
  );
}
