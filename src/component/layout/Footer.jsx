
import { Link } from "react-router-dom";
import { Smartphone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#304237] bg-[#0b120e]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">

        {/* Brand */}
        <div>
          <Link to="/" className="flex items-center gap-2">
            <Smartphone className="text-[#43D17D]" size={27} />

            <span className="text-xl font-bold text-white">
              Cell<span className="text-[#43D17D]">Sense</span> AI
            </span>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
            Your intelligent destination for smartphone discovery,
            comparison and personalised recommendations.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h3 className="mb-5 font-bold text-white">Explore</h3>

          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <Link className="transition hover:text-[#43D17D]" to="/">
              Home
            </Link>

            <Link className="transition hover:text-[#43D17D]" to="/explore">
              Explore Phones
            </Link>

            <Link className="transition hover:text-[#43D17D]" to="/compare">
              Compare Phones
            </Link>
          </div>
        </div>

        {/* Account */}
        <div>
          <h3 className="mb-5 font-bold text-white">Your Account</h3>

          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <Link className="transition hover:text-[#43D17D]" to="/login">
              Login
            </Link>

            <Link className="transition hover:text-[#43D17D]" to="/register">
              Create Account
            </Link>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-[#304237] px-6 py-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} CellSense AI. All rights reserved.
      </div>
    </footer>
  );
}
