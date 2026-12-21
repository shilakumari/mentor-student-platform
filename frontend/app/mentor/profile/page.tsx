"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutDashboard, CalendarDays, Users, MessageCircle, Settings, LogOut, Clock, UserRound, Save, Camera, Star, } from "lucide-react";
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

export default function MentorProfilePage() {
  const [name, setName] = useState("Alex Johnson");
  const [title, setTitle] = useState("Senior Full Stack Developer");
  const [email, setEmail] = useState("alex@example.com");
  const [location, setLocation] = useState("Bengaluru, India");
  const [experience, setExperience] = useState("8");
  const [price, setPrice] = useState("500");
  const [bio, setBio] = useState(
    "I am a passionate full stack developer with experience building scalable web applications. I enjoy helping students improve their programming skills and prepare for real-world development challenges."
  );
  const [skills, setSkills] = useState(
    "React, Next.js, Node.js, TypeScript, MongoDB, JavaScript"
  );
  const [saved, setSaved] = useState(false);

  function handleSave(event: React.FormEvent<HTMLFormElement>) {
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
          <h2 className="text-2xl font-bold text-gray-900">My Profile</h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage your professional profile and mentor information.
          </p>
        </header>

        <div className="mx-auto max-w-5xl space-y-6 p-6">
          {/* Profile Header */}
          <section className="flex flex-col items-center gap-5 rounded-xl border border-gray-200 bg-white p-6 sm:flex-row">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-indigo-100 text-3xl font-bold text-indigo-700">
              {name
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
              <span className="absolute bottom-0 right-0 rounded-full bg-indigo-600 p-2 text-white">
                <Camera size={14} />
              </span>
            </div>

            <div className="text-center sm:text-left">
              <h3 className="text-xl font-bold text-gray-900">{name}</h3>
              <p className="mt-1 text-sm text-gray-500">{title}</p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500 sm:justify-start">
                <span className="flex items-center gap-1">
                  <Star size={15} className="fill-yellow-400 text-yellow-400" />
                  4.9 Rating
                </span>
                <span>120 Sessions</span>
                <span>{location}</span>
              </div>
            </div>
          </section>

          {/* Profile Form */}
          <form onSubmit={handleSave} className="space-y-6">
            <section className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-gray-900">
                Personal Information
              </h3>
              <p className="mb-6 mt-1 text-sm text-gray-500">
                Update your basic profile information.
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSaved(false);
                    }}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Professional Title
                  </label>
                  <input
                    required
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      setSaved(false);
                    }}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSaved(false);
                    }}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Location
                  </label>
                  <input
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      setSaved(false);
                    }}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Years of Experience
                  </label>
                  <input
                    required
                    min="0"
                    type="number"
                    value={experience}
                    onChange={(e) => {
                      setExperience(e.target.value);
                      setSaved(false);
                    }}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Session Price (₹)
                  </label>
                  <input
                    required
                    min="0"
                    type="number"
                    value={price}
                    onChange={(e) => {
                      setPrice(e.target.value);
                      setSaved(false);
                    }}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </section>

            {/* About */}
            <section className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-gray-900">
                About Me
              </h3>
              <p className="mb-4 mt-1 text-sm text-gray-500">
                Introduce yourself to students.
              </p>

              <textarea
                required
                rows={5}
                value={bio}
                onChange={(e) => {
                  setBio(e.target.value);
                  setSaved(false);
                }}
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </section>

            {/* Skills */}
            <section className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-gray-900">
                Skills & Technologies
              </h3>
              <p className="mb-4 mt-1 text-sm text-gray-500">
                Enter your skills separated by commas.
              </p>

              <textarea
                required
                rows={3}
                value={skills}
                onChange={(e) => {
                  setSkills(e.target.value);
                  setSaved(false);
                }}
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />

              <div className="mt-3 flex flex-wrap gap-2">
                {skills.split(",").filter((skill) => skill.trim()).map((skill) => (
                  <span
                    key={skill.trim()}
                    className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
                  >
                    {skill.trim()}
                  </span>
                ))}
              </div>
            </section>

            {/* Save */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-sm text-gray-500">
                Profile changes are currently stored only in page state.
              </p>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                <Save size={18} />
                Save Profile
              </button>
            </div>

            {saved && (
              <p className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                Profile information validated successfully!
              </p>
            )}
          </form>
        </div>
      </main>
    </div>
  );
}

