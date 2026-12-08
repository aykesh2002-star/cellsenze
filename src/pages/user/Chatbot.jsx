
import { useState } from "react";
import {
  Bot,
  Send,
  UserRound,
  Sparkles,
  Plus,
} from "lucide-react";

export default function Chatbot() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm CellSense AI. What kind of smartphone are you looking for today?",
    },
  ]);

  const suggestions = [
    "Best phones for photography",
    "Recommend a gaming phone",
    "Best phones under ₦500,000",
  ];

  const handleSend = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    const userMessage = message.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage },
      {
        role: "assistant",
        text: "Thanks for your question! The AI connection will be added when we connect the backend. I will help you compare phones and find one that matches your needs.",
      },
    ]);

    setMessage("");
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-[#101713] p-4 text-white md:p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">CellSense AI Assistant</h1>
          <p className="mt-2 text-sm text-gray-400">
            Your personal smartphone discovery assistant.
          </p>
        </div>

        <button
          onClick={() =>
            setMessages([
              {
                role: "assistant",
                text: "Hello! I'm CellSense AI. What kind of smartphone are you looking for today?",
              },
            ])
          }
          className="flex items-center gap-2 rounded-lg border border-[#304237] px-4 py-2 text-sm hover:border-[#43D17D]"
        >
          <Plus size={17} /> New Chat
        </button>
      </div>

      <div className="flex flex-1 flex-col rounded-2xl border border-[#304237] bg-[#1B2920]">
        <div className="flex items-center gap-3 border-b border-[#304237] p-4">
          <div className="rounded-xl bg-[#43D17D]/10 p-2 text-[#43D17D]">
            <Bot size={22} />
          </div>
          <div>
            <p className="font-bold">CellSense Assistant</p>
            <p className="text-xs text-[#43D17D]">Ready to help</p>
          </div>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-4 md:p-6">
          {messages.map((item, index) => (
            <div
              key={index}
              className={`flex gap-3 ${
                item.role === "user" ? "flex-row-reverse" : ""
              }`}
            >
              <div
                className={`h-9 w-9 shrink-0 rounded-xl p-2 ${
                  item.role === "user"
                    ? "bg-[#304237] text-white"
                    : "bg-[#43D17D]/10 text-[#43D17D]"
                }`}
              >
                {item.role === "user" ? (
                  <UserRound size={20} />
                ) : (
                  <Bot size={20} />
                )}
              </div>

              <div
                className={`max-w-[85%] rounded-2xl p-4 text-sm leading-7 md:max-w-[70%] ${
                  item.role === "user"
                    ? "bg-[#285c3c] text-white"
                    : "bg-[#26372c] text-gray-200"
                }`}
              >
                {item.text}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-[#304237] p-4">
          <div className="mb-4 flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => setMessage(suggestion)}
                className="rounded-full border border-[#304237] px-3 py-2 text-xs text-gray-300 hover:border-[#43D17D] hover:text-[#43D17D]"
              >
                {suggestion}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            className="flex items-center gap-3 rounded-xl border border-[#304237] bg-[#101713] p-2"
          >
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask CellSense AI anything about smartphones..."
              className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm outline-none"
            />

            <button
              type="submit"
              disabled={!message.trim()}
              className="rounded-lg bg-[#43D17D] p-3 text-[#101713] disabled:opacity-40"
              aria-label="Send message"
            >
              <Send size={19} />
            </button>
          </form>

          <p className="mt-3 text-center text-xs text-gray-500">
            CellSense AI can make mistakes. Verify important product information.
          </p>
        </div>
      </div>
    </div>
  );
}
