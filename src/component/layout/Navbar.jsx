
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  Smartphone,
  X,
  User,
  LayoutDashboard,
  LogOut,
  ChevronDown,
  Settings,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Explore Phones", path: "/explore" },
    { name: "Compare", path: "/compare" },
  ];

  const fullName = user?.user_metadata?.full_name || "My Account";
  const email = user?.email || "";

  const initials = fullName === "My Account"
    ? email.charAt(0).toUpperCase()
    : fullName
        .split(" ")
        .map((name) => name[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

  const handleLogout = async () => {
    const { error } = await signOut();

    if (error) {
      console.error("Logout error:", error.message);
      return;
    }

    setAccountOpen(false);
    setMenuOpen(false);
    navigate("/");
  };

  const closeMenus = () => {
    setMenuOpen(false);
    setAccountOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-[#304237] bg-[#101713]/95 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

        {/* LOGO */}
        <Link
          to="/"
          onClick={closeMenus}
          className="flex items-center gap-2"
        >
          <div className="rounded-xl bg-[#43D17D] p-2">
            <Smartphone size={23} className="text-[#101713]" />
          </div>

          <span className="text-xl font-bold text-white">
            Cell<span className="text-[#43D17D]">Sense</span>
            <span className="ml-1 text-xs text-[#43D17D]">AI</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive
                    ? "text-[#43D17D]"
                    : "text-gray-300 hover:text-[#43D17D]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* DESKTOP AUTHENTICATION */}
        <div className="hidden items-center gap-3 md:flex">

          {!loading && !user && (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-2 text-sm font-semibold text-gray-200 transition hover:text-[#43D17D]"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-[#43D17D] px-5 py-2.5 text-sm font-bold text-[#101713] transition hover:bg-[#35b96b]"
              >
                Get Started
              </Link>
            </>
          )}

          {!loading && user && (
            <div className="relative">

              {/* ACCOUNT BUTTON */}
              <button
                onClick={() => setAccountOpen(!accountOpen)}
                className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#1B2920] px-3 py-2 transition hover:border-[#43D17D]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#43D17D] font-bold text-[#101713]">
                  {initials}
                </div>

                <div className="text-left">
                  <p className="max-w-[130px] truncate text-sm font-semibold text-white">
                    {fullName}
                  </p>
                  <p className="text-xs text-gray-400">
                    My Account
                  </p>
                </div>

                <ChevronDown
                  size={16}
                  className={`text-gray-400 transition ${
                    accountOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* ACCOUNT DROPDOWN */}
              {accountOpen && (
                <div className="absolute right-0 top-14 w-64 overflow-hidden rounded-xl border border-[#304237] bg-[#1B2920] shadow-xl">

                  <div className="border-b border-[#304237] px-4 py-4">
                    <p className="font-semibold text-white">
                      {fullName}
                    </p>
                    <p className="truncate text-xs text-gray-400">
                      {email}
                    </p>
                  </div>

                  <div className="p-2">
                    <Link
                      to="/account"
                      onClick={closeMenus}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-300 transition hover:bg-[#304237] hover:text-[#43D17D]"
                    >
                      <LayoutDashboard size={18} />
                      Dashboard
                    </Link>

                    <Link
                      to="/account/profile"
                      onClick={closeMenus}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-300 transition hover:bg-[#304237] hover:text-[#43D17D]"
                    >
                      <User size={18} />
                      My Profile
                    </Link>

                    <Link
                      to="/account/settings"
                      onClick={closeMenus}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-300 transition hover:bg-[#304237] hover:text-[#43D17D]"
                    >
                      <Settings size={18} />
                      Settings
                    </Link>

                    <div className="my-2 border-t border-[#304237]" />

                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-400 transition hover:bg-red-500/10"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="border-t border-[#304237] bg-[#101713] px-5 py-5 md:hidden">
          <div className="flex flex-col gap-5">

            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenus}
                className={({ isActive }) =>
                  `text-sm font-medium ${
                    isActive
                      ? "text-[#43D17D]"
                      : "text-gray-300 hover:text-[#43D17D]"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            {!loading && !user && (
              <>
                <Link
                  to="/login"
                  onClick={closeMenus}
                  className="text-gray-300 hover:text-[#43D17D]"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenus}
                  className="rounded-lg bg-[#43D17D] px-4 py-3 text-center font-bold text-[#101713]"
                >
                  Get Started
                </Link>
              </>
            )}

            {!loading && user && (
              <>
                <div className="flex items-center gap-3 border-t border-[#304237] pt-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#43D17D] font-bold text-[#101713]">
                    {initials}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate font-semibold text-white">
                      {fullName}
                    </p>
                    <p className="truncate text-xs text-gray-400">
                      {email}
                    </p>
                  </div>
                </div>

                <Link
                  to="/account"
                  onClick={closeMenus}
                  className="flex items-center gap-3 text-gray-300 hover:text-[#43D17D]"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>

                <Link
                  to="/account/profile"
                  onClick={closeMenus}
                  className="flex items-center gap-3 text-gray-300 hover:text-[#43D17D]"
                >
                  <User size={18} />
                  My Profile
                </Link>

                <Link
                  to="/account/settings"
                  onClick={closeMenus}
                  className="flex items-center gap-3 text-gray-300 hover:text-[#43D17D]"
                >
                  <Settings size={18} />
                  Settings
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 text-left text-red-400 hover:text-red-300"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
