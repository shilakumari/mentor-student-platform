"use client";

import Link from "next/link";
import { LayoutDashboard, CalendarDays, Users, MessageCircle, Settings, LogOut, Clock, Video, Code2, CheckCircle, XCircle, UserRound, } from "lucide-react";

const sessions = [
  {
    id: 1,
    student: "John Smith",
    topic: "React and Next.js Mentoring",
    date: "December 12, 2026",
    time: "10:00 AM - 11:00 AM",
    status: "Upcoming",
    price: 500,
    initials: "JS",
  },
  {
    id: 2,
    student: "Emma Wilson",
    topic: "Java and Spring Boot Fundamentals",
    date: "December 14, 2026",
    time: "02:00 PM - 03:00 PM",
    status: "Upcoming",
    price: 400,
    initials: "EW",
  },
  {
    id: 3,
    student: "Michael Brown",
    topic: "JavaScript and TypeScript",
    date: "December 08, 2026",
    time: "11:00 AM - 12:00 PM",
    status: "Completed",
    price: 450,
    initials: "MB",
  },
];

export default function MentorSessionsPage() {
  const upcomingSessions = sessions.filter(
    (session) => session.status === "Upcoming"
  );

  const completedSessions = sessions.filter(
    (session) => session.status === "Completed"
  );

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
            href="/mentor/dashboard"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          <Link
            href="/mentor/sessions"
            className="flex items-center gap-3 rounded-lg bg-gray-800 px-4 py-3 font-semibold text-white"
          >
            <CalendarDays size={20} />
            My Sessions
          </Link>

          <Link
            href="/mentor/students"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white"
          >
            <Users size={20} />
            My Students
          </Link>

          <Link
            href="/mentor/messages"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white"
          >
            <MessageCircle size={20} />
            Messages
          </Link>

          <Link
            href="/mentor/settings"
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
      <main className="flex-1 p-6 md:p-10">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            My Sessions
          </h1>

          <p className="mt-2 text-gray-500">
            Manage your mentoring sessions and student meetings.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2">

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                Upcoming Sessions
              </p>
              <CalendarDays className="text-indigo-600" size={24} />
            </div>

            <p className="mt-3 text-3xl font-bold text-gray-900">
              {upcomingSessions.length}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                Completed Sessions
              </p>
              <CheckCircle className="text-green-600" size={24} />
            </div>

            <p className="mt-3 text-3xl font-bold text-gray-900">
              {completedSessions.length}
            </p>
          </div>

        </div>

        {/* Session List */}
        <div className="space-y-6">

          {sessions.map((session) => (

            <div
              key={session.id}
              className="rounded-xl border bg-white p-6 shadow-sm"
            >

              <div className="flex flex-col justify-between gap-5 lg:flex-row">

                {/* Student Information */}
                <div className="flex gap-4">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-700">
                    {session.initials}
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-gray-900">
                      {session.student}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      Student
                    </p>

                    <p className="mt-2 font-medium text-gray-800">
                      {session.topic}
                    </p>
                  </div>

                </div>

                {/* Session Status */}
                <div>
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-semibold ${
                      session.status === "Upcoming"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {session.status}
                  </span>
                </div>

              </div>

              {/* Session Details */}
              <div className="mt-6 grid gap-4 border-t pt-5 sm:grid-cols-3">

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CalendarDays size={18} className="text-indigo-600" />
                  {session.date}
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock size={18} className="text-indigo-600" />
                  {session.time}
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">
                    ₹{session.price}
                  </span>
                  / session
                </div>

              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-wrap gap-3 border-t pt-5">

                {session.status === "Upcoming" ? (
                  <button
                    type="button"
                    disabled
                    title="Video sessions will be implemented later"
                    className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white opacity-60"
                  >
                    <Video size={16} />
                    Start Session (Coming Soon)
                  </button>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <CheckCircle size={18} />
                    Session Completed
                  </div>
                )}

                <button
                  type="button"
                  disabled
                  title="Student details will be implemented later"
                  className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold text-gray-400"
                >
                  <UserRound size={16} />
                  View Student (Coming Soon)
                </button>

                <button
                  type="button"
                  disabled
                  title="Cancellation will be implemented later"
                  className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold text-gray-400"
                >
                  <XCircle size={16} />
                  Cancel Session (Coming Soon)
                </button>

              </div>

            </div>

          ))}

        </div>

      </main>
    </div>
  );
}

