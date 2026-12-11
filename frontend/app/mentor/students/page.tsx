"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutDashboard, CalendarDays, Users, MessageCircle, Settings, LogOut, Search, Code2, BookOpen, Clock, UserRound, } from "lucide-react";

const students = [
  {
    id: 1,
    name: "John Smith",
    email: "john@example.com",
    initials: "JS",
    interests: ["React", "Next.js", "TypeScript"],
    completedSessions: 8,
    upcomingSessions: 2,
    joined: "November 2026",
  },
  {
    id: 2,
    name: "Emma Wilson",
    email: "emma@example.com",
    initials: "EW",
    interests: ["Java", "Spring Boot", "SQL"],
    completedSessions: 5,
    upcomingSessions: 1,
    joined: "October 2026",
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "michael@example.com",
    initials: "MB",
    interests: ["JavaScript", "HTML", "CSS"],
    completedSessions: 12,
    upcomingSessions: 3,
    joined: "September 2026",
  },
  {
    id: 4,
    name: "Sophia Davis",
    email: "sophia@example.com",
    initials: "SD",
    interests: ["Python", "Django", "Machine Learning"],
    completedSessions: 6,
    upcomingSessions: 0,
    joined: "November 2026",
  },
];

export default function MentorStudentsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStudents = students.filter((student) => {
    const searchText = searchTerm.toLowerCase();

    return (
      student.name.toLowerCase().includes(searchText) ||
      student.email.toLowerCase().includes(searchText) ||
      student.interests.some((interest) =>
        interest.toLowerCase().includes(searchText)
      )
    );
  });

  const totalCompletedSessions = students.reduce(
    (total, student) => total + student.completedSessions,
    0
  );

  const totalUpcomingSessions = students.reduce(
    (total, student) => total + student.upcomingSessions,
    0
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
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white"
          >
            <CalendarDays size={20} />
            My Sessions
          </Link>

          <Link
            href="/mentor/students"
            className="flex items-center gap-3 rounded-lg bg-gray-800 px-4 py-3 font-semibold text-white"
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
            My Students
          </h1>

          <p className="mt-2 text-gray-500">
            View and manage students learning from you.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid gap-5 sm:grid-cols-3">

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                Total Students
              </p>
              <Users className="text-indigo-600" size={24} />
            </div>

            <p className="mt-3 text-3xl font-bold text-gray-900">
              {students.length}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                Completed Sessions
              </p>
              <BookOpen className="text-green-600" size={24} />
            </div>

            <p className="mt-3 text-3xl font-bold text-gray-900">
              {totalCompletedSessions}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                Upcoming Sessions
              </p>
              <Clock className="text-orange-600" size={24} />
            </div>

            <p className="mt-3 text-3xl font-bold text-gray-900">
              {totalUpcomingSessions}
            </p>
          </div>

        </div>

        {/* Search */}
        <div className="mb-6 rounded-xl border bg-white p-5 shadow-sm">

          <div className="relative">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search students by name, email or skill..."
              className="w-full rounded-lg border py-3 pl-12 pr-4 text-sm outline-none focus:border-indigo-500"
            />
          </div>

        </div>

        {/* Student List */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {filteredStudents.map((student) => (

            <div
              key={student.id}
              className="rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md"
            >

              {/* Student Information */}
              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-700">
                  {student.initials}
                </div>

                <div className="min-w-0">
                  <h2 className="truncate text-lg font-bold text-gray-900">
                    {student.name}
                  </h2>

                  <p className="truncate text-sm text-gray-500">
                    {student.email}
                  </p>
                </div>

              </div>

              {/* Interests */}
              <div className="mt-6">

                <h3 className="mb-3 text-sm font-semibold text-gray-700">
                  Learning Interests
                </h3>

                <div className="flex flex-wrap gap-2">

                  {student.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
                    >
                      {interest}
                    </span>
                  ))}

                </div>

              </div>

              {/* Session Statistics */}
              <div className="mt-6 grid grid-cols-2 gap-3 border-t pt-5">

                <div className="rounded-lg bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">
                    Completed
                  </p>

                  <p className="mt-1 text-xl font-bold text-gray-900">
                    {student.completedSessions}
                  </p>
                </div>

                <div className="rounded-lg bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">
                    Upcoming
                  </p>

                  <p className="mt-1 text-xl font-bold text-gray-900">
                    {student.upcomingSessions}
                  </p>
                </div>

              </div>

              {/* Joined Date */}
              <p className="mt-4 text-xs text-gray-400">
                Joined {student.joined}
              </p>

              {/* Actions */}
              <div className="mt-5 flex gap-3 border-t pt-5">

                <button
                  type="button"
                  disabled
                  title="Student profiles will be implemented later"
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold text-gray-400"
                >
                  <UserRound size={16} />
                  View Profile
                </button>

                <Link
                  href="/mentor/messages"
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  <MessageCircle size={16} />
                  Message
                </Link>

              </div>

            </div>

          ))}

        </div>

        {/* Empty Search Result */}
        {filteredStudents.length === 0 && (
          <div className="rounded-xl border bg-white py-16 text-center">
            <Users className="mx-auto mb-4 text-gray-300" size={40} />

            <h3 className="text-lg font-semibold text-gray-900">
              No students found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try searching with another name or skill.
            </p>
          </div>
        )}

      </main>
    </div>
  );
}
