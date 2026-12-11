
import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Save,
  Camera,
  LoaderCircle,
} from "lucide-react";

import PageHeader from "../../component/common/PageHeader";
import { useAuth } from "../../context/AuthContext";

export default function Profile() {
  const {
    user,
    profile,
    updateProfile,
    loading,
  } = useAuth();

  const [fullName, setFullName] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || "");
    }
  }, [profile]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    try {
      setSaving(true);
      setMessage("");
      setError("");

      await updateProfile({
        full_name: fullName.trim(),
      });

      setMessage("Profile updated successfully.");
    } catch (err) {
      console.error("Profile update error:", err);
      setError(err.message || "Unable to update your profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#101713] text-[#43D17D]">
        <LoaderCircle size={32} className="animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#101713] p-5 text-white md:p-8">
      <PageHeader
        title="My Profile"
        description="Manage your personal information."
      />

      <div className="mx-auto max-w-3xl rounded-2xl border border-[#304237] bg-[#1B2920] p-6 md:p-8">
        {/* PROFILE AVATAR */}
        <div className="mb-8 flex flex-col items-center">
          <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-[#43D17D]/15 text-[#43D17D]">
            {profile?.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt="Profile"
                className="h-full w-full object-cover"
              />
            ) : (
              <UserRound size={45} />
            )}

            <button
              type="button"
              aria-label="Change profile picture"
              className="absolute bottom-0 right-0 rounded-full bg-[#43D17D] p-2 text-[#101713]"
              onClick={() =>
                setMessage("Profile picture upload will be added later.")
              }
            >
              <Camera size={15} />
            </button>
          </div>

          <h2 className="mt-4 text-xl font-bold">
            {profile?.full_name || "Your Name"}
          </h2>

          <p className="mt-1 text-sm text-gray-400">
            {user?.email}
          </p>
        </div>

        {/* SUCCESS MESSAGE */}
        {message && (
          <div className="mb-5 rounded-lg border border-[#43D17D]/30 bg-[#43D17D]/10 p-3 text-sm text-[#43D17D]">
            {message}
          </div>
        )}

        {/* ERROR MESSAGE */}
        {error && (
          <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* PROFILE FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Full Name
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] px-4">
              <UserRound size={18} className="text-[#43D17D]" />

              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                required
                className="w-full bg-transparent py-4 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] px-4">
              <Mail size={18} className="text-[#43D17D]" />

              <input
                type="email"
                value={user?.email || ""}
                readOnly
                className="w-full cursor-not-allowed bg-transparent py-4 text-sm text-gray-400 outline-none"
              />
            </div>

            <p className="mt-2 text-xs text-gray-500">
              Your email is managed through your authentication account.
            </p>
          </div>

          <button
            type="submit"
            disabled={saving || !user}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#43D17D] py-4 font-bold text-[#101713] transition hover:bg-[#35b96b] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save size={18} />
                Save Changes
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
