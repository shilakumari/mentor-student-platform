"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutDashboard, CalendarDays, Search, MessageCircle, Settings, LogOut, Code2, User, Lock, Bell, Save, } from "lucide-react";

export default function StudentSettingsPage() {
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john@example.com");
  const [bio, setBio] = useState(
    "I am a computer science student interested in web development."
  );

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [sessionReminders, setSessionReminders] = useState(true);
  const [messageNotifications, setMessageNotifications] = useState(false);

  const [successMessage, setSuccessMessage] = useState("");

  function handleSaveProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccessMessage("Your profile settings have been saved successfully.");

    setTimeout(() => { setSuccessMessage(""); }, 3000);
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
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white"
          >
            <MessageCircle size={20} />
            Messages
          </Link>

          <Link
            href="/student/settings"
            className="flex items-center gap-3 rounded-lg bg-gray-800 px-4 py-3 font-semibold text-white"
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

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Settings
          </h1>

          <p className="mt-2 text-gray-500">
            Manage your account information and preferences.
          </p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            {successMessage}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">

          {/* Profile Settings */}
          <section className="rounded-xl border bg-white p-6 shadow-sm lg:col-span-2">

            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-lg bg-indigo-100 p-3 text-indigo-600">
                <User size={22} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Profile Information
                </h2>

                <p className="text-sm text-gray-500">
                  Update your personal details.
                </p>
              </div>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Full Name
                </label>

                <input type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Email Address
                </label>

                <input type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  About Me
                </label>

                <textarea
                  rows={4}
                  value={bio}
                  onChange={(event) => setBio(event.target.value)}
                  className="w-full resize-none rounded-lg border px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  placeholder="Tell us about yourself"
                />
              </div>

              <button
                type="submit"
                className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                <Save size={18} />
                Save Profile
              </button>

            </form>

          </section>

          {/* Account Summary */}
          <section className="rounded-xl border bg-white p-6 shadow-sm">

            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-lg bg-purple-100 p-3 text-purple-600">
                <Lock size={22} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Account Security
                </h2>

                <p className="text-sm text-gray-500">
                  Manage account security.
                </p>
              </div>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm font-medium text-gray-700">
                Password
              </p>

              <p className="mt-1 text-sm text-gray-500">
                ••••••••••
              </p>
            </div>

            <button
              type="button"
              disabled
              className="mt-4 w-full rounded-lg border px-4 py-3 text-sm font-semibold text-gray-400"
            >
              Change Password
            </button>

          </section>

          {/* Notification Preferences */}
          <section className="rounded-xl border bg-white p-6 shadow-sm lg:col-span-3">

            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-lg bg-yellow-100 p-3 text-yellow-600">
                <Bell size={22} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Notification Preferences
                </h2>

                <p className="text-sm text-gray-500">
                  Choose which notifications you want to receive.
                </p>
              </div>
            </div>

            <div className="space-y-5">

              <label className="flex cursor-pointer items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-gray-800">
                    Email Notifications
                  </p>
                  <p className="text-sm text-gray-500">
                    Receive important updates through email.
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={emailNotifications}
                  onChange={(event) =>
                    setEmailNotifications(event.target.checked)
                  }
                  className="h-5 w-5 accent-indigo-600"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-gray-800">
                    Session Reminders
                  </p>
                  <p className="text-sm text-gray-500">
                    Get reminders before your mentoring sessions.
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={sessionReminders}
                  onChange={(event) =>
                    setSessionReminders(event.target.checked)
                  }
                  className="h-5 w-5 accent-indigo-600"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-gray-800">
                    Message Notifications
                  </p>
                  <p className="text-sm text-gray-500">
                    Receive notifications when mentors send messages.
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={messageNotifications}
                  onChange={(event) =>
                    setMessageNotifications(event.target.checked)
                  }
                  className="h-5 w-5 accent-indigo-600"
                />
              </label>

            </div>

          </section>

        </div>

      </main>
    </div>
  );
}

