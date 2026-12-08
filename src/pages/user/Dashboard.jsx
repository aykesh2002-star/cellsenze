
import { Link } from "react-router-dom";
import {
  Smartphone,
  Heart,
  Search,
  MessageSquare,
  ArrowRight,
  Sparkles,
  Clock,
} from "lucide-react";
import PageHeader from "../../component/common/PageHeader";
import { phones, formatPrice } from "../../data/phones";

export default function Dashboard() {
  const stats = [
    { title: "Saved Phones", value: "08", icon: Heart },
    { title: "Recently Viewed", value: "12", icon: Clock },
    { title: "AI Conversations", value: "05", icon: MessageSquare },
    { title: "Phone Searches", value: "24", icon: Search },
  ];

  return (
    <div className="min-h-screen bg-[#101713] p-5 text-white md:p-8">
      <PageHeader
        title="Dashboard Overview"
        description="Welcome back! Here's what's happening with your account."
      />

      {/* Welcome section */}
      <div className="mb-8 flex flex-col justify-between gap-6 rounded-2xl border border-[#43D17D]/20 bg-gradient-to-r from-[#1b3826] to-[#14251a] p-7 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-semibold text-[#43D17D]">
            YOUR SMARTPHONE JOURNEY
          </p>
          <h2 className="mt-3 text-2xl font-bold md:text-3xl">
            Welcome to CellSense AI
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-gray-300">
            Discover new devices, compare smartphones and get intelligent
            recommendations for your next purchase.
          </p>

          <Link
            to="/account/chatbot"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#43D17D] px-5 py-3 text-sm font-bold text-[#101713]"
          >
            Talk to AI <ArrowRight size={17} />
          </Link>
        </div>

        <div className="hidden h-32 w-32 items-center justify-center rounded-full border border-[#43D17D]/30 bg-[#43D17D]/10 md:flex">
          <Sparkles size={55} className="text-[#43D17D]" />
        </div>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-[#304237] bg-[#1B2920] p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">{item.title}</p>
                <Icon size={21} className="text-[#43D17D]" />
              </div>
              <h3 className="mt-5 text-3xl font-bold">{item.value}</h3>
            </div>
          );
        })}
      </div>

      {/* Quick actions */}
      <div className="mt-10">
        <h2 className="mb-5 text-xl font-bold">Quick Actions</h2>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Explore Phones",
              text: "Browse the smartphone catalogue.",
              path: "/explore",
              icon: Smartphone,
            },
            {
              title: "Compare Phones",
              text: "Check specifications side by side.",
              path: "/compare",
              icon: Search,
            },
            {
              title: "AI Assistant",
              text: "Get help choosing a smartphone.",
              path: "/account/chatbot",
              icon: Sparkles,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                to={item.path}
                className="rounded-2xl border border-[#304237] bg-[#1B2920] p-5 transition hover:border-[#43D17D]"
              >
                <Icon className="text-[#43D17D]" size={25} />
                <h3 className="mt-4 font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-400">{item.text}</p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recommended phones */}
      <div className="mt-10">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold">Popular Phones</h2>
          <Link to="/explore" className="text-sm text-[#43D17D]">
            View all
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {phones.slice(0, 3).map((phone) => (
            <div
              key={phone.id}
              className="flex items-center gap-4 rounded-2xl border border-[#304237] bg-[#1B2920] p-4"
            >
              <img
                src={phone.image}
                alt={phone.name}
                className="h-20 w-20 rounded-xl bg-[#24352a] object-contain"
              />

              <div className="min-w-0">
                <h3 className="truncate font-bold">{phone.name}</h3>
                <p className="mt-1 text-xs text-gray-400">{phone.brand}</p>
                <p className="mt-2 text-sm font-bold text-[#43D17D]">
                  {formatPrice(phone.price)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
