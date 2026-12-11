
import Link from "next/link";
import { Code2, LayoutDashboard, CalendarDays, Users, MessageCircle, Settings, LogOut, Bell, Clock, Video, Star, ArrowUpRight, UserRound, } from "lucide-react";

const upcomingSessions = [
  {
    student: "John Smith",
    topic: "React.js Fundamentals",
    date: "12 Dec 2026",
    time: "10:00 AM",
  },
  {
    student: "Emma Wilson",
    topic: "Java & Spring Boot",
    date: "13 Dec 2026",
    time: "02:00 PM",
  },
];

const recentStudents = [
  {
    name: "John Smith",
    topic: "React.js",
    initials: "JS",
  },
  {
    name: "Emma Wilson",
    topic: "Java Development",
    initials: "EW",
  },
  {
    name: "Ryan Taylor",
    topic: "Data Structures",
    initials: "RT",
  },
];

export default function MentorDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <aside className="hidden w-64 flex-col bg-gray-900 p-6 text-white md:flex">

        <Link href="/" className="mb-10 flex items-center gap-2">
          <div className="rounded-lg bg-indigo-600 p-2">
            <Code2 size={24} />
          </div>
          <span className="text-lg font-bold">
            Mentor-Student
          </span>
        </Link>

        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Main Menu
        </p>

        <nav className="space-y-2">
          <Link
            href="/mentor/dashboard"
            className="flex items-center gap-3 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium"
          >
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 hover:bg-gray-800">
            <CalendarDays size={19} />
            My Sessions
          </div>

          <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 hover:bg-gray-800">
            <Users size={19} />
            My Students
          </div>

          <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 hover:bg-gray-800">
            <MessageCircle size={19} />
            Messages
          </div>

          <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 hover:bg-gray-800">
            <Settings size={19} />
            Settings
          </div>
        </nav>

        <div className="mt-auto border-t border-gray-700 pt-5">
          <Link
            href="/login"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 hover:bg-gray-800"
          >
            <LogOut size={19} />
            Logout
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1">

        {/* Top Navbar */}
        <header className="flex items-center justify-between border-b bg-white px-5 py-4 md:px-8">

          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Mentor Dashboard
            </h1>
            <p className="text-sm text-gray-500">
              Manage your teaching activities.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Notifications"
              className="rounded-lg border p-2 text-gray-500"
            >
              <Bell size={19} />
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
              M
            </div>
          </div>
        </header>

        <div className="space-y-8 p-5 md:p-8">

          {/* Welcome Section */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              Welcome back, Mentor! 👋
            </h2>
            <p className="mt-2 text-gray-500">
              Inspire students and share your knowledge.
            </p>
          </section>

          {/* Overview Cards */}
          <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

            <div className="rounded-xl border bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  Total Students
                </span>
                <Users className="text-indigo-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900">28</h3>
              <p className="mt-2 text-xs text-gray-500">
                Students mentored
              </p>
            </div>

            <div className="rounded-xl border bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  Upcoming Sessions
                </span>
                <CalendarDays className="text-orange-500" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900">5</h3>
              <p className="mt-2 text-xs text-gray-500">
                Scheduled sessions
              </p>
            </div>

            <div className="rounded-xl border bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  Teaching Hours
                </span>
                <Clock className="text-green-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900">86</h3>
              <p className="mt-2 text-xs text-gray-500">
                Total hours taught
              </p>
            </div>

            <div className="rounded-xl border bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  Average Rating
                </span>
                <Star className="text-yellow-500" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900">4.9</h3>
              <p className="mt-2 text-xs text-gray-500">
                Student feedback
              </p>
            </div>

          </section>

          {/* Quick Actions */}
          <section className="grid gap-5 md:grid-cols-2">

            <div className="rounded-xl bg-indigo-600 p-6 text-white">
              <div className="flex items-center gap-3">
                <CalendarDays size={28} />
                <h3 className="text-lg font-bold">
                  Manage Availability
                </h3>
              </div>

              <p className="mt-3 text-sm text-indigo-100">
                Manage your schedule and let students book mentoring sessions.
              </p>

              <button
                type="button"
                className="mt-5 flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
              >
                Set Availability
                <ArrowUpRight size={17} />
              </button>
            </div>

            <div className="rounded-xl bg-gray-900 p-6 text-white">
              <div className="flex items-center gap-3">
                <Video size={28} />
                <h3 className="text-lg font-bold">
                  Start a Session
                </h3>
              </div>

              <p className="mt-3 text-sm text-gray-300">
                Connect with students through live mentoring sessions.
              </p>

              <button
                type="button"
                className="mt-5 flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-100"
              >
                Start Meeting
                <ArrowUpRight size={17} />
              </button>
            </div>

          </section>

          {/* Upcoming Sessions */}
          <section className="rounded-xl border bg-white p-6 shadow-sm">

            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">
                Upcoming Sessions
              </h3>

              <button type="button"
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
              >
                View All
              </button>
            </div>

            <div className="space-y-4">
              {upcomingSessions.map((session) => (
                <div
                  key={session.student}
                  className="flex flex-col justify-between gap-4 rounded-lg border p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {session.topic}
                    </h4>
                    <p className="mt-1 text-sm text-gray-500">
                      Student: {session.student}
                    </p>
                    <p className="mt-2 text-xs text-gray-500">
                      {session.date} · {session.time}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                  >
                    <Video size={16} />
                    Join Session
                  </button>
                </div>
              ))}
            </div>

          </section>

          {/* Recent Students */}
          <section className="rounded-xl border bg-white p-6 shadow-sm">

            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">
                My Students
              </h3>

              <button
                type="button"
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
              >
                View All
              </button>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {recentStudents.map((student) => (
                <div
                  key={student.name}
                  className="rounded-xl border p-5 transition hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                      {student.initials}
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {student.name}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {student.topic}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="mt-5 w-full rounded-lg border border-indigo-600 py-2 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-600 hover:text-white"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <UserRound size={16} />
                      View Student
                    </span>
                  </button>
                </div>
              ))}
            </div>

          </section>

        </div>
      </main>
    </div>
  );
}

