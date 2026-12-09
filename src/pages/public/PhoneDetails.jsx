
import { useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  GitCompareArrows,
  Smartphone,
  Star,
  Calendar,
  Battery,
  Camera,
  Cpu,
  HardDrive,
  Monitor,
  Wifi,
  Heart,
} from "lucide-react";

import { phones, formatPrice } from "../../data/phones";
import { useAuth } from "../../context/AuthContext";
import { usePhoneActivity } from "../../context/PhoneActivityContext";

export default function PhoneDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user } = useAuth();

  const {
    addRecentlyViewed,
    isFavorite,
    toggleFavorite,
  } = usePhoneActivity();

  const phone = phones.find((item) => String(item.id) === String(id));

  // SAVE PHONE TO RECENTLY VIEWED
  useEffect(() => {
    if (user && phone) {
      addRecentlyViewed(phone);
    }
  }, [user, phone, addRecentlyViewed]);

  if (!phone) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#101713] p-10 text-center text-white">
        <Smartphone size={50} className="text-[#43D17D]" />

        <h1 className="mt-5 text-2xl font-bold">
          Phone not found
        </h1>

        <p className="mt-2 text-sm text-[#A4B5A9]">
          The smartphone you are looking for does not exist.
        </p>

        <Link
          to="/explore"
          className="mt-6 rounded-xl bg-[#43D17D] px-5 py-3 font-bold text-[#101713] transition hover:bg-[#32BD6B]"
        >
          Back to Explore
        </Link>
      </div>
    );
  }

  // SAVE OR REMOVE FROM FAVORITES
  const handleFavorite = async () => {
    if (!user) {
      navigate("/login", {
        state: {
          from: {
            pathname: `/phones/${phone.id}`,
          },
        },
      });

      return;
    }

    try {
      const added = await toggleFavorite(phone);

      if (added) {
        alert("Phone added to your favorites!");
      } else {
        alert("Phone removed from your favorites.");
      }
    } catch (error) {
      console.error("Favorite error:", error);
      alert(error.message || "Could not update favorites.");
    }
  };

  const specifications = [
    {
      label: "Display",
      value: phone.display,
      icon: Monitor,
    },
    {
      label: "Processor",
      value: phone.processor,
      icon: Cpu,
    },
    {
      label: "RAM",
      value: phone.ram,
      icon: Smartphone,
    },
    {
      label: "Storage",
      value: phone.storage,
      icon: HardDrive,
    },
    {
      label: "Camera",
      value: phone.camera,
      icon: Camera,
    },
    {
      label: "Battery",
      value: phone.battery,
      icon: Battery,
    },
    {
      label: "Operating System",
      value: phone.operatingSystem,
      icon: Smartphone,
    },
    {
      label: "Network",
      value: phone.network,
      icon: Wifi,
    },
    {
      label: "Release Year",
      value: phone.releaseYear,
      icon: Calendar,
    },
  ];

  const saved = user ? isFavorite(phone.id) : false;

  return (
    <div className="min-h-screen bg-[#101713] px-4 py-10 text-white sm:px-6 md:px-10">
      <div className="mx-auto max-w-6xl">

        {/* BACK BUTTON */}
        <Link
          to="/explore"
          className="mb-8 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-[#43D17D] transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to Explore
        </Link>

        {/* PHONE OVERVIEW */}
        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">

          {/* PHONE IMAGE */}
          <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden rounded-3xl border border-[#304237] bg-gradient-to-br from-[#26382C] to-[#142019] p-8 sm:min-h-[450px]">

            {phone.featured && (
              <span className="absolute left-5 top-5 rounded-full bg-[#43D17D] px-4 py-2 text-xs font-bold text-[#101713]">
                Featured Phone
              </span>
            )}

            <img
              src={phone.image}
              alt={phone.name}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              className="max-h-[380px] w-full object-contain"
            />

            <div className="absolute bottom-5 right-5 flex items-center gap-1 rounded-lg border border-[#304237] bg-[#101713]/90 px-3 py-2 text-sm text-[#F2C94C]">
              <Star size={16} fill="currentColor" />
              <span className="font-bold">{phone.rating}</span>
            </div>
          </div>

          {/* PHONE INFORMATION */}
          <div className="flex flex-col justify-center">

            <div className="flex items-center gap-3">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#43D17D]">
                {phone.brand}
              </span>

              <span className="rounded-full border border-[#304237] px-3 py-1 text-xs text-[#A4B5A9]">
                {phone.category}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              {phone.name}
            </h1>

            <div className="mt-5 flex items-center gap-2">
              <Star
                size={19}
                fill="currentColor"
                className="text-[#F2C94C]"
              />

              <span className="font-semibold">
                {phone.rating}
              </span>

              <span className="text-sm text-[#A4B5A9]">
                Smartphone rating
              </span>
            </div>

            <p className="mt-6 text-3xl font-bold text-[#43D17D]">
              {formatPrice(phone.price)}
            </p>

            <p className="mt-5 text-sm leading-8 text-[#A4B5A9] sm:text-base">
              {phone.description}
            </p>

            {/* STOCK STATUS */}
            <div className="mt-5">
              {phone.inStock ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#43D17D]/30 bg-[#43D17D]/10 px-4 py-2 text-xs font-semibold text-[#43D17D]">
                  <span className="h-2 w-2 rounded-full bg-[#43D17D]" />
                  Available
                </span>
              ) : (
                <span className="rounded-full bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-400">
                  Out of Stock
                </span>
              )}
            </div>

            {/* ACTION BUTTONS */}
            <div className="mt-8 flex flex-wrap gap-3">

              <Link
                to={`/compare?phones=${phone.id}`}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#43D17D] px-5 py-3 text-sm font-bold text-[#101713] transition hover:bg-[#32BD6B]"
              >
                <GitCompareArrows size={18} />
                Compare Phone
              </Link>

              <button
                type="button"
                onClick={handleFavorite}
                className={`flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition ${
                  saved
                    ? "border-[#43D17D] bg-[#43D17D]/10 text-[#43D17D]"
                    : "border-[#304237] text-white hover:border-[#43D17D] hover:bg-[#43D17D]/10"
                }`}
              >
                <Heart
                  size={18}
                  fill={saved ? "currentColor" : "none"}
                />

                {saved ? "Saved Phone" : "Save Phone"}
              </button>
            </div>

          </div>
        </div>

        {/* SPECIFICATIONS */}
        <section className="mt-16">

          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#43D17D]">
              Technical Information
            </p>

            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Full Specifications
            </h2>

            <p className="mt-2 text-sm text-[#A4B5A9]">
              Detailed technical information about the {phone.name}.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#304237]">

            {specifications.map((spec) => {
              const Icon = spec.icon;

              return (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 gap-3 border-b border-[#304237] bg-[#1B2920] p-5 last:border-0 sm:grid-cols-2 sm:items-center"
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      size={18}
                      className="text-[#43D17D]"
                    />

                    <span className="text-sm text-[#A4B5A9]">
                      {spec.label}
                    </span>
                  </div>

                  <span className="text-sm font-semibold text-white">
                    {spec.value || "Not specified"}
                  </span>
                </div>
              );
            })}

          </div>
        </section>

        {/* AVAILABLE COLOURS */}
        {phone.colors?.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold">
              Available Colours
            </h2>

            <div className="mt-5 flex flex-wrap gap-3">
              {phone.colors.map((color) => (
                <span
                  key={color}
                  className="rounded-full border border-[#304237] bg-[#1B2920] px-5 py-3 text-sm text-[#F2F7F3]"
                >
                  {color}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* PHONE FEATURES */}
        {phone.tags?.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold">
              Key Features
            </h2>

            <div className="mt-5 flex flex-wrap gap-3">
              {phone.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-[#43D17D]/20 bg-[#43D17D]/10 px-4 py-2 text-sm font-medium text-[#43D17D]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* BOTTOM NAVIGATION */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#304237] pt-8 sm:flex-row">
          <p className="text-xs text-[#77877C]">
            CellSense AI — Discover Smarter. Find Your Perfect Phone.
          </p>

          <Link
            to="/explore"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#43D17D] transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Explore More Phones
          </Link>
        </div>

      </div>
    </div>
  );
}
