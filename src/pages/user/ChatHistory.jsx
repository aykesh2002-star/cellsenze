
import { Link } from "react-router-dom";
import { MessageSquare, Search, Clock } from "lucide-react";
import PageHeader from "../../component/common/PageHeader";

const chats = [
  { id: 1, title: "Best Samsung phones for gaming", date: "Today", messages: 8 },
  { id: 2, title: "iPhone 16 Pro vs Samsung S25 Ultra", date: "Yesterday", messages: 12 },
  { id: 3, title: "Phones with excellent cameras", date: "Dec 5, 2026", messages: 6 },
  { id: 4, title: "Best phones for students", date: "Dec 3, 2026", messages: 10 },
];

export default function ChatHistory() {
  return (
    <div className="min-h-screen bg-[#101713] p-5 text-white md:p-8">
      <PageHeader
        title="Chat History"
        description="View your previous conversations with CellSense AI."
      >
        <Link
          to="/account/chatbot"
          className="rounded-xl bg-[#43D17D] px-5 py-3 text-sm font-bold text-[#101713]"
        >
          New Conversation
        </Link>
      </PageHeader>

      <div className="mb-5 flex items-center gap-3 rounded-xl border border-[#304237] bg-[#1B2920] px-4">
        <Search size={19} className="text-[#43D17D]" />
        <input
          placeholder="Search conversations..."
          className="w-full bg-transparent py-4 text-sm outline-none"
        />
      </div>

      <div className="space-y-3">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#304237] bg-[#1B2920] p-5 transition hover:border-[#43D17D]/50"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-[#43D17D]/10 p-3 text-[#43D17D]">
                <MessageSquare size={21} />
              </div>

              <div>
                <h3 className="font-semibold">{chat.title}</h3>
                <p className="mt-2 text-xs text-gray-400">
                  {chat.messages} messages
                </p>
              </div>
            </div>

            <span className="flex items-center gap-2 text-xs text-gray-400">
              <Clock size={14} /> {chat.date}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
