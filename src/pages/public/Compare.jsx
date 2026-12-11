
import { useEffect, useState } from "react";
import {
  GitCompareArrows,
  LoaderCircle,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL;

const formatPrice = (price) => {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price || 0);
};

export default function Compare() {
  const [phones, setPhones] = useState([]);
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");

  const [comparison, setComparison] = useState(null);

  const [loadingPhones, setLoadingPhones] = useState(true);
  const [loadingComparison, setLoadingComparison] = useState(false);

  const [error, setError] = useState("");

  // ============================================
  // FETCH ALL PHONES
  // ============================================

  useEffect(() => {
    const fetchPhones = async () => {
      try {
        setLoadingPhones(true);
        setError("");

        const response = await fetch(`${API_URL}/api/phones`);
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load phones.");
        }

        const phoneList = result.phones || [];

        setPhones(phoneList);

        if (phoneList.length >= 2) {
          setFirst(String(phoneList[0].id));
          setSecond(String(phoneList[1].id));
        }
      } catch (err) {
        console.error("Fetch phones error:", err);
        setError(err.message || "Unable to connect to the server.");
      } finally {
        setLoadingPhones(false);
      }
    };

    fetchPhones();
  }, []);

  // ============================================
  // COMPARE SELECTED PHONES THROUGH EXPRESS API
  // ============================================

  useEffect(() => {
    if (!first || !second || first === second) {
      setComparison(null);
      return;
    }

    const controller = new AbortController();

    const fetchComparison = async () => {
      try {
        setLoadingComparison(true);
        setError("");
        setComparison(null);

        const params = new URLSearchParams({
          phone1: first,
          phone2: second,
        });

        const response = await fetch(
          `${API_URL}/api/phones/compare?${params.toString()}`,
          { signal: controller.signal }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to compare phones.");
        }

        setComparison(result.comparison);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Compare phones error:", err);
          setError(err.message || "Unable to compare phones.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingComparison(false);
        }
      }
    };

    fetchComparison();

    return () => controller.abort();
  }, [first, second]);

  // ============================================
  // COMPARISON DATA
  // ============================================

  const phoneA = comparison?.phone1;
  const phoneB = comparison?.phone2;

  const rows = phoneA && phoneB
    ? [
        ["Price", formatPrice(phoneA.price), formatPrice(phoneB.price)],
        ["Brand", phoneA.brand, phoneB.brand],
        ["Display", phoneA.display, phoneB.display],
        ["Processor", phoneA.processor, phoneB.processor],
        ["RAM", phoneA.ram, phoneB.ram],
        ["Storage", phoneA.storage, phoneB.storage],
        ["Camera", phoneA.camera, phoneB.camera],
        ["Battery", phoneA.battery, phoneB.battery],
        ["Operating System", phoneA.operatingSystem, phoneB.operatingSystem],
        ["Network", phoneA.network, phoneB.network],
        ["Category", phoneA.category, phoneB.category],
        ["Release Year", phoneA.releaseYear, phoneB.releaseYear],
      ]
    : [];

  // ============================================
  // RENDER
  // ============================================

  return (
    <div className="min-h-screen bg-[#101713] px-5 py-12 text-white md:px-10">
      <div className="mx-auto max-w-6xl">

        {/* HEADER */}

        <div className="text-center">
          <GitCompareArrows
            className="mx-auto text-[#43D17D]"
            size={35}
          />

          <h1 className="mt-4 text-3xl font-bold md:text-5xl">
            Compare Smartphones
          </h1>

          <p className="mt-3 text-gray-400">
            Compare specifications side by side.
          </p>
        </div>

        {/* LOADING PHONES */}

        {loadingPhones && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <LoaderCircle
              size={32}
              className="mb-3 animate-spin text-[#43D17D]"
            />
            <p>Loading phones...</p>
          </div>
        )}

        {/* PHONE FETCH ERROR */}

        {!loadingPhones && error && !comparison && phones.length === 0 && (
          <div className="mt-10 rounded-xl border border-red-500/30 bg-red-500/10 p-5 text-center text-red-300">
            {error}
          </div>
        )}

        {/* EMPTY CATALOGUE */}

        {!loadingPhones && !error && phones.length < 2 && (
          <div className="mt-10 rounded-xl border border-[#304237] bg-[#1B2920] p-8 text-center text-gray-400">
            At least two phones are required for comparison.
          </div>
        )}

        {/* COMPARISON */}

        {!loadingPhones && phones.length >= 2 && (
          <>
            {/* PHONE SELECTORS */}

            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  First Phone
                </label>

                <select
                  value={first}
                  onChange={(e) => setFirst(e.target.value)}
                  className="w-full rounded-xl border border-[#304237] bg-[#1B2920] p-4 text-white outline-none focus:border-[#43D17D]"
                >
                  {phones.map((phone) => (
                    <option key={phone.id} value={String(phone.id)}>
                      {phone.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Second Phone
                </label>

                <select
                  value={second}
                  onChange={(e) => setSecond(e.target.value)}
                  className="w-full rounded-xl border border-[#304237] bg-[#1B2920] p-4 text-white outline-none focus:border-[#43D17D]"
                >
                  {phones.map((phone) => (
                    <option key={phone.id} value={String(phone.id)}>
                      {phone.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* SAME PHONE WARNING */}

            {first && second && first === second && (
              <p className="mt-5 rounded-xl bg-yellow-500/10 p-4 text-center text-sm text-yellow-300">
                Select two different phones to compare them.
              </p>
            )}

            {/* COMPARISON LOADING */}

            {first !== second && loadingComparison && (
              <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                <LoaderCircle
                  size={30}
                  className="mb-3 animate-spin text-[#43D17D]"
                />
                <p>Comparing phones...</p>
              </div>
            )}

            {/* COMPARISON ERROR */}

            {error && phones.length >= 2 && (
              <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-center text-sm text-red-300">
                {error}
              </div>
            )}

            {/* COMPARISON TABLE */}

            {!loadingComparison && !error && phoneA && phoneB && (
              <div className="mt-10 overflow-x-auto rounded-2xl border border-[#304237]">

                {/* TABLE HEADER */}

                <div className="grid min-w-[600px] grid-cols-3 bg-[#1B2920] p-5">
                  <div className="text-sm font-bold text-gray-400">
                    Feature
                  </div>

                  <div className="pr-3 font-bold">
                    {phoneA.name}
                  </div>

                  <div className="font-bold">
                    {phoneB.name}
                  </div>
                </div>

                {/* COMPARISON ROWS */}

                {rows.map(([label, valueA, valueB]) => (
                  <div
                    key={label}
                    className="grid min-w-[600px] grid-cols-3 border-t border-[#304237] p-5"
                  >
                    <span className="text-sm text-gray-400">
                      {label}
                    </span>

                    <span className="pr-3 text-sm">
                      {valueA || "Not available"}
                    </span>

                    <span className="text-sm">
                      {valueB || "Not available"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
