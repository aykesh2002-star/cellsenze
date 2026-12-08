
import { Link } from "react-router-dom";
import { Clock, Smartphone } from "lucide-react";
import PageHeader from "../../component/common/PageHeader";
import { phones, formatPrice } from "../../data/phones";

export default function RecentlyViewed() {
  const viewedPhones = phones.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#101713] p-5 text-white md:p-8">
      <PageHeader
        title="Recently Viewed"
        description="Continue exploring the smartphones you've viewed."
      />

      {viewedPhones.length === 0 ? (
        <div className="rounded-2xl border border-[#304237] bg-[#1B2920] p-12 text-center">
          <Clock className="mx-auto text-[#43D17D]" size={35} />
          <h3 className="mt-4 font-bold">Nothing viewed yet</h3>
          <Link to="/explore" className="mt-4 inline-block text-[#43D17D]">
            Explore Phones
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {viewedPhones.map((phone) => (
            <div
              key={phone.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#304237] bg-[#1B2920] p-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={phone.image}
                  alt={phone.name}
                  className="h-20 w-20 rounded-xl bg-[#24352a] object-contain"
                />

                <div>
                  <p className="text-xs text-[#43D17D]">{phone.brand}</p>
                  <h3 className="mt-1 font-bold">{phone.name}</h3>
                  <p className="mt-2 text-sm text-gray-400">
                    {formatPrice(phone.price)}
                  </p>
                </div>
              </div>

              <Link
                to={`/phones/${phone.id}`}
                className="flex items-center gap-2 rounded-lg border border-[#43D17D] px-4 py-3 text-sm font-semibold text-[#43D17D] hover:bg-[#43D17D] hover:text-[#101713]"
              >
                <Smartphone size={17} /> View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
