
import { Link } from "react-router-dom";
import {
  Clock,
  Smartphone,
  Trash2,
  ArrowRight,
} from "lucide-react";

import PageHeader from "../../component/common/PageHeader";
import { formatPrice } from "../../data/phones";
import { usePhoneActivity } from "../../context/PhoneActivityContext";

export default function RecentlyViewed() {
  const {
    recentlyViewed,
    removeRecentlyViewed,
    clearRecentlyViewed,
    loading,
  } = usePhoneActivity();

  // REMOVE ONE PHONE FROM HISTORY
  const handleRemove = async (phoneId) => {
    try {
      await removeRecentlyViewed(phoneId);
    } catch (error) {
      console.error("Remove recently viewed error:", error);
      alert(error.message || "Could not remove this phone.");
    }
  };

  // CLEAR ALL HISTORY
  const handleClear = async () => {
    if (!window.confirm("Are you sure you want to clear your viewing history?")) {
      return;
    }

    try {
      await clearRecentlyViewed();
    } catch (error) {
      console.error("Clear history error:", error);
      alert(error.message || "Could not clear viewing history.");
    }
  };

  // LOADING STATE
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#101713] text-white">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#304237] border-t-[#43D17D]" />

          <p className="mt-4 text-sm text-[#A4B5A9]">
            Loading recently viewed phones...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#101713] p-5 text-white md:p-8">

      <PageHeader
        title="Recently Viewed"
        description="Continue exploring the smartphones you've viewed."
      />

      {/* HISTORY HEADER */}
      {recentlyViewed.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

          <p className="text-sm text-[#A4B5A9]">
            You have viewed{" "}
            <span className="font-bold text-[#43D17D]">
              {recentlyViewed.length}
            </span>{" "}
            {recentlyViewed.length === 1 ? "phone" : "phones"}.
          </p>

          <button
            type="button"
            onClick={handleClear}
            className="flex items-center gap-2 rounded-lg border border-red-500/30 px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
          >
            <Trash2 size={16} />
            Clear History
          </button>

        </div>
      )}

      {/* EMPTY STATE */}
      {recentlyViewed.length === 0 ? (
        <div className="rounded-2xl border border-[#304237] bg-[#1B2920] p-12 text-center">

          <Clock
            className="mx-auto text-[#43D17D]"
            size={35}
          />

          <h3 className="mt-4 font-bold">
            Nothing viewed yet
          </h3>

          <p className="mt-2 text-sm text-[#A4B5A9]">
            Phones you view will appear here so you can easily find them again.
          </p>

          <Link
            to="/explore"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#43D17D] px-5 py-3 text-sm font-bold text-[#101713] transition hover:bg-[#32BD6B]"
          >
            Explore Phones
            <ArrowRight size={17} />
          </Link>

        </div>
      ) : (

        /* RECENTLY VIEWED PHONES */
        <div className="space-y-4">

          {recentlyViewed.map((phone) => (
            <div
              key={phone.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#304237] bg-[#1B2920] p-4 transition hover:border-[#43D17D]/50"
            >

              {/* PHONE INFORMATION */}
              <div className="flex min-w-0 flex-1 items-center gap-4">

                <img
                  src={phone.image}
                  alt={phone.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="h-20 w-20 shrink-0 rounded-xl bg-[#24352a] object-contain"
                />

                <div className="min-w-0">

                  <p className="text-xs font-bold uppercase text-[#43D17D]">
                    {phone.brand || "Smartphone"}
                  </p>

                  <h3 className="mt-1 truncate font-bold">
                    {phone.name}
                  </h3>

                  <p className="mt-2 text-sm text-gray-400">
                    {phone.price != null
                      ? formatPrice(phone.price)
                      : "Price unavailable"}
                  </p>

                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex items-center gap-2">

                <Link
                  to={`/phones/${phone.id}`}
                  className="flex items-center gap-2 rounded-lg border border-[#43D17D] px-4 py-3 text-sm font-semibold text-[#43D17D] transition hover:bg-[#43D17D] hover:text-[#101713]"
                >
                  <Smartphone size={17} />
                  View Details
                </Link>

                <button
                  type="button"
                  onClick={() => handleRemove(phone.id)}
                  className="rounded-lg border border-[#304237] p-3 text-red-400 transition hover:border-red-500 hover:bg-red-500/10"
                  aria-label={`Remove ${phone.name} from recently viewed`}
                >
                  <Trash2 size={17} />
                </button>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}
