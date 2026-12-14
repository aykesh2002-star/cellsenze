
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Smartphone,
  Mail,
  ArrowRight,
  Loader2,
  CheckCircle,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function ForgotPassword() {
  const { resetPassword } = useAuth();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await resetPassword(email.trim().toLowerCase());

      setSuccess(
        "Password reset link sent! Check your email for instructions."
      );

      setEmail("");
    } catch (err) {
      setError(
        err.message || "Unable to send reset link. Please try again."
      );
    } finally {
      setLoading(false);
    }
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
            Forgot Password?
          </h1>

          <p className="mt-4 text-center text-sm leading-7 text-gray-400">
            Enter the email address associated with your account.
            We'll help you reset your password.
          </p>

          {error && (
            <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {success && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#43D17D]/30 bg-[#43D17D]/10 p-3 text-sm text-[#43D17D]">
              <CheckCircle size={20} className="mt-0.5 shrink-0" />
              <p>{success}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] px-4">
                <Mail size={19} className="text-[#43D17D]" />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#43D17D] py-4 font-bold text-[#101713] transition hover:bg-[#35b96b] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Reset Link
                  <ArrowRight size={18} />
                </>
              )}
            </button>

          </form>

          <Link
            to="/login"
            className="mt-7 block text-center text-sm font-semibold text-[#43D17D] hover:text-white"
          >
            ← Back to Login
          </Link>

        </div>
      </div>
    </div>
  );
}
