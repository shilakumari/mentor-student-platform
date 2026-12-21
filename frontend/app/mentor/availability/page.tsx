"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutDashboard, CalendarDays, Users, MessageCircle, Settings, LogOut, Clock, Save, } from "lucide-react";
import MentorSidebar from "@/components/layout/MentorSidebar";

type DaySchedule = {
  day: string;
  enabled: boolean;
  start: string;
  end: string;
};

const initialSchedule: DaySchedule[] = [
  { day: "Monday", enabled: true, start: "09:00", end: "17:00" },
  { day: "Tuesday", enabled: true, start: "09:00", end: "17:00" },
  { day: "Wednesday", enabled: true, start: "10:00", end: "18:00" },
  { day: "Thursday", enabled: false, start: "09:00", end: "17:00" },
  { day: "Friday", enabled: true, start: "09:00", end: "16:00" },
  { day: "Saturday", enabled: true, start: "10:00", end: "14:00" },
  { day: "Sunday", enabled: false, start: "10:00", end: "14:00" },
];

const navigation = [
  { label: "Dashboard", href: "/mentor/dashboard", icon: LayoutDashboard },
  { label: "My Sessions", href: "/mentor/sessions", icon: CalendarDays },
  { label: "My Students", href: "/mentor/students", icon: Users },
  { label: "Messages", href: "/mentor/messages", icon: MessageCircle },
  { label: "Availability", href: "/mentor/availability", icon: Clock },
  { label: "Settings", href: "/mentor/settings", icon: Settings },
];

export default function MentorAvailabilityPage() {
  const [schedule, setSchedule] = useState(initialSchedule);
  const [duration, setDuration] = useState("60");
  const [breakTime, setBreakTime] = useState("15");
  const [saved, setSaved] = useState(false);

  function updateSchedule(
    index: number,
    field: keyof DaySchedule,
    value: string | boolean
  ) {
    setSchedule((previous) =>
      previous.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
    setSaved(false);
  }

  function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const invalidDay = schedule.find(
      (item) => item.enabled && item.start >= item.end
    );

    if (invalidDay) {
      alert(`End time must be later than start time on ${invalidDay.day}.`);
      return;
    }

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
          <h2 className="text-2xl font-bold text-gray-900">
            Manage Availability
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Set your weekly working hours and session preferences.
          </p>
        </header>

        <div className="mx-auto max-w-5xl space-y-6 p-6">
          <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-5">
            <h3 className="font-semibold text-indigo-900">
              Manage your booking schedule
            </h3>
            <p className="mt-2 text-sm text-indigo-700">
              Select the days and times when students can book sessions with
              you.
            </p>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            {/* Weekly Schedule */}
            <section className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-gray-900">
                Weekly Schedule
              </h3>
              <p className="mb-6 mt-1 text-sm text-gray-500">
                Enable your available days and configure working hours.
              </p>

              <div className="space-y-4">
                {schedule.map((item, index) => (
                  <div
                    key={item.day}
                    className="grid grid-cols-1 items-center gap-4 border-b border-gray-100 pb-4 last:border-0 sm:grid-cols-[1fr_1fr_1fr_auto]"
                  >
                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={item.enabled}
                        onChange={(event) =>
                          updateSchedule(index, "enabled", event.target.checked)
                        }
                        className="h-4 w-4 accent-indigo-600"
                      />
                      <span className="font-medium text-gray-800">
                        {item.day}
                      </span>
                    </label>

                    <div>
                      <label className="mb-1 block text-xs text-gray-500">
                        Start time
                      </label>
                      <input
                        type="time"
                        value={item.start}
                        disabled={!item.enabled}
                        onChange={(event) =>
                          updateSchedule(index, "start", event.target.value)
                        }
                        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm disabled:bg-gray-100"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs text-gray-500">
                        End time
                      </label>
                      <input
                        type="time"
                        value={item.end}
                        disabled={!item.enabled}
                        onChange={(event) =>
                          updateSchedule(index, "end", event.target.value)
                        }
                        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm disabled:bg-gray-100"
                      />
                    </div>

                    <span
                      className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
                        item.enabled
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {item.enabled ? "Available" : "Unavailable"}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Session Preferences */}
            <section className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-gray-900">
                Session Preferences
              </h3>
              <p className="mb-5 mt-1 text-sm text-gray-500">
                Configure session length and the break between sessions.
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Session Duration
                  </label>
                  <select
                    value={duration}
                    onChange={(event) => {
                      setDuration(event.target.value);
                      setSaved(false);
                    }}
                    className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm"
                  >
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">60 minutes</option>
                    <option value="90">90 minutes</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Break Between Sessions
                  </label>
                  <select
                    value={breakTime}
                    onChange={(event) => {
                      setBreakTime(event.target.value);
                      setSaved(false);
                    }}
                    className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm"
                  >
                    <option value="0">No break</option>
                    <option value="10">10 minutes</option>
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                  </select>
                </div>
              </div>
            </section>

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-sm text-gray-500">
                Frontend demo: changes are not saved permanently.
              </p>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                <Save size={18} />
                Save Availability
              </button>
            </div>

            {saved && (
              <p className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                Availability settings validated successfully!
              </p>
            )}
          </form>
        </div>
      </main>
    </div>
  );
}

