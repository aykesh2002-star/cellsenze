
import { useState } from "react";
import { UserRound, Mail, Phone, Save, Camera } from "lucide-react";
import PageHeader from "../../component/common/PageHeader";

export default function Profile() {
  const [profile, setProfile] = useState({
    fullName: "John Doe",
    email: "johndoe@example.com",
    phone: "",
    location: "Nigeria",
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Profile changes are currently stored only in this page.");
  };

  return (
    <div className="min-h-screen bg-[#101713] p-5 text-white md:p-8">
      <PageHeader
        title="My Profile"
        description="Manage your personal information."
      />

      <div className="mx-auto max-w-3xl rounded-2xl border border-[#304237] bg-[#1B2920] p-6 md:p-8">
        <div className="mb-8 flex flex-col items-center">
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#43D17D]/15 text-[#43D17D]">
            <UserRound size={45} />

            <button
              type="button"
              className="absolute bottom-0 right-0 rounded-full bg-[#43D17D] p-2 text-[#101713]"
              aria-label="Change profile picture"
              onClick={() => alert("Profile picture upload will be added later.")}
            >
              <Camera size={15} />
            </button>
          </div>

          <h2 className="mt-4 text-xl font-bold">{profile.fullName}</h2>
          <p className="mt-1 text-sm text-gray-400">{profile.email}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Full Name
            </label>
            <div className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] px-4">
              <UserRound size={18} className="text-[#43D17D]" />
              <input
                name="fullName"
                value={profile.fullName}
                onChange={handleChange}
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
                name="email"
                value={profile.email}
                onChange={handleChange}
                className="w-full bg-transparent py-4 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Phone Number
            </label>
            <div className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] px-4">
              <Phone size={18} className="text-[#43D17D]" />
              <input
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="w-full bg-transparent py-4 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Country
            </label>
            <input
              name="location"
              value={profile.location}
              onChange={handleChange}
              className="w-full rounded-xl border border-[#304237] bg-[#101713] px-4 py-4 text-sm outline-none focus:border-[#43D17D]"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#43D17D] py-4 font-bold text-[#101713] hover:bg-[#35b96b]"
          >
            <Save size={18} /> Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
