
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  Smartphone,
  Star,
  ArrowUpDown,
  X,
  ArrowRight,
} from "lucide-react";

import {
  phones,
  formatPrice,
  brands as phoneBrands,
  categories,
} from "../../data/phones";

import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";

const FALLBACK_IMAGE = "/images/phone-placeholder.png";

export default function Explore() {
  const { user } = useAuth();

  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("popular");
  const [savingSearch, setSavingSearch] = useState(false);
  const [searchMessage, setSearchMessage] = useState("");

  const filteredPhones = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    let result = phones.filter((phone) => {
      const searchableValues = [
        phone.name,
        phone.brand,
        phone.processor,
        phone.operatingSystem,
        phone.category,
        ...(Array.isArray(phone.tags) ? phone.tags : []),
      ];

      const matchesSearch =
        !searchValue ||
        searchableValues.some((value) =>
          String(value || "").toLowerCase().includes(searchValue)
        );

      const matchesBrand =
        brand === "All" || phone.brand === brand;

      const matchesCategory =
        category === "All" || phone.category === category;

      return matchesSearch && matchesBrand && matchesCategory;
    });

    if (sort === "price-low") {
      result.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    }

    if (sort === "price-high") {
      result.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
    }

    if (sort === "rating" || sort === "popular") {
      result.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
    }

    if (sort === "newest") {
      result.sort(
        (a, b) => Number(b.releaseYear || 0) - Number(a.releaseYear || 0)
      );
    }

    return result;
  }, [search, brand, category, sort]);

  // Save submitted searches for authenticated users.
  const handleSearch = async (e) => {
    e.preventDefault();

    const query = search.trim();

    if (!query || !user?.id) {
      if (!user?.id && query) {
        setSearchMessage("Log in to save your searches.");
      } else {
        setSearchMessage("");
      }
      return;
    }

    try {
      setSavingSearch(true);
      setSearchMessage("");

      const { error } = await supabase.from("search_history").insert({
        user_id: user.id,
        search_query: query,
        search_filters: {
          brand,
          category,
          sort,
        },
      });

      if (error) throw error;

      setSearchMessage("Search saved to your history.");
    } catch (error) {
      console.error("Could not save search history:", error);
      setSearchMessage("Your search worked, but it could not be saved.");
    } finally {
      setSavingSearch(false);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setBrand("All");
    setCategory("All");
    setSort("popular");
    setSearchMessage("");
  };

  const hasFilters =
    search.trim() !== "" ||
    brand !== "All" ||
    category !== "All";

  return (
    <div className="min-h-screen bg-[#101713] px-4 py-10 text-[#F2F7F3] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* PAGE HEADER */}
        <div className="mb-9">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#43D17D]">
            <Smartphone size={17} />
            Smartphone Catalogue
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Explore Smartphones
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#A4B5A9] sm:text-base">
            Discover smartphones from different brands. Compare
            specifications, explore features and find the right device
            for your needs.
          </p>
        </div>

        {/* SEARCH AND FILTERS */}
        <div className="rounded-2xl border border-[#304237] bg-[#1B2920] p-4 sm:p-5">
          <form onSubmit={handleSearch}>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {/* SEARCH */}
              <div className="relative lg:col-span-2">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#43D17D]"
                />

                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setSearchMessage("");
                  }}
                  placeholder="Search phones, brands, processors..."
                  aria-label="Search smartphones"
                  className="w-full rounded-xl border border-[#304237] bg-[#101713] py-3.5 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-[#77877C] focus:border-[#43D17D] focus:ring-2 focus:ring-[#43D17D]/10"
                />
              </div>

              {/* BRAND FILTER */}
              <div className="relative">
                <SlidersHorizontal
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#43D17D]"
                />

                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  aria-label="Filter by brand"
                  className="w-full appearance-none rounded-xl border border-[#304237] bg-[#101713] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition focus:border-[#43D17D]"
                >
                  <option value="All">All Brands</option>

                  {phoneBrands.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* CATEGORY FILTER */}
              <div>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  aria-label="Filter by category"
                  className="w-full rounded-xl border border-[#304237] bg-[#101713] px-4 py-3.5 text-sm text-white outline-none transition focus:border-[#43D17D]"
                >
                  <option value="All">All Categories</option>

                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* RESULT COUNT AND SORT */}
            <div className="mt-5 flex flex-col justify-between gap-4 border-t border-[#304237] pt-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-white">
                  {filteredPhones.length} smartphones found
                </p>

                <p className="mt-1 text-xs text-[#A4B5A9]">
                  Browse our available smartphone collection
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-[#A4B5A9]">
                  <ArrowUpDown size={16} />
                  Sort by
                </div>

                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  aria-label="Sort smartphones"
                  className="rounded-lg border border-[#304237] bg-[#101713] px-3 py-2.5 text-sm text-white outline-none focus:border-[#43D17D]"
                >
                  <option value="popular">Most Popular</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>

                <button
                  type="submit"
                  disabled={savingSearch || !search.trim()}
                  className="rounded-lg bg-[#43D17D] px-4 py-2.5 text-sm font-bold text-[#101713] transition hover:bg-[#32BD6B] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {savingSearch ? "Saving..." : "Search"}
                </button>

                {hasFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="flex items-center gap-1.5 rounded-lg border border-[#304237] px-3 py-2.5 text-sm text-[#43D17D] transition hover:border-[#43D17D] hover:bg-[#43D17D]/10"
                  >
                    <X size={15} />
                    Clear
                  </button>
                )}
              </div>
            </div>

            {searchMessage && (
              <p role="status" className="mt-3 text-xs text-[#43D17D]">
                {searchMessage}
              </p>
            )}
          </form>
        </div>

        {/* PHONE GRID */}
        {filteredPhones.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#304237] bg-[#1B2920] px-5 py-16 text-center">
            <Smartphone
              size={45}
              className="mx-auto text-[#43D17D]"
            />

            <h3 className="mt-5 text-xl font-bold">
              No smartphones found
            </h3>

            <p className="mt-2 text-sm text-[#A4B5A9]">
              Try another search or change your filters.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-xl bg-[#43D17D] px-6 py-3 text-sm font-bold text-[#101713] transition hover:bg-[#32BD6B]"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredPhones.map((phone) => (
              <div
                key={phone.id}
                className="group overflow-hidden rounded-2xl border border-[#304237] bg-[#1B2920] transition duration-300 hover:-translate-y-1 hover:border-[#43D17D]/60 hover:shadow-xl hover:shadow-black/20"
              >
                {/* PHONE IMAGE */}
                <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#26382C] to-[#142019] p-6">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Smartphone
                      size={75}
                      strokeWidth={1}
                      className="text-[#43D17D]/40"
                    />
                  </div>

                  <Link
                    to={`/phones/${phone.id}`}
                    aria-label={`View ${phone.name} details`}
                    className="relative z-10 flex h-full w-full items-center justify-center"
                  >
                    <img
                      src={phone.image || FALLBACK_IMAGE}
                      alt={phone.name}
                      loading="lazy"
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                      onError={(e) => {
                        if (e.currentTarget.dataset.fallback) return;

                        e.currentTarget.dataset.fallback = "true";
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                  </Link>

                  {/* CATEGORY */}
                  <span className="absolute left-4 top-4 z-20 rounded-full border border-[#43D17D]/30 bg-[#101713]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#43D17D]">
                    {phone.category || "Smartphone"}
                  </span>

                  {/* FEATURED */}
                  {phone.featured && (
                    <span className="absolute right-4 top-4 z-20 rounded-full bg-[#43D17D] px-3 py-1 text-[10px] font-bold text-[#101713]">
                      Featured
                    </span>
                  )}

                  {/* STOCK STATUS */}
                  {phone.inStock === false && (
                    <span className="absolute bottom-4 left-4 z-20 rounded-full bg-red-500/90 px-3 py-1 text-[10px] font-bold text-white">
                      Out of Stock
                    </span>
                  )}
                </div>

                {/* PHONE DETAILS */}
                <div className="p-5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#43D17D]">
                      {phone.brand}
                    </span>

                    <div className="flex items-center gap-1 text-xs text-[#F2C94C]">
                      <Star size={14} fill="currentColor" />
                      <span className="font-semibold">
                        {phone.rating ?? "N/A"}
                      </span>
                    </div>
                  </div>

                  <h3 className="min-h-[48px] text-lg font-bold leading-snug text-white transition group-hover:text-[#43D17D]">
                    {phone.name}
                  </h3>

                  <p className="mt-2 line-clamp-2 min-h-[40px] text-xs leading-5 text-[#A4B5A9]">
                    {phone.description ||
                      "Explore the features and specifications of this smartphone."}
                  </p>

                  {/* SPECIFICATIONS */}
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <div className="rounded-lg bg-[#101713] p-3">
                      <p className="text-[10px] uppercase tracking-wider text-[#77877C]">
                        Processor
                      </p>
                      <p className="mt-1 truncate text-xs font-semibold text-[#F2F7F3]">
                        {phone.processor || "Not specified"}
                      </p>
                    </div>

                    <div className="rounded-lg bg-[#101713] p-3">
                      <p className="text-[10px] uppercase tracking-wider text-[#77877C]">
                        RAM
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#F2F7F3]">
                        {phone.ram || "Not specified"}
                      </p>
                    </div>

                    <div className="rounded-lg bg-[#101713] p-3">
                      <p className="text-[10px] uppercase tracking-wider text-[#77877C]">
                        Storage
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#F2F7F3]">
                        {phone.storage || "Not specified"}
                      </p>
                    </div>

                    <div className="rounded-lg bg-[#101713] p-3">
                      <p className="text-[10px] uppercase tracking-wider text-[#77877C]">
                        Network
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#F2F7F3]">
                        {phone.network || "Not specified"}
                      </p>
                    </div>
                  </div>

                  {/* PRICE AND BUTTON */}
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#304237] pt-4">
                    <div>
                      <p className="text-[10px] text-[#A4B5A9]">
                        Price
                      </p>

                      <p className="mt-1 text-base font-bold text-[#43D17D]">
                        {formatPrice(phone.price)}
                      </p>
                    </div>

                    <Link
                      to={`/phones/${phone.id}`}
                      className="flex items-center gap-2 rounded-lg bg-[#43D17D] px-3 py-2.5 text-xs font-bold text-[#101713] transition hover:bg-[#32BD6B]"
                    >
                      View Details
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* BOTTOM INFORMATION */}
        <div className="mt-12 border-t border-[#304237] pt-6 text-center">
          <p className="text-xs text-[#77877C]">
            CellSense AI — Discover Smarter. Find Your Perfect Phone.
          </p>
        </div>
      </div>
    </div>
  );
}
