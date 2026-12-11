"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutDashboard, CalendarDays, Users, MessageCircle, Settings, LogOut, Search, Send, Paperclip, Video, MoreVertical, ArrowLeft, } from "lucide-react";

type Message = {
  id: number;
  sender: "mentor" | "student";
  text: string;
  time: string;
};

type Conversation = {
  id: number;
  name: string;
  email: string;
  initials: string;
  course: string;
  lastMessage: string;
  time: string;
  unread: number;
  messages: Message[];
};

const initialConversations: Conversation[] = [
  {
    id: 1,
    name: "John Smith",
    email: "john@example.com",
    initials: "JS",
    course: "React & Next.js",
    lastMessage: "Thank you for explaining React hooks!",
    time: "10:30 AM",
    unread: 2,
    messages: [
      {
        id: 1,
        sender: "student",
        text: "Hello! I have a question about React hooks.",
        time: "10:15 AM",
      },
      {
        id: 2,
        sender: "mentor",
        text: "Sure! Which part are you having trouble with?",
        time: "10:20 AM",
      },
      {
        id: 3,
        sender: "student",
        text: "I am confused about useEffect.",
        time: "10:25 AM",
      },
      {
        id: 4,
        sender: "student",
        text: "Thank you for explaining React hooks!",
        time: "10:30 AM",
      },
    ],
  },
  {
    id: 2,
    name: "Emma Wilson",
    email: "emma@example.com",
    initials: "EW",
    course: "Java & Spring Boot",
    lastMessage: "Can we schedule another session?",
    time: "Yesterday",
    unread: 1,
    messages: [
      {
        id: 1,
        sender: "student",
        text: "I completed the Spring Boot assignment.",
        time: "Yesterday",
      },
      {
        id: 2,
        sender: "mentor",
        text: "Excellent work! Keep practicing.",
        time: "Yesterday",
      },
      {
        id: 3,
        sender: "student",
        text: "Can we schedule another session?",
        time: "Yesterday",
      },
    ],
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "michael@example.com",
    initials: "MB",
    course: "JavaScript Fundamentals",
    lastMessage: "I will share my assignment soon.",
    time: "Monday",
    unread: 0,
    messages: [
      {
        id: 1,
        sender: "mentor",
        text: "Please complete the JavaScript practice tasks.",
        time: "Monday",
      },
      {
        id: 2,
        sender: "student",
        text: "I will share my assignment soon.",
        time: "Monday",
      },
    ],
  },
];

