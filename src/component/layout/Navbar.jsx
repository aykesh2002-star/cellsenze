
import { Link, NavLink } from "react-router-dom";
import { Menu, Smartphone, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Explore Phones", path: "/explore" },
    { name: "Compare", path: "/compare" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-[#304237] bg-[#101713]/95 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-[#43D17D] p-2">
            <Smartphone size={23} className="text-[#101713]" />
          </div>
          <span className="text-xl font-bold">
            Cell<span className="text-[#43D17D]">Sense</span>
            <span className="ml-1 text-xs text-[#43D17D]">AI</span>
          </span>
        </Link>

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

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/login"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-gray-200 hover:text-[#43D17D]"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-lg bg-[#43D17D] px-5 py-2.5 text-sm font-bold text-[#101713] transition hover:bg-[#35b96b]"
          >
            Get Started
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#304237] bg-[#101713] px-5 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="text-gray-300 hover:text-[#43D17D]"
              >
                {link.name}
              </Link>
            ))}

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="text-gray-300"
            >
              Login
            </Link>

            <Link
              to="/register"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg bg-[#43D17D] px-4 py-3 text-center font-bold text-[#101713]"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
