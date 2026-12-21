
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Mic,
  MicOff,
  Video,
  VideoOff,
  MonitorUp,
  PhoneOff,
  Users,
  MessageCircle,
  Settings,
  Maximize2,
  Circle,
} from "lucide-react";

export default function VideoSessionPage() {
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [showParticipants, setShowParticipants] = useState(true);
  const [showChat, setShowChat] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    setMessages((previousMessages) => [
      ...previousMessages,
      message.trim(),
    ]);

    setMessage("");
  };

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-gray-950 text-white">

      {/* Header */}
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-gray-800 px-4 sm:px-6">

        <div className="flex items-center gap-3">
          <Link
            href="/session/1/workspace"
            className="text-gray-400 transition hover:text-white"
          >
            <ArrowLeft size={20} />
          </Link>

          <div>
            <h1 className="text-sm font-semibold sm:text-base">
              Video Mentoring Session
            </h1>

            <p className="text-xs text-gray-400">
              React Development • Session #1
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-green-400">
          <Circle size={9} fill="currentColor" />
          <span className="hidden sm:inline">Session in progress</span>
          <span className="sm:hidden">Live</span>
        </div>

      </header>

      {/* Main Content */}
      <div className="flex min-h-0 flex-1">

        {/* Video Area */}
        <main className="flex min-w-0 flex-1 flex-col">

          {/* Video Grid */}
          <div className="flex flex-1 flex-col items-center justify-center gap-4 overflow-auto p-4 sm:p-6">

            <div className="grid w-full max-w-6xl flex-1 grid-cols-1 gap-4 md:grid-cols-2">

              {/* Mentor Video */}
              <div className="relative flex min-h-64 items-center justify-center overflow-hidden rounded-2xl border border-gray-800 bg-gray-900">

                <div className="flex flex-col items-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-indigo-600 text-3xl font-bold">
                    AJ
                  </div>

                  <p className="mt-4 text-sm font-semibold">
                    Alex Johnson
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Mentor
                  </p>
                </div>

                <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-black/50 px-3 py-2 text-xs">
                  <Mic size={14} />
                  Alex Johnson
                </div>

                <span className="absolute right-4 top-4 rounded-md bg-green-600 px-2 py-1 text-xs">
                  Host
                </span>

              </div>

              {/* Student Video */}
              <div className="relative flex min-h-64 items-center justify-center overflow-hidden rounded-2xl border border-gray-800 bg-gray-900">

                {isCameraOn ? (
                  <div className="flex flex-col items-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-purple-600 text-3xl font-bold">
                      ST
                    </div>

                    <p className="mt-4 text-sm font-semibold">
                      You
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Student
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center text-gray-400">
                    <VideoOff size={42} />
                    <p className="mt-3 text-sm">Camera is off</p>
                  </div>
                )}

                <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-black/50 px-3 py-2 text-xs">
                  {isMicOn ? (
                    <Mic size={14} />
                  ) : (
                    <MicOff size={14} />
                  )}
                  You
                </div>

                <span className="absolute right-4 top-4 rounded-md bg-indigo-600 px-2 py-1 text-xs">
                  You
                </span>

              </div>

            </div>

            {/* Screen Sharing Status */}
            {isScreenSharing && (
              <div className="w-full max-w-6xl rounded-lg border border-indigo-500/30 bg-indigo-500/10 p-3 text-center text-sm text-indigo-300">
                <MonitorUp size={17} className="mr-2 inline" />
                Screen sharing is enabled in this interface (preview only).
              </div>
            )}

          </div>

          {/* Meeting Controls */}
          <div className="flex shrink-0 flex-wrap items-center justify-center gap-3 border-t border-gray-800 bg-gray-900 px-3 py-5 sm:gap-5">

            {/* Microphone */}
            <button
              type="button"
              onClick={() => setIsMicOn(!isMicOn)}
              className={`flex h-12 w-12 items-center justify-center rounded-full transition ${
                isMicOn
                  ? "bg-gray-700 hover:bg-gray-600"
                  : "bg-red-600 hover:bg-red-700"
              }`}
              title={isMicOn ? "Mute microphone" : "Unmute microphone"}
            >
              {isMicOn ? <Mic size={20} /> : <MicOff size={20} />}
            </button>

            {/* Camera */}
            <button
              type="button"
              onClick={() => setIsCameraOn(!isCameraOn)}
              className={`flex h-12 w-12 items-center justify-center rounded-full transition ${
                isCameraOn
                  ? "bg-gray-700 hover:bg-gray-600"
                  : "bg-red-600 hover:bg-red-700"
              }`}
              title={isCameraOn ? "Turn camera off" : "Turn camera on"}
            >
              {isCameraOn ? <Video size={20} /> : <VideoOff size={20} />}
            </button>

            {/* Screen Sharing */}
            <button
              type="button"
              onClick={() => setIsScreenSharing(!isScreenSharing)}
              className={`flex h-12 w-12 items-center justify-center rounded-full transition ${
                isScreenSharing
                  ? "bg-indigo-600 hover:bg-indigo-700"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
              title="Toggle screen sharing UI"
            >
              <MonitorUp size={20} />
            </button>

            {/* Participants */}
            <button
              type="button"
              onClick={() => {
                setShowParticipants(!showParticipants);
                setShowChat(false);
              }}
              className={`flex h-12 w-12 items-center justify-center rounded-full transition ${
                showParticipants
                  ? "bg-indigo-600 hover:bg-indigo-700"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
              title="Participants"
            >
              <Users size={20} />
            </button>

            {/* Chat */}
            <button
              type="button"
              onClick={() => {
                setShowChat(!showChat);
                setShowParticipants(false);
              }}
              className={`flex h-12 w-12 items-center justify-center rounded-full transition ${
                showChat
                  ? "bg-indigo-600 hover:bg-indigo-700"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
              title="Chat"
            >
              <MessageCircle size={20} />
            </button>

            {/* Leave Session */}
            <Link
              href="/student/sessions"
              className="flex h-12 items-center gap-2 rounded-full bg-red-600 px-5 text-sm font-semibold transition hover:bg-red-700"
            >
              <PhoneOff size={18} />
              <span className="hidden sm:inline">Leave</span>
            </Link>

          </div>

        </main>

        {/* Right Sidebar */}
        {(showParticipants || showChat) && (
          <aside className="flex w-72 shrink-0 flex-col border-l border-gray-800 bg-gray-900">

            {/* Sidebar Header */}
            <div className="flex items-center justify-between border-b border-gray-800 p-4">

              <h2 className="text-sm font-semibold">
                {showChat ? "Session Chat" : "Participants"}
              </h2>

              <button
                type="button"
                onClick={() => {
                  setShowParticipants(false);
                  setShowChat(false);
                }}
                className="text-xs text-gray-400 hover:text-white"
              >
                Close
              </button>

            </div>

            {showParticipants ? (
              <div className="space-y-4 p-4">

                <p className="text-xs text-gray-400">
                  2 people in this session
                </p>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold">
                    AJ
                  </div>

                  <div>
                    <p className="text-sm font-medium">
                      Alex Johnson
                    </p>
                    <p className="text-xs text-gray-400">
                      Mentor • Host
                    </p>
                  </div>

                  <span className="ml-auto h-2 w-2 rounded-full bg-green-500" />
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-600 text-sm font-bold">
                    ST
                  </div>

                  <div>
                    <p className="text-sm font-medium">
                      You
                    </p>
                    <p className="text-xs text-gray-400">
                      Student
                    </p>
                  </div>

                  <span className="ml-auto h-2 w-2 rounded-full bg-green-500" />
                </div>

              </div>
            ) : (
              <div className="flex min-h-0 flex-1 flex-col">

                <div className="flex-1 space-y-3 overflow-y-auto p-4">

                  {messages.length === 0 ? (
                    <p className="text-center text-xs text-gray-500">
                      No messages yet. Start the conversation!
                    </p>
                  ) : (
                    messages.map((item, index) => (
                      <div
                        key={index}
                        className="rounded-lg bg-gray-800 p-3 text-sm"
                      >
                        <p className="mb-1 text-xs font-semibold text-indigo-400">
                          You
                        </p>
                        <p className="break-words text-gray-200">
                          {item}
                        </p>
                      </div>
                    ))
                  )}

                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex gap-2 border-t border-gray-800 p-3"
                >
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="min-w-0 flex-1 rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm outline-none focus:border-indigo-500"
                  />

                  <button
                    type="submit"
                    className="rounded-lg bg-indigo-600 px-3 text-sm font-semibold hover:bg-indigo-700"
                  >
                    Send
                  </button>
                </form>

              </div>
            )}

          </aside>
        )}

      </div>
    </div>
  );
}

