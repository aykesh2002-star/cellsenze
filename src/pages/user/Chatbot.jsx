
import { useEffect, useRef, useState } from "react";

import {
  Bot,
  Send,
  UserRound,
  Sparkles,
  Plus,
  LoaderCircle,
  MessageSquare,
  Trash2,
} from "lucide-react";

import { useChat } from "../../context/ChatContext";

const welcomeMessage = {
  role: "assistant",
  content:
    "Hello! I'm CellSense AI. What kind of smartphone are you looking for today?",
};

export default function Chatbot() {
  const {
    sessions,
    currentSession,
    messages,
    loading,
    sending,
    error,
    fetchSessions,
    openSession,
    sendMessage,
    clearCurrentChat,
    deleteSession,
  } = useChat();

  const [message, setMessage] = useState("");
  const [chatError, setChatError] = useState("");

  const messagesEndRef = useRef(null);

  const suggestions = [
    "Best phones for photography",
    "Recommend a gaming phone",
    "Best phones under ₦500,000",
  ];

  // ============================================
  // LOAD CHAT HISTORY
  // ============================================

  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  // ============================================
  // AUTO SCROLL TO LATEST MESSAGE
  // ============================================

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, sending]);

  // ============================================
  // SEND MESSAGE
  // ============================================

  const handleSend = async (e) => {
    e.preventDefault();

    const cleanMessage = message.trim();

    if (!cleanMessage || sending) return;

    setMessage("");
    setChatError("");

    try {
      await sendMessage(cleanMessage);
    } catch (err) {
      setChatError(
        err.message || "Unable to send your message. Please try again."
      );

      // Restore the message if sending fails.
      setMessage(cleanMessage);
    }
  };

  // ============================================
  // START NEW CHAT
  // ============================================

  const handleNewChat = () => {
    clearCurrentChat();
    setMessage("");
    setChatError("");
  };

  // ============================================
  // OPEN PREVIOUS CHAT
  // ============================================

  const handleOpenSession = async (session) => {
    setChatError("");
    setMessage("");

    await openSession(session);
  };

  // ============================================
  // DELETE CHAT
  // ============================================

  const handleDeleteSession = async (sessionId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this conversation?"
    );

    if (!confirmed) return;

    setChatError("");

    try {
      await deleteSession(sessionId);
    } catch (err) {
      setChatError(err.message || "Unable to delete conversation.");
    }
  };

  // ============================================
  // DISPLAYED MESSAGES
  // ============================================

  const displayedMessages =
    messages.length > 0
      ? messages
      : currentSession
        ? []
        : [welcomeMessage];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#101713] p-4 text-white md:p-8">

      {/* PAGE HEADER */}

      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold">
            CellSense AI Assistant
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Your personal smartphone discovery assistant.
          </p>
        </div>

        <button
          onClick={handleNewChat}
          className="flex items-center justify-center gap-2 rounded-lg border border-[#304237] px-4 py-2 text-sm transition hover:border-[#43D17D]"
        >
          <Plus size={17} />
          New Chat
        </button>
      </div>

      {/* MAIN CHAT LAYOUT */}

      <div className="grid min-h-[650px] gap-5 lg:grid-cols-[250px_1fr]">

        {/* CHAT HISTORY SIDEBAR */}

        <aside className="rounded-2xl border border-[#304237] bg-[#1B2920] p-4">

          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">
              Chat History
            </h2>

            <MessageSquare
              size={18}
              className="text-[#43D17D]"
            />
          </div>

          <div className="max-h-[550px] space-y-2 overflow-y-auto">

            {loading && sessions.length === 0 && (
              <div className="flex items-center justify-center gap-2 py-5 text-xs text-gray-400">
                <LoaderCircle size={15} className="animate-spin" />
                Loading chats...
              </div>
            )}

            {!loading && sessions.length === 0 && (
              <p className="py-5 text-center text-xs text-gray-500">
                No previous conversations.
              </p>
            )}

            {sessions.map((session) => (
              <div
                key={session.id}
                className={`group flex items-center gap-2 rounded-lg border p-2 transition ${
                  currentSession?.id === session.id
                    ? "border-[#43D17D] bg-[#285c3c]/30"
                    : "border-transparent hover:border-[#304237] hover:bg-[#26372c]"
                }`}
              >
                <button
                  onClick={() => handleOpenSession(session)}
                  disabled={loading || sending}
                  className="min-w-0 flex-1 text-left disabled:opacity-50"
                >
                  <p className="truncate text-sm text-gray-200">
                    {session.title || "New Conversation"}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {session.updated_at
                      ? new Date(session.updated_at).toLocaleDateString()
                      : ""}
                  </p>
                </button>

                <button
                  onClick={() => handleDeleteSession(session.id)}
                  disabled={sending}
                  className="rounded p-2 text-gray-500 transition hover:bg-red-500/10 hover:text-red-400"
                  title="Delete conversation"
                  aria-label="Delete conversation"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}

          </div>
        </aside>

        {/* CHAT WINDOW */}

        <div className="flex min-h-[650px] flex-col rounded-2xl border border-[#304237] bg-[#1B2920]">

          {/* CHAT HEADER */}

          <div className="flex items-center gap-3 border-b border-[#304237] p-4">

            <div className="rounded-xl bg-[#43D17D]/10 p-2 text-[#43D17D]">
              <Bot size={22} />
            </div>

            <div>
              <p className="font-bold">
                CellSense Assistant
              </p>

              <p className="flex items-center gap-1 text-xs text-[#43D17D]">
                <span className="h-2 w-2 rounded-full bg-[#43D17D]" />

                {sending ? "Thinking..." : "Ready to help"}
              </p>
            </div>

          </div>

          {/* MESSAGES AREA */}

          <div className="flex-1 space-y-5 overflow-y-auto p-4 md:p-6">

            {loading && (
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <LoaderCircle
                  size={16}
                  className="animate-spin"
                />

                Loading conversation...
              </div>
            )}

            {!loading &&
              displayedMessages.map((item, index) => {
                const isUser = item.role === "user";

                return (
                  <div
                    key={item.id || index}
                    className={`flex gap-3 ${
                      isUser ? "flex-row-reverse" : ""
                    }`}
                  >

                    {/* MESSAGE ICON */}

                    <div
                      className={`h-9 w-9 shrink-0 rounded-xl p-2 ${
                        isUser
                          ? "bg-[#304237] text-white"
                          : "bg-[#43D17D]/10 text-[#43D17D]"
                      }`}
                    >
                      {isUser ? (
                        <UserRound size={20} />
                      ) : (
                        <Bot size={20} />
                      )}
                    </div>

                    {/* MESSAGE CONTENT */}

                    <div
                      className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl p-4 text-sm leading-7 md:max-w-[70%] ${
                        isUser
                          ? "bg-[#285c3c] text-white"
                          : "bg-[#26372c] text-gray-200"
                      }`}
                    >
                      {item.content || item.text}
                    </div>

                  </div>
                );
              })}

            {/* AI THINKING INDICATOR */}

            {sending && (
              <div className="flex items-center gap-3">

                <div className="rounded-xl bg-[#43D17D]/10 p-2 text-[#43D17D]">
                  <Bot size={20} />
                </div>

                <div className="flex items-center gap-2 rounded-2xl bg-[#26372c] p-4 text-sm text-gray-400">
                  <LoaderCircle
                    size={16}
                    className="animate-spin"
                  />

                  CellSense AI is thinking...
                </div>

              </div>
            )}

            <div ref={messagesEndRef} />

          </div>

          {/* ERROR MESSAGE */}

          {(chatError || error) && (
            <div className="mx-4 mb-3 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
              {chatError || error}
            </div>
          )}

          {/* INPUT SECTION */}

          <div className="border-t border-[#304237] p-4">

            {/* SUGGESTED QUESTIONS */}

            {!currentSession && messages.length === 0 && (
              <div className="mb-4 flex flex-wrap gap-2">

                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setMessage(suggestion)}
                    className="rounded-full border border-[#304237] px-3 py-2 text-xs text-gray-300 transition hover:border-[#43D17D] hover:text-[#43D17D]"
                  >
                    {suggestion}
                  </button>
                ))}

              </div>
            )}

            {/* MESSAGE FORM */}

            <form
              onSubmit={handleSend}
              className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] p-2"
            >

              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask CellSense AI anything about smartphones..."
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm outline-none"
                disabled={sending}
              />

              <button
                type="submit"
                disabled={!message.trim() || sending}
                className="rounded-lg bg-[#43D17D] p-3 text-[#101713] transition hover:bg-[#35bd6d] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Send message"
              >
                {sending ? (
                  <LoaderCircle
                    size={19}
                    className="animate-spin"
                  />
                ) : (
                  <Send size={19} />
                )}
              </button>

            </form>

            <p className="mt-3 flex items-center justify-center gap-1 text-center text-xs text-gray-500">
              <Sparkles size={13} />

              CellSense AI can make mistakes. Verify important product information.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}
