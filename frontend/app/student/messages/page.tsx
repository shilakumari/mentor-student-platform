"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutDashboard, CalendarDays, Search, MessageCircle, Settings, LogOut, Send, Code2, Paperclip, MoreVertical, Video, } from "lucide-react";

const conversations = [
  {
    id: 1,
    name: "Alex Johnson",
    role: "Full Stack Developer",
    initials: "AJ",
    lastMessage: "Let's discuss React hooks.",
    time: "10:30 AM",
    online: true,
  },
  {
    id: 2,
    name: "Sarah Williams",
    role: "Java Backend Developer",
    initials: "SW",
    lastMessage: "I have shared the Spring Boot notes.",
    time: "Yesterday",
    online: false,
  },
  {
    id: 3,
    name: "David Miller",
    role: "Frontend Developer",
    initials: "DM",
    lastMessage: "Thank you for the session!",
    time: "Monday",
    online: false,
  },
];

const initialMessages = [
  {
    id: 1,
    sender: "mentor",
    text: "Hello! Welcome to your mentoring session.",
    time: "10:00 AM",
  },
  {
    id: 2,
    sender: "student",
    text: "Hello Alex! I want to improve my React skills.",
    time: "10:05 AM",
  },
  {
    id: 3,
    sender: "mentor",
    text: "Great! We can start with React hooks and component lifecycle.",
    time: "10:10 AM",
  },
  {
    id: 4,
    sender: "student",
    text: "That sounds good. I also want to understand useEffect.",
    time: "10:15 AM",
  },
  {
    id: 5,
    sender: "mentor",
    text: "Let's discuss React hooks.",
    time: "10:30 AM",
  },
];

export default function StudentMessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(1);
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState<
    Record<number, typeof initialMessages>
  >({
    1: initialMessages,
    2: [],
    3: [],
  });

  const selectedMentor = conversations.find(
    (conversation) => conversation.id === selectedConversation
  )!;

  const currentMessages = messages[selectedConversation] ?? [];

  function handleSendMessage() {
    if (!message.trim()) return;

    const newMessage = {
      id: Date.now(),
      sender: "student",
      text: message.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((previous) => ({
      ...previous,
      [selectedConversation]: [
        ...(previous[selectedConversation] ?? []),
        newMessage,
      ],
    }));

    setMessage("");
  }

  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-gray-800 bg-gray-900 p-6 md:flex">

        <Link href="/" className="mb-10 flex items-center gap-2">
          <Code2 className="text-indigo-400" size={30} />
          <span className="text-xl font-bold text-white">
            MentorConnect
          </span>
        </Link>

        <nav className="flex-1 space-y-2">

          <Link
            href="/student/dashboard"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          <Link
            href="/student/sessions"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white"
          >
            <CalendarDays size={20} />
            My Sessions
          </Link>

          <Link
            href="/student/mentors"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white"
          >
            <Search size={20} />
            Find Mentors
          </Link>

          <Link
            href="/student/messages"
            className="flex items-center gap-3 rounded-lg bg-gray-800 px-4 py-3 font-semibold text-white"
          >
            <MessageCircle size={20} />
            Messages
          </Link>

          <Link
            href="/student/settings"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white"
          >
            <Settings size={20} />
            Settings
          </Link>

        </nav>

        <Link
          href="/login"
          className="flex items-center gap-3 rounded-lg px-4 py-3 text-red-400 hover:bg-gray-800"
        >
          <LogOut size={20} />
          Logout
        </Link>

      </aside>

      {/* Main Content */}
      <main className="flex min-w-0 flex-1 flex-col p-4 md:p-8">

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Messages
          </h1>
          <p className="mt-2 text-gray-500">
            Communicate with your mentors.
          </p>
        </div>

        {/* Chat Layout */}
        <div className="flex min-h-[650px] flex-1 overflow-hidden rounded-xl border bg-white shadow-sm">

          {/* Conversation List */}
          <div className="w-full border-r md:w-80">

            <div className="border-b p-5">
              <h2 className="text-lg font-bold text-gray-900">
                Conversations
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Your mentor chats
              </p>
            </div>

            {conversations.map((conversation) => (
              <button
                key={conversation.id}
                type="button"
                onClick={() =>
                  setSelectedConversation(conversation.id)
                }
                className={`flex w-full items-center gap-3 border-b p-4 text-left transition ${
                  selectedConversation === conversation.id
                    ? "bg-indigo-50"
                    : "hover:bg-gray-50"
                }`}
              >
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                  {conversation.initials}
                  {conversation.online && (
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex justify-between gap-2">
                    <p className="truncate font-semibold text-gray-900">
                      {conversation.name}
                    </p>
                    <span className="shrink-0 text-xs text-gray-400">
                      {conversation.time}
                    </span>
                  </div>

                  <p className="truncate text-sm text-gray-500">
                    {conversation.lastMessage}
                  </p>
                </div>
              </button>
            ))}

          </div>

          {/* Chat Window */}
          <div className="hidden min-w-0 flex-1 flex-col md:flex">

            {/* Chat Header */}
            <div className="flex items-center justify-between border-b p-5">

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                  {selectedMentor.initials}
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    {selectedMentor.name}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {selectedMentor.role}
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  disabled
                  title="Video calling will be implemented later"
                  className="rounded-lg p-2 text-gray-400"
                >
                  <Video size={20} />
                </button>

                <button
                  type="button"
                  disabled
                  title="More options coming soon"
                  className="rounded-lg p-2 text-gray-400"
                >
                  <MoreVertical size={20} />
                </button>
              </div>

            </div>

            {/* Messages */}
            <div className="flex-1 space-y-5 overflow-y-auto bg-gray-50 p-5">

              {currentMessages.length === 0 && (
                <p className="py-10 text-center text-sm text-gray-500">
                  No messages yet. Start the conversation!
                </p>
              )}

              {currentMessages.map((chatMessage) => (
                <div
                  key={chatMessage.id}
                  className={`flex ${
                    chatMessage.sender === "student"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-xl px-4 py-3 ${
                      chatMessage.sender === "student"
                        ? "bg-indigo-600 text-white"
                        : "border bg-white text-gray-800"
                    }`}
                  >
                    <p className="text-sm">
                      {chatMessage.text}
                    </p>

                    <p
                      className={`mt-2 text-right text-xs ${
                        chatMessage.sender === "student"
                          ? "text-indigo-200"
                          : "text-gray-400"
                      }`}
                    >
                      {chatMessage.time}
                    </p>
                  </div>
                </div>
              ))}

            </div>

            {/* Message Input */}
            <div className="border-t bg-white p-4">

              <div className="flex items-center gap-3">

                <button
                  type="button"
                  disabled
                  title="Attachments coming soon"
                  className="text-gray-400"
                >
                  <Paperclip size={20} />
                </button>

                <input
                  type="text"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") handleSendMessage();
                  }}
                  placeholder="Type your message..."
                  className="flex-1 rounded-lg border px-4 py-3 text-sm outline-none focus:border-indigo-500"
                />

                <button
                  type="button"
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                  className="rounded-lg bg-indigo-600 p-3 text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send size={18} />
                </button>

              </div>

            </div>

          </div>

        </div>

      </main>
    </div>
  );
}

