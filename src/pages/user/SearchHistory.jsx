
import { useEffect, useState } from "react";
import { Search, Clock, Trash2, History } from "lucide-react";

import PageHeader from "../../component/common/PageHeader";
import EmptyState from "../../component/common/EmptyState";

import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";

export default function SearchHistory() {
  const { user } = useAuth();

  const [searches, setSearches] = useState([]);
  const [loading, setLoading] = useState(true);

  // FORMAT SEARCH DATE
  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-NG", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  // FETCH USER SEARCH HISTORY
  const fetchSearches = async () => {
    if (!user) {
      setSearches([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("search_history")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;

      setSearches(data || []);
    } catch (error) {
      console.error("Search history error:", error);
      alert(error.message || "Could not load search history.");
    } finally {
      setLoading(false);
    }
  };

  // DELETE ONE SEARCH
  const deleteSearch = async (searchId) => {
    try {
      const { error } = await supabase
        .from("search_history")
        .delete()
        .eq("id", searchId)
        .eq("user_id", user.id);

      if (error) throw error;

      setSearches((prev) =>
        prev.filter((item) => item.id !== searchId)
      );
    } catch (error) {
      console.error("Delete search error:", error);
      alert(error.message || "Could not delete search.");
    }
  };

  // CLEAR ALL SEARCH HISTORY
  const clearSearchHistory = async () => {
    if (searches.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete all your search history?"
    );

    if (!confirmed) return;

    try {
      const { error } = await supabase
        .from("search_history")
        .delete()
        .eq("user_id", user.id);

      if (error) throw error;

      setSearches([]);
    } catch (error) {
      console.error("Clear search history error:", error);
      alert(error.message || "Could not clear search history.");
    }
  };

  useEffect(() => {
    fetchSearches();
  }, [user?.id]);

  // LOADING STATE
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#101713] text-white">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#304237] border-t-[#43D17D]" />

          <p className="mt-4 text-sm text-[#A4B5A9]">
            Loading search history...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#101713] p-5 text-white md:p-8">

      <PageHeader
        title="Search History"
        description="Your previous smartphone searches."
      />

      {/* SEARCH HISTORY HEADER */}
      {searches.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

          <p className="text-sm text-[#A4B5A9]">
            You have{" "}
            <span className="font-bold text-[#43D17D]">
              {searches.length}
            </span>{" "}
            saved searches.
          </p>

          <button
            type="button"
            onClick={clearSearchHistory}
            className="flex items-center gap-2 rounded-lg border border-red-500/30 px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
          >
            <Trash2 size={16} />
            Clear History
          </button>

        </div>
      )}

      {/* EMPTY STATE */}
      {searches.length === 0 ? (
        <EmptyState
          icon={History}
          title="No search history yet"
          description="Your previous phone searches will appear here."
        />
      ) : (

        /* SEARCH HISTORY LIST */
        <div className="space-y-3">

          {searches.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#304237] bg-[#1B2920] p-5 transition hover:border-[#43D17D]/40"
            >

              <div className="flex min-w-0 items-center gap-4">

                <div className="rounded-xl bg-[#43D17D]/10 p-3">
                  <Search
                    className="text-[#43D17D]"
                    size={21}
                  />
                </div>

                <div className="min-w-0">

                  <p className="break-words font-medium">
                    {item.search_query}
                  </p>

                  <p className="mt-2 flex items-center gap-2 text-xs text-gray-400">
                    <Clock size={13} />
                    {formatDate(item.created_at)}
                  </p>

                </div>
              </div>

              <button
                type="button"
                className="rounded-lg p-2 text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
                aria-label={`Delete search: ${item.search_query}`}
                onClick={() => deleteSearch(item.id)}
              >
                <Trash2 size={18} />
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}
