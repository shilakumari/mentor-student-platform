"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutDashboard, CalendarDays, Users, MessageCircle, Settings, LogOut, Clock, UserRound, Save, Bell, Shield, Lock, Eye, EyeOff, Trash2, } from "lucide-react";
import MentorSidebar from "@/components/layout/MentorSidebar";

const navigation = [
  { label: "Dashboard", href: "/mentor/dashboard", icon: LayoutDashboard },
  { label: "My Sessions", href: "/mentor/sessions", icon: CalendarDays },
  { label: "My Students", href: "/mentor/students", icon: Users },
  { label: "Messages", href: "/mentor/messages", icon: MessageCircle },
  { label: "Availability", href: "/mentor/availability", icon: Clock },
  { label: "Profile", href: "/mentor/profile", icon: UserRound },
  { label: "Settings", href: "/mentor/settings", icon: Settings },
];

export default function MentorSettingsPage() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [sessionReminders, setSessionReminders] = useState(true);
  const [messageNotifications, setMessageNotifications] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [passwordMessage, setPasswordMessage] = useState("");
  const [saved, setSaved] = useState(false);

  function handlePasswordChange(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPasswordMessage("");

    if (newPassword.length < 8) {
      setPasswordMessage("New password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMessage("New password and confirmation do not match.");
      return;
    }

    setPasswordMessage(
      "Password details validated. Actual password changes require backend authentication."
    );

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }

  function handleSavePreferences(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="hidden md:flex">
        <MentorSidebar />
      </div>  

      {/* Main Content */}
      <main className="min-w-0 flex-1">
        <header className="border-b border-gray-200 bg-white px-6 py-5">
          <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage your account security and preferences.
          </p>
        </header>

        <div className="mx-auto max-w-4xl space-y-6 p-6">
          {/* Notification Preferences */}
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
                <Bell size={22} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">
                  Notification Preferences
                </h3>
                <p className="text-sm text-gray-500">
                  Choose which notifications you want to receive.
                </p>
              </div>
            </div>

            <form onSubmit={handleSavePreferences}>
              <div className="space-y-5">
                {[
                  {
                    label: "Email Notifications",
                    description: "Receive important account updates by email.",
                    checked: emailNotifications,
                    change: setEmailNotifications,
                  },
                  {
                    label: "Session Reminders",
                    description: "Get reminders before scheduled sessions.",
                    checked: sessionReminders,
                    change: setSessionReminders,
                  },
                  {
                    label: "Message Notifications",
                    description: "Get notified when students send messages.",
                    checked: messageNotifications,
                    change: setMessageNotifications,
                  },
                  {
                    label: "Product Updates",
                    description: "Receive platform news and announcements.",
                    checked: marketingEmails,
                    change: setMarketingEmails,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 border-b border-gray-100 pb-4 last:border-0"
                  >
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {item.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={item.checked}
                      onClick={() => {
                        item.change(!item.checked);
                        setSaved(false);
                      }}
                      className={`relative h-6 w-11 flex-shrink-0 rounded-full transition ${
                        item.checked ? "bg-indigo-600" : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                          item.checked ? "left-6" : "left-1"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="submit"
                className="mt-6 flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                <Save size={17} />
                Save Preferences
              </button>

              {saved && (
                <p className="mt-4 text-sm text-green-600">
                  Notification preferences validated successfully!
                </p>
              )}
            </form>
          </section>

          {/* Password Security */}
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
                <Shield size={22} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Account Security</h3>
                <p className="text-sm text-gray-500">
                  Update your account password.
                </p>
              </div>
            </div>

            <form onSubmit={handlePasswordChange} className="space-y-4">
              {[
                {
                  label: "Current Password",
                  value: currentPassword,
                  change: setCurrentPassword,
                  visible: showCurrent,
                  toggle: setShowCurrent,
                },
                {
                  label: "New Password",
                  value: newPassword,
                  change: setNewPassword,
                  visible: showNew,
                  toggle: setShowNew,
                },
                {
                  label: "Confirm New Password",
                  value: confirmPassword,
                  change: setConfirmPassword,
                  visible: showConfirm,
                  toggle: setShowConfirm,
                },
              ].map((field) => (
                <div key={field.label}>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    {field.label}
                  </label>

                  <div className="relative">
                    <input
                      required
                      type={field.visible ? "text" : "password"}
                      value={field.value}
                      onChange={(event) => {
                        field.change(event.target.value);
                        setPasswordMessage("");
                      }}
                      className="w-full rounded-lg border border-gray-200 px-4 py-3 pr-12 text-sm outline-none focus:border-indigo-500"
                    />

                    <button
                      type="button"
                      onClick={() => field.toggle(!field.visible)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                    >
                      {field.visible ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>
              ))}

              <button
                type="submit"
                className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                <Lock size={17} />
                Update Password
              </button>

              {passwordMessage && (
                <p className="rounded-lg bg-gray-50 p-3 text-sm text-gray-700">
                  {passwordMessage}
                </p>
              )}
            </form>
          </section>

          {/* Account Information */}
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <h3 className="font-bold text-gray-900">Account Information</h3>
            <p className="mt-1 text-sm text-gray-500">
              Your account is currently active.
            </p>

            <div className="mt-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-gray-800">
                  Account Status
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  You can receive student bookings.
                </p>
              </div>

              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                Active
              </span>
            </div>

            <div className="mt-5 border-t border-gray-100 pt-5">
              <p className="text-sm font-medium text-gray-800">
                Account Management
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Account deactivation and deletion will be implemented with
                backend authentication.
              </p>

              <button
                type="button"
                disabled
                className="mt-4 flex cursor-not-allowed items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-400 opacity-60"
              >
                <Trash2 size={16} />
                Delete Account
              </button>
            </div>
          </section>

          <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
            <strong>Frontend demo:</strong> Preferences are held in page state
            only. Password changes, account updates and notification delivery
            require backend integration.
          </div>
        </div>
      </main>
    </div>
  );
}