export default function MentorMessagesPage() {
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedId, setSelectedId] = useState(1);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const selectedConversation = conversations.find(
    (conversation) => conversation.id === selectedId
  );

  const filteredConversations = conversations.filter(
    (conversation) =>
      conversation.name.toLowerCase().includes(search.toLowerCase()) ||
      conversation.course.toLowerCase().includes(search.toLowerCase())
  );

  function sendMessage() {
    if (!message.trim() || !selectedConversation) return;

    const newMessage: Message = {
      id: Date.now(),
      sender: "mentor",
      text: message.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === selectedId
          ? {
              ...conversation,
              messages: [...conversation.messages, newMessage],
              lastMessage: newMessage.text,
              time: newMessage.time,
            }
          : conversation
      )
    );

    setMessage("");
  }

  function openConversation(id: number) {
    setSelectedId(id);

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === id
          ? { ...conversation, unread: 0 }
          : conversation
      )
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-shrink-0 flex-col bg-gray-900 text-white md:flex">
        <div className="border-b border-gray-800 px-6 py-6">
          <h1 className="text-xl font-bold">MentorConnect</h1>
          <p className="mt-1 text-xs text-gray-400">Mentor Dashboard</p>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-6">
          <Link href="/mentor/dashboard" className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 hover:text-white">
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link href="/mentor/sessions" className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 hover:text-white">
            <CalendarDays size={19} />
            My Sessions
          </Link>

          <Link href="/mentor/students" className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 hover:text-white">
            <Users size={19} />
            My Students
          </Link>

          <Link href="/mentor/messages" className="flex items-center gap-3 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white">
            <MessageCircle size={19} />
            Messages
          </Link>

          <Link href="/mentor/settings" className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 hover:text-white">
            <Settings size={19} />
            Settings
          </Link>
        </nav>

        <div className="border-t border-gray-800 p-4">
          <Link href="/login" className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 hover:text-white">
            <LogOut size={19} />
            Logout
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex min-w-0 flex-1 flex-col">
        <header className="border-b border-gray-200 bg-white px-6 py-5">
          <div className="flex items-center gap-3">
            <Link href="/mentor/dashboard" className="text-gray-500 hover:text-indigo-600 md:hidden">
              <ArrowLeft size={21} />
            </Link>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Messages</h2>
              <p className="mt-1 text-sm text-gray-500">
                Communicate with your students
              </p>
            </div>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-4 p-4 md:flex-row md:p-6">
          {/* Conversation List */}
          <section className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white md:w-80">
            <div className="border-b border-gray-200 p-4">
              <h3 className="mb-3 font-semibold text-gray-900">
                Conversations
              </h3>

              <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2">
                <Search size={17} className="text-gray-400" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search students..."
                  className="w-full text-sm outline-none"
                />
              </div>
            </div>

            <div className="divide-y divide-gray-100">
              {filteredConversations.map((conversation) => (
                <button
                  key={conversation.id}
                  onClick={() => openConversation(conversation.id)}
                  className={`flex w-full items-start gap-3 p-4 text-left transition-colors ${
                    selectedId === conversation.id
                      ? "bg-indigo-50"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                    {conversation.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-gray-900">
                        {conversation.name}
                      </p>
                      <span className="text-xs text-gray-400">
                        {conversation.time}
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-gray-500">
                      {conversation.course}
                    </p>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <p className="truncate text-xs text-gray-500">
                        {conversation.lastMessage}
                      </p>

                      {conversation.unread > 0 && (
                        <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-xs text-white">
                          {conversation.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))}

              {filteredConversations.length === 0 && (
                <p className="p-6 text-center text-sm text-gray-500">
                  No conversations found.
                </p>
              )}
            </div>
          </section>

          {/* Chat Window */}
          <section className="flex min-h-[550px] min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white">
            {selectedConversation ? (
              <>
                <div className="flex items-center justify-between border-b border-gray-200 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                      {selectedConversation.initials}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {selectedConversation.name}
                      </h3>
                      <p className="text-xs text-gray-500">
                        {selectedConversation.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-400">
                    <button type="button" disabled title="Video calling coming later">
                      <Video size={19} />
                    </button>
                    <button type="button" disabled title="More options coming later">
                      <MoreVertical size={19} />
                    </button>
                  </div>
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-5">
                  {selectedConversation.messages.map((item) => (
                    <div
                      key={item.id}
                      className={`flex ${
                        item.sender === "mentor"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                          item.sender === "mentor"
                            ? "rounded-br-sm bg-indigo-600 text-white"
                            : "rounded-bl-sm border border-gray-200 bg-white text-gray-800"
                        }`}
                      >
                        <p className="text-sm">{item.text}</p>
                        <p
                          className={`mt-2 text-right text-[10px] ${
                            item.sender === "mentor"
                              ? "text-indigo-100"
                              : "text-gray-400"
                          }`}
                        >
                          {item.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    sendMessage();
                  }}
                  className="flex items-center gap-3 border-t border-gray-200 p-4"
                >
                  <button type="button" disabled title="Attachments coming later" className="text-gray-400">
                    <Paperclip size={20} />
                  </button>

                  <input
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Type your message..."
                    className="min-w-0 flex-1 rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  />

                  <button
                    type="submit"
                    disabled={!message.trim()}
                    className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Send size={17} />
                    <span className="hidden sm:inline">Send</span>
                  </button>
                </form>
              </>
            ) : (
              <div className="flex flex-1 items-center justify-center p-6 text-center text-gray-500">
                Select a conversation to view messages.
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

