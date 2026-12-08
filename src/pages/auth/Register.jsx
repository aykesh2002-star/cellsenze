
import { Link } from "react-router-dom";
import { Smartphone, User, Mail, Lock, Phone, ArrowRight } from "lucide-react";

export default function Register() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Supabase registration will be connected later.
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#101713] px-5 py-12">
      <div className="w-full max-w-md">

        <Link to="/" className="mb-8 flex items-center justify-center gap-2">
          <Smartphone className="text-[#43D17D]" size={30} />
          <span className="text-2xl font-bold text-white">
            Cell<span className="text-[#43D17D]">Sense</span> AI
          </span>
        </Link>

        <div className="rounded-2xl border border-[#304237] bg-[#1B2920] p-7 shadow-2xl sm:p-9">
          <div className="mb-7 text-center">
            <h1 className="text-3xl font-bold text-white">Create Account</h1>
            <p className="mt-3 text-sm text-gray-400">
              Join CellSense AI and discover smarter.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm text-gray-300">Full Name</label>
              <div className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] px-4">
                <User size={19} className="text-[#43D17D]" />
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">Email Address</label>
              <div className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] px-4">
                <Mail size={19} className="text-[#43D17D]" />
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">Phone Number</label>
              <div className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] px-4">
                <Phone size={19} className="text-[#43D17D]" />
                <input
                  type="tel"
                  placeholder="Your phone number"
                  className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">Password</label>
              <div className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] px-4">
                <Lock size={19} className="text-[#43D17D]" />
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="Create a password"
                  className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Confirm Password
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] px-4">
                <Lock size={19} className="text-[#43D17D]" />
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="Confirm your password"
                  className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#43D17D] py-4 font-bold text-[#101713] transition hover:bg-[#35b96b]"
            >
              Create Account <ArrowRight size={18} />
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-bold text-[#43D17D] hover:text-white"
            >
              Sign In
            </Link>
          </p>
        </div>

        <Link
          to="/"
          className="mt-7 block text-center text-sm text-gray-500 hover:text-[#43D17D]"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
