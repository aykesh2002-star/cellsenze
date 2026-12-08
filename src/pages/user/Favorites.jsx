
import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Trash2 } from "lucide-react";
import PageHeader from "../../component/common/PageHeader";
import EmptyState from "../../component/common/EmptyState";
import { phones, formatPrice } from "../../data/phones";

export default function Favorites() {
  const [favorites, setFavorites] = useState([
    phones[0].id,
    phones[1].id,
  ]);

  const savedPhones = phones.filter((phone) =>
    favorites.includes(phone.id)
  );

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((item) => item !== id));
  };

  return (
    <div className="min-h-screen bg-[#101713] p-5 text-white md:p-8">
      <PageHeader
        title="Saved Phones"
        description="Keep your favourite smartphones in one place."
      />

      {savedPhones.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No saved phones yet"
          description="Explore smartphones and save the ones you like."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {savedPhones.map((phone) => (
            <div
              key={phone.id}
              className="overflow-hidden rounded-2xl border border-[#304237] bg-[#1B2920]"
            >
              <div className="flex h-52 justify-center bg-[#24352a] p-5">
                <img
                  src={phone.image}
                  alt={phone.name}
                  className="object-contain"
                />
              </div>

              <div className="p-5">
                <p className="text-xs font-bold text-[#43D17D]">
                  {phone.brand}
                </p>
                <h3 className="mt-2 font-bold">{phone.name}</h3>
                <p className="mt-2 font-bold">
                  {formatPrice(phone.price)}
                </p>

                <div className="mt-5 flex gap-3">
                  <Link
                    to={`/phones/${phone.id}`}
                    className="flex-1 rounded-lg bg-[#43D17D] py-3 text-center text-sm font-bold text-[#101713]"
                  >
                    View Phone
                  </Link>

                  <button
                    onClick={() => removeFavorite(phone.id)}
                    className="rounded-lg border border-[#304237] px-4 text-red-400 hover:bg-red-500/10"
                    aria-label={`Remove ${phone.name} from saved phones`}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
