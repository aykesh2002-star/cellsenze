
import { Search, Clock, Trash2 } from "lucide-react";
import PageHeader from "../../component/common/PageHeader";

const searches = [
  { id: 1, query: "Best phones under ₦500,000", date: "Today" },
  { id: 2, query: "Samsung phones with 12GB RAM", date: "Yesterday" },
  { id: 3, query: "iPhone 16 Pro specifications", date: "Dec 5, 2026" },
  { id: 4, query: "Best camera phones", date: "Dec 4, 2026" },
];

export default function SearchHistory() {
  return (
    <div className="min-h-screen bg-[#101713] p-5 text-white md:p-8">
      <PageHeader
        title="Search History"
        description="Your previous smartphone searches."
      />

      <div className="space-y-3">
        {searches.map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#304237] bg-[#1B2920] p-5"
          >
            <div className="flex items-center gap-4">
              <Search className="text-[#43D17D]" size={21} />
              <div>
                <p className="font-medium">{item.query}</p>
                <p className="mt-2 flex items-center gap-2 text-xs text-gray-400">
                  <Clock size={13} /> {item.date}
                </p>
              </div>
            </div>

            <button
              className="rounded-lg p-2 text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
              aria-label="Delete search"
              onClick={() => alert("Search deletion will be connected later.")}
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
