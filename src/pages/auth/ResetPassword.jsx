
import { Link } from "react-router-dom";
import { Smartphone, Lock, ArrowRight } from "lucide-react";

export default function ResetPassword() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Supabase password update will be connected later.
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

        <div className="rounded-2xl border border-[#304237] bg-[#1B2920] p-8 sm:p-9">
          <h1 className="text-center text-3xl font-bold text-white">
            Reset Password
          </h1>

          <p className="mt-3 text-center text-sm text-gray-400">
            Create a new password for your account.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                New Password
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] px-4">
                <Lock size={19} className="text-[#43D17D]" />
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="Enter new password"
                  className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Confirm New Password
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] px-4">
                <Lock size={19} className="text-[#43D17D]" />
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="Confirm new password"
                  className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#43D17D] py-4 font-bold text-[#101713] hover:bg-[#35b96b]"
            >
              Update Password <ArrowRight size={18} />
            </button>
          </form>

          <Link
            to="/login"
            className="mt-7 block text-center text-sm font-semibold text-[#43D17D] hover:text-white"
          >
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
