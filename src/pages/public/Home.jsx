
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Search,
  Sparkles,
  ShieldCheck,
  GitCompareArrows,
  BrainCircuit,
  Zap,
  Star,
} from "lucide-react";

import { phones, formatPrice } from "../../data/phones";

const featuredPhones = phones
  .filter((phone) => phone.featured)
  .slice(0, 3);

const heroPhone = featuredPhones[0] || phones[0];

const features = [
  {
    icon: BrainCircuit,
    title: "AI Recommendations",
    description:
      "Get smart phone suggestions based on your needs and budget.",
  },
  {
    icon: GitCompareArrows,
    title: "Smart Comparison",
    description:
      "Compare phone specifications and see which one suits you.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Information",
    description:
      "Explore organised smartphone specifications and details.",
  },
  {
    icon: Zap,
    title: "Quick Discovery",
    description:
      "Find phones faster without going through endless searches.",
  },
];

export default function Home() {
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    const search = e.currentTarget.elements.phoneSearch.value.trim();

    if (search) {
      navigate(`/explore?search=${encodeURIComponent(search)}`);
    }
  };

  const handleImageError = (e) => {
    e.currentTarget.style.display = "none";
    e.currentTarget.parentElement.classList.add(
      "after:content-['Image_unavailable']",
      "after:text-gray-400",
      "after:text-sm"
    );
  };

  return (
    <div className="overflow-hidden bg-[#101713] text-white">

      {/* HERO */}
      <section className="relative">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#43D17D]/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-green-500/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 md:grid-cols-2 md:py-24 lg:py-28">

          {/* HERO CONTENT */}
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#43D17D]/30 bg-[#43D17D]/10 px-4 py-2 text-xs font-semibold text-[#43D17D]">
              <Sparkles size={15} />
              SMARTER PHONE DISCOVERY
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Find the phone
              <span className="block text-[#43D17D]">
                that fits your world.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
              Discover, explore and compare smartphones with the help of AI.
              Make smarter decisions before choosing your next phone.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-xl bg-[#43D17D] px-6 py-4 font-bold text-[#101713] transition hover:-translate-y-1 hover:bg-[#35b96b]"
              >
                Explore Phones <ArrowRight size={19} />
              </Link>

              <Link
                to="/register"
                className="rounded-xl border border-[#304237] px-6 py-4 font-semibold text-white transition hover:border-[#43D17D] hover:bg-[#1B2920]"
              >
                Try CellSense AI
              </Link>
            </div>

            {/* SEARCH */}
            <form
              onSubmit={handleSearch}
              className="mt-10 flex max-w-xl items-center gap-3 rounded-xl border border-[#304237] bg-[#1B2920] p-2"
            >
              <Search className="ml-3 shrink-0 text-[#43D17D]" size={21} />

              <input
                name="phoneSearch"
                type="text"
                placeholder="Search for a phone..."
                className="min-w-0 flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-500"
              />

              <button
                type="submit"
                className="rounded-lg bg-[#43D17D] px-5 py-3 text-sm font-bold text-[#101713] transition hover:bg-[#35b96b]"
              >
                Search
              </button>
            </form>

            {/* QUICK STATS */}
            <div className="mt-10 flex flex-wrap gap-8">
              <div>
                <h3 className="text-2xl font-bold text-white">
                  {phones.length}+
                </h3>
                <p className="text-sm text-gray-400">Smartphones</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">10+</h3>
                <p className="text-sm text-gray-400">Brands</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">AI</h3>
                <p className="text-sm text-gray-400">Assistant</p>
              </div>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-5 rounded-full bg-[#43D17D]/20 blur-[100px]" />

            <div className="relative overflow-hidden rounded-[2rem] border border-[#43D17D]/20 bg-gradient-to-br from-[#1d3527] to-[#111a14] p-4 shadow-2xl shadow-green-950/40 sm:p-6">

              {/* TOP LABEL */}
              <div className="mb-5 flex items-center justify-between px-2">
                <div>
                  <p className="text-sm font-bold text-white">
                    CellSense Intelligence
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Discover your next smartphone
                  </p>
                </div>

                <span className="flex items-center gap-2 rounded-full border border-[#43D17D]/20 bg-[#43D17D]/10 px-3 py-2 text-xs font-medium text-[#43D17D]">
                  <span className="h-2 w-2 rounded-full bg-[#43D17D]" />
                  AI Powered
                </span>
              </div>

              {/* PRODUCT IMAGE */}
              <Link
                to={heroPhone ? `/phones/${heroPhone.id}` : "/explore"}
                className="group relative block overflow-hidden rounded-2xl bg-[#0c1510]"
              >
                {heroPhone?.image ? (
                  <img
                    src={heroPhone.image}
                    alt={heroPhone.name}
                    className="h-[320px] w-full object-contain p-5 transition duration-700 group-hover:scale-105 sm:h-[390px]"
                    onError={handleImageError}
                  />
                ) : (
                  <div className="flex h-[320px] items-center justify-center text-gray-400 sm:h-[390px]">
                    No phone image available
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 rounded-full border border-white/10 bg-black/50 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                  Explore smartphones
                </div>
              </Link>

              {/* PHONE DETAILS */}
              {heroPhone && (
                <div className="mt-5 rounded-2xl border border-[#43D17D]/20 bg-[#101713]/90 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#43D17D]">
                        Featured Smartphone
                      </p>

                      <h3 className="mt-2 text-xl font-bold text-white">
                        {heroPhone.name}
                      </h3>

                      <p className="mt-1 text-sm text-gray-400">
                        {heroPhone.brand}
                      </p>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center justify-end gap-1 text-yellow-400">
                        <Star size={14} fill="currentColor" />
                        <span className="text-sm font-semibold">
                          {heroPhone.rating || "New"}
                        </span>
                      </div>

                      <p className="mt-2 font-bold text-[#43D17D]">
                        {formatPrice(heroPhone.price)}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/phones/${heroPhone.id}`}
                    className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#43D17D] py-3 font-bold text-[#101713] transition hover:bg-[#35b96b]"
                  >
                    View Phone Details <ArrowRight size={17} />
                  </Link>
                </div>
              )}
            </div>

            {/* FLOATING DECORATION */}
            <div className="absolute -left-5 top-1/3 hidden rounded-2xl border border-[#43D17D]/20 bg-[#1B2920] p-4 shadow-xl sm:block">
              <Sparkles className="text-[#43D17D]" size={23} />
              <p className="mt-2 text-xs font-semibold text-white">
                Smart Discovery
              </p>
            </div>

            <div className="absolute -right-4 bottom-28 hidden rounded-2xl border border-[#43D17D]/20 bg-[#1B2920] p-4 shadow-xl sm:block">
              <GitCompareArrows className="text-[#43D17D]" size={23} />
              <p className="mt-2 text-xs font-semibold text-white">
                Compare Phones
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PHONES */}
      <section className="border-t border-[#304237] bg-[#131d17] px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#43D17D]">
                Popular choices
              </p>

              <h2 className="text-3xl font-bold md:text-4xl">
                Featured Smartphones
              </h2>

              <p className="mt-3 text-gray-400">
                Explore some of the phones users are interested in.
              </p>
            </div>

            <Link
              to="/explore"
              className="flex items-center gap-2 text-sm font-semibold text-[#43D17D] hover:text-white"
            >
              View all phones <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPhones.map((phone) => (
              <div
                key={phone.id}
                className="group overflow-hidden rounded-2xl border border-[#304237] bg-[#1B2920] transition duration-300 hover:-translate-y-2 hover:border-[#43D17D]/60"
              >
                <div className="flex h-64 items-center justify-center overflow-hidden bg-[#24352a] p-5">
                  {phone.image ? (
                    <img
                      src={phone.image}
                      alt={phone.name}
                      loading="lazy"
                      className="h-full max-w-full object-contain transition duration-500 group-hover:scale-105"
                      onError={handleImageError}
                    />
                  ) : (
                    <p className="text-sm text-gray-400">
                      Image unavailable
                    </p>
                  )}
                </div>

                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#43D17D]">
                    {phone.brand}
                  </p>

                  <h3 className="mt-2 text-xl font-bold">
                    {phone.name}
                  </h3>

                  <p className="mt-3 text-lg font-bold text-white">
                    {formatPrice(phone.price)}
                  </p>

                  <Link
                    to={`/phones/${phone.id}`}
                    className="mt-5 flex items-center justify-center gap-2 rounded-lg border border-[#43D17D]/40 py-3 text-sm font-semibold text-[#43D17D] transition hover:bg-[#43D17D] hover:text-[#101713]"
                  >
                    View Details <ArrowRight size={17} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#43D17D]">
              Why CellSense AI?
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              A smarter way to choose your next phone
            </h2>

            <p className="mt-4 leading-7 text-gray-400">
              Everything you need to make a more informed smartphone decision,
              brought together in one place.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-[#304237] bg-[#1B2920] p-6 transition hover:-translate-y-1 hover:border-[#43D17D]/60"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-[#43D17D]/10 p-3 text-[#43D17D]">
                    <Icon size={25} />
                  </div>

                  <h3 className="text-lg font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl rounded-3xl border border-[#43D17D]/20 bg-gradient-to-r from-[#1b3826] to-[#14251a] px-7 py-14 text-center md:px-16">

          <Sparkles className="mx-auto mb-5 text-[#43D17D]" size={35} />

          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to find your perfect phone?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-300">
            Create an account and discover a smarter way to explore
            smartphones with CellSense AI.
          </p>

          <Link
            to="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#43D17D] px-7 py-4 font-bold text-[#101713] hover:bg-[#35b96b]"
          >
            Get Started <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </div>
  );
}
