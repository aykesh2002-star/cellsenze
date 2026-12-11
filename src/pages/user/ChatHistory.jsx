
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  MessageSquare,
  Search,
  Clock,
  Trash2,
  LoaderCircle,
  MessageCircle,
} from "lucide-react";

import PageHeader from "../../component/common/PageHeader";
import { useChat } from "../../context/ChatContext";

export default function ChatHistory() {
  const navigate = useNavigate();

  const {
    sessions,
    loading,
    error,
    fetchSessions,
    openSession,
    deleteSession,
  } = useChat();

  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [openingId, setOpeningId] = useState(null);
  const [pageError, setPageError] = useState("");

  // Load conversations when the page opens.
  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  // Filter conversations by title.
  const filteredChats = useMemo(() => {
    return sessions.filter((chat) =>
      (chat.title || "New Conversation")
        .toLowerCase()
        .includes(search.toLowerCase().trim())
    );
  }, [sessions, search]);

  // Format conversation date.
  const formatDate = (date) => {
    if (!date) return "";

    const chatDate = new Date(date);
    const today = new Date();

    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (chatDate.toDateString() === today.toDateString()) {
      return "Today";
    }

    if (chatDate.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    }

    return chatDate.toLocaleDateString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Open a conversation.
  const handleOpenChat = async (chat) => {
    setOpeningId(chat.id);
    setPageError("");

    try {
      await openSession(chat);
      navigate("/account/chatbot");
    } catch (err) {
      setPageError(err.message || "Unable to open conversation.");
    } finally {
      setOpeningId(null);
    }
  };

  // Delete a conversation.
  const handleDeleteChat = async (e, chatId) => {
    e.stopPropagation();

    const confirmed = window.confirm(
      "Are you sure you want to delete this conversation?"
    );

    if (!confirmed) return;

    setDeletingId(chatId);
    setPageError("");

    try {
      await deleteSession(chatId);
    } catch (err) {
      setPageError(err.message || "Unable to delete conversation.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#101713] p-5 text-white md:p-8">

      {/* PAGE HEADER */}

      <PageHeader
        title="Chat History"
        description="View your previous conversations with CellSense AI."
      >
        <Link
          to="/account/chatbot"
          className="rounded-xl bg-[#43D17D] px-5 py-3 text-sm font-bold text-[#101713] transition hover:bg-[#35bd6d]"
        >
          New Conversation
        </Link>
      </PageHeader>

      {/* SEARCH */}

      <div className="mb-5 flex items-center gap-3 rounded-xl border border-[#304237] bg-[#1B2920] px-4">
        <Search size={19} className="text-[#43D17D]" />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search conversations..."
          className="w-full bg-transparent py-4 text-sm outline-none"
        />
      </div>

      {/* ERROR */}

      {(pageError || error) && (
        <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          {pageError || error}
        </div>
      )}

      {/* LOADING */}

      {loading && sessions.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#304237] bg-[#1B2920] py-16 text-gray-400">
          <LoaderCircle
            size={30}
            className="mb-3 animate-spin text-[#43D17D]"
          />

          <p className="text-sm">Loading your conversations...</p>
        </div>
      )}

      {/* EMPTY STATE */}

      {!loading && sessions.length === 0 && (
        <div className="rounded-xl border border-[#304237] bg-[#1B2920] px-5 py-16 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#43D17D]/10 text-[#43D17D]">
            <MessageCircle size={27} />
          </div>

          <h3 className="font-semibold">
            No conversations yet
          </h3>

          <p className="mt-2 text-sm text-gray-400">
            Start chatting with CellSense AI to build your conversation history.
          </p>

          <Link
            to="/account/chatbot"
            className="mt-5 inline-flex rounded-lg bg-[#43D17D] px-5 py-3 text-sm font-bold text-[#101713]"
          >
            Start a Conversation
          </Link>
        </div>
      )}

      {/* NO SEARCH RESULTS */}

      {!loading &&
        sessions.length > 0 &&
        filteredChats.length === 0 && (
          <div className="rounded-xl border border-[#304237] bg-[#1B2920] px-5 py-12 text-center">
            <Search
              size={28}
              className="mx-auto mb-3 text-gray-500"
            />

            <h3 className="font-semibold">
              No conversations found
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Try searching with a different title.
            </p>
          </div>
        )}

      {/* CONVERSATION LIST */}

      <div className="space-y-3">

        {filteredChats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => handleOpenChat(chat)}
            className="flex cursor-pointer flex-wrap items-center justify-between gap-4 rounded-xl border border-[#304237] bg-[#1B2920] p-5 transition hover:border-[#43D17D]/50"
          >

            <div className="flex min-w-0 items-center gap-4">

              <div className="rounded-xl bg-[#43D17D]/10 p-3 text-[#43D17D]">
                <MessageSquare size={21} />
              </div>

              <div className="min-w-0">
                <h3 className="truncate font-semibold">
                  {chat.title || "New Conversation"}
                </h3>

                <p className="mt-2 text-xs text-gray-400">
                  Conversation
                </p>
              </div>

            </div>

            <div className="flex items-center gap-4">

              <span className="flex items-center gap-2 text-xs text-gray-400">
                <Clock size={14} />

                {formatDate(chat.updated_at || chat.created_at)}
              </span>

              <button
                onClick={(e) => handleDeleteChat(e, chat.id)}
                disabled={
                  deletingId === chat.id ||
                  openingId === chat.id
                }
                className="rounded-lg p-2 text-gray-500 transition hover:bg-red-500/10 hover:text-red-400 disabled:opacity-40"
                title="Delete conversation"
                aria-label="Delete conversation"
              >
                {deletingId === chat.id ? (
                  <LoaderCircle size={17} className="animate-spin" />
                ) : (
                  <Trash2 size={17} />
                )}
              </button>

              {openingId === chat.id && (
                <LoaderCircle
                  size={17}
                  className="animate-spin text-[#43D17D]"
                />
              )}

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
