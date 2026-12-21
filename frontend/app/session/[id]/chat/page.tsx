"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Send, Code2, Copy, Video, Monitor, MessageCircle, User, } from "lucide-react";

type Message = {
  id: number;
  sender: string;
  role: string;
  text: string;
  time: string;
  type: "text" | "code";
  code?: string;
  language?: string;
};

export default function SessionChatPage() {
  const [message, setMessage] = useState("");
  const [code, setCode] = useState("");
  const [showCodeForm, setShowCodeForm] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "Alex Johnson",
      role: "Mentor",
      text: "Welcome to the session! Let's work on React components today.",
      time: "10:00 AM",
      type: "text",
    },
    {
      id: 2,
      sender: "You",
      role: "Student",
      text: "Thank you! I would like to understand React useState better.",
      time: "10:02 AM",
      type: "text",
    },
    {
      id: 3,
      sender: "Alex Johnson",
      role: "Mentor",
      text: "Here is a simple example of useState:",
      time: "10:04 AM",
      type: "text",
    },
    {
      id: 4,
      sender: "Alex Johnson",
      role: "Mentor",
      text: "React useState example",
      time: "10:05 AM",
      type: "code",
      language: "javascript",
      code: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}

export default Counter;`,
    },
  ]);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const newMessage: Message = {
      id: Date.now(),
      sender: "You",
      role: "Student",
      text: message.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      type: "text",
    };

    setMessages((previous) => [...previous, newMessage]);
    setMessage("");
  };

  const handleSendCode = () => {
    if (!code.trim()) return;

    const newMessage: Message = {
      id: Date.now(),
      sender: "You",
      role: "Student",
      text: "Shared a code snippet",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      type: "code",
      language: "javascript",
      code: code.trim(),
    };

    setMessages((previous) => [...previous, newMessage]);
    setCode("");
    setShowCodeForm(false);
  };

  const handleCopyCode = async (snippet: string) => {
    try {
      await navigator.clipboard.writeText(snippet);
      alert("Code copied successfully!");
    } catch {
      alert("Unable to copy code. Please copy it manually.");
    }
  };

  return (
    <div className="flex h-screen flex-col bg-gray-950 text-white">

      {/* Header */}
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-gray-800 px-4 sm:px-6">

        <div className="flex items-center gap-3">
          <Link
            href="/student/sessions"
            className="text-gray-400 hover:text-white"
          >
            <ArrowLeft size={20} />
          </Link>

          <div>
            <h1 className="text-sm font-semibold sm:text-base">
              Session Chat
            </h1>
            <p className="text-xs text-gray-400">
              React Development • Session #1
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/session/1/workspace"
            className="flex items-center gap-2 rounded-lg bg-gray-800 px-3 py-2 text-xs hover:bg-gray-700"
          >
            <Code2 size={16} />
            <span className="hidden sm:inline">Workspace</span>
          </Link>

          <Link
            href="/session/1/video"
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-xs hover:bg-indigo-700"
          >
            <Video size={16} />
            <span className="hidden sm:inline">Video</span>
          </Link>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex min-h-0 flex-1">

        {/* Chat Area */}
        <main className="flex min-w-0 flex-1 flex-col">

          {/* Chat Heading */}
          <div className="border-b border-gray-800 p-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600">
                <User size={20} />
              </div>

              <div>
                <h2 className="text-sm font-semibold">
                  Alex Johnson
                </h2>
                <p className="text-xs text-green-400">
                  Mentor • Session participant
                </p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">

            {messages.map((item) => (
              <div
                key={item.id}
                className={`flex ${
                  item.sender === "You" ? "justify-end" : "justify-start"
                }`}
              >
                <div className="max-w-[90%] sm:max-w-[75%]">

                  <div className="mb-1 flex items-center gap-2 text-xs text-gray-400">
                    <span className="font-semibold text-gray-300">
                      {item.sender}
                    </span>
                    <span>{item.role}</span>
                    <span>{item.time}</span>
                  </div>

                  <div className={`rounded-xl p-4 ${
                    item.sender === "You"
                      ? "bg-indigo-600"
                      : "bg-gray-800"
                  }`}>

                    <p className="mb-2 text-sm">
                      {item.text}
                    </p>

                    {item.type === "code" && item.code && (
                      <div className="overflow-hidden rounded-lg border border-gray-700 bg-gray-950">

                        <div className="flex items-center justify-between border-b border-gray-800 px-3 py-2">
                          <span className="text-xs text-gray-400">
                            {item.language}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleCopyCode(item.code!)}
                            className="flex items-center gap-1 text-xs text-gray-400 hover:text-white"
                          >
                            <Copy size={13} />
                            Copy
                          </button>
                        </div>

                        <pre className="overflow-x-auto p-3 text-xs leading-6 text-green-300">
                          <code>{item.code}</code>
                        </pre>

                      </div>
                    )}

                  </div>
                </div>
              </div>
            ))}

          </div>

          {/* Code Sharing Form */}
          {showCodeForm && (
            <div className="border-t border-gray-800 bg-gray-900 p-4">

              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold">
                  Share Code Snippet
                </h3>

                <button
                  type="button"
                  onClick={() => setShowCodeForm(false)}
                  className="text-xs text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
              </div>

              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Paste your code here..."
                rows={6}
                className="w-full rounded-lg border border-gray-700 bg-gray-950 p-3 font-mono text-sm text-white outline-none focus:border-indigo-500"
              />

              <button
                type="button"
                onClick={handleSendCode}
                className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold hover:bg-indigo-700"
              >
                Share Snippet
              </button>

            </div>
          )}

          {/* Message Input */}
          <div className="border-t border-gray-800 bg-gray-900 p-4">

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >

              <button
                type="button"
                onClick={() => setShowCodeForm(!showCodeForm)}
                className="rounded-lg border border-gray-700 p-3 text-gray-300 hover:bg-gray-800"
                title="Share code"
              >
                <Code2 size={19} />
              </button>

              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a message..."
                className="min-w-0 flex-1 rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />

              <button
                type="submit"
                className="rounded-lg bg-indigo-600 p-3 transition hover:bg-indigo-700"
                title="Send message"
              >
                <Send size={19} />
              </button>

            </form>

          </div>

        </main>

        {/* Session Information Sidebar */}
        <aside className="hidden w-72 shrink-0 border-l border-gray-800 bg-gray-900 p-5 lg:block">

          <h2 className="mb-5 text-sm font-semibold">
            Session Information
          </h2>

          <div className="space-y-5">

            <div>
              <p className="text-xs text-gray-500">Mentor</p>
              <p className="mt-1 text-sm">Alex Johnson</p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Topic</p>
              <p className="mt-1 text-sm">React Development</p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Duration</p>
              <p className="mt-1 text-sm">60 Minutes</p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Participants</p>
              <p className="mt-1 text-sm">2 People</p>
            </div>

            <div className="rounded-lg border border-gray-700 p-3">
              <div className="mb-2 flex items-center gap-2 text-indigo-400">
                <MessageCircle size={17} />
                <span className="text-sm font-semibold">
                  Session Chat
                </span>
              </div>

              <p className="text-xs leading-5 text-gray-400">
                Discuss problems, ask questions, and share code snippets during your mentoring session.
              </p>
            </div>

            <div className="rounded-lg border border-gray-700 p-3">
              <div className="mb-2 flex items-center gap-2 text-indigo-400">
                <Monitor size={17} />
                <span className="text-sm font-semibold">
                  Code Workspace
                </span>
              </div>

              <Link
                href="/session/1/workspace"
                className="text-xs text-indigo-400 hover:text-indigo-300"
              >
                Open Code Editor →
              </Link>
            </div>

          </div>

        </aside>

      </div>
    </div>
  );
}

