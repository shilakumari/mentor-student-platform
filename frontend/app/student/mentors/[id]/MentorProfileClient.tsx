"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Video,
  Code2,
  CheckCircle,
  GraduationCap,
} from "lucide-react";

interface Mentor {
  id: number;
  name: string;
  email: string;
  role: string;
  profileImage?: string | null;
}

export default function MentorProfileClient({ id }: { id: string }) {
  const [mentor, setMentor] = useState<Mentor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMentor = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("Please log in to view this profile.");
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/users/mentors/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.status === 404) {
          throw new Error("Mentor not found.");
        }

        if (!response.ok) {
          throw new Error("Unable to load mentor profile.");
        }

        const data: Mentor = await response.json();
        setMentor(data);
      } catch (err) {
        console.error("Mentor profile error:", err);
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchMentor();
    }
  }, [id]);

  const initials = mentor?.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-gray-600">Loading mentor profile...</p>
      </div>
    );
  }

  if (error || !mentor) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
        <h1 className="text-3xl font-bold text-gray-900">
          Mentor Not Found
        </h1>

        <p className="mt-3 text-gray-600">
          {error || "The mentor profile does not exist."}
        </p>

        <Link
          href="/student/mentors"
          className="mt-6 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
        >
          Back to Mentors
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link
            href="/student/mentors"
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-indigo-600"
          >
            <ArrowLeft size={18} />
            Back to Mentors
          </Link>

          <h1 className="text-lg font-bold text-gray-900">
            Mentor Profile
          </h1>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-3">
          <section className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-indigo-100 text-3xl font-bold text-indigo-600">
                  {mentor.profileImage ? (
                    <img
                      src={mentor.profileImage}
                      alt={mentor.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    initials
                  )}
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    {mentor.name}
                  </h2>

                  <p className="mt-2 text-gray-600">
                    {mentor.role}
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    {mentor.email}
                  </p>
                </div>
              </div>

              <div className="my-8 border-t border-gray-100" />

              <h3 className="text-xl font-bold text-gray-900">
                About Me
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                This mentor has not added a biography yet.
              </p>

              <h3 className="mt-8 text-xl font-bold text-gray-900">
                Skills & Expertise
              </h3>

              <p className="mt-3 text-sm text-gray-500">
                Skills have not been added yet.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-8">
              <h3 className="text-xl font-bold text-gray-900">
                Experience
              </h3>

              <div className="mt-5 flex items-center gap-4">
                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                  <Code2 size={24} />
                </div>

                <div>
                  <p className="font-semibold text-gray-900">
                    {mentor.role}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Experience details not available yet.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <aside>
            <div className="sticky top-8 rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
              <div className="flex items-center gap-3">
                <GraduationCap size={24} className="text-indigo-600" />
                <p className="text-lg font-bold text-gray-900">
                  Mentor Details
                </p>
              </div>

              <p className="mt-4 text-sm text-gray-500">
                Session pricing has not been added by this mentor yet.
              </p>

              <div className="my-6 border-t border-gray-100" />

              <div className="space-y-4 text-sm text-gray-600">
                <div className="flex items-center gap-3">
                  <Clock size={18} className="text-indigo-600" />
                  One-on-One Sessions
                </div>

                <div className="flex items-center gap-3">
                  <Video size={18} className="text-indigo-600" />
                  Live Video Mentoring
                </div>

                <div className="flex items-center gap-3">
                  <Code2 size={18} className="text-indigo-600" />
                  Collaborative Coding
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-indigo-600" />
                  Personalized Guidance
                </div>
              </div>

              <Link
                href={`/student/mentors/${id}/book`}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
              >
                <CalendarDays size={18} />
                Book a Session
              </Link>

              <p className="mt-4 text-center text-xs text-gray-500">
                Booking functionality will be connected later.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

