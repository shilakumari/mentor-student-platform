"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  Star,
  Filter,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import StudentSidebar from "@/components/layout/StudentSidebar";

interface Mentor {
  id: number;
  name: string;
  email: string;
  role: string;
  profileImage?: string | null;
}

export default function FindMentorsPage() {
  const [search, setSearch] = useState("");
  const [selectedSkill, setSelectedSkill] = useState("All");

  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch mentors from the backend
  useEffect(() => {
    const fetchMentors = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("Please log in to view mentors.");
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/users/mentors`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load mentors.");
        }

        const data: Mentor[] = await response.json();
        setMentors(data);
      } catch (err) {
        console.error("Mentor fetching error:", err);
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMentors();
  }, []);

  // Search and filter mentors
  const filteredMentors = mentors.filter((mentor) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      mentor.name.toLowerCase().includes(searchText) ||
      mentor.email.toLowerCase().includes(searchText);

    // Skills are not yet stored in the current User API.
    // Until a skills API is added, show all mentors for skill filters.
    const matchesSkill = selectedSkill === "All";

    return matchesSearch && matchesSkill;
  });

  return (
    <div className="flex min-h-screen flex-col bg-gray-100 md:flex-row">
      {/* Sidebar */}
      <div className="hidden md:flex">
        <StudentSidebar />
      </div>

      {/* Main Content */}
      <main className="min-w-0 flex-1 p-4 md:p-8">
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

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by mentor name or email..."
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
                {loading ? "Loading..." : `${filteredMentors.length} mentors found`}
              </span>
            </div>

            {loading ? (
              <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
                Loading mentors...
              </div>
            ) : error ? (
              <div className="rounded-xl border bg-white p-10 text-center">
                <p className="font-semibold text-red-600">{error}</p>
              </div>
            ) : filteredMentors.length === 0 ? (
              <div className="rounded-xl border bg-white p-10 text-center">
                <GraduationCap
                  className="mx-auto mb-3 text-gray-400"
                  size={40}
                />
                <h3 className="font-semibold text-gray-900">
                  No mentors found
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  {mentors.length === 0
                    ? "No mentors have registered yet."
                    : "Try another name or select All Skills."}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredMentors.map((mentor) => (
                  <div
                    key={mentor.id}
                    className="rounded-xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    {/* Mentor Information */}
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-indigo-100 text-lg font-bold text-indigo-700">
                        {mentor.profileImage ? (
                          <img
                            src={mentor.profileImage}
                            alt={mentor.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          mentor.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()
                        )}
                      </div>

                      <div className="min-w-0">
                        <h4 className="font-bold text-gray-900">
                          {mentor.name}
                        </h4>

                        <p className="text-xs text-gray-500">
                          {mentor.email}
                        </p>
                      </div>
                    </div>

                    {/* Role */}
                    <p className="mt-5 text-sm text-gray-600">
                      {mentor.role}
                    </p>

                    {/* Skills not yet available from backend */}
                    <div className="mt-4">
                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                        Mentor
                      </span>
                    </div>

                    {/* Rating and Sessions */}
                    <div className="mt-5 flex items-center justify-between border-t pt-4">
                      <div className="flex items-center gap-1 text-sm font-semibold text-gray-800">
                        <Star
                          size={16}
                          className="fill-yellow-400 text-yellow-400"
                        />
                        <span className="text-gray-500">Not rated yet</span>
                      </div>

                      <span className="text-xs text-gray-500">
                        New mentor
                      </span>
                    </div>

                    {/* Profile Link */}
                    <div className="mt-4 flex justify-end">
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

