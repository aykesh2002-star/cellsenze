
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Smartphone,
  User,
  Mail,
  Lock,
  Phone,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";

export default function Register() {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const {
      full_name,
      email,
      phone,
      password,
      confirmPassword,
    } = formData;

    if (!full_name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      // REGISTER USER
      const data = await signUp({
        full_name: full_name.trim(),
        email: email.trim().toLowerCase(),
        password,
      });

      // UPDATE PHONE NUMBER IF A SESSION EXISTS
      if (phone.trim() && data?.session && data?.user) {
        const { error: profileError } = await supabase
          .from("profiles")
          .update({ phone: phone.trim() })
          .eq("id", data.user.id);

        if (profileError) {
          console.error("Phone number update failed:", profileError);
        }
      }

      // EMAIL CONFIRMATION REQUIRED
      if (!data?.session) {
        setSuccess(
          "Registration successful! Please check your email to verify your account."
        );
        return;
      }

      // REGISTRATION SUCCESSFUL
      setSuccess("Account created successfully!");

      setTimeout(() => {
        navigate("/account", { replace: true });
      }, 1000);

    } catch (err) {
      console.error("Registration error:", err);

      if (err.message?.toLowerCase().includes("already registered")) {
        setError("This email address is already registered. Please sign in.");
      } else {
        setError(err.message || "Registration failed. Please try again.");
      }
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

        <div className="rounded-2xl border border-[#304237] bg-[#1B2920] p-7 shadow-2xl sm:p-9">

          <div className="mb-7 text-center">
            <h1 className="text-3xl font-bold text-white">
              Create Account
            </h1>
            <p className="mt-3 text-sm text-gray-400">
              Join CellSense AI and discover smarter.
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-400">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Full Name
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] px-4">
                <User size={19} className="text-[#43D17D]" />
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                  className="w-full min-w-0 bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] px-4">
                <Mail size={19} className="text-[#43D17D]" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Your email address"
                  className="w-full min-w-0 bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Phone Number
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] px-4">
                <Phone size={19} className="text-[#43D17D]" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                  className="w-full min-w-0 bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] px-4">
                <Lock size={19} className="text-[#43D17D]" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                  placeholder="Create a password"
                  className="w-full min-w-0 bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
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
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  minLength={6}
                  placeholder="Confirm your password"
                  className="w-full min-w-0 bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#43D17D] py-4 font-bold text-[#101713] transition hover:bg-[#35b96b] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight size={18} />
                </>
              )}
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
