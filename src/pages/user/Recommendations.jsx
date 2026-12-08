
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";
import PageHeader from "../../component/common/PageHeader";
import { phones, formatPrice } from "../../data/phones";

export default function Recommendations() {
  return (
    <div className="min-h-screen bg-[#101713] p-5 text-white md:p-8">
      <PageHeader
        title="Recommended For You"
        description="Discover phones that may match your interests."
      />

      <div className="mb-8 rounded-2xl border border-[#43D17D]/20 bg-[#1B2920] p-6">
        <Sparkles size={30} className="text-[#43D17D]" />
        <h2 className="mt-4 text-xl font-bold">Your Smart Recommendations</h2>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-gray-400">
          These are sample recommendations from our phone catalogue.
          Personalised AI recommendations will be added when the AI service
          is connected.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {phones.map((phone, index) => (
          <div
            key={phone.id}
            className="overflow-hidden rounded-2xl border border-[#304237] bg-[#1B2920]"
          >
            <div className="relative flex h-56 justify-center bg-[#24352a] p-5">
              <span className="absolute left-4 top-4 rounded-full bg-[#43D17D] px-3 py-1 text-xs font-bold text-[#101713]">
                Match #{index + 1}
              </span>
              <img
                src={phone.image}
                alt={phone.name}
                className="object-contain"
              />
            </div>

            <div className="p-5">
              <p className="text-xs font-bold text-[#43D17D]">{phone.brand}</p>
              <h3 className="mt-2 text-lg font-bold">{phone.name}</h3>
              <p className="mt-2 font-bold">{formatPrice(phone.price)}</p>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                {phone.description}
              </p>

              <Link
                to={`/phones/${phone.id}`}
                className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-[#43D17D] py-3 text-sm font-bold text-[#101713]"
              >
                Explore Phone <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
