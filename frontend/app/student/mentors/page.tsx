"use client";

import { useState } from "react";
import Link from "next/link";
import { Code2, LayoutDashboard, CalendarDays, Users, MessageCircle, Settings, LogOut, Search, Star, Filter, ArrowRight, GraduationCap, } from "lucide-react";

const mentors = [
  {
    id: 1,
    name: "Alex Johnson",
    role: "Senior Full Stack Developer",
    experience: "6 Years Experience",
    skills: ["React", "Node.js", "MongoDB"],
    rating: 4.9,
    sessions: 120,
    price: "₹500 / session",
    initials: "AJ",
  },
  {
    id: 2,
    name: "Sarah Williams",
    role: "Java Backend Developer",
    experience: "5 Years Experience",
    skills: ["Java", "Spring Boot", "SQL"],
    rating: 4.8,
    sessions: 95,
    price: "₹400 / session",
    initials: "SW",
  },
  {
    id: 3,
    name: "David Miller",
    role: "Frontend Developer",
    experience: "4 Years Experience",
    skills: ["React", "Next.js", "TypeScript"],
    rating: 4.9,
    sessions: 85,
    price: "₹450 / session",
    initials: "DM",
  },
  {
    id: 4,
    name: "Emily Brown",
    role: "Python Developer",
    experience: "7 Years Experience",
    skills: ["Python", "Django", "Machine Learning"],
    rating: 5.0,
    sessions: 150,
    price: "₹600 / session",
    initials: "EB",
  },
  {
    id: 5,
    name: "Michael Lee",
    role: "Cloud Engineer",
    experience: "5 Years Experience",
    skills: ["AWS", "Docker", "Kubernetes"],
    rating: 4.7,
    sessions: 75,
    price: "₹550 / session",
    initials: "ML",
  },
  {
    id: 6,
    name: "Jessica Taylor",
    role: "Data Structures Mentor",
    experience: "8 Years Experience",
    skills: ["Java", "DSA", "Algorithms"],
    rating: 4.9,
    sessions: 200,
    price: "₹500 / session",
    initials: "JT",
  },
];

export default function FindMentorsPage() {
  const [search, setSearch] = useState("");
  const [selectedSkill, setSelectedSkill] = useState("All");

  const filteredMentors = mentors.filter((mentor) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      mentor.name.toLowerCase().includes(searchText) ||
      mentor.role.toLowerCase().includes(searchText) ||
      mentor.skills.some((skill) =>
        skill.toLowerCase().includes(searchText)
      );

    const matchesSkill =
      selectedSkill === "All" ||
      mentor.skills.includes(selectedSkill);

    return matchesSearch && matchesSkill;
  });

  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <aside className="hidden w-64 flex-col bg-gray-900 p-6 text-white md:flex">

        <Link href="/" className="mb-10 flex items-center gap-2">
          <div className="rounded-lg bg-indigo-600 p-2">
            <Code2 size={24} />
          </div>
          <span className="text-lg font-bold">MentorStudent</span>
        </Link>

        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Main Menu
        </p>

        <nav className="space-y-2">
          <Link
            href="/student/dashboard"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 hover:bg-gray-800"
          >
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link
            href="/student/mentors"
            className="flex items-center gap-3 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium"
          >
            <Users size={19} />
            Find Mentors
          </Link>

          <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 hover:bg-gray-800">
            <CalendarDays size={19} />
            My Sessions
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

        {/* Header */}
        <header className="border-b bg-white px-5 py-5 md:px-8">
          <h1 className="text-xl font-bold text-gray-900">
            Find Your Mentor
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Connect with experienced developers and accelerate your learning.
          </p>
        </header>

        <div className="space-y-8 p-5 md:p-8">

          {/* Page Introduction */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              Explore Expert Mentors
            </h2>
            <p className="mt-2 text-gray-500">
              Find the right mentor based on your goals and interests.
            </p>
          </section>

          {/* Search and Filter */}
          <section className="rounded-xl border bg-white p-5 shadow-sm">
            <div className="grid gap-4 md:grid-cols-3">

              <div className="relative md:col-span-2">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />

                <input type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by mentor name, role or skill..."
                  className="w-full rounded-lg border border-gray-300 py-3 pl-11 pr-4 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div className="relative">
                <Filter className="absolute left-3 top-3 h-5 w-5 text-gray-400" />

                <select
                  value={selectedSkill}
                  onChange={(e) => setSelectedSkill(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-gray-300 bg-white py-3 pl-11 pr-4 outline-none focus:border-indigo-500"
                >
                  <option value="All">All Skills</option>
                  <option value="React">React</option>
                  <option value="Java">Java</option>
                  <option value="Python">Python</option>
                  <option value="Node.js">Node.js</option>
                  <option value="Spring Boot">Spring Boot</option>
                  <option value="AWS">AWS</option>
                  <option value="DSA">DSA</option>
                </select>
              </div>

            </div>
          </section>

          {/* Results */}
          <section>

            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">
                Available Mentors
              </h3>

              <span className="text-sm text-gray-500">
                {filteredMentors.length} mentors found
              </span>
            </div>

            {filteredMentors.length === 0 ? (
              <div className="rounded-xl border bg-white p-10 text-center">
                <GraduationCap className="mx-auto mb-3 text-gray-400" size={40} />
                <h3 className="font-semibold text-gray-900">
                  No mentors found
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Try another name or skill.
                </p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                {filteredMentors.map((mentor) => (
                  <div
                    key={mentor.id}
                    className="rounded-xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >

                    {/* Mentor Information */}
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-700">
                        {mentor.initials}
                      </div>

                      <div>
                        <h4 className="font-bold text-gray-900">
                          {mentor.name}
                        </h4>

                        <p className="text-xs text-gray-500">
                          {mentor.role}
                        </p>
                      </div>
                    </div>

                    {/* Experience */}
                    <p className="mt-5 text-sm text-gray-600">
                      {mentor.experience}
                    </p>

                    {/* Skills */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {mentor.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Rating and Sessions */}
                    <div className="mt-5 flex items-center justify-between border-t pt-4">
                      <div className="flex items-center gap-1 text-sm font-semibold text-gray-800">
                        <Star size={16} className="fill-yellow-400 text-yellow-400" />
                        {mentor.rating}
                      </div>

                      <span className="text-xs text-gray-500">
                        {mentor.sessions} sessions
                      </span>
                    </div>

                    {/* Price */}
                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-bold text-gray-900">
                        {mentor.price}
                      </span>

                      <Link
                        href={`/student/mentors/${mentor.id}`}
                        className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                      >
                        View Profile
                        <ArrowRight size={16} />
                      </Link>
                    </div>

                  </div>
                ))}

              </div>
            )}

          </section>

        </div>
      </main>
    </div>
  );
}

