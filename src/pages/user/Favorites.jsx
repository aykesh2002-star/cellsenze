
import { Link } from "react-router-dom";
import { Heart, Trash2, GitCompareArrows } from "lucide-react";

import PageHeader from "../../component/common/PageHeader";
import EmptyState from "../../component/common/EmptyState";

import { formatPrice } from "../../data/phones";
import { usePhoneActivity } from "../../context/PhoneActivityContext";

export default function Favorites() {
  const {
    favorites,
    removeFavorite,
    loading,
  } = usePhoneActivity();

  const handleRemove = async (phoneId) => {
    try {
      await removeFavorite(phoneId);
    } catch (error) {
      console.error("Remove favorite error:", error);
      alert(error.message || "Could not remove phone.");
    }
  };

  // LOADING STATE
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#101713] text-white">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#304237] border-t-[#43D17D]" />

          <p className="mt-4 text-sm text-[#A4B5A9]">
            Loading your saved phones...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#101713] p-5 text-white md:p-8">

      <PageHeader
        title="Saved Phones"
        description="Keep your favourite smartphones in one place."
      />

      {/* EMPTY STATE */}
      {favorites.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No saved phones yet"
          description="Explore smartphones and save the ones you like."
        />
      ) : (
        <>
          {/* FAVORITES COUNT */}
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-[#A4B5A9]">
              You have{" "}
              <span className="font-bold text-[#43D17D]">
                {favorites.length}
              </span>{" "}
              saved {favorites.length === 1 ? "phone" : "phones"}.
            </p>
          </div>

          {/* SAVED PHONES */}
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

            {favorites.map((phone) => (
              <div
                key={phone.id}
                className="overflow-hidden rounded-2xl border border-[#304237] bg-[#1B2920] transition duration-300 hover:-translate-y-1 hover:border-[#43D17D]/50"
              >

                {/* PHONE IMAGE */}
                <div className="relative flex h-52 justify-center bg-[#24352a] p-5">

                  <img
                    src={phone.image}
                    alt={phone.name}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="h-full w-full object-contain"
                  />

                  <span className="absolute right-4 top-4 rounded-full bg-[#101713]/80 p-2 text-[#43D17D]">
                    <Heart size={17} fill="currentColor" />
                  </span>
                </div>

                {/* PHONE INFORMATION */}
                <div className="p-5">

                  <p className="text-xs font-bold uppercase tracking-wider text-[#43D17D]">
                    {phone.brand || "Smartphone"}
                  </p>

                  <h3 className="mt-2 text-lg font-bold">
                    {phone.name}
                  </h3>

                  <p className="mt-2 text-lg font-bold text-white">
                    {phone.price != null
                      ? formatPrice(phone.price)
                      : "Price unavailable"}
                  </p>

                  {/* PHONE ACTIONS */}
                  <div className="mt-5 flex gap-3">

                    <Link
                      to={`/phones/${phone.id}`}
                      className="flex flex-1 items-center justify-center rounded-lg bg-[#43D17D] py-3 text-sm font-bold text-[#101713] transition hover:bg-[#32BD6B]"
                    >
                      View Phone
                    </Link>

                    <Link
                      to={`/compare?phones=${phone.id}`}
                      className="flex items-center justify-center rounded-lg border border-[#304237] px-3 text-[#43D17D] transition hover:border-[#43D17D] hover:bg-[#43D17D]/10"
                      aria-label={`Compare ${phone.name}`}
                    >
                      <GitCompareArrows size={18} />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleRemove(phone.id)}
                      className="flex items-center justify-center rounded-lg border border-[#304237] px-3 text-red-400 transition hover:border-red-500 hover:bg-red-500/10"
                      aria-label={`Remove ${phone.name} from saved phones`}
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>
                </div>
              </div>
            ))}

          </div>
        </>
      )}
    </div>
  );
}
